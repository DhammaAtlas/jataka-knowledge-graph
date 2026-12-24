import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import {linkedNarrativePin,validateLinkedNarrative,createLinkedNarrativeLoader,renderLinkedNarrative} from '../web/linked-narrative.mjs';
const bytes=await readFile(new URL('../web/'+linkedNarrativePin.path,import.meta.url));
const sha=x=>createHash('sha256').update(x).digest('hex');
const base='https://example.org/site/index.html?story=ja8#reader';
const good=()=>new Response(bytes);
const payload=JSON.parse(bytes);
test('separate source pin, exact 23 bilingual review hashes and English archive',()=>{
 assert.equal(bytes.length,linkedNarrativePin.bytes);assert.equal(sha(bytes),linkedNarrativePin.sha256);
 assert.equal(validateLinkedNarrative(payload),payload);
 assert.equal(payload.source_id,'ja462');assert.equal(payload.linked_from,'ja8');
 for(const p of payload.paragraphs){assert.equal(sha(p.en),p.source_paragraph_sha256);assert.equal(sha(p.si),p.modern_sinhala_sha256);}
 assert.equal(sha(JSON.stringify({title:payload.source.title,pages:payload.source.pages,englishPages:payload.source.english_pages,paragraphs:payload.paragraphs.map(p=>p.en)})),payload.source.archive_sha256);
});
test('rejects source identity, legacy status, count, paragraph order and uncertified scope violations',()=>{
 for(const mutate of [x=>x.source_id='ja8',x=>x.linked_from='ja462',x=>x.source.url='https://example.org/fake',x=>x.modern_review.historic_certified_rows=1,x=>x.paragraphs.pop(),x=>x.paragraphs[0].n=2,x=>x.paragraphs[1].si='',x=>x.paragraphs[2].source_paragraph_sha256='bad']){
  const copy=structuredClone(payload);mutate(copy);assert.throws(()=>validateLinkedNarrative(copy));
 }
});
test('cold creation makes zero requests; same-origin nested static route, shared inflight and frozen one-entry ready cache',async()=>{
 let calls=0;
 const loader=createLinkedNarrativeLoader({base,fetcher:async(url,opts)=>{calls++;assert.equal(url.href,'https://example.org/site/data/cross-references/ja462.json');assert.deepEqual(opts,{credentials:'same-origin',redirect:'error'});return good();}});
 assert.equal(calls,0);assert.equal(loader.get(),undefined);assert.deepEqual(loader.stats(),{ready:0,pending:0});
 const a=loader.load(),b=loader.load();assert.equal(a,b);assert.equal(loader.stats().pending,1);
 const d=await a;assert.equal(await b,d);assert.equal(await loader.load(),d);assert.equal(calls,1);assert.deepEqual(loader.stats(),{ready:1,pending:0});
 assert.ok(Object.isFrozen(d.paragraphs[0]));assert.ok(Object.isFrozen(d.source));assert.throws(()=>{d.paragraphs[0].en='forged';});
});
test('invalid length/hash/network/oversize/redirect clears pending for explicit retry, never caches bad data',async()=>{
 const tampered=Buffer.from(bytes);tampered[100]^=1;
 let tries=0;
 const loader=createLinkedNarrativeLoader({base,fetcher:async()=>[
  new Response('oops'),new Response(tampered),new Response(null,{status:503}),new Response(Buffer.alloc(bytes.length+1)),{ok:true,redirected:true},good()
 ][tries++]});
 for(let i=0;i<5;i++){await assert.rejects(loader.load());assert.deepEqual(loader.stats(),{ready:0,pending:0});}
 assert.equal((await loader.load()).source_id,'ja462');assert.equal(tries,6);assert.equal(loader.stats().ready,1);
});
test('non-HTTP routes fail before fetching',async()=>{
 let calls=0;const loader=createLinkedNarrativeLoader({base:'file:///tmp/index.html',fetcher:async()=>{calls++;return good();}});
 await assert.rejects(loader.load(),/Invalid linked narrative path/);assert.equal(calls,0);
});
class Element {
 constructor(tag){this.tagName=tag;this.children=[];this.attrs={};this.listeners={};this.dataset={};this.textContent='';this.isConnected=true;}
 get lastElementChild(){return this.children.at(-1);}
 append(...children){this.children.push(...children);}
 replaceChildren(...children){this.children=children;}
 setAttribute(k,v){this.attrs[k]=v;}
 removeAttribute(k){delete this.attrs[k];}
 addEventListener(k,fn){this.listeners[k]=fn;}
}
const doc={createElement:tag=>new Element(tag)};
test('disclosure and language rerender never fetch; explicit open shows independent bilingual source with cached content',async()=>{
 let calls=0,open;
 const loader=createLinkedNarrativeLoader({base,fetcher:async()=>{calls++;return good();}});
 const en=renderLinkedNarrative({document:doc,lang:'en',loader,onOpenChange:v=>{open=v;}});
 assert.equal(calls,0);assert.equal(en.open,undefined);
 const button=en.children.find(x=>x.attrs['data-linked-narrative-open']!==undefined);
 await button.listeners.click();assert.equal(open,true);assert.equal(calls,1);
 const body=en.children.find(x=>x.attrs['data-linked-narrative-body']!==undefined);
 assert.equal(body.children.length,23);assert.equal(body.children[0].textContent,payload.paragraphs[0].en);
 const si=renderLinkedNarrative({document:doc,lang:'si',loader,opened:true});
 assert.equal(si.open,true);assert.equal(calls,1);
 const sibody=si.children.find(x=>x.attrs['data-linked-narrative-body']!==undefined);
 assert.equal(sibody.children.length,24);assert.equal(sibody.children[1].textContent,payload.paragraphs[0].si);
 assert.match(sibody.children[0].textContent,/ඓතිහාසික/);
 en.open=false;en.listeners.toggle();assert.equal(open,false);
});
