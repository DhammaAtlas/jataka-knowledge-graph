import {validateModernBook,renderModernBook} from './ja3-reader.mjs';
import {bookIndex,bookEntry} from './book-manifest.mjs';
export {bookIndex};
import {physicalBook} from './physical-book.mjs';
import {makeCorrectionButton} from './proofreading.mjs';
import {renderScholarDesk} from './scholar-desk.mjs';
/** Independent source editions; narrative, canonical stanza and editorial reading remain separate. */
export function sceneIndex(book,value){const n=Number(value);return Number.isInteger(n)&&n>=0&&n<book.scenes.length?n:0;}
export function composeReviewedScenes(book){
 const proof=book.proofreading;
 if(!proof||proof.source_pdf_sha256!==book.source_si.pdf_sha256||!Array.isArray(proof.reviewed_lines))throw Error('Missing visual proof');
 const key=r=>r.pdf_page+':'+r.ocr_line,expected=book.scenes.flatMap(s=>s.sinhala_ranges.flatMap(r=>r.lines.map((_,i)=>r.pdf_page+':'+(r.start_line+i))));
 const rows=proof.reviewed_lines;
 if(rows.map(key).join(',')!==expected.join(',')||proof.reviewed_rows!==rows.length||proof.unresolved_rows!==rows.filter(r=>r.status==='uncertain').length)throw Error('Visual proof scope differs');
 const sep={space:' ',join:'',paragraph:'\n\n'};
 for(const r of rows){
  if(typeof r.reading!=='string'||!r.reading.trim()||!Object.hasOwn(sep,r.join_after)||!['visually_compared','uncertain'].includes(r.status))throw Error('Invalid reviewed line');
  if((r.status==='uncertain')!==Boolean(r.uncertainty?.si&&r.uncertainty?.en))throw Error('Unmarked uncertainty');
 }
 const byKey=new Map(rows.map(r=>[key(r),r]));
 const output=Object.fromEntries(book.scenes.map(s=>[s.id,s.sinhala_ranges.flatMap(r=>r.lines.map((_,i)=>byKey.get(r.pdf_page+':'+(r.start_line+i)))).map(r=>r.reading+sep[r.join_after]).join('').trim()]));
 for(const move of proof.scene_carryovers){
  const i=book.scenes.findIndex(s=>s.id===move.from_scene);
  if(i<1||book.scenes[i-1].id!==move.to_previous_scene||typeof move.prefix!=='string'||!move.prefix.trim()||!output[move.from_scene].startsWith(move.prefix+' '))throw Error('Invalid scene carryover');
  output[move.from_scene]=output[move.from_scene].slice(move.prefix.length).trim();output[move.to_previous_scene]+=' '+move.prefix;
 }
 return output;
}
export function validateBook(book,story,entry=bookEntry(story?.id)){
 if(!entry||book?.schema_version!==1||book.id!==story?.id||book.quality!==entry.quality)throw Error('Invalid reference book');
 if(entry.adapter==='modern-draft')return validateModernBook(book,story,entry);
 const policy=entry.policy,enReceipt=story.sources.find(r=>r.kind==='commentary');
 if(entry.adapter!=='historic-ocr'||!enReceipt||book.source_en?.url!==enReceipt.url||book.source_en.sha256!==enReceipt.sha256||
   !/public.domain/i.test(book.source_en.rights??'')||book.source_en.paragraphs?.length!==policy.englishParagraphs||
   JSON.stringify(book.verse)!==JSON.stringify(story.verse)||Object.entries(policy.historic).some(([k,v])=>book.source_si?.[k]!==v)||
   book.proofreading?.reviewed_rows!==policy.reviewedRows||JSON.stringify(book.proofreading?.reviewed_lines?.filter(r=>r.status==='uncertain').map(r=>r.pdf_page+':'+r.ocr_line))!==JSON.stringify(policy.unresolved))throw Error('Invalid historical reader evidence');
 const en=book.scenes.flatMap(s=>s.english_paragraphs),si=book.scenes.flatMap(s=>s.sinhala_ranges.flatMap(r=>r.lines.map((_,i)=>r.pdf_page+':'+(r.start_line+i))));
 if(en.join(',')!==Array.from({length:book.source_en.paragraphs.length},(_,i)=>i+1).join(',')||new Set(si).size!==si.length||book.verse.text!==story.verse.text)throw Error('Book scope mismatch');
 if(book.scenes.some(s=>!s.sinhala_draft||!s.title.si||!s.title.en||!new RegExp('^illustrations/'+book.id+'/[a-z]+[.]webp$').test(s.image)))throw Error('Incomplete scene');
 const composed=composeReviewedScenes(book);for(const scene of book.scenes)if(scene.sinhala_draft!==composed[scene.id])throw Error('Reading differs from reviewed line source');
 for(const r of book.relations)if(!story.characters.some(c=>c.id===r.source)||!story.characters.some(c=>c.id===r.target)||!book.source_en.paragraphs[r.paragraph-1]?.includes(r.quote)||!book.scenes.some(s=>s.id===r.scene))throw Error('Invalid directed evidence');
 return book;
}
const words={
 si:{book:'පුස්කොළ පොත · සම්පූර්ණ කතාව',chapter:'කොටස',prev:'← පෙර පිටුව',next:'ඊළඟ පිටුව →',toc:'පටුන',bookmark:'☆ පිටු සලකුණ',marked:'★ සලකුණු කළා',day:'දිවා / රාත්‍රී',fullscreen:'පූර්ණ තිරය',source:'මුල් පිටු බලන්න ↗',original:'මුද්‍රිත පාඨයේ OCR පේළි',illustration:'AI නිර්මාණය කළ කතා දර්ශනයකි. ඓතිහාසික සාක්ෂියක් නොවේ.',canonical:'මුල් පාලි ගාථාව',meaning:'පැරණි ඉංග්‍රීසි අර්ථය (Chalmers, 1895)',note:'සංස්කාරක කියවීම',links:'සාක්ෂි සහිත දිශාත්මක සබැඳි',traditional:'අටුවාවේ සම්ප්‍රදායික සමෝධානය (ඓතිහාසික අනන්‍යතාවක් නොවේ)',find:'මේ පොත තුළ සොයන්න',translation:'1928 පැරණි සිංහල සංස්කරණය – මුල් පිටු සසඳා සකස් කළ කියවීම',english:'1895 Chalmers ඉංග්‍රීසි පරිවර්තනය',receipt:'මූලාශ්‍ර සටහන',no:'ගැළපීම් නැත',resume:'නැවත කියවීමට',scenes:'කොටස්',draft:'අවිනිශ්චිත කියවීම් 4ක්: අවසන් පරීක්ෂාව අවශ්‍යයි'},
 en:{book:'Puskola Potha · Full narrative',chapter:'Scene',prev:'← Previous page',next:'Next page →',toc:'Contents',bookmark:'☆ Bookmark page',marked:'★ Bookmarked',day:'Day / night',fullscreen:'Full screen',source:'Open original pages ↗',original:'Printed source OCR lines',illustration:'AI-generated narrative illustration, not historical evidence.',canonical:'Canonical Pāli stanza',meaning:'Historical English rendering (Chalmers, 1895)',note:'Editorial reading',links:'Evidence-linked directed relationships',traditional:'Traditional commentary identification (not historical identity)',find:'Search within this book',translation:'1928 Sinhala edition – visually compared reading',english:'Complete 1895 Chalmers English translation',receipt:'Source receipt',no:'No matches',resume:'Resume reading',scenes:'scenes',draft:'Four unresolved readings: specialist review required'}
};
export function renderBook(book,story,{lang,font,get,set,onScene}){
 const entry=bookEntry(story.id);if(!entry)throw Error('No released reader');
 if(entry.adapter==='modern-draft')return renderModernBook(book,story,{lang,font,get,set,onScene},entry);
 validateBook(book,story,entry);
 const w=words[lang],e=(tag,text,attrs={})=>{const n=document.createElement(tag);if(text!=null)n.textContent=text;for(const [k,v]of Object.entries(attrs))n.setAttribute(k,v);return n;};
 const button=(text,fn,attrs={})=>{const b=e('button',text,{type:'button',...attrs});b.onclick=fn;return b;};
 const link=(text,url)=>e('a',text,{href:url,target:'_blank',rel:'noopener noreferrer'});
 const key=book.id+':page',partKey=book.id+':leaf',themeKey=book.id+':paper',markKey=book.id+':bookmark';
 const stored=get(key,'-1');let active=stored==='-1'?-1:sceneIndex(book,stored),night=get(themeKey,document.documentElement.dataset.color==='dark'?'night':'day')==='night';
 const root=e('section',null,{class:'puskola-book',id:'puskola-book','aria-label':w.book,tabindex:'0'});
 root.dataset.paper=night?'night':'day';
 const mast=e('div',null,{class:'puskola-mast'}),nav=e('div',null,{class:'puskola-controls'}),footer=e('div',null,{class:'puskola-footer'}),find=e('input',null,{type:'search',placeholder:w.find,'aria-label':w.find}),results=e('div',null,{class:'puskola-results','aria-live':'polite'}),toc=e('select',null,{'aria-label':w.toc}),margin=e('div',null,{class:'puskola-source-margin'});
 const si=lang==='si',sourcePanel=e('details',null,{class:'puskola-source-panel'});
 sourcePanel.append(e('summary',si?'මූලාශ්‍ර හා සාක්ෂි':'Source & evidence'),margin);
 mast.append(e('div',null,{class:'puskola-ornament','aria-hidden':'true'}),e('h3',w.book),e('p',story.title[lang],{class:'puskola-title'}),e('p',w.draft,{class:'puskola-status',role:'note'}));
 book.scenes.forEach((scene,i)=>toc.append(e('option',(i+1)+' · '+scene.title[lang],{value:i})));
 const chapters=book.scenes.map(scene=>{
   const texts=si?[scene.sinhala_draft]:scene.english_paragraphs.map(n=>book.source_en.paragraphs[n-1]);
   const blocks=texts.map(text=>({text,label:scene.title[lang],kind:'puskola-paragraph',lang}));
   if(scene.id==='teaching'){blocks.push({text:book.verse.text,label:w.canonical,kind:'puskola-verse',lang:'pi-Latn'},{text:book.source_en.paragraphs[6],label:w.meaning,lang:'en'});}
   return {title:scene.title[lang],image:'./'+scene.image,imageCaption:w.illustration,blocks};
 });
 const counter=e('span',null,{class:'puskola-counter','aria-live':'polite'}),progress=e('progress',null,{max:1,value:0,'aria-label':w.resume});
 let bookView;
 const previous=button(w.prev,()=>bookView.turn(-1)),next=button(w.next,()=>bookView.turn(1));
 const mark=button(w.bookmark,()=>{set(markKey,get(markKey,'')===String(active)?'':String(active));paintMark();});
 const applyPaper=isNight=>{night=Boolean(isNight);set(themeKey,night?'night':'day');root.dataset.paper=night?'night':'day';theme.setAttribute('aria-pressed',String(night));};
 const theme=button(w.day,()=>applyPaper(!night),{'aria-pressed':String(night)});
 root.syncPaper=applyPaper;
 const full=button(w.fullscreen,async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else await root.requestFullscreen();}catch{root.classList.toggle('expanded');}});
 function paintMark(){const marked=get(markKey,'')===String(active);mark.textContent=marked?w.marked:w.bookmark;mark.setAttribute('aria-pressed',String(marked));}
 function paintEvidence(scene){
  margin.replaceChildren(e('p',book.quality_note[lang],{class:'edition-note'}),e('p',book.variant_note[lang],{class:'edition-note'}));
  if(!scene)return;
  const sceneRows=book.proofreading.reviewed_lines.filter(row=>scene.sinhala_ranges.some(r=>r.pdf_page===row.pdf_page&&row.ocr_line>=r.start_line&&row.ocr_line<=r.end_line));
  const uncertain=sceneRows.filter(r=>r.status==='uncertain');
  if(uncertain.length){const note=e('aside',null,{class:'puskola-proof-alert',role:'note'});note.append(e('strong',lang==='si'?'අවිනිශ්චිත පාඨ කියවීම්':'Unresolved source readings'));for(const row of uncertain){note.append(e('p','PDF '+row.pdf_page+' · '+row.ocr_line+' — '+row.uncertainty[lang]));const verify=makeCorrectionButton(book,row,lang,root);if(verify)note.append(verify);}margin.append(note);}
  if(scene.id==='identification'){margin.append(e('h5',w.traditional));for(const id of book.identifications){const figure=story.characters.find(c=>c.id===id.figure);margin.append(e('p',figure.name[lang]+' → '+id.identified_as[lang]));}margin.append(e('h5',w.note),e('p',book.editorial[lang]));}
  if(book.relations.some(r=>r.scene===scene.id)){const d=e('details');d.append(e('summary',w.links));for(const r of book.relations.filter(r=>r.scene===scene.id)){const name=id=>story.characters.find(c=>c.id===id).name[lang];d.append(e('p',name(r.source)+' → '+r.label[lang]+' → '+name(r.target)),e('p',r.quote,{lang:'en',class:'puskola-evidence'}),e('small','Chalmers ¶'+r.paragraph));}margin.append(d);}
  const source=e('details');source.append(e('summary',w.receipt),e('p','1928 · '+scene.sinhala_ranges.map(r=>'p. '+r.print_page+' / PDF '+r.pdf_page+' · '+r.start_line+'–'+r.end_line).join('; ')),link(w.source,book.source_si.url),e('p','Chalmers 1895 · ¶'+scene.english_paragraphs.join(', ')),link('Chalmers ↗',book.source_en.url),e('p',w.draft,{class:'puskola-edition'}));
  const raw=e('details');raw.append(e('summary',w.original));for(const r of scene.sinhala_ranges)raw.append(e('pre',r.lines.join('\n'),{lang:'si',class:'puskola-ocr'}));source.append(raw);
  const reviewed=e('details');reviewed.append(e('summary',lang==='si'?'පේළියෙන් පේළියට මුල් පිටු සසඳීම':'Line-by-line visual review'));
  for(const row of sceneRows){const item=e('div',null,{class:'puskola-proof-row','data-proof-status':row.status});item.append(e('small','PDF '+row.pdf_page+' · '+row.ocr_line+(row.status==='uncertain'?' ⚠':'')),e('p',row.reading,{lang:'si'}));if(row.uncertainty){item.append(e('p',row.uncertainty[lang]));const verify=makeCorrectionButton(book,row,lang,root);if(verify)item.append(verify);}reviewed.append(item);}source.append(reviewed);
  const fac=e('details');fac.append(e('summary',lang==='si'?'පැරණි මුද්‍රිත පිටු':'Original printed facsimiles'));
  for(const r of scene.sinhala_ranges){const f=book.source_si.facsimiles.find(x=>x.pdf_page===r.pdf_page);if(f){fac.append(e('p','1928 · p. '+f.print_page),link(lang==='si'?'විශාල මුල් පිටුව ↗':'Open high-resolution facsimile ↗','./'+f.path),e('img',null,{src:'./'+f.path,alt:'1928 · p. '+f.print_page,loading:'lazy',class:'puskola-facsimile'}));}}
  source.append(fac);margin.append(source);
  if(scene.id==='teaching'){const related=e('details');related.append(e('summary',lang==='si'?'සංස්කාරක තේමා සබැඳි · ත්‍රිපිටකය':'Editorial thematic links · Tipiṭaka'));for(const rel of book.related){related.append(e('p',rel.ref+' · '+rel.label[lang]),link('Pāli ↗',rel.source_pali),document.createTextNode(' · '),link('සිංහල ↗',rel.source_sinhala));}margin.append(related);}

 }
 bookView=physicalBook({story,title:story.title[lang],subtitle:book.verse.ref,lang,chapters,coverImage:'./'+book.scenes[0].image,start:{scene:active,part:Number(get(partKey,'-1'))},onChange:meta=>{
   active=meta.scene;set(key,String(active));set(partKey,String(meta.part));root.dataset.scene=active<0?'cover':book.scenes[active].id;
   if(active>=0)toc.value=String(active);counter.textContent=(si?'පිටුව ':'Page ')+(meta.readingIndex??meta.index+1)+' / '+(meta.readingCount??meta.count);progress.max=meta.readingCount??meta.count;progress.value=meta.readingIndex??meta.index+1;
   previous.disabled=meta.index===0;next.disabled=meta.index===meta.count-1;paintMark();paintEvidence(book.scenes[active]);onScene?.(active);
 }});
 nav.append(toc,mark,theme,full,find,results);footer.append(previous,counter,progress,next);root.append(mast,nav,bookView.host,footer,sourcePanel);
 // Scholar mode exists only for this existing source-complete provisional
 // volume. The normal physical reader and its original Verify 1 Line modal
 // remain mounted, preserving exact reading position, page turns and flags.
 let desk=null;
 const launch=button(si?'පර්යේෂණ මේසය ↗':'Scholar desk ↗',()=>openDesk(),{class:'scholar-launch','data-scholar-launch':'','aria-expanded':'false','aria-controls':'scholar-desk'});
 mast.append(launch);
 function deskURL(state){
  const url=new URL(location.href);
  for(const k of ['desk','deskScene','deskPage','proof'])url.searchParams.delete(k);
  if(state){url.searchParams.set('desk','scholar');url.searchParams.set('deskScene',state.scene);url.searchParams.set('deskPage',state.page);url.searchParams.set('proof',state.line);}
  history.replaceState({},'',url);
 }
 function closeDesk(){
  desk?.remove();desk=null;root.dataset.scholar='closed';launch.setAttribute('aria-expanded','false');deskURL(null);
  bookView.relayout();requestAnimationFrame(()=>launch.focus({preventScroll:true}));
 }
 function openDesk(initial=null){
  if(desk)return;
  const state=initial??{scene:active>=0?book.scenes[active].id:undefined};
  desk=renderScholarDesk(book,story,{lang,initial:state,onState:deskURL,onClose:closeDesk});
  if(!desk)return;
  desk.id='scholar-desk';root.append(desk);root.dataset.scholar='open';launch.setAttribute('aria-expanded','true');
  if(initial===null)requestAnimationFrame(()=>{desk?.scrollIntoView({block:'start',behavior:'instant'});desk?.querySelector('[data-scholar-close]')?.focus({preventScroll:true});});
 }
 const url=new URL(location.href);
 if(url.searchParams.get('desk')==='scholar')openDesk({scene:url.searchParams.get('deskScene'),page:url.searchParams.get('deskPage'),line:url.searchParams.get('proof')});
 toc.onchange=()=>bookView.goScene(Number(toc.value));
 root.addEventListener('keydown',ev=>{if(root.dataset.scholar==='open'||ev.defaultPrevented||['INPUT','SELECT','BUTTON','A','TEXTAREA'].includes(ev.target.tagName))return;if(ev.key==='ArrowLeft'||ev.key==='ArrowRight'){ev.preventDefault();bookView.turn(ev.key==='ArrowLeft'?-1:1);}});
 find.oninput=()=>{const q=find.value.trim().toLocaleLowerCase();results.replaceChildren();if(!q)return;const matches=book.scenes.map((s,i)=>[s,i]).filter(([s])=>[s.sinhala_draft,s.title.si,s.title.en,...s.english_paragraphs.map(p=>book.source_en.paragraphs[p-1])].some(x=>x.toLocaleLowerCase().includes(q)));if(!matches.length)results.append(e('span',w.no));for(const [s,i]of matches)results.append(button(s.title[lang],()=>{bookView.goScene(i);find.value='';results.replaceChildren();}));};
 root.dispose=bookView.dispose;root.relayout=bookView.relayout;requestAnimationFrame(bookView.mount);return root;
}
