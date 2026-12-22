import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {attest} from '../scripts/source-content.mjs';
const read=async p=>JSON.parse(await readFile(new URL('../'+p,import.meta.url),'utf8'));
test('JA7 exact source-audit metadata covers 74 in-scope rows without promoting reader',async()=>{
 const a=await read('packs/source-reviews/ja7-row-ledger.json'),pin=(await read('packs/full-book-preparation/manifest.json')).sinhala_witness;
 const story=(await read('web/stories.json')).stories.find(s=>s.id==='ja7');
 assert.equal(a.source_pdf_sha256,pin.pdf_sha256);assert.equal(a.source_ocr_sha256,pin.ocr_sha256);
 assert.equal(a.source_ocr_rows_sha256,'7eee223ea17048a6d86b7f61fe169eccb6425164ebb3c206ec30dbe904f8e068');
 const ids=[[94,5,37],[95,0,40]].flatMap(([p,x,y])=>Array.from({length:y-x+1},(_,i)=>[p,x+i]));
 assert.equal(ids.length,74);assert.deepEqual(a.rows.map(r=>[r.pdf_page,r.ocr_line]),ids);
 assert.equal(a.complete_row_triage,true);assert.equal(a.ready_for_full_reader,false);assert.equal(a.fully_proofread_rows,0);
 assert.equal(a.row_hashes_sha256,'96d495781427e9128ef2e7e386418d6163ba58c9f1517f3c24007639c6d36dd1');
 assert.equal(attest(a.rows.map(r=>r.raw_ocr_row_sha256)),a.row_hashes_sha256);
 assert.equal(new Set(a.rows.map(r=>r.raw_ocr_row_sha256)).size,74);
 const counts={};for(const row of a.rows){
  assert.deepEqual(Object.keys(row).sort(),['bbox','classification','note','ocr_confidence','ocr_line','pdf_page','raw_ocr_row_sha256'].sort());
  assert.match(row.raw_ocr_row_sha256,/^[a-f0-9]{64}$/);assert.ok(row.bbox.length===4&&row.bbox.every(Number.isFinite));
  assert.ok(row.ocr_confidence>=0&&row.ocr_confidence<=1);assert.ok(row.note.trim());
  counts[row.classification]=(counts[row.classification]??0)+1;
 }
 assert.deepEqual(counts,a.counts);assert.equal(counts.provisional_lexical_support,19);assert.equal(counts.uncertain_glyphs,51);
 assert.equal(counts.non_narrative_ornament+counts.non_narrative_margin_artifact,2);
 assert.equal(counts.title_boundary+counts.boundary_closing,2);
 assert.deepEqual(a.low_confidence_rows,[[94,6],[95,19]]);
 assert.deepEqual(a.rows.filter(r=>r.ocr_confidence<.85).map(r=>[r.pdf_page,r.ocr_line]),a.low_confidence_rows);
 assert.deepEqual(a.scope.next_heading_exclusive,{page:96,line:0});
 assert.deepEqual(a.scope.excluded_after_closing.map(r=>[r.page,r.line]),[[95,41],[95,42]]);
 assert.deepEqual(Object.keys(a.image_sha256),['94','95','96']);
 for(const [kind,key] of [['pali','pali_sha256'],['commentary','commentary_sha256'],['sinhala_catalog','catalogue_sha256']])assert.equal(a.source_refs[key],story.sources.find(x=>x.kind===kind).sha256);
 assert.deepEqual(a.source_refs.canonical_verse_refs,story.verse.segments.map(s=>s.ref));
 assert.deepEqual(a.source_refs.canonical_nonverse_refs,['ja7:0.1','ja7:0.2','ja7:0.3','ja7:0.4','ja7:2.1']);
 assert.equal(a.source_refs.commentary_paragraph_count,14);assert.equal(a.source_refs.paragraph_pinned_appearances,3);
 const actor=story.characters.find(x=>x.id==='katthavahana');assert.equal(actor.evidence.paragraph,12);assert.equal(actor.evidence.sha256,a.source_refs.appearance_locator_observation.verified_paragraph_sha256);
 assert.match(a.rows.find(r=>r.pdf_page===95&&r.ocr_line===24).note,/no row-level one-to-one/);
});
