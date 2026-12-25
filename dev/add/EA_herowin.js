/* v6 (25 Dec 2026, Pix): Play page — "Choose Your Hero" window restyled like Pix's reference picture
   (deep royal-blue panel, bright gold rim, blue glowing hero tiles with gold frames, selected tile glows gold
   with a ✔ badge, navy info boxes with gold edges). Style only: no layout, size, text or model changes.
   Only the hero window (the .b4p that holds the hero picker). window.__hw6=0 turns it off (Pix may reverse it). */
(function(){try{
 const H='html:not(.nohw6) body #mb .b4p:has(.b4c[onclick^="m3h"])';
 const st=document.createElement('style');st.id='v6hw';st.textContent=`
${H}{background:radial-gradient(130% 70% at 50% 0%,#3a6ad0 0%,#1f3d8e 42%,#0f1f52 100%)!important;
 border-color:#ffd15e!important;
 box-shadow:inset 0 0 0 1.5px #fff1b8,inset 0 0 0 3.5px #d9961f,inset 0 0 0 5px #5a3408,inset 0 0 26px #050b22cc,0 0 0 2px #3a2006,0 0 10px #ffc94a55,0 5px 16px #000a!important}
${H} .b4cc{border-radius:13px!important;background:radial-gradient(85% 85% at 50% 38%,#5aa2ff 0%,#2a5cc4 45%,#12276a 100%)!important;
 border-color:#e8b84e!important;box-shadow:0 0 0 2px #3a2006,inset 0 0 0 1.5px #0b1840,inset 0 -6px 10px #0b184099,0 3px 6px #0008!important}
${H} .b4cc img{border-radius:10px}
${H} .b4c.on .b4cc{border-color:#ffe48a!important;
 box-shadow:0 0 0 2px #7a3a06,0 0 10px 5px #ffb52e,0 0 24px 8px #ffcf5a88,inset 0 0 10px #ffd86a88!important}
${H} .b4c{position:relative}
${H} .b4c.on::after{content:"";position:absolute;right:-3px;top:-4px;width:17px;height:17px;border-radius:50%;z-index:3;pointer-events:none;
 background:#ffcf3a url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 20 20'%3E%3Cpath d='M4.5 10.5l3.6 3.6L15.5 6' fill='none' stroke='%232a1604' stroke-width='3.2' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E") center/78% no-repeat;
 box-shadow:0 0 0 1.5px #3a2006,inset 0 -2px 0 #d88a12,inset 0 2px 0 #fff3b0,0 1px 3px #000a}
${H} .b4c em{background:linear-gradient(#1d3478,#0c1a48)!important;border-color:#e8b84e!important}
${H} .b4c.on em{border-color:#ffe48a!important;box-shadow:0 0 8px #ffb52eaa!important}
${H} .b4s{background:linear-gradient(160deg,#21408f,#132b66 55%,#0c1c4a)!important;border:1.5px solid #e8b84e!important;
 box-shadow:inset 0 0 0 1px #3a2006,inset 0 0 18px #04091ecc,0 1px 0 #ffe7a033!important}
${H} .b4st{box-shadow:inset 0 0 0 2.5px #f2c45a,inset 0 0 0 4px #5a3408,inset 0 0 22px #0a1a4a,0 0 14px #4da6ff55,0 0 0 1.5px #3a2006!important}
${H} .b4n em,${H} .b4n em.b4hs{background:linear-gradient(#1a2f70,#0b1840)!important;border-color:#e8b84e!important;box-shadow:inset 0 1px 0 #ffffff1a!important}
${H} .b4k{background:linear-gradient(#18306e,#0b1638)!important;border-color:#e8b84e!important;
 box-shadow:inset 0 0 0 1px #3a2006,inset 0 0 12px #030818cc,inset 0 1px 0 #ffffff14!important}
${H} .b4k>div+div{border-color:#e8b84e55!important}
`;document.head.appendChild(st);
 setInterval(()=>{try{document.documentElement.classList.toggle('nohw6',window.__hw6===0)}catch(e){}},1500);
}catch(e){console.warn('v6 herowin',e)}})();
