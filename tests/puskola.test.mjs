import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {validateBook,sceneIndex} from '../web/puskola-book.mjs';
import {auditReferenceBook} from '../scripts/puskola-audit.mjs';
const corpus=JSON.parse(readFileSync(new URL('../web/stories.json',import.meta.url))),story=corpus.stories.find(x=>x.id==='ja28');
const original=JSON.parse(readFileSync(new URL('../web/data/books/ja28.json',import.meta.url)));
test('reference has every exact source-scoped English paragraph, source line and canonical stanza',async()=>{const a=await auditReferenceBook(corpus);assert.equal(a.readers.ja28.complete_english_paragraphs,8);assert.equal(a.readers.ja28.sinhala_source_lines,75);assert.equal(a.readers.ja28.canonical_pali_lines,6);assert.equal(a.full_verified_stories,0);assert.equal(a.summary_only_stories,13);assert.equal(a.complete_abridged_entries,1);assert.equal(a.linked_external_narratives,1);assert.equal(a.full_english_edition,16);assert.equal(a.modern_sinhala_draft_complete,15);assert.equal(a.readers.ja28.sinhala_ocr_rows_sha256,'d980da379422806ff89adf66f63332602ffe62342c982348c0ae953fbc3a0701');});
test('reference refuses missing paragraph or repeated line',()=>{const b=structuredClone(original);b.scenes[1].english_paragraphs=[];assert.throws(()=>validateBook(b,story));const c=structuredClone(original);c.scenes[1].sinhala_ranges.push(c.scenes[0].sinhala_ranges[0]);assert.throws(()=>validateBook(c,story));});
test('reference refuses invented edge evidence or cross-story actor',()=>{const b=structuredClone(original);b.relations[0].quote='Invented';assert.throws(()=>validateBook(b,story));const c=structuredClone(original);c.relations[0].target='another-story';assert.throws(()=>validateBook(c,story));});
test('scene bookmark restore clamps invalid indices',()=>{assert.equal(sceneIndex(original,'4'),4);assert.equal(sceneIndex(original,'-1'),0);assert.equal(sceneIndex(original,'6'),0);assert.equal(sceneIndex(original,'abc'),0);});
test('quality distinguishes source coverage from full proofread text',()=>{const b=structuredClone(original);b.quality='full_verified';assert.throws(()=>validateBook(b,story));assert.equal(original.source_si.facsimiles.length,3);assert.equal(original.scenes.length,6);});
test('visual review covers all 75 exact OCR coordinates and discloses four unresolved readings',async()=>{
 const a=await auditReferenceBook(corpus);assert.equal(a.readers.ja28.sinhala_visually_compared_lines,75);
 assert.deepEqual(a.readers.ja28.sinhala_unresolved_lines,['137:21','137:23','137:37','138:13']);
 assert.equal(a.full_verified_stories,0);
 for(const change of [b=>b.proofreading.reviewed_lines.pop(),b=>b.proofreading.reviewed_lines[0].reading='invented',b=>b.proofreading.reviewed_lines.find(r=>r.status==='uncertain').uncertainty=null,b=>b.proofreading.unresolved_rows=0,b=>b.scenes[0].sinhala_draft+=' invented']){
  const b=structuredClone(original);change(b);assert.throws(()=>validateBook(b,story));
 }
});
test('scene carryovers preserve printed words without truncating a sentence',()=>{
 const care=original.scenes.find(s=>s.id==='care'),contest=original.scenes.find(s=>s.id==='contest'),kindness=original.scenes.find(s=>s.id==='kindness');
 assert.ok(care.sinhala_draft.endsWith('කියේය.'));assert.ok(contest.sinhala_draft.endsWith('හොත්තේය,'));assert.ok(kindness.sinhala_draft.startsWith('නන්දිවිශාල'));
 assert.ok(contest.sinhala_draft.includes('ඔසවාගෙණ'));assert.ok(care.sinhala_draft.includes('සදෘශවීම'));
});
