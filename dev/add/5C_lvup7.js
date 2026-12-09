/* v5 (5 Dec 04:41, Pix): the skill level-up window (#upm, built by ask() in V3) drawn from Pix's design, both boards, like the other rebuilt
   windows. Art: m/lvup.webp (dev/tools/ui7_build.py: rembg cut-out of dev/art/lvup/lvup.png; subtitle, skill names, descriptions, value pills
   and medallion insides erased). The live subtitle, skill icon, name, description and value pill are laid on top (positions in % of the art,
   sizes in container units). A class `lv7` is added to the window; window.__LV7=0 shows the previous look. */
(function(){
 const pre=new Image();pre.src='m/lvup.webp?v=1';
 const W=1034,H=1246,X0=26,Y0=38,pc=(v,t)=>(v/t*100).toFixed(3)+'%';
 const R0=572,R1=1135,RL=112,RR=975,RH=170,rows=[572,768,965];
 const S='#upm .uc.lv4.lv7';
 const css=`
${S}{all:unset;box-sizing:border-box!important;position:relative!important;display:block!important;width:min(94vw,470px,calc(88svh*${W}/${H}))!important;max-width:none!important;aspect-ratio:${W}/${H};container-type:inline-size;background:url(m/lvup.webp?v=1) center/100% 100% no-repeat!important;border:0!important;box-shadow:none!important;padding:0!important;filter:drop-shadow(0 10px 18px #000a);animation:lv7in .35s cubic-bezier(.2,1.4,.4,1) both}
@keyframes lv7in{from{transform:scale(.7);opacity:0}to{transform:none;opacity:1}}
${S}.lv7s{animation:none!important}
${S}::before,${S}::after{content:none!important;display:none!important}
${S} .rib{display:none!important}
${S} .sub{position:absolute!important;left:${pc(312-X0,W)};top:${pc(468-Y0,H)};width:${pc(460,W)};height:${pc(50,H)};margin:0!important;display:flex!important;align-items:center;justify-content:center;font:400 4.3cqw/1 'Lilita One',system-ui,sans-serif!important;color:#5a3010!important;text-shadow:0 1px 0 #fff4d0!important;opacity:1!important;white-space:nowrap}
${S} .rows{position:absolute!important;left:${pc(RL-X0,W)};top:${pc(R0-Y0,H)};width:${pc(RR-RL,W)};height:${pc(R1-R0,H)};display:block!important;margin:0!important}
${S} .sr{all:unset;box-sizing:border-box!important;position:absolute!important;left:0;width:100%!important;height:${pc(RH,R1-R0)}!important;display:flex!important;align-items:center;gap:1.6cqw!important;padding:0 2.6cqw 0 ${pc(306-RL,RR-RL)}!important;border-radius:3.2cqw!important;cursor:pointer;background:none!important;border:0!important;box-shadow:none!important;color:#fff!important;text-align:left}
${rows.map((y,i)=>`${S} .sr:nth-child(${i+1}){top:${pc(y-R0,R1-R0)}}`).join('\n')}
${S} .sr:not(:disabled):hover,${S} .sr:not(:disabled):focus-visible{box-shadow:0 0 0 .6cqw #ffe08acc,0 0 3cqw #ffd166!important}
${S} .sr:not(:disabled):active{transform:scale(.98)}
${S} .sr:disabled{cursor:default}
${S} .sr:disabled>*{opacity:.5;filter:grayscale(.6)}
${S} .sr .ic{position:absolute!important;left:${pc(211-RL,RR-RL)};top:50%;transform:translate(-50%,-50%);width:13.5cqw!important;height:13.5cqw!important;margin:0!important;border:0!important;box-shadow:none!important;background:none!important;display:flex!important;align-items:center;justify-content:center;font-size:7.2cqw!important;filter:drop-shadow(0 .4cqw .3cqw #000a)}
${S} .sr .ic img{width:62%!important;height:62%!important;object-fit:contain}
${S} .sr .tx{flex:1;min-width:0;display:flex!important;flex-direction:column;gap:.3cqw}
${S} .sr .tx b{font:400 4.7cqw/1.05 'Lilita One',system-ui,sans-serif!important;color:#fff!important;text-shadow:0 .35cqw 0 #3a1c06,0 0 .4cqw #3a1c06!important}
${S} .sr .tx small{font:600 3.05cqw/1.18 system-ui,sans-serif!important;color:#fff3e2!important;opacity:1!important;text-shadow:0 .2cqw 0 #2a1406}
${S} .sr .nv{flex:none;padding:1.5cqw 2.4cqw!important;border-radius:2.4cqw!important;background:linear-gradient(#2e180b,#1e0f06)!important;border:.35cqw solid #7a4a1c;box-shadow:inset 0 .5cqw 1cqw #000a,0 .3cqw 0 #ffffff1a!important;font:400 4.5cqw/1 'Lilita One',system-ui,sans-serif!important;color:#fff!important;white-space:nowrap}
${S} .sr .nv i{font-style:normal;color:#ffc93d!important;margin:0 .8cqw}
${S} .sr .nv u{text-decoration:none;color:#8dff4a!important}
`;
 const st=document.createElement('style');st.id='lv7css';st.textContent=css;document.head.appendChild(st);
 /* 9 Dec (Pix: "keeps disappearing and appearing"): V3 calls ask() again every 400 ms while skill points are left, which rebuilds the
    window; the pop-in animation then replayed each time. Now it plays only when the window first opens (class lv7s = no animation). */
 let shown=false;
 const tag=()=>{if(window.__LV7===0)return;const el=document.getElementById('upm');const u=document.querySelector('#upm .uc.lv4');if(!u)return;
  if(!u.classList.contains('lv7')){u.classList.add('lv7');if(shown)u.classList.add('lv7s')}
  if(el&&el.style.display!=='none')shown=true};
 (function hook(){const el=document.getElementById('upm');if(!el){setTimeout(hook,500);return}new MutationObserver(tag).observe(el,{childList:true,subtree:true});
  new MutationObserver(()=>{if(el.style.display==='none')shown=false}).observe(el,{attributes:true,attributeFilter:['style']});tag()})();
})();
