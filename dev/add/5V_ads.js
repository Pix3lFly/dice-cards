/* v5 (10 Dec, Pix): "watch an ad" buttons — for now pressing one counts as a watched ad (real ads come in a later version).
   Shop → Gold & Gems: free gold (+100) and free gems (+3), 3 of each per day.
   End-of-match window: "Watch ad · Double rewards" once per match (gold, gems, shards and blueprints won in that match).
   window.__ADS=0 hides all ad buttons. window.__adShow(cb) is the single place to plug a real ad SDK in later: call cb(true) when the ad was watched. */
(function w(){if(typeof SV==='undefined'||typeof menu!=='function'||typeof fin!=='function'||!document.getElementById('ov')||!document.querySelector('script#v4_58_win6')){setTimeout(w,400);return}
try{
 const GOLD=100,GEMS=3,PERDAY=3;
 const note=t=>{try{const n=document.createElement('div');n.className='m3note';n.textContent=t;document.body.appendChild(n);setTimeout(()=>n.remove(),2000)}catch(e){}};
 const U=()=>window.__U||{};
 window.__adShow=window.__adShow||function(cb){/* placeholder: no real ad yet */setTimeout(()=>cb(true),250)};
 const day=()=>Math.floor(Date.now()/864e5);
 const AD=()=>{let a=SV.adD;if(!a||a.d!==day())a=SV.adD={d:day(),g:0,m:0};return a};
 let busy=false;
 window.__adFree=function(k){if(busy)return;const a=AD(),n=k==='g'?a.g:a.m;if(n>=PERDAY){note('No more today — come back tomorrow!');return}busy=true;
  /* 19 Dec (Pix): the first one each day is free (no ad), the next two need an ad */
  (n===0?(cb=>cb(true)):window.__adShow)(ok=>{busy=false;if(!ok)return;const a2=AD();if(k==='g'){a2.g++;SV.gold=(SV.gold||0)+GOLD;note('+'+GOLD+' gold!')}else{a2.m++;SV.gems=(SV.gems||0)+GEMS;note('+'+GEMS+' gems!')}
   try{snd(880,.08,'triangle')}catch(e){}try{sv()}catch(e){}/* 25 Dec (Pix): the shop keeps its scroll place after the claim (menu() rebuilds .spn2 at the top) */const sp0=document.querySelector('#mb .spn2'),y0=sp0?sp0.scrollTop:0;try{menu()}catch(e){}    if(y0>0){let t0=performance.now();const put=()=>{const s=document.querySelector('#mb .spn2');if(s&&Math.abs(s.scrollTop-y0)>2&&performance.now()-t0<700)s.scrollTop=y0};put();requestAnimationFrame(put);[60,200,450].forEach(t=>setTimeout(put,t))}})};
 const card=(k,img,lbl)=>{const a=AD(),left=PERDAY-(k==='g'?a.g:a.m);
  const n=PERDAY-left;
  return '<div class="ocd ad5'+(n===0&&left>0?' adfr':'')+'"><i class="pc pc1"></i><i class="pc pc2"></i><i class="pc pc3"></i><i class="pc pc4"></i>'+(n===0&&left>0?'<i class="addot"></i>':'')+'<span class="adtv">'+(n===0&&left>0?'🎁 Free':'📺 Free')+'</span><div class="otop"><div class="omed big"><img alt="" src="'+img+'"></div></div><div class="onm">'+lbl+'</div>'+
   '<button class="opr adb'+(n===0&&left>0?' fr':'')+'" '+(left>0?'':'disabled ')+'onclick="__adFree(\''+k+'\')">'+(n===0&&left>0?'FREE<i class="addot bd"></i>':'▶ Watch ad')+'</button><small class="adl">'+(left>0?left+' left today':'Come back tomorrow')+'</small></div>'};
 function shop(){try{if(window.__ADS===0||typeof tab==='undefined'||tab!=='shop')return;const sp=document.querySelector('#mb .spn2');if(!sp||!sp.querySelector('.gpk3')||sp.querySelector('.adrw'))return;
  const g=sp.querySelector('.gpk3')||sp.querySelector('.ogr');if(!g)return;
  g.insertAdjacentHTML(g.classList.contains('gpk3')?'afterend':'beforebegin','<div class="adrw ogr c3">'+card('g',U().coin||'',GOLD+' gold')+card('m',U().gem||'',GEMS+' gems')+'</div>')}catch(e){console.warn('ads shop',e)}}
 const _m=menu;menu=function(){const r=_m.apply(this,arguments);shop();return r};setInterval(shop,700);
 /* red dot while today's free gold or gems is still unclaimed: Shop button, Gold & Gems tab, and the card itself */
 setInterval(()=>{try{const a=AD(),on=window.__ADS!==0&&(a.g===0||a.m===0);
  const nb=[...document.querySelectorAll('#nv button')].find(b=>/'shop'/.test(b.getAttribute('onclick')||''));
  if(nb){const d=nb.querySelector(':scope>.v4d');if(on&&!d)nb.insertAdjacentHTML('beforeend','<i class="v4d"></i>');if(!on&&d)d.remove()}
  const tb=document.querySelector('#mb .stb[onclick*="gg"]');if(tb){const d=tb.querySelector(':scope>.v4d');if(on&&!d)tb.insertAdjacentHTML('beforeend','<i class="v4d tb"></i>');if(!on&&d)d.remove()}}catch(e){}},700);

 /* ---------- end of match: double rewards ---------- */
 let pre=null,used=false;
 const cp=o=>JSON.parse(JSON.stringify(o||{}));
 const _f=fin;fin=function(){const real=typeof mode!=='undefined'&&mode!=='train';
  try{document.querySelectorAll('#ov .ad6').forEach(e=>e.remove())}catch(e){}pre=real?{g:SV.gold||0,m:SV.gems||0,sh:cp(SV.sh),bs:cp(SV.bs)}:null;used=false;const r=_f.apply(this,arguments);let n=0;const iv=setInterval(()=>{n++;try{addBtn()}catch(e){}const ov=document.getElementById('ov');if(n>60||(ov&&ov.querySelector('.ad6')))clearInterval(iv)},300);return r};
 const gain=()=>{if(!pre)return null;const d={g:Math.max(0,(SV.gold||0)-pre.g),m:Math.max(0,(SV.gems||0)-pre.m),sh:{},bs:{}};let any=d.g+d.m;
  Object.keys(SV.sh||{}).forEach(h=>{const x=(SV.sh[h]||0)-(pre.sh[h]||0);if(x>0){d.sh[h]=x;any+=x}});Object.keys(SV.bs||{}).forEach(b=>{const x=(SV.bs[b]||0)-(pre.bs[b]||0);if(x>0){d.bs[b]=x;any+=x}});return any>0?d:null};
 function addBtn(){try{if(window.__ADS===0||used)return;const ov=document.getElementById('ov');if(!ov||ov.style.display==='none')return;const w6=ov.querySelector('.w6');
  if(w6&&/w6f/.test(w6.className))return;/* forfeit: no rewards */
  if(!gain())return;
  const host=w6||ov.querySelector('.ov3');if(!host||ov.querySelector('.ad6'))return;
  const b=document.createElement('button');b.className='ad6';b.innerHTML='📺 Watch ad · <b>Double rewards</b>';
  if(w6){b.classList.add('fl');const pos=()=>{if(!b.isConnected){clearInterval(pv);return}const c=w6.querySelector('.bh6'),r=(c||w6).getBoundingClientRect(),o=ov.getBoundingClientRect(),z=parseFloat(getComputedStyle(ov).zoom)||1,h=b.getBoundingClientRect().height;const side=innerWidth>innerHeight&&c;b.classList.toggle('side',!!side);
   if(side){/* 16 Dec (Pix): landscape has no room above Continue — sit right of the window, level with Continue */const wr=w6.getBoundingClientRect();b.style.top=((r.top+r.height/2-o.top-h/2)/z)+'px';b.style.left=((wr.right-o.left)/z+10)+'px'}
   else{b.style.left='';
    /* 16 Dec (Pix): with 4 reward rows the button covered the last row — the rows are shrunk (from the top) until the button fits
       between the last row and Continue, and the button sits in the middle of that gap */
    const rw=w6.querySelector('.rows6'),rs=w6.querySelectorAll('.r6');
    if(c&&rw&&rs.length){const t0=rw.getBoundingClientRect().top,sc0=parseFloat(rw.dataset.adsc||1),last=rs[rs.length-1].getBoundingClientRect().bottom,full=(last-t0)/sc0,room=r.top-t0-h-10;
     const sc=Math.max(.6,Math.min(1,room/full));if(Math.abs(sc-sc0)>.005){rw.dataset.adsc=sc;rw.style.transformOrigin='50% 0';rw.style.transform=sc<1?'scale('+sc+')':''}
     const lb=t0+full*sc;b.style.top=((lb+r.top)/2-o.top-h/2)/z+'px'}
    else b.style.top=(c?(r.top-o.top-h)/z-4:(r.bottom-o.top)/z+6)+'px'}};const pv=setInterval(pos,400);setTimeout(pos,0)}
  else{const bt=host.querySelector('.bt3');if(bt)bt.parentNode.insertBefore(b,bt)}
  b.onclick=e=>{e.stopPropagation();if(used)return;b.disabled=true;window.__adShow(ok=>{if(!ok){b.disabled=false;return}const d=gain();if(!d)return;used=true;
   SV.gold=(SV.gold||0)+d.g;SV.gems=(SV.gems||0)+d.m;SV.sh=SV.sh||{};SV.bs=SV.bs||{};Object.entries(d.sh).forEach(([h,x])=>{SV.sh[h]=(SV.sh[h]||0)+x});Object.entries(d.bs).forEach(([k,x])=>{SV.bs[k]=(SV.bs[k]||0)+x});
   try{sv()}catch(e){}try{snd(880,.1,'triangle')}catch(e){}
   /* show the doubled numbers */
   host.querySelectorAll('.r6').forEach(r=>{const lb=(r.querySelector('.lb')||{}).textContent||'',vl=r.querySelector('.vl');if(!vl)return;if(/gold|gem|shard|blueprint|ذهب|جوهر|شظ|مخطط/i.test(lb)){const v=+vl.dataset.v||0;if(v>0){vl.dataset.v=v*2;vl.textContent='+'+v*2;vl.classList.add('x2');const L=r.querySelector('.lb');if(L&&!L.dataset.x2){L.dataset.x2=1;L.insertAdjacentHTML('beforeend',' <span class="x2t">x2</span>')}}}});
   b.classList.add('done');b.disabled=true;b.innerHTML='✓ Claimed'})};
  (w6?ov:host).appendChild(b)}catch(e){console.warn('ads end',e)}}
 window.__adBtn=addBtn;window.__adDbg=()=>({pre,used,gain:gain(),mode:typeof mode!=='undefined'?mode:'?'});

 const st=document.createElement('style');st.textContent=`
#mb .adrw{margin:10px 0 8px}
#mb .adrw.ogr.c3{grid-template-columns:repeat(2,minmax(0,1fr))!important}
#mb .ocd.ad5 .addot{position:absolute;top:-5px;right:-5px;width:14px;height:14px;border-radius:50%;background:#ff3b30;border:2px solid #fff;box-shadow:0 1px 3px #0008;z-index:4;pointer-events:none}
#mb .ogr .ocd.ad5 .opr.adb.fr{position:relative!important;overflow:visible!important}
#mb .ocd.ad5 .opr.adb .addot.bd{top:-6px;right:-6px;width:13px;height:13px}
#mb .ogr .ocd.ad5 .opr.adb.fr{background:linear-gradient(#ffe38e,#f0b43a 60%,#d8901e)!important;border-color:#8a5f17!important;color:#fff!important;-webkit-text-stroke:2px #7a3f00;paint-order:stroke fill;font-size:16px!important}
#ov .w6 .x2t{color:#7dff8a;font-weight:inherit}
html.ls5 body #menu.v2 #mb>.spn2:has(>.adrw){overflow-y:auto!important;overscroll-behavior:contain;scrollbar-width:thin;scrollbar-color:#e8b84e #0000}
html.ls5 #mb .spn2:has(.adrw)::-webkit-scrollbar{width:6px}html.ls5 #mb .spn2:has(.adrw)::-webkit-scrollbar-thumb{background:#e8b84e;border-radius:3px}
#mb .ocd.ad5{position:relative}
#mb .ocd.ad5 .adtv{position:absolute;top:-7px;left:50%;transform:translateX(-50%);z-index:2;white-space:nowrap;font:400 12px 'Lilita One',system-ui,sans-serif;color:#fff;background:linear-gradient(#5fd06a,#2e9a3c);border:1.5px solid #1d5a24;border-radius:8px;padding:1px 8px;box-shadow:0 2px 0 #0006}
#mb .ogr .ocd.ad5 .opr.adb{background:linear-gradient(#7de08a,#38a84a 60%,#2a8a3a)!important;border-color:#1d5a24!important;color:#fff!important;text-shadow:0 1px 0 #0008;font-size:14px!important;white-space:nowrap}
#mb .ogr .ocd.ad5 .opr.adb[disabled]{filter:grayscale(.7);opacity:.7}
#mb .ocd.ad5 .adl{display:block;text-align:center;font:700 10.5px system-ui;color:#e8dcc0cc;margin-top:3px}
#ov .ad6.fl{position:absolute;left:50%;transform:translateX(-50%);z-index:99!important;pointer-events:auto!important;padding:4px 14px!important;font-size:13.5px!important;margin:0!important;opacity:1!important;animation:ad6p 1.6s ease-in-out infinite!important}
#ov .ad6.fl.done{animation:none!important}
.ad6.fl.side{transform:none!important;white-space:normal!important;max-width:170px;text-align:center;line-height:1.15}
#ov .ad6{height:auto;padding:7px 16px;border-radius:12px;border:2px solid #1d5a24;background:linear-gradient(#7de08a,#38a84a 60%,#2a8a3a);color:#fff;font:400 15px 'Lilita One',system-ui,sans-serif;text-shadow:0 1px 0 #0008;box-shadow:inset 0 2px 0 #c8ffd0,0 3px 6px #0008;cursor:pointer;white-space:nowrap;animation:ad6p 1.6s ease-in-out infinite}
#ov .ad6 b{font-weight:400;color:#fff6b0}
#ov .ad6.done{animation:none;background:linear-gradient(#ffe38e,#e9ac2e);border-color:#8a5f17;color:#3a2508;text-shadow:none}
#ov .ad6[disabled]:not(.done){opacity:.7}
#ov .ov3 .ad6{display:block;margin:6px auto}
#ov .w6 .vl.x2{color:#9bff8a!important}
@keyframes ad6p{0%,100%{transform:translateX(-50%) scale(1)}50%{transform:translateX(-50%) scale(1.05)}}
#ov .ov3 .ad6{animation:none}`;document.head.appendChild(st);

 (function arw(){const D=window.__ARD;if(!D){setTimeout(arw,500);return}const add=(k,v)=>{if(!D[k])D[k]=v};
  [['📺 Free','📺 مجانًا'],['🎁 Free','🎁 مجانًا'],['FREE','مجانًا'],['▶ Watch ad','▶ شاهد إعلانًا'],['# left today','# متبقية اليوم'],['Come back tomorrow','عُد غدًا'],['No more today — come back tomorrow!','لا مزيد اليوم — عُد غدًا!'],
   ['📺 Watch ad · <b>Double rewards</b>','📺 شاهد إعلانًا · <b>ضاعف المكافآت</b>'],['✓ Rewards doubled!','✓ تمت مضاعفة المكافآت!'],['+# gold!','+# ذهب!'],['+# gems!','+# جواهر!'],['# gold','# ذهب'],['# gems','# جواهر']].forEach(([a,b])=>add(a,b))})();
}catch(e){console.warn('v5 ads',e)}})();
