import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {archivedCommentaryContent,attest,sha256} from './source-content.mjs';
import {retrieveChecked} from './source-retrieval.mjs';

const root=new URL('../',import.meta.url);
const bytes=path=>readFile(new URL(path,root));
const json=async path=>JSON.parse(await bytes(path));
const dir='packs/full-book-preparation/';
const prepPath=dir+'ja462-linked-preparation.json';
const reviewPath=dir+'ja462-linked-modern-review.json';
const payloadPath='web/data/cross-references/ja462.json';
const pin={
 source_id:'ja462',linked_from:'ja8',
 status:'separate_public_domain_cross_reference_not_ja8_text',
 edition:'W. H. D. Rouse, Volume IV (1901)',
 url:'https://www.dhammatalks.net/suttacentral/sc2016/sc/en/ja462.html',
 title:'462. Samvara Jātaka',
 pages:[132,133,134,135,136],englishPages:[84,85,86],
 archive_sha256:'5acddd6fc7fd45c40d8c8c19a85b553a01d40a8361009bb19b477ea1c2732bb5',
 html_sha256:'58e4cb783c5cf381ad6a04651a957536845190e5f1b9530051c604aea4399af8',
 preparation_sha256:'a4997f00b960aedfcd52a6d7b3625ff2fa7e3fc4874667565f9c0d469d6ce5d7',
 review_sha256:'08a439ac9fd2597d7fee3bee96f93fb5db52fdfbaab3fa6702066588c1c4ec60',
 draft_sha256:'72666bad954b66853de22248fc71b45a894c4da977443d513d59e26766ec9f26',
 ja8_archive_sha256:'bbe6a9cedd188f0d5dd5a3201c2eb5cbb27051d63a56d78a489be64b1cea72dd',
};
const reviewFields=['status','source_preparation_sha256','draft_file_sha256','historic_certified_rows','reviewed_final_paragraphs','material_fidelity_errors_found_in_final_review'];
const archiveOf=p=>({title:p.title,pages:p.pages,englishPages:p.englishPages,paragraphs:p.paragraphs});
const expectedReference='In this Jataka both the Introductory Story and the Story of the Past will be given in the Eleventh Book in connexion with the Samvara-jataka; the incidents are the same both for that Jataka and for this, but the stanzas are different.';

export function verifyJa8ExplicitCrossReference(archive){
 assert.equal(attest(archive),pin.ja8_archive_sha256,'JA8 exact five-paragraph source changed');
 assert.equal(archive.title,'8. Gamani Jātaka');
 assert.equal(archive.paragraphs.length,5);
 assert.ok(archive.paragraphs[0].includes(expectedReference),'JA8 explicit separate-source boundary changed');
 return true;
}

export async function auditJa462Linked(corpus,provided=null,ja8Preparation=null){
 const prep=await json(prepPath),review=await json(reviewPath),book=provided??await json(payloadPath);
 assert.equal(sha256(await bytes(prepPath)),pin.preparation_sha256);
 assert.equal(sha256(await bytes(reviewPath)),pin.review_sha256);
 assert.equal(prep.schema_version,1);assert.equal(prep.id,pin.source_id);
 assert.equal(book.schema_version,1);
 for(const k of ['status','linked_from']){assert.equal(prep[k],pin[k]);assert.equal(book[k],pin[k]);}
 assert.equal(book.source_id,pin.source_id);assert.notEqual(book.source_id,book.linked_from);
 assert.equal(prep.paragraphs.length,23);
 const archive=archiveOf(prep);
 assert.equal(attest(archive),pin.archive_sha256);
 for(const key of ['edition','title','url','archive_sha256','html_sha256'])assert.equal(prep[key],pin[key]);
 assert.deepEqual(prep.pages,pin.pages);assert.deepEqual(prep.englishPages,pin.englishPages);
 assert.deepEqual(book.source,{title:prep.title,edition:prep.edition,url:prep.url,html_sha256:prep.html_sha256,archive_sha256:prep.archive_sha256,pages:prep.pages,english_pages:prep.englishPages,scope:prep.scope});
 const ja8=corpus.stories.find(s=>s.id==='ja8'),receipt=ja8?.sources.find(r=>r.kind==='commentary');
 assert.equal(receipt?.sha256,pin.ja8_archive_sha256);
 const ja8prep=ja8Preparation??await json(dir+'ja8.json');
 assert.equal(ja8prep.id,'ja8');assert.equal(ja8prep.source_en.sha256,pin.ja8_archive_sha256);
 verifyJa8ExplicitCrossReference(ja8prep.source_en.archive);
 assert.equal(review.source_id,pin.source_id);assert.equal(review.linked_from,pin.linked_from);
 assert.equal(review.edition,pin.edition);assert.equal(review.source_sha256,pin.archive_sha256);
 assert.equal(review.source_preparation_sha256,pin.preparation_sha256);assert.equal(review.draft_file_sha256,pin.draft_sha256);
 assert.equal(review.status,'modern_translation_draft_ai_reviewed_not_certified');
 assert.equal(review.historic_certified_rows,0);assert.equal(review.reviewed_final_paragraphs,23);assert.equal(review.material_fidelity_errors_found_in_final_review,0);
 assert.deepEqual(book.modern_review,Object.fromEntries(reviewFields.map(k=>[k,review[k]])));
 assert.deepEqual(prep.paragraph_sha256,archive.paragraphs.map(sha256));
 assert.equal(book.paragraphs.length,23);
 const actual=book.paragraphs.map((r,i)=>{
  assert.equal(r.n,i+1);assert.equal(r.en,archive.paragraphs[i]);
  assert.equal(r.source_paragraph_sha256,sha256(r.en));
  assert.equal(typeof r.si,'string');assert.ok(r.si.trim());
  assert.equal(r.modern_sinhala_sha256,sha256(r.si));
  return {n:r.n,source_paragraph_sha256:sha256(r.en),modern_sinhala_sha256:sha256(r.si)};
 });
 assert.deepEqual(review.paragraphs,actual);
 const reviewedDraft=book.paragraphs.map(({n,si,source_paragraph_sha256})=>({n,si,source_paragraph_sha256}));
 assert.equal(sha256(JSON.stringify(reviewedDraft,null,2)+'\n'),pin.draft_sha256);
 return {linked_from:'ja8',source_id:'ja462',edition:pin.edition,complete_english_paragraphs:23,modern_sinhala_draft_paragraphs:23,independently_reviewed_paragraphs:23,historic_certified_rows:0,source_english_sha256:pin.archive_sha256,modern_sinhala_draft_sha256:pin.draft_sha256,distinct_story_source:true};
}

// Use the established content fingerprint, but strictly check JA462's own translator/edition,
// not just the common Cowell series attribution. Raw HTML changes in unrelated chrome are
// recorded, never substituted for the canonical paragraph/content fingerprint.
export function verifyJa462ArchiveHtml(raw){
 const html=Buffer.isBuffer(raw)?raw.toString('utf8'):String(raw);
 const aside=html.match(/<aside id="metaarea">([\s\S]*?)<\/aside>/g);
 assert.equal(aside?.length,1,'JA462 edition boundary missing or duplicated');
 assert.ok(/<li>Vol\. 4, translated by <span class="author">W\.H\.D\. Rouse<\/span>, 1901\.<\/li>/.test(aside[0]),'Wrong JA462 archived edition');
 const archive=archivedCommentaryContent(html,'ja462',{archive_title:pin.title,archive_pali_markers:pin.pages,archive_english_markers:pin.englishPages,archive_paragraph_count:23});
 assert.equal(attest(archive),pin.archive_sha256,'Unpinned JA462 commentary content');
 return {source_id:'ja462',source_url:pin.url,edition:pin.edition,archive_sha256:attest(archive),observed_html_sha256:sha256(raw),raw_html_matches_original:sha256(raw)===pin.html_sha256,paragraph_count:archive.paragraphs.length};
}
async function defaultLoad(url){
 const response=await fetch(url,{signal:AbortSignal.timeout(20000),redirect:'error'});
 if(!response.ok)throw Error('JA462 archive HTTP '+response.status);
 const reader=response.body.getReader(),chunks=[];let length=0;
 for(;;){const {value,done}=await reader.read();if(done)break;length+=value.byteLength;if(length>512*1024){await reader.cancel();throw Error('JA462 archive too large');}chunks.push(value);}
 return Buffer.concat(chunks);
}
export async function verifyJa462FreshSource({load=defaultLoad,attempts=3,backoff}={}){
 return retrieveChecked('JA462 linked Rouse archive',()=>load(pin.url),verifyJa462ArchiveHtml,{attempts,backoff});
}
