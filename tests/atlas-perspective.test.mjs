import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {orbitStep,projectAtlas,themesInOtherStories} from '../web/atlas-perspective.mjs';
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
