import {orbitStep,projectAtlas,themesInOtherStories} from './atlas-perspective.mjs';
import {findStories,hasFamilyReader,readLocator,shapeGraph,validateCorpus} from './model.mjs';
const $=q=>document.querySelector(q);
const strings={
 si:{skip:'ප්‍රධාන අන්තර්ගතයට',kicker:'කතා · චරිත · මූලාශ්‍ර',hero:'ජාතක කතා\nනව ඇසකින්',intro:'කතා කියවන්න. ඒවායේ චරිත හා තීරණ අනුගමනය කරන්න. පාලි ගාථා සහ පසුකාලීන කතා විස්තර වෙන වෙනම බලන්න.',browse:'කතා ගවේෂණය කරන්න ↓',library:'කතා එකතුව',search:'කතාවක්, චරිතයක් හෝ අංකයක් සොයන්න',connections:'චරිත සිතියම',graphNote:'කතාවක් තෝරා එහි චරිත බලන්න. ඉරි දක්වන්නේ කතාවක චරිතයක් පෙනී සිටීමයි.',footer:'ආගමික සම්ප්‍රදාය, පාඨ සාක්ෂි හා නූතන සාරාංශ වෙන වෙනම දක්වා ඇත.',verified:'මූලාශ්‍ර පරීක්ෂා කළ කතා',initial:'නියමු එකතුව',all:'සියලු තේමා',none:'ගැළපෙන කතා නැත.',read:'කියවන්න →',numbers:'සිංහල නාමාවලි අංකය',resume:'නැවත කියවන්න',featured:'අද විශේෂ කතාව',pilotSummary:'නූතන කියවීම් සාරාංශය',summaryNote:'අටුවා කතා විස්තරය ඇසුරින් අලුතින් ලියූ සාරාංශයකි. මුල් පාඨයේ පරිවර්තනයක් නොවේ.',verse:'කැනොනික පාලි ගාථාව',commentary:'කතා විස්තරයේ මූලාශ්‍රය (ඉංග්‍රීසි)',pali:'පාලි පාඨ මූලාශ්‍රය',sinhala_catalog:'සිංහල නාමාවලිය',sources:'සාක්ෂි හා මූලාශ්‍ර',open:'මූලාශ්‍රය විවෘත කරන්න ↗',role:'අටුවා කතාවේ චරිතය',question:'එකට කතා කරමු',bookmark:'පොත් සලකුණ තබන්න',bookmarked:'සලකුණ ඉවත් කරන්න',fontDown:'අකුරු කුඩා කරන්න',fontUp:'අකුරු විශාල කරන්න',light:'පැහැදිලි පසුබිම',dark:'අඳුරු පසුබිම',error:'කතා දත්ත ලබාගත නොහැක.',graphTitle:'කතාව හා එහි චරිත සම්බන්ධතා'},
 en:{skip:'Skip to main content',kicker:'Stories · Characters · Sources',hero:'Jātaka stories\nthrough a new lens',intro:'Read the stories, follow their characters and decisions, and distinguish the canonical Pāli verses from later narrative accounts.',browse:'Explore stories ↓',library:'Story library',search:'Find a story, character or number',connections:'Character atlas',graphNote:'Choose a story to see its characters. A line represents a character’s appearance in that story.',footer:'Religious tradition, textual evidence and modern summaries are presented separately.',verified:'source-checked stories',initial:'Pilot collection',all:'All themes',none:'No matching stories.',read:'Read story →',numbers:'Sinhala catalogue number',resume:'Continue reading',featured:'Featured story',pilotSummary:'Modern reading summary',summaryNote:'An original summary based on the commentary narrative, not a translation of the source text.',verse:'Canonical Pāli verse',commentary:'Commentary narrative source (English)',pali:'Pāli text source',sinhala_catalog:'Sinhala catalogue',sources:'Evidence and sources',open:'Open source ↗',role:'Character in the commentary narrative',question:'A question to discuss',bookmark:'Bookmark story',bookmarked:'Remove bookmark',fontDown:'Decrease reading font size',fontUp:'Increase reading font size',light:'Light theme',dark:'Dark theme',error:'The story data could not be loaded.',graphTitle:'Story and character appearances'},
};
function safeGet(key,fallback=null){try{return localStorage.getItem('jc:'+key)??fallback;}catch{return fallback;}}
function safeSet(key,v){try{localStorage.setItem('jc:'+key,v);}catch{}}
const initial=new URL(location.href).searchParams.get('lang');
let lang=initial==='si'||initial==='en'?initial:(safeGet('language')==='en'?'en':'si');
let dark=safeGet('color','dark')!=='light', font=Number(safeGet('font','1.05'));
if(!Number.isFinite(font)||font<.9||font>1.6)font=1.05;
let corpus, selected=null, character=null, theme='', fullReading=null;
const familyWords={
 si:{note:'කියවීමට පෙර',partial:'පවුලේ අය සමඟ කියවීමට කෙටි කොටස',help:'මෙය කතාවේ කොටසක් පමණි. සම්පූර්ණ සාරාංශය නොවේ.',show:'සම්පූර්ණ සාරාංශය පෙන්වන්න',hide:'කෙටි කොටසට ආපසු යන්න',full:'සම්පූර්ණ සංස්කාරක සාරාංශය'},
 en:{note:'Before reading',partial:'Short excerpt for families',help:'This is only part of the story, not the complete summary.',show:'Show the full summary',hide:'Return to the short excerpt',full:'Full editorial summary'},
};
const atlasStrings={
 si:{depth:'ත්‍රිමාණ දසුන',orbitControls:'සිතියමේ දසුන',left:'වමට හරවන්න',right:'දකුණට හරවන්න',reset:'මුල් දසුන',sharedThemes:'එකම තේමාව ඇති වෙනත් කතා',themeNote:'මේ තේමා සංස්කාරකයන් යෝජනා කළ කියවීම් මාර්ග වේ.',pinnedParagraph:'පිරික්සූ අටුවා ඡේද අංකය',excerptNote:'මෙය තෝරාගත් එක් ගාථාවකි; සම්පූර්ණ ජාතක පාඨය නොවේ.'},
 en:{depth:'3D perspective',orbitControls:'Atlas view options',left:'Turn left',right:'Turn right',reset:'Reset view',sharedThemes:'Other stories with this theme',themeNote:'Themes are editorial reading suggestions, not links between character identities.',pinnedParagraph:'Checked commentary paragraph',excerptNote:'This is one selected stanza, not the complete Jātaka text.'},
};
let perspective=false,turn=0;
const t=k=>strings[lang][k]??atlasStrings[lang][k]??k;
const s=obj=>obj?.[lang]??obj?.si??'';
const E=(tag,txt,attrs={})=>{const el=document.createElement(tag);if(txt!=null)el.textContent=txt;for(const[k,v]of Object.entries(attrs))el.setAttribute(k,v);return el;};
const N=(tag,attrs={},label)=>{const el=document.createElementNS('http://www.w3.org/2000/svg',tag);for(const[k,v]of Object.entries(attrs))el.setAttribute(k,v);if(label)el.textContent=label;return el;};
const click=(text,fn,attrs={})=>{const b=E('button',text,{type:'button',...attrs});b.onclick=fn;return b;};
const code=story=>story.id.toUpperCase()+' · '+t('numbers')+' '+String(story.sinhalaNumber).padStart(3,'0');
const bookmarkSet=()=>{try{const a=JSON.parse(safeGet('bookmarks','[]'));return new Set(Array.isArray(a)?a:[]);}catch{return new Set();}};
function decorate(){
 document.documentElement.lang=lang;document.documentElement.dataset.color=dark?'dark':'light';document.documentElement.style.setProperty('--reading',font.toFixed(2)+'rem');
 for(const el of document.querySelectorAll('[data-text]'))el.textContent=t(el.dataset.text);
 $('#lang').textContent=lang==='si'?'English':'සිංහල';$('#lang').lang=lang==='si'?'en':'si';
 $('#mode').setAttribute('aria-label',t(dark?'light':'dark'));
}
function applyUrl(){
 fullReading=null;
 const url=new URL(location.href);
 if(readLocator(url.searchParams.get('story'),corpus.stories)){
  selected=url.searchParams.get('story');character=null;
 }else {selected=null;character=null;}
}
function select(id,focus=true){
 fullReading=null;
 if(readLocator(id,corpus.stories)===null)return;
 selected=id;character=null;
 const url=new URL(location.href);url.searchParams.set('story',id);url.hash='reader';history.pushState({},'',url);
 safeSet('recent',id);draw();
 if(focus)$('#reader').focus();
}
function catalogue(){
 const all=corpus.stories, result=findStories(all,$('#query').value,theme);
 const regions=$('#status'), recent=readLocator(safeGet('recent'),all);
 const today=all[Math.floor(Date.now()/86400000)%all.length];
 regions.replaceChildren(E('strong',all.length+' '+t('verified')),document.createTextNode(' · '+t('initial')+' · '+t('featured')+': '),linkFor(today,s(today.title)));
 if(recent)regions.append(document.createTextNode(' · '),linkFor(recent,t('resume')));
 const activeTheme=new Map(all.flatMap(x=>x.themes).map(x=>[x.id,x]));
 $('#themes').replaceChildren(...[['',t('all')],...[...activeTheme].map(([id,label])=>[id,s(label)])].map(([id,label])=>{
   const b=click(label,()=>{theme=id;catalogue();$('#themes button[aria-pressed=true]')?.focus();},{'aria-pressed':String(theme===id)});return b;
 }));
 $('#search-status').textContent=result.length===0?t('none'):String(result.length)+' / '+all.length;
 const marks=bookmarkSet();
 const cards=result.map(story=>{
   const card=E('article',null,{class:'card'}),head=E('div');
   head.append(E('span',code(story),{class:'catalog-code'}), E('h3',(marks.has(story.id)?'★ ':'')+s(story.title)), E('p',story.title.pi,{lang:'pi-Latn',class:'quiet'}), E('p',story.themes.map(s).join(' · '),{class:'quiet'}));
   card.append(head,linkFor(story,t('read')));return card;
 });
 $('#cards').replaceChildren(...cards);
}
function linkFor(story,caption){
 const u=new URL(location.href);u.searchParams.set('story',story.id);u.hash='reader';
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
function reader(){
 const panel=$('#reader'),story=readLocator(selected,corpus.stories);
 panel.hidden=!story;if(!story){panel.replaceChildren();return;}
 const heading=E('div',null,{class:'section-title'}),names=E('div'),controls=E('div',null,{class:'buttons'}),marks=bookmarkSet();
 names.append(E('p',code(story),{class:'catalog-code'}),E('h2',s(story.title)),E('div',story.title.pi,{lang:'pi-Latn',class:'quiet'}));
 const toggle=click(marks.has(story.id)?t('bookmarked'):t('bookmark'),()=>{
  const m=bookmarkSet();m.has(story.id)?m.delete(story.id):m.add(story.id);
  safeSet('bookmarks',JSON.stringify([...m]));catalogue();toggle.textContent=m.has(story.id)?t('bookmarked'):t('bookmark');toggle.setAttribute('aria-pressed',String(m.has(story.id)));
 },{'aria-pressed':String(marks.has(story.id))});
 for(const [delta,label,k]of [[-.1,'A−','fontDown'],[.1,'A+','fontUp']])controls.append(click(label,()=>{
  font=Math.max(.9,Math.min(1.6,font+delta));safeSet('font',String(font));decorate();
 },{'aria-label':t(k)}));
 heading.append(names,controls);controls.append(toggle);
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
 section.append(E('p',t('summaryNote'),{class:'quiet'}),E('h3',t('verse')),cite,E('p',t('excerptNote'),{class:'quiet'}),E('h3',t('question')),E('p',s(story.question)),E('p',s(story.caveats),{class:'quiet'}),E('h3',t('sources')),...story.sources.map(sourceCard));
 panel.replaceChildren(heading,section);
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
  const graph=N('svg',{viewBox:'0 0 600 370',role:'img','aria-label':t('graphTitle'),'data-atlas-view':perspective?'perspective':'flat','data-angle':String(turn)});
  if(perspective)graph.append(N('ellipse',{cx:m.origin.x,cy:m.origin.y,rx:167,ry:95,class:'atlas-orbit-ring'}));
  for(const p of display.characters)graph.append(N('line',{x1:m.origin.x,y1:m.origin.y,x2:p.x,y2:p.y,class:'graph-line'}));
  const core=()=>graph.append(N('circle',{cx:m.origin.x,cy:m.origin.y,r:29,class:'graph-node selected'}),N('text',{x:m.origin.x,y:m.origin.y+5,class:'node-label',style:'fill:var(--deep)'},m.origin.id.toUpperCase()));
  function sceneNode(p){
   const r=Math.round(16*(p.scale??1)),focused=p.id===character;
   const el=N('circle',{cx:p.x,cy:p.y,r,class:'graph-node'+(focused?' selected':''),style:'cursor:pointer'});
   el.onclick=()=>choose(p.id);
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
  description.replaceChildren(E('strong',s(c.name)),E('p',s(c.role),{class:'quiet'}));
  if(c.evidence)description.append(E('p',t('pinnedParagraph')+': '+c.evidence.paragraph,{class:'quiet','data-evidence-paragraph':c.evidence.paragraph}));
  description.append(E('a',t('commentary')+' ↗',{href:choice.sources.find(x=>x.kind===c.source).url,target:'_blank',rel:'noopener noreferrer'}));paint();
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
function draw(){decorate();catalogue();reader();atlas();}
$('#mode').onclick=()=>{dark=!dark;safeSet('color',dark?'dark':'light');decorate();};
$('#lang').onclick=()=>{lang=lang==='si'?'en':'si';safeSet('language',lang);const u=new URL(location.href);u.searchParams.set('lang',lang);history.replaceState({},'',u);if(corpus)draw();else decorate();};
$('#query').oninput=()=>{if(corpus)catalogue();};
window.addEventListener('popstate',()=>{if(corpus){const v=new URL(location.href).searchParams.get('lang');if(v==='si'||v==='en')lang=v;applyUrl();draw();}});
decorate();
try{
 const r=await fetch('./stories.json');if(!r.ok)throw Error('Story data unavailable');
 corpus=validateCorpus(await r.json());applyUrl();draw();
}catch(error){
 $('#status').textContent=t('error');$('#status').setAttribute('role','alert');console.error(error.message);
}
