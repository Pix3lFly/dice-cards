/* v5 (9 Dec, Pix): "The first match an account plays (the tutorial match) — always against an AI named "PixelFly"; the player always wins
   the starting dice roll." The roll-off is fixed in V3 doRoll (patch "tutorial wins roll-off"); here the AI opponent is renamed PixelFly
   whenever window.__tutM (set by 25_tutorial for the first match) is on: after init(), at intro() and for the first seconds of the match. */
(function w(){if(typeof init!=='function'||typeof intro!=='function'){setTimeout(w,500);return}try{
 const NM='PixelFly';
 const fix=()=>{try{if(window.__tutM&&typeof P!=='undefined'&&P&&P[1]&&P[1].name!==NM){P[1].name=NM;try{render()}catch(e){}}}catch(e){}};
 const _i=init;init=function(){const r=_i.apply(this,arguments);fix();return r};
 const _n=intro;intro=function(){fix();return _n.apply(this,arguments)};
 setInterval(()=>{if(window.__tutM)fix()},700);
}catch(e){console.warn('v5 tutpf',e)}})();
