import {auditJa17Reader} from './ja17-reader-audit.mjs';
import {auditJa16Reader} from './ja16-reader-audit.mjs';
import {auditJa15Reader} from './ja15-reader-audit.mjs';
import {auditJa14Reader} from './ja14-reader-audit.mjs';
import {auditJa13Reader} from './ja13-reader-audit.mjs';
import {auditJa12Reader} from './ja12-reader-audit.mjs';
import {auditJa11Reader} from './ja11-reader-audit.mjs';
import {auditJa10Reader} from './ja10-reader-audit.mjs';
import {auditJa6Reader} from './ja6-reader-audit.mjs';
import {auditJa7Reader} from './ja7-reader-audit.mjs';
import {auditJa8Reader} from './ja8-reader-audit.mjs';
import {auditJa9Reader} from './ja9-reader-audit.mjs';
import {auditJa462Linked} from './ja462-linked-audit.mjs';
import {auditJa5Reader} from './ja5-reader-audit.mjs';
import {auditJa4Reader} from './ja4-reader-audit.mjs';
import {auditJa1Reader} from './ja1-reader-audit.mjs';
import {auditJa3Reader} from './ja3-reader-audit.mjs';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {sha256,attest} from './source-content.mjs';
import {validateBook} from '../web/puskola-book.mjs';
import {bookManifest} from '../web/book-manifest.mjs';
import {readerStatus,summarizeReaders,validateReaderAudit} from '../web/reader-audit-model.mjs';
const web=new URL('../web/',import.meta.url);
export async function auditReferenceBook(corpus,commentary=null){
 const story=corpus.stories.find(x=>x.id==='ja28');
 const book=validateBook(JSON.parse(await readFile(new URL('data/books/ja28.json',web),'utf8')),story);
 const rows=book.scenes.flatMap(s=>s.sinhala_ranges.flatMap(r=>r.lines.map((text,i)=>({page:r.pdf_page,line:r.start_line+i,text}))));
 const expected=[...Array.from({length:20},(_,i)=>'137:'+(i+20)),...Array.from({length:42},(_,i)=>'138:'+i),...Array.from({length:13},(_,i)=>'139:'+i)];
 assert.deepEqual(rows.map(r=>r.page+':'+r.line),expected,'Sinhala scope must cover every narrative line once');
 assert.equal(book.source_si.pdf_sha256,'cb2745a7bf29eec2461d0b10d792c394a3b021a3f776fbc8ee3a82a9aaf84390');
 assert.equal(book.source_si.ocr_sha256,'7a9dc09fd20493af49fa771a3cc1be6330a427d7f416dc221c423e22265bd49d');
 const archive={title:story.sources[1].archive_title,pages:book.source_en.markers.pali,englishPages:book.source_en.markers.english,paragraphs:book.source_en.paragraphs};
 assert.equal(attest(archive),story.sources[1].sha256,'complete archived English edition content differs');
 if(commentary)assert.deepEqual(archive,commentary,'live source text differs from bundled complete English');
 for(const r of book.relations)assert.equal(sha256(book.source_en.paragraphs[r.paragraph-1]),r.paragraph_sha256,'relationship citation');
 for(const r of book.source_si.facsimiles)assert.equal(sha256(await readFile(new URL(r.path,web))),r.sha256,'facsimile hash');
 const illustrations=new Set(book.scenes.map(s=>s.image));
 for(const img of illustrations)assert.ok((await readFile(new URL(img,web))).length>10000);
 assert.equal(book.source_si.facsimiles.length,3);assert.equal(illustrations.size,4);
 assert.equal(book.quality,'full_coverage_ocr_needs_review','do not silently promote OCR');
 assert.equal(book.proofreading.reviewed_rows,75);assert.equal(book.proofreading.unresolved_rows,4);
 const auditors={ja3:auditJa3Reader,ja1:auditJa1Reader,ja4:auditJa4Reader,ja5:auditJa5Reader,ja6:auditJa6Reader,ja7:auditJa7Reader,ja8:auditJa8Reader,ja9:auditJa9Reader,ja10:auditJa10Reader,ja11:auditJa11Reader,ja12:auditJa12Reader,ja13:auditJa13Reader,ja14:auditJa14Reader,ja15:auditJa15Reader,ja16:auditJa16Reader,ja17:auditJa17Reader};
 const historical={story:'ja28',quality:book.quality,complete_english_paragraphs:archive.paragraphs.length,source_english_sha256:story.sources[1].sha256,historic_sinhala_transcription_certified:false,historic_source_link_only:false,illustrated_scenes:book.scenes.length,unique_ai_illustrations:illustrations.size,sinhala_source_lines:rows.length,sinhala_visually_compared_lines:book.proofreading.reviewed_rows,sinhala_unresolved_lines:book.proofreading.reviewed_lines.filter(r=>r.status==='uncertain').map(r=>r.pdf_page+':'+r.ocr_line),sinhala_review_sha256:sha256(JSON.stringify(book.proofreading.reviewed_lines)),canonical_pali_lines:book.verse.segments.length,directed_commentary_links:book.relations.length,editorial_thematic_links:book.related.length,source_scope:'Sinhala original PDF pages 137–139, printed 71–73, complete source boundaries. All 75 narrative rows visually compared at 280 DPI; four source readings unresolved. No claim of full proofread verification.',sinhala_ocr_rows_sha256:sha256(JSON.stringify(rows))};
 const readers={};
 for(const s of corpus.stories){
  const entry=Object.hasOwn(bookManifest,s.id)?bookManifest[s.id]:null, status=readerStatus(entry);
  let audited;
  if(s.id==='ja28')audited=historical;
  else if(entry){assert.ok(Object.hasOwn(auditors,s.id),'Manifest reader missing deterministic source audit: '+s.id);audited=await auditors[s.id](corpus);}
  else audited={story:s.id,quality:'summary_only',canonical_pali_lines:s.verse.segments.length,historic_sinhala_transcription_certified:false,historic_source_link_only:null,source_scope:'Existing verified selected canonical stanza, source receipts and editorial summary; no complete reader released.'};
  assert.equal(audited.story,s.id);
  readers[s.id]={...audited,reader_status:status,reader_available:Boolean(entry),adapter:entry?.adapter??null,english_paragraph_count:audited.complete_english_paragraphs??audited.complete_abridged_english_paragraphs??0,modern_sinhala_paragraph_count:audited.modern_sinhala_draft_paragraphs??audited.modern_sinhala_abridged_draft_paragraphs??0};
 }
 const linked_sources={ja462:await auditJa462Linked(corpus)};
 const report={schema_version:2,reference_story:'ja28',...summarizeReaders(readers,linked_sources),readers,linked_sources};
 validateReaderAudit(corpus,report);
 return report;
}
