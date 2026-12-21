import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {findStories,simplify,shapeGraph,readLocator,validateCorpus} from '../web/model.mjs';
const corpus=validateCorpus(JSON.parse(await readFile(new URL('../web/stories.json',import.meta.url),'utf8')));
test('three unique source-documented pilots retain distinct catalog numbers',()=>{
 assert.deepEqual(corpus.stories.map(s=>[s.id,s.sinhalaNumber]),[['ja1',1],['ja3',3],['ja12',16]]);
 assert.equal(readLocator('JA12',corpus.stories).sinhalaNumber,16);
 assert.equal(readLocator('ja16',corpus.stories),null);
});
test('Sinhala text survives accent-folding; canonical Pāli remains searchable',()=>{
 assert.equal(simplify('නිග්‍රෝධමිග'),simplify('නිග්රෝධමිග'));
 assert.equal(findStories(corpus.stories,'Apannaka')[0].id,'ja1');
 assert.equal(findStories(corpus.stories,'නිග්‍රෝධමිග')[0].id,'ja12');
 assert.deepEqual(findStories(corpus.stories,'#016').map(s=>s.id),['ja12']);
});
test('graph is scoped to the selected story; every appearance has a cited narrative',()=>{
 for(const story of corpus.stories){
  const m=shapeGraph(story);
  assert.equal(m.edges.length,story.characters.length);
  assert.ok(m.edges.every(e=>e.from===story.id&&e.receipt==='commentary'));
  assert.ok(m.characters.every(p=>p.x>=0&&p.x<=600&&p.y>=0&&p.y<=370));
 }
});
test('corrupt provenance and misclassified evidence fail closed',()=>{
 const bad=structuredClone(corpus);bad.stories[0].sources[0].sha256='fake';
 assert.throws(()=>validateCorpus(bad),/Invalid source provenance/);
 const mismatch=structuredClone(corpus);mismatch.stories[0].verse.ref='ja999:1.1';
 assert.throws(()=>validateCorpus(mismatch),/canonical excerpt/);
 const uncited=structuredClone(corpus);uncited.stories[0].characters[0].source='pali';
 assert.throws(()=>validateCorpus(uncited),/Uncited/);
});
