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
