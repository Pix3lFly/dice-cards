/* v5 (10 Dec, Pix): 8 new special cards.
   2 points (18 Dec): Pickpocket, Time warp (no longer Extreme).  3 points: Mirror, Overcharge, Second wind, Summon.  4 points (Extreme): Lockdown, Earthquake.
   Rules run on the phone whose turn it is (live matches stream the state), so random parts are fine.
   Card pictures: painted placeholders (emoji on a coloured card) until Pix has real art — set window.__CARD8ART[id]=url to swap. */
(function w(){if(typeof CAT==='undefined'||typeof ST==='undefined'||typeof DEBUFF==='undefined'||typeof attack!=='function'||typeof next!=='function'||typeof addS!=='function'||typeof shuf!=='function'){setTimeout(w,300);return}
try{
 if(CAT.some(c=>c.id==='pick'))return;
 ST.mirror=['🪞','Mirror'];ST.overch=['🔋','Overcharged'];
 const say=(i,t,col)=>{try{lab(i,[[t,col]])}catch(e){}};
 const free=q=>T[q]!=='base'&&T[q]!=='portal';
 CAT.push(
  {id:'pick',n:'Pickpocket',h:'steal a random foe card',a:'🧤',cost:2,fx:i=>{const p=P[i],o=P[1-i];if(!o.hand.length){say(1-i,'Empty hand','#ffffff');return}
    const c=o.hand.splice(Math.floor(Math.random()*o.hand.length),1)[0];if(p.hand.length<6)p.hand.push(c);else p.disc.push(c);log(p.name+' steals a card from '+o.name+'!');say(1-i,'Card stolen!','#ff8a7e')}},
  {id:'mirror',n:'Mirror',h:'bounce the foe’s next special back (3 turns)',a:'🪞',cost:3,fx:i=>addS(i,'mirror',3)},
  {id:'overch',n:'Overcharge',h:'next attack ×2 (3 turns)',a:'🔋',cost:3,fx:i=>addS(i,'overch',3)},
  {id:'swind',n:'Second wind',h:'+6 HP and remove bad effects',a:'🌬️',cost:3,fx:i=>{const p=P[i];p.bf=p.bf||{};DEBUFF.forEach(x=>{p.bf[x]=0});p.slow=p.burn=p.curse=p.ent=0;say(i,'Cleansed!','#6fe39a');heal(i,6)}},
  {id:'summon',n:'Summon',h:'monsters on 3 tiles ahead of the foe',a:'👹',cost:3,fx:i=>{const o=P[1-i];let n=0;
    for(let d=1;d<24&&n<3;d++){const q=(o.pos+d)%24;if(free(q)&&T[q]!=='mon'&&P[0].pos!==q&&P[1].pos!==q){T[q]='mon';n++}}log('👹 Monsters appear ahead of '+o.name+'!');say(1-i,'Monsters ahead!','#ff8a7e')}},
  {id:'ex5',n:'Time warp',h:'take an extra turn',a:'⏳',cost:2/* 30 Dec (Pix): 2 points, as the 18 Dec note above says */,fx:i=>{P[i].xturn=1;say(i,'Extra turn!','#ffd166')}},
  {id:'ex6',x:1,n:'Lockdown',h:'send the foe to jail',a:'⛓️',cost:4,fx:i=>{const p=P[i],o=P[1-i];if(o.jail){say(1-i,'Already jailed','#ffffff');return}
    o.via=o.pos;o.wf=i;o.pos=p.base;o.jail=1;o.fails=0;o.esc=null;log(o.name+' is thrown into jail!');say(1-i,'Jailed!','#ff8a7e')}},
  {id:'ex7',x:1,n:'Earthquake',h:'shuffle the board tiles',a:'🌋',cost:4,fx:i=>{const ix=[];for(let q=0;q<24;q++)if(free(q)&&T[q])ix.push(q);
    const v=shuf(ix.map(q=>T[q]));ix.forEach((q,k)=>{T[q]=v[k]});log('🌋 Earthquake! The board is shuffled!');try{window.__eqShake&&__eqShake()}catch(e){}}});

 /* Mirror: the foe's next harmful special is bounced back at them (one use) */
 const HOST=['burn1','stun','ex1','poison','weaken','silence','fear','pick','summon','ex6'];
 CAT.forEach(c=>{if(!HOST.includes(c.id)||c.__mw)return;const f=c.fx;c.fx=function(i){const o=P[1-i];
   if(B(o,'mirror')){o.bf.mirror=0;log('🪞 '+o.name+'’s Mirror bounces '+c.n+' back!');say(1-i,'Mirror!','#9fe8ff');return f(1-i)}return f(i)};c.__mw=1});

 /* Overcharge: the next attack does double damage */
 const _at=attack;attack=function(i,o){const a=P&&P[i];if(a&&B(a,'overch')){a.bf.overch=0;const ap=a.ap;a.ap=ap*2;log('🔋 '+a.name+'’s attack is overcharged!');say(i,'Overcharged!','#ffd166');
   try{return _at.apply(this,arguments)}finally{a.ap=ap}}return _at.apply(this,arguments)};

 /* Time warp: the player who used it plays again after this turn */
 const _nx=next;next=function(){try{const p=P&&P[cur];if(!over&&p&&p.xturn){p.xturn=0;log('⏳ '+p.name+' takes an extra turn!');cur=1-cur}}catch(e){}return _nx.apply(this,arguments)};

 /* 11 Dec (Pix): Recall lands you on your base, so the base's land power fires too (e.g. Fire base burns tiles ahead of the foe) */
 (function rc(){const c=CAT.find(x=>x.id==='recall');if(!c){setTimeout(rc,500);return}if(c.__bl)return;c.__bl=1;const f=c.fx;
  c.fx=function(i){const p=P[i],was=p.pos!==p.base;const r=f.apply(this,arguments);if(!was)return r;const g0=gid,t0=Date.now();
   const iv=setInterval(()=>{if(g0!==gid||over){clearInterval(iv);return}if(!window.__arr||window.__arr(i)||Date.now()-t0>8000){clearInterval(iv);if(P[i].pos===P[i].base&&typeof bfx==='function'){try{bfx(i,true)}catch(e){}render()}}},160);return r}})();

 /* a short camera shake for the earthquake (3D board) */
 window.__eqShake=function(){try{const G=window.__3;if(!G||!G.cam)return;const c=G.cam,t0=performance.now(),o=c.position.clone();
   (function f(){const t=(performance.now()-t0)/1e3;if(t>.9)return;const k=(1-t/.9)*.25;c.position.x+=(Math.random()-.5)*k;c.position.y+=(Math.random()-.5)*k*.6;requestAnimationFrame(f)})()}catch(e){}};

 /* placeholder card pictures */
 const COL={pick:['#7a5cff','#2a1a5c'],mirror:['#7fe3ff','#1d4a6a'],overch:['#ffe066','#8a5a00'],swind:['#9cf2c4','#1f6a4a'],summon:['#ff7a6a','#5a1420'],ex5:['#c9a7ff','#3a1d6a'],ex6:['#b8c2cc','#2a3038'],ex7:['#ffb05a','#6a2a0a']};
 window.__CARD8ART=window.__CARD8ART||{};
 const a0=window.__art;window.__art=function(c){if(c&&c.sp&&COL[c.id]){const u=window.__CARD8ART[c.id];if(u)return '<img class="cimg" alt="" src="'+u+'">';
   const k=COL[c.id];return '<span class="cimg c8a" style="--c1:'+k[0]+';--c2:'+k[1]+'"><i>'+c.a+'</i></span>'}return a0?a0(c):null};
 const st=document.createElement('style');st.textContent=`.c8a{display:inline-flex!important;align-items:center;justify-content:center;aspect-ratio:1;border-radius:14%;background:radial-gradient(circle at 50% 38%,var(--c1),var(--c2) 78%);box-shadow:inset 0 0 0 2px #ffffff40,inset 0 -6px 14px #0006;overflow:hidden;position:relative}
.c8a::before{content:'';position:absolute;inset:-20%;background:repeating-conic-gradient(from 0deg,#ffffff1c 0 10deg,transparent 10deg 20deg)}
.c8a i{font-style:normal;position:relative;font-size:min(2.4em,62cqw);line-height:1;filter:drop-shadow(0 3px 2px #0008)}`;document.head.appendChild(st);

 /* Arabic */
 (function arw(){const D=window.__ARD;if(!D){setTimeout(arw,500);return}const add=(k,v)=>{if(!D[k])D[k]=v};
  [['Pickpocket','النشّال'],['steal a random foe card','اسرق بطاقة عشوائية من الخصم'],['Mirror','المرآة'],['bounce the foe’s next special back (3 turns)','ترتد بطاقة الخصم الخاصة التالية عليه (# أدوار)'],
   ['Overcharge','الشحن الزائد'],['next attack ×2 (3 turns)','الهجوم التالي ×# (# أدوار)'],['Overcharged','مشحون'],['Second wind','نَفَس ثانٍ'],['+6 HP and remove bad effects','+# صحة وإزالة التأثيرات السيئة'],
   ['Summon','الاستدعاء'],['monsters on 3 tiles ahead of the foe','وحوش على # خانات أمام الخصم'],['Time warp','تشويه الزمن'],['take an extra turn','خذ دورًا إضافيًا'],
   ['Lockdown','الإغلاق'],['send the foe to jail','أرسل الخصم إلى السجن'],['Earthquake','الزلزال'],['shuffle the board tiles','اخلط خانات اللوحة'],
   ['Card stolen!','سُرقت بطاقة!'],['Mirror!','مرآة!'],['Overcharged!','مشحون!'],['Cleansed!','تطهّرت!'],['Monsters ahead!','وحوش في الطريق!'],['Extra turn!','دور إضافي!'],['Jailed!','في السجن!'],['Already jailed','في السجن بالفعل'],['Empty hand','اليد فارغة']].forEach(([a,b])=>add(a.replace(/\d+/g,'#'),b))})();
}catch(e){console.warn('v5 cards8',e)}})();
