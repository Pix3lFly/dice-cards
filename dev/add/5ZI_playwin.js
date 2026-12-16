/* v5 (16 Dec 19:48 / 20:10, Pix): Play page "Choose Your Hero" / "Choose Your Base" windows made like his mockup
   (dev/art/playwin_mock.png) using art cut from it (dev/tools/playwin/build.py, background removed with GrabCut):
   m/pw_frame9.webp gold frame with scroll corners (9-slice, inside see-through), m/pw_wood.webp wood inside,
   m/pw_banner.webp brown ribbon title with gold edges + gold coin (words/number erased, drawn as text),
   m/pw_al.webp / pw_ar.webp navy gold-rimmed toggle arrows. CSS for the inner parts.
   Landscape: both windows' toggle rows are on exactly the same line. */
(function w(){if(!document.head){setTimeout(w,200);return}
 const K=.44,px=v=>(v*K).toFixed(1)+'px';   /* 1 mockup px -> css px */
 const st=document.createElement('style');st.id='v5_playwin';st.textContent=`
/* frame drawn inside the box (the page clips anything outside #mb): the transparent border = the gold rim area, wood only inside it */
html body #mb .b4 .b4in{padding-left:0!important;padding-right:0!important;gap:${px(22)}!important}
html body #mb .b4 .b4p{margin:0!important;box-sizing:border-box!important;
 border-style:solid!important;border-color:transparent!important;border-width:${px(46)} ${px(47)} ${px(34)} ${px(47)}!important;padding:${px(34)} ${px(6)} ${px(8)}!important;
 border-radius:${px(46+16)} ${px(47+16)} ${px(34+16)} ${px(34+16)} / ${px(46+16)} ${px(46+16)} ${px(34+16)} ${px(34+16)}!important;
 background:url(m/pw_wood.webp?v=2) 0 0/${px(512)} ${px(240)} repeat padding-box,#5a2f14 padding-box!important;
 border-image-source:url(m/pw_frame9.webp?v=1)!important;border-image-slice:112 100 130 100!important;border-image-width:${px(112)} ${px(100)} ${px(130)} ${px(100)}!important;
 border-image-outset:0!important;border-image-repeat:stretch!important;
 box-shadow:inset 0 6px 12px rgba(0,0,0,.35)!important;overflow:visible!important}
html body #mb .b4 .b4p::before,html body #mb .b4 .b4p::after{display:none!important}
html body #mb .b4 .b4p .b4t{left:${px(163-47)}!important;right:auto!important;transform:none!important;top:${px(-46)}!important;width:${px(534)}!important;height:${px(76)}!important;padding:0!important;margin:0!important;
 background:url(m/pw_banner.webp?v=1) center/100% 100% no-repeat!important;border:0!important;box-shadow:none!important;border-radius:0!important;z-index:5!important;display:block!important;position:absolute!important}
html body #mb .b4 .b4p .b4t>img,html body #mb .b4 .b4p .b4t .pwE{display:none!important}
html body #mb .b4 .b4p .b4t::before{content:attr(data-n)!important;position:absolute!important;left:${px(30)}!important;top:${px(14)}!important;width:${px(52)}!important;height:${px(52)}!important;
 display:grid!important;place-items:center!important;margin:0!important;transform:none!important;background:none!important;border:0!important;box-shadow:none!important;
 font:400 ${px(44)}/1 'Lilita One',system-ui,sans-serif!important;color:#2a1402!important;text-shadow:0 1px 0 rgba(255,255,255,.45)!important}
html body #mb .b4 .b4p .b4t::after{display:none!important}
html body #mb .b4 .b4p .b4t .pwT{position:absolute!important;left:${px(100)}!important;right:${px(70)}!important;top:0!important;bottom:${px(6)}!important;display:flex!important;align-items:center;justify-content:center;white-space:nowrap;
 background:none!important;border:0!important;padding:0!important;margin:0!important;
 font:400 ${px(42)}/1 'Lilita One',system-ui,sans-serif!important;color:#fff2cf!important;-webkit-text-stroke:${px(4)} #2a1203;paint-order:stroke fill;text-shadow:0 ${px(4)} 0 #2a1203,0 ${px(6)} ${px(6)} rgba(0,0,0,.4)!important}
/* the yellow "pick here" pointer: clear of the ribbon's curled end */
html body #mb .b4 .b4p .b4t>svg{position:absolute!important;left:calc(100% + ${px(22)})!important;top:50%!important;transform:translateY(-50%)!important;width:${px(62)}!important;height:auto!important}
html body #mb .b4 .b4p .b4a{width:${px(60)}!important;height:${px(100)}!important;border:0!important;border-radius:0!important;box-shadow:none!important;padding:0!important;z-index:6!important;
 background:url(m/pw_al.webp?v=1) center/100% 100% no-repeat!important}
html body #mb .b4 .b4p .b4a.r{background-image:url(m/pw_ar.webp?v=1)!important}
html body #mb .b4 .b4p .b4a>*{display:none!important}
html body #mb .b4 .b4p .b4a.l{left:${px(2-47-6)}!important;right:auto!important}
html body #mb .b4 .b4p .b4a.r{right:${px(2-47-6)}!important;left:auto!important}
html body #mb .b4 .b4p .b4a:active{filter:brightness(.85)}
html body #mb .b4 .b4p .b4c em{background:linear-gradient(180deg,#26180f,#100804)!important;border:1.5px solid #f0b636!important;box-shadow:0 0 0 1px #3a1c05,0 1.5px 2px rgba(0,0,0,.55)!important;color:#fff4dc!important}
html body #mb .b4 .b4p:not(.bs) .b4s{background:none!important;border:0!important;box-shadow:none!important}
html body #mb .b4 .b4p.bs .b4s{background:linear-gradient(180deg,rgba(38,18,6,.9),rgba(26,11,3,.92))!important;border:1.5px solid #1e0c02!important;border-radius:${px(22)}!important;
 box-shadow:inset 0 0 0 ${px(5)} rgba(120,64,22,.55),inset 0 0 0 ${px(7)} rgba(240,182,54,.75),inset 0 6px 12px rgba(0,0,0,.6)!important}
html body #mb .b4 .b4p .b4st{border-radius:${px(24)}!important;box-shadow:inset 0 0 0 ${px(7)} #f2b736,inset 0 0 0 ${px(10)} #4a2606,0 0 0 1.5px #3a1c05,0 3px 6px rgba(0,0,0,.6)!important}
html body #mb .b4 .b4p:not(.bs) .b4i{background:linear-gradient(180deg,rgba(40,20,8,.92),rgba(24,11,4,.94))!important;border:1.5px solid #e9ad35!important;border-radius:${px(22)}!important;
 box-shadow:0 0 0 1px #3a1c05,inset 0 0 10px rgba(0,0,0,.5)!important}
html body #mb .b4 .b4p .b4k,html body #mb .b4 .b4p .b4bi{background:linear-gradient(180deg,#1f130b,#0f0804)!important;border:1.5px solid #e9ad35!important;border-radius:${px(20)}!important;box-shadow:inset 0 0 10px rgba(0,0,0,.65)!important}
html.ls5 body #mb .b4 .b4in{align-items:flex-start!important}
html.ls5 body #mb .b4 .b4p{margin-top:0!important}
html.ls5 body #mb .b4 .b4in{gap:${px(30)}!important}
html.ls5 body #mb .b4 .b4p .b4r{margin-top:0!important}
`;document.head.appendChild(st);
 const T=()=>{const ar=document.documentElement.lang==='ar';document.querySelectorAll('#mb .b4 .b4p .b4t').forEach(t=>{const base=t.closest('.b4p').classList.contains('bs');const n=base?'2':'1';if(t.dataset.n!==n)t.dataset.n=n;if(t.querySelector('.pwT'))return;
   const s=document.createElement('span');s.className='pwT';s.textContent=base?(ar?'اختر قاعدتك':'Choose Your Base'):(ar?'اختر بطلك':'Choose Your Hero');t.appendChild(s)})};
 const EQ=()=>{const rs=[...document.querySelectorAll('#mb .b4 .b4p .b4r')];if(rs.length!==2)return;const ls=document.documentElement.classList.contains('ls5');
  rs.forEach(r=>{if(r.dataset.pwh){r.style.removeProperty('min-height');delete r.dataset.pwh}});if(!ls)return;
  const h=Math.max(...rs.map(r=>r.offsetHeight));rs.forEach(r=>{r.style.setProperty('min-height',h+'px','important');r.dataset.pwh=1})};
 const T2=()=>{T();try{EQ()}catch(e){}};
 let q=0;new MutationObserver(()=>{if(q)return;q=1;requestAnimationFrame(()=>{q=0;T2()})}).observe(document.body,{childList:true,subtree:true});setInterval(T2,800);T2();addEventListener('resize',()=>setTimeout(T2,60));
})();
