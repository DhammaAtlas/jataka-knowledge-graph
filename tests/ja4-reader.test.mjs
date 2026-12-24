import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {auditJa4Reader} from '../scripts/ja4-reader-audit.mjs';
import {validateModernBook} from '../web/ja3-reader.mjs';
import {bookEntry} from '../web/book-manifest.mjs';
const read=async path=>JSON.parse(await readFile(new URL('../'+path,import.meta.url),'utf8'));
const corpus=await read('web/stories.json'),story=corpus.stories.find(s=>s.id==='ja4'),book=await read('web/data/books/ja4.json');
test('JA4 preserves all 47 archived paragraphs, separately reviewed modern Sinhala, exact canonical stanza and historic ledger',async()=>{const result=await auditJa4Reader(corpus);assert.equal(result.complete_english_paragraphs,47);assert.equal(result.modern_sinhala_draft_paragraphs,47);assert.equal(result.canonical_pali_lines,4);assert.equal(result.illustrations,1);assert.deepEqual(result.historic_sinhala,{rows:314,provisional:93,uncertain:209,nontext:10,boundaries:2,certified:0});assert.equal(result.historic_sinhala_transcription_certified,false);});
test('JA4 refuses missing prose, wrong Pali, altered translation receipt and historic certification',async()=>{for(const change of [b=>b.source_en.archive.paragraphs.pop(),b=>b.modern_sinhala.paragraphs.pop(),b=>b.verse.text+=' invented',b=>b.source_si.review.certified=1,b=>b.source_si.rows=[]]){const b=structuredClone(book);change(b);assert.throws(()=>validateModernBook(b,story,bookEntry('ja4')));}
 for(const change of [b=>b.source_en.archive.paragraphs[0]+=' invented',b=>b.modern_sinhala.paragraphs[0].source_paragraph_sha256='0'.repeat(64),b=>b.modern_sinhala.paragraphs[0].si+=' අලුතින් එකතු කළ පාඨය']){const b=structuredClone(book);change(b);await assert.rejects(auditJa4Reader(corpus,b));}});
