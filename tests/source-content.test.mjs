import {test} from 'node:test';
import assert from 'node:assert/strict';
import {commentaryContent,catalogueContent,attest,fixtureName,verifyCanonicalStanza,verifyAppearanceEvidence,sha256} from '../scripts/source-content.mjs';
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

test('a canonical stanza must be complete, contiguous and verbatim',()=>{
 const id='ja316',canon={'ja316:0.1':'Title','ja316:1.1':'A','ja316:1.2':'B','ja316:1.3':'C','ja316:1.4':'D','ja316:2.1':'Different stanza'};
 const story={id,verse:{ref:'ja316:1.1',text:'A\nB\nC\nD',segments:Object.entries(canon).slice(1,5).map(([ref,text])=>({ref,text}))}};
 assert.equal(verifyCanonicalStanza(story,canon),4);
 assert.throws(()=>verifyCanonicalStanza({...story,verse:{...story.verse,segments:story.verse.segments.slice(0,3)}},canon),/stanza mismatch/);
 assert.throws(()=>verifyCanonicalStanza(story,{...canon,'ja316:1.4':'Changed'}),/stanza mismatch/);
});

test('edition pins derive safe fixture names and reject wrong books and hosts',()=>{
 const commentary={kind:'commentary',pin_url:'https://www.wisdomlib.org/buddhism/book/jataka-tales-english/d/doc1234.html'};
 assert.equal(fixtureName('ja316',commentary),'1234.html');
 assert.throws(()=>fixtureName('ja316',{...commentary,pin_url:commentary.pin_url.replace('www.wisdomlib.org','example.org')}),/Unexpected source/);
 const f={kind:'pali',pin_url:'https://raw.githubusercontent.com/suttacentral/bilara-data/'+'a'.repeat(40)+'/root/pli/ms/sutta/kn/ja/ja316_root-pli-ms.json'};
 assert.equal(fixtureName('ja316',f),'ja316.json');
 assert.throws(()=>fixtureName('ja407',f),/Unexpected source/);
});

test('appearance evidence binds a specific normalized commentary paragraph',()=>{
 const story={id:'ja316',characters:[{id:'hare',evidence:{paragraph:2,sha256:sha256('The hare makes a promise.')}},{id:'unknown'}]};
 const witness={paragraphs:['Opening','The hare makes a promise.']};
 assert.equal(verifyAppearanceEvidence(story,witness),1);
 assert.throws(()=>verifyAppearanceEvidence(story,{paragraphs:['The hare makes a promise.','Opening']}),/receipt mismatch/);
});
