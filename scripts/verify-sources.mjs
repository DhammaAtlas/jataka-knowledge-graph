import {sha256,commentaryContent,catalogueContent,attest,verifyCanonicalStanza,fixtureName,verifyAppearanceEvidence,verifyEditionAlignment} from './source-content.mjs';
import {retrieveChecked} from './source-retrieval.mjs';
import {readFile,writeFile} from 'node:fs/promises';
import {validateCorpus,shapeGraph} from '../web/model.mjs';
const source=new URL('../web/stories.json',import.meta.url);
const corpus=validateCorpus(JSON.parse(await readFile(source,'utf8')));
const snapshotsDir=process.env.JATAKA_SOURCE_FIXTURES;
const alignmentRegistry=JSON.parse(await readFile(new URL('../packs/verse-alignments.json',import.meta.url),'utf8'));
if(alignmentRegistry.schema_version!==1||!Array.isArray(alignmentRegistry.alignments)||
  new Set(alignmentRegistry.alignments.map(a=>a.story)).size!==alignmentRegistry.alignments.length||
  alignmentRegistry.alignments.some(a=>a.story!=='ja547'||a.englishUrl!=='https://ancient-buddhist-texts.net/English-Texts/Jataka/547.htm'||
   !corpus.stories.some(s=>s.id===a.story)))throw Error('Invalid edition alignment register');
const alignments=new Map(alignmentRegistry.alignments.map(a=>[a.story,a]));
const options=snapshotsDir?{attempts:1}:undefined;
async function loadEnglishAlignment(alignment){
 if(snapshotsDir)return readFile(snapshotsDir+'/cowell-rouse-ja547.html','utf8');
 const res=await fetch(alignment.englishUrl,{signal:AbortSignal.timeout(20000)});
 if(!res.ok)throw Error('English witness HTTP '+res.status);
 return res.text();
}
const load=async (story,receipt)=>{
 const snapshot=fixtureName(story.id,receipt);
 if(snapshotsDir)return readFile(snapshotsDir+'/'+snapshot);
 const res=await fetch(receipt.pin_url,{signal:AbortSignal.timeout(15000)});
 if(!res.ok)throw Error('Source HTTP '+res.status);
 return Buffer.from(await res.arrayBuffer());
};
let sharedCatalogue;
function checkCatalogue(story,receipt){
 return sharedCatalogue??=retrieveChecked('USJ Sinhala catalogue',()=>load(story,receipt),bytes=>{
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
const output=await Promise.all(corpus.stories.map(async story=>{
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
    if(receipt.fingerprint!=='wisdomlib-story-content-v1')throw Error('Unknown commentary fingerprint');
    const core=commentaryContent(bytes.toString('utf8'),{canonical:Number(story.id.slice(2)),mirrorPageMarkers:receipt.mirror_page_markers});
    if(attest(core)!==receipt.sha256)throw Error('Unpinned commentary text: '+story.id);
    return verifyAppearanceEvidence(story,core);
   }
   throw Error('Unknown source kind');
  },options);
  if(receipt.kind==='commentary')appearanceReceipts=result;
  if(receipt.kind==='pali'){
   const alignment=alignments.get(story.id);
   if(alignment)editionAlignment=await retrieveChecked(story.id+' English edition witness',
      ()=>loadEnglishAlignment(alignment),html=>verifyEditionAlignment(story,result,html,alignment),options);
  }

 }
 return {id:story.id,sinhala_catalog_no:story.sinhalaNumber,pali_segments:story.verse.segments.length,source_receipts:story.sources.length,commentary_appearances:shapeGraph(story).edges.length,paragraph_pinned_appearances:appearanceReceipts,...(editionAlignment?{edition_alignment:editionAlignment}:{})};
}));
const sum=k=>output.reduce((a,b)=>a+b[k],0);
const report={schema_version:1,audit:'passed',verified_stories:output.length,exact_pali_segments:sum('pali_segments'),source_receipts:sum('source_receipts'),commentary_appearances:sum('commentary_appearances'),paragraph_pinned_appearances:sum('paragraph_pinned_appearances'),cross_story_historical_identifications:0,reviewed_edition_alignments:output.filter(r=>r.edition_alignment?.status==='checked').length,scope:'Exact pinned Pāli stanzas, bounded English commentary edition fingerprints, and exact Sinhala catalogue records. Paragraph pins identify the evidence for specific commentary appearances; legacy story-level locators are counted separately. Neither editorial summaries nor appearances are historical identifications.',stories:output};
await writeFile(new URL('../graph/verification_report.json',import.meta.url),JSON.stringify(report,null,2)+'\n');
console.log(JSON.stringify(report,null,2));
