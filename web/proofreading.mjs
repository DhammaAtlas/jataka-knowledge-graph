/** Only immutable, already-published proof rows may generate correction proposals. */
const sha=/^[a-f0-9]{64}$/;
export const correctionIssueBase='https://github.com/DhammaAtlas/jataka-knowledge-graph/issues/new';
export function correctionReceipt(book,row){
 const source=book?.source_si,proof=book?.proofreading;
 if(!/^ja\d+$/.test(book?.id??'')||!sha.test(source?.pdf_sha256??'')||proof?.source_pdf_sha256!==source.pdf_sha256||
    !Number.isInteger(row?.pdf_page)||row.pdf_page<1||!Number.isInteger(row?.ocr_line)||row.ocr_line<0)return null;
 const exact=proof.reviewed_lines?.find(r=>r.pdf_page===row.pdf_page&&r.ocr_line===row.ocr_line);
 if(!exact||exact.status!=='uncertain'||!exact.uncertainty?.si||!exact.uncertainty?.en||typeof exact.reading!=='string'||!exact.reading.trim())return null;
 const ranges=book.scenes?.flatMap(s=>s.sinhala_ranges).filter(r=>r.pdf_page===exact.pdf_page&&r.start_line<=exact.ocr_line&&r.end_line>=exact.ocr_line)??[];
 if(ranges.length!==1)return null;
 const original=ranges[0].lines[exact.ocr_line-ranges[0].start_line];
 const matches=source.facsimiles?.filter(f=>f.pdf_page===exact.pdf_page)??[],fac=matches.length===1?matches[0]:null;
 if(typeof original!=='string'||!original.trim()||!fac||!Number.isInteger(fac.print_page)||!sha.test(fac.sha256??'')||fac.path!==`books/facsimile/${book.id}/${exact.pdf_page}.webp`)return null;
 return Object.freeze({story_id:book.id,line_ref:`${exact.pdf_page}:${exact.ocr_line}`,original_ocr:original,current_reading:exact.reading,source_sha256:source.pdf_sha256,facsimile_sha256:fac.sha256,facsimile_path:fac.path,pdf_page:exact.pdf_page,print_page:fac.print_page,uncertainty:exact.uncertainty});
}
export function correctionIssueURL(receipt,proposed,note=''){
 if(!receipt||!/^ja\d+$/.test(receipt.story_id)||!/^\d+:\d+$/.test(receipt.line_ref)||!sha.test(receipt.source_sha256)||
    typeof receipt.original_ocr!=='string'||typeof proposed!=='string'||!proposed.trim()||proposed.length>1000||typeof note!=='string'||note.length>500)return null;
 const payload={story_id:receipt.story_id,line_ref:receipt.line_ref,original_ocr:receipt.original_ocr,proposed_sinhala:proposed,source_sha256:receipt.source_sha256,current_reading:receipt.current_reading,facsimile_sha256:receipt.facsimile_sha256,note};
 const url=new URL(correctionIssueBase);
 url.searchParams.set('title',`Sinhala proofreading proposal: ${receipt.story_id.toUpperCase()} ${receipt.line_ref}`);
 // JSON fields are escaped (including backticks) so notes cannot break the code fence.
 const json=JSON.stringify(payload,null,2).replaceAll('`','\\u0060');
 url.searchParams.set('body','Community proofreading proposal only — not a verified correction. Human and CI review required before any source amendment.\n\n'+'\x60\x60\x60json\n'+json+'\n\x60\x60\x60');
 return url.href;
}
const labels={
 si:{trigger:'මෙම පේළිය සත්‍යාපනය කරන්න',heading:'මුල් පේළිය පරීක්ෂා කරන්න',page:'මුල් මුද්‍රිත පිටුව (280 DPI)',pageNote:'නිවැරදි පේළියේ ප්‍රදේශය තහවුරු කර නැති බැවින් සම්පූර්ණ මුල් පිටුව පෙන්වයි.',zoom:'විශාල මුල් පිටුව ↗',raw:'මුල් OCR කියවීම',proposed:'යෝජිත සිංහල කියවීම',note:'සටහන (අත්‍යවශ්‍ය නොවේ)',submit:'යෝජනාව යොමු කරන්න (GitHub ↗)',close:'වසන්න',policy:'මෙය තහවුරු නොකළ යෝජනාවක් පමණි. GitHub හි පොදු Issue කෙටුම්පතක් විවෘත වේ; ඔබම යොමු කළ යුතුය. මූලාශ්‍රය වෙනස් නොවන අතර මානව හා CI පරීක්ෂාව අවශ්‍යයි.'},
 en:{trigger:'Verify this line',heading:'Verify a printed line',page:'Original printed page (280 DPI)',pageNote:'The full pinned facsimile is shown because exact line-crop coordinates have not been verified.',zoom:'Open high-resolution original ↗',raw:'Original OCR reading',proposed:'Proposed Sinhala reading',note:'Note (optional)',submit:'Submit correction (GitHub ↗)',close:'Close',policy:'This is an unverified proposal. Opens a public GitHub Issue draft for you to submit; source text is unchanged, and human and CI review are required.'}
};
export function makeCorrectionButton(book,row,lang,host){
 const receipt=correctionReceipt(book,row);
 if(!receipt)return null;
 const w=labels[lang],e=(tag,text,attrs={})=>{const n=document.createElement(tag);if(text!=null)n.textContent=text;for(const [k,v] of Object.entries(attrs))n.setAttribute(k,v);return n;};
 const trigger=e('button',w.trigger,{type:'button',class:'puskola-verify-line','data-line-ref':receipt.line_ref});
 trigger.onclick=()=>{
  // Keep one accessible native modal per reader; native dialog traps focus and supports Escape.
  host.querySelector('.puskola-correction-dialog')?.remove();
  const dialog=e('dialog',null,{class:'puskola-correction-dialog','aria-labelledby':'puskola-correction-title','data-line-ref':receipt.line_ref});
  const close=e('button',w.close,{type:'button',class:'puskola-correction-close'});close.onclick=()=>dialog.close();
  const top=e('header',null);top.append(e('h3',w.heading,{id:'puskola-correction-title'}),close);
  const figure=e('figure',null);figure.append(e('figcaption',w.page+' · PDF '+receipt.pdf_page+' / p. '+receipt.print_page+' · '+receipt.line_ref),e('img',null,{src:'./'+receipt.facsimile_path,alt:w.page+' · '+receipt.print_page,class:'puskola-correction-facsimile'}),e('p',w.pageNote),e('a',w.zoom,{href:'./'+receipt.facsimile_path,target:'_blank',rel:'noopener noreferrer'}));
  const proposed=e('textarea',null,{id:'puskola-proposed-sinhala',lang:'si',maxlength:'1000',rows:'3'});proposed.value=receipt.current_reading;
  const note=e('textarea',null,{id:'puskola-correction-note',maxlength:'500',rows:'2'});
  const submit=e('a',w.submit,{class:'puskola-correction-submit',target:'_blank',rel:'noopener noreferrer'});
  const update=()=>{const url=correctionIssueURL(receipt,proposed.value,note.value);if(url){submit.href=url;submit.removeAttribute('aria-disabled');submit.tabIndex=0;}else{submit.removeAttribute('href');submit.setAttribute('aria-disabled','true');submit.tabIndex=-1;}};
  proposed.oninput=note.oninput=update;update();
  dialog.append(top,figure,e('h4',w.raw),e('p',receipt.original_ocr,{lang:'si',class:'puskola-correction-original'}),e('p',receipt.uncertainty[lang]),e('label',w.proposed,{for:proposed.id}),proposed,e('label',w.note,{for:note.id}),note,e('p',w.policy,{class:'puskola-correction-policy'}),submit);
  dialog.addEventListener('close',()=>{dialog.remove();trigger.focus();},{once:true});
  host.append(dialog);dialog.showModal();proposed.focus();
 };
 return trigger;
}
