import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {attest,sha256} from './source-content.mjs';
import {validateModernBook} from '../web/ja3-reader.mjs';
import {bookEntry} from '../web/book-manifest.mjs';
const root=new URL('../',import.meta.url);
const bytes=path=>readFile(new URL(path,root));
const json=async path=>JSON.parse(await bytes(path));
export async function auditJa13Reader(corpus,provided=null){
 const id='ja13',story=corpus.stories.find(s=>s.id===id),entry=bookEntry(id),book=validateModernBook(provided??await json('web/'+entry.path),story,entry);
 assert.equal(entry.policy.verseParagraph,7);assert.equal(book.entry_scope,undefined);assert.equal(entry.policy.familyOptIn,true);assert.ok(story.familyExcerpt&&story.contentNote);
 const prepPath='packs/full-book-preparation/'+id+'.json',prep=await json(prepPath),ledger=await json('packs/source-reviews/'+id+'-row-ledger.json');
 const en=story.sources.find(r=>r.kind==='commentary'),pi=story.sources.find(r=>r.kind==='pali');
 assert.equal(attest(book.source_en.archive),en.sha256);assert.deepEqual(book.source_en,prep.source_en);
 assert.equal(book.source_en.archive.paragraphs.length,11);assert.equal(book.modern_sinhala.paragraphs.length,11);
 assert.match(book.source_en.archive.paragraphs[6],/^Cursed be the dart of love/);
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
 assert.equal(prep.source_si.source_ocr_rows_sha256,ledger.source_ocr_rows_sha256);assert.equal(prep.source_si.row_hashes_sha256,ledger.row_hashes_sha256);
 assert.equal(attest(ledger.rows.map(r=>r.raw_ocr_row_sha256)),ledger.row_hashes_sha256);
 const counts={};for(const r of ledger.rows)counts[r.classification]=(counts[r.classification]??0)+1;
 assert.deepEqual(counts,{title_boundary:1,provisional_lexical_support:51,uncertain_glyphs_or_joins:1,tentative_correction_candidate:9,non_narrative_ornament:2,non_narrative_running_header:1,closing_boundary:1});
 assert.equal(ledger.fully_certified_rows,0);assert.equal(ledger.all_narrative_rows_pending,true);assert.equal(ledger.proposed_correction_count,10);assert.equal(ledger.proposed_row_count,10);assert.deepEqual(ledger.proposal_boundary_rows,['110:2']);
 const categories={rows:ledger.rows.length,provisional:counts.provisional_lexical_support,uncertain:counts.uncertain_glyphs_or_joins+counts.tentative_correction_candidate,nontext:counts.non_narrative_ornament+counts.non_narrative_running_header,boundaries:counts.title_boundary+counts.closing_boundary,certified:0};
 assert.deepEqual(source.review,categories);assert.deepEqual(source.review,{rows:66,provisional:51,uncertain:10,nontext:3,boundaries:2,certified:0});
 assert.deepEqual(source.scope,{start:[110,2],end:[111,22],next_heading:[111,25]});assert.deepEqual(source.scope,Object.fromEntries(Object.entries(prep.source_si.scope).map(([k,x])=>[k,[x.page,x.line]])));
 assert.equal(source.status,'link_only_ocr_needs_manual_review');assert.ok(!Object.hasOwn(source,'rows')&&!Object.hasOwn(source,'facsimiles'));
 const review=await json('packs/full-book-preparation/'+id+'-modern-review.json');
 assert.equal(review.status,'modern_translation_draft_ai_reviewed_not_certified');assert.equal(review.source_sha256,en.sha256);assert.equal(review.historic_certified_rows,0);
 assert.equal(review.reviewed_final_paragraphs,11);assert.equal(review.material_fidelity_errors_found_in_final_review,0);
 assert.equal(review.source_preparation_sha256,sha256(await bytes(prepPath)));
 assert.deepEqual(review.paragraphs,book.modern_sinhala.paragraphs.map(r=>({n:r.n,source_paragraph_sha256:r.source_paragraph_sha256,modern_sinhala_sha256:sha256(r.si)})));
 return {story:id,quality:book.quality,complete_english_paragraphs:11,modern_sinhala_draft_paragraphs:11,canonical_pali_lines:book.verse.segments.length,source_english_sha256:en.sha256,modern_sinhala_draft_sha256:sha256(JSON.stringify(book.modern_sinhala.paragraphs)),historic_sinhala:source.review,historic_sinhala_transcription_certified:false,historic_source_link_only:true,illustrations:Object.keys(book.artwork).length,source_scope:'1895 Chalmers archive complete paragraphs 1–11; independently AI-reviewed modern Sinhala draft, not 1928 text. Historic PDF 110:2–111:22 link-only; 51 provisional lexical-support and 10 uncertain narrative rows, all 61 require review; no historical OCR certification.'};
}
