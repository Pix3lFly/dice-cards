/* v5 (9 Dec, Pix: victory / defeat / forfeit screens "messed up on larger screens like pc"): on short screens (window height under 700 px,
   typical for a PC browser) 37_fit zooms the whole #app down. Chrome then sizes container units (cqw) without that zoom, so the
   text and rows laid over the window art (end windows .w6, level-up .lv7, shop / jail / monster .w8) came out too small and slid off the art.
   Fix: these windows cancel the #app zoom (zoom 1/z, so cqw match again) and are shrunk back with `scale: z` (visual only).
   They are also capped to the screen height. */
(function(){
 const st=document.createElement('style');st.textContent=`
html.zf5 #ov .w6,html.zf5 #upm .uc.lv7,html.zf5 #fgt .uc.w8{zoom:var(--iz5)!important;scale:var(--z5)}
#ov .w6{width:min(calc(100vw - 8px),440px,calc(88svh*.72))!important}
`;document.head.appendChild(st);
 const H=document.documentElement;let last='';
 const upd=()=>{try{const a=document.getElementById('app');const z=a&&parseFloat(a.style.zoom)||1;const k=z.toFixed(3);if(k===last)return;last=k;
  if(z<.999){H.classList.add('zf5');H.style.setProperty('--iz5',(1/z).toFixed(4));H.style.setProperty('--z5',k)}else{H.classList.remove('zf5')}}catch(e){}};
 addEventListener('resize',()=>setTimeout(upd,120));setInterval(upd,1000);upd();
})();
