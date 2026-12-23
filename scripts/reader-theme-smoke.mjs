// Real Chromium/CDP: reader theme tokens are measured rather than assumed.
import assert from 'node:assert/strict';
const base=process.env.JATAKA_URL??'http://127.0.0.1:4198/';
const debug=process.env.JATAKA_CDP??'http://127.0.0.1:4199/';
const tab=(await(await fetch(new URL('json',debug))).json()).find(t=>t.type==='page');
const ws=new WebSocket(tab.webSocketDebuggerUrl);await new Promise(r=>ws.addEventListener('open',r,{once:true}));
let id=0;
const cmd=(method,params={})=>new Promise((resolve,reject)=>{const n=++id,listener=e=>{const m=JSON.parse(e.data);if(m.id!==n)return;ws.removeEventListener('message',listener);m.error?reject(Error(m.error.message)):resolve(m.result);};ws.addEventListener('message',listener);ws.send(JSON.stringify({id:n,method,params}));});
const ev=async expression=>{const r=await cmd('Runtime.evaluate',{expression,returnByValue:true});if(r.exceptionDetails)throw Error(r.exceptionDetails.exception?.description??r.exceptionDetails.text);return r.result.value;};
async function wait(predicate){for(let i=0;i<80;i++){if(await ev(predicate))return;await new Promise(r=>setTimeout(r,150));}throw Error('Timed out: '+predicate);}
await cmd('Emulation.setEmulatedMedia',{features:[{name:'prefers-reduced-motion',value:'no-preference'}]});
const results=[];
try {
for(const width of [1440,390]){
 await cmd('Emulation.setDeviceMetricsOverride',{width,height:844,deviceScaleFactor:1,mobile:width===390});
 await cmd('Page.navigate',{url:new URL('?story=ja28&lang=en#reader',base).href});
 await wait("document.querySelector('#puskola-book .physical-book-host[data-engine=stpageflip]')");
 await ev("if(document.querySelector('#puskola-book').dataset.paper==='night')document.querySelectorAll('#puskola-book .puskola-controls button')[1].click()");
 await cmd('Input.dispatchMouseEvent',{type:'mouseMoved',x:0,y:0});
 for(const mode of ['light','dark']){
  await ev(`if(document.documentElement.dataset.color!==${JSON.stringify(mode)})document.querySelector('#mode').click()`);
  await wait(`document.documentElement.dataset.color===${JSON.stringify(mode)}`);
  const audit=await ev(`(()=>{
   const number=s=>s.match(/[0-9.]+/g).map(Number).slice(0,3);
   const lum=rgb=>rgb.map(v=>v/255).map(v=>v<=.04045?v/12.92:((v+.055)/1.055)**2.4).reduce((a,v,i)=>a+v*[.2126,.7152,.0722][i],0);
   const contrast=(a,b)=>(Math.max(lum(a),lum(b))+.05)/(Math.min(lum(a),lum(b))+.05);
   const root=document.querySelector('#reader'),stage=root.querySelector('.physical-book-stage'),footer=root.querySelector('.puskola-footer');
   const controlSelector='.reader-navigation a,.reader-navigation button,.section-title button,.puskola-controls button,.puskola-controls select,.puskola-controls input,.puskola-footer button';
   let controls=[...root.querySelectorAll(controlSelector)].map(el=>{const style=getComputedStyle(el);return {disabled:el.disabled===true,bg:style.backgroundColor,fg:style.color,border:style.borderTopColor,opacity:Number(style.opacity),ratio:contrast(number(style.backgroundColor),number(style.color))}});
   const surfaces=[...root.querySelectorAll('.reader-navigation,.puskola-controls,.puskola-footer')].map(el=>{const style=getComputedStyle(el);return {bg:style.backgroundColor,fg:style.color,ratio:contrast(number(style.backgroundColor),number(style.color))}});
   return {controls,surfaces,center:Math.abs(stage.getBoundingClientRect().left-(document.documentElement.clientWidth-stage.getBoundingClientRect().right)),stageHeight:stage.getBoundingClientRect().height,footerBottom:footer.getBoundingClientRect().bottom,heroHidden:getComputedStyle(document.querySelector('.hero')).display==='none',overflow:document.documentElement.scrollWidth>document.documentElement.clientWidth+1,pages:[...root.querySelectorAll('.physical-text')].map(p=>{const old=p.style.display;p.style.display='block';const ok=p.scrollHeight<=p.clientHeight+2&&getComputedStyle(p).overflowY==='hidden';p.style.display=old;return ok;})};
  })()`);
  const bg=mode==='light'?'rgb(255, 253, 248)':'rgb(42, 33, 26)',ink=mode==='light'?'rgb(35, 26, 20)':'rgb(245, 236, 216)',border=mode==='light'?'rgb(198, 139, 60)':'rgb(184, 138, 68)',surface=mode==='light'?'rgb(250, 246, 238)':'rgb(36, 28, 22)';
  assert.ok(audit.controls.length>=10);
  for(const c of audit.controls){assert.equal(c.bg,bg);assert.equal(c.fg,ink);assert.equal(c.border,border);assert.ok(c.ratio>=4.5);assert.equal(c.opacity,c.disabled?.45:1);}
  for(const c of audit.surfaces){assert.equal(c.bg,surface);assert.equal(c.fg,ink);assert.ok(c.ratio>=4.5);}
  assert.equal(audit.heroHidden,true);assert.equal(audit.overflow,false);assert.ok(audit.center<3);
  assert.ok(audit.pages.length>0&&audit.pages.every(Boolean));
  if(width===1440){assert.ok(audit.stageHeight<=Math.min(844*.72,640));assert.ok(audit.footerBottom<=844+3,'Book controls below viewport: '+audit.footerBottom);}
  results.push({width,mode,controls:audit.controls.length,minContrast:Math.min(...audit.controls.filter(c=>!c.disabled).map(c=>c.ratio)),stageHeight:audit.stageHeight,footerBottom:audit.footerBottom});
 }
}
await ev("document.querySelector('[data-reader-back]').click()");
assert.ok(await ev("document.querySelector('#reader').hidden&&getComputedStyle(document.querySelector('.hero')).display!=='none'"));

// The proofreading modal is part of the real focused reader and must also
// meet AA in both themes, not just the pre-existing navigation.
const correctionResults=[];
for(const width of [1440,390]){
 await cmd('Emulation.setDeviceMetricsOverride',{width,height:844,deviceScaleFactor:1,mobile:width===390});
 await cmd('Page.navigate',{url:new URL('?story=ja28&lang='+ (width===390?'si':'en')+'#reader',base).href});
 await wait("document.querySelector('#puskola-book .physical-book-host[data-engine=stpageflip]')");
 await ev("if(document.querySelector('#puskola-book').dataset.paper==='night')document.querySelectorAll('#puskola-book .puskola-controls button')[1].click()");
 await ev("(()=>{const toc=document.querySelector('#puskola-book select');toc.value='0';toc.dispatchEvent(new Event('change'));document.querySelector('.puskola-source-panel').open=true})()");
 for(const mode of ['light','dark']){
  await ev(`if(document.documentElement.dataset.color!==${JSON.stringify(mode)})document.querySelector('#mode').click()`);
  await wait(`document.documentElement.dataset.color===${JSON.stringify(mode)}`);
  await wait("document.querySelector('.puskola-proof-alert .puskola-verify-line[data-line-ref=\"137:21\"]')");
  const selector='.puskola-proof-alert .puskola-verify-line[data-line-ref="137:21"]';
  await ev('document.querySelector('+JSON.stringify(selector)+').click()');
  await wait("document.querySelector('.puskola-correction-dialog[open]')");
  const audit=await ev(`(()=>{
   const number=s=>s.match(/[0-9.]+/g).map(Number).slice(0,3);
   const lum=rgb=>rgb.map(v=>v/255).map(v=>v<=.04045?v/12.92:((v+.055)/1.055)**2.4).reduce((a,v,i)=>a+v*[.2126,.7152,.0722][i],0);
   const contrast=(a,b)=>(Math.max(lum(a),lum(b))+.05)/(Math.min(lum(a),lum(b))+.05);
   const dialog=document.querySelector('.puskola-correction-dialog'),r=dialog.getBoundingClientRect();
   const selector='.puskola-verify-line,.puskola-correction-close,.puskola-correction-submit,.puskola-correction-dialog textarea,.puskola-correction-dialog';
   const ratios=[...document.querySelectorAll(selector)].map(el=>{const c=getComputedStyle(el);return contrast(number(c.backgroundColor),number(c.color))});
   return {ratios,contained:r.left>=0&&r.right<=innerWidth&&r.top>=0&&r.bottom<=innerHeight+1,overflow:dialog.scrollWidth>dialog.clientWidth+1,documentOverflow:document.documentElement.scrollWidth>document.documentElement.clientWidth+1};
  })()`);
  assert.ok(audit.ratios.length>=6&&audit.ratios.every(x=>x>=4.5),'Proofreading contrast: '+JSON.stringify(audit));
  assert.equal(audit.contained,true);assert.equal(audit.overflow,false);assert.equal(audit.documentOverflow,false);
  correctionResults.push({width,mode,minContrast:Math.min(...audit.ratios)});
  await ev("document.querySelector('.puskola-correction-close').click()");
  await wait("!document.querySelector('.puskola-correction-dialog')");
  assert.equal(await ev("document.activeElement.dataset.lineRef"),'137:21');
 }
}

console.log(JSON.stringify({results,correctionResults,backRestoresHero:true}));
}finally{ws.close();}
