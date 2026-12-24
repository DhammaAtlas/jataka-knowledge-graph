import {auditJa1Reader} from './ja1-reader-audit.mjs';
import {auditJa3Reader} from './ja3-reader-audit.mjs';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {sha256,attest} from './source-content.mjs';
import {validateBook} from '../web/puskola-book.mjs';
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
 const modern=await auditJa3Reader(corpus);
 const ja1=await auditJa1Reader(corpus);
 return {reference_story:'ja28',full_verified_stories:0,full_english_edition:3,modern_sinhala_draft_complete:2,complete_sinhala_facsimile:1,sinhala_transcription_needs_manual_review:1,summary_only_stories:corpus.stories.length-3,modern_translation_reader:modern,ja1_modern_translation_reader:ja1,illustrated_scenes:book.scenes.length,unique_ai_illustrations:illustrations.size,complete_english_paragraphs:archive.paragraphs.length,sinhala_source_lines:rows.length,sinhala_visually_compared_lines:book.proofreading.reviewed_rows,sinhala_unresolved_lines:book.proofreading.reviewed_lines.filter(r=>r.status==='uncertain').map(r=>r.pdf_page+':'+r.ocr_line),sinhala_review_sha256:sha256(JSON.stringify(book.proofreading.reviewed_lines)),canonical_pali_lines:book.verse.segments.length,directed_commentary_links:book.relations.length,editorial_thematic_links:book.related.length,source_scope:'Sinhala original PDF pages 137–139, printed 71–73, complete source boundaries. All 75 narrative rows visually compared at 280 DPI; four source readings unresolved. No claim of full proofread verification.',sinhala_ocr_rows_sha256:sha256(JSON.stringify(rows))};
}
