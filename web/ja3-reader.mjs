// JA3 vertical slice only. The historical JA28 reader and its proofreading
// gate remain independent. The later per-story architecture refactor is separate.
import {physicalBook} from './physical-book.mjs';
const same=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
const seq=Array.from({length:15},(_,i)=>i+1);
const historicalPin={
 url:'https://tipitaka.lk/library/1878',pdf_sha256:'cb2745a7bf29eec2461d0b10d792c394a3b021a3f776fbc8ee3a82a9aaf84390',
 ocr_sha256:'7a9dc09fd20493af49fa771a3cc1be6330a427d7f416dc221c423e22265bd49d',
 scope:{start:[77,16],end:[79,30],next_heading:[79,32]},review:{rows:97,provisional:25,uncertain:70,nontext:2,certified:0},status:'link_only_ocr_needs_manual_review'
};
export function validateJa3Book(book,story){
 const en=story.sources.find(r=>r.kind==='commentary'),archive=book?.source_en?.archive;
 if(story.id!=='ja3'||book?.id!=='ja3'||book.schema_version!==1||book.quality!=='full_english_modern_sinhala_draft'||
   book.source_en.sha256!==en.sha256||book.source_en.url!==en.url||archive.title!==en.archive_title||
   !same(archive.pages,en.archive_pali_markers)||!same(archive.englishPages,en.archive_english_markers)||
   archive.paragraphs.length!==en.archive_paragraph_count||archive.paragraphs.some(x=>typeof x!=='string'||!x.trim())||
   !same(book.scenes.flatMap(s=>s.english_paragraphs),seq)||new Set(book.scenes.map(s=>s.id)).size!==book.scenes.length||
   !same(book.verse,story.verse)||book.modern_sinhala.status!=='complete_modern_translation_draft_ai_reviewed_not_certified'||
   book.modern_sinhala.source_sha256!==en.sha256||!same(book.modern_sinhala.paragraphs.map(p=>p.n),seq)||
   book.modern_sinhala.paragraphs.some(p=>typeof p.si!=='string'||!p.si.trim())||
   book.relations.length!==0||Object.entries(historicalPin).some(([k,v])=>!same(book.source_si[k],v))||
   !book.modern_sinhala.label?.si?.includes('1928')||!book.modern_sinhala.label?.en?.includes('not a transcription'))throw Error('Invalid source-separated JA3 reader');
 for(const s of book.scenes){
   if(!s.id||!s.title.si||!s.title.en||!s.english_paragraphs.length||s.artwork.some(k=>!book.artwork[k]))throw Error('Invalid chapter');
 }
 if(book.cover_image!==book.artwork.mural.path||book.artwork.archival.path!=='illustrations/ja3/ja3-babbitt-young-1912-p017.webp'||book.artwork.mural.path!=='illustrations/ja3/ja3-golden-bowl-mural.webp')throw Error('Invalid JA3 artwork');
 return book;
}
const e=(tag,text,attrs={})=>{const n=document.createElement(tag);if(text!=null)n.textContent=text;for(const [k,v]of Object.entries(attrs))n.setAttribute(k,v);return n;};
const btn=(text,fn,attrs={})=>{const b=e('button',text,{type:'button',...attrs});b.onclick=fn;return b;};
const link=(text,url)=>e('a',text,{href:url,target:'_blank',rel:'noopener noreferrer'});
export function renderJa3Book(book,story,{lang,get,set,onScene}){
 validateJa3Book(book,story);const si=lang==='si',key=book.id+':page',partKey=book.id+':leaf',nightKey=book.id+':paper',markKey=book.id+':bookmark';
 const t=(s,en)=>si?s:en;const texts=si?book.modern_sinhala.paragraphs.map(p=>p.si):book.source_en.archive.paragraphs;
 const root=e('section',null,{class:'puskola-book',id:'puskola-book','data-reader-edition':'ja3-modern-translation','aria-label':t('සෙරිවාණිජ සම්පූර්ණ කතාව','Complete Serivāṇija narrative'),tabindex:'0'});
 let night=get(nightKey,'day')==='night',active=Number(get(key,'-1')),bookView;root.dataset.paper=night?'night':'day';
 const mast=e('div',null,{class:'puskola-mast'}),nav=e('div',null,{class:'puskola-controls'}),footer=e('div',null,{class:'puskola-footer'}),toc=e('select',null,{'aria-label':t('පටුන','Contents')}),find=e('input',null,{type:'search',placeholder:t('මේ පොත තුළ සොයන්න','Search within this book'),'aria-label':t('මේ පොත තුළ සොයන්න','Search within this book')}),results=e('div',null,{class:'puskola-results','aria-live':'polite'});
 const coverNote=t(book.modern_sinhala.label.si,'Complete 1895 English edition. Sinhala is a separately labelled new translation draft; the 1928 Sinhala source remains under review.');
 mast.append(e('h3',t('පුස්කොළ පොත · සම්පූර්ණ කතාව','Puskola Potha · Complete narrative')),e('p',story.title[lang],{class:'puskola-title'}),e('p',coverNote,{class:'puskola-status',role:'note','data-edition-disclosure':''}));
 book.scenes.forEach((s,i)=>toc.append(e('option',(i+1)+' · '+s.title[lang],{value:String(i)})));
 const chapters=book.scenes.map(s=>{
   const blocks=s.english_paragraphs.map(n=>({text:texts[n-1],label:n===13?t('නව සිංහල අර්ථය · ගාථාව','Chalmers English verse'):s.title[lang],kind:'puskola-paragraph',lang}));
   if(s.id==='teaching')blocks.push({text:book.verse.text,label:t('කැනොනික පාලි ගාථාව · '+book.verse.ref,'Canonical Pāli verse · '+book.verse.ref),kind:'puskola-verse',lang:'pi-Latn'});
   const art=s.artwork.includes('archival')?book.artwork.archival:null;
   return {title:s.title[lang],blocks,...(art?{image:'./'+art.path,imageAlt:art.alt[lang],imageCaption:art.label[lang],imageKind:art.kind,imageStory:'ja3',imageWidth:art.asset.width,imageHeight:art.asset.height}:{})};
 });
 const margin=e('div',null,{class:'puskola-source-margin'}),sourcePanel=e('details',null,{class:'puskola-source-panel'});
 sourcePanel.append(e('summary',t('මූලාශ්‍ර හා සාක්ෂි','Source & evidence')),margin);
 const paintEvidence=scene=>{
   margin.replaceChildren(e('p',coverNote,{class:'edition-note'}),e('p',t('1928 මුල් සිංහල මූලාශ්‍රය: 97 OCR පේළි, 25 තාවකාලික කියවීම්, 70 අවිනිශ්චිත, 2 පාඨ නොවන පේළි. සහතික කළ පේළි 0.','1928 historic Sinhala: 97 OCR rows; 25 provisional, 70 uncertain, 2 non-text, 0 certified.'),{class:'edition-note','data-historic-review':'70'}),link(t('1928 මූලාශ්‍රය ↗','1928 historic source ↗'),book.source_si.url),e('p','PDF 77:16–79:30',{class:'quiet'}),e('p','Chalmers 1895 · ¶ '+(scene?.english_paragraphs.join(', ')??'1–15')),link(t('1895 ඉංග්‍රීසි මුල් පිටපත ↗','1895 English edition ↗'),book.source_en.url),link(t('මුල් පාලි ගාථාව ↗','Canonical Pāli ↗'),story.sources.find(r=>r.kind==='pali').url));
   if(si)margin.append(e('p','ෆාර්තිං යනු 1895 ඉංග්‍රීසි සංස්කරණයේ ව්‍යවහාර කළ මුදල් නාමයකි; නූතන මුදල් පරිවර්තනයක් නොවේ.',{class:'quiet'}));
   else margin.append(e('p','Farthing is the English edition’s denomination, not a conversion into modern currency.',{class:'quiet'}));
   if(scene?.artwork.length)for(const k of scene.artwork){const a=book.artwork[k];margin.append(e('p',a.label[lang]+' · '+a.credit[lang]),link(t('චිත්‍රය බලන්න ↗','View illustration ↗'),'./'+a.path));}
 };
 const counter=e('span',null,{class:'puskola-counter','aria-live':'polite'}),progress=e('progress',null,{max:'1',value:'0','aria-label':t('කියවීමේ ප්‍රගතිය','Reading progress')});
 const prev=btn(t('← පෙර පිටුව','← Previous page'),()=>bookView.turn(-1)),next=btn(t('ඊළඟ පිටුව →','Next page →'),()=>bookView.turn(1));
 const mark=btn(t('☆ පිටු සලකුණ','☆ Bookmark page'),()=>{set(markKey,get(markKey,'')===String(active)?'':String(active));paintMark();});
 function paintMark(){mark.textContent=get(markKey,'')===String(active)?t('★ සලකුණු කළා','★ Bookmarked'):t('☆ පිටු සලකුණ','☆ Bookmark page');mark.setAttribute('aria-pressed',String(get(markKey,'')===String(active)));}
 const theme=btn(t('දිවා / රාත්‍රී','Day / night'),()=>{night=!night;set(nightKey,night?'night':'day');root.dataset.paper=night?'night':'day';theme.setAttribute('aria-pressed',String(night));},{'aria-pressed':String(night)});
 const full=btn(t('පූර්ණ තිරය','Full screen'),async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else await root.requestFullscreen();}catch{root.classList.toggle('expanded');}});
 bookView=physicalBook({story,title:story.title[lang],subtitle:book.verse.ref,lang,chapters,coverImage:'./'+book.cover_image,start:{scene:Number.isInteger(active)&&active>=-1&&active<chapters.length?active:-1,part:Number(get(partKey,'-1'))},onChange:meta=>{
   active=meta.scene;set(key,String(active));set(partKey,String(meta.part));root.dataset.scene=active<0?'cover':book.scenes[active]?.id??'end';if(active>=0)toc.value=String(active);
   counter.textContent=t('පිටුව ','Page ')+(meta.readingIndex??meta.index+1)+' / '+(meta.readingCount??meta.count);progress.max=meta.readingCount??meta.count;progress.value=meta.readingIndex??meta.index+1;prev.disabled=meta.index===0;next.disabled=meta.index===meta.count-1;paintMark();paintEvidence(book.scenes[active]);onScene?.(active);
 }});
 toc.onchange=()=>bookView.goScene(Number(toc.value));find.oninput=()=>{const q=find.value.trim().toLocaleLowerCase();results.replaceChildren();if(!q)return;for(const [i,s]of book.scenes.entries())if([s.title[lang],...s.english_paragraphs.map(n=>texts[n-1])].some(x=>x.toLocaleLowerCase().includes(q)))results.append(btn(s.title[lang],()=>{bookView.goScene(i);find.value='';results.replaceChildren();}));if(!results.children.length)results.append(e('span',t('ගැළපීම් නැත','No matches')));};
 root.addEventListener('keydown',ev=>{if(ev.defaultPrevented||['INPUT','SELECT','BUTTON','A','TEXTAREA'].includes(ev.target.tagName))return;if(ev.key==='ArrowLeft'||ev.key==='ArrowRight'){ev.preventDefault();bookView.turn(ev.key==='ArrowLeft'?-1:1);}});
 nav.append(toc,mark,theme,full,find,results);footer.append(prev,counter,progress,next);root.append(mast,nav,bookView.host,footer,sourcePanel);root.dispose=bookView.dispose;root.relayout=bookView.relayout;requestAnimationFrame(bookView.mount);return root;
}
