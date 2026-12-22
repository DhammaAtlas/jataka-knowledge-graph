import {test} from 'node:test';
import assert from 'node:assert/strict';
import {splitMeasuredText} from '../web/physical-book.mjs';
test('measured pagination retains exact whitespace, punctuation, Sinhala and Pāli',()=>{
 const text='අපණ්ණක ජාතකය\n\nManuññameva  bhāseyya.  Final page.';
 const result=splitMeasuredText(text,x=>[...x].length<=16,'si');
 assert.equal(result.join(''),text);assert.ok(result.every(x=>[...x].length<=16));
});
test('long tokens split on grapheme boundaries without losing characters',()=>{
 const text='ක්‍රියා'.repeat(9);
 const pages=splitMeasuredText(text,x=>[...new Intl.Segmenter('si',{granularity:'grapheme'}).segment(x)].length<=2,'si');
 assert.equal(pages.join(''),text);assert.ok(pages.length>1);
});
