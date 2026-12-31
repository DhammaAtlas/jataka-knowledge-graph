import {paramiNames,editorialParami,filterParami} from './parami-library.mjs';
import {validateThreads,threadState} from './samsara-thread.mjs';
import {mountCosmos,navigateFeatured} from './hero-constellation.mjs';
import {physicalBook} from './physical-book.mjs';
import {validateIllustrationIndex,resolveIllustration} from './illustration-model.mjs';
import {catalogueSlots,adjacentBooks,searchCatalogueSlots,coverIdentity} from './heritage-model.mjs';
import {bookIndex,renderBook} from './puskola-book.mjs';
import {bookEntry} from './book-manifest.mjs';
import {createBookLoader} from './book-loader.mjs';
import {renderLinkedNarrative,createLinkedNarrativeLoader} from './linked-narrative.mjs';
import {bindVerification,filterLibrary,constellation} from './museum-model.mjs';
import {orbitStep,projectAtlas,themesInOtherStories,commentaryLocator,characterSourceLinks} from './atlas-perspective.mjs';
import {findStories,hasFamilyReader,readLocator,shapeGraph,validateCorpus} from './model.mjs';
const $=q=>document.querySelector(q);
const strings={
 si:{skip:'ප්‍රධාන අන්තර්ගතයට',kicker:'කතා · චරිත · මූලාශ්‍ර',hero:'ජාතක කතා\nනව ඇසකින්',intro:'කතා කියවන්න. ඒවායේ චරිත හා තීරණ අනුගමනය කරන්න. පාලි ගාථා සහ පසුකාලීන කතා විස්තර වෙන වෙනම බලන්න.',browse:'කතා ගවේෂණය කරන්න ↓',library:'කතා එකතුව',search:'කතාවක්, චරිතයක් හෝ අංකයක් සොයන්න',connections:'චරිත සිතියම',graphNote:'කතාවක් තෝරා එහි චරිත බලන්න. ඉරි දක්වන්නේ කතාවක චරිතයක් පෙනී සිටීමයි.',footer:'ආගමික සම්ප්‍රදාය, පාඨ සාක්ෂි හා නූතන සාරාංශ වෙන වෙනම දක්වා ඇත.',ecoPortal:'ධම්ම ඇට්ලස් ද්වාරය ↗',ecoTipitaka:'ත්‍රිපිටක කොස්මෝස් ↗',ecoHistorical:'ඓතිහාසික සිතියම ↗',ecoVerify:'පාඨ සත්‍යාපනය ↗',verified:'මූලාශ්‍ර පරීක්ෂා කළ කතා',initial:'නියමු එකතුව',all:'සියලු තේමා',none:'ගැළපෙන කතා නැත.',read:'කියවන්න →',numbers:'සිංහල නාමාවලි අංකය',resume:'නැවත කියවන්න',featured:'අද විශේෂ කතාව',pilotSummary:'නූතන කියවීම් සාරාංශය',summaryNote:'අටුවා කතා විස්තරය ඇසුරින් අලුතින් ලියූ සාරාංශයකි. මුල් පාඨයේ පරිවර්තනයක් නොවේ.',verse:'කැනොනික පාලි ගාථාව',commentary:'කතා විස්තරයේ මූලාශ්‍රය (ඉංග්‍රීසි)',pali:'පාලි පාඨ මූලාශ්‍රය',sinhala_catalog:'සිංහල නාමාවලිය',sources:'සාක්ෂි හා මූලාශ්‍ර',open:'මූලාශ්‍රය විවෘත කරන්න ↗',role:'අටුවා කතාවේ චරිතය',question:'එකට කතා කරමු',bookmark:'පොත් සලකුණ තබන්න',bookmarked:'සලකුණ ඉවත් කරන්න',fontDown:'අකුරු කුඩා කරන්න',fontUp:'අකුරු විශාල කරන්න',light:'පැහැදිලි පසුබිම',dark:'අඳුරු පසුබිම',error:'කතා දත්ත ලබාගත නොහැක.',graphTitle:'කතාව හා එහි චරිත සම්බන්ධතා'},
 en:{skip:'Skip to main content',kicker:'Stories · Characters · Sources',hero:'Jātaka stories\nthrough a new lens',intro:'Read the stories, follow their characters and decisions, and distinguish the canonical Pāli verses from later narrative accounts.',browse:'Explore stories ↓',library:'Story library',search:'Find a story, character or number',connections:'Character atlas',graphNote:'Choose a story to see its characters. A line represents a character’s appearance in that story.',footer:'Religious tradition, textual evidence and modern summaries are presented separately.',ecoPortal:'DhammaAtlas Portal ↗',ecoTipitaka:'Tipiṭaka Cosmos ↗',ecoHistorical:'Historical Atlas ↗',ecoVerify:'Verify Quote ↗',verified:'source-checked stories',initial:'Pilot collection',all:'All themes',none:'No matching stories.',read:'Read story →',numbers:'Sinhala catalogue number',resume:'Continue reading',featured:'Featured story',pilotSummary:'Modern reading summary',summaryNote:'An original summary based on the commentary narrative, not a translation of the source text.',verse:'Canonical Pāli verse',commentary:'Commentary narrative source (English)',pali:'Pāli text source',sinhala_catalog:'Sinhala catalogue',sources:'Evidence and sources',open:'Open source ↗',role:'Character in the commentary narrative',question:'A question to discuss',bookmark:'Bookmark story',bookmarked:'Remove bookmark',fontDown:'Decrease reading font size',fontUp:'Increase reading font size',light:'Light theme',dark:'Dark theme',error:'The story data could not be loaded.',graphTitle:'Story and character appearances'},
};
// Artwork is editorial only and may never change source/reader readiness.
function chapterArtwork(story){
 const art=resolveIllustration(illustrationIndex,story.id,lang);
 return art?{image:art.path,imageCaption:art.caption,imageAlt:art.alt,imageKind:art.kind,imageStory:art.storyId,imageWidth:art.width,imageHeight:art.height}: {};
}
function artworkNotes(story){
 const art=resolveIllustration(illustrationIndex,story.id,lang);if(!art)return null;
 const si=lang==='si',details=E('details',null,{class:'artwork-notes','data-artwork-story':story.id});
 const paragraph=art.groundingParagraphs.join(', ');
 details.append(E('summary',si?'චිත්‍රය හා මූලාශ්‍ර විස්තර':'Artwork and its source'),E('p',art.sceneCaption),E('p',art.credit,{class:'artwork-credit'}),E('p',art.disclaimer),
 E('a',(si?'අටුවා මූලාශ්‍රය · ඡේද ':'Commentary source · paragraphs ')+paragraph+' ↗',{href:art.groundingUrl,target:'_blank',rel:'noopener noreferrer'}));
 return details;
}
function safeGet(key,fallback=null){try{return localStorage.getItem('jc:'+key)??fallback;}catch{return fallback;}}
function safeSet(key,v){try{localStorage.setItem('jc:'+key,v);}catch{}}
const initial=new URL(location.href).searchParams.get('lang');
let lang=initial==='si'||initial==='en'?initial:(safeGet('language')==='en'?'en':'si');
let dark=safeGet('color','dark')==='dark', font=Number(safeGet('font','1.05'));
if(!Number.isFinite(font)||font<.9||font>1.6)font=1.05;
let corpus, report, verified, selected=null, character=null, theme='', fullReading=null,fullBookReading=null,illustrationIndex=null;
let threads=[],threadId='',threadIndex=0,threadPlayback=null;
const books=createBookLoader();
const linkedNarrative=createLinkedNarrativeLoader();let linkedOpen=false;
const familyWords={
 si:{note:'කියවීමට පෙර',partial:'පවුලේ අය සමඟ කියවීමට කෙටි කොටස',help:'මෙය කතාවේ කොටසක් පමණි. සම්පූර්ණ සාරාංශය නොවේ.',show:'සම්පූර්ණ සාරාංශය පෙන්වන්න',hide:'කෙටි කොටසට ආපසු යන්න',full:'සම්පූර්ණ සංස්කාරක සාරාංශය'},
 en:{note:'Before reading',partial:'Short excerpt for families',help:'This is only part of the story, not the complete summary.',show:'Show the full summary',hide:'Return to the short excerpt',full:'Full editorial summary'},
};
const atlasStrings={
 si:{depth:'ත්‍රිමාණ දසුන',orbitControls:'සිතියමේ දසුන',left:'වමට හරවන්න',right:'දකුණට හරවන්න',reset:'මුල් දසුන',sharedThemes:'එකම තේමාව ඇති වෙනත් කතා',themeNote:'මේ තේමා සංස්කාරකයන් යෝජනා කළ කියවීම් මාර්ග වේ.',pinnedParagraph:'පිරික්සූ අටුවා ඡේද අංකය',excerptNote:'මෙය තෝරාගත් එක් ගාථාවකි; සම්පූර්ණ ජාතක පාඨය නොවේ.'},
 en:{depth:'3D perspective',orbitControls:'Atlas view options',left:'Turn left',right:'Turn right',reset:'Reset view',sharedThemes:'Other stories with this theme',themeNote:'Themes are editorial reading suggestions, not links between character identities.',pinnedParagraph:'Checked commentary paragraph',excerptNote:'This is one selected stanza, not the complete Jātaka text.'},
};
let perspective=false,turn=0;
let catalogueData=null,shelfPage=0,shelfOpen=location.hash==='#library',shelfMode='shelf',parami='',lastShelfQuery='',viewMode=readView();
function readView(){const v=new URL(location.href).searchParams.get('view');return ['cosmos','universe'].includes(v)?v:'book';}
const museumWords={
 si:{museumTitle:'ජාතක කතා',virtues:'පාරමී ගවේෂකය',knowledge:'දත්ත ග්‍රාෆ්',familyMode:'පවුලේ මාදිලිය',searchShort:'සොයන්න',passed:'මූලාශ්‍ර විගණනය සමත්',segments:'පාලි පද',receipts:'මූලාශ්‍ර සටහන්',pins:'පිරික්සූ ඡේද සබැඳි',verifiedVerse:'පිරික්සූ ගාථාව',verifiedComment:'අටුවා සාක්ෂිය',crosswalk:'සංස්කරණ අංක සැසඳීම',pinned:'පිරික්සූ ඡේද',storyLevel:'කතා මට්ටමේ මූලාශ්‍රය',onlyPinned:'ඡේද සාක්ෂි ඇති කතා',animals:'සත්ත්ව චරිත',allCharacters:'සියලු චරිත',allLengths:'සියලු දිග',short:'කෙටි කියවීම',long:'දිග කියවීම',featuredCTA:'කතාව කියවන්න →',flat:'2D දසුන',zoom:'දසුන විශාලනය',viewOptions:'සිතියම් පාලන',stories:'කතා',characters:'චරිත',appearance:'අටුවාවේ පෙනී සිටීම',editorial:'සංස්කාරක තේමාව',related:'පොදු කියවීම් තේමාව',roleScope:'කතා රාමුව හෝ පෙරභව සම්බන්ධය වෙනම සත්‍යාපනය කර නැත.',identityScope:'මෙහි ඓතිහාසික අනන්‍යතාවක් තහවුරු නොකෙරේ.',sourceLane:'මූලාශ්‍ර තොරතුරු'},
 en:{museumTitle:'Jātaka stories',virtues:'Virtue Explorer',knowledge:'Knowledge Graph',familyMode:'Family Mode',searchShort:'Search',passed:'Source audit passed',segments:'Pāli lines',receipts:'source receipts',pins:'paragraph-pinned appearances',verifiedVerse:'Canonical verse verified',verifiedComment:'Commentary pinned',crosswalk:'Edition crosswalk',pinned:'Paragraph-pinned',storyLevel:'Story-level locator',onlyPinned:'Paragraph-pinned only',animals:'Animal characters',allCharacters:'All characters',allLengths:'All lengths',short:'Short read',long:'Longer read',featuredCTA:'Explore story →',flat:'2D accessible view',zoom:'Zoom graph',viewOptions:'Graph controls',stories:'Stories',characters:'Characters',appearance:'Commentary appearance',editorial:'Editorial theme',related:'Shared editorial theme',roleScope:'Present-life and past-life scope are not separately attested for this appearance.',identityScope:'This does not establish a historical identity.',sourceLane:'Source apparatus'},
};
const t=k=>strings[lang][k]??atlasStrings[lang][k]??museumWords[lang][k]??k;
const filters={pinned:false,animal:false,length:'',character:''};
const sky={stories:true,characters:true,virtues:true,depth:false,zoom:1,active:null};
const s=obj=>obj?.[lang]??obj?.si??'';
const E=(tag,txt,attrs={})=>{const el=document.createElement(tag);if(txt!=null)el.textContent=txt;for(const[k,v]of Object.entries(attrs))el.setAttribute(k,v);return el;};
const N=(tag,attrs={},label)=>{const el=document.createElementNS('http://www.w3.org/2000/svg',tag);for(const[k,v]of Object.entries(attrs))el.setAttribute(k,v);if(label)el.textContent=label;return el;};
const click=(text,fn,attrs={})=>{const b=E('button',text,{type:'button',...attrs});b.onclick=fn;return b;};
const numberOf=story=>coverIdentity(story,lang).number;
const code=story=>lang==='si'?numberOf(story):numberOf(story)+' · '+t('numbers')+' '+String(story.sinhalaNumber).padStart(3,'0');
const bookmarkSet=()=>{try{const a=JSON.parse(safeGet('bookmarks','[]'));return new Set(Array.isArray(a)?a:[]);}catch{return new Set();}};
function decorate(){
 document.documentElement.lang=lang;document.documentElement.dataset.color=dark?'dark':'light';document.documentElement.style.setProperty('--reading',font.toFixed(2)+'rem');
 for(const el of document.querySelectorAll('[data-text]'))el.textContent=t(el.dataset.text);
 $('#lang').textContent=lang==='si'?'English':'සිංහල';$('#lang').lang=lang==='si'?'en':'si';
 const view=$('#view-mode');view.textContent=viewMode==='universe'?(lang==='si'?'විශ්වයෙන් පිටවන්න':'Exit universe'):viewMode==='cosmos'?(lang==='si'?'පොත':'Book'):(lang==='si'?'විශ්වය':'Cosmos');view.setAttribute('aria-pressed',String(viewMode!=='book'));
 document.documentElement.dataset.view=viewMode;
 const si=lang==='si';
 $('#site-name').replaceChildren(si?'ජාතක කොස්මෝස්':'Jātaka Cosmos',E('small',si?'පන්සිය පනස් ජාතක කතා':'The 550 Jātaka tales'));
 $('.brand').setAttribute('aria-label',$('#site-name').innerText);
 $('.views').setAttribute('aria-label',si?'ගවේෂණය':'Explore');
 $('#saved').setAttribute('aria-label',si?'පොත් සලකුණු':'Bookmarks');
 $('#saved').onclick=()=>{const marks=bookmarkSet(),saved=corpus.stories.filter(x=>marks.has(x.id));
 const d=showPanel(si?'පොත් සලකුණු':'Bookmarks');
 if(!saved.length)d.append(E('p',si?'තවම පොත් සලකුණු නැත.':'No bookmarks yet.'));
 for(const x of saved)d.append(click(s(x.title),()=>{d.close();select(x.id)}))};
 $('#mode').setAttribute('aria-label',t(dark?'light':'dark'));
 const q=$('#query');if(q)q.placeholder=si?'කතාව, චරිතය හෝ 001–550…':'Title, character or 001–550…';
}
function applyUrl(){
 fullReading=null;fullBookReading=null;linkedOpen=false;
 const url=new URL(location.href);viewMode=readView();
 if(readLocator(url.searchParams.get('story'),corpus.stories)){
  selected=url.searchParams.get('story');character=null;
 }else {selected=null;character=null;}
 if(viewMode==='universe'&&!threadId&&threads.length){threadId=threads[0].id;threadIndex=0;sky.stories=true;}
}
function select(id,focus=true){
 fullReading=null;fullBookReading=null;linkedOpen=false;
 if(readLocator(id,corpus.stories)===null)return;
 selected=id;character=null;viewMode='book';
 const url=new URL(location.href);url.searchParams.set('story',id);url.searchParams.delete('view');for(const key of ['desk','deskScene','deskPage','proof'])url.searchParams.delete(key);url.hash='reader';history.pushState({},'',url);
 safeSet('recent',id);draw();
 if(focus)focusReader();
}
function catalogue(){
 const all=corpus.stories, result=filterParami(filterLibrary(findStories(all,$('#query').value,theme),verified,filters),parami,x=>x);
 const regions=$('#status'), recent=readLocator(safeGet('recent'),all);
 const today=all[Math.floor(Date.now()/86400000)%all.length];
 regions.replaceChildren(...[[report.verified_stories,t('verified')],[report.exact_pali_segments,t('segments')],[report.source_receipts,t('receipts')],[report.paragraph_pinned_appearances,t('pins')]].map(([n,label])=>E('span',n+' '+label)),E('strong','✓ '+t('passed')));
 drawFilters(all);drawShelf(all);
 if(recent)regions.append(document.createTextNode(' · '),linkFor(recent,t('resume')));
 const activeTheme=new Map(all.flatMap(x=>x.themes).map(x=>[x.id,x]));
 $('#themes').replaceChildren(...[['',t('all')],...[...activeTheme].map(([id,label])=>[id,s(label)])].map(([id,label])=>{
   const b=click(label,()=>{theme=id;catalogue();$('#themes button[aria-pressed=true]')?.focus();},{'aria-pressed':String(theme===id)});return b;
 }));
 $('#search-status').textContent=result.length===0?t('none'):String(result.length)+' / '+report.verified_stories;
 const marks=bookmarkSet();
 const cards=result.map(story=>{
   const card=E('article',null,{class:'card'}),head=E('div',null,{class:'card-body'});
   const identity=coverIdentity(story,lang),meta=E('div',null,{class:'card-meta'});
   meta.append(E('small',identity.heading,{'data-cover-heading':''}),E('span',identity.number,{class:'catalog-code','data-cover-number':''}));
   head.append(meta, E('h3',(marks.has(story.id)?'★ ':'')+identity.title,{'data-cover-title':''}), E('p',story.title.pi,{lang:'pi-Latn',class:'quiet card-pali'}), E('p',story.themes.map(s).join(' · '),{class:'quiet card-themes'}));
   const badges=E('div',null,{class:'card-foot-meta'});
   badges.append(E('span',t(verified.get(story.id).paragraph_pinned_appearances?'pinned':'storyLevel'),{class:'stamp'}),E('small',readerQuality(story.id,lang),{class:'quiet quality-tag'}));
   head.append(badges);card.append(head,linkFor(story,t('read')));return card;
 });
 $('#cards').replaceChildren(...cards);
}
function drawShelf(all){
 const host=$('#heritage-catalogue'), si=lang==='si',query=$('#query').value.trim();
 if(lastShelfQuery!==query){shelfPage=0;lastShelfQuery=query;if(query)shelfOpen=true;}
 const slots=catalogueSlots(all,catalogueData),matching=filterParami(searchCatalogueSlots(slots,query),parami),maxPage=Math.max(0,Math.ceil(matching.length/50)-1);
 shelfPage=Math.max(0,Math.min(maxPage,shelfPage));const page=matching.slice(shelfPage*50,shelfPage*50+50);
 const note=E('p',si?'ශ්‍රී ජයවර්ධනපුර විශ්වවිද්‍යාලයේ සහ විහාර නාමාවලියේ මාතෘකා වෙන වෙනම දක්වා ඇත. පිරික්සූ අනන්‍යතාව ඇති කතා පමණක් කියවිය හැකිය.':'University and temple catalogue titles are separate source witnesses. Queued titles do not establish a Pāli identity or a ready-to-read story.',{class:'quiet shelf-note'});
 const status=E('strong',all.length+' / 550 · '+(si?'කියවීමට පිරික්සූ':'indexed for reading')+' · '+(550-all.length)+' '+(si?'පෝලිමේ':'queued'));
 const toggle=click(shelfOpen?(si?'දර්ශකය වසන්න':'Close shelf'):(si?'අංක 550 දර්ශකය':'Open 550-title shelf'),()=>{shelfOpen=!shelfOpen;drawShelf(all);host.querySelector('.shelf-toggle').focus();},{class:'shelf-toggle','aria-expanded':String(shelfOpen)});
 const row=E('div',null,{class:'shelf-head'});row.append(status,toggle);host.replaceChildren(row,note);
 const paramiBar=E('div',null,{class:'parami-filter','aria-label':si?'පාරමී කියවීම් පෙරහන්':'Pāramī reading filters'});
 for(const [id,label] of [['',si?'සියලු කතා':'All stories'],...paramiNames.map(x=>[x.id,s(x)])]){
   const count=id?filterParami(slots,id).length:slots.length;
   const b=click(label+' · '+count,()=>{parami=id;shelfPage=0;shelfOpen=true;catalogue();host.querySelector('[data-parami="'+id+'"]')?.focus();},{'data-parami':id,'data-empty':String(count===0),'aria-pressed':String(parami===id)});paramiBar.append(b);
 }
 host.append(paramiBar,E('p',si?'පාරමී නාම කියවීම් මාර්ග පමණි. දැනට තිබෙන සංස්කාරක තේමාව හරියටම ගැළපෙන කතා පමණක් පෙන්වයි. මෙය පාරමී බව තහවුරු කිරීමක් නොවේ.':'Pāramī names are reading-navigation headings only. Only matching existing editorial themes are included, not canonical classifications or attestations of attainment.',{class:'quiet parami-note'}));
 if(!shelfOpen)return;
 const controls=E('div',null,{class:'shelf-controls'}),range=E('input',null,{type:'range',min:1,max:550,value:page[0]?.number??1,'aria-label':si?'නාමාවලි අංක පරාසය':'Catalogue number range'});
 const fmt=n=>String(n).padStart(3,'0'),pageLabel=p=>{const set=matching.slice(p*50,p*50+50);return set.length?fmt(set[0].number)+'–'+fmt(set.at(-1).number):'—';};
 const label=E('output',pageLabel(shelfPage)+' / 550');range.disabled=maxPage===0;
 const volumePage=n=>Math.floor(Math.max(0,matching.findLastIndex(x=>x.number<=n))/50);
 range.setAttribute('aria-valuetext',pageLabel(shelfPage)+' / 550');
 range.oninput=()=>{label.textContent=pageLabel(volumePage(Number(range.value)))+' / 550';};
 range.onchange=()=>{shelfPage=volumePage(Number(range.value));drawShelf(all);host.querySelector('input').focus();};
 const nav=(delta)=>{shelfPage=Math.max(0,Math.min(maxPage,shelfPage+delta));drawShelf(all);};
 const prev=click('‹',()=>nav(-1),{'aria-label':si?'පෙර අංක පරාසය':'Previous number range'}),next=click('›',()=>nav(1),{'aria-label':si?'ඊළඟ අංක පරාසය':'Next number range'});prev.disabled=shelfPage===0;next.disabled=shelfPage===maxPage;
 controls.append(prev,E('span','001'),range,E('span','550'),label,next);
 for(const [mode,text]of [['shelf',si?'පුස්කොළ රාක්ක':'Puskola shelves'],['list',si?'ලැයිස්තු දසුන':'List view']])controls.append(click(text,()=>{shelfMode=mode;drawShelf(all);host.querySelector('[data-library-view="'+mode+'"]')?.focus();},{'data-library-view':mode,'aria-pressed':String(shelfMode===mode)}));
 if(query)controls.append(E('span',matching.length+' '+(si?'ගැළපීම්':'catalogue matches'),{role:'status'}));
 const grid=E('ol',null,{class:'heritage-shelf','data-layout':shelfMode,'aria-label':si?'නාමාවලි අංක':'Catalogue numbers',start:page[0]?.number??1});
 const sourceLink=(label,url)=>E('a',label,{href:url,target:'_blank',rel:'noopener noreferrer'});
 function witness(label,title,record,hash){
  const div=E('div',null,{class:'shelf-witness'});div.append(E('strong',label),E('span',title|| (si?'මාතෘකාව සඳහන් නැත':'No title recorded')));
  if(record?.url)div.append(sourceLink(si?'මූලාශ්‍රය ↗':'Source ↗',record.url));
  if(hash)div.append(E('code',hash,{title:'SHA-256'}));return div;
 }
 for(const item of page){
  const m=item.metadata,li=E('li',null,{class:item.story?'shelf-ready':'shelf-pending','data-catalogue-number':String(item.number),'data-status':item.story?'indexed':'queued'}),n=fmt(item.number);
  const identity=coverIdentity(item,lang),full=Boolean(item.story&&item.story.id in bookIndex);
  const state=item.story?readerQuality(item.story.id,lang,'shelf'):(si?'පෝලිමේ':'Queued');
  const tile=item.story?linkFor(item.story,null):click(null,()=>queued(item));
  tile.className='shelf-cover-identity';tile.title=identity.title+' · '+state;
  tile.setAttribute('aria-label',identity.number+' · '+identity.title+' · '+state);
  tile.append(E('span',null,{class:'library-bundle','aria-hidden':'true'}),E('small',identity.heading,{'data-cover-heading':''}),E('small',identity.number,{'data-cover-number':''}),E('strong',identity.title,{'data-cover-title':'',class:'shelf-title'}));
  const status=E('span',state,{class:item.story?'indexed-label':'queue-label'});
  tile.append(status);li.append(tile);
  if(!item.story)li.append(E('span',si?'පාලි අනන්‍යතාව තහවුරු කර නැත':'Pāli identity not verified',{class:'quiet queue-scope'}));
  if(parami&&item.story){for(const match of editorialParami(item.story,parami)){
    const evidence=E('details',null,{class:'parami-receipt'});evidence.append(E('summary',s(match.theme)+' · '+(si?'සංස්කාරක තේමාව':'Editorial theme')),E('p',(si?'වෙනම මූලාශ්‍ර සටහන්':'Separate source receipts')+' · '+match.ref),sourceLink(si?'පාලි ↗':'Pāli ↗',match.pali.url),sourceLink(si?'අටුවාව ↗':'Commentary ↗',match.commentary.url));li.append(evidence);
  }}
  if(m){const witnesses=E('details',null,{class:'shelf-witnesses'});witnesses.append(E('summary',si?'නාමාවලි සාක්ෂි':'Catalogue witnesses'));
    const uni=witness(si?'විශ්වවිද්‍යාල නාමාවලිය':'University index',m.usj.label,m.usj,m.usj.sha256),temple=witness(si?'විහාර නාමාවලිය':'Temple index',m.sinhala_index.title,m.sinhala_index,m.sinhala_index.sha256);
    if(si)witnesses.append(temple,uni);else witnesses.append(uni,temple);
    if(m.scan_title)witnesses.append(witness('1928 · PDF '+m.scan_title.pdf_page,m.scan_title.title,m.scan_title,m.scan_title.pdf_sha256));
    li.append(witnesses);
  }
  grid.append(li);
 }
 if(!page.length)grid.append(E('li',parami?(si?'ගැළපෙන සංස්කාරක තේමාව තවම නැත.':'No existing editorial theme mapping for this filter.'):(si?'ගැළපෙන නාමාවලි මාතෘකා නැත.':'No matching catalogue titles.'),{class:'library-empty'}));
 host.append(controls,grid);
}
function linkFor(story,caption){
 const u=new URL(location.href);u.searchParams.set('story',story.id);u.searchParams.delete('view');for(const key of ['desk','deskScene','deskPage','proof'])u.searchParams.delete(key);u.hash='reader';
 const a=E('a',caption,{href:u.href});
 a.onclick=ev=>{if(ev.ctrlKey||ev.metaKey||ev.shiftKey||ev.altKey)return;ev.preventDefault();select(story.id);};
 return a;
}
function sourceCard(source){
 const detail=E('details'),head=E('summary',t(source.kind));
 const text=E('p',source.title,{class:'quiet'});
 const link=E('a',t('open'),{href:source.url,target:'_blank',rel:'noopener noreferrer',class:'source-link'});
 detail.append(head,text,E('p',source.locator,{class:'quiet'}),E('p',source.license,{class:'quiet'}),E('code','SHA-256 '+(source.fingerprint?source.fingerprint+' · ':'')+source.sha256,{class:'quiet'}),E('br'),link);
 return detail;
}
const existingReaderStyle=document.querySelector('link[href$="reader.css"]');
if(!existingReaderStyle){const readerStyle=document.createElement('link');readerStyle.rel='stylesheet';readerStyle.href='./reader.css';readerStyle.onload=()=>{const current=$('#reader');current?.querySelector('.puskola-book,.summary-book')?.relayout?.();heroBook?.relayout();if(selected&&viewMode==='book')focusReader();};document.head.append(readerStyle);}
function focusReader(){
 const panel=$('#reader');if(panel.hidden)return;
 panel.focus({preventScroll:true});panel.scrollIntoView({block:'start',behavior:'instant'});
 // Newly loaded books can alter layout after the selection; focus remains on the panel.
 requestAnimationFrame(()=>{if(!panel.hidden&&viewMode==='book')panel.scrollIntoView({block:'start',behavior:'instant'});});
}
function closeReader(){
 selected=null;character=null;fullReading=null;fullBookReading=null;linkedOpen=false;viewMode='book';
 const url=new URL(location.href);url.searchParams.delete('story');url.searchParams.delete('view');for(const key of ['desk','deskScene','deskPage','proof'])url.searchParams.delete(key);url.hash='library';history.pushState({},'',url);draw();
 $('#library').scrollIntoView({block:'start',behavior:'instant'});$('#query').focus({preventScroll:true});
}
// A registered full narrative may contain material outside the family excerpt.
// Consent is in-memory, per selected story, never URL/localStorage or cache based.
const requiresFullConsent=story=>bookEntry(story.id)?.policy?.familyOptIn===true;
const canOpenFullBook=story=>Boolean(bookIndex[story.id]&&(!requiresFullConsent(story)||(hasFamilyReader(story)&&fullBookReading===story.id)));
const visibleBook=story=>canOpenFullBook(story)?books.get(story.id):null;
function reader(){
 const panel=$('#reader'),story=readLocator(selected,corpus.stories);
 panel.querySelector('.puskola-book,.summary-book')?.dispose?.();panel.hidden=!story;if(!story){panel.replaceChildren();return;}
 const heading=E('div',null,{class:'section-title'}),names=E('div'),controls=E('div',null,{class:'buttons'}),marks=bookmarkSet();
 names.append(E('p',code(story),{class:'catalog-code'}),E('h2',s(story.title)),E('div',story.title.pi,{lang:'pi-Latn',class:'quiet'}));
 const toggle=click(marks.has(story.id)?t('bookmarked'):t('bookmark'),()=>{
  const m=bookmarkSet();m.has(story.id)?m.delete(story.id):m.add(story.id);
  safeSet('bookmarks',JSON.stringify([...m]));catalogue();toggle.textContent=m.has(story.id)?t('bookmarked'):t('bookmark');toggle.setAttribute('aria-pressed',String(m.has(story.id)));
 },{'aria-pressed':String(marks.has(story.id))});
 for(const [delta,label,k]of [[-.1,'A−','fontDown'],[.1,'A+','fontUp']])controls.append(click(label,()=>{
  font=Math.max(.9,Math.min(1.6,font+delta));safeSet('font',String(font));decorate();panel.querySelector('.puskola-book,.summary-book')?.relayout?.();
 },{'aria-label':t(k)}));
 heading.append(names);controls.classList.add('reader-nav-actions');controls.append(toggle);
 const section=E('div',null,{class:'reading'});
 const cite=E('blockquote',story.verse.text,{lang:'pi-Latn'});cite.append(E('br'),E('small',story.verse.ref));
 if(hasFamilyReader(story)){
  const words=familyWords[lang], family=E('div',null,{class:'family-reader'});
  const note=E('p',s(story.contentNote),{id:'family-content-note',class:'quiet family-note'});
  const content=E('div',null,{id:'family-story-text'});
  const disclosure=click(words.show,()=>{
   fullReading=fullReading===story.id?null:story.id;renderFamily();
  },{'aria-controls':'family-story-text','aria-describedby':'family-content-note'});
  function renderFamily(){
   const full=fullReading===story.id;
   disclosure.textContent=full?words.hide:words.show;
   disclosure.setAttribute('aria-expanded',String(full));
   content.dataset.reading=full?'full':'excerpt';
   content.replaceChildren(E('h3',full?words.full:words.partial),E('p',s(full?story.summaries:story.familyExcerpt)));
   if(!full)content.append(E('p',words.help,{class:'quiet'}));
  }
  family.append(E('h3',words.note),note,disclosure,content);
  renderFamily();section.append(family);
 }else section.append(E('h3',t('pilotSummary')),E('p',s(story.summaries)));
 section.append(E('p',t('summaryNote'),{class:'quiet'}),E('h3',t('question')),E('p',s(story.question)),E('p',s(story.caveats),{class:'quiet'}));
 const witness=E('aside',null,{class:'witness', 'aria-label':t('sourceLane')});
 witness.append(E('p','PĀLI / SOURCES',{class:'eyebrow'}),E('h3',t('verse')),cite,E('p',t('excerptNote'),{class:'quiet'}),E('h3',t('sources')),...story.sources.map(sourceCard));
 const lanes=E('div',null,{class:'reading-lanes'});lanes.append(section,witness);
 const si=lang==='si',neighbors=adjacentBooks(corpus.stories,story.id),adj=E('nav',null,{class:'adjacent-books','aria-label':si?'යාබද පිරික්සූ කතා':'Adjacent indexed stories'});
 if(neighbors.previous)adj.append(linkFor(neighbors.previous,'← '+s(neighbors.previous.title)));
 adj.append(E('span',si?'පිරික්සූ කතා අතර':'Among indexed stories',{class:'quiet'}));
 if(neighbors.next)adj.append(linkFor(neighbors.next,s(neighbors.next.title)+' →'));
 const bookNav=E('nav',null,{class:'reader-navigation','aria-label':si?'කතා පොත් පාලන':'Book navigation'});
 const back=click(si?'← පුස්තකාලයට':'← Back to library',closeReader,{'data-reader-back':'true'});
 const prev=neighbors.previous?linkFor(neighbors.previous,si?'← පෙර ජාතකය':'← Previous book'):click(si?'← පෙර ජාතකය':'← Previous book',()=>{}, {disabled:''});
 const next=neighbors.next?linkFor(neighbors.next,si?'මීළඟ ජාතකය →':'Next book →'):click(si?'මීළඟ ජාතකය →':'Next book →',()=>{}, {disabled:''});
 const navLeft=E('div',null,{class:'reader-nav-group'}),navRight=E('div',null,{class:'reader-nav-group'});
 prev.dataset.readerPrev='true';next.dataset.readerNext='true';
 navLeft.append(back,prev,next);
 navRight.append(click(si?'English':'සිංහල',()=>$('#lang').click(),{'data-reader-lang':'true'}),controls,click(si?'දිවා / රාත්‍රී':'Day / night',()=>$('#mode').click(),{'data-reader-theme':'true'}));
 bookNav.append(navLeft,navRight);
 panel.replaceChildren(bookNav,heading,lanes,adj);
 if(requiresFullConsent(story)&&hasFamilyReader(story)){
  const opened=canOpenFullBook(story),gate=E('section',null,{class:'family-reader family-book-gate','data-family-book-gate':opened?'open':'excerpt'});
  const note=E('p',s(story.contentNote),{id:'family-book-content-note',class:'quiet'});
  const toggleFull=click(opened?(si?'පවුලේ කෙටි කොටසට ආපසු යන්න':'Return to family excerpt'):(si?'සම්පූර්ණ අටුවා කතාව කියවන්න':'Read the complete commentary'),()=>{
   fullBookReading=opened?null:story.id;
   if(opened)fullReading=null;
   reader();atlas();focusReader();
   panel.querySelector('[data-full-book-opt-in]')?.focus({preventScroll:true});
  },{'data-full-book-opt-in':'true','aria-describedby':note.id,'aria-expanded':String(opened)});
  gate.append(E('h3',si?'කියවීමට පෙර':'Before reading'),note,toggleFull);
  panel.insertBefore(gate,lanes);
 }
 if(canOpenFullBook(story)){
  const mount=E('div',null,{class:'book-mount','data-book-story':story.id,'data-book-load-state':'pending'});panel.insertBefore(mount,lanes);
  // Retain the independently pinned cover-art provenance for full modern readers,
  // even before their paragraph payload arrives or a scene is selected.
  if(bookEntry(story.id)?.adapter==='modern-draft'){const note=artworkNotes(story);if(note)panel.insertBefore(note,lanes);}
  const drawBook=book=>{if(selected!==story.id||!mount.isConnected)return;mount.replaceChildren(renderBook(book,story,{lang,font,get:safeGet,set:safeSet}));mount.dataset.bookLoadState='ready';atlas();};
  if(books.has(story.id))drawBook(books.get(story.id));
  else {
   mount.textContent=lang==='si'?'පොත පූරණය වෙමින් පවතී…':'Loading book…';
   books.load(story).then(drawBook).catch(()=>{if(!mount.isConnected||selected!==story.id)return;mount.dataset.bookLoadState='error';mount.replaceChildren(E('p',lang==='si'?'පොත ලබාගත නොහැක.':'Book unavailable; open the linked source.'),click(lang==='si'?'නැවත උත්සාහ කරන්න':'Retry book',()=>reader(),{'data-book-retry':''}));});
  }
 }else{
  const summary=E('section',null,{class:'summary-book'}),caption=E('p',t('summaryNote'),{class:'quiet',role:'note'}),pages=physicalBook({story,title:s(story.title),subtitle:t('pilotSummary'),lang,chapters:[{title:t('pilotSummary'),...chapterArtwork(story),blocks:[{text:s(story.familyExcerpt??story.summaries),label:t('pilotSummary')},{text:story.verse.text,label:t('verse'),lang:'pi-Latn'}]}],start:{scene:Number(safeGet(story.id+':summary-scene','-1')),part:Number(safeGet(story.id+':summary-part','0'))},onChange:page=>{safeSet(story.id+':summary-scene',String(page.scene));safeSet(story.id+':summary-part',String(page.part));counter.textContent=(si?'පිටුව ':'Page ')+(page.readingIndex??page.index+1)+' / '+(page.readingCount??page.count);prevPage.disabled=page.index===0;nextPage.disabled=page.index===page.count-1;}});
  const counter=E('span',null,{'aria-live':'polite'}),prevPage=click(si?'← පෙර පිටුව':'← Previous page',()=>pages.turn(-1)),nextPage=click(si?'ඊළඟ පිටුව →':'Next page →',()=>pages.turn(1)),controls=E('div',null,{class:'puskola-footer'});
  controls.append(prevPage,counter,nextPage);summary.append(caption,pages.host,controls);const note=artworkNotes(story);if(note)summary.append(note);summary.dispose=pages.dispose;summary.relayout=pages.relayout;panel.insertBefore(summary,lanes);requestAnimationFrame(pages.mount);
 }
 if(story.id==='ja8'){const appendix=renderLinkedNarrative({document,lang,loader:linkedNarrative,opened:linkedOpen,onOpenChange:open=>{if(selected==='ja8')linkedOpen=open;}});panel.insertBefore(appendix,lanes);}
}
function atlas(){
 const choice=readLocator(selected,corpus.stories)??corpus.stories[0],m=shapeGraph(choice),list=$('#graph-list');
 const target=$('#graph'),stage=E('div',null,{class:'atlas-stage'});
 const toolbar=E('div',null,{class:'buttons atlas-toolbar',role:'group','aria-label':t('orbitControls')});
 const rotation=E('div',null,{class:'buttons'});
 const toggle=click(t('depth'),()=>{perspective=!perspective;paint();},{'aria-pressed':String(perspective)});
 for(const [label,key,delta] of [['←','left',-1],['○','reset',0],['→','right',1]]){
  rotation.append(click(label,()=>{turn=delta?orbitStep(turn,delta):0;paint();},{'aria-label':t(key),title:t(key)}));
 }
 toolbar.append(toggle,rotation);
 function paint(){
  const display=perspective?projectAtlas(m,turn):m;
  const graph=N('svg',{viewBox:'0 0 600 370',role:'group','aria-label':t('graphTitle'),'data-atlas-view':perspective?'perspective':'flat','data-angle':String(turn)});
  if(perspective)graph.append(N('ellipse',{cx:m.origin.x,cy:m.origin.y,rx:167,ry:95,class:'atlas-orbit-ring'}));
  for(const p of display.characters){const edge=N('line',{x1:m.origin.x,y1:m.origin.y,x2:p.x,y2:p.y,class:'graph-line'+(p.id===character?' focused':'')});edge.append(N('title',{},t('appearance')));graph.append(edge);}
  const book=visibleBook(choice);
  if(book){
   const defs=N('defs'),marker=N('marker',{id:'narrative-arrow',viewBox:'0 0 10 10',refX:9,refY:5,markerWidth:6,markerHeight:6,orient:'auto-start-reverse'});
   marker.append(N('path',{d:'M 0 0 L 10 5 L 0 10 Z',fill:'#c79a51'}));defs.append(marker);graph.append(defs);
   for(const [i,r] of book.relations.entries()){
    const a=display.characters.find(x=>x.id===r.source),b=display.characters.find(x=>x.id===r.target);if(!a||!b)continue;
    const dx=b.x-a.x,dy=b.y-a.y,d=Math.hypot(dx,dy)||1;
    const edge=N('path',{d:`M ${a.x+dx/d*19} ${a.y+dy/d*19} Q ${(a.x+b.x)/2-dy/d*(17+i*3)} ${(a.y+b.y)/2+dx/d*(17+i*3)} ${b.x-dx/d*19} ${b.y-dy/d*19}`,class:'narrative-edge','marker-end':'url(#narrative-arrow)','data-narrative-relation':r.type});
    edge.append(N('title',{},r.label[lang]+' · Chalmers ¶'+r.paragraph));graph.append(edge);
   }
  }
  const core=()=>graph.append(N('circle',{cx:m.origin.x,cy:m.origin.y,r:29,class:'graph-node selected'}),N('text',{x:m.origin.x,y:m.origin.y+5,class:'node-label',style:'fill:var(--deep)'},numberOf(choice)));
  function sceneNode(p){
   const r=Math.round(16*(p.scale??1)),focused=p.id===character;
   const el=N('circle',{cx:p.x,cy:p.y,r,class:'graph-node'+(focused?' selected':''),style:'cursor:pointer',role:'button',tabindex:'0','aria-label':s(p.name),'aria-pressed':String(focused),'data-atlas-character':p.id});
   el.onclick=()=>choose(p.id);
   el.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();choose(p.id);stage.querySelector('[data-atlas-character="'+p.id+'"]')?.focus();}};
   el.append(N('title',{},s(p.name)));
   graph.append(el,N('text',{x:p.x,y:p.y+r+20,class:'node-label'},s(p.name)));
  }
  if(perspective)for(const p of display.characters.filter(p=>p.depth<0))sceneNode(p);
  core();
  for(const p of display.characters.filter(p=>!perspective||p.depth>=0))sceneNode(p);
  stage.replaceChildren(graph);rotation.hidden=!perspective;
  toggle.setAttribute('aria-pressed',String(perspective));
 }
 function choose(id){
  character=id;const c=m.characters.find(x=>x.id===id);
  for(const b of list.querySelectorAll('[data-character]'))b.setAttribute('aria-pressed',String(b.dataset.character===id));
  description.replaceChildren(E('p',t('appearance'),{class:'eyebrow'}),E('strong',s(c.name)),E('p',s(c.role),{class:'quiet'}),E('p',commentaryLocator(c,lang),{class:'quiet','data-commentary-locator':c.locator}));
  if(c.evidence)description.append(E('p',t('pinnedParagraph')+': '+c.evidence.paragraph,{class:'quiet','data-evidence-paragraph':c.evidence.paragraph}));
  const book=visibleBook(choice);
  if(book){const links=E('section',null,{class:'narrative-links'});links.append(E('h4',lang==='si'?'අටුවාවේ දිශාත්මක සබැඳි':'Directed commentary links'));
   for(const r of book.relations.filter(r=>r.source===id||r.target===id)){
    const name=key=>s(choice.characters.find(c=>c.id===key).name);
    const row=E('div',null,{class:'narrative-receipt'});
    row.append(E('strong',name(r.source)+' → '+r.label[lang]+' → '+name(r.target)),E('p',r.quote,{lang:'en',class:'quiet'}),E('small','Chalmers ¶'+r.paragraph),click(lang==='si'?'කතා කොටස කියවන්න':'Read scene',()=>{safeSet(choice.id+':page',String(book.scenes.findIndex(x=>x.id===r.scene)));safeSet(choice.id+':leaf','-1');reader();$('#puskola-book')?.scrollIntoView({block:'start'});}));
    links.append(row);
   }description.append(links);}
  description.append(E('p',t('roleScope'),{class:'quiet'}),E('p',t('identityScope'),{class:'quiet'}));
  const sourceLinks=E('div',null,{class:'atlas-source-links'});
  for(const source of characterSourceLinks(choice,c)){
   const label=source.kind==='sinhala_catalog'?(lang==='si'?'සිංහල ජාතක කතා නාමාවලිය (කතා මට්ටමේ මූලාශ්‍රය)':'Sinhala Jātaka catalogue (story-level source)'):t('commentary');
   sourceLinks.append(E('a',label+' ↗',{href:source.url,target:'_blank',rel:'noopener noreferrer','data-atlas-source':source.kind}));
  }
  description.append(sourceLinks);paint();
 }
 const controls=E('div',null,{class:'buttons'});for(const p of m.characters)controls.append(click(s(p.name),()=>choose(p.id),{'aria-pressed':'false','data-character':p.id}));
 const description=E('div',null,{'aria-live':'polite',class:'read-section'});
 list.replaceChildren(E('div',code(choice),{class:'catalog-code'}),E('h3',s(choice.title)),E('p',t('role'),{class:'quiet'}),controls,description);
 const guided=themesInOtherStories(corpus.stories,choice);
 if(guided.length){
  const themes=E('aside',null,{class:'atlas-themes'});
  themes.append(E('h3',t('sharedThemes')),E('p',t('themeNote'),{class:'quiet'}));
  for(const {theme,matches} of guided){
   const item=E('p');item.append(E('strong',s(theme)+': '));
   for(const other of matches)item.append(linkFor(other,s(other.title)),document.createTextNode(' '));
   themes.append(item);
  }
  list.append(themes);
 }
 target.replaceChildren(toolbar,stage);paint();if(character&&m.characters.some(x=>x.id===character))choose(character);
}
function drawFilters(all){
 const region=$('#filters');
 if(region.dataset.language===lang)return;
 region.dataset.language=lang;
 const toggle=(key,label)=>click(t(label),function(){filters[key]=!filters[key];this.setAttribute('aria-pressed',String(filters[key]));catalogue();},{'aria-pressed':String(filters[key])});
 const selectFilter=(key,label,options)=>{
  const el=E('select',null,{'aria-label':t(label)});
  for(const [v,n] of options)el.append(E('option',n,{value:v}));
  el.value=filters[key];el.onchange=()=>{filters[key]=el.value;catalogue();};return el;
 };
 const chars=all.flatMap(x=>x.characters.map(c=>[c.id,s(c.name)+' · '+numberOf(x)]));
 region.replaceChildren(toggle('pinned','onlyPinned'),toggle('animal','animals'),selectFilter('length','allLengths',[['',t('allLengths')],['short',t('short')],['long',t('long')]]),selectFilter('character','allCharacters',[['',t('allCharacters')],...chars]));
}
let featuredId=null,lastFeatureSelection=null,heroBook=null,skyDispose=null,cosmosMode=new URL(location.href).searchParams.get('cosmos')==='2d'?'2d':'3d';
function showPanel(title){
 const d=$('#volume');
 d.replaceChildren(click('×',()=>d.close(),{'aria-label':lang==='si'?'වසන්න':'Close'}),E('h2',title));
 d.showModal();return d;
}
function queued(slot){
 const id=coverIdentity(slot,lang),si=lang==='si';
 const d=showPanel(id.number+' · '+id.title);
 d.append(E('p',si?'පෝලිමේ · දැනට නාමාවලියේ මාතෘකාව පමණි.':'Queued · Catalogue title only.'));
 const ref=si?slot.metadata.sinhala_index:slot.metadata.usj;
 if(ref?.url)d.append(E('a',si?'නාමාවලිය ↗':'Catalogue ↗',{href:ref.url,target:'_blank',rel:'noopener'}));
}
let railNumber=null;
function rail(featured){
 const si=lang==='si',slots=catalogueSlots(corpus.stories,catalogueData),root=$('#rail');
 const title=E('output'),tray=E('div',null,{class:'tray'}),bar=E('div',null,{class:'range'});
 const range=E('input',null,{type:'range',min:1,max:550,value:railNumber??featured.sinhalaNumber,'aria-label':t('library')});
 const open=slot=>{if(!slot.story)return queued(slot);featuredId=slot.story.id;railNumber=null;feature();$('#featured .living-book-host')?.focus({preventScroll:true})};
 const paint=()=>{
  const n=railNumber=Number(range.value),at=slots[n-1],id=coverIdentity(at,lang);
  range.setAttribute('aria-valuetext',id.number+' '+id.title);title.textContent=id.number+' / 550';
  const first=Math.max(0,Math.min(n-4,543));
  tray.replaceChildren(...slots.slice(first,first+7).map(slot=>{
   const entry=coverIdentity(slot,lang),name=entry.number+' · '+entry.title.replace(/^\d{3}\s+/,'');
   const b=click(null,()=>open(slot),{'data-volume':slot.number,'aria-current':slot.number===n,class:slot.story?'ready':'pending',title:name});
   const full=Boolean(slot.story&&slot.story.id in bookIndex);
   const state=slot.story?readerQuality(slot.story.id,lang,'shelf'):(si?'පෝලිමේ':'Queued');
   b.title=name+' · '+state;b.setAttribute('aria-label',b.title);
   b.append(E('i',null,{'aria-hidden':true}),E('span',entry.number,{class:'volume-number'}),E('strong',entry.title.replace(/^\d{3}\s+/,''),{class:'volume-title'}),E('small',state,{class:'volume-status'}));return b;
  }));
  const current=tray.querySelector('[aria-current=true]');if(current){const css=getComputedStyle(tray),gap=parseFloat(css.columnGap)||0,pad=parseFloat(css.paddingInlineStart)||0,step=current.offsetWidth+gap,columns=Math.max(1,Math.floor((tray.clientWidth-2*pad+gap+1)/step));tray.scrollLeft=Math.max(0,current.offsetLeft-pad-Math.floor(columns/2)*step);}
 };
 range.oninput=paint;
 bar.append('001',range,'550',title,click(si?'තෝරන්න →':'Select →',()=>open(slots[Number(range.value)-1])));
 root.replaceChildren(bar,tray);paint();
}
function setUniverse(open,featured){
 viewMode=open?'universe':'cosmos';
 const url=new URL(location.href);url.searchParams.set('view',viewMode);url.hash='astrolabe';history.replaceState({},'',url);
 if(open){sky.stories=true;if(!threadId){const match=threads.find(x=>x.stops.some(y=>y.story_id===featured.id))??threads[0];threadId=match?.id??'';threadIndex=Math.max(0,match?.stops.findIndex(y=>y.story_id===featured.id)??0);}}
 decorate();drawSky(featured);
 if(open){$('#astrolabe [data-thread-panel]').open=true;$('#astrolabe [data-universe-control]')?.focus({preventScroll:true});window.scrollTo(0,0);}
 else $('#astrolabe').scrollIntoView({block:'start',behavior:'instant'});
}
function feature(){
 if(selected!==lastFeatureSelection){railNumber=null;featuredId=selected;lastFeatureSelection=selected;}
 const featured=readLocator(featuredId,corpus.stories)??readLocator('ja28',corpus.stories)??corpus.stories[0];
 featuredId=featured.id;
 const si=lang==='si',name=s(featured.title),badges=E('div',null,{class:'feature-badges'});
 for(const k of ['verifiedVerse','verifiedComment','crosswalk'])badges.append(E('span',t(k),{class:'stamp'}));
 const preview=s(featured.familyExcerpt??featured.summaries).split(/(?<=\.)\s+/u).slice(0,2).join(' ');
 const identity=coverIdentity(featured,lang),isFull=featured.id in bookIndex;
 const caption=linkFor(featured,bookEntry(featured.id)?.policy?.entryScope==='abridged_cross_reference'?(si?'සංක්ෂිප්ත සටහන අරින්න →':'Open abridged entry →'):isFull?(si?'පූර්ණ පොත අරින්න →':'Open full book →'):(si?'කතා සාරාංශය අරින්න →':'Open story summary →'));caption.className='primary';caption.dataset.heroFullBook='true';
 const stage=E('div',null,{class:'living-book-shell'});
 // Select only exact same-story, source-linked editorial artwork inside the
 // open living book. Uncovered stories retain the honest decorative plate.
 const chapter={title:name,...chapterArtwork(featured),blocks:[{text:preview,label:si?'වර්තමාන කතාව · නූතන සාරාංශ කොටස':'Present story · modern summary excerpt',kind:'hero-preview-text',lang},{text:featured.verse.text,label:si?'කැනොනික පාලි ගාථාව':'Canonical Pāli verse',kind:'hero-preview-verse',lang:'pi-Latn'}]};
 const flipNote=E('p',si?'කවරයේ කොන අල්ලා පෙරළන්න · Enter':'Turn the cover at its corner · Enter',{class:'hero-cover-note','aria-live':'polite'});
 const flipControls=E('div',null,{class:'living-flip-controls'}),backFlip=click(si?'← පෙර පිටුව':'← Previous page',()=>heroBook?.turn(-1),{'data-hero-flip':'prev',disabled:''}),nextFlip=click(si?'කවරය පෙරළන්න →':'Turn cover →',()=>heroBook?.turn(1),{'data-hero-flip':'next'});
 flipControls.append(backFlip,nextFlip);
 heroBook?.dispose();
 heroBook=physicalBook({story:featured,title:name,lang,preview:true,subtitle:si?'නූතන සාරාංශ කොටස':'Modern summary preview',chapters:[chapter],onChange:page=>{
  backFlip.disabled=page.index===0;nextFlip.disabled=page.index>=page.count-1;
  nextFlip.textContent=page.index===0?(si?'කවරය පෙරළන්න →':'Turn cover →'):(si?'ඊළඟ පිටුව →':'Next page →');
  flipNote.textContent=page.index===0?(si?'කවරයේ කොන අල්ලා පෙරළන්න · Enter':'Turn the cover at its corner · Enter'):(si?'පිටු පෙරළන්න · වම / දකුණ':'Turn pages · Left / Right');
 }});
 stage.append(heroBook.host,flipControls,flipNote);const artNote=artworkNotes(featured);
 const browse=delta=>{railNumber=null;featuredId=navigateFeatured(corpus.stories,featured.id,delta).id;feature();};
 const info=E('div',null,{class:'featured-info'});
 info.append(E('h1',(si?'පන්සිය පනස් ජාතක පොත':'PANSIYA PANAS JĀTAKA')+' · '+identity.number,{id:'hero-title'}));
 const receipt=featured.sources.find(x=>x.kind==='pali');
 badges.lastChild.replaceWith(E('a','SHA-256 · '+receipt.sha256.slice(0,8)+'…',{class:'stamp',href:receipt.url,target:'_blank',rel:'noopener'}));
 $('#totals').textContent='✓ '+(si?'සත්‍යාපිත කතා ':'Verified stories ')+report.verified_stories+' / 550 · '+(si?'පාලි පාඨ ඛණ්ඩ ':'Pāli segments ')+report.exact_pali_segments+' · '+(si?'මූලාශ්‍ර ':'Sources ')+report.source_receipts;
 info.append(E('h2',name),badges,E('p',readerQuality(featured.id,lang,'hero'),{class:'hero-preview-quality'}));
 info.append(E('progress',null,{class:'living-coverage-meter',value:report.verified_stories,max:550,'aria-label':t('verified')}));
 const row=E('div',null,{class:'featured-book-row'});row.append(stage,info);
 const actions=E('div',null,{class:'manuscript-actions'});
 const nav=E('div',null,{class:'hero-preview-nav'});
 const prev=click('← '+(si?'පෙර පොත':'Previous book'),()=>browse(-1),{'data-hero-nav':'prev'}),next=click((si?'ඊළඟ පොත':'Next book')+' →',()=>browse(1),{'data-hero-nav':'next'});
 nav.append(prev,E('small',identity.number+' / 550',{class:'quiet','aria-live':'polite'}),next);
 actions.append(caption,click(si?'භව චාරිකාව →':'Saṃsāra journey →',()=>{
 const match=threads.find(x=>x.stops.some(y=>y.story.id===featured.id));
 threadId=match?.id??'';threadIndex=match?match.stops.findIndex(y=>y.story.id===featured.id):0;setUniverse(true,featured);$('[data-thread-select]').focus();
 }),nav);rail(featured);
 info.append(actions);if(artNote)info.append(artNote);$('#featured').replaceChildren(row);
 const mountedBook=heroBook;requestAnimationFrame(()=>mountedBook.mount());
 const seen=new Map(corpus.stories.flatMap(x=>x.themes).map(x=>[x.id,x]));
 $('#virtue-grid').replaceChildren(...[...seen.values()].map(v=>click(s(v),()=>{theme=v.id;catalogue();location.hash='library';$('#themes button[aria-pressed=true]')?.focus();})));
 $('#family-nav').onclick=ev=>{ev.preventDefault();select(corpus.stories.find(x=>x.familyExcerpt)?.id??featured.id);};
 drawSky(featured);
}
function drawSky(featured){
 if(threadPlayback){clearInterval(threadPlayback);threadPlayback=null;}
 skyDispose?.();skyDispose=null;
 const target=$('#astrolabe'),previousJourney=target.querySelector('[data-thread-panel]'),previousFooter=target.querySelector('.cosmos-footer');
 const leavingUniverse=target.dataset.fullUniverse==='true'&&viewMode!=='universe';
 const journeyWasOpen=Boolean(previousJourney?.open)&&!leavingUniverse,footerWasOpen=Boolean(previousFooter?.open)&&!leavingUniverse;
 target.dataset.fullUniverse=String(viewMode==='universe');
 const previousFeatured=target.dataset.featuredStory;
 target.dataset.featuredStory=featured.id;
 // Sync an explicitly open journey with a newly browsed book, not with a
 // language/filter redraw. Never auto-expand the panel on the ordinary desk.
 if(viewMode!=='universe'&&journeyWasOpen&&previousFeatured&&previousFeatured!==featured.id){
  const match=threads.find(x=>x.id===threadId&&x.stops.some(y=>y.story_id===featured.id))??threads.find(x=>x.stops.some(y=>y.story_id===featured.id));
  threadId=match?.id??'';threadIndex=match?match.stops.findIndex(y=>y.story_id===featured.id):0;
 }
 target.setAttribute('aria-label',viewMode==='universe'?(lang==='si'?'සසර බැඳීම් · නාමාවලි විශ්වය':'Saṃsāra · catalogue universe'):t('knowledge'));
 const choice=featured, m=constellation(choice,corpus,sky);
 const nodes=m.nodes;const detail=E('div',null,{class:'sky-evidence','aria-live':'polite'});
 const graph=N('svg',{viewBox:'0 0 540 470',class:'sky-wheel','aria-label':t('knowledge'),role:'group'});
 const C={x:270,y:230},ring=N('g',{class:'sky-rings','aria-hidden':'true'});
 for(const r of [43,88,128,167,196,206])ring.append(N('circle',{cx:C.x,cy:C.y,r}));
 for(let i=0;i<108;i++){const a=i*Math.PI/54,r=i%9===0?196:201;ring.append(N('line',{x1:C.x+Math.cos(a)*r,y1:C.y+Math.sin(a)*r,x2:C.x+Math.cos(a)*206,y2:C.y+Math.sin(a)*206}));}
 for(let i=0;i<12;i++){const a=i*Math.PI/6;ring.append(N('text',{x:C.x+Math.cos(a)*220,y:C.y+Math.sin(a)*220+4},'✦'));}
 graph.append(ring);
 const points=nodes.slice(1).map((n,i)=>{
  const a=-Math.PI/2+i*Math.PI*2/(nodes.length-1), r=(n.kind==='virtue'?124:167)*Math.min(1,sky.zoom);
  const x=C.x+Math.cos(a)*r,y=C.y+Math.sin(a)*r*(sky.depth?.70:1);
  return {n,x,y};
 });
 for(const p of points){
  const e=m.edges.find(x=>x.target===p.n.key), path=N('path',{d:`M ${C.x} ${C.y} Q ${(C.x+p.x)/2+17} ${(C.y+p.y)/2-17} ${p.x} ${p.y}`,class:'sky-edge '+e.type});
  path.append(N('title',{},t(e.type==='commentary_appearance'?'appearance':e.type==='editorial_theme'?'editorial':'related')));graph.append(path);
 }
 const choose=(n)=>{
  sky.active=n.key;
  const row=verified.get(n.story.id);
  detail.replaceChildren(E('p',t(n.kind==='character'?'appearance':n.kind==='virtue'?'editorial':'featured'),{class:'eyebrow'}),E('strong',s(n.name)));
  if(n.character){detail.append(E('p',s(n.character.role)),E('small',n.character.evidence?t('pinnedParagraph')+' '+n.character.evidence.paragraph:t('storyLevel')));}
  else detail.append(E('small',row.source_receipts+' '+t('receipts')+' · '+row.paragraph_pinned_appearances+' '+t('pins')));
  detail.append(linkFor(n.story,t('read')));
  for(const el of graph.querySelectorAll('[data-sky-node]'))el.setAttribute('aria-pressed',String(el.dataset.skyNode===n.key));
 };
 for(const {n,x,y} of [...points,{n:nodes[0],...C}]){
  const el=N('g',{class:'sky-node '+n.kind,role:'button',tabindex:'0','aria-label':s(n.name),'data-sky-node':n.key,transform:`translate(${x},${y})`});
  el.append(N('circle',{r:n===nodes[0]?28:13}),N('text',{y:5},n===nodes[0]?numberOf(n.story):n.kind==='virtue'?'❖':n.kind==='character'?'✦':'◈'),N('title',{},s(n.name)));
  el.onclick=()=>choose(n);el.onfocus=()=>choose(n);el.onpointerenter=()=>choose(n);
  el.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();choose(n);}};
  graph.append(el);
 }
 // SVG typography is redundant with exact names in the keyboard controls and evidence card.
 // Keep the named near ring legible; related stories have exact labels in the keyed list.
 const labels=N('g',{class:'sky-labels','aria-hidden':'true'});
 for(const {n,x,y} of points.filter(p=>p.n.kind!=='story')){
  const above=y<C.y,dy=above?-22:24;
  const label=N('text',{x,y:y+dy,class:'sky-label '+n.kind},'• '+s(n.name));
  const full=N('title',{},s(n.name));label.append(full);labels.append(label);
 }
 labels.prepend(N('text',{x:C.x,y:C.y+45,class:'sky-label sky-core-label'},'• '+s(nodes[0].name)));
 const cullMap=()=>{
  if(!graph.isConnected||graph.hasAttribute('hidden'))return;
  const boxes=[],bounds=graph.getBoundingClientRect();
  const [center,...ringLabels]=labels.children;
  // Distribute the visible labels around the circle before testing collisions.
  const priority=[center,...ringLabels.filter((_,i)=>i%2===0),...ringLabels.filter((_,i)=>i%2)];
  for(const el of priority){
   el.style.visibility='visible';
   const r=el.getBoundingClientRect();
   if(!r.width||boxes.length>=(sky.zoom===1?6:9)||r.left<bounds.left||r.right>bounds.right||
      r.top<bounds.top||r.bottom>bounds.bottom||
      boxes.some(b=>r.left<b.right+6&&r.right+6>b.left&&r.top<b.bottom+5&&r.bottom+5>b.top))
    el.style.visibility='hidden';
   else boxes.push(r);
  }
 };
 graph.append(labels);
 const si=lang==='si';
 // One control bar; characters are a real evidence map, not fictional 3D stars.
 const controls=E('div',null,{class:'cosmos-switch cosmos-toolbar','aria-label':t('viewOptions'),role:'group'});
 const redraw=(selector)=>{drawSky(featured);const next=target.querySelector(selector);if(next?.closest('.cosmos-footer'))next.closest('.cosmos-footer').open=true;next?.focus();};
 const modeBtn=(mode,label)=>click(label,()=>{cosmosMode=mode;redraw('[data-cosmos-mode="'+mode+'"]');},{'aria-pressed':String(cosmosMode===mode),'data-cosmos-mode':mode});
 const keys=E('div',null,{class:'buttons sky-controls','aria-label':si?'දත්ත පෙරහන්':'Graph filters',role:'group'});
 for(const key of ['stories','characters','virtues']){
  const label=key==='characters'&&cosmosMode==='3d'?t(key)+' · 2D':t(key);
  keys.append(click(label,()=>{
   if(key==='characters'&&cosmosMode==='3d'){cosmosMode='2d';sky.characters=true;}
   else sky[key]=!sky[key];
   redraw('[data-sky-control="'+key+'"]');
  },{'aria-pressed':String(key==='characters'?cosmosMode==='2d'&&sky.characters:sky[key]),'data-sky-control':key}));
 }
 const modes=E('div',null,{class:'cosmos-view-controls','aria-label':si?'දසුන':'View',role:'group'});
 modes.append(modeBtn('3d','3D'),modeBtn('2d','2D'),click(viewMode==='universe'?(si?'විශ්වයෙන් පිටවන්න':'Exit universe'):(si?'පූර්ණ විශ්වය':'Full universe'),()=>setUniverse(viewMode!=='universe',featured),{'data-universe-control':'true'}));
 controls.append(modes);
 keys.append(click(t('zoom'),()=>{sky.zoom=sky.zoom===1?(cosmosMode==='3d'?1.16:.76):1;redraw('[data-sky-control="zoom"]');},{'aria-pressed':String(sky.zoom!==1),'data-sky-control':'zoom'}));
 const three=E('div',null,{class:'cosmos-host','aria-label':si?'ත්‍රිමාණ කතා විශ්වය':'3D story constellation'});
 const tip=E('div',si?'කතාවක් තෝරා තරුව ඔබන්න':'Choose a star to open a story',{class:'cosmos-hover','aria-live':'off'});three.append(tip);
 const footer=E('details',null,{class:'cosmos-footer'});footer.open=footerWasOpen||viewMode==='universe';footer.append(E('summary',si?'සිතියම් මෙවලම් · කතා සෙවීම':'Map controls · find a story'));
 const legend=E('ul',null,{class:'sky-legend'});for(const [k,label] of [['commentary_appearance','appearance'],['editorial_theme','editorial'],['shared_editorial_theme','related']])legend.append(E('li',t(label),{class:k}));
 const fallback=E('details',null,{class:'sky-list'});fallback.append(E('summary',si?'යතුරුපුවරුවෙන් දත්ත සිතියම':'Keyboard-accessible map'));
 for(const n of nodes)fallback.append(click(s(n.name),()=>choose(n)));
 const picker=E('div',null,{class:'cosmos-story-picker'}),list=E('select',null,{'aria-label':si?'පිරික්සූ කතාව තෝරන්න':'Choose an indexed story','data-cosmos-picker':'true'});
 for(const story of corpus.stories)list.append(E('option',numberOf(story)+' · '+s(story.title),{value:story.id}));
 list.value=featured.id;picker.append(list,click(si?'කතාව අරින්න':'Open story',()=>select(list.value),{'data-cosmos-open':'true'}));
 const note=E('p',si?'රන් තරු පිරික්සූ කතා පමණි. පාරමී කක්ෂ සංස්කාරක තේමා වේ; ඓතිහාසික සම්බන්ධතා නොවේ.':'Gold stars are indexed stories. Virtue orbits show editorial themes, not historical links.',{class:'cosmos-note'});
 footer.append(keys,picker,legend,note,fallback);
 if(cosmosMode==='2d')footer.append(click(t(sky.depth?'flat':'depth'),()=>{sky.depth=!sky.depth;drawSky(featured);target.querySelector('.cosmos-footer').open=true;target.querySelector('[data-sky-control="depth"]')?.focus();},{'aria-pressed':String(sky.depth),'data-sky-control':'depth'}));
 // A separate, explicitly traditional commentary timeline; no graph identity edges.
 const universeMap=viewMode==='universe'&&cosmosMode==='2d'?N('svg',{viewBox:'0 0 540 470',class:'universe-map','data-catalogue-count':'550',role:'img','aria-label':si?'නාමාවලි අංක 550 සහ පිරික්සූ මාර්ගය':'All 550 catalogue slots and verified thread'}):null;
 const universePoints=new Map(),universeActive=[];
 if(universeMap){
  universeMap.append(N('circle',{cx:270,cy:235,r:218,class:'universe-map-ring','aria-hidden':'true'}));
  for(const slot of catalogueSlots(corpus.stories,catalogueData)){
   const a=slot.number*Math.PI*(3-Math.sqrt(5)),r=214*Math.sqrt((slot.number-.5)/550),x=270+Math.cos(a)*r,y=235+Math.sin(a)*r;
   const node=N('circle',{cx:x,cy:y,r:slot.story?3.6:1.2,class:slot.story?'universe-indexed':'universe-queued','data-universe-slot':slot.number});
   if(slot.story){universePoints.set(slot.story.id,{x,y,node});node.append(N('title',{},numberOf(slot.story)+' · '+s(slot.story.title)));node.onclick=()=>select(slot.story.id);}
   else{const id=coverIdentity(slot,lang);node.append(N('title',{},id.number+' · '+id.title));node.onclick=()=>queued(slot);}
   universeMap.append(node);
  }
 }
 const journey=E('details',null,{class:'samsara-thread','data-thread-panel':'true'});
 journey.open=journeyWasOpen||viewMode==='universe';
 journey.append(E('summary',si?'භව චාරිකාව · අටුවා සමෝධානය':'Fly Across Lives · traditional commentary'));
 const threadChoose=E('select',null,{'aria-label':si?'සමෝධාන චරිතය':'Character thread','data-thread-select':'true'});
 threadChoose.append(E('option',si?'චරිතයක් තෝරන්න':'Choose a character',{value:''}));
 for(const thread of threads)threadChoose.append(E('option',s(thread.name)+' · '+thread.stops.length,{value:thread.id}));
 threadChoose.value=threadId;
 const threadControls=E('div',null,{class:'thread-controls'}),evidence=E('div',null,{class:'thread-evidence','aria-live':'polite','data-thread-evidence':'true'}),steps=E('div',null,{class:'thread-timeline','aria-label':si?'කතා අංක පිළිවෙළ':'Story-number order'});
 function updateJourney(){
  for(const b of figures.children)b.setAttribute('aria-pressed',String(b.dataset.figure===threadId));
  const state=threadState(threads,threadId,threadIndex);
  if(universeMap){universeMap.querySelector('.universe-thread-path')?.remove();for(const n of universeActive.splice(0))n.classList.remove('active');if(state){
   const points=state.ids.map(id=>universePoints.get(id)).filter(Boolean);if(points.length>1)universeMap.insertBefore(N('polyline',{points:points.map(p=>p.x+','+p.y).join(' '),class:'universe-thread-path','data-thread-links':points.length-1,'aria-hidden':'true'}),universeMap.children[1]);const point=universePoints.get(state.active);if(point){point.node.classList.add('active');universeActive.push(point.node);}universeMap.dataset.threadActive=state.active;
  }else delete universeMap.dataset.threadActive;}
  const prev=click(si?'← පෙර කතාව':'← Previous',()=>{threadIndex--;updateJourney();},{'data-thread-prev':'true'}),next=click(si?'ඊළඟ කතාව →':'Next Life →',()=>{threadIndex++;updateJourney();},{'data-thread-next':'true'});
  prev.disabled=!state||state.step===0;next.disabled=!state||state.step===state.thread.stops.length-1;
  const focused=document.activeElement?.dataset?.threadPrev?'prev':document.activeElement?.dataset?.threadNext?'next':null;
  threadControls.replaceChildren(threadChoose,prev,next);
  if(viewMode==='universe'){const play=click(threadPlayback?(si?'⏸ නවත්වන්න':'Pause'):(si?'▶ චාරිකාව':'Play journey'),()=>{
   if(threadPlayback){clearInterval(threadPlayback);threadPlayback=null;updateJourney();return;}
   if(!state)return;if(state.step===state.thread.stops.length-1)threadIndex=0;
   threadPlayback=setInterval(()=>{const active=threadState(threads,threadId,threadIndex);if(!active||active.step>=active.thread.stops.length-1){clearInterval(threadPlayback);threadPlayback=null;}else threadIndex++;updateJourney();},2200);updateJourney();
  },{'data-thread-play':'true','aria-pressed':String(Boolean(threadPlayback))});play.disabled=!state;threadControls.append(play);}
  if(focused==='prev'&&!prev.disabled)prev.focus();if(focused==='next'&&!next.disabled)next.focus();steps.replaceChildren();evidence.replaceChildren();
  if(!state){delete journey.dataset.threadActive;skyDispose?.setThread?.(null);return;}
  threadIndex=state.step;const stop=state.stop;journey.dataset.threadActive=stop.story_id;
  evidence.append(E('p',si?'සාම්ප්‍රදායික අටුවා සමෝධානය':'Traditional Commentary Appearance',{class:'eyebrow'}),E('strong',numberOf(stop.story)+' · '+s(stop.story.title)),E('p',(si?'කතා චරිතය: ':'Story role: ')+s(stop.actor.name)+' · '+s(stop.actor.role)),E('small',(si?'පිරික්සූ අටුවා ඡේදය ':'Pinned commentary paragraph ')+stop.paragraph+' · '+state.thread.stops.length+' '+(si?'කතා':'stories'),{'data-thread-paragraph':String(stop.paragraph)}));
  const receipt=E('details',null,{class:'thread-digest'});
  receipt.append(E('summary',t('sources')+' · SHA-256 '+stop.sha256.slice(0,8)+'…'),E('code',stop.sha256));
  const verse=E('details',null,{class:'thread-verse'});
  verse.append(E('summary',(si?'වෙනම කැනොනික ගාථාව: ':'Separate canonical stanza: ')+stop.story.verse.ref),E('p',stop.story.verse.text,{lang:'pi-Latn','data-thread-verse':stop.story.verse.ref}));
  const mapped=editorialParami(stop.story);evidence.append(E('small',(si?'සංස්කාරක තේමා: ':'Editorial themes: ')+stop.story.themes.map(s).join(' · ')),E('small',(si?'පාරමී කියවීම් මාර්ග: ':'Pāramī navigation: ')+(mapped.length?mapped.map(x=>s(x.parami)).join(' · '):(si?'තවම සම්බන්ධ කර නැත':'Not mapped'))),receipt,verse);
  const link=(label,url)=>E('a',label,{href:url,target:'_blank',rel:'noopener noreferrer'});
  const links=E('div',null,{class:'thread-links'});
  const enLink=link(si?'ඉංග්‍රීසි අටුවා මූලාශ්‍රය ↗':'English commentary source ↗',stop.commentary.url);
  enLink.dataset.threadSource='commentary';const piLink=link(si?'පාලි ගාථාව ↗':'Canonical Pāli ↗',stop.pali.url);piLink.dataset.threadSource='pali';links.append(enLink,piLink);
  const catalogue=stop.story.sources.find(x=>x.kind==='sinhala_catalog');if(catalogue){const siLink=link(si?'සිංහල නාමාවලිය ↗':'Sinhala catalogue source ↗',catalogue.url);siLink.dataset.threadSource='sinhala_catalog';links.append(siLink);}
  if(stop.reader_scene==='identification'){
   links.append(click(si?'සමෝධාන කොටස කියවන්න':'Open identification scene',()=>{safeSet('ja28:page','5');safeSet('ja28:leaf','-1');select('ja28');},{'data-thread-reader':'scene'}));
  }else links.append(click(si?'කතා සාරාංශය':'Open story summary',()=>select(stop.story_id),{'data-thread-reader':'summary'}));
  evidence.append(links,E('small',si?'මෙය අටුවා සම්ප්‍රදායේ හඳුනාගැනීමකි. ඓතිහාසික අනන්‍යතාව හෝ භව කාල අනුපිළිවෙළ තහවුරු නොකරයි.':'Traditional textual identification, not a historical identity or chronological sequence. Ordered by canonical story number.',{class:'quiet'}));
  for(const [i,item] of state.thread.stops.entries()){
   steps.append(click(numberOf(item.story)+' · '+s(item.story.title),()=>{threadIndex=i;updateJourney();},{'data-thread-step':String(i),'aria-pressed':String(i===state.step)}));
  }
  skyDispose?.setThread?.(journey.open?state:null);
 }
 threadChoose.onchange=()=>{if(threadPlayback){clearInterval(threadPlayback);threadPlayback=null;}threadId=threadChoose.value;threadIndex=0;if(threadId&&!sky.stories){sky.stories=true;drawSky(featured);return;}updateJourney();};
 const figures=E('div',null,{class:'thread-figures'});
 for(const th of threads)figures.append(click(s(th.name),()=>{
  threadChoose.value=th.id;threadChoose.onchange();
 },{'data-figure':th.id}));
 journey.append(figures,threadControls,evidence,steps);
 journey.ontoggle=()=>{
  if(!journey.isConnected)return;
  if(!journey.open){if(threadPlayback){clearInterval(threadPlayback);threadPlayback=null;}skyDispose?.setThread?.(null);return;}
  if(!threadId){const match=threads.find(x=>x.stops.some(y=>y.story_id===featured.id));if(match){threadId=match.id;threadIndex=match.stops.findIndex(y=>y.story_id===featured.id);threadChoose.value=threadId;}}
  if(threadId&&!sky.stories){sky.stories=true;drawSky(featured);return;}updateJourney();
 };
 if(viewMode==='universe'){
  const allSlots=catalogueSlots(corpus.stories,catalogueData),catalogueChoose=E('select',null,{'aria-label':si?'සියලු නාමාවලි අංක':'All 550 catalogue entries','data-universe-catalogue':'true'});
  for(const slot of allSlots){const id=coverIdentity(slot,lang);catalogueChoose.append(E('option',id.number+' · '+id.title+(slot.story?'':(si?' · පෝලිමේ':' · Queued')),{value:slot.number}));}
  catalogueChoose.value=String(featured.sinhalaNumber);const catalogueOpen=click(si?'නාමාවලි අංකය බලන්න':'Inspect catalogue entry',()=>{const slot=allSlots[Number(catalogueChoose.value)-1];if(slot.story)select(slot.story.id);else queued(slot);},{'data-universe-catalogue-open':'true'});
  footer.append(E('div',null,{class:'cosmos-story-picker'}));footer.lastChild.append(catalogueChoose,catalogueOpen);
 }
 target.replaceChildren(controls,three,graph,...(universeMap?[universeMap]:[]),detail,journey,footer);
 updateJourney();
 graph.toggleAttribute('hidden',cosmosMode==='3d'||Boolean(universeMap));three.hidden=cosmosMode==='2d';
 // Character evidence remains available through the accessible 2D map/list.
 choose(nodes.find(n=>n.key===sky.active)??nodes[0]);
 if(cosmosMode==='2d'){
  const resize=new ResizeObserver(cullMap);
  resize.observe(graph);document.fonts.ready.then(cullMap);
  skyDispose=()=>resize.disconnect();
 }
 if(cosmosMode==='3d'){
  mountCosmos(three,{slots:catalogueSlots(corpus.stories,catalogueData),onQueued:queued,onPreview:slot=>{const id=coverIdentity(slot,lang);tip.textContent=id.number+' · '+id.title+(si?' · පෝලිමේ':' · Queued')},stories:corpus.stories.filter(story=>verified.has(story.id)),featured,lang,showStories:sky.stories||Boolean(journey.open&&threadId),showVirtues:sky.virtues,zoom:sky.zoom,thread:journey.open?threadState(threads,threadId,threadIndex):null,onOpen:id=>select(id),onHover:story=>{const mapped=story?editorialParami(story):[];tip.textContent=story?numberOf(story)+' · '+s(story.title)+(mapped.length?' · '+mapped.map(x=>s(x.parami)).join(' · '):' · '+(si?'සංස්කාරක තේමා: ':'Editorial themes: ')+story.themes.slice(0,2).map(s).join(' · '))+' · '+(si?'කතාව අරින්න':'Click to open'):(si?'කතාවක් තෝරා තරුව ඔබන්න':'Choose a star to open a story');},onFailure:()=>{if(!three.isConnected)return;cosmosMode='2d';drawSky(featured);}}).then(dispose=>{if(three.isConnected){skyDispose=dispose;if(journey.open&&threadId)dispose.setThread?.(threadState(threads,threadId,threadIndex));}else dispose();});
 }

}
function draw(){decorate();catalogue();reader();atlas();feature();}
$('#view-mode').onclick=()=>{if(viewMode==='universe'){setUniverse(false,readLocator(featuredId,corpus.stories)??corpus.stories[0]);return;}viewMode=viewMode==='cosmos'?'book':'cosmos';const u=new URL(location.href);if(viewMode==='cosmos'){u.searchParams.set('view','cosmos');u.hash='astrolabe';}else{u.searchParams.delete('view');u.hash=selected?'reader':'';}history.replaceState({},'',u);decorate();const target=viewMode==='cosmos'?$('#astrolabe'):(!$('#reader').hidden?$('#reader'):$('#featured'));target.scrollIntoView({block:'start',behavior:'instant'});};
document.querySelector('.views a[href="#astrolabe"]').addEventListener('click',ev=>{
 if(selected&&viewMode==='book'){ev.preventDefault();$('#view-mode').click();}
});
$('#mode').onclick=()=>{dark=!dark;safeSet('color',dark?'dark':'light');const book=$('#puskola-book');if(book?.syncPaper)book.syncPaper(dark);decorate();};
$('#lang').onclick=()=>{lang=lang==='si'?'en':'si';safeSet('language',lang);const u=new URL(location.href);u.searchParams.set('lang',lang);history.replaceState({},'',u);if(corpus){const y=window.scrollY;draw();requestAnimationFrame(()=>window.scrollTo(0,y));}else decorate();};
$('#query').oninput=()=>{if(corpus)catalogue();};
for(const a of document.querySelectorAll('.views a:not([href="#astrolabe"])'))a.addEventListener('click',()=>{if(viewMode==='universe'){viewMode='cosmos';const u=new URL(location.href);u.searchParams.set('view','cosmos');history.replaceState({},'',u);decorate();feature();}if(a.getAttribute('href')==='#library'){shelfOpen=true;catalogue();}});
document.addEventListener('keydown',ev=>{if(ev.key==='Escape'&&viewMode==='universe'&&!$('#volume').open){setUniverse(false,readLocator(featuredId,corpus.stories)??corpus.stories[0]);}});

window.addEventListener('popstate',()=>{if(corpus){const v=new URL(location.href).searchParams.get('lang');if(v==='si'||v==='en')lang=v;applyUrl();draw();if(selected&&viewMode==='book')focusReader();}});
decorate();
try{
 const [r,v,c,q,art]=await Promise.all([fetch('./stories.json'),fetch('./verification_report.json'),fetch('./catalogue.json'),fetch('./samsara-threads.json'),fetch('./illustration-index.json').then(r=>r.ok?r.json():null).catch(()=>null)]);if(!r.ok||!v.ok||!c.ok||!q.ok)throw Error('Story data or verification report unavailable');
 corpus=validateCorpus(await r.json());if(art)try{illustrationIndex=validateIllustrationIndex(art,corpus.stories);}catch{illustrationIndex=null;}threads=validateThreads(await q.json(),corpus.stories);report=await v.json();verified=bindVerification(corpus,report);catalogueData=await c.json();catalogueSlots(corpus.stories,catalogueData);applyUrl();draw();if(selected&&viewMode==='book')focusReader();
}catch(error){
 $('#status').textContent=t('error');$('#status').setAttribute('role','alert');console.error(error.message);
}

function readerQuality(id,language,context='list'){const si=language==='si',status=report.full_book_audit.readers[id]?.reader_status;if(status==='complete_abridged_entry_modern_sinhala_draft')return si?'සංක්ෂිප්ත සටහන · සම්බන්ධ සම්පූර්ණ කතාව වෙනම':'Abridged entry · linked full narrative';if(status==='complete_english_modern_sinhala_draft')return si?'සම්පූර්ණ කතාව · නව සිංහල පරිවර්තනය (කෙටුම්පත)':'Complete English · new Sinhala translation draft';if(status==='summary_only')return si?'සාරාංශය පමණි':'Summary only';if(context==='shelf')return si?'මුල් පාඨය · පිරික්සමින්':'Full text · review pending';return si?(context==='hero'?'සම්පූර්ණ පාඨය · පිටපත් පිරික්සමින්':'සම්පූර්ණ පාඨය · පිරික්සමින්'):'Full text · transcription review';}
