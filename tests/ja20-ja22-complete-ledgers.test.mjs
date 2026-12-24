import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
const read=p=>JSON.parse(readFileSync(new URL('../'+p,import.meta.url),'utf8'));
const stories=read('web/stories.json').stories;
const expected={
 "ja20": {
  "n": 73,
  "provisional": 24,
  "uncertain": 43,
  "nontext": 4,
  "boundary": 2,
  "proposals": 0,
  "proposalRows": 0,
  "source": "121:28",
  "end": "123:24",
  "next": "123:28",
  "para": 13,
  "verse": 4,
  "other": 11,
  "num": 22,
  "pins": [
   1,
   1,
   7,
   4,
   8
  ],
  "proposalBoundary": [],
  "proposalNonNarrative": [],
  "rowHash": "5b0f550bae3140b72fc0be089cce4146cc09f21aed216c8f1d759059b79107e3"
 },
 "ja21": {
  "n": 52,
  "provisional": 19,
  "uncertain": 25,
  "nontext": 6,
  "boundary": 2,
  "proposals": 0,
  "proposalRows": 0,
  "source": "123:28",
  "end": "124:37",
  "next": "124:38",
  "para": 6,
  "verse": 4,
  "other": 5,
  "num": 14,
  "pins": [
   1,
   1,
   2,
   3,
   3
  ],
  "proposalBoundary": [],
  "proposalNonNarrative": [],
  "rowHash": "ab35572e6432f7a23336c6dcbfe0b142f12bd60671a1d86c98e1f0a9f54af61c"
 },
 "ja22": {
  "n": 101,
  "provisional": 38,
  "uncertain": 53,
  "nontext": 8,
  "boundary": 2,
  "proposals": 0,
  "proposalRows": 0,
  "source": "124:38",
  "end": "127:10",
  "next": "127:11",
  "para": 15,
  "verse": 4,
  "other": 5,
  "num": 23,
  "pins": [
   6,
   13,
   3,
   3,
   6
  ],
  "proposalBoundary": [],
  "proposalNonNarrative": [],
  "rowHash": "4e3b03d5f40bc928870b6308b88cf067d8bbf609d22bca21dd7424ac0c1ecf84"
 }
};
const hex=/^[0-9a-f]{64}$/;
for(const [id,e] of Object.entries(expected))test(id+' preserves exact bounded row hashes, provisional distinctions and current source receipts',()=>{
 const d=read('packs/source-reviews/'+id+'-row-ledger.json'),s=stories.find(x=>x.id===id),src=Object.fromEntries(s.sources.map(x=>[x.kind,x]));
 assert.equal(d.story_id,id);assert.equal(d.rows_count,e.n);assert.equal(d.rows.length,e.n);
 assert.deepEqual(d.scope,{start:e.source,end:e.end,next_heading_exclusive:e.next});
 assert.equal(d.rows[0].ref,e.source);assert.equal(d.rows.at(-1).ref,e.end);
 assert.equal(new Set(d.rows.map(x=>x.ref)).size,e.n);
 assert.equal(new Set(d.rows.map(x=>x.raw_ocr_row_sha256)).size,e.n);
 assert.equal(createHash('sha256').update(JSON.stringify(d.rows.map(x=>x.raw_ocr_row_sha256))).digest('hex'),e.rowHash);assert.equal(d.row_hashes_sha256,e.rowHash);
 const count={provisional:0,uncertain:0,nontext:0,boundary:0};let prev=null;
 for(const r of d.rows){
  assert.deepEqual(Object.keys(r).sort(),['bbox','classification','ocr_confidence','raw_ocr_row_sha256','ref']);
  assert.match(r.raw_ocr_row_sha256,hex);assert.match(r.ref,/^\d+:\d+$/);assert.ok(Number.isFinite(r.ocr_confidence)&&r.ocr_confidence>=0&&r.ocr_confidence<=1);
  assert.equal(r.bbox.length,4);assert.ok(r.bbox.every(Number.isFinite));assert.ok(r.bbox[0]<r.bbox[2]&&r.bbox[1]<r.bbox[3]);
  const now=r.ref.split(':').map(Number);if(prev)assert.ok((prev[0]===now[0]&&now[1]===prev[1]+1)||(now[0]===prev[0]+1&&now[1]===0));prev=now;
  if(r.classification==='provisional_lexical_support')count.provisional++;
  else if(['uncertain_glyphs_or_joins','tentative_correction_candidate'].includes(r.classification))count.uncertain++;
  else if(r.classification.startsWith('non_narrative_'))count.nontext++;
  else if(['title_boundary','closing_boundary'].includes(r.classification))count.boundary++;
  else assert.fail('unexpected classification');
 }
 assert.deepEqual(count,{provisional:e.provisional,uncertain:e.uncertain,nontext:e.nontext,boundary:e.boundary});
 assert.equal(d.provisional_lexical_support_count,e.provisional);assert.equal(d.uncertain_narrative_count,e.uncertain);assert.equal(d.narrative_count,e.provisional+e.uncertain);
 assert.equal(d.fully_certified_rows,0);assert.equal(d.all_narrative_rows_pending,true);assert.equal(d.ready_for_full_reader,false);
 assert.equal(d.proposals.length,e.proposals);assert.equal(new Set(d.proposals.map(x=>x.ref)).size,e.proposalRows);
 assert.deepEqual(d.proposal_boundary_rows,e.proposalBoundary);assert.deepEqual(d.proposal_non_narrative_rows,e.proposalNonNarrative);assert.equal(d.proposed_correction_count,e.proposals);assert.equal(d.proposed_row_count,e.proposalRows);
 for(const p of d.proposals){assert.deepEqual(Object.keys(p).sort(),['ref','type']);assert.equal(p.type,'unaccepted glyph or segmentation proposal');const row=d.rows.find(r=>r.ref===p.ref);assert.ok(row);assert.ok(row.classification==='tentative_correction_candidate'||row.classification.endsWith('_boundary')||e.proposalNonNarrative.includes(row.ref)&&row.classification.startsWith('non_narrative_'));}
 assert.equal(d.verified_pali_sha256,src.pali.sha256);assert.deepEqual(d.canonical_stanza_refs,s.verse.segments.map(x=>x.ref));assert.equal(d.canonical_stanza_refs.length,e.verse);assert.equal(d.other_keys.length,e.other);assert.equal(new Set([...d.canonical_stanza_refs,...d.other_keys]).size,e.verse+e.other);
 assert.equal(d.commentary_sha256,src.commentary.sha256);assert.equal(d.commentary_paragraphs,src.commentary.archive_paragraph_count);assert.equal(d.commentary_paragraphs,e.para);
 assert.equal(d.catalogue_sha256,src.sinhala_catalog.sha256);assert.equal(d.catalogue_url,src.sinhala_catalog.url);assert.equal(d.catalogue_number,e.num);assert.equal(s.sinhalaNumber,e.num);
 assert.deepEqual(d.paragraph_pins_verified,s.characters.filter(x=>x.evidence?.paragraph).map(x=>({character_id:x.id,paragraph:x.evidence.paragraph,sha256:x.evidence.sha256})));assert.deepEqual(d.paragraph_pins_verified.map(x=>x.paragraph),e.pins);
 assert.equal(d.render_dpi,280);assert.equal(d.source_pdf_sha256,'cb2745a7bf29eec2461d0b10d792c394a3b021a3f776fbc8ee3a82a9aaf84390');assert.equal(d.source_ocr_sha256,'7a9dc09fd20493af49fa771a3cc1be6330a427d7f416dc221c423e22265bd49d');
});
