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

test('JA1 five newly illustrated scenes use only exact scene paragraph receipts',async()=>{
 const {selectSceneArtwork}=await import('../web/ja3-reader.mjs');
 const {createHash}=await import('node:crypto'),hash=x=>createHash('sha256').update(x).digest('hex');
 const projection={source_en:book.source_en,modern_sinhala:book.modern_sinhala,source_si:book.source_si,verse:book.verse,relations:book.relations,cover_image:book.cover_image,scenes:book.scenes.map(({artwork,...s})=>s),legacyArt:{archival:book.artwork.archival,mural:book.artwork.mural}};
 const expected={occasion:3,refuges:18,transition:21,foolish:29,teaching:34};
 for(const [id,n] of Object.entries(expected)){
   const scene=book.scenes.find(s=>s.id===id),key='scene-'+id,art=selectSceneArtwork(book,scene,'archival');
   assert.equal(art,book.artwork[key]);assert.deepEqual(art.grounding.paragraphs,[{ordinal:n,sha256:hash(book.source_en.archive.paragraphs[n-1])}]);assert.ok(scene.english_paragraphs.includes(n));
   assert.equal(hash(await readFile(new URL('../web/'+art.path,import.meta.url))),art.asset.sha256);
   assert.ok(art.label.en.includes('not historical evidence'));assert.ok(art.label.si.includes('ඓතිහාසික සාක්ෂියක් නොවේ'));
   const invalid={...scene,artwork:['scene-'+(id==='occasion'?'teaching':'occasion')]};
   assert.equal(selectSceneArtwork(book,invalid,'archival'),null,'no mismatched illustration fallback');
 }
 assert.equal(selectSceneArtwork(book,book.scenes.find(s=>s.id==='wise'),'archival'),book.artwork.archival);
 assert.equal((await auditJa1Reader(corpus)).illustrations,7);
 assert.equal(hash(JSON.stringify(projection)), '3f3481a5877172b94c53c59f71045678a517dca9ff85a4513523214583f40544');
});
