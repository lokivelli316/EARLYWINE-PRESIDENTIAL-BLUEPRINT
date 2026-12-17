(()=>{const ROOT='/EARLYWINE-PRESIDENTIAL-BLUEPRINT/';const TICKER=ROOT+'ticker-build/ticker-preview.html';const WHITE=ROOT+'white-papers-build/white-papers-reading-room.html';const RIGHTS=ROOT+'rights-build/know-your-rights.html';
function wirePromotedRoutes(){
  document.querySelectorAll('a').forEach(a=>{const href=a.getAttribute('href')||'';const text=(a.textContent||'').trim();if(/rc3-overlay\/voting-rights\.html|prototype\/voting_rights_explorer_v2\.html/i.test(href)){a.href=RIGHTS}if(/white\s*papers/i.test(text)&&(/explorers-build\/explorers-preview\.html/i.test(href)||/#papers(?:$|\?)/i.test(href))){a.href=WHITE;const status=a.querySelector('.status,.route-state');if(status){status.textContent='LIVE';status.className=status.className.replace(/\b(?:pending|stage|review|source-pack-pending)\b/g,'').trim()+' live'}}});
  const primary=document.querySelector('.nav-primary');if(primary&&!primary.querySelector('a[href*="white-papers-build/"]')){const a=document.createElement('a');a.href=WHITE;a.textContent='White Papers';const explore=[...primary.querySelectorAll('a')].find(x=>/explore/i.test(x.textContent||''));if(explore&&explore.nextSibling)primary.insertBefore(a,explore.nextSibling);else primary.appendChild(a)}
  const paperTab=document.querySelector('#tab-papers,[data-tab="papers"]');if(paperTab){paperTab.textContent='05 White Papers ↗ Standalone';paperTab.setAttribute('aria-label','Open standalone White Papers Reading Room');paperTab.title='White Papers now stand on their own public route';paperTab.addEventListener('click',e=>{e.preventDefault();e.stopPropagation();location.href=WHITE});if(location.hash==='#papers')location.replace(WHITE)}
}
function wireTickerDoors(){const local=document.querySelector('.local-nav[aria-label="Gate Closing section navigation"] .wrap');if(local){let a=[...local.querySelectorAll('a')].find(x=>/live ticker/i.test(x.textContent)||/ticker-build\/ticker-preview\.html/.test(x.getAttribute('href')||''));if(!a){a=document.createElement('a');local.appendChild(a)}a.href=TICKER;a.textContent='Live Ticker';a.dataset.liveTicker='true'}const list=document.querySelector('#siteDrawer .site-list');if(list){let a=[...list.querySelectorAll('a')].find(x=>/live ticker|data\s*\/\s*gates/i.test(x.textContent));if(a){a.href=TICKER;const name=a.querySelector('span:first-child');const status=a.querySelector('.status');if(name)name.textContent='Live Ticker / Data Gates';if(status){status.textContent='LIVE';status.className='status live'}}else{const disabled=[...list.querySelectorAll('.site-disabled')].find(x=>/data\s*\/\s*gates/i.test(x.textContent));if(disabled){a=document.createElement('a');a.className='site-link';a.href=TICKER;a.innerHTML='<span>Live Ticker / Data Gates</span><span class="status live">LIVE</span>';disabled.replaceWith(a)}}}}
wirePromotedRoutes();
wireTickerDoors();
if (document.querySelector('script[data-ew-hub-v2-loader]')) return;
for (const file of ['reader-display.js','hub-navigation-v2.js']) {
  const script = document.createElement('script');
  script.async = false;
  script.src = ROOT + 'assets/js/' + file + '?v=20261217-navtile';
  script.dataset.ewHubV2Loader = 'true';
  document.head.appendChild(script);
}
})();
