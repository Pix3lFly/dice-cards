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
#splash.s16 a.ks6 .kk{flex:none;width:calc(var(--kf) * 1.7);height:calc(var(--kf) * 1.7);border-radius:calc(var(--kf) * .38);background:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect width='32' height='32' rx='7' fill='%23fff'/%3E%3Cg stroke='%2305ce78' stroke-width='6.4' stroke-linecap='round' fill='none'%3E%3Cpath d='M10.5 8v16'/%3E%3Cpath d='M11.5 16l9.5-8M11.5 16l9.5 8'/%3E%3C/g%3E%3C/svg%3E") center/100% 100% no-repeat;box-shadow:0 0 0 .22cqh #064a22,0 .2cqh .4cqh #0006}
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
  const off=window.__kick===0||Date.now()>END;
  if(off){if(a)a.remove();return}
  if(!w)return;
  if(!a){a=document.createElement('a');a.className='ks6 notr';a.href=URL;a.target='_blank';a.rel='noopener';
   a.addEventListener('click',e=>{e.stopPropagation();e.preventDefault();try{const x=window.open(URL,'_blank','noopener');if(!x)location.href=URL}catch(_){location.href=URL}},true);
   ['pointerdown','touchstart','mousedown'].forEach(t=>a.addEventListener(t,e=>e.stopPropagation()));
   w.appendChild(a)}
  lay(a);txt(a)}catch(e){}}
 tick();setInterval(tick,700);addEventListener('resize',tick);
}catch(e){console.warn('v6 kick',e)}})();
