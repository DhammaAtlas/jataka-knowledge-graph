import {test} from 'node:test';
import assert from 'node:assert/strict';
import {retrieveChecked} from '../scripts/source-retrieval.mjs';
test('a network timeout and incorrect 200 body are retried; only exact bytes pass',async()=>{
 let count=0;const sleeps=[];
 const result=await retrieveChecked('voice',async()=>{
  count++;
  if(count===1)throw Error('timeout');
  return count===2?'incomplete':'pinned';
 }, value=>{assert.equal(value,'pinned');return 'verified';}, {backoff:async n=>sleeps.push(n)});
 assert.equal(result,'verified');assert.equal(count,3);assert.deepEqual(sleeps,[1,2]);
});
test('never silently accepts an exhausted or invalid local witness',async()=>{
 const invalid=Error('fingerprint drift');
 let count=0;
 await assert.rejects(retrieveChecked('ja547 English witness',async()=>{count++;return 'wrong';},()=>{throw invalid;},{attempts:1,backoff:async()=>assert.fail('No retry for fixture')}),err=>err.message.includes('ja547 English witness')&&err.cause===invalid);
 assert.equal(count,1);
});
