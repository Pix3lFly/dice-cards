/* v5 (5 Dec 05:00, Pix): the board game's shop, jail break and monster fight windows drawn from Pix's designs (both boards), like the
   other rebuilt windows. Art: m/shop8.webp, m/jail8.webp, m/mon8.webp (dev/tools/ui8_build.py on dev/art/win8: rembg cut-outs with every
   live part erased). The live parts are laid on top, placed in % of the art (design pixel boxes below), sizes in container units.
   - jail / monster: V3's fshow() builds #fgt .uc.fg3 (.rib .sub .dfs .pk3 .us .rw); this adds class w8 + j8/m8 and restyles it.
   - shop: fshow() is wrapped and the window is rebuilt from FT / P (same actions: bs, sc, sy, sn, bl).
   window.__W8=0 shows the previous look. */
(function w(){if(typeof fshow!=='function'||typeof P==='undefined'){setTimeout(w,400);return}try{
 ['shop8','jail8','mon8'].forEach(n=>{const i=new Image();i.src='m/'+n+'.webp?v=1'});
 const BB={shop:[64,2,1103,1336],jail:[16,132,1238,1100],mon:[10,0,1240,1249]};
 const box=(k,x0,y0,x1,y1)=>{const b=BB[k],W=b[2]-b[0],H=b[3]-b[1],f=v=>v.toFixed(3)+'%';return `left:${f((x0-b[0])/W*100)};top:${f((y0-b[1])/H*100)};width:${f((x1-x0)/W*100)};height:${f((y1-y0)/H*100)};`};
 const asp=k=>{const b=BB[k];return (b[2]-b[0])+'/'+(b[3]-b[1])};
 const F="'Lilita One',system-ui,sans-serif",U='#fgt .uc.w8';
 const css=`
${U}{all:unset;box-sizing:border-box!important;position:relative!important;display:block!important;max-width:none!important;container-type:inline-size;background:center/100% 100% no-repeat!important;border:0!important;box-shadow:none!important;padding:0!important;filter:drop-shadow(0 10px 18px #000a);color:#fff;font:400 4cqw ${F}}
${U}::before,${U}::after{content:none!important;display:none!important}
${U} *{box-sizing:border-box}
${U}.j8,${U}.m8{width:min(96vw,440px,calc(62svh*1.27))!important}
${U}.j8{aspect-ratio:${asp('jail')};background-image:url(m/jail8.webp?v=1)!important}
${U}.m8{aspect-ratio:${asp('mon')};background-image:url(m/mon8.webp?v=1)!important}
${U}.s8{width:min(94vw,440px,calc(90svh*${(BB.shop[2]-BB.shop[0])/(BB.shop[3]-BB.shop[1])}))!important;aspect-ratio:${asp('shop')};background-image:url(m/shop8.webp?v=1)!important}
${U} .rib{display:none!important}
${U} .sub,${U} .dfs,${U} .pk3,${U} .us,${U} .rw{position:absolute!important;margin:0!important;padding:0!important}
${U} .sub{display:flex!important;align-items:center;justify-content:center;text-align:center;white-space:nowrap;font:400 4.1cqw/1 ${F}!important;color:#fff3d6!important;text-shadow:0 .35cqw 0 #3a1c06,0 0 .5cqw #3a1c06!important;opacity:1!important}
${U}.m8 .sub{font-size:3.9cqw!important}
${U} .sub b{color:#ffd23a!important;font-weight:400!important}
${U} .sub>span,${U} .pk3>span{white-space:nowrap}
${U} .dfs{display:flex!important;align-items:center;justify-content:space-between!important;gap:0!important}
${U} .df{width:8.4cqw!important;height:8.4cqw!important;flex:none;overflow:visible}
${U} .df rect{fill:#946238!important;stroke:#4e2c12!important;stroke-width:4px!important}
${U} .df circle{fill:#3a1f0b!important}
${U} .df.on{filter:drop-shadow(0 0 1.2cqw #ffc83a) drop-shadow(0 0 2.4cqw #ff9a1a88)}
${U} .df.on rect{fill:#fff7e8!important;stroke:#f2b33a!important;stroke-width:6px!important}
${U} .df.on circle{fill:#e3141a!important}
${U} .pk3{display:flex!important;align-items:center;justify-content:center;font:400 4.4cqw/1 ${F}!important;color:#3a1d08!important;text-shadow:0 .2cqw 0 #ffe9b0!important;text-transform:none!important;letter-spacing:0!important;white-space:nowrap}
${U} .us{display:flex!important;flex-wrap:nowrap!important;align-items:center;justify-content:center;gap:2.6cqw!important;overflow:visible!important}
${U} .us button{all:unset;box-sizing:border-box;flex:1 1 0!important;max-width:19.4cqw!important;min-width:0;height:96%;display:flex!important;flex-direction:column;align-items:center;justify-content:center;gap:1cqw;cursor:pointer;border-radius:2.8cqw;background:linear-gradient(#80705f,#5c4d42)!important;border:.75cqw solid #f6b52c!important;box-shadow:0 0 0 .35cqw #8a5410,inset 0 .4cqw 0 #ffffff2a,inset 0 -1cqw 2cqw #0004,0 .8cqw 1cqw #0008!important}
${U} .us button:active{transform:scale(.96)}
${U} .us button .ic{height:auto!important;width:62%;aspect-ratio:1;display:flex!important;align-items:center;justify-content:center;font-size:9cqw}
${U} .us button .ic img,${U} .us button .ic svg{width:100%!important;height:100%!important;object-fit:contain}
${U} .us button b{font:400 3.6cqw/1 ${F}!important;color:#fff!important;text-shadow:0 .3cqw 0 #2a1406,0 0 .4cqw #2a1406;white-space:normal;text-align:center;max-width:98%;overflow-wrap:anywhere}
${U} .us:has(>button:nth-child(5)) button b{font-size:3.1cqw!important}
${U} .us:has(>button:nth-child(6)) button b{font-size:2.8cqw!important}
${U} .ch{font:400 3.4cqw/1 ${F}!important;padding:.9cqw 2.2cqw!important;border-radius:5cqw!important;background:#2a170b!important;border:0!important;color:#fff!important;box-shadow:inset 0 .4cqw .8cqw #000b}
${U} .ch:not(.none){color:#ffe23a!important}
${U} .ch.sure{color:#8dff4a!important}
${U} .us button.pl{box-shadow:0 0 0 .35cqw #8a5410,0 0 2.5cqw #ffc83acc,inset 0 .4cqw 0 #ffffff2a,0 .8cqw 1cqw #0008!important}
${U} .rw{display:block!important;inset:0;pointer-events:none;font:400 3.4cqw/1 ${F}!important;color:#fff3d6!important}
${U}.j8 .rw{${box('jail',228,990,1014,1058)}display:flex!important;align-items:center;justify-content:center;text-shadow:0 .3cqw 0 #3a1c06}
${U}.m8 .rw{left:0;top:0;width:100%;height:100%}
${U}.m8 .rw span{position:absolute;display:flex;align-items:center;white-space:nowrap;color:#fff!important;text-shadow:0 .3cqw 0 #0008}
${U}.m8 .rw .w{${box('mon',230,994,716,1052)}font-size:3.5cqw}
${U}.m8 .rw .l{${box('mon',900,994,1112,1052)}font-size:3.5cqw}
${U}.j8 .sub{${box('jail',245,312,1000,378)}} ${U}.j8 .dfs{${box('jail',230,385,1034,520)}} ${U}.j8 .pk3{${box('jail',366,546,896,606)}} ${U}.j8 .us{${box('jail',88,648,1152,968)}}
${U}.m8 .sub{${box('mon',135,306,1106,382)}} ${U}.m8 .dfs{${box('mon',230,385,1034,520)}} ${U}.m8 .pk3{${box('mon',366,546,896,606)}} ${U}.m8 .us{${box('mon',88,644,1152,968)}}
/* shop */
${U}.s8>div,${U}.s8>button{position:absolute}
${U} .g8{${box('shop',290,265,875,338)}display:flex;align-items:center;justify-content:center;border-radius:6cqw;background:linear-gradient(#fff1c8,#f2c977);box-shadow:0 0 0 .4cqw #e0a43a,inset 0 .4cqw 0 #fff8e0,0 .6cqw .8cqw #0006;font:400 3.9cqw/1 ${F};color:#3a1d08;white-space:nowrap}
${U} .x8{${box('shop',400,336,770,374)}z-index:2;display:flex;align-items:center;justify-content:center;border-radius:4cqw;background:#2a170bdd;box-shadow:0 0 0 .3cqw #e0a43a;font:400 2.8cqw/1 ${F};color:#ffd23a;white-space:nowrap}
${U} .of8{${box('shop',160,368,1008,722)}display:flex;justify-content:center;gap:2.6cqw}
${U} .t8{all:unset;box-sizing:border-box;flex:0 0 26.4cqw;height:100%;display:flex;flex-direction:column;align-items:center;justify-content:space-between;padding:2cqw 1.4cqw 2.2cqw;border-radius:3.4cqw;cursor:pointer;background:radial-gradient(circle at 50% 30%,#fff1cf,#f4cf8e 55%,#e2a957)!important;box-shadow:0 0 0 .8cqw #f6b52c,0 0 0 1.2cqw #8a5410,inset 0 0 2cqw #b8742a66,0 1.2cqw 1.4cqw #0008;color:#3a1d08}
${U} .t8:disabled{filter:saturate(.55) brightness(.85);cursor:default}
${U} .t8:not(:disabled):active{transform:scale(.97)}
${U} .t8 .a8{flex:0 1 12cqw;min-height:6cqw;width:12cqw;display:flex;align-items:center;justify-content:center;font-size:11cqw;filter:drop-shadow(0 .6cqw .6cqw #0006)}
${U} .t8 .a8 img,${U} .h8 .a8 img{width:100%;height:100%;object-fit:contain}
${U} .t8 b{font:400 4.3cqw/1 ${F}!important;color:#3a1d08!important;text-align:center;max-width:100%}
${U} .t8 small{font:600 2.8cqw/1.15 system-ui,sans-serif!important;color:#5a3010!important;text-align:center;opacity:.9;max-width:100%;overflow:hidden;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical}
${U} .p8{display:flex;align-items:center;justify-content:center;gap:1cqw;width:84%;padding:1.2cqw 0;border-radius:4cqw;background:linear-gradient(#ffe46a,#f6b51f 60%,#e39414);box-shadow:0 0 0 .4cqw #b56a0e,inset 0 .4cqw 0 #fff7c0,0 .6cqw 0 #8a4f0a;font:400 4.6cqw/1 ${F};color:#3a1d08}
${U} .t8.sold{cursor:default;opacity:.55;justify-content:center;font:400 5cqw ${F}}
${U} .l8{${box('shop',196,742,972,810)}display:flex;align-items:center;justify-content:center;border-radius:3cqw;background:linear-gradient(#5a3418,#3e2210);box-shadow:0 0 0 .4cqw #e0a43a,inset 0 .3cqw 0 #ffffff1f;font:400 3.2cqw/1.1 ${F};color:#fff3d6;text-align:center;padding:0 2cqw}
${U} .h8{${box('shop',160,832,1008,1062)}display:flex;justify-content:center;gap:2cqw}
${U} .h8 button{all:unset;box-sizing:border-box;flex:0 1 19.6cqw;min-width:0;height:100%;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:1cqw;padding:1cqw .6cqw;border-radius:3cqw;cursor:pointer;background:linear-gradient(#8a6a4a,#5e4330)!important;box-shadow:0 0 0 .6cqw #e8a83a,0 0 0 .95cqw #7a4a10,inset 0 .4cqw 0 #ffffff26,0 1cqw 1.2cqw #0008}
${U} .h8 button:active{transform:scale(.96)}
${U} .h8 .a8{width:72%;aspect-ratio:1;display:flex;align-items:center;justify-content:center;font-size:8cqw}
${U} .h8 b{font:400 3.3cqw/1.05 ${F}!important;color:#fff!important;text-shadow:0 .3cqw 0 #2a1406;text-align:center;max-width:100%;overflow:hidden}
${U} .cf8{${box('shop',196,742,972,1062)}display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3cqw;border-radius:3cqw;background:linear-gradient(#5a3418,#3e2210);box-shadow:0 0 0 .5cqw #e0a43a,0 1cqw 1.4cqw #0008;font:400 4.2cqw/1.25 ${F};color:#fff3d6;text-align:center;padding:2cqw 4cqw}
${U} .cf8 b{color:#ffd23a!important;font-weight:400!important}
${U} .cf8 div{display:flex;gap:4cqw}
${U} .cf8 button,${U} .lv8{all:unset;box-sizing:border-box;cursor:pointer;display:flex;align-items:center;justify-content:center;border-radius:4cqw;background:linear-gradient(#ffe46a,#f6b51f 60%,#e39414);box-shadow:0 0 0 .5cqw #b56a0e,inset 0 .5cqw 0 #fff7c0,0 .8cqw 0 #8a4f0a,0 1.2cqw 1.2cqw #0007;font:400 4.6cqw/1 ${F};color:#3a1d08;padding:2cqw 5cqw}
${U} .cf8 button.n8{background:linear-gradient(#c9b9a4,#8f7d68);box-shadow:0 0 0 .5cqw #5a4630,inset 0 .5cqw 0 #fff4,0 .8cqw 0 #4a3a28}
${U} .lv8{${box('shop',364,1090,804,1190)}font-size:5.6cqw;border-radius:5cqw;padding:0}
${U} .cf8 button:active,${U} .lv8:active{transform:translateY(.5cqw)}
`;
 const st=document.createElement('style');st.id='w8css';st.textContent=css;document.head.appendChild(st);
 const art=c=>(window.__art&&window.__art(c))||c.a||'';
 const esc=t=>String(t==null?'':t).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
 function shop(){const el=$('fgt'),p=P[0],full=p.hand.length>=6,sl=FT.sell!=null&&p.hand[FT.sell]?p.hand[FT.sell]:null;
  const note=(FT.lux?'✨ Luxury stock ':'')+(FT.dc?'· '+Math.round((1-FT.dc)*100)+'% off':'');
  let h='<div class="uc w8 s8"><div class="g8">Your gold: 🪙 '+p.gold+' · hand '+p.hand.length+'/6'+(full?' (full)':'')+'</div>'+(note?'<div class="x8">'+note+'</div>':'')+
   '<div class="of8">'+FT.offers.map((o,j)=>o?'<button class="t8" '+(p.gold<o.pr||full?'disabled':'')+' onclick="bs('+j+')"><span class="a8">'+art(o.c)+'</span><b>'+esc(o.c.n)+'</b><small>'+esc(o.c.h)+'</small><span class="p8">🪙 '+o.pr+'</span></button>':'<div class="t8 sold">Sold</div>').join('')+'</div>';
  if(sl){let v=0;try{v=sval(sl)}catch(e){}h+='<div class="cf8"><span>Sell <b>'+esc(sl.n)+'</b> for <b>🪙 '+v+'</b>?<br><small style="font-size:3cqw;opacity:.8">(half its price)</small></span><div><button onclick="sy()">Yes, sell</button><button class="n8" onclick="sn()">No</button></div></div>'}
  else h+='<div class="l8">Your cards — tap one to sell it for half its price</div><div class="h8">'+p.hand.map((c,j)=>'<button onclick="sc('+j+')"><span class="a8">'+art(c)+'</span><b>'+esc(c.n)+'</b></button>').join('')+'</div>';
  h+='<button class="lv8" onclick="bl()">Leave shop</button></div>';el.innerHTML=h;el.style.display='flex'}
 function dress(){if(window.__W8===0||!FT)return;const el=$('fgt');if(!el)return;
  if(FT.shop){shop();return}
  const u=el.querySelector('.uc.fg3');if(!u)return;u.classList.add('w8',FT.jail?'j8':'m8');
  /* text in one span, so the flex box keeps the spaces around the <b> words */u.querySelectorAll('.sub,.pk3').forEach(x=>{if(!x.querySelector(':scope>span.w8t'))x.innerHTML='<span class="w8t">'+x.innerHTML+'</span>'})}
 const _f=fshow;fshow=function(){const r=_f.apply(this,arguments);try{dress()}catch(e){console.warn('w8',e)}return r};
}catch(e){console.warn('v5 win8',e)}})();
