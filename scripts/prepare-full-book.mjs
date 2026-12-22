/** Deterministic preparation, not automatic promotion into the public reader. */
import assert from 'node:assert/strict';
import {readFile,writeFile} from 'node:fs/promises';
import {gunzipSync} from 'node:zlib';
import {pathToFileURL} from 'node:url';
import {archivedCommentaryContent,attest,sha256,verifyCanonicalStanza} from './source-content.mjs';

export function decodePinnedPages(bytes,pin){
 assert.equal(sha256(bytes),pin.ocr_sha256,'OCR witness hash mismatch');
 const head=JSON.parse(gunzipSync(bytes.subarray(0,pin.ocr_header_bytes)).toString()+']}');
 assert.equal(head.format,'sinocr-project/1');
 assert.equal(head.source.pages,pin.pdf_pages);
 const index=head.index;
 assert.deepEqual(index.pages,Array.from({length:pin.pdf_pages},(_,i)=>i+1),'missing/reordered pages');
 assert.equal(index.len.length,index.pages.length);
 let offset=pin.ocr_header_bytes;
 const pages=new Map();
 for(const [i,page] of index.pages.entries()){
  const len=index.len[i];assert.ok(Number.isSafeInteger(len)&&len>0);
  const record=JSON.parse(gunzipSync(bytes.subarray(offset,offset+len)).toString().replace(/^,/, ''));
  offset+=len;assert.equal(record.page,page);assert.ok(Array.isArray(record.lines));
  for(const [n,row] of record.lines.entries()){
   assert.equal(row.id,page+'-'+n,'wrong OCR row id');
   assert.equal(typeof row.ocr.text,'string');
   assert.ok(Number.isFinite(row.ocr.conf)&&row.ocr.conf>=0&&row.ocr.conf<=1);
   assert.ok(Array.isArray(row.bbox)&&row.bbox.length===4&&row.bbox.every(Number.isFinite));
  }
  pages.set(page,record);
 }
 assert.equal(gunzipSync(bytes.subarray(offset)).toString(),']}','unexpected OCR trailer');
 return pages;
}
function assertBoundary(pages,point){
 assert.ok(Number.isSafeInteger(point.page)&&Number.isSafeInteger(point.line)&&point.line>=0);
 assert.equal(pages.get(point.page)?.lines[point.line]?.ocr.text,point.text,'source boundary moved');
}
export function boundedRows(pages,spec){
 for(const p of [spec.start,spec.end,spec.next_heading])assertBoundary(pages,p);
 assert.ok(spec.start.page<=spec.end.page&&spec.next_heading.page===spec.end.page&&spec.next_heading.line>spec.end.line);
 assert.equal(spec.visual_boundary_review.status,'boundaries_visually_checked');
 assert.deepEqual(spec.visual_boundary_review.pages,[spec.start.page,spec.end.page]);
 const rows=[];
 for(let page=spec.start.page;page<=spec.end.page;page++){
  const lines=pages.get(page)?.lines;assert.ok(lines?.length,'missing source page');
  const first=page===spec.start.page?spec.start.line:0;
  const last=page===spec.end.page?spec.end.line:lines.length-1;
  assert.ok(first<=last&&last<lines.length,'invalid row bounds');
  for(let line=first;line<=last;line++){
   const src=lines[line];
   rows.push({pdf_page:page,ocr_line:line,ocr_text:src.ocr.text,bbox:src.bbox,ocr_confidence:src.ocr.conf,
    review_status:'needs_manual_review',flags:src.ocr.conf<0.85?['low_ocr_confidence']:[]});
  }
 }
 return rows;
}
export function prepareRecord({story,spec,pin,pdfBytes,ocrBytes,canonicalBytes,englishHtml}){
 assert.equal(story.id,spec.id);assert.notEqual(story.id,'ja28','never overwrite reference book');
 assert.equal(sha256(pdfBytes),pin.pdf_sha256,'PDF witness hash mismatch');
 const pali=story.sources.find(x=>x.kind==='pali');
 const en=story.sources.find(x=>x.kind==='commentary');
 assert.equal(en.fingerprint,'sc2016-story-content-v1','unsupported or incomplete English witness');
 assert.equal(sha256(canonicalBytes),pali.sha256,'canonical source hash mismatch');
 const canon=JSON.parse(canonicalBytes);verifyCanonicalStanza(story,canon);
 const verseRefs=story.verse.segments.map(x=>x.ref);
 assert.equal(new Set([...verseRefs,...spec.nonverse_refs]).size,Object.keys(canon).length,'canonical classification missing/duplicated rows');
 assert.deepEqual([...verseRefs,...spec.nonverse_refs].sort(),Object.keys(canon).sort(),'unclassified canonical row');
 const english=archivedCommentaryContent(englishHtml,story.id,en);
 assert.equal(attest(english),en.sha256,'English witness hash mismatch');
 const rows=boundedRows(decodePinnedPages(ocrBytes,pin),spec);
 return {
  schema_version:1,id:story.id,status:'source_prepared_not_reader_ready',
  source_en:{title:en.title,url:en.url,sha256:en.sha256,archive:english,rights:'1895 public-domain translation; bounded historical witness, not an editorial retelling.'},
  source_pali:{url:pali.url,pin_url:pali.pin_url,sha256:pali.sha256,license:pali.license,verse_segments:story.verse.segments,nonverse_segments:spec.nonverse_refs.map(ref=>({ref,text:canon[ref]}))},
  source_si:{...pin,scope:{start:spec.start,end:spec.end,next_heading:spec.next_heading},visual_boundary_review:spec.visual_boundary_review,
   // Retain every row, including OCR ornament/header artifacts; never silently discard or correct.
   scope_note:'Every machine OCR row inside visually located print boundaries. Includes page furniture/ornament artifacts. All rows require visual/manual comparison before publication as a transcription.',
   rows,rows_sha256:attest(rows)},
  quality:{english_archive_paragraphs:english.paragraphs.length,canonical_verse_segments:verseRefs.length,canonical_nonverse_segments:spec.nonverse_refs.length,
   sinhalese_ocr_source_rows:rows.length,low_ocr_confidence_rows:rows.filter(r=>r.flags.length).length,visually_proofread_rows:0,manual_review_required_rows:rows.length,
   ready_for_full_reader:false}
 };
}
async function main(){
 const [id,pdf,ocr,canonical,english,out]=process.argv.slice(2);
 if(!id||!pdf||!ocr||!canonical||!english||!out)throw Error('Usage: node scripts/prepare-full-book.mjs <existing-story-id> <pinned-pdf> <pinned-ocr> <pinned-pali-json> <english-archive-html> <output>');
 const manifest=JSON.parse(await readFile(new URL('../packs/full-book-preparation/manifest.json',import.meta.url),'utf8'));
 const corpus=JSON.parse(await readFile(new URL('../web/stories.json',import.meta.url),'utf8'));
 const story=corpus.stories.find(s=>s.id===id),spec=manifest.stories.find(s=>s.id===id);
 assert.ok(story&&spec,'Only explicitly prepared existing summary-only stories are eligible');
 const [pdfBytes,ocrBytes,canonicalBytes,englishHtml]=await Promise.all([readFile(pdf),readFile(ocr),readFile(canonical),readFile(english,'utf8')]);
 const result=prepareRecord({story,spec,pin:manifest.sinhala_witness,pdfBytes,ocrBytes,canonicalBytes,englishHtml});
 await writeFile(out,JSON.stringify(result,null,2)+'\n',{flag:'wx'});
 console.log(JSON.stringify(result.quality,null,2));
}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href)await main();
