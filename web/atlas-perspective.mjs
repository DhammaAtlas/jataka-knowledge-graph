// Small camera model for the existing SVG; no GPU, dependencies, or animation loop.
const steps=12, angle=2*Math.PI/steps, width=600, height=370, camera=490;
export function orbitStep(step,delta=0){
 if(!Number.isInteger(step)||!Number.isInteger(delta))return 0;
 return ((step+delta)%steps+steps)%steps;
}
export function projectAtlas(atlas,step=0){
 const turn=orbitStep(step)*angle, tilt=.62;
 const body=atlas.characters.map((node,i)=>{
  const a=turn+i*2*Math.PI/Math.max(1,atlas.characters.length)-Math.PI/2;
  const x=154*Math.cos(a), depth=154*Math.sin(a);
  const vertical=depth*Math.sin(tilt), z=depth*Math.cos(tilt);
  const size=camera/(camera-z);
  return {...node,x:width/2+x*size,y:height/2+vertical*size,scale:size,depth:z};
 });
 return {...atlas,characters:body.sort((a,b)=>a.depth-b.depth)};
}
export function themesInOtherStories(stories,current){
 return current.themes.flatMap(theme=>{
  const matches=stories.filter(story=>story.id!==current.id&&story.themes.some(t=>t.id===theme.id));
  return matches.length?[{theme,matches}]:[];
 });
}

// Source-localized display only; preserve the exact pinned locator in English
// and never claim a catalogue-level Sinhala witness is paragraph evidence.
export function commentaryLocator(character,lang){
 const locator=character.locator;
 if(lang!=='si')return locator;
 const matched=/^Chalmers ([IVXLCDM]+), story (\d+), (?:archived|bounded) commentary paragraph (\d+)\.$/.exec(locator);
 if(!matched||Number(matched[3])!==character.evidence?.paragraph)return locator;
 return 'චාමර්ස් '+matched[1]+' සංස්කරණය · කතාව '+matched[2]+' · පිරික්සූ අටුවා ඡේදය '+matched[3];
}
export function characterSourceLinks(story,character){
 return [story.sources.find(source=>source.kind===character.source),...story.sources.filter(source=>source.kind==='sinhala_catalog'&&source.kind!==character.source)].filter(Boolean);
}
