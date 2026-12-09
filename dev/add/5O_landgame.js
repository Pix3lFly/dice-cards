/* ===== V5 (9 Dec 18:08, Pix): landscape / PC layout for the MATCH (both boards), from Pix's reference picture.
   html.lsg is set while the screen is landscape (5M's html.ls5) and a match is on screen (menu and start screen hidden).
   The match is laid out on a virtual screen 540 tall (≥ 960 wide): #app zoom z = min(H/540, W/960) (37_fit's own match
   zoom skips while lsg is on); controls outside #app get zoom var(--gz) = z and virtual positions.
   Top: the two player panels side by side with the turn counter between them; under it the YOUR TURN bar, then the status line;
   the board in the middle (camera distance set by window.__fitM, see patch 'fit multiplier'); the hand centred at the bottom;
   Menu + Sparky bottom left, the three round buttons bottom right; "?" on the left.
   Phones may play sideways now: the "turn your phone upright" cover (#rot3) is hidden while lsg is on.
   window.__LSG=0 turns all of this off (the old stretched layout and the upright cover come back). ===== */
(function(){try{
const R=document.documentElement;
const inGame=()=>{const m=document.getElementById('menu'),s=document.getElementById('splash'),a=document.getElementById('app');
 return !!a&&!(m&&getComputedStyle(m).display!=='none')&&!(s&&getComputedStyle(s).display!=='none')};
let last='';
function tick(){try{
 const on=window.__LSG!==0&&R.classList.contains('ls5')&&inGame();
 R.classList.toggle('lsg',on);const A=document.getElementById('app');if(!A)return;
 if(!on){try{const c=window.__3&&__3.cam;if(c&&c.__lsgVO){c.clearViewOffset();c.__lsgVO=0}}catch(x){}document.querySelectorAll('[data-lsgf]').forEach(e=>{e.style.maxWidth='';delete e.dataset.lsgf});if(A.dataset.fz==='lsg'){A.style.zoom='';A.style.width='';A.style.height='';delete A.dataset.fz;window.__fitM=1;dispatchEvent(new Event('resize'))}last='';return}
 const W=innerWidth,H=innerHeight,z=Math.min(H/540,W/960),k=z.toFixed(4)+'|'+W+'x'+H;
 R.style.setProperty('--gz',z.toFixed(4));R.style.setProperty('--gvw',(W/z).toFixed(1)+'px');
 if(A.dataset.fz!=='lsg'||last!==k){A.dataset.fz='lsg';last=k;A.style.zoom=z.toFixed(4);A.style.width=(W/z)+'px';A.style.height=(H/z)+'px';setTimeout(()=>dispatchEvent(new Event('resize')),30)}
 {const st=document.getElementById('st'),tp=st&&parseFloat(st.style.top);if(tp)R.style.setProperty('--stdy',(tp/z-tp).toFixed(1)+'px')}
 /* windows drawn for a tall screen (roll-off, shop, jail, monster, level-up, end of match): no taller than the screen */
 document.querySelectorAll('.w5,.w6,.w8,.lv7').forEach(e=>{try{if(!e.offsetWidth)return;const b=e.getBoundingClientRect(),sc=b.width/e.offsetWidth;
  if(b.height>H-8){e.style.maxWidth=Math.floor(e.offsetWidth*(H-14)/b.height)+'px';e.dataset.lsgf=1}}catch(x){}});
 /* 9 Dec 19:50 (Pix): top bar is one thin row now — draw the board a little higher (no zoom change): camera view offset */
 {const G=window.__3,c=G&&G.cam;if(c&&c.setViewOffset){const up=(window.__lsgUp!=null?window.__lsgUp:25)*z,v=c.view;
  if(!v||!v.enabled||v.offsetY!==up||v.fullWidth!==W||v.fullHeight!==H){c.setViewOffset(W,H,0,up,W,H);c.__lsgVO=1}}}
 /* camera: the board fills the space between the top bar and the cards. V3 fit(): CR = 15.4·max(1,1.05/a)·1.12·wide·__fitK (·__fitM) */
 const a=W/H,base=15.4*Math.max(1,1.05/a),wide=a>1&&W>=800?Math.min(1.45,1+(a-1)*.4):1;
 window.__fitM=(window.__lsgCR||30)/(base*1.12*wide*(window.__fitK||1.1));
}catch(e){}}
setInterval(tick,250);tick();
const css=document.createElement('style');css.id='lsgcss';css.textContent=`
html.lsg #rot3{display:none!important}
/* top: player panels + turn counter */
html.lsg #app #hud{justify-content:space-between!important;align-items:flex-start!important;gap:10px!important;padding:8px 14px 0!important;height:auto!important}
html.lsg #app #hud .hc{flex:none!important;width:262px!important;zoom:1.12}
html.lsg #app #hud .tn{zoom:.85;margin:0!important;translate:calc((min(330px,calc(var(--gvw) - 720px)) / -2 - 32px) / .85) 0}
/* YOUR TURN bar and the status line under it */
html.lsg body #tb{zoom:var(--gz);left:calc(var(--gvw)/2)!important;right:auto!important;top:12px!important;width:min(330px,calc(var(--gvw) - 720px))!important;max-width:none!important}
/* V3 puts #st under the bar with an inline top in screen px, but #st is inside the zoomed #app: shift it by the difference (--stdy) */
html.lsg body #app #st{left:320px!important;right:320px!important;bottom:auto!important;font-size:15px!important;translate:0 var(--stdy,0px)}
/* hand: centred at the bottom */
html.lsg #app #bot{padding:0 0 10px!important;height:auto!important;bottom:0!important;top:auto!important;background:none!important;pointer-events:none}
html.lsg #app #bot #hand{justify-content:center!important;pointer-events:auto;zoom:1.05}
html.lsg #app #bot #log{display:none!important}
/* 9 Dec 20:11 (Pix): 5–6 cards stay at the bottom too (portrait lifts the row for 5+ cards: #bot:has(#hand .c:nth-child(5)) padding 70px) */
html.lsg body #app #bot:is(*,:has(#hand .c)){padding-bottom:10px!important}
html.lsg #app #bot::before{height:62px!important}
/* bottom-left: Menu + Sparky; left: ? */
html.lsg #app #rs{left:22px!important;bottom:14px!important;top:auto!important;right:auto!important;zoom:1.15}
html.lsg #emb{zoom:var(--gz);left:96px!important;bottom:12px!important;top:auto!important;right:auto!important;scale:1.25;transform-origin:left bottom}
html.lsg #qb{zoom:var(--gz);left:26px!important;top:112px!important;bottom:auto!important;scale:1.15}
/* bottom-right: settings, speed, night */
html.lsg body #bctl{zoom:var(--gz);right:22px!important;bottom:16px!important;top:auto!important;left:auto!important;flex-direction:row!important;scale:1.6;transform-origin:right bottom}
html.lsg #bctb{zoom:var(--gz);right:22px!important;bottom:76px!important}
/* the hint bubble over the cards */
html.lsg body #tipc{zoom:var(--gz);left:calc(var(--gvw)/2)!important;right:auto!important;translate:-50% 0;bottom:150px!important;top:auto!important}
`;
(document.head||R).appendChild(css);
/* keep this sheet last so it wins over sheets other add-ons add later */
setInterval(()=>{try{if(css.nextElementSibling)document.head.appendChild(css)}catch(e){}},1500);
}catch(e){console.warn('v5 landgame',e)}})();

/* ===== V5 (9 Dec 18:16, Pix): full screen like other game apps — no status bar (clock, battery) and no system buttons.
   manifest.json display "fullscreen" does it for the installed app (Android picks up the new manifest later or on reinstall);
   until then, and in the browser, the first tap (and TAP TO START) asks the phone for full screen. Phones/tablets only;
   if the player leaves full screen it is asked again only on the next TAP TO START. window.__FS=0 turns it off. ===== */
(function(){try{
 const touch=('ontouchstart' in window||navigator.maxTouchPoints>0);if(!touch)return;
 const D=document,full=()=>!!(D.fullscreenElement||D.webkitFullscreenElement)||matchMedia('(display-mode: fullscreen)').matches;
 const go=()=>{try{if(window.__FS===0||full())return;const e=D.documentElement,f=e.requestFullscreen||e.webkitRequestFullscreen;if(!f)return;
  const p=f.call(e,{navigationUI:'hide'});if(p&&p.catch)p.catch(()=>{})}catch(x){}};
 /* 9 Dec 18:56: after the game is minimized and reopened, or the player swipes out of full screen, the next tap goes full screen again */
 let first=1;D.addEventListener('visibilitychange',()=>{if(D.visibilityState==='visible')first=1});
 D.addEventListener('fullscreenchange',()=>{if(!full())first=1});D.addEventListener('webkitfullscreenchange',()=>{if(!full())first=1});
 D.addEventListener('pointerup',ev=>{if(first){first=0;go();return}
  const t=ev.target&&ev.target.closest&&ev.target.closest('#splash .spB button,#splash .spB .bt,#splash [onclick]');if(t)go()},true);
}catch(e){}})();
