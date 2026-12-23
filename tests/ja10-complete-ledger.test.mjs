import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {attest} from '../scripts/source-content.mjs';
const read=async p=>JSON.parse(await readFile(new URL('../'+p,import.meta.url),'utf8'));
test('JA10 complete quote-free triage retains all source pins and uncertainty',async()=>{
 const a=await read('packs/source-reviews/ja10-row-ledger.json'), pin=(await read('packs/full-book-preparation/manifest.json')).sinhala_witness, story=(await read('web/stories.json')).stories.find(s=>s.id==='ja10');
 assert.equal(a.story_id,'ja10');assert.equal(story.sinhalaNumber,10);assert.equal(a.source_pdf_sha256,pin.pdf_sha256);assert.equal(a.source_ocr_sha256,pin.ocr_sha256);assert.equal(a.ocr_pages_validated,914);
 assert.deepEqual(a.rows.map(r=>r.ref),[[98,16,41],[99,0,40],[100,0,14]].flatMap(([p,s,e])=>Array.from({length:e-s+1},(_,i)=>`${p}:${s+i}`)));
 assert.equal(a.row_hashes_sha256,'97dd640661543db265a98544d867a09b69fb4decb253cb6fb8dacbaa24435eff');assert.equal(attest(a.rows.map(r=>r.raw_ocr_row_sha256)),a.row_hashes_sha256);assert.equal(new Set(a.rows.map(r=>r.raw_ocr_row_sha256)).size,82);
 const counts={};for(const r of a.rows){assert.deepEqual(Object.keys(r).sort(),['bbox','classification','ocr_confidence','raw_ocr_row_sha256','ref'].sort());assert.match(r.raw_ocr_row_sha256,/^[a-f0-9]{64}$/);assert.ok(r.bbox.length===4&&r.bbox.every(Number.isFinite));assert.ok(r.ocr_confidence>=0&&r.ocr_confidence<=1);counts[r.classification]=(counts[r.classification]??0)+1;}
 assert.deepEqual(counts,{story_boundary:2,non_narrative_margin_or_ornament:7,provisional_character_change:12,visually_triaged_needs_manual_review:60,running_header:1});assert.equal(a.rows_count,82);assert.equal(a.narrative_count,72);assert.equal(a.fully_certified_rows,0);assert.equal(a.all_narrative_rows_pending,true);assert.deepEqual(a.rows.filter(r=>r.ocr_confidence<.85).map(r=>r.ref),a.low_confidence_rows);
 assert.equal(a.proposals.length,14);assert.equal(new Set(a.proposals.map(p=>p.ref)).size,12);for(const p of a.proposals){assert.deepEqual(Object.keys(p).sort(),['ref','type']);assert.equal(a.rows.find(r=>r.ref===p.ref).classification,'provisional_character_change');}assert.equal(a.scope.next_heading_exclusive,'100:15');assert.match(a.scope.note,/running header/);
 for(const [kind,key] of [['pali','verified_pali_sha256'],['commentary','commentary_sha256'],['sinhala_catalog','catalogue_sha256']])assert.equal(a[key],story.sources.find(x=>x.kind===kind).sha256);assert.deepEqual(a.canonical_stanza_refs,story.verse.segments.map(s=>s.ref));assert.equal(a.other_keys.length,11);assert.equal(a.commentary_paragraphs,14);assert.deepEqual(a.paragraph_pins_verified,story.characters.map(c=>c.evidence.paragraph));assert.match(a.limitations,/summary-only/);
});
