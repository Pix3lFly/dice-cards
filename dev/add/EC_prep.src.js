/* v6 (25 Dec 2026, Pix): Play page in the "Battle Preparation" style of Pix's mock-ups (dev/art/prep/mock_P.png, mock_L.png).
   Source file: edit THIS file, then run `python3 dev/tools/prep/build.py` (puts the ribbon art in as data URIs → dev/add/EC_prep.js).
   - "Battle Preparation" title ribbon on top; each window gets a blue ribbon ("Heroes" with the helmet, "Bases" with the house);
     ribbon words are live text (Arabic works), the art is cut from the mock-up with the words erased.
   - Windows: dark slate panel with a gold frame. Icon row with the two arrows inside the window; icon names hidden; picked icon glows.
   - Heroes: big hero picture on the left; right: shield + name + class box, HP / AP / gold box, three skill boxes;
     bottom row: Customize (gold button) under the picture and the SP super attack box (both views; Pix 25 Dec 11:20 moved them under
     the picture in landscape too).
   - Bases: big base picture on a blue glow on the left; right: parchment ribbon with the base name, level, Pass/Land box,
     Upgrade button (opens Arsenal → Bases on that base).
   - Portrait: the windows reach nearly the screen edges (6 px), the whole page is scaled to fit between the top bar and the nav.
     Landscape: both windows side by side as one frame with a divider, scaled to fit.
   window.__bp6=0 turns it all off (Pix may reverse it). */
(function(){try{
 const ART=/*ART*/{};
 const A='html.bp6on body #menu#menu #mb#mb .b4>.b4in';
 const L='html.bp6on.ls5 body #menu#menu #mb#mb .b4>.b4in';
 const H=A+'>.b4p:not(.bs)',B=A+'>.b4p.bs',HL=L+'>.b4p:not(.bs)',BL=L+'>.b4p.bs';
 const BOX='background:linear-gradient(#262a35,#1a1d25);border:1.5px solid #8c6a30;border-radius:9px;box-shadow:inset 0 1px 0 #ffffff12,inset 0 0 10px #0007';
 const GOLD=`background:linear-gradient(#fff08a,#ffd23a 38%,#f5ad0e 62%,#ffc93a);border:2.5px solid #4a2604;border-radius:11px;
  box-shadow:inset 0 2px 0 #fffbe0,inset 0 -3px 0 #c97a04,inset 0 0 0 1px #ffe58a,0 2px 0 #2a1402,0 3px 6px #0008;color:#2a1404;
  font:400 17px/1 'Lilita One',system-ui,sans-serif;display:flex;align-items:center;justify-content:center;gap:8px;cursor:pointer;
  text-shadow:0 1px 0 #fff4c0;white-space:nowrap`;
 const css=`
html.bp6on body #menu#menu #mb#mb.b4on{overflow:visible!important}
html.bp6on body #menu#menu #mb#mb>.b4{justify-content:flex-start!important;align-items:flex-start!important;overflow:visible!important}
${A}{zoom:var(--bpz,1)!important;width:378px!important;min-width:0!important;max-width:none!important;height:672px!important;box-sizing:border-box!important;margin:0!important;padding:0 0 4px!important;
 position:relative!important;left:var(--bpx,0px)!important;top:0!important;transition:none!important;animation:none!important;display:flex!important;flex-direction:column!important;align-items:stretch!important;gap:0!important;transform:none!important}
${A}>.bpT{position:relative;z-index:6;align-self:center;width:290px;height:48px;margin:-9px 0 -9px;display:flex;align-items:center;justify-content:center;
 background:url("${ART.title}") center/contain no-repeat;pointer-events:none}
${A}>.bpT>span{font:400 20px/1 'Lilita One',system-ui,sans-serif;color:#ffe9a6;letter-spacing:.01em;margin-top:-5px;
 -webkit-text-stroke:4px #4a0b0b;paint-order:stroke fill;text-shadow:0 2px 0 #3a0606;white-space:nowrap}
${A}>.b4p{zoom:1!important;width:auto!important;height:auto!important;min-height:0!important;max-height:none!important;margin:19px 0 0!important;padding:22px 8px 8px!important;
 box-sizing:border-box!important;position:relative!important;transform:none!important;
 background:radial-gradient(120% 80% at 50% 0%,#353a47,#22252e 60%,#1b1d24)!important;border:3px solid #d1a043!important;border-radius:14px!important;border-image:none!important;
 box-shadow:0 0 0 2px #3a2208,inset 0 0 0 2px #5a3c14,inset 0 0 0 3.5px #f4d98055,inset 0 0 22px #0008,0 5px 12px #000a!important}
${A}>.b4p::before,${A}>.b4p::after{display:none!important}
${A}>.b4p,${A}>.b4p *{transition-property:opacity,filter,box-shadow,transform!important}
${A}>.b4p>.b4t{display:none!important}
${A}>.b4p>.bpR{position:absolute;z-index:5;left:50%;top:-20px;transform:translateX(-50%);width:200px;height:40px;display:flex;align-items:center;justify-content:center;
 padding-left:44px;box-sizing:border-box;background:url("${ART.rh}") center/100% 100% no-repeat;pointer-events:none}
${A}>.b4p.bs>.bpR{background-image:url("${ART.rb}");width:198px;padding-left:38px}
${A}>.b4p>.bpR>span{font:400 20px/1 'Lilita One',system-ui,sans-serif;color:#fff;-webkit-text-stroke:3.5px #0c2a6e;paint-order:stroke fill;text-shadow:0 2px 0 #081c4c;margin-top:-3px}
/* icon row */
${A}>.b4p>.b4r{position:relative!important;display:flex!important;flex-wrap:nowrap!important;justify-content:center!important;align-items:center!important;gap:4px!important;
 padding:1px 30px!important;margin:0!important;width:auto!important;height:auto!important;zoom:1!important;left:auto!important;top:auto!important}
${A}>.b4p>.b4r>.b4a{position:absolute!important;top:50%!important;bottom:auto!important;transform:translateY(-50%)!important;width:25px!important;height:40px!important;margin:0!important;
 background:linear-gradient(#3b404e,#20232c)!important;border:2px solid #d8a945!important;border-radius:8px!important;box-shadow:0 2px 0 #0009,inset 0 1px 0 #ffffff1a!important;
 display:flex!important;align-items:center;justify-content:center;padding:0!important;zoom:1!important}
${A}>.b4p>.b4r>.b4a.l{left:0!important;right:auto!important}
${A}>.b4p>.b4r>.b4a.r{right:0!important;left:auto!important}
${A}>.b4p>.b4r>.b4a svg{width:12px!important;height:19px!important}
${A}>.b4p>.b4r>.b4c{width:auto!important;height:auto!important;margin:0!important;padding:0!important;zoom:1!important;flex:none!important}
${A}>.b4p>.b4r>.b4c>em{display:none!important}
${A}>.b4p>.b4r>.b4c>.b4cc{width:43px!important;height:43px!important;margin:0!important}
${A}>.b4p.bs>.b4r>.b4c>.b4cc{width:37px!important;height:37px!important}
${A}>.b4p>.b4r>.b4c>.b4cc>img{width:calc(100% - 4px)!important;height:calc(100% - 4px)!important}
${A}>.b4p>.b4r>.b4c.on>.b4cc{box-shadow:0 0 0 2px #fff0a8,0 0 9px 4px #ffbe2e,0 0 18px 6px #ffd76a77!important}
/* shared */
${A}>.b4p>.b4s{display:grid!important;grid-template-columns:minmax(0,1.07fr) minmax(0,1fr);column-gap:7px;row-gap:5px;margin:7px 0 0!important;padding:0!important;
 width:auto!important;height:auto!important;background:none!important;border:0!important;box-shadow:none!important;zoom:1!important;position:relative!important}
${A}>.b4p>.b4s::before,${A}>.b4p>.b4s::after{display:none!important}
${A}>.b4p>.b4s .b4i,${A}>.b4p>.b4s>.b4L{display:contents!important}
/* 5W's own SP badge (made by its playFix on real devices) — ours (.bpSP) replaces it */
${A}>.b4p>.b4s .b4sp{display:none!important}
${A}>.b4p>.b4s .b4st{grid-area:pic;width:auto!important;height:auto!important;min-height:0!important;margin:0!important;align-self:stretch}
/* heroes */
${H}>.b4s{grid-template-areas:"pic n" "pic st" "pic k" "cu sp";grid-template-rows:auto auto minmax(0,1fr) 40px;height:218px!important}
${H}>.b4s .b4st{min-height:0!important}
${H}>.b4s .b4n{grid-area:n;display:grid!important;grid-template-columns:auto minmax(0,1fr);grid-template-rows:auto auto;align-items:center;column-gap:7px;row-gap:2px;
 margin:0!important;padding:5px 7px!important;${BOX}}
${H}>.b4s .b4n>.b4sh{grid-row:1/3;grid-column:1;margin:0!important;zoom:1.12}
${H}>.b4s .b4n>b{grid-row:1;grid-column:2;margin:0!important;font-size:18px!important;line-height:1.05!important;justify-self:start;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%}
${H}>.b4s .b4n>em:not(.b4hs){grid-row:2;grid-column:2;justify-self:start;margin:0!important}
${H}>.b4s .b4n>em.b4hs{display:none!important}
${H}>.b4s>.bpSt{grid-area:st;display:flex;align-items:center;justify-content:space-around;gap:2px;padding:3px 4px;${BOX}}
${H}>.b4s>.bpSt>span{display:flex;align-items:center;gap:4px}
${H}>.b4s>.bpSt i{font-style:normal;font-size:19px;line-height:1;filter:drop-shadow(0 1px 1px #000a)}
${H}>.b4s>.bpSt img{width:21px;height:21px}
${H}>.b4s>.bpSt em{font-style:normal;display:flex;flex-direction:column;line-height:1;font:400 10px/1 'Lilita One',system-ui,sans-serif;color:#e9e3d2}
${H}>.b4s>.bpSt em b,${H}>.b4s>.bpSt>span>b{font:400 15px/1 'Lilita One',system-ui,sans-serif;color:#fff}
${H}>.b4s .b4k{grid-area:k;min-height:0;overflow:hidden;display:grid!important;grid-template-columns:repeat(3,minmax(0,1fr));gap:4px;margin:0!important;padding:0!important;width:auto!important;
 background:none!important;border:0!important;box-shadow:none!important}
${H}>.b4s .b4k>div{${BOX};overflow:hidden;min-height:0;border-left-width:1.5px!important;border-right-width:1.5px!important;padding:3px 2px 2px!important;margin:0!important;display:flex!important;flex-direction:column;align-items:center;justify-content:flex-start}
${H}>.b4s .b4k>div>i{font-size:17px!important;line-height:1.1!important}
${H}>.b4s .b4k>div>b{font-size:calc(13.5px * var(--fz,1))!important}
${H}>.b4s .b4k>div>span{font-size:calc(10px * var(--fz,1))!important;line-height:1.12!important}
${H}>.b4s .b4cu{grid-area:cu;width:auto!important;height:40px!important;margin:0!important;padding:0!important;background:none!important;border:0!important;box-shadow:none!important;align-self:center}
${H}>.b4s .b4cu>img{display:none!important}
${H}>.b4s .b4cu>.bpBt,${B}>.b4s>.bpUp{${GOLD};width:100%;height:100%;max-height:40px;box-sizing:border-box}
${H}>.b4s .b4cu>.bpBt svg,${B}>.b4s>.bpUp svg{width:24px;height:24px;flex:none}
${H}>.b4s .b4wt{grid-area:cu;width:100%!important;height:auto!important;margin:0!important;align-self:center}
${H}>.b4s>.bpSP{grid-area:sp;display:flex;align-items:center;gap:6px;padding:3px 8px;min-height:40px;box-sizing:border-box;${BOX};border-color:#d8a945}
${H}>.b4s>.bpSP>i{font-style:normal;font-size:24px;line-height:1;filter:drop-shadow(0 1px 2px #000a)}
${H}>.b4s>.bpSP>div{display:flex;flex-direction:column;gap:2px;min-width:0}
${H}>.b4s>.bpSP b{font:400 15px/1.05 'Lilita One',system-ui,sans-serif;color:#fff;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
${H}>.b4s>.bpSP span{font-size:10px;line-height:1.1;color:#e6dfcc}
/* bases */
${B}>.b4s{grid-template-areas:"pic nm" "pic lv" "pic fx" "pic up";grid-template-rows:33px auto minmax(0,1fr) 38px;row-gap:3px;height:140px!important}
${B}>.b4s .b4st.bst{min-height:0!important;border:0!important;border-radius:12px!important;
 background:radial-gradient(60% 55% at 50% 50%,#8fd0ff 0%,#3d86e0 30%,#1d4596 62%,#142554 100%)!important;box-shadow:inset 0 0 18px #0a1a44,0 0 0 1px #0006!important}
${B}>.b4s .b4st.bst>.pla{display:none!important}
${B}>.b4s .b4bi,${B}>.b4s .b4bn{display:contents!important}
${B}>.b4s .b4bn>i{display:none!important}
${B}>.b4s .b4bn>b{grid-area:nm;justify-self:stretch;height:33px;display:flex!important;align-items:center;justify-content:center;margin:0!important;padding:0 16px 3px!important;
 background:url("${ART.parch}") center/100% 100% no-repeat!important;color:#3a2210!important;font:400 17px/1 'Lilita One',system-ui,sans-serif!important;text-shadow:0 1px 0 #fff3cc!important;
 white-space:nowrap;-webkit-text-stroke:0!important}
${B}>.b4s .b4bn>em{grid-area:lv;justify-self:center;margin:0!important;padding:0!important;background:none!important;border:0!important;box-shadow:none!important;
 font:400 15px/1 'Lilita One',system-ui,sans-serif!important;color:#f3ead2!important}
/* 25 Dec (Pix): portrait level line smaller so Pass / Land get more room (landscape keeps 15px below) */
${B}>.b4s .b4bn>em{font-size:11.5px!important;margin:-2px 0!important}
${B}>.b4s .b4bl{grid-area:fx;display:flex!important;flex-direction:column;justify-content:center;gap:4px;margin:0!important;padding:5px 8px!important;overflow:hidden;min-height:0;${BOX}}
${B}>.b4s .b4bl>span{font-size:calc(13px * var(--fz,1))!important;line-height:1.15!important}
${B}>.b4s>.bpUp{grid-area:up}
${B}>.b4s .b4wt{grid-area:up;width:100%!important;height:auto!important;margin:0!important;align-self:center}
/* match buttons */
${A}>.b4g{zoom:1!important;margin:7px 0 0!important;width:auto!important;justify-content:center!important;gap:2px!important}
${A}>.b4g>.b4m{width:154px!important;height:auto!important}
${A}>.b4g>.b4m>img{width:100%!important;height:auto!important}
/* ---------- landscape: one frame with two halves ---------- */
${L}{width:var(--bpW,780px)!important;height:420px!important;align-content:start!important;display:grid!important;grid-template-columns:1fr 1fr!important;grid-template-rows:auto auto auto!important;column-gap:0!important;row-gap:0!important}
${L}>.bpT{grid-column:1/-1;grid-row:1;justify-self:center;margin:-6px 0 -24px;width:320px;height:52px}
${L}>.b4p{grid-row:2;margin:0!important;padding:34px 10px 9px!important;justify-self:stretch!important;align-self:stretch!important;max-width:none!important;min-width:0!important}
${HL}{grid-column:1;border-radius:14px 0 0 14px!important;border-right-width:0!important}
${BL}{grid-column:2;border-radius:0 14px 14px 0!important;border-left:2px solid #6b4a1c!important}
/* Pix 11:45: ribbons sit on the frame's top edge like portrait; each is centred in the part of its half not covered by the title */
${L}>.b4p>.bpR{top:-19px;height:37px;width:182px}
${L}>.b4p.bs>.bpR{width:178px}
${HL}>.bpR{left:calc((100% - 172px) / 2)}
${BL}>.bpR{left:calc(172px + (100% - 172px) / 2)}
${L}>.b4p>.b4r>.b4c>.b4cc{width:52px!important;height:52px!important}
${L}>.b4p.bs>.b4r>.b4c>.b4cc{width:45px!important;height:45px!important}
${L}>.b4p>.b4r>.b4a{height:48px!important;width:28px!important}
${L}>.b4g{grid-column:1/-1;grid-row:3;justify-self:center;margin:4px 0 0!important}
${HL}>.b4s{grid-template-areas:"pic n" "pic st" "pic k" "cu sp";grid-template-rows:auto auto minmax(0,1fr) 36px;height:222px!important}
${HL}>.b4s .b4st{min-height:0!important}
${HL}>.b4s .b4cu{height:36px!important}
${HL}>.b4s{grid-template-columns:minmax(0,.98fr) minmax(0,1.02fr)!important}
${HL}>.b4s .b4n{padding:4px 7px!important}
${HL}>.b4s>.bpSt{padding:2px 4px}
${HL}>.b4s>.bpSP{min-height:36px}
${BL}>.b4s{height:222px!important;grid-template-rows:33px auto minmax(0,1fr) 38px}
${BL}>.b4s{row-gap:4px}
${BL}>.b4s .b4bn>em{font-size:15px!important;margin:0!important}
/* 25 Dec (Pix): landscape Casual / Ranked twice as long */
${L}>.b4g>.b4m{width:308px!important}
${BL}>.b4s .b4st.bst{min-height:0!important}
`;
 const st=document.createElement('style');st.id='v6bp';st.textContent=css;document.head.appendChild(st);
 const on=()=>window.__bp6!==0;
 /* Arabic for text we write ourselves (SP name/text): the game's own dictionary, numbers as # (like the translator) */
 const T=s=>{try{const D=window.__ARD;if(!D||document.documentElement.lang!=='ar'||!s)return s;if(D[s])return D[s];const n=s.match(/\d+(\.\d+)?/g)||[];const v=D[s.replace(/\d+(\.\d+)?/g,'#')]||D[s.replace(/\d+/g,'#')];
  if(!v)return s;let i=0;return v.replace(/#(\.#)?/g,()=>n[i++]||'')}catch(e){return s}};
 /* Arabic for the new words (only added when the game has none for them) */
 const AR={'Battle Preparation':'التحضير للمعركة','Heroes':'الأبطال','Bases':'القواعد','Customize':'تخصيص','Upgrade':'ترقية',
  /* the SP names/texts (5W adds these too, but its copy can be lost when the dictionary is rebuilt) */
  'Royal Strike':'الضربة الملكية','Absorb Blood':'امتصاص الدم','Meteor Row':'صف النيازك','Shatter Prism':'موشور التحطيم','Phantom Veil':'الحجاب الشبحي','Arrow Storm':'عاصفة السهام',
  'Mighty hit · ×#.# damage':'ضربة جبّارة · ضرر ×#.#','Steal # HP from the enemy':'اسرق # صحة من الخصم','Burn a side + meteor':'احرق جانبًا + نيزك',
  'Freeze · next hit ×#':'تجميد · الضربة التالية ×#','Dodge # attacks, hit back':'تفادَ هجومين واضرب','# quick hits in a row':'# ضربات سريعة متتالية'};
 function arAdd(){try{const D=window.__ARD;if(!D)return false;for(const k in AR)if(!D[k])D[k]=AR[k];return true}catch(e){return false}}
 const HANGER='<svg viewBox="0 0 24 24" fill="none" stroke="#2a1404" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><path d="M12 7.5a2.3 2.3 0 1 1 2.3-2.3c0 1.3-1 1.9-2.3 2.6v1.4"/><path d="M12 9.2 2.8 16.6c-.8.7-.3 1.9.7 1.9h17c1 0 1.5-1.2.7-1.9Z"/></svg>';
 const ARROW='<svg viewBox="0 0 24 24"><path d="M12 2.5 3 12h5.6v9.5h6.8V12H21Z" fill="#2a1404"/></svg>';
 function el(tag,cls,html){const e=document.createElement(tag);e.className=cls;if(html!=null)e.innerHTML=html;return e}
 window.__bpUp=function(){try{const b=(window.SV&&SV.base)||null;menu('coll');try{c3t('base')}catch(e){}if(b){try{c3b(b)}catch(e){}}}catch(e){}};
 let lastZ='';
 function fix(){try{
  const html=document.documentElement;html.classList.toggle('bp6on',on());if(!on())return;
  /* only while the menu is open (never costs anything during a match) */
  const mn=document.getElementById('menu');if(!mn||mn.style.display==='none'||getComputedStyle(mn).display==='none')return;
  /* the game briefly keeps the old page on top while the new one loads (19_battle hold()): dress both, scale from the real one */
  const all=[...document.querySelectorAll('#mb .b4>.b4in')];if(!all.length)return;
  arAdd();all.forEach(dress);
  const inn=all.find(i=>!/absolute/.test(i.parentElement.getAttribute('style')||''))||all[all.length-1];
  scale(inn,all);
 }catch(e){}}
 function dress(inn){try{
  /* 25 Dec (Pix): landscape Casual / Ranked twice as long — the game's pictures widened (dev/tools/prep/longbtn.py); portrait keeps the originals */
  {const ls=document.documentElement.classList.contains('ls5');inn.querySelectorAll(':scope>.b4g>.b4m>img').forEach(im=>{const b=im.parentElement,rk=/b4go\(1\)/.test(b.getAttribute('onclick')||'');const cur=im.getAttribute('src')||'';if(cur!==ART.clong&&cur!==ART.rlong)im.dataset.o0=cur;const want=ls?(rk?ART.rlong:ART.clong):im.dataset.o0;if(want&&cur!==want){im.src=want;delete b.dataset.arc;b.querySelectorAll(':scope>.arc4').forEach(e=>e.remove())}})}
  if(!inn.querySelector(':scope>.bpT')){const t=el('div','bpT');t.appendChild(el('span','','Battle Preparation'));inn.insertBefore(t,inn.firstChild)}
  const hp=inn.querySelector(':scope>.b4p:not(.bs)'),bp=inn.querySelector(':scope>.b4p.bs');
  [[hp,'Heroes'],[bp,'Bases']].forEach(([p,w])=>{if(p&&!p.querySelector(':scope>.bpR')){const r=el('div','bpR');r.appendChild(el('span','',w));p.insertBefore(r,p.firstChild)}});
  if(hp){const s=hp.querySelector(':scope>.b4s');if(s){
   /* HP / AP / gold box, built from the game's own stats pill (5T) */
   const hs=s.querySelector('em.b4hs');let sb=s.querySelector(':scope>.bpSt');
   if(hs){const v=[...hs.querySelectorAll('b')].map(b=>b.textContent.trim());const coin=(hs.querySelector('img')||{}).src||'';const k=v.join('|')+'|'+coin.length;
    if(!sb){sb=el('div','bpSt');s.appendChild(sb)}
    if(sb.dataset.k!==k){sb.dataset.k=k;sb.innerHTML='<span><i>❤️</i><em>HP<b>'+(v[0]||'')+'</b></em></span><span><i>⚔️</i><em>AP<b>'+(v[1]||'')+'</b></em></span><span>'+(coin?'<img alt="" src="'+coin+'">':'<i>🪙</i>')+'<b>'+(v[2]||'')+'</b></span>'}}
   else if(sb)sb.remove();
   /* SP super attack box */
   const onb=hp.querySelector('.b4r>.b4c.on');const m=onb&&/m3h\('(\w)'\)/.exec(onb.getAttribute('onclick')||'');const h=m&&m[1];
   const I=h&&typeof window.__spInfo==='function'&&window.__spInfo(h);let sp=s.querySelector(':scope>.bpSP');
   const lk=h+'|'+document.documentElement.lang;
   if(I){if(!sp||sp.dataset.h!==lk){if(sp)sp.remove();sp=el('div','bpSP notr');sp.dataset.h=lk;sp.innerHTML='<i>'+(h==='k'?'👑':I.e)+'</i><div><b>'+T(I.n)+'</b><span>'+T(I.b||I.s||'')+'</span></div>';s.appendChild(sp)}}
   else if(sp)sp.remove();
   /* Customize as a gold button with live text */
   const cu=s.querySelector('.b4cu');if(cu&&!cu.querySelector('.bpBt')){const b=el('span','bpBt',HANGER);b.appendChild(el('span','','Customize'));cu.appendChild(b)}
  }}
  if(bp){const s=bp.querySelector(':scope>.b4s');if(s){
   const picked=!!bp.querySelector('.b4r>.b4c.on')&&!s.querySelector('.b4wt');let u=s.querySelector(':scope>.bpUp');
   if(picked&&!u){u=el('button','bpUp',ARROW);u.appendChild(el('span','','Upgrade'));u.onclick=e=>{e.stopPropagation();window.__bpUp()};s.appendChild(u)}
   else if(!picked&&u)u.remove();
  }}
  /* text that would not fit its fixed box gets smaller (steps of .06, down to .76) */
  inn.querySelectorAll('.b4p:not(.bs)>.b4s .b4k,.b4p.bs>.b4s .b4bl').forEach(fit);
 }catch(e){}}
 function fit(e){try{const kids=e.classList.contains('b4k')?[...e.children]:[e];const over=()=>kids.some(c=>c.clientHeight>0&&c.scrollHeight>c.clientHeight+2);let f=parseFloat(e.style.getPropertyValue('--fz'))||1;
  if(over()){while(f>.76&&over()){f=+(f-.06).toFixed(2);e.style.setProperty('--fz',f)}}
  else if(f<1){const t=Math.min(1,+(f+.06).toFixed(2));e.style.setProperty('--fz',t);if(over())e.style.setProperty('--fz',f)}}catch(x){}}
 function scale(inn,all){try{const html=document.documentElement;
  /* scale: portrait = as wide as the screen (6 px margins) and fit between the top bar and the nav; landscape = fit the menu area */
  const mb=document.getElementById('mb'),b4=inn.parentElement,nv=document.getElementById('nv');if(!mb||!b4)return;
  const ls=html.classList.contains('ls5');let W=ls?780:378;
  const mbR=mb.getBoundingClientRect(),b4R=b4.getBoundingClientRect();if(!mbR.width||!mb.offsetWidth)return;
  const Zc=mbR.width/mb.offsetWidth;const zc=parseFloat(getComputedStyle(inn).zoom)||1;const inR=inn.getBoundingClientRect();
  let Hd=inR.height/(Zc*zc);if(!Hd)return;{const lc=inn.lastElementChild;if(lc){const r2=lc.getBoundingClientRect();Hd=Math.max(1,(r2.bottom-inR.top)/(Zc*zc))}}
  /* keep the tallest height seen for this screen size, so the page doesn't change size between picks */
  /* every row has a fixed height, so the page height is a fixed number too (measured, with a few px spare): using it instead of a
     live measurement means the windows never change size while picking (Pix 25 Dec 11:29). A taller page (should not happen) still fits. */
  const HF=ls?420:672;Hd=Math.max(HF,Math.ceil(Hd)>HF+8?Math.ceil(Hd):HF);
  const bottom=(nv&&nv.getBoundingClientRect().top>mbR.top+50?nv.getBoundingClientRect().top:mbR.bottom)-4;const availH=bottom-mbR.top;
  let s,left;
  /* landscape: the frame is made wider (up to 1300 design px) so that, at the scale the height allows, it fills the screen width minus 50 px */
  if(ls){const sH=availH/Hd;const Wf=Math.max(780,Math.min(1300,(innerWidth-50)/sH));W=Math.round((780+Wf)/2);/* Pix 11:40: midway between the old width (780) and filling the screen */s=Math.min((innerWidth-50)/W,sH);left=(innerWidth-W*s)/2}
  else{s=Math.min((innerWidth-12)/W,availH/Hd,1.3);left=(innerWidth-W*s)/2}
  const z=s/Zc,x=(left-b4R.left)/(Zc*z);
  window.__bpD={Hd:Math.round(Hd),s:+s.toFixed(3),W,availH:Math.round(availH)};
  /* kept on <html> (inherited; #mb itself can be replaced), so a page the game rebuilds on a pick has the right size from its first frame — no resizing */
  const key=z.toFixed(4)+'|'+x.toFixed(1)+'|'+W;const hs=html.style;if(key!==lastZ||hs.getPropertyValue('--bpz')===''){hs.setProperty('--bpz',z.toFixed(4));hs.setProperty('--bpx',x.toFixed(1)+'px');hs.setProperty('--bpW',W+'px')}lastZ=key;
  all.forEach(i=>{['--bpz','--bpx','--bpW'].forEach(v=>i.style.removeProperty(v))});
 }catch(e){}}
 fix();setInterval(fix,300);addEventListener('resize',()=>setTimeout(fix,60));
 /* re-apply right after the Play page is rebuilt (a pick re-renders #mb), at most once per frame, and only for changes inside the menu */
 let qd=0;try{new MutationObserver(Ls=>{if(qd)return;for(const m of Ls){const t=m.target;if(t&&t.closest&&t.closest('#menu')&&!t.closest('.bpSt,.bpSP,.bpT,.bpR,.bpBt,.bpUp')){qd=1;requestAnimationFrame(()=>{qd=0;fix()});return}}}).observe(document.body,{childList:true,subtree:true})}catch(e){}
}catch(e){console.warn('v6 prep',e)}})();
