import test from 'node:test';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {fetchPublisherWitness,diagnosePublisherBytes,publisherTransport} from '../scripts/english-publisher-transport.mjs';
const sha=bytes=>createHash('sha256').update(bytes).digest('hex');
const html=Buffer.from('<!DOCTYPE html><html><head><title>Publisher title</title></head><body>PRIVATE-BODY-MARKER</body></html>');
test('same exact publisher URLs only; no fetch to an unapproved URL',async()=>{
 let calls=0;const fetcher=async()=>{calls++;return new Response(html);};
 await assert.rejects(fetchPublisherWitness('HTML','https://example.org/wrong',1,{fetcher,emit:()=>{}}),/Unapproved/);
 await assert.rejects(fetchPublisherWitness('OTHER',publisherTransport.HTML.url,1,{fetcher,emit:()=>{}}),/Unapproved/);
 assert.equal(calls,0);
});
test('explicit standard Accept, existing timeout and redirect policy; diagnostics contain exact bytes hash/title only',async()=>{
 const metadata=[];
 const bytes=await fetchPublisherWitness('HTML',publisherTransport.HTML.url,1,{fetcher:async(url,options)=>{
  assert.equal(url,publisherTransport.HTML.url);assert.equal(options.redirect,'error');assert.equal(options.headers.Accept,'text/html,application/xhtml+xml;q=0.9');assert.ok(options.signal);
  return new Response(html,{headers:{'Content-Type':'text/html','Content-Length':String(html.length)}});
 },emit:x=>metadata.push(x)});
 assert.deepEqual(bytes,html);assert.equal(metadata.length,1);const x=metadata[0];
 assert.equal(x.status,200);assert.equal(x.content_type,'text/html');assert.equal(x.decoded_bytes,html.length);assert.equal(x.sha256,sha(html));assert.equal(x.magic,'html');assert.equal(x.title,'Publisher title');
 assert.equal(JSON.stringify(x).includes('PRIVATE-BODY-MARKER'),false);
});
test('HTTP415 is logged and still rejects: no fallback accepting error bytes or raw body',async()=>{
 const metadata=[];
 await assert.rejects(fetchPublisherWitness('EPUB',publisherTransport.EPUB.url,2,{fetcher:async(url,options)=>{
  assert.equal(options.headers.Accept,'application/epub+zip, application/octet-stream;q=0.8');
  return new Response(html,{status:415,headers:{'Content-Type':'text/html'}});
 },emit:x=>metadata.push(x)}),/HTTP 415/);
 assert.equal(metadata[0].status,415);assert.equal(metadata[0].sha256,sha(html));assert.equal(metadata[0].failed,true);assert.equal(metadata[0].magic,'html');assert.equal(JSON.stringify(metadata[0]).includes('PRIVATE-BODY-MARKER'),false);
});
test('oversized error body does not enter memory unbounded and reports incomplete observation',async()=>{
 const metadata=[];
 await assert.rejects(fetchPublisherWitness('PDF',publisherTransport.PDF.url,3,{fetcher:async()=>new Response(Buffer.alloc(65537),{status:503}),emit:x=>metadata.push(x)}),/HTTP 503/);
 assert.equal(metadata[0].body_complete,false);assert.equal(metadata[0].sha256,undefined);assert.ok(metadata[0].decoded_bytes_observed>65536);
});
test('success body caps preserved; redirected response rejected even if fetcher claims success',async()=>{
 const metadata=[];
 await assert.rejects(fetchPublisherWitness('HTML',publisherTransport.HTML.url,1,{fetcher:async()=>new Response(Buffer.alloc(publisherTransport.HTML.max+1)),emit:x=>metadata.push(x)}),/exceeded size limit/);
 assert.equal(metadata[0].body_complete,false);
 await assert.rejects(fetchPublisherWitness('HTML',publisherTransport.HTML.url,1,{fetcher:async()=>({status:200,ok:true,headers:new Headers(),redirected:true,url:'https://example.org/new',body:null}),emit:x=>metadata.push(x)}),/Unexpected English publisher response URL/);
 assert.equal(metadata[1].redirected,true);
});
test('binary diagnostics do not decode or log raw payload, existing curl path reports exact bytes',()=>{
 const metadata=[];
 const pdf=Buffer.from('%PDF-1.5\nprivate-document');diagnosePublisherBytes('PDF',publisherTransport.PDF.url,2,pdf,{emit:x=>metadata.push(x)});
 assert.equal(metadata[0].magic,'pdf');assert.equal(metadata[0].title,null);assert.equal(metadata[0].sha256,sha(pdf));assert.equal(metadata[0].transport,'curl');
 assert.equal(JSON.stringify(metadata[0]).includes('private-document'),false);
 assert.throws(()=>diagnosePublisherBytes('HTML','https://example.org/x',2,html,{emit:()=>{}}),/Unapproved/);
});
