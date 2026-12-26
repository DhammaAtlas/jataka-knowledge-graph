// Browser-level regression for source-separated per-story lazy loading.
// Counts actual CDP network requests, even when the browser cache is disabled.
// This loader-specific path intentionally uses reduced motion (static book engine);
// the existing separate native StPageFlip browser suites are unchanged.
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
const base=process.env.JATAKA_URL??'http://127.0.0.1:4198/';
const debug=process.env.JATAKA_CDP??'http://127.0.0.1:4199/';
const expected={
 ja17:"5b923a2bbd60651063481dc9cc092ef563101e5098f96f929a9aa3ff92e08565",
 ja16:"5ba46ed82142ebbf96e4bd296f061eae63b91aa56a76b57ec42e352c30df0fba",
 ja15:"a41cbe9b451c96106b70b7795f1763bfeb648a3a44a7ea46d06d87c5f63c4587",
 ja14:"44aa38bc5259fb305c34ef53668078e476a33c0170b008b4c8737f075af8cf5d",
 ja13:"54d71e34781c1236425b0ad9b402f58f6bfe792fa5e0f0030d778c3a091e09e6",
 ja9:"5072b709368a4756645741a1b796d97714b6f52ddd346044770c71b47a879f5e",
 ja10:"3b64eb9d0107bb13bdca5897580f59df2e7607ce25ea646aa1e4f0d9e9157b1f",
 ja11:"1470fa605fc300aa7fe8a89ebbe93d0d97282a1194f3a4e1815fa9bd875ebbe5",
 ja12:"90ecdc8ed9b0bf87f136f3b89866084c25a235e83ba4b8bd2c652198287c94fb",
 ja8:"07a6cbd35505055e89be469977b5d120937d246c4c873dbac9fbe09decf80d71",
 ja7:"7efd01aa75e128e2181b4a06f65e4838af6a877c22cb48fa08ffb2bc09f08662",
 ja6:"44b329df7f9024ca1ef49db9c02c0b4f47d9cea0cca606be180141349cba8001",
 ja5:"a9c1f214516566309d188851f4d2eff09ff9f911c762883bb8786e30b69b443a",
 ja4:'a6ce57a65c32fceca6bf528b0d37011d98fdbbde61b260ec7500094a36dd256d',
 ja1:'46465fd9ec68f5cc1d922d8aa6fcc0523cf31ffff90c981f7ea51e2a9f867dd2',
 ja3:'5077d629bbe76b0289174756c7b384c672701e7383f5a133424ec850654e3dd5',
 ja28:'b4194e09436b83c6aed1cd4a4bb5d20320f57bf7af865c0c1f6181ec71b08c36'
};
const hash=x=>createHash('sha256').update(x).digest('hex');
for(const [id,sha] of Object.entries(expected)){
 const [canonical,legacy]=await Promise.all(['data/books/','books/'].map(async path=>{const r=await fetch(new URL(path+id+'.json',base));assert.ok(r.ok,'missing reader route '+path+id);return Buffer.from(await r.arrayBuffer())}));
 assert.equal(hash(canonical),sha,'canonical pinned payload changed');assert.equal(hash(legacy),sha,'legacy alias must be byte identical');assert.deepEqual(canonical,legacy);
}
const appendixBytes=Buffer.from(await(await fetch(new URL('data/cross-references/ja462.json',base))).arrayBuffer());
assert.equal(hash(appendixBytes),'0802e58adccdae51ed90fddf04e96c51bb53817ba17e5749b386595cc8e5592b');
const appendixData=JSON.parse(appendixBytes);assert.equal(appendixData.source_id,'ja462');assert.equal(appendixData.linked_from,'ja8');assert.equal(appendixData.paragraphs.length,23);
const tabs=await(await fetch(new URL('json',debug))).json(),tab=tabs.find(t=>t.type==='page');assert.ok(tab);
const socket=new WebSocket(tab.webSocketDebuggerUrl);await new Promise(r=>socket.addEventListener('open',r,{once:true}));
let seq=0;const pending=new Map(),network=[],appendixNetwork=[],errors=[];
socket.addEventListener('message',e=>{const p=JSON.parse(e.data);if(p.id){const req=pending.get(p.id);pending.delete(p.id);if(req)p.error?req.reject(Error(p.error.message)):req.resolve(p.result);}else if(p.method==='Network.requestWillBeSent'){
 const path=new URL(p.params.request.url).pathname;
 const m=/\/(data\/)?books\/(ja[0-9]+)\.json$/.exec(path);
 if(m)network.push({path,id:m[2],canonical:Boolean(m[1]),requestId:p.params.requestId});
 if(path.endsWith('/data/cross-references/ja462.json'))appendixNetwork.push(path);
}else if(p.method==='Runtime.exceptionThrown')errors.push(p.params.exceptionDetails.exception?.description??p.params.exceptionDetails.text);
});
const c=(method,params={})=>new Promise((resolve,reject)=>{const id=++seq;pending.set(id,{resolve,reject});socket.send(JSON.stringify({id,method,params}));});
const ev=async expression=>{const r=await c('Runtime.evaluate',{expression,returnByValue:true,awaitPromise:true});if(r.exceptionDetails)throw Error(r.exceptionDetails.exception?.description??r.exceptionDetails.text);return r.result.value;};
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
async function wait(expression,attempts=150){for(let i=0;i<attempts;i++){if(await ev('Boolean('+expression+')'))return;await sleep(150);}throw Error('Timeout: '+expression+' | '+JSON.stringify(await ev('(()=>({url:location.href,lang:document.documentElement.lang,readerHidden:document.querySelector("#reader")?.hidden,mount:document.querySelector(".book-mount")?.dataset,engine:document.querySelector("#puskola-book .physical-book-host")?.dataset.engine}))()')));}
const q=JSON.stringify;
async function click(selector){
 await wait('document.querySelector('+q(selector)+')');
 const d=await c('DOM.getDocument'),n=await c('DOM.querySelector',{nodeId:d.root.nodeId,selector});assert.ok(n.nodeId);
 await c('DOM.scrollIntoViewIfNeeded',{nodeId:n.nodeId});
 let box;
 for(let i=0;i<20;i++){box=await ev('(()=>{const e=document.querySelector('+q(selector)+'),r=e.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2;return{x,y,ok:r.width>0&&r.height>0&&e.contains(document.elementFromPoint(x,y))}})()');if(box.ok)break;await sleep(100);}
 assert.ok(box?.ok,'visible click target '+selector);
 for(const [type,buttons] of [['mouseMoved',0],['mousePressed',1],['mouseReleased',0]])await c('Input.dispatchMouseEvent',{type,x:box.x,y:box.y,buttons,...(type==='mouseMoved'?{}:{button:'left',clickCount:1})});
}
async function home(width){
 await c('Emulation.setDeviceMetricsOverride',{width,height:844,deviceScaleFactor:1,mobile:width===390});
 const old=await ev('performance.timeOrigin');
 await c('Page.navigate',{url:new URL('?lang=en&_bookLoaderProof='+width,base).href});
 await wait(`document.readyState==='complete'&&performance.timeOrigin!==${old}&&innerWidth===${width}&&document.querySelector('#reader').hidden&&document.querySelector('#cards a[href*="story=ja3"]')`);
 await sleep(450);
}
async function choose(id,full){
 await click('#cards a[href*="story='+id+'#reader"],#cards a[href*="story='+id+'&"]');
 await wait('new URL(location.href).searchParams.get("story")==='+q(id)+'&&!document.querySelector("#reader").hidden&&'+(full?'document.querySelector(".book-mount[data-book-load-state=ready][data-book-story='+id+']")&&document.querySelector("#puskola-book .physical-book-host[data-engine=static]")':'document.querySelector("#reader .summary-book")'));
}
async function close(){await click('[data-reader-back="true"]');await wait('document.querySelector("#reader").hidden&&!new URL(location.href).searchParams.has("story")');}
const results=[];
try{
 await c('Runtime.enable');await c('Page.enable');await c('Network.enable');await c('Network.setCacheDisabled',{cacheDisabled:true});await c('Page.bringToFront');await c('Emulation.setEmulatedMedia',{features:[{name:'prefers-reduced-motion',value:'reduce'}]});
 for(const width of [1440,390]){
   const start=network.length,appendixStart=appendixNetwork.length;await home(width);assert.equal(network.length,start,'home eagerly fetched a reader payload');assert.equal(appendixNetwork.length,appendixStart,'home eagerly fetched linked narrative');
   await choose('ja3',true);await wait('document.querySelector("#puskola-book [data-edition-disclosure]").textContent.includes("1928")');
   assert.deepEqual(network.slice(start).map(x=>[x.id,x.canonical]),[['ja3',true]],'only the selected canonical reader may load');
   await click('[data-reader-lang="true"]');await wait('document.documentElement.lang==="si"&&document.querySelector("#puskola-book .physical-book-host")');
   await sleep(150);assert.equal(network.length,start+1,'language swap fetched an already loaded book again');
   await close();await choose('ja18',false);await sleep(150);assert.equal(network.length,start+1,'summary-only story fetched full book or unrelated file');
   await close();await choose('ja3',true);assert.equal(network.length,start+1,'reopening cached story fetched it again');
   await close();await choose('ja28',true);await wait('document.querySelector("#puskola-book .physical-book-host[data-engine=static]")');
   assert.deepEqual(network.slice(start).map(x=>[x.id,x.canonical]),[['ja3',true],['ja28',true]]);
   await click('[data-reader-lang="true"]');await wait('document.documentElement.lang==="en"&&document.querySelector("#puskola-book .physical-book-host")');await sleep(150);
   assert.equal(network.length,start+2,'JA28 language switch fetched redundant book payload');
   await close();await choose('ja1',true);await wait('document.querySelector("#puskola-book[data-reader-edition=ja1-modern-translation]")');
   assert.deepEqual(network.slice(start).map(x=>[x.id,x.canonical]),[['ja3',true],['ja28',true],['ja1',true]]);
   await click('[data-reader-lang="true"]');await wait('document.documentElement.lang==="si"&&document.querySelector("#puskola-book[data-reader-edition=ja1-modern-translation]")');await sleep(150);assert.equal(network.length,start+3);
   await close();await choose('ja4',true);await wait('document.querySelector("#puskola-book[data-reader-edition=ja4-modern-translation]")');
   assert.deepEqual(network.slice(start).map(x=>[x.id,x.canonical]),[['ja3',true],['ja28',true],['ja1',true],['ja4',true]]);
   await click('[data-reader-lang="true"]');await wait('document.documentElement.lang==="en"&&document.querySelector("#puskola-book[data-reader-edition=ja4-modern-translation]")');await sleep(150);assert.equal(network.length,start+4);
   await close();await choose('ja5',true);await wait('document.querySelector("#puskola-book[data-reader-edition=ja5-modern-translation]")');
   assert.deepEqual(network.slice(start).map(x=>[x.id,x.canonical]),[['ja3',true],['ja28',true],['ja1',true],['ja4',true],['ja5',true]]);
   await click('[data-reader-lang="true"]');await wait('document.documentElement.lang==="si"&&document.querySelector("#puskola-book[data-reader-edition=ja5-modern-translation]")');await sleep(150);assert.equal(network.length,start+5);
   await close();await choose('ja6',true);await wait('document.querySelector("#puskola-book[data-reader-edition=ja6-modern-translation]")');
   assert.deepEqual(network.slice(start).map(x=>[x.id,x.canonical]),[['ja3',true],['ja28',true],['ja1',true],['ja4',true],['ja5',true],['ja6',true]]);
   await click('[data-reader-lang="true"]');await wait('document.documentElement.lang==="en"&&document.querySelector("#puskola-book[data-reader-edition=ja6-modern-translation]")');await sleep(150);assert.equal(network.length,start+6);
   // Full JA7 is opt-in. Existing family excerpt and summary are independent:
   // opening the story and toggling the longer editorial summary fetch nothing.
   await close();await choose('ja7',false);await wait("document.querySelector('[data-family-book-gate=excerpt]')&&document.querySelector('#family-content-note')&&!document.querySelector('#puskola-book')");
   assert.equal(network.length,start+6);
   await click('[aria-controls=family-story-text]');await wait("document.querySelector('#family-story-text').dataset.reading==='full'");
   assert.equal(network.length,start+6);assert.ok(await ev("!document.querySelector('#puskola-book')"));
   await click('[data-full-book-opt-in]');await wait("document.querySelector('[data-family-book-gate=open]')&&document.querySelector('[data-reader-edition=ja7-modern-translation]')&&document.querySelector('.book-mount').dataset.bookLoadState==='ready'");
   assert.deepEqual(network.slice(start+6).map(x=>[x.id,x.canonical]),[['ja7',true]]);
   await click('[data-reader-lang=true]');await wait("document.documentElement.lang==='si'&&document.querySelector('[data-reader-edition=ja7-modern-translation]')");assert.equal(network.length,start+7);
   await click('[data-full-book-opt-in]');await wait("document.querySelector('[data-family-book-gate=excerpt]')&&document.querySelector('#family-story-text').dataset.reading==='excerpt'&&document.querySelector('#reader .summary-book')&&!document.querySelector('#puskola-book')");
   assert.equal(network.length,start+7);
   await close();await choose('ja7',false);await wait("document.querySelector('[data-family-book-gate=excerpt]')&&!document.querySelector('#puskola-book')");assert.equal(network.length,start+7);
   await close();await choose('ja8',true);await wait("document.querySelector('[data-reader-edition=ja8-modern-translation]')&&document.querySelector('[data-linked-narrative=ja462]')");
   assert.deepEqual(network.slice(start+7).map(x=>[x.id,x.canonical]),[['ja8',true]]);
   assert.equal(appendixNetwork.length,appendixStart);assert.ok(await ev("!document.querySelector('[data-linked-narrative=ja462]').open"));
   await click('[data-linked-narrative=ja462] summary');await sleep(100);assert.equal(appendixNetwork.length,appendixStart);
   await click('[data-linked-narrative-open]');await wait("document.querySelector('[data-linked-narrative-state=ready]')&&document.querySelectorAll('[data-linked-paragraph]').length===23");
   assert.equal(appendixNetwork.length,appendixStart+1);
   const checkLinked=async()=>{
     const a=await ev(`(()=>{const q=document.querySelector('[data-linked-narrative=ja462]'),p=[...q.querySelectorAll('[data-linked-paragraph]')],s=getComputedStyle(q),rgb=x=>(x.match(/[0-9.]+/g)||[]).slice(0,3).map(Number),lum=a=>a.map(v=>v/255).map(v=>v<=.04045?v/12.92:((v+.055)/1.055)**2.4).reduce((l,v,i)=>l+v*[.2126,.7152,.0722][i],0),ratio=(a,b)=>(Math.max(lum(a),lum(b))+.05)/(Math.min(lum(a),lum(b))+.05);return {lang:document.documentElement.lang,rows:p.map(x=>x.textContent),ordinals:p.map(x=>Number(x.dataset.linkedParagraph)),source:q.querySelector('a')?.href,readerOverflow:document.documentElement.scrollWidth>innerWidth+1,overflow:q.scrollWidth>q.clientWidth+1,contrast:ratio(rgb(s.color),rgb(s.backgroundColor))}})()`);
     assert.deepEqual(a.ordinals,Array.from({length:23},(_,i)=>i+1));assert.deepEqual(a.rows,appendixData.paragraphs.map(p=>p[a.lang]));assert.equal(a.source,appendixData.source.url);assert.equal(a.readerOverflow,false);assert.equal(a.overflow,false);assert.ok(a.contrast>=4.5,'Linked source needs AA contrast');return a.contrast;
   };
   const linkedContrast=[await checkLinked()];await click('[data-reader-theme=true]');await sleep(100);linkedContrast.push(await checkLinked());
   await click('[data-reader-lang=true]');await wait("document.querySelector('[data-linked-narrative=ja462]').open&&document.querySelectorAll('[data-linked-paragraph]').length===23");
   assert.equal(appendixNetwork.length,appendixStart+1);assert.equal(network.length,start+8);
   assert.ok(await ev("document.querySelector('[data-linked-paragraph]').lang===document.documentElement.lang"));
   linkedContrast.push(await checkLinked());await click('[data-reader-theme=true]');await sleep(100);linkedContrast.push(await checkLinked());
   await close();await choose('ja8',true);await wait("document.querySelector('[data-linked-narrative=ja462]')&&!document.querySelector('[data-linked-narrative=ja462]').open");
   assert.equal(network.length,start+8);assert.equal(appendixNetwork.length,appendixStart+1);
   await close();await choose('ja9',true);await wait("document.querySelector('[data-reader-edition=ja9-modern-translation]')&&!document.querySelector('[data-linked-narrative=ja462]')");assert.deepEqual(network.slice(start+8).map(x=>[x.id,x.canonical]),[['ja9',true]]);
   await click('[data-reader-lang=true]');await wait("document.querySelector('[data-reader-edition=ja9-modern-translation]')");assert.equal(network.length,start+9);
   await close();await choose('ja9',true);assert.equal(network.length,start+9);
   await close();await choose('ja10',true);await wait("document.querySelector('[data-reader-edition=ja10-modern-translation]')&&!document.querySelector('[data-linked-narrative=ja462]')");assert.deepEqual(network.slice(start+9).map(x=>[x.id,x.canonical]),[['ja10',true]]);
   await click('[data-reader-lang=true]');await wait("document.querySelector('[data-reader-edition=ja10-modern-translation]')");assert.equal(network.length,start+10);
   await close();await choose('ja10',true);assert.equal(network.length,start+10);
   await close();await choose('ja11',true);await wait("document.querySelector('[data-reader-edition=ja11-modern-translation]')&&!document.querySelector('[data-linked-narrative=ja462]')");assert.deepEqual(network.slice(start+10).map(x=>[x.id,x.canonical]),[['ja11',true]]);
   await click('[data-reader-lang=true]');await wait("document.querySelector('[data-reader-edition=ja11-modern-translation]')");assert.equal(network.length,start+11);
   await close();await choose('ja11',true);assert.equal(network.length,start+11);
   await close();await choose('ja12',false);await wait("document.querySelector('[data-family-book-gate=excerpt]')&&!document.querySelector('#puskola-book')");assert.equal(network.length,start+11);
   await click('[data-full-book-opt-in]');await wait("document.querySelector('[data-family-book-gate=open]')&&document.querySelector('[data-reader-edition=ja12-modern-translation]')");assert.deepEqual(network.slice(start+11).map(x=>[x.id,x.canonical]),[['ja12',true]]);
   await click('[data-reader-lang=true]');await wait("document.querySelector('[data-reader-edition=ja12-modern-translation]')");assert.equal(network.length,start+12);
   await close();await choose('ja12',false);await wait("document.querySelector('[data-family-book-gate=excerpt]')&&!document.querySelector('#puskola-book')");assert.equal(network.length,start+12);

   await close();await choose('ja13',false);await wait("document.querySelector('[data-family-book-gate=excerpt]')&&!document.querySelector('#puskola-book')");assert.equal(network.length,start+12);
   await click('[data-full-book-opt-in]');await wait("document.querySelector('[data-family-book-gate=open]')&&document.querySelector('[data-reader-edition=ja13-modern-translation]')");assert.deepEqual(network.slice(start+12).map(x=>[x.id,x.canonical]),[['ja13',true]]);
   await click('[data-reader-lang=true]');await wait("document.querySelector('[data-reader-edition=ja13-modern-translation]')");assert.equal(network.length,start+13);
   await close();await choose('ja13',false);await wait("document.querySelector('[data-family-book-gate=excerpt]')&&!document.querySelector('#puskola-book')");assert.equal(network.length,start+13);

   await close();await choose('ja14',false);await wait("document.querySelector('[data-family-book-gate=excerpt]')&&!document.querySelector('#puskola-book')");assert.equal(network.length,start+13);
   await click('[data-full-book-opt-in]');await wait("document.querySelector('[data-family-book-gate=open]')&&document.querySelector('[data-reader-edition=ja14-modern-translation]')");assert.deepEqual(network.slice(start+13).map(x=>[x.id,x.canonical]),[['ja14',true]]);
   await click('[data-reader-lang=true]');await wait("document.querySelector('[data-reader-edition=ja14-modern-translation]')");assert.equal(network.length,start+14);
   await close();await choose('ja14',false);await wait("document.querySelector('[data-family-book-gate=excerpt]')&&!document.querySelector('#puskola-book')");assert.equal(network.length,start+14);

   await close();await choose('ja15',false);await wait("document.querySelector('[data-family-book-gate=excerpt]')&&!document.querySelector('#puskola-book')");assert.equal(network.length,start+14);
   await click('[data-full-book-opt-in]');await wait("document.querySelector('[data-family-book-gate=open]')&&document.querySelector('[data-reader-edition=ja15-modern-translation]')");assert.deepEqual(network.slice(start+14).map(x=>[x.id,x.canonical]),[['ja15',true]]);
   await click('[data-reader-lang=true]');await wait("document.querySelector('[data-reader-edition=ja15-modern-translation]')");assert.equal(network.length,start+15);
   await close();await choose('ja15',false);await wait("document.querySelector('[data-family-book-gate=excerpt]')&&!document.querySelector('#puskola-book')");assert.equal(network.length,start+15);

   await close();await choose('ja16',false);await wait("document.querySelector('[data-family-book-gate=excerpt]')&&!document.querySelector('#puskola-book')");assert.equal(network.length,start+15);
   await click('[data-full-book-opt-in]');await wait("document.querySelector('[data-family-book-gate=open]')&&document.querySelector('[data-reader-edition=ja16-modern-translation]')");assert.deepEqual(network.slice(start+15).map(x=>[x.id,x.canonical]),[['ja16',true]]);
   await click('[data-reader-lang=true]');await wait("document.querySelector('[data-reader-edition=ja16-modern-translation]')");assert.equal(network.length,start+16);
   await close();await choose('ja16',false);await wait("document.querySelector('[data-family-book-gate=excerpt]')&&!document.querySelector('#puskola-book')");assert.equal(network.length,start+16);

   await close();await choose('ja17',true);await wait("document.querySelector('[data-reader-edition=ja17-modern-translation]')");assert.deepEqual(network.slice(start+16).map(x=>[x.id,x.canonical]),[['ja17',true]]);
   await click('[data-reader-lang=true]');await wait("document.querySelector('[data-reader-edition=ja17-modern-translation]')");assert.equal(network.length,start+17);
   await close();await choose('ja17',true);assert.equal(network.length,start+17);

   for(const gatedId of ['ja7','ja12','ja13','ja14','ja15','ja16']){
   const beforeDirect=network.length,directTime=await ev('performance.timeOrigin');await c('Page.navigate',{url:new URL('?story='+gatedId+'&lang=en&full=1&desk=scholar#reader',base).href});
   await wait(`performance.timeOrigin!==${directTime}&&new URL(location.href).searchParams.get('full')==='1'&&document.querySelector('[data-family-book-gate=excerpt]')&&document.querySelector('#reader .summary-book')&&!document.querySelector('#puskola-book')`);
   await sleep(150);assert.equal(network.length,beforeDirect,'query flags must not bypass consent');
   }
   results.push({width,homeRequests:0,selectedCanonicalRequests:network.slice(start),summaryRequests:0,languageReloads:0,legacyAliasByteExact:true,familyDefaultNoPayload:true,explicitOptInOnly:true,returnAndReopenSafe:true,directLinkSafe:true,linkedAppendixExplicitOnly:true,linkedAppendixRequests:appendixNetwork.slice(appendixStart),linkedExactText:true,linkedMinimumContrast:Math.min(...linkedContrast)});
   await close();
 }
 // Force a single temporary transport error and prove that stale or partial
 // content is never rendered, then exercise the user's visible retry control.
 await home(1440);
 const failStart=network.length;
 let intercepted=0;
 const onPaused=async e=>{const p=JSON.parse(e.data);if(p.method!=='Fetch.requestPaused')return;const requestId=p.params.requestId;
   if(p.params.request.url.endsWith('/data/books/ja3.json')&&intercepted++===0){
     await c('Fetch.fulfillRequest',{requestId,responseCode:503,responseHeaders:[{name:'Content-Type',value:'application/json'}],body:Buffer.from('{}').toString('base64')});
   }else await c('Fetch.continueRequest',{requestId});
 };
 socket.addEventListener('message',onPaused);
 await c('Fetch.enable',{patterns:[{urlPattern:'*/data/books/ja3.json',requestStage:'Request'}]});
 await click('#cards a[href*="story=ja3#reader"],#cards a[href*="story=ja3&"]');
 await wait('document.querySelector(".book-mount[data-book-story=ja3][data-book-load-state=error]")&&document.querySelector("[data-book-retry]")&&!document.querySelector("#puskola-book")');
 assert.equal(intercepted,1);await c('Fetch.disable');socket.removeEventListener('message',onPaused);
 await click('[data-book-retry]');
 await wait('document.querySelector(".book-mount[data-book-story=ja3][data-book-load-state=ready]")&&document.querySelector("#puskola-book .physical-book-host")');
 assert.deepEqual(network.slice(failStart).map(x=>[x.id,x.canonical]),[['ja3',true],['ja3',true]],'failed request must be retryable, never load other stories');
 assert.deepEqual(errors,[],'uncaught browser exceptions');console.log(JSON.stringify({results,retry:{rejectedBeforeRender:true,canonicalRequests:2,verifiedAfterRetry:true},errors}));
}finally{socket.close();}
