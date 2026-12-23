// Run against local static dist + a Chromium CDP instance with software WebGL.
// Chromium flags: --headless --no-sandbox --use-angle=swiftshader --enable-unsafe-swiftshader
import assert from 'node:assert/strict';
const origin=process.env.JATAKA_URL??'http://127.0.0.1:4198/';
const debug=process.env.JATAKA_CDP??'http://127.0.0.1:4199/';
const tabs=await(await fetch(new URL('json',debug))).json();
const socket=new WebSocket(tabs.find(t=>t.type==='page').webSocketDebuggerUrl);
await new Promise(r=>socket.addEventListener('open',r,{once:true}));
let seq=0;
function command(method,params={}){return new Promise((resolve,reject)=>{
 const id=++seq,listen=e=>{const m=JSON.parse(e.data);if(m.id!==id)return;socket.removeEventListener('message',listen);m.error?reject(Error(m.error.message)):resolve(m.result);};
 socket.addEventListener('message',listen);socket.send(JSON.stringify({id,method,params}));
});}
const evalJS=async expression=>{const r=await command('Runtime.evaluate',{expression,returnByValue:true,awaitPromise:true});if(r.exceptionDetails)throw Error(r.exceptionDetails.exception?.description??r.exceptionDetails.text);return r.result.value;};
async function wait(p){for(let i=0;i<100;i++){if(await evalJS(p))return;await new Promise(r=>setTimeout(r,150));}throw Error('Timed out waiting for '+p);}
await command('Page.enable');
const errors=[];
socket.addEventListener('message',e=>{
 const {method,params}=JSON.parse(e.data);
 if(method==='Runtime.exceptionThrown'||(method==='Runtime.consoleAPICalled'&&params.type==='error'))errors.push(params);
});
await command('Runtime.enable');
errors.length=0;
// The reader suite intentionally saves night mode. Test first-visit defaults in a clean origin.
await command('Storage.clearDataForOrigin',{origin:new URL(origin).origin,storageTypes:'local_storage'});
await command('Emulation.setDeviceMetricsOverride',{width:1440,height:900,deviceScaleFactor:1,mobile:false});
await command('Emulation.setEmulatedMedia',{features:[{name:'prefers-reduced-motion',value:'reduce'}]});
await command('Page.navigate',{url:new URL('?lang=si',origin).href});
await wait("document.querySelector('.hero-book-cover')?.dataset.featuredStory==='ja28'");
assert.equal(await evalJS("document.documentElement.dataset.color"),'dark');
assert.equal(await evalJS("document.querySelector('.book-cover-front [data-cover-heading]').textContent"),'පන්සිය පනස් ජාතක පොත');
assert.equal(await evalJS("document.querySelector('.book-cover-front [data-cover-number]').textContent"),'අංක 028');
assert.ok(await evalJS("!/(JA28|PANSIYA PANAS|JĀTAKA ·)/.test(document.querySelector('.book-cover-front').textContent)"));
assert.ok(await evalJS("document.querySelector('#library').getBoundingClientRect().top>=document.querySelector('.hero').getBoundingClientRect().bottom"));
assert.ok(await evalJS("document.documentElement.scrollWidth<=document.documentElement.clientWidth+1"));
// Computed foreground/background contrast, including the actual inherited
// variables and transparent descendants. Cover gradient checked against both ends.
async function auditContrast(){
 const rows=await evalJS(`(()=>{
  const colors=c=>{const m=c.match(/[0-9.]+/g);return m?m.map(Number):null;};
  const lum=c=>c.slice(0,3).map(v=>{v/=255;return v<=.04045?v/12.92:((v+.055)/1.055)**2.4;}).reduce((a,v,i)=>a+v*[.2126,.7152,.0722][i],0);
  const ratio=(a,b)=>{let x=lum(a),y=lum(b);return (Math.max(x,y)+.05)/(Math.min(x,y)+.05);};
  const isVisible=e=>e.getClientRects().length&&getComputedStyle(e).visibility!=='hidden';
  const bg=e=>{for(let n=e;n;n=n.parentElement){const st=getComputedStyle(n),c=colors(st.backgroundColor);if(st.backgroundImage.includes('gradient')&&n.matches('.cosmos-host'))return [...st.backgroundImage.matchAll(/rgb[(]([0-9, ]+)[)]/g)].map(m=>colors(m[1]));if(st.backgroundImage.includes('gradient')&&n.matches('#rail .tray button')){if(!c||((c[3]??1)!==1))return null;const grain=[Math.round(c[0]*.95+215*.05),Math.round(c[1]*.95+177*.05),Math.round(c[2]*.95+123*.05)];return [c,grain];}if(st.backgroundImage.includes('gradient'))return st.backgroundImage.includes('rgb(138, 59, 44)')?[[138,59,44],[100,36,28]]:null;if(c&&((c[3]??1)===1))return [c];}return null;};
  return [...document.querySelectorAll('.mast a,.mast button,.mast small,#rail button small,#totals,#rail button,#rail output,.hero p,.hero h1,.hero h2,.hero small,.hero strong,.hero .stamp,.hero button,.hero a,.hero summary,.hero select,.hero .sky-legend li,.hero .cosmos-hover,.hero .wordmark,.hero .manuscript-rule,.hero .quiet,.hero .cosmos-map-label')]
   .filter(e=>e instanceof HTMLElement&&isVisible(e)&&e.textContent.trim()&&!e.matches('.hero-book-cover'))
   .map(e=>{let c=colors(getComputedStyle(e).color),b=bg(e);return {label:e.textContent.trim().slice(0,70),class:e.className,foreground:getComputedStyle(e).color,background:b,ratio:b?Math.min(...b.map(x=>ratio(c,x))):null};});
 })()`);
 assert.ok(rows.length>=18,'too few visible hero text surfaces');
 for(const r of rows){assert.notEqual(r.ratio,null,JSON.stringify(r));assert.ok(r.ratio>=4.5,JSON.stringify(r));}
 return {count:rows.length,min:Math.min(...rows.map(r=>r.ratio))};
}
const contrast={};
async function auditModes(width){
 for(const theme of ['light','dark']){
  if(await evalJS("document.documentElement.dataset.color")!==theme)await evalJS("document.querySelector('#mode').click()");
  await evalJS("document.querySelector('.cosmos-footer').open=true;document.querySelector('.sky-list').open=true");
  await evalJS('document.fonts.ready.then(()=>true)');
  await wait("document.querySelector('.hero-book-cover')?.getBoundingClientRect().width>100");
  const layout=await evalJS(`(()=>{
   const q=s=>document.querySelector(s), box=e=>e.getBoundingClientRect();
   const en=document.documentElement.lang==='en', h=q('#hero-title').textContent;
   const cover=box(q('.hero-book-cover')), rail=box(q('.tray'));
   const header=[...document.querySelectorAll('.mast a,.mast button,.mast nav,.mast .options,#totals')];
   const cut=header.filter(e=>box(e).left<-.5||box(e).right>document.documentElement.clientWidth+.5||e.scrollWidth>e.clientWidth+1&&e.clientWidth>0).map(e=>e.outerHTML.slice(0,90));
   const cards=[...q('.tray').children].map(box).filter(r=>r.right>rail.left+1&&r.left<rail.right-1);
   return {cut,h,en,single:Math.max(...[...q('.mast').children].map(e=>box(e).top))<Math.min(...[...q('.mast').children].map(e=>box(e).bottom)),
    art:Math.abs(cover.width/cover.height-3/4)<.03&&q('.hero-book-cover').querySelectorAll('.liyawela').length===4&&!getComputedStyle(q('.hero-book-cover')).backgroundImage.includes('kamba.webp'),
    caption:box(q('.hero-cover-note')).top>=cover.bottom-1,
    clean:!/LESCBE|SADDA POTHA/i.test(document.body.textContent)&&!/[a-f0-9]{64}/i.test(q('#featured').textContent),
    shelf:cards.length>0&&cards.every(r=>r.left>=rail.left-1&&r.right<=rail.right+1)};
  })()`);
  assert.deepEqual(layout.cut,[]);
  assert.equal(layout.h,layout.en?'PANSIYA PANAS JĀTAKA · JA28':'පන්සිය පනස් ජාතක පොත · අංක 028');
  assert.ok(layout.clean&&layout.art&&layout.caption&&layout.shelf&&(width<1200||layout.single),JSON.stringify(layout));
  const visibleBoxes=await evalJS(`[...document.querySelectorAll('.cosmos-map-label,.sky-label')].filter(e=>e.getBoundingClientRect().width&&getComputedStyle(e).visibility==='visible').map(e=>e.getBoundingClientRect().toJSON())`);
  assert.ok(visibleBoxes.length<=6,JSON.stringify(visibleBoxes));
  assert.ok(visibleBoxes.every((b,i)=>visibleBoxes.slice(i+1).every(t=>t.right<=b.left||t.left>=b.right||t.top>=b.bottom||t.bottom<=b.top)),JSON.stringify(visibleBoxes));
  contrast[width+'-'+theme+'-'+(layout.en?'en':'si')]=await auditContrast();
  assert.ok(await evalJS("document.documentElement.scrollWidth<=document.documentElement.clientWidth+1"));
  assert.equal(await evalJS("document.querySelectorAll('.cosmos-toolbar').length"),1);
  assert.deepEqual(await evalJS("[...document.querySelectorAll('.cosmos-toolbar button')].map(b=>b.dataset.cosmosMode??(b.hasAttribute('data-universe-control')?'universe':null))"),['3d','2d','universe']);
  assert.deepEqual(await evalJS("[...document.querySelectorAll('.cosmos-footer .sky-controls button')].map(b=>b.dataset.skyControl)"),['stories','characters','virtues','zoom']);
  assert.ok(await evalJS("[...document.querySelectorAll('.cosmos-toolbar button')].every(e=>e.getBoundingClientRect().right<=document.querySelector('.astrolabe').getBoundingClientRect().right+1)"));
  await evalJS("document.querySelector('.cosmos-footer').open=false");
 }
 if(await evalJS("document.documentElement.dataset.color")!=='light')await evalJS("document.querySelector('#mode').click()");
}
assert.equal(await evalJS("document.querySelector('[data-thread-panel]').open"),false);
await auditModes(1440);
assert.equal(await evalJS("getComputedStyle(document.querySelector('.featured-info')).backgroundColor"),'rgb(42, 24, 18)');
assert.equal(await evalJS("getComputedStyle(document.querySelector('.hero .manuscript')).backgroundColor"),'rgb(42, 24, 18)');
assert.ok(await evalJS("!document.querySelector('.cosmos-footer').open"));
async function auditProjectedLabels(lang,width,zoom=false){
 await evalJS('document.fonts.ready.then(()=>true)');
 await wait("Number(document.querySelector('.cosmos-host')?.dataset.visibleLabels)>=5");
 const result=await evalJS(`(async()=>{const storyData=(await(await fetch('./stories.json')).json()).stories;
 const host=document.querySelector('.cosmos-host'),bounds=host.getBoundingClientRect(), featured=document.querySelector('.hero-book-cover').dataset.featuredStory,lang=${JSON.stringify(lang)};
 const visible=[...host.querySelectorAll('.cosmos-map-label')].filter(e=>getComputedStyle(e).visibility==='visible');
 const labels=visible.map(e=>{const r=e.getBoundingClientRect();return {id:e.dataset.labelId,kind:e.dataset.labelKind,text:e.textContent,title:e.title,border:getComputedStyle(e).borderTopWidth,active:e.classList.contains('active'),x:r.x,y:r.y,right:r.right,bottom:r.bottom};});
 const active=labels.find(p=>p.active),exact=labels.every(p=>p.kind==='story'?p.title===(lang==='si'?'අංක '+String(storyData.find(s=>s.id===p.id).sinhalaNumber).padStart(3,'0'):p.id.toUpperCase())+' · '+storyData.find(s=>s.id===p.id).title[lang]:storyData.flatMap(s=>s.themes).some(t=>t.id===p.id&&t[lang]===p.text));
 return {compact:labels.every(p=>p.border==='0px'&&p.text===(${JSON.stringify(zoom)}?p.title:p.title.split(' · ')[0])),count:labels.length,storyCount:labels.filter(p=>p.kind==='story').length,virtues:labels.filter(p=>p.kind==='virtue').length,active:active?.id,featured,exact,within:labels.every(p=>p.x>=bounds.x&&p.y>=bounds.y&&p.right<=bounds.right&&p.bottom<=bounds.bottom),overlap:labels.some((p,i)=>labels.slice(i+1).some(q=>p.x<q.right&&p.right>q.x&&p.y<q.bottom&&p.bottom>q.y))};})()`);
 assert.ok(result.compact&&result.count<=(zoom?9:6)&&result.count>=5,JSON.stringify(result));assert.ok(result.storyCount>=5,JSON.stringify(result));assert.equal(result.active,result.featured);assert.ok(result.exact,JSON.stringify(result));assert.ok(result.within,JSON.stringify(result));assert.ok(!result.overlap,JSON.stringify(result));assert.ok(result.virtues>=1,JSON.stringify(result));
 const contrast=await auditContrast();
 return {...result,width,lang,contrast};
}
const projectedLabels=[];
const required=process.env.JATAKA_ALLOW_WEBGL_FALLBACK!=='1';
if(required){
 await wait("document.querySelector('.cosmos-host')?.dataset.engine==='webgl'");
 projectedLabels.push(await auditProjectedLabels('si',1440));
 await evalJS("document.querySelector('#lang').click()");
 projectedLabels.push(await auditProjectedLabels('en',1440));
 await auditModes(1440);
 await evalJS("document.querySelector('[data-sky-control=zoom]').click()");
 await wait("document.querySelector('.cosmos-host')?.dataset.engine==='webgl'");
 projectedLabels.push({...await auditProjectedLabels('en',1440,true),zoom:true});
 await evalJS("document.querySelector('[data-sky-control=zoom]').click()");
 await evalJS("document.querySelector('#lang').click()");
 await wait("document.querySelector('.cosmos-host')?.dataset.engine==='webgl'");
 const audited=await(await fetch(new URL('verification_report.json',origin))).json();
 assert.equal(await evalJS("Number(document.querySelector('.cosmos-host').dataset.starCount)"),audited.verified_stories);
 assert.equal(await evalJS("Number(document.querySelector('.cosmos-host').dataset.catalogueCount)"),550);
 assert.equal(await evalJS("Number(document.querySelector('.cosmos-host').dataset.queuedCount)"),550-audited.verified_stories);
 await evalJS("const slider=document.querySelector('#rail input');slider.value=2;slider.dispatchEvent(new Event('input'));document.querySelector('#rail [aria-current=true]').click()");
 assert.ok(await evalJS("document.querySelector('#volume[open]').innerText.includes('පෝලිමේ')&&!document.querySelector('#volume .primary')"));
 await evalJS("document.querySelector('#volume').close()");
 // With reduced motion, the live camera and initial constellation are stationary.
 // Project an actual front-facing story star to real CSS pixel coordinates, then
 // send native pointer events; assert that the reader opens that exact story.
 const point=await evalJS(`(async()=>{const THREE=await import('./vendor/three/three.module.min.js'), {storyPositions}=await import('./hero-constellation.mjs'), stories=(await(await fetch('./stories.json')).json()).stories;
 const c=document.querySelector('.cosmos-canvas'),r=c.getBoundingClientRect(),camera=new THREE.PerspectiveCamera(39,r.width/r.height,.1,40);camera.position.z=r.width/r.height<1?11.5:9.5;camera.updateMatrixWorld();
 const rot=new THREE.Euler(-.65,-1.55,-.04),pts=storyPositions(stories).map(p=>({id:p.story.id,v:new THREE.Vector3(p.x,p.y,p.z).applyEuler(rot)})).sort((a,b)=>b.v.z-a.v.z);
 for(const p of pts){const v=p.v.clone().project(camera), x=r.left+(v.x+1)*r.width/2,y=r.top+(1-v.y)*r.height/2;if(x>r.left+10&&x<r.right-10&&y>r.top+10&&y<r.bottom-45&&document.elementFromPoint(x,y)===c)return {id:p.id,number:stories.find(s=>s.id===p.id).sinhalaNumber,x,y};}throw Error('No visible star');})()`);
 await command('Input.dispatchMouseEvent',{type:'mouseMoved',x:point.x,y:point.y});
 await wait("document.querySelector('.cosmos-hover')?.textContent.startsWith("+JSON.stringify('අංක '+String(point.number).padStart(3,'0'))+")");
 assert.ok(await evalJS("document.querySelector('.cosmos-hover').textContent.includes('කතාව අරින්න')"));
 await command('Input.dispatchMouseEvent',{type:'mousePressed',x:point.x,y:point.y,button:'left',clickCount:1});
 await command('Input.dispatchMouseEvent',{type:'mouseReleased',x:point.x,y:point.y,button:'left',clickCount:1});
 await wait("location.search.includes("+JSON.stringify('story='+point.id)+")");
}
await command('Page.navigate',{url:new URL('?cosmos=2d',origin).href});
await wait("document.querySelector('.sky-wheel')&&!document.querySelector('.sky-wheel').hasAttribute('hidden')");
await evalJS("document.querySelector('[data-sky-control=characters]').click()");
assert.equal(await evalJS("document.querySelectorAll('.sky-node.character').length"),0);
await evalJS("document.querySelector('[data-sky-control=characters]').click()");
assert.ok(await evalJS("document.querySelectorAll('.sky-node.character').length>0"));
await evalJS("document.querySelector('.sky-node.character').focus()");
await command('Input.dispatchKeyEvent',{type:'keyDown',key:'Enter',code:'Enter',windowsVirtualKeyCode:13});
await command('Input.dispatchKeyEvent',{type:'keyUp',key:'Enter',code:'Enter',windowsVirtualKeyCode:13});
await wait("document.querySelector('.sky-node.character[aria-pressed=true]')");
assert.ok(await evalJS("document.querySelector('.sky-node.character[aria-pressed=true]')"));
await evalJS("document.querySelector('[data-hero-nav=next]').click()");
await wait("document.querySelector('.hero-book-cover')?.dataset.featuredStory&&document.querySelector('.hero-book-cover').dataset.featuredStory!=='ja28'");
const nextStory=await evalJS("document.querySelector('.hero-book-cover').dataset.featuredStory");
assert.notEqual(nextStory,'ja28');
assert.ok(await evalJS("document.querySelector('.book-cover-front [data-cover-number]').textContent.startsWith('අංක ')"));
assert.ok(await evalJS("document.querySelector('.hero-preview-nav small').textContent===document.querySelector('.book-cover-front [data-cover-number]').textContent+' / 550'"));assert.ok(await evalJS("!location.search.includes('story=')"));
await evalJS("document.querySelector('[data-hero-nav=prev]').click()");
await wait("document.querySelector('.hero-book-cover')?.dataset.featuredStory==='ja28'");
assert.equal(await evalJS("document.querySelector('.hero-book-cover').dataset.featuredStory"),'ja28');
// On the homepage the cover opens the miniature reader, never navigates.
await evalJS("document.querySelector('.living-book-host').focus()");
await command('Input.dispatchKeyEvent',{type:'keyDown',key:'Enter',code:'Enter',windowsVirtualKeyCode:13});
await command('Input.dispatchKeyEvent',{type:'keyUp',key:'Enter',code:'Enter',windowsVirtualKeyCode:13});
await wait("Number(document.querySelector('.living-book-host').dataset.page)>0");
assert.ok(await evalJS("!location.search.includes('story=')&&document.querySelector('#reader').hidden"));
async function auditNativeHeroCover(width){
 // Mount the actual same StPageFlip engine as the full reader, then perform
 // a real corner gesture using native CDP input, no synthetic DOM click.
 if(Number(await evalJS("document.querySelector('.living-book-host').dataset.page"))>0){
  await evalJS("document.querySelector('[data-hero-flip=prev]').click()");
  await wait("document.querySelector('.living-book-host').dataset.page==='0'");
 }
 await command('Emulation.setEmulatedMedia',{features:[{name:'prefers-reduced-motion',value:'no-preference'}]});
 await wait("document.querySelector('.living-book-host[data-engine=stpageflip]')?.dataset.page==='0'");
 await evalJS("document.querySelector('.living-book-host').scrollIntoView({block:'center',behavior:'instant'})");
 // StPageFlip settles the centered closed cover after switching from its
 // reduced-motion static layout. Use the final physical coordinates, not
 // the pre-layout corner (which may move by a whole page width).
 const readCorner=()=>evalJS("(()=>{const h=document.querySelector('.living-book-host'),c=h.querySelector('.living-corner-control'),p=h.querySelector('.hero-book-cover'),r=c.getBoundingClientRect(),b=p.getBoundingClientRect(),a=h.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2;return {x,y,width:b.width,hit:!c.hidden&&document.elementFromPoint(x,y)===c,centered:Math.abs((a.left+a.right-b.left-b.right)/2)<4,aligned:Math.abs(r.right-b.right)<3&&Math.abs(r.bottom-b.bottom)<3};})()");
 let corner=null,stable=0;
 for(let i=0;i<30;i++){
  const next=await readCorner();
  stable=next.hit&&next.centered&&next.aligned&&corner&&Math.abs(next.x-corner.x)<1&&Math.abs(next.y-corner.y)<1?stable+1:0;
  corner=next;if(stable>=3)break;await new Promise(r=>setTimeout(r,100));
 }
 assert.ok(stable>=3&&corner.hit&&corner.centered&&corner.aligned,'Cover corner never settled: '+JSON.stringify(corner));
 const left=Math.max(2,corner.x-corner.width*1.15);
 if(width===390){
  await command('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x:corner.x,y:corner.y}]});
  for(let i=1;i<=8;i++){await command('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:[{x:corner.x+(left-corner.x)*i/8,y:corner.y-12*i/8}]});await new Promise(r=>setTimeout(r,35));}
  await command('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});
 }else{
  await command('Input.dispatchMouseEvent',{type:'mouseMoved',x:corner.x,y:corner.y});
  await command('Input.dispatchMouseEvent',{type:'mousePressed',x:corner.x,y:corner.y,button:'left',buttons:1,clickCount:1});
  for(let i=1;i<=8;i++){await command('Input.dispatchMouseEvent',{type:'mouseMoved',x:corner.x+(left-corner.x)*i/8,y:corner.y-20*i/8,buttons:1,button:'none'});await new Promise(r=>setTimeout(r,30));}
  await command('Input.dispatchMouseEvent',{type:'mouseReleased',x:left,y:corner.y-20,button:'left',clickCount:1});
 }
 try{await wait("document.querySelector('.living-book-host').dataset.cornerGesture==='accepted'");}catch(error){const state=await evalJS("(()=>{const h=document.querySelector('.living-book-host'),c=h.querySelector('.living-corner-control');return {dataset:{...h.dataset},rect:c?.getBoundingClientRect().toJSON(),hidden:c?.hidden}})()");throw Error(error.message+' '+JSON.stringify({corner,state}));}
 await wait("Number(document.querySelector('.living-book-host').dataset.page)>0");
 const turnMode=await evalJS("document.querySelector('.living-book-host').dataset.cornerTurn");
 assert.ok(['animated','engine-fallback'].includes(turnMode),'Expected real StPageFlip turn, got '+turnMode);
 console.log('Native cover gesture '+width+'px: '+turnMode);
 assert.ok(await evalJS("!location.search.includes('story=')&&document.querySelector('#reader').hidden"));
 await command('Emulation.setEmulatedMedia',{features:[{name:'prefers-reduced-motion',value:'reduce'}]});
 await wait("document.querySelector('.living-book-host[data-engine=static]')");
}
await auditNativeHeroCover(1440);
// The 1440px illustrated opening spread must fit the actual modern summary
// and the exact, separately labelled canonical stanza, not merely a cover.
const spread=await evalJS(`(async()=>{const h=document.querySelector('.living-book-host'),r=h.querySelector('.physical-text[data-preview-spread="bilingual"]'),story=(await(await fetch('./stories.json')).json()).stories.find(s=>s.id==='ja28');return {page:h.dataset.page,summary:!!r?.querySelector('.hero-preview-text')?.textContent.trim(),verse:r?.querySelector('.hero-preview-verse')?.textContent,expected:story.verse.text,lang:r?.querySelector('.hero-preview-verse')?.lang,contained:r? r.scrollHeight<=r.clientHeight+2:false};})()`);
assert.ok(spread.summary&&spread.verse===spread.expected&&spread.lang==='pi-Latn'&&spread.contained,JSON.stringify(spread));
await evalJS("document.querySelector('[data-hero-full-book]').click()");
await wait("location.search.includes('story=ja28')&&!document.querySelector('#reader').hidden");
if(required){
 await command('Emulation.setDeviceMetricsOverride',{width:390,height:844,deviceScaleFactor:1,mobile:true});
 await command('Page.navigate',{url:new URL('?lang=en',origin).href});
 await wait("document.querySelector('.cosmos-host')?.dataset.engine==='webgl'");
 projectedLabels.push(await auditProjectedLabels('en',390));
 await auditModes(390);
 await evalJS("document.querySelector('#lang').click()");
 projectedLabels.push(await auditProjectedLabels('si',390));
 await auditModes(390);
 assert.ok(await evalJS("[...document.querySelectorAll('#rail button[data-volume],.book-cover-front,.card [data-cover-title]')].every(e=>/[඀-෿]/.test(e.textContent)&&!/JA[0-9]+/.test(e.textContent))"));
 assert.ok(await evalJS("document.documentElement.scrollWidth<=document.documentElement.clientWidth+1"));
}
await command('Page.navigate',{url:new URL('?cosmos=2d&lang=en',origin).href});
await command('Emulation.setDeviceMetricsOverride',{width:390,height:844,deviceScaleFactor:1,mobile:true});
await wait("document.querySelectorAll('.card').length>1&&document.querySelector('.hero-book-cover')?.getBoundingClientRect().width>100");
await auditNativeHeroCover(390);
await evalJS("document.querySelector('[data-hero-flip=prev]').click()");
await wait("document.querySelector('.living-book-host').dataset.page==='0'");
assert.ok(await evalJS("document.documentElement.scrollWidth<=document.documentElement.clientWidth+1"));
assert.ok(await evalJS("document.querySelector('.astrolabe').getBoundingClientRect().top>=document.querySelector('.manuscript').getBoundingClientRect().bottom"));
assert.ok(await evalJS("document.querySelector('[data-hero-nav=next]').textContent.includes('Next book')"));
assert.equal(await evalJS("document.querySelector('.book-cover-front [data-cover-heading]').textContent"),'THE JĀTAKA TALES');
assert.ok(await evalJS("/^JA[0-9]+$/.test(document.querySelector('.book-cover-front [data-cover-number]').textContent)"));
await auditModes(390);
await evalJS("document.querySelector('.cosmos-footer').open=true;document.querySelector('[data-cosmos-picker]').value='ja1';document.querySelector('[data-cosmos-open]').click()");
await wait("location.search.includes('story=ja1')");
assert.ok(await evalJS("document.documentElement.scrollWidth<=document.documentElement.clientWidth+1"));
// Traditional thread selection works in native WebGL and the same accessible 2D timeline.
await command('Emulation.setDeviceMetricsOverride',{width:1440,height:900,deviceScaleFactor:1,mobile:false});
await command('Page.navigate',{url:new URL('?lang=si',origin).href});
await wait("document.querySelector('[data-thread-select]')");
if(required)await wait("document.querySelector('.cosmos-host')?.dataset.engine==='webgl'");
await evalJS("document.querySelector('[data-thread-panel]').open=true;const e=document.querySelector('[data-thread-select]');e.value='ananda';e.dispatchEvent(new Event('change'))");
await wait("document.querySelector('[data-thread-panel]').dataset.threadActive==='ja6'");
assert.ok(await evalJS("new Set([...document.querySelectorAll('[data-figure]')].map(e=>e.offsetTop)).size===1"));
if(required){
 await wait("document.querySelector('.cosmos-host')?.dataset.threadActive==='ja6'");
 assert.equal(await evalJS("Number(document.querySelector('.cosmos-host').dataset.threadLinks)"),10);
}
assert.equal(await evalJS("document.querySelector('[data-thread-paragraph]').dataset.threadParagraph"),'23');
assert.ok(await evalJS("document.querySelector('[data-thread-evidence]').textContent.includes('සාම්ප්‍රදායික අටුවා සමෝධානය')"));
await evalJS("document.querySelector('[data-thread-next]').click()");
assert.equal(await evalJS("document.querySelector('[data-thread-panel]').dataset.threadActive"),'ja9');
await evalJS("document.querySelector('#lang').click()");
assert.equal(await evalJS("document.querySelector('[data-thread-panel]').dataset.threadActive"),'ja9');
assert.ok(await evalJS("document.querySelector('[data-thread-evidence]').textContent.includes('Traditional Commentary Appearance')"));
await command('Emulation.setDeviceMetricsOverride',{width:390,height:844,deviceScaleFactor:1,mobile:true});
await evalJS(`document.querySelector('[data-cosmos-mode="2d"]').click()`);
await wait("document.querySelector('.sky-wheel')&&!document.querySelector('.sky-wheel').hasAttribute('hidden')");
await evalJS("document.querySelector('[data-thread-next]').click()");
assert.equal(await evalJS("document.querySelector('[data-thread-panel]').dataset.threadActive"),'ja12');
assert.equal(await evalJS("document.querySelector('[data-thread-reader]').dataset.threadReader"),'summary');
assert.ok(await evalJS("document.documentElement.scrollWidth<=document.documentElement.clientWidth+1"));
await evalJS(`document.querySelector('[data-thread-step="8"]').click()`);
assert.equal(await evalJS("document.querySelector('[data-thread-panel]').dataset.threadActive"),'ja28');
assert.equal(await evalJS("document.querySelector('[data-thread-reader]').dataset.threadReader"),'scene');
await evalJS("document.querySelector('[data-thread-reader]').click()");
await wait("document.querySelector('#puskola-book')?.dataset.scene==='identification'");
console.log('Traditional thread: scoped exact stops, native 3D golden thread, bilingual state, 2D timeline and exact JA28 identification scene');
const injection=await command('Page.addScriptToEvaluateOnNewDocument',{source:"(()=>{globalThis.__heroSmokeWebGLDisabled=true;const c=HTMLCanvasElement.prototype.getContext;HTMLCanvasElement.prototype.getContext=function(n,...a){if(n==='webgl'||n==='webgl2'||n==='experimental-webgl')return null;return c.call(this,n,...a);};})();"});
await command('Page.navigate',{url:new URL('?test=fallback',origin).href});await wait("globalThis.__heroSmokeWebGLDisabled===true");await wait("document.querySelector('.sky-wheel')&&!document.querySelector('.sky-wheel').hasAttribute('hidden')");
assert.ok(await evalJS("document.querySelector('[data-cosmos-mode=\\'2d\\']').getAttribute('aria-pressed')==='true'"));
await command('Page.removeScriptToEvaluateOnNewDocument',{identifier:injection.identifier});
console.log(JSON.stringify({desktop:1440,mobile:390,actualWebGLStarClick:required,forcedFallback:true,coverOpen:true,bookCarousel:true,defaultNight:true,keyboardMap:true,noHorizontalOverflow:true,verifiedStoryPicker:true,characterFilter:true,contrast,projectedLabels}));
assert.deepEqual(errors,[]);
socket.close();
