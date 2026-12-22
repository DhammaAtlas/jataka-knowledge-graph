import {test} from 'node:test';
import assert from 'node:assert/strict';
import {retrieveChecked,mapBounded} from '../scripts/source-retrieval.mjs';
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

test('alternate transport receives the attempt and cannot bypass exact verification',async()=>{
 const attempts=[];
 const result=await retrieveChecked('university catalogue',async n=>{attempts.push(n);return n===2?'exact':'invalid';},
  bytes=>{assert.equal(bytes,'exact');return true;},{backoff:async()=>{}});
 assert.equal(result,true);assert.deepEqual(attempts,[1,2]);
});
test('bounded source requests retain corpus ordering and fail closed',async()=>{
 let active=0,peak=0;
 const result=await mapBounded([5,4,3,2,1],2,async value=>{
  active++;peak=Math.max(peak,active);await new Promise(r=>setTimeout(r,value));active--;return value*2;
 });
 assert.deepEqual(result,[10,8,6,4,2]);assert.equal(peak,2);
 await assert.rejects(mapBounded([1],1,async()=>{throw Error('missing receipt');}),/missing receipt/);
});
