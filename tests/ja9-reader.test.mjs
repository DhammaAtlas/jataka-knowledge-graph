import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {auditJa9Reader} from '../scripts/ja9-reader-audit.mjs';
import {bookManifest} from '../web/book-manifest.mjs';
const json=async path=>JSON.parse(await readFile(new URL('../'+path,import.meta.url),'utf8'));
const corpus=await json('web/stories.json'),book=await json('web/data/books/ja9.json');
test('JA9 independently reviewed full modern reader is exact and preserves source layers',async()=>{
 const report=await auditJa9Reader(corpus);
 assert.equal(report.complete_english_paragraphs,11);
 assert.equal(report.modern_sinhala_draft_paragraphs,11);
 assert.equal(report.canonical_pali_lines,4);
 assert.deepEqual(report.historic_sinhala,{rows:70,provisional:24,uncertain:36,nontext:8,boundaries:2,certified:0});
 assert.equal(report.historic_source_link_only,true);
 assert.equal(bookManifest.ja9.policy.verseParagraph,9);
 assert.equal(book.verse.ref,'ja9:1.1');
 assert.deepEqual(book.scenes.flatMap(x=>x.english_paragraphs),Array.from({length:11},(_,i)=>i+1));
});
test('JA9 source and review checks fail closed on altered English, Sinhala draft, historic certification or artwork receipt',async()=>{
 for(const mutate of [
  b=>b.source_en.archive.paragraphs[4]+=' invented ending',
  b=>b.modern_sinhala.paragraphs[4].si+=' වෙනස් පාඨයකි.',
  b=>b.source_si.review.certified=1,
  b=>b.artwork.mural.grounding.paragraphs[0].sha256='0'.repeat(64)
 ]){const b=structuredClone(book);mutate(b);await assert.rejects(auditJa9Reader(corpus,b));}
});
