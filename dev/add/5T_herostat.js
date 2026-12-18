/* v5 (10 Dec 01:36, Pix): Play page, Choose Your Hero window — beside the class bubble under the hero name (e.g. "⚔ Knight") a
   small bubble with the selected hero's starting HP, AP and gold, as the match starts them: hero base + gear (same sum as V3's
   match start: ap = HD.ap + gear[0], hp = HD.hp + gear[1]×2, gold = HD.g + gear[2]×2; guild perks are added in the match on top).
   Portrait and landscape. window.__heroStat=0 turns it off. */
(function w(){if(typeof menu!=='function'||typeof SV==='undefined'||typeof HD==='undefined'){setTimeout(w,500);return}try{
 const css=document.createElement('style');css.textContent=`
#mb .b4n em.b4hs{margin-left:4px;display:inline-flex;align-items:center;gap:2px;white-space:nowrap;font-size:10.5px!important;padding:1px 6px!important}
#mb .b4n em.b4hs i{font-style:normal;color:#ffd166;font-size:9px}
#mb .b4n em.b4hs b{font:inherit;color:inherit;margin-right:3px}#mb .b4n em.b4hs b:last-child{margin-right:0}
#mb .b4n.b4tt>em{font-size:11px!important;padding:1px 5px!important}#mb .b4n.b4tt>em.b4hs{font-size:9.5px!important;margin-left:3px}
#mb .b4n em.b4hs img{width:12px;height:12px;object-fit:contain;vertical-align:-1px}
`;document.head.appendChild(css);
 const stats=h=>{const d=HD[h];if(!d)return null;let g=[0,0,0];try{if(typeof gr==='function')g=gr(h)||g}catch(e){}return {hp:d.hp+(g[1]||0)*2,ap:d.ap+(g[0]||0),gold:d.g+(g[2]||0)*2}};
 function deco(){if(window.__heroStat===0)return;const em=document.querySelector('#mb .b4p:not(.bs) .b4n:not(.emp)>em:not(.b4hs)');if(!em)return;const h=SV.mine,s=stats(h);if(!s)return;
  const coin=(typeof U!=='undefined'&&U.coin)?'<img alt="" src="'+U.coin+'">':'🪙';
  const html='<i>HP</i><b>'+s.hp+'</b><i>AP</i><b>'+s.ap+'</b>'+coin+'<b>'+s.gold+'</b>';let b=em.parentElement.querySelector('em.b4hs');
  if(!b){b=document.createElement('em');b.className='b4hs';em.insertAdjacentElement('afterend',b)}/* 18 Dec: compare with what WE last wrote, not with innerHTML — in Arabic the translator rewrites HP/AP, the bubble was rewritten, translated again… forever (game froze) */if(b.dataset.k!==html){b.dataset.k=html;b.innerHTML=html}
  /* long class names (Fire Mage, Huntress): shrink both bubbles a little so they stay on one line */const n=em.parentElement;if(b.offsetTop>em.offsetTop+4)n.classList.add('b4tt')}
 const mo=new MutationObserver(()=>{try{deco()}catch(e){}});
 (function hook(){/* #mb is rebuilt on every pick: watch the whole page so nothing waits for the 1 s timer */mo.observe(document.body,{childList:true,subtree:true});deco()})();
 setInterval(deco,1000);
}catch(e){console.warn('v5 herostat',e)}})();
