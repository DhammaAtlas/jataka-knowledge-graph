import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {correctionReceipt,correctionIssueURL,correctionIssueBase} from '../web/proofreading.mjs';
const book=JSON.parse(readFileSync(new URL('../web/data/books/ja28.json',import.meta.url)));
const uncertain=book.proofreading.reviewed_lines.filter(r=>r.status==='uncertain');
test('all four unresolved proposals refer to exact raw OCR and immutable original PDF/facsimile hashes',()=>{
 const receipts=uncertain.map(r=>correctionReceipt(book,r));
 assert.deepEqual(receipts.map(r=>r.line_ref),['137:21','137:23','137:37','138:13']);
 for(const receipt of receipts){
  assert.equal(receipt.source_sha256,'cb2745a7bf29eec2461d0b10d792c394a3b021a3f776fbc8ee3a82a9aaf84390');
  const source=book.scenes.flatMap(s=>s.sinhala_ranges).find(r=>r.pdf_page===receipt.pdf_page&&r.start_line<=Number(receipt.line_ref.split(':')[1])&&r.end_line>=Number(receipt.line_ref.split(':')[1]));
  assert.equal(receipt.original_ocr,source.lines[Number(receipt.line_ref.split(':')[1])-source.start_line]);
  assert.equal(receipt.facsimile_sha256,book.source_si.facsimiles.find(r=>r.pdf_page===receipt.pdf_page).sha256);
 }
});
test('correction draft has exact structured metadata, preserves Sinhala and safely encodes optional arbitrary note',()=>{
 const receipt=correctionReceipt(book,uncertain[0]),proposed='පරීක්ෂා කළ පේළිය',note='note & \n``` # issue';
 const url=new URL(correctionIssueURL(receipt,proposed,note));
 assert.equal(url.origin+url.pathname,correctionIssueBase);
 const body=url.searchParams.get('body'),metadata=JSON.parse(body.split('```json\n')[1].split('\n```')[0]);
 assert.deepEqual(metadata,{story_id:'ja28',line_ref:'137:21',original_ocr:receipt.original_ocr,proposed_sinhala:proposed,source_sha256:receipt.source_sha256,current_reading:receipt.current_reading,facsimile_sha256:receipt.facsimile_sha256,note});
 assert.match(body,/not a verified correction/);
 assert.equal(correctionIssueURL(receipt,'   '),null);
});
test('rejects resolved, unknown and unpinned receipts, never guessed crops',()=>{
 assert.equal(correctionReceipt(book,book.proofreading.reviewed_lines.find(r=>r.status!=='uncertain')),null);
 assert.equal(correctionReceipt(book,{pdf_page:999,ocr_line:1,status:'uncertain'}),null);
 for(const mutate of [b=>b.proofreading.source_pdf_sha256='0'.repeat(64),b=>b.source_si.facsimiles[0].sha256='unknown',b=>b.source_si.facsimiles[0].path='../invented.webp',b=>b.source_si.facsimiles=[]]){
  const changed=structuredClone(book);mutate(changed);assert.equal(correctionReceipt(changed,uncertain[0]),null);
 }
});
