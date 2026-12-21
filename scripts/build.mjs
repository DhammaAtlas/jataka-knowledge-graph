import {cp,readFile,rm,mkdir} from 'node:fs/promises';
import {validateCorpus} from '../web/model.mjs';
const root=new URL('../',import.meta.url);
const corpus=validateCorpus(JSON.parse(await readFile(new URL('web/stories.json',root),'utf8')));
const out=new URL('dist/',root);
await rm(out,{recursive:true,force:true});await mkdir(out);
await cp(new URL('web/',root),out,{recursive:true});
console.log('Verified build: '+corpus.stories.length+' stories; self-contained static assets.');
