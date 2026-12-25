import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {attest,archivedCommentaryContent,verifyAppearanceEvidence} from '../scripts/source-content.mjs';
import {validateCorpus} from '../web/model.mjs';

const corpus=JSON.parse(await readFile(new URL('../web/stories.json',import.meta.url),'utf8'));
const story=corpus.stories.find(s=>s.id==='ja12');
const source=story.sources.find(s=>s.kind==='commentary');
const p23='313af353d3a13ea427a5091614a7c4f8b4ef4d1be8034e9ec0dad43fc2757e35';
const p26='b2624d4c64510893c70502c026f195d61ea88acfc75730875b36f4613789595e';

test('JA12 anchors exactly the four existing roles, without changing actor identity, role, source fingerprint or canonical data',()=>{
 validateCorpus(corpus);
 assert.equal(source.archive_paragraph_count,34);
 assert.equal(source.sha256,'9112ab9a4b86e215aeaf241124d3825d809e3ea87dad9851813d7ad87053e449');
 assert.deepEqual(story.characters.map(c=>[c.id,c.evidence?.paragraph,c.evidence?.sha256]),[
  ['banyan-deer',23,p23],['branch-deer',23,p23],['pregnant-doe',23,p23],['brahmadatta',26,p26]
 ]);
 for(const c of story.characters){assert.equal(c.source,'commentary');assert.equal(c.locator,'Chalmers I, story 12, archived commentary paragraph '+c.evidence.paragraph+'.');}
 const original=structuredClone(story);
 assert.ok(story.familyExcerpt.si&&story.contentNote.si&&story.familyExcerpt.en&&story.contentNote.en);
 assert.match(story.contentNote.en,/pregnancy.*examination.*death.*hunting/);
 assert.doesNotMatch(story.familyExcerpt.en,/kill|hunt|death|pregnan/i);
 // Remove only the two newly approved editorial safety fields; the inherited source fingerprint stays exact.
 delete original.familyExcerpt;delete original.contentNote;
 original.characters=original.characters.map(({locator,evidence,...unchanged})=>unchanged);
 assert.equal(attest(original),'dc5f72957fe29b95a36c3294f8cb8e617a8c166eece575d281f858e2e9528d58','All original story content, including actor identity and source, is unchanged apart from the two scoped editorial safety fields and prior exact actor receipts');
});

test('JA12 exact publisher snapshot proves actor receipts and rejects moved ordinal or altered hash', {skip:!process.env.JA12_COMMENTARY_SNAPSHOT},async()=>{
 // Optional offline local witness; full CI verify-sources already independently fetches the pinned archive.
 // No archive prose or source scans are included in this patch.
 const html=await readFile(process.env.JA12_COMMENTARY_SNAPSHOT,'utf8');
 const core=archivedCommentaryContent(html,story.id,source);
 assert.equal(attest(core),source.sha256);
 assert.equal(verifyAppearanceEvidence(story,core),4);
 const wrong=structuredClone(story);wrong.characters[0].evidence.paragraph=25;
 assert.throws(()=>verifyAppearanceEvidence(wrong,core),/receipt mismatch/);
 const wrongSha=structuredClone(story);wrongSha.characters[3].evidence.sha256=p23;
 assert.throws(()=>verifyAppearanceEvidence(wrongSha,core),/receipt mismatch/);
});
