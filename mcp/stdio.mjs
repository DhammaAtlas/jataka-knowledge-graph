import {createInterface} from 'node:readline';
import {readFile} from 'node:fs/promises';
import {createTools} from './core.mjs';
import {dispatch} from './protocol.mjs';
const root=new URL('../dist/',import.meta.url);
let loader;
const load=()=>loader??=(async()=>{
 const [corpus,catalogue,report,registry]=await Promise.all(['stories.json','catalogue.json','verification_report.json','samsara-threads.json'].map(async p=>JSON.parse(await readFile(new URL(p,root),'utf8'))));
 return createTools({corpus,catalogue,report,registry});
})();
for await(const line of createInterface({input:process.stdin,crlfDelay:Infinity})){
 let msg;try{msg=JSON.parse(line)}catch{console.log(JSON.stringify({jsonrpc:'2.0',id:null,error:{code:-32700,message:'Parse error'}}));continue}
 const reply=await dispatch(msg,load);if(reply!==null)console.log(JSON.stringify(reply));
}
