import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {paramiNames,editorialParami,filterParami} from '../web/parami-library.mjs';
import {catalogueSlots} from '../web/heritage-model.mjs';
const {stories}=JSON.parse(await readFile(new URL('../web/stories.json',import.meta.url)));
test('ten navigation headwords, only exact existing editorial themes are linked to receipts',()=>{
 assert.equal(paramiNames.length,10);assert.equal(new Set(paramiNames.map(x=>x.id)).size,10);
 assert.deepEqual(paramiNames.filter(x=>x.theme).map(x=>x.id),['dana','nekkhamma','panna','khanti']);
 const slots=catalogueSlots(stories);
 assert.equal(filterParami(slots,'').length,550);
 assert.deepEqual(filterParami(slots,'dana').map(x=>x.number),[541]);
 for(const id of ['sila','viriya','sacca','adhitthana','metta','upekkha'])assert.equal(filterParami(slots,id).length,0);
 for(const story of stories)for(const row of editorialParami(story)){assert.equal(row.scope,'existing_editorial_theme_navigation_not_doctrinal_classification');assert.ok(story.themes.includes(row.theme));assert.equal(row.commentary,story.sources.find(x=>x.kind==='commentary'));assert.equal(row.pali,story.sources.find(x=>x.kind==='pali'));}
});
test('unverified metadata, near-synonyms and missing receipts cannot create a Pāramī mapping',()=>{
 assert.equal(editorialParami(stories.find(x=>x.id==='ja316'),'dana').length,0,'Different exact Sinhala editorial wording must not be promoted');
 const valid=stories.find(s=>s.id==='ja547');
 assert.equal(editorialParami(valid,'dana').length,1);
 const copy=structuredClone(valid);copy.sources.find(x=>x.kind==='commentary').sha256='invalid';
 assert.equal(editorialParami(copy,'dana').length,0);
 const alias=structuredClone(valid);alias.themes.find(x=>x.id==='generosity').en='Kindness';
 assert.equal(editorialParami(alias,'dana').length,0);
 assert.equal(editorialParami(null).length,0);
 assert.equal(editorialParami(stories.find(x=>x.id==='ja7'),'metta').length,0);
});
