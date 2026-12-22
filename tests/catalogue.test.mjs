import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {attest} from '../scripts/source-content.mjs';
const load=async f=>JSON.parse(await readFile(new URL(f,import.meta.url),'utf8'));
const data=await load('../packs/catalogue/catalogue.json');
const corpus=await load('../web/stories.json');
test('all USJ catalogue metadata numbers are unique and preserve exact row hashes',()=>{
 assert.deepEqual(data.sinhala_catalogue.map(r=>r.sinhala_number),Array.from({length:550},(_,i)=>i+1));
 const urls=new Set();
 for(const r of data.sinhala_catalogue){
  assert.equal(attest(r.usj.row),r.usj.sha256);
  assert.equal(+r.usj.row.number,r.sinhala_number);
  assert.equal(r.usj.url,'https://'+r.usj.row.host+r.usj.row.path);
  assert.ok(!urls.has(r.usj.url));urls.add(r.usj.url);
  assert.equal(attest(r.sinhala_script_index.row),r.sinhala_script_index.sha256);
  assert.equal(r.sinhala_script_index.row.number,r.sinhala_number);
 }
 // The source's formatting anomaly is retained exactly, not silently rewritten.
 assert.equal(data.sinhala_catalogue[500].usj.row.label,'501sambawa Jathakaya');
 assert.equal(data.sinhala_catalogue[46].sinhala_script_index.row.title,null);
 assert.equal(data.sinhala_catalogue[46].alternate_sinhala_title.status,'visually_verified_title_only');
});
test('complete separately numbered Pali catalogue and PTS locators',()=>{
 assert.deepEqual(data.pali_catalogue.map(p=>p.row.id),Array.from({length:547},(_,i)=>'ja'+(i+1)));
 for(const r of data.pali_catalogue){
  assert.equal(attest(r.row),r.sha256);assert.ok(r.row.title&&r.row.pts);
  assert.equal(r.url,'https://dhammatalks.net/suttacentral/sc2016/sc/pi/'+r.row.id+'.html');
 }
});
test('existing verified identity is never fabricated from equal catalogue title or equal number',()=>{
 const verified=data.sinhala_catalogue.filter(r=>r.crosswalk.status==='existing_verified');
 assert.equal(verified.length,corpus.stories.length);
 const known=new Map(corpus.stories.map(s=>[s.sinhalaNumber,s]));
 for(const r of verified){
  const s=known.get(r.sinhala_number);assert.ok(s);
  assert.equal(r.crosswalk.pali_id,s.id);
  assert.equal(r.usj.sha256,s.sources.find(s=>s.kind==='sinhala_catalog').sha256);
 }
 const validPali=new Set(data.pali_catalogue.map(p=>p.row.id));
 const alreadyVerified=new Set(verified.map(r=>r.crosswalk.pali_id));
 const pending=data.sinhala_catalogue.filter(r=>r.crosswalk.status==='needs_review');
 assert.equal(pending.length,520);
 for(const r of pending){
  assert.equal(r.crosswalk.pali_id,null);
  assert.ok(r.crosswalk.candidate_ids.every(id=>validPali.has(id)&&!alreadyVerified.has(id)));
 }
 assert.equal(pending.filter(r=>r.crosswalk.candidate_ids.length).length,84);
});
