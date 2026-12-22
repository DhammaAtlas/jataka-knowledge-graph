import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {attest} from '../scripts/source-content.mjs';
const read=async p=>JSON.parse(await readFile(new URL('../'+p,import.meta.url),'utf8'));
test('JA9 complete quote-free audit covers 70 exact rows with continued story across running header',async()=>{
 const a=await read('packs/source-reviews/ja9-row-ledger.json'),pin=(await read('packs/full-book-preparation/manifest.json')).sinhala_witness;
 const story=(await read('web/stories.json')).stories.find(s=>s.id==='ja9');
 assert.equal(a.source_pdf_sha256,pin.pdf_sha256);assert.equal(a.source_ocr_sha256,pin.ocr_sha256);
 assert.equal(a.source_ocr_rows_sha256,'5fa876c54b672c1b688c6890044bbc2aece3f737f8500ba877da6758400cda03');
 const ids=[[96,28,38],[97,0,43],[98,0,14]].flatMap(([p,a,b])=>Array.from({length:b-a+1},(_,i)=>[p,a+i]));assert.deepEqual(a.rows.map(r=>[r.pdf_page,r.ocr_line]),ids);
 assert.equal(a.complete_row_triage,true);assert.equal(a.ready_for_full_reader,false);assert.equal(a.fully_proofread_rows,0);
 assert.equal(a.row_hashes_sha256,'f30ad8e8ae000dc0476e31fe8d45d20ac122b12a69be8dbfb782378a718aef4b');
 assert.equal(attest(a.rows.map(r=>r.raw_ocr_row_sha256)),a.row_hashes_sha256);
 assert.equal(new Set(a.rows.map(r=>r.raw_ocr_row_sha256)).size,70);
 const counts={};for(const row of a.rows){
  assert.deepEqual(Object.keys(row).sort(),['bbox','classification','note','ocr_confidence','ocr_line','pdf_page','raw_ocr_row_sha256'].sort());
  assert.match(row.raw_ocr_row_sha256,/^[a-f0-9]{64}$/);assert.ok(row.bbox.length===4&&row.bbox.every(Number.isFinite));
  assert.ok(row.ocr_confidence>=0&&row.ocr_confidence<=1);assert.ok(row.note.trim());counts[row.classification]=(counts[row.classification]??0)+1;
 }
 assert.deepEqual(counts,a.counts);assert.equal(counts.provisional_lexical_support,24);assert.equal(counts.uncertain_glyphs,36);
 assert.equal(Object.entries(counts).filter(([k])=>k.startsWith("non_narrative_")).reduce((s,[,v])=>s+v,0),8);assert.equal(counts.title_boundary+counts.boundary_closing,2);
 assert.deepEqual(a.low_confidence_rows,[[96,29],[96,38],[97,42],[97,43],[98,0],[98,1]]);
 assert.deepEqual(a.rows.filter(r=>r.ocr_confidence<.85).map(r=>[r.pdf_page,r.ocr_line]),a.low_confidence_rows);
 assert.deepEqual(a.scope.next_heading_exclusive,{page:98,line:16});
 assert.deepEqual(a.scope.excluded_after_closing.map(r=>[r.page,r.line]),[[98,15]]);
 for(const [kind,key] of [['pali','pali_sha256'],['commentary','commentary_sha256'],['sinhala_catalog','catalogue_sha256']])assert.equal(a.source_refs[key],story.sources.find(x=>x.kind===kind).sha256);
 assert.deepEqual(a.source_refs.canonical_verse_refs,story.verse.segments.map(s=>s.ref));
 assert.deepEqual(a.source_refs.canonical_nonverse_refs,['ja9:0.1','ja9:0.2','ja9:0.3','ja9:0.4','ja9:2.1']);
 assert.equal(a.source_refs.commentary_paragraph_count,11);assert.equal(a.source_refs.paragraph_pinned_appearances,3);
 assert.deepEqual(a.source_refs.distinct_appearance_paragraphs,[6,5]);assert.match(a.source_refs.edition_name_note,/Maghadeva/);
 const row=(p,i)=>a.rows.find(r=>r.pdf_page===p&&r.ocr_line===i);assert.equal(row(98,1).classification,"non_narrative_running_header");assert.match(row(97,32).note,/no one-to-one/);
 assert.match(row(98,8).note,/not independently verified event/);
});
