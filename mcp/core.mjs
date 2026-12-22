import {validateCorpus,simplify} from '../web/model.mjs';
import {bindVerification} from '../web/museum-model.mjs';
import {validateThreads} from '../web/samsara-thread.mjs';

const scope='Sinhala catalogue metadata is not Pāli identity. Selected exact canonical Pāli stanzas, bounded commentary and editorial summaries are distinct. Traditional identifications are not historical identities or chronology. Unreviewed source text is not supplied.';
const str={type:'string',maxLength:256};
const limit={type:'integer',minimum:1,maximum:50,default:20},offset={type:'integer',minimum:0,maximum:550,default:0};
const schema=(properties,required=[])=>({type:'object',properties,required,additionalProperties:false});
const tool=(name,description,inputSchema)=>({name,description,inputSchema,annotations:{readOnlyHint:true,destructiveHint:false,idempotentHint:true,openWorldHint:false}});
export const tools=[
 tool('search_jatakas','Search 550 independent Sinhala catalogue records and 30 source-linked stories. Virtue and character filters only include indexed records; queued metadata never invents Pāli identity. Paginated.',schema({query:str,lang:{type:'string',enum:['si','en','pi'],default:'si'},virtue:str,character:str,limit,offset})),
 tool('get_jataka_story','Return exact pinned Pāli excerpt, source receipts, full reader status and unresolved flags. Use ja28 (Pāli) or si:028 (Sinhala catalogue), never an ambiguous bare number.',schema({id:str},['id'])),
 tool('trace_character_appearances','Return paragraph-pinned story-scoped commentary appearances; separately return explicit traditional closing identifications. No historical identity or chronology. Paginated.',schema({character:str,limit,offset},['character'])),
 tool('get_verification_report','Return current source coverage and audit counts, not historical proof.',schema({}))
];
const hash=/^[a-f0-9]{64}$/;
const https=u=>typeof u==='string'&&u.startsWith('https://');
function verifyArgs(args,input){
 if(!args||Array.isArray(args)||typeof args!=='object'||Object.keys(args).some(k=>!Object.hasOwn(input.properties,k)))throw Error('Invalid arguments');
 for(const k of input.required)if(!(k in args))throw Error('Missing '+k);
 for(const [k,v] of Object.entries(args)){
 const c=input.properties[k];
 if(c.type==='string'&&(typeof v!=='string'||v.length>c.maxLength||v.length>256||c.enum&&!c.enum.includes(v)||input.required.includes(k)&&!v.trim()))throw Error('Invalid '+k);
 if(c.type==='integer'&&(!Number.isSafeInteger(v)||v<c.minimum||v>c.maximum))throw Error('Invalid '+k);
 }
}
const norm=simplify;
const matches=(value,fields)=>{const tokens=norm(value).split(' ').filter(Boolean);return tokens.every(t=>fields.some(x=>norm(x).includes(t)))};
const names=x=>Object.values(x??{});
const compactReceipt=r=>({kind:r.kind,title:r.title,url:r.url,pin_url:r.pin_url,locator:r.locator,sha256:r.sha256,license:r.license,...(r.fingerprint?{fingerprint:r.fingerprint}:{})});
const storyRef=s=>({id:s.id,pali_number:Number(s.id.slice(2)),sinhala_number:s.sinhalaNumber,title:s.title});
const characterMatch=(q,c)=>matches(q,[c.id,...names(c.name)]);
function paginated(rows,args){const start=args.offset??0,n=args.limit??20;return {total:rows.length,offset:start,limit:n,next_offset:start+n<rows.length?start+n:null,results:rows.slice(start,start+n)};}
export function createTools({corpus,catalogue,report,registry}){
 validateCorpus(corpus);bindVerification(corpus,report);
 const stories=corpus.stories,map=new Map(stories.map(s=>[s.id,s])),threads=validateThreads(registry,stories);
 if(catalogue.schema_version!==1||!Array.isArray(catalogue.rows)||catalogue.rows.length!==550||catalogue.metrics.indexed!==stories.length||catalogue.metrics.queued!==550-stories.length)throw Error('Catalogue/report mismatch');
 for(const [i,r] of catalogue.rows.entries()){
  const s=r.story_id&&map.get(r.story_id);
  if(r.number!==i+1||!hash.test(r.usj?.sha256)||!hash.test(r.sinhala_index?.sha256)||!https(r.usj.url)||!https(r.sinhala_index.url)||r.status!==(s?'indexed':'queued')||(s?s.sinhalaNumber!==r.number||s.sources.find(x=>x.kind==='sinhala_catalog').sha256!==r.usj.sha256:r.story_id!==null))throw Error('Catalogue receipt mismatch');
 }
 if(!map.has(report.full_book_audit.reference_story)||!Array.isArray(report.full_book_audit.sinhala_unresolved_lines))throw Error('Missing full reader audit');
 const coverage={indexed:stories.length,catalogue_slots:catalogue.rows.length,queued:catalogue.metrics.queued,scope};
 const status=s=>s.id===report.full_book_audit.reference_story?{level:'source_complete_provisional_transcription_review',fully_verified:false,unresolved_ocr_lines:report.full_book_audit.sinhala_unresolved_lines,review_sha256:report.full_book_audit.sinhala_review_sha256,source_scope:report.full_book_audit.source_scope}:{level:'editorial_summary_only',fully_verified:false,unresolved_ocr_lines:null,note:'No certified full transcription or line-level completeness claim.'};
 const card=(r,lang)=>{
 const s=map.get(r.story_id);
 return {sinhala_number:r.number,pali_id:s?.id??null,pali_number:s?Number(s.id.slice(2)):null,title:s?.title??{si:r.sinhala_index.title||null,en:null,pi:null},display_title:s?.title[lang]??r.sinhala_index.title??r.usj.label,romanized_catalogue_label:r.usj.label,verification_status:s?'source_checked_identity':'catalogue_only_needs_review',full_text_status:s?status(s):null,catalogue_receipts:[r.usj,r.sinhala_index]};
 };
 const get=args=>{
 const id=args.id.trim().toLowerCase(); const row=/^si:\d{1,3}$/.test(id)?catalogue.rows.find(r=>r.number===Number(id.slice(3))):null;
 const s=row?map.get(row.story_id):map.get(id);
 if(!s)return {coverage,status:row?'catalogue_only_needs_review':'not_indexed',catalogue:row?card(row,'si'):null,note:'No verified story or Pāli text may be inferred from this identifier.'};
 return {coverage,status:'source_checked_identity',story:storyRef(s),full_text_status:status(s),canonical_pali:{scope:'Selected exact canonical excerpt, not the entire Jātaka.',ref:s.verse.ref,text:s.verse.text,segments:s.verse.segments,receipt:compactReceipt(s.sources.find(x=>x.kind==='pali'))},source_receipts:s.sources.map(compactReceipt),editorial_summary:{scope:'Modern summary, not original transcription or translation',text:s.summaries},themes:{scope:'Editorial reading themes',items:s.themes},commentary_caveat:s.caveats,reader_url:'https://jataka-cosmos.laceypigeon64.chatgpt.site/?story='+s.id+'#reader'};
 };
 const search=args=>{
 const lang=args.lang??'si';
 const rows=catalogue.rows.filter(r=>{
 const s=map.get(r.story_id);
 if(args.virtue&&(!s||!s.themes.some(t=>matches(args.virtue,[t.id,t.si,t.en]))))return false;
 if(args.character&&(!s||!s.characters.some(c=>characterMatch(args.character,c))))return false;
 if(/^ja[1-9]\d*$/i.test(args.query??''))return s?.id===args.query.toLowerCase();
 if(/^si:\d{1,3}$/i.test(args.query??''))return r.number===Number(args.query.slice(3));
 return matches(args.query,[String(r.number),String(r.number).padStart(3,'0'),r.usj.label,r.sinhala_index.title,r.scan_title?.title,...(s?[s.id,...names(s.title),...s.themes.flatMap(t=>[t.id,t.si,t.en]),...s.characters.flatMap(c=>[c.id,...names(c.name)])]:[])]);
 }).sort((a,b)=>(b.status==='indexed')-(a.status==='indexed')||a.number-b.number);
 return {coverage,...paginated(rows.map(r=>card(r,lang)),args)};
 };
 const trace=args=>{
 const q=args.character.trim(),pinned=[],excluded=[];
 for(const s of stories)for(const c of s.characters.filter(c=>characterMatch(q,c))){
 const base={story:storyRef(s),character_id:c.id,name:c.name,role:c.role,scope:'Story-scoped traditional commentary appearance; not a historical or cross-story identity.'};
 if(!c.evidence){excluded.push({story_id:s.id,character_id:c.id});continue}
 pinned.push({...base,paragraph:c.evidence.paragraph,paragraph_sha256:c.evidence.sha256,source_receipt:compactReceipt(s.sources.find(x=>x.kind==='commentary'))});
 }
 const namedThreads=threads.filter(t=>matches(q,[t.id,...names(t.name)]));
 const explicit=namedThreads.flatMap(t=>t.stops.map(r=>({thread_id:t.id,thread_name:t.name,story:storyRef(r.story),character_id:r.actor.id,role:r.actor.role,paragraph:r.paragraph,paragraph_sha256:r.sha256,short_literal_anchor:r.anchor,source_receipt:compactReceipt(r.commentary),scope:'Explicit traditional closing identification; story-number navigation only, not chronology or historical identity.'})));
 return {coverage,scope:'Name matches are story-scoped only. Explicit identification results are a separate evidence layer.',...paginated(pinned,args),unverified_paragraph_excluded:excluded.length,explicit_traditional_identifications:paginated(explicit,args)};
 };
 const handlers={search_jatakas:search,get_jataka_story:get,trace_character_appearances:trace,get_verification_report:()=>({coverage,report})};
 return (name,args={})=>{const definition=tools.find(t=>t.name===name);if(!definition)throw Error('Unknown tool');verifyArgs(args,definition.inputSchema);return handlers[name](args)};
}
