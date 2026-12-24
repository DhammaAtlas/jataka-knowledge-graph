// Native browser test against exactly the built static site; no draft link is opened.
import assert from 'node:assert/strict';
const origin=process.env.JATAKA_URL??'http://127.0.0.1:4198/';
const debug=process.env.JATAKA_CDP??'http://127.0.0.1:4199/';
const tabs=await(await fetch(new URL('json',debug))).json();
const socket=new WebSocket(tabs.find(t=>t.type==='page').webSocketDebuggerUrl);
await new Promise(r=>socket.addEventListener('open',r,{once:true}));let seq=0;
function cmd(method,params={}){return new Promise((resolve,reject)=>{const id=++seq;const listen=e=>{const p=JSON.parse(e.data);if(p.id!==id)return;socket.removeEventListener('message',listen);p.error?reject(Error(p.error.message)):resolve(p.result);};socket.addEventListener('message',listen);socket.send(JSON.stringify({id,method,params}));});}
const ev=async expression=>{const r=await cmd('Runtime.evaluate',{expression,returnByValue:true,awaitPromise:true});if(r.exceptionDetails)throw Error(JSON.stringify(r.exceptionDetails));return r.result.value;};
async function wait(expr){for(let i=0;i<100;i++){try{if(await ev(expr))return;}catch(err){if(!/Execution context was destroyed|Cannot find context with specified id|Cannot find default execution context/i.test(err.message))throw err;}await new Promise(r=>setTimeout(r,120));}throw Error('Timeout: '+expr);}
let navigation=0;
async function navigateFresh(path,ready){
 // Page.navigate resolves when navigation starts, not when the old DOM is
 // replaced. A same-URL reload can satisfy reader selectors from the PREVIOUS
 // dark/light case. Require a different document and exact navigation URL.
 const previous=await ev('performance.timeOrigin'),url=new URL(path,origin);
 url.searchParams.set('_scholar_smoke',String(++navigation));
 await cmd('Page.navigate',{url:url.href});
 await wait(`performance.timeOrigin!==${JSON.stringify(previous)}&&location.href===${JSON.stringify(url.href)}&&document.readyState==='complete'&&(${ready})`);
}
const errors=[];socket.addEventListener('message',e=>{const {method,params}=JSON.parse(e.data);if(method==='Runtime.exceptionThrown'||(method==='Runtime.consoleAPICalled'&&params.type==='error'))errors.push(params);});
await cmd('Page.enable');await cmd('Runtime.enable');await cmd('Emulation.setEmulatedMedia',{features:[{name:'prefers-reduced-motion',value:'reduce'}]});
const b=await(await fetch(new URL('books/ja28.json',origin))).json();
const rowRefs=['137:21','137:23','137:37','138:13'],sceneRefs=['frame','frame','care','contest'];
const rects=['35 404 1395 41','35 492 1395 39','35 1145 1395 43','15 779 1405 51'];
const results=[];
for(const width of [1440,390])for(const lang of ['si','en'])for(const mode of ['dark','light']){
 await cmd('Emulation.setDeviceMetricsOverride',{width,height:900,deviceScaleFactor:1,mobile:width===390});
 const path='?story=ja28&lang='+lang+'&cosmos=2d#reader';
 await navigateFresh(path,"document.querySelector('[data-scholar-launch]')");
 await ev(`localStorage.setItem('jc:color',${JSON.stringify(mode)});localStorage.setItem('jc:ja28:paper','day');localStorage.setItem('jc:ja28:page','-1');localStorage.setItem('jc:ja28:leaf','0')`);
 assert.equal(await ev("localStorage.getItem('jc:color')"),mode);
 await navigateFresh(path,`document.documentElement.dataset.color===${JSON.stringify(mode)}&&document.documentElement.lang===${JSON.stringify(lang)}&&document.querySelector('[data-scholar-launch]')&&document.querySelector('#puskola-book .physical-book-host[data-engine=static]')`);
 assert.equal(await ev("document.documentElement.dataset.color"),mode);
 await ev("document.querySelector('[data-scholar-launch]').click()");
 await wait("document.querySelector('[data-scholar-desk]')&&document.querySelector('[data-scholar-facsimile]')?.naturalWidth>0");
 assert.equal(await ev("document.querySelector('[data-scholar-desk] h3').textContent"),lang==='si'?'පර්යේෂණ මේසය':'Scholar desk');
 assert.equal(await ev("document.querySelectorAll('[data-scholar-lane]').length"),3);
 const audit=await ev(`(()=>{const r=document.querySelector('[data-scholar-desk]'),l=r.querySelector('.scholar-layout'); const boxes=[...l.children].map(x=>x.getBoundingClientRect());return {columns:getComputedStyle(l).gridTemplateColumns.split(' ').length,overflow:document.documentElement.scrollWidth>document.documentElement.clientWidth+1,within:boxes.every(x=>x.left>=-1&&x.right<=document.documentElement.clientWidth+1),hidden:getComputedStyle(document.querySelector('#puskola-book .physical-book-host')).display==='none',count:r.querySelectorAll('[data-pali-ref]').length};})()`);
 assert.equal(audit.columns,width===390?1:3);assert.ok(audit.within&&!audit.overflow&&audit.hidden&&audit.count===6,JSON.stringify(audit));
 // Compare actual computed foreground/background pairs. All text-bearing
 // controls and links must remain readable; intentional scan surface scrolling
 // is local and never increases the document width.
 const contrast=await ev(`(()=>{const rgb=s=>s.match(/[0-9.]+/g)?.map(Number),L=a=>a.slice(0,3).map(v=>{v/=255;return v<=.04045?v/12.92:((v+.055)/1.055)**2.4}).reduce((n,v,i)=>n+v*[.2126,.7152,.0722][i],0);const result=[];for(const x of document.querySelectorAll('[data-scholar-desk] :is(button,select,textarea,a,h3,h4,h5,p,small,label,code,figcaption,summary)')){if(!x.getClientRects().length||getComputedStyle(x).visibility==='hidden')continue;let a=rgb(getComputedStyle(x).color),bg;for(let k=x;k;k=k.parentElement){let c=rgb(getComputedStyle(k).backgroundColor);if(c&&(c[3]??1)===1){bg=c;break}};result.push({text:x.textContent.trim().slice(0,50),ratio:bg&&a?(Math.max(L(a),L(bg))+.05)/(Math.min(L(a),L(bg))+.05):null})}return result;})()`);
 assert.ok(contrast.length>25);for(const r of contrast)assert.ok(r.ratio>=4.5,JSON.stringify(r));
 for(const [i,ref]of rowRefs.entries()){
  await ev(`(()=>{const x=document.querySelector('[data-scholar-lines]');x.value=${JSON.stringify(ref)};x.dispatchEvent(new Event('change'));})()`);
  await wait(`document.querySelector('[data-scholar-selected]')?.dataset.scholarSelected===${JSON.stringify(ref)}&&document.querySelector('[data-scholar-facsimile]')?.naturalWidth>0`);
  assert.equal(await ev("document.querySelector('[data-scholar-scenes]').value"),sceneRefs[i]);
  assert.equal(await ev("document.querySelector('[data-scholar-crop]').getAttribute('viewBox')"),rects[i]);
  assert.equal(await ev("document.querySelector('[data-scholar-marker]').dataset.scholarMarker"),ref);
  const [page,line]=ref.split(':').map(Number),row=b.proofreading.reviewed_lines.find(x=>x.pdf_page===page&&x.ocr_line===line),fac=b.source_si.facsimiles.find(x=>x.pdf_page===page);
  assert.equal(await ev("document.querySelector('[data-scholar-current]').textContent"),row.reading);
  assert.equal(await ev("document.querySelector('[data-scholar-facsimile]').getAttribute('src')"),'./'+fac.path);
  assert.equal(await ev("document.querySelector('[data-scholar-proposal]').value"),row.reading);
  await ev("document.querySelector('.scholar-zoom [data-zoom=\"3\"]').click()");
  assert.equal(await ev("document.querySelector('[data-scholar-viewport]').dataset.zoom"),'3');
  assert.ok(await ev("document.querySelector('[data-scholar-viewport]').scrollWidth>document.querySelector('[data-scholar-viewport]').clientWidth&&document.documentElement.scrollWidth<=document.documentElement.clientWidth+1"));
  await ev("document.querySelector('.scholar-zoom [data-zoom=\"1\"]').click()");
  await ev("(()=>{const a=document.querySelector('[data-scholar-proposal]');a.value+=' †';a.dispatchEvent(new Event('input'));const n=document.querySelector('[data-scholar-note]');n.value='Review only';n.dispatchEvent(new Event('input'));})()");
  const draft=new URL(await ev("document.querySelector('[data-scholar-draft]').href"));
  assert.equal(draft.pathname,'/DhammaAtlas/jataka-knowledge-graph/issues/new');
  const data=JSON.parse(draft.searchParams.get('body').split('\x60\x60\x60json\n')[1].split('\n\x60\x60\x60')[0]);
  assert.equal(data.line_ref,ref);assert.equal(data.source_sha256,b.source_si.pdf_sha256);assert.equal(data.facsimile_sha256,fac.sha256);assert.equal(data.proposed_sinhala,row.reading+' †');
  assert.equal(await ev("location.pathname"),new URL(origin).pathname);
  await ev("document.querySelector('[data-scholar-reset]').click()");
 }
 await ev("(()=>{const x=document.querySelector('[data-scholar-scenes]');x.value='teaching';x.dispatchEvent(new Event('change'));})()");
 assert.equal(await ev("document.querySelectorAll('[data-english-paragraph]').length"),2);
 assert.ok(await ev("!document.querySelector('[data-scholar-draft]')"));
 // Explicit deep link is preserved by switching UI language and source text
 // remains exact. This does not alter the physical reader's stored page.
 await ev("(()=>{const x=document.querySelector('[data-scholar-lines]');x.value='138:13';x.dispatchEvent(new Event('change'));})()");
 const switched=lang==='si'?'en':'si';
 await ev("document.querySelector('#lang').click()");
 await wait(`document.documentElement.lang===${JSON.stringify(switched)}&&document.querySelector('[data-scholar-desk] h3')?.textContent===${JSON.stringify(switched==='si'?'පර්යේෂණ මේසය':'Scholar desk')}&&document.querySelector('[data-scholar-selected]')?.dataset.scholarSelected==='138:13'`);
 assert.equal(await ev("new URL(location.href).searchParams.get('proof')"),'138:13');
 await ev("document.querySelector('[data-scholar-close]').click()");
 await wait("!document.querySelector('[data-scholar-desk]')&&document.querySelector('#puskola-book .physical-book-host')?.dataset.engine==='static'");
 assert.ok(await ev("!new URL(location.href).searchParams.has('desk')&&getComputedStyle(document.querySelector('#puskola-book .physical-book-host')).display!=='none'"));
 const result={width,lang,mode,lines:4,sourceCrops:4,minContrast:Math.min(...contrast.map(r=>r.ratio)),draftOnly:true,overflow:false};
 results.push(result);console.log('Scholar case passed: '+JSON.stringify(result));
}
await navigateFresh('?story=ja7&lang=si&desk=scholar&cosmos=2d#reader',"document.querySelector('#reader .summary-book')");
assert.ok(await ev("!document.querySelector('[data-scholar-launch]')&&!document.querySelector('[data-scholar-desk]')"));
assert.ok(await ev("document.querySelector('[data-family-book-gate=excerpt]')&&!document.querySelector('#puskola-book')"));
await ev("document.querySelector('[data-full-book-opt-in]').click()");await wait("document.querySelector('#puskola-book[data-reader-edition=ja7-modern-translation]')");assert.ok(await ev("!document.querySelector('[data-scholar-launch]')&&!document.querySelector('[data-scholar-desk]')"));
await navigateFresh('?story=ja1&lang=si&desk=scholar&cosmos=2d#reader',"document.querySelector('#puskola-book[data-reader-edition=ja1-modern-translation]')");
assert.ok(await ev("!document.querySelector('[data-scholar-launch]')&&!document.querySelector('[data-scholar-desk]')"));
await navigateFresh('?story=ja4&lang=si&desk=scholar&cosmos=2d#reader',"document.querySelector('#puskola-book[data-reader-edition=ja4-modern-translation]')");
assert.ok(await ev("!document.querySelector('[data-scholar-launch]')&&!document.querySelector('[data-scholar-desk]')"));
await navigateFresh('?story=ja5&lang=si&desk=scholar&cosmos=2d#reader',"document.querySelector('#puskola-book[data-reader-edition=ja5-modern-translation]')");
assert.ok(await ev("!document.querySelector('[data-scholar-launch]')&&!document.querySelector('[data-scholar-desk]')"));
await navigateFresh('?story=ja6&lang=si&desk=scholar&cosmos=2d#reader',"document.querySelector('#puskola-book[data-reader-edition=ja6-modern-translation]')");
assert.ok(await ev("!document.querySelector('[data-scholar-launch]')&&!document.querySelector('[data-scholar-desk]')"));
assert.deepEqual(errors,[]);
console.log('Scholar desk verification: '+JSON.stringify(results));socket.close();
