/* 19 Dec (Pix): Titles. Some achievement levels (not all) also give a title: Common (easy), Rare (medium), Epic (hard) and
   Legendary (incredibly hard). A title is earned the moment that achievement level is reached. Pick one in your profile
   (tap the title under your name); it shows in your profile, in other players' view of your profile, and under your panel in
   matches (live opponents see it too — it travels with the match state). AI opponents sometimes carry a title as well.
   SV.ttl = chosen title id; copied to the online profile (profiles/{uid}.ttl). */
(function w(){if(typeof SV==='undefined'||typeof ACH==='undefined'||ACH.length<200||!window.__pfOpen||!window.__pfShow||typeof hc!=='function'||typeof init!=='function'){setTimeout(w,600);return}
 if(window.__ttl5)return;window.__ttl5=1;
 const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
 /* [id, title, tier, achievement level name] — tier 1 Common · 2 Rare · 3 Epic · 4 Legendary */
 const HN={k:'Knight',v:'Vampire',s:'Spectre',f:'Fire Mage',i:'Ice Mage',h:'Huntress'},BN={forest:'Forest',mine:'Mine',fire:'Fire',ice:'Ice',castle:'Castle',electric:'Electric',market:'Market'};
 const T=[
  ['champ','Champion',1,'Champion'],['mhunt','Monster Hunter',1,'Monster hunter'],['spell','Spellcaster',1,'Spellcaster'],['portal','Portal Hopper',1,'Portal hopper'],
  ['comeback','Comeback Kid',1,'Comeback kid'],['six','Lucky Six',1,'Lucky six'],['style','Stylish',1,'Stylish'],['jailer','Jailer',1,'Jailer'],['escape','Escape Artist',1,'Escape artist'],
  ['warlord','Warlord',2,'Warlord'],['unstop','Unstoppable',2,'Unstoppable'],['flaw','Flawless',2,'Flawless'],['swift','Swift',2,'Swift'],['bane','Beast Bane',2,'Beast bane'],
  ['plat','Platinum Duelist',2,'Platinum league'],['smash','Smasher',2,'Smasher'],['gpillar','Guild Pillar',2,'Guild pillar'],['dedic','Dedicated',2,'Dedicated'],
  ...Object.entries(BN).map(([k,n])=>['b_'+k,n+' Lord',2,n+' lord']),
  ['conq','Conqueror',3,'Conqueror'],['rampage','Rampage',3,'Rampage'],['pguard','Perfect Guard',3,'Perfect guard'],['master','Master Duelist',3,'Master league'],
  ['oblit','Obliterator',3,'Obliterator'],['xleg','Extreme Legend',3,'Extreme legend'],['forge','Forge Legend',3,'Forge legend'],['ancient','Ancient One',3,'Ancient'],
  ...Object.entries(HN).map(([k,n])=>['hm_'+k,'Master '+n,3,n+' master']),
  ['immortal','Immortal',4,'Immortal'],['godlike','Godlike',4,'Godlike'],['invinc','Invincible',4,'Invincible'],['gm','Grandmaster',4,'Grandmaster'],['phoenix','Phoenix',4,'Phoenix'],
  ['cata','Cataclysm',4,'Cataclysm'],['apoc','Monster Apocalypse',4,'Monster apocalypse'],['vault','Dragon’s Vault',4,'Legendary vault'],['annih','Annihilator',4,'Annihilator'],['eternal','Eternal',4,'Eternal'],
  ...Object.entries(HN).map(([k,n])=>['hl_'+k,n+' Legend',4,n+' legend']),
  /* special: 5 = owners only, 6 = moderators (and owners), 7 = VIPs (and owners) */
  ['o_founder','Founder',5,null],['o_creator','The Creator',5,null],['o_gm','Game Master',5,null],['o_god','Dice God',5,null],
  ['m_mod','Moderator',6,null],['m_guard','Guardian',6,null],['m_peace','Peacekeeper',6,null],['m_sent','Sentinel',6,null],
  ['v_vip','VIP',7,null],['v_elite','Elite',7,null],['v_royal','Royal',7,null],['v_star','Superstar',7,null]];
 const TN=['','Common','Rare','Epic','Legendary','Owner','Moderator','VIP'],TI=['','','','','','👑','🛡️','💎'],TL=['','','','','','Owners only','Moderators only','VIPs only'];
 const BYID={};T.forEach(t=>BYID[t[0]]=t);window.__TTL=BYID;
 const achOf=t=>ACH.find(a=>a[2]===t[3]);
 const prog=t=>{const a=achOf(t);if(!a)return [0,1];let v=0;try{v=+a[3]()||0}catch(e){}return [v,a[4]]};
 const role=()=>{const r={o:false,s:false,v:false};try{const u=window.__FRON&&__FRON.uid;r.o=!!(u&&window.__isOwnerUid&&__isOwnerUid(u));r.s=r.o||!!(window.__isStaff&&__isStaff());r.v=!!(window.__isVip&&__isVip())}catch(e){}return r};
 const got=t=>{const R=role();if(t[2]===5)return R.o;if(t[2]===6)return R.s;if(t[2]===7)return R.v||R.o;if(R.s)return true;const [v,n]=prog(t);return v>=n};
 /* ---------- look ---------- */
 const st=document.createElement('style');st.textContent=`
.ttl5{display:inline-block;padding:2px 10px 3px;border-radius:999px;font:400 12.5px/1.1 'Lilita One',system-ui,sans-serif;letter-spacing:.3px;white-space:nowrap;-webkit-text-stroke:2px rgba(0,0,0,.55);paint-order:stroke fill}
.ttl5.t1{color:#ffe7c4;background:linear-gradient(180deg,#a8743e,#6e4520);border:1.5px solid #e3b277}
.ttl5.t2{color:#e8f6ff;background:linear-gradient(180deg,#3f8fe0,#1d4f9c);border:1.5px solid #9fd2ff;box-shadow:0 0 6px #4aa8ff88}
.ttl5.t3{color:#f6e9ff;background:linear-gradient(180deg,#9a5ce0,#5a2a9c);border:1.5px solid #d7b0ff;box-shadow:0 0 8px #b56cff99}
.ttl5.t4{color:#fff6cf;background:linear-gradient(110deg,#c98a12 0%,#ffd75a 30%,#fff3b0 45%,#ffd75a 60%,#c98a12 100%);background-size:220% 100%;border:1.5px solid #fff0a0;
 box-shadow:0 0 10px #ffcf3f,0 0 2px #fff;-webkit-text-stroke:2px #6a3d00;animation:ttlG 2.6s linear infinite}
@keyframes ttlG{from{background-position:120% 0}to{background-position:-100% 0}}
.ttl5 .ti{margin-right:4px;-webkit-text-stroke:0}
.ttl5.t5{color:#fff4d6;background:linear-gradient(110deg,#7a0a0a 0%,#d0201a 30%,#ffcf4a 48%,#d0201a 66%,#7a0a0a 100%);background-size:220% 100%;border:1.5px solid #ffe08a;box-shadow:0 0 12px #ff5a2a,0 0 3px #fff;-webkit-text-stroke:2px #4a0000;animation:ttlG 2.2s linear infinite}
.ttl5.t6{color:#eafff6;background:linear-gradient(110deg,#0a5a4a 0%,#18b58a 35%,#9affdf 50%,#18b58a 65%,#0a5a4a 100%);background-size:220% 100%;border:1.5px solid #b8ffe8;box-shadow:0 0 10px #2affc0;-webkit-text-stroke:2px #003a2c;animation:ttlG 3s linear infinite}
.ttl5.t7{color:#fff0ff;background:linear-gradient(110deg,#5a0a7a 0%,#c42ad9 30%,#ffb8f6 48%,#c42ad9 66%,#5a0a7a 100%);background-size:220% 100%;border:1.5px solid #ffd2fb;box-shadow:0 0 12px #e64aff,0 0 3px #fff;-webkit-text-stroke:2px #3a004a;animation:ttlG 2.4s linear infinite}
#menu .mpop .pfp .ttlw{display:flex;justify-content:center;margin:-2px 0 4px;position:relative;z-index:2}
#menu .mpop .pfp .ttlw button{border:0;background:none;padding:0;cursor:pointer}
#menu .mpop .pfp .ttlw .ttl5.none{color:#7a5a30;background:#f3dcae;border:1.5px dashed #b98a44;-webkit-text-stroke:0}
#hud .hc{position:relative}#hud .hc .ttl3{position:absolute;left:50%;bottom:-11px;transform:translateX(-50%);z-index:3;pointer-events:none}
#hud .hc .ttl3 .ttl5{font-size:10px;padding:1px 7px 2px}
#menu .mpop .tlst{display:flex;flex-direction:column;gap:4px;max-height:min(50vh,400px);overflow:auto;padding:2px 2px 6px;margin:2px 0 4px;text-align:left}
#menu .mpop .tlst h4{margin:8px 2px 2px;font:400 15px 'Lilita One',system-ui;color:#5a3612}
#menu .mpop .tlst h4 small{font:700 11px system-ui;color:#8a6436;margin-left:6px}
#menu .mpop .tli{display:grid;grid-template-columns:1fr auto;align-items:center;gap:6px;padding:6px 8px;border-radius:12px;background:linear-gradient(180deg,#5a3418,#3e220e);border:1.5px solid #d79a3a;cursor:pointer}
#menu .mpop .tli small{display:block;margin-top:3px;font:700 10.5px system-ui;color:#e8cfa0}
#menu .mpop .tli.lk{filter:grayscale(.85) brightness(.75);cursor:default}#menu .mpop .tli.on{box-shadow:0 0 0 2px #ffe27a,0 0 10px #ffd34a}
#menu .mpop .tli .ck{font:400 14px 'Lilita One',system-ui;color:#7dff8a}#menu .mpop .tli .lk2{font-size:14px}`;document.head.appendChild(st);
 const tr=s=>{try{return SV.lang==='ar'&&window.__ARD&&__ARD[s]?__ARD[s]:s}catch(e){return s}};
 const pill=(id,extra)=>{const t=BYID[id];return t?'<span class="ttl5 t'+t[2]+(extra||'')+'">'+(TI[t[2]]?'<span class="ti">'+TI[t[2]]+'</span>':'')+'<span>'+esc(t[1])+'</span>'+'</span>':''};
 window.__ttlPill=pill;
 /* ---------- online copy ---------- */
 const D=()=>window.__ON&&window.__ON.db,U=()=>window.__FRON&&window.__FRON.uid;
 const pub=()=>{try{const db=D(),u=U();if(db&&u)db.collection('profiles').doc(u).set({ttl:SV.ttl||''},{merge:true}).catch(()=>{})}catch(e){}};
 let lastPub=null;const tLoad=Date.now();setInterval(()=>{try{const t=BYID[SV.ttl];if(t&&t[2]>4&&U()&&D()&&Date.now()-tLoad>30000&&!got(t)){SV.ttl='';try{sv()}catch(e){}}}catch(e){}if((SV.ttl||'')!==lastPub&&U()){lastPub=SV.ttl||'';pub()}},4000);
 /* a title you no longer qualify for (e.g. RP dropped) stays — earned is earned */
 /* ---------- profile: your title under your name ---------- */
 let cur=null;const _ps=window.__pfShow;window.__pfShow=function(o){cur=o;return _ps.apply(this,arguments)};
 const _po=window.__pfOpen;window.__pfOpen=function(){cur=null;return _po.apply(this,arguments)};
 const cache={};
 setInterval(()=>{try{const f=document.querySelector('#menu .mpop .pfp');if(!f||f.querySelector('.ttlw'))return;const nm=f.querySelector('.pnm')||f.querySelector('.pnr');if(!nm)return;
   const wr=document.createElement('div');wr.className='ttlw';
   if(!cur){const id=SV.ttl&&BYID[SV.ttl]?SV.ttl:'';const n=T.filter(got).length;
    wr.innerHTML='<button>'+(id?pill(id):'<span class="ttl5 none">'+(n?'🏷️ '+tr('Choose a title'):'🏷️ '+tr('No title yet'))+'</span>')+'</button>';wr.querySelector('button').onclick=e=>{e.stopPropagation();list()}}
   else{const o=cur,id=o.uid||o.id;const real=id&&/^[A-Za-z0-9]{20,}$/.test(id)&&D();
    const put=t=>{if(t&&BYID[t])wr.innerHTML=pill(t)};
    if(real){if(cache[id]!=null)put(cache[id]);D().collection('profiles').doc(id).get().then(s=>{const t=(s.exists&&s.data().ttl)||'';cache[id]=t;put(t)}).catch(()=>{})}
    else put(aiT(o.n))}
   nm.after(wr)}catch(e){}},300);
 /* ---------- the titles window ---------- */
 function list(){const M=document.getElementById('menu');let p=M.querySelector('.mpop');if(p)p.remove();p=document.createElement('div');p.className='mpop spop';
  let h='<div class="uc pfe p9tw"><b class="st">'+tr('Titles')+'</b><div class="tlst">';
  h+='<div class="tli'+(!SV.ttl?' on':'')+'" data-id=""><span><span class="ttl5 none" style="color:#7a5a30;background:#f3dcae;border:1.5px dashed #b98a44;-webkit-text-stroke:0">'+tr('No title')+'</span></span>'+(!SV.ttl?'<span class="ck">✔</span>':'')+'</div>';
  [5,6,7,1,2,3,4].forEach(k=>{const L=T.filter(t=>t[2]===k),n=L.filter(got).length;if(k>4&&!n)return;h+='<h4>'+tr(TN[k])+'<small>'+n+' / '+L.length+'</small></h4>';
   L.forEach(t=>{const g=got(t),[v,nn]=prog(t),a=achOf(t);const on=SV.ttl===t[0];
    h+='<div class="tli'+(g?'':' lk')+(on?' on':'')+'" data-id="'+(g?t[0]:'-')+'"><span>'+pill(t[0])+'<small>'+(t[2]>4?tr(TL[t[2]]):(a?esc(tr(a[2]))+' · ':'')+(g?tr('Earned'):Math.min(v,nn)+' / '+nn))+'</small></span>'+(on?'<span class="ck">✔</span>':g?'':'<span class="lk2">🔒</span>')+'</div>'})});
  h+='</div><div class="us2"><button class="opr rm">'+tr('Back')+'</button></div></div>';p.innerHTML=h;
  p.onclick=e=>{if(e.target===p)p.remove()};p.querySelector('.opr.rm').onclick=()=>{p.remove();window.__pfOpen()};
  p.querySelectorAll('.tli').forEach(r=>r.onclick=()=>{const id=r.dataset.id;if(id==='-')return;SV.ttl=id;try{sv()}catch(e){}const sc=p.querySelector('.tlst').scrollTop;list();const l2=document.querySelector('#menu .mpop .tlst');if(l2)l2.scrollTop=sc});
  M.appendChild(p)}
 window.__ttlList=list;
 /* ---------- in matches: under each player's panel ---------- */
 const hs=t=>{let h=7;for(const c of String(t))h=(h*31+c.charCodeAt(0))%1000003;return h};
 function aiT(n){if(!n)return '';const k=hs(n);if(k%100<45)return '';const L=T.filter(t=>t[2]<=(k%100<85?1:k%100<97?2:3));return L[k%L.length][0]}
 const _in=init;init=function(){const r=_in.apply(this,arguments);try{if(P&&P[0]){P[0].ttl=SV.ttl||'';let L=null;try{L=window.__LIVE&&__LIVE()}catch(e){}if(P[1]&&!(L&&L.mid)&&!P[1].ttl)P[1].ttl=aiT(P[1].name)}}catch(e){}return r};
 const _hc=hc;hc=function(k){let s=_hc.apply(this,arguments);try{const p=P&&P[k];const id=p&&p.ttl;if(id&&BYID[id]){const i=s.lastIndexOf('</div>');if(i>0)s=s.slice(0,i)+'<div class="ttl3">'+pill(id)+'</div>'+s.slice(i)}}catch(e){}return s};
 /* ---------- Arabic ---------- */
 try{const A=window.__ARD;if(A){const add=(k,v)=>{if(!A[k])A[k]=v};[['Founder','المؤسس'],['The Creator','الصانع'],['Game Master','سيد اللعبة'],['Dice God','إله النرد'],['Moderator','مشرف'],['Guardian','الحارس'],['Peacekeeper','حافظ السلام'],['Sentinel','الرقيب'],['VIP','VIP'],['Elite','النخبة'],['Royal','ملكي'],['Superstar','نجم'],['Owner','المالك'],['Owners only','للمالكين فقط'],['Moderators only','للمشرفين فقط'],['VIPs only','لأعضاء VIP فقط']].forEach(([k,v])=>add(k,v));
  [['Titles','الألقاب'],['Choose a title','اختر لقبًا'],['No title yet','لا يوجد لقب بعد'],['No title','بدون لقب'],['Earned','تم الحصول عليه'],['Common','شائع'],['Rare','نادر'],['Epic','ملحمي'],['Legendary','أسطوري'],['Back','رجوع'],
   ['Champion','البطل'],['Monster Hunter','صياد الوحوش'],['Spellcaster','الساحر'],['Portal Hopper','عابر البوابات'],['Comeback Kid','ملك العودة'],['Lucky Six','الستة المحظوظة'],['Stylish','الأنيق'],['Jailer','السجّان'],['Escape Artist','فنان الهروب'],
   ['Warlord','أمير الحرب'],['Unstoppable','لا يُوقَف'],['Flawless','بلا خدش'],['Swift','الخاطف'],['Beast Bane','قاهر الوحوش'],['Platinum Duelist','مبارز بلاتيني'],['Smasher','المحطِّم'],['Guild Pillar','عمود النقابة'],['Dedicated','المخلص'],
   ['Forest Lord','سيد الغابة'],['Mine Lord','سيد المنجم'],['Fire Lord','سيد النار'],['Ice Lord','سيد الجليد'],['Castle Lord','سيد القلعة'],['Electric Lord','سيد الكهرباء'],['Market Lord','سيد السوق'],
   ['Conqueror','الفاتح'],['Rampage','الهائج'],['Perfect Guard','الحارس المثالي'],['Master Duelist','المبارز الأستاذ'],['Obliterator','الماحق'],['Extreme Legend','أسطورة الأقصى'],['Forge Legend','أسطورة الحدادة'],['Ancient One','القديم'],
   ['Master Knight','الفارس الأستاذ'],['Master Vampire','مصاص الدماء الأستاذ'],['Master Spectre','الطيف الأستاذ'],['Master Fire Mage','ساحر النار الأستاذ'],['Master Ice Mage','ساحرة الجليد الأستاذة'],['Master Huntress','الصيادة الأستاذة'],
   ['Immortal','الخالد'],['Godlike','الإلهي'],['Invincible','الذي لا يُقهر'],['Grandmaster','الأستاذ الأكبر'],['Phoenix','العنقاء'],['Cataclysm','الكارثة'],['Monster Apocalypse','نهاية الوحوش'],['Dragon’s Vault','خزنة التنين'],['Annihilator','المُبيد'],['Eternal','الأبدي'],
   ['Knight Legend','أسطورة الفرسان'],['Vampire Legend','أسطورة مصاصي الدماء'],['Spectre Legend','أسطورة الأطياف'],['Fire Mage Legend','أسطورة سحرة النار'],['Ice Mage Legend','أسطورة سحرة الجليد'],['Huntress Legend','أسطورة الصيادين'],
   ['🏷️ Choose a title','🏷️ اختر لقبًا'],['🏷️ No title yet','🏷️ لا يوجد لقب بعد']].forEach(([k,v])=>add(k,v))}}catch(e){}
})();
