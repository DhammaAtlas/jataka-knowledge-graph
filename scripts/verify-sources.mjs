import {sha256,commentaryContent,catalogueContent,attest,verifyCanonicalStanza,fixtureName,verifyAppearanceEvidence} from './source-content.mjs';
import {readFile,writeFile} from 'node:fs/promises';
import {validateCorpus,shapeGraph} from '../web/model.mjs';
const source=new URL('../web/stories.json',import.meta.url);
const corpus=validateCorpus(JSON.parse(await readFile(source,'utf8')));
const snapshotsDir=process.env.JATAKA_SOURCE_FIXTURES;
const load=async (story,receipt)=>{
 const snapshot=fixtureName(story.id,receipt);
 if(snapshotsDir)return readFile(snapshotsDir+'/'+snapshot);
 const res=await fetch(receipt.pin_url,{signal:AbortSignal.timeout(15000)});
 if(!res.ok)throw Error('Source HTTP '+res.status);
 return Buffer.from(await res.arrayBuffer());
};
const output=await Promise.all(corpus.stories.map(async story=>{
 let appearanceReceipts=0;
 for(const receipt of story.sources){
  const bytes=await load(story,receipt);
  if(receipt.kind==='pali'){
   if(sha256(bytes)!==receipt.sha256)throw Error('Unpinned canonical bytes: '+story.id);
   verifyCanonicalStanza(story, JSON.parse(bytes));
  }
  if(receipt.kind==='commentary'){
   if(receipt.fingerprint!=='wisdomlib-story-content-v1')throw Error('Unknown commentary fingerprint');
   const core=commentaryContent(bytes.toString('utf8'),{canonical:Number(story.id.slice(2)),mirrorPageMarkers:receipt.mirror_page_markers});
   if(attest(core)!==receipt.sha256)throw Error('Unpinned commentary text: '+story.id);
   appearanceReceipts=verifyAppearanceEvidence(story,core);
  }
  if(receipt.kind==='sinhala_catalog'){
   if(receipt.fingerprint!=='usj-catalogue-row-v1')throw Error('Unknown catalogue fingerprint');
   const row=catalogueContent(bytes.toString('utf8'),{expectedUrl:receipt.url,sinhalaNumber:story.sinhalaNumber});
   if(attest(row)!==receipt.sha256)throw Error('Unpinned Sinhala catalogue row: '+story.id);
  }

 }
 return {id:story.id,sinhala_catalog_no:story.sinhalaNumber,pali_segments:story.verse.segments.length,source_receipts:story.sources.length,commentary_appearances:shapeGraph(story).edges.length,paragraph_pinned_appearances:appearanceReceipts};
}));
const sum=k=>output.reduce((a,b)=>a+b[k],0);
const report={schema_version:1,audit:'passed',verified_stories:output.length,exact_pali_segments:sum('pali_segments'),source_receipts:sum('source_receipts'),commentary_appearances:sum('commentary_appearances'),paragraph_pinned_appearances:sum('paragraph_pinned_appearances'),cross_story_historical_identifications:0,scope:'Exact pinned Pāli stanzas, bounded English commentary edition fingerprints, and exact Sinhala catalogue records. Paragraph pins identify the evidence for specific commentary appearances; legacy story-level locators are counted separately. Neither editorial summaries nor appearances are historical identifications.',stories:output};
await writeFile(new URL('../graph/verification_report.json',import.meta.url),JSON.stringify(report,null,2)+'\n');
console.log(JSON.stringify(report,null,2));
