"""Every page: one tile, one fixed menu spot, nothing pinned under it, drawer opens below it."""
import os
BASE=os.environ.get('SITE','http://127.0.0.1:8099/EARLYWINE-PRESIDENTIAL-BLUEPRINT/')
CHROME=os.environ.get('CHROME','/usr/bin/google-chrome')
import re
from playwright.sync_api import sync_playwright
B=BASE;R=[]
def ck(n,c,x=''): R.append(bool(c)); print('PASS' if c else 'FAIL',n,x)
P='index.html blueprint-build/blueprint-preview.html explorers-build/explorers-preview.html white-papers-build/white-papers-reading-room.html rights-build/know-your-rights.html address-build/address-preview.html gate-closing-build/gate-closing-preview.html perfect-storm-build/ perfect-storm-build/reading-room/ ticker-build/ticker-preview.html source-integrity-build/source-integrity-preview.html ppr-build/ppr-forum.html prior-sites/index.html aegis-explorer/index.html lokivelli-hub/pages/signal-control.html lokivelli-hub/pages/public-signal.html lokivelli-hub/pages/warning-hub.html lokivelli-hub/pages/dossiers.html lokivelli-hub/pages/containment-gate.html lokivelli-hub/pages/grok-build-piles.html lokivelli-hub/pages/smartass-mouth.html trestle-music.html'.split()
with sync_playwright() as p:
 b=p.chromium.launch(executable_path=CHROME,args=['--no-sandbox'])
 for W,H in ((768,1663),(384,832)):
  cx=b.new_context(viewport={'width':W,'height':H},has_touch=True); cx.route(re.compile(r'^https?://(?!127\.0\.0\.1)'),lambda r:r.abort())
  for u in P:
   q=cx.new_page(); er=[]; q.on('pageerror',lambda e:er.append(str(e)[:100])); q.goto(B+u); q.wait_for_timeout(700); bad=[]
   H1=q.locator('.ew2-tile').bounding_box()['height']
   q.click('.ew2-b'); q.wait_for_timeout(320)
   d=q.locator('.ew2-d').bounding_box()
   if abs(d['y']-H1)>1 or d['x']<-1: bad.append(f'drawer {d}')
   if q.locator('.ew2-d .ew2-i:visible').count()<3: bad.append('few items')
   q.keyboard.press('Escape'); q.wait_for_timeout(320)
   if q.locator('.ew2-d').get_attribute('data-open')!='false': bad.append('esc')
   if W>=700:
    q.click('[data-ew-jump=RESEARCH]'); q.wait_for_timeout(320)
    if q.locator('.ew2-d [data-ew-tab=RESEARCH]').get_attribute('aria-selected')!='true' or not q.locator('.ew2-d >> text=Gate Closing').first.is_visible(): bad.append('jump')
    q.click('[data-ew-jump=RESEARCH]'); q.wait_for_timeout(300)
    if q.locator('.ew2-d').get_attribute('data-open')!='false': bad.append('jump-close')
   for y in (0,400,2500):
    q.evaluate(f'scrollTo({{top:{y},behavior:"instant"}})'); q.wait_for_timeout(120)
    o=q.evaluate('''()=>{const h=document.querySelector('.ew2-tile').offsetHeight,o=[];for(const e of document.querySelectorAll('body *')){if(e.closest('.ew2-tile,.ew2-d,.ew2-s'))continue;const c=getComputedStyle(e);if((c.position!='fixed'&&c.position!='sticky')||c.visibility=='hidden'||c.display=='none'||c.pointerEvents=='none'||+c.opacity==0)continue;const r=e.getBoundingClientRect();if(r.width>20&&r.height>10&&r.top<h-1&&r.bottom>0&&(c.position=='fixed'||Math.abs(r.top)<3))o.push(e.tagName+'.'+String(e.className).slice(0,30)+'@'+Math.round(r.top))}return o.slice(0,3)}''')
    if o: bad.append(f'pinned under tile y{y} {o}')
    t=q.evaluate("(()=>{const e=document.elementFromPoint(30,30);return !!e.closest('.ew2-b')})()")
    if not t: bad.append('burger covered')
   ck(f'{W} {u}',not bad and not er,str(bad or '')+str(er or '')); q.close()
  cx.close()
 # hub framed pages keep one menu only, day mode still classifies them
 cx=b.new_context(viewport={'width':768,'height':1663}); cx.route(re.compile(r'^https?://(?!127\.0\.0\.1)'),lambda r:r.abort()); q=cx.new_page(); q.goto(B+'lokivelli-hub/index.html#containment-gate'); q.wait_for_timeout(2500)
 ck('hub framed gate has no second menu',q.frames[1].locator('.ew2-tile').count()==0 and q.locator('#burger').is_visible())
 q.click('#burger'); q.wait_for_timeout(300); q.click('#drawer [data-ew-tab=SYSTEMS]'); ck('hub drawer lists AEGIS',q.locator('#drawer >> text=AEGIS Explorer').is_visible())
 q=cx.new_page(); q.goto(B+'lokivelli-hub/pages/grok-build-piles.html'); q.evaluate("localStorage.setItem('rr-room-theme','day')"); q.reload(); q.wait_for_timeout(800); ck('day mode paints page',q.locator('[data-read-surface]').count()>3); b.close()
print(sum(R),'/',len(R)); raise SystemExit(0 if all(R) else 1)
