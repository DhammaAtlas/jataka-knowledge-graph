// Public export deliberately excludes title-only crosswalk candidates.
import {attest} from './source-content.mjs';
const require=(condition,message)=>{if(!condition)throw Error(message);};
const hash=/^[0-9a-f]{64}$/;
export function publicCatalogue(input,stories){
 const existing=new Map(stories.map(story=>[story.sinhalaNumber,story]));
 require(existing.size===stories.length,'Duplicate source-checked catalogue number');
 require(input.schema_version===1&&input.sinhala_catalogue.length===550,'Expected 550 exact catalogue rows');
 const sources=input.sources;
 const rows=input.sinhala_catalogue.map((entry,i)=>{
  const n=i+1,usj=entry.usj,si=entry.sinhala_script_index,story=existing.get(n);
  require(entry.sinhala_number===n&&Number(usj.row.number)===n&&Number(si.row.number)===n&&si.locator===n,'Catalogue order mismatch '+n);
  require(usj.source==='usj'&&usj.row.host==='dr.lib.sjp.ac.lk'&&/^\/handle\/123456789\/\d+$/.test(usj.row.path)&&usj.url==='https://'+usj.row.host+usj.row.path&&attest(usj.row)===usj.sha256,'USJ receipt mismatch '+n);
  require(/^si_\d+_\d+$/.test(si.source)&&sources[si.source]?.url.startsWith('https://srivijayanandaramaya.com/pansiya-panas-jathaka-potha-')&&attest(si.row)===si.sha256,'Sinhala script receipt mismatch '+n);
  if(story){const source=story.sources.find(x=>x.kind==='sinhala_catalog');require(entry.crosswalk.status==='existing_verified'&&entry.crosswalk.pali_id===story.id&&source?.sha256===usj.sha256&&source.url===usj.url,'Existing verified crosswalk mismatch '+n);}
  else require(entry.crosswalk.status==='needs_review'&&entry.crosswalk.pali_id===null,'Unexpected new reader identity '+n);
  const scan=entry.alternate_sinhala_title;
  if(scan)require(scan.source==='scan1928'&&scan.status==='visually_verified_title_only'&&scan.pdf_page>0&&hash.test(sources.scan1928.pdf_sha256),'Unproved alternate title '+n);
  return {number:n,usj:{label:usj.row.label,receipt:usj.row,sha256:usj.sha256,url:usj.url},sinhala_index:{title:si.row.title,label:si.row.label,receipt:si.row,sha256:si.sha256,url:sources[si.source].url},...(scan?{scan_title:{title:scan.title,pdf_page:scan.pdf_page,printed_page:scan.printed_page,url:sources.scan1928.url,pdf_sha256:sources.scan1928.pdf_sha256}}:{}),story_id:story?.id??null,status:story?'indexed':'queued'};
 });
 require(rows.filter(x=>x.sinhala_index.title).length===input.metrics.sinhala_script_index_titles,'Sinhala title count mismatch');
 return {schema_version:1,scope:'Source catalogue metadata only; queued entries have no verified Pāli identity or narrative.',metrics:{slots:rows.length,indexed:existing.size,queued:rows.length-existing.size,sinhala_index_titles:rows.filter(x=>x.sinhala_index.title).length},source_url:sources.usj.url,rows};
}
