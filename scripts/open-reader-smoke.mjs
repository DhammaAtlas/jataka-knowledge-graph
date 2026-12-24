// Real native reader acceptance: every displayed text chunk recombines to
// the exact independently reviewed source, and no page requires an inner scroll.
import assert from 'node:assert/strict';
import {bookManifest} from '../web/book-manifest.mjs';
import {writeFile} from 'node:fs/promises';
const base=process.env.JATAKA_URL??'http://127.0.0.1:4198/';
const debug=process.env.JATAKA_CDP??'http://127.0.0.1:4199/';
const id=process.env.JATAKA_FULL_READER_ID??'ja28';assert.ok(Object.hasOwn(bookManifest,id));
const modern=id!=='ja28';const book=await(await fetch(new URL('books/'+id+'.json',base))).json();
const policy=bookManifest[id].policy;
const stories=await(await fetch(new URL('stories.json',base))).json();const family=policy?.familyOptIn===true;if(family)assert.ok(stories.stories.find(s=>s.id===id)?.familyExcerpt);
const artScene=modern?book.scenes.findIndex(s=>s.artwork.includes(policy.sceneArt??policy.archivalArt)):book.scenes.findIndex(s=>s.id==='care');
assert.ok(artScene>=0);
const tab=(await(await fetch(new URL('json',debug))).json()).find(t=>t.type==='page');
const ws=new WebSocket(tab.webSocketDebuggerUrl);await new Promise(r=>ws.addEventListener('open',r,{once:true}));let seq=0;
const cmd=(method,params={})=>new Promise((res,rej)=>{let id=++seq;const cb=e=>{const m=JSON.parse(e.data);if(m.id!==id)return;ws.removeEventListener('message',cb);m.error?rej(Error(m.error.message)):res(m.result);};ws.addEventListener('message',cb);ws.send(JSON.stringify({id,method,params}));});
const ev=async expression=>{const r=await cmd('Runtime.evaluate',{expression,returnByValue:true});if(r.exceptionDetails)throw Error(r.exceptionDetails.exception?.description??r.exceptionDetails.text);return r.result.value;};
async function wait(p){for(let i=0;i<100;i++){if(await ev(p))return;await new Promise(r=>setTimeout(r,100));}throw Error('Timeout: '+p);}
const errors=[];ws.addEventListener('message',e=>{const m=JSON.parse(e.data);if(m.method==='Runtime.exceptionThrown')errors.push(m.params.exceptionDetails.text);});
await cmd('Runtime.enable');await cmd('Page.enable');
const results=[];
try{
  for(const width of [1440,390])for(const lang of ['si','en']){
    await cmd('Emulation.setDeviceMetricsOverride',{width,height:844,deviceScaleFactor:1,mobile:width===390});
    await cmd('Emulation.setEmulatedMedia',{features:[{name:'prefers-reduced-motion',value:'no-preference'}]});
    await cmd('Page.navigate',{url:new URL('?story='+id+'&lang='+lang+'#reader',base).href});
    if(family){
      await wait("document.querySelector('[data-family-book-gate=excerpt]')&&document.querySelector('#reader .summary-book')");
      assert.ok(await ev("!document.querySelector('#puskola-book')&&document.querySelector('#family-content-note')"));
      await ev("document.querySelector('[data-full-book-opt-in]').click()");
    }
    await wait("document.querySelector('#puskola-book .physical-book-host[data-engine=stpageflip]')&&document.fonts.status==='loaded'");
    await ev("(()=>{const t=document.querySelector('#puskola-book select');t.value="+JSON.stringify(String(artScene))+";t.dispatchEvent(new Event('change'));})()");
    await wait("document.querySelector('#puskola-book').dataset.scene==="+JSON.stringify(book.scenes[artScene].id));
    if(modern)assert.ok(await ev("document.querySelector('[data-reader-edition="+id+"-modern-translation] [data-edition-disclosure]').textContent.includes('1928')"));
    for(const mode of ['light','dark']){
      await ev(`if(document.documentElement.dataset.color!==${JSON.stringify(mode)})document.querySelector('[data-reader-theme]').click()`);
      await wait(`document.documentElement.dataset.color===${JSON.stringify(mode)}`);
      const audit=await ev(`(()=>{
       const h=document.querySelector('#puskola-book .physical-book-host'),pages=[...h.querySelectorAll('.physical-text')],root=document.querySelector('#reader');
       const blocks=Object.create(null),rgb=s=>s.match(/[0-9.]+/g).map(Number).slice(0,3),lum=a=>a.map(v=>v/255).map(v=>v<=.04045?v/12.92:((v+.055)/1.055)**2.4).reduce((l,v,i)=>l+v*[.2126,.7152,.0722][i],0),contrast=(a,b)=>(Math.max(lum(a),lum(b))+.05)/(Math.min(lum(a),lum(b))+.05);
       for(const p of pages){const key=p.dataset.sceneIndex+':'+p.dataset.block;blocks[key]=(blocks[key]??'')+p.querySelector('.physical-content').textContent;}
       const overflows=pages.filter(p=>{const display=p.style.display;p.style.display='block';const bad=p.scrollHeight>p.clientHeight+2||p.clientHeight===0;p.style.display=display;return bad;}).map(p=>[p.dataset.sceneIndex,p.dataset.part]);
       const controls=[...root.querySelectorAll('.reader-navigation button,.reader-navigation a,.puskola-footer button,.family-book-gate button')].filter(x=>!x.disabled);
       const ratios=controls.map(x=>{const s=getComputedStyle(x);return contrast(rgb(s.backgroundColor),rgb(s.color));});
       const images=pages.map(p=>!!p.querySelector('.physical-mobile-illustration'));
       const desktopPairs=[...h.querySelectorAll('.physical-text')].every(p=>{const a=p.previousElementSibling;return a?.classList.contains('physical-art')&&a.dataset.sceneIndex===p.dataset.sceneIndex&&a.dataset.part===p.dataset.part;});
       const rect=h.getBoundingClientRect(),stage=h.querySelector('.physical-book-stage').getBoundingClientRect();
       return {blocks,overflows,images,desktopPairs,ratios,readingPages:pages.length,frame:!!h.querySelector('.puskola-kamba .puskola-sidu'),orientation:h.dataset.orientation,center:Math.abs(stage.left-(document.documentElement.clientWidth-stage.right)),overflow:document.documentElement.scrollWidth>innerWidth+1};
      })()`);
      const expected={};for(const [i,s] of book.scenes.entries()){const content=modern?s.english_paragraphs.map(n=>lang==='si'?book.modern_sinhala.paragraphs[n-1].si:book.source_en.archive.paragraphs[n-1]):lang==='si'?[s.sinhala_draft]:s.english_paragraphs.map(n=>book.source_en.paragraphs[n-1]);if(s.id===(modern?policy.teachingScene:'teaching')){content.push(book.verse.text);if(id==='ja28')content.push(book.source_en.paragraphs[6]);}for(const [j,t] of content.entries())expected[i+':'+j]=t;}
      assert.deepEqual(audit.blocks,expected,'source chunks changed');
      assert.deepEqual(audit.overflows,[],'vertical overflow');
      assert.ok(audit.ratios.every(x=>x>=4.5),'Reader controls WCAG AA');
      assert.equal(audit.overflow,false);assert.equal(audit.frame,true);assert.ok(audit.center<3,'Uncentered stage: '+audit.center);
      assert.equal(audit.orientation,width===390?'portrait':'landscape');
      if(width===390)assert.ok(audit.images.every(Boolean),'Every portrait text page has its scene illustration');
      else assert.ok(audit.desktopPairs,'Every right-hand leaf has its matching left-hand visual');
      results.push({id,width,lang,mode,readingPages:audit.readingPages,minContrast:Math.min(...audit.ratios),exactText:true,overflow:false});
      if(process.env.JATAKA_SCREENSHOTS&&mode==='light'&&lang==='si'){
        await ev("document.querySelector('#reader .physical-book-host').scrollIntoView({block:'center',behavior:'instant'})");
        await new Promise(r=>setTimeout(r,300));
        const p=await cmd('Page.captureScreenshot',{format:'png',captureBeyondViewport:false});await writeFile(process.env.JATAKA_SCREENSHOTS+'/Jataka-'+id+'-'+width+'.png',Buffer.from(p.data,'base64'));
      }
    }
  }
  assert.deepEqual(errors,[],'Uncaught runtime exceptions');
  console.log(JSON.stringify({results,errors}));
}finally{ws.close();}
