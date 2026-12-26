import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {validateIllustrationIndex,resolveIllustration} from '../web/illustration-model.mjs';
import {auditIllustrations} from '../scripts/illustration-audit.mjs';
import {bookIndex} from '../web/puskola-book.mjs';
import {publicCatalogue} from '../scripts/export-catalogue.mjs';
import {catalogueSlots,coverIdentity} from '../web/heritage-model.mjs';
const read=async path=>JSON.parse(await readFile(new URL('../'+path,import.meta.url),'utf8'));
const corpus=await read('web/stories.json'),index=await read('web/illustration-index.json'),report=await read('graph/verification_report.json');
const noJa12Index=()=>{const clone=structuredClone(index);delete clone.stories.ja12;return clone;};
test('source and art byte receipts match independently pinned source content',async()=>{assert.ok(await auditIllustrations(corpus,index));});
test('strict story ownership, localized alt, and explicit archival credit; no corpus status promotion',()=>{
 const original=structuredClone(corpus);validateIllustrationIndex(index,corpus.stories);
 for(const id of ['ja1','ja3','ja4','ja5','ja6','ja7','ja8','ja9','ja10','ja11','ja12','ja13','ja14','ja15','ja16','ja17','ja18','ja19','ja20','ja21','ja22','ja23','ja24','ja25','ja26','ja27','ja28','ja316','ja407','ja547'])for(const lang of ['si','en']){
  const art=resolveIllustration(index,id,lang);assert.ok(art.path.startsWith('./illustrations/'+id+'/'));assert.ok(art.alt);assert.ok(art.caption);assert.ok(art.credit);
  assert.equal(art.kind,'ai_editorial_illustration');
  if(['ja1','ja3'].includes(id)){const archive=resolveIllustration(index,id,lang,{variant:'archival'});assert.equal(archive.kind,'archival_editorial_illustration');assert.ok(archive.source.includes('gutenberg.org'));assert.ok(art.sceneCaption);}
  assert.notEqual(art.alt,resolveIllustration(index,id,lang==='si'?'en':'si').alt);
 }
 for(const story of corpus.stories.filter(s=>!['ja1','ja3','ja4','ja5','ja6','ja7','ja8','ja9','ja10','ja11','ja12','ja13','ja14','ja15','ja16','ja17','ja18','ja19','ja20','ja21','ja22','ja23','ja24','ja25','ja26','ja27','ja28','ja316','ja407','ja547'].includes(s.id)))assert.equal(resolveIllustration(index,story.id,'si'),null);
 assert.equal(resolveIllustration(index,'ja1','en',{variant:'missing'}),null);assert.equal(resolveIllustration(index,'ja1','en',{scene:'care'}),null);assert.equal(resolveIllustration(index,'ja28','en',{scene:'teaching'}).path,'./illustrations/ja28/frame.webp');
 assert.equal(Object.keys(bookIndex).join(','),'ja28,ja3,ja1,ja4,ja5,ja6,ja7,ja8,ja9,ja10,ja11,ja12,ja13,ja14,ja15,ja16,ja17');assert.equal(report.full_book_audit.full_verified_stories,0);assert.equal(report.full_book_audit.summary_only_stories,corpus.stories.length-17);assert.deepEqual(corpus,original);
});
test('cross-story art, identical hashes, missing localization, and false source IDs fail closed',()=>{
 for(const mutate of [
  x=>x.stories.ja1.entries.archival.path=x.stories.ja28.entries.care.path,
  x=>x.stories.ja1.entries.archival.asset.sha256=x.stories.ja3.entries.archival.asset.sha256,
  x=>delete x.stories.ja1.entries.archival.alt.si,
  x=>x.stories.ja1.entries.archival.grounding.source_sha256='0'.repeat(64),
  x=>x.stories.ja1.entries.archival.grounding.paragraphs[0].ordinal=999
 ]){const x=structuredClone(index);mutate(x);assert.throws(()=>validateIllustrationIndex(x,corpus.stories));}
});
test('modified asset bytes and modified source paragraph hashes fail the build audit',async()=>{
 const corrupted=structuredClone(index);corrupted.stories.ja3.entries.archival.grounding.paragraphs[0].sha256='0'.repeat(64);await assert.rejects(auditIllustrations(corpus,corrupted),/narrative scene locator differs/);
 await assert.rejects(auditIllustrations(corpus,index,{read:async(url,...a)=>url.pathname.endsWith('ja3-babbitt-young-1912-p017.webp')?Buffer.alloc(index.stories.ja3.entries.archival.asset.bytes):readFile(url,...a)}),/asset SHA-256/);
});

test('declared pixel dimensions cannot diverge from original or optimized files',async()=>{
 const corrupt=structuredClone(index);corrupt.stories.ja3.entries.archival.asset.width=499;corrupt.stories.ja3.entries.archival.original.width=499;
 await assert.rejects(auditIllustrations(corpus,corrupt),/asset dimensions/);
});

test('new mural entries carry exact narrative paragraphs, original image provenance and web budget',async()=>{
 for(const [id,ord] of [['ja1',[30,31,32]],['ja3',[9,10]]]){
  const e=index.stories[id].entries.mural;assert.deepEqual(e.grounding.paragraphs.map(p=>p.ordinal),ord);
  assert.equal(e.asset.width,960);assert.equal(e.asset.height,640);assert.ok(e.asset.bytes<180000);
  assert.match(e.attribution.generated_png.sha256,/^[a-f0-9]{64}$/);assert.equal(e.attribution.generated_png.width,1536);
  assert.ok(e.caption.si&&e.caption.en);
 }
 assert.deepEqual(index.stories.ja1.entries.archival.grounding.paragraphs.map(p=>p.ordinal),[33]);
});

test('no-pack stories retain only exact verified character paragraph receipts',async()=>{
 for(const [id,ord] of [['ja4',41],['ja5',11]]){
  const e=index.stories[id].entries.mural;assert.deepEqual(e.grounding.paragraphs.map(p=>p.ordinal),[ord]);
  const s=corpus.stories.find(s=>s.id===id);assert.ok(e.grounding.crosscheck.character_ids.every(c=>s.characters.some(x=>x.id===c&&x.evidence.paragraph===ord&&x.evidence.sha256===e.grounding.paragraphs[0].sha256)));
  assert.equal(e.asset.width,960);assert.equal(e.asset.height,640);assert.ok(e.asset.bytes<180000);assert.ok(e.caption.si&&e.caption.en);
 }
 for(const mutate of [
  x=>x.stories.ja4.entries.mural.grounding.paragraphs[0].sha256='0'.repeat(64),
  x=>x.stories.ja5.entries.mural.grounding.crosscheck.character_ids=['king-brahmadatta'],
  x=>delete x.stories.ja5.entries.mural.grounding.crosscheck
 ]){const corrupt=structuredClone(index);mutate(corrupt);await assert.rejects(auditIllustrations(corpus,corrupt),/locator differs|missing verified character anchor/);}
});

test('multi-scene art grounds every paragraph in an exact character receipt and fails closed',async()=>{
 for(const [id,ord] of [['ja6',[19,20]],['ja7',[9,13]]]){
  const e=index.stories[id].entries.mural;assert.deepEqual(e.grounding.paragraphs.map(p=>p.ordinal),ord);
  const s=corpus.stories.find(s=>s.id===id);assert.deepEqual(e.grounding.crosscheck.anchors.map(a=>a.paragraph),ord);
  for(const p of e.grounding.paragraphs){const anchor=e.grounding.crosscheck.anchors.find(a=>a.paragraph===p.ordinal);assert.ok(anchor.character_ids.every(c=>s.characters.some(x=>x.id===c&&x.evidence.paragraph===p.ordinal&&x.evidence.sha256===p.sha256)));}
  assert.equal(e.asset.width,960);assert.equal(e.asset.height,640);assert.ok(e.asset.bytes<180000);assert.ok(e.caption.si&&e.caption.en);
 }
 for(const mutate of [
  x=>x.stories.ja6.entries.mural.grounding.crosscheck.anchors.pop(),
  x=>x.stories.ja6.entries.mural.grounding.crosscheck.anchors[1].paragraph=19,
  x=>x.stories.ja7.entries.mural.grounding.paragraphs[1].sha256='0'.repeat(64),
  x=>x.stories.ja7.entries.mural.grounding.crosscheck.anchors[0].character_ids=['king-of-benares']
 ]){const corrupt=structuredClone(index);mutate(corrupt);await assert.rejects(auditIllustrations(corpus,corrupt),/locator differs|missing verified character anchor/);}
});

test('JA8 abridged commentary and JA9 grey hair illustrations match their precise anchors',async()=>{
 for(const [id,ord,actor] of [['ja8',2,'prince-gamani'],['ja9',5,'royal-barber']]){
  const e=index.stories[id].entries.mural;
  const s=corpus.stories.find(s=>s.id===id);
  assert.equal(e.grounding.paragraphs.length,1);
  assert.equal(e.grounding.paragraphs[0].ordinal,ord);
  assert.ok(e.grounding.crosscheck.character_ids.includes(actor));
  assert.equal(e.grounding.paragraphs[0].sha256,s.characters.find(c=>c.id===actor).evidence.sha256);
  assert.ok(e.asset.bytes<180000&&e.caption.si&&e.caption.en);
 }
 const wrong=structuredClone(index);
 wrong.stories.ja8.entries.mural.grounding.crosscheck.character_ids=['discouraged-monk'];
 await assert.rejects(auditIllustrations(corpus,wrong),/locator differs|missing verified character anchor/);
});

test('JA10 peace and JA11 nocturnal safe passage retain every existing pinned paragraph',async()=>{
 for(const [id,refs] of [['ja10',[[8,'former-king-disciple'],[10,'visiting-king'],[11,'ascetic-teacher']]],['ja11',[[10,'lakkhana-deer']]]]){
  const e=index.stories[id].entries.mural,s=corpus.stories.find(s=>s.id===id);
  assert.deepEqual(e.grounding.paragraphs.map(p=>p.ordinal),refs.map(r=>r[0]));
  for(const [ordinal,actor] of refs){
   assert.ok(e.grounding.crosscheck.anchors.find(a=>a.paragraph===ordinal).character_ids.includes(actor));
   assert.equal(e.grounding.paragraphs.find(p=>p.ordinal===ordinal).sha256,s.characters.find(c=>c.id===actor).evidence.sha256);
  }
  assert.equal(e.asset.width,960);assert.equal(e.asset.height,640);assert.ok(e.asset.bytes<180000);assert.ok(e.caption.si&&e.caption.en);
 }
 const wrong=structuredClone(index);wrong.stories.ja10.entries.mural.grounding.crosscheck.anchors.pop();
 await assert.rejects(auditIllustrations(corpus,wrong),/locator differs|missing verified character anchor/);
});

test('uncovered decorative fallback uses the verified Sinhala catalogue slot, never the canonical number',async()=>{
 const fallback=corpus.stories.find(s=>s.id==='ja12'),catalogue=await read('packs/catalogue/catalogue.json');
 assert.equal(fallback.sinhalaNumber,16);assert.equal(catalogue.sinhala_catalogue[15].crosswalk.status,'existing_verified');
 assert.equal(catalogue.sinhala_catalogue[15].crosswalk.pali_id,'ja12');
 assert.equal(resolveIllustration(noJa12Index(),fallback.id,'si'),null);assert.equal(resolveIllustration(noJa12Index(),fallback.id,'en'),null);
 assert.ok(index.stories.ja10&&index.stories.ja11);
});

test('JA13 and JA14 art use exact existing character paragraph pins',async()=>{
 for(const [id,refs] of [['ja13',[[3,'village-doe'],[4,'mountain-stag']]],['ja14',[[13,'wind-deer-ja14'],[15,'brahmadatta-ja14']]]]){
  const e=index.stories[id].entries.mural,s=corpus.stories.find(s=>s.id===id);
  assert.deepEqual(e.grounding.paragraphs.map(p=>p.ordinal),refs.map(r=>r[0]));
  for(const [ordinal,actor] of refs){
   assert.ok(e.grounding.crosscheck.anchors.find(a=>a.paragraph===ordinal).character_ids.includes(actor));
   assert.equal(e.grounding.paragraphs.find(p=>p.ordinal===ordinal).sha256,s.characters.find(c=>c.id===actor).evidence.sha256);
  }
  assert.equal(e.asset.width,960);assert.equal(e.asset.height,640);assert.ok(e.asset.bytes<180000);
 }
 const wrong=structuredClone(index);wrong.stories.ja14.entries.mural.grounding.crosscheck.anchors[1].character_ids=['sanjaya-ja14'];
 await assert.rejects(auditIllustrations(corpus,wrong),/narrative scene locator differs/);
 assert.equal(resolveIllustration(noJa12Index(),'ja12','si'),null);
});
test('JA14 legacy scope is strictly bound to that exact story, fingerprint, SHA, URL and 16 paragraphs',()=>{
 validateIllustrationIndex(index,corpus.stories);
 const beyond=structuredClone(index);beyond.stories.ja14.entries.mural.grounding.paragraphs[0].ordinal=17;
 assert.throws(()=>validateIllustrationIndex(beyond,corpus.stories),/invalid narrative locator/);
 for(const explicit of [false,true])for(const change of ['sha256','url','pin_url','fingerprint']){
  const bad=structuredClone(corpus.stories),reg=structuredClone(index),receipt=bad.find(s=>s.id==='ja14').sources.find(s=>s.kind==='commentary'),g=reg.stories.ja14.entries.mural.grounding;
  if(explicit)receipt.archive_paragraph_count=16;
  if(change==='sha256')receipt.sha256=g.source_sha256='0'.repeat(64);
  if(change==='url')receipt.url=g.source_url='https://example.invalid/ja14';
  if(change==='pin_url')receipt.pin_url='https://example.invalid/ja14';
  if(change==='fingerprint')receipt.fingerprint=g.fingerprint='arbitrary-fingerprint';
  assert.throws(()=>validateIllustrationIndex(reg,bad),/invalid source paragraph scope/);
 }
 for(const count of [0,15,17,null,16.5,Number.MAX_SAFE_INTEGER+1]){
  const bad=structuredClone(corpus.stories);
  bad.find(s=>s.id==='ja14').sources.find(s=>s.kind==='commentary').archive_paragraph_count=count;
  assert.throws(()=>validateIllustrationIndex(index,bad),/invalid source paragraph scope/);
 }
 for(const explicit of [false,true]){
  const other=structuredClone(corpus.stories),reg=structuredClone(index),r=other.find(s=>s.id==='ja13').sources.find(s=>s.kind==='commentary'),g=reg.stories.ja13.entries.mural.grounding;
  Object.assign(r,{fingerprint:'sc2016-ja14-content-v1',sha256:'b6c71d0bd12c8a3e6635a0577ce532b3ee97e5c4d4039156530bdc41f36b8535',url:'https://www.dhammatalks.net/suttacentral/sc2016/sc/en/ja14.html',pin_url:'https://www.dhammatalks.net/suttacentral/sc2016/sc/en/ja14.html'});delete r.archive_paragraph_count;
  if(explicit)r.archive_paragraph_count=16;
  Object.assign(g,{fingerprint:r.fingerprint,source_sha256:r.sha256,source_url:r.url});
  assert.throws(()=>validateIllustrationIndex(reg,other),/invalid source paragraph scope/);
 }
 // Explicit 16 is allowed only for this same exact, independently verified archive.
 const exact=structuredClone(corpus.stories);
 exact.find(s=>s.id==='ja14').sources.find(s=>s.kind==='commentary').archive_paragraph_count=16;
 assert.equal(validateIllustrationIndex(index,exact),index);
});

test('JA15 initial lesson arrangement and JA16 safe return preserve exact scene anchors',async()=>{
 for(const [id,anchors] of [['ja15',[[4,['mother-deer-ja15','teacher-deer-ja15','young-deer-ja15']]]],['ja16',[[11,['teacher-deer-ja16','mother-deer-ja16']],[15,['young-deer-ja16']]]]]){
  const e=index.stories[id].entries.mural,s=corpus.stories.find(s=>s.id===id);
  assert.deepEqual(e.grounding.paragraphs.map(p=>p.ordinal),anchors.map(a=>a[0]));
  for(const [ordinal,actors] of anchors){assert.deepEqual(e.grounding.crosscheck.anchors.find(a=>a.paragraph===ordinal).character_ids,actors);
   assert.ok(actors.every(actor=>e.grounding.paragraphs.find(p=>p.ordinal===ordinal).sha256===s.characters.find(c=>c.id===actor).evidence.sha256));}
  assert.equal(e.asset.width,960);assert.equal(e.asset.height,640);assert.ok(e.asset.bytes<180000&&e.caption.si&&e.caption.en);
 }
 const wrong=structuredClone(index);wrong.stories.ja15.entries.mural.grounding.crosscheck.anchors[0].character_ids=['monk-ja15'];
 await assert.rejects(auditIllustrations(corpus,wrong),/narrative scene locator differs/);
 const wrong16=structuredClone(index);wrong16.stories.ja16.entries.mural.grounding.crosscheck.anchors[1].character_ids=['mother-deer-ja16'];
 await assert.rejects(auditIllustrations(corpus,wrong16),/narrative scene locator differs/);
 assert.equal(resolveIllustration(noJa12Index(),'ja12','si'),null);
});

test('JA17 reconciliation and JA18 riverbank inquiry preserve exact character anchors',async()=>{
 for(const [id,anchors] of [['ja17',[[5,['lion-ja17','tiger-ja17']],[7,['hermit-ja17']]]],['ja18',[[4,['goat-ja18','students-ja18']]]]]){
  const e=index.stories[id].entries.mural,s=corpus.stories.find(s=>s.id===id);
  assert.deepEqual(e.grounding.paragraphs.map(p=>p.ordinal),anchors.map(a=>a[0]));
  for(const [ordinal,actors] of anchors){assert.deepEqual(e.grounding.crosscheck.anchors.find(a=>a.paragraph===ordinal).character_ids,actors);
   assert.ok(actors.every(actor=>e.grounding.paragraphs.find(p=>p.ordinal===ordinal).sha256===s.characters.find(c=>c.id===actor).evidence.sha256));}
  assert.equal(e.asset.width,960);assert.equal(e.asset.height,640);assert.ok(e.asset.bytes<180000&&e.caption.si&&e.caption.en);
 }
 for(const [id,actor] of [['ja17','elder-dark-ja17'],['ja18','tree-spirit-ja18']]){
  const wrong=structuredClone(index);wrong.stories[id].entries.mural.grounding.crosscheck.anchors[0].character_ids=[actor];
  await assert.rejects(auditIllustrations(corpus,wrong),/narrative scene locator differs/);
 }
 assert.equal(resolveIllustration(noJa12Index(),'ja12','si'),null);
});

test('canonical JA19 and JA20 art uses story IDs, not Sinhala catalogue numbering, with exact character anchors',async()=>{
 for(const [id,number,anchors] of [['ja19',13,[[4,['village-headman-ja19','tree-spirit-ja19']]]],['ja20',22,[[4,['monkey-troop-ja20']],[7,['monkey-king-ja20']]]]]){
  const e=index.stories[id].entries.mural,s=corpus.stories.find(s=>s.id===id);
  assert.equal(s.sinhalaNumber,number);assert.ok(e.path.startsWith('illustrations/'+id+'/'));
  assert.deepEqual(e.grounding.paragraphs.map(p=>p.ordinal),anchors.map(a=>a[0]));
  for(const [ordinal,actors] of anchors){assert.deepEqual(e.grounding.crosscheck.anchors.find(a=>a.paragraph===ordinal).character_ids,actors);
   assert.ok(actors.every(actor=>e.grounding.paragraphs.find(p=>p.ordinal===ordinal).sha256===s.characters.find(c=>c.id===actor).evidence.sha256));}
  assert.equal(e.asset.width,960);assert.equal(e.asset.height,640);assert.ok(e.asset.bytes<180000&&e.caption.si&&e.caption.en);
 }
 assert.notEqual(resolveIllustration(index,'ja19','si').path,resolveIllustration(index,'ja13','si').path);
 const wrong=structuredClone(index);wrong.stories.ja19.entries.mural.path=wrong.stories.ja13.entries.mural.path;
 assert.throws(()=>validateIllustrationIndex(wrong,corpus.stories),/path or asset mismatch/);
 for(const [id,actor] of [['ja19','merchants-ja19'],['ja20','water-ogre-ja20']]){
  const wrong=structuredClone(index);wrong.stories[id].entries.mural.grounding.crosscheck.anchors[0].character_ids=[actor];
  await assert.rejects(auditIllustrations(corpus,wrong),/narrative scene locator differs/);
 }
 assert.equal(resolveIllustration(noJa12Index(),'ja12','si'),null);
});

test('canonical JA21 and JA22 art preserves non-equivalent catalogue numbering and exact scene anchors',async()=>{
 for(const [id,number,anchors] of [['ja21',14,[[3,['antelope-ja21','hunter-ja21']]]],['ja22',23,[[6,['dog-leader-ja22','servants-ja22']],[13,['brahmadatta-ja22']]]]]){
  const e=index.stories[id].entries.mural,s=corpus.stories.find(s=>s.id===id);
  assert.equal(s.sinhalaNumber,number);assert.ok(e.path.startsWith('illustrations/'+id+'/'));
  assert.deepEqual(e.grounding.paragraphs.map(p=>p.ordinal),anchors.map(a=>a[0]));
  for(const [ordinal,actors] of anchors){assert.deepEqual(e.grounding.crosscheck.anchors.find(a=>a.paragraph===ordinal).character_ids,actors);
   assert.ok(actors.every(actor=>e.grounding.paragraphs.find(p=>p.ordinal===ordinal).sha256===s.characters.find(c=>c.id===actor).evidence.sha256));}
  assert.equal(e.asset.width,960);assert.equal(e.asset.height,640);assert.ok(e.asset.bytes<180000&&e.caption.si&&e.caption.en);
 }
 assert.notEqual(resolveIllustration(index,'ja21','si').path,resolveIllustration(index,'ja14','si').path);
 for(const [id,actor] of [['ja21','devadatta-ja21'],['ja22','palace-dogs-ja22']]){
  const wrong=structuredClone(index);wrong.stories[id].entries.mural.grounding.crosscheck.anchors[0].character_ids=[actor];
  await assert.rejects(auditIllustrations(corpus,wrong),/narrative scene locator differs/);
 }
 assert.equal(resolveIllustration(noJa12Index(),'ja12','si'),null);
});

test('JA23 mercy and JA24 two-horse preparation use canonical IDs and exact existing anchors',async()=>{
 for(const [id,number,anchors] of [['ja23',24,[[6,['horse-ja23']],[7,['king-ja23']]]],['ja24',15,[[3,['elder-horse-ja24','younger-horse-ja24','charioteer-ja24']]]]]){
  const e=index.stories[id].entries.mural,s=corpus.stories.find(s=>s.id===id);
  assert.equal(s.sinhalaNumber,number);assert.ok(e.path.startsWith('illustrations/'+id+'/'));
  assert.deepEqual(e.grounding.paragraphs.map(p=>p.ordinal),anchors.map(a=>a[0]));
  for(const [ordinal,actors] of anchors){assert.deepEqual(e.grounding.crosscheck.anchors.find(a=>a.paragraph===ordinal).character_ids,actors);
   assert.ok(actors.every(actor=>e.grounding.paragraphs.find(p=>p.ordinal===ordinal).sha256===s.characters.find(c=>c.id===actor).evidence.sha256));}
  assert.equal(e.asset.width,960);assert.equal(e.asset.height,640);assert.ok(e.asset.bytes<180000&&e.caption.si&&e.caption.en);
 }
 assert.notEqual(resolveIllustration(index,'ja23','si').path,resolveIllustration(index,'ja24','si').path);
 assert.notEqual(resolveIllustration(index,'ja24','si').path,resolveIllustration(index,'ja15','si').path);
 for(const [id,actor] of [['ja23','knight-ja23'],['ja24','king-ja24']]){
  const wrong=structuredClone(index);wrong.stories[id].entries.mural.grounding.crosscheck.anchors[0].character_ids=[actor];
  await assert.rejects(auditIllustrations(corpus,wrong),/narrative scene locator differs/);
 }
 assert.equal(resolveIllustration(noJa12Index(),'ja12','si'),null);
});

test('JA25 change of bathing place and JA26 good company bind exact scene anchors',async()=>{
 for(const [id,number,anchors] of [['ja25',25,[[17,['horse-ja25','groom-ja25']],[18,['minister-ja25']]]],['ja26',26,[[5,['elephant-ja26']],[8,['minister-ja26','wise-visitors-ja26']]]]]){
  const e=index.stories[id].entries.mural,s=corpus.stories.find(s=>s.id===id);
  assert.equal(s.sinhalaNumber,number);assert.ok(e.path.startsWith('illustrations/'+id+'/'));
  assert.deepEqual(e.grounding.paragraphs.map(p=>p.ordinal),anchors.map(a=>a[0]));
  for(const [ordinal,actors] of anchors){assert.deepEqual(e.grounding.crosscheck.anchors.find(a=>a.paragraph===ordinal).character_ids,actors);
   assert.ok(actors.every(actor=>e.grounding.paragraphs.find(p=>p.ordinal===ordinal).sha256===s.characters.find(c=>c.id===actor).evidence.sha256));}
  assert.equal(e.asset.width,960);assert.equal(e.asset.height,640);assert.ok(e.asset.bytes<180000&&e.caption.si&&e.caption.en);
 }
 for(const [id,actor] of [['ja25','monk-ja25'],['ja26','bad-company-ja26']]){
  const wrong=structuredClone(index);wrong.stories[id].entries.mural.grounding.crosscheck.anchors[0].character_ids=[actor];
  await assert.rejects(auditIllustrations(corpus,wrong),/narrative scene locator differs/);
 }
 assert.equal(resolveIllustration(noJa12Index(),'ja12','si'),null);
});

test('JA27 feeding reunion and JA316 solitary lunar observation use exact existing scene anchors',async()=>{
 for(const [id,number,anchors] of [['ja27',27,[[5,['elephant-ja27']],[8,['dog-ja27']]]],['ja316',308,[[3,['hare']]]]]){
  const e=index.stories[id].entries.mural,s=corpus.stories.find(s=>s.id===id);
  assert.equal(s.sinhalaNumber,number);assert.ok(e.path.startsWith('illustrations/'+id+'/'));
  assert.deepEqual(e.grounding.paragraphs.map(p=>p.ordinal),anchors.map(a=>a[0]));
  for(const [ordinal,actors] of anchors){assert.deepEqual(e.grounding.crosscheck.anchors.find(a=>a.paragraph===ordinal).character_ids,actors);
   assert.ok(actors.every(actor=>e.grounding.paragraphs.find(p=>p.ordinal===ordinal).sha256===s.characters.find(c=>c.id===actor).evidence.sha256));}
  assert.equal(e.asset.width,960);assert.equal(e.asset.height,640);assert.ok(e.asset.bytes<180000&&e.caption.si&&e.caption.en);
 }
 for(const [id,actor] of [['ja27','mahout-ja27'],['ja316','monkey']]){
  const wrong=structuredClone(index);wrong.stories[id].entries.mural.grounding.crosscheck.anchors[0].character_ids=[actor];
  if(id==='ja27')wrong.stories[id].entries.mural.grounding.crosscheck.anchors[0].character_ids=['minister-ja27'];
  await assert.rejects(auditIllustrations(corpus,wrong),/narrative scene locator differs/);
 }
 const unsupported=structuredClone(index),g=unsupported.stories.ja316.entries.mural.grounding;
 g.paragraphs.unshift({ordinal:2,sha256:'e42253240d0db5b49fed94778ad00bc0995dd06eccf04780a3970b2356884dd9'});
 g.crosscheck.anchors.unshift({paragraph:2,character_ids:['hare','otter','jackal','monkey']});
 await assert.rejects(auditIllustrations(corpus,unsupported),/narrative scene locator differs/);
 assert.equal(resolveIllustration(noJa12Index(),'ja12','si'),null);
});

test('JA407 calm care and JA547 symbolic journey illustrations have narrowly scoped exact actor evidence',async()=>{
 for(const [id,number,anchors,verseRef] of [['ja407',396,[[2,['monkey-king','human-king']]],'ja407:1.1'],['ja547',541,[[302,['yakkhas']]],'ja547:224.1']]){
  const e=index.stories[id].entries.mural,s=corpus.stories.find(s=>s.id===id);
  assert.equal(s.sinhalaNumber,number);assert.equal(s.verse.ref,verseRef);assert.equal(s.verse.segments.length,4);
  assert.ok(e.path.startsWith('illustrations/'+id+'/'));
  assert.deepEqual(e.grounding.paragraphs.map(p=>p.ordinal),anchors.map(a=>a[0]));
  for(const [ordinal,actors] of anchors){assert.deepEqual(e.grounding.crosscheck.anchors.find(a=>a.paragraph===ordinal).character_ids,actors);
   assert.ok(actors.every(actor=>e.grounding.paragraphs.find(p=>p.ordinal===ordinal).sha256===s.characters.find(c=>c.id===actor).evidence.sha256));}
  assert.equal(e.asset.width,960);assert.equal(e.asset.height,640);assert.ok(e.asset.bytes<180000&&e.caption.si&&e.caption.en);
 }
 for(const [id,actor] of [['ja407','troop'],['ja547','jali']]){
  const wrong=structuredClone(index);wrong.stories[id].entries.mural.grounding.crosscheck.anchors[0].character_ids=[actor];
  await assert.rejects(auditIllustrations(corpus,wrong),/narrative scene locator differs/);
 }
 const remaining=corpus.stories.filter(s=>!index.stories[s.id]).map(s=>s.id);
 assert.deepEqual(remaining,[]);assert.equal(resolveIllustration(noJa12Index(),'ja12','si'),null);
});

test('conditional JA12 art accepts only the independently reviewed actor paragraph receipt; old unpinned corpus and altered anchor fail',async()=>{
 const entry=index.stories.ja12.entries.mural,story=corpus.stories.find(s=>s.id==='ja12');
 assert.equal(story.sinhalaNumber,16);
 assert.deepEqual(entry.grounding.paragraphs,[{ordinal:23,sha256:'313af353d3a13ea427a5091614a7c4f8b4ef4d1be8034e9ec0dad43fc2757e35'}]);
 assert.deepEqual(entry.grounding.crosscheck.anchors,[{paragraph:23,character_ids:['banyan-deer','pregnant-doe']}]);
 assert.ok(await auditIllustrations(corpus,index));
 // Reconstruct pre-review actor metadata in synthetic corpus, not a new source.
 const unpinned=structuredClone(corpus);
 for(const actor of unpinned.stories.find(s=>s.id==='ja12').characters){delete actor.locator;delete actor.evidence;}
 await assert.rejects(auditIllustrations(unpinned,index),/narrative scene locator differs from verified character receipt/);
 const wrong=structuredClone(index);wrong.stories.ja12.entries.mural.grounding.crosscheck.anchors[0].character_ids=['brahmadatta'];
 await assert.rejects(auditIllustrations(corpus,wrong),/narrative scene locator differs/);
 const changed=structuredClone(corpus);changed.stories.find(s=>s.id==='ja12').characters[0].evidence.sha256='0'.repeat(64);
 await assert.rejects(auditIllustrations(changed,index),/narrative scene locator differs/);
 assert.equal(entry.asset.width,960);assert.equal(entry.asset.height,640);assert.ok(entry.asset.bytes<180000);
 assert.ok(entry.alt.si&&entry.alt.en&&entry.caption.si&&entry.caption.en);
 assert.equal(Object.keys(index.stories).length,corpus.stories.length);
 assert.equal(resolveIllustration(noJa12Index(),'ja12','si'),null);
 assert.equal(resolveIllustration(index,'ja999','si'),null);
});

test('real queued USJ550 has source-pinned catalogue metadata but no verified Pali identity or artwork',async()=>{
 const catalogue=publicCatalogue(await read('packs/catalogue/catalogue.json'),corpus.stories);
 const row=catalogue.rows[549];assert.equal(row.number,550);assert.equal(row.status,'queued');assert.equal(row.story_id,null);
 assert.match(row.usj.sha256,/^[a-f0-9]{64}$/);assert.match(row.sinhala_index.sha256,/^[a-f0-9]{64}$/);
 const slot=catalogueSlots(corpus.stories,catalogue)[549];assert.equal(slot.story,null);
 assert.equal(coverIdentity(slot,'si').number,'අංක 550');assert.equal(coverIdentity(slot,'en').number,'Catalogue 550');
 for(const lang of ['si','en']){assert.equal(resolveIllustration(index,row.story_id,lang),null);assert.equal(resolveIllustration(index,'ja550',lang),null);}
 assert.equal(catalogue.metrics.queued,520);assert.equal(Object.keys(index.stories).length,catalogue.metrics.indexed);
});
