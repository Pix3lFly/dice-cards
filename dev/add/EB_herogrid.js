/* v6 (25 Dec 2026, Pix): Play page — "Choose Your Hero" window laid out like Pix's reference picture:
   the six heroes as full-body pictures in a grid on the LEFT, the chosen hero on the RIGHT with its name/stats
   over the bottom of the picture and the skills + Customize under it. Layout only: the game's own colours,
   frames, pills and pictures are kept. Pix may reverse it: window.__hg6=0 turns it off.
   How: the picker row (.b4r) is stretched over the left part of the panel (it stays the arrows' anchor, so the
   arrows don't move); .b4s becomes the right column; .b4i is display:contents so its parts join .b4s's grid. */
(function(){try{
 const P='html.hg6on body #menu#menu #mb#mb .b4p.hg6.hg6';
 const st=document.createElement('style');st.id='v6hg';st.textContent=`
${P}{--hgR:162px;--hgH:290px}
html.ls5${P.slice(4)}{--hgR:164px}
${P} .b4r{position:absolute!important;left:10px;top:21px;width:calc(100% - var(--hgR) - 26px)!important;height:var(--hgH)!important;
 display:grid!important;grid-template-columns:1fr 1fr;grid-template-rows:repeat(3,1fr);gap:5px;padding:0!important;margin:0!important;flex-wrap:nowrap!important;justify-content:stretch!important;zoom:1!important}
${P} .b4r>.b4a.r{right:calc(-45px - var(--hgR) - 6px)!important;left:auto!important}
${P} .b4r>.b4c{width:auto!important;height:auto!important;min-width:0;min-height:0;margin:0!important;padding:0!important;display:flex!important;flex-direction:column;align-items:stretch;gap:2px;zoom:1!important}
${P} .b4r>.b4c>.b4cc{flex:1 1 auto;width:auto!important;height:auto!important;min-height:0;border-radius:10px!important;position:relative;overflow:hidden;
 background:radial-gradient(70% 60% at 50% 55%,#d8f0ff 0%,#7cc4ff 16%,#3a72c8 45%,#1a2c64 100%)!important}
${P} .b4r>.b4c>.b4cc>img:not(.hg6p):not(.hg6d){display:none!important}
${P} .b4cc>img.hg6d{position:absolute;left:50%;bottom:2px;transform:translateX(-50%);width:84%;height:auto;z-index:1;pointer-events:none}
${P} .b4cc>img.hg6p{position:absolute;left:50%;bottom:9%;transform:translateX(-50%);height:84%;max-width:92%;object-fit:contain;object-position:50% 100%;z-index:2;pointer-events:none;
 filter:drop-shadow(0 0 4px #8fd0ff) drop-shadow(0 3px 3px #000a)}
${P} .b4r>.b4c>em{flex:none;align-self:center;max-width:100%;overflow:hidden;text-overflow:ellipsis}
${P} .b4s{display:grid!important;grid-template-columns:100%;grid-template-rows:minmax(0,1fr) auto auto auto;gap:5px;
 width:var(--hgR)!important;height:var(--hgH)!important;margin:-7px 0 0 auto!important;padding:4px!important;box-sizing:border-box;position:relative}
${P} .b4s>.b4i{display:contents!important}
${P} .b4s>.b4st{grid-row:1;grid-column:1;width:100%!important;height:100%!important;min-height:44%;margin:0!important}
${P} .b4s .b4n{grid-row:2;grid-column:1;margin:0!important;padding:0!important;display:flex!important;flex-wrap:wrap!important;align-items:center;justify-content:center;column-gap:4px;row-gap:2px}
${P} .b4s .b4n>em{margin:0!important;white-space:nowrap;zoom:.92}
${P} .b4s .b4k{grid-row:3;grid-column:1;margin:0!important;width:auto!important;zoom:.86}
${P} .b4s .b4cu,${P} .b4s .b4wt{grid-row:4;grid-column:1;margin:0 auto!important;width:100%!important;max-width:100%}
${P} .b4s .b4sp{display:none!important}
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
 }catch(e){}}
 fix();setInterval(fix,400);
 try{new MutationObserver(L=>{if(L.every(m=>m.target&&m.target.closest&&m.target.closest('.b4cc')))return;fix()}).observe(document.body,{childList:true,subtree:true})}catch(e){}
}catch(e){console.warn('v6 herogrid',e)}})();
