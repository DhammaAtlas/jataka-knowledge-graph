import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {auditJa7Reader} from '../scripts/ja7-reader-audit.mjs';
import {validateModernBook} from '../web/ja3-reader.mjs';
import {bookEntry} from '../web/book-manifest.mjs';
const read=async path=>JSON.parse(await readFile(new URL('../'+path,import.meta.url),'utf8'));
const corpus=await read('web/stories.json'),story=corpus.stories.find(s=>s.id==='ja7'),book=await read('web/data/books/ja7.json');
test('JA7 preserves all 14 archived paragraphs, separately reviewed modern Sinhala, exact canonical stanza and historic ledger',async()=>{const result=await auditJa7Reader(corpus);assert.equal(result.complete_english_paragraphs,14);assert.equal(result.modern_sinhala_draft_paragraphs,14);assert.equal(result.canonical_pali_lines,4);assert.equal(result.illustrations,1);assert.deepEqual(result.historic_sinhala,{rows:74,provisional:19,uncertain:51,nontext:2,boundaries:2,certified:0});assert.equal(result.historic_sinhala_transcription_certified,false);});
test('JA7 refuses missing prose, wrong Pali, altered translation receipt and historic certification',async()=>{for(const change of [b=>b.source_en.archive.paragraphs.pop(),b=>b.modern_sinhala.paragraphs.pop(),b=>b.verse.text+=' invented',b=>b.source_si.review.certified=1,b=>b.source_si.rows=[]]){const b=structuredClone(book);change(b);assert.throws(()=>validateModernBook(b,story,bookEntry('ja7')));}
 for(const change of [b=>b.source_en.archive.paragraphs[0]+=' invented',b=>b.modern_sinhala.paragraphs[0].source_paragraph_sha256='0'.repeat(64),b=>b.modern_sinhala.paragraphs[0].si+=' අලුතින් එකතු කළ පාඨය']){const b=structuredClone(book);change(b);await assert.rejects(auditJa7Reader(corpus,b));}});

test('Only the explicitly gated family reader opts in; prior JA28 and other full readers retain their original launch behavior',()=>{assert.equal(bookEntry('ja7').policy.familyOptIn,true);assert.ok(story.familyExcerpt&&story.contentNote);for(const id of ['ja28','ja1','ja3','ja4','ja5','ja6'])assert.notEqual(bookEntry(id).policy?.familyOptIn,true);});
