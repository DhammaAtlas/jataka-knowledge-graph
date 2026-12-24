import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {validateThreads,threadState} from '../web/samsara-thread.mjs';
const read=async p=>JSON.parse(await readFile(new URL('../'+p,import.meta.url),'utf8'));
const registry=await read('web/samsara-threads.json'),stories=(await read('web/stories.json')).stories,awaitableBook=await read('web/data/books/ja28.json');
test('48 explicit traditional commentary stops, canonical story-number order, no historical or chronology edges',()=>{
 const threads=validateThreads(registry,stories);assert.deepEqual(threads.map(t=>[t.id,t.stops.length]),[['bodhisatta',27],['ananda',11],['devadatta',6],['sariputta',4]]);
 assert.equal(threads.flatMap(t=>t.stops).length,48);
 assert.equal(new Set(threads.flatMap(t=>t.stops.map(s=>s.story_id))).size,28);
 assert.ok(!threads[0].stops.some(s=>['ja8','ja24','ja547'].includes(s.story_id)));
 assert.ok(threads[1].stops.some(s=>s.story_id==='ja24'&&s.actor_id==='king-ja24'));
 for(const t of threads)for(const r of t.stops){
  assert.ok(r.commentary.url.startsWith('https://'));assert.equal(r.pali.kind,'pali');assert.equal(r.actor.source,'commentary');
  assert.equal(r.paragraph,r.commentary.archive_paragraph_count??r.paragraph);
  assert.match(r.sha256,/^[a-f0-9]{64}$/);
 }
});
test('thread input fails closed and navigation is bounded; direct reader only the verified JA28 section',()=>{
 const t=validateThreads(registry,stories);assert.equal(threadState(t,'unknown'),null);
 assert.equal(threadState(t,'ananda',-1).step,0);assert.equal(threadState(t,'ananda',1000).step,10);
 const book=awaitableBook;
 for(const r of t.flatMap(x=>x.stops).filter(s=>s.reader_scene))assert.ok(r.story_id==='ja28'&&book.scenes.find(s=>s.id===r.reader_scene).english_paragraphs.includes(r.paragraph));
 for(const mutate of [x=>x.threads[0].stops[0].actor_id='invented',x=>x.threads[0].stops[0].reader_scene='identification',x=>x.threads[0].stops[0].sha256='wrong',x=>x.threads[0].stops.reverse()]){
  const copy=structuredClone(registry);mutate(copy);assert.throws(()=>validateThreads(copy,stories));
 }
});
