import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {auditJa6Reader} from '../scripts/ja6-reader-audit.mjs';
import {validateModernBook} from '../web/ja3-reader.mjs';
import {bookEntry} from '../web/book-manifest.mjs';
const read=async path=>JSON.parse(await readFile(new URL('../'+path,import.meta.url),'utf8'));
const corpus=await read('web/stories.json'),story=corpus.stories.find(s=>s.id==='ja6'),book=await read('web/data/books/ja6.json');
test('JA6 preserves all 23 archived paragraphs, separately reviewed modern Sinhala, exact canonical stanza and historic ledger',async()=>{const result=await auditJa6Reader(corpus);assert.equal(result.complete_english_paragraphs,23);assert.equal(result.modern_sinhala_draft_paragraphs,23);assert.equal(result.canonical_pali_lines,4);assert.equal(result.illustrations,1);assert.deepEqual(result.historic_sinhala,{rows:158,provisional:18,uncertain:136,nontext:2,boundaries:2,certified:0});assert.equal(result.historic_sinhala_transcription_certified,false);});
test('JA6 refuses missing prose, wrong Pali, altered translation receipt and historic certification',async()=>{for(const change of [b=>b.source_en.archive.paragraphs.pop(),b=>b.modern_sinhala.paragraphs.pop(),b=>b.verse.text+=' invented',b=>b.source_si.review.certified=1,b=>b.source_si.rows=[]]){const b=structuredClone(book);change(b);assert.throws(()=>validateModernBook(b,story,bookEntry('ja6')));}
 for(const change of [b=>b.source_en.archive.paragraphs[0]+=' invented',b=>b.modern_sinhala.paragraphs[0].source_paragraph_sha256='0'.repeat(64),b=>b.modern_sinhala.paragraphs[0].si+=' අලුතින් එකතු කළ පාඨය']){const b=structuredClone(book);change(b);await assert.rejects(auditJa6Reader(corpus,b));}});
