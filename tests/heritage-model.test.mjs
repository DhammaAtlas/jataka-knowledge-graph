import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {coverIdentity,catalogueSlots,adjacentBooks,swipeDirection} from '../web/heritage-model.mjs';
const {stories}=JSON.parse(await readFile(new URL('../web/stories.json',import.meta.url),'utf8'));
test('550 slots retain only existing verified Sinhala catalogue numbers and never infer an identity',()=>{
 const slots=catalogueSlots(stories);
 assert.equal(slots.length,550);assert.equal(slots[549].number,550);assert.equal(slots.filter(s=>s.story).length,stories.length);
 for(const s of slots.filter(s=>s.story))assert.equal(s.number,s.story.sinhalaNumber);
 assert.equal(slots.find(s=>!s.story).story,null);
 assert.throws(()=>catalogueSlots([...stories,stories[0]]),/Duplicate/);
});
test('adjacent reading follows actual indexed Sinhala numbers, never unindexed gaps',()=>{
 const ordered=[...stories].sort((a,b)=>a.sinhalaNumber-b.sinhalaNumber);
 assert.equal(adjacentBooks(stories,ordered[0].id).previous,null);
 assert.equal(adjacentBooks(stories,ordered[0].id).next.id,ordered[1].id);
 assert.equal(adjacentBooks(stories,ordered.at(-1).id).next,null);
});
test('page turns need a deliberate horizontal gesture, not normal vertical reading',()=>{
 assert.equal(swipeDirection(-100,12),1);assert.equal(swipeDirection(100,15),-1);
 assert.equal(swipeDirection(-40,0),0);assert.equal(swipeDirection(-100,140),0);
});

import {publicCatalogue} from '../scripts/export-catalogue.mjs';
import {searchCatalogueSlots} from '../web/heritage-model.mjs';
const metadata=JSON.parse(await readFile(new URL('../packs/catalogue/catalogue.json',import.meta.url),'utf8'));
test('public catalogue validates exact fingerprints and only existing identities',()=>{
 const data=publicCatalogue(metadata,stories);
 assert.equal(data.metrics.slots,550);
 assert.equal(data.metrics.sinhala_index_titles,549);
 assert.equal(data.metrics.indexed,stories.length);
 assert.equal(data.metrics.queued,550-stories.length);
 assert.equal(data.rows[46].scan_title.title,'දුම්මේධ ජාතකය');
 assert.ok(!JSON.stringify(data).includes('candidate_ids'));
 assert.ok(data.rows.filter(r=>r.status==='queued').every(r=>r.story_id===null));
 const forged=structuredClone(metadata);forged.sinhala_catalogue[200].usj.row.label='invented title';
 assert.throws(()=>publicCatalogue(forged,stories),/USJ receipt mismatch/);
 const fake=structuredClone(metadata);fake.sinhala_catalogue[549].crosswalk={status:'existing_verified',pali_id:'ja1'};
 assert.throws(()=>publicCatalogue(fake,stories),/Unexpected new reader identity/);
});
test('search supports number and independent exact catalogue title without manufacturing Pāli identity',()=>{
 const data=publicCatalogue(metadata,stories),slots=catalogueSlots(stories,data);
 const last=searchCatalogueSlots(slots,'550');
 assert.equal(last.length,1);assert.equal(last[0].story,null);
 assert.ok(searchCatalogueSlots(slots,'දුම්මේධ').some(s=>s.number===47));
 const queued=slots.find(x=>!x.story);
 assert.ok(searchCatalogueSlots(slots,queued.metadata.usj.label).includes(queued));
});

test('verified covers display Sinhala catalogue identity and never invent queued canonical IDs',()=>{
 const known={id:'ja11',sinhalaNumber:16,title:{si:'කතාව',en:'Story',pi:'Jātaka'}};
 assert.deepEqual(coverIdentity(known,'si'),{heading:'පන්සිය පනස් ජාතක පොත',number:'අංක 016',title:'කතාව'});
 assert.equal(coverIdentity(known,'en').number,'JA11');
 const pending={number:550,story:null,metadata:{sinhala_index:{title:'නාමාවලි මාතෘකාව'},usj:{label:'Catalogue witness'}}};
 assert.equal(coverIdentity(pending,'si').number,'අංක 550');assert.equal(coverIdentity(pending,'en').number,'Catalogue 550');assert.equal(coverIdentity(pending,'si').title,'නාමාවලි මාතෘකාව');
});
