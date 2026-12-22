import {tools} from './core.mjs';
// Stateless JSON-only Streamable HTTP (MCP 2025 revisions); stdio uses the same dispatcher.
const supported=['2025-11-25','2025-06-18','2025-03-26'];
const error=(id,code,message)=>({jsonrpc:'2.0',id:id??null,error:{code,message}});
const result=(id,value)=>({jsonrpc:'2.0',id,result:value});
export async function dispatch(msg,load){
 if(!msg||Array.isArray(msg)||msg.jsonrpc!=='2.0'||typeof msg.method!=='string'||('id'in msg&&msg.id!==null&&!['string','number'].includes(typeof msg.id)))return error(null,-32600,'Invalid Request');
 if(!('id'in msg))return null; // notifications require no response
 const {id,method,params={}}=msg;
 if(!params||typeof params!=='object'||Array.isArray(params))return error(id,-32602,'Invalid params');
 switch(method){
 case 'initialize':return result(id,{protocolVersion:supported.includes(params.protocolVersion)?params.protocolVersion:supported[0],serverInfo:{name:'dhammaatlas-jataka',version:'1.0.0'},capabilities:{tools:{listChanged:false}},instructions:'Read-only source-scoped retrieval; inspect source receipts. Catalogue-only results are not verified identities.'});
 case 'ping':return result(id,{});
 case 'tools/list':return result(id,{tools});
 case 'tools/call':
 if(typeof params.name!=='string'||!tools.some(t=>t.name===params.name))return error(id,-32602,'Unknown tool');
 try {const call=await load(),value=call(params.name,params.arguments??{});return result(id,{content:[{type:'text',text:JSON.stringify(value)}],structuredContent:value,isError:false})}
 catch(e){return result(id,{content:[{type:'text',text:e instanceof Error&&/^(Invalid|Missing|Unknown)/.test(e.message)?e.message:'Source data unavailable or failed integrity validation.'}],isError:true})}
 default:return error(id,-32601,'Method not found');
 }
}
const json=(body,status=200)=>new Response(JSON.stringify(body),{status,headers:{'Content-Type':'application/json; charset=utf-8','Cache-Control':'no-store','X-Content-Type-Options':'nosniff'}});
export async function handleHttp(request,load){
 const origin=request.headers.get('Origin'),url=new URL(request.url);
 if(origin&&origin!==url.origin)return json(error(null,-32600,'Origin not allowed'),403);
 if(request.method!=='POST')return new Response(null,{status:405,headers:{Allow:'POST'}});
 const pv=request.headers.get('MCP-Protocol-Version');
 if(pv&&!supported.includes(pv))return json(error(null,-32600,'Unsupported protocol version'),400);
 if(!/^application\/json(?:;|$)/i.test(request.headers.get('Content-Type')??''))return json(error(null,-32600,'Expected JSON'),415);
 // Bound request before decoding; no file access, arbitrary fetches or tool execution.
 if(Number(request.headers.get('Content-Length'))>65536)return json(error(null,-32600,'Request too large'),413);
 const reader=request.body?.getReader();let n=0,parts=[];
 if(reader){for(;;){const {value,done}=await reader.read();if(done)break;n+=value.byteLength;if(n>65536){await reader.cancel();return json(error(null,-32600,'Request too large'),413)}parts.push(value)}}
 const bytes=new Uint8Array(n);let p=0;for(const chunk of parts){bytes.set(chunk,p);p+=chunk.byteLength}
 let msg;try{msg=JSON.parse(new TextDecoder('utf-8',{fatal:true}).decode(bytes))}catch{return json(error(null,-32700,'Parse error'),400)}
 const out=await dispatch(msg,load);return out===null?new Response(null,{status:202}):json(out);
}
