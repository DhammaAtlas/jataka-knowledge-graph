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
 if(paragraphs.length<6||paragraphs.some(p=>p.length>25000))throw Error('Invalid commentary paragraphs');
 return {title,pages,paragraphs};
}

/** Exact catalogue row edition number, label and stable host/path; HTML chrome is out of scope. */
export function catalogueContent(html,{expectedUrl,sinhalaNumber}){
 const target=new URL(expectedUrl);
 const candidates=[...html.matchAll(/<a\b[^>]*href=["'](https?:\/\/[^"']+)["'][^>]*>([\s\S]*?)<\/a>/gi)].flatMap(m=>{
  try{const u=new URL(m[1].trim());return u.host===target.host&&u.pathname===target.pathname?[visible(m[2])]:[];}catch{return [];}
 });
 const label=exact(candidates,'Sinhala catalogue row');
 const number=String(sinhalaNumber).padStart(3,'0');
 if(!label.startsWith(number+' '))throw Error('Incorrect Sinhala catalogue number or label');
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
