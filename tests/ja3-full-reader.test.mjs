import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {validateCorpus} from '../web/model.mjs';
import {validateJa3Book} from '../web/ja3-reader.mjs';
import {auditJa3Reader} from '../scripts/ja3-reader-audit.mjs';
const read=async p=>JSON.parse(await readFile(new URL('../'+p,import.meta.url),'utf8'));
const corpus=validateCorpus(await read('web/stories.json')),story=corpus.stories.find(s=>s.id==='ja3'),book=await read('web/data/books/ja3.json');
test('JA3 contains all 15 English and new Sinhala draft paragraphs exactly once, Pāli separately',async()=>{
  assert.equal(validateJa3Book(book,story),book);const a=await auditJa3Reader(corpus);
  assert.equal(a.complete_english_paragraphs,15);assert.equal(a.modern_sinhala_draft_paragraphs,15);assert.equal(a.canonical_pali_lines,4);
  assert.deepEqual(a.historic_sinhala,{rows:97,provisional:25,uncertain:70,nontext:2,certified:0});
  assert.equal(a.historic_source_link_only,true);assert.equal(a.historic_sinhala_transcription_certified,false);
  assert.equal(a.illustrations,2);assert.deepEqual(book.relations,[]);
  assert.ok(!Object.hasOwn(book.source_si,'rows')&&!Object.hasOwn(book.source_si,'facsimiles'));
});
test('JA3 refuses omitted, reordered, duplicated or fabricated source paragraph receipts',async()=>{
 for(const edit of [b=>b.source_en.archive.paragraphs.pop(),b=>b.scenes[0].english_paragraphs.reverse(),b=>b.scenes[0].english_paragraphs.push(1),b=>b.modern_sinhala.paragraphs.pop(),b=>b.source_en.archive.paragraphs[0]+=' alteration',b=>b.modern_sinhala.paragraphs[0].source_paragraph_sha256='0'.repeat(64)]){
  const bad=structuredClone(book);edit(bad);await assert.rejects(()=>auditJa3Reader(corpus,bad));
 }
});
test('JA3 refuses certifying historic OCR, cross-story image, or disguised modern translation',async()=>{
 for(const edit of [b=>b.source_si.review.certified=95,b=>b.source_si.review.uncertain=0,b=>b.modern_sinhala.status='certified',b=>b.modern_sinhala.label.en='Verified historic transcription',b=>b.artwork.mural.path='illustrations/ja28/frame.webp',b=>b.artwork.archival.asset.sha256='0'.repeat(64),b=>b.verse.text='invented']){
  const bad=structuredClone(book);edit(bad);await assert.rejects(()=>auditJa3Reader(corpus,bad));
 }
});
