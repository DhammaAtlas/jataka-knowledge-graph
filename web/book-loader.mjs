import {bookManifest,bookEntry,validateBookManifest} from './book-manifest.mjs';
import {validateBook} from './puskola-book.mjs';
const hex=bytes=>Array.from(new Uint8Array(bytes),x=>x.toString(16).padStart(2,'0')).join('');
const freeze=value=>{if(value&&typeof value==='object'&&!Object.isFrozen(value)){for(const child of Object.values(value))freeze(child);Object.freeze(value);}return value;};
// Neither manifest import nor construction downloads a reader payload.
export function createBookLoader({manifest=bookManifest,base=globalThis.document?.baseURI,fetcher=globalThis.fetch,
 digest=bytes=>globalThis.crypto?.subtle?.digest('SHA-256',bytes),limit=8}={}){
 validateBookManifest(manifest);
 const ready=new Map(),pending=new Map();
 const get=id=>{if(!ready.has(id))return undefined;const value=ready.get(id);ready.delete(id);ready.set(id,value);return value;};
 const load=async story=>{
   const id=story?.id,entry=bookEntry(id,manifest);
   if(!entry)throw Error('This story has no released full reader.');
   const cached=get(id);
   if(cached)return validateBook(cached,story,entry);
   if(!pending.has(id)){
     const request=Promise.resolve().then(async()=>{
       const url=new URL(entry.path,base),root=new URL('.',base);
       if(url.origin!==root.origin||!url.pathname.startsWith(root.pathname+'data/books/'))throw Error('Invalid reader path');
       const response=await fetcher(url,{credentials:'same-origin',redirect:'error'});
       if(!response.ok)throw Error('Book unavailable');
       const contentLength=Number(response.headers?.get('content-length'));
       // A compressed HTTP response can have a different Content-Length;
       // always verify decoded bytes exactly, not a transport header.
       if(Number.isFinite(contentLength)&&contentLength>5*1024*1024)throw Error('Book is too large');
       const bytes=await response.arrayBuffer();
       if(bytes.byteLength!==entry.bytes||hex(await digest(bytes))!==entry.sha256)throw Error('Book integrity mismatch');
       const book=validateBook(JSON.parse(new TextDecoder('utf-8',{fatal:true}).decode(bytes)),story,entry);
       freeze(book);ready.set(id,book);
       while(ready.size>Math.max(1,limit))ready.delete(ready.keys().next().value);
       return book;
     }).finally(()=>pending.delete(id));
     pending.set(id,request);
   }
   return validateBook(await pending.get(id),story,entry);
 };
 return {has:id=>ready.has(id),get,load,eligible:id=>Boolean(bookEntry(id,manifest)),stats:()=>({ready:ready.size,pending:pending.size})};
}
