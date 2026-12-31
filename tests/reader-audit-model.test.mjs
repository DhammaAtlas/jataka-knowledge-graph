import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {bookManifest} from '../web/book-manifest.mjs';
import {validateReaderAudit,summarizeReaders} from '../web/reader-audit-model.mjs';
import {auditReferenceBook} from '../scripts/puskola-audit.mjs';
import {auditJa3Reader} from '../scripts/ja3-reader-audit.mjs';
import {sha256,attest,verifyAppearanceEvidence} from '../scripts/source-content.mjs';
const json=p=>JSON.parse(readFileSync(new URL('../'+p,import.meta.url)));
const corpus=json('web/stories.json'),report=json('graph/verification_report.json');
const audit=report.full_book_audit,reader=audit.readers;
const story=corpus.stories.find(s=>s.id==='ja3'),book=json('web/data/books/ja3.json');
test('JA3 final four roles pin the existing exact 1895 source, with no new historical identifications',async()=>{
 assert.equal(attest(book.source_en.archive),story.sources.find(r=>r.kind==='commentary').sha256);
 const expected={'first-hawker':[8,'d367776c53ba61b452aa27113cd4807ff5dea2321e8c43bde12503ddf6b7b66c'],'second-hawker':[10,'608335e4086752c72c6f6b4a262acb0f4f5c7f147bac314f6d4949afef78d1b6'],grandmother:[5,'721ea873f05607e857fbe16f6fc41bfa1ec9f49120da749e2f41979bfa95d2a7'],granddaughter:[6,'14eb53dd1ed6eec69fb45ab5a4f78e671de62297ce56e81c909f9d395292946b']};
 assert.deepEqual(Object.fromEntries(story.characters.map(c=>[c.id,[c.evidence.paragraph,c.evidence.sha256]])),expected);
 assert.equal(verifyAppearanceEvidence(story,book.source_en.archive),4);
 await auditJa3Reader(corpus);
 assert.equal(report.paragraph_pinned_appearances,142);assert.equal(report.commentary_appearances,142);
 assert.equal(report.cross_story_historical_identifications,0);assert.equal(report.source_receipts,90);
 assert.equal(report.stories.find(r=>r.id==='ja3').paragraph_pinned_appearances,4);
 for(const mutate of [c=>delete c.evidence,c=>c.evidence.sha256='0'.repeat(64),c=>{c.evidence.paragraph=9;c.evidence.sha256=sha256(book.source_en.archive.paragraphs[8]);},c=>c.locator='wrong edition']){
  const bad=structuredClone(corpus);mutate(bad.stories.find(s=>s.id==='ja3').characters[0]);
  await assert.rejects(()=>auditJa3Reader(bad));
 }
});
test('normalized reader index covers exactly all indexed stories and preserves abridged, historic and summary scopes',async()=>{
 assert.equal(audit.schema_version,2);assert.deepEqual(validateReaderAudit(corpus,audit),reader);
 assert.deepEqual(await auditReferenceBook(corpus),audit);
 assert.equal(Object.keys(reader).length,30);assert.equal(Object.keys(bookManifest).length,17);
 assert.deepEqual(summarizeReaders(reader,audit.linked_sources),{full_verified_stories:0,full_english_edition:16,modern_sinhala_draft_complete:15,complete_sinhala_facsimile:1,sinhala_transcription_needs_manual_review:1,summary_only_stories:13,complete_abridged_entries:1,modern_sinhala_abridged_drafts:1,linked_external_narratives:1});
 assert.equal(reader.ja28.reader_status,'historic_provisional_full_reader');assert.equal(reader.ja28.sinhala_source_lines,75);assert.equal(reader.ja28.sinhala_unresolved_lines.length,4);
 assert.equal(reader.ja8.reader_status,'complete_abridged_entry_modern_sinhala_draft');assert.equal(reader.ja8.english_paragraph_count,5);
 assert.equal(reader.ja3.english_paragraph_count,15);assert.equal(reader.ja17.modern_sinhala_paragraph_count,8);
 assert.equal(reader.ja18.reader_status,'summary_only');assert.equal(reader.ja18.reader_available,false);
 assert.equal(audit.linked_sources.ja462.linked_from,'ja8');assert.equal(audit.linked_sources.ja462.complete_english_paragraphs,23);assert.ok(!Object.hasOwn(reader,'ja462'));
 for(const old of ['modern_translation_reader','ja10_modern_translation_reader','ja8_abridged_reader','ja8_linked_source','sinhala_source_lines'])assert.ok(!Object.hasOwn(audit,old),'legacy mixed-shape alias '+old);
});
test('normalized reader contract fails closed on scope, receipt, count, linked-source and certification drift',()=>{
 for(const mutate of [
  a=>delete a.readers.ja3,
  a=>a.readers.ja3.reader_available=false,
  a=>a.readers.ja3.english_paragraph_count=16,
  a=>a.readers.ja3.source_english_sha256='0'.repeat(64),
  a=>a.readers.ja10.historic_sinhala.certified=72,
  a=>a.readers.ja10.historic_sinhala.uncertain=0,
  a=>a.readers.ja28.sinhala_unresolved_lines=[],
  a=>a.linked_sources.ja462.source_english_sha256='0'.repeat(64),
  a=>a.readers.ja18.reader_status='complete_english_modern_sinhala_draft',
  a=>a.readers.ja28.historic_sinhala_transcription_certified=true,
  a=>a.readers.ja8.reader_status='complete_english_modern_sinhala_draft',
  a=>a.readers.ja462=a.linked_sources.ja462,
  a=>delete a.linked_sources.ja462,
  a=>a.linked_sources.ja462.linked_from='ja3',
  a=>a.summary_only_stories=12]){
   const bad=structuredClone(audit);mutate(bad);assert.throws(()=>validateReaderAudit(corpus,bad),/Reader audit:/);
 }
});
