import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {findStories,simplify,shapeGraph,readLocator,validateCorpus} from '../web/model.mjs';
const corpus=validateCorpus(JSON.parse(await readFile(new URL('../web/stories.json',import.meta.url),'utf8')));
test('the reviewed stories retain distinct edition numbers',()=>{
 assert.deepEqual(corpus.stories.map(s=>[s.id,s.sinhalaNumber]),[['ja1',1],['ja3',3],['ja4',4],['ja5',5],['ja6',6],['ja7',7],['ja8',8],['ja9',9],['ja10',10],['ja11',11],['ja12',16],['ja13',17],['ja14',18],['ja15',19],['ja16',20],['ja17',12],['ja18',21],['ja19',13],['ja20',22],['ja21',14],['ja22',23],['ja23',24],['ja24',15],['ja25',25],['ja26',26],['ja27',27],['ja28',28],['ja316',308],['ja407',396],['ja547',541]]);
 assert.equal(readLocator('JA12',corpus.stories).sinhalaNumber,16);
 assert.equal(readLocator('ja29',corpus.stories),null);
 assert.equal(readLocator('JA407',corpus.stories).sinhalaNumber,396);
 assert.equal(readLocator('ja516',corpus.stories),null);
 assert.equal(readLocator('JA547',corpus.stories).sinhalaNumber,541);
 assert.equal(readLocator('ja541',corpus.stories),null);
});
test('Sinhala text survives accent-folding; canonical Pāli remains searchable',()=>{
 assert.equal(simplify('නිග්‍රෝධමිග'),simplify('නිග්රෝධමිග'));
 assert.equal(findStories(corpus.stories,'Apannaka')[0].id,'ja1');
 assert.equal(findStories(corpus.stories,'නිග්‍රෝධමිග')[0].id,'ja12');
 assert.deepEqual(findStories(corpus.stories,'#016').map(s=>s.id),['ja12']);
});
test('graph is scoped to the selected story; every appearance has a cited narrative',()=>{
 for(const story of corpus.stories){
  const m=shapeGraph(story);
  assert.equal(m.edges.length,story.characters.length);
  assert.ok(m.edges.every(e=>e.from===story.id&&e.receipt==='commentary'));
  assert.ok(m.characters.every(p=>p.x>=0&&p.x<=600&&p.y>=0&&p.y<=370));
 }
});
test('corrupt provenance and misclassified evidence fail closed',()=>{
 const bad=structuredClone(corpus);bad.stories[0].sources[0].sha256='fake';
 assert.throws(()=>validateCorpus(bad),/Invalid source provenance/);
 const mismatch=structuredClone(corpus);mismatch.stories[0].verse.ref='ja999:1.1';
 assert.throws(()=>validateCorpus(mismatch),/canonical excerpt/);
 const uncited=structuredClone(corpus);uncited.stories[0].characters[0].source='pali';
 assert.throws(()=>validateCorpus(uncited),/Uncited/);
});

test('source registry remains synchronized with published edition IDs and verse pins',async()=>{
 const pins=JSON.parse(await readFile(new URL('../packs/source-pins.json',import.meta.url),'utf8'));
 assert.deepEqual(pins.map(p=>p.id),corpus.stories.map(s=>s.id));
 for(const story of corpus.stories){
  const pin=pins.find(p=>p.id===story.id),pali=story.sources.find(s=>s.kind==='pali');
  assert.equal(pin.number_by_edition.usj_sinhala_index,story.sinhalaNumber);
  assert.deepEqual(pin.verse_segment_ids,story.verse.segments.map(s=>s.ref));
  assert.ok(pin.sources.some(s=>s.layer==='canonical_verse'&&s.sha256===pali.sha256&&s.url===pali.pin_url));
  assert.equal(pin.usj_catalog,story.sources.find(s=>s.kind==='sinhala_catalog').url);
 }
 const broken=structuredClone(corpus);broken.stories.at(-1).characters[0].evidence.paragraph=0;
 assert.throws(()=>validateCorpus(broken),/paragraph receipt/);
});

test('Cūḷaseṭṭhi resolves by Sinhala and Romanized Pāli and keeps the trade plot outside the verse',()=>{
 const s=readLocator('JA4',corpus.stories);
 assert.equal(s.sinhalaNumber,4);
 assert.equal(findStories(corpus.stories,'#004')[0].id,'ja4');
 assert.equal(findStories(corpus.stories,'චුල්ලසෙට්ඨි')[0].id,'ja4');
 assert.equal(findStories(corpus.stories,'Culasetthi')[0].id,'ja4');
 assert.deepEqual(s.verse.segments.map(v=>v.ref),['ja4:1.1','ja4:1.2','ja4:1.3','ja4:1.4']);
 assert.equal(shapeGraph(s).edges.length,5);
 assert.ok(s.characters.every(a=>a.source==='commentary' && [39,41,42].includes(a.evidence.paragraph)));
 assert.ok(s.caveats.en.includes('not historical'));
});

test('Taṇḍulanāḷi distinguishes native verse, separate Sinhala catalogue and narrative actors',()=>{
 const s=readLocator('JA5',corpus.stories);
 assert.equal(findStories(corpus.stories,'#005')[0].id,'ja5');
 assert.equal(findStories(corpus.stories,'Tandulanali')[0].id,'ja5');
 assert.equal(findStories(corpus.stories,'තණ්ඩුලනාළි')[0].id,'ja5');
 assert.deepEqual(s.verse.segments.map(v=>v.ref),['ja5:1.1','ja5:1.2','ja5:1.3','ja5:1.4']);
 assert.ok(!s.verse.text.includes('pañcasata')&&!s.verse.text.includes('පඤ්චසත'));
 assert.deepEqual(s.characters.map(a=>a.evidence.paragraph),[8,9,10,11]);
 assert.ok(s.characters.every(a=>a.source==='commentary'));
 assert.ok(s.caveats.en.includes('not advice'));
});

test('Devadhamma keeps the ethical stanza separate from the pool narrative',()=>{
 const s=findStories(corpus.stories,'#006')[0];
 assert.equal(s.id,'ja6');
 assert.equal(findStories(corpus.stories,'දේවධර්ම')[0].id,'ja6');
 assert.equal(s.verse.segments.length,4);
 assert.equal(s.verse.ref,'ja6:1.1');
 assert.match(s.verse.text,/Hiriottappa/);
 assert.ok(s.characters.every(x=>x.source==='commentary'&&x.evidence?.paragraph));
 assert.equal(s.characters.find(x=>x.id==='pool-guardian').evidence.paragraph,20);
});

test('Kaṭṭhahāri preserves the child’s canonical request without attributing the folklore to the stanza',()=>{
 const s=readLocator('ja7',corpus.stories);
 assert.equal(findStories(corpus.stories,'#007')[0].id,'ja7');
 assert.equal(findStories(corpus.stories,'Katthahari')[0].id,'ja7');
 assert.equal(findStories(corpus.stories,'කට්ඨහාරී')[0].id,'ja7');
 assert.deepEqual(s.verse.segments.map(p=>p.ref),['ja7:1.1','ja7:1.2','ja7:1.3','ja7:1.4']);
 assert.deepEqual(s.characters.map(a=>a.evidence.paragraph),[9,12,13]);
 assert.ok(s.characters.every(a=>a.source==='commentary'));
 assert.ok(s.contentNote.en.includes('child in danger'));
 assert.ok(!/danger|supernatural|threw|ring/i.test(s.familyExcerpt.en));
});

test('Gāmaṇi keeps the shorter entry separate from the Saṃvara narrative it references',()=>{
 const s=readLocator('ja8',corpus.stories);
 assert.equal(findStories(corpus.stories,'#008')[0].id,'ja8');
 assert.equal(findStories(corpus.stories,'Gamani')[0].id,'ja8');
 assert.equal(findStories(corpus.stories,'ගාමණී')[0].id,'ja8');
 assert.deepEqual(s.verse.segments.map(p=>p.ref),['ja8:1.1','ja8:1.2','ja8:1.3','ja8:1.4']);
 assert.match(s.caveats.en,/first person/);
 assert.match(s.summaries.en,/Ja 462/);
 assert.deepEqual(s.characters.map(a=>a.evidence.paragraph),[2,2,5]);
 assert.equal(s.sources.find(x=>x.kind==='commentary').archive_english_markers[0],30);
});

test('Makhādeva keeps the native title and the three commentary-only roles',()=>{
 const s=readLocator('ja9',corpus.stories);
 assert.equal(findStories(corpus.stories,'#009')[0].id,'ja9');
 assert.equal(findStories(corpus.stories,'Maghadeva')[0].id,'ja9');
 assert.equal(findStories(corpus.stories,'මඛාදේව')[0].id,'ja9');
 assert.deepEqual(s.verse.segments.map(p=>p.ref),['ja9:1.1','ja9:1.2','ja9:1.3','ja9:1.4']);
 assert.deepEqual(s.sources.map(x=>x.kind),['pali','commentary','sinhala_catalog']);
 assert.deepEqual(s.characters.map(a=>[a.source,a.evidence.paragraph]),[['commentary',6],['commentary',5],['commentary',6]]);
});

test('Living at Ease distinguishes frame and past-life characters from the four canonical lines',()=>{
 const s=readLocator('ja10',corpus.stories);
 assert.equal(findStories(corpus.stories,'#010')[0].id,'ja10');
 assert.equal(findStories(corpus.stories,'Sukhavihari')[0].id,'ja10');
 assert.deepEqual(s.verse.segments.map(x=>x.ref),['ja10:1.1','ja10:1.2','ja10:1.3','ja10:1.4']);
 assert.deepEqual(s.characters.map(x=>x.evidence.paragraph),[2,11,8,10]);
 assert.ok(s.characters.every(x=>x.source==='commentary'));
});

test('Lakkhaṇa keeps six canonical lines and separates the deer tale, family option and catalogue',()=>{
 const s=readLocator('ja11',corpus.stories);
 assert.equal(findStories(corpus.stories,'#011')[0].id,'ja11');
 assert.equal(findStories(corpus.stories,'Lakkhanamiga')[0].id,'ja11');
 assert.equal(readLocator('ja12',corpus.stories).sinhalaNumber,16);
 assert.deepEqual(s.verse.segments.map(v=>v.ref),Array.from({length:6},(_,i)=>'ja11:1.'+(i+1)));
 assert.deepEqual(s.characters.map(a=>a.evidence.paragraph),[8,10,11,3,2]);
 assert.ok(s.characters.every(a=>a.source==='commentary'));
 assert.match(s.contentNote.en,/hunted/);
 assert.doesNotMatch(s.familyExcerpt.en,/kill|hunt/i);
});

test('Kaṇḍina preserves edition numbers and keeps family disclosure separate',()=>{
 const s=readLocator('ja13',corpus.stories);
 assert.equal(findStories(corpus.stories,'#017')[0].id,'ja13');
 assert.equal(findStories(corpus.stories,'#016')[0].id,'ja12');
 assert.equal(s.title.pi,'Kaṇḍijātaka');
 assert.deepEqual(s.verse.segments.map(v=>v.ref),Array.from({length:6},(_,i)=>'ja13:1.'+(i+1)));
 assert.match(s.contentNote.en,/generalisations about women/);
 assert.doesNotMatch(s.familyExcerpt.en,/hunter|dies|kills|women/i);
 assert.equal(s.characters.filter(a=>a.source==='commentary'&&a.evidence?.paragraph).length,5);
});

test('Vātamiga keeps Sinhala 018 and the commentary release separate from the four-line stanza',()=>{
 const s=readLocator('ja14',corpus.stories);
 assert.equal(findStories(corpus.stories,'#018')[0].id,'ja14');
 assert.equal(findStories(corpus.stories,'#017')[0].id,'ja13');
 assert.equal(s.title.pi,'Vātamigajātaka');
 assert.deepEqual(s.verse.segments.map(v=>v.ref),['ja14:1.1','ja14:1.2','ja14:1.3','ja14:1.4']);
 assert.match(s.familyExcerpt.en,/let it go back to the forest/);
 assert.match(s.sources[1].locator,/archived English waypoints/);
 assert.equal(s.characters.length,4);
});

test('Kharādiya keeps Sinhala 019, canonical verses, and the commentary ending distinct',()=>{
 const s=readLocator('ja15',corpus.stories);
 assert.equal(findStories(corpus.stories,'#019')[0].id,'ja15');
 assert.equal(s.sinhalaNumber,19);
 assert.deepEqual(s.verse.segments.map(v=>v.ref),['ja15:1.1','ja15:1.2','ja15:1.3','ja15:1.4']);
 assert.equal(s.sources.find(x=>x.kind==='commentary').archive_paragraph_count,8);
 assert(s.caveats.en.includes('render the stanza’s line about seven differently'));
 assert(s.contentNote.en.includes('trapped and killed'));
 assert(!s.familyExcerpt.en.includes('kills'));
 assert(s.summaries.en.includes('hunter kills the young deer'));
 assert.equal(s.characters.length,4);
 assert.deepEqual(s.characters.map(x=>x.evidence.paragraph),[4,4,4,1]);
});

test('Ja 16 preserves the safe escape, exact Sinhala crosswalk and separate appearances from Ja 15',()=>{
 const s=readLocator('ja16',corpus.stories),prior=readLocator('ja15',corpus.stories);
 assert.equal(findStories(corpus.stories,'#020')[0].id,'ja16');
 assert.equal(s.sinhalaNumber,20);
 assert.deepEqual(s.verse.segments.map(v=>v.ref),['ja16:1.1','ja16:1.2','ja16:1.3','ja16:1.4']);
 assert.deepEqual(s.characters.map(v=>v.evidence.paragraph),[15,11,11,15,1]);
 assert(s.characters.every(v=>!prior.characters.some(p=>p.id===v.id)));
 assert.match(s.familyExcerpt.en,/safely back/);
 assert.doesNotMatch(s.familyExcerpt.en,/hunter|snare/i);
 assert.match(s.summaries.en,/the deer escapes/);
 assert.match(prior.summaries.en,/kills the young deer/);
});

test('Māluta: Sinhala #012 and canonical Ja 12 do not collide',()=>{
 const s=readLocator('ja17',corpus.stories);
 assert.equal(findStories(corpus.stories,'#012')[0].id,'ja17');
 assert.equal(readLocator('JA12',corpus.stories).sinhalaNumber,16);
 assert.equal(findStories(corpus.stories,'Maluta')[0].id,'ja17');
 assert.deepEqual(s.verse.segments.map(v=>v.ref),['ja17:1.1','ja17:1.2','ja17:1.3','ja17:1.4']);
 assert.deepEqual(s.characters.map(c=>c.evidence.paragraph),[5,5,7,1,1]);
 assert.match(s.caveats.en,/not a general law of weather/);
});

test('Matakabhatta preserves Sinhala 021 and scoped non-harming evidence',()=>{
 const s=readLocator('ja18',corpus.stories);
 assert.equal(findStories(corpus.stories,'#021')[0].id,'ja18');
 assert.deepEqual(s.verse.segments.map(v=>v.ref),['ja18:1.1','ja18:1.2','ja18:1.3','ja18:1.4']);
 assert.deepEqual(s.characters.map(c=>c.evidence.paragraph),[4,4,7,8]);
 assert.doesNotMatch(s.familyExcerpt.en,/sacrifice|\bdies\b|\bkills?\b/);
 assert.match(s.contentNote.en,/animal sacrifice/);
 assert.match(s.caveats.en,/belong to the commentary/);
});

test('Āyācitabhatta keeps Sinhala 013 distinct and makes fuller reading optional',()=>{
 const s=readLocator('ja19',corpus.stories);
 assert.equal(findStories(corpus.stories,'#013')[0].id,'ja19');
 assert.equal(findStories(corpus.stories,'#019')[0].id,'ja15');
 assert.deepEqual(s.verse.segments.map(v=>v.ref),['ja19:1.1','ja19:1.2','ja19:1.3','ja19:1.4']);
 assert.deepEqual(s.characters.map(c=>c.evidence.paragraph),[1,2,4,4]);
 assert.doesNotMatch(s.familyExcerpt.en,/sacrifice|\bkills?\b/);
 assert.match(s.contentNote.en,/animal sacrifice/);
 assert.match(s.caveats.en,/not the stanza/);
});

test('Naḷapāna preserves Sinhala 022, native stanza and separate commentary miracle',()=>{
 const s=readLocator('ja20',corpus.stories);
 assert.equal(findStories(corpus.stories,'#022')[0].id,'ja20');
 assert.equal(findStories(corpus.stories,'Nalapana')[0].id,'ja20');
 assert.equal(findStories(corpus.stories,'නළපාන')[0].id,'ja20');
 assert.deepEqual(s.verse.segments.map(v=>v.ref),['ja20:1.1','ja20:1.2','ja20:1.3','ja20:1.4']);
 assert.deepEqual(s.characters.map(c=>c.evidence.paragraph),[1,1,7,4,8]);
 assert.doesNotMatch(s.familyExcerpt.en,/ogre|miraculously/);
 assert.match(s.contentNote.en,/imaginary water-ogre/);
 assert.match(s.caveats.en,/belong to the commentary/);
});

test('Kuruṅgamiga preserves Sinhala 014, exact stanza and scoped commentary',()=>{
 const s=readLocator('ja21',corpus.stories);
 assert.equal(findStories(corpus.stories,'#014')[0].id,'ja21');
 assert.equal(findStories(corpus.stories,'Kurungamiga')[0].id,'ja21');
 assert.equal(findStories(corpus.stories,'කුරංගමිග')[0].id,'ja21');
 assert.deepEqual(s.verse.segments.map(v=>v.ref),['ja21:1.1','ja21:1.2','ja21:1.3','ja21:1.4']);
 assert.deepEqual(s.characters.map(c=>c.evidence.paragraph),[1,1,2,3,3]);
 assert.doesNotMatch(s.familyExcerpt.en,/hunter|hunting/);
 assert.match(s.contentNote.en,/hunting/);
 assert.match(s.caveats.en,/belong to the commentary/);
});

test('Kukkura preserves Sinhala 023 and the evidence-first family reader',()=>{
 const s=readLocator('ja22',corpus.stories);
 assert.equal(findStories(corpus.stories,'#023')[0].id,'ja22');
 assert.equal(findStories(corpus.stories,'Kukkura')[0].id,'ja22');
 assert.equal(findStories(corpus.stories,'කුක්කුර')[0].id,'ja22');
 assert.deepEqual(s.verse.segments.map(v=>v.ref),['ja22:1.1','ja22:1.2','ja22:1.3','ja22:1.4']);
 assert.deepEqual(s.characters.map(c=>c.evidence.paragraph),[6,13,3,3,6]);
 assert.doesNotMatch(s.familyExcerpt.en,/kill|death|vomit/);
 assert.match(s.contentNote.en,/animal harm/);
 assert.match(s.caveats.en,/belong to the commentary/);
});

test('Bhojājānīya preserves Sinhala 024 and family-safe mercy excerpt',()=>{
 const s=readLocator('ja23',corpus.stories);
 assert.equal(findStories(corpus.stories,'#024')[0].id,'ja23');
 assert.equal(findStories(corpus.stories,'Bhojājānīya')[0].id,'ja23');
 assert.equal(findStories(corpus.stories,'භෝජාජානීය')[0].id,'ja23');
 assert.deepEqual(s.verse.segments.map(v=>v.ref),['ja23:1.1','ja23:1.2','ja23:1.3','ja23:1.4']);
 assert.deepEqual(s.characters.map(c=>c.evidence.paragraph),[6,7,4,3,3]);
 assert.doesNotMatch(s.familyExcerpt.en,/injur|death|battle|kill/i);
 assert.match(s.contentNote.en,/not advice to ignore injury/);
 assert.match(s.caveats.en,/belong to the commentary/);
});

test('Ājañña independently preserves Sinhala 015 and distinction from Ja23',()=>{
 const s=readLocator('ja24',corpus.stories);
 assert.equal(findStories(corpus.stories,'#015')[0].id,'ja24');
 assert.equal(findStories(corpus.stories,'Ājañña')[0].id,'ja24');
 assert.equal(findStories(corpus.stories,'ආජඤ්ඤ')[0].id,'ja24');
 assert.deepEqual(s.verse.segments.map(v=>v.ref),['ja24:1.1','ja24:1.2','ja24:1.3','ja24:1.4']);
 assert.deepEqual(s.characters.map(c=>c.evidence.paragraph),[3,3,3,5,2]);
 assert.doesNotMatch(s.familyExcerpt.en,/injur|death|battle|kill/i);
 assert.match(s.contentNote.en,/not advice to ignore injury/);
 assert.match(s.caveats.en,/preceding Ja 23/);
 assert.notEqual(s.sources[0].sha256,readLocator('ja23',corpus.stories).sources[0].sha256);
});

test('Tittha separates the canonical ford stanza from the commentary frame',()=>{
 const s=readLocator('ja25',corpus.stories);
 assert.equal(findStories(corpus.stories,'#025')[0].id,'ja25');
 assert.equal(findStories(corpus.stories,'Tittha')[0].id,'ja25');
 assert.equal(findStories(corpus.stories,'තිත්ථ')[0].id,'ja25');
 assert.deepEqual(s.verse.segments.map(v=>v.ref),['ja25:1.1','ja25:1.2','ja25:1.3','ja25:1.4']);
 assert.deepEqual(s.characters.map(c=>c.evidence.paragraph),[18,17,18,17,2,2,4]);
 assert.doesNotMatch(s.familyExcerpt.en,/miracl|arahant|attainment/i);
 assert.match(s.contentNote.en,/not individual meditation advice/);
 assert.match(s.caveats.en,/belong to the commentary/);
});


test('Mahiḷāmukha keeps canonical speech stanza distinct from its traditional story',()=>{
 const s=readLocator('ja26',corpus.stories);
 assert.equal(findStories(corpus.stories,'#026')[0].id,'ja26');
 assert.equal(findStories(corpus.stories,'Mahilamukha')[0].id,'ja26');
 assert.equal(findStories(corpus.stories,'මහිලාමුඛ')[0].id,'ja26');
 assert.deepEqual(s.verse.segments.map(v=>v.ref),['ja26:1.1','ja26:1.2','ja26:1.3','ja26:1.4']);
 assert.deepEqual(s.characters.map(c=>c.evidence.paragraph),[8,5,7,8,6,3,2,4,1]);
 assert.doesNotMatch(s.familyExcerpt.en,/death|kill|attack|injur/i);
 assert.match(s.contentNote.en,/not advice for handling a real animal/);
 assert.match(s.caveats.en,/belong to the commentary/);
});

test('Abhiṇha separates the canonical affection stanza from the story of friendship',()=>{
 const s=readLocator('ja27',corpus.stories);
 assert.equal(findStories(corpus.stories,'#027')[0].id,'ja27');
 assert.equal(findStories(corpus.stories,'Abhinha')[0].id,'ja27');
 assert.equal(findStories(corpus.stories,'අභිණ්හ')[0].id,'ja27');
 assert.deepEqual(s.verse.segments.map(v=>v.ref),['ja27:1.1','ja27:1.2','ja27:1.3','ja27:1.4']);
 assert.deepEqual(s.characters.map(c=>c.evidence.paragraph),[6,5,8,8,5,5,2,2,4]);
 assert.match(s.familyExcerpt.en,/friends/);
 assert.match(s.contentNote.en,/not animal health or handling advice/);
 assert.match(s.caveats.en,/belong to the commentary/);
});

test('Nandivisāla keeps the six canonical lines distinct from the commentary wager',()=>{
 const s=readLocator('ja28',corpus.stories);
 assert.equal(findStories(corpus.stories,'#028')[0].id,'ja28');
 assert.equal(findStories(corpus.stories,'Nandivisala')[0].id,'ja28');
 assert.equal(findStories(corpus.stories,'නන්දිවිසාල')[0].id,'ja28');
 assert.deepEqual(s.verse.segments.map(v=>v.ref),['ja28:1.1','ja28:1.2','ja28:1.3','ja28:1.4','ja28:1.5','ja28:1.6']);
 assert.deepEqual(s.characters.map(c=>c.evidence.paragraph),[4,5,3,1,1]);
 assert.doesNotMatch(s.familyExcerpt.en,/wager|bet|gambl/i);
 assert.match(s.contentNote.en,/not advice about gambling/);
 assert.match(s.caveats.en,/belong to the commentary/);
});
