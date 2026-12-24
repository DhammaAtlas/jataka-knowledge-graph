import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {auditJa462Linked,verifyJa462ArchiveHtml,verifyJa462FreshSource,verifyJa8ExplicitCrossReference} from '../scripts/ja462-linked-audit.mjs';
const read=async path=>JSON.parse(await readFile(new URL('../'+path,import.meta.url)));
const corpus=await read('web/stories.json');
const payload=await read('web/data/cross-references/ja462.json');
const prep=await read('packs/full-book-preparation/ja462-linked-preparation.json');
const ja8=await read('packs/full-book-preparation/ja8.json');
const esc=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
// Build minimal markup for independent parser mutation tests from the pinned public-domain
// archive. Fresh-source CI invokes the same verifier on the actual pinned publisher URL.
const markup='<section class="sutta" id="ja462"><div class="hgroup"><h1>'+esc(prep.title)+'</h1></div>'+
 prep.pages.map(n=>'<span id="pts-vp-pi'+n+'"></span>').join('')+
 prep.englishPages.map(n=>'<span id="pts-vp-en'+n+'"></span>').join('')+
 prep.paragraphs.map(p=>'<p>'+esc(p)+'</p>').join('')+
 '<aside id="metaarea">edited by <span class="author">E.B. Cowell</span><li>Vol. 4, translated by <span class="author">W.H.D. Rouse</span>, 1901.</li></aside>';
test('JA462 separate exact 1901 Rouse appendix preserves 23 English + independently reviewed modern Sinhala paragraphs',async()=>{
 const summary=await auditJa462Linked(corpus);
 assert.equal(summary.source_id,'ja462');
 assert.equal(summary.linked_from,'ja8');
 assert.equal(summary.complete_english_paragraphs,23);
 assert.equal(summary.independently_reviewed_paragraphs,23);
 assert.equal(summary.historic_certified_rows,0);
 assert.equal(summary.distinct_story_source,true);
 assert.equal(verifyJa8ExplicitCrossReference(ja8.source_en.archive),true);
});
test('JA462 rejects attribution, ordinal, prose, translation, fingerprint and certification mutations',async()=>{
 for(const change of [
  b=>b.source_id='ja8',b=>b.linked_from='ja462',b=>b.source.edition='Robert Chalmers 1895',
  b=>b.source.pages.pop(),b=>b.paragraphs.pop(),b=>b.paragraphs[0].n=2,
  b=>b.paragraphs[0].en+=' not in archive',b=>b.paragraphs[0].si+=' අලුත් වචනය',
  b=>b.paragraphs[0].source_paragraph_sha256='0'.repeat(64),b=>b.paragraphs[0].modern_sinhala_sha256='0'.repeat(64),
  b=>b.modern_review.historic_certified_rows=1
 ]) {const mutated=structuredClone(payload);change(mutated);await assert.rejects(auditJa462Linked(corpus,mutated));}
 const bad=structuredClone(ja8);bad.source_en.archive.paragraphs[0]='Not a cross-reference';
 await assert.rejects(auditJa462Linked(corpus,payload,bad));
});
test('JA462 archive parser checks title, book/page boundaries, translator and content independently',()=>{
 assert.equal(verifyJa462ArchiveHtml(markup).archive_sha256,prep.archive_sha256);
 for(const [a,b] of [['id="ja462"','id="ja8"'],['462. Samvara','462. Wrong'],['pts-vp-pi132','pts-vp-pi131'],['pts-vp-en84','pts-vp-en83'],['W.H.D. Rouse','Robert Chalmers'],['1901.','1895.'],['<p>','<p>invented ']])assert.throws(()=>verifyJa462ArchiveHtml(markup.replace(a,b)));
});
test('fresh verifier uses only exact pinned URL and refuses changed source on retry',async()=>{
 let calls=0;
 const result=await verifyJa462FreshSource({load:async url=>{assert.equal(url,prep.url);calls++;return calls===1?markup.replace('W.H.D. Rouse','Wrong'):markup;},attempts:2,backoff:async()=>{}});
 assert.equal(calls,2);assert.equal(result.archive_sha256,prep.archive_sha256);
 await assert.rejects(verifyJa462FreshSource({load:async()=>markup.replace('1901.','1895.'),attempts:1}));
});
