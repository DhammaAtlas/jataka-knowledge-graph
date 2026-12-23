// Native CDP acceptance for the dedicated library and Saṃsāra universe.
import assert from 'node:assert/strict';
import {writeFile} from 'node:fs/promises';
const base=process.env.JATAKA_URL??'http://127.0.0.1:4198/';
const debug=process.env.JATAKA_CDP??'http://127.0.0.1:4199/';
const stories=(await(await fetch(new URL('stories.json',base))).json()).stories;
const registry=await(await fetch(new URL('samsara-threads.json',base))).json();
const tab=(await(await fetch(new URL('json',debug))).json()).find(t=>t.type==='page');
const ws=new WebSocket(tab.webSocketDebuggerUrl);await new Promise(r=>ws.addEventListener('open',r,{once:true}));let seq=0;
const cmd=(method,params={})=>new Promise((res,rej)=>{let id=++seq;const cb=e=>{const m=JSON.parse(e.data);if(m.id!==id)return;ws.removeEventListener('message',cb);m.error?rej(Error(m.error.message)):res(m.result);};ws.addEventListener('message',cb);ws.send(JSON.stringify({id,method,params}));});
const ev=async expression=>{const r=await cmd('Runtime.evaluate',{expression,returnByValue:true});if(r.exceptionDetails)throw Error(r.exceptionDetails.exception?.description??r.exceptionDetails.text);return r.result.value;};
async function wait(p){for(let i=0;i<120;i++){try{if(await ev(p))return;}catch(e){if(!/Execution context was destroyed|Cannot find context with specified id|Inspected target navigated|Cannot read properties of null \(reading 'lang'\)|Cannot access 'document'/.test(e.message))throw e;console.warn('Navigation transient: '+e.message);}await new Promise(r=>setTimeout(r,100));}throw Error('Timeout: '+p);}
const errors=[];ws.addEventListener('message',e=>{const m=JSON.parse(e.data);if(m.method==='Runtime.exceptionThrown')errors.push(m.params.exceptionDetails.text);});
await cmd('Runtime.enable');await cmd('Page.enable');const results=[];
const contrast=async(selector)=>ev(`(()=>{const colors=s=>s.match(/[0-9.]+/g)?.map(Number),lum=a=>a.slice(0,3).map(x=>x/255).map(x=>x<=.04045?x/12.92:((x+.055)/1.055)**2.4).reduce((a,x,i)=>a+x*[.2126,.7152,.0722][i],0);return [...document.querySelectorAll(${JSON.stringify(selector)})].filter(x=>x.getClientRects().length&&x.textContent.trim()&&!x.disabled).map(x=>{let b;for(let n=x;n;n=n.parentElement){let c=colors(getComputedStyle(n).backgroundColor);if(c&&(c[3]??1)===1){b=c;break;}}const c=colors(getComputedStyle(x).color);return {text:x.textContent.slice(0,25),ratio:b&&c?(Math.max(lum(b),lum(c))+.05)/(Math.min(lum(b),lum(c))+.05):null};});})()`);
const shot=async name=>{if(!process.env.JATAKA_SCREENSHOTS)return;const p=await cmd('Page.captureScreenshot',{format:'png',captureBeyondViewport:false});await writeFile(process.env.JATAKA_SCREENSHOTS+'/'+name+'.png',Buffer.from(p.data,'base64'));};
try{
 for(const width of [1440,390])for(const lang of ['si','en']){
  await cmd('Emulation.setDeviceMetricsOverride',{width,height:844,deviceScaleFactor:1,mobile:width===390});
  await cmd('Emulation.setEmulatedMedia',{features:[{name:'prefers-reduced-motion',value:'reduce'}]});
  await cmd('Page.navigate',{url:new URL('?lang='+lang+'#library',base).href});
  await wait(`document.documentElement?.lang==='${lang}'&&document.querySelectorAll('.heritage-shelf li[data-catalogue-number]').length===50&&document.querySelector('[data-universe-control]')`);
  assert.equal(await ev("document.querySelectorAll('[data-parami]').length"),11);
  assert.deepEqual(await ev("[...document.querySelectorAll('[data-parami]')].map(x=>x.dataset.parami)"),['','dana','sila','nekkhamma','panna','viriya','khanti','sacca','adhitthana','metta','upekkha']);
  for(const mode of ['light','dark']){
   await ev(`if(document.documentElement.dataset.color!=='${mode}')document.querySelector('#mode').click()`);
   const rows=await contrast("#heritage-catalogue .parami-filter button,#heritage-catalogue .shelf-controls button,.heritage-shelf .indexed-label,.heritage-shelf .queue-label,.heritage-shelf [data-cover-title],.heritage-shelf [data-cover-number]");
   assert.ok(rows.length>80&&rows.every(x=>x.ratio>=4.5),JSON.stringify(rows.filter(x=>!(x.ratio>=4.5))));
   const physical=await ev(`(()=>{const cards=[...document.querySelectorAll('#rail .tray button,.heritage-shelf[data-layout="shelf"] .shelf-cover-identity')];return cards.map(x=>{const r=x.getBoundingClientRect(),status=x.querySelector('.volume-status,.indexed-label,.queue-label');return{w:r.width,h:r.height,statusBackground:getComputedStyle(status).backgroundColor,hasStatus:!!status.textContent.trim(),contentFits:x.scrollHeight<=x.clientHeight+2,textFits:[...x.querySelectorAll('.volume-title,[data-cover-title]')].every(t=>t.scrollWidth<=t.clientWidth+2),text:x.textContent.trim().slice(0,40)}})})()`);
   assert.ok(physical.length>=50&&physical.every(x=>x.w>=110&&x.w<=126&&x.h>=159&&x.h>x.w&&x.hasStatus&&x.contentFits&&x.textFits&&x.statusBackground==='rgba(0, 0, 0, 0)'),JSON.stringify(physical.filter(x=>!(x.w>=110&&x.w<=126&&x.h>=159&&x.h>x.w&&x.hasStatus&&x.contentFits&&x.textFits&&x.statusBackground==='rgba(0, 0, 0, 0)'))));
   const railContrast=await contrast('#rail .tray .volume-number,#rail .tray .volume-title,#rail .tray .volume-status');
   assert.ok(railContrast.length>10&&railContrast.every(x=>x.ratio>=4.5),JSON.stringify(railContrast.filter(x=>!(x.ratio>=4.5))));
   assert.ok(await ev("document.querySelector('.heritage-shelf .shelf-ready .shelf-cover-identity').tagName==='A'&&document.querySelector('.heritage-shelf .shelf-pending .shelf-cover-identity').tagName==='BUTTON'&&!document.querySelector('.heritage-shelf .shelf-pending a[href*=story]')"));
   assert.ok(await ev('document.documentElement.scrollWidth<=document.documentElement.clientWidth+1'));
   if(mode==='dark'&&lang==='si'){await ev("document.querySelector('#library').scrollIntoView({block:'start',behavior:'instant'})");await shot('Jataka-Run3-Library-'+width);}
   await ev("document.querySelector('[data-parami=dana]').click()");
   assert.deepEqual(await ev("[...document.querySelectorAll('.heritage-shelf li[data-catalogue-number]')].map(x=>Number(x.dataset.catalogueNumber))"),[541]);
   assert.equal(await ev("document.querySelectorAll('.parami-receipt').length"),1);
   const a=stories.find(x=>x.id==='ja547');
   assert.deepEqual(await ev("[...document.querySelector('.parami-receipt').querySelectorAll('a')].map(a=>a.href)"),[a.sources.find(x=>x.kind==='pali').url,a.sources.find(x=>x.kind==='commentary').url]);
   await ev("document.querySelector('[data-parami=sila]').click()");
   assert.ok(await ev("document.querySelector('.library-empty')&&!document.querySelector('.heritage-shelf li[data-catalogue-number]')"));
   await ev("(()=>{document.querySelector('[data-parami=\"\"]').click();const s=document.querySelector('.shelf-controls input');s.value='550';s.dispatchEvent(new Event('change'));})()");
   assert.equal(await ev("document.querySelector('.heritage-shelf li:last-child').dataset.catalogueNumber"),'550');
   assert.equal(await ev("document.querySelector('.heritage-shelf li:last-child').dataset.status"),'queued');
   assert.ok(await ev("!document.querySelector('.heritage-shelf li:last-child a[href*=story]')"));
   await ev("document.querySelector('[data-library-view=list]').click();");
   assert.equal(await ev("document.querySelector('.heritage-shelf').dataset.layout"),'list');
   await ev("(()=>{const s=document.querySelector('#query');s.value='550';s.dispatchEvent(new Event('input'))})()");
   assert.equal(await ev("document.querySelectorAll('.heritage-shelf li[data-catalogue-number]').length"),1);
   assert.equal(await ev("document.querySelector('.heritage-shelf [data-cover-number]').textContent"),lang==='si'?'අංක 550':'Catalogue 550');
   await ev("(()=>{const s=document.querySelector('#query');s.value='';s.dispatchEvent(new Event('input'));document.querySelector('[data-library-view=shelf]').click();document.querySelector('[data-universe-control]').click();})()");
   await wait("document.documentElement.dataset.view==='universe'&&document.querySelector('.cosmos-host')?.dataset.catalogueCount==='550'");
   assert.equal(await ev("document.querySelector('.cosmos-host').dataset.queuedCount"),'520');
   await ev("(()=>{const s=document.querySelector('[data-thread-select]');s.value='ananda';s.dispatchEvent(new Event('change'));})()");
   await wait("document.querySelector('.cosmos-host').dataset.threadLinks==='10'");
   assert.equal(await ev("document.querySelector('[data-thread-panel]').dataset.threadActive"),'ja6');
   const source=stories.find(x=>x.id==='ja6');
   for(const kind of ['commentary','pali','sinhala_catalog'])assert.equal(await ev(`document.querySelector('[data-thread-source=${kind}]').href`),source.sources.find(x=>x.kind===kind).url);
   assert.equal(await ev("document.querySelector('[data-thread-verse]').textContent"),source.verse.text);
   assert.equal(await ev("Number(document.querySelector('[data-thread-paragraph]').dataset.threadParagraph)"),registry.threads.find(x=>x.id==='ananda').stops[0].paragraph);
   await ev("document.querySelector('[data-thread-next]').click()");
   await wait("document.querySelector('.cosmos-host').dataset.threadActive==='ja9'");
   assert.ok(await ev("document.documentElement.scrollWidth<=document.documentElement.clientWidth+1"));
   const r2=await contrast("#astrolabe .cosmos-toolbar button,#astrolabe .thread-controls button,#astrolabe .thread-controls select,#astrolabe .thread-evidence strong,#astrolabe .thread-evidence a,#astrolabe .thread-timeline button");
   assert.ok(r2.length>10&&r2.every(x=>x.ratio>=4.5),JSON.stringify(r2.filter(x=>!(x.ratio>=4.5))));
   if(mode==='dark'&&lang==='si'){await ev("document.querySelector('#astrolabe').scrollIntoView({block:'start',behavior:'instant'})");await shot('Jataka-Run3-Universe-'+width);}
   await ev("document.querySelector('[data-cosmos-mode=\"2d\"]').click()");
   await wait("document.querySelectorAll('.universe-map [data-universe-slot]').length===550");
   assert.equal(await ev("document.querySelector('.universe-thread-path').dataset.threadLinks"),'10');
   assert.equal(await ev("document.querySelector('.universe-map').dataset.threadActive"),'ja9');
   if(width===1440&&lang==='si'&&mode==='dark'){
    await ev("document.querySelector('[data-thread-play]').click()");
    await wait("document.querySelector('.universe-map').dataset.threadActive==='ja12'");
    await ev("document.querySelector('[data-thread-play]').click()");
    assert.equal(await ev("document.querySelector('[data-thread-play]').getAttribute('aria-pressed')"),'false');
   }
   assert.equal(await ev("document.querySelector('[data-universe-catalogue]').options.length"),550);
   await ev("(()=>{const s=document.querySelector('[data-universe-catalogue]');s.value='550';document.querySelector('[data-universe-catalogue-open]').click()})()");
   await wait("document.querySelector('#volume').open");
   assert.ok(await ev("!document.querySelector('#volume a[href*=story]')"));
   await ev("document.querySelector('#volume button').click();document.querySelector('[data-universe-control]').click();");
   await wait("document.documentElement.dataset.view==='cosmos'");
   await ev("document.querySelector('[data-cosmos-mode=\"3d\"]').click();document.querySelector('.views a[href=\"#library\"]').click()");
   results.push({width,lang,mode,uprightBooks:physical.length,railContrast:Math.min(...railContrast.map(x=>x.ratio)),libraryContrast:Math.min(...rows.map(x=>x.ratio)),universeContrast:Math.min(...r2.map(x=>x.ratio)),exactCatalogue:550,queued:520,verifiedThreadEdges:10,receiptLinks:true,overflow:false});
  }
 }
 assert.deepEqual(errors,[],'Native runtime exceptions');
 console.log(JSON.stringify({results,errors}));
}finally{ws.close();}
