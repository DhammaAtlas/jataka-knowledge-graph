import {validateReaderAudit} from './reader-audit-model.mjs';
// The release report attests source coverage, not historical identities.
export function bindVerification(corpus,report){
 if(report?.schema_version!==1||report.audit!=='passed'||!Array.isArray(report.stories))throw Error('Invalid release report');
 const rows=new Map(report.stories.map(row=>[row.id,row]));
 if(rows.size!==report.stories.length||rows.size!==corpus.stories.length||report.verified_stories!==rows.size)throw Error('Report/corpus size mismatch');
 let lines=0,sources=0,pins=0,appearances=0;
 for(const story of corpus.stories){
  const row=rows.get(story.id),pinned=story.characters.filter(c=>c.evidence).length;
  if(!row||row.sinhala_catalog_no!==story.sinhalaNumber||row.pali_segments!==story.verse.segments.length||
    row.source_receipts!==story.sources.length||row.commentary_appearances!==story.characters.length||
    row.paragraph_pinned_appearances!==pinned)throw Error('Report/corpus mismatch: '+story.id);
  lines+=row.pali_segments;sources+=row.source_receipts;pins+=pinned;appearances+=row.commentary_appearances;
 }
 if(report.exact_pali_segments!==lines||report.source_receipts!==sources||report.paragraph_pinned_appearances!==pins||
    report.commentary_appearances!==appearances)throw Error('Report totals mismatch');
 validateReaderAudit(corpus,report.full_book_audit);
 return rows;
}
export function filterLibrary(stories,rows,{pinned=false,length='',character='',animal=false}={}){
 return stories.filter(story=>(!pinned||rows.get(story.id)?.paragraph_pinned_appearances>0)&&
   (!length||((story.familyExcerpt??story.summaries).en.length<=300)===(length==='short'))&&
   (!character||story.characters.some(c=>c.id===character))&&
   (!animal||story.characters.some(c=>/\b(antelope|animals?|cow|crab|crow|deer|dog|dogs|elephant|fish|hare|horse|jackal|lion|monkey|otter|parrot|rabbit|snake|tiger|tortoise|wolf)\b/i.test(c.name.en))));
}
// Edges are navigation links, not assertions about historical identity.
export function constellation(story,corpus,{stories=true,characters=true,virtues=true}={}){
 const nodes=[{key:story.id,kind:'story',name:story.title,story}],edges=[];
 const add=(n,type)=>{nodes.push(n);edges.push({source:story.id,target:n.key,type});};
 if(characters)for(const c of story.characters)add({key:c.id,kind:'character',name:c.name,character:c,story},'commentary_appearance');
 if(virtues)for(const v of story.themes)add({key:'theme:'+v.id,kind:'virtue',name:v,story,theme:v},'editorial_theme');
 if(stories)for(const other of corpus.stories.filter(s=>s.id!==story.id&&s.themes.some(t=>story.themes.some(u=>u.id===t.id))).slice(0,5))
  add({key:other.id,kind:'story',name:other.title,story:other},'shared_editorial_theme');
 return {nodes,edges};
}
