/* Shared Reading Room controls. The frozen reader retains its own paper lights. */
(() => {
  'use strict';
  if (window.EarlywineReader?.root === document.documentElement) return;
  const assets = new URL('../css/', document.currentScript.src);
  const html = document.documentElement;
  const modes = ['standard', 'protan', 'deutan', 'tritan', 'mono'];
  const labels = ['STANDARD', 'PROTAN / RED-WEAK', 'DEUTAN / GREEN-WEAK', 'TRITAN / BLUE-YELLOW', 'MONO / LUMINANCE'];
  const nativeDeck = document.querySelector('.control-deck #room-light')?.closest('.control-deck');
  const markup = `<div class="control-deck" aria-label="Reading Room display controls">
  <div class="control-block">
    <span class="control-label">ROOM LIGHT</span>
    <label class="switch global-switch">
      <input
        class="switch__input"
        id="room-light"
        type="checkbox"
        role="switch"
        aria-label="Toggle Reading Room between night and day"
      >
      <span class="switch__base-outer"></span>
      <span class="switch__base-inner"></span>
      <svg class="switch__base-neon" viewBox="0 0 50 30" aria-hidden="true">
        <path pathLength="104.26" d="M15 2 L35 2 A13 13 0 0 1 35 28 L15 28 A13 13 0 0 1 15 2 Z" fill="none" stroke="hsl(145,90%,60%)" stroke-width="1"/>
      </svg>
      <span class="switch__knob-shadow"></span>
      <span class="switch__knob-container">
        <span class="switch__knob">
          <svg class="switch__knob-neon" viewBox="0 0 32 32" aria-hidden="true">
            <circle cx="16" cy="16" r="14.4" pathLength="144.51" fill="none" stroke="hsl(145,90%,60%)" stroke-width="1"/>
          </svg>
        </span>
      </span>
      <span class="switch__led"></span>
      <span class="switch__text">Room light</span>
    </label>
    <span class="control-readout" id="room-light-readout">NIGHT</span>
  </div>

  <div class="control-block control-block--vision">
    <span class="control-label">VISION MODE — COLORBLIND ACCESS</span>
    <div class="vision-rocker" id="vision-rocker" role="radiogroup" aria-label="Color vision mode">
      <span class="vision-slider" id="vision-slider" aria-hidden="true"></span>
      <button class="vision-stop on" type="button" role="radio" aria-checked="true" tabindex="0" data-vision="standard" data-index="0"><span class="vision-led"></span><span>STD</span></button>
      <button class="vision-stop" type="button" role="radio" aria-checked="false" tabindex="-1" data-vision="protan" data-index="1"><span class="vision-led"></span><span>PROTAN</span></button>
      <button class="vision-stop" type="button" role="radio" aria-checked="false" tabindex="-1" data-vision="deutan" data-index="2"><span class="vision-led"></span><span>DEUTAN</span></button>
      <button class="vision-stop" type="button" role="radio" aria-checked="false" tabindex="-1" data-vision="tritan" data-index="3"><span class="vision-led"></span><span>TRITAN</span></button>
      <button class="vision-stop" type="button" role="radio" aria-checked="false" tabindex="-1" data-vision="mono" data-index="4"><span class="vision-led"></span><span>MONO</span></button>
    </div>
    <span class="control-readout" id="vision-readout">STANDARD</span>
  </div>
</div>`;
  let theme, vision, clone;
  function stored(key) { try { return localStorage.getItem(key); } catch { return null; } }
  function save(key, value) { try { localStorage.setItem(key, value); } catch {} }
  function stylesheet(root, name) {
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = new URL(name, assets);
    root.append(link);
  }

  // Classify the page's painted surfaces, including literal colors in older
  // page templates. Use CSS for painting so NIGHT/STD restores authored styles.
  const ignore = 'script,style,link,template,noscript,svg,canvas,img,video,iframe,[data-ew-access],.ew2-tile,.ew2-d,.ew2-b,.ew2-s,#drawer.drawer,#scrim';
  const swatch = document.createElement('canvas').getContext('2d');
  const colors = new Map();
  function rgb(value) {
    if (!colors.has(value)) {
      let numbers = value.match(/^rgba?\(([^)]+)\)$/)?.[1].split(',').map(Number);
      if (!numbers) {
        swatch.clearRect(0,0,1,1);
        swatch.fillStyle = value;
        swatch.fillRect(0,0,1,1);
        const [r,g,b,a] = swatch.getImageData(0,0,1,1).data;
        numbers = [r,g,b,a/255];
      }
      colors.set(value,numbers);
    }
    return colors.get(value);
  }
  function ink([r,g,b]) {
    const max=Math.max(r,g,b), span=max-Math.min(r,g,b);
    if (span<34 || span<max*.20) return 'text';
    if (max===r) return b>g*1.12 ? 'red' : g>r*.53 ? 'gold' : 'red';
    if (max===g) return b>g*.83 ? 'cyan' : 'green';
    return r>g*1.13 ? 'red' : 'blue';
  }
  function markPage(node) {
    if (!(node instanceof HTMLElement) || node.closest(ignore)) return;
    const records=[];
    for (const el of [node,...node.querySelectorAll('*')]) {
      if (!(el instanceof HTMLElement) || el.closest(ignore)) continue;
      const style=getComputedStyle(el);
      const [r,g,b,alpha=1]=rgb(style.backgroundColor);
      const image=style.backgroundImage;
      const gradient=image.includes('gradient(') && !image.includes('url(');
      const surface=gradient || alpha>.09;
      records.push([el, ink(rgb(style.color)), surface && (Math.max(r,g,b)<28?'desk':'paper'), gradient]);
    }
    for (const [el, color, surface, gradient] of records) {
      el.dataset.readInk=color;
      if (surface) el.dataset.readSurface=surface;
      if (gradient) el.dataset.readGradient='';
    }
  }
  let tracking=false;
  function trackPage() {
    if (tracking || nativeDeck) return;
    tracking=true;
    markPage(document.body);
    new MutationObserver(changes=>{
      for (const change of changes) for (const node of change.addedNodes) {
        if (node.isConnected) markPage(node);
      }
    }).observe(document.body,{subtree:true,childList:true});
  }
  function draw(deck) {
    if (!deck) return;
    const day=theme==='day', index=modes.indexOf(vision);
    deck.querySelector('#room-light').checked=day;
    deck.querySelector('#room-light-readout').textContent=day?'DAY / ARCHIVE':'NIGHT / OBSIDIAN';
    deck.querySelector('#vision-rocker').style.setProperty('--vision-index',String(index));
    deck.querySelector('#vision-readout').textContent=labels[index];
    for (const stop of deck.querySelectorAll('.vision-stop')) {
      const on=stop.dataset.vision===vision;
      stop.classList.toggle('on',on);
      stop.setAttribute('aria-checked',String(on));
      stop.tabIndex=on?0:-1;
    }
  }
  function apply(nextTheme,nextVision,persist=false) {
    theme=nextTheme==='day'?'day':'night';
    vision=modes.includes(nextVision)?nextVision:'standard';
    if (theme==='day' || vision!=='standard') trackPage();
    html.dataset.ewRoom=theme==='day'?'day':'archive';
    html.dataset.ewVision=vision==='standard'?'std':vision;
    if (nativeDeck) {
      if (html.dataset.theme!==theme) html.dataset.theme=theme;
      if (html.dataset.vision!==vision) html.dataset.vision=vision;
      draw(nativeDeck);
    } else {
      html.dataset.readerTheme=theme;
      html.dataset.readerVision=vision;
    }
    if (clone) {
      clone.host.dataset.theme=theme;
      clone.host.dataset.vision=vision;
      draw(clone);
    }
    if (persist) {
      save('rr-room-theme',theme); save('rr-vision-mode',vision);
      save('earlywine.access.room',html.dataset.ewRoom); save('earlywine.access.vision',html.dataset.ewVision);
    }
  }
  function restore() {
    apply(stored('rr-room-theme') || stored('earlywine.access.room'),
          stored('rr-vision-mode') || stored('earlywine.access.vision'));
  }
  function mount(host) {
    clone=host.attachShadow({mode:'open'});
    clone.innerHTML=markup;
    stylesheet(clone,'reading-room-controls.css');
    clone.querySelector('#room-light').addEventListener('change',e=>apply(e.target.checked?'day':'night',vision,true));
    clone.addEventListener('click',e=>{
      const stop=e.target.closest('.vision-stop');
      if (stop) apply(theme,stop.dataset.vision,true);
    });
    clone.addEventListener('keydown',e=>{
      const stop=e.target.closest('.vision-stop');
      if (!stop) return;
      const index=modes.indexOf(stop.dataset.vision);
      const next={ArrowLeft:(index+4)%5,ArrowUp:(index+4)%5,ArrowRight:(index+1)%5,ArrowDown:(index+1)%5,Home:0,End:4}[e.key];
      if (next===undefined) return;
      e.preventDefault();
      apply(theme,modes[next],true);
      clone.querySelector('.vision-stop.on').focus();
    });
    apply(theme,vision);
  }
  stylesheet(document.head,'reading-room-pages.css');
  restore();
  if (nativeDeck) {
    new MutationObserver(()=>{
      if (theme!==html.dataset.theme || vision!==html.dataset.vision) apply(html.dataset.theme,html.dataset.vision,true);
    }).observe(html,{attributes:true,attributeFilter:['data-theme','data-vision']});
  }
  addEventListener('storage',e=>{
    if (!e.key || ['rr-room-theme','rr-vision-mode','earlywine.access.room','earlywine.access.vision'].includes(e.key)) restore();
  });
  addEventListener('pageshow',e=>{if(e.persisted) restore()});
  window.EarlywineReader={root:html, mount};
})();
