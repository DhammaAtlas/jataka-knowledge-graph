import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {attest,sha256,verifyAppearanceEvidence} from '../scripts/source-content.mjs';
const read=async p=>JSON.parse(await readFile(new URL('../'+p,import.meta.url),'utf8'));
const review=await read('packs/source-reviews/ja1.json'),prep=await read('packs/full-book-preparation/ja1.json'),corpus=await read('web/stories.json');
const story=corpus.stories.find(s=>s.id==='ja1');
test('JA1 review binds the prepared OCR rows, all source boundaries and seven flagged rows without promoting transcription',async()=>{
 assert.equal(review.ready_for_full_reader,false);assert.equal(review.quality.full_verified,false);assert.equal(review.quality.fully_proofread_rows,0);
 assert.equal(review.source_sinhala_1928.pdf_sha256,prep.source_si.pdf_sha256);
 assert.equal(attest(prep.source_si.rows),review.source_sinhala_1928.ocr_rows_sha256);
 assert.equal(review.source_sinhala_1928.ocr_object_refetched,true);
 assert.equal(review.source_sinhala_1928.preparation_replayed_byte_for_byte,true);
 assert.equal(review.source_sinhala_1928.ocr_sha256,prep.source_si.ocr_sha256);
 assert.equal(review.source_sinhala_1928.prepared_record_sha256,sha256(await readFile(new URL('../packs/full-book-preparation/ja1.json',import.meta.url))));
 assert.equal(review.source_sinhala_1928.pages.reduce((sum,p)=>sum+p.retained_ocr_rows,0),310);
 assert.deepEqual(review.source_sinhala_1928.pages.map(p=>p.pdf_page),[67,68,69,70,71,72,73,74]);
 assert.deepEqual(review.source_sinhala_1928.pages[0].source_bounds,[6,34]);
 assert.deepEqual(review.source_sinhala_1928.pages.at(-1).source_bounds,[0,13]);
 for(const row of review.row_reviews){const raw=prep.source_si.rows.find(r=>r.pdf_page===row.pdf_page&&r.ocr_line===row.ocr_line);assert.ok(raw);assert.equal(attest(raw),row.raw_row_sha256);assert.deepEqual(raw.bbox,row.bbox);assert.equal(raw.ocr_confidence,row.ocr_confidence);}
 assert.deepEqual(review.row_reviews.filter(r=>r.ocr_confidence<.85).map(r=>[r.pdf_page,r.ocr_line]),prep.source_si.rows.filter(r=>r.flags.includes('low_ocr_confidence')).map(r=>[r.pdf_page,r.ocr_line]));
 assert.ok(!JSON.stringify(review).includes('"ocr_text"'));assert.ok(!JSON.stringify(review).includes('"evidence_quote"'));
});
test('JA1 exact pinned canonical verse, commentary and existing role receipts remain separate',()=>{
 assert.deepEqual(review.source_pali.verified_refs,['ja1:2.1','ja1:2.2','ja1:2.3','ja1:2.4']);
 assert.equal(review.source_pali.explicit_nonverse_refs.length,6);assert.equal(review.source_en.paragraph_count,37);
 assert.equal(attest(prep.source_en.archive),review.source_en.sha256);
 assert.equal(verifyAppearanceEvidence(story,prep.source_en.archive),3);
 assert.deepEqual(story.characters.map(c=>[c.id,c.evidence?.paragraph]),[['first-merchant',29],['second-merchant',32],['deceivers',31]]);
 const changed=structuredClone(story);changed.characters[0].evidence.paragraph=28;
 assert.throws(()=>verifyAppearanceEvidence(changed,prep.source_en.archive),/receipt mismatch/);
});
