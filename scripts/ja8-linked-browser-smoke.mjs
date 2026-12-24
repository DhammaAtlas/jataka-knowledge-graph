/** Actual Chromium QA for the independently opened JA462 linked source. */
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
const base=process.env.JATAKA_URL??'http://127.0.0.1:4198/',debug=process.env.JATAKA_CDP??'http://127.0.0.1:4199/';
const body=Buffer.from(await(await fetch(new URL('data/cross-references/ja462.json',base))).arrayBuffer());
assert.equal(createHash('sha256').update(body).digest('hex'),'0802e58adccdae51ed90fddf04e96c51bb53817ba17e5749b386595cc8e5592b');
const appendix=JSON.parse(body);assert.equal(appendix.source_id,'ja462');assert.equal(appendix.linked_from,'ja8');
const tab=(await(await fetch(new URL('json',debug))).json()).find(t=>t.type==='page');
const ws=new WebSocket(tab.webSocketDebuggerUrl);await new Promise(r=>ws.addEventListener('open',r,{once:true}));let seq=0;
function cmd(method,params={}){return new Promise((resolve,reject)=>{const id=++seq,l=e=>{const m=JSON.parse(e.data);if(m.id!==id)return;ws.removeEventListener('message',l);m.error?reject(Error(m.error.message)):resolve(m.result)};ws.addEventListener('message',l);ws.send(JSON.stringify({id,method,params}));});}
const ev=async expression=>{const r=await cmd('Runtime.evaluate',{expression,returnByValue:true});if(r.exceptionDetails)throw Error(r.exceptionDetails.exception?.description??r.exceptionDetails.text);return r.result.value;};
const wait=async expr=>{for(let i=0;i<150;i++){try{if(await ev('Boolean('+expr+')'))return;}catch{}await new Promise(r=>setTimeout(r,100));}throw Error('Timeout '+expr);};
const click=async selector=>ev(`document.querySelector(${JSON.stringify(selector)}).click()`);
const requests=[],errors=[];
ws.addEventListener('message',e=>{const m=JSON.parse(e.data);if(m.method==='Network.requestWillBeSent'){let p=new URL(m.params.request.url).pathname;if(p.endsWith('/data/books/ja8.json')||p.endsWith('/data/cross-references/ja462.json'))requests.push(p)}if(m.method==='Runtime.exceptionThrown')errors.push(m.params.exceptionDetails.exception?.description??m.params.exceptionDetails.text)});
await cmd('Runtime.enable');await cmd('Page.enable');await cmd('Network.enable');await cmd('Page.bringToFront');await cmd('Network.setCacheDisabled',{cacheDisabled:true});await cmd('Emulation.setEmulatedMedia',{features:[{name:'prefers-reduced-motion',value:'reduce'}]});
const results=[];
try{
 for(const width of [1440,390]){
  const n=requests.length;await cmd('Emulation.setDeviceMetricsOverride',{width,height:844,deviceScaleFactor:1,mobile:width===390});
  const start=await ev('performance.timeOrigin');await cmd('Page.navigate',{url:new URL('?story=ja8&lang=si&cosmos=2d#reader',base).href});
  await wait(`performance.timeOrigin!==${start}&&document.querySelector('.book-mount')?.dataset.bookLoadState==='ready'&&document.querySelector('[data-linked-narrative=ja462]')`);
  assert.deepEqual(requests.slice(n).map(p=>p.split('/').pop()),['ja8.json']);
  assert.equal(await ev("document.querySelector('[data-linked-narrative=ja462]').open"),false);
  assert.ok(await ev("document.querySelector('[data-edition-disclosure]').textContent.includes('සංක්ෂිප්ත')"));
  await click('[data-linked-narrative=ja462] summary');assert.equal(requests.length,n+1);
  await click('[data-linked-narrative-open]');await wait("document.querySelector('[data-linked-narrative-state=ready]')&&document.querySelectorAll('[data-linked-paragraph]').length===23");
  assert.deepEqual(requests.slice(n).map(p=>p.split('/').pop()),['ja8.json','ja462.json']);
  for(const lang of ['si','en']){
    if(lang==='en'){await click('[data-reader-lang=true]');await wait("document.documentElement.lang==='en'&&document.querySelector('[data-linked-narrative-state=ready]')");}
    for(const mode of ['light','dark']){
      if(await ev("document.documentElement.dataset.color")!==mode)await click('[data-reader-theme=true]');
      await wait(`document.documentElement.dataset.color===${JSON.stringify(mode)}`);
      const d=await ev(`(()=>{const q=document.querySelector('[data-linked-narrative=ja462]'),p=[...q.querySelectorAll('[data-linked-paragraph]')],s=getComputedStyle(q),rgb=x=>(x.match(/[0-9.]+/g)||[]).slice(0,3).map(Number),lum=a=>a.map(v=>v/255).map(v=>v<=.04045?v/12.92:((v+.055)/1.055)**2.4).reduce((l,v,i)=>l+v*[.2126,.7152,.0722][i],0),contrast=(a,b)=>(Math.max(lum(a),lum(b))+.05)/(Math.min(lum(a),lum(b))+.05);return {rows:p.map(x=>x.textContent),ord:p.map(x=>Number(x.dataset.linkedParagraph)),source:q.querySelector('a')?.href,open:q.open,overflow:document.documentElement.scrollWidth>innerWidth+1||q.scrollWidth>q.clientWidth+1,contrast:contrast(rgb(s.color),rgb(s.backgroundColor)),scopeLabel:document.querySelector('#puskola-book h3')?.textContent}})()`);
      assert.deepEqual(d.rows,appendix.paragraphs.map(p=>p[lang]));assert.deepEqual(d.ord,Array.from({length:23},(_,i)=>i+1));assert.equal(d.source,appendix.source.url);assert.equal(d.open,true);assert.equal(d.overflow,false);assert.ok(d.contrast>=4.5);assert.equal(requests.length,n+2);
      assert.ok(d.scopeLabel.includes(lang==='si'?'සංක්ෂිප්ත':'abridged'));
      results.push({width,lang,mode,exactParagraphs:23,contrast:d.contrast,overflow:false,linkedRequests:1});
    }
  }
 }
 assert.deepEqual(errors,[]);
 console.log(JSON.stringify({results,errors}));
}finally{ws.close();}
