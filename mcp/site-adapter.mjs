import worker from './worker.mjs';
// A fixed immutable source-commit origin and exact build manifest: paths are allowlisted, bytes are
// hash-checked before use and failed releases fail closed instead of mixing data.
export function siteAdapter(manifest,requestFetch=fetch,origin){
 if(typeof origin!=='string'||!origin.endsWith('/'))throw Error('Missing pinned asset origin');
 const sourcePath=p=>p==='catalogue.json'?'mcp/release-assets/catalogue.json':p==='verification_report.json'?'graph/verification_report.json':'web/'+p;
 if(!Array.isArray(manifest)||manifest.some(x=>!/^[-a-zA-Z0-9._/]+$/.test(x.path)||x.path.split('/').some(p=>!p||p==='.'||p==='..')||x.source_path!==sourcePath(x.path)))throw Error('Invalid asset path manifest');
 const assets=new Map(manifest.map(x=>[x.path,x])),cache=new Map();
 if(assets.size!==manifest.length)throw Error('Duplicate asset path');
 const digest=async b=>Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',b)),v=>v.toString(16).padStart(2,'0')).join('');
 function assetPath(url){return url.pathname==='/'?'index.html':url.pathname.slice(1)}
 async function get(entry){
  if(!cache.has(entry.path)){
   cache.set(entry.path,(async()=>{
    const r=await requestFetch(new URL(entry.source_path,origin),{method:'GET',redirect:'error'});
    if(!r.ok)throw Error('Pinned release asset unavailable');
    const b=await r.arrayBuffer();
    if(b.byteLength!==entry.length||await digest(b)!==entry.sha256)throw Error('Pinned release asset SHA-256 mismatch');
    return b;
   })());
  }
  try{return await cache.get(entry.path)}catch(e){cache.delete(entry.path);throw e}
 }
 const serve=async request=>{
  if(!['GET','HEAD'].includes(request.method))return new Response(null,{status:405,headers:{Allow:'GET, HEAD'}});
  const entry=assets.get(assetPath(new URL(request.url)));
  if(!entry)return new Response('Not found',{status:404});
  try{
   const b=await get(entry);
   return new Response(request.method==='HEAD'?null:b,{headers:{'Content-Type':entry.mime,'Content-Length':String(b.byteLength),'Cache-Control':'no-cache','X-Content-Type-Options':'nosniff','ETag':'"sha256-'+entry.sha256+'"'}});
  }catch{return new Response('Release asset unavailable or changed; retry later.',{status:503,headers:{'Cache-Control':'no-store'}})}
 };
 return {fetch:request=>worker.fetch(request,{ASSETS:{fetch:serve}})};
}
