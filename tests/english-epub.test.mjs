import test from 'node:test';import assert from 'node:assert/strict';
import {EPUB_PIN,verifyEpubPin,checkedEpubMember,extractEnglishEpubStanza} from '../scripts/english-epub.mjs';
const stanza='<h4>Entering the Forest</h4><p class="p10">224. Alpha</p><p class="p10">Beta</p><p class="p5">Noise</p><p class="p10">226. Gamma</p><p class="p10">Delta</p><h4>Other</h4>';
test('EPUB exact approved pin rejects altered URL, member, digest and archive bytes',async()=>{
 verifyEpubPin({...EPUB_PIN});
 for(const pin of [{...EPUB_PIN,url:'https://example.com'},{...EPUB_PIN,member:'../secret'},{...EPUB_PIN,memberSha256:'0'.repeat(64)}])assert.throws(()=>verifyEpubPin(pin),/Unapproved/);
 await assert.rejects(checkedEpubMember(Buffer.from('invalid'),EPUB_PIN),/Unpinned English EPUB bytes/);
});
test('EPUB two-line structure preserves exact numbered verse and contrast',()=>{
 assert.equal(extractEnglishEpubStanza(stanza,'Entering the Forest',224),'224. Alpha Beta');
 assert.equal(extractEnglishEpubStanza(stanza,'Entering the Forest',226),'226. Gamma Delta');
 for(const malformed of [stanza.replace('Entering the Forest','Other'),stanza.replace('Beta','225. Beta'),stanza.replace('class="p10">Beta','class="p5">Beta'),stanza.replace('Beta','Beta</p><p class="p10">224. Extra'),stanza+'<h4>Entering the Forest</h4>'])assert.throws(()=>extractEnglishEpubStanza(malformed,'Entering the Forest',224));
});
