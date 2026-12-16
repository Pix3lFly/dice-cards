/* v5 (16 Dec 19:48, Pix): Play page "Choose Your Hero" / "Choose Your Base" windows restyled like his mockup — warm wooden
   panels with a gold rim and gold scroll corners, a brown ribbon title with gold edges and curled ends, the number in a gold coin,
   dark-navy toggle arrows with a gold rim sitting on the frame, the hero/base row on the wood, a darker carved inner tray, gold-rimmed
   hero/base window and info boxes. Portrait and landscape (landscape: both windows' toggle rows on exactly the same line). */
(function w(){if(!document.head){setTimeout(w,200);return}
 const SC=(fl)=>"url(\"data:image/svg+xml,"+encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'><defs><linearGradient id='g' x1='0' y1='0' x2='1' y2='1'><stop offset='0' stop-color='#fff4b0'/><stop offset='.45' stop-color='#f4b935'/><stop offset='1' stop-color='#9a5a0c'/></linearGradient></defs><g transform='${fl}'><path d='M14 58C9 40 12 24 24 15S48 6 60 8' fill='none' stroke='#4a2606' stroke-width='9' stroke-linecap='round'/><path d='M14 58C9 40 12 24 24 15S48 6 60 8' fill='none' stroke='url(#g)' stroke-width='5.5' stroke-linecap='round'/><path d='M17 47c-9 3-14-6-8-11 5-4 11 1 7 5-2 2-5 0-4-2' fill='none' stroke='#4a2606' stroke-width='7' stroke-linecap='round'/><path d='M17 47c-9 3-14-6-8-11 5-4 11 1 7 5-2 2-5 0-4-2' fill='none' stroke='url(#g)' stroke-width='4' stroke-linecap='round'/><path d='M40 10c3-8 13-8 14-1 1 5-6 7-8 3' fill='none' stroke='#4a2606' stroke-width='7' stroke-linecap='round'/><path d='M40 10c3-8 13-8 14-1 1 5-6 7-8 3' fill='none' stroke='url(#g)' stroke-width='4' stroke-linecap='round'/><circle cx='24' cy='15' r='3' fill='#fff4b0'/></g></svg>`)+"\")";
 const TL=SC(''),TR=SC('translate(64 0) scale(-1 1)'),BL=SC('translate(0 64) scale(1 -1)'),BR=SC('translate(64 64) scale(-1 -1)');
 const END=(fl)=>"url(\"data:image/svg+xml,"+encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 40 40'><defs><linearGradient id='g' x1='0' y1='0' x2='0' y2='1'><stop offset='0' stop-color='#fff4b0'/><stop offset='.5' stop-color='#f0b030'/><stop offset='1' stop-color='#a0600c'/></linearGradient></defs><g transform='${fl}'><path d='M38 12C26 6 14 6 6 14c8-2 14 0 18 5-6-3-13-2-18 3 9-1 16 1 21 7 3-6 7-12 11-17z' fill='url(#g)' stroke='#4a2606' stroke-width='2.2' stroke-linejoin='round'/></g></svg>`)+"\")";
 const EL=END(''),ER=END('translate(40 0) scale(-1 1)');
 const WOOD='linear-gradient(180deg,rgba(255,214,150,.10),rgba(0,0,0,.18)),repeating-linear-gradient(90deg,rgba(0,0,0,0) 0 46px,rgba(30,12,2,.35) 46px 48px,rgba(255,200,140,.05) 48px 50px),repeating-linear-gradient(0deg,rgba(255,220,170,.035) 0 3px,rgba(0,0,0,.035) 3px 7px),linear-gradient(90deg,#6a3c1b,#7a4622 30%,#6b3d1c 55%,#744321 80%,#663a1a)';
 const GOLD='linear-gradient(180deg,#fff0a0,#f3bd3a 35%,#b9750f 70%,#f7cf5a)';
 const st=document.createElement('style');st.id='v5_playwin';st.textContent=`
html body #mb .b4 .b4p{background:${WOOD} padding-box,${GOLD} border-box!important;border:4px solid transparent!important;border-radius:20px!important;
 box-shadow:inset 0 0 0 2px #3b1c07,inset 0 0 0 3.5px rgba(255,214,120,.35),inset 0 10px 18px rgba(0,0,0,.35),0 0 0 1.5px #5a2f07,0 6px 0 #4a2606,0 10px 18px rgba(0,0,0,.55)!important;overflow:visible!important}
html body #mb .b4 .b4p::before{content:''!important;position:absolute!important;inset:-18px!important;width:auto!important;height:auto!important;border:0!important;transform:none!important;border-radius:0!important;box-shadow:none!important;
 background:${TL} left top/56px 56px no-repeat,${TR} right top/56px 56px no-repeat,${BL} left bottom/56px 56px no-repeat,${BR} right bottom/56px 56px no-repeat!important;pointer-events:none!important;z-index:3!important;opacity:1!important;display:block!important}
html body #mb .b4 .b4p::after{display:none!important}
/* title ribbon */
html body #mb .b4 .b4p .b4t{left:50%!important;transform:translateX(-50%)!important;top:-21px!important;height:34px!important;width:auto!important;display:flex!important;align-items:center!important;gap:8px;white-space:nowrap;
 padding:0 20px 0 6px!important;border-radius:11px!important;border:2.5px solid #f1b937!important;background:linear-gradient(180deg,#7b4420,#55290d 55%,#46200a)!important;
 box-shadow:inset 0 1.5px 0 rgba(255,220,150,.35),inset 0 -2px 0 rgba(0,0,0,.35),0 0 0 1.5px #4a2606,0 4px 6px rgba(0,0,0,.5)!important;z-index:5!important}
html body #mb .b4 .b4p .b4t>img{display:none!important}
html body #mb .b4 .b4p .b4t::before{position:static!important;flex:0 0 auto;width:30px!important;height:30px!important;margin:0!important;transform:none!important;display:grid!important;place-items:center;
 font:400 19px/1 'Lilita One',system-ui,sans-serif!important;color:#3a1d04!important;text-shadow:0 1px 0 rgba(255,255,255,.5)!important;
 background:radial-gradient(circle at 40% 30%,#fff6c0,#f5c53c 45%,#b57410 80%)!important;border:2px solid #5a2f07!important;border-radius:50%!important;box-shadow:inset 0 -2px 0 rgba(0,0,0,.25),0 2px 3px rgba(0,0,0,.45)!important}
html body #mb .b4 .b4p .b4t .pwT{font:400 19px/1 'Lilita One',system-ui,sans-serif;color:#fff3d4;-webkit-text-stroke:1px #3a1a04;paint-order:stroke fill;text-shadow:0 2px 0 #2a1203,0 3px 4px rgba(0,0,0,.45);letter-spacing:.3px}
html body #mb .b4 .b4p .b4t .pwE{position:absolute;top:50%;width:26px;height:26px;transform:translateY(-50%);background-size:100% 100%;pointer-events:none}
html body #mb .b4 .b4p .b4t .pwE.l{left:-21px;background-image:${EL}}
html body #mb .b4 .b4p .b4t .pwE.r{right:-21px;background-image:${ER}}
html body #mb .b4 .b4p .b4t>svg{position:absolute!important;left:calc(100% + 18px)!important;top:50%!important;transform:translateY(-50%)!important}
/* toggle arrows sit on the frame's sides, level with the row */
html body #mb .b4 .b4p .b4a{width:24px!important;height:42px!important;border-radius:9px!important;border:2.5px solid #f1b937!important;background:linear-gradient(180deg,#2c2f4f,#151729)!important;
 box-shadow:0 0 0 1.5px #4a2606,inset 0 1.5px 0 rgba(255,255,255,.18),0 3px 4px rgba(0,0,0,.55)!important;z-index:6!important}
html body #mb .b4 .b4p .b4a svg *{stroke:#ffcf3d!important}
html body #mb .b4 .b4p .b4a.l{left:-29px!important;right:auto!important}
html body #mb .b4 .b4p .b4a.r{right:-29px!important;left:auto!important}
/* hero / base names under the coins */
html body #mb .b4 .b4p .b4c em{background:linear-gradient(180deg,#2b1a10,#140b06)!important;border:1.5px solid #e9b23a!important;box-shadow:0 1.5px 2px rgba(0,0,0,.5)!important;color:#fff4dc!important}
/* the carved inner tray */
html body #mb .b4 .b4p .b4s{background:linear-gradient(180deg,rgba(40,18,6,.78),rgba(28,12,4,.82))!important;border:2px solid #2a1104!important;border-radius:14px!important;
 box-shadow:inset 0 0 0 1.5px rgba(236,178,62,.55),inset 0 4px 10px rgba(0,0,0,.6),0 1.5px 0 rgba(255,214,150,.22)!important}
html body #mb .b4 .b4p .b4st{border-radius:11px!important;box-shadow:inset 0 0 0 2px #f1b937,inset 0 0 0 3.5px #4a2606,0 2px 5px rgba(0,0,0,.6)!important}
html body #mb .b4 .b4p .b4k,html body #mb .b4 .b4p .b4bi{background:linear-gradient(180deg,#24150c,#120904)!important;border:1.5px solid #e9b23a!important;border-radius:11px!important;box-shadow:inset 0 0 10px rgba(0,0,0,.65)!important}
html body #mb .b4 .b4p .b4k>*+*{border-left-color:rgba(233,178,58,.45)!important}
/* landscape: both windows start at the same height and their rows sit on one line */
html.ls5 body #mb .b4 .b4in{align-items:flex-start!important}
html.ls5 body #mb .b4 .b4p{margin-top:0!important}
html.ls5 body #mb .b4 .b4p .b4r{min-height:44px!important;margin-top:0!important}
html.ls5 body #mb .b4 .b4p .b4a{top:50%!important;transform:translateY(calc(-50% - 4px))!important}
`;document.head.appendChild(st);
 /* title text + ribbon ends (the old title picture had the words baked in) */
 const T=()=>{const ar=document.documentElement.lang==='ar';document.querySelectorAll('#mb .b4 .b4p .b4t').forEach(t=>{if(t.querySelector('.pwT'))return;const base=t.closest('.b4p').classList.contains('bs');
   const s=document.createElement('span');s.className='pwT';s.textContent=base?(ar?'اختر قاعدتك':'Choose Your Base'):(ar?'اختر بطلك':'Choose Your Hero');
   const img=t.querySelector('img');if(img)img.after(s);else t.prepend(s);['l','r'].forEach(k=>{const e=document.createElement('i');e.className='pwE '+k;t.appendChild(e)})})};
 /* landscape: give both toggle rows the same height so the arrows of both windows are on exactly one line */
 const EQ=()=>{const rs=[...document.querySelectorAll('#mb .b4 .b4p .b4r')];if(rs.length!==2)return;const ls=document.documentElement.classList.contains('ls5');
  rs.forEach(r=>{if(r.dataset.pwh){r.style.removeProperty('min-height');delete r.dataset.pwh}});if(!ls)return;
  const h=Math.max(...rs.map(r=>r.offsetHeight));rs.forEach(r=>{r.style.setProperty('min-height',h+'px','important');r.dataset.pwh=1})};
 const T0=T;const T2=()=>{T0();try{EQ()}catch(e){}};
 let q=0;new MutationObserver(()=>{if(q)return;q=1;requestAnimationFrame(()=>{q=0;T2()})}).observe(document.body,{childList:true,subtree:true});setInterval(T2,800);T2();addEventListener('resize',()=>setTimeout(T2,60));
})();
