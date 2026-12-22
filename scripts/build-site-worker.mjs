import {build} from 'esbuild';
import {mkdir,readdir,readFile,writeFile,rm} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import {gzipSync} from 'node:zlib';
import path from 'node:path';
import {execFileSync} from 'node:child_process';
const out='site-worker-dist', root='dist';
const commit=execFileSync('git',['rev-parse','HEAD'],{encoding:'utf8'}).trim();
const origin=process.env.JATAKA_ASSET_BASE??'https://raw.githubusercontent.com/DhammaAtlas/jataka-knowledge-graph/'+commit+'/';
if(!/^https:\/\/raw\.githubusercontent\.com\/DhammaAtlas\/jataka-knowledge-graph\/[0-9a-f]{40}\/$/.test(origin))throw Error('Expected immutable repository commit SHA asset origin');
const sourcePath=p=>p==='catalogue.json'?'mcp/release-assets/catalogue.json':p==='verification_report.json'?'graph/verification_report.json':'web/'+p;
const mime={
 '.html':'text/html; charset=utf-8','.mjs':'application/javascript; charset=utf-8','.js':'application/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.json':'application/json; charset=utf-8','.webp':'image/webp','.woff2':'font/woff2','.txt':'text/plain; charset=utf-8','.md':'text/plain; charset=utf-8'
};
async function files(dir,prefix=''){const rows=[];for(const entry of await readdir(dir,{withFileTypes:true})){
 const rel=prefix+entry.name,file=path.join(dir,entry.name);
 if(entry.isDirectory())rows.push(...await files(file,rel+'/'));else if(entry.isFile()){
  const bytes=await readFile(file),source_path=sourcePath(rel),source=await readFile(source_path);
  if(!bytes.equals(source))throw Error('Immutable source/build bytes differ: '+rel+'; regenerate public catalogue when corpus changes');
  rows.push({path:rel,source_path,length:bytes.length,sha256:createHash('sha256').update(bytes).digest('hex'),mime:mime[path.extname(rel)]??'text/plain; charset=utf-8'});
 }
}return rows.sort((a,b)=>a.path.localeCompare(b.path,'en'));}
const manifest=await files(root);
await rm(out,{recursive:true,force:true});await mkdir(out+'/server',{recursive:true});
const entry="import {siteAdapter} from './mcp/site-adapter.mjs';export default siteAdapter("+JSON.stringify(manifest)+",fetch,"+JSON.stringify(origin)+");";
await build({stdin:{contents:entry,resolveDir:process.cwd(),sourcefile:'site-entry.mjs'},bundle:true,format:'esm',platform:'browser',target:'es2022',minify:true,outfile:out+'/server/index.js'});
const worker=await readFile(out+'/server/index.js'),gz=gzipSync(worker).length;
if(gz>100*1024)throw Error('Worker exceeds project 100 KiB gzip guard');
await writeFile(out+'/manifest.json',JSON.stringify({schema_version:1,origin,assets:manifest,worker_bytes:worker.length,worker_gzip_bytes:gz},null,2)+'\n');
console.log('Site Worker:',worker.length,'bytes;',gz,'gzip; assets:',manifest.length,'(no embedded corpus, images or fonts)');
