/* ===== v5 (4 Dec): Pix's new victory / defeat / forfeit windows (art cut from his designs: m/win6.js, dev/tools/ui6_build.py).
   The old end window (#ov .ov3, v3_46 + 38_end) is still built by fin() and keeps all the reward logic; right after it is built, its
   title, subtitle, reward rows, message and rank bar are copied into the new art, and the old one is hidden.
   Also: Menu → Leave game during a match now ends it with a window: before turn 5 the FORFEIT window (no rewards, the old forfeit rule),
   from turn 5 the DEFEAT window (normal loss rewards). window.__W6=0 shows the old end window. ===== */
(function(){try{
let ask=0,ready=false;
function prep(){const D=window.__W6I;if(!D)return;Promise.all(Object.values(D).map(u=>{const i=new Image();i.src=u;(window.__W6C=window.__W6C||[]).push(i);return i.decode?i.decode().catch(()=>{}):Promise.resolve()})).then(()=>{ready=true})}
function load(){if(ask||window.__W6I)return;ask=1;const s=document.createElement('script');s.src='m/win6.js?v=1';s.onload=prep;s.onerror=()=>{ask=0;setTimeout(load,3000)};document.head.appendChild(s)}
load();
const st=document.createElement('style');st.textContent=`
/* the old end-window rules style every div inside #ov (dark box, gold border, padding, trophy ::before) and hide extra divs — undo them for the new window */
#ov.e3.w6on>div.w6{display:block!important}
#ov>div.w6{padding:0!important;min-width:0!important;max-width:none!important;background:none!important;border:0!important;box-shadow:none!important;border-radius:0!important}
#ov.win>div.w6::before,#ov.lose>div.w6::before{display:none!important}
#ov .w6 div{background:none;border:0;padding:0;border-radius:0;box-shadow:none;min-width:0;max-width:none;text-align:center}
#ov.w6on>.ov3{display:none!important}
#ov.w6on{background:#000a!important}
#ov .w6{position:relative;container-type:inline-size;width:min(calc(100vw - 8px),440px);margin:0 auto;user-select:none;-webkit-user-select:none;flex:none;animation:w6in .28s cubic-bezier(.3,1.4,.5,1)}
@keyframes w6in{from{transform:scale(.8);opacity:0}to{transform:none;opacity:1}}
#ov .w6>*{position:absolute;box-sizing:border-box}
#ov .w6 .a6{position:relative;display:block;width:100%;height:auto;pointer-events:none}
#ov .w6 .tx6{display:flex;align-items:center;justify-content:center;white-space:nowrap;font-family:'Lilita One',system-ui,sans-serif;font-weight:400;line-height:1;text-align:center}
#ov .w6 .sub6{color:#4a2810;font-size:5.6cqw}
#ov .w6 .msg6{color:#fff3d8;font-size:3.9cqw;white-space:normal;filter:drop-shadow(0 .3cqw 0 #5a3414) drop-shadow(0 0 .25cqw #5a3414)}
#ov .w6 .bt6{color:#4a2406;font-size:8.2cqw;cursor:pointer;pointer-events:auto;filter:drop-shadow(0 .25cqw 0 #ffe9a0)}
#ov .w6 .bh6{cursor:pointer;pointer-events:auto;z-index:2;border-radius:6cqw}
#ov .w6 .bh6:active~.bt6,#ov .w6 .bh6:active{transform:translateY(.4cqw)}
#ov .w6 .rows6{display:flex;flex-direction:column;justify-content:center}
#ov .w6 .r6{position:relative;display:flex;align-items:center;background-size:100% 100%;background-repeat:no-repeat;flex:none;opacity:0;transform:translateY(1.5cqw);animation:r6in .3s ease-out forwards}
@keyframes r6in{to{opacity:1;transform:none}}
#ov .w6 .r6 .ic{position:absolute;display:flex;align-items:center;justify-content:center}
#ov .w6 .r6 .ic img{max-width:100%;max-height:100%;object-fit:contain;display:block;filter:drop-shadow(0 .3cqw .3cqw #0008)}
#ov .w6 .r6 .ic img.rd{width:100%;height:100%;border-radius:50%;box-shadow:0 0 0 .6cqw #e8b84e,0 0 0 1cqw #6a3a10}
#ov .w6 .r6 .lb{position:absolute;left:24%;font-family:'Lilita One',system-ui,sans-serif;color:#fff6e4;white-space:nowrap;filter:drop-shadow(0 .25cqw 0 #1a0c04)}
#ov .w6 .r6 .vl{position:absolute;right:5%;font-family:'Lilita One',system-ui,sans-serif;color:#7dff5a;-webkit-text-stroke:.35cqw #1c4a0c;paint-order:stroke fill;filter:drop-shadow(0 .3cqw 0 #0e2606)}
#ov .w6 .r6 .vl.neg{color:#ff8a7a;-webkit-text-stroke-color:#5a1410}
#ov .w6 .rk4{position:relative;margin:1cqw auto 0;width:92%;flex:none}
#ov .w6 .rk4 .l{display:flex;justify-content:space-between;font:400 3.6cqw 'Lilita One',system-ui,sans-serif;color:#4a2810;margin-bottom:.8cqw}
#ov .w6 .rk4 .l em{font-style:normal;color:#6a4a2a}
#ov .w6 .rk4 .b{position:relative;height:3.6cqw;border-radius:2cqw;background:#3a2412;border:.5cqw solid #e8b84e;overflow:hidden;box-shadow:inset 0 .4cqw .6cqw #000a}
#ov .w6 .rk4 .b i{position:absolute;left:0;top:0;bottom:0;background:linear-gradient(#ffe48a,#f2a72c);border-radius:1.4cqw;transition:width 1.1s cubic-bezier(.2,.8,.2,1)}
#ov .w6 .rk4 .b i.g{background:linear-gradient(#b6ff9a,#3fbf4a)}
#ov .w6 .rk4 .b i.r{background:linear-gradient(#ff9a8a,#d8403a)}
`;document.head.appendChild(st);
/* Continue / button hit areas in design pixels */
const BTN={victory:[140,820,588,905],defeat:[130,752,600,840],forfeit:[240,890,925,1010]};
function box(G,r){const b=G.bb,w=b[2]-b[0],h=b[3]-b[1];return 'left:'+((r[0]-b[0])/w*100)+'%;top:'+((r[1]-b[1])/h*100)+'%;width:'+((r[2]-r[0])/w*100)+'%;height:'+((r[3]-r[1])/h*100)+'%'}
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
function count(el,to){const t0=performance.now(),D=Math.min(900,250+Math.abs(to)*6);let last=null;(function f(){const u=Math.min(1,(performance.now()-t0)/D),v=Math.round(to*u);if(v!==last){el.textContent=(v>0?'+':v<0?'−':'')+Math.abs(v);if(last!==null&&v%5===0)try{window.__sfx&&window.__sfx.count()}catch(e){}last=v}if(u<1)requestAnimationFrame(f)})()}
function build(){const ov=document.getElementById('ov'),x=ov&&ov.querySelector('.ov3');if(!x||window.__W6===0||!ready)return;const I=window.__W6I,GG=window.__W6G;
 const ttl=((x.querySelector('.rb3')||{}).textContent||'').trim(),win=!x.classList.contains('lose'),kind=/FORFEIT/i.test(ttl)?'forfeit':win?'victory':'defeat',G=GG[kind];
 const sub=((x.querySelector('.sub3')||{}).textContent||'').trim(),none=((x.querySelector('.none3')||{}).textContent||'').trim();
 const rows=[...x.querySelectorAll('.rr3')].map(r=>{const im=r.querySelector('img'),lb=(r.querySelector('span:not([style])')||r.querySelector('span')||{}).textContent||'',b=r.querySelector('b');return {src:im?im.getAttribute('src'):'',rd:!!(im&&im.classList.contains('rd')),lb:lb.trim(),v:b?+b.dataset.v:0}});
 const rk=x.querySelector('.rk4');
 let old=ov.querySelector('.w6');if(old)old.remove();
 const w=document.createElement('div');w.className='w6 w6'+kind[0];
 let h='<img class="a6" alt="" src="'+I[kind]+'">'+'<div class="tx6 sub6" style="'+box(G,G.T.sub)+'">'+esc(sub)+'</div>';
 let msg=kind==='forfeit'?(none||'No rewards — you forfeited before turn 5'):(rows.length?'':none);if(msg&&!/[.!?]$/.test(msg))msg+='.';
 if(kind==='forfeit')h+='<div class="tx6 msg6" style="'+box(G,G.T.msg)+'">'+esc(msg)+'</div>';
 else{const R=G.T.rows,n=rows.length,H=R[3]-R[1],rkH=rk?60:0,pitch=n?Math.min(84,(H-rkH)/n):0,bh=pitch*.93,b=G.bb,bw=b[2]-b[0],bhh=b[3]-b[1];
  h+='<div class="rows6" style="'+box(G,R)+';gap:'+(pitch-bh)/bhh*100*bhh/bw+'cqw">';
  if(!n)h+='<div class="tx6 msg6" style="position:relative;height:100%">'+esc(msg)+'</div>';
  rows.forEach((r,j)=>{const fs=(bh*.36)/bw*100,ic=/gold|ذهب/i.test(r.lb)?I.coin:/chest|صندوق/i.test(r.lb)?I.chest:/guild|نقاط النقابة/i.test(r.lb)?I.shield:r.src;
   h+='<div class="r6" style="width:'+(554/(R[2]-R[0])*100)+'%;margin:0 auto;height:'+(bh/bw*100)+'cqw;background-image:url('+I.row+');animation-delay:'+(.2+j*.22)+'s">'+
    (ic?'<div class="ic" style="left:3.5%;top:4%;height:92%;width:'+(bh*.95/554*100)+'%"><img '+(r.rd&&ic===r.src?'class="rd" ':'')+'alt="" src="'+ic+'"></div>':'')+
    '<div class="lb" style="font-size:'+fs+'cqw">'+esc(r.lb)+'</div><div class="vl'+(r.v<0?' neg':'')+'" data-v="'+r.v+'" style="font-size:'+(fs*1.45)+'cqw">0</div></div>'});
  h+='</div>'}
 h+='<div class="bh6" style="'+box(G,BTN[kind])+'"></div><div class="tx6 bt6" style="'+box(G,G.T.btn)+'">'+esc(((x.querySelector('.bt3 button')||{}).textContent||'Continue').trim())+'</div>';
 w.innerHTML=h;
 if(rk&&kind!=='forfeit'){const c=rk.cloneNode(true);c.style.opacity='1';c.style.animation='none';const rw=w.querySelector('.rows6');rw&&rw.appendChild(c)}
 const go=()=>{const bt=x.querySelector('.bt3 button');if(bt)bt.click();else if(typeof menu==='function')menu()};
 w.querySelector('.bh6').onclick=go;w.querySelector('.bt6').onclick=go;
 ov.appendChild(w);ov.classList.add('w6on');
 w.querySelectorAll('.r6 .vl').forEach((el,j)=>setTimeout(()=>count(el,+el.dataset.v),200+j*220+250))}
function hook(){if(typeof fin!=='function'||!document.getElementById('ov')){setTimeout(hook,300);return}
 const _f=fin;fin=function(){const r=_f.apply(this,arguments);try{build()}catch(e){console.warn('w6',e)}return r};
 const ov=document.getElementById('ov');new MutationObserver(()=>{if(ov.style.display==='none'){ov.classList.remove('w6on');const o=ov.querySelector('.w6');if(o)o.remove()}}).observe(ov,{attributes:true,attributeFilter:['style']})}
hook();
/* Menu → Leave game during a match: forfeit (before turn 5) or defeat (from turn 5) window instead of going straight to the main menu */
(function lv(){if(typeof leaveGame!=='function'||typeof forfeit!=='function'){setTimeout(lv,300);return}const _lg=leaveGame;
 leaveGame=function(){try{if(typeof P!=='undefined'&&P&&P[0]&&!over&&typeof mode!=='undefined'&&mode!=='train'&&document.getElementById('menu').style.display!=='block'){
   try{['xq','help','tipq','tipc'].forEach(k=>{const e=document.getElementById(k);if(e)e.style.display='none'});typeof closeHelp==='function'&&closeHelp()}catch(e){}
   const early=(typeof round==='number'?round:0)<5;
   if(early){forfeit();return}
   /* from turn 5: a normal loss — the forfeit path ends the match (and tells a live opponent), then the title says "left" so the DEFEAT window and loss rewards are used */
   window.__lvDef=1;forfeit();return}}catch(e){console.warn('leave',e)}return _lg.apply(this,arguments)};
 const _fn=fin;fin=function(win){if(window.__lvDef){window.__lvDef=0;try{const t=document.getElementById('ovt');if(t)t.textContent='You left the match 💀'}catch(e){}}return _fn.apply(this,arguments)}})();
}catch(e){console.warn('v5 win6',e)}})();
