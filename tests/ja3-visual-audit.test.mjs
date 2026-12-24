import {readFile} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import test from 'node:test';
import assert from 'node:assert/strict';
const sha256=x=>createHash('sha256').update(x).digest('hex');
const base=new URL('../packs/full-book-preparation/',import.meta.url);
const preparedBytes=await readFile(new URL('ja3.json',base));
const prepared=JSON.parse(preparedBytes);
const audit=JSON.parse(await readFile(new URL('ja3-visual-audit.json',base),'utf8'));
test('JA3 visual audit preserves all exact prepared row IDs, bounding boxes and text hashes',()=>{
 assert.equal(audit.source_preparation_sha256,sha256(preparedBytes));
 assert.equal(audit.source_pdf_sha256,prepared.source_si.pdf_sha256);
 assert.equal(audit.source_ocr_sha256,prepared.source_si.ocr_sha256);
 assert.equal(audit.english_normalized_sha256,prepared.source_en.sha256);
 assert.equal(audit.pali_sha256,prepared.source_pali.sha256);
 assert.equal(audit.row_reviews.length,97);
 for(const [i,row] of prepared.source_si.rows.entries()){
  const review=audit.row_reviews[i];
  assert.equal(review.line_ref,row.pdf_page+':'+row.ocr_line);
  assert.deepEqual(review.ocr_bbox,row.bbox);
  assert.equal(review.ocr_text_sha256,sha256(row.ocr_text));
  assert.equal(review.ocr_confidence,row.ocr_confidence);
  assert.ok(review.reason_en.length>10);
  const [left,top,right,bottom]=review.review_crop_render_pixels;
  assert.deepEqual([left,right],[0,audit.render_size_pixels[0]]);
  assert.equal(top,Math.max(0,Math.floor(row.bbox[1]*2744/3000)-4));
  assert.equal(bottom,Math.min(2744,Math.ceil(row.bbox[3]*2744/3000)+4));
  assert.ok(bottom>top);
  assert.equal(row.review_status,'needs_manual_review');
 }
});
test('JA3 visual audit is explicitly provisional, keeps all uncertainty and remains outside the published reader',async()=>{
 const count={supported:0,uncertain:0,nontext:0};
 for(const row of audit.row_reviews){
  assert.ok(Object.hasOwn(count,row.status));count[row.status]++;
  assert.equal(row.specialist_confirmation_required,row.status!=='nontext');
  assert.equal(row.reading,undefined,'must not silently replace OCR with a proposed reading');
 }
 assert.deepEqual(count,{supported:25,uncertain:70,nontext:2});
 assert.deepEqual(count,audit.checks.rows_by_status);
 assert.deepEqual(audit.row_reviews.filter(r=>r.status==='nontext').map(r=>r.line_ref),['77:17','78:42']);
 assert.ok(audit.row_reviews.filter(r=>r.status==='uncertain').every(r=>r.ocr_confidence>=0.85));
 assert.equal(audit.checks.certified_transcription_rows,0);
 assert.equal(audit.checks.ready_for_full_reader,false);
 assert.equal(audit.checks.public_facsimile_reuse_rights_confirmed,false);
 const {bookIndex}=await import('../web/puskola-book.mjs');
 assert.equal(bookIndex.ja3,'data/books/ja3.json');
 const b=JSON.parse(await readFile(new URL('../web/data/books/ja3.json',import.meta.url),'utf8'));
 assert.equal(b.source_si.status,'link_only_ocr_needs_manual_review');assert.equal(b.source_si.review.certified,0);assert.equal(b.source_si.review.uncertain,70);assert.equal(b.modern_sinhala.status,'complete_modern_translation_draft_ai_reviewed_not_certified');
});
