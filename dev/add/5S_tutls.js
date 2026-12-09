/* v5 (10 Dec 00:34, Pix): "In landscape all the tutorial of the game board are messed up. Adjust sizes … in landscape you can now use
   other places and sizes for the sparky and tutorial windows so all is showing without breaking anything."
   Landscape match only (html.lsg): the how-to-play bubble (#tut3) and Sparky's match tips (#tut4) become a compact side panel
   (300 px) placed on the side away from what they point at, between the top bar and the bottom buttons. Board steps
   (4 "Move around the board", 5 "What the spaces do") get a proper spotlight on the board area beside the panel (the portrait
   rule made it a thin band), and tile labels hidden under the panel are hidden. Portrait is untouched. window.__tutLS=0 off. */
(function(){try{
 const css=document.createElement('style');css.textContent=`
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
`;document.head.appendChild(css);
 const R=e=>{if(!e)return null;const r=e.getBoundingClientRect();return r.width||r.height?r:null};
 const set=(e,k,v)=>e.style.setProperty(k,v,'important');
 function region(){const H=innerHeight,hud=R(document.querySelector('#hud')),rs=R(document.querySelector('#rs')),bc=R(document.querySelector('#bctl')),bot=R(document.querySelector('#bot'));
  const top=(hud?hud.bottom:70)+6,low=Math.min(rs?rs.top:H,bc?bc.top:H,H)-6,board=(bot?bot.top:H*.75)-4;return {top,low,board}}
 function step(T){const st=T.querySelector('.bx .st');const m=st&&st.textContent.match(/(\d+)\s*\/\s*(\d+)/);return m?+m[1]:0}
 function place(T,isT3){const bx=T.querySelector('.bx');if(!bx||!bx.firstChild)return;const sp=T.querySelector('.sp'),W=innerWidth,G=region(),bw=300,m=12;
  const n=isT3?step(T):0,board=isT3&&(n===4||n===5);let side='right';
  if(!board){const r=sp&&!sp.classList.contains('none')?R(sp):null;if(r&&r.width>4){const cx=r.left+r.width/2;side=cx<W/2?'right':'left';
    /* a target near the middle: take the side with more free room */if(Math.abs(cx-W/2)<W*.12)side=(W-r.right)>=r.left?'right':'left'}}
  const x=side==='right'?W-bw-m:m;set(bx,'left',x+'px');
  const h=bx.offsetHeight||160;let y=G.top+((G.low-G.top)-h)/2;y=Math.max(8,Math.min(y,innerHeight-h-8));set(bx,'top',y+'px');
  if(board&&sp){/* spotlight the board beside the panel */const l=side==='right'?m:bw+2*m,r2=side==='right'?W-bw-2*m:W-m;
   const want='left:'+l+'px;top:'+G.top+'px;width:'+(r2-l)+'px;height:'+Math.max(60,G.board-G.top)+'px';if(sp.style.left!==l+'px'||sp.style.top!==G.top+'px'||sp.style.width!==(r2-l)+'px'){sp.style.cssText=want}sp.dataset.lsw=1
   const ar=T.querySelector('.ar');if(ar)set(ar,'visibility','hidden')}
  else if(sp&&sp.dataset.lsw){delete sp.dataset.lsw;const ar=T.querySelector('.ar');if(ar)ar.style.removeProperty('visibility')}
  /* tile labels (step 5) never under the panel */
  const br=bx.getBoundingClientRect();document.querySelectorAll('.tlab').forEach(e=>{const r=e.getBoundingClientRect();e.classList.toggle('lsh',r.right>br.left-4&&r.left<br.right+4&&r.bottom>br.top-4&&r.top<br.bottom+4)})}
 function clean(T){const bx=T&&T.querySelector('.bx');if(bx){bx.style.removeProperty('left');if(bx.style.getPropertyPriority('top'))bx.style.removeProperty('top')}const ar=T&&T.querySelector('.ar');if(ar)ar.style.removeProperty('visibility')}
 let was=false;
 setInterval(()=>{try{const on=window.__tutLS!==0&&document.documentElement.classList.contains('lsg');const T3=document.getElementById('tut3'),T4=document.getElementById('tut4');
  if(!on){if(was){was=false;clean(T3);clean(T4);const wu=document.querySelector('#v3wel .uc');if(wu)wu.style.zoom=''}return}was=true;
  /* the welcome card (before step 1) shrinks to fit the short screen (its ribbon and dice stick out above it) */
  const wl=document.getElementById('v3wel'),wu=wl&&wl.style.display!=='none'&&wl.querySelector('.uc');if(wu){const z0=parseFloat(wu.style.zoom)||1,h=wu.offsetHeight,z=Math.min(1,(innerHeight-90)/h);if(Math.abs(z-z0)>.01)wu.style.zoom=z.toFixed(3)}
  if(T3&&T3.style.display==='block')place(T3,1);if(T4&&T4.style.display==='block')place(T4,0)}catch(e){}},50);
}catch(e){console.warn('v5 tutls',e)}})();
