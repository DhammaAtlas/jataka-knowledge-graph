import assert from 'node:assert/strict';
const origin=process.env.JATAKA_URL??'http://127.0.0.1:4198/';
const debug=process.env.JATAKA_CDP??'http://127.0.0.1:4199/';
const tabs=await(await fetch(new URL('json',debug))).json();
const socket=new WebSocket(tabs.find(tab=>tab.type==='page').webSocketDebuggerUrl);
await new Promise(resolve=>socket.addEventListener('open',resolve,{once:true}));
let next=0;
const command=(method,params={})=>new Promise((resolve,reject)=>{
 const id=++next, listener=ev=>{
  const message=JSON.parse(ev.data);if(message.id!==id)return;
  socket.removeEventListener('message',listener);
  if(message.error)reject(Error(message.error.message));else resolve(message.result);
 };
 socket.addEventListener('message',listener);socket.send(JSON.stringify({id,method,params}));
});
const evalJS=async expression=>{
 const r=await command('Runtime.evaluate',{expression,returnByValue:true});if(r.exceptionDetails)throw Error(r.exceptionDetails.text);return r.result.value;
};
const wait=async p=>{
 for(let i=0;i<50;i++){
  if(await evalJS(p))return;
  await new Promise(resolve=>setTimeout(resolve,150));
 }
 throw Error('Timed out waiting for '+p);
};
await command('Emulation.setDeviceMetricsOverride',{width:1440,height:900,deviceScaleFactor:1,mobile:false});
await command('Page.navigate',{url:origin});
await wait("document.querySelectorAll('.card').length===3");
assert.equal(await evalJS("document.documentElement.lang"),'si');
assert.ok(await evalJS('document.documentElement.scrollWidth<=document.documentElement.clientWidth+1'));
await evalJS("document.querySelector('#query').value='Apannaka';document.querySelector('#query').dispatchEvent(new Event('input'));");
await wait("document.querySelectorAll('.card').length===1");
await evalJS("document.querySelector('.card a').click()");
await wait("!document.querySelector('#reader').hidden && location.search.includes('story=ja1')");
assert.equal(await evalJS("document.querySelectorAll('#reader details').length"),3);
assert.ok(await evalJS("document.querySelector('#reader blockquote small').textContent.includes('ja1:2.1')"));
await evalJS("document.querySelector('[data-character]').click()");
assert.ok(await evalJS("document.querySelector('#graph-list .read-section a')?.href.includes('doc80047')"));
await evalJS("document.querySelector('#lang').click()");
assert.equal(await evalJS("document.documentElement.lang"),'en');
await evalJS("document.querySelector('#mode').click()");
assert.equal(await evalJS("document.documentElement.dataset.color"),'light');
await command('Emulation.setDeviceMetricsOverride',{width:390,height:844,deviceScaleFactor:1,mobile:true});
await command('Page.navigate',{url:new URL('?story=ja12&lang=si',origin).href});
await wait("document.querySelector('#reader blockquote small')?.textContent==='ja12:1.1'");
assert.ok(await evalJS('document.documentElement.scrollWidth<=document.documentElement.clientWidth+1'));
assert.ok(await evalJS("document.querySelector('#reader .catalog-code').textContent.includes('016')"));
assert.equal(await evalJS('document.querySelectorAll("#graph-list button").length'),4);
console.log(JSON.stringify({desktop:1440,mobile:390,sinhalaDefault:true,localizedReader:true,search:true,deepLink:true,distinctCatalogueIds:true,evidenceLayers:3,keyboardGraphButtons:true,noHorizontalOverflow:true}));
socket.close();
