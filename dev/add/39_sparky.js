/* ===== v4 (27 Nov): Sparky on the menus — a short hello the first time each page is opened, and a nap when the menu is left alone ===== */
(function w(){if(typeof menu!=='function'||typeof SV==='undefined'||!window.__MASC){setTimeout(w,500);return}try{
 const M=window.__MASC,NAME='Sparky';
 const TIP={shop:['cheer','Welcome to the <b>Shop</b>! New hero shards and base blueprints show up here a few times a day — spend gold or gems to grab them.'],
  coll:['think','This is your <b>Arsenal</b>. Use shards to power up your heroes’ gear, blueprints to level your bases, and build your <b>deck</b> of dice cards.'],
  comm:['star','<b>Social</b>! Add friends, send them gold gifts, join a <b>guild</b> for extra perks, and check your mail.'],
  jour:['hold','<b>Quests</b>! Claim your daily login gift, finish daily quests and unlock achievements for gold and gems.']};
 const st=document.createElement('style');st.textContent=`
#sp4{position:fixed;left:50%;transform:translateX(-50%);bottom:calc(env(safe-area-inset-bottom,0px) + 112px);z-index:30;width:min(360px,92vw);display:flex;align-items:flex-end;gap:6px;animation:sp4in .45s cubic-bezier(.3,1.4,.5,1) both}
@keyframes sp4in{from{transform:translate(-50%,40px);opacity:0}}
#sp4 img{width:86px;flex:none;filter:drop-shadow(0 4px 4px #0009);animation:mscB 2.4s ease-in-out infinite}
#sp4 .bb{flex:1;background:linear-gradient(#26305a,#161c3a);border:2.5px solid #e8b84e;border-radius:14px;padding:8px 10px 8px;color:#fff;font:500 13px/1.35 system-ui,sans-serif;box-shadow:0 0 0 1.5px #3a2208,0 6px 12px #000b;position:relative}
#sp4 .bb:before{content:'';position:absolute;left:-10px;bottom:18px;border:8px solid transparent;border-right:10px solid #e8b84e;border-left:0}
#sp4 .bb i{display:block;font:400 14px 'Lilita One',system-ui,sans-serif;font-style:normal;color:#ff9a3c;margin-bottom:2px}
#sp4 .bb b{color:#ffd76a}
#sp4 .bb button{display:block;margin:6px 0 0 auto;padding:4px 16px;border-radius:10px;border:2px solid #7a4a0e;background:linear-gradient(#ffe9a6,#f5c242 50%,#d4901c);font:400 14px 'Lilita One',system-ui,sans-serif;color:#3a2006}
#sp4n{position:fixed;left:50%;top:50%;transform:translate(-50%,-50%);z-index:29;width:min(300px,82vw);display:flex;flex-direction:column;align-items:center;pointer-events:auto;animation:sp4in2 .6s ease-out both}
@keyframes sp4in2{from{opacity:0;margin-top:20px}}
#sp4n .zw{position:relative;width:132px}
#sp4n img{width:100%;display:block;filter:drop-shadow(0 4px 4px #0009)}
#sp4n span{position:absolute;right:8px;top:-12px;font:400 22px 'Lilita One',system-ui,sans-serif;color:#cfe4ff;text-shadow:0 2px 0 #0008;animation:zz 2.2s ease-in-out infinite}
#sp4n .zb{position:relative;margin-top:10px;background:linear-gradient(#26305a,#161c3a);border:2.5px solid #e8b84e;border-radius:14px;padding:9px 12px;color:#fff;font:600 13.5px/1.35 system-ui,sans-serif;text-align:center;box-shadow:0 4px 10px #0008;animation:sp4in2 .45s ease-out both}
#sp4n .zb:before{content:"";position:absolute;left:50%;top:-9px;margin-left:-8px;border:8px solid transparent;border-top:0;border-bottom:9px solid #e8b84e}
@keyframes zz{0%{opacity:0;transform:translate(0,6px) scale(.7)}40%{opacity:1}100%{opacity:0;transform:translate(10px,-16px) scale(1.15)}}
/* 16 Dec (Pix): landscape (PC) — the menu is zoomed up (--lsz), so Sparky and the "?" page guide are scaled the same; the guide box stays in one place */
html.ls5 #sp4{scale:var(--lsz,1);transform-origin:50% 100%;bottom:calc(var(--lsz,1) * 100px)}
html.ls5 #sp4n{scale:var(--lsz,1)}
html.ls5 #tut4 .bx{scale:var(--lsz,1);transform-origin:50% 100%;top:auto!important;bottom:calc(var(--lsz,1) * 8px);transition:none}
html.ls5 #tut4 .ar{scale:var(--lsz,1)}`;document.head.appendChild(st);
 const guide=()=>{const t4=document.getElementById('tut4');if(t4&&t4.style.display==='block')return true;return [...document.body.children].some(e=>e.id!=='menu'&&e.id!=='app'&&e.offsetParent!==null&&/Tap to continue|اضغط للمتابعة|اضغط للإنهاء/i.test(e.textContent||''))};
 const inMenu=()=>{const m=document.getElementById('menu');return !(window.__nmHold&&__nmHold())&&m&&m.style.display==='flex'&&!document.querySelector('#menu .mpop,#tut3[style*="flex"],#v3wel[style*="flex"]')&&!guide()};
 let TK='',TS=0,TO=0;const close=()=>{const e=document.getElementById('sp4');if(e)e.remove()};
 window.__sp4Close=close;
 const show=k=>{close();const t=TIP[k];if(!t)return;const d=document.createElement('div');d.id='sp4';d.innerHTML='<img alt="" src="'+(M[t[0]]||M.hold)+'"><div class="bb"><i>'+NAME+'</i><span>'+t[1]+'</span><button onclick="__sp4Close()">Got it!</button></div>';document.body.appendChild(d)};
 setInterval(()=>{try{if(!inMenu()||!SV.m1){close();TO=Date.now();return}SV.sp4=SV.sp4||{};const k=typeof tab!=='undefined'?tab:'';
  const cur=document.getElementById('sp4');if(cur&&cur.dataset.k&&cur.dataset.k!==k)close();
  /* 2 Dec: the page's own guide (spotlight tutorial) plays first and must have ended; then Sparky, a moment later */
  if(k!==TK){TK=k;TS=Date.now()}const ov=[...document.querySelectorAll('[id^="tut"]')].some(e=>e.style.display!=='none'&&getComputedStyle(e).display!=='none'&&e.offsetParent!==null);
  if(ov){TO=Date.now();return}if(Date.now()-TS<1500||Date.now()-TO<1000||(SV.mt&&!SV.mt[k]&&Date.now()-TS<4000))return;
  if(TIP[k]&&!SV.sp4[k]&&!document.getElementById('sp4')){SV.sp4[k]=1;try{sv()}catch(e){}show(k);const e=document.getElementById('sp4');if(e)e.dataset.k=k}}catch(e){}},700);
 /* nap: 45 s with no touches on the menu */
 let last=Date.now();['pointerdown','keydown','wheel','touchstart'].forEach(ev=>addEventListener(ev,()=>{last=Date.now();const n=document.getElementById('sp4n');if(n)n.remove()},{passive:true,capture:true}));
 setInterval(()=>{try{const n=document.getElementById('sp4n');if(!inMenu()||document.getElementById('sp4')){if(n)n.remove();return}
  if(!n&&Date.now()-last>120000&&M.sleep){const d=document.createElement('div');d.id='sp4n';d.innerHTML='<div class="zw"><img alt="" src="'+M.sleep+'"><span>z</span></div><div class="zb"></div>';document.body.appendChild(d);say(d)}
  /* a new cheeky line every 14 s while still idle */
  else if(n&&Date.now()-(n.__t||0)>14000)say(n)}catch(e){}},1000);
 /* 2 Dec: idle lines (approved by Pix) */
 const ZL=['They say when a player goes idle, a Barbie somewhere loses a slipper.','Once every blue moon, when a dove takes flight, a player gets a visit from a cheeky dragon.','Sleeping? And here I was waiting for you. Guess I’ll just drain your battery then.','Look at you, leaving your phone while there’s an actual dice war to be had.','QUICK! LOOK BEHIND YOU!!','The wheels on the bus go round and round. Round and round. Round and round.','I counted the pixels on your screen. All of them. Twice.','If you don’t tap something soon, I’m eating your gold. Nom.','Fun fact: dice can’t roll themselves. Believe me, I tried.','Are you blinking really slowly, or are you gone?','I’ve started naming your heroes. The knight is now called Gary.','Hello? Is this thing on? *tap tap*','Your enemy is out there training right now. Just saying.','I’ll just sit here. Quietly. Very quietly. VERY quietly.','Legend says if you stay idle long enough, the dice start rolling 1s forever.','Psst. The shop has new stuff. Don’t tell anyone I told you.','One more minute and I’m changing your name to SleepyPants.','Is it snack time? Did you go get snacks? Bring me one.','I was promised adventure. This is not adventure.','*yawns in dragon*'];
 let zi=-1;function say(d){const b=d.querySelector('.zb');if(!b)return;let i;do{i=Math.floor(Math.random()*ZL.length)}while(i===zi&&ZL.length>1);zi=i;b.textContent=ZL[i];b.style.animation='none';void b.offsetWidth;b.style.animation='';d.__t=Date.now()}
}catch(e){console.warn('v4 sparky menus',e)}})();
