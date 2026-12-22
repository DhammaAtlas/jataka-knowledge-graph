export const LAYERS = new Set(['pali','commentary','sinhala_catalog']);
export const simplify = value => String(value ?? '').normalize('NFD').replace(/[\u0300-\u036f\u200c\u200d]/g,'').toLowerCase().replace(/[^\p{L}\p{M}\p{N}]+/gu,' ').trim();
const original = story => [story.id,story.sinhalaNumber,String(story.sinhalaNumber).padStart(3,'0'),story.id.slice(2), ...Object.values(story.title),...Object.values(story.summaries??{}),...story.themes.flatMap(Object.values),...story.characters.flatMap(c=>[...Object.values(c.name),...Object.values(c.role)])].map(simplify).join(' ');
export function findStories(stories,query='',theme='') {
  const terms=simplify(query).split(' ').filter(Boolean);
  return stories.filter(s=>(!theme||s.themes.some(t=>t.id===theme))&&terms.every(t=>original(s).includes(t)));
}
export function readLocator(value,stories) {
  return stories.find(s=>s.id===String(value??'').toLowerCase())??null;
}
export function shapeGraph(story) {
  const x=300,y=185,r=110;
  const characters=story.characters.map((c,i)=>{
    const a=(i/Math.max(story.characters.length,1))*Math.PI*2-Math.PI/2;
    return {...c,x:Math.round(x+r*1.55*Math.cos(a)),y:Math.round(y+r*Math.sin(a))};
  });
  return {origin:{id:story.id,x,y},characters,edges:characters.map(c=>({from:story.id,to:c.id,predicate:'appearance_in_story',receipt:c.source}))};
}
function ensure(value,message){if(!value)throw Error(message);}
const localized=x=>typeof x?.si==='string'&&!!x.si.trim()&&typeof x?.en==='string'&&!!x.en.trim();
export function hasFamilyReader(story){return localized(story?.contentNote)&&localized(story?.familyExcerpt);}
export function validateCorpus(corpus) {
  ensure(corpus?.schema_version===1&&Array.isArray(corpus.stories)&&corpus.stories.length>0,'Missing verified corpus');
  const ids=new Set(),siIds=new Set();
  for(const s of corpus.stories) {
    ensure(/^ja[1-9]\d*$/.test(s.id)&&!ids.has(s.id),'Invalid or duplicate canonical identifier');
    ids.add(s.id);
    ensure(Number.isSafeInteger(s.sinhalaNumber)&&s.sinhalaNumber>0&&!siIds.has(s.sinhalaNumber),'Invalid or duplicate Sinhala crosswalk');
    siIds.add(s.sinhalaNumber);
    ensure(localized(s.title)&&s.title.pi&&localized(s.summaries),'Missing Sinhala/English reader');
    if(s.contentNote!==undefined||s.familyExcerpt!==undefined)ensure(hasFamilyReader(s),'Family reading requires bilingual content note and excerpt');
    ensure(Array.isArray(s.themes)&&s.themes.every(t=>/^[a-z-]+$/.test(t.id)&&localized(t)),'Invalid theme');
    ensure(s.sources.length===3&&new Set(s.sources.map(x=>x.kind)).size===3,'Each source layer is required exactly once');
    const refs=new Map();
    for(const r of s.sources){
      ensure(LAYERS.has(r.kind)&&typeof r.title==='string'&&r.title.trim()&&typeof r.license==='string'&&r.license.trim()&&/^[a-f0-9]{64}$/.test(r.sha256),'Invalid source provenance');
      ensure(/^https:\/\//.test(r.url)&&typeof r.locator==='string'&&r.locator.trim(),'Missing evidence locator');
      refs.set(r.kind,r);
    }
    ensure(typeof s.verse?.text==='string'&&s.verse.text.trim()&&s.verse?.ref?.startsWith(s.id+':')&&refs.get('pali').license==='CC0-1.0'&&refs.get('pali').locator.includes(s.verse.ref),'Invalid reusable canonical excerpt');
    ensure(Array.isArray(s.characters)&&s.characters.length>0&&new Set(s.characters.map(x=>x.id)).size===s.characters.length,'Missing or duplicate character appearances');
    for(const c of s.characters)ensure(/^[a-z][a-z0-9-]+$/.test(c.id)&&localized(c.name)&&localized(c.role)&&c.source==='commentary'&&refs.has(c.source),'Uncited character appearance');
    for(const c of s.characters)if(c.evidence!==undefined)ensure(Number.isSafeInteger(c.evidence?.paragraph)&&c.evidence.paragraph>=1&&/^[a-f0-9]{64}$/.test(c.evidence.sha256),'Invalid commentary paragraph receipt');
    ensure(localized(s.question)&&localized(s.caveats),'Missing educational caveat');
  }
  return corpus;
}
