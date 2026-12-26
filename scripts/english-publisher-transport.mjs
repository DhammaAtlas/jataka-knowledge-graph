/** Same-origin, fixed URL source transport diagnostics. No alternate destinations or source proofs. */
import {sha256} from './source-content.mjs';

export const publisherTransport=Object.freeze({
 HTML:Object.freeze({url:'https://ancient-buddhist-texts.net/English-Texts/Jataka/547.htm',accept:'text/html,application/xhtml+xml;q=0.9',max:2*1024*1024,timeout:25000}),
 PDF:Object.freeze({url:'https://ancient-buddhist-texts.net/English-Texts/Jataka/The-Jataka.pdf',accept:'application/pdf',max:28*1024*1024,timeout:75000}),
 EPUB:Object.freeze({url:'https://ancient-buddhist-texts.net/English-Texts/Jataka/The-Jataka.epub',accept:'application/epub+zip, application/octet-stream;q=0.8',max:3357116,timeout:40000}),
});
const safeMeta=value=>typeof value==='string'?value.replace(/[\u0000-\u001f\u007f-\u009f]/g,' ').slice(0,180):null;
const emitDefault=value=>console.error('JA547_PUBLISHER_TRANSPORT '+JSON.stringify(value));
function describeBody(bytes){
 const sample=bytes.subarray(0,4096).toString('utf8').replace(/^\uFEFF/,'').trimStart();
 const magic=bytes.subarray(0,5).toString('ascii')==='%PDF-'?'pdf':bytes[0]===0x50&&bytes[1]===0x4b&&bytes[2]===3&&bytes[3]===4?'zip':/^<(?:!doctype|html|head)(?:\s|>)/i.test(sample)?'html':'other';
 let title=null;
 if(magic==='html'){
  const // Bounded document-head metadata only, never arbitrary body passages.
   head=bytes.subarray(0,64*1024).toString('utf8').match(/<head\b[^>]*>([\s\S]*?)<\/head>/i)?.[1];
  const value=head?.match(/<title\b[^>]*>([\s\S]*?)<\/title>/i)?.[1];
  if(value!==undefined)title=safeMeta(value.replace(/<[^>]*>/g,'').trim());
 }
 return {decoded_bytes:bytes.length,sha256:sha256(bytes),magic,title};
}
export function diagnosePublisherBytes(format,url,attempt,bytes,{transport='curl',emit=emitDefault}={}){
 if(publisherTransport[format]?.url!==url)throw Error('Unapproved English publisher URL');
 emit({format,url,attempt,transport,at:new Date().toISOString(),...describeBody(bytes)});
}
export async function fetchPublisherWitness(format,url,attempt,{fetcher=globalThis.fetch,emit=emitDefault}={}){
 const config=publisherTransport[format];
 if(!config||url!==config.url)throw Error('Unapproved English publisher URL');
 const diagnostic={format,url,attempt,transport:'node-fetch',at:new Date().toISOString(),accept:config.accept};
 let reader;
 try{
  const res=await fetcher(url,{signal:AbortSignal.timeout(config.timeout),redirect:'error',headers:{Accept:config.accept}});
  Object.assign(diagnostic,{status:res.status,content_type:safeMeta(res.headers.get('content-type')),content_length_header:safeMeta(res.headers.get('content-length')),redirected:res.redirected});
  if(res.redirected||(res.url&&res.url!==url))throw Error('Unexpected English publisher response URL');
  // For error responses retain at most a bounded metadata/hash diagnostic;
  // success limits remain the exact pre-existing format-specific caps.
  const limit=res.ok?config.max:Math.min(config.max,64*1024);
  if(!res.body)throw Error('English publisher '+format+' HTTP '+res.status);
  reader=res.body.getReader();let size=0;const chunks=[];
  for(;;){
   const {value,done}=await reader.read();if(done)break;
   size+=value.byteLength;
   if(size>limit){diagnostic.decoded_bytes_observed=size;diagnostic.body_complete=false;await reader.cancel();throw Error('English publisher '+format+(res.ok?' exceeded size limit':' HTTP '+res.status));}
   chunks.push(value);
  }
  const bytes=Buffer.concat(chunks);Object.assign(diagnostic,describeBody(bytes),{body_complete:true});
  if(!res.ok)throw Error('English publisher '+format+' HTTP '+res.status);
  return bytes;
 }catch(error){
  // Do not log the arbitrary response/error string, source text, or request credentials.
  diagnostic.failed=true;
  throw error;
 }finally{
  try{reader?.releaseLock();}finally{emit(diagnostic);}
 }
}
