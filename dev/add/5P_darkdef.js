/* ===== V5 (9 Dec 19:35, Pix): the game board starts in dark mode by default (both boards). The moon button (V3 v3_36, SV.set.dark)
   still switches it, and the player's choice is saved and kept for the following matches. A player who never pressed it
   (SV.set.dark not set) gets dark; a saved true/false is left alone. The body class (dk3) and the button follow SV.set.dark,
   also after the online save loads. window.__darkDef=0 turns the new default off. ===== */
(function(){try{
setInterval(()=>{try{if(typeof SV==='undefined'||!SV||window.__darkDef===0)return;SV.set=SV.set||{};
 if(SV.set.dark===undefined)SV.set.dark=true;
 const d=!!SV.set.dark;if(document.body&&document.body.classList.contains('dk3')!==d)document.body.classList.toggle('dk3',d);
 const b=document.getElementById('bdk');if(b&&b.classList.contains('on')!==d)b.classList.toggle('on',d)}catch(e){}},400);
}catch(e){}})();
