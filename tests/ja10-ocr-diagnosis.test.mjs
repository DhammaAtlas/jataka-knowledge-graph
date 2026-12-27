import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {sha256} from '../scripts/source-content.mjs';
const read=p=>readFileSync(new URL('../'+p,import.meta.url));
const ledgerBytes=read('packs/source-reviews/ja10-row-ledger.json'),ledger=JSON.parse(ledgerBytes),d=JSON.parse(read('packs/source-reviews/ja10-ocr-diagnosis.json'));
const b=JSON.parse(read('web/data/books/ja10.json'));
test('JA10 diagnostic preserves original source flags and does not turn confidence into certification',()=>{
 assert.equal(sha256(ledgerBytes),d.ledger_sha256);assert.equal(d.status,'diagnostic_only_no_ocr_promotions');
 assert.deepEqual(d.review_status_unchanged,b.source_si.review);
 assert.deepEqual(d.classification_counts,Object.fromEntries(Object.entries(d.classification_counts).map(([k])=>[k,ledger.rows.filter(r=>r.classification===k).length])));
 const narrative=ledger.rows.filter(r=>['visually_triaged_needs_manual_review','provisional_character_change'].includes(r.classification));
 assert.equal(narrative.length,72);assert.equal(d.unaccepted_proposals,14);assert.equal(d.proposal_rows,12);
 assert.equal(narrative.filter(r=>r.ocr_confidence<.9).length,0);
 assert.equal(d.review_status_unchanged.certified,0);assert.equal(d.review_status_unchanged.provisional,0);assert.equal(d.review_status_unchanged.uncertain,72);
 for(const [page,p] of Object.entries(d.pages)){
  const rows=narrative.filter(r=>r.ref.startsWith(page+':'));
  assert.equal(rows.length,p.narrative_rows);
  assert.ok(rows.every((r,i)=>!i||r.bbox[1]>rows[i-1].bbox[1]));
  assert.equal(rows[0].ref,p.first_ref);assert.equal(rows.at(-1).ref,p.last_ref);
 }
 assert.match(d.limitations,/not freshly accessed/);assert.match(d.finding,/cannot be established/);
});
