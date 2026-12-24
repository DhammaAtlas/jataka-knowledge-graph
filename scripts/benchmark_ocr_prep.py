#!/usr/bin/env python3
"""Repeatable local JA28 OCR preparation benchmark, no source text in outputs.

Uses 71 existing visually-compared (NOT certified) reference rows; four
uncertain rows held out. The aligned physical source rows are independently
bounded in ja28-ocr-alignment.json. Same engine/model/PSM/DPI across variants.
No inferred OCR alignment or correction, no corpus status change.
"""
import argparse,csv,hashlib,io,json,os,re,statistics,subprocess,tempfile,time,unicodedata
from concurrent.futures import ThreadPoolExecutor,as_completed
from pathlib import Path
import numpy as np
import scipy,PIL
from PIL import Image,ImageOps
from scipy.ndimage import gaussian_filter1d,uniform_filter,map_coordinates

MODEL_COMMIT='e2aad9b983032bb1beff9133104a67cdbb87ca4d'
MODEL_SHA='1d95b36e935c8c12cc890684fad15bd3ad8d904c3a6ffa2fccb81658eabd8454'
HOLDS={'137:21','137:23','137:37','138:13'}
BOOK_SHA='b4194e09436b83c6aed1cd4a4bb5d20320f57bf7af865c0c1f6181ec71b08c36'
PDF_SHA='cb2745a7bf29eec2461d0b10d792c394a3b021a3f776fbc8ee3a82a9aaf84390'
FACSIMILE_PINS={137:'d898917d060cc466bed94c66173f44f0a742f8ec285d9cbdfaaa1042e0a248a1',138:'16180b37f0bd90069cb60be369d1adf99e6cac556ae40b44122542fe977f8d8a',139:'3d3b96bf71890288f963a47e07de6739803c81e5f3b4e0d8f88551b972dc0963'}
# Independent visually pinned crops from the existing Scholar Desk; [x,y,w,h].
HOLD_ANCHORS={'137:21':[35,404,1395,41],'137:23':[35,492,1395,39],'137:37':[35,1145,1395,43],'138:13':[15,779,1405,51]}

VARIANTS=('raw_line','contrast','adaptive_threshold','geometry')
def sha(path):return hashlib.sha256(path.read_bytes()).hexdigest()
def norm(s):return ' '.join(unicodedata.normalize('NFC',s).split())
def levenshtein(a,b):
    previous=list(range(len(b)+1))
    for i,x in enumerate(a,1):
        cur=[i]
        for j,y in enumerate(b,1):cur.append(min(previous[j]+1,cur[-1]+1,previous[j-1]+(x!=y)))
        previous=cur
    return previous[-1]
def metrics(ref,pred):
    a,b=norm(ref),norm(pred)
    return {'char_reference':len(a),'char_hypothesis':len(b),'char_edits':levenshtein(a,b),
            'word_reference':len(a.split()),'word_hypothesis':len(b.split()),'word_edits':levenshtein(a.split(),b.split())}
def with_border(a):
    return ImageOps.expand(Image.fromarray(np.clip(a,0,255).astype(np.uint8),'L'),border=12,fill=255)
def rectified(page,row):
    """Use image-only geometry. Small local skew is rectified only with
       sufficient evidence; curvature only if quadratic gives material gain.
       Fixed row identifier retained; no lexical signal or truth enters fit."""
    x0,y0,x1,y1=row['box'];center=row['peak_y'];a=page[y0:y1,x0:x1];width=x1-x0
    points=[]
    for t in np.linspace(.07,.93,11):
        x=int(x0+t*width);r=max(20,int(width*.035))
        strip=page[max(y0,center-13):min(y1,center+14),max(x0,x-r):min(x1,x+r)]
        if strip.size==0:continue
        profile=gaussian_filter1d((strip<170).sum(axis=1).astype(float),2)
        if profile.max()<12:continue
        iy=int(np.argmax(profile))+max(y0,center-13)
        points.append((t,iy-center))
    info={'kind':'none','strips':len(points),'max_shift_px':0}
    if len(points)<7:return a,info
    x,y=np.array(points).T
    lin=np.polyfit(x,y,1);quad=np.polyfit(x,y,2)
    rmse=lambda v:float(np.sqrt(np.mean((np.polyval(v,x)-y)**2)))
    linerr,quaderr=rmse(lin),rmse(quad)
    grid=np.linspace(0,1,width); shift=np.polyval(lin,grid)-np.polyval(lin,.5)
    kind='deskew'
    # Curvature must improve fit by >=1px and >=25%, be modest, and remain
    # bounded in a crop where adjacent rows lie only ~42–54 pixels away.
    alternative=np.polyval(quad,grid)-np.polyval(quad,.5)
    if linerr-quaderr>=1 and quaderr<=linerr*.75 and quaderr<=4 and np.max(np.abs(alternative))<=8:
        shift=alternative;kind='gentle_dewarp'
    if (kind=='deskew' and linerr>4.5) or np.max(np.abs(shift))>8 or np.ptp(shift)<2.5:
        return a,info
    yy,xx=np.meshgrid(np.arange(y0,y1,dtype=float),np.arange(x0,x1,dtype=float),indexing='ij')
    flat=map_coordinates(page.astype(np.float32),[yy+shift[None,:],xx],order=1,mode='constant',cval=255)
    info={'kind':kind,'strips':len(points),'max_shift_px':round(float(np.max(np.abs(shift))),3),'linear_rmse_px':round(linerr,3),'quadratic_rmse_px':round(quaderr,3)}
    return flat,info
def prepare(page,row,variant):
    x0,y0,x1,y1=row['box'];a=page[y0:y1,x0:x1];g={'kind':'none'}
    if variant=='geometry':a,g=rectified(page,row)
    elif variant=='contrast':a=np.array(ImageOps.autocontrast(Image.fromarray(a,'L'),cutoff=1))
    elif variant=='adaptive_threshold':
        f=a.astype(np.float32);mean=uniform_filter(f,35,mode='reflect');mean2=uniform_filter(f*f,35,mode='reflect')
        std=np.sqrt(np.maximum(0,mean2-mean*mean));th=mean*(1+.18*(std/128-1))
        a=np.where(f>th,255,0).astype(np.uint8)
    return with_border(a),g
def raw_tsv(img,tessdata,work,psm):
    start=time.monotonic()
    img.save(work,dpi=(280,280))
    env={**os.environ,'OMP_THREAD_LIMIT':'1'}
    result=subprocess.run(['tesseract','--tessdata-dir',str(tessdata),str(work),'stdout','-l','sin','--oem','1','--psm',str(psm),'--dpi','280','-c','tessedit_create_tsv=1'],env=env,stdout=subprocess.PIPE,stderr=subprocess.PIPE,timeout=120,check=False)
    if result.returncode:raise RuntimeError('Tesseract failed, exit '+str(result.returncode))
    records=list(csv.DictReader(io.StringIO(result.stdout.decode('utf-8')),delimiter='\t'))
    return records,time.monotonic()-start
def tsv(img,tessdata,work):
    records,elapsed=raw_tsv(img,tessdata,work,7)
    words=[];confs=[]
    for item in records:
        if item.get('level')=='5' and item.get('text','').strip():
            words.append(item['text']);c=float(item['conf'])
            if c>=0:confs.append(c)
    return ' '.join(words),confs,elapsed
def task(item,variant,page,ref,tessdata,workdir):
    ident=f"{item['page']}:{item['line']}"
    img,geometry=prepare(page,item,variant)
    path=workdir/(ident.replace(':','-')+'-'+variant+'.png')
    try:pred,conf,elapsed=tsv(img,tessdata,path)
    finally:path.unlink(missing_ok=True)
    score=metrics(ref,pred);avg=statistics.mean(conf) if conf else None
    score.update({'line_ref':ident,'variant':variant,'mean_word_confidence':round(avg,3) if avg is not None else None,'ocr_word_count':len(conf),'elapsed_s':round(elapsed,3),'geometry':geometry,'empty_hypothesis':not norm(pred),'high_confidence_mismatch':bool(avg is not None and avg>=85 and score['char_edits']>0)})
    return score
def summary(rows):
    total={key:sum(r[key] for r in rows) for key in ['char_reference','char_hypothesis','char_edits','word_reference','word_hypothesis','word_edits']}
    return {**total,'rows':len(rows),'cer':total['char_edits']/total['char_reference'],'wer':total['word_edits']/total['word_reference'],'empty_rows':sum(r['empty_hypothesis'] for r in rows),'high_confidence_mismatches':sum(r['high_confidence_mismatch'] for r in rows),'sum_ocr_seconds':round(sum(r['elapsed_s'] for r in rows),3),'geometry_counts':{k:sum(r['geometry']['kind']==k for r in rows) for k in ['none','deskew','gentle_dewarp']}}
def page_segmentation(page_no,page,rows,refs,tessdata,workdir):
    """Optional, separate PSM6 block-vs-PSM7 line experiment. Geometry only:
       assign a recognized line to a visually bounded row by dominant vertical
       intersection. Ambiguous/multiple assignments are recorded, never guessed."""
    x0=min(r['box'][0] for r in rows);y0=min(r['box'][1] for r in rows)
    x1=max(r['box'][2] for r in rows);y1=max(r['box'][3] for r in rows)
    path=workdir/(str(page_no)+'-page.png')
    try:records,elapsed=raw_tsv(Image.fromarray(page[y0:y1,x0:x1],'L'),tessdata,path,6)
    finally:path.unlink(missing_ok=True)
    grouped={}
    for r in records:
        if r.get('level')=='5' and r.get('text','').strip():
            k=tuple(r[a] for a in ['block_num','par_num','line_num'])
            grouped.setdefault(k,[]).append(r)
    assignments={row['line']:[] for row in rows};ambiguous=[];unmapped=[]
    for k,words in grouped.items():
        top=y0+min(int(w['top']) for w in words);bottom=y0+max(int(w['top'])+int(w['height']) for w in words)
        overlap=[(max(0,min(bottom,r['box'][3])-max(top,r['box'][1])),r['line']) for r in rows]
        height=max(1,bottom-top);overlap.sort(reverse=True)
        best,which=overlap[0]
        if best==0:unmapped.append({'line_box_y':[top,bottom],'word_count':len(words)});continue
        if best/height<.65 or (len(overlap)>1 and overlap[1][0]/height>.30):
            ambiguous.append({'line_box_y':[top,bottom],'candidate_rows':[i for n,i in overlap if n/height>.1],'word_count':len(words)});continue
        assignments[which].append(words)
    scores=[];missing=[];split=[]
    for r in rows:
        ident=f"{page_no}:{r['line']}"
        if ident in HOLDS:continue
        groups=assignments[r['line']]
        if len(groups)!=1:
            (missing if not groups else split).append(ident);continue
        words=groups[0];pred=' '.join(w['text'] for w in words)
        score=metrics(refs[ident]['reading'],pred)
        conf=[float(w['conf']) for w in words if float(w['conf'])>=0];avg=statistics.mean(conf) if conf else None
        score.update({'line_ref':ident,'mean_word_confidence':round(avg,3) if avg is not None else None,'high_confidence_mismatch':bool(avg is not None and avg>=85 and score['char_edits']>0)})
        scores.append(score)
    return {'page':page_no,'detected_line_groups':len(grouped),'unambiguously_scored_reference_rows':len(scores),'missing_reference_rows':missing,'split_reference_rows':split,'ambiguous_output_groups':ambiguous,'unmapped_output_groups':unmapped,'held_out_rows':[f"{page_no}:{r['line']}" for r in rows if f"{page_no}:{r['line']}" in HOLDS],'elapsed_s':round(elapsed,3),'scores':scores}
def main():
    parser=argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--repo',type=Path,required=True)
    parser.add_argument('--tessdata',type=Path,required=True)
    parser.add_argument('--alignment',type=Path,default=Path(__file__).with_name('ja28-ocr-alignment.json'))
    parser.add_argument('--output',type=Path,required=True)
    parser.add_argument('--workers',type=int,default=3)
    parser.add_argument('--validate-only',action='store_true',help='Check exact model, book, source facsimile and line-alignment bindings; no OCR')
    parser.add_argument('--segmentation-only',action='store_true',help='Separate page PSM6 segmentation geometry experiment; never combines ambiguous rows into paired scores')
    args=parser.parse_args()
    repo=args.repo.resolve();tessdata=args.tessdata.resolve()
    model=tessdata/'sin.traineddata'
    if sha(model)!=MODEL_SHA:raise ValueError('Wrong Sinhala model SHA-256')
    # The loader migration moves the canonical tracked file without changing
    # a byte. Accept pre-migration checkouts; reject conflicting copies.
    book_paths=[p for p in (repo/'web/data/books/ja28.json',repo/'web/books/ja28.json') if p.is_file()]
    if not book_paths or any(sha(p)!=BOOK_SHA for p in book_paths):raise ValueError('JA28 book reference revision differs; review and repin before benchmarking')
    book_path=book_paths[0]
    book=json.loads(book_path.read_text())
    alignment=json.loads(args.alignment.read_text())
    if alignment['source_pdf_sha256']!=PDF_SHA or book['source_si']['pdf_sha256']!=PDF_SHA:raise ValueError('Wrong source scope')
    refs={f"{r['pdf_page']}:{r['ocr_line']}":r for r in book['proofreading']['reviewed_lines']}
    rows=alignment['rows'];ids=[f"{r['page']}:{r['line']}" for r in rows]
    if len(ids)!=75 or len(set(ids))!=75 or set(ids)!=set(refs):raise ValueError('Row coverage mismatch')
    if {k for k,r in refs.items() if r['status']=='uncertain'}!=HOLDS:raise ValueError('Holdouts mismatch')
    pages={};source_hashes={}
    for fac in book['source_si']['facsimiles']:
        path=repo/'web'/fac['path']
        if fac['sha256']!=FACSIMILE_PINS.get(fac['pdf_page']) or sha(path)!=fac['sha256']:raise ValueError('Wrong facsimile SHA')
        pages[fac['pdf_page']]=np.array(Image.open(path).convert('L'))
        source_hashes[str(fac['pdf_page'])]=fac['sha256']
    included=[r for r in rows if f"{r['page']}:{r['line']}" not in HOLDS]
    for r in rows:
        ident=f"{r['page']}:{r['line']}";a=pages[r['page']];x0,y0,x1,y1=r['box']
        if r['status']!=refs[ident]['status'] or not(0<=x0<x1<=a.shape[1] and 0<=y0<y1<=a.shape[0]) or not np.any(a[y0:y1,x0:x1]<170):raise ValueError('Invalid aligned row')
        if ident in HOLD_ANCHORS:
            x,y,w,h=HOLD_ANCHORS[ident]
            overlap=max(0,min(x1,x+w)-max(x0,x))*max(0,min(y1,y+h)-max(y0,y))
            if overlap/(w*h)<.90:raise ValueError('Alignment contradicts existing Scholar Desk visual holdout anchor')
    if len(included)!=71:raise ValueError('Wrong reference denominator')
    out={'schema_version':1,'source_book':'ja28','book_sha256':sha(book_path),'source_pdf_sha256':book['source_si']['pdf_sha256'],'facsimile_sha256':source_hashes,'alignment_sha256':sha(args.alignment),'model':{'repository':'tesseract-ocr/tessdata_best','commit':MODEL_COMMIT,'sha256':MODEL_SHA,'engine':subprocess.check_output(['tesseract','--version']).decode().splitlines()[0],'settings':{'language':'sin','oem':1,'psm':7,'dpi':280,'omp_threads':1}},'policy':{'alignment':alignment['review_scope'],'normalization':'NFC, Unicode whitespace collapsed to one ASCII space, trim; no punctuation/case/orthography changes; codepoint CER includes normalized internal spaces, whitespace token WER','confidence':'line mean recognized-word confidence >=85 plus any reference mismatch is diagnostic high-confidence mismatch, not certification or calibrated probability','segmentation':'all image-prep variants use identical visual line bindings and PSM7; raw_line is aligned, padded raw grayscale line, not whole page PSM6 segmentation comparison','certification':'reference lines visually compared but not certified; four uncertain omitted; no corpus flag changes'},'held_out':sorted(HOLDS),'expected_reference_rows':71,'expected_variant_count':len(VARIANTS),'complete':False,'rows':[],'dependencies':{'pillow':PIL.__version__,'numpy':np.__version__,'scipy':scipy.__version__},'source_binding':'exact BOOK_SHA/PDF_SHA/FACSIMILE_PINS and held-out anchor overlap verified'}
    start=time.monotonic()
    args.output.parent.mkdir(parents=True,exist_ok=True)
    if args.validate_only:
        out.update({'experiment':'source_binding_only','binding_valid':True,'reference_denominator':sum(len(norm(refs[f"{r['page']}:{r['line']}"]['reading'])) for r in included),'word_denominator':sum(len(norm(refs[f"{r['page']}:{r['line']}"]['reading']).split()) for r in included)})
        args.output.write_text(json.dumps(out,indent=2)+'\n');print('Exact binding verified; no OCR run');return
    if args.segmentation_only:
        results=[]
        with tempfile.TemporaryDirectory(prefix='ja28-page-ocr-') as tmp:
            with ThreadPoolExecutor(max_workers=min(3,max(1,args.workers))) as pool:
                futures=[pool.submit(page_segmentation,page_no,page,[r for r in rows if r['page']==page_no],refs,tessdata,Path(tmp)) for page_no,page in pages.items()]
                for future in as_completed(futures):
                    results.append(future.result());print('page complete',results[-1]['page'],flush=True)
        results.sort(key=lambda r:r['page']);scores=[r for p in results for r in p['scores']]
        totals={k:sum(r[k] for r in scores) for k in ['char_reference','char_edits','word_reference','word_edits']}
        out.update({'experiment':'separate_raw_page_segmentation','complete':True,'paired_complete':len(scores)==71 and not any(p['ambiguous_output_groups'] or p['unmapped_output_groups'] for p in results),'pages':results,'summary':{'scored_rows':len(scores),'expected_rows':71,**totals,'cer_on_scored_rows':totals['char_edits']/totals['char_reference'] if totals['char_reference'] else None,'wer_on_scored_rows':totals['word_edits']/totals['word_reference'] if totals['word_reference'] else None},'wall_seconds':round(time.monotonic()-start,3)})
        out['model']['settings']['psm']=6;out['policy']['segmentation']='Separate PSM6 raw narrative-page crop; align detected line groups by physical y intersection only. Missing/split/ambiguous rows excluded and explicitly counted. Partial denominators must not be compared to full 71-row PSM7 CER/WER.'
        args.output.write_text(json.dumps(out,indent=2)+'\n');return
    with tempfile.TemporaryDirectory(prefix='ja28-ocr-') as tmp:
        with ThreadPoolExecutor(max_workers=max(1,min(args.workers,6))) as pool:
            futures={pool.submit(task,r,v,pages[r['page']],refs[f"{r['page']}:{r['line']}"]['reading'],tessdata,Path(tmp)): (v,r['page'],r['line']) for v in VARIANTS for r in included}
            for future in as_completed(futures):
                out['rows'].append(future.result())
                if len(out['rows'])%12==0:
                    args.output.write_text(json.dumps(out,indent=2)+'\n')
                    print('completed',len(out['rows']),'/',len(futures),flush=True)
    out['rows'].sort(key=lambda r:(r['variant'],tuple(map(int,r['line_ref'].split(':')))))
    by_variant={v:[r for r in out['rows'] if r['variant']==v] for v in VARIANTS}
    if any(len(v)!=71 for v in by_variant.values()):raise ValueError('Incomplete paired benchmark')
    out['summary']={v:summary(r) for v,r in by_variant.items()}
    baseline={r['line_ref']:r for r in by_variant['raw_line']}
    for v,rr in by_variant.items():
        out['summary'][v]['regressions_vs_raw']={'char_worse_rows':sum(r['char_edits']>baseline[r['line_ref']]['char_edits'] for r in rr),'word_worse_rows':sum(r['word_edits']>baseline[r['line_ref']]['word_edits'] for r in rr),'new_high_confidence_mismatches':sum(r['high_confidence_mismatch'] and not baseline[r['line_ref']]['high_confidence_mismatch'] for r in rr)}
    out['wall_seconds']=round(time.monotonic()-start,3);out['complete']=True
    args.output.write_text(json.dumps(out,indent=2)+'\n')
    print(json.dumps(out['summary'],indent=2),flush=True)
if __name__=='__main__':main()
