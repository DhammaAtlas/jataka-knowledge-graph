import {test} from 'node:test';
import assert from 'node:assert/strict';
import {commentaryContent,archivedJa14Content,catalogueContent,attest,fixtureName,verifyCanonicalStanza,verifyAppearanceEvidence,sha256,extractEnglishWitnessStanza,extractEnglishPdfStanza,verifyEditionAlignment,verifyEnglishPublisherIdentity} from '../scripts/source-content.mjs';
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

test('the Vessantara catalogue separator is an explicit, exact variant',()=>{
 const u='https://dr.lib.sjp.ac.lk/handle/123456789/2739';
 const html='<a href="'+u+'">541- wessanthara Jathakaya</a>';
 const opts={expectedUrl:u,sinhalaNumber:541};
 assert.equal(catalogueContent(html,{...opts,numberSeparator:'hyphen'}).number,'541');
 assert.throws(()=>catalogueContent(html,opts),/Incorrect Sinhala/);
 assert.throws(()=>catalogueContent(html.replace('541-','547-'),{...opts,numberSeparator:'hyphen'}),/Incorrect Sinhala/);
 assert.throws(()=>catalogueContent(html.replace('2739','2151'),{...opts,numberSeparator:'hyphen'}),/catalogue row/);
});

test('a verified edition alignment rejects the plausible same-number substitution',()=>{
 const html='<p class="Heading4">Entering the Forest</p><p>224. Maddī marvels at the trees.</p><p>226. The family reaches Ceta.</p><p class="Heading4">Another episode</p><p>226. Unrelated.</p>';
 const story={id:'ja547',verse:{ref:'ja547:224.1'}};
 const pali={'ja547:222.1':'trees A','ja547:222.2':'trees B'};
 const section='Entering the Forest';
 const a={story:story.id,canonicalRef:story.verse.ref,canonicalContrastRef:'ja547:222.1',
  englishStanza:226,englishContrastStanza:224,section,
  canonicalContrastSha256:sha256(JSON.stringify(Object.entries(pali))),
  englishSha256:sha256(extractEnglishWitnessStanza(html,section,226)),
  englishContrastSha256:sha256(extractEnglishWitnessStanza(html,section,224))};
 assert.equal(verifyEditionAlignment(story,pali,html,a).english_stanza,226);
 assert.throws(()=>verifyEditionAlignment(story,pali,html,{...a,englishStanza:224}),/same-number/);
 assert.throws(()=>verifyEditionAlignment(story,pali,html.replace('reaches Ceta','sees Vaṅka'),a),/numbered contrast changed/);
 assert.throws(()=>verifyEditionAlignment(story,{'ja547:222.1':'wrong passage'},html,a),/numbered contrast changed/);
});

test('publisher PDF witnesses bind to the printed pages and named section',()=>{
 const head='Ja 547 The Story about (the Great King) Vessantara – ';
 const pdf={printedPages:[3131,3132]};
 const text=head+'3131\n   Entering the Forest\n   224. Synthetic control,\n   second line.\n\f'+head+'3132\n   226. Synthetic match,\n   second line.\n\f';
 assert.equal(extractEnglishPdfStanza(text,pdf,'Entering the Forest',226),'226. Synthetic match, second line.');
 assert.equal(extractEnglishPdfStanza(text,pdf,'Entering the Forest',224),'224. Synthetic control, second line.');
 assert.throws(()=>extractEnglishPdfStanza(text.replace('3131','3130'),pdf,'Entering the Forest',224),/printed pages/);
 assert.throws(()=>extractEnglishPdfStanza(text.replace('the Forest','the City'),pdf,'Entering the Forest',224),/PDF section/);
 assert.throws(()=>extractEnglishPdfStanza(text.replace('226.','224.'),pdf,'Entering the Forest',224),/received 2/);
});

test('only the exact short Gāmani locator can use the five-paragraph shape',()=>{
 const story=(label,n=5,page=30)=>'<h1 id="title">'+label+'</h1><div id="scontent">'+
  Array.from({length:n},(_,i)=>'<p>Section '+(i+1)+'</p>').join('')+
  '<a name="page-'+page+'"></a><section class="footnotes">';
 const title='Jataka 8: Gāmani-jātaka';
 assert.equal(commentaryContent(story(title),{canonical:8,mirrorPageMarkers:[30]}).paragraphs.length,5);
 for(const [html,canonical,pages] of [[story(title,4),8,[30]],[story(title,6),8,[30]],
   [story(title,5,31),8,[31]],[story('Jataka 9: Unknown'),9,[30]]]){
  assert.throws(()=>commentaryContent(html,{canonical,mirrorPageMarkers:pages}),/Invalid commentary paragraphs/);
 }
});

test('the bounded Chalmers Ja 14 archive rejects wrong identity, edition and locators',()=>{
 const header='<section class="sutta" id="ja14"><div class="hgroup"><h1>14. Vatamiga Jātaka</h1></div>';
 const markers='<a id="pts-vp-pi157"></a><a id="pts-vp-pi158"></a><a id="pts-vp-pi159"></a><a id="pts-vp-en45"></a><a id="pts-vp-en46"></a>';
 const attribution='<aside id="metaarea">Vol. 1, translated by <span class="author">Robert Chalmers</span>, 1895.</aside>';
 const body=Array.from({length:16},(_,i)=>'<p>Paragraph '+(i+1)+'.</p>').join('');
 const html=header+markers+body+attribution;
 assert.equal(archivedJa14Content(html).paragraphs.length,16);
 const h=attest(archivedJa14Content(html));
 assert.equal(attest(archivedJa14Content(html.replace('</aside>','<p>More credits</p></aside>'))),h);
 assert.notEqual(attest(archivedJa14Content(html.replace('Paragraph 13','Changed narrative'))),h);
 assert.throws(()=>archivedJa14Content(html.replace('id="ja14"','id="ja13"')));
 assert.throws(()=>archivedJa14Content(html.replace('Chalmers','Other')));
 assert.throws(()=>archivedJa14Content(html.replace('pts-vp-pi159','pts-vp-pi160')));
 const source={kind:'commentary',fingerprint:'sc2016-ja14-content-v1',pin_url:'https://www.dhammatalks.net/suttacentral/sc2016/sc/en/ja14.html'};
 assert.equal(fixtureName('ja14',source),'sc2016-ja14.html');
 assert.throws(()=>fixtureName('ja15',source));
 assert.throws(()=>fixtureName('ja14',{...source,pin_url:source.pin_url.replace('www.dhammatalks.net','example.org')}));
});

test('general archived commentary gate binds title, source identity and both page sequences',async()=>{
 const {archivedCommentaryContent: parse}=await import('../scripts/source-content.mjs');
 const html='<section class="sutta" id="ja407"><div class="hgroup"><h1>407. Mahakapi Jātaka</h1></div>'+
  '<p><a id="pts-vp-pi373"></a>Confirmed paragraph.</p>'+
  '<aside id="metaarea">edited by <span class="author">E.B. Cowell</span></aside>';
 const pin={archive_title:'407. Mahakapi Jātaka',archive_pali_markers:[373],archive_english_markers:[],archive_paragraph_count:1,
  kind:'commentary',pin_url:'https://www.dhammatalks.net/suttacentral/sc2016/sc/en/ja407.html',fingerprint:'sc2016-story-content-v1'};
 const result=parse(html,'ja407',pin);
 assert.deepEqual(result.paragraphs,['Confirmed paragraph.']);
 assert.notEqual(attest(result),attest(parse(html.replace('Confirmed','Altered'),'ja407',pin)));
 assert.throws(()=>parse(html,'ja516',pin),/archive story title/);
 assert.throws(()=>parse(html.replace('373','372'),'ja407',pin),/page scope/);
 assert.throws(()=>parse(html.replace('E.B. Cowell','Other'),'ja407',pin),/Wrong archived edition/);
 assert.equal(fixtureName('ja407',pin),'sc2016-ja407.html');
 assert.throws(()=>fixtureName('ja516',pin),/Unexpected source/);
 assert.throws(()=>fixtureName('ja407',{...pin,pin_url:pin.pin_url.replace('www.dhammatalks.net','example.org')}),/Unexpected source/);
});

test('publisher HTML witness binds an exact story title without trusting web chrome',()=>{
 const title='Ja 547 The Birth Story about (the Great King) Vessantara (Mahānipāta)';
 assert.doesNotThrow(()=>verifyEnglishPublisherIdentity('<head><title>'+title+'</title></head><svg><title>Illustration</title></svg>',title));
 assert.throws(()=>verifyEnglishPublisherIdentity('<head><title>'+title.replace('547','546')+'</title></head>',title),/publisher edition title/);
 assert.throws(()=>verifyEnglishPublisherIdentity('<head><title>'+title+'</title><title>'+title+'</title></head>',title),/one checked/);
});
