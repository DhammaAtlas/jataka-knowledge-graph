import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {hasFamilyReader,validateCorpus} from '../web/model.mjs';
const data=JSON.parse(await readFile(new URL('../web/stories.json',import.meta.url),'utf8'));
const siEn={si:'කෙටි කොටස',en:'Short excerpt'};
test('ordinary stories need no family configuration; sensitive stories require both complete bilingual fields',()=>{
 assert.equal(hasFamilyReader({}),false);
 const testData=structuredClone(data),story=testData.stories[0];
 story.familyExcerpt=siEn;
 assert.throws(()=>validateCorpus(testData),/bilingual content note and excerpt/);
 story.contentNote={si:'සටහන',en:' '};
 assert.throws(()=>validateCorpus(testData),/bilingual/);
 story.contentNote={si:'සටහන',en:'Content note'};
 assert.ok(hasFamilyReader(validateCorpus(testData).stories[0]));
});
