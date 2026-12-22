import assert from 'node:assert/strict';
import {test} from 'node:test';
import {readFile} from 'node:fs/promises';
import {boundedRows,decodePinnedPages,prepareRecord} from '../scripts/prepare-full-book.mjs';
import {attest} from '../scripts/source-content.mjs';
const load=async path=>JSON.parse(await readFile(new URL(path,import.meta.url),'utf8'));
const manifest=await load('../packs/full-book-preparation/manifest.json');
const corpus=await load('../web/stories.json');
for(const spec of manifest.stories)test(spec.id+' source preparation: complete stored boundary rows and existing source receipts',async()=>{
 const book=await load('../packs/full-book-preparation/'+spec.id+'.json');
 const story=corpus.stories.find(s=>s.id===spec.id);
 assert.equal(book.status,'source_prepared_not_reader_ready');
 assert.equal(book.quality.ready_for_full_reader,false);
 assert.equal(book.quality.visually_proofread_rows,0);
 assert.equal(book.source_en.sha256,story.sources.find(r=>r.kind==='commentary').sha256);
 assert.equal(attest(book.source_en.archive),book.source_en.sha256);
 assert.deepEqual(book.source_pali.verse_segments,story.verse.segments);
 assert.equal(book.source_pali.sha256,story.sources.find(r=>r.kind==='pali').sha256);
 assert.deepEqual(book.source_pali.nonverse_segments.map(x=>x.ref),spec.nonverse_refs);
 assert.equal(book.source_si.pdf_sha256,manifest.sinhala_witness.pdf_sha256);
 assert.equal(book.source_si.ocr_sha256,manifest.sinhala_witness.ocr_sha256);
 const {rows}=book.source_si;
 assert.equal(book.source_si.rows_sha256,attest(rows));
 assert.equal(rows.length,book.quality.sinhalese_ocr_source_rows);
 assert.equal(rows.length,book.quality.manual_review_required_rows);
 assert.equal(rows.filter(r=>r.ocr_confidence<.85).length,book.quality.low_ocr_confidence_rows);
 assert.ok(rows.every(r=>r.review_status==='needs_manual_review'));
 assert.deepEqual([rows[0].pdf_page,rows[0].ocr_line,rows[0].ocr_text],[spec.start.page,spec.start.line,spec.start.text]);
 assert.deepEqual([rows.at(-1).pdf_page,rows.at(-1).ocr_line,rows.at(-1).ocr_text],[spec.end.page,spec.end.line,spec.end.text]);
 for(let i=1;i<rows.length;i++){
  const a=rows[i-1],b=rows[i];assert.ok(a.pdf_page===b.pdf_page&&a.ocr_line+1===b.ocr_line||a.pdf_page+1===b.pdf_page&&b.ocr_line===0);
 }
});
test('missing page, wrong bound, absent visual review all fail closed',()=>{
 const r=(text,conf=.9)=>({ocr:{text,conf},bbox:[1,1,2,2]});
 const pages=new Map([[1,{lines:[r('title'),r('a')]}],[2,{lines:[r('b',.7),r('end'),r('next')]}]]);
 const spec={start:{page:1,line:0,text:'title'},end:{page:2,line:1,text:'end'},next_heading:{page:2,line:2,text:'next'},visual_boundary_review:{status:'boundaries_visually_checked',pages:[1,2]}};
 const rows=boundedRows(pages,spec);assert.equal(rows.length,4);assert.deepEqual(rows[2].flags,['low_ocr_confidence']);
 assert.throws(()=>boundedRows(new Map([[1,pages.get(1)]]),spec),/boundary/);
 assert.throws(()=>boundedRows(pages,{...spec,end:{...spec.end,text:'invented'}}),/boundary/);
 assert.throws(()=>boundedRows(pages,{...spec,visual_boundary_review:{status:'unchecked'}}));
});
test('wrong OCR and PDF bytes refused before parsing or publishing',()=>{
 assert.throws(()=>decodePinnedPages(Buffer.from('wrong'),manifest.sinhala_witness),/OCR witness hash mismatch/);
 assert.throws(()=>prepareRecord({story:corpus.stories.find(s=>s.id==='ja1'),spec:manifest.stories[0],pin:manifest.sinhala_witness,pdfBytes:Buffer.from('wrong')}),/PDF witness hash mismatch/);
});
