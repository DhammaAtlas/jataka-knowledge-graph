import {createHash} from 'node:crypto';

export const sha256=value=>createHash('sha256').update(value).digest('hex');
const canonicalSpace=text=>text.normalize('NFC').replace(/\s+/gu,' ').trim();
const entities={amp:'&',quot:'"',apos:"'",lt:'<',gt:'>',nbsp:' ',ndash:'–',mdash:'—',lsquo:'‘',rsquo:'’',ldquo:'“',rdquo:'”',hellip:'…',shy:''};
const visible=markup=>canonicalSpace(markup
 .replace(/<!--[\s\S]*?-->/g,'')
 .replace(/<sup\b[^>]*class=["'][^"']*\bftnt\b[^"']*["'][^>]*>[\s\S]*?<\/sup>/gi,'')
 .replace(/<br\b[^>]*>/gi,' ')
 .replace(/<[^>]*>/g,'')
 .replace(/&(#x[0-9a-f]+|#\d+|[a-z][a-z]+);/gi,(whole,key)=>{
  const k=key.toLowerCase();if(Object.hasOwn(entities,k))return entities[k];
  if(k.startsWith('#')){const n=k[1]==='x'?parseInt(k.slice(2),16):Number(k.slice(1));if(n>0&&n<=0x10ffff)return String.fromCodePoint(n);}
  return whole;
 }));
const exact=(rows,name)=>{
 if(rows.length!==1)throw Error('Expected one checked '+name+' boundary, received '+rows.length);
 return rows[0];
};

/** Fingerprint only the edition's narrative and waypoint identity, not site furniture. */
export function commentaryContent(html,{canonical,mirrorPageMarkers}){
 const title=visible(exact([...html.matchAll(/<h1\b[^>]*\bid=["']title["'][^>]*>([\s\S]*?)<\/h1>/gi)],'story title')[1]);
 if(!title.startsWith('Jataka '+canonical+': '))throw Error('Wrong commentary story title: '+title);
 const start=exact([...html.matchAll(/<div\b[^>]*\bid=["']scontent["'][^>]*>/gi)],'commentary opening');
 const end=exact([...html.matchAll(/<section\b[^>]*\bclass=["'][^"']*\bfootnotes\b[^"']*["'][^>]*>/gi)],'commentary ending');
 const begin=start.index+start[0].length;
 if(end.index<=begin)throw Error('Inverted commentary boundaries');
 const story=html.slice(begin,end.index);
 const pages=[...new Set([...story.matchAll(/\b(?:id|name)=["']page-(\d+)["']/gi)].map(m=>Number(m[1])))];
 if(!Array.isArray(mirrorPageMarkers)||pages.join(',')!==mirrorPageMarkers.join(','))throw Error('Incorrect printed-page bounds for JA'+canonical);
 const paragraphs=[...story.matchAll(/<p\b[^>]*>([\s\S]*?)<\/p>/gi)].map(p=>visible(p[1])).filter(p=>p&&!/^_{3,}$/.test(p));
 // Ja 8's Chalmers entry explicitly refers the main narratives to Ja 462.
 // Its independently pinned abridged witness has exactly five paragraphs.
 const abridgedGamani=canonical===8&&title==='Jataka 8: Gāmani-jātaka'&&pages.join(',')==='30';
 if((abridgedGamani?paragraphs.length!==5:paragraphs.length<6)||paragraphs.some(p=>p.length>25000))
  throw Error('Invalid commentary paragraphs');
 return {title,pages,paragraphs};
}

/** Independently pinned public-domain edition in the 2016 SuttaCentral archive.
 * Page arrays are native archive markers, not claimed printed range endpoints. */
export function archivedCommentaryContent(html,storyId,{archive_title,archive_pali_markers,archive_english_markers,archive_paragraph_count}){
 if(!/^ja[1-9]\d*$/.test(storyId))throw Error('Unsafe archive story ID');
 const boundary=new RegExp('<section class="sutta" id="'+storyId+'"><div class="hgroup">([\\s\\S]*?)</div>','g');
 const start=exact([...html.matchAll(boundary)],'archive story title');
 const heading=visible(exact([...start[1].matchAll(/<h1>([\s\S]*?)<\/h1>/g)],'archive heading')[1]);
 if(heading!==archive_title||!heading.startsWith(storyId.slice(2)+'. '))throw Error('Wrong archived story title');
 const tail=html.slice(start.index+start[0].length);
 const end=exact([...tail.matchAll(/<aside id="metaarea">/g)],'archive commentary end');
 if(!tail.slice(end.index).includes('edited by <span class="author">E.B. Cowell</span>'))throw Error('Wrong archived edition');
 const body=tail.slice(0,end.index);
 const pages=[...body.matchAll(/id="pts-vp-pi(\d+)"/g)].map(m=>+m[1]);
 const englishPages=[...body.matchAll(/id="pts-vp-en(\d+)"/g)].map(m=>+m[1]);
 const paragraphs=[...body.matchAll(/<p>([\s\S]*?)<\/p>/g)].map(m=>visible(m[1]));
 if(!Array.isArray(archive_pali_markers)||!Array.isArray(archive_english_markers)||!pages.length||
    pages.join(',')!==archive_pali_markers.join(',')||englishPages.join(',')!==archive_english_markers.join(',')||
    !Number.isSafeInteger(archive_paragraph_count)||paragraphs.length!==archive_paragraph_count||
    paragraphs.some(p=>!p||p.length>25000))throw Error('Wrong archived page scope');
 return {title:heading,pages,englishPages,paragraphs};
}

/** Exact Chalmers Ja 14 in the independently hosted SuttaCentral archive. */
export function archivedJa14Content(html){
 const start=exact([...html.matchAll(/<section class="sutta" id="ja14"><div class="hgroup">([\s\S]*?)<\/div>/g)],'Ja 14 archive title');
 if(!/<h1>14\. Vatamiga Jātaka<\/h1>/.test(start[1]))throw Error('Wrong archived Ja 14 title');
 const court=html.slice(start.index+start[0].length);
 const end=exact([...court.matchAll(/<aside id="metaarea">/g)],'Ja 14 archive end');
 const body=court.slice(0,end.index);
 const attribution=court.slice(end.index,court.indexOf('</aside>',end.index));
 if(!/Vol\. 1, translated by <span class="author">Robert Chalmers<\/span>, 1895\./.test(attribution))throw Error('Wrong Ja 14 archived edition');
 const pages=[...body.matchAll(/id="pts-vp-pi(\d+)"/g)].map(m=>+m[1]);
 const englishPages=[...body.matchAll(/id="pts-vp-en(\d+)"/g)].map(m=>+m[1]);
 const paragraphs=[...body.matchAll(/<p>([\s\S]*?)<\/p>/g)].map(m=>visible(m[1]));
 if(pages.join(',')!=='157,158,159'||englishPages.join(',')!=='45,46'||paragraphs.length!==16||paragraphs.some(p=>!p||p.length>25000))
  throw Error('Wrong Ja 14 commentary scope');
 return {title:'14. Vatamiga Jātaka',pages,englishPages,paragraphs};
}

/** Exact catalogue row edition number, label and stable host/path; HTML chrome is out of scope. */
export function catalogueContent(html,{expectedUrl,sinhalaNumber,numberSeparator='space'}){
 const target=new URL(expectedUrl);
 const candidates=[...html.matchAll(/<a\b[^>]*href=["'](https?:\/\/[^"']+)["'][^>]*>([\s\S]*?)<\/a>/gi)].flatMap(m=>{
  try{const u=new URL(m[1].trim());return u.host===target.host&&u.pathname===target.pathname?[visible(m[2])]:[];}catch{return [];}
 });
 const label=exact(candidates,'Sinhala catalogue row');
 const number=String(sinhalaNumber).padStart(3,'0');
 if(numberSeparator!=='space'&&numberSeparator!=='hyphen')throw Error('Unknown Sinhala catalogue number separator');
 const separator=numberSeparator==='hyphen'?'- ':' ';
 if(!label.startsWith(number+separator)||!label.slice(number.length+separator.length).trim())throw Error('Incorrect Sinhala catalogue number or label');
 return {number,label,host:target.host,path:target.pathname};
}
export function attest(content){return sha256(JSON.stringify(content));}

/** Exact complete numbered stanza, with no verse, title or other-book substitution. */
export function verifyCanonicalStanza(story, canon) {
 const segments=story.verse?.segments;
 const ref=story.verse?.ref;
 const key=typeof ref==='string'&&ref.match(/^(ja[1-9]\d*):(\d+)\.1$/);
 if(!key||key[1]!==story.id||!Array.isArray(segments)||segments.length<2||segments.length>32)
  throw Error('Invalid canonical stanza reference: '+story.id);
 const prefix=story.id+':'+key[2]+'.';
 const expected=Object.keys(canon).filter(k=>k.startsWith(prefix)&&/^\d+$/.test(k.slice(prefix.length)))
  .sort((a,b)=>Number(a.slice(prefix.length))-Number(b.slice(prefix.length)));
 if(segments.length!==expected.length||segments.some((v,i)=>v?.ref!==prefix+(i+1)||v.ref!==expected[i]||
    typeof v.text!=='string'||!v.text.trim()||v.text!==canon[v.ref])||
    story.verse.text!==segments.map(v=>v.text.trimEnd()).join('\n'))
  throw Error('Canonical stanza mismatch: '+story.id);
 return segments.length;
}

/** Paths are derived from editorially scoped source URLs, never arbitrary fixture inputs. */
export function fixtureName(storyId,receipt){
 const url=new URL(receipt.pin_url);
 if(url.protocol!=='https:'||url.username||url.password||url.port||url.search||url.hash)
  throw Error('Unsafe source pin');
 if(receipt.kind==='pali'&&/^ja[1-9]\d*$/.test(storyId)&&url.hostname==='raw.githubusercontent.com'&&
    new RegExp('^/suttacentral/bilara-data/[a-f0-9]{40}/root/pli/ms/sutta/kn/ja/'+storyId+'_root-pli-ms\\.json$').test(url.pathname))
  return storyId+'.json';
 if(/^ja[1-9]\d*$/.test(storyId)&&receipt.kind==='commentary'&&receipt.fingerprint==='sc2016-story-content-v1'&&url.hostname==='www.dhammatalks.net'&&url.pathname===('/suttacentral/sc2016/sc/en/'+storyId+'.html'))return 'sc2016-'+storyId+'.html';
 if(storyId==='ja14'&&receipt.kind==='commentary'&&receipt.fingerprint==='sc2016-ja14-content-v1'&&url.hostname==='www.dhammatalks.net'&&url.pathname==='/suttacentral/sc2016/sc/en/ja14.html')return 'sc2016-ja14.html';
 if(receipt.kind==='commentary'&&url.hostname==='www.wisdomlib.org'){
  const slug=url.pathname.match(/^\/buddhism\/book\/jataka-tales-english\/d\/doc([0-9]+)\.html$/);
  if(slug)return slug[1]+'.html';
 }
 if(receipt.kind==='sinhala_catalog'&&url.hostname==='www.sjp.ac.lk'&&url.pathname==='/buddhism/download-buddhist-555-jathaka-katha-free-pdf/')
  return 'usj.html';
 throw Error('Unexpected source edition or location: '+receipt.kind);
}

export function verifyAppearanceEvidence(story, commentary){
 let checked=0;
 for(const actor of story.characters){
  if(actor.evidence===undefined)continue;
  const {paragraph,sha256:digest}=actor.evidence??{};
  const source=Number.isSafeInteger(paragraph)&&paragraph>=1&&commentary.paragraphs[paragraph-1];
  if(!source||!/^[a-f0-9]{64}$/.test(digest)||sha256(source)!==digest)
    throw Error('Commentary appearance receipt mismatch: '+story.id+'/'+actor.id);
  checked++;
 }
 return checked;
}

export function verifyEnglishPublisherIdentity(html,expectedTitle){
 const head=exact([...html.matchAll(/<head\b[^>]*>([\s\S]*?)<\/head>/gi)],'English publisher document head');
 const row=exact([...head[1].matchAll(/<title\b[^>]*>([\s\S]*?)<\/title>/gi)],'English publisher story title');
 if(visible(row[1])!==expectedTitle)throw Error('Incorrect English publisher edition title');
}

/** A manually aligned numbered stanza. Scope the extraction to its edition's named section. */
export function extractEnglishWitnessStanza(html,section,number){
 if(!Number.isSafeInteger(number)||number<1||typeof section!=='string'||!section.trim())
  throw Error('Invalid English stanza locator');
 const headings=[...html.matchAll(/<p\b[^>]*class=["'][^"']*\bHeading[0-9]+\b[^"']*["'][^>]*>([\s\S]*?)<\/p>/gi)];
 const start=exact(headings.filter(h=>visible(h[1])===section),'English witness section');
 const end=headings.find(h=>h.index>start.index);
 const scope=html.slice(start.index+start[0].length,end?.index);
 const verses=[...scope.matchAll(/<p\b[^>]*>([\s\S]*?)<\/p>/gi)].map(m=>visible(m[1]));
 return exact(verses.filter(v=>v.startsWith(number+'. ')),'English witness stanza '+number);
}

/** Extract only the two pinned publisher PDF pages, with page/section checks. */
export function extractEnglishPdfStanza(text,pdf,section,number){
 const pages=text.split('\f');
 if(pages.at(-1)?.trim()==='')pages.pop();
 if(pages.length!==2||!Array.isArray(pdf.printedPages)||pdf.printedPages.length!==2||
  pages.some((page,index)=>page.trimStart().split('\n')[0].trim()!==
   'Ja 547 The Story about (the Great King) Vessantara – '+pdf.printedPages[index]))
  throw Error('Unexpected English witness printed pages');
 const verseRows=pages.map((page,index)=>{
  const lines=page.split('\n');
  const heading=lines.flatMap((line,i)=>line.trim()===section?[i]:[]);
  if(heading.length!==(index===0?1:0))throw Error('Unexpected English witness PDF section');
  return lines.slice(index===0?heading[0]+1:1).join('\n');
 });
 const grammar=new RegExp('^ {3}'+number+'\\. [^\\n]+(?:\\n {3}(?![0-9]+\\. )[^\\s][^\\n]*)*','gm');
 const hits=verseRows.flatMap(page=>[...page.matchAll(grammar)]);
 return canonicalSpace(exact(hits,'English PDF witness stanza '+number)[0]);
}

export function verifyEditionAlignment(story,canonical,english,alignment,extract=extractEnglishWitnessStanza){
 const {canonicalRef,canonicalContrastRef,englishStanza,englishContrastStanza,section,englishSha256,englishContrastSha256,canonicalContrastSha256}=alignment;
 if(story.id!==alignment.story||story.verse.ref!==canonicalRef||englishStanza===englishContrastStanza||
    englishContrastStanza!==Number(canonicalRef?.match(/:(\d+)\.1$/)?.[1])||
    canonicalContrastRef===canonicalRef||!canonicalContrastRef?.startsWith(story.id+':'))
  throw Error('Inconsistent edition alignment or same-number control');
 const nominated=extract(english,section,englishStanza);
 const contrast=extract(english,section,englishContrastStanza);
 const contrastPrefix=canonicalContrastRef.replace(/\.1$/,'.');
 const contrastKeys=Object.keys(canonical).filter(k=>k.startsWith(contrastPrefix)&&/^\d+$/.test(k.slice(contrastPrefix.length)))
  .sort((a,b)=>Number(a.slice(contrastPrefix.length))-Number(b.slice(contrastPrefix.length)));
 if(!contrastKeys.length||contrastKeys[0]!==canonicalContrastRef||
    sha256(JSON.stringify(contrastKeys.map(k=>[k,canonical[k]])))!==canonicalContrastSha256||
    sha256(nominated)!==englishSha256||sha256(contrast)!==englishContrastSha256||
    englishSha256===englishContrastSha256)
  throw Error('Reviewed edition match or numbered contrast changed: '+story.id);
 return {status:'checked',canonical_ref:canonicalRef,english_stanza:englishStanza,
  rejected_equal_number:englishContrastStanza,contrast_canonical_ref:canonicalContrastRef};
}
