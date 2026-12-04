/* ===== v5 (4 Dec): Pix's new window designs for (1) matchmaking search, (2) opponent found / match starting, (3) battle intro,
   (4) who goes first. The art is cut straight from his pictures (m/win5.js, built by dev/tools/ui5_build.py): text areas erased,
   portrait holes punched, the spinner ring / dice boxes / Roll button cut out as separate pieces. Live text, portraits, timer,
   dice and buttons are laid on top in the same places. The old windows stay in the page (hidden) and keep running the logic;
   this only mirrors them, and every button clicks the old one. window.__W5=0 shows the old windows again. ===== */
(function(){try{
/* 4 Dec: no flash of the old windows — the art loads at start-up and every picture is decoded before the new windows are used;
   popups are caught by a MutationObserver (runs before the screen is drawn), not only by the timer */
let ask=0,ready=false;
function prep(){const D=window.__W5I;if(!D)return;Promise.all(Object.values(D).map(u=>{const i=new Image();i.src=u;(window.__W5C=window.__W5C||[]).push(i);return i.decode?i.decode().catch(()=>{}):Promise.resolve()})).then(()=>{ready=true;try{sync()}catch(e){}})}
function load(){if(ask||window.__W5I)return;ask=1;const s=document.createElement('script');s.src='m/win5.js?v=2';s.onload=prep;s.onerror=()=>{ask=0;setTimeout(load,3000)};document.head.appendChild(s)}
load();
const st=document.createElement('style');st.textContent=`
.w5{position:relative;container-type:inline-size;width:min(calc(100vw - 8px),470px);margin:0 auto;user-select:none;-webkit-user-select:none;pointer-events:auto;flex:none;animation:w5in .22s ease-out}
@keyframes w5in{from{transform:scale(.9);opacity:0}to{transform:none;opacity:1}}
.w5>*{position:absolute;box-sizing:border-box}
.w5 .a5{left:0;top:0;width:100%;height:100%;z-index:2;pointer-events:none;display:block}
.w5 .p5{z-index:1;border-radius:50%;overflow:hidden;background:#2a1a2e}
.w5 .p5 img,.w5 .p5 span{width:100%;height:100%;display:flex;align-items:center;justify-content:center;object-fit:cover;transform:scale(1.24)}
.w5 .p5 span{transform:none;font-size:14cqw;background:radial-gradient(#5fb6b8,#1f4f5a)}
.w5 .sp5{z-index:3;pointer-events:none}
.w5 .sp5 img{width:100%;height:100%;display:block}
.w5 .rg5 img{animation:w5spin 1.1s linear infinite}@keyframes w5spin{to{transform:rotate(360deg)}}
.w5 .tx{z-index:4;display:flex;align-items:center;justify-content:center;white-space:nowrap;font-family:'Lilita One',system-ui,sans-serif;font-weight:400;line-height:1;pointer-events:none;
 color:var(--f,#fff8e7);--o:var(--ow,.42cqw);--c:var(--oc,#3a1c08);
 filter:drop-shadow(var(--o) 0 0 var(--c)) drop-shadow(calc(var(--o)*-1) 0 0 var(--c)) drop-shadow(0 var(--o) 0 var(--c)) drop-shadow(0 calc(var(--o)*-1) 0 var(--c)) drop-shadow(0 .35cqw 0 rgba(0,0,0,.35))}
.w5 .tx.no{filter:none}
.w5 .tx.ti i{font-style:normal;background:linear-gradient(#fffdf0 8%,#ffe9a0 45%,#ffc93f 70%,#f4a926);-webkit-background-clip:text;background-clip:text;color:transparent;padding:0 .2em}
.w5 .tx i{font-style:normal}
.w5 .tx.l{justify-content:flex-start}
.w5 .hit{z-index:6;cursor:pointer;-webkit-tap-highlight-color:transparent;border-radius:12%}
.w5 .hit:active{background:rgba(255,255,255,.12)}
.w5 .rk5{z-index:4;pointer-events:none;background:center/contain no-repeat}
.w5 .dc5{z-index:4;pointer-events:none;display:grid;grid-template-columns:repeat(3,1fr);grid-template-rows:repeat(3,1fr);padding:1.1cqw;gap:.45cqw}
.w5 .dc5 i{border-radius:50%}.w5 .dc5 i.p{background:radial-gradient(circle at 35% 30%,#e04a3a,#9c1a14);box-shadow:0 .2cqw 0 #5a0d0a}
.w5 .dc5.q{display:flex;align-items:center;justify-content:center;font:400 9.5cqw/1 'Lilita One',system-ui,sans-serif;color:#6b4526;text-shadow:0 .3cqw 0 rgba(255,255,255,.5)}
.w5-search .tx.ti i,.w5-found .tx.ti i,.w5-intro .tx.ti i{text-transform:capitalize}
.w5 .sp5.wob,.w5 .dc5.wob{animation:w5wob .18s linear infinite}@keyframes w5wob{0%{transform:rotate(-8deg) scale(1.04)}50%{transform:rotate(8deg) scale(.97)}100%{transform:rotate(-8deg) scale(1.04)}}
.w5 .bt5.off{filter:grayscale(.55) brightness(.82)}
.w5 .pn5{z-index:3;pointer-events:none;border-radius:4%;transition:background .25s,box-shadow .25s}
.w5 .pn5.ls{background:rgba(20,10,30,.42)}
.w5 .pn5.wn{box-shadow:0 0 0 .5cqw #ffe27a,0 0 5cqw 1cqw rgba(255,220,110,.7)}
.mpop.w5on>.mm3,#intro.w5on>.ro3{display:none!important}
`;document.head.appendChild(st);
/* layout (design pixels, 1199×1312 pictures) */
const L={
 search:{title:[300,245,900,325,66,'ti'],msg:[230,688,970,748,44],timer:[540,772,660,818,36,'',{f:'#ffe7a8'}],cancel:[365,890,835,985,54,'',{oc:'#5e1208',ow:'.5cqw'}],
  X:[1035,232,1140,335],hitC:[365,885,835,995]},
 found:{title:[250,250,950,335,68,'ti'],nl:[245,728,510,778,42,'',{oc:'#0c2766'}],nr:[690,728,965,778,42,'',{oc:'#5c0c12'}],rl:[330,798,515,840,26,'l',{f:'#f6e7c8',ow:'.28cqw',oc:'#1a120a'}],
  rr:[782,798,968,840,26,'l',{f:'#f6e7c8',ow:'.28cqw',oc:'#1a120a'}],msg:[380,915,840,992,54],P:{l:[370,609.5,110],r:[829.5,608,112]},C:{l:[283,818,40],r:[733,818,40]},X:[1030,240,1135,340]},
 intro:{title:[300,226,900,308,66,'ti'],nl:[250,708,515,765,44,'',{oc:'#0c2766'}],nr:[695,708,965,765,44,'',{oc:'#5c0c12'}],msg:[255,872,945,938,34,'no',{f:'#5b2d0b'}],
  P:{l:[378,587.5,109],r:[823,583,105]},X:[1030,212,1140,315]},
 roll:{title:[300,245,910,322,64,'ti'],sub:[240,388,960,436,30],nl:[240,668,500,722,40,'',{oc:'#0c2766'}],nr:[715,668,980,722,40,'',{oc:'#5c0c12'}],
  bt:[208,892,528,988,50,'',{oc:'#6a3a05',ow:'.5cqw'}],wait:[700,918,995,976,32,'',{oc:'#3d0b0b'}],P:{l:[371,606,101],r:[836.5,598.5,98.5]},
  dfl:[300,760,430,868],dfr:[782,762,910,872],pnl:[165,468,548,1018],pnr:[666,468,1042,1015],X:[1030,232,1140,330]}};
const G=k=>window.__W5G&&window.__W5G[k],I=k=>window.__W5I&&window.__W5I[k];
function box(g,r){const[bx,by,bx1,by1]=g.bb,bw=bx1-bx,bh=by1-by;return`left:${(r[0]-bx)/bw*100}%;top:${(r[1]-by)/bh*100}%;width:${(r[2]-r[0])/bw*100}%;height:${(r[3]-r[1])/bh*100}%`}
const cq=(g,px)=>(px/(g.bb[2]-g.bb[0])*100).toFixed(3)+'cqw';
const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'})[c]);
function tx(g,key,r){const v=r[6]||{};const sty=box(g,r)+';font-size:'+cq(g,r[4])+(v.f?';--f:'+v.f:'')+(v.oc?';--oc:'+v.oc:'')+(v.ow?';--ow:'+v.ow:'');
 return`<div class="tx ${r[5]||''}" data-k="${key}" data-fs="${r[4]}" style="${sty}"><i></i></div>`}
function por(g,key,c){const[x,y,r]=c,R=r+3;return`<div class="p5" data-k="${key}" style="${box(g,[x-R,y-R,x+R,y+R])}"></div>`}
function build(kind){const g=G(kind),l=L[kind];if(!g||!I(kind))return null;const d=document.createElement('div');d.className='w5 w5-'+kind;d.dataset.kind=kind;
 const bw=g.bb[2]-g.bb[0],bh=g.bb[3]-g.bb[1];d.style.aspectRatio=bw+'/'+bh;let h='<img class="a5" alt="" src="'+I(kind)+'">';
 Object.keys(l).forEach(k=>{const r=l[k];if(k==='P')Object.keys(r).forEach(s=>h+=por(g,'p'+s,r[s]));else if(k==='C')Object.keys(r).forEach(s=>{const[x,y,q]=r[s];h+=`<div class="rk5" data-k="c${s}" style="${box(g,[x-q*1.05,y-q*1.05,x+q*1.05,y+q*1.05])}"></div>`});
  else if(k==='X'||k==='hitC')h+=`<div class="hit" data-k="${k}" style="${box(g,r)}"></div>`;else if(k==='dfl'||k==='dfr')h+=`<div class="dc5 q" data-k="${k}" style="${box(g,r)}"></div>`;
  else if(k==='pnl'||k==='pnr')h+=`<div class="pn5" data-k="${k}" style="${box(g,r)}"></div>`;else h+=tx(g,k,r)});
 ['ring','dl','dr','btn'].forEach(s=>{const q=g[s];if(!q)return;h+=`<div class="sp5 ${s==='ring'?'rg5':''} ${s==='btn'?'bt5':''}" data-k="s${s}" style="${box(g,q)}"><img alt="" src="${I(kind+'_'+s)}"></div>`;
  if(s==='btn')h+=`<div class="hit" data-k="hitB" style="${box(g,q)}"></div>`});
 d.innerHTML=h;return d}
const q=(d,k)=>d.querySelector('[data-k="'+k+'"]');
function setT(d,k,t){const e=q(d,k);if(!e)return;t=String(t==null?'':t).trim();const i=e.firstChild;if(i.textContent===t)return;i.textContent=t;
 /* shrink to fit its box */e.style.fontSize=cq(G(d.dataset.kind),+e.dataset.fs);let n=0;while(n++<14&&i.scrollWidth>e.clientWidth*.98){e.style.fontSize=(parseFloat(e.style.fontSize)*.93).toFixed(3)+'cqw'}}
function setP(d,k,src,txt){const e=q(d,k);if(!e)return;const key=src||('t:'+txt);if(e.dataset.s===key)return;e.dataset.s=key;e.innerHTML=src?'<img alt="" src="'+esc(src)+'">':'<span>'+esc(txt||'')+'</span>'}
const txt=e=>{if(!e)return'';let s='';e.childNodes.forEach(n=>{if(n.nodeType===3)s+=n.textContent});return s.trim()||e.textContent.trim()};
const rkBadge=name=>{try{const i=RK.findIndex(x=>x[0]===name);const U=window.__U3||{};return i>=0?U['rk'+i]||'':''}catch(e){return''}};
const PIP={1:[4],2:[0,8],3:[0,4,8],4:[0,2,6,8],5:[0,2,4,6,8],6:[0,2,3,5,6,8]};
function die(e,v,spin){if(!e)return;const key=(v||0)+'|'+(spin?1:0);if(e.dataset.s===key)return;e.dataset.s=key;
 if(v&&PIP[v]){e.classList.remove('q');e.innerHTML=[0,1,2,3,4,5,6,7,8].map(i=>'<i class="'+(PIP[v].includes(i)?'p':'')+'"></i>').join('')}else{e.classList.add('q');e.innerHTML='?';}
 e.classList.toggle('wob',!!spin)}
function wire(d,map){d.querySelectorAll('.hit').forEach(h=>{if(h.__w)return;h.__w=1;h.addEventListener('click',ev=>{ev.stopPropagation();const f=map[h.dataset.k];if(f)f()})})}
function mount(host,old,kind,cls){let d=host.querySelector(':scope>.w5');if(d&&d.dataset.kind!==kind){d.remove();d=null}
 if(!d){d=build(kind);if(!d)return null;old.after(d)}host.classList.add(cls||'w5on');return d}
function unmount(host){const d=host&&host.querySelector(':scope>.w5');if(d)d.remove();if(host)host.classList.remove('w5on')}
function sync(){if(window.__W5===0){document.querySelectorAll('.w5').forEach(e=>{const h=e.parentNode;e.remove();h&&h.classList.remove('w5on')});return}
 if(!window.__W5I||!ready){load();return}
 /* matchmaking popups */
 const pop=document.querySelector('#menu .mpop');const mm=pop&&pop.querySelector(':scope>.mm3');
 if(mm){const av=mm.querySelectorAll('.vs3 .av');const kind=mm.querySelector('.spin3')&&mm.querySelector('.tm3')?'search':av.length===2&&mm.querySelector('.nm3')?'found':null;
  if(!kind)unmount(pop);else{const d=mount(pop,mm,kind);if(d){setT(d,'title',(mm.querySelector('.rb3')||{}).textContent);
   const cb=mm.querySelector('.bts3 button');
   if(kind==='search'){setT(d,'msg',(mm.querySelector('p')||{}).textContent);setT(d,'timer',(mm.querySelector('.tm3')||{}).textContent);setT(d,'cancel',cb?cb.textContent:'Cancel');
    wire(d,{X:()=>{cb?cb.click():window.__mmCancel&&__mmCancel()},hitC:()=>{cb?cb.click():window.__mmCancel&&__mmCancel()}})}
   else{const im=[...av].map(a=>{const i=a.querySelector('img');return i&&i.getAttribute('src')});setP(d,'pl',im[0]);setP(d,'pr',im[1]);
    const sp=mm.querySelectorAll('.nm3>span');const nm=[0,1].map(i=>txt(sp[i])),rk=[0,1].map(i=>{const s=sp[i]&&sp[i].querySelector('small');return s?s.textContent.trim():''});
    setT(d,'nl',nm[0]);setT(d,'nr',nm[1]);setT(d,'rl',rk[0]);setT(d,'rr',rk[1]);['l','r'].forEach((s,i)=>{const e=q(d,'c'+s),u=rkBadge(rk[i]);if(e&&e.dataset.u!==u){e.dataset.u=u;e.style.backgroundImage=u?'url("'+u+'")':'none';e.style.display=u?'':'none'}});
    const cd=mm.querySelector('.cd3'),p=[...mm.querySelectorAll(':scope>p')].map(x=>x.textContent.trim()).filter(Boolean)[0]||'';setT(d,'msg',cd?(p+' '+cd.textContent.trim()):p);
    wire(d,{X:()=>{try{window.__mmCancel&&__mmCancel()}catch(e){}const P2=document.querySelector('#menu .mpop');if(P2)P2.remove()}})}}}}
 else if(pop)unmount(pop);
 /* battle intro + who goes first */
 const I2=document.getElementById('intro'),ro=I2&&I2.querySelector(':scope>.ro3');
 if(ro&&I2.style.display!=='none'){const kind=ro.classList.contains('rl')?'roll':'intro',d=mount(I2,ro,kind);if(d){setT(d,'title',(ro.querySelector(':scope>b')||{}).textContent);
   const rb=ro.querySelectorAll('.rob');[['l',0],['r',1]].forEach(([s,i])=>{const b=rb[i];if(!b)return;const im=b.querySelector('.rp img'),sp=b.querySelector('.rp .sp');setP(d,'p'+s,im&&im.getAttribute('src'),sp&&sp.textContent);setT(d,'n'+s,(b.querySelector(':scope>b')||{}).textContent)});
   if(kind==='intro'){setT(d,'msg',(ro.querySelector('.ro-g')||{}).textContent);wire(d,{X:()=>{const e=I2.querySelector(':scope>.w5');if(e)e.style.display='none'}})}
   else{const m=ro.querySelector('.ro-m'),mt=m?m.textContent.trim():'';setT(d,'sub',mt||(ro.querySelector('.ro-s')||{}).textContent);const se=q(d,'sub');if(se)se.style.setProperty('--f',mt&&m.style.color?m.style.color:'#fff8e7');
    const dw=ro.querySelectorAll('.rdw');[['dfl','sdl',0],['dfr','sdr',1]].forEach(([k,s,i])=>{const r=dw[i]&&dw[i].querySelector('.rod');const v=r&&!r.classList.contains('q')?+r.dataset.v||0:0,spin=!!(r&&r.classList.contains('sp'));die(q(d,k),v,spin);const sp=q(d,s);if(sp)sp.classList.toggle('wob',spin)});
    const bt=ro.querySelector('.rob .bt'),rw=ro.querySelector('.rw');setT(d,'bt',bt?bt.textContent:'');const bs=q(d,'sbtn');if(bs)bs.classList.toggle('off',!bt||bt.disabled);setT(d,'wait',rw?rw.textContent:'');
    [['pnl',0],['pnr',1]].forEach(([k,i])=>{const e=q(d,k);if(!e||!rb[i])return;e.classList.toggle('wn',rb[i].classList.contains('wn'));e.classList.toggle('ls',rb[i].classList.contains('ls'))});
    wire(d,{hitB:()=>{const b=ro.isConnected?ro.querySelector('.rob .bt'):document.querySelector('#intro .ro3 .rob .bt');if(b&&!b.disabled)b.click()},X:()=>{const m=document.getElementById('rs');if(m)m.click()}})}}}
 else if(I2)unmount(I2)}
setInterval(()=>{try{sync()}catch(e){console.warn('w5',e)}},100);
let busyS=0;const mo=new MutationObserver(()=>{if(busyS)return;busyS=1;try{sync()}catch(e){}finally{busyS=0}});
(function hk(){const m=document.getElementById('menu'),i=document.getElementById('intro');if(!m||!i){setTimeout(hk,300);return}mo.observe(m,{childList:true,subtree:true});mo.observe(i,{childList:true,subtree:true,attributes:true,attributeFilter:['style']})})();
}catch(e){console.warn('v5 win5',e)}})();
