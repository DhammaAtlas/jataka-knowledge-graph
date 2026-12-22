import {createTools} from './core.mjs';
import {handleHttp} from './protocol.mjs';
// All data is resolved from assets belonging to this exact deployment. No external fallback.
export default {async fetch(request,env){
 const url=new URL(request.url);
 if(url.pathname!=='/api/mcp')return env.ASSETS.fetch(request);
 let loader;
 const load=()=>loader??=(async()=>{
  const names=['stories.json','catalogue.json','verification_report.json','samsara-threads.json'];
  const [corpus,catalogue,report,registry]=await Promise.all(names.map(async name=>{
   const r=await env.ASSETS.fetch(new Request(new URL('/'+name,url.origin)));
   if(!r.ok)throw Error('Asset unavailable');
   return r.json();
  }));
  return createTools({corpus,catalogue,report,registry});
 })();
 return handleHttp(request,load);
}};
