import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {attest} from '../scripts/source-content.mjs';
const read=async path=>JSON.parse(await readFile(new URL('../'+path,import.meta.url),'utf8'));
const prep=await read('packs/full-book-preparation/ja1.json');
const ledger=await read('packs/source-reviews/ja1-row-ledger.json');
test('JA1 complete visual triage ledger binds all 310 existing source rows without certifying transcription',()=>{
 const raw=prep.source_si.rows;
 assert.equal(ledger.source_pdf_sha256,prep.source_si.pdf_sha256);
 assert.equal(ledger.source_ocr_rows_sha256,attest(raw));
 assert.equal(ledger.complete_row_triage,true);assert.equal(ledger.ready_for_full_reader,false);assert.equal(ledger.fully_proofread_rows,0);
 assert.equal(ledger.rows.length,310);assert.equal(raw.length,310);
 assert.deepEqual(ledger.rows.map(r=>[r.pdf_page,r.ocr_line]),raw.map(r=>[r.pdf_page,r.ocr_line]));
 const counts={};
 for(const [i,row] of ledger.rows.entries()){
  const original=raw[i];assert.equal(attest(original),row.raw_ocr_row_sha256);assert.deepEqual(row.bbox,original.bbox);assert.equal(row.ocr_confidence,original.ocr_confidence);
  assert.ok(row.note.trim());assert.ok(!Object.hasOwn(row,'ocr_text')&&!Object.hasOwn(row,'reading')&&!Object.hasOwn(row,'evidence_quote'));
  counts[row.classification]=(counts[row.classification]??0)+1;
 }
 assert.deepEqual(counts,ledger.counts);
 assert.equal(counts.provisional_lexical_support,89);
 assert.equal(Object.entries(counts).filter(([k])=>k.startsWith('non_narrative_')).reduce((n,[,v])=>n+v,0),9);
 assert.equal(Object.entries(counts).filter(([k])=>k==='uncertain_glyphs'||k.startsWith('unresolved_')||k==='sample_requires_character_review').reduce((n,[,v])=>n+v,0),210);
 assert.equal(counts.title_boundary+counts.closing_boundary,2);
 const row=(p,l)=>ledger.rows.find(r=>r.pdf_page===p&&r.ocr_line===l);
 assert.equal(row(70,17).classification,'uncertain_glyphs');assert.match(row(70,17).note,/negation/);
 assert.equal(row(72,39).classification,'uncertain_glyphs');assert.match(row(72,39).note,/witness-specific/);
 assert.equal(row(73,26).classification,'unresolved_stanza_ocr');assert.equal(row(73,27).classification,'unresolved_stanza_ocr');
});
