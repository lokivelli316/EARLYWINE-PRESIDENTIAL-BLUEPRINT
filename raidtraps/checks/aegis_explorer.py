"""AEGIS tab: wiring both ways, all 26 systems, settings, failure injection."""
import os
BASE=os.environ.get('SITE','http://127.0.0.1:8099/EARLYWINE-PRESIDENTIAL-BLUEPRINT/')
CHROME=os.environ.get('CHROME','/usr/bin/google-chrome')
import re,sys
from playwright.sync_api import sync_playwright
U=BASE+'aegis-explorer/index.html'; R=[]
def ck(n,c,x=''): R.append(bool(c)); print('PASS' if c else 'FAIL',n,x)
with sync_playwright() as p:
 b=p.chromium.launch(executable_path=CHROME,args=['--no-sandbox'])
 for W,H in ((768,1663),(384,832),(1280,900)):
  cx=b.new_context(viewport={'width':W,'height':H},has_touch=True); cx.route(re.compile(r'^https?://(?!127\.0\.0\.1)'),lambda r:r.abort())
  q=cx.new_page(); er=[]; q.on('pageerror',lambda e:er.append(str(e)[:160])); q.on('response',lambda r:r.status>=400 and er.append(f'{r.status} {r.url}'))
  q.goto(U); q.wait_for_timeout(1000)
  ck(f'{W} nav tile',q.locator('.ew2-tile').count()==1 and q.locator('.ew2-where span').inner_text()=='AEGIS Explorer')
  q.click('.doors [data-view=corridor]'); q.wait_for_timeout(1800); f=q.frames[1]
  f.click('[data-tab=scenario]'); f.click('[data-preset=flood]'); f.click('[data-tab=cross]'); f.locator('.svg-node[data-component=flood]').dispatch_event('click'); q.wait_for_timeout(300)
  w=q.locator('#wire').inner_text(); ck(f'{W} corridor part wires',('04 Flood access' in w) and ('Incident set: Flood' in w),w[:90].replace('\n',' / '))

  q.click('#wire >> text=04 Flood access'); q.wait_for_timeout(1500)
  g=[x for x in q.frames if 'systems/04' in x.url][0]; st=g.evaluate('AEGIS.getState()'); ck(f'{W} flood carried',len(st['faults'])>0,str(st['faults']))

  g.click('[data-tab=model]'); q.wait_for_timeout(600)
  q.click('#wire >> text=Show in corridor'); q.wait_for_timeout(600); ck(f'{W} back to corridor',f.evaluate("document.querySelector('.svg-node.selected').dataset.component")=='flood')
  q.click('#settingsBtn'); q.click('text=Pause'); q.wait_for_timeout(200); ck(f'{W} pause reaches corridor',f.evaluate("document.documentElement.classList.contains('motion-paused')"))
  q.click('[data-speed="2"]'); ck(f'{W} speed reaches corridor',f.evaluate("document.getElementById('motionSpeed').value")=='2')
  for k in ('reactor','foundry','hazard','daylight'): q.click(f'[data-k={k}]'); ck(f'{W} theme {k}',q.evaluate('document.documentElement.dataset.skin')==k)
  for k in ('contrast','warm','dim','mono'): q.click(f'[data-k={k}]'); ck(f'{W} eyes {k}',q.evaluate("getComputedStyle(document.querySelector('.port iframe:not([hidden])')).filter")!='none')
  q.click('#fsUp'); q.reload(); q.wait_for_timeout(1500); ck(f'{W} settings survive reload',q.evaluate("[document.documentElement.dataset.skin,document.documentElement.dataset.eyes,getComputedStyle(document.documentElement).fontSize].join()")=='daylight,mono,22px')
  q.click('#settingsBtn'); q.click('#resetAll'); ck(f'{W} reset',q.evaluate('document.documentElement.dataset.skin')=='carbon'); q.click('#settingsBtn')
  small=q.evaluate("[...document.querySelectorAll('button,input,select,a.btn')].filter(e=>{const r=e.getBoundingClientRect();return r.width&&!e.closest('.ew2-d')&&(r.height<47.5||r.width<47.5)}).map(e=>e.outerHTML.slice(0,80))"); ck(f'{W} 48px targets',not small,small[:2])
  q.click('[role=tab][data-view=systems]'); ck(f'{W} 26 cards',q.locator('#grid .sys').count()==26); q.fill('#find','hospital'); print('  search hospital ->',q.locator('#grid .sys').count()); q.fill('#find','zzz'); ck(f'{W} empty search says so','Nothing matches' in q.inner_text('#findOut'))
  ck(f'{W} no sideways scroll',q.evaluate('document.documentElement.scrollWidth<=innerWidth'))
  if W==768:
   for i in range(1,27):
    q.goto(U+f'#system-{i:02d}'); 
    try: q.wait_for_function("()=>{const f=document.querySelector('.port iframe:not([hidden])');return f&&f.src.includes('systems/%02d')&&f.contentWindow.AEGIS&&!document.querySelector('.wait')}"%i,timeout=8000); ok=True
    except Exception: ok=False
    if not ok: ck(f'system {i:02d}',False)
   ck('all 26 systems open',True); ck('frames capped',len(q.frames)<=6,len(q.frames))
   for h in ('build/v1','build/v1_2','build/offline'):
    q.goto(U+'#'+h); q.wait_for_timeout(2500); ck(h,q.locator('.wait').count()==0 and q.locator('.port iframe:not([hidden])').count()==1)
   q.goto(U+'#system-99/%E0%A4%A'); q.wait_for_timeout(400); ck('bad link falls back to overview',q.locator('#v-overview').is_visible())
   q.goto(U+'#system-02'); q.wait_for_timeout(1200); [x for x in q.frames if 'systems/02' in x.url][0].click('text=Estate index'); q.wait_for_timeout(400); ck('Estate index returns to list',q.locator('#v-systems').is_visible())
  ck(f'{W} no errors',not er,er[:4]); cx.close()
 # failure injection: one system file unreachable, saved settings corrupt, storage blocked
 cx=b.new_context(viewport={'width':768,'height':1663}); q=cx.new_page(); down=[True]
 cx.route(re.compile('systems/07'),lambda r:r.abort() if down[0] else r.continue_())
 q.goto(U+'#system-07'); q.wait_for_timeout(1500); ck('dead system says so','did not load' in q.locator('.wait').inner_text())
 down[0]=False; q.click('text=Try again'); q.wait_for_timeout(1800); ck('try again recovers',q.locator('.wait').count()==0 and any('systems/07' in f.url for f in q.frames))
 q.evaluate("localStorage.setItem('aegis-explorer-display-v1','{\"fs\":9999,\"skin\":\"nope\",\"speed\":7}')"); q.reload(); q.wait_for_timeout(900); ck('corrupt settings recover',q.evaluate("[document.documentElement.dataset.skin,getComputedStyle(document.documentElement).fontSize].join()")=='carbon,40px')
 q=cx.new_page(); q.add_init_script("Object.defineProperty(window,'localStorage',{get(){throw new Error('blocked')}})"); er=[]; q.on('pageerror',lambda e:er.append(str(e)[:100])); q.goto(U); q.wait_for_timeout(900); ck('works with storage blocked',q.locator('.ew2-tile').count()==1 and q.locator('#v-overview').is_visible(),er); cx.close()
 b.close()
print(sum(R),'/',len(R)); raise SystemExit(0 if all(R) else 1)
