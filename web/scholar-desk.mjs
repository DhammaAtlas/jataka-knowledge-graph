import {correctionReceipt,correctionIssueURL} from './proofreading.mjs';

// Visually located line strips in the exact, existing 280-DPI pinned crops.
// Coordinates are source-image pixels (x, y, width, height), not OCR-generated
// boxes or character-level certification. Nearby ink at an uneven line edge
// may remain. Never use these rectangles with a different facsimile digest.
const regions=Object.freeze({
 '137:21':{page:137,width:1490,height:1296,box:[35,404,1395,41],sha:'d898917d060cc466bed94c66173f44f0a742f8ec285d9cbdfaaa1042e0a248a1'},
 '137:23':{page:137,width:1490,height:1296,box:[35,492,1395,39],sha:'d898917d060cc466bed94c66173f44f0a742f8ec285d9cbdfaaa1042e0a248a1'},
 '137:37':{page:137,width:1490,height:1296,box:[35,1145,1395,43],sha:'d898917d060cc466bed94c66173f44f0a742f8ec285d9cbdfaaa1042e0a248a1'},
 '138:13':{page:138,width:1550,height:2260,box:[15,779,1405,51],sha:'16180b37f0bd90069cb60be369d1adf99e6cac556ae40b44122542fe977f8d8a'}
});
export function scholarEvidence(book){
 if(book?.id!=='ja28'||book.quality!=='full_coverage_ocr_needs_review')return [];
 return (book.proofreading?.reviewed_lines??[]).filter(row=>row.status==='uncertain').flatMap(row=>{
  const receipt=correctionReceipt(book,row);if(!receipt)return [];
  const matches=book.scenes.filter(s=>s.sinhala_ranges.some(r=>r.pdf_page===row.pdf_page&&r.start_line<=row.ocr_line&&r.end_line>=row.ocr_line));
  if(matches.length!==1)return [];
  const region=regions[receipt.line_ref];const [x,y,w,h]=region?.box??[];
  const valid=region&&region.page===receipt.pdf_page&&region.sha===receipt.facsimile_sha256&&x>=0&&y>=0&&w>0&&h>0&&x+w<=region.width&&y+h<=region.height;
  return [{row,receipt,scene:matches[0].id,region:valid?{...region,box:[...region.box]}:null}];
 });
}
export function scholarScene(book,sceneId){
 const scene=book.scenes.find(s=>s.id===sceneId);if(!scene)return null;
 const lines=book.proofreading.reviewed_lines.filter(row=>scene.sinhala_ranges.some(r=>r.pdf_page===row.pdf_page&&row.ocr_line>=r.start_line&&row.ocr_line<=r.end_line));
 return {scene,lines,english:scene.english_paragraphs.map(n=>({number:n,text:book.source_en.paragraphs[n-1]})),pages:[...new Set(scene.sinhala_ranges.map(r=>r.pdf_page))]};
}
const copy={
 si:{desk:'පර්යේෂණ මේසය',close:'← පුස්කොළ පොතට',intro:'1928 මුද්‍රණය, පාලි ගාථා සහ ඉංග්‍රීසි අටුවා පරිවර්තනය වෙන වෙනම කියවන්න.',warning:'මූලාශ්‍ර ආවරණය සම්පූර්ණයි · සිංහල කියවීම් හතරක් තවමත් අවිනිශ්චිතයි. මෙය අවසන් පිරික්සුමක් නොවේ.',scene:'කතා කොටස',line:'අවිනිශ්චිත පේළිය',none:'තෝරාගත් කොටසේ අවිනිශ්චිත පේළි නොමැත.',allLines:'අවිනිශ්චිත පේළි හතර',source:'01 · මුල් මුද්‍රිත පිටුව',reading:'02 · පාඨ සැසඳීම',review:'03 · පේළිය සත්‍යාපනය',scan:'1928 සිංහල මුද්‍රණය (280 DPI)',page:'මුද්‍රිත පිටුව',zoom:'මුල් පිටුව විශාලනය',fit:'ගළපන්න',original:'විශාල මුල් රූපය ↗',pdf:'මුල් PDF මූලාශ්‍රය ↗',region:'මුද්‍රිත පේළිය දෘශ්‍යව ස්ථානගත කළ ප්‍රදේශය; අසල්වැසි තීන්ත කොටස් තිබිය හැක. අක්ෂර කියවීම තවමත් තහවුරු කර නැත.',noRegion:'නිශ්චිත රූප ප්‍රදේශයක් වලංගු නැති නිසා සම්පූර්ණ මුල් රූපය පමණක් බලන්න.',pali:'කැනොනික පාලි ගාථා',paliScope:'තෝරාගත් සම්පූර්ණ ගාථාව · අටුවා කතා විස්තරය නොවේ.',sinhala:'1928 සිංහල කතා පාඨය · තාවකාලික කියවීම',sinhalaScope:'මුද්‍රිත පාඨය සසඳා සකස් කළ කියවීමයි. තවමත් අවසන් සත්‍යාපනයක් නොවේ.',english:'1895 චාමර්ස් ඉංග්‍රීසි අටුවා පරිවර්තනය',englishScope:'කතා කොටස් අනුව පෙන්වයි. වෙනම මූලාශ්‍ර සාක්ෂියකි; පේළියෙන් පේළියට පරිවර්තන සමානතාවයක් නොවේ.',lines:'පේළි හා මූලාශ්‍ර අංක',variant:'සංස්කරණ වෙනස්කම්',readSource:'මූලාශ්‍රය ↗',raw:'මුල් OCR කියවීම',current:'දැනට පිරික්සූ කියවීම · අවිනිශ්චිත',proposal:'යෝජිත සිංහල කියවීම',note:'සටහන (අත්‍යවශ්‍ය නොවේ)',draft:'GitHub යෝජනා කෙටුම්පත අරින්න ↗',draftNote:'මෙය යෝජනාවක් පමණි. GitHub හි පොදු කෙටුම්පත විවෘත වේ; ඔබම යොමු කළ යුතුය. මූලාශ්‍ර පාඨය හෝ අවිනිශ්චිත සලකුණු වෙනස් නොවේ. මානව හා CI පරීක්ෂාව අවශ්‍යයි.',reset:'යෝජනාව නැවත සකසන්න',sha:'මූලාශ්‍ර SHA-256',imageSHA:'මුද්‍රිත රූප SHA-256',jump:'පේළිය පරීක්ෂා කරන්න →',provisional:'අවිනිශ්චිත',visual:'දෘශ්‍යයෙන් සසඳන ලද',selected:'තෝරාගත් පේළිය',sourcePin:'මූලාශ්‍ර සලකුණ'},
 en:{desk:'Scholar desk',close:'← Back to Puskola book',intro:'Compare the 1928 print, canonical Pāli stanza and independent English commentary translation.',warning:'Complete source coverage · four unresolved Sinhala readings. This is not a certified transcription.',scene:'Narrative scene',line:'Unresolved line',none:'No unresolved lines in the selected scene.',allLines:'Four unresolved readings',source:'01 · Original print',reading:'02 · Parallel reading',review:'03 · Verify 1 Line',scan:'1928 Sinhala print (280 DPI)',page:'Printed page',zoom:'Facsimile zoom',fit:'Fit',original:'Open high-resolution image ↗',pdf:'Original PDF source ↗',region:'Visually located strip of the printed line; adjacent ink may remain. The character reading is still unresolved.',noRegion:'No valid image region is pinned; the original image is the only visual evidence.',pali:'Canonical Pāli stanza',paliScope:'Selected complete stanza · not the commentary narrative.',sinhala:'1928 Sinhala narrative · provisional reading',sinhalaScope:'Visually compared transcription, not independently certified.',english:'1895 Chalmers English commentary translation',englishScope:'Shown by narrative scene. An independent witness, not a line-by-line translation alignment.',lines:'Line readings and locators',variant:'Edition differences',readSource:'Open source ↗',raw:'Original OCR reading',current:'Current provisional reading',proposal:'Proposed Sinhala reading',note:'Note (optional)',draft:'Open GitHub Issue draft ↗',draftNote:'This is a proposal only. A public GitHub Issue draft opens for you to submit. The source and review flags remain unchanged; human and CI review are required.',reset:'Reset proposal',sha:'Source SHA-256',imageSHA:'Facsimile SHA-256',jump:'Review selected line →',provisional:'Unresolved',visual:'Visually compared',selected:'Selected line',sourcePin:'Source locator'}
};
const e=(tag,text,attrs={})=>{const n=document.createElement(tag);if(text!=null)n.textContent=text;for(const [k,v]of Object.entries(attrs))n.setAttribute(k,v);return n;};
const btn=(text,fn,attrs={})=>{const n=e('button',text,{type:'button',...attrs});n.onclick=fn;return n;};
const link=(text,url)=>e('a',text,{href:url,target:'_blank',rel:'noopener noreferrer'});
const svg=(tag,attrs={})=>{const n=document.createElementNS('http://www.w3.org/2000/svg',tag);for(const [k,v]of Object.entries(attrs))n.setAttribute(k,v);return n;};
// Unsaved draft text stays in memory for language re-rendering only. It never
// changes source data or localStorage, and no network call submits a proposal.
const drafts=new Map();
export function renderScholarDesk(book,story,{lang,initial={},onState=()=>{},onClose=()=>{}}){
 const w=copy[lang],proofs=scholarEvidence(book);if(book.id!=='ja28'||!proofs.length||proofs.length!==book.proofreading.unresolved_rows)return null;
 let selected=proofs.find(x=>x.receipt.line_ref===initial.line)??null;
 let scene=book.scenes.find(x=>x.id===initial.scene)?.id??selected?.scene??proofs[0].scene;
 if(selected&&selected.scene!==scene)scene=selected.scene;
 if(!selected&&initial.line!=='')selected=proofs.find(x=>x.scene===scene)??null;
 const pages=scholarScene(book,scene).pages;
 let page=selected?.receipt.pdf_page??(pages.includes(Number(initial.page))?Number(initial.page):pages[0]),zoom=1;
 const root=e('section',null,{class:'scholar-desk','aria-label':w.desk,'data-scholar-desk':book.id});
 const header=e('header',null,{class:'scholar-mast'}),title=e('div');
 title.append(e('p',lang==='si'?'අංක '+String(story.sinhalaNumber).padStart(3,'0'):book.id.toUpperCase()+' · Catalogue '+String(story.sinhalaNumber).padStart(3,'0'),{class:'scholar-kicker'}),e('h3',w.desk),e('p',w.intro));
 const close=btn(w.close,onClose,{'data-scholar-close':''});header.append(title,close);
 const notice=e('p',w.warning,{class:'scholar-notice',role:'note'});
 const nav=e('nav',null,{class:'scholar-nav','aria-label':w.scene});
 const sceneSelect=e('select',null,{'aria-label':w.scene,'data-scholar-scenes':''});
 book.scenes.forEach(s=>sceneSelect.append(e('option',s.title[lang],{value:s.id})));
 const pick=e('select',null,{'aria-label':w.allLines,'data-scholar-lines':''});
 pick.append(e('option',w.allLines,{value:''}));
 for(const p of proofs)pick.append(e('option',p.receipt.line_ref+' · '+book.scenes.find(s=>s.id===p.scene).title[lang],{value:p.receipt.line_ref}));
 const jump=btn(w.jump,()=>root.querySelector('[data-scholar-proposal]')?.focus(),{'data-scholar-jump':''});
 nav.append(e('label',w.scene,{for:'scholar-scene-choice'}),sceneSelect,e('label',w.line,{for:'scholar-line-choice'}),pick,jump);
 sceneSelect.id='scholar-scene-choice';pick.id='scholar-line-choice';
 const layout=e('div',null,{class:'scholar-layout'});
 const left=e('section',null,{class:'scholar-column scholar-source','aria-label':w.source}),middle=e('section',null,{class:'scholar-column scholar-reading','aria-label':w.reading}),right=e('section',null,{class:'scholar-column scholar-review','aria-label':w.review});
 layout.append(left,middle,right);root.append(header,notice,nav,layout);
 function digest(label,value){const d=e('div',null,{class:'scholar-digest'});d.append(e('small',label),e('code',value));return d;}
 function imageInfo(){return book.source_si.facsimiles.find(x=>x.pdf_page===page);}
 function paintSource(){
  const f=imageInfo();left.replaceChildren(e('h4',w.source),e('p',w.scan,{class:'scholar-caption'}));if(!f)return;
  const pages=scholarScene(book,scene).pages;
  const pageSelect=e('select',null,{'aria-label':w.page,'data-scholar-pages':''});
  pages.forEach(n=>{const fac=book.source_si.facsimiles.find(x=>x.pdf_page===n);pageSelect.append(e('option','PDF '+n+' · '+w.page+' '+fac.print_page,{value:n}))});pageSelect.value=String(page);
  pageSelect.onchange=()=>{page=Number(pageSelect.value);if(selected?.receipt.pdf_page!==page){selected=null;paint();}else {paintSource();onState({scene,line:selected?.receipt.line_ref??'',page});}};
  const zoomBar=e('div',null,{class:'scholar-zoom','aria-label':w.zoom,role:'group'});
  const viewport=e('div',null,{class:'scholar-facsimile-viewport','data-scholar-viewport':'',tabindex:'0','aria-label':w.scan+' · '+w.zoom}),surface=e('div',null,{class:'scholar-facsimile-surface'});
  const img=e('img',null,{src:'./'+f.path,alt:w.scan+' · PDF '+page+' / '+w.page+' '+f.print_page,'data-scholar-facsimile':'',draggable:'false'});
  surface.append(img);
  const r=selected?.receipt.pdf_page===page?selected.region:null;
  if(r){
   surface.style.aspectRatio=r.width+'/'+r.height;
   const [x,y,bw,bh]=r.box,mark=e('div',null,{class:'scholar-line-marker','data-scholar-marker':selected.receipt.line_ref,'aria-hidden':'true'});
   Object.assign(mark.style,{left:(100*x/r.width)+'%',top:(100*y/r.height)+'%',width:(100*bw/r.width)+'%',height:(100*bh/r.height)+'%'});
   surface.append(mark);
  }
  function setZoom(n){
   zoom=n;surface.style.width=(n*100)+'%';viewport.dataset.zoom=String(n);
   for(const b of zoomBar.querySelectorAll('button'))b.setAttribute('aria-pressed',String(Number(b.dataset.zoom)===n));
   requestAnimationFrame(()=>{if(r&&n>1&&viewport.isConnected)viewport.scrollTop=Math.max(0,(r.box[1]+r.box[3]/2)/r.height*surface.clientHeight-viewport.clientHeight/2);else viewport.scrollTop=0;viewport.scrollLeft=0;});
  }
  for(const n of [1,2,3,4])zoomBar.append(btn(n===1?w.fit:n+'×',()=>setZoom(n),{'aria-pressed':String(zoom===n),'data-zoom':String(n)}));
  viewport.append(surface);left.append(pageSelect,zoomBar,viewport);setZoom(zoom);
  left.append(e('p','PDF '+f.pdf_page+' · '+w.page+' '+f.print_page,{class:'scholar-caption'}),link(w.original,'./'+f.path),link(w.pdf,book.source_si.url),digest(w.sha,book.source_si.pdf_sha256),digest(w.imageSHA,f.sha256));
 }
 function lane(kind,heading,scope){const article=e('article',null,{class:'scholar-lane','data-scholar-lane':kind});article.append(e('h5',heading),e('p',scope,{class:'scholar-caption'}));return article;}
 function paintReading(){
  const content=scholarScene(book,scene),pali=story.sources.find(s=>s.kind==='pali');
  middle.replaceChildren(e('h4',w.reading),e('h5',content.scene.title[lang],{class:'scholar-scene-title'}));
  const verse=lane('pali',w.pali,w.paliScope),stanza=e('div',null,{class:'scholar-stanzas'});
  for(const seg of book.verse.segments){const row=e('div',null,{class:'scholar-stanza','data-pali-ref':seg.ref});row.append(e('small',seg.ref),e('p',seg.text,{lang:'pi-Latn'}));stanza.append(row);}
  verse.append(stanza);
  if(pali)verse.append(link(w.readSource,pali.url),digest(w.sha,pali.sha256));
  const si=lane('sinhala',w.sinhala,w.sinhalaScope);
  si.append(e('p',content.scene.sinhala_draft,{lang:'si',class:'scholar-source-text'}),e('p',content.scene.sinhala_ranges.map(r=>'PDF '+r.pdf_page+':'+r.start_line+'–'+r.end_line).join(' · '),{class:'scholar-caption'}));
  const details=e('details',null,{class:'scholar-line-list'});details.open=Boolean(selected);details.append(e('summary',w.lines));
  const list=e('ol');for(const row of content.lines){
   const ref=row.pdf_page+':'+row.ocr_line,li=e('li',null,{'data-proof-status':row.status,'data-proof-line':ref});
   li.append(e('small',ref+' · '+(row.status==='uncertain'?w.provisional:w.visual)));
   if(row.status==='uncertain')li.append(btn(row.reading,()=>choose(ref),{'aria-pressed':String(selected?.receipt.line_ref===ref),lang:'si','data-scholar-select-line':ref}));
   else li.append(e('p',row.reading,{lang:'si'}));list.append(li);
  }
  details.append(list);si.append(details,link(w.readSource,book.source_si.url),digest(w.sha,book.source_si.pdf_sha256));
  const en=lane('english',w.english,w.englishScope);
  for(const part of content.english){en.append(e('small','Chalmers ¶'+part.number,{class:'scholar-paragraph-ref'}),e('p',part.text,{lang:'en',class:'scholar-source-text','data-english-paragraph':String(part.number)}));}
  en.append(link(w.readSource,book.source_en.url),digest(w.sha,book.source_en.sha256));
  const variant=e('details',null,{class:'scholar-variant'});variant.append(e('summary',w.variant),e('p',book.variant_note[lang]));
  middle.append(verse,si,en,variant);
 }
 function paintReview(){
  right.replaceChildren(e('h4',w.review));
  if(!selected){right.append(e('p',w.none,{class:'scholar-caption'}));for(const p of proofs)right.append(btn(p.receipt.line_ref,()=>choose(p.receipt.line_ref),{'data-scholar-select-line':p.receipt.line_ref}));return;}
  const {receipt,region}=selected;
  right.append(e('p',w.selected+' · '+receipt.line_ref,{class:'scholar-selected','data-scholar-selected':receipt.line_ref,role:'status'}));
  if(region){
   const figure=e('figure',null,{class:'scholar-strip'}),clip=e('div',null,{class:'scholar-strip-viewport',tabindex:'0','aria-label':w.line});
   const crop=svg('svg',{viewBox:region.box.join(' '),role:'img','aria-label':w.line+' · '+receipt.line_ref,'data-scholar-crop':receipt.line_ref});
   crop.append(svg('image',{href:'./'+receipt.facsimile_path,width:region.width,height:region.height}));
   clip.append(crop);figure.append(clip,e('figcaption',w.region));right.append(figure);
  }else right.append(e('p',w.noRegion,{class:'scholar-caption'}),link(w.original,'./'+receipt.facsimile_path));
  right.append(e('h5',w.raw),e('p',receipt.original_ocr,{class:'scholar-raw',lang:'si','data-scholar-original':''}),e('h5',w.current),e('p',receipt.current_reading,{class:'scholar-current',lang:'si','data-scholar-current':''}),e('p',receipt.uncertainty[lang],{class:'scholar-caption'}));
  const key=receipt.source_sha256+':'+receipt.story_id+':'+receipt.line_ref,prior=drafts.get(key);
  const proposed=e('textarea',null,{id:'scholar-proposed',lang:'si',maxlength:'1000',rows:'4','data-scholar-proposal':''}),note=e('textarea',null,{id:'scholar-note',maxlength:'500',rows:'2','data-scholar-note':''});
  proposed.value=prior?.proposed??receipt.current_reading;note.value=prior?.note??'';
  const submit=e('a',w.draft,{class:'scholar-draft',target:'_blank',rel:'noopener noreferrer','data-scholar-draft':''});
  const update=()=>{drafts.set(key,{proposed:proposed.value,note:note.value});const url=correctionIssueURL(receipt,proposed.value,note.value);
   if(url){submit.href=url;submit.removeAttribute('aria-disabled');submit.tabIndex=0;}else{submit.removeAttribute('href');submit.setAttribute('aria-disabled','true');submit.tabIndex=-1;}};
  proposed.oninput=note.oninput=update;update();
  right.append(e('label',w.proposal,{for:proposed.id}),proposed,e('label',w.note,{for:note.id}),note,btn(w.reset,()=>{proposed.value=receipt.current_reading;note.value='';update();proposed.focus();},{'data-scholar-reset':''}),e('p',w.draftNote,{class:'scholar-policy'}),submit,digest(w.sha,receipt.source_sha256),digest(w.imageSHA,receipt.facsimile_sha256));
 }
 function paint(){
  sceneSelect.value=scene;pick.value=selected?.receipt.line_ref??'';jump.disabled=!selected;
  paintSource();paintReading();paintReview();onState({scene,line:selected?.receipt.line_ref??'',page});
 }
 function choose(ref){
  const proof=proofs.find(p=>p.receipt.line_ref===ref);if(!proof)return;
  selected=proof;scene=proof.scene;page=proof.receipt.pdf_page;paint();
  // Rebuilt rows lose focus; retain focus on the stable global selector.
  pick.focus({preventScroll:true});
 }
 sceneSelect.onchange=()=>{scene=sceneSelect.value;selected=proofs.find(x=>x.scene===scene)??null;page=selected?.receipt.pdf_page??scholarScene(book,scene).pages[0];paint();};
 pick.onchange=()=>{if(pick.value)choose(pick.value);else {selected=null;paint();}};
 paint();return root;
}
