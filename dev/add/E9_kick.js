/* v6 (21 Dec 2026, Pix): Kickstarter button on the start screen. Own framed bubble under the whole login panel,
   portrait and landscape. Opens the campaign page; hidden after the campaign ends. window.__kick=0 hides it. */
(function(){try{
 const URL='https://www.kickstarter.com/projects/dicecards/dice-cards-1v1-board-rpg-fantasy-dice-and-card-battles/';
 const END=Date.UTC(2027,0,21);/* launched 21 Dec 2026, 29 days left -> ends ~19-20 Jan 2027 */
 const st=document.createElement('style');st.id='v6kick';st.textContent=`
#splash.s16 .s16w>a.ks6{position:absolute;z-index:3;left:var(--kx);top:var(--ky);width:var(--kw);height:var(--kh);box-sizing:border-box;display:block;
 padding:var(--kp);border-radius:var(--kr);text-decoration:none;cursor:pointer;-webkit-tap-highlight-color:transparent;
 background:radial-gradient(120% 140% at 50% 0%,#7a4718,#4a260b 70%);border:solid #3a1a04;border-width:var(--kb);
 box-shadow:inset 0 0 0 calc(var(--kb) * 1.7) #f2b946,inset 0 0 0 calc(var(--kb) * 2.3) #ffe08a,inset 0 0 0 calc(var(--kb) * 3) #8a4e14,0 .4cqh 0 #2a1204,0 .7cqh 1.4cqh #0008}
#splash.s16 a.ks6 .kin{width:100%;height:100%;display:flex;align-items:center;justify-content:center;gap:4%;box-sizing:border-box;border-radius:999px;
 background:linear-gradient(#5ff08f,#14b85a 55%,#0b8a40);border:calc(var(--kb) * .8) solid #2a1204;box-shadow:inset 0 .45cqh 0 #b6ffcf88,inset 0 -.35cqh 0 #06602c;
 font:400 var(--kf)/1 'Lilita One',system-ui,sans-serif;color:#fff;letter-spacing:.03em;white-space:nowrap;-webkit-font-smoothing:antialiased;paint-order:stroke fill;-webkit-text-stroke:calc(var(--kf) * .14) #05401d;text-shadow:0 calc(var(--kf) * .1) 0 #05401d;
 animation:ks6p 2.4s ease-in-out infinite}
#splash.s16 a.ks6:active .kin{filter:brightness(.88)}
#splash.s16 a.ks6 .kk{flex:none;width:calc(var(--kf) * 1.7);height:calc(var(--kf) * 1.7);border-radius:calc(var(--kf) * .2);background:url(data:image/webp;base64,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) center/100% 100% no-repeat;box-shadow:0 0 0 .22cqh #05401d,0 .2cqh .4cqh #0006}
#splash.s16 a.ks6 b{font-weight:400}
#splash.s16 a.ks6 small{display:block;font-size:.66em;letter-spacing:.04em;color:#fffbe6;margin-bottom:.14em}
#splash.s16 a.ks6 .kt{display:flex;flex-direction:column;align-items:flex-start;line-height:1}
@keyframes ks6p{0%,100%{filter:brightness(1)}50%{filter:brightness(1.15)}}
`;document.head.appendChild(st);
 const sp=()=>document.getElementById('splash');
 function lay(a){const land=innerWidth>innerHeight,S=a.style;
  /* its own framed bubble under the whole login panel (panel bottom: portrait ≈ 87.3%, landscape ≈ 83.4%) */
  const c=land?{kx:'61.2%',ky:'85%',kw:'33%',kh:'9.6%',kf:'3.4cqh',kb:'.4cqh',kp:'1.5cqh 2cqh',kr:'3.4cqh'}
             :{kx:'15%',ky:'88.4%',kw:'70%',kh:'5.9%',kf:'2.05cqh',kb:'.25cqh',kp:'.9cqh 1.3cqh',kr:'2.1cqh'};
  for(const k in c)S.setProperty('--'+k,c[k])}
 function txt(a){const ar=document.documentElement.lang==='ar';const k=ar?'ar':'en';if(a.dataset.l===k)return;a.dataset.l=k;
  a.innerHTML='<span class="kin"><span class="kk"></span><span class="kt"><small>'+(ar?'ادعم Dice Cards على':'Back Dice Cards on')+'</small><b>KICKSTARTER</b></span></span>'}
 function tick(){try{const s=sp();if(!s)return;const w=s.querySelector('.s16w');let a=w&&w.querySelector('a.ks6');
  const off=window.__kick!==1||Date.now()>END;/* 22 Dec (Pix): off for now — set window.__kick=1 (or change this line) to bring it back */
  if(off){if(a)a.remove();return}
  if(!w)return;
  if(!a){a=document.createElement('a');a.className='ks6 notr';a.href=URL;a.target='_blank';a.rel='noopener';
   a.addEventListener('click',e=>{e.stopPropagation();e.preventDefault();try{const x=window.open(URL,'_blank','noopener');if(!x)location.href=URL}catch(_){location.href=URL}},true);
   ['pointerdown','touchstart','mousedown'].forEach(t=>a.addEventListener(t,e=>e.stopPropagation()));
   w.appendChild(a)}
  lay(a);txt(a)}catch(e){}}
 tick();setInterval(tick,700);addEventListener('resize',tick);
}catch(e){console.warn('v6 kick',e)}})();
