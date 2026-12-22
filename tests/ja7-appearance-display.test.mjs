import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
test('JA7 prince display locator matches verified commentary paragraph',async()=>{
 const corpus=JSON.parse(await readFile(new URL('../web/stories.json',import.meta.url),'utf8'));
 const a=corpus.stories.find(s=>s.id==='ja7').characters.find(c=>c.id==='katthavahana');
 assert.equal(a.evidence.paragraph,12);
 assert.equal(a.evidence.sha256,'9e2806b9f1ff03e9247b24967a0f9aa7ee6008b1cf10fd681adee59067d8f55b');
 assert.equal(a.locator,'Chalmers I, story 7, bounded commentary paragraph '+a.evidence.paragraph+'.');
});
