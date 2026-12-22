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
const evalJS=async expression=>{const r=await command('Runtime.evaluate',{expression,returnByValue:true,awaitPromise:true});if(r.exceptionDetails)throw Error(r.exceptionDetails.text);return r.result.value;};
async function wait(p){for(let i=0;i<100;i++){if(await evalJS(p))return;await new Promise(r=>setTimeout(r,150));}throw Error('Timed out waiting for '+p);}
await command('Page.enable');
// The reader suite intentionally saves night mode. Test first-visit defaults in a clean origin.
await command('Storage.clearDataForOrigin',{origin:new URL(origin).origin,storageTypes:'local_storage'});
await command('Emulation.setDeviceMetricsOverride',{width:1440,height:900,deviceScaleFactor:1,mobile:false});
await command('Emulation.setEmulatedMedia',{features:[{name:'prefers-reduced-motion',value:'reduce'}]});
await command('Page.navigate',{url:origin});
await wait("document.querySelector('.hero-book-cover')?.dataset.featuredStory==='ja28'");
assert.equal(await evalJS("document.documentElement.dataset.color"),'light');
assert.ok(await evalJS("document.querySelector('#library').getBoundingClientRect().top>=document.querySelector('.hero').getBoundingClientRect().bottom"));
assert.ok(await evalJS("document.documentElement.scrollWidth<=document.documentElement.clientWidth+1"));
const required=process.env.JATAKA_ALLOW_WEBGL_FALLBACK!=='1';
if(required){
 await wait("document.querySelector('.cosmos-host')?.dataset.engine==='webgl'");
 const audited=await(await fetch(new URL('verification_report.json',origin))).json();
 assert.equal(await evalJS("Number(document.querySelector('.cosmos-host').dataset.starCount)"),audited.verified_stories);
 // With reduced motion, the live camera and initial constellation are stationary.
 // Project an actual front-facing story star to real CSS pixel coordinates, then
 // send native pointer events; assert that the reader opens that exact story.
 const point=await evalJS(`(async()=>{const THREE=await import('./vendor/three/three.module.min.js'), {storyPositions}=await import('./hero-constellation.mjs'), stories=(await(await fetch('./stories.json')).json()).stories;
 const c=document.querySelector('.cosmos-canvas'),r=c.getBoundingClientRect(),camera=new THREE.PerspectiveCamera(39,r.width/r.height,.1,40);camera.position.z=r.width/r.height<1?11.5:9.5;camera.updateMatrixWorld();
 const rot=new THREE.Euler(.22,-.25,-.04),pts=storyPositions(stories).map(p=>({id:p.story.id,v:new THREE.Vector3(p.x,p.y,p.z).applyEuler(rot)})).sort((a,b)=>b.v.z-a.v.z);
 for(const p of pts){const v=p.v.clone().project(camera), x=r.left+(v.x+1)*r.width/2,y=r.top+(1-v.y)*r.height/2;if(x>r.left+10&&x<r.right-10&&y>r.top+10&&y<r.bottom-45)return {id:p.id,x,y};}throw Error('No visible star');})()`);
 await command('Input.dispatchMouseEvent',{type:'mouseMoved',x:point.x,y:point.y});
 await wait("document.querySelector('.cosmos-hover')?.textContent.startsWith("+JSON.stringify(point.id.toUpperCase())+")");
 await command('Input.dispatchMouseEvent',{type:'mousePressed',x:point.x,y:point.y,button:'left',clickCount:1});
 await command('Input.dispatchMouseEvent',{type:'mouseReleased',x:point.x,y:point.y,button:'left',clickCount:1});
 await wait("location.search.includes("+JSON.stringify('story='+point.id)+")");
}
await command('Page.navigate',{url:new URL('?cosmos=2d',origin).href});
await wait("document.querySelector('.sky-wheel')&&!document.querySelector('.sky-wheel').hasAttribute('hidden')");
await evalJS("document.querySelector('.sky-node.character').focus()");
await command('Input.dispatchKeyEvent',{type:'keyDown',key:'Enter',code:'Enter',windowsVirtualKeyCode:13});
await command('Input.dispatchKeyEvent',{type:'keyUp',key:'Enter',code:'Enter',windowsVirtualKeyCode:13});
await wait("document.querySelector('.sky-node.character[aria-pressed=true]')");
assert.ok(await evalJS("document.querySelector('.sky-node.character[aria-pressed=true]')"));
await evalJS("document.querySelector('[data-hero-nav=next]').click()");
const nextStory=await evalJS("document.querySelector('.hero-book-cover').dataset.featuredStory");
assert.notEqual(nextStory,'ja28');assert.ok(await evalJS("!location.search.includes('story=')"));
await evalJS("document.querySelector('[data-hero-nav=prev]').click()");
assert.equal(await evalJS("document.querySelector('.hero-book-cover').dataset.featuredStory"),'ja28');
await evalJS("document.querySelector('.hero-book-cover').click()");
await wait("location.search.includes('story=ja28')&&!document.querySelector('#reader').hidden");
await command('Page.navigate',{url:new URL('?cosmos=2d&lang=en',origin).href});
await command('Emulation.setDeviceMetricsOverride',{width:390,height:844,deviceScaleFactor:1,mobile:true});
await wait("document.querySelectorAll('.card').length>1");
assert.ok(await evalJS("document.documentElement.scrollWidth<=document.documentElement.clientWidth+1"));
assert.ok(await evalJS("document.querySelector('.astrolabe').getBoundingClientRect().top>=document.querySelector('.manuscript').getBoundingClientRect().bottom"));
assert.ok(await evalJS("document.querySelector('[data-hero-nav=next]').textContent.includes('Next book')"));
await evalJS("document.querySelector('[data-cosmos-picker]').value='ja1';document.querySelector('[data-cosmos-open]').click()");
await wait("location.search.includes('story=ja1')");
assert.ok(await evalJS("document.documentElement.scrollWidth<=document.documentElement.clientWidth+1"));
const injection=await command('Page.addScriptToEvaluateOnNewDocument',{source:"(()=>{globalThis.__heroSmokeWebGLDisabled=true;const c=HTMLCanvasElement.prototype.getContext;HTMLCanvasElement.prototype.getContext=function(n,...a){if(n==='webgl'||n==='webgl2'||n==='experimental-webgl')return null;return c.call(this,n,...a);};})();"});
await command('Page.navigate',{url:new URL('?test=fallback',origin).href});await wait("globalThis.__heroSmokeWebGLDisabled===true");await wait("document.querySelector('.sky-wheel')&&!document.querySelector('.sky-wheel').hasAttribute('hidden')");
assert.ok(await evalJS("document.querySelector('[data-cosmos-mode=\\'2d\\']').getAttribute('aria-pressed')==='true'"));
await command('Page.removeScriptToEvaluateOnNewDocument',{identifier:injection.identifier});
console.log(JSON.stringify({desktop:1440,mobile:390,actualWebGLStarClick:required,forcedFallback:true,coverOpen:true,bookCarousel:true,defaultDay:true,keyboardMap:true,noHorizontalOverflow:true,verifiedStoryPicker:true}));
socket.close();
