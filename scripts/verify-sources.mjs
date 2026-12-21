import {sha256,commentaryContent,catalogueContent,attest} from './source-content.mjs';
import {readFile,writeFile} from 'node:fs/promises';
import {validateCorpus,shapeGraph} from '../web/model.mjs';
const source=new URL('../web/stories.json',import.meta.url);
const corpus=validateCorpus(JSON.parse(await readFile(source,'utf8')));
const snapshotsDir=process.env.JATAKA_SOURCE_FIXTURES;
const names={ja1:'80047',ja3:'80049',ja12:'80058'};
const load=async (story,receipt)=>{
 if(!receipt.pin_url?.startsWith('https://'))throw Error('Unsafe source pin');
 const snapshot=receipt.kind==='pali'?story.id+'.json':receipt.kind==='commentary'?names[story.id]+'.html':'usj.html';
 if(snapshotsDir)return readFile(snapshotsDir+'/'+snapshot);
 const res=await fetch(receipt.pin_url,{signal:AbortSignal.timeout(15000)});
 if(!res.ok)throw Error('Source HTTP '+res.status);
 return Buffer.from(await res.arrayBuffer());
};
const output=await Promise.all(corpus.stories.map(async story=>{
 for(const receipt of story.sources){
  const bytes=await load(story,receipt);
  if(receipt.kind==='pali'){
   if(sha256(bytes)!==receipt.sha256)throw Error('Unpinned canonical bytes: '+story.id);
   const canon=JSON.parse(bytes),segments=story.verse.segments;
   if(segments.length!==4||new Set(segments.map(x=>x.ref)).size!==4||
     segments[0].ref!==story.verse.ref||
     segments.some(v=>!v.ref.startsWith(story.id+':')||v.text!==canon[v.ref])||
     story.verse.text!==segments.map(x=>x.text.trimEnd()).join('\n'))throw Error('Canonical stanza mismatch: '+story.id);
  }
  if(receipt.kind==='commentary'){
   if(receipt.fingerprint!=='wisdomlib-story-content-v1')throw Error('Unknown commentary fingerprint');
   const core=commentaryContent(bytes.toString('utf8'),{canonical:Number(story.id.slice(2)),mirrorPageMarkers:receipt.mirror_page_markers});
   if(attest(core)!==receipt.sha256)throw Error('Unpinned commentary text: '+story.id);
  }
  if(receipt.kind==='sinhala_catalog'){
   if(receipt.fingerprint!=='usj-catalogue-row-v1')throw Error('Unknown catalogue fingerprint');
   const row=catalogueContent(bytes.toString('utf8'),{expectedUrl:receipt.url,sinhalaNumber:story.sinhalaNumber});
   if(attest(row)!==receipt.sha256)throw Error('Unpinned Sinhala catalogue row: '+story.id);
  }

 }
 return {id:story.id,sinhala_catalog_no:story.sinhalaNumber,pali_segments:story.verse.segments.length,source_receipts:story.sources.length,commentary_appearances:shapeGraph(story).edges.length};
}));
const sum=k=>output.reduce((a,b)=>a+b[k],0);
const report={schema_version:1,audit:'passed',verified_stories:output.length,exact_pali_segments:sum('pali_segments'),source_receipts:sum('source_receipts'),commentary_appearances:sum('commentary_appearances'),cross_story_historical_identifications:0,scope:'Verified exact pinned canonical bytes, bounded Chalmers story fingerprints, and exact Sinhala catalogue records. Editorial summaries and commentary appearance labels are human-reviewed source locators, not verbatim prose or historicity claims.',stories:output};
await writeFile(new URL('../graph/verification_report.json',import.meta.url),JSON.stringify(report,null,2)+'\n');
console.log(JSON.stringify(report,null,2));
