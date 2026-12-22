// Exercise the exact bundled Worker and every indexed receipt; or an explicitly
// provided live endpoint. Local asset fetches use only the verified dist directory.
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {createHash} from 'node:crypto';
const read=async p=>JSON.parse(await readFile(new URL('../'+p,import.meta.url),'utf8'));
const manifest=await read('site-worker-dist/manifest.json');
const corpus=await read('dist/stories.json'),report=await read('dist/verification_report.json'),registry=await read('dist/samsara-threads.json');
let checks=0;
const verify=(condition,label)=>{assert.ok(condition,label);checks++};
const endpoint=process.env.JATAKA_MCP_URL;
let transport,assetFetch;
if(endpoint){
 const base=new URL(endpoint);
 if(base.protocol!=='https:'||base.pathname!=='/api/mcp')throw Error('Explicit HTTPS MCP endpoint expected');
 transport=req=>fetch(req);assetFetch=p=>fetch(new URL('/'+p,base.origin));
}else{
 // The production adapter is immutable origin-only. Intercept that one origin
 // for local fixture testing, never access unapproved remote paths.
 const entries=new Map(manifest.assets.map(x=>[x.source_path,x]));
 const real=globalThis.fetch;
 globalThis.fetch=async input=>{
  const url=new URL(input instanceof Request?input.url:input);
  verify(url.href.startsWith(manifest.origin),'Worker tried non-allowlisted origin');
  const p=url.href.slice(manifest.origin.length),e=entries.get(p);
  verify(Boolean(e),'Worker tried non-allowlisted asset');
  return new Response(await readFile(new URL('../dist/'+e.path,import.meta.url)),{headers:{'content-type':e.mime}});
 };
 const worker=(await import('../site-worker-dist/server/index.js')).default;
 globalThis.fetch=real;transport=req=>worker.fetch(req);assetFetch=p=>worker.fetch(new Request('https://local-worker.test/'+p));
}
const url=endpoint??'https://local-worker.test/api/mcp';let id=0;
async function rpc(method,params={}){
 const res=await transport(new Request(url,{method:'POST',headers:{'Content-Type':'application/json','Accept':'application/json,text/event-stream','MCP-Protocol-Version':'2025-11-25'},body:JSON.stringify({jsonrpc:'2.0',id:++id,method,params})}));
 verify(res.status===200,'MCP HTTP '+res.status);
 const j=await res.json();verify(j.id===id&&!j.error,'MCP JSON-RPC response mismatch');return j.result;
}
async function call(name,args={}){const r=await rpc('tools/call',{name,arguments:args});verify(r.isError===false,'Tool error: '+name);verify(JSON.stringify(JSON.parse(r.content[0].text))===JSON.stringify(r.structuredContent),'Tool envelope mismatch');return r.structuredContent}
const init=await rpc('initialize',{protocolVersion:'2025-11-25',clientInfo:{name:'dhammaatlas-grounding',version:'1'},capabilities:{}});
verify(init.serverInfo.name==='dhammaatlas-jataka'&&init.protocolVersion==='2025-11-25','Wrong server identity');
verify((await rpc('tools/list')).tools.length===4,'Four tools required');
for(const s of corpus.stories){
 const r=await call('get_jataka_story',{id:s.id});
 verify(JSON.stringify(r.canonical_pali.segments)===JSON.stringify(s.verse.segments),'Verbatim Pāli mismatch '+s.id);
 verify(r.source_receipts.every(x=>s.sources.some(y=>y.kind===x.kind&&y.sha256===x.sha256&&y.url===x.url)),'Source receipt mismatch '+s.id);
 verify(r.full_text_status.fully_verified===false,'Unverified full reader incorrectly promoted');
}
const q=await call('search_jatakas',{query:'si:550'});verify(q.total===1&&q.results[0].pali_id===null,'Queued identity fabricated');
const missing=await call('get_jataka_story',{id:'ja999'});verify(missing.status==='not_indexed'&&!missing.canonical_pali,'Out of scope fabricated');
const a=await call('search_jatakas',{query:'',limit:50});verify(a.total===550&&a.results.length===50&&a.coverage.indexed===30,'Coverage mismatch');
for(const t of registry.threads){const data=await call('trace_character_appearances',{character:t.id,limit:50});
 verify(data.explicit_traditional_identifications.total===t.stops.length,'Thread count mismatch');
 for(const p of data.explicit_traditional_identifications.results)verify(t.stops.some(x=>x.story_id===p.story.id&&x.paragraph===p.paragraph&&x.sha256===p.paragraph_sha256),'Thread receipt mismatch');
}
const r=await call('get_verification_report');verify(JSON.stringify(r.report)===JSON.stringify(report),'Report mismatch');
if(!endpoint)for(const e of manifest.assets){
 const res=await assetFetch(e.path);verify(res.status===200,'Static asset response mismatch '+e.path);
 const bytes=Buffer.from(await res.arrayBuffer());verify(bytes.length===e.length&&createHash('sha256').update(bytes).digest('hex')===e.sha256,'Static asset bytes mismatch '+e.path);
 verify(res.headers.get('content-type')===e.mime,'Asset MIME mismatch '+e.path);
}
console.log(JSON.stringify({target:endpoint??'exact bundled worker / isolated assets',checks,stories:corpus.stories.length,traditional_threads:registry.threads.length,verified_assets:!endpoint?manifest.assets.length:0,status:'passed'}));
