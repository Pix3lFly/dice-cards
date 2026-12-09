/* V4 hero skins: a "Skins" button to the right of the hero on the Battle page; window with the 3 skins
   (Basic, Champion = 100 wins with this hero, Legendary = paid). Equip stores SV.skin[h] (1|2); the board uses the
   skin's Meshy model (m/sk_<h><n>.js, loaded on demand into GM via window.__addGM); owned skins' logos become
   profile pictures (window.__POR keys like 'k1', 'v2'). Owners and moderators own every skin. */
(function w(){if(typeof menu!=='function'||typeof SV==='undefined'||typeof HD==='undefined'){setTimeout(w,400);return}try{
const POR=()=>window.__POR||{};
const SK=[{id:0,n:'Basic',d:'The classic look.'},{id:1,n:'Champion',d:'Win 100 games with this hero.'},{id:2,n:'Legendary',d:'Premium skin · $19.99'}];
const img=(h,i,b)=>{const S=window.__SKI||{};return i||b?(S[(b?'b':'l')+i+h]||POR()[h]||''):(POR()[h]||'')};
let sel=1;
const wins=h=>{try{return ((SV.st&&SV.st.hw&&SV.st.hw[h])||0)+((SV.skp&&SV.skp[h])||0)}catch(e){return 0}};
/* daily skin quests (25 Nov, trial): finishing one adds Champion progress to the hero you played */
const QD=[{k:'play',n:3,r:3,t:'Play 3 games'},{k:'win',n:2,r:5,t:'Win 2 games'},{k:'mon',n:1,r:2,t:'Beat a monster'}];
/* 2 Dec: each hero has its own daily quests — progress only counts for the hero you actually played */
const qs=h=>{h=h||SV.mine;const d=Math.floor(Date.now()/864e5);if(!SV.skq||SV.skq.d!==d||!SV.skq.h)SV.skq={d,h:{}};const H=SV.skq.h;if(!H[h])H[h]={c:{play:0,win:0,mon:0},ok:{}};return H[h]};
const qAdd=(k,h)=>{try{if(window.__skq===0||!h)return;const q=qs(h);q.c[k]=(q.c[k]||0)+1;const Q=QD.find(x=>x.k===k);if(Q&&!q.ok[k]&&q.c[k]>=Q.n){q.ok[k]=1;SV.skp=SV.skp||{};SV.skp[h]=(SV.skp[h]||0)+Q.r;
  const n=document.createElement('div');n.className='m3note';n.textContent='Quest done! +'+Q.r+' Champion progress for '+((HD[h]||{}).n||'your hero');document.body.appendChild(n);setTimeout(()=>n.remove(),2600)}try{sv()}catch(e){}}catch(e){}};
try{const _f=fin;fin=function(win){try{if((mode==='casual'||mode==='rank')&&P&&P[0]){const h=P[0].h;qAdd('play',h);if(win)qAdd('win',h)}}catch(e){}return _f.apply(this,arguments)}}catch(e){}
(function wm(){const o=window.__monFx;if(typeof o!=='function'||o.__q){setTimeout(wm,1000);return}const f=function(i,ML,ok){try{if(i===0&&ok&&P&&P[0])qAdd('mon',P[0].h)}catch(e){}return o.apply(this,arguments)};f.__q=1;window.__monFx=f;setTimeout(wm,3000)})();
const esc4=t=>String(t).replace(/[<>&]/g,'');const qHtml=()=>{if(window.__skq===0)return '';const q=qs();return '<div class="skq3"><b>'+esc4((HD[SV.mine]||{}).n||'Hero')+' quests · Champion progress</b>'+QD.map(Q=>{const c=Math.min(Q.n,q.c[Q.k]||0),ok=!!q.ok[Q.k];return '<div class="'+(ok?'ok':'')+'"><span>'+(ok?'✓ ':'')+Q.t+'</span><em>'+(ok?'done':c+'/'+Q.n)+' · +'+Q.r+'</em></div>'}).join('')+'</div>'};
const isOwn=()=>{try{if(window.__isStaff&&window.__isStaff())return true;if(window.__isVip&&window.__isVip())return true;const F=window.__FRON;return !!(F&&F.uid&&window.__isOwnerUid&&window.__isOwnerUid(F.uid))}catch(e){return false}};
const owned=(h,i)=>i===0||isOwn()||(i===1&&wins(h)>=100)||(i===2&&!!(SV.skb&&SV.skb[h]))||!!(SV.skg&&SV.skg[h+i])/* skins given from the owner panel */;window.__skOwned=(h,i)=>owned(h,i);
/* 2 Dec: red dot on the top-left profile picture when a new profile picture was received, until the picture picker is opened */
const picKeys=()=>{const L=[];'kvsfih'.split('').forEach(h=>[1,2].forEach(n=>{try{if(owned(h,n))L.push(h+n)}catch(e){}}));return L};
setInterval(()=>{try{if(typeof SV==='undefined')return;if(!Array.isArray(SV.pseen)){SV.pseen=picKeys();try{sv()}catch(e){}}
 const ep=window.__pfEditPic;if(ep&&!ep.__seen){const f=function(){try{SV.pseen=picKeys();sv()}catch(e){}return ep.apply(this,arguments)};f.__seen=1;window.__pfEditPic=f}
 const nw=picKeys().some(k=>!SV.pseen.includes(k)),pf=document.querySelector('#mt .pf3');if(!pf)return;let d=pf.querySelector('.pdot4');
 if(!pf.__pd){pf.__pd=1;pf.addEventListener('click',()=>{try{SV.pseen=picKeys();sv();const x=pf.querySelector('.pdot4');if(x)x.remove()}catch(e){}},true)}
 if(nw&&!d){if(getComputedStyle(pf).position==='static')pf.style.position='relative';pf.insertAdjacentHTML('beforeend','<i class="pdot4" style="position:absolute;left:1px;top:1px;width:14px;height:14px;border-radius:50%;background:#e8302a;border:2px solid #fff;box-shadow:0 1px 3px #0009;z-index:5;pointer-events:none"></i>')}
 else if(!nw&&d)d.remove()}catch(e){}},800);
const eqOf=h=>{try{const n=(SV.skin&&SV.skin[h])||0;return owned(h,n)?n:0}catch(e){return 0}};
window.__skinOwned=owned;window.__skinOf=eqOf;
/* profile pictures: skin logos join the picture list once owned */
const addPor=()=>{const S=window.__SKI,P=window.__POR;if(!S||!P)return setTimeout(addPor,800);'kvsfih'.split('').forEach(h=>[1,2].forEach(n=>{if(S['l'+n+h])P[h+n]=S['l'+n+h]}))};addPor();
/* skin picture keys ('v1', 'k2'…) can arrive as a player's hero field (friends, guilds, mail): let HD['v1'] read as HD.v
   (not enumerable, so hero lists and Object.keys(HD) don't change) — old code like HD[f.h].n no longer crashes */
'kvsfih'.split('').forEach(h=>[1,2].forEach(n=>{try{if(HD[h]&&!Object.prototype.hasOwnProperty.call(HD,h+n))Object.defineProperty(HD,h+n,{get:()=>HD[h],enumerable:false,configurable:true})}catch(e){}}));
window.__pfOK=k=>{if(!/^[kvsfih][12]$/.test(k))return true;return owned(k[0],+k[1])};
/* the picture the player chose (falls back to the hero's), for VS / roll-off screens; P[0].pav travels to online opponents */
const myPav=()=>{try{const k=SV.pav,P0=window.__POR||{};return k&&P0[k]&&window.__pfOK(k)?k:null}catch(e){return null}};
window.__myPic=()=>{const P0=window.__POR||{};return P0[myPav()||SV.mine]||''};
window.__plPic=p=>{try{if(!p)return '';if(typeof P!=='undefined'&&P&&p===P[0])return window.__myPic();const k=p.pav,P0=window.__POR||{};return k&&/^[kvsfih][12]?$/.test(k)&&P0[k]?P0[k]:''}catch(e){return ''}};
/* skin models, loaded on demand */
const LD={},WT={};
const loadSkin=(key,cb)=>{if(LD[key]===1){cb&&cb(1);return}(WT[key]=WT[key]||[]).push(cb);if(LD[key]===0)return;LD[key]=0;
 const fin=ok=>{LD[key]=ok?1:undefined;const q=WT[key]||[];WT[key]=[];q.forEach(f=>{try{f&&f(ok)}catch(e){}})};
 const go=()=>{const d=window.__SKD&&window.__SKD[key];if(!d||!window.__addGM)return fin(0);window.__addGM(key,d,ok=>{try{delete window.__SKD[key]}catch(e){}fin(ok)})};
 if(window.__SKD&&window.__SKD[key])return go();
 const sc=document.createElement('script');sc.src='m/sk_'+key+'.js';sc.onload=go;sc.onerror=()=>{sc.remove();if(!LD['r'+key]){LD['r'+key]=1;setTimeout(()=>{const s2=document.createElement('script');s2.src='m/sk_'+key+'.js?r='+Date.now();s2.onload=go;s2.onerror=()=>{console.log('skin file not loaded',key);fin(0)};document.head.appendChild(s2)},3000);return}fin(0)};document.head.appendChild(sc)};
window.__loadSkin=loadSkin;
window.__skinKey=h=>{try{const k=window.__skinFor,p=typeof P!=='undefined'&&P&&P[k],n=p&&p.skn;return n&&LD[h+n]===1?h+n:null}catch(e){return null}};
const wrap=()=>{const o=window.setModel;if(typeof o!=='function'||o.__sk)return;const f=function(k,h){
  try{if(typeof P!=='undefined'&&P&&P[k]){if(k===0){P[0].skn=eqOf(h);P[0].pav=myPav()||h}const n=P[k].skn;if(n&&LD[h+n]!==1)loadSkin(h+n,ok=>{try{if(ok&&P&&P[k]&&P[k].h===h)window.setModel(k,h)}catch(e){}})}}catch(e){}
  window.__skinFor=k;try{return o.apply(this,arguments)}finally{window.__skinFor=null}};f.__sk=1;window.setModel=f};
setInterval(wrap,700);wrap();
setTimeout(function pre(){try{if(!window.__addGM)return setTimeout(pre,2000);const h=SV.mine,n=eqOf(h);if(n)loadSkin(h+n)}catch(e){}},4000);
function card(h,s,big){return '<div class="skc'+(big?' big':'')+'"><div class="skp bd"><img alt="" src="'+img(h,s.id,1)+'">'+(s.id?'<i class="skq">'+(s.id===1?'🏆':'💎')+'</i>':'')+'</div><b>'+s.n+'</b></div>'}
window.__skinPop=function(){const h=SV.mine,eq=eqOf(h),M=document.getElementById('menu');let p=M.querySelector('.mpop');if(p)p.remove();
 const s=SK[sel],ow=owned(h,sel),hw=wins(h);
 const st=sel===eq?'<span class="sko">✓ Equipped</span>':ow?'<span class="sko">✓ Unlocked</span>':sel===1?'<div class="skbar"><i style="width:'+Math.min(100,hw)+'%"></i><span>'+hw+' / 100 progress</span></div>':'<span class="skpr">$19.99</span>';
 /* 2 Dec (v2): built on Pix's mockup picture itself — a plate with the frame/hall/Sparky/ribbons/tiles/buttons, the game's text and pictures on top */
 const K=window.__SK5||{},MS=window.__MASC||{};
 /* Champion quests go between the status line and the skin tiles: the picture is split at y 846 and the gap is filled by stretching the row just above it */
 const qq=sel===1&&!ow?qHtml():'',GAP=qq?224:0,HT=1236+GAP,CUT=858,yy=y=>y>=820&&y!==804?y+GAP:y;
 const X=(x,y,w,h)=>'left:'+(x/7.8).toFixed(3)+'%;top:'+(yy(y)/HT*100).toFixed(3)+'%;width:'+(w/7.8).toFixed(3)+'%;height:'+(h/HT*100).toFixed(3)+'%';
 const u='(100cqw/780)',bp=(x0,w,y0,h,sy,ss)=>'<div class="s5bp" style="left:'+(x0/7.8)+'%;width:'+(w/7.8+.12)+'%;top:'+(y0/HT*100)+'%;height:'+(h/HT*100+.12)+'%;background-image:url('+K.plate+');background-size:100cqw calc(1236*'+u+'*'+ss+');background-position:calc(-'+x0+'*'+u+') calc(-'+sy+'*'+u+'*'+ss+')"></div>',
  /* each column is split at its own height: the torch sides higher up (so the whole torch moves down), the middle under the status line */
  bg=GAP?[[0,100,788,780,8],[100,580,CUT,852,6],[680,100,788,780,8]].map(([x0,w,c,src,n])=>bp(x0,w,0,c,0,1)+bp(x0,w,c,GAP,src,GAP/n)+bp(x0,w,c+GAP,1236-c,c,1)).join(''):'<img class="s5bg" alt="" src="'+(K.plate||'')+'">';
 const stage=(x,cx,side)=>{const pw=x.id===2?380:294,ph=x.id===2?168:126,top=x.id===2?528:540,cy=x.id===2?575:567;
  return '<div class="s5g g'+x.id+'" style="'+X(cx-150,250,300,360)+'"></div>'+
   '<img class="s5h '+side+' h'+x.id+'" alt="" src="'+img(h,x.id,1)+'" style="left:'+((cx-160)/7.8).toFixed(2)+'%;width:'+(320/7.8).toFixed(2)+'%;bottom:'+((HT-cy-8)/HT*100).toFixed(3)+'%;height:'+((x.id?330:290)/HT*100).toFixed(3)+'%">'+
   '<img class="s5p" alt="" src="'+(K['p'+x.id]||'')+'" style="'+X(cx-pw/2,top,pw,ph)+'">'+
   '<span class="s5n n'+x.id+'" style="'+X(cx-(x.id===2?90:70),x.id===2?621:598,x.id===2?180:140,x.id===2?42:46)+'">'+x.n+'</span>'+
   (x.id===2?'<i class="s5sp" style="'+X(cx-110,300,220,250)+'"><b>✦</b><b>✦</b><b>✦</b><b>✦</b></i>':'')};
 const gem=sel===2&&/gem/i.test(s.d);
 const stx=sel===eq?'✓ Equipped':ow?'✓ Unlocked':sel===1?'🔒 '+Math.min(hw,100)+' / 100 wins':'🔒 Locked';
 const dis=sel===eq||(sel===1&&!ow);
 /* 9 Dec: landscape / PC — the wide window from Pix's mock-up (photo 13): plate m/skls.webp (940×886, dev/tools/skinls_build.py).
    Live parts sit in .s5in, a box 780/940 of the window wide, so every size in cqw matches the portrait window; x in plate px / 7.8 = %. */
 if(window.__ls5on&&__ls5on()&&window.__skLS!==0){
  const G=qq?200:0,LH=886+G,CM=661,YL=y=>y>=CM?y+G:y,L=(x,y,w,h,fix)=>'left:'+(x/7.8).toFixed(3)+'%;top:'+((fix?y:YL(y))/LH*100).toFixed(3)+'%;width:'+(w/7.8).toFixed(3)+'%;height:'+(h/LH*100).toFixed(3)+'%';
  const uL='(100cqw/940)',PL='m/skls.webp?v=2',sl=(x0,w,y0,h,sy,ss)=>'<div class="s5bp" style="left:'+(x0/9.4)+'%;width:'+(w/9.4+.12)+'%;top:'+(y0/LH*100)+'%;height:'+(h/LH*100+.12)+'%;background-image:url('+PL+');background-size:100cqw calc(886*'+uL+'*'+ss+');background-position:calc(-'+x0+'*'+uL+') calc(-'+sy+'*'+uL+'*'+ss+')"></div>';
  const bgL=G?[[0,150,600,560,8],[150,640,CM,657,4],[790,150,600,560,8]].map(([x0,w,c,src,n])=>sl(x0,w,0,c,0,1)+sl(x0,w,c,G,src,G/n)+sl(x0,w,c+G,886-c,c,1)).join(''):'<img class="s5bg" alt="" src="'+PL+'">';
  const stL=(x,cx,side)=>{const g=x.id===2,pw=g?340:294,ph=g?150:126,top=g?410:424,cy=g?452:451;
   return '<div class="s5g g'+x.id+'" style="'+L(cx-140,190,280,300)+'"></div>'+
    '<img class="s5h '+side+' h'+x.id+'" alt="" src="'+img(h,x.id,1)+'" style="left:'+((cx-131)/7.8).toFixed(2)+'%;width:'+(262/7.8).toFixed(2)+'%;bottom:'+((LH-cy-8)/LH*100).toFixed(3)+'%;height:'+((x.id?265:240)/LH*100).toFixed(3)+'%">'+
    '<img class="s5p" alt="" src="'+(K['p'+x.id]||'')+'" style="'+L(cx-pw/2,top,pw,ph)+'">'+
    '<span class="s5n n'+x.id+'" style="'+L(cx-(g?80:70),g?493:482,g?160:140,g?38:46)+'">'+x.n+'</span>'+
    (g?'<i class="s5sp" style="'+L(cx-100,215,200,210)+'"><b>✦</b><b>✦</b><b>✦</b><b>✦</b></i>':'')};
  p=document.createElement('div');p.className='mpop spop sk5p ls'+(qq?' q':'');
  p.innerHTML='<div class="s5 ls" style="aspect-ratio:940/'+LH+';--lar:'+(940/LH).toFixed(4)+'">'+bgL+'<div class="s5in">'+
   (qq?'<div class="s5q" style="'+L(150,CM+8,640,G-26,1)+'">'+qq+'</div>':'')+
   '<span class="s5t" style="'+L(275,138,415,60)+'">'+(HD[h].nm||HD[h].n)+' Skins</span>'+
   stL(SK[eq],270,'l')+stL(s,647,'r')+
   '<svg class="s5c" viewBox="0 0 80 60" style="'+L(420,338,85,62)+'" aria-hidden="true"><defs><linearGradient id="s5cg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff2a0"/><stop offset=".5" stop-color="#ffc531"/><stop offset="1" stop-color="#e8820e"/></linearGradient></defs><g stroke="#5a2a04" stroke-width="5" stroke-linejoin="round" fill="url(#s5cg)"><path d="M6 8h16l20 22-20 22H6l20-22z"/><path d="M36 8h16l20 22-20 22H36l20-22z"/></g></svg>'+
   (gem?'<img class="s5gm" alt="" src="'+(K.gems||'')+'" style="'+L(190,550,80,60)+'">':'')+
   '<span class="s5d'+(s.d.length>26?' sm':'')+(gem?' gm':'')+'" style="'+L(gem?272:200,558,gem?470:540,46)+'">'+s.d.replace(/(\d[\d,]*\s*gems?)/i,'<em>$1</em>')+'</span>'+
   '<span class="s5st'+(ow||sel===eq?'':' lk')+'" style="'+L(373,621,192,38)+'">'+stx+'</span>'+
   SK.map((x,k)=>{const x0=[156,378,597][k];return '<button class="s5k'+(x.id===sel?' on':'')+'" style="'+L(x0+6,668,174,118)+'" onclick="__skinSel('+x.id+')"><img alt="" src="'+img(h,x.id,0)+'"><span>'+x.n+'</span>'+(owned(h,x.id)?'':'<i>🔒</i>')+'</button>'+(x.id===sel&&x.id===2?'<img class="s5cr" alt="" src="'+(K.crown||'')+'" style="'+L(x0+59,632+G,68,42,1)+'">':'')}).join('')+
   '<button class="s5b cl" style="'+L(100,797,345,74)+'" onclick="soClose()">Close</button>'+
   '<button class="s5b eq'+(dis?' off':'')+'" style="'+L(495,797,345,74)+'" onclick="__skinEq()">'+(sel===2&&!ow?'Buy':sel===eq?'Equipped':'Equip')+'</button>'+
   '</div></div>';
  p.onclick=e=>{if(e.target===p)p.remove()};M.appendChild(p);return}
 p=document.createElement('div');p.className='mpop spop sk5p'+(qq?' q':'');p.innerHTML='<div class="s5" style="aspect-ratio:780/'+HT+'">'+bg+(qq?'<div class="s5q" style="left:'+(110/7.8)+'%;width:'+(560/7.8)+'%;top:'+((CUT+8)/HT*100)+'%;height:'+((GAP-30)/HT*100)+'%">'+qq+'</div>':'')+
  '<span class="s5t" style="'+X(186,152,418,66)+'">'+(HD[h].nm||HD[h].n)+' Skins</span>'+
  stage(SK[eq],201,'l')+stage(s,550,'r')+
  '<svg class="s5c" viewBox="0 0 80 60" style="'+X(332,418,80,60)+'" aria-hidden="true"><defs><linearGradient id="s5cg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff2a0"/><stop offset=".5" stop-color="#ffc531"/><stop offset="1" stop-color="#e8820e"/></linearGradient></defs><g stroke="#5a2a04" stroke-width="5" stroke-linejoin="round" fill="url(#s5cg)"><path d="M6 8h16l20 22-20 22H6l20-22z"/><path d="M36 8h16l20 22-20 22H36l20-22z"/></g></svg>'+
  (gem?'<img class="s5gm" alt="" src="'+(K.gems||'')+'" style="'+X(110,712,88,64)+'">':'')+
  '<span class="s5d'+(s.d.length>26?' sm':'')+(gem?' gm':'')+'" style="'+X(gem?190:130,722,gem?470:520,46)+'">'+s.d.replace(/(\d[\d,]*\s*gems?)/i,'<em>$1</em>')+'</span>'+
  '<span class="s5st'+(ow||sel===eq?'':' lk')+'" style="'+X(296,804,190,40)+'">'+stx+'</span>'+
  SK.map((x,k)=>{const x0=[106,301,496][k];return '<button class="s5k'+(x.id===sel?' on':'')+'" style="'+X(x0+4,864,174,160)+'" onclick="__skinSel('+x.id+')"><img alt="" src="'+img(h,x.id,0)+'"><span>'+x.n+'</span>'+(owned(h,x.id)?'':'<i>🔒</i>')+'</button>'+(x.id===sel&&x.id===2?'<img class="s5cr" alt="" src="'+(K.crown||'')+'" style="'+X(x0+57,826,68,42)+'">':'')}).join('')+
  '<button class="s5b cl" style="'+X(80,1050,290,96)+'" onclick="soClose()">Close</button>'+
  '<button class="s5b eq'+(dis?' off':'')+'" style="'+X(402,1050,306,96)+'" onclick="__skinEq()">'+(sel===2&&!ow?'Buy':sel===eq?'Equipped':'Equip')+'</button>'+
  '</div>';
 p.onclick=e=>{if(e.target===p)p.remove()};M.appendChild(p)};
window.__skinSel=i=>{sel=i;try{snd(600,.04,'triangle')}catch(e){}__skinPop()};
const say=t=>{const n=document.createElement('div');n.className='m3note';n.textContent=t;document.body.appendChild(n);setTimeout(()=>n.remove(),1800)};
window.__skinEq=()=>{const h=SV.mine;if(!owned(h,sel)){say(sel===2?'Purchases are coming soon!':'Win 100 games with this hero to unlock it');return}
 SV.skin=SV.skin||{};SV.skin[h]=sel;try{sv()}catch(e){}if(sel)loadSkin(h+sel);try{snd(880,.06,'triangle')}catch(e){}say(SK[sel].n+' skin equipped!');try{menu()}catch(e){}__skinPop()};
function deco(){if(typeof tab==='undefined'||tab!=='main')return;const stg=document.querySelector('#mb.m3 .stg');if(!stg||stg.querySelector('.skbtn'))return;
 if(!stg.querySelector('.hro'))return;stg.insertAdjacentHTML('beforeend','<button class="skbtn" onclick="event.stopPropagation();__skinPop()"><span>👕</span><b>Skins</b></button>')}
const _m=menu;menu=function(){const r=_m.apply(this,arguments);try{deco()}catch(e){}return r};setInterval(()=>{try{deco()}catch(e){}},1000);
const css=document.createElement('style');css.textContent=`
#mb.m3 .stg .skbtn{position:absolute;right:calc(50% - var(--iw,240px)*.62);top:42%;z-index:5;display:flex;flex-direction:column;align-items:center;gap:1px;width:56px;padding:6px 0 5px;border-radius:14px;border:2px solid #8a5f17;background:linear-gradient(#ffe38e,#e9ac2e 60%,#d08f1c);box-shadow:inset 0 2px 0 #fff3c4,0 3px 0 #5a3608,0 5px 10px #0007;cursor:pointer;animation:skP 2.4s ease-in-out infinite}
#mb.m3 .stg .skbtn span{font-size:22px;line-height:1}#mb.m3 .stg .skbtn b{font:400 13px 'Lilita One',system-ui,sans-serif;color:#3a2006}
#mb.m3 .stg .skbtn:active{transform:translateY(2px)}
@keyframes skP{50%{transform:translateY(-3px)}}
#menu .skw{width:min(88vw,360px);box-sizing:border-box}
#menu .skcmp{display:flex;align-items:center;justify-content:center;gap:8px;margin:8px 0 6px}
#menu .skc{display:flex;flex-direction:column;align-items:center;gap:4px}
#menu .skc .skp{position:relative;width:96px;height:96px;border-radius:18px;background:radial-gradient(circle at 50% 40%,#fff6d0,#e7b34a 60%,#8a5a1c);border:3px solid #f2c25a;box-shadow:0 0 0 2px #6b3f0a,0 6px 12px #0008;overflow:hidden}
#menu .skc .skp{width:112px;height:132px}
#menu .skc .skp img{width:100%;height:100%;object-fit:cover}
#menu .skc .skp.bd img{object-fit:contain;padding:6px 4px 2px;box-sizing:border-box;filter:drop-shadow(0 3px 3px #0007)}
#menu .skc .skq{position:absolute;right:4px;top:4px;font-style:normal;font-size:16px}
#menu .skc b{font:400 15px 'Lilita One',system-ui,sans-serif;color:#ffe08a}
#menu .skar{font:900 34px system-ui;color:#ffd23f;text-shadow:0 2px 0 #6b3f0a;animation:skA 1s ease-in-out infinite alternate}
@keyframes skA{to{transform:translateX(5px)}}
#menu .skd{font:600 13px system-ui,sans-serif;color:#fff2d8;margin:2px 0 6px}
#menu .sko{display:inline-block;font:800 13px system-ui;color:#8fe37a;margin-bottom:6px}
#menu .skpr{display:inline-block;font:400 18px 'Lilita One',system-ui,sans-serif;color:#7dff9a;margin-bottom:6px}
#menu .skq3{margin:-2px 10px 8px;padding:6px 8px;border-radius:10px;background:#00000040;border:1px solid #8a6326;text-align:left}
#menu .skq3 b{display:block;font:800 11.5px system-ui;color:#ffe08a;margin-bottom:3px}
#menu .skq3 div{display:flex;justify-content:space-between;font:600 12px system-ui;color:#f3e2bf;padding:1px 0}
#menu .skq3 div em{font-style:normal;color:#ffd27a}
#menu .skq3 div.ok span,#menu .skq3 div.ok em{color:#8fe37a}
#menu .skbar{position:relative;height:18px;border-radius:9px;background:#1c120a;border:1.5px solid #8a6326;overflow:hidden;margin:0 10px 8px}
#menu .skbar i{position:absolute;left:0;top:0;bottom:0;background:linear-gradient(#ffe38e,#e9ac2e)}
#menu .skbar span{position:relative;font:800 11px/16px system-ui;color:#fff;text-shadow:0 1px 2px #000}
#menu .skl{display:flex;gap:8px;justify-content:center;margin:4px 0 10px}
#menu .skt{position:relative;display:flex;flex-direction:column;align-items:center;gap:2px;width:74px;padding:5px 0;border-radius:12px;border:2px solid #8a6326;background:#2a1a0bcc;cursor:pointer}
#menu .skt.on{border-color:#ffd23f;box-shadow:0 0 0 2px #ffd23f55,0 0 10px #ffd23f88}
#menu .skt img{width:44px;height:44px;border-radius:10px;object-fit:cover}
#menu .skt img.lg{border-radius:50%}
#menu .skt span{font:400 12px 'Lilita One',system-ui,sans-serif;color:#fff2d8}
#menu .skt i{position:absolute;right:4px;top:3px;font-style:normal;font-size:12px}
`;document.head.appendChild(css);
}catch(e){console.log('v4 skins',e)}})();
/* 9 Dec: an open skin window switches layout when the screen turns (portrait ↔ landscape) */
setInterval(()=>{try{const p=document.querySelector('#menu .sk5p');if(p&&window.__ls5on&&p.classList.contains('ls')!==__ls5on())__skinPop()}catch(e){}},700);
