import {bookManifest,validateBookManifest} from '../web/book-manifest.mjs';
import {validateBook} from '../web/puskola-book.mjs';
import {createHash} from 'node:crypto';
import {readFile,cp,mkdir} from 'node:fs/promises';
// Canonical payload is tracked exactly once. The older direct URLs and
// unchanged facsimile tree remain available as byte-identical build aliases.
export async function publishReaderAliases({web,out,corpus,manifest=bookManifest}){
 const entries=Object.entries(validateBookManifest(manifest)),verified=[];
 // Check every entry before writing any compatibility alias.
 for(const [id,entry] of entries){
   const source=new URL(entry.path,web),bytes=await readFile(source);
   if(bytes.byteLength!==entry.bytes||createHash('sha256').update(bytes).digest('hex')!==entry.sha256)throw Error('Reader payload hash mismatch: '+id);
   const story=corpus.stories.find(s=>s.id===id);
   if(!story)throw Error('Reader missing indexed story: '+id);
   validateBook(JSON.parse(bytes.toString('utf8')),story,entry);
   const canonical=new URL(entry.path,out);
   // The copied dist file must still be identical to the tracked source.
   if(!(await readFile(canonical)).equals(bytes))throw Error('Copied reader differs: '+id);
   verified.push({id,entry,source,bytes});
 }
 for(const {id,entry,source,bytes} of verified){
   const alias=new URL(entry.legacyPath,out);await mkdir(new URL('.',alias),{recursive:true});await cp(source,alias);
   if(!(await readFile(alias)).equals(bytes))throw Error('Reader alias differs: '+id);
 }
 return verified.map(({id,entry})=>({id,canonical:entry.path,alias:entry.legacyPath,sha256:entry.sha256,bytes:entry.bytes}));
}
