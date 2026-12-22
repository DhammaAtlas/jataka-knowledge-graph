"""Source-only catalogue indexes. Title matches are review candidates, never verified links."""
import argparse, hashlib, json, re, unicodedata
from pathlib import Path
from html.parser import HTMLParser
from urllib.parse import urlsplit, urljoin
H=lambda b: hashlib.sha256(b).hexdigest()
def digest(x): return H(json.dumps(x,ensure_ascii=False,separators=(',',':')).encode())
def clean(s): return ' '.join(unicodedata.normalize('NFC',s).split())
def require(ok,msg):
    if not ok: raise ValueError(msg)
USJ='https://www.sjp.ac.lk/buddhism/download-buddhist-555-jathaka-katha-free-pdf/'
SC='https://dhammatalks.net/suttacentral/sc2016/sc/ja.html'
RANGES=[(1,144),(145,288),(289,432),(433,550)]
def si_url(a,b): return f'https://srivijayanandaramaya.com/pansiya-panas-jathaka-potha-{a}-{b}/'
class USJParser(HTMLParser):
    def __init__(self): super().__init__(); self.active=None; self.rows=[]
    def handle_starttag(self,t,a):
        if t=='a': self.active=[dict(a).get('href',''),'']
    def handle_data(self,d):
        if self.active is not None:self.active[1]+=d
    def handle_endtag(self,t):
        if t!='a' or self.active is None:return
        u,raw=self.active;self.active=None
        label=clean(raw); m=re.match(r'^(\d{3})(.+)$',label)
        p=urlsplit(u.strip())
        if not m or p.hostname!='dr.lib.sjp.ac.lk' or not re.fullmatch(r'/handle/123456789/\d+',p.path):return
        require(not p.query and not p.fragment and not p.username,'unexpected USJ locator')
        row={'number':m[1],'label':label,'host':p.hostname,'path':p.path}
        self.rows.append((int(m[1]),row))
class PaliParser(HTMLParser):
    def __init__(self): super().__init__();self.cells=None;self.cell=None;self.link=None;self.rows=[]
    def handle_starttag(self,t,a):
        if t=='tr':self.cells=[];self.link=None
        if t=='td' and self.cells is not None:self.cell=''
        if t=='a' and self.cell is not None and not self.cells and dict(a).get('class')=='acro':
            u=dict(a).get('href','')
            if re.fullmatch(r'pi/ja[1-9]\d*\.html',u):self.link=u
    def handle_data(self,d):
        if self.cell is not None:self.cell+=d
    def handle_endtag(self,t):
        if t=='td' and self.cell is not None:self.cells.append(clean(self.cell));self.cell=None
        if t=='tr' and self.cells is not None:
            if self.link:
                number=int(re.search(r'ja(\d+)',self.link)[1]); label,title,pts=self.cells[:3]
                require(label==f'Ja {number}' and title and pts,f'Pali index identity mismatch {number}: {label} {title} {pts}')
                self.rows.append((number,{'id':f'ja{number}','title':title.replace('\u00ad',''),'pts':pts,'relative_locator':self.link}))
            self.cells=None
class SinhalaParser(HTMLParser):
    def __init__(self):super().__init__();self.p=None;self.rows=[]
    def handle_starttag(self,t,a):
        if t=='p':self.p=''
    def handle_data(self,d):
        if self.p is not None:self.p+=d
    def handle_endtag(self,t):
        if t=='p' and self.p is not None:
            s=clean(self.p);m=re.fullmatch(r'(\d{1,3})\s*\.\s*(.+)',s)
            if m:self.rows.append((int(m[1]),{'number':int(m[1]),'label':s,'title':m[2] if re.search('[\u0d80-\u0dff]',m[2]) else None}))
            self.p=None
def parse(p,raw,lo,hi):
    p.feed(raw.decode('utf-8')); require(sorted(n for n,_ in p.rows)==list(range(lo,hi+1)),'duplicated/missing title number');return dict(p.rows)
def title_key(t):
    t=''.join(c for c in unicodedata.normalize('NFKD',t.lower()) if not unicodedata.combining(c))
    return re.sub(r'[^a-z]','',t).removesuffix('jathakaya').removesuffix('jataka')
def main():
    ap=argparse.ArgumentParser();ap.add_argument('usj');ap.add_argument('pali');ap.add_argument('sinhala',nargs=4);ap.add_argument('output');args=ap.parse_args()
    base=Path(__file__).resolve().parents[1];corpus=json.loads((base/'web/stories.json').read_text())
    u=Path(args.usj).read_bytes();p=Path(args.pali).read_bytes()
    usj=parse(USJParser(),u,1,550);pali=parse(PaliParser(),p,1,547)
    sources={'usj':{'url':USJ,'html_sha256':H(u),'rows':550},'sc2016':{'url':SC,'html_sha256':H(p),'rows':547}}
    si={}
    for (a,b),f in zip(RANGES,args.sinhala):
        raw=Path(f).read_bytes(); key=f'si_{a}_{b}';sources[key]={'url':si_url(a,b),'html_sha256':H(raw),'rows':b-a+1}
        for n,row in parse(SinhalaParser(),raw,a,b).items():si[n]={'source':key,'locator':n,'row':row,'sha256':digest(row)}
    sc=[{'source':'sc2016','url':urljoin(SC,row['relative_locator']),'row':row,'sha256':digest(row)} for _,row in sorted(pali.items())]
    existing={s['sinhalaNumber']:s for s in corpus['stories']}
    require(len(existing)==len(corpus['stories']),'duplicate existing crosswalk')
    key_pi={}
    for n,row in pali.items():key_pi.setdefault(title_key(row['title']),[]).append(f'ja{n}')
    key_si={}
    for n,row in usj.items():key_si.setdefault(title_key(row['label']),[]).append(n)
    rows=[]
    for n,row in sorted(usj.items()):
        pin=digest(row);source={'source':'usj','row':row,'sha256':pin,'url':'https://'+row['host']+row['path']}
        k=title_key(row['label']); candidates=key_pi.get(k,[]) if k else []
        if len(key_si.get(k,[]))!=1 or len(candidates)!=1:candidates=[]
        if n in existing:
            story=existing[n];r=next(s for s in story['sources'] if s['kind']=='sinhala_catalog')
            require(pin==r['sha256'] and source['url']==r['url'],'existing verified row does not match current source')
            crosswalk={'status':'existing_verified','pali_id':story['id'],'basis':'existing audited corpus story; exact USJ metadata fingerprint matches','candidate_ids':[]}
        else:
            crosswalk={'status':'needs_review','pali_id':None,'basis':'No newly verified identity; title alignment alone is insufficient','candidate_ids':candidates}
        entry={'sinhala_number':n,'usj':source,'sinhala_script_index':si[n],'crosswalk':crosswalk}
        if n==47:
            entry['alternate_sinhala_title']={'title':'දුම්මේධ ජාතකය','source':'scan1928','pdf_page':187,'printed_page':121,'ocr_line':10,
                 'status':'visually_verified_title_only','note':'USJ title transliteration corroborates the old print heading; scan order is different and the temple slot says non. Do not infer catalogue-number identity from the print alone.'}
        rows.append(entry)
    sources['scan1928']={'url':'https://tipitaka.lk/library/1878','pdf_sha256':'cb2745a7bf29eec2461d0b10d792c394a3b021a3f776fbc8ee3a82a9aaf84390','ocr_sha256':'7a9dc09fd20493af49fa771a3cc1be6330a427d7f416dc221c423e22265bd49d','scope':'Title on PDF p.187 (printed p.121), visually checked at 155 DPI; no tale alignment.'}
    metrics={'usj_rows':len(rows),'sinhala_script_index_titles':sum(r['sinhala_script_index']['row']['title'] is not None for r in rows),'pali_index_rows':len(sc),
       'existing_verified_crosswalks':sum(r['crosswalk']['status']=='existing_verified' for r in rows),
       'unresolved_crosswalks':sum(r['crosswalk']['status']=='needs_review' for r in rows),
       'unique_exact_title_candidates_unverified':sum(bool(r['crosswalk']['candidate_ids']) for r in rows)}
    record={'schema_version':1,'scope':'Factual catalogue metadata only; independent source editions; no story prose, no new verified identities.','retrieved':'2026-12-22','sources':sources,'metrics':metrics,'sinhala_catalogue':rows,'pali_catalogue':sc}
    Path(args.output).write_text(json.dumps(record,ensure_ascii=False,indent=2)+'\n');print(json.dumps(metrics,indent=2))
if __name__=='__main__':main()
