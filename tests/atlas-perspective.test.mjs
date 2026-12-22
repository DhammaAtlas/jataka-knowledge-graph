import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {orbitStep,projectAtlas,themesInOtherStories,commentaryLocator,characterSourceLinks} from '../web/atlas-perspective.mjs';
import {shapeGraph,validateCorpus} from '../web/model.mjs';
const {stories}=validateCorpus(JSON.parse(await readFile(new URL('../web/stories.json',import.meta.url),'utf8')));
test('camera rotates story-scoped appearances without changing edges or citations',()=>{
 assert.equal(orbitStep(0,-1),11);
 assert.equal(orbitStep(11,1),0);
 for(const story of stories){
  const flat=shapeGraph(story),a=projectAtlas(flat),b=projectAtlas(flat,2);
  assert.notDeepEqual(a.characters,b.characters);
  assert.deepEqual(a.edges,flat.edges);
  assert.deepEqual(b.edges,flat.edges);
  assert.deepEqual(projectAtlas(flat,12),a);
  assert.equal(a.characters.length,flat.characters.length);
  for(let i=0;i<12;i++)for(const p of projectAtlas(flat,i).characters)assert.ok(p.x>70&&p.x<530&&p.y>30&&p.y<310&&p.source==='commentary');
 }
});
test('theme navigation recommends real matching stories and never self-links',()=>{
 for(const story of stories)for(const {theme,matches} of themesInOtherStories(stories,story)){
  assert.ok(story.themes.some(t=>t.id===theme.id));
  assert.ok(matches.every(s=>s.id!==story.id&&s.themes.some(t=>t.id===theme.id)));
 }
 assert.ok(themesInOtherStories(stories,stories[0]).flatMap(x=>x.matches).some(s=>s.id==='ja3'));
});

test('localized atlas locator preserves exact pinned paragraph and distinct catalogue URL',()=>{
 const story=stories.find(s=>s.id==='ja26'),c=story.characters.find(c=>c.id==='minister-ja26');
 assert.equal(commentaryLocator(c,'si'),'චාමර්ස් I සංස්කරණය · කතාව 26 · පිරික්සූ අටුවා ඡේදය 8');assert.equal(commentaryLocator(c,'en'),c.locator);
 assert.equal(commentaryLocator({...c,evidence:{paragraph:9}},'si'),c.locator);
 assert.deepEqual(characterSourceLinks(story,c).map(s=>s.url),story.sources.filter(s=>['commentary','sinhala_catalog'].includes(s.kind)).map(s=>s.url));
 assert.equal(characterSourceLinks({...story,sources:story.sources.filter(s=>s.kind!=='sinhala_catalog')},c).length,1);
});

test('bounded Chalmers locator localizes only the exact verified paragraph, never an unsupported or mismatched pin',()=>{
 const story=stories.find(s=>s.id==='ja7'),c=story.characters.find(c=>c.id==='katthavahana');
 assert.equal(c.evidence.paragraph,12);
 assert.equal(commentaryLocator(c,'si'),'චාමර්ස් I සංස්කරණය · කතාව 7 · පිරික්සූ අටුවා ඡේදය 12');
 assert.equal(commentaryLocator(c,'en'),c.locator);
 assert.equal(commentaryLocator({...c,evidence:{paragraph:11}},'si'),c.locator);
 assert.equal(commentaryLocator({...c,evidence:undefined},'si'),c.locator);
 assert.equal(commentaryLocator({...c,locator:'Chalmers I, story 7, approximate commentary paragraph 12.'},'si'),'Chalmers I, story 7, approximate commentary paragraph 12.');
});
