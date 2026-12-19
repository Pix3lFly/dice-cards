/* 19 Dec (Pix): the hero window (tap the hero model: stats, skills, Upgrade hero) in the same blue-gold frame as the other
   windows (5ZK p9 frame: the hero's name in the blue banner), plus a row for the hero's SP super skill (from window.__spInfo). */
(function w(){if(typeof SV==='undefined'||!document.getElementById('menu')||!window.__spInfo){setTimeout(w,500);return}
 if(window.__hw5)return;window.__hw5=1;
 const tr=s=>{try{return SV.lang==='ar'&&window.__ARD&&__ARD[s]?__ARD[s]:s}catch(e){return s}};
 const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
 const keyOf=nm=>{try{for(const k of ['k','v','f','i','s','h']){if(typeof HD!=='undefined'&&HD[k]&&HD[k].nm===nm)return k}}catch(e){}
  try{const on=document.querySelector('.b4p .b4c.on');const m=on&&/m3h\('(\w)'\)/.exec(on.getAttribute('onclick')||'');if(m)return m[1]}catch(e){}return null};
 function deco(){document.querySelectorAll('#menu .mpop>.hp3:not([data-hw])').forEach(h=>{h.dataset.hw=1;
  const nm=h.querySelector(':scope>.nm');const name=nm?nm.textContent.trim():'';
  h.classList.add('uc','hp9');
  if(name&&!h.querySelector(':scope>b.st')){const b=document.createElement('b');b.className='st';b.textContent=name;h.insertBefore(b,h.firstChild)}
  const k=keyOf(name),I=k&&window.__spInfo(k),sks=h.querySelector(':scope>.sks');
  if(I&&sks&&!h.querySelector('.sk9')){
   sks.insertAdjacentHTML('afterend','<div class="skh sp9h">'+tr('Super skill')+' <small>· '+tr('fill the SP bar in battle to use it')+'</small></div>'+
    '<div class="sks sk9"><div class="sk sp" style="--sc:'+esc(I.c)+'"><div class="ic">'+esc(I.e)+'</div><div class="tx"><b>'+esc(tr(I.n))+'</b><small>'+esc(tr(I.d))+'</small></div><div class="rg"><span class="spb9">SP</span></div></div></div>')}
  setTimeout(()=>h.querySelectorAll('.bts button').forEach(b=>{let f=19;const R=document.createRange();R.selectNodeContents(b);while(R.getBoundingClientRect().width>b.getBoundingClientRect().width-22&&f>11){f--;b.style.setProperty('font-size',f+'px','important')}}),60);
 })}
 new MutationObserver(()=>deco()).observe(document.getElementById('menu'),{childList:true,subtree:true});setInterval(deco,500);
 const P='#menu .mpop>.uc.p9.hp3';
 const st=document.createElement('style');st.textContent=`
${P}{width:min(92vw,370px)!important;max-width:none!important;text-align:center}
${P}>.nm{display:none!important}
${P} .pv{position:relative!important;inset:auto!important;transform:none!important;width:104px!important;height:104px!important;margin:-6px auto 4px!important;z-index:2!important;background:radial-gradient(circle at 50% 60%,#fff3d0,#f0d49a 60%,transparent 72%)!important;border:0!important;box-shadow:none!important}
${P} .cl{display:inline-block!important;margin:0 auto 6px!important;padding:2px 12px 3px!important;border-radius:10px!important;background:linear-gradient(#ffe38e,#e9ac2e)!important;border:1.5px solid #8a5f17!important;
 font:400 14px/1.2 'Lilita One',system-ui,sans-serif!important;color:#4a2706!important;text-shadow:none!important}
${P} .sts{display:flex!important;gap:6px!important;justify-content:center;margin:2px 0 8px!important}
${P} .sts>div{flex:1 1 0;background:linear-gradient(180deg,#5a3418,#3e220e)!important;border:1.5px solid #d79a3a!important;border-radius:10px!important;box-shadow:inset 0 0 8px rgba(0,0,0,.45)!important;padding:4px 0 5px!important}
${P} .sts small{display:block;color:#e8cfa0!important;font:700 10.5px system-ui!important;text-shadow:none!important}
${P} .sts b{display:block;color:#fff3dc!important;font:400 20px/1.1 'Lilita One',system-ui,sans-serif!important;-webkit-text-stroke:2px #2a1406;paint-order:stroke fill;text-shadow:none!important}
${P} .skh{color:#4a2a10!important;font:400 15px/1.2 'Lilita One',system-ui,sans-serif!important;text-shadow:none!important;text-align:left;margin:6px 2px 4px!important}
${P} .skh small{color:#7a5428!important;font:600 10.5px system-ui!important}
${P} .sks{display:flex!important;flex-direction:column;gap:5px!important}
${P} .sk{display:flex!important;align-items:center;gap:8px;background:linear-gradient(180deg,#5a3418,#3e220e)!important;border:1.5px solid #d79a3a!important;border-radius:10px!important;box-shadow:inset 0 0 8px rgba(0,0,0,.45)!important;padding:6px 8px!important;text-align:left}
${P} .sk .ic{flex:none;width:34px;height:34px;display:flex;align-items:center;justify-content:center;border-radius:50%;background:radial-gradient(circle at 40% 35%,#3a3c58,#12131c)!important;box-shadow:0 0 0 2px #e8b84e!important;font-size:18px}
${P} .sk .tx{flex:1;min-width:0}
${P} .sk .tx b{display:block;color:#ffe08a!important;font:400 15px/1.15 'Lilita One',system-ui,sans-serif!important;text-shadow:none!important}
${P} .sk .tx small{display:block;color:#fff3dc!important;font:600 11px/1.25 system-ui!important;opacity:.9;text-shadow:none!important}
${P} .sk .rg{flex:none;color:#e8cfa0!important;font:700 10.5px/1.35 system-ui!important;text-align:right;text-shadow:none!important}
${P} .sk .rg i{font-style:normal;color:#7dff8a!important}${P} .sk .rg u{text-decoration:none;color:#ffd35a!important}
${P} .sk.sp{border-color:var(--sc)!important;box-shadow:inset 0 0 10px rgba(0,0,0,.45),0 0 8px color-mix(in srgb,var(--sc) 60%,transparent)!important}
${P} .sk.sp .ic{box-shadow:0 0 0 2px var(--sc),0 0 8px var(--sc)!important}
${P} .sk.sp .tx b{color:color-mix(in srgb,var(--sc) 65%,#fff)!important}
${P} .spb9{display:inline-block;padding:2px 8px 3px;border-radius:8px;background:linear-gradient(#7a5cff,#4a2ad9);border:1.5px solid #c9b8ff;font:400 13px/1 'Lilita One',system-ui,sans-serif;color:#fff;-webkit-text-stroke:1.5px #20106a;paint-order:stroke fill}
${P} .bts{display:flex!important;justify-content:center;gap:4px!important;margin:10px 0 -26px!important;padding:0!important;background:none!important}
${P} .bts button{width:132px!important;height:61px!important;flex:0 0 auto!important;max-width:none!important;min-width:0!important;border:0!important;border-radius:0!important;box-shadow:none!important;
 background:var(--p9goldb) center/100% 100% no-repeat!important;display:flex!important;align-items:flex-start;justify-content:center;padding:11px 4px 0!important;margin:0!important;white-space:nowrap;
 font:400 19px/1 'Lilita One',system-ui,sans-serif!important;color:#fff!important;-webkit-text-stroke:3px #7a3f00;paint-order:stroke fill;text-shadow:0 2px 0 #7a3f00!important;cursor:pointer}
${P} .bts button.cl2{background-image:var(--p9red)!important;-webkit-text-stroke-color:#6a0f0f;text-shadow:0 2px 0 #6a0f0f!important}
${P} .bts button:disabled{filter:grayscale(.8) brightness(.9);opacity:.75}`;document.head.appendChild(st);
 try{const A=window.__ARD;if(A){const add=(k,v)=>{if(!A[k])A[k]=v};add('Super skill','المهارة الخارقة');add('fill the SP bar in battle to use it','املأ شريط SP في المعركة لاستخدامها')}}catch(e){}
})();
