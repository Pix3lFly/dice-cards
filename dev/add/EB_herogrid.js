/* v6 (25 Dec 2026, Pix): Play page — "Choose Your Hero" window laid out like Pix's reference picture
   (dev/art/herowin6_ref.png): the six heroes as full-body tiles in a 3×2 grid on the LEFT (no names, picked one glows
   gold with a ✔ badge), the Customize button under the grid (where "Select Hero" is in the picture), and on the RIGHT
   the chosen hero big on top, shield + name with the class pill under it, the HP / AP / gold row, the three skills
   (no box) and the SP super attack box at the bottom. The hero toggle arrows are hidden.
   Pix may reverse it: window.__hg6=0 turns it off.
   Works with and without 5W's wrapper (.b4L around .b4st + .b4cu): .b4L and .b4i are display:contents so every part
   becomes a grid item of .b4s; the picker row (.b4r) and Customize are absolutely placed in the left half. */
(function(){try{
 const P='html.hg6on body #menu#menu #mb#mb .b4p.hg6.hg6';
 const LW='calc((100% - 20px) * .5 - 4px)';
 const st=document.createElement('style');st.id='v6hg';st.textContent=`
${P}{--hgCu:31px;--hgH:290px;position:relative}
${P} .b4r>.b4a{display:none!important}
${P} .b4r{position:absolute!important;left:10px;top:21px;width:${LW}!important;height:calc(var(--hgH) - var(--hgCu) - 6px)!important;
 display:grid!important;grid-template-columns:repeat(3,minmax(0,1fr));grid-template-rows:repeat(2,minmax(0,1fr));gap:5px;padding:0!important;margin:0!important;
 flex-wrap:nowrap!important;justify-content:stretch!important;zoom:1!important}
${P} .b4r>.b4c{width:auto!important;height:auto!important;min-width:0;min-height:0;margin:0!important;padding:0!important;display:flex!important;flex-direction:column;align-items:stretch;zoom:1!important;position:relative}
${P} .b4r>.b4c>em{display:none!important}
${P} .b4r>.b4c>.b4cc{flex:1 1 auto;width:auto!important;height:auto!important;min-height:0;border-radius:10px!important;position:relative;overflow:hidden;
 background:radial-gradient(75% 60% at 50% 45%,#7cc4ff 0%,#3a72c8 40%,#1a2c64 100%)!important}
${P} .b4r>.b4c.on>.b4cc{border-color:#ffe48a!important;box-shadow:0 0 0 2px #7a3a06,0 0 9px 4px #ffb52e,0 0 18px 6px #ffcf5a77,inset 0 0 12px #ffd86a99!important}
${P} .b4r>.b4c>.b4cc>img:not(.hg6p):not(.hg6d){display:none!important}
${P} .b4cc>img.hg6d{position:absolute;left:50%;bottom:3px;transform:translateX(-50%);width:92%;height:auto;z-index:1;pointer-events:none}
${P} .b4cc>img.hg6p{position:absolute;left:50%;bottom:10%;transform:translateX(-50%);height:80%;max-width:96%;object-fit:contain;object-position:50% 100%;z-index:2;pointer-events:none;
 filter:drop-shadow(0 3px 3px #000a)}
${P} .b4r>.b4c.on::after{content:"";position:absolute;right:-3px;top:-4px;width:17px;height:17px;border-radius:50%;z-index:4;pointer-events:none;
 background:#ffcf3a url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 20 20'%3E%3Cpath d='M4.5 10.5l3.6 3.6L15.5 6' fill='none' stroke='%232a1604' stroke-width='3.2' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E") center/78% no-repeat;
 box-shadow:0 0 0 1.5px #3a2006,inset 0 -2px 0 #d88a12,inset 0 2px 0 #fff3b0,0 1px 3px #000a}
${P} .b4s,${P} .b4s>.b4L,${P} .b4s .b4i{position:static!important}
${P} .b4s{display:grid!important;grid-template-columns:100%;grid-template-rows:minmax(0,1fr) auto auto auto;row-gap:4px;
 width:calc(100% * .5 - 6px)!important;height:var(--hgH)!important;margin:-7px 0 0 auto!important;padding:4px!important;box-sizing:border-box}
${P} .b4s>.b4L,${P} .b4s .b4i{display:contents!important}
${P} .b4s .b4st{grid-row:1;grid-column:1;width:100%!important;height:100%!important;min-height:0;margin:0!important}
${P} .b4s .b4n{grid-row:2;grid-column:1;margin:-12px 0 0!important;padding:0 2px!important;position:relative;z-index:5;
 display:grid!important;grid-template-columns:auto auto;grid-template-rows:auto auto auto;justify-content:center;align-items:center;column-gap:5px;row-gap:1px}
${P} .b4s .b4n>.b4sh{grid-row:1/3;grid-column:1;margin:0!important}
${P} .b4s .b4n>b{grid-row:1;grid-column:2;justify-self:start;margin:0!important}
${P} .b4s .b4n>em:not(.b4hs){grid-row:2;grid-column:2;justify-self:start;margin:0!important;zoom:.9}
${P} .b4s .b4n>em.b4hs{grid-row:3;grid-column:1/3;justify-self:stretch;margin:3px 0 0!important;padding:3px 2px 2px!important;display:flex!important;justify-content:space-around;align-items:center;gap:6px;
 background:none!important;border:0!important;border-radius:0!important;box-shadow:none!important;border-top:1px solid #e8b84e55!important;border-bottom:1px solid #e8b84e55!important;zoom:1.1}
${P} .b4s .b4k{grid-row:3;grid-column:1;margin:0!important;width:auto!important;background:none!important;border:0!important;box-shadow:none!important;zoom:.86}
${P} .b4s .b4k>div{border:0!important}
${P} .b4s .b4sp{display:none!important}
${P} .b4s>.hg6sp{grid-row:4;grid-column:1;display:flex;align-items:center;gap:6px;padding:4px 7px;border-radius:9px;
 background:linear-gradient(#262838,#13141d);border:1.5px solid #e8b84e;box-shadow:inset 0 0 8px #000a}
${P} .b4s>.hg6sp>i{font-style:normal;font-size:18px;line-height:1;filter:drop-shadow(0 1px 2px #000a)}
${P} .b4s>.hg6sp>div{display:flex;flex-direction:column;min-width:0;line-height:1.1}
${P} .b4s>.hg6sp b{font:400 12px/1.1 'Lilita One',system-ui,sans-serif;color:var(--sc,#ffd166);text-shadow:0 1px 0 #000;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
${P} .b4s>.hg6sp b small{font-size:.75em;color:#fff3c4;margin-right:3px}
${P} .b4s>.hg6sp span{font-size:9.5px;color:#e6e2f0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
${P} .b4s .b4cu,${P} .b4s .b4wt{position:absolute!important;left:10px;top:calc(21px + var(--hgH) - var(--hgCu) - 7px);width:${LW}!important;height:var(--hgCu)!important;
 margin:0!important;padding:0!important;object-fit:contain;z-index:3}
${P} .b4s .b4cu>img{width:100%!important;height:100%!important;object-fit:contain}
`;document.head.appendChild(st);
 const on=()=>window.__hg6!==0;
 const skinPic=h=>{try{const S=window.__SKI||{};const k=((window.SV&&SV.skin)||{})[h]||0;return S['b'+k+h]||S['b0'+h]||''}catch(e){return ''}};
 function fix(){try{
  document.documentElement.classList.toggle('hg6on',on());if(!on())return;
  const pan=[...document.querySelectorAll('#mb .b4p')].find(p=>p.querySelector('.b4c[onclick^="m3h"]'));if(!pan)return;
  if(!pan.classList.contains('hg6'))pan.classList.add('hg6');
  {const cs=getComputedStyle(pan);const hh=Math.round(parseFloat(cs.height)-parseFloat(cs.paddingTop)-parseFloat(cs.paddingBottom)-parseFloat(cs.borderTopWidth)-parseFloat(cs.borderBottomWidth)+7);
   if(hh>120){const v=hh+'px';if(pan.style.getPropertyValue('--hgH')!==v)pan.style.setProperty('--hgH',v)}}
  const ped=(window.__PLA||{}).ped||'';
  pan.querySelectorAll('.b4r>.b4c').forEach(b=>{const m=/m3h\('(\w)'\)/.exec(b.getAttribute('onclick')||'');if(!m)return;const h=m[1],cc=b.querySelector('.b4cc');if(!cc)return;
   const src=skinPic(h);if(!src)return;let im=cc.querySelector('img.hg6p');
   if(!im){if(ped){const d=document.createElement('img');d.className='hg6d';d.alt='';d.src=ped;cc.appendChild(d)}im=document.createElement('img');im.className='hg6p';im.alt='';cc.appendChild(im)}
   if(im.dataset.s!==src){im.dataset.s=src;im.src=src}});
  /* SP super attack box (bottom of the right side, like "Royal Strike" in the picture) */
  const sb=pan.querySelector('.b4s');if(sb){const onb=pan.querySelector('.b4r>.b4c.on');const m=onb&&/m3h\('(\w)'\)/.exec(onb.getAttribute('onclick')||'');const h=m&&m[1];
   const I=h&&typeof window.__spInfo==='function'&&window.__spInfo(h);let x=sb.querySelector(':scope>.hg6sp');
   if(I){if(!x||x.dataset.h!==h){if(x)x.remove();x=document.createElement('div');x.className='hg6sp';x.dataset.h=h;x.style.setProperty('--sc',I.c||'#ffd166');
     x.innerHTML='<i>'+I.e+'</i><div><b><small>SP</small>'+I.n+'</b><span>'+(I.b||I.s||'')+'</span></div>';sb.appendChild(x)}}
   else if(x)x.remove()}
 }catch(e){}}
 fix();setInterval(fix,400);
 try{new MutationObserver(L=>{if(L.every(m=>m.target&&m.target.closest&&m.target.closest('.b4cc')))return;fix()}).observe(document.body,{childList:true,subtree:true})}catch(e){}
}catch(e){console.warn('v6 herogrid',e)}})();
