/* ===== v5 (4 Dec): swipe a dice card up to play it. No first tap needed; a picked card (after the first tap) can be swiped too.
   Tapping twice still works. The card follows the finger up while dragging and springs back if the swipe is too short.
   A swipe goes through the card's normal click handler (pick, then play), so every wrapper (live matches, tutorial…) still applies.
   The hand is redrawn every second by the turn timer, so the card is tracked by its slot (data-ci), not by its element. ===== */
(function(){try{
const UP=48,FLICK=22,FLV=.55,MAXD=110;/* px up to play; or a quick flick of ≥22 px at ≥.55 px/ms */
const st=document.createElement('style');st.textContent='#hand .c{touch-action:none}#hand .c.cswp{transition:none!important;z-index:6;position:relative}';document.head.appendChild(st);
let D=null,lock=0,mine=0,plk=0;
const btn=t=>{const e=t&&t.closest&&t.closest('#hand .c[data-ci]');return e&&!e.disabled?e:null};
/* 4 Dec: while a card is held (pressed / being swiped), its target tiles light up like after a first tap */
function hold(ci){try{window.__hlHold=ci;window.__hlNow&&window.__hlNow()}catch(x){}}
const at=ci=>document.querySelector('#hand .c[data-ci="'+ci+'"]');
function look(ci,dy){const e=at(ci);if(!e)return;if(dy===null){e.classList.remove('cswp');e.style.translate='';e.style.opacity='';return}
 e.classList.add('cswp');e.style.translate='0 '+dy+'px';e.style.opacity=String(1-Math.min(.25,-dy/MAXD*.25))}
document.addEventListener('pointerdown',ev=>{const e=btn(ev.target);if(!e||(ev.pointerType==='mouse'&&ev.button!==0))return;D={ci:e.getAttribute('data-ci'),id:ev.pointerId,x:ev.clientX,y:ev.clientY,t:performance.now(),dy:0,mv:0};hold(D.ci)},true);
document.addEventListener('pointermove',ev=>{if(!D||ev.pointerId!==D.id)return;const dx=ev.clientX-D.x,dy=ev.clientY-D.y;
 if(!D.mv){if(Math.hypot(dx,dy)<8)return;if(dy>-6||Math.abs(dx)>Math.abs(dy)*1.2){D=null;hold(null);return}D.mv=1}
 D.dy=Math.max(-MAXD,Math.min(0,dy));look(D.ci,D.dy);ev.preventDefault()},true);
/* keep the lifted look when the timer redraws the hand mid-swipe */
const ob=new MutationObserver(()=>{if(D&&D.mv)look(D.ci,D.dy)});
(function hk(){const h=document.getElementById('hand');if(!h){setTimeout(hk,500);return}ob.observe(h,{childList:true})})();
function end(ev){if(!D||ev.pointerId!==D.id)return;const d=D;D=null;hold(null);if(!d.mv)return;
 const dt=Math.max(1,performance.now()-d.t),go=d.dy<=-UP||(d.dy<=-FLICK&&-d.dy/dt>=FLV);lock=performance.now()+450;look(d.ci,null);
 if(ev.type==='pointercancel'||!go)return;
 if(!(typeof cur!=='undefined'&&cur===0&&!busy&&!over))return;
 /* first click picks the card (if it isn't picked yet), the second plays it; picking can redraw the hand, so look the card up each time */
 /* 4 Dec 18:47 (Pix: after swiping a special card, another dice card sometimes got played on its own): if the first click already played
    the card (some cards play on one tap), the hand shifts and the next card takes this slot — so stop if the hand changed. After a swipe
    plays a card, new swipes wait until the game is ready for the next card (not busy, and at least 700 ms). */
 if(performance.now()<plk)return;
 mine=1;try{let e=at(d.ci);if(!e||e.disabled)return;const n0=document.querySelectorAll('#hand .c[data-ci]').length,s0=e.textContent;
  if(!e.classList.contains('csel')){e.click();const e2=at(d.ci);if(document.querySelectorAll('#hand .c[data-ci]').length!==n0||!e2||e2.textContent!==s0||typeof busy!=='undefined'&&busy){plk=performance.now()+700;return}e=e2}
  if(e&&!e.disabled&&e.classList.contains('csel')){e.click();plk=performance.now()+700}}finally{mine=0}}
document.addEventListener('pointerup',end,true);document.addEventListener('pointercancel',end,true);
/* the browser's own click right after a swipe must not pick/play the card a second time */
document.addEventListener('click',ev=>{if(mine)return;if(performance.now()<lock&&btn(ev.target)){ev.stopImmediatePropagation();ev.preventDefault()}},true);
}catch(e){console.warn('v5 swipe',e)}})();
