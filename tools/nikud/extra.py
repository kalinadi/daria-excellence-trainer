"""Adds nikud only for words that the dictionary in index.html doesn't have yet (stage-b.js, rooms.js).
Existing entries stay as they are. Needs playwright (chromium) and access to Dicta. FIX holds hand corrections."""
import json,os,re,sys,urllib.request
from collections import Counter,defaultdict
from playwright.sync_api import sync_playwright
os.chdir(os.path.dirname(os.path.abspath(__file__)));sys.path.insert(0,'.')
from male import male
ROOT=os.path.abspath('../..');EXE=os.environ.get('CHROME')
FIX=json.load(open('fix.json',encoding='utf8')) if os.path.exists('fix.json') else {}
with sync_playwright() as p:
    b=p.chromium.launch(executable_path=EXE,args=['--no-sandbox']);pg=b.new_page()
    pg.goto('file://'+ROOT+'/index.html',wait_until='domcontentloaded');pg.wait_for_timeout(600)
    texts=pg.evaluate("""()=>{state.profile.gender='f';const S=new Set(),add=t=>{if(t&&/[א-ת]/.test(t))S.add(String(t).replace(/<[^>]+>/g,' ').replace(/\\d+/g,'7').replace(/\\s+/g,' ').trim())};
      SENT.forEach(x=>{[x[1],...x[2]].forEach(w=>{let i=0;add(x[0].replace(/_/g,()=>w[i++]||''))});add(x[4])});
      ANPAIR.forEach(x=>{[x[0],x[1],...x[2]].forEach(w=>add(w.join(', ')));add(x[4])});
      for(const k of ['numshape','dial','wordprob2','sentence','anpair'])for(let L=1;L<=5;L++)for(let r=0;r<150;r++){const q=GEN[k](L);[q.prompt,q.lead,q.explain,q.raw.text].forEach(add)}
      ROOMS.forEach(r=>[r.intro,...r.mid,...r.bad,r.end].forEach(add));Object.values(OOPS).flat().forEach(add);for(const k of ['key','card','order'])for(const n of [3,4,5]){R={objs:Array(n).fill(0),lock:makeLock(k,[1,2,3,4,5].slice(0,n))};[needLine(),readyLine(),leftLine(1),leftLine(2),R.lock.ask,...(R.lock.clues||[])].forEach(add)}for(let i=0;i<60;i++)makeLock('key',[1,2,3,4,5]).clues.forEach(add);R=null;Object.values(HOW).forEach(add);
      for(const k of ['order','sort','sums'])for(let i=0;i<20;i++)add(makeLock(k,[1,2,3,4]).ask);
      return [...S]}""")
    nik=pg.evaluate("NIK");src=open(ROOT+'/rooms.js',encoding='utf8').read();b.close()
for m in re.findall(r"react\(pick\(\[(.*?)\]\)",src)+re.findall(r'<p class="ask">([^<$]+)</p>',src)+re.findall(r"talk\('([^']+)'",src)+["מצאת מפתח אדום","מצאת חתיכה מהכרטיס","מצאת ספרה מהקוד: 7, בצבע כחול","לוקחים!","הקוד! מהר!","לאט, אבל מהר!","מי קרע את הכרטיס? לא אני!","שלם! עכשיו להעביר בקורא!","הכרטיס מוכן!","מעבירים את הכרטיס ימינה","כמעט! עד הסוף!","עוד ניסיון, את יכולה!"]:texts.append(m.replace("'"," "))
votes=defaultdict(Counter)
def ask(t):
    r=urllib.request.Request('https://nakdan-u1-0.loadbalancer.dicta.org.il/api',data=json.dumps({'task':'nakdan','data':t,'genre':'modern'}).encode(),headers={'Content-Type':'application/json'})
    return json.load(urllib.request.urlopen(r,timeout=60))
chunk='';chunks=[]
for t in texts:
    if len(chunk)+len(t)>5000:chunks.append(chunk);chunk=''
    chunk+=t+'\n'
chunks.append(chunk)
for c in chunks:
    for tok in ask(c):
        w=tok['word']
        if tok['sep'] or not re.fullmatch('[א-ת]+',w) or not tok['options']:continue
        v=tok['options'][0];v=v[0] if isinstance(v,list) else v;m=male(w,v)
        if m:votes[w][m]+=1
new={w:c.most_common(1)[0][0] for w,c in votes.items() if w not in nik['U']};new.update(FIX)
new={k:v for k,v in new.items() if k!=v}
for w,c in sorted(votes.items()):
    if w in new:print(w,new[w],'  <<<'+str(dict(c)) if len(c)>1 and w not in FIX else '')
nik['U'].update(new);h=open(ROOT+'/index.html',encoding='utf8').read()
line='const NIK='+json.dumps(nik,ensure_ascii=False,separators=(',',':'))+';'
h=re.sub(r'^const NIK=.*;$',lambda _:line,h,count=1,flags=re.M);open(ROOT+'/index.html','w',encoding='utf8').write(h);print(len(new),'added')
