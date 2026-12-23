// Editorial art is separate from corpus provenance and reader readiness.
// An asset is selected only through the exact story key, never a fallback story.
const sha=/^[a-f0-9]{64}$/;
const idPattern=/^ja[1-9]\d*$/;
const labelKeys=['title','alt','label','credit','disclaimer'];
const isLocal=(v,prefix)=>typeof v==='string'&&v.startsWith(prefix)&&/^[a-z0-9/_-]+\.(webp|jpg)$/.test(v)&&!v.includes('//');
const descriptor=d=>d&&sha.test(d.sha256)&&['bytes','width','height'].every(k=>Number.isSafeInteger(d[k])&&d[k]>0);
function demand(test,message){if(!test)throw new Error('Illustration index: '+message);}
export function validateIllustrationIndex(index,stories){
 demand(index?.schema_version===1&&index.scope==='editorial_art_only_not_source_certification'&&index.stories&&typeof index.stories==='object','scope');
 const byStory=new Map(stories.map(s=>[s.id,s])),paths=new Set(),hashes=new Set(),originalHashes=new Set();
 for(const [storyId,record] of Object.entries(index.stories)){
  const story=byStory.get(storyId),receipt=story?.sources.find(s=>s.kind==='commentary');
  demand(idPattern.test(storyId)&&receipt&&record?.entries&&Object.hasOwn(record.entries,record.cover),'story or cover mismatch');
  for(const [entryId,entry] of Object.entries(record.entries)){
   demand(/^[a-z][a-z0-9_-]*$/.test(entryId)&&['ai_editorial_illustration','archival_editorial_illustration'].includes(entry.kind),'entry kind');
   demand(isLocal(entry.path,'illustrations/'+storyId+'/')&&entry.path.endsWith('.webp')&&descriptor(entry.asset),'path or asset mismatch');
   demand(!paths.has(entry.path)&&!hashes.has(entry.asset.sha256),'duplicate/reused artwork');
   paths.add(entry.path);hashes.add(entry.asset.sha256);
   for(const k of labelKeys)demand(['en','si'].every(l=>typeof entry[k]?.[l]==='string'&&entry[k][l].trim()),'missing translation: '+k);
   demand(entry.grounding?.source_url===receipt.url&&entry.grounding.source_sha256===receipt.sha256&&entry.grounding.fingerprint===receipt.fingerprint,'source mismatch');
   const pp=entry.grounding.paragraphs;
   // Exact legacy JA14 fingerprint uses archivedJa14Content (source-content.mjs),
   // which independently rejects anything but the verified 16-paragraph archive.
   // This is not a fallback for any other story or source receipt.
   const legacyJa14Url='https://www.dhammatalks.net/suttacentral/sc2016/sc/en/ja14.html';
   const legacyJa14=storyId==='ja14'&&receipt.fingerprint==='sc2016-ja14-content-v1'&&
     receipt.url===legacyJa14Url&&receipt.pin_url===legacyJa14Url&&
     receipt.sha256==='b6c71d0bd12c8a3e6635a0577ce532b3ee97e5c4d4039156530bdc41f36b8535';
   // Even an explicitly supplied 16 cannot authorize a different JA14
   // receipt or reuse the JA14-only legacy normalizer for a different story.
   demand(!(storyId==='ja14'||receipt.fingerprint==='sc2016-ja14-content-v1')||legacyJa14,'invalid source paragraph scope');
   const paragraphCount=legacyJa14&&receipt.archive_paragraph_count===undefined?16:receipt.archive_paragraph_count;
   demand(Number.isSafeInteger(paragraphCount)&&paragraphCount>0&&(!legacyJa14||paragraphCount===16),'invalid source paragraph scope');
   demand(Array.isArray(pp)&&pp.length&&new Set(pp.map(p=>p.ordinal)).size===pp.length&&pp.every(p=>Number.isInteger(p.ordinal)&&p.ordinal>=1&&p.ordinal<=paragraphCount&&sha.test(p.sha256)),'invalid narrative locator');
   if(entry.kind==='archival_editorial_illustration'){
    const a=entry.attribution;
    demand(a?.title&&a.illustrator&&a.rights?.includes('Public domain')&&Number.isInteger(a.year)&&Number.isInteger(a.printed_page)&&a.image_url==='https://www.gutenberg.org/cache/epub/62514/images/p'+String(a.printed_page).padStart(3,'0')+'.jpg'&&a.edition_url==='https://www.gutenberg.org/cache/epub/62514/pg62514-images.html','archive credit/rights');
    demand(isLocal(entry.original?.path,'assets/archival-art/'+storyId+'/')&&descriptor(entry.original)&&entry.original.width===entry.asset.width&&entry.original.height===entry.asset.height,'missing original');
    demand(!originalHashes.has(entry.original.sha256),'reused archival original');originalHashes.add(entry.original.sha256);
   }else demand(entry.attribution?.origin&&/^[a-f0-9]{40}$/.test(entry.attribution.baseline_commit),'missing art origin');
  }
  for(const entryId of Object.values(record.scenes??{}))demand(Object.hasOwn(record.entries,entryId),'invalid scene artwork');
 }
 return index;
}
export function resolveIllustration(index,storyId,lang,{scene=null,variant=null}={}){
 if(!idPattern.test(storyId)||!Object.hasOwn(index?.stories??{},storyId)||!['si','en'].includes(lang))return null;
 const story=index.stories[storyId],entryId=scene===null?(variant??story.cover):story.scenes?.[scene];
 if(!Object.hasOwn(story.entries,entryId))return null;
 const entry=story.entries[entryId];
 if(!isLocal(entry.path,'illustrations/'+storyId+'/'))return null;
 return Object.freeze({path:'./'+entry.path,kind:entry.kind,title:entry.title[lang],alt:entry.alt[lang],caption:entry.label[lang],sceneCaption:entry.caption?.[lang]??entry.title[lang],credit:entry.credit[lang],disclaimer:entry.disclaimer[lang],source:entry.attribution.image_url??null,storyId,groundingUrl:entry.grounding.source_url,groundingParagraphs:Object.freeze(entry.grounding.paragraphs.map(p=>p.ordinal)),width:entry.asset.width,height:entry.asset.height});
}
