// Native Chromium CDP: exact art content is inspected after real StPageFlip
// turns in the living preview and summary-only reader, at both breakpoints.
import assert from 'node:assert/strict';
import {bookManifest} from '../web/book-manifest.mjs';
const base=process.env.JATAKA_URL??'http://127.0.0.1:4198/';
const debug=process.env.JATAKA_CDP??'http://127.0.0.1:4199/';
const [registry,stories,catalogue]=await Promise.all(['illustration-index.json','stories.json','catalogue.json'].map(async path=>(await fetch(new URL(path,base))).json()));
const tab=(await(await fetch(new URL('json',debug))).json()).find(t=>t.type==='page');
const ws=new WebSocket(tab.webSocketDebuggerUrl);await new Promise(r=>ws.addEventListener('open',r,{once:true}));let seq=0;
const cmd=(method,params={})=>new Promise((res,rej)=>{let id=++seq;const cb=e=>{const m=JSON.parse(e.data);if(m.id!==id)return;ws.removeEventListener('message',cb);m.error?rej(Error(m.error.message)):res(m.result);};ws.addEventListener('message',cb);ws.send(JSON.stringify({id,method,params}));});
const ev=async expression=>{const r=await cmd('Runtime.evaluate',{expression,returnByValue:true});if(r.exceptionDetails)throw Error(r.exceptionDetails.exception?.description??r.exceptionDetails.text);return r.result.value;};
async function wait(p){for(let i=0;i<120;i++){try{if(await ev(p))return;}catch(e){if(!/Execution context was destroyed|Cannot find context with specified id|Inspected target navigated|Cannot read properties of null|Cannot access 'document'/.test(e.message))throw e;}await new Promise(r=>setTimeout(r,100));}throw Error('Timeout: '+p);}
const errors=[];ws.addEventListener('message',e=>{const m=JSON.parse(e.data);if(m.method==='Runtime.exceptionThrown')errors.push(m.params.exceptionDetails.text);});
await cmd('Runtime.enable');await cmd('Page.enable');const results=[];
const ids=['ja1','ja3','ja4','ja5','ja6','ja7','ja8','ja9','ja10','ja11','ja12','ja13','ja14','ja15','ja16','ja17','ja18','ja19','ja20','ja21','ja22','ja23','ja24','ja25','ja26','ja27','ja316','ja407','ja547'];
const selector=(s)=>JSON.stringify(s);
const isModern=id=>bookManifest[id]?.adapter==='modern-draft';
const isAbridged=id=>bookManifest[id]?.policy?.entryScope==='abridged_cross_reference';
// Assert the independently reviewed scope, not a misleading full-story badge.
assert.equal(bookManifest.ja8.policy.entryScope,'abridged_cross_reference');
function expectedQuality(id,lang){
 if(isAbridged(id))return lang==='si'?'සංක්ෂිප්ත සටහන · සම්බන්ධ සම්පූර්ණ කතාව වෙනම':'Abridged entry · linked full narrative';
 return isModern(id)?(lang==='si'?'සම්පූර්ණ කතාව · නව සිංහල පරිවර්තනය (කෙටුම්පත)':'Complete English · new Sinhala translation draft'):(lang==='si'?'සාරාංශය පමණි':'Summary only');
}
let navigation=0;
async function navigateFresh(path,ready){
 const previous=await ev('performance.timeOrigin'),url=new URL(path,base);
 url.searchParams.set('_art_smoke',String(++navigation));
 await cmd('Page.navigate',{url:url.href});
 await wait(`performance.timeOrigin!==${selector(previous)}&&location.href===${selector(url.href)}&&document.readyState==='complete'&&(${ready})`);
}
async function inspect(host,story,lang,entry,{coverImages=0,sceneEntries=null,activeScene=null}={}){
 const sel=selector(host);
 // StPageFlip reports the new page index before its curl finishes and
 // can briefly leave cloned leaves hidden. Wait for the actual visible,
 // loaded and fitting paper, not just the new index or decoded image.
 const settled=`(()=>{const h=document.querySelector(${sel});return Number(h?.dataset.page)>0&&[...h.querySelectorAll('figure[data-artwork-story]')].some(f=>{const i=f.querySelector('img'),r=f.getBoundingClientRect(),l=f.closest('.physical-leaf');return i.complete&&i.naturalWidth>0&&r.width>0&&r.height>0&&getComputedStyle(f).visibility!=='hidden'&&getComputedStyle(l).display!=='none'&&l.clientHeight>0&&l.scrollHeight<=l.clientHeight+3})})()`;
 try{await wait(settled);}catch(error){throw Error('Artwork did not settle in visible paper: '+JSON.stringify({story:story.id,lang,host,metrics:await ev(`(()=>{let h=document.querySelector(${sel});return {viewport:[innerWidth,innerHeight],page:h?.dataset.page,leaves:[...h?.querySelectorAll('figure[data-artwork-story]')??[]].map(f=>{let l=f.closest('.physical-leaf');return {rect:f.getBoundingClientRect().toJSON(),visibility:getComputedStyle(f).visibility,display:getComputedStyle(l).display,scroll:l.scrollHeight,client:l.clientHeight}})}})()`)}),{cause:error});}
 const state=await ev(`(()=>{const h=document.querySelector(${sel}),figures=[...h.querySelectorAll('figure[data-artwork-story]')];return {engine:h.dataset.engine,page:Number(h.dataset.page),images:figures.map(f=>({scene:Number(f.closest('.physical-leaf')?.dataset.sceneIndex),story:f.dataset.artworkStory,kind:f.dataset.artworkKind,src:f.querySelector('img').getAttribute('src'),width:f.querySelector('img').naturalWidth,height:f.querySelector('img').naturalHeight,alt:f.querySelector('img').alt,caption:f.querySelector('figcaption').textContent})),coverImages:h.querySelectorAll('.physical-cover img').length,visible:figures.some(f=>{const r=f.getBoundingClientRect(),s=getComputedStyle(f),l=f.closest('.physical-leaf');return r.width>0&&r.height>0&&s.visibility!=='hidden'&&getComputedStyle(l).display!=='none'&&l.scrollHeight<=l.clientHeight+3}),overflow:document.documentElement.scrollWidth>document.documentElement.clientWidth+1};})()`);
 assert.equal(state.engine,'stpageflip');assert.ok(state.page>0&&state.visible&&!state.overflow,JSON.stringify(state));assert.equal(state.coverImages,coverImages);
 assert.ok(state.images.length>0);for(const a of state.images){const expected=sceneEntries?sceneEntries[a.scene]:entry;assert.ok(expected,'Unexpected artwork in scene '+a.scene);assert.equal(a.story,story.id);assert.equal(a.kind,expected.kind);assert.equal(a.src,'./'+expected.path);assert.equal(a.alt,expected.alt[lang]);assert.equal(a.caption,expected.label[lang]);}if(sceneEntries){for(const [scene,x] of Object.entries(sceneEntries))assert.ok(state.images.some(a=>a.scene===Number(scene)&&a.src==='./'+x.path),'Missing artwork for scene '+scene);assert.ok(state.images.some(a=>a.scene===activeScene&&a.src==='./'+entry.path),'Missing active source illustration');}
 assert.ok(state.images.some(a=>a.width===entry.asset.width&&a.height===entry.asset.height),'No loaded, correctly sized source artwork');
}
async function notes(sel,story,lang,entry){
 const n=await ev(`(()=>{const n=document.querySelector(${selector(sel)});return {story:n?.dataset.artworkStory,text:n?.textContent,source:n?.querySelector('a')?.getAttribute('href')};})()`);
 assert.equal(n.story,story.id);assert.equal(n.source,entry.grounding.source_url);assert.ok(n.text.includes(entry.credit[lang])&&n.text.includes(entry.disclaimer[lang])&&n.text.includes(entry.caption[lang]));
 assert.ok(entry.grounding.paragraphs.every(p=>n.text.includes(String(p.ordinal))));
}
try{
 for(const width of [1440,390])for(const lang of ['si','en']){
  await cmd('Emulation.setDeviceMetricsOverride',{width,height:844,deviceScaleFactor:1,mobile:width===390});
  await cmd('Emulation.setEmulatedMedia',{features:[{name:'prefers-reduced-motion',value:'no-preference'}]});
  for(const id of ids){
   const story=stories.stories.find(s=>s.id===id),record=registry.stories[id],entry=record.entries[record.cover];
   await navigateFresh('?lang='+lang+'&cosmos=2d',`document.documentElement.lang===${selector(lang)}&&document.querySelector('#rail input[type=range]')&&document.querySelector('.living-book-host')?.dataset.engine==='stpageflip'&&document.fonts.status==='loaded'`);
   // Use the public shelf control to set the featured story; direct reader
   // URLs intentionally hide/collapse the home stage.
   await ev(`(()=>{const r=document.querySelector('#rail input[type=range]');r.value=${selector(String(story.sinhalaNumber))};r.dispatchEvent(new Event('input',{bubbles:true}));document.querySelector('#rail .range button').click();})()`);
   await wait(`document.querySelector('.hero-book-cover')?.dataset.featuredStory===${selector(id)}&&document.querySelector('.living-book-host')?.dataset.engine==='stpageflip'`);
   assert.ok(await ev("document.querySelector('#reader').hidden&&document.querySelector('.hero-preview-quality').textContent.trim()==="+selector(expectedQuality(id,lang))));
   if(isAbridged(id))assert.ok(await ev("document.querySelector('[data-hero-full-book]').textContent.trim()==="+selector(lang==='si'?'සංක්ෂිප්ත සටහන අරින්න →':'Open abridged entry →')));
   assert.equal(await ev("document.querySelector('.living-book-host').dataset.page"),'0');
   assert.equal(await ev("document.querySelectorAll('.hero-book-cover .liyawela').length"),4);
   await ev("document.querySelector('.living-book-host').focus()");
   await cmd('Input.dispatchKeyEvent',{type:'keyDown',key:'Enter',code:'Enter',windowsVirtualKeyCode:13});await cmd('Input.dispatchKeyEvent',{type:'keyUp',key:'Enter',code:'Enter',windowsVirtualKeyCode:13});
   await inspect('.living-book-host',story,lang,entry);
   assert.ok(await ev("document.querySelector('#reader').hidden&&!location.search.includes('story=')"));
   await notes('#featured .artwork-notes',story,lang,entry);
   await ev("document.querySelector('[data-hero-full-book]').click()");
   if(isModern(id)){
    if(bookManifest[id].policy.familyOptIn===true){
     await wait("document.querySelector('[data-family-book-gate=excerpt]')&&document.querySelector('#reader .summary-book')");
     assert.ok(await ev("!document.querySelector('#puskola-book')"));
     await ev("document.querySelector('[data-full-book-opt-in]').click()");
    }
    await wait("location.search.includes('story="+id+"')&&document.querySelector('[data-reader-edition="+id+"-modern-translation] .physical-book-host')?.dataset.engine==='stpageflip'");
    assert.ok(await ev("!document.querySelector('#reader .summary-book')&&document.querySelector('[data-edition-disclosure]').textContent.includes('1928')"));
    if(isAbridged(id)){
     assert.ok(await ev("document.querySelector('[data-edition-disclosure]').textContent.includes("+selector(lang==='si'?'සංක්ෂිප්ත':'abridged')+")&&document.querySelector('[data-linked-narrative=ja462]')?.open===false&&document.querySelectorAll('[data-linked-paragraph]').length===0"));
    }
    const policy=bookManifest[id].policy,book=await (await fetch(new URL(bookManifest[id].path,base))).json();
    const artKey=policy.sceneArt??policy.archivalArt,scene=book.scenes.findIndex(s=>s.artwork.includes(artKey));assert.ok(scene>=0);
    await ev("(()=>{const t=document.querySelector('#puskola-book select');t.value='"+scene+"';t.dispatchEvent(new Event('change'));})()");
    await wait("document.querySelector('#puskola-book').dataset.scene==="+selector(book.scenes[scene].id));
    if(id==='ja1'){
     const sceneEntries={};for(const [i,s] of book.scenes.entries()){const key=s.artwork.includes(artKey)?artKey:s.artwork.find(k=>k==='scene-'+s.id);if(key)sceneEntries[i]=record.entries[key];}
     assert.equal(Object.keys(sceneEntries).length,6);
     await inspect('#reader #puskola-book .physical-book-host',story,lang,record.entries[artKey],{coverImages:1,sceneEntries,activeScene:scene});
    }else await inspect('#reader #puskola-book .physical-book-host',story,lang,record.entries[artKey],{coverImages:1});
    assert.equal(await ev("document.querySelector('#puskola-book .physical-cover img').getAttribute('src')"),'./'+entry.path);
    assert.ok(await ev("document.querySelector('[data-historic-review]')?.dataset.historicReview==='"+String(bookManifest[id].policy.historic.review.uncertain)+"'&&Array.from(document.querySelectorAll('.puskola-source-margin a')).some(a=>a.href==='https://tipitaka.lk/library/1878')"));
    await notes('#reader .artwork-notes',story,lang,entry);
    results.push({id,width,lang,hero:true,fullModernReader:!isAbridged(id),completeAbridgedReader:isAbridged(id),exactImage:true,summaryOnly:false,disclosures:true});continue;
   }
   await wait("location.search.includes('story="+id+"')&&document.querySelector('#reader .summary-book .physical-book-host')?.dataset.engine==='stpageflip'");
   assert.ok(await ev("!document.querySelector('#puskola-book')"));
   if(await ev("document.querySelector('#reader .summary-book .physical-book-host').dataset.page==='0'"))await ev("document.querySelector('#reader .summary-book .puskola-footer button:last-child').click()");
   await inspect('#reader .summary-book .physical-book-host',story,lang,entry);
   await notes('#reader .summary-book .artwork-notes',story,lang,entry);
   results.push({id,width,lang,hero:true,summary:true,exactImage:true,summaryOnly:true,disclosures:true});
  }
 }
 // Uncovered story must never borrow a different story's art. The
 // rail is Sinhala catalogue order, NOT the numeric part of a Pāli ID.
 // JA12 is USJ 016; assert the exact generated crosswalk before selecting it.
 const fallback=stories.stories.find(s=>s.id==='ja12');
 assert.ok(fallback&&registry.stories[fallback.id]&&fallback.sinhalaNumber===16);
 const slot=catalogue.rows.find(r=>r.number===fallback.sinhalaNumber);
 assert.equal(slot.story_id,fallback.id);assert.equal(slot.status,'indexed');
 // Final indexed art means absence can only be tested with an isolated synthetic response.
 // Preserve the actual catalogue mapping and fresh navigation checks.
 const fixture=structuredClone(registry);delete fixture.stories[fallback.id];
 const fixtureBody=Buffer.from(JSON.stringify(fixture),'utf8').toString('base64');
 const registryUrl=new URL('illustration-index.json',base).href;
 let intercepted=0,fixtureError=null;
 const onPaused=event=>{const message=JSON.parse(event.data);if(message.method!=='Fetch.requestPaused')return;
   const {requestId,request}=message.params;
   if(request.url!==registryUrl){cmd('Fetch.continueRequest',{requestId}).catch(e=>{fixtureError=e;});return;}
   intercepted++;cmd('Fetch.fulfillRequest',{requestId,responseCode:200,responseHeaders:[{name:'Content-Type',value:'application/json; charset=utf-8'}],body:fixtureBody}).catch(e=>{fixtureError=e;});
 };
 ws.addEventListener('message',onPaused);
 await cmd('Network.enable');await cmd('Network.setCacheDisabled',{cacheDisabled:true});
 await cmd('Fetch.enable',{patterns:[{urlPattern:registryUrl,requestStage:'Request'}]});
 try {
 await navigateFresh('?lang=si&cosmos=2d',"document.querySelector('#rail input[type=range]')&&document.querySelector('.living-book-host')?.dataset.engine==='stpageflip'");
 assert.equal(await ev("document.querySelector('#featured .artwork-notes')?.dataset.artworkStory"),'ja28','Other real artwork remains available in synthetic missing-JA12 fixture');
 await ev(`(()=>{const r=document.querySelector('#rail input[type=range]');r.value=${selector(String(fallback.sinhalaNumber))};r.dispatchEvent(new Event('input',{bubbles:true}));document.querySelector('#rail .range button').click();})()`);
 await wait(`document.querySelector('.hero-book-cover')?.dataset.featuredStory===${selector(fallback.id)}&&document.querySelector('.living-book-host')?.dataset.engine==='stpageflip'`);
 assert.equal(await ev("document.querySelector('.hero-book-cover [data-cover-number]').textContent"),'අංක 016');
 assert.ok(await ev("!document.querySelector('#featured .artwork-notes,.living-book-host figure[data-artwork-story]')&&document.querySelector('.living-book-host .decorative-lotus')"));
 await ev("document.querySelector('[data-hero-full-book]').click()");
 await wait(`location.search.includes('story='+${selector(fallback.id)})&&document.querySelector('#reader .summary-book .physical-book-host')?.dataset.engine==='stpageflip'`);
 assert.ok(await ev("!document.querySelector('#reader .summary-book .artwork-notes,#reader .summary-book figure[data-artwork-story]')&&document.querySelector('#reader .summary-book .decorative-lotus')"));
  assert.ok(intercepted>0&&!fixtureError,'Synthetic missing-art response was intercepted');
 } finally {
  await cmd('Fetch.disable');ws.removeEventListener('message',onPaused);await cmd('Network.setCacheDisabled',{cacheDisabled:false});
 }
 // Genuine unindexed catalogue entry (not a synthetic source, and not a Pāli ID).
 // USJ 550 is title-only. Verify the generated crosswalk and test real rail controls.
 const queued=catalogue.rows.find(r=>r.number===550);
 assert.ok(queued&&queued.status==='queued'&&queued.story_id===null&&queued.usj?.sha256&&queued.sinhala_index?.sha256);
 assert.ok(!stories.stories.some(s=>s.sinhalaNumber===queued.number));
 const queuedChecks=[];
 for(const [width,lang] of [[1440,'en'],[390,'si']]){
  await cmd('Emulation.setDeviceMetricsOverride',{width,height:844,deviceScaleFactor:1,mobile:width===390});
  await navigateFresh('?lang='+lang+'&cosmos=2d',`document.documentElement.lang===${selector(lang)}&&document.querySelector('#rail input[type=range]')&&document.querySelector('.living-book-host')?.dataset.engine==='stpageflip'`);
  const before=await ev("document.querySelector('.hero-book-cover').dataset.featuredStory");
  assert.ok(before&&registry.stories[before]);
  await ev(`(()=>{const r=document.querySelector('#rail input[type=range]');r.value=${selector(String(queued.number))};r.dispatchEvent(new Event('input',{bubbles:true}));})()`);
  assert.ok(await ev("document.querySelector('#rail [data-volume=\"550\"]').classList.contains('pending')"));
  await ev("document.querySelector('#rail .range button').click()");
  await wait("document.querySelector('#volume').open");
  const actual=await ev("(()=>{const d=document.querySelector('#volume');return {title:d.querySelector('h2').textContent,text:d.textContent,links:[...d.querySelectorAll('a')].map(a=>a.getAttribute('href')),art:d.querySelectorAll('figure,img,[data-artwork-story],.artwork-notes').length,readerHidden:document.querySelector('#reader').hidden,story:new URL(location.href).searchParams.get('story'),featured:document.querySelector('.hero-book-cover').dataset.featuredStory}})()");
  assert.ok(actual.title.startsWith(lang==='si'?'අංක 550':'Catalogue 550'));
  assert.ok(actual.text.includes(lang==='si'?'දැනට නාමාවලියේ මාතෘකාව පමණි.':'Catalogue title only.'));
  assert.deepEqual(actual.links,[lang==='si'?queued.sinhala_index.url:queued.usj.url]);
  assert.equal(actual.art,0);assert.equal(actual.readerHidden,true);assert.equal(actual.story,null);assert.equal(actual.featured,before);
  assert.ok(!actual.links.some(l=>/[?&]story=/.test(l)));
  await ev("document.querySelector('#volume button').click()");await wait("!document.querySelector('#volume').open");
  queuedChecks.push({number:queued.number,width,lang,realCatalogue:true,noArt:true,noReader:true});
 }
 assert.equal(results.length,116);for(const id of ids)assert.equal(results.filter(r=>r.id===id).length,4);
 assert.deepEqual(errors,[]);console.log(JSON.stringify({cases:results.length,results,uncoveredStoryRejected:true,syntheticUncoveredStoryRejected:true,queuedChecks,fallback:{paliId:fallback.id,sinhalaCatalogue:fallback.sinhalaNumber},errors}));
}finally{ws.close();}
