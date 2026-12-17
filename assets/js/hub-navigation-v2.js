(()=>{try{
const ROOT='/EARLYWINE-PRESIDENTIAL-BLUEPRINT/';
if(document.querySelector('[data-ew-hub-v2]'))return;
document.querySelectorAll('.ew-hb,.ew-hb-dim,.ew-hb-menu').forEach(x=>x.remove());
const $=s=>document.querySelector(s),cssv=(...n)=>{const c=getComputedStyle(document.documentElement);for(const k of n){const v=c.getPropertyValue(k).trim();if(v)return v}return''};
function palette(){let a=cssv('--forge','--gold','--accent','--cyan','--green','--blue')||'#ff5e00',g=cssv('--glass','--cyan','--blue','--green')||a,q=location.pathname.toLowerCase();if(q.includes('white-papers')){a='#b7863d';g='#d6ad63'}if(q.includes('rights-build')||q.includes('voting-rights')){a='#53b9ff';g='#39d0ff'}if(q.includes('address-build')){a=cssv('--gold')||'#f3ad45';g=cssv('--cyan','--blue')||'#63d6e6'}for(const [k,v] of Object.entries({accent:a,glass:g,panel:'#111716',panel2:'#16201e',ink:'#edf8f2',dim:'#96aaa3',line:'#283b36',green:'#a4f15b'}))document.documentElement.style.setProperty('--ew-'+k,v)}
palette();
const style=document.createElement('style');style.dataset.ewHubV2='true';style.textContent=[
'[data-nav-toggle],[data-nav-drawer],#menuToggle,#siteDrawer,.nav-toggle,.ew-hb,.ew-hb-dim,.ew-hb-menu{display:none!important}',
'html[data-ew-hub-v2=native][data-ew-room=day] .bar{background:rgba(242,239,230,.94)!important}html[data-ew-hub-v2=native][data-ew-room=day] .item[aria-current=page]{background:var(--panel2)!important}button.ew2-i{width:100%;text-align:left;font:inherit;cursor:pointer}',
'html[data-ew-navtile]{--ew-tile:calc(60px + env(safe-area-inset-top,0px));box-sizing:border-box;padding-top:var(--ew-tile)!important;scroll-padding-top:calc(var(--ew-tile) + 8px)}',
'.ew2-tile{position:fixed;inset:0 0 auto 0;z-index:2147483646;box-sizing:border-box;height:var(--ew-tile,60px);padding:env(safe-area-inset-top,0px) max(8px,env(safe-area-inset-right)) 0 max(8px,env(safe-area-inset-left));display:flex;align-items:center;gap:12px;background:var(--ew-panel);color:var(--ew-ink);border-bottom:2px solid var(--ew-accent);box-shadow:0 6px 20px #0006;font-family:Inter,system-ui,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;text-align:left}.ew2-tile *{box-sizing:border-box}',
'.ew2-where{flex:1 1 auto;min-width:0;line-height:1.2}.ew2-where b{display:block;font:800 11px ui-monospace,SFMono-Regular,Consolas,monospace;letter-spacing:.14em;color:var(--ew-accent);white-space:nowrap}.ew2-where span{display:block;margin-top:2px;font-size:16px;font-weight:700;color:var(--ew-ink);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
'.ew2-jump{display:none;flex:none;gap:6px}.ew2-jump button,.ew2-home{min-height:48px;min-width:48px;padding:0 12px;border:1px solid var(--ew-line);border-radius:10px;background:var(--ew-panel2);color:var(--ew-ink);font:800 12px ui-monospace,SFMono-Regular,Consolas,monospace;letter-spacing:.06em;cursor:pointer;display:grid;place-items:center;text-decoration:none;margin:0}.ew2-jump button[aria-expanded=true]{border-color:var(--ew-accent);color:var(--ew-accent)}.ew2-jump button[aria-current=true]{border-bottom:3px solid var(--ew-accent)}.ew2-jump button:focus-visible,.ew2-home:focus-visible{outline:2px solid var(--ew-glass);outline-offset:2px}.ew2-home{flex:none}@media(min-width:700px){.ew2-jump{display:flex}}@media(max-width:860px){.ew2-jump button,.ew2-home{padding:0 8px;letter-spacing:0}}',
'@media print{.ew2-tile,.ew2-d,.ew2-s{display:none!important}html[data-ew-navtile]{padding-top:0!important}}',
'.ew2-b{position:relative;flex:none;width:48px;height:48px;margin:0;padding:0;border:1px solid var(--ew-line);border-radius:10px;background:var(--ew-panel2);color:var(--ew-ink);display:grid;place-items:center;cursor:pointer}.ew2-b i,.ew2-b i:before,.ew2-b i:after{display:block;width:18px;height:2px;background:var(--ew-ink);border-radius:2px;content:"";position:relative;transition:transform .2s,opacity .2s}.ew2-b i:before{position:absolute;top:-6px}.ew2-b i:after{position:absolute;top:6px}.ew2-open .ew2-b i{background:transparent}.ew2-open .ew2-b i:before{transform:translateY(6px) rotate(45deg);background:var(--ew-accent)}.ew2-open .ew2-b i:after{transform:translateY(-6px) rotate(-45deg);background:var(--ew-accent)}',
'.ew2-s{position:fixed;inset:0;z-index:2147483643;background:rgba(0,0,0,.6);opacity:0;pointer-events:none;transition:opacity .2s}.ew2-s[data-open=true]{opacity:1;pointer-events:auto}.ew2-d{position:fixed;z-index:2147483645;top:var(--ew-tile,60px);bottom:0;left:0;width:min(88vw,380px);padding:14px 14px calc(env(safe-area-inset-bottom,0px) + 14px);background:var(--ew-panel);border-right:1px solid var(--ew-line);color:var(--ew-ink);transform:translateX(-102%);transition:transform .22s ease;display:flex;flex-direction:column;overflow:auto;visibility:hidden;font-family:Inter,system-ui,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif}.ew2-d[data-open=true]{transform:none;visibility:visible}',
'.ew2-h{padding:6px 4px 14px;border-bottom:1px solid var(--ew-line);margin-bottom:10px}.ew2-h b{font:900 12px ui-monospace,SFMono-Regular,Consolas,monospace;letter-spacing:.16em;color:var(--ew-accent)}.ew2-h p{margin:6px 0 0;font-size:12px;color:var(--ew-dim);line-height:1.4}.ew2-tabs{display:flex;gap:6px;overflow:auto;padding:2px 0 10px;scrollbar-width:none}.ew2-tabs::-webkit-scrollbar{display:none}.ew2-tab{flex:0 0 auto;min-height:32px;padding:0 10px;border:1px solid var(--ew-line);border-radius:8px;background:#0d1211;color:var(--ew-dim);font:800 9px ui-monospace,SFMono-Regular,Consolas,monospace;letter-spacing:.08em;cursor:pointer}.ew2-tab[aria-selected=true]{border-color:var(--ew-accent);color:var(--ew-ink);background:color-mix(in srgb,var(--ew-accent) 13%,#111716)}.ew2-panel[hidden]{display:none!important}.ew2-g{font:800 10px ui-monospace,SFMono-Regular,Consolas,monospace;letter-spacing:.18em;color:var(--ew-dim);margin:10px 4px 6px}.ew2-i{display:grid;grid-template-columns:30px 1fr auto;gap:10px;align-items:start;width:100%;text-align:left;padding:12px 10px;margin:0 0 6px;border:1px solid var(--ew-line);border-radius:12px;background:var(--ew-panel2);color:var(--ew-ink);text-decoration:none;font:inherit;cursor:pointer}.ew2-i:hover,.ew2-i:focus-visible{border-color:var(--ew-glass);outline:none}.ew2-i[aria-current=page]{border-color:var(--ew-accent);background:color-mix(in srgb,var(--ew-accent) 11%,#111716)}.ew2-n{font:800 12px ui-monospace,SFMono-Regular,Consolas,monospace;color:var(--ew-accent);padding-top:2px}.ew2-t{font-weight:600;font-size:15px}.ew2-x{display:block;margin-top:3px;font-size:12px;line-height:1.35;color:var(--ew-dim)}.ew2-k{font:800 10px ui-monospace,SFMono-Regular,Consolas,monospace;color:var(--ew-green);border:1px solid #2c4a2a;border-radius:6px;padding:2px 6px;white-space:nowrap}',
'html.ew2-open{overflow:hidden!important}',
'html[data-ew-room=day]{--ew-panel:#fbf8f0!important;--ew-panel2:#eee8dd!important;--ew-ink:#17221e!important;--ew-dim:#424e48!important;--ew-accent:#694113!important;--ew-glass:#125a70!important;--ew-green:#22572d!important;--ew-line:#79867d!important}html[data-ew-room=day] :is(.ew2-tab,.ew2-v,.ew2-i[aria-current=page],.ew2-v button[aria-pressed=true]){background:var(--ew-panel2)}.ew2-d,.ew2-i{box-sizing:border-box}.ew2-tab,.ew2-v button{min-height:40px}.ew2-b:focus-visible,.ew2-tab:focus-visible{outline:2px solid var(--ew-glass);outline-offset:2px}',
'@media(prefers-reduced-motion:reduce){.ew2-d,.ew2-s{transition:none!important}}'
].join('');document.head.appendChild(style);
const native=$('#drawer'),nativeBurger=$('#burger');
let hubParent=false;try{const pd=window.parent!==window&&window.parent.document;hubParent=!!(pd&&pd.querySelector('#drawer.drawer')&&pd.querySelector('#burger'))}catch(e){}
if(hubParent){document.documentElement.dataset.ewHubV2='framed';return}
document.body.classList.remove('nav-open');

const R=[
['CORE','HOME','Candidate Home','The Weld campaign front door.','index.html','HTML'],
['CORE','HOME','Blueprint','Policy architecture and mechanisms.','blueprint-build/blueprint-preview.html','APP'],
['CORE','HOME','Explorers','Research and exploration surfaces.','explorers-build/explorers-preview.html','APP'],
['POLICY','POLICY','White Papers','Standalone reading room.','white-papers-build/white-papers-reading-room.html','LIVE'],
['POLICY','POLICY','Know Your Rights','Official-source civic verification.','rights-build/know-your-rights.html','LIVE'],
['POLICY','POLICY','Presidential Address','The Architecture of Survival.','address-build/address-preview.html','LIVE'],
['RESEARCH','RESEARCH','Gate Closing','Participation audit and research ledger.','gate-closing-build/gate-closing-preview.html','LIVE'],
['RESEARCH','RESEARCH','Perfect Storm','Research corpus and reading-room branch.','perfect-storm-build/','LIVE'],
['RESEARCH','RESEARCH','Live Ticker / Data Gates','Current ticker surface.','ticker-build/ticker-preview.html','LIVE'],
['RESEARCH','RESEARCH','Receipts / Source Integrity','Provenance and corrections.','source-integrity-build/source-integrity-preview.html','LIVE'],
['CORE','HOME','Lokivelli Hub','Open the Forge with its framed page navigation.','lokivelli-hub/index.html','LIVE'],
['SYSTEMS','SYSTEMS','AEGIS Explorer','Corridor explorer and all 26 engineering systems, wired together.','aegis-explorer/index.html','LIVE'],
['SYSTEMS','SYSTEMS','Pain Point Resolver','Forum and resolver surface.','ppr-build/ppr-forum.html','LIVE'],
['RESEARCH','RESEARCH','Labs / Physics','Staged experimental systems.','','EXPERIMENTAL'],
['CORE','HOME','Tracks / Media','Additional music and media surfaces.','','QUEUED'],
['CORE','HOME','Participate','Public links and challenge routes.','index.html#participate','OPEN'],
['SYSTEMS','SYSTEMS','Prior Site Builds','Preserved earlier builds.','prior-sites/index.html','ARCHIVE'],
['FORGE','HOME','Signal Control','Forge front door: releases, manifesto, network links.','lokivelli-hub/pages/signal-control.html','HTML'],
['FORGE','HOME','Public Signal Cross-Seed','Self-contained public cross-seed build (R3-1).','lokivelli-hub/pages/public-signal.html','HTML'],
['FORGE','SYSTEMS','Warning Hub','Warning system, field manual, explorers, favorites.','lokivelli-hub/pages/warning-hub.html','APP'],
['FORGE','SYSTEMS','Industrial Dossiers','Warning plate, five dossier files, NDA clauses.','lokivelli-hub/pages/dossiers.html','APP'],
['FORGE','SYSTEMS','Containment Gate','Public containment tab. Open access; local Termux auth is demonstration-only.','lokivelli-hub/pages/containment-gate.html','APP'],
['FORGE','SYSTEMS','Grok Build Piles','Recovered handoff preserved; complete Grok build piles still pending finalization.','lokivelli-hub/pages/grok-build-piles.html','LIVE'],
['FORGE','VOICE','Smartass Mouth','Reply-voice guide with tagged examples.','lokivelli-hub/pages/smartass-mouth.html','APP']
];
const norm=x=>x===''||x.endsWith('/')?x+'index.html':x;
const clean=norm(location.pathname.replace(/^\/+EARLYWINE-PRESIDENTIAL-BLUEPRINT\//,'').replace(/^\//,''));
const TABS=['CORE','POLICY','RESEARCH','SYSTEMS','FORGE'];
const current=R.find(r=>clean===norm(r[4])||(r[4].endsWith('/')&&clean.startsWith(r[4])));
const initialTab=native?'FORGE':(current?current[0]:'CORE');

const PM=[['perfect-storm-build/','header button.lg\\:hidden[aria-expanded]','Page sections','This page’s own section menu.']].find(m=>clean.startsWith(m[0]));
if(PM){const ps=document.createElement('style');ps.dataset.ewPageMenuStyle='true';ps.textContent=PM[1]+'{display:none!important}@media(min-width:1024px){[data-ew-page-menu],[data-ew-page-menu-g]{display:none!important}}';document.head.appendChild(ps)}

function routeCard(r,index){
  if (!r[4]) return '<div class="ew2-i" aria-disabled="true"><span class="ew2-n">—</span><span class="ew2-t">'+r[2]+'</span><span class="ew2-k">'+r[5]+'</span></div>';
  const active=clean===norm(r[4])||(r[4].endsWith('/')&&clean.startsWith(r[4]));
  return '<a class="ew2-i" href="'+ROOT+r[4]+'"'+(active?' aria-current="page"':'')+'><span class="ew2-n">'+String(index).padStart(2,'0')+'</span><span><span class="ew2-t">'+r[2]+'</span><span class="ew2-x">'+r[3]+'</span></span><span class="ew2-k">'+r[5]+'</span></a>';
}
let h='<div class="ew2-h"><b>⌁ THE HUB</b><p>Every page keeps its own code and styles. Pick a tab, then pick a surface.</p></div>';
h+='<div class="ew2-tabs" role="tablist" aria-label="Hub sections">'+TABS.map(t=>'<button type="button" class="ew2-tab" role="tab" data-ew-tab="'+t+'" aria-selected="'+(t===initialTab)+'">'+t+'</button>').join('')+'</div>';
for(const tab of TABS){
  const rows=R.filter(r=>r[0]===tab);
  h+='<section class="ew2-panel" data-ew-panel="'+tab+'" role="tabpanel"'+(tab===initialTab?'':' hidden')+'>';
  let subgroup='',i=0;
  if(PM&&tab==='RESEARCH')h+='<div class="ew2-g" data-ew-page-menu-g>THIS PAGE</div><button type="button" class="ew2-i" data-ew-page-menu><span class="ew2-n">▸</span><span><span class="ew2-t">'+PM[2]+'</span><span class="ew2-x">'+PM[3]+'</span></span><span class="ew2-k">PAGE</span></button>';
  for(const r of rows){
    if(tab==='FORGE'&&r[1]!==subgroup){subgroup=r[1];h+='<div class="ew2-g">'+subgroup+'</div>'}
    i++;h+=routeCard(r,i);
  }
  h+='</section>';
}
h+='<div data-ew-access></div>'+'<div class="ew2-f"><a href="https://github.com/lokivelli316" target="_blank" rel="noopener">GitHub ↗</a> · <a href="https://x.com/Lokivelli316" target="_blank" rel="noopener">X ↗</a> · <a href="https://lokivelli316.github.io/" target="_blank" rel="noopener">Site ↗</a></div>';

function wireTabs(root){
  const tabs=[...root.querySelectorAll('[data-ew-tab]')],panels=[...root.querySelectorAll('[data-ew-panel]')];
  const select=name=>{tabs.forEach(t=>t.setAttribute('aria-selected',String(t.dataset.ewTab===name)));panels.forEach(p=>p.hidden=p.dataset.ewPanel!==name)};
  tabs.forEach(t=>t.onclick=()=>select(t.dataset.ewTab));
  select(initialTab);
  return select;
}

if(native&&nativeBurger&&native.classList.contains('drawer')){
  native.innerHTML=h;
  const frame=document.getElementById('frame');
  const forgeLinks=Array.from(native.querySelectorAll('[data-ew-panel="FORGE"] a'));
  function markFrame() {
    for (const link of forgeLinks) {
      if (link.href===frame.src) link.setAttribute('aria-current','page');
      else link.removeAttribute('aria-current');
    }
  }
  if(frame) {
    frame.addEventListener('load',markFrame);
    markFrame();
    for(const link of forgeLinks) link.addEventListener('click',event=>{
      if(event.ctrlKey||event.metaKey||event.shiftKey||event.altKey)return;
      event.preventDefault();
      const id=new URL(link.href).pathname.split('/').pop().replace(/\.html$/,'');
      window.go(id);
      window.closeMenu();
      markFrame();
    });
  }
  wireTabs(native);window.EarlywineReader.mount(native.querySelector('[data-ew-access]'));
  document.documentElement.dataset.ewHubV2='native';
  return;
}

const shell=document.createElement('div');shell.dataset.ewHubV2='true';const scrim=document.createElement('div');scrim.className='ew2-s';scrim.dataset.open='false';const drawer=document.createElement('nav');drawer.className='ew2-d';drawer.id='ew-site-navigation';drawer.dataset.open='false';drawer.setAttribute('aria-label','Universal site navigation');drawer.innerHTML=h;const b=document.createElement('button');b.className='ew2-b';b.type='button';b.setAttribute('aria-controls',drawer.id);b.setAttribute('aria-label','Open site navigation');b.setAttribute('aria-expanded','false');b.innerHTML='<i aria-hidden="true"></i>';
const tile=document.createElement('header');tile.className='ew2-tile';tile.dataset.ewNavtile='true';tile.setAttribute('aria-label','Site navigation');
const where=document.createElement('div');where.className='ew2-where';const eyebrow=document.createElement('b'),place=document.createElement('span');eyebrow.textContent=current?current[0]:'EARLYWINE';place.textContent=current?current[2]:(document.title.split(/\s[|·—–]\s/)[0]||'This page');where.append(eyebrow,place);
const jump=document.createElement('div');jump.className='ew2-jump';jump.setAttribute('role','group');jump.setAttribute('aria-label','Open a site section');for(const t of TABS){const x=document.createElement('button');x.type='button';x.textContent=t;x.dataset.ewJump=t;x.setAttribute('aria-controls',drawer.id);x.setAttribute('aria-expanded','false');if(current&&current[0]===t)x.setAttribute('aria-current','true');jump.append(x)}
const home=document.createElement('a');home.className='ew2-home';home.href=ROOT+'index.html';home.textContent='HOME';home.setAttribute('aria-label','Candidate Home');
tile.append(b,where,jump,home);shell.append(scrim,drawer,tile);document.body.appendChild(shell);['[data-nav-toggle]','[data-nav-drawer]','#menuToggle','#siteDrawer','.nav-toggle','.ew-hb,.ew-hb-dim,.ew-hb-menu'].forEach(s=>document.querySelectorAll(s).forEach(x=>{if(!shell.contains(x))x.remove()}));const pick=wireTabs(drawer);window.EarlywineReader.mount(drawer.querySelector('[data-ew-access]'));
/* The tile owns its own lane: the page starts below it, and anything a page pins to the
   top of the screen (sticky bars, full-screen overlays) is pinned below it instead.
   Nothing is measured against page content, so the menu button never moves. */
const pad=parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop)||0;
document.documentElement.dataset.ewNavtile='true';
if(pad)document.documentElement.style.scrollPaddingTop='calc(var(--ew-tile) + '+pad+'px)';
const tileH=()=>tile.offsetHeight||60,seated=new Map();
const ownScroller=el=>{for(let p=el.parentElement;p&&p!==document.body&&p!==document.documentElement;p=p.parentElement){if(/auto|scroll|hidden/.test(getComputedStyle(p).overflowY))return true}return false};
function seat(el){
  if(!(el instanceof HTMLElement)||seated.has(el)||shell.contains(el))return;
  const cs=getComputedStyle(el);if(cs.position!=='fixed'&&cs.position!=='sticky')return;
  const own=el.computedStyleMap?String(el.computedStyleMap().get('top')):cs.top;if(own==='auto'||own.includes('%'))return;
  const top=parseFloat(cs.top);if(!(top>=0&&top<tileH()))return;
  if(cs.position==='sticky'&&ownScroller(el))return;
  if(cs.position==='fixed'&&(el.offsetParent||(cs.pointerEvents==='none'&&!(parseInt(cs.zIndex)>0))))return;
  seated.set(el,[el.style.getPropertyValue('top'),el.style.getPropertyPriority('top')]);
  el.style.setProperty('top','calc('+top+'px + var(--ew-tile))','important');
}
const seatAll=n=>{seat(n);if(n.querySelectorAll)n.querySelectorAll('*').forEach(seat)};
const reseat=()=>{seated.forEach((v,el)=>{if(v[0])el.style.setProperty('top',v[0],v[1]);else el.style.removeProperty('top')});seated.clear();seatAll(document.body)};
seatAll(document.body);addEventListener('load',()=>seatAll(document.body),{once:true});
let queued=new Set(),width=innerWidth;const flush=()=>{const q=queued;queued=new Set();q.forEach(n=>{if(n.isConnected)seatAll(n)})};
new MutationObserver(ms=>{const idle=!queued.size;for(const m of ms){if(m.type==='attributes'){if(m.target!==document.body&&m.target!==document.documentElement&&!seated.has(m.target))queued.add(m.target)}else m.addedNodes.forEach(n=>{if(n.nodeType===1)queued.add(n)})}if(idle&&queued.size)requestAnimationFrame(flush)}).observe(document.body,{subtree:true,childList:true,attributes:true,attributeFilter:['class']});
addEventListener('resize',()=>{if(innerWidth===width)return;width=innerWidth;requestAnimationFrame(reseat)});
let last=null;const set=o=>{if(o)last=document.activeElement;drawer.dataset.open=scrim.dataset.open=String(o);b.setAttribute('aria-expanded',String(o));if(!o)jump.querySelectorAll('button').forEach(x=>x.setAttribute('aria-expanded','false'));b.setAttribute('aria-label',o?'Close site navigation':'Open site navigation');document.documentElement.classList.toggle('ew2-open',o);if(o){const live=drawer.querySelector('.ew2-panel:not([hidden])')||drawer,a=live.querySelector('[aria-current=page]')||live.querySelector('.ew2-i');if(a)setTimeout(()=>a.focus(),30)}else if(last&&last.focus)last.focus()};b.onclick=()=>{const o=drawer.dataset.open!=='true';if(o)pick(initialTab);set(o)};jump.onclick=e=>{const x=e.target.closest('[data-ew-jump]');if(!x)return;if(x.getAttribute('aria-expanded')==='true'){set(false);return}pick(x.dataset.ewJump);jump.querySelectorAll('button').forEach(y=>y.setAttribute('aria-expanded',String(y===x)));drawer.scrollTop=0;if(drawer.dataset.open!=='true')set(true)};scrim.onclick=()=>set(false);drawer.onclick=e=>{if(e.target.closest('a'))set(false)};document.addEventListener('keydown',e=>{if(e.key==='Escape'&&drawer.dataset.open==='true')set(false)});
if(PM){const pt=()=>document.querySelector(PM[1]),pm=drawer.querySelector('[data-ew-page-menu]');if(pm)pm.onclick=()=>{set(false);setTimeout(()=>{const t=pt();if(t)t.click()},60)};document.addEventListener('keydown',e=>{const t=pt();if(e.key==='Escape'&&drawer.dataset.open!=='true'&&t&&t.getAttribute('aria-expanded')==='true')t.click()})}
}catch(e){
  console.error('[EARLYWINE NAV] fatal:',e);
  if(!document.querySelector('[data-ew-nav-failsafe]')){
    const fb=document.createElement('button');
    fb.type='button';fb.dataset.ewNavFailsafe='true';fb.textContent='☰';
    fb.setAttribute('aria-label','Navigation failed to initialize');
    fb.style.cssText='position:fixed;left:10px;top:10px;z-index:2147483647;width:42px;height:42px;border:1px solid #ff5e00;border-radius:10px;background:#111716;color:#fff;font-size:22px';
    fb.onclick=()=>alert('Navigation runtime error: '+(e&&e.message?e.message:String(e)));
    document.body.appendChild(fb);
  }
}})();