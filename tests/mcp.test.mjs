import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import {publicCatalogue} from '../scripts/export-catalogue.mjs';
import {createTools,tools} from '../mcp/core.mjs';
import {dispatch,handleHttp} from '../mcp/protocol.mjs';
import worker from '../mcp/worker.mjs';
import {siteAdapter} from '../mcp/site-adapter.mjs';
const read=async x=>JSON.parse(await readFile(new URL('../'+x,import.meta.url),'utf8'));
const corpus=await read('web/stories.json'),report=await read('graph/verification_report.json'),registry=await read('web/samsara-threads.json'),catalogue=publicCatalogue(await read('packs/catalogue/catalogue.json'),corpus.stories);
const data={corpus,report,registry,catalogue},call=createTools(data);
const request=(msg,options={})=>new Request('https://example.test/api/mcp',{method:'POST',headers:{'content-type':'application/json','accept':'application/json, text/event-stream',...options.headers},body:typeof msg==='string'?msg:JSON.stringify(msg),...options,...(options.headers?{headers:{'content-type':'application/json','accept':'application/json, text/event-stream',...options.headers}}:{})});
const rpc=(name,args={})=>({jsonrpc:'2.0',id:8,method:'tools/call',params:{name,arguments:args}});
const hashes=/^[a-f0-9]{64}$/;
test('MCP discovers exactly four readonly tools with schema',async()=>{
 const r=await dispatch({jsonrpc:'2.0',id:1,method:'initialize',params:{protocolVersion:'2025-06-18'}},()=>call);
 assert.equal(r.result.protocolVersion,'2025-06-18');
 const ls=await dispatch({jsonrpc:'2.0',id:2,method:'tools/list'},()=>call);
 assert.deepEqual(ls.result.tools,tools);assert.equal(tools.length,4);
 assert.ok(tools.every(t=>t.annotations.readOnlyHint&&t.inputSchema.additionalProperties===false));
});
test('search catalogue pagination gives 550 and never infers Pāli or text for queued records',()=>{
 const a=call('search_jatakas',{limit:50,offset:500});assert.equal(a.total,550);assert.equal(a.results.length,50);assert.equal(a.next_offset,null);
 assert.ok(a.results.every(r=>r.pali_id===null&&r.pali_number===null&&r.verification_status==='catalogue_only_needs_review'&&r.full_text_status===null&&r.catalogue_receipts.every(x=>hashes.test(x.sha256))));
 const q=call('search_jatakas',{query:'si:550'});assert.equal(q.results[0].sinhala_number,550);assert.equal(q.results[0].pali_id,null);
});
test('search multilingual aliases and explicit separate IDs',()=>{
 const roman=call('search_jatakas',{query:'Nandivisala',lang:'en'});assert.ok(roman.results.some(r=>r.pali_id==='ja28'));
 const si=call('search_jatakas',{query:'නන්දිවිසාල',lang:'si'});assert.ok(si.results.some(r=>r.pali_id==='ja28'));
 const p=call('search_jatakas',{query:'ja547',lang:'pi'});assert.equal(p.total,1);assert.equal(p.results[0].sinhala_number,541);
 const cross=call('search_jatakas',{query:'si:016'});assert.equal(cross.results[0].pali_id,'ja12');
});
test('editorial virtue and character filters never make queued records readied',()=>{
 const first=corpus.stories[0],r=call('search_jatakas',{virtue:first.themes[0].id,character:first.characters[0].id});
 assert.ok(r.results.some(x=>x.pali_id===first.id));assert.ok(r.results.every(x=>x.verification_status==='source_checked_identity'));
});
test('get exact verse IDs and verbatim Pāli with all three receipt hashes',()=>{
 for(const s of corpus.stories){const r=call('get_jataka_story',{id:s.id});assert.deepEqual(r.canonical_pali.segments,s.verse.segments);assert.equal(r.canonical_pali.text,s.verse.text);assert.equal(r.source_receipts.length,3);assert.ok(r.source_receipts.every(x=>x.url.startsWith('https://')&&hashes.test(x.sha256)));assert.equal(r.editorial_summary.scope,'Modern summary, not original transcription or translation');}
});
test('JA28 provisional reader prominently retains all four exact unresolved flags; others summary only',()=>{
 const a=call('get_jataka_story',{id:'ja28'}),b=call('get_jataka_story',{id:'ja3'});
 assert.deepEqual(a.full_text_status.unresolved_ocr_lines,report.full_book_audit.sinhala_unresolved_lines);assert.equal(a.full_text_status.fully_verified,false);
 assert.equal(b.full_text_status.level,'editorial_summary_only');assert.equal(b.full_text_status.unresolved_ocr_lines,null);
});
test('no ambiguous numeric identity and clean missing catalogue results',()=>{
 assert.equal(call('get_jataka_story',{id:'28'}).status,'not_indexed');
 assert.equal(call('get_jataka_story',{id:'ja999'}).status,'not_indexed');
 const q=call('get_jataka_story',{id:'si:550'});assert.equal(q.status,'catalogue_only_needs_review');assert.equal(q.catalogue.pali_id,null);assert.equal(q.canonical_pali,undefined);
 assert.equal(call('search_jatakas',{query:'satipatthana sutta xyz-not-indexed'}).total,0);
});
test('trace exact source-scoped paragraphs; separate traditional named thread; no unpinned paragraphs',()=>{
 const a=call('trace_character_appearances',{character:'Ananda',limit:50});
 assert.equal(a.explicit_traditional_identifications.total,11);
 for(const r of a.results){const s=corpus.stories.find(x=>x.id===r.story.id),c=s.characters.find(x=>x.id===r.character_id);assert.equal(r.paragraph,c.evidence.paragraph);assert.equal(r.paragraph_sha256,c.evidence.sha256);assert.ok(r.scope.includes('not a historical'));}
 for(const r of a.explicit_traditional_identifications.results){const t=registry.threads.find(x=>x.id===r.thread_id),pin=t.stops.find(x=>x.story_id===r.story.id);assert.equal(r.paragraph,pin.paragraph);assert.equal(r.paragraph_sha256,pin.sha256);assert.equal(r.short_literal_anchor,pin.anchor);}
 const b=call('trace_character_appearances',{character:'first-hawker'});assert.equal(b.total,0);assert.ok(b.unverified_paragraph_excluded>0);
});
test('report returned exact unchanged audit and explicit missing result scope',()=>{
 assert.deepEqual(call('get_verification_report',{}).report,report);
 const a=call('trace_character_appearances',{character:'unindexed-test-name'});assert.equal(a.total,0);assert.equal(a.coverage.queued,520);
});
test('fail closed on inconsistent corpus, report, catalogue; reject unknown args and size bounds',()=>{
 assert.throws(()=>createTools({...data,report:{...report,verified_stories:31}}));
 const bad=structuredClone(catalogue);bad.rows[549].story_id='ja28';assert.throws(()=>createTools({...data,catalogue:bad}));
 assert.throws(()=>call('search_jatakas',{limit:51}));assert.throws(()=>call('search_jatakas',{injected:'x'}));assert.throws(()=>call('get_jataka_story',{}));
 assert.throws(()=>call('get_jataka_story',JSON.parse('{"id":"ja28","__proto__":{}}')));
});
test('HTTP initializes, invokes tools and notifications with no write or session',async()=>{
 const a=await handleHttp(request(rpc('get_jataka_story',{id:'ja28'})),()=>call);assert.equal(a.status,200);assert.equal(a.headers.get('mcp-session-id'),null);const j=await a.json();assert.equal(j.result.structuredContent.story.id,'ja28');assert.equal(JSON.parse(j.result.content[0].text).story.id,'ja28');
 const n=await handleHttp(request({jsonrpc:'2.0',method:'notifications/initialized'}),()=>call);assert.equal(n.status,202);
 const unknow=await handleHttp(request(rpc('delete_story',{id:'ja28'})),()=>call);assert.equal((await unknow.json()).error.code,-32602);
});
test('HTTP rejects invalid origins/methods, wrong version, oversized and malformed payloads',async()=>{
 const run=(m)=>handleHttp(m,()=>call);
 assert.equal((await run(new Request('https://example.test/api/mcp'))).status,405);
 assert.equal((await run(request(rpc('get_verification_report'),{headers:{Origin:'https://malicious.test'}}))).status,403);
 assert.equal((await run(request(rpc('get_verification_report'),{headers:{'MCP-Protocol-Version':'bad'}}))).status,400);
 assert.equal((await run(request('!'))).status,400);
 assert.equal((await run(request('x'.repeat(65537)))).status,413);
 assert.equal((await run(request(rpc('get_verification_report'),{headers:{'content-type':'text/plain'}}))).status,415);
});
test('Worker fetches exact deployed assets from fixed paths, not caller input',async()=>{
 const objects={'/stories.json':corpus,'/catalogue.json':catalogue,'/verification_report.json':report,'/samsara-threads.json':registry},hits=[];
 const env={ASSETS:{fetch:async r=>{const p=new URL(r.url).pathname;hits.push(p);return Response.json(objects[p])}}};
 const res=await worker.fetch(request(rpc('search_jatakas',{query:'ja28'})),env);
 assert.equal((await res.json()).result.structuredContent.results[0].pali_id,'ja28');assert.deepEqual(hits.sort(),Object.keys(objects).sort());
});
test('Site adapter permits only pinned asset paths and serves exact hashes/MIME; changed bytes fail closed',async()=>{
 const contents={'index.html':'<h1>Example</h1>','verification_report.json':JSON.stringify(report)};
 const manifest=Object.entries(contents).map(([path,txt])=>({path,source_path:path==='verification_report.json'?'graph/verification_report.json':'web/'+path,length:Buffer.byteLength(txt),sha256:createHash('sha256').update(txt).digest('hex'),mime:path.endsWith('.json')?'application/json':'text/html'}));
 const hits=[];const adapter=siteAdapter(manifest,async url=>{hits.push(String(url));return new Response(contents[new URL(url).pathname.split('/').pop()])},'https://pages.test/repo/');
 const a=await adapter.fetch(new Request('https://site.test/?lang=si'));assert.equal(await a.text(),contents['index.html']);assert.equal(a.headers.get('content-type'),'text/html');
 assert.equal((await adapter.fetch(new Request('https://site.test/not-allowed'))).status,404);
 assert.deepEqual(hits,['https://pages.test/repo/web/index.html']);
 contents['verification_report.json']='altered';
 assert.equal((await adapter.fetch(new Request('https://site.test/verification_report.json'))).status,503);
});
