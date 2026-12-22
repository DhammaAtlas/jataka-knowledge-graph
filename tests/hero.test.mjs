import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {storyPositions,navigateFeatured,layoutLabels,localizedStoryLabel} from '../web/hero-constellation.mjs';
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

test('HTML label layout prioritizes active, skips rear stars and avoids collision and tooltip reserve',()=>{
 const items=Array.from({length:15},(_,i)=>({id:'ja'+i,kind:'story',active:i===0,depth:i===14?-2:1+i/10,x:35+(i%4)*78,y:22+Math.floor(i/4)*47,width:68,height:24}));
 const placed=layoutLabels(items,340,270);assert.equal(placed[0].id,'ja0');assert.ok(placed.length>=5);assert.ok(placed.length<=6);assert.ok(!placed.some(p=>p.id==='ja14'));
 for(const a of placed){assert.ok(a.x>=6&&a.y>=6&&a.x+a.w<=334&&a.y+a.h<=218);for(const b of placed.filter(b=>b!==a))assert.ok(a.x+a.w<=b.x||b.x+b.w<=a.x||a.y+a.h<=b.y||b.y+b.h<=a.y);}
 assert.ok(layoutLabels([{...items[0],x:900,y:-100}],340,270)[0].active);
});
test('projected titles use edition-appropriate catalogue identifier and selected language',()=>{
 const story=corpus.stories[0];assert.equal(localizedStoryLabel(story,'si'),'අංක 001'+' · '+story.title.si);assert.equal(localizedStoryLabel(story,'en'),story.id.toUpperCase()+' · '+story.title.en);
});

test('rear labels are culled even for a selected star and all kinds share the cap',()=>{
 const items=Array.from({length:12},(_,i)=>({id:String(i),kind:i===9?'virtue':'story',depth:i===0?-1:i,active:i===0,x:40+i*80,y:80,width:43,height:20}));
 const visible=layoutLabels(items,1100,300);
 assert.equal(visible.length,6);
 assert.ok(visible.every(i=>i.depth>=0));
 assert.ok(visible.some(i=>i.kind==='virtue'));
});
