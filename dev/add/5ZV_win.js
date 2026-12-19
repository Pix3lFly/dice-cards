/* 19 Dec (Pix): the "Replay tutorial?" question (the ? next to Casual / Ranked) opens in the same blue-gold window as the
   profile windows (built in 5ZK: class "pfe p9o"), with a gold Yes and a red No. Yes starts the guided match as before. */
(function w(){if(typeof window.v3TutAsk!=='function'||typeof window.v3Tut!=='function'||!document.getElementById('menu')){setTimeout(w,500);return}
 if(window.__win5)return;window.__win5=1;
 const tr=s=>{try{return SV.lang==='ar'&&window.__ARD&&__ARD[s]?__ARD[s]:s}catch(e){return s}};
 const _old=window.v3TutAsk;
 window.v3TutAsk=function(){const M=document.getElementById('menu');if(!M||getComputedStyle(M).display==='none')return _old.apply(this,arguments);
  try{snd(500,.05,'triangle')}catch(e){}
  let p=M.querySelector('.mpop');if(p)p.remove();p=document.createElement('div');p.className='mpop spop';
  p.innerHTML='<div class="uc pfe p9o"><b class="st">'+tr('Replay tutorial?')+'</b><p>'+tr('Learn how to play in a short guided match.')+'</p><div class="us2"><button class="opr">'+tr('Yes')+'</button><button class="opr rm">'+tr('No')+'</button></div></div>';
  p.onclick=e=>{if(e.target===p)p.remove()};
  p.querySelector('.opr.rm').onclick=e=>{e.stopPropagation();p.remove()};
  p.querySelector('.opr:not(.rm)').onclick=e=>{e.stopPropagation();p.remove();try{window.v3Tut()}catch(x){console.warn('tut',x)}};
  M.appendChild(p)};
 /* 19 Dec: daily login "TAP TO CLAIM" tag sits inside the box (in place of "Day N") instead of hanging over the box below */
 {const st=document.createElement('style');st.textContent=`.dt.claim::after{top:3px!important;bottom:auto!important;font-size:8px!important;padding:1px 4px!important;max-width:calc(100% - 4px);overflow:hidden;text-overflow:ellipsis}
.dt.claim>small{visibility:hidden}`;document.head.appendChild(st)}
 /* 19 Dec: Arabic fit fixes (level label under the avatar, deck tabs, "tap to add…" hint) + a missing quest text */
 {const st=document.createElement('style');st.textContent=`html.ar4 #mt .pf3>i{font-size:8.5px!important;white-space:nowrap!important;letter-spacing:-.2px;padding-left:2px!important;padding-right:2px!important}
html.ar4 #mb .ld b{font-size:12.5px!important;white-space:nowrap!important}
html.ar4 #mb .dkh small{flex:1 1 0!important;min-width:0!important;white-space:normal!important;line-height:1.15!important;font-size:9.5px!important}`;document.head.appendChild(st)}
 (function ar(){const D=window.__ARD;if(!D){setTimeout(ar,600);return}const add=(k,v)=>{if(!D[k])D[k]=v};
  add('Defeat # monsters','اهزم # وحوش');add('Defeat # monster','اهزم # وحش');add('Defeat # monsters · Completed','اهزم # وحوش · مكتملة');add('Replay tutorial?','إعادة الدرس التعليمي؟');add('Learn how to play in a short guided match.','تعلّم طريقة اللعب في مباراة قصيرة مع إرشاد.');add('Yes','نعم');add('No','لا')})();
 setInterval(()=>{try{const b=document.getElementById('v3tq');if(b&&b.onclick!==window.v3TutAsk)b.onclick=window.v3TutAsk}catch(e){}},500);
})();

/* 19 Dec (Pix): on pages that scroll (Settings on a phone with more rows), the gold corner pieces of the panel are drawn inside
   the scrolling box, so they slid up with the content and ended in the middle of the page. They are now moved back by the scroll
   amount, so they stay on the panel's real corners while the content scrolls under them. */
document.addEventListener('scroll',e=>{try{const sp=e.target;if(!sp||!sp.classList||!sp.classList.contains('spn2'))return;const y=sp.scrollTop;
 sp.querySelectorAll(':scope>.cco,:scope>.pc').forEach(c=>{c.style.translate=y?'0 '+y+'px':''})}catch(x){}},true);
