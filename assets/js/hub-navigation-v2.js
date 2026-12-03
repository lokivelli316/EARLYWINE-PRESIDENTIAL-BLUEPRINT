(()=>{try{
const ROOT='/EARLYWINE-PRESIDENTIAL-BLUEPRINT/',ROOM='earlywine.access.room',VISION='earlywine.access.vision';
if(document.querySelector('[data-ew-hub-v2]'))return;
document.querySelectorAll('.ew-hb,.ew-hb-dim,.ew-hb-menu').forEach(x=>x.remove());
const $=s=>document.querySelector(s),cssv=(...n)=>{const c=getComputedStyle(document.documentElement);for(const k of n){const v=c.getPropertyValue(k).trim();if(v)return v}return''};
function palette(){let a=cssv('--forge','--gold','--accent','--cyan','--green','--blue')||'#ff5e00',g=cssv('--glass','--cyan','--blue','--green')||a,q=location.pathname.toLowerCase();if(q.includes('white-papers')){a='#b7863d';g='#d6ad63'}if(q.includes('rights-build')||q.includes('voting-rights')){a='#53b9ff';g='#39d0ff'}if(q.includes('address-build')){a=cssv('--gold')||'#f3ad45';g=cssv('--cyan','--blue')||'#63d6e6'}for(const [k,v] of Object.entries({accent:a,glass:g,panel:'#111716',panel2:'#16201e',ink:'#edf8f2',dim:'#96aaa3',line:'#283b36',green:'#a4f15b'}))document.documentElement.style.setProperty('--ew-'+k,v)}
function apply(r,v){r=r==='day'?'day':'archive';v=['std','protan','deutan','tritan','mono'].includes(v)?v:'std';document.documentElement.dataset.ewRoom=r;document.documentElement.dataset.ewVision=v;try{localStorage.setItem(ROOM,r);localStorage.setItem(VISION,v)}catch(e){}}
let room='archive',vision='std';try{room=localStorage.getItem(ROOM)||room;vision=localStorage.getItem(VISION)||vision}catch(e){}apply(room,vision);palette();
const style=document.createElement('style');style.dataset.ewHubV2='true';style.textContent=[
'[data-nav-toggle],[data-nav-drawer],#menuToggle,#siteDrawer,.nav-toggle,.ew-hb,.ew-hb-dim,.ew-hb-menu{display:none!important}',
'html[data-ew-hub-v2=native][data-ew-room=day] .bar{background:rgba(242,239,230,.94)!important}html[data-ew-hub-v2=native][data-ew-room=day] .item[aria-current=page]{background:var(--panel2)!important}button.ew2-i{width:100%;text-align:left;font:inherit;cursor:pointer}',
'.ew2-b{position:fixed;left:max(10px,env(safe-area-inset-left));top:max(10px,env(safe-area-inset-top));z-index:2147483646;width:48px;height:48px;border:1px solid var(--ew-line);border-radius:10px;background:var(--ew-panel);color:var(--ew-ink);display:grid;place-items:center;cursor:pointer;box-shadow:0 8px 28px #0008}.ew2-b i,.ew2-b i:before,.ew2-b i:after{display:block;width:18px;height:2px;background:var(--ew-ink);border-radius:2px;content:"";position:relative;transition:transform .2s,opacity .2s}.ew2-b i:before{position:absolute;top:-6px}.ew2-b i:after{position:absolute;top:6px}.ew2-open .ew2-b i{background:transparent}.ew2-open .ew2-b i:before{transform:translateY(6px) rotate(45deg);background:var(--ew-accent)}.ew2-open .ew2-b i:after{transform:translateY(-6px) rotate(-45deg);background:var(--ew-accent)}',
'.ew2-s{position:fixed;inset:0;z-index:2147483643;background:rgba(0,0,0,.6);opacity:0;pointer-events:none;transition:opacity .2s}.ew2-s[data-open=true]{opacity:1;pointer-events:auto}.ew2-d{position:fixed;z-index:2147483645;top:calc(62px + env(safe-area-inset-top,0px));bottom:0;left:0;width:min(88vw,380px);padding:14px 14px calc(env(safe-area-inset-bottom,0px) + 14px);background:var(--ew-panel);border-right:1px solid var(--ew-line);color:var(--ew-ink);transform:translateX(-102%);transition:transform .22s ease;display:flex;flex-direction:column;overflow:auto;visibility:hidden;font-family:Inter,system-ui,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif}.ew2-d[data-open=true]{transform:none;visibility:visible}',
'.ew2-h{padding:6px 4px 14px;border-bottom:1px solid var(--ew-line);margin-bottom:10px}.ew2-h b{font:900 12px ui-monospace,SFMono-Regular,Consolas,monospace;letter-spacing:.16em;color:var(--ew-accent)}.ew2-h p{margin:6px 0 0;font-size:12px;color:var(--ew-dim);line-height:1.4}.ew2-tabs{display:flex;gap:6px;overflow:auto;padding:2px 0 10px;scrollbar-width:none}.ew2-tabs::-webkit-scrollbar{display:none}.ew2-tab{flex:0 0 auto;min-height:32px;padding:0 10px;border:1px solid var(--ew-line);border-radius:8px;background:#0d1211;color:var(--ew-dim);font:800 9px ui-monospace,SFMono-Regular,Consolas,monospace;letter-spacing:.08em;cursor:pointer}.ew2-tab[aria-selected=true]{border-color:var(--ew-accent);color:var(--ew-ink);background:color-mix(in srgb,var(--ew-accent) 13%,#111716)}.ew2-panel[hidden]{display:none!important}.ew2-g{font:800 10px ui-monospace,SFMono-Regular,Consolas,monospace;letter-spacing:.18em;color:var(--ew-dim);margin:10px 4px 6px}.ew2-i{display:grid;grid-template-columns:30px 1fr auto;gap:10px;align-items:start;width:100%;text-align:left;padding:12px 10px;margin:0 0 6px;border:1px solid var(--ew-line);border-radius:12px;background:var(--ew-panel2);color:var(--ew-ink);text-decoration:none;font:inherit;cursor:pointer}.ew2-i:hover,.ew2-i:focus-visible{border-color:var(--ew-glass);outline:none}.ew2-i[aria-current=page]{border-color:var(--ew-accent);background:color-mix(in srgb,var(--ew-accent) 11%,#111716)}.ew2-n{font:800 12px ui-monospace,SFMono-Regular,Consolas,monospace;color:var(--ew-accent);padding-top:2px}.ew2-t{font-weight:600;font-size:15px}.ew2-x{display:block;margin-top:3px;font-size:12px;line-height:1.35;color:var(--ew-dim)}.ew2-k{font:800 10px ui-monospace,SFMono-Regular,Consolas,monospace;color:var(--ew-green);border:1px solid #2c4a2a;border-radius:6px;padding:2px 6px;white-space:nowrap}',
'.ew2-a{margin-top:auto;padding:12px 4px 0;border-top:1px solid var(--ew-line);display:grid;grid-template-columns:104px minmax(0,1fr);gap:12px;align-items:end}.ew2-room,.ew2-mode{min-width:0}.ew2-a b,.ew2-al{display:block;font:800 8px ui-monospace,SFMono-Regular,Consolas,monospace;letter-spacing:.16em;color:var(--ew-dim);white-space:nowrap}.ew2-r{position:relative;width:58px;height:30px;margin-top:8px;border:1px solid var(--ew-line);border-radius:999px;background:#0b100f;box-shadow:inset 0 0 0 2px #0006;cursor:pointer}.ew2-r:before{content:"";position:absolute;width:22px;height:22px;left:3px;top:3px;border-radius:50%;background:#718078;transition:transform .18s,background .18s,box-shadow .18s}.ew2-r[aria-checked=true]{border-color:#28d686}.ew2-r[aria-checked=true]:before{transform:translateX(28px);background:#31e28f;box-shadow:0 0 10px #31e28f99}.ew2-a small{display:block;margin-top:5px;font:800 8px ui-monospace,SFMono-Regular,Consolas,monospace;color:var(--ew-dim);line-height:1.25}.ew2-al{margin-bottom:7px}.ew2-v{display:grid;grid-template-columns:repeat(5,1fr);gap:2px;padding:3px;border:1px solid var(--ew-line);border-radius:999px;background:#080c0b;box-shadow:inset 0 2px 7px #000}.ew2-v button{min-width:0;height:26px;padding:0 3px;border:0;border-radius:999px;background:transparent;color:var(--ew-dim);font:800 7px ui-monospace,SFMono-Regular,Consolas,monospace;cursor:pointer}.ew2-v button[aria-pressed=true]{background:#26302d;color:var(--ew-ink);box-shadow:inset 0 0 0 1px var(--ew-glass),0 0 8px color-mix(in srgb,var(--ew-glass) 25%,transparent)}.ew2-mode-state{text-transform:uppercase}.ew2-f{padding:10px 4px 0;color:var(--ew-dim);font:11px/1.6 ui-monospace,SFMono-Regular,Consolas,monospace}.ew2-f a{color:var(--ew-glass)}html.ew2-open{overflow:hidden!important}',
'html[data-ew-room=day]:not([data-ew-day=off]){color-scheme:light;--bg:#f2efe6!important;--bg2:#e8e3d8!important;--panel:#fbf8f0!important;--panel2:#eee8dd!important;--surface:#fbf8f0!important;--surface2:#eee8dd!important;--ink:#111417!important;--text:#111417!important;--soft:#34383b!important;--muted:#5c6266!important;--dim:#5c6266!important;--line:rgba(0,0,0,.18)!important}',
'html[data-ew-vision=protan]{--red:#f2c14e!important;--forge:#f2c14e!important;--green:#4aa4ff!important;--gold:#f2c14e!important;--glass:#4aa4ff!important}html[data-ew-vision=deutan]{--red:#f6b73c!important;--forge:#f6b73c!important;--green:#38bdf8!important;--gold:#f6b73c!important;--glass:#38bdf8!important}html[data-ew-vision=tritan]{--blue:#00c7a5!important;--cyan:#00c7a5!important;--green:#00c7a5!important;--forge:#ff7b43!important;--gold:#ffb14a!important;--glass:#00c7a5!important}html[data-ew-vision=mono]{--red:#d9dde1!important;--forge:#e7e7e7!important;--green:#c9cdd1!important;--gold:#e7e7e7!important;--glass:#b9bec4!important;--blue:#cfd4d8!important;--cyan:#cfd4d8!important}',
'html[data-ew-room=day]:not([data-ew-day=off])[data-ew-vision=mono]{--red:#3b3f43!important;--forge:#2e3236!important;--green:#4a4f54!important;--gold:#2e3236!important;--glass:#4a4f54!important;--blue:#3b3f43!important;--cyan:#3b3f43!important}',
'html[data-ew-room=day]{--ew-panel:#fbf8f0!important;--ew-panel2:#eee8dd!important;--ew-ink:#17221e!important;--ew-dim:#424e48!important;--ew-accent:#694113!important;--ew-glass:#125a70!important;--ew-green:#22572d!important;--ew-line:#79867d!important}html[data-ew-room=day] :is(.ew2-tab,.ew2-v,.ew2-i[aria-current=page],.ew2-v button[aria-pressed=true]){background:var(--ew-panel2)}.ew2-d,.ew2-i{box-sizing:border-box}.ew2-tab,.ew2-v button{min-height:40px}.ew2-room button:focus-visible,.ew2-v button:focus-visible,.ew2-b:focus-visible,.ew2-tab:focus-visible{outline:2px solid var(--ew-glass);outline-offset:2px}html.ew2-open .ew2-b{top:max(10px,env(safe-area-inset-top))!important}',
'@media(prefers-reduced-motion:reduce){.ew2-d,.ew2-s{transition:none!important}}'
].join('');document.head.appendChild(style);
function lowText(){const P=c=>{const m=c.match(/[\d.]+/g);return m?m.map(Number):null},L=([r,g,b])=>{const f=v=>{v/=255;return v<=.03928?v/12.92:((v+.055)/1.055)**2.4};return .2126*f(r)+.7152*f(g)+.0722*f(b)},bg=el=>{for(let e=el;e;e=e.parentElement){const cs=getComputedStyle(e);if(cs.backgroundImage&&cs.backgroundImage!=='none')return null;const c=P(cs.backgroundColor);if(c&&(c.length<4||c[3]>.6))return c}return[255,255,255]};let bad=0,tot=0;const w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);let n;while((n=w.nextNode())&&tot<400){if(n.textContent.trim().length<3)continue;const el=n.parentElement;if(!el||el.closest('[data-ew-hub-v2],script,style,noscript'))continue;const r=el.getBoundingClientRect();if(r.width<2||r.height<2||r.bottom<0||r.top>innerHeight*3)continue;const cs=getComputedStyle(el);if(cs.visibility==='hidden'||+cs.opacity<.3)continue;const f=P(cs.color),b=bg(el);if(!f||!b||(f.length>3&&f[3]<.3))continue;tot++;const x=L(f),y=L(b);if((Math.max(x,y)+.05)/(Math.min(x,y)+.05)<2.5)bad++}return[bad,tot]}
function dayGate(){try{const H=document.documentElement;if(H.dataset.ewRoom!=='day'||!document.body){delete H.dataset.ewDay;return}const t=document.createElement('style');t.textContent='*,*:before,*:after{transition:none!important}';document.head.appendChild(t);H.dataset.ewDay='off';const a=lowText();delete H.dataset.ewDay;const b=lowText();t.remove();if(b[0]>a[0])H.dataset.ewDay='off';document.querySelectorAll('[data-ew-day-note]').forEach(x=>x.textContent=H.dataset.ewDay==='off'?'DAY · THIS PAGE KEEPS ITS OWN LIGHT':'DAY / ARCHIVE')}catch(e){console.warn('[EARLYWINE NAV] dayGate skipped:',e);document.documentElement.dataset.ewDay='off'}}
try{dayGate()}catch(e){console.warn('[EARLYWINE NAV] initial dayGate skipped:',e)}palette();addEventListener('load',()=>{try{dayGate()}catch(e){console.warn('[EARLYWINE NAV] load dayGate skipped:',e)}palette()},{once:true});
function access(){const m=['std','protan','deutan','tritan','mono'],labels={std:'STANDARD',protan:'PROTAN',deutan:'DEUTAN',tritan:'TRITAN',mono:'MONO'},note=document.documentElement.dataset.ewDay==='off'&&room==='day'?'DAY · PAGE KEEPS OWN LIGHT':'DAY / ARCHIVE';return '<section class="ew2-a" data-ew-access><div class="ew2-room"><b>ROOM LIGHT</b><button class="ew2-r" type="button" role="switch" aria-label="Toggle room light" aria-checked="'+(room==='day')+'" data-ew-room></button><small data-ew-day-note>'+note+'</small></div><div class="ew2-mode"><div class="ew2-al">VISION MODE · COLORBLIND ACCESS</div><div class="ew2-v">'+m.map(x=>'<button type="button" data-ew-vision="'+x+'" aria-pressed="'+(vision===x)+'">'+x.toUpperCase()+'</button>').join('')+'</div><small class="ew2-mode-state">'+(labels[vision]||'STANDARD')+'</small></div></section>'}
function wireAccess(root){const rb=root.querySelector('[data-ew-room]');if(!rb)return;rb.onclick=()=>{room=document.documentElement.dataset.ewRoom==='day'?'archive':'day';apply(room,document.documentElement.dataset.ewVision);dayGate();sync();palette()};root.querySelectorAll('[data-ew-vision]').forEach(b=>b.onclick=()=>{vision=b.dataset.ewVision;apply(document.documentElement.dataset.ewRoom,vision);dayGate();sync();palette()})}
function sync(){const r=document.documentElement.dataset.ewRoom,v=document.documentElement.dataset.ewVision,labels={std:'STANDARD',protan:'PROTAN',deutan:'DEUTAN',tritan:'TRITAN',mono:'MONO'};room=r;vision=v;document.querySelectorAll('[data-ew-access]').forEach(s=>{const rb=s.querySelector('[data-ew-room]');if(rb)rb.setAttribute('aria-checked',String(r==='day'));s.querySelectorAll('[data-ew-vision]').forEach(x=>x.setAttribute('aria-pressed',String(x.dataset.ewVision===v)));const st=s.querySelector('.ew2-mode-state');if(st)st.textContent=labels[v]||'STANDARD';const note=s.querySelector('[data-ew-day-note]');if(note)note.textContent=document.documentElement.dataset.ewDay==='off'&&r==='day'?'DAY · PAGE KEEPS OWN LIGHT':'DAY / ARCHIVE'});palette()}
function reload(){let r='archive',v='std';try{r=localStorage.getItem(ROOM)||r;v=localStorage.getItem(VISION)||v}catch(e){}apply(r,v);dayGate();sync()}
addEventListener('storage',e=>{if(e.key===ROOM||e.key===VISION||e.key===null)reload()});addEventListener('pageshow',e=>{if(e.persisted)reload()});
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
['SYSTEMS','SYSTEMS','Pain Point Resolver','Forum and resolver surface.','ppr-build/ppr-forum.html','LIVE'],
['RESEARCH','RESEARCH','Labs / Physics','Staged experimental systems.','','EXPERIMENTAL'],
['CORE','HOME','Tracks / Media','Additional music and media surfaces.','','QUEUED'],
['CORE','HOME','Participate','Public links and challenge routes.','index.html#participate','OPEN'],
['SYSTEMS','SYSTEMS','Prior Site Builds','Preserved earlier builds.','prior-sites/index.html','ARCHIVE'],
['FORGE','HOME','Signal Control','Forge front door: releases, manifesto, network links.','lokivelli-hub/pages/signal-control.html','HTML'],
['FORGE','HOME','Public Signal Cross-Seed','Self-contained public cross-seed build (R3-1).','lokivelli-hub/pages/public-signal.html','HTML'],
['FORGE','SYSTEMS','Warning Hub','Warning system, field manual, explorers, favorites.','lokivelli-hub/pages/warning-hub.html','APP'],
['FORGE','SYSTEMS','Industrial Dossiers','Warning plate, five dossier files, NDA clauses.','lokivelli-hub/pages/dossiers.html','APP'],
['FORGE','SYSTEMS','Containment Gate','Termux key-gate demo. Preview only, no real auth.','lokivelli-hub/pages/containment-gate.html','APP'],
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
h+=access()+'<div class="ew2-f"><a href="https://github.com/lokivelli316" target="_blank" rel="noopener">GitHub ↗</a> · <a href="https://x.com/Lokivelli316" target="_blank" rel="noopener">X ↗</a> · <a href="https://lokivelli316.github.io/" target="_blank" rel="noopener">Site ↗</a></div>';

function wireTabs(root){
  const tabs=[...root.querySelectorAll('[data-ew-tab]')],panels=[...root.querySelectorAll('[data-ew-panel]')];
  const select=name=>{tabs.forEach(t=>t.setAttribute('aria-selected',String(t.dataset.ewTab===name)));panels.forEach(p=>p.hidden=p.dataset.ewPanel!==name)};
  tabs.forEach(t=>t.onclick=()=>select(t.dataset.ewTab));
  select(initialTab);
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
  wireTabs(native);wireAccess(native);sync();
  document.documentElement.dataset.ewHubV2='native';
  return;
}

const shell=document.createElement('div');shell.dataset.ewHubV2='true';const scrim=document.createElement('div');scrim.className='ew2-s';scrim.dataset.open='false';const drawer=document.createElement('nav');drawer.className='ew2-d';drawer.id='ew-site-navigation';drawer.dataset.open='false';drawer.setAttribute('aria-label','Universal site navigation');drawer.innerHTML=h;const b=document.createElement('button');b.className='ew2-b';b.type='button';b.setAttribute('aria-controls',drawer.id);b.setAttribute('aria-label','Open site navigation');b.setAttribute('aria-expanded','false');b.innerHTML='<i aria-hidden="true"></i>';shell.append(scrim,drawer,b);document.body.appendChild(shell);['[data-nav-toggle]','[data-nav-drawer]','#menuToggle','#siteDrawer','.nav-toggle','.ew-hb,.ew-hb-dim,.ew-hb-menu'].forEach(s=>document.querySelectorAll(s).forEach(x=>{if(!shell.contains(x))x.remove()}));wireTabs(drawer);wireAccess(drawer);sync();
const dockBurger=()=>{b.style.top='';const r=b.getBoundingClientRect(),base=r.top,step=Math.max(50,r.height+8),interactive=[...document.querySelectorAll('a,button,input,select,textarea,[role="button"],[role="tab"],[tabindex]')].filter(el=>!shell.contains(el)&&el!==b&&!el.hidden&&el.getAttribute('aria-hidden')!=='true');const hit=top=>interactive.some(el=>{const cs=getComputedStyle(el);if(cs.display==='none'||cs.visibility==='hidden'||cs.pointerEvents==='none'||+cs.opacity<.15)return false;const x=el.getBoundingClientRect();if(x.width<2||x.height<2)return false;return !(x.right<=r.left||x.left>=r.right||x.bottom<=top||x.top>=top+r.height)});let top=base;for(let i=0;i<5&&hit(top);i++)top=base+step*(i+1);if(top!==base)b.style.top=top+'px'};requestAnimationFrame(dockBurger);addEventListener('load',dockBurger,{once:true});addEventListener('resize',()=>requestAnimationFrame(dockBurger));setTimeout(dockBurger,400);
let last=null;const set=o=>{if(o)last=document.activeElement;drawer.dataset.open=scrim.dataset.open=String(o);b.setAttribute('aria-expanded',String(o));b.setAttribute('aria-label',o?'Close site navigation':'Open site navigation');document.documentElement.classList.toggle('ew2-open',o);if(o){const a=drawer.querySelector('[aria-current=page]')||drawer.querySelector('.ew2-i');if(a)setTimeout(()=>a.focus(),30)}else if(last&&last.focus)last.focus()};b.onclick=()=>set(drawer.dataset.open!=='true');scrim.onclick=()=>set(false);drawer.onclick=e=>{if(e.target.closest('a'))set(false)};document.addEventListener('keydown',e=>{if(e.key==='Escape'&&drawer.dataset.open==='true')set(false)});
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