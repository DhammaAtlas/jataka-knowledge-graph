// Numbered catalogue *slots* are navigation, not unsupported story metadata.
import {simplify} from './model.mjs';
export function catalogueSlots(stories,catalogue=null){
 const map=new Map();
 for(const story of stories){if(!Number.isInteger(story.sinhalaNumber)||story.sinhalaNumber<1||story.sinhalaNumber>550)throw Error('Invalid verified Sinhala number');if(map.has(story.sinhalaNumber))throw Error('Duplicate verified Sinhala number');map.set(story.sinhalaNumber,story);}
 if(catalogue){
 if(catalogue.schema_version!==1||catalogue.rows?.length!==550)throw Error('Incomplete source catalogue');
 for(const [i,row] of catalogue.rows.entries())if(row.number!==i+1||row.story_id!==(map.get(i+1)?.id??null)||row.status!==(map.has(i+1)?'indexed':'queued'))throw Error('Catalogue crosswalk mismatch');
 }
 return Array.from({length:550},(_,i)=>({number:i+1,story:map.get(i+1)??null,metadata:catalogue?.rows[i]??null}));
}
export function adjacentBooks(stories,id){
 const ordered=[...stories].sort((a,b)=>a.sinhalaNumber-b.sinhalaNumber);
 const i=ordered.findIndex(s=>s.id===id);return i<0?{previous:null,next:null}:{previous:ordered[i-1]??null,next:ordered[i+1]??null};
}
export function swipeDirection(dx,dy){return Math.abs(dx)>=65&&Math.abs(dx)>Math.abs(dy)*1.4?(dx<0?1:-1):0;}

export function searchCatalogueSlots(slots,query){
 const q=simplify(query);if(!q)return slots;
 if(/^\d+$/.test(q))return slots.filter(x=>x.number===Number(q));
 const terms=q.split(' ');
 return slots.filter(x=>{const m=x.metadata;const haystack=simplify([m?.usj?.label,m?.sinhala_index?.title,m?.scan_title?.title,...Object.values(x.story?.title??{})].filter(Boolean).join(' '));return terms.every(t=>haystack.includes(t));});
}

// Covers share one identity formatter. Queued catalogue slots are not Pāli IDs.
export function coverIdentity(item,lang){
 const story=item.story??(item.id?item:null), number=story?.sinhalaNumber??item.number, metadata=item.metadata;
 if(!Number.isInteger(number)||number<1||number>550)throw Error('Cover requires a verified catalogue number');
 const catalogueNumber=String(number).padStart(3,'0');
 if(lang==='si')return {heading:'පන්සිය පනස් ජාතක පොත',number:'අංක '+catalogueNumber,title:story?.title.si??metadata?.sinhala_index?.title??metadata?.scan_title?.title??'මාතෘකාව සඳහන් නැත'};
 return {heading:'THE JĀTAKA TALES',number:story?.id?.match(/^ja\d+$/)?story.id.toUpperCase():'Catalogue '+catalogueNumber,title:story?.title.en??story?.title.pi??metadata?.usj?.label??'No title recorded'};
}
