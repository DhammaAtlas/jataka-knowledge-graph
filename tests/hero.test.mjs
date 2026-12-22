import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {storyPositions,navigateFeatured} from '../web/hero-constellation.mjs';
const corpus=JSON.parse(await readFile(new URL('../web/stories.json',import.meta.url),'utf8'));
test('spherical constellation has one unique finite location per verified story, not catalogue placeholders',()=>{
 const result=storyPositions(corpus.stories);
 assert.equal(result.length,corpus.stories.length);
 assert.equal(new Set(result.map(p=>p.story.id)).size,result.length);
 assert.equal(new Set(result.map(p=>[p.x,p.y,p.z].join(','))).size,result.length);
 for(const p of result)assert.ok(Math.abs(Math.hypot(p.x,p.y,p.z)-2.45)<1e-12);
 assert.equal(storyPositions([...corpus.stories,corpus.stories[0],{}]).length,result.length);
});
test('hero navigation follows actual Sinhala catalogue order and wraps only indexed stories',()=>{
 assert.equal(navigateFeatured(corpus.stories,'ja11',1).id,'ja17');
 assert.equal(navigateFeatured(corpus.stories,'ja17',-1).id,'ja11');
 const sorted=[...corpus.stories].sort((a,b)=>a.sinhalaNumber-b.sinhalaNumber);
 assert.equal(navigateFeatured(corpus.stories,sorted[0].id,-1).id,sorted.at(-1).id);
 assert.equal(navigateFeatured(corpus.stories,sorted.at(-1).id,1).id,sorted[0].id);
});
