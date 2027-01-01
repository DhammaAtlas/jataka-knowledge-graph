// Source-separated modern draft adapter. Each released book supplies its own
// pinned historic scope and edition-specific presentation through the manifest.
import {physicalBook} from './physical-book.mjs';
import {bookEntry} from './book-manifest.mjs';
const same=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
const sha=/^[a-f0-9]{64}$/;
const seq=n=>Array.from({length:n},(_,i)=>i+1);
export function validateModernBook(book,story,entry){
 const policy=entry?.policy,en=story?.sources?.find(r=>r.kind==='commentary'),archive=book?.source_en?.archive;
 const expected=seq(policy?.englishParagraphs??0);
 if(!policy||entry.adapter!=='modern-draft'||!en||book?.id!==story.id||book.schema_version!==1||book.quality!==entry.quality||
   (policy.entryScope!==undefined&&book.entry_scope!==policy.entryScope)|| (policy.entryScope===undefined&&book.entry_scope!==undefined)||
   book.source_en.sha256!==en.sha256||book.source_en.url!==en.url||archive?.title!==en.archive_title||
   !/public.domain/i.test(book.source_en.rights??'')||
   !same(archive.pages,en.archive_pali_markers)||!same(archive.englishPages,en.archive_english_markers)||
   !Array.isArray(archive.paragraphs)||archive.paragraphs.length!==en.archive_paragraph_count||archive.paragraphs.length!==expected.length||
   archive.paragraphs.some(x=>typeof x!=='string'||!x.trim())||
   !Array.isArray(book.scenes)||!same(book.scenes.flatMap(s=>s.english_paragraphs),expected)||new Set(book.scenes.map(s=>s.id)).size!==book.scenes.length||
   !same(book.verse,story.verse)||book.modern_sinhala?.status!=='complete_modern_translation_draft_ai_reviewed_not_certified'||
   book.modern_sinhala.source_sha256!==en.sha256||!same(book.modern_sinhala.paragraphs?.map(p=>p.n),expected)||
   book.modern_sinhala.paragraphs.some(p=>typeof p.si!=='string'||!p.si.trim()||!sha.test(p.source_paragraph_sha256??''))||
   !Array.isArray(book.relations)||book.relations.length!==0||!policy.historic||
   Object.entries(policy.historic).some(([k,v])=>!same(book.source_si?.[k],v))||
   book.source_si.status!=='link_only_ocr_needs_manual_review'||book.source_si.review?.certified!==0||
   Object.hasOwn(book.source_si,'rows')||Object.hasOwn(book.source_si,'facsimiles')||
   !book.modern_sinhala.label?.si?.includes(String(book.source_si.year))||!book.modern_sinhala.label?.en?.includes('not a transcription'))throw Error('Invalid source-separated modern reader');
 const art=book.artwork;
 if(!art||!policy.artwork||!same(Object.keys(art).sort(),Object.keys(policy.artwork).sort())||
    book.cover_image!==art[policy.cover]?.path)throw Error('Invalid modern reader artwork');
 for(const [k,path] of Object.entries(policy.artwork)){
   const item=art[k];
   if(item?.path!==path||!path.startsWith('illustrations/'+book.id+'/')||!sha.test(item.asset?.sha256??'')||
      !['archival_editorial_illustration','ai_editorial_illustration'].includes(item.kind)||
      !['width','height','bytes'].every(x=>Number.isSafeInteger(item.asset?.[x])&&item.asset[x]>0))throw Error('Invalid modern reader artwork');
 }
 for(const s of book.scenes){
   if(!s.id||!s.title?.si||!s.title?.en||!s.english_paragraphs.length||!Array.isArray(s.artwork)||s.artwork.some(k=>!Object.hasOwn(art,k)))throw Error('Invalid chapter');
 }
 return book;
}
export function validateJa3Book(book,story){if(story?.id!=='ja3')throw Error('Invalid JA3 source');return validateModernBook(book,story,bookEntry('ja3'));}
const e=(tag,text,attrs={})=>{const n=document.createElement(tag);if(text!=null)n.textContent=text;for(const [k,v]of Object.entries(attrs))n.setAttribute(k,v);return n;};
const btn=(text,fn,attrs={})=>{const b=e('button',text,{type:'button',...attrs});b.onclick=fn;return b;};
const link=(text,url)=>e('a',text,{href:url,target:'_blank',rel:'noopener noreferrer'});
// Preserve legacy preference; use only grounded, explicitly mapped same-scene additions.
export function selectSceneArtwork(book,scene,preferred){
 const match=k=>{const art=book.artwork[k];return art?.grounding?.paragraphs?.length&&art.grounding.paragraphs.every(p=>scene.english_paragraphs.includes(p.ordinal))?art:null;};
 return (scene.artwork.includes(preferred)?book.artwork[preferred]:null)??scene.artwork.map(match).find(Boolean)??null;
}
export function renderModernBook(book,story,{lang,get,set,onScene},entry=bookEntry(story.id)){
 validateModernBook(book,story,entry);const policy=entry.policy;const si=lang==='si',key=book.id+':page',partKey=book.id+':leaf',nightKey=book.id+':paper',markKey=book.id+':bookmark';
 const t=(s,en)=>si?s:en;const texts=si?book.modern_sinhala.paragraphs.map(p=>p.si):book.source_en.archive.paragraphs;
 const root=e('section',null,{class:'puskola-book',id:'puskola-book','data-reader-edition':book.id+'-modern-translation','aria-label':policy.readerLabel?.[lang]??story.title[lang],tabindex:'0'});
 let night=get(nightKey,document.documentElement.dataset.color==='dark'?'night':'day')==='night',active=Number(get(key,'-1')),bookView;root.dataset.paper=night?'night':'day';
 const mast=e('div',null,{class:'puskola-mast'}),nav=e('div',null,{class:'puskola-controls'}),footer=e('div',null,{class:'puskola-footer'}),toc=e('select',null,{'aria-label':t('පටුන','Contents')}),find=e('input',null,{type:'search',placeholder:t('මේ පොත තුළ සොයන්න','Search within this book'),'aria-label':t('මේ පොත තුළ සොයන්න','Search within this book')}),results=e('div',null,{class:'puskola-results','aria-live':'polite'});
 const coverNote=t(book.modern_sinhala.label.si,policy.englishDisclosure??book.modern_sinhala.label.en);
 mast.append(e('h3',policy.entryScope==='abridged_cross_reference'?t('පුස්කොළ පොත · සංක්ෂිප්ත සටහන','Puskola Potha · Complete abridged entry'):t('පුස්කොළ පොත · සම්පූර්ණ කතාව','Puskola Potha · Complete narrative')),e('p',story.title[lang],{class:'puskola-title'}),e('p',coverNote,{class:'puskola-status',role:'note','data-edition-disclosure':''}));
 book.scenes.forEach((s,i)=>toc.append(e('option',(i+1)+' · '+s.title[lang],{value:String(i)})));
 const chapters=book.scenes.map(s=>{
   const blocks=s.english_paragraphs.map(n=>({text:texts[n-1],label:n===policy.verseParagraph?t('නව සිංහල අර්ථය · ගාථාව','Chalmers English verse'):s.title[lang],kind:'puskola-paragraph',lang}));
   if(s.id===policy.teachingScene)blocks.push({text:book.verse.text,label:t('කැනොනික පාලි ගාථාව · '+book.verse.ref,'Canonical Pāli verse · '+book.verse.ref),kind:'puskola-verse',lang:'pi-Latn'});
   const preferred=policy.sceneArt??policy.archivalArt;
   const art=selectSceneArtwork(book,s,preferred);
   return {title:s.title[lang],blocks,...(art?{image:'./'+art.path,imageAlt:art.alt[lang],imageCaption:art.label[lang],imageKind:art.kind,imageStory:book.id,imageWidth:art.asset.width,imageHeight:art.asset.height}:{})};
 });
 const margin=e('div',null,{class:'puskola-source-margin'}),sourcePanel=e('details',null,{class:'puskola-source-panel'});
 sourcePanel.append(e('summary',t('මූලාශ්‍ර හා සාක්ෂි','Source & evidence')),margin);
 const paintEvidence=scene=>{
   const {review:r,scope,year}=book.source_si;
   margin.replaceChildren(e('p',coverNote,{class:'edition-note'}),e('p',t(year+' මුල් සිංහල මූලාශ්‍රය: '+r.rows+' OCR පේළි, '+r.provisional+' තාවකාලික කියවීම්, '+r.uncertain+' අවිනිශ්චිත, '+r.nontext+' පාඨ නොවන පේළි'+(r.boundaries?', කතා මායිම් '+r.boundaries:'')+'. සහතික කළ පේළි '+r.certified+'.',year+' historic Sinhala: '+r.rows+' OCR rows; '+r.provisional+' provisional, '+r.uncertain+' uncertain, '+r.nontext+' non-text'+(r.boundaries?', '+r.boundaries+' story boundaries':'')+', '+r.certified+' certified.'),{class:'edition-note','data-historic-review':String(r.uncertain)}),link(t(year+' මූලාශ්‍රය ↗',year+' historic source ↗'),book.source_si.url),e('p','PDF '+scope.start.join(':')+'–'+scope.end.join(':'),{class:'quiet'}),e('p',(policy.sourceCaption??book.source_en.title)+' · ¶ '+(scene?.english_paragraphs.join(', ')??'1–'+policy.englishParagraphs)),link(policy.sourceLink?.[lang]??t('ඉංග්‍රීසි මුල් පිටපත ↗','English edition ↗'),book.source_en.url),link(t('මුල් පාලි ගාථාව ↗','Canonical Pāli ↗'),story.sources.find(r=>r.kind==='pali').url));
   if(policy.editionNote?.[lang])margin.append(e('p',policy.editionNote[lang],{class:'quiet'}));
   if(scene?.artwork.length)for(const k of scene.artwork){const a=book.artwork[k];margin.append(e('p',a.label[lang]+' · '+a.credit[lang]),link(t('චිත්‍රය බලන්න ↗','View illustration ↗'),'./'+a.path));}
 };
 const counter=e('span',null,{class:'puskola-counter','aria-live':'polite'}),progress=e('progress',null,{max:'1',value:'0','aria-label':t('කියවීමේ ප්‍රගතිය','Reading progress')});
 const prev=btn(t('← පෙර පිටුව','← Previous page'),()=>bookView.turn(-1)),next=btn(t('ඊළඟ පිටුව →','Next page →'),()=>bookView.turn(1));
 const mark=btn(t('☆ පිටු සලකුණ','☆ Bookmark page'),()=>{set(markKey,get(markKey,'')===String(active)?'':String(active));paintMark();});
 function paintMark(){mark.textContent=get(markKey,'')===String(active)?t('★ සලකුණු කළා','★ Bookmarked'):t('☆ පිටු සලකුණ','☆ Bookmark page');mark.setAttribute('aria-pressed',String(get(markKey,'')===String(active)));}
 const applyPaper=isNight=>{night=Boolean(isNight);set(nightKey,night?'night':'day');root.dataset.paper=night?'night':'day';theme.setAttribute('aria-pressed',String(night));};
 const theme=btn(t('දිවා / රාත්‍රී','Day / night'),()=>applyPaper(!night),{'aria-pressed':String(night)});
 root.syncPaper=applyPaper;
 const full=btn(t('පූර්ණ තිරය','Full screen'),async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else await root.requestFullscreen();}catch{root.classList.toggle('expanded');}});
 bookView=physicalBook({story,title:story.title[lang],subtitle:book.verse.ref,lang,chapters,coverImage:'./'+book.cover_image,start:{scene:Number.isInteger(active)&&active>=-1&&active<chapters.length?active:-1,part:Number(get(partKey,'-1'))},onChange:meta=>{
   active=meta.scene;set(key,String(active));set(partKey,String(meta.part));root.dataset.scene=active<0?'cover':book.scenes[active]?.id??'end';if(active>=0)toc.value=String(active);
   counter.textContent=t('පිටුව ','Page ')+(meta.readingIndex??meta.index+1)+' / '+(meta.readingCount??meta.count);progress.max=meta.readingCount??meta.count;progress.value=meta.readingIndex??meta.index+1;prev.disabled=meta.index===0;next.disabled=meta.index===meta.count-1;paintMark();paintEvidence(book.scenes[active]);onScene?.(active);
 }});
 toc.onchange=()=>bookView.goScene(Number(toc.value));find.oninput=()=>{const q=find.value.trim().toLocaleLowerCase();results.replaceChildren();if(!q)return;for(const [i,s]of book.scenes.entries())if([s.title[lang],...s.english_paragraphs.map(n=>texts[n-1])].some(x=>x.toLocaleLowerCase().includes(q)))results.append(btn(s.title[lang],()=>{bookView.goScene(i);find.value='';results.replaceChildren();}));if(!results.children.length)results.append(e('span',t('ගැළපීම් නැත','No matches')));};
 root.addEventListener('keydown',ev=>{if(ev.defaultPrevented||['INPUT','SELECT','BUTTON','A','TEXTAREA'].includes(ev.target.tagName))return;if(ev.key==='ArrowLeft'||ev.key==='ArrowRight'){ev.preventDefault();bookView.turn(ev.key==='ArrowLeft'?-1:1);}});
 nav.append(toc,mark,theme,full,find,results);footer.append(prev,counter,progress,next);root.append(mast,nav,bookView.host,footer,sourcePanel);root.dispose=bookView.dispose;root.relayout=bookView.relayout;requestAnimationFrame(bookView.mount);return root;
}

export function renderJa3Book(book,story,options){validateJa3Book(book,story);return renderModernBook(book,story,options,bookEntry('ja3'));}
