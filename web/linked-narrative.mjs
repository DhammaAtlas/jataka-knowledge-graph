/** Explicitly opened, separate, source-pinned JA462 narrative; never a JA8 text. */
export const linkedNarrativePin=Object.freeze({
 path:'data/cross-references/ja462.json',bytes:39762,
 sha256:'0802e58adccdae51ed90fddf04e96c51bb53817ba17e5749b386595cc8e5592b',
 sourceURL:'https://www.dhammatalks.net/suttacentral/sc2016/sc/en/ja462.html',
 sourceSHA:'5acddd6fc7fd45c40d8c8c19a85b553a01d40a8361009bb19b477ea1c2732bb5',
});
const hex=bytes=>Array.from(new Uint8Array(bytes),x=>x.toString(16).padStart(2,'0')).join('');
const freeze=value=>{if(value&&typeof value==='object'&&!Object.isFrozen(value)){for(const child of Object.values(value))freeze(child);Object.freeze(value);}return value;};
const hash=/^[0-9a-f]{64}$/;
const nonempty=x=>typeof x==='string'&&x.trim().length>0;
export function validateLinkedNarrative(data){
 const s=data?.source,r=data?.modern_review;
 if(data?.schema_version!==1||data.status!=='separate_public_domain_cross_reference_not_ja8_text'||data.source_id!=='ja462'||data.linked_from!=='ja8'||
    s?.title!=='462. Samvara Jātaka'||s.edition!=='W. H. D. Rouse, Volume IV (1901)'||s.url!==linkedNarrativePin.sourceURL||s.archive_sha256!==linkedNarrativePin.sourceSHA||
    !hash.test(s.html_sha256)||JSON.stringify(s.pages)!=='[132,133,134,135,136]'||JSON.stringify(s.english_pages)!=='[84,85,86]'||!nonempty(s.scope)||
    r?.status!=='modern_translation_draft_ai_reviewed_not_certified'||r.historic_certified_rows!==0||r.reviewed_final_paragraphs!==23||r.material_fidelity_errors_found_in_final_review!==0||
    !hash.test(r.source_preparation_sha256)||!hash.test(r.draft_file_sha256)||!Array.isArray(data.paragraphs)||data.paragraphs.length!==23||
    data.paragraphs.some((p,i)=>p?.n!==i+1||!nonempty(p.en)||!nonempty(p.si)||!hash.test(p.source_paragraph_sha256)||!hash.test(p.modern_sinhala_sha256)))
  throw Error('Linked narrative metadata mismatch');
 return data;
}
export function createLinkedNarrativeLoader({base=globalThis.document?.baseURI,fetcher=globalThis.fetch,
 digest=bytes=>globalThis.crypto?.subtle?.digest('SHA-256',bytes)}={}){
 let ready,pending;
 const load=()=>{
   if(ready)return Promise.resolve(ready);
   if(!pending){
     pending=Promise.resolve().then(async()=>{
       const root=new URL('.',base),url=new URL(linkedNarrativePin.path,root);
       if(!['https:','http:'].includes(root.protocol)||url.origin!==root.origin||url.pathname!==root.pathname+linkedNarrativePin.path||url.search||url.hash)throw Error('Invalid linked narrative path');
       const response=await fetcher(url,{credentials:'same-origin',redirect:'error'});
       if(!response.ok||response.redirected||(response.url&&response.url!==url.href))throw Error('Linked narrative unavailable');
       const header=Number(response.headers?.get('content-length'));
       if(Number.isFinite(header)&&header>linkedNarrativePin.bytes*2)throw Error('Linked narrative too large');
       // Bound streamed decoded bytes; compressed header size is not authoritative.
       let bytes;
       if(response.body?.getReader){
         const reader=response.body.getReader(),bounded=new Uint8Array(linkedNarrativePin.bytes);let offset=0;
         try{for(;;){const {done,value}=await reader.read();if(done)break;if(offset+value.byteLength>bounded.byteLength){await reader.cancel();throw Error('Linked narrative too large');}bounded.set(value,offset);offset+=value.byteLength;}bytes=bounded.buffer.slice(0,offset);}
         finally{reader.releaseLock();}
       }else bytes=await response.arrayBuffer();
       if(bytes.byteLength!==linkedNarrativePin.bytes||hex(await digest(bytes))!==linkedNarrativePin.sha256)throw Error('Linked narrative integrity mismatch');
       const data=validateLinkedNarrative(JSON.parse(new TextDecoder('utf-8',{fatal:true}).decode(bytes)));
       for(const paragraph of data.paragraphs){
         if(hex(await digest(new TextEncoder().encode(paragraph.en)))!==paragraph.source_paragraph_sha256||hex(await digest(new TextEncoder().encode(paragraph.si)))!==paragraph.modern_sinhala_sha256)throw Error('Linked paragraph integrity mismatch');
       }
       ready=freeze(data);return ready;
     }).finally(()=>{pending=undefined;});
   }
   return pending;
 };
 return {load,get:()=>ready,stats:()=>({ready:Number(Boolean(ready)),pending:Number(Boolean(pending))})};
}
const words={
 en:{
  heading:'Separate linked narrative: JA462 · Samvara Jātaka',
  scope:'The abridged JA8 entry directs readers to this separate narrative for the introduction and past story. The incidents are the same, but the stanzas differ. This is not the JA8 text or its identification.',
  edition:'W. H. D. Rouse · Volume IV · 1901 · pp. 132–136 (English pp. 84–86)',
  source:'Open original English source ↗',open:'Read the separate JA462 narrative',loading:'Checking and loading the linked narrative…',error:'The linked narrative could not be verified or loaded. The original source remains available.',retry:'Retry linked narrative',
  translation:'Modern Sinhala translation draft · AI fidelity reviewed, not certified; not the historical Sinhala edition.', ready:'23 verified source paragraphs.',
 },
 si:{
  heading:'වෙනම යොමු කළ කතාව: සංවර ජාතකය (462)',
  scope:'අංක 8 දරන සංක්ෂිප්ත කතාවෙහි නිදාන කථාව සහ අතීත කථාව සඳහා මෙම වෙනම කතාවට යොමු කරයි. සිදුවීම් සමාන වුවත් ගාථා වෙනස් වේ. මෙය අංක 8 දරන කතාවේ පාඨය හෝ එහි සමෝධානය නොවේ.',
  edition:'ඩබ්ලිව්. එච්. ඩී. රවුස් · හතරවන වෙළුම · 1901 · පිටු 132–136 (ඉංග්‍රීසි පිටු 84–86)',
  source:'මුල් ඉංග්‍රීසි මූලාශ්‍රය විවෘත කරන්න ↗',open:'වෙනම සංවර ජාතක කතාව කියවන්න',loading:'යොමු කළ කතාව පරීක්ෂා කර පූරණය කරමින්…',error:'යොමු කළ කතාව තහවුරු කිරීමට හෝ පූරණය කිරීමට නොහැකි විය. මුල් මූලාශ්‍රය විවෘත කළ හැක.',retry:'නැවත උත්සාහ කරන්න',
  translation:'නව සිංහල පරිවර්තන කෙටුම්පතකි. කෘත්‍රිම බුද්ධියෙන් අර්ථ නිරවද්‍යතාව පරීක්ෂා කළ ද සහතික කර නැත; ඓතිහාසික සිංහල සංස්කරණය නොවේ.',ready:'මූලාශ්‍ර ඡේද 23ක් තහවුරු කර ඇත.',
 }
};
export function renderLinkedNarrative({document:doc=globalThis.document,lang='en',loader=createLinkedNarrativeLoader(),opened=false,onOpenChange=()=>{}}={}){
 const locale=lang==='si'?'si':'en',copy=words[locale];
 const el=(tag,text,attrs={})=>{const node=doc.createElement(tag);if(text!==undefined)node.textContent=text;for(const [key,value] of Object.entries(attrs))node.setAttribute(key,value);return node;};
 const root=el('details',undefined,{class:'linked-narrative','data-linked-narrative':'ja462',lang:locale});
 root.append(el('summary',copy.heading),el('p',copy.scope),el('small',copy.edition),
  el('p',undefined));root.lastElementChild.append(el('a',copy.source,{href:linkedNarrativePin.sourceURL,target:'_blank',rel:'noopener noreferrer'}));
 const button=el('button',copy.open,{type:'button','data-linked-narrative-open':'','aria-expanded':'false'});
 const status=el('p','',{'data-linked-narrative-state':'idle',role:'status','aria-live':'polite'});
 const body=el('section',undefined,{'data-linked-narrative-body':'','aria-label':copy.heading});
 root.append(button,status,body);
 const paint=data=>{
   body.replaceChildren();if(locale==='si')body.append(el('p',copy.translation,{class:'quiet'}));
   for(const paragraph of data.paragraphs)body.append(el('p',paragraph[locale],{'data-linked-paragraph':String(paragraph.n),lang:locale}));
   status.dataset.linkedNarrativeState='ready';status.textContent=copy.ready;button.hidden=true;button.setAttribute('aria-expanded','true');
 };
 button.addEventListener('click',async()=>{
   if(button.disabled)return;
   root.open=true;onOpenChange(true);button.disabled=true;root.setAttribute('aria-busy','true');
   status.dataset.linkedNarrativeState='loading';status.textContent=copy.loading;
   try{const data=await loader.load();if(root.isConnected)paint(data);}
   catch{if(root.isConnected){status.dataset.linkedNarrativeState='error';status.textContent=copy.error;button.textContent=copy.retry;}}
   finally{if(root.isConnected){button.disabled=false;root.removeAttribute('aria-busy');}}
 });
 // Re-render may restore an explicitly opened disclosure only with validated cached data.
 if(opened){root.open=true;if(loader.get())paint(loader.get());}
 root.addEventListener('toggle',()=>{if(!root.open)onOpenChange(false);else if(loader.get())onOpenChange(true);});
 return root;
}
