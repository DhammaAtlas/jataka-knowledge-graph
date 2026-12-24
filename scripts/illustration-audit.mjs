import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {attest,sha256} from './source-content.mjs';
import {validateIllustrationIndex} from '../web/illustration-model.mjs';
const root=new URL('../',import.meta.url);
// Header dimensions are checked independently of metadata; no image decoder dependency.
export function imageDimensions(data){
 if(data.length>=30&&data.toString('ascii',0,4)==='RIFF'&&data.toString('ascii',8,12)==='WEBP'&&data.readUInt32LE(4)===data.length-8){
  for(let i=12;i+8<=data.length;){
   const tag=data.toString('ascii',i,i+4),size=data.readUInt32LE(i+4),j=i+8;
   if(j+size>data.length)throw Error('Malformed WebP chunk');
   if(tag==='VP8X'&&size>=10)return [1+data.readUIntLE(j+4,3),1+data.readUIntLE(j+7,3)];
   if(tag==='VP8 '&&size>=10&&data[j+3]===157&&data[j+4]===1&&data[j+5]===42)return [data.readUInt16LE(j+6)&0x3fff,data.readUInt16LE(j+8)&0x3fff];
   if(tag==='VP8L'&&size>=5&&data[j]===47){const v=data.readUInt32LE(j+1);return [1+(v&0x3fff),1+((v>>>14)&0x3fff)];}
   i=j+size+(size%2);
  }
 }else if(data[0]===255&&data[1]===216){
  for(let i=2;i+3<data.length;){
   if(data[i++]!==255)break;
   while(data[i]===255)i++;
   const marker=data[i++];if(marker===217||marker===218)break;
   if(marker===1||marker>=208&&marker<=215)continue;
   const len=data.readUInt16BE(i);if(len<2||i+len>data.length)break;
   if([192,193,194,195,197,198,199,201,202,203,205,206,207].includes(marker)&&len>=7)return [data.readUInt16BE(i+5),data.readUInt16BE(i+3)];
   i+=len;
  }
 }
 throw Error('Unsupported or invalid illustration format');
}
export async function auditIllustrations(corpus,index,{read=readFile}={}){
 validateIllustrationIndex(index,corpus.stories);
 for(const [storyId,record] of Object.entries(index.stories)){
  const story=corpus.stories.find(s=>s.id===storyId),receipt=story.sources.find(s=>s.kind==='commentary');
  let archive,book,pinnedOnly=false;
  if(storyId==='ja28'){
   book=JSON.parse(await read(new URL('web/data/books/ja28.json',root),'utf8'));
   archive={title:receipt.archive_title,pages:book.source_en.markers.pali,englishPages:book.source_en.markers.english,paragraphs:book.source_en.paragraphs};
   assert.deepEqual(Object.keys(record.scenes).sort(),book.scenes.map(s=>s.id).sort(),'scene map complete');
   for(const scene of book.scenes)assert.equal(record.entries[record.scenes[scene.id]].path,scene.image,'scene uses original matched art');
  }else{
   try{
    const pack=JSON.parse(await read(new URL('packs/full-book-preparation/'+storyId+'.json',root),'utf8'));
    assert.equal(pack.id,storyId);archive=pack.source_en.archive;
   }catch(e){
    // Only absent source packs can use previously verified story character paragraph receipts.
    // No new commentary text is redistributed or fetched during static build.
    if(e?.code!=='ENOENT')throw e;
    pinnedOnly=true;
   }
  }
  if(!pinnedOnly)assert.equal(attest(archive),receipt.sha256,'narrative source differs');
  for(const entry of Object.values(record.entries)){
   for(const p of entry.grounding.paragraphs){
    if(!pinnedOnly)assert.equal(sha256(archive.paragraphs[p.ordinal-1]),p.sha256,'narrative scene locator differs');
    // Preserve the actor-evidence gate when a summary-only story later gains
    // a full source pack. Only the three earlier source-pack art policies were
    // released without character crosschecks; all later art keeps both gates.
    if(pinnedOnly||entry.grounding.crosscheck||!['ja1','ja3','ja28'].includes(storyId)){
     const cc=entry.grounding.crosscheck;
     // Single-ordinal legacy receipts and explicit per-paragraph anchors share the same fail-closed gate.
     const anchors=cc?.anchors??(cc?[{paragraph:cc.paragraph,character_ids:cc.character_ids}]:[]);
     assert.ok(cc?.kind==='existing_character_evidence'&&Array.isArray(anchors)&&anchors.length===entry.grounding.paragraphs.length&&new Set(anchors.map(a=>a.paragraph)).size===anchors.length&&anchors.every(a=>entry.grounding.paragraphs.some(q=>q.ordinal===a.paragraph)),'missing verified character anchor');
     const anchor=anchors.find(a=>a.paragraph===p.ordinal);
     assert.ok(anchor&&Array.isArray(anchor.character_ids)&&anchor.character_ids.length>0,'missing verified character anchor');
     assert.ok(new Set(anchor.character_ids).size===anchor.character_ids.length&&anchor.character_ids.every(id=>story.characters.some(c=>c.id===id&&c.source==='commentary'&&c.evidence?.paragraph===p.ordinal&&c.evidence.sha256===p.sha256)),'narrative scene locator differs from verified character receipt');
    }
   }
   for(const [path,meta] of [['web/'+entry.path,entry.asset],...(entry.original?[[entry.original.path,entry.original]]:[])]){
    const data=await read(new URL(path,root));assert.equal(data.length,meta.bytes,'asset length');assert.equal(sha256(data),meta.sha256,'asset SHA-256');assert.deepEqual(imageDimensions(data),[meta.width,meta.height],'asset dimensions');
   }
  }
 }
 return true;
}
