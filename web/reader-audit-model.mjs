// Normalized reader-report contract shared by the browser and deterministic build.
// The manifest controls lazy loading; the audited report controls quality labels.
import {bookManifest} from './book-manifest.mjs';
import {linkedNarrativePin} from './linked-narrative.mjs';
const linkedReaderPins={ja462:{linked_from:'ja8',source_english_sha256:linkedNarrativePin.sourceSHA,paragraphs:23}};
const equalSmallRecord=(a,b)=>a&&b&&Object.keys(a).length===Object.keys(b).length&&Object.keys(b).every(k=>Object.hasOwn(a,k)&&a[k]===b[k]);
const assert=(ok,msg)=>{if(!ok)throw Error('Reader audit: '+msg);};
const integer=n=>Number.isSafeInteger(n)&&n>=0;
export function readerStatus(entry){
 if(!entry)return 'summary_only';
 if(entry.adapter==='historic-ocr')return 'historic_provisional_full_reader';
 if(entry.policy.entryScope==='abridged_cross_reference')return 'complete_abridged_entry_modern_sinhala_draft';
 return 'complete_english_modern_sinhala_draft';
}
export function summarizeReaders(readers,linkedSources){
 const rows=Object.values(readers), historic=rows.filter(r=>r.reader_status==='historic_provisional_full_reader'), modern=rows.filter(r=>r.reader_status==='complete_english_modern_sinhala_draft'), abridged=rows.filter(r=>r.reader_status==='complete_abridged_entry_modern_sinhala_draft');
 return {full_verified_stories:rows.filter(r=>r.historic_sinhala_transcription_certified===true).length,
  full_english_edition:historic.length+modern.length,modern_sinhala_draft_complete:modern.length,
  complete_sinhala_facsimile:historic.length,sinhala_transcription_needs_manual_review:historic.length,
  summary_only_stories:rows.filter(r=>r.reader_status==='summary_only').length,
  complete_abridged_entries:abridged.length,modern_sinhala_abridged_drafts:abridged.length,linked_external_narratives:Object.keys(linkedSources).length};
}
export function validateReaderAudit(corpus,audit,manifest=bookManifest){
 assert(audit?.schema_version===2&&audit.readers&&typeof audit.readers==='object'&&!Array.isArray(audit.readers)&&audit.linked_sources&&typeof audit.linked_sources==='object'&&!Array.isArray(audit.linked_sources),'missing normalized reader map');
 const stories=new Map(corpus.stories.map(s=>[s.id,s]));
 assert(Object.keys(audit.readers).length===stories.size&&Object.keys(audit.readers).every(id=>stories.has(id)),'indexed reader IDs must exactly cover corpus');
 assert(Object.keys(manifest).every(id=>stories.has(id)),'manifest contains unindexed reader');
 for(const [id,story] of stories){
  const entry=Object.hasOwn(manifest,id)?manifest[id]:null,r=audit.readers[id],status=readerStatus(entry);
  assert(r?.story===id&&r.reader_status===status&&r.reader_available===Boolean(entry)&&r.quality===(entry?.quality??'summary_only')&&r.adapter===(entry?.adapter??null),'manifest/status mismatch '+id);
  assert(r.historic_sinhala_transcription_certified===false&&integer(r.english_paragraph_count)&&integer(r.modern_sinhala_paragraph_count)&&r.canonical_pali_lines===story.verse.segments.length,'invalid evidence counts '+id);
  if(!entry){assert(r.english_paragraph_count===0&&r.modern_sinhala_paragraph_count===0&&r.historic_source_link_only===null,'summary-only book promoted '+id);continue;}
  assert(r.english_paragraph_count===entry.policy.englishParagraphs,'English count mismatch '+id);
  const modern=entry.adapter==='modern-draft';
  assert(r.modern_sinhala_paragraph_count===(modern?r.english_paragraph_count:0),'modern count mismatch '+id);
  assert(r.source_english_sha256===story.sources.find(x=>x.kind==='commentary')?.sha256,'English receipt mismatch '+id);
  if(modern){
   assert(r.historic_source_link_only===true&&r.historic_sinhala?.certified===0&&equalSmallRecord(r.historic_sinhala,entry.policy.historic.review),'historical draft or row flags changed '+id);
   assert(/^[a-f0-9]{64}$/.test(r.modern_sinhala_draft_sha256??''),'invalid modern draft proof '+id);
  }else{assert(r.historic_source_link_only===false&&r.sinhala_source_lines===entry.policy.reviewedRows&&r.sinhala_visually_compared_lines===entry.policy.reviewedRows&&JSON.stringify(r.sinhala_unresolved_lines)===JSON.stringify(entry.policy.unresolved),'historical provisional row flags changed '+id);}
 }
 assert(Object.keys(audit.linked_sources).length===Object.keys(linkedReaderPins).length,'linked source registry count mismatch');
 for(const [id,linked] of Object.entries(audit.linked_sources)){
  const pin=Object.hasOwn(linkedReaderPins,id)?linkedReaderPins[id]:null;
  assert(pin&&linked?.linked_from===pin.linked_from&&linked.source_english_sha256===pin.source_english_sha256&&linked.complete_english_paragraphs===pin.paragraphs,'unregistered linked source or receipt mismatch '+id);
  assert(!stories.has(id)&&linked?.source_id===id&&linked.distinct_story_source===true&&audit.readers[linked.linked_from]?.reader_status==='complete_abridged_entry_modern_sinhala_draft','external linked narrative conflated with indexed story '+id);
  assert(integer(linked.complete_english_paragraphs)&&linked.complete_english_paragraphs>0&&linked.modern_sinhala_draft_paragraphs===linked.complete_english_paragraphs&&linked.historic_certified_rows===0,'invalid linked narrative '+id);
 }
 for(const [id,r] of Object.entries(audit.readers))if(r.reader_status==='complete_abridged_entry_modern_sinhala_draft'){
  assert(Object.values(audit.linked_sources).some(l=>l.linked_from===id),'missing separate linked narrative '+id);
 }
 for(const [k,v] of Object.entries(summarizeReaders(audit.readers,audit.linked_sources)))assert(audit[k]===v,'summary count mismatch '+k);
 return audit.readers;
}
