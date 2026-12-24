import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import {scholarEvidence,scholarScene} from '../web/scholar-desk.mjs';
import {correctionIssueURL} from '../web/proofreading.mjs';
const book=JSON.parse(await readFile(new URL('../web/data/books/ja28.json',import.meta.url),'utf8'));
test('Scholar Desk uses exactly the four unresolved original rows, anchored scene and unchanged facsimile SHA-256',async()=>{
 const evidence=scholarEvidence(book);
 assert.deepEqual(evidence.map(x=>x.receipt.line_ref),['137:21','137:23','137:37','138:13']);
 assert.deepEqual(evidence.map(x=>x.scene),['frame','frame','care','contest']);
 assert.equal(book.proofreading.unresolved_rows,4);
 for(const p of evidence){
  assert.equal(p.row.status,'uncertain');assert.equal(p.receipt.current_reading,p.row.reading);
  const bytes=await readFile(new URL('../web/'+p.receipt.facsimile_path,import.meta.url));
  assert.equal(createHash('sha256').update(bytes).digest('hex'),p.region.sha);
  assert.equal(p.region.sha,p.receipt.facsimile_sha256);
  const [x,y,w,h]=p.region.box;assert.ok(x>=0&&y>=0&&w>0&&h>0&&x+w<=p.region.width&&y+h<=p.region.height);
 }
});
test('No fabricated source-complete scholar desk for summaries or unpinned crop geometry',()=>{
 assert.deepEqual(scholarEvidence({...book,id:'ja1'}),[]);
 assert.deepEqual(scholarEvidence({...book,quality:'summary_only'}),[]);
 const changed=structuredClone(book);changed.source_si.facsimiles[0].sha256='a'.repeat(64);
 for(const p of scholarEvidence(changed).slice(0,3))assert.equal(p.region,null);
});
test('All six narrative scene scopes retain all 75 reviewed rows and eight independent English paragraphs without alignment invention',()=>{
 const all=book.scenes.map(s=>scholarScene(book,s.id));
 assert.equal(all.length,6);assert.equal(all.flatMap(s=>s.lines).length,75);
 assert.deepEqual(all.flatMap(x=>x.english.map(p=>p.number)),[1,2,3,4,5,6,7,8]);
 assert.equal(all.flatMap(x=>x.english.map(p=>p.text)).join('\n'),book.source_en.paragraphs.join('\n'));
 assert.equal(book.verse.segments.length,6);assert.ok(all.every(s=>s.scene.sinhala_draft.length>0));
 assert.equal(scholarScene(book,'not-in-source'),null);
});
test('Every scholar line proposal opens a draft using existing correction policy and exact receipt, never clears uncertainty',()=>{
 for(const p of scholarEvidence(book)){
  const proposal=p.receipt.current_reading+' †';
  const url=new URL(correctionIssueURL(p.receipt,proposal,'review only'));
  assert.equal(url.origin,'https://github.com');assert.equal(url.pathname,'/DhammaAtlas/jataka-knowledge-graph/issues/new');
  const data=JSON.parse(url.searchParams.get('body').split('\x60\x60\x60json\n')[1].split('\n\x60\x60\x60')[0]);
  assert.equal(data.line_ref,p.receipt.line_ref);assert.equal(data.original_ocr,p.receipt.original_ocr);
  assert.equal(data.proposed_sinhala,proposal);assert.equal(data.source_sha256,book.source_si.pdf_sha256);
  assert.equal(data.facsimile_sha256,p.region.sha);assert.equal(p.row.status,'uncertain');
 }
 assert.equal(book.proofreading.unresolved_rows,4);
});
