import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {bindVerification,constellation,filterLibrary} from '../web/museum-model.mjs';
const corpus=JSON.parse(await readFile(new URL('../web/stories.json',import.meta.url)));
const report=JSON.parse(await readFile(new URL('../graph/verification_report.json',import.meta.url)));
test('report is the release authority and inconsistent counts/IDs fail closed',()=>{
 assert.equal(bindVerification(corpus,report).size,report.verified_stories);
 assert.throws(()=>bindVerification(corpus,{...report,exact_pali_segments:1}),/totals/);
 const bad=structuredClone(report);bad.stories[0].sinhala_catalog_no=1000;
 assert.throws(()=>bindVerification(corpus,bad),/mismatch/);
});
test('sky keeps story-scoped commentary, editorial themes and related readings distinct',()=>{
 const focus=corpus.stories.find(s=>s.id==='ja12'),m=constellation(focus,corpus);
 assert.equal(m.edges.filter(e=>e.type==='commentary_appearance').length,focus.characters.length);
 assert.equal(m.edges.filter(e=>e.type==='editorial_theme').length,focus.themes.length);
 assert(m.edges.every(e=>e.source===focus.id&&m.nodes.some(n=>n.key===e.target)));
 assert.equal(constellation(focus,corpus,{stories:false,characters:false,virtues:false}).nodes.length,1);
});
test('library filters use report paragraph counts, not editorial guesses',()=>{
 const rows=bindVerification(corpus,report);
 const pinned=filterLibrary(corpus.stories,rows,{pinned:true});
 assert(pinned.length>0&&pinned.every(s=>rows.get(s.id).paragraph_pinned_appearances>0));
 assert.equal(pinned.length,report.verified_stories);assert.equal(report.paragraph_pinned_appearances,report.commentary_appearances);
 assert.equal(filterLibrary(corpus.stories,rows,{character:corpus.stories[0].characters[0].id})[0].id,corpus.stories[0].id);
});
