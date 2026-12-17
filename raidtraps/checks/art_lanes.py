import sys,json,re,os
from playwright.sync_api import sync_playwright
out=sys.argv[1]; os.makedirs(out,exist_ok=True); base=os.environ.get('SITE','http://127.0.0.1:8099/EARLYWINE-PRESIDENTIAL-BLUEPRINT/')
PAGES=sys.argv[3].split(',') if len(sys.argv)>3 and sys.argv[3] else '''index.html blueprint-build/blueprint-preview.html explorers-build/explorers-preview.html white-papers-build/white-papers-reading-room.html rights-build/know-your-rights.html address-build/address-preview.html gate-closing-build/gate-closing-preview.html perfect-storm-build/ perfect-storm-build/reading-room/ aegis-explorer/index.html ticker-build/ticker-preview.html source-integrity-build/source-integrity-preview.html ppr-build/ppr-forum.html prior-sites/index.html lokivelli-hub/index.html lokivelli-hub/pages/signal-control.html lokivelli-hub/pages/public-signal.html lokivelli-hub/pages/warning-hub.html lokivelli-hub/pages/dossiers.html lokivelli-hub/pages/containment-gate.html lokivelli-hub/pages/grok-build-piles.html lokivelli-hub/pages/smartass-mouth.html trestle-music.html'''.split()
W=[int(x) for x in sys.argv[2].split(',')]
JS=r'''()=>{
 const art=[];
 for(const el of document.querySelectorAll('body *')){
  if(el.closest('.ew2-tile,.ew2-d,.ew2-s'))continue;
  const cs=getComputedStyle(el);if(cs.display==='none'||cs.visibility==='hidden')continue;
  const r=el.getBoundingClientRect();if(r.width<120||r.height<80)continue;
  let op=1;for(let e=el;e&&e!==document.body;e=e.parentElement)op*=+getComputedStyle(e).opacity;
  if(op<.05)continue;
  if(el.tagName==='IMG'||el.tagName==='VIDEO')art.push([el,r,'img',op,(el.alt||el.currentSrc||'').slice(0,60)]);
  else if(/url\((?!["']?data:image\/svg)/.test(cs.backgroundImage))art.push([el,r,'bg',op,(el.className+'').slice(0,60)]);
  for(const p of ['::before','::after']){const c=getComputedStyle(el,p);if(c.content!=='none'&&/url\((?!["']?data:image\/svg)/.test(c.backgroundImage)&&+c.opacity>.05)art.push([el,r,p,+c.opacity,(el.className+'').slice(0,60)])}
 }
 const hits={};
 const w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);let n;
 while(n=w.nextNode()){const t=n.textContent.trim();if(t.length<2)continue;const p=n.parentElement;if(!p||p.closest('script,style,noscript,.ew2-tile,.ew2-d,.ew2-s'))continue;
  const cs=getComputedStyle(p);if(cs.visibility==='hidden'||cs.display==='none')continue;const pr=p.getBoundingClientRect();if(cs.display!=='inline'&&(pr.width<3||pr.height<3)||cs.clipPath==='inset(50%)'||cs.clip==='rect(0px, 0px, 0px, 0px)')continue;if(p.closest('details:not([open])')&&!p.closest('summary')||p.closest('video'))continue;
  const rg=document.createRange();rg.selectNodeContents(n);const r=rg.getBoundingClientRect();if(r.width<4||r.height<4)continue;
  for(const [el,a,k,op,nm] of art){const ix=Math.min(r.right,a.right)-Math.max(r.left,a.left),iy=Math.min(r.bottom,a.bottom)-Math.max(r.top,a.top);
   if(ix>4&&iy>r.height*.3){const key=k+'|'+nm+'|op'+op.toFixed(2)+'|'+Math.round(a.width)+'x'+Math.round(a.height)+'@'+Math.round(a.top+scrollY);(hits[key]=hits[key]||[]).push(t.slice(0,40))}}}
 const b=document.querySelector('.ew2-b'),br=b&&b.getBoundingClientRect();let over=[];
 if(br){for(const e of document.querySelectorAll('h1,h2,p,a,button,b,strong,span,img')){if(e.closest('.ew2-tile,.ew2-d,.ew2-s'))continue;const r=e.getBoundingClientRect();if(r.width<2||getComputedStyle(e).visibility==='hidden')continue;if(Math.min(r.right,br.right)-Math.max(r.left,br.left)>2&&Math.min(r.bottom,br.bottom)-Math.max(r.top,br.top)>2&&e.children.length<3)over.push((e.textContent||e.alt||e.tagName).trim().slice(0,30))}}
 return {hits:Object.fromEntries(Object.entries(hits).map(([k,v])=>[k,[v.length,...v.slice(0,3)]])),burger:br&&[Math.round(br.left),Math.round(br.top)],under:over.slice(0,4),ox:document.documentElement.scrollWidth-innerWidth}}'''
res={}
with sync_playwright() as p:
 b=p.chromium.launch(executable_path=os.environ.get('CHROME','/usr/bin/google-chrome'),args=['--no-sandbox'])
 for w in W:
  cx=b.new_context(viewport={'width':w,'height':{384:832,768:1663}.get(w,900)},device_scale_factor=1,has_touch=w<1000)
  cx.route(re.compile(r'^https?://(?!127\.0\.0\.1)'),lambda r:r.abort())
  for pg in PAGES:
   q=cx.new_page(); errs=[]; q.on('pageerror',lambda e:errs.append(str(e)[:120]))
   try:
    q.goto(base+pg,wait_until='load',timeout=45000); q.wait_for_timeout(900)
    r=q.evaluate(JS); r['err']=errs; res[f'{pg}@{w}']=r
    q.screenshot(path=f"{out}/{w}_{pg.replace('/','_')}.jpg",type='jpeg',quality=70)
    print(pg,w,'burger',r['burger'],'under',r['under'],'ox',r['ox'],'err',errs)
    for k,v in r['hits'].items(): print('    ',k,v)
   except Exception as e: print(pg,w,'FAIL',str(e)[:200])
   q.close()
  cx.close()
 b.close()
json.dump(res,open(out+'/scan.json','w'),indent=1)
# The detector must prove it can still see: a planted overlay has to be caught, or a clean scan means nothing.
with sync_playwright() as p:
 b=p.chromium.launch(executable_path=os.environ.get('CHROME','/usr/bin/google-chrome'),args=['--no-sandbox']); q=b.new_page(viewport={'width':768,'height':900})
 q.goto(base+'lokivelli-hub/pages/containment-gate.html'); q.wait_for_timeout(900)
 q.evaluate("(()=>{const f=document.querySelector('figure');f.style.position='relative';const s=document.createElement('p');s.textContent='PLANTED OVERLAY';s.style.cssText='position:absolute;left:40px;top:40px';f.append(s)})()")
 seen='PLANTED OVERLAY' in json.dumps(q.evaluate(JS)); b.close()
bad={k:{h:v for h,v in r['hits'].items() if h.startswith('img|') or float(re.search(r'op([\d.]+)',h)[1])>.15} for k,r in res.items()}; bad={k:v for k,v in bad.items() if v}; under={k:r['under'] for k,r in res.items() if r['under']}; spots={tuple(r['burger']) for r in res.values() if r['burger']}
print('detector sees planted overlay:',seen,'| pages with text on art:',bad or 0,'| content under menu:',under or 0,'| menu positions:',spots)
raise SystemExit(0 if seen and not bad and not under and len(spots)==1 and len(res)==len(W)*len(PAGES) else 1)
