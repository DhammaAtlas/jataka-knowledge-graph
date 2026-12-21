import {test} from 'node:test';
import assert from 'node:assert/strict';
import {commentaryContent,catalogueContent,attest} from '../scripts/source-content.mjs';
const p='<p>The merchant found the bowl.</p><p>The house was small.</p><p>The girl asked a question.</p><p>The second merchant made an offer.</p><p>The owner agreed.</p><p>The story ends here.</p>';
const fixture='<header>changed advertising</header><h1 id="title">Jataka 3: Example</h1><div id="scontent"><a name="page-12"></a>'+p+'<a name="page-13"></a><section class="footnotes">outside the story</section>';
const args={canonical:3,mirrorPageMarkers:[12,13]};
test('only bounded narrative prose is fingerprinted; outside chrome is ignored',()=>{
 const a=attest(commentaryContent(fixture,args));
 assert.equal(a,attest(commentaryContent(fixture.replace('changed advertising','unrelated marketing').replace('outside the story','different navigation'),args)));
 assert.equal(a,attest(commentaryContent(fixture.replace('found the bowl','found <a href="/definition/bowl">the bowl</a>'),args)));
 assert.notEqual(a,attest(commentaryContent(fixture.replace('found the bowl','never found the bowl'),args)));
});
test('wrong story, edition page bounds or missing section markers fail closed',()=>{
 assert.throws(()=>commentaryContent(fixture.replace('Jataka 3','Jataka 9'),args),/Wrong commentary/);
 assert.throws(()=>commentaryContent(fixture.replace('page-13','page-16'),args),/printed-page/);
 assert.throws(()=>commentaryContent(fixture.replace('id="scontent"','id="other"'),args),/opening boundary/);
});
test('catalogue fingerprint binds displayed index, title, host and handle',()=>{
 const u='https://dr.lib.sjp.ac.lk/handle/123456789/2153';
 const a={expectedUrl:u,sinhalaNumber:3};
 const f='<nav>wrapper</nav><a href="'+u+' ">003 <i>Seriwanija Jathakaya</i></a>';
 assert.equal(attest(catalogueContent(f,a)),attest(catalogueContent(f.replace('wrapper','other').replace('https:','http:'),a)));
 assert.notEqual(attest(catalogueContent(f,a)),attest(catalogueContent(f.replace('Seriwanija','Other'),a)));
 assert.throws(()=>catalogueContent(f.replace('003','012'),a),/Incorrect Sinhala/);
 assert.throws(()=>catalogueContent(f.replace('2153','2154'),a),/catalogue row boundary/);
});
