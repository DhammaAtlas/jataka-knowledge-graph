import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {attest,sha256} from './source-content.mjs';
import {validateModernBook} from '../web/ja3-reader.mjs';
import {bookEntry} from '../web/book-manifest.mjs';
const root=new URL('../',import.meta.url);
const bytes=path=>readFile(new URL(path,root));
const json=async path=>JSON.parse(await bytes(path));
export async function auditJa10Reader(corpus,provided=null){
 const id='ja10',story=corpus.stories.find(s=>s.id===id),entry=bookEntry(id),book=validateModernBook(provided??await json('web/'+entry.path),story,entry);
 assert.equal(entry.policy.verseParagraph,12);assert.equal(book.entry_scope,undefined);
 const prepPath='packs/full-book-preparation/'+id+'.json',prep=await json(prepPath),ledger=await json('packs/source-reviews/'+id+'-row-ledger.json');
 const en=story.sources.find(r=>r.kind==='commentary'),pi=story.sources.find(r=>r.kind==='pali');
 assert.equal(attest(book.source_en.archive),en.sha256);assert.deepEqual(book.source_en,prep.source_en);
 assert.equal(book.source_en.archive.paragraphs.length,14);assert.equal(book.modern_sinhala.paragraphs.length,14);
 assert.match(book.source_en.archive.paragraphs[11],/^The man who guards not/);
 assert.equal(prep.source_pali.sha256,pi.sha256);assert.deepEqual(prep.source_pali.verse_segments,story.verse.segments);
 assert.deepEqual(prep.source_pali.nonverse_segments.map(r=>r.ref),ledger.other_keys);
 for(const row of book.modern_sinhala.paragraphs)assert.equal(row.source_paragraph_sha256,sha256(book.source_en.archive.paragraphs[row.n-1]));
 const registry=(await json('web/illustration-index.json')).stories[id];
 for(const [key,art]of Object.entries(book.artwork)){
  const expected=registry.entries[key];assert.ok(expected);for(const [field,value]of Object.entries(art))assert.deepEqual(value,expected[field],key+':'+field);
  assert.equal(sha256(await bytes('web/'+art.path)),art.asset.sha256);
  for(const p of art.grounding.paragraphs)assert.equal(sha256(book.source_en.archive.paragraphs[p.ordinal-1]),p.sha256);
 }
 const source=book.source_si;
 assert.equal(source.pdf_sha256,prep.source_si.pdf_sha256);assert.equal(source.ocr_sha256,prep.source_si.ocr_sha256);
 assert.equal(source.pdf_sha256,ledger.source_pdf_sha256);assert.equal(source.ocr_sha256,ledger.source_ocr_sha256);
 assert.equal(prep.source_si.source_ocr_rows_sha256,ledger.prepared_row_array_sha256);assert.equal(prep.source_si.row_hashes_sha256,ledger.row_hashes_sha256);
 assert.equal(attest(ledger.rows.map(r=>r.raw_ocr_row_sha256)),ledger.row_hashes_sha256);
 const counts={};for(const r of ledger.rows)counts[r.classification]=(counts[r.classification]??0)+1;
 assert.deepEqual(counts,{story_boundary:2,visually_triaged_needs_manual_review:60,provisional_character_change:12,running_header:1,non_narrative_margin_or_ornament:7});
 assert.equal(ledger.fully_certified_rows,0);assert.equal(ledger.all_narrative_rows_pending,true);
 const categories={rows:ledger.rows.length,provisional:0,uncertain:counts.visually_triaged_needs_manual_review+counts.provisional_character_change,nontext:counts.running_header+counts.non_narrative_margin_or_ornament,boundaries:counts.story_boundary,certified:0};
 assert.deepEqual(source.review,categories);assert.deepEqual(source.review,{rows:82,provisional:0,uncertain:72,nontext:8,boundaries:2,certified:0});
 assert.deepEqual(source.scope,{start:[98,16],end:[100,14],next_heading:[100,15]});assert.deepEqual(source.scope,Object.fromEntries(Object.entries(prep.source_si.scope).map(([k,x])=>[k,[x.page,x.line]])));
 assert.equal(source.status,'link_only_ocr_needs_manual_review');assert.ok(!Object.hasOwn(source,'rows')&&!Object.hasOwn(source,'facsimiles'));
 const review=await json('packs/full-book-preparation/'+id+'-modern-review.json');
 assert.equal(review.status,'modern_translation_draft_ai_reviewed_not_certified');assert.equal(review.source_sha256,en.sha256);assert.equal(review.historic_certified_rows,0);
 assert.equal(review.reviewed_final_paragraphs,14);assert.equal(review.material_fidelity_errors_found_in_final_review,0);
 assert.equal(review.source_preparation_sha256,sha256(await bytes(prepPath)));
 assert.deepEqual(review.paragraphs,book.modern_sinhala.paragraphs.map(r=>({n:r.n,source_paragraph_sha256:r.source_paragraph_sha256,modern_sinhala_sha256:sha256(r.si)})));
 const diagnosisPath='packs/source-reviews/ja10-ocr-diagnosis.json',diagnosis=await json(diagnosisPath);
 assert.equal(diagnosis.ledger_sha256,sha256(await bytes('packs/source-reviews/ja10-row-ledger.json')));assert.deepEqual(diagnosis.review_status_unchanged,source.review);assert.equal(diagnosis.status,'diagnostic_only_no_ocr_promotions');
 return {ocr_diagnosis:{status:diagnosis.status,ledger_sha256:diagnosis.ledger_sha256,diagnosis_sha256:sha256(await bytes(diagnosisPath)),narrative_confidence:diagnosis.narrative_confidence,finding:diagnosis.finding,limitations:diagnosis.limitations},story:id,quality:book.quality,complete_english_paragraphs:14,modern_sinhala_draft_paragraphs:14,canonical_pali_lines:book.verse.segments.length,source_english_sha256:en.sha256,modern_sinhala_draft_sha256:sha256(JSON.stringify(book.modern_sinhala.paragraphs)),historic_sinhala:source.review,historic_sinhala_transcription_certified:false,historic_source_link_only:true,illustrations:Object.keys(book.artwork).length,source_scope:'1895 Chalmers archive complete paragraphs 1–14; independently AI-reviewed modern Sinhala draft, not 1928 text. Historic PDF 98:16–100:14 link-only; all 72 narrative rows remain uncertain; no historical OCR certification.'};
}
