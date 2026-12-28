import {coverIdentity} from './heritage-model.mjs';
import {PageFlip} from './vendor/page-flip/page-flip.module.js';
const e=(tag,txt,attrs={})=>{const n=document.createElement(tag);if(txt!=null)n.textContent=txt;for(const[k,v]of Object.entries(attrs))n.setAttribute(k,v);return n;};
// Split at whitespace offsets, and only then at whole grapheme boundaries for an oversized token.
// Joining the returned pieces recreates the original string, including every line break.
export function splitMeasuredText(text,fits,locale='en'){
 if(!text)return [''];
 const words=[...text.matchAll(/\s+|[^\s]+/gu)].map(m=>m[0]);
 const out=[];let current='';
 for(const word of words){
  if(fits(current+word)){current+=word;continue;}
  if(current){out.push(current);current='';}
  if(fits(word)){current=word;continue;}
  for(const {segment} of new Intl.Segmenter(locale,{granularity:'grapheme'}).segment(word)){
   if(current&&!fits(current+segment)){out.push(current);current='';}
   current+=segment;
  }
 }
 if(current)out.push(current);return out;
}
export function physicalBook({title,subtitle,lang,chapters,story=null,coverImage=null,preview=false,start={scene:-1,part:0},onChange=()=>{}}){
 const host=e('div',null,{class:'physical-book-host'+(preview?' living-book-host':''),tabindex:'0','aria-label':lang==='si'?'පිටු පෙරළන පොත · Enter / ඊතල':'Page-turning book · Enter / arrow keys'});
 let disposed=false,engine=null,leafs=[],pageMap=[],current=0,stage=null,ro=null,frame=0,retries=0,lastWidth=0,lastHeight=0,lastLeaf=0,lastMobile=null,lastFont='',fallback=false,cornerControl=null,cornerTimer=0,cornerPending=false,cornerCleanup=null;
 const motion=matchMedia('(prefers-reduced-motion: reduce)');
 const metrics=()=>{if(preview){const available=Math.max(180,Math.min(580,host.clientWidth||window.innerWidth-36)),mobile=window.innerWidth<731||available<420,leaf=Math.floor(mobile?Math.min(280,available):available/2);return {leaf,height:Math.round(leaf*4/3),mobile,width:available};}const width=Math.min(1040,Math.max(240,host.clientWidth||Math.min(1040,window.innerWidth-36))),mobile=width<700;const naturalLeaf=Math.floor(mobile?Math.min(510,width):width/2);const height=mobile?Math.max(430,Math.min(550,Math.round(naturalLeaf*1.52))):Math.max(300,Math.min(600,Math.floor(window.innerHeight*.56),Math.floor(window.innerHeight-280),Math.round(naturalLeaf*1.16)));return{leaf:naturalLeaf,height,mobile,width};};
 const anchor=()=>pageMap[current]??start;
 function report(index){
  current=Math.max(0,Math.min(pageMap.length-1,index));host.dataset.page=String(current);host.dataset.count=String(pageMap.length);host.dataset.cover=String(Boolean(pageMap[current]?.cover));
  if(preview){if(current>0&&cornerPending){host.dataset.cornerTurn='animated';cornerPending=false;clearTimeout(cornerTimer);}if(cornerControl){cornerControl.hidden=current!==0;if(!cornerControl.hidden)requestAnimationFrame(positionCorner);}}
  const meta=pageMap[current];if(meta){const readingCount=pageMap.filter(p=>!p.art).length,readingIndex=pageMap.slice(0,current+1).filter(p=>!p.art).length+(meta.art?1:0);onChange({...meta,index:current,count:pageMap.length,readingIndex,readingCount});}
 }
 function makeLeaf(kind,meta){
  const page=e('article',null,{class:'physical-leaf '+kind,'data-scene-index':String(meta.scene),'data-part':String(meta.part)});pageMap.push(meta);leafs.push(page);return page;
 }
 function cover(ending=false){
  const p=makeLeaf('physical-cover',{scene:ending?chapters.length-1:-1,part:ending?999:0,cover:true});
  p.dataset.density='hard';p.append(e('div',null,{class:'cover-decoration','aria-hidden':'true'}));
  // Corner filigree is original vector ornament; it depicts no unverified scene.
  for(const corner of ['tl','tr','bl','br'])p.append(e('span',null,{class:'liyawela '+corner,'aria-hidden':'true'}));
  if(ending)p.append(e('small',lang==='si'?'නිමි':'End of edition'),e('h3',title),e('p',subtitle));
  else if(story){
   const identity=coverIdentity(story,lang),front=e('div',null,{class:'physical-cover-identity'+(preview?' book-cover-front living-book-front':'')});
   front.append(e('small',identity.heading,{'data-cover-heading':''}),e('small',identity.number,{'data-cover-number':''}),e('h3',identity.title,{'data-cover-title':''}));
   p.append(front);
   if(preview){
    p.classList.add('hero-book-cover');p.dataset.featuredStory=story.id;p.setAttribute('aria-label',identity.title);
    p.append(e('span',null,{class:'living-corner','aria-hidden':'true'}));
   }
  }
  else p.append(e('small',lang==='si'?'පන්සිය පනස් ජාතක පොත':'THE JĀTAKA TALES'),e('h3',title),e('p',subtitle));
  if(coverImage&&!ending)p.append(e('img',null,{src:coverImage,alt:'',class:'cover-art'}));
  p.append(e('div','◆ ─ ❖ ─ ◆',{class:'cover-mark','aria-hidden':'true'}));return p;
 }
 // The visual is decorative and must remain explicitly labelled. Every real
 // desktop reading spread has an illustration on the left and exact text on
 // the right; portrait uses the same visual above its measured text.
 function makeIllustration(chapter,mobile=false){
  const visual=e('figure',null,{class:mobile?'physical-mobile-illustration':'physical-illustration'});
  if(chapter.image){
   if(chapter.imageKind)visual.dataset.artworkKind=chapter.imageKind;
   if(chapter.imageStory)visual.dataset.artworkStory=chapter.imageStory;
   visual.append(e('img',null,{src:chapter.image,alt:chapter.imageAlt??chapter.title,draggable:'false',...(chapter.imageWidth&&chapter.imageHeight?{width:String(chapter.imageWidth),height:String(chapter.imageHeight)}:{})}),e('figcaption',chapter.imageCaption??'',{class:'physical-caption'}));
  }
  else visual.append(e('div','❖',{class:'decorative-lotus','aria-hidden':'true'}),e('strong',title,{class:'physical-decorative-title'}),e('figcaption',lang==='si'?'අලංකාර පිටුව · කතා දර්ශනයක් හෝ ඓතිහාසික සාක්ෂියක් නොවේ':'Decorative plate · not a story illustration or historical evidence',{class:'physical-caption'}));
  return visual;
 }
 function paginate(chapter,scene,probe,mobile){
  // Keep the modern summary and the explicitly separate canonical stanza on
  // the first illustrated spread only when the measured paper can hold both.
  // Longer books or narrow screens retain normal exact, lossless pagination.
  if(preview&&chapter.blocks.length===2){
   const [summary,verse]=chapter.blocks;
   const previewContents=()=>[
    ...(mobile?[makeIllustration(chapter,true)]:[]),
    e('header',summary.label,{class:'physical-kicker'}),
    e('div',summary.text,{class:'physical-content hero-preview-text',lang:summary.lang??lang}),
    e('header',verse.label,{class:'physical-kicker hero-verse-kicker'}),
    e('div',verse.text,{class:'physical-content hero-preview-verse',lang:verse.lang??'pi-Latn'}),
   ];
   probe.replaceChildren(...previewContents());
   if(probe.scrollHeight<=probe.clientHeight){
    if(!mobile){const art=makeLeaf('physical-art',{scene,part:0,art:true});art.append(makeIllustration(chapter),e('h3',chapter.title));}
    const page=makeLeaf('physical-text',{scene,part:0});page.dataset.previewSpread='bilingual';
    page.append(...previewContents(),e('footer',String(pageMap.filter(p=>!p.art).length),{class:'physical-folio','aria-hidden':'true'}));
    return;
   }
  }
  let part=0;
  for(const [blockIndex,block] of chapter.blocks.entries()){
   const kind=block.kind??'puskola-paragraph',prefix=block.label??chapter.title;
   const measure=e('div',null,{class:'physical-content '+kind});
   probe.replaceChildren(...(mobile?[makeIllustration(chapter,true)]:[]),e('header',prefix,{class:'physical-kicker'}),measure);
   const fit=txt=>{measure.textContent=txt;return probe.scrollHeight<=probe.clientHeight;};
   for(const piece of splitMeasuredText(block.text,fit,lang)){
    // showCover:true pairs [1,2], [3,4], ... . The artwork carries
    // the same logical part anchor as its right-hand text, not new data.
    if(!mobile){
     const art=makeLeaf('physical-art',{scene,part,art:true});
     art.append(makeIllustration(chapter),e('h3',chapter.title));
    }
    const page=makeLeaf('physical-text',{scene,part:part++});page.dataset.block=String(blockIndex);
    page.append(...(mobile?[makeIllustration(chapter,true)]:[]),e('header',prefix,{class:'physical-kicker'}),e('div',piece,{class:'physical-content '+kind,lang:block.lang??lang}),e('footer',String(pageMap.filter(p=>!p.art).length),{class:'physical-folio','aria-hidden':'true'}));
   }
  }
 }
 function showFallback(index){
  stage.replaceChildren();
  const view=e('div',null,{class:'physical-static'}),{mobile}=metrics();
  const indices=mobile||index===0||index===pageMap.length-1?[index]:(index%2?[index,index+1]:[index-1,index]);
  for(const i of indices.filter(i=>i<leafs.length))view.append(leafs[i]);stage.append(view);report(index);
 }
 function positionCorner(){
  if(!cornerControl||!host.isConnected||current!==0)return;
  const cover=host.querySelector('.hero-book-cover'),r=cover?.getBoundingClientRect(),h=host.getBoundingClientRect();
  if(!r||r.width<30||r.height<30)return;
  const size=Math.min(38,r.width/3);cornerControl.style.width=size+'px';cornerControl.style.height=size+'px';
  cornerControl.style.left=(r.right-h.left-size)+'px';cornerControl.style.top=(r.bottom-h.top-size)+'px';cornerControl.hidden=false;
 }
 function openCover(){
  if(disposed||current!==0||!pageMap.length)return;
  host.dataset.cornerTurn='requested';
  if(!engine){turn(1);host.dataset.cornerTurn='reduced-motion';return;}
  // Animate through the real StPageFlip instance first. Recover using its
  // actual page collection only if the miniature engine fails to advance.
  // The recovery is explicitly labelled, not counted as a successful curl.
  cornerPending=true;const active=engine;
  try{active.flipNext('bottom');}catch{}
  clearTimeout(cornerTimer);cornerTimer=setTimeout(()=>{
   if(disposed||engine!==active||current!==0||!cornerPending)return;
   cornerPending=false;host.dataset.cornerTurn='engine-fallback';active.turnToPage(1);
  },1100);
 }
 function mountCorner(){
  if(!preview)return;
  const button=e('button',null,{class:'living-corner-control',type:'button','aria-label':lang==='si'?'කවරය පෙරළන්න':'Turn book cover'});
  button.hidden=current!==0;cornerControl=button;let start=null,lastPointer=0;
  const clear=()=>{window.removeEventListener('pointerup',finish,true);window.removeEventListener('mouseup',finish,true);window.removeEventListener('pointercancel',cancel,true);};
  function cancel(){clear();start=null;host.dataset.cornerGesture='cancelled';}
  function finish(ev){
   if(!start||start.pointer&&ev.type==='pointerup'&&start.id!==ev.pointerId)return;
   const dx=ev.clientX-start.x,dy=ev.clientY-start.y;clear();start=null;lastPointer=Date.now();
   ev.preventDefault();ev.stopPropagation();host.dataset.cornerGesture='released';
   if(Math.hypot(dx,dy)<12||(dx<-25&&Math.abs(dx)>Math.abs(dy))){host.dataset.cornerGesture='accepted';openCover();}
  }
  function begin(ev){
   // Accept actual mouse compatibility events as well as Pointer Events.
   // Listen for release on the window's capture phase so a drag leaving the
   // miniature cover cannot lose the release when pointer capture is revoked.
   if(ev.button!==0||current!==0||start)return;
   start={id:ev.pointerId,x:ev.clientX,y:ev.clientY,pointer:ev.type==='pointerdown'};
   host.dataset.cornerGesture='down';ev.preventDefault();ev.stopPropagation();
   window.addEventListener('pointerup',finish,true);window.addEventListener('mouseup',finish,true);window.addEventListener('pointercancel',cancel,true);
   if(start.pointer)try{button.setPointerCapture(ev.pointerId);}catch{}
  }
  cornerCleanup=clear;button.addEventListener('pointerdown',begin);button.addEventListener('mousedown',begin);
  button.addEventListener('click',ev=>{ev.preventDefault();ev.stopPropagation();if(ev.detail===0||Date.now()-lastPointer>500)openCover();});
  host.append(button);positionCorner();requestAnimationFrame(positionCorner);
 }
 function rebuild(){
  if(disposed||!host.isConnected)return;
  if(host.clientWidth<100){if(retries++<15)schedule();return;}
  retries=0;
  const m=metrics(),fontStyle=getComputedStyle(host).getPropertyValue('--reading').trim(),at=anchor();
  if(stage&&lastWidth===m.width&&lastHeight===m.height&&lastLeaf===m.leaf&&lastMobile===m.mobile&&lastFont===fontStyle&&fallback===motion.matches)return;
  lastWidth=m.width;lastHeight=m.height;lastLeaf=m.leaf;lastMobile=m.mobile;lastFont=fontStyle;fallback=motion.matches;
  clearTimeout(cornerTimer);cornerCleanup?.();cornerCleanup=null;cornerPending=false;cornerControl=null;
  if(engine){engine.destroy();engine=null;}
  host.replaceChildren();leafs=[];pageMap=[];
  host.dataset.orientation=m.mobile?'portrait':'landscape';host.style.setProperty('--leaf-width',m.leaf+'px');host.style.setProperty('--leaf-height',m.height+'px');
  const probe=e('article',null,{class:'physical-leaf physical-text physical-probe','aria-hidden':'true'});host.append(probe);
  cover();chapters.forEach((chapter,i)=>paginate(chapter,i,probe,m.mobile));cover(true);probe.remove();
  const locate=pageMap.findIndex(p=>p.scene===at.scene&&p.part===at.part&&Boolean(p.cover)===Boolean(at.cover));
  const sceneFallback=pageMap.findIndex(p=>p.scene===at.scene&&p.part>=0&&!p.cover);
  current=locate>=0?locate:sceneFallback>=0?sceneFallback:0;
  const board=e('div',null,{class:'puskola-kamba','aria-hidden':'true'});
  board.append(e('span',null,{class:'puskola-sidu'}),e('span',null,{class:'puskola-kamba-inlay'}),e('span',null,{class:'puskola-sidu'}));
  stage=e('div',null,{class:'physical-book-stage'});host.append(board,stage);
  if(fallback){host.dataset.engine='static';showFallback(current);mountCorner();return;}
  try{
   engine=new PageFlip(stage,{width:m.leaf,height:m.height,size:'fixed',startPage:current,showCover:true,useMouseEvents:true,usePortrait:true,mobileScrollSupport:true,maxShadowOpacity:.45,drawShadow:true,showPageCorners:true,disableFlipByClick:!preview,flippingTime:650,autoSize:false});
   engine.on('flip',event=>report(event.data));engine.loadFromHTML(leafs);host.dataset.engine='stpageflip';report(engine.getCurrentPageIndex());
  }catch(error){console.warn('Page engine fallback:',error.message);try{engine?.destroy();}catch{}engine=null;fallback=true;host.dataset.engine='static';if(!stage.isConnected)host.append(stage);showFallback(current);}
  mountCorner();
 }
 function go(index){if(index<0||index>=pageMap.length)return;if(engine)engine.turnToPage(index);else showFallback(index);}
 function turn(delta){if(!pageMap.length)return;if(engine){if(delta>0)engine.flipNext('bottom');else engine.flipPrev('bottom');}else{let next=current+delta;if(!metrics().mobile&&current!==0&&current!==pageMap.length-1)next=current+delta*2;go(Math.max(0,Math.min(pageMap.length-1,next)));}}
 function goScene(scene){const index=pageMap.findIndex(p=>p.scene===scene&&p.part===0&&!p.cover);if(index>=0)go(index);}
 function schedule(){cancelAnimationFrame(frame);frame=requestAnimationFrame(rebuild);}
 let touchStart=null;
 host.addEventListener('touchstart',ev=>{if(!engine&&ev.touches.length===1)touchStart={x:ev.touches[0].clientX,y:ev.touches[0].clientY};},{passive:true});
 host.addEventListener('touchend',ev=>{if(!touchStart)return;const t=ev.changedTouches[0],dx=t.clientX-touchStart.x,dy=t.clientY-touchStart.y;touchStart=null;if(Math.abs(dx)>45&&Math.abs(dx)>Math.abs(dy)*1.5)turn(dx<0?1:-1);},{passive:true});
 host.addEventListener('touchcancel',()=>{touchStart=null;},{passive:true});
 if(preview)host.addEventListener('click',ev=>{if(!engine&&current===0&&ev.target.closest('.hero-book-cover'))turn(1);});
 host.addEventListener('keydown',ev=>{if(ev.key==='ArrowLeft'||ev.key==='ArrowRight'||(preview&&(ev.key==='Enter'||ev.key===' '))){ev.preventDefault();turn(ev.key==='ArrowLeft'?-1:1);}});
 function mount(){if(disposed)return;ro=new ResizeObserver(schedule);ro.observe(host);motion.addEventListener('change',schedule);window.addEventListener('resize',schedule);document.fonts.ready.then(schedule);rebuild();}
 function dispose(){disposed=true;clearTimeout(cornerTimer);cornerCleanup?.();cancelAnimationFrame(frame);ro?.disconnect();motion.removeEventListener('change',schedule);window.removeEventListener('resize',schedule);engine?.destroy();engine=null;}
 return {host,mount,dispose,goScene,turn,go,relayout:()=>{lastFont='';schedule();}};
}
