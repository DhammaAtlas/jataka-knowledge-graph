import {writeFile,mkdtemp,rm} from 'node:fs/promises';
import {execFile} from 'node:child_process';
import {promisify} from 'node:util';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {sha256,verifyEnglishPublisherIdentity,extractEnglishWitnessStanza} from './source-content.mjs';
const exec=promisify(execFile);
export const EPUB_PIN=Object.freeze({
 url:'https://ancient-buddhist-texts.net/English-Texts/Jataka/The-Jataka.epub',
 sha256:'68eec7a6050bcdd6233dbe2012712298a9816e57a3e5c091c847ec31665bd0f6',
 bytes:3357116,member:'Ops/121.html',
 memberSha256:'7cc6c284d2c78c89db02604042331b8f870c428be7970437376eef0abb3d92ff',
 memberBytes:143492,
 title:'Ja 547 Vessantarajātaka The Birth Story about (the Great King) Vessantara (Mahānipāta)'
});
export function verifyEpubPin(pin){
 if(!pin||Object.keys(pin).length!==Object.keys(EPUB_PIN).length||Object.entries(EPUB_PIN).some(([k,v])=>pin[k]!==v))throw Error('Unapproved English EPUB identity');
}
export async function checkedEpubMember(bytes,pin){
 verifyEpubPin(pin);
 if(bytes.length!==pin.bytes||sha256(bytes)!==pin.sha256)throw Error('Unpinned English EPUB bytes');
 const dir=await mkdtemp(join(tmpdir(),'jataka-epub-'));
 try{
  const archive=join(dir,'witness.epub');await writeFile(archive,bytes);
  const listing=(await exec('unzip',['-Z1',archive],{encoding:'utf8',timeout:10000,maxBuffer:128*1024})).stdout.split(/\r?\n/);
  if(listing.filter(x=>x===pin.member).length!==1)throw Error('Nonunique English EPUB member');
  // No archive expansion or user-controlled member path. stdout is hard bounded.
  const member=(await exec('unzip',['-p',archive,pin.member],{encoding:'buffer',timeout:10000,maxBuffer:pin.memberBytes+1})).stdout;
  if(member.length!==pin.memberBytes||sha256(member)!==pin.memberSha256)throw Error('Unpinned English EPUB member bytes');
  const html=member.toString('utf8');verifyEnglishPublisherIdentity(html,pin.title);return html;
 }finally{await rm(dir,{recursive:true,force:true});}
}
const bare=markup=>markup.replace(/<[^>]*>/g,'').trim();
export function extractEnglishEpubStanza(html,section,number){
 // Source-specific EPUB structural grammar: two consecutive p10 verse lines
 // in a unique named h4 section. No words are added/changed; one whitespace
 // separator mirrors existing HTML whitespace normalization.
 if(section!=='Entering the Forest'||![224,226].includes(number))throw Error('Invalid EPUB stanza locator');
 const heads=[...html.matchAll(/<h([1-6])\b[^>]*>([\s\S]*?)<\/h\1>/gi)];
 const hit=heads.filter(h=>h[1]==='4'&&bare(h[2])===section);
 if(hit.length!==1)throw Error('Expected one EPUB section');
 const start=hit[0],end=heads.find(h=>h.index>start.index);
 const scope=html.slice(start.index+start[0].length,end?.index);
 const ps=[...scope.matchAll(/<p\b([^>]*)>([\s\S]*?)<\/p>/gi)];
 const positions=ps.flatMap((p,i)=>/^class="p10"$/.test(p[1].trim())&&bare(p[2]).startsWith(number+'. ')?[i]:[]);
 if(positions.length!==1)throw Error('Expected one EPUB numbered stanza');
 const i=positions[0],first=ps[i],second=ps[i+1];
 if(!second||!/^class="p10"$/.test(second[1].trim())||/^\d+\. /.test(bare(second[2]))||scope.slice(first.index+first[0].length,second.index).trim()!=='')throw Error('Invalid EPUB stanza continuation');
 // The already-tested original extractor provides visible-text handling.
 return extractEnglishWitnessStanza('<p class="Heading4">'+section+'</p><p>'+first[2]+' '+second[2]+'</p>',section,number);
}
