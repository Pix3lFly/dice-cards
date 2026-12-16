/* v5 (10 Dec 00:34, Pix): "In landscape all the tutorial of the game board are messed up. Adjust sizes … in landscape you can now use
   other places and sizes for the sparky and tutorial windows so all is showing without breaking anything."
   Landscape match only (html.lsg): the how-to-play bubble (#tut3) and Sparky's match tips (#tut4) become a compact side panel
   (300 px) placed on the side away from what they point at (10 Dec 00:55: each guide step has its own place, see place()), between the top bar and the bottom buttons. Board steps
   (4 "Move around the board", 5 "What the spaces do") get a proper spotlight on the board area beside the panel (the portrait
   rule made it a thin band), and tile labels hidden under the panel are hidden. Portrait is untouched. window.__tutLS=0 off. */
(function(){try{
 const css=document.createElement('style');css.textContent=`
html.lsg #tut3 .bx[data-ls],html.lsg #tut4 .bx[data-ls]{left:var(--lsx)!important;top:var(--lsy)!important}
html.lsg #tut3 .bx,html.lsg #tut4 .bx{width:300px!important;transform:none!important;animation:none!important;transition:none!important}
html.lsg #tut3 .bx .uc,html.lsg #tut4 .bx .uc{padding:8px 12px 8px!important}
html.lsg .mscb .msh{gap:8px;margin:0 0 6px;padding-bottom:6px}
html.lsg .mscb .msh .msc{width:46px;height:46px}
html.lsg .mscb.cmp .msh .msc{width:38px;height:38px}
html.lsg .mscb .mscn{font-size:13px}
html.lsg #tut3 .st{font-size:11px!important;margin-bottom:0}
html.lsg #tut3 .bx p,html.lsg #tut4 p{font-size:13px!important;line-height:1.35!important}
html.lsg #tut3 .tnv,html.lsg #tut4 .tnv{margin-top:8px!important}
html.lsg #tut3 .tnv .bt,html.lsg #tut4 .tnv .bt{min-width:88px!important;height:30px!important;font-size:13px!important}
html.lsg #tut3 .bx .tleg{gap:4px!important;margin-top:6px!important}
html.lsg #tut3 .bx .tleg span{font-size:11px!important;padding:3px 6px!important;min-height:0!important}
html.lsg #tut3 .bx .tleg span i{font-size:13px!important}
html.lsg .tlab.lsh{visibility:hidden!important}
html.lsg #tut3.ls5o>.sp{visibility:hidden!important}
html.lsg #tut3 .sp5{position:fixed;border-radius:12px;box-shadow:0 0 0 9999px rgba(16,10,26,.74),0 0 0 3px #ffe9a0,0 0 18px 6px #ffd166;pointer-events:none}
html.lsg #tut3 .bx:has(.tleg){width:min(780px,calc(100vw - 24px))!important}
html.lsg #tut3 .bx:has(.tleg) .uc{max-width:none!important;width:100%!important;box-sizing:border-box}
html.lsg #tut3 .bx:has(.tleg) .tleg{grid-template-columns:repeat(4,1fr)!important}
html.lsg #tut3 .bx:has(.tleg) .uc{display:grid!important;grid-template-columns:auto 1fr auto;align-items:center;column-gap:10px;padding:6px 10px!important}
html.lsg #tut3 .bx:has(.tleg) .uc>p{display:none!important}
html.lsg #tut3 .bx:has(.tleg) .msh{grid-column:1;flex-direction:column;align-items:center;gap:2px;margin:0!important;padding:0!important;border:0!important}
html.lsg #tut3 .bx:has(.tleg) .msh .msc{width:40px!important;height:40px!important}
html.lsg #tut3 .bx:has(.tleg) .msh .mst{text-align:center}
html.lsg #tut3 .bx:has(.tleg) .msh .mst>*{text-align:center!important}
html.lsg #tut3 .bx:has(.tleg) .msh .mscn{font-size:12px}
html.lsg #tut3 .bx:has(.tleg) .msh .st{font-size:9.5px!important;white-space:nowrap}
html.lsg #tut3 .bx:has(.tleg) .tleg{grid-column:2;margin:0!important}
html.lsg #tut3 .bx:has(.tleg) .tnv{grid-column:3;flex-direction:column;margin:0!important;gap:6px!important}
html.lsg #tut3 .bx:has(.tleg) .tnv .bt{min-width:80px!important;height:28px!important}
html.lsg #tut3 .bx[data-ls="9"]{width:210px!important}
`;document.head.appendChild(css);
 const R=e=>{if(!e)return null;const r=e.getBoundingClientRect();return r.width||r.height?r:null};
 const set=(e,k,v)=>e.style.setProperty(k,v,'important');
 function region(){const H=innerHeight,hud=R(document.querySelector('#hud')),rs=R(document.querySelector('#rs')),bc=R(document.querySelector('#bctl')),bot=R(document.querySelector('#bot'));
  const top=(hud?hud.bottom:70)+6,low=Math.min(rs?rs.top:H,bc?bc.top:H,H)-6,board=(bot?bot.top:H*.75)-4;return {top,low,board}}
 function step(T){const st=T.querySelector('.bx .st');const m=st&&st.textContent.match(/(\d+)\s*\/\s*(\d+)/);return m?+m[1]:0}
 const RQ=q=>R(document.querySelector(q));
 const uni=rs=>{rs=rs.filter(Boolean);if(!rs.length)return null;const l=Math.min(...rs.map(r=>r.left)),t=Math.min(...rs.map(r=>r.top)),r2=Math.max(...rs.map(r=>r.right)),b=Math.max(...rs.map(r=>r.bottom));return {left:l,top:t,right:r2,bottom:b,width:r2-l,height:b-t}};
 /* screen box of board tiles (projected from the 3D board) */
 function tilesBox(ids,y0,y1){try{const g=window.__3,cv=RQ('#cv');if(!g||!g.WB||!cv)return null;const pts=[];ids.forEach(i=>[y0,y1].forEach(y=>{const v=g.WB(i).clone();v.y=y;v.project(g.cam);if(v.z<1)pts.push({x:cv.left+(v.x*.5+.5)*cv.width,y:cv.top+(-v.y*.5+.5)*cv.height})}));
  if(!pts.length)return null;const l=Math.min(...pts.map(p=>p.x)),r=Math.max(...pts.map(p=>p.x)),t=Math.min(...pts.map(p=>p.y)),b=Math.max(...pts.map(p=>p.y));return {left:l,top:t,right:r,bottom:b,width:r-l,height:b-t}}catch(e){return null}}
 /* our own spotlight for the steps where the V3 one is wrong in landscape (it keeps re-setting its own every frame) */
 function mySp(T,r){let e=T.querySelector('.sp5');if(!r){if(e)e.style.display='none';T.classList.remove('ls5o');return}
  if(!e){e=document.createElement('div');e.className='sp5';const bx=T.querySelector('.bx');T.insertBefore(e,bx||null)}T.classList.add('ls5o');e.style.display='block';const pad=6;
  e.style.cssText='display:block;left:'+(r.left-pad)+'px;top:'+(r.top-pad)+'px;width:'+(r.width+pad*2)+'px;height:'+(r.height+pad*2)+'px'}
 const clampX=(x,w)=>Math.max(8,Math.min(innerWidth-w-8,x)),clampY=(y,h)=>Math.max(8,Math.min(innerHeight-h-8,y));
 function place(T,isT3){const bx=T.querySelector('.bx');if(!bx||!bx.firstChild)return;const sp=T.querySelector('.sp'),W=innerWidth,H=innerHeight,G=region(),m=12;
  const n=isT3?step(T):0;bx.dataset.ls=n;const w=bx.offsetWidth,h=bx.offsetHeight||160;let x=null,y=null,own=null;
  const P0=RQ('#hud .hc:not(.e)'),P1=RQ('#hud .hc.e'),spr=sp&&!sp.classList.contains('none')?R(sp):null;
  const cards=uni([...document.querySelectorAll('#hand .c')].map(R))||RQ('#hand');
  if(n===1&&P0){x=P0.left;y=P0.bottom+10}
  else if((n===2||n===10)&&P1){x=P1.right-w;y=P1.bottom+10}
  else if(n===3&&cards){x=(W-w)/2;y=cards.top-h-14}
  else if(n===4){/* the board only */const N0=typeof N!=='undefined'?N:24,ids=[...Array(N0).keys()],tb=tilesBox(ids,.2,1.4);
   if(tb){const pad=Math.max(20,tb.width*.06);own={left:Math.max(m,tb.left-pad),top:Math.max(G.top,tb.top-pad),right:Math.min(W-m,tb.right+pad),bottom:Math.min(G.board,tb.bottom+pad*.6)};own.width=own.right-own.left;own.height=own.bottom-own.top}
   const sr=own||spr;x=sr&&W-sr.right>=sr.left?Math.max(sr.right+16,W-w-m):m;if(sr&&W-sr.right<w+24&&sr.left<w+24)x=W-w-m;y=G.top+((G.low-G.top)-h)/2}
  else if(n===5){/* the marked spaces (and their labels), Sparky wide below them; camera a little further out than portrait so every label fits */x=(W-w)/2;y=H-h-8;{const L=window.__lookT,g=window.__3;if(L&&g&&g.cam){/* look further along the camera's view so the spaces sit lower on screen, leaving room above for every label */if(!L.__b)L.__b={x:L.x,z:L.z};const f=new g.V.Vector3();g.cam.getWorldDirection(f);f.y=0;if(f.lengthSq()>1e-6){f.normalize();const d=window.__tutD5!=null?window.__tutD5:8;L.x=L.__b.x+f.x*d;L.z=L.__b.z+f.z*d}}}
   const D=window.__demo||[],tb=D.length?tilesBox(D,.2,1.3):null,labs=[...document.querySelectorAll('.tlab:not(.tstem)')].map(R);const u=uni([tb].concat(labs));
   if(u){own={left:Math.max(m,u.left-24),top:Math.max(G.top,u.top-8),right:Math.min(W-m,u.right+24),bottom:Math.min(y-8,u.bottom+10)};own.width=own.right-own.left;own.height=own.bottom-own.top}}
  else if((n===6||n===7)&&spr){x=(W-w)/2;y=spr.bottom+10;if(y+h>H-8)y=H-h-8}
  else if(n===8&&spr){x=(W-w)/2;y=spr.top-h-10}
  else if(n===9){/* the whole jail window lit, Sparky tall beside it */const fg=RQ('#fgt .uc')||RQ('#fgt');
   if(fg){own=fg;const L=fg.left,Rr=W-fg.right;x=Rr>=L?Math.min(W-w-m,fg.right+14+Math.max(0,(Rr-w-28)/2)):Math.max(m,fg.left-14-w-Math.max(0,(L-w-28)/2));y=fg.top+(fg.height-h)/2}
   else{x=W-w-m;y=G.top}}
  else{/* anything else (tips, the last card): beside the target, away from it */let side='right';if(spr&&spr.width>4){const cx=spr.left+spr.width/2;side=cx<W/2?'right':'left';if(Math.abs(cx-W/2)<W*.12)side=(W-spr.right)>=spr.left?'right':'left'}
   x=side==='right'?W-w-m:m;y=G.top+((G.low-G.top)-h)/2}
  /* 16 Dec (Pix): the panel never moves during a step — its place is worked out while the step opens (900 ms), then kept */
  {const k=n+'|'+W+'x'+H+'|'+(isT3?3:4)+'|'+((bx.textContent||'').length),now=Date.now();if(bx.__lk!==k){bx.__lk=k;bx.__lt=now;bx.__lp=null}
   const px=clampX(x,w),py=clampY(y,h);if(bx.__lp&&now-bx.__lt>900){x=bx.__lp[0];y=bx.__lp[1]}else{x=px;y=py;bx.__lp=[px,py]}}
  /* through a stylesheet rule: the base game re-sets the box's own top/left every frame, which used to flip it between two places */
  bx.style.setProperty('--lsx',x+'px');bx.style.setProperty('--lsy',y+'px');bx.style.removeProperty('left');bx.style.removeProperty('top');
  if(isT3)mySp(T,own);const ar=T.querySelector('.ar');if(ar){if(n===4||n===5)set(ar,'visibility','hidden');else ar.style.removeProperty('visibility')}
  /* tile labels never under the panel */
  const br=bx.getBoundingClientRect();document.querySelectorAll('.tlab').forEach(e=>{const r=e.getBoundingClientRect();e.classList.toggle('lsh',r.right>br.left-4&&r.left<br.right+4&&r.bottom>br.top-4&&r.top<br.bottom+4)})}
 function clean(T){if(T){const e=T.querySelector('.sp5');if(e)e.remove();T.classList.remove('ls5o');const bb=T.querySelector('.bx');if(bb)delete bb.dataset.ls}const bx=T&&T.querySelector('.bx');if(bx){bx.style.removeProperty('left');if(bx.style.getPropertyPriority('top'))bx.style.removeProperty('top')}const ar=T&&T.querySelector('.ar');if(ar)ar.style.removeProperty('visibility')}
 let was=false;
 setInterval(()=>{try{const on=window.__tutLS!==0&&document.documentElement.classList.contains('lsg');const T3=document.getElementById('tut3'),T4=document.getElementById('tut4');
  if(!on){if(was){was=false;clean(T3);clean(T4);const wu=document.querySelector('#v3wel .uc');if(wu)wu.style.zoom=''}return}was=true;
  /* the welcome card (before step 1) shrinks to fit the short screen (its ribbon and dice stick out above it) */
  const wl=document.getElementById('v3wel'),wu=wl&&wl.style.display!=='none'&&wl.querySelector('.uc');if(wu){const z0=parseFloat(wu.style.zoom)||1,h=wu.offsetHeight,z=Math.min(1,(innerHeight-90)/h);if(Math.abs(z-z0)>.01)wu.style.zoom=z.toFixed(3)}
  if(T3&&T3.style.display==='block')place(T3,1);if(T4&&T4.style.display==='block')place(T4,0)}catch(e){}},50);
}catch(e){console.warn('v5 tutls',e)}})();
