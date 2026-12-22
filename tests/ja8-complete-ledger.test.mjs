import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {attest} from '../scripts/source-content.mjs';
const read=async p=>JSON.parse(await readFile(new URL('../'+p,import.meta.url),'utf8'));
test('JA8 complete quote-free audit covers 27 exact rows with abridged commentary scope',async()=>{
 const a=await read('packs/source-reviews/ja8-row-ledger.json'),pin=(await read('packs/full-book-preparation/manifest.json')).sinhala_witness;
 const story=(await read('web/stories.json')).stories.find(s=>s.id==='ja8');
 assert.equal(a.source_pdf_sha256,pin.pdf_sha256);assert.equal(a.source_ocr_sha256,pin.ocr_sha256);
 assert.equal(a.source_ocr_rows_sha256,'bbc24d16e9e30a066d69fb2c1dd0de8a426aa9bfc6fe03dfe4071a177365ffab');
 const ids=Array.from({length:27},(_,i)=>[96,i]);assert.deepEqual(a.rows.map(r=>[r.pdf_page,r.ocr_line]),ids);
 assert.equal(a.complete_row_triage,true);assert.equal(a.ready_for_full_reader,false);assert.equal(a.fully_proofread_rows,0);
 assert.equal(a.row_hashes_sha256,'5f2ecdddd48f1262a615ba142afff76bdfddd415e3843bb0297bfdcaa1b7535d');
 assert.equal(attest(a.rows.map(r=>r.raw_ocr_row_sha256)),a.row_hashes_sha256);
 assert.equal(new Set(a.rows.map(r=>r.raw_ocr_row_sha256)).size,27);
 const counts={};for(const row of a.rows){
  assert.deepEqual(Object.keys(row).sort(),['bbox','classification','note','ocr_confidence','ocr_line','pdf_page','raw_ocr_row_sha256'].sort());
  assert.match(row.raw_ocr_row_sha256,/^[a-f0-9]{64}$/);assert.ok(row.bbox.length===4&&row.bbox.every(Number.isFinite));
  assert.ok(row.ocr_confidence>=0&&row.ocr_confidence<=1);assert.ok(row.note.trim());counts[row.classification]=(counts[row.classification]??0)+1;
 }
 assert.deepEqual(counts,a.counts);assert.equal(counts.provisional_lexical_support,11);assert.equal(counts.uncertain_glyphs,13);
 assert.equal(counts.non_narrative_ornament,1);assert.equal(counts.title_boundary+counts.boundary_closing,2);
 assert.deepEqual(a.low_confidence_rows,[[96,1]]);
 assert.deepEqual(a.rows.filter(r=>r.ocr_confidence<.85).map(r=>[r.pdf_page,r.ocr_line]),a.low_confidence_rows);
 assert.deepEqual(a.scope.next_heading_exclusive,{page:96,line:28});
 assert.deepEqual(a.scope.excluded_after_closing.map(r=>[r.page,r.line]),[[96,27]]);
 for(const [kind,key] of [['pali','pali_sha256'],['commentary','commentary_sha256'],['sinhala_catalog','catalogue_sha256']])assert.equal(a.source_refs[key],story.sources.find(x=>x.kind===kind).sha256);
 assert.deepEqual(a.source_refs.canonical_verse_refs,story.verse.segments.map(s=>s.ref));
 assert.deepEqual(a.source_refs.canonical_nonverse_refs,['ja8:0.1','ja8:0.2','ja8:0.3','ja8:0.4','ja8:2.1']);
 assert.equal(a.source_refs.commentary_paragraph_count,5);assert.equal(a.source_refs.paragraph_pinned_appearances,3);
 assert.deepEqual(a.source_refs.distinct_appearance_paragraphs,[2,5]);assert.match(a.source_refs.commentary_scope,/JA462/);
 assert.match(a.rows[6].note,/different stanza/);assert.match(a.rows[15].note,/First-person/);
 assert.match(a.rows[24].note,/not independently verified event/);
});
