import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {auditJa1Reader} from '../scripts/ja1-reader-audit.mjs';
import {bookEntry,bookManifest,validateBookManifest} from '../web/book-manifest.mjs';
import {validateModernBook} from '../web/ja3-reader.mjs';
const read=async p=>JSON.parse(await readFile(new URL('../'+p,import.meta.url),'utf8'));
const corpus=await read('web/stories.json'),story=corpus.stories.find(s=>s.id==='ja1'),book=await read('web/data/books/ja1.json');
test('JA1 complete public-domain archive, new reviewed modern translation and historic scope remain distinct',async()=>{
 const a=await auditJa1Reader(corpus);assert.equal(a.complete_english_paragraphs,37);assert.equal(a.modern_sinhala_draft_paragraphs,37);assert.equal(a.canonical_pali_lines,4);assert.equal(a.historic_sinhala_transcription_certified,false);assert.equal(a.historic_source_link_only,true);
 assert.deepEqual(a.historic_sinhala,{rows:310,provisional:89,uncertain:210,nontext:9,boundaries:2,certified:0});
 assert.ok(!('rows' in book.source_si)&&!('facsimiles' in book.source_si));
});
test('JA1 fails closed for missing paragraph, wrong pin or false historic certification',async()=>{
 const b=structuredClone(book);b.modern_sinhala.paragraphs.pop();assert.throws(()=>validateModernBook(b,story,bookEntry('ja1')),/Invalid source-separated modern reader/);
 const p=structuredClone(book);p.modern_sinhala.paragraphs[0].source_paragraph_sha256='0'.repeat(64);await assert.rejects(auditJa1Reader(corpus,p));
 const c=structuredClone(book);c.source_si.review.certified=1;assert.throws(()=>validateModernBook(c,story,bookEntry('ja1')),/Invalid source-separated modern reader/);
 const source=structuredClone(book);source.source_si.rows=[];assert.throws(()=>validateModernBook(source,story,bookEntry('ja1')),/Invalid source-separated modern reader/);
});
test('boundary count is separate from nontext and validated without changing existing JA3 arithmetic',()=>{
 assert.equal(validateBookManifest(bookManifest),bookManifest);assert.equal(bookEntry('ja3').policy.historic.review.boundaries,undefined);
 const x=structuredClone(bookManifest);x.ja1.policy.historic.review.boundaries=-2;assert.throws(()=>validateBookManifest(x),/Invalid modern-edition policy/);
 const y=structuredClone(bookManifest);delete y.ja1.policy.historic.review.boundaries;assert.throws(()=>validateBookManifest(y),/Invalid modern-edition policy/);
});
