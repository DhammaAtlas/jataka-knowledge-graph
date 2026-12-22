// A traditional commentary identification is not a historical identity or chronology.
export function validateThreads(registry,stories){
 if(registry?.schema_version!==1||registry.scope!=='traditional_commentary_nonchronological'||!Array.isArray(registry.threads))throw Error('Invalid traditional identification registry');
 const map=new Map(stories.map(s=>[s.id,s])),ids=new Set();
 return registry.threads.map(t=>{
  if(!/^[a-z]+$/.test(t.id)||ids.has(t.id)||!t.name?.si||!t.name?.en||!Array.isArray(t.stops)||t.stops.length<2)throw Error('Invalid character thread');ids.add(t.id);
  let previous=0;
  const stops=t.stops.map(r=>{
   const story=map.get(r.story_id),actor=story?.characters.find(c=>c.id===r.actor_id),commentary=story?.sources.find(s=>s.kind==='commentary'),pali=story?.sources.find(s=>s.kind==='pali');
   const n=Number(r.story_id.slice(2));
   if(!actor||!commentary||!pali||n<=previous||!Number.isSafeInteger(r.paragraph)||r.paragraph<1||!/^[0-9a-f]{64}$/.test(r.sha256)||typeof r.anchor!=='string'||!r.anchor.trim())throw Error('Invalid traditional thread stop');
   previous=n;
   if(r.reader_scene!==undefined&&(r.story_id!=='ja28'||r.reader_scene!=='identification'||r.paragraph!==8))throw Error('Unsupported reader scene');
   return {...r,story,actor,commentary,pali};
  });
  return {...t,stops};
 });
}
export function threadState(threads,id,index=0){
 const thread=threads.find(t=>t.id===id);if(!thread)return null;
 const step=Math.min(thread.stops.length-1,Math.max(0,Number.isSafeInteger(index)?index:0));
 return {thread,step,stop:thread.stops[step],ids:thread.stops.map(s=>s.story_id),active:thread.stops[step].story_id};
}
