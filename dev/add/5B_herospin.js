/* v5 (5 Dec 04:16, Pix): Play page hero turns when you swipe it left or right, then slowly turns back to the front when left alone.
   The hero is a flat picture, so this is a 3D card-turn (rotateY with perspective, up to ±40°), using the CSS `rotate` property so it
   adds to the page's own float animation. A drag cancels the tap that would follow. window.__heroSpin=0 turns it off. */
(function(){
 const st=document.createElement('style');st.textContent='.b4hero{touch-action:pan-y;-webkit-user-drag:none;user-select:none}*:has(>.b4hero){perspective:380px}';document.head.appendChild(st);
 const MAX=40,K=.45;let el=null,x0=0,a0=0,ang=0,drag=false,moved=false,last=0,raf=0;
 const set=a=>{ang=a;const h=document.querySelector('.b4hero');if(h)h.style.rotate=Math.abs(a)<.05?'':'y '+a.toFixed(2)+'deg'};
 const back=t=>{raf=0;if(drag)return;const dt=Math.min(.05,(t-(back.t||t))/1000);back.t=t;
  if(performance.now()-last>350){/* slow ease back to the front */set(ang*Math.exp(-dt/.55));if(Math.abs(ang)<.05){set(0);back.t=0;return}}
  raf=requestAnimationFrame(back)};
 const go=()=>{if(!raf){back.t=0;raf=requestAnimationFrame(back)}};
 addEventListener('pointerdown',e=>{if(window.__heroSpin===0)return;const h=e.target&&e.target.closest&&e.target.closest('.b4hero');if(!h)return;
  el=h;drag=true;moved=false;x0=e.clientX;a0=ang;try{h.setPointerCapture(e.pointerId)}catch(x){}},true);
 addEventListener('pointermove',e=>{if(!drag)return;const dx=e.clientX-x0;if(Math.abs(dx)>6)moved=true;if(!moved)return;
  let a=a0+dx*K;/* soft stop near the limit */if(Math.abs(a)>MAX)a=Math.sign(a)*(MAX+(Math.abs(a)-MAX)*.15);set(Math.max(-MAX-8,Math.min(MAX+8,a)));last=performance.now()},true);
 const up=()=>{if(!drag)return;drag=false;last=performance.now();if(Math.abs(ang)>MAX)set(Math.sign(ang)*MAX);go()};
 addEventListener('pointerup',up,true);addEventListener('pointercancel',up,true);
 /* a swipe is not a tap */
 addEventListener('click',e=>{if(moved&&e.target&&e.target.closest&&e.target.closest('.b4hero')){e.stopPropagation();e.preventDefault();moved=false}},true);
 /* the page rebuilds the hero picture (new hero / skin): keep the current turn on the new one */
 setInterval(()=>{const h=document.querySelector('.b4hero');if(h&&ang&&!h.style.rotate)set(ang)},300);
})();
