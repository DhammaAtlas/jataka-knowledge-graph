import {auditReferenceBook} from './puskola-audit.mjs';
import {verifyJa462FreshSource} from './ja462-linked-audit.mjs';
import {validateThreads} from '../web/samsara-thread.mjs';
import {sha256,commentaryContent,archivedCommentaryContent,archivedJa14Content,catalogueContent,attest,verifyCanonicalStanza,fixtureName,verifyAppearanceEvidence,verifyEditionAlignment,extractEnglishPdfStanza,verifyEnglishPublisherIdentity} from './source-content.mjs';
import {verifyEpubPin,checkedEpubMember,extractEnglishEpubStanza} from './english-epub.mjs';
import {retrieveChecked,mapBounded} from './source-retrieval.mjs';
import {readFile,writeFile,mkdtemp,rm} from 'node:fs/promises';
import {execFile} from 'node:child_process';
import {promisify} from 'node:util';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {validateCorpus,shapeGraph} from '../web/model.mjs';
const source=new URL('../web/stories.json',import.meta.url);
const corpus=validateCorpus(JSON.parse(await readFile(source,'utf8')));
const threads=validateThreads(JSON.parse(await readFile(new URL('../web/samsara-threads.json',import.meta.url),'utf8')),corpus.stories);
const snapshotsDir=process.env.JATAKA_SOURCE_FIXTURES;
const alignmentRegistry=JSON.parse(await readFile(new URL('../packs/verse-alignments.json',import.meta.url),'utf8'));
if(alignmentRegistry.schema_version!==1||!Array.isArray(alignmentRegistry.alignments)||
  new Set(alignmentRegistry.alignments.map(a=>a.story)).size!==alignmentRegistry.alignments.length||
  alignmentRegistry.alignments.some(a=>a.story!=='ja547'||a.englishUrl!=='https://ancient-buddhist-texts.net/English-Texts/Jataka/547.htm'||
   a.englishTitle!=='Ja 547 The Birth Story about (the Great King) Vessantara (Mahānipāta)'||
   !corpus.stories.some(s=>s.id===a.story)||
   a.publisherPdf?.url!=='https://ancient-buddhist-texts.net/English-Texts/Jataka/The-Jataka.pdf'||
   !/^[a-f0-9]{64}$/.test(a.publisherPdf?.sha256)||a.publisherPdf?.firstPage!==3179||a.publisherPdf?.lastPage!==3180||
   a.publisherPdf?.printedPages?.join(',')!=='3131,3132'))throw Error('Invalid edition alignment register');
for(const a of alignmentRegistry.alignments)verifyEpubPin(a.publisherEpub);
const alignments=new Map(alignmentRegistry.alignments.map(a=>[a.story,a]));
const options=snapshotsDir?{attempts:1}:undefined;
async function loadEnglishAlignment(alignment,attempt){
 if(snapshotsDir)return readFile(snapshotsDir+'/cowell-rouse-ja547.html','utf8');
 if(attempt===2)return (await curlExactUrl(alignment.englishUrl,2*1024*1024)).toString('utf8');
 const res=await fetch(alignment.englishUrl,{signal:AbortSignal.timeout(25000),redirect:'error'});
 if(!res.ok)throw Error('English publisher HTML HTTP '+res.status);
 return (await boundedBody(res,2*1024*1024,'English publisher HTML')).toString('utf8');
}
async function boundedBody(res,max,label){
 const reader=res.body.getReader(),chunks=[];
 let size=0;
 for(;;){
  const {value,done}=await reader.read();
  if(done)break;
  size+=value.byteLength;
  if(size>max){await reader.cancel();throw Error(label+' exceeded size limit');}
  chunks.push(value);
 }
 return Buffer.concat(chunks);
}
async function loadEnglishPdf(alignment){
 const pin=alignment.publisherPdf;
 const res=await fetch(pin.url,{signal:AbortSignal.timeout(75000),redirect:'error'});
 if(!res.ok)throw Error('English publisher PDF HTTP '+res.status);
 const bytes=await boundedBody(res,28*1024*1024,'English publisher PDF');
 if(sha256(bytes)!==pin.sha256)throw Error('Unpinned English publisher PDF bytes');
 const dir=await mkdtemp(join(tmpdir(),'jataka-witness-'));
 try {
  const file=join(dir,'witness.pdf');
  await writeFile(file,bytes);
  const {stdout}=await promisify(execFile)('pdftotext',['-f',String(pin.firstPage),'-l',String(pin.lastPage),'-layout',file,'-'],
   {encoding:'utf8',timeout:10000,maxBuffer:256*1024});
  return stdout;
 } finally { await rm(dir,{recursive:true,force:true}); }
}
async function loadEnglishEpub(alignment){
 const pin=alignment.publisherEpub;verifyEpubPin(pin);
 const res=await fetch(pin.url,{signal:AbortSignal.timeout(40000),redirect:'error',headers:{Accept:'application/epub+zip'}});
 if(!res.ok)throw Error('English publisher EPUB HTTP '+res.status);
 return checkedEpubMember(await boundedBody(res,pin.bytes,'English publisher EPUB'),pin);
}
const load=async (story,receipt)=>{
 const snapshot=fixtureName(story.id,receipt);
 if(snapshotsDir)return readFile(snapshotsDir+'/'+snapshot);
 const res=await fetch(receipt.pin_url,{signal:AbortSignal.timeout(15000)});
 if(!res.ok)throw Error('Source HTTP '+res.status);
 return Buffer.from(await res.arrayBuffer());
};
// Use a second HTTPS client only on the same pinned URL. Every returned byte
// still passes the original title, section, stanza or catalogue row proof.
async function curlExactUrl(url,max){
 if(!['https://www.sjp.ac.lk/buddhism/download-buddhist-555-jathaka-katha-free-pdf/','https://ancient-buddhist-texts.net/English-Texts/Jataka/547.htm'].includes(url))throw Error('Unapproved alternate transport URL');
 const {stdout}=await promisify(execFile)('curl',['--fail','--silent','--show-error','--proto','=https','--connect-timeout','15','--max-time','45','--max-filesize',String(max),url],
  {encoding:'buffer',timeout:50000,maxBuffer:max+1024});
 if(!stdout.length||stdout.length>max)throw Error('Alternate transport size limit');
 return stdout;
}
async function loadCatalogue(story,receipt,attempt){
 if(snapshotsDir)return load(story,receipt);
 if(receipt.pin_url!=='https://www.sjp.ac.lk/buddhism/download-buddhist-555-jathaka-katha-free-pdf/')throw Error('Unexpected university catalogue URL');
 if(attempt===2)return curlExactUrl(receipt.pin_url,1024*1024);
 const response=await fetch(receipt.pin_url,{signal:AbortSignal.timeout(35000),redirect:'error'});
 if(!response.ok)throw Error('Catalogue HTTP '+response.status);
 return boundedBody(response,1024*1024,'USJ catalogue');
}
let sharedCatalogue;
function checkCatalogue(story,receipt){
 return sharedCatalogue??=retrieveChecked('USJ Sinhala catalogue',attempt=>loadCatalogue(story,receipt,attempt),bytes=>{
  const html=bytes.toString('utf8');
  for(const member of corpus.stories){
   const rowPin=member.sources.find(r=>r.kind==='sinhala_catalog');
   if(!rowPin||rowPin.pin_url!==receipt.pin_url||rowPin.fingerprint!=='usj-catalogue-row-v1')
    throw Error('Unpinned or mixed Sinhala catalogue: '+member.id);
   const row=catalogueContent(html,{expectedUrl:rowPin.url,sinhalaNumber:member.sinhalaNumber,numberSeparator:rowPin.number_separator});
   if(attest(row)!==rowPin.sha256)throw Error('Unpinned Sinhala catalogue row: '+member.id);
  }
  return true;
 },options);
}
// Fetch and prove the shared catalogue before opening the other publisher requests.
const firstStory=corpus.stories[0];
await checkCatalogue(firstStory,firstStory.sources.find(r=>r.kind==='sinhala_catalog'));
let awaitBookAudit;
const output=await mapBounded(corpus.stories,6,async story=>{
 let appearanceReceipts=0,editionAlignment=null;
 for(const receipt of story.sources){
  if(receipt.number_separator!==undefined&&(receipt.kind!=='sinhala_catalog'||story.id!=='ja547'||story.sinhalaNumber!==541||receipt.number_separator!=='hyphen'))throw Error('Unsafe catalogue formatting override');
  if(receipt.kind==='sinhala_catalog'){await checkCatalogue(story,receipt);continue;}
  const result=await retrieveChecked(story.id+' '+receipt.kind,()=>load(story,receipt),bytes=>{
   if(receipt.kind==='pali'){
    if(sha256(bytes)!==receipt.sha256)throw Error('Unpinned canonical bytes: '+story.id);
    const canonical=JSON.parse(bytes);
    verifyCanonicalStanza(story,canonical);
    return canonical;
   }
   if(receipt.kind==='commentary'){
    const archived=story.id==='ja14'&&receipt.fingerprint==='sc2016-ja14-content-v1';
    const archive=receipt.fingerprint==='sc2016-story-content-v1';
    if(!archived&&!archive&&receipt.fingerprint!=='wisdomlib-story-content-v1')throw Error('Unknown commentary fingerprint');
    const core=archived?archivedJa14Content(bytes.toString('utf8')):archive?archivedCommentaryContent(bytes.toString('utf8'),story.id,receipt):commentaryContent(bytes.toString('utf8'),{canonical:Number(story.id.slice(2)),mirrorPageMarkers:receipt.mirror_page_markers});
    if(attest(core)!==receipt.sha256)throw Error('Unpinned commentary text: '+story.id);
    for(const t of threads)for(const stop of t.stops.filter(x=>x.story_id===story.id)){
     const paragraph=core.paragraphs[stop.paragraph-1];
     if(stop.paragraph!==core.paragraphs.length||!paragraph||sha256(paragraph)!==stop.sha256||!paragraph.includes(stop.anchor))throw Error('Traditional identification paragraph mismatch: '+story.id+'/'+t.id);
    }
    if(story.id==='ja28')awaitBookAudit = core;
    return verifyAppearanceEvidence(story,core);
   }
   throw Error('Unknown source kind');
  },options);
  if(receipt.kind==='commentary')appearanceReceipts=result;
  if(receipt.kind==='pali'){
   const alignment=alignments.get(story.id);
   if(alignment){
    // Both editions must independently match the existing stanza and negative-control pins.
    // Changed HTML content or PDF bytes are never promoted to evidence.
    editionAlignment=await retrieveChecked(story.id+' English edition witness',async attempt=>{
     try {
      const html=await loadEnglishAlignment(alignment,attempt);
      if(!snapshotsDir)verifyEnglishPublisherIdentity(html,alignment.englishTitle);
      return verifyEditionAlignment(story,result,html,alignment);
     } catch(htmlError){
      if(snapshotsDir)throw htmlError;
      try{
       const pages=await loadEnglishPdf(alignment);
       return verifyEditionAlignment(story,result,pages,alignment,
        (text,section,number)=>extractEnglishPdfStanza(text,alignment.publisherPdf,section,number));
      }catch(pdfError){
       try{
        const epub=await loadEnglishEpub(alignment);
        return verifyEditionAlignment(story,result,epub,alignment,extractEnglishEpubStanza);
       }catch(epubError){
        throw new AggregateError([htmlError,pdfError,epubError],'No exact English edition witness passed');
       }
      }
     }
    },result=>result,options);
   }
  }

 }
 return {id:story.id,sinhala_catalog_no:story.sinhalaNumber,pali_segments:story.verse.segments.length,source_receipts:story.sources.length,commentary_appearances:shapeGraph(story).edges.length,paragraph_pinned_appearances:appearanceReceipts,...(editionAlignment?{edition_alignment:editionAlignment}:{})};
});
const sum=k=>output.reduce((a,b)=>a+b[k],0);
const report={schema_version:1,audit:'passed',verified_stories:output.length,exact_pali_segments:sum('pali_segments'),source_receipts:sum('source_receipts'),commentary_appearances:sum('commentary_appearances'),paragraph_pinned_appearances:sum('paragraph_pinned_appearances'),cross_story_historical_identifications:0,reviewed_edition_alignments:output.filter(r=>r.edition_alignment?.status==='checked').length,scope:'Exact pinned Pāli stanzas, bounded English commentary edition fingerprints, and exact Sinhala catalogue records. Paragraph pins identify the evidence for specific commentary appearances; legacy story-level locators are counted separately. Neither editorial summaries nor appearances are historical identifications.',stories:output};
// JA462 is a linked external witness, not a new indexed story or a JA8 verse source.
await verifyJa462FreshSource(snapshotsDir?{load:()=>readFile(snapshotsDir+'/sc2016-ja462.html'),attempts:1}:undefined);
report.full_book_audit=await auditReferenceBook(corpus,awaitBookAudit);
await writeFile(new URL('../graph/verification_report.json',import.meta.url),JSON.stringify(report,null,2)+'\n');
console.log(JSON.stringify(report,null,2));
