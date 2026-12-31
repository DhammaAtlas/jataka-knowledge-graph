import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {attest,sha256,verifyAppearanceEvidence} from './source-content.mjs';
import {validateJa3Book} from '../web/ja3-reader.mjs';
const root=new URL('../',import.meta.url);
export async function auditJa3Reader(corpus,provided=null){
 const story=corpus.stories.find(s=>s.id==='ja3'),book=validateJa3Book(provided??JSON.parse(await readFile(new URL('web/data/books/ja3.json',root),'utf8')),story);
 const en=story.sources.find(r=>r.kind==='commentary');
 assert.equal(attest(book.source_en.archive),en.sha256,'exact complete archived English edition');
 const pins={'first-hawker':8,'second-hawker':10,'grandmother':5,'granddaughter':6};assert.equal(story.characters.length,4);assert.equal(new Set(story.characters.map(c=>c.id)).size,4);
 for(const actor of story.characters){assert.ok(Object.hasOwn(pins,actor.id));assert.equal(actor.evidence?.paragraph,pins[actor.id]);assert.equal(actor.locator,'Chalmers I, story 3, archived commentary paragraph '+pins[actor.id]+'.');}
 assert.equal(verifyAppearanceEvidence(story,book.source_en.archive),4,'all four existing JA3 role receipts');
 for(const row of book.modern_sinhala.paragraphs)assert.equal(row.source_paragraph_sha256,sha256(book.source_en.archive.paragraphs[row.n-1]),'translation source paragraph fingerprint');
 const registry=JSON.parse(await readFile(new URL('web/illustration-index.json',root),'utf8')).stories.ja3.entries;
 for(const [k,art]of Object.entries(book.artwork)){
   const expected=registry[k];assert.ok(expected);for(const [field,value]of Object.entries(art))assert.deepEqual(value,expected[field],k+':'+field);
   assert.equal(sha256(await readFile(new URL('web/'+art.path,root))),art.asset.sha256);
   for(const pin of art.grounding.paragraphs)assert.equal(sha256(book.source_en.archive.paragraphs[pin.ordinal-1]),pin.sha256);
 }
 const prep=JSON.parse(await readFile(new URL('packs/full-book-preparation/ja3.json',root),'utf8'));
 assert.deepEqual(book.source_en,prep.source_en);assert.equal(book.source_si.pdf_sha256,prep.source_si.pdf_sha256);assert.equal(book.source_si.ocr_sha256,prep.source_si.ocr_sha256);
 // The unaltered visual audit stores only flags, not a released transcription.
 const visual=JSON.parse(await readFile(new URL('packs/full-book-preparation/ja3-visual-audit.json',root),'utf8'));assert.deepEqual(visual.checks.rows_by_status,{supported:book.source_si.review.provisional,uncertain:book.source_si.review.uncertain,nontext:book.source_si.review.nontext});assert.equal(visual.checks.certified_transcription_rows,0);assert.equal(visual.checks.public_facsimile_reuse_rights_confirmed,false);
 assert.equal(book.source_si.status,'link_only_ocr_needs_manual_review');assert.equal(book.source_si.review.certified,0);assert.equal(book.source_si.review.uncertain,70);
 return {story:'ja3',quality:book.quality,complete_english_paragraphs:15,modern_sinhala_draft_paragraphs:15,canonical_pali_lines:4,source_english_sha256:en.sha256,modern_sinhala_draft_sha256:sha256(JSON.stringify(book.modern_sinhala.paragraphs)),historic_sinhala:book.source_si.review,historic_sinhala_transcription_certified:false,historic_source_link_only:true,illustrations:2,source_scope:'1895 Chalmers archive complete paragraphs 1–15, pp.13–14; new Sinhala translation draft independently AI reviewed, not 1928 text. Historical PDF 77:16–79:30 remains link-only.'};
}
