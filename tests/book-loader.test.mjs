import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile,cp,mkdir,mkdtemp,rm,writeFile,access} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join,sep} from 'node:path';
import {pathToFileURL} from 'node:url';
import {createHash} from 'node:crypto';
import {bookManifest,bookIndex,validateBookManifest} from '../web/book-manifest.mjs';
import {createBookLoader} from '../web/book-loader.mjs';
import {validateBook} from '../web/puskola-book.mjs';
import {publishReaderAliases} from '../scripts/book-assets.mjs';
const web=new URL('../web/',import.meta.url),corpus=JSON.parse(await readFile(new URL('stories.json',web),'utf8'));
const story=id=>corpus.stories.find(s=>s.id===id),sha=x=>createHash('sha256').update(x).digest('hex');
const base='https://example.test/jataka/index.html',payloads=new Map();
for(const [id,entry] of Object.entries(bookManifest))payloads.set(id,await readFile(new URL(entry.path,web)));
const fixture=events=>async url=>{
 events.push(url.pathname);
 const id=url.pathname.match(/\/data\/books\/(ja\d+)\.json$/)?.[1];
 const bytes=payloads.get(id);return bytes?new Response(bytes):new Response('missing',{status:404});
};
test('released reader registry is lazy, canonical, exact-hash and rejects summary-only requests',async()=>{
 const events=[],loader=createBookLoader({base,fetcher:fixture(events)});
 assert.deepEqual(loader.stats(),{ready:0,pending:0});assert.deepEqual(events,[]);
 assert.equal(bookIndex.ja28,'data/books/ja28.json');assert.equal(bookIndex.ja3,'data/books/ja3.json');
 await assert.rejects(loader.load(story('ja18')),/no released full reader/);assert.deepEqual(events,[]);
 const [a,b]=await Promise.all([loader.load(story('ja3')),loader.load(story('ja3'))]);
 assert.equal(a,b);assert.ok(Object.isFrozen(a.modern_sinhala.paragraphs));
 assert.equal(a.source_en.archive.paragraphs.length,15);assert.equal(a.modern_sinhala.paragraphs.length,15);
 assert.equal(a.source_si.review.certified,0);assert.equal(a.source_si.review.uncertain,70);
 assert.equal(await loader.load(story('ja3')),a);
 const historic=await loader.load(story('ja28'));
 assert.deepEqual(historic.proofreading.reviewed_lines.filter(r=>r.status==='uncertain').map(r=>r.pdf_page+':'+r.ocr_line),['137:21','137:23','137:37','138:13']);
 assert.deepEqual(events,['/jataka/data/books/ja3.json','/jataka/data/books/ja28.json']);
 const full=await loader.load(story('ja1'));assert.equal(full.source_en.archive.paragraphs.length,37);assert.equal(full.modern_sinhala.paragraphs.length,37);assert.equal(full.source_si.review.certified,0);assert.equal(full.source_si.review.boundaries,2);assert.equal(await loader.load(story('ja1')),full);
 assert.deepEqual(events,['/jataka/data/books/ja3.json','/jataka/data/books/ja28.json','/jataka/data/books/ja1.json']);
 const ja4=await loader.load(story('ja4'));assert.equal(ja4.source_en.archive.paragraphs.length,47);assert.equal(ja4.modern_sinhala.paragraphs.length,47);assert.equal(ja4.source_si.review.certified,0);assert.equal(ja4.source_si.review.uncertain,209);assert.equal(await loader.load(story('ja4')),ja4);
 assert.deepEqual(events,['/jataka/data/books/ja3.json','/jataka/data/books/ja28.json','/jataka/data/books/ja1.json','/jataka/data/books/ja4.json']);
 const ja5=await loader.load(story('ja5'));assert.equal(ja5.source_en.archive.paragraphs.length,17);assert.equal(ja5.modern_sinhala.paragraphs.length,17);assert.equal(ja5.source_si.review.certified,0);assert.equal(ja5.source_si.review.uncertain,86);assert.equal(await loader.load(story('ja5')),ja5);
 assert.deepEqual(events,['/jataka/data/books/ja3.json','/jataka/data/books/ja28.json','/jataka/data/books/ja1.json','/jataka/data/books/ja4.json','/jataka/data/books/ja5.json']);
 const ja6=await loader.load(story('ja6'));assert.equal(ja6.source_en.archive.paragraphs.length,23);assert.equal(ja6.modern_sinhala.paragraphs.length,23);assert.equal(ja6.source_si.review.certified,0);assert.equal(ja6.source_si.review.uncertain,136);assert.equal(await loader.load(story('ja6')),ja6);
 assert.deepEqual(events,['/jataka/data/books/ja3.json','/jataka/data/books/ja28.json','/jataka/data/books/ja1.json','/jataka/data/books/ja4.json','/jataka/data/books/ja5.json','/jataka/data/books/ja6.json']);
 const ja7=await loader.load(story('ja7'));assert.equal(ja7.source_en.archive.paragraphs.length,14);assert.equal(ja7.modern_sinhala.paragraphs.length,14);assert.equal(ja7.source_si.review.certified,0);assert.equal(ja7.source_si.review.uncertain,51);assert.equal(await loader.load(story('ja7')),ja7);
 assert.deepEqual(events,['/jataka/data/books/ja3.json','/jataka/data/books/ja28.json','/jataka/data/books/ja1.json','/jataka/data/books/ja4.json','/jataka/data/books/ja5.json','/jataka/data/books/ja6.json','/jataka/data/books/ja7.json']);
 const ja8=await loader.load(story('ja8'));assert.equal(ja8.quality,'complete_abridged_entry_modern_draft');assert.equal(ja8.source_en.archive.paragraphs.length,5);assert.equal(ja8.modern_sinhala.paragraphs.length,5);assert.equal(ja8.source_si.review.certified,0);assert.equal(ja8.source_si.review.uncertain,13);assert.equal(await loader.load(story('ja8')),ja8);assert.equal(events.at(-1),'/jataka/data/books/ja8.json');assert.equal(events.length,8);
 const ja9=await loader.load(story('ja9'));assert.equal(ja9.source_en.archive.paragraphs.length,11);assert.equal(ja9.modern_sinhala.paragraphs.length,11);assert.equal(ja9.source_si.review.certified,0);assert.equal(ja9.source_si.review.uncertain,36);assert.equal(await loader.load(story('ja9')),ja9);assert.equal(events.at(-1),'/jataka/data/books/ja9.json');assert.equal(events.length,9);
 const ja10=await loader.load(story('ja10'));assert.equal(ja10.source_en.archive.paragraphs.length,14);assert.equal(ja10.modern_sinhala.paragraphs.length,14);assert.equal(ja10.source_si.review.certified,0);assert.equal(ja10.source_si.review.uncertain,72);assert.equal(await loader.load(story('ja10')),ja10);assert.equal(events.at(-1),'/jataka/data/books/ja10.json');assert.equal(events.length,10);
 const ja11=await loader.load(story('ja11'));assert.equal(ja11.source_en.archive.paragraphs.length,14);assert.equal(ja11.modern_sinhala.paragraphs.length,14);assert.deepEqual(ja11.source_si.review,{rows:91,provisional:59,uncertain:27,nontext:3,boundaries:2,certified:0});assert.equal(await loader.load(story('ja11')),ja11);assert.equal(events.at(-1),'/jataka/data/books/ja11.json');assert.equal(events.length,11);
 const ja12=await loader.load(story('ja12'));assert.equal(ja12.source_en.archive.paragraphs.length,34);assert.equal(ja12.modern_sinhala.paragraphs.length,34);assert.deepEqual(ja12.source_si.review,{rows:296,provisional:214,uncertain:72,nontext:8,boundaries:2,certified:0});assert.equal(await loader.load(story('ja12')),ja12);assert.equal(events.at(-1),'/jataka/data/books/ja12.json');assert.equal(events.length,12);
 const ja13=await loader.load(story('ja13'));assert.equal(ja13.source_en.archive.paragraphs.length,11);assert.equal(ja13.modern_sinhala.paragraphs.length,11);assert.deepEqual(ja13.source_si.review,{rows:66,provisional:51,uncertain:10,nontext:3,boundaries:2,certified:0});assert.equal(await loader.load(story('ja13')),ja13);assert.equal(events.at(-1),'/jataka/data/books/ja13.json');assert.equal(events.length,13);
 const ja14=await loader.load(story('ja14'));assert.equal(ja14.source_en.archive.paragraphs.length,16);assert.equal(ja14.modern_sinhala.paragraphs.length,16);assert.deepEqual(ja14.source_si.review,{rows:100,provisional:66,uncertain:29,nontext:3,boundaries:2,certified:0});assert.equal(await loader.load(story('ja14')),ja14);assert.equal(events.at(-1),'/jataka/data/books/ja14.json');assert.equal(events.length,14);
 const ja15=await loader.load(story('ja15'));assert.equal(ja15.source_en.archive.paragraphs.length,8);assert.equal(ja15.modern_sinhala.paragraphs.length,8);assert.deepEqual(ja15.source_si.review,{rows:35,provisional:13,uncertain:19,nontext:1,boundaries:2,certified:0});assert.equal(await loader.load(story('ja15')),ja15);assert.equal(events.at(-1),'/jataka/data/books/ja15.json');assert.equal(events.length,15);
 const ja16=await loader.load(story('ja16'));assert.equal(ja16.source_en.archive.paragraphs.length,16);assert.equal(ja16.modern_sinhala.paragraphs.length,16);assert.deepEqual(ja16.source_si.review,{rows:120,provisional:47,uncertain:70,nontext:1,boundaries:2,certified:0});assert.equal(await loader.load(story('ja16')),ja16);assert.equal(events.at(-1),'/jataka/data/books/ja16.json');assert.equal(events.length,16);
 const ja17=await loader.load(story('ja17'));assert.equal(ja17.source_en.archive.paragraphs.length,8);assert.equal(ja17.modern_sinhala.paragraphs.length,8);assert.deepEqual(ja17.source_si.review,{rows:41,provisional:15,uncertain:21,nontext:3,boundaries:2,certified:0});assert.equal(await loader.load(story('ja17')),ja17);assert.equal(events.at(-1),'/jataka/data/books/ja17.json');assert.equal(events.length,17);
});
test('transport or byte-hash failure is not cached; retry and wrong story receipt fail closed',async()=>{
 let n=0;
 const loader=createBookLoader({base,fetcher:async()=>++n===1?new Response('unavailable',{status:503}):n===2?new Response(payloads.get('ja28')):new Response(payloads.get('ja3'))});
 await assert.rejects(loader.load(story('ja3')),/unavailable/i);
 await assert.rejects(loader.load(story('ja3')),/integrity/i);
 assert.deepEqual(loader.stats(),{ready:0,pending:0});
 assert.equal((await loader.load(story('ja3'))).id,'ja3');assert.equal(n,3);
 const wrong=structuredClone(story('ja3'));wrong.verse.text='not the verified verse';
 await assert.rejects(loader.load(wrong),/source-separated modern reader/);assert.equal(n,3);
 const bad=structuredClone(bookManifest);bad.ja3.path='../books/ja3.json';assert.throws(()=>validateBookManifest(bad),/Invalid full-reader registry/);
});
test('bounded parsed reader cache evicts inactive editions without altering prior immutable receipts',async()=>{
 const events=[],loader=createBookLoader({base,fetcher:fixture(events),limit:1});
 const a=await loader.load(story('ja3'));await loader.load(story('ja28'));
 assert.equal(loader.has('ja3'),false);assert.equal(loader.stats().ready,1);
 assert.equal(a.modern_sinhala.paragraphs.length,15);
 assert.deepEqual(await loader.load(story('ja3')),a);
 assert.equal(events.filter(x=>x.includes('ja3.json')).length,2);
});
test('independent synthetic third edition uses the same modern quality adapter without story-ID dispatch',async()=>{
 // Synthetic schema fixture only; these strings are NOT Jātaka source text,
 // and this entry is never written into a real registry or build.
 const id='ja999',hash='a'.repeat(64),pin='b'.repeat(64),archive={title:'Synthetic archive',pages:[1],englishPages:[1],paragraphs:['Synthetic English fixture.']};
 const verse={ref:'fixture',text:'Fixture only',segments:['Fixture only']};
 const sample={id,verse,title:{si:'පරීක්ෂණය',en:'Fixture'},sources:[{kind:'commentary',url:'https://example.test/fixture',sha256:hash,archive_title:archive.title,archive_pali_markers:archive.pages,archive_english_markers:archive.englishPages,archive_paragraph_count:1},{kind:'pali',url:'https://example.test/pali'}]};
 const historic={url:'https://example.test/historic',pdf_sha256:pin,ocr_sha256:pin,scope:{start:[1,0],end:[1,0],next_heading:[1,1]},review:{rows:1,provisional:0,uncertain:1,nontext:0,certified:0},status:'link_only_ocr_needs_manual_review'};
 const path='illustrations/'+id+'/fixture.webp';
 const sampleBook={schema_version:1,id,quality:'full_english_modern_sinhala_draft',source_en:{url:sample.sources[0].url,sha256:hash,archive,rights:'Public-domain fixture'},verse,
  source_si:{...historic,year:1928},modern_sinhala:{status:'complete_modern_translation_draft_ai_reviewed_not_certified',source_sha256:hash,label:{si:'1928 පිටපතක් නොවේ',en:'Synthetic draft, not a transcription'},paragraphs:[{n:1,si:'පරීක්ෂණ පාඨය',source_paragraph_sha256:sha(archive.paragraphs[0])}]},
  scenes:[{id:'one',title:{si:'පරීක්ෂණය',en:'Fixture'},english_paragraphs:[1],artwork:['fixture']}],relations:[],cover_image:path,artwork:{fixture:{path,kind:'ai_editorial_illustration',asset:{sha256:hash,width:1,height:1,bytes:1}}}};
 const bytes=Buffer.from(JSON.stringify(sampleBook));
 const entry={path:'data/books/'+id+'.json',legacyPath:'books/'+id+'.json',bytes:bytes.length,sha256:sha(bytes),quality:sampleBook.quality,adapter:'modern-draft',layers:{english:'complete_public_domain',pali:'canonical_pinned',sinhala:'modern_draft_historic_link_only'},policy:{historic,englishParagraphs:1,artwork:{fixture:path},cover:'fixture'}};
 const mock=createBookLoader({base,manifest:{[id]:entry},fetcher:async()=>new Response(bytes)});
 assert.deepEqual(await mock.load(sample),sampleBook);
 const bad=structuredClone(sampleBook);bad.source_si.review.certified=1;
 assert.throws(()=>validateBook(bad,sample,entry),/source-separated modern reader/);
 const disguised=structuredClone(sampleBook);disguised.quality='full_verified';
 assert.throws(()=>validateBook(disguised,sample,entry),/Invalid reference book/);
 assert.equal(Object.hasOwn(bookManifest,id),false);
});
test('compatibility aliases are generated, exact bytes, and absent from tracked source paths',async()=>{
 const dir=await mkdtemp(join(tmpdir(),'jataka-reader-alias-')),out=pathToFileURL(dir+sep);
 try{
   for(const entry of Object.values(bookManifest)){
     const target=new URL(entry.path,out);
     await mkdir(new URL('.',target),{recursive:true});await cp(new URL(entry.path,web),target);
     await assert.rejects(access(new URL(entry.legacyPath,web)));
   }
   const inventory=await publishReaderAliases({web,out,corpus});
   assert.equal(inventory.length,17);
   for(const item of inventory){
     const canonical=await readFile(new URL(item.canonical,out)),alias=await readFile(new URL(item.alias,out));
     assert.equal(sha(alias),item.sha256);assert.deepEqual(alias,canonical);
   }
   await writeFile(new URL(bookManifest.ja3.path,out),'tampered copied reader');
   await assert.rejects(publishReaderAliases({web,out,corpus}),/Copied reader differs/);
 }finally{await rm(dir,{recursive:true,force:true});}
});

test('JA8 remains an abridged entry and cannot promote JA462 into the indexed reader registry',async()=>{
 const entry=bookManifest.ja8,book=JSON.parse(payloads.get('ja8'));assert.equal(entry.policy.entryScope,'abridged_cross_reference');assert.equal(entry.quality,'complete_abridged_entry_modern_draft');
 assert.equal(Object.hasOwn(bookManifest,'ja462'),false);assert.equal(corpus.stories.some(x=>x.id==='ja462'),false);
 assert.throws(()=>validateBook({...book,entry_scope:'full_underlying_narrative'},story('ja8'),entry),/source-separated modern reader/);
 assert.throws(()=>validateBook({...book,quality:'full_english_modern_sinhala_draft'},story('ja8'),entry),/Invalid reference book/);
});
