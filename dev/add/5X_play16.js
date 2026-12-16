/* v5 (16 Dec, Pix): Play page — new background pictures (portrait / landscape), base photos instead of 3D models, heroes on the platform without a shadow. */
(function w(){if(typeof SV==='undefined'||!document.getElementById('menu')){setTimeout(w,300);return}
try{
 if(window.__play16)return;window.__play16=1;
 const st=document.createElement('style');st.id='v5play16';st.textContent=`
html body #menu.v2.bt4{background:url(m/pbg_P.webp?v=1) center bottom/cover no-repeat!important}
html.ls5 body #menu.v2.bt4{background:url(m/pbg_L.webp?v=1) center/cover no-repeat!important}
/* base photo again (no 3D model) with the hero window's blue light behind it */
#mb .b4 .b4st.bst:has(img.b4base){background:radial-gradient(ellipse 70% 60% at 50% 52%,#d8f0ff 0%,#7cc4ff 16%,#3a80e8 34%,#2238a0 56%,#161c52 80%,#0e1230 100%)!important;box-shadow:inset 0 0 0 2px #d8a840,inset 0 0 18px #000a}
#mb .b4 .b4st.bst:has(img.b4base)::before{background:repeating-linear-gradient(0deg,#ffffff08 0 14px,transparent 14px 28px),repeating-linear-gradient(90deg,#00000014 0 1px,transparent 1px 34px)}
#mb .b4 .b4st.bst:has(img.b4base)::after{content:"";position:absolute;left:50%;top:46%;width:150%;height:150%;transform:translate(-50%,-50%);background:repeating-conic-gradient(from 0deg,#bfe4ff22 0 4deg,transparent 4deg 16deg);-webkit-mask:radial-gradient(circle,#000 8%,transparent 46%);mask:radial-gradient(circle,#000 8%,transparent 46%);animation:pla_rot 22s linear infinite;pointer-events:none;z-index:0}
#mb .b4 .b4st.bst img.b4base{z-index:1;filter:drop-shadow(0 0 7px #8fd0ff) drop-shadow(0 6px 6px #000a)}
/* heroes: no shadow under them (only the blue glow) */
#mb .b4 .b4st img.b4hero{filter:drop-shadow(0 0 7px #8fd0ff)!important}
`;document.head.appendChild(st);
 /* heroes stand ON the platform: the picture's lowest solid row (feet / tail) is moved to the middle of the platform's top */
 const FB={};
 function feetOf(im){const k=im.currentSrc||im.src;if(k in FB)return FB[k];FB[k]=null;try{const c=document.createElement('canvas'),w=c.width=im.naturalWidth,h=c.height=im.naturalHeight;if(!w||!h)return null;
   const x=c.getContext('2d',{willReadFrequently:true});x.drawImage(im,0,0);const d=x.getImageData(0,0,w,h).data;let y=h-1;
   for(;y>0;y--){let n=0;for(let i=0;i<w;i++)if(d[(y*w+i)*4+3]>60)n++;if(n>=3)break}FB[k]=(y+1)/h}catch(e){FB[k]=.97}return FB[k]}
 function feet(){try{const st=document.querySelector('#mb .b4st:not(.bst)');if(!st)return;const im=st.querySelector('img.b4hero'),pd=st.querySelector('img.b4ped');if(!im||!pd||!im.complete||!im.naturalWidth)return;
   const fb=feetOf(im);if(fb==null)return;const cur=parseFloat(im.dataset.fy||0)||0,r=im.getBoundingClientRect(),p=pd.getBoundingClientRect();if(!r.height||!p.height)return;
   const z=r.height/(im.offsetHeight||r.height)||1;const fy=r.top+r.height*fb,ty=p.top+p.height*.30;let dy=cur+(ty-fy)/z;if(Math.abs(dy-cur)<.4)return;
   im.dataset.fy=dy.toFixed(1);im.style.setProperty('translate','0 '+dy.toFixed(1)+'px','important')}catch(e){}}
 setInterval(feet,400);try{new MutationObserver(()=>setTimeout(feet,30)).observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:['style','src']})}catch(e){}

 /* ---------- your hand: a burned card slowly burns away; a card lost any other way cracks and breaks ---------- */
 (function hw(){if(typeof render!=='function'||typeof play!=='function'||typeof log!=='function'){setTimeout(hw,400);return}
  const key=c=>c?(c.id||c.n||'?')+(c.sp?'*':''):'';
  let last=[],lastG=null,skip=[],burnT=0;
  const flag=t=>{if(/burn/i.test(String(t||''))&&!/burning (tile|row)|burn hurts|burn damage/i.test(String(t||'')))burnT=Date.now()+1800};
  const _lg=log;log=function(t){flag(t);return _lg.apply(this,arguments)};
  if(typeof lab==='function'){const _lb=lab;lab=function(i,L){try{if(i===0)(L||[]).forEach(x=>flag(x&&x[0]))}catch(e){}return _lb.apply(this,arguments)}}
  const _pl=play;play=function(i,ci){try{if(i===0&&P&&P[0]&&P[0].hand[ci])skip.push(key(P[0].hand[ci]))}catch(e){}return _pl.apply(this,arguments)};
  if(typeof sy==='function'){const _sy=sy;sy=function(){try{const c=P[0].hand[FT.sell];if(c)skip.push(key(c))}catch(e){}return _sy.apply(this,arguments)}}
  const _rd=render;render=function(){let snap=null;try{const h=document.getElementById('hand');if(h&&P&&P[0]&&typeof gid!=='undefined'&&gid===lastG&&!over)snap=[...h.children].map((e,j)=>({e,k:last[j],r:e.getBoundingClientRect()}))}catch(e){}
   const out=_rd.apply(this,arguments);
   try{if(!P||!P[0])return out;const now=P[0].hand.map(key);
    if(snap&&gid===lastG){const cnt={};now.forEach(k=>cnt[k]=(cnt[k]||0)+1);skip.forEach(k=>cnt[k]=(cnt[k]||0)+1);
     const gone=[];snap.forEach(x=>{if(!x.k||!x.r.width||/^sp_/.test(x.k))return;if(cnt[x.k]>0)cnt[x.k]--;else gone.push(x)});
     const burn=Date.now()<burnT;gone.forEach((x,n)=>setTimeout(()=>fxCard(x,burn),n*120))}
    skip=[];last=now;lastG=gid}catch(e){}return out};
  /* the card's looks come from "#hand .c" rules: the copies live in a second, click-through "#hand" box laid over the screen
     (added at the end of the page, so getElementById('hand') still finds the real hand) */
  function gh(){let b=document.querySelector('body>.hghost');if(!b){b=document.createElement('div');b.id='hand';b.className='hghost';document.body.appendChild(b)}return b}
  function cl(e){const c=e.cloneNode(true);c.removeAttribute('data-ci');c.removeAttribute('id');return c}
  function fxCard(x,burn){try{const r=x.r,g=cl(x.e);g.removeAttribute('id');g.className+=' hfx';g.style.cssText+=';position:fixed!important;left:'+r.left+'px!important;top:'+r.top+'px!important;width:'+r.width+'px!important;height:'+r.height+'px!important;margin:0!important;z-index:9300;pointer-events:none;transform:none!important;animation-delay:0s';
    if(burn){g.classList.add('hburn');gh().appendChild(g);const ed=document.createElement('i');ed.className='hbe';g.appendChild(ed);
     for(let j=0;j<9;j++){const p=document.createElement('i');p.className='hemb';p.style.left=(8+Math.random()*84)+'%';p.style.animationDelay=(Math.random()*1.1)+'s';g.appendChild(p)}
     setTimeout(()=>g.remove(),2600);return}
    /* crack: lines appear, then three pieces split and fall */
    const W=r.width,H=r.height,sv=`<svg class="hcr" viewBox="0 0 100 140" preserveAspectRatio="none"><path d="M52 0 L46 28 L58 44 L41 70 L55 92 L47 140 M46 28 L22 38 L10 55 M58 44 L80 52 L96 48 M41 70 L20 84 L4 92 M55 92 L78 104 L92 120" /></svg>`;
    const box=document.createElement('div');box.className='hcbox';box.style.cssText='position:fixed;left:'+r.left+'px;top:'+r.top+'px;width:'+W+'px;height:'+H+'px;z-index:9300;pointer-events:none';
    const polys=['0 0,52% 0,46% 20%,58% 31%,41% 50%,0 60%','52% 0,100% 0,100% 34%,58% 31%,46% 20%','0 60%,41% 50%,58% 31%,100% 34%,100% 74%,55% 66%,47% 100%,0 100%','55% 66%,100% 74%,100% 100%,47% 100%'];
    const mv=[[-18,40,-14],[16,30,12],[-6,70,-6],[20,60,18]];
    polys.forEach((p,j)=>{const c=cl(x.e);c.style.cssText+=';position:absolute!important;inset:0!important;margin:0!important;width:100%!important;height:100%!important;transform:none;clip-path:polygon('+p+')';c.className+=' hpiece';
     c.style.setProperty('--dx',mv[j][0]+'px');c.style.setProperty('--dy',mv[j][1]+'px');c.style.setProperty('--dr',mv[j][2]+'deg');box.appendChild(c)});
    box.insertAdjacentHTML('beforeend',sv);gh().appendChild(box);setTimeout(()=>box.remove(),2050)}catch(e){}}
  window.__hfx=(e,burn,r)=>fxCard({e,r:r||e.getBoundingClientRect()},burn);
  const st2=document.createElement('style');st2.textContent=`
.hghost{position:fixed!important;inset:0!important;width:auto!important;height:auto!important;display:block!important;background:none!important;border:0!important;box-shadow:none!important;padding:0!important;margin:0!important;transform:none!important;pointer-events:none!important;z-index:9300!important;overflow:visible!important;opacity:1!important;visibility:visible!important;filter:none!important;clip-path:none!important;-webkit-mask:none!important;mask:none!important;zoom:1!important}
.hfx.hburn{overflow:visible;animation:hBurn 2.4s ease-in forwards!important}
@keyframes hBurn{0%{clip-path:inset(-20% -20% 0 -20%);filter:none}15%{filter:sepia(.4) saturate(1.6) brightness(1.1)}60%{filter:sepia(.9) saturate(2) brightness(.7) contrast(1.2)}100%{clip-path:inset(-20% -20% 104% -20%);filter:sepia(1) brightness(.35)}}
.hfx.hburn .hbe{position:absolute;left:-10%;right:-10%;height:16%;bottom:-8%;background:radial-gradient(ellipse at 50% 50%,#fff3b0 0,#ffb02a 35%,#ff4a0a 60%,transparent 75%);filter:blur(2px);pointer-events:none;animation:hEdge 2.4s ease-in forwards}
@keyframes hEdge{to{bottom:96%}}
.hfx.hburn .hemb{position:absolute;bottom:0;width:5px;height:5px;border-radius:50%;background:#ffcf4a;box-shadow:0 0 6px #ff7a1a;animation:hEmb 1s ease-out infinite;opacity:0}
@keyframes hEmb{0%{transform:translate(0,0);opacity:0}15%{opacity:1}100%{transform:translate(6px,-60px);opacity:0}}
.hcbox .hpiece{animation:hFall 1.2s .7s cubic-bezier(.4,0,.8,.6) forwards!important}
@keyframes hFall{to{transform:translate(var(--dx),var(--dy)) rotate(var(--dr));opacity:0}}
.hcbox .hcr{position:absolute;inset:0;width:100%;height:100%;z-index:5;fill:none;stroke:#fff;stroke-width:1.6;stroke-linecap:round;filter:drop-shadow(0 0 1px #000) drop-shadow(0 0 2px #000);stroke-dasharray:320;stroke-dashoffset:320;animation:hCrack .65s ease-out forwards,hCrackOut .4s 1.2s forwards}
@keyframes hCrack{to{stroke-dashoffset:0}}@keyframes hCrackOut{to{opacity:0}}`;document.head.appendChild(st2);
 })();
}catch(e){console.warn('v5 play16',e)}})();
