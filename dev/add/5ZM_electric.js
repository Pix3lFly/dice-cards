/* 18 Dec (Pix): Electric base reworked.
   Pass your Electric base: one enemy card is destroyed — a small lightning bolt hits the card and slowly spreads
   over it until the card breaks apart.   Land on it: the enemy is stunned for 1 turn.
   (Base levels: Electric no longer changes with its level — always 1 card / 1 turn.)
   Your cards: the zap plays on the real card in your hand. Enemy cards: a card back pops up by the enemy's panel and is zapped. */
(function w(){if(typeof bfx!=='function'||typeof P==='undefined'||typeof BASES==='undefined'||!window.__ARD){setTimeout(w,400);return}
 if(window.__elec2)return;window.__elec2=1;
 try{BASES.electric.d='Pass: the foe loses 1 card · Land: stunned for 1 turn'}catch(e){}
 const D=window.__ARD,add=(k,v)=>{if(!D[k])D[k]=v};
 [['Land: foe stunned # turn','الوقوف: الخصم مصعوق # دور'],['<i>💚</i>Land: foe stunned # turn','<i>💚</i>الوقوف: الخصم مصعوق # دور'],
  ['<i>💚</i>Pass: foe loses # card','<i>💚</i>المرور: الخصم يخسر # بطاقة'],
  ['<b>Electric Lv #:</b> Pass: foe loses # card · Land: foe stunned # turn','<b>الكهرباء مستوى #:</b> المرور: الخصم يخسر # بطاقة · الوقوف: الخصم مصعوق # دور'],
  ['<b>⚡ Electric (Lv #)</b>: Pass: foe loses # card · Land: foe stunned # turn','<b>⚡ الكهرباء (مستوى #)</b>: المرور: الخصم يخسر # بطاقة · الوقوف: الخصم مصعوق # دور'],
  ['Pass: foe loses # card · Land: foe stunned # turn','المرور: الخصم يخسر # بطاقة · الوقوف: الخصم مصعوق # دور'],
  ['Pass: the foe loses # card · Land: stunned for # turn','المرور: الخصم يخسر # بطاقة · الوقوف: مصعوق لمدة # دور'],
  ['<b>⚡ Electric</b>: Pass: the foe loses # card · Land: stunned for # turn','<b>⚡ الكهرباء</b>: المرور: الخصم يخسر # بطاقة · الوقوف: مصعوق لمدة # دور'],
  ['Electric base: card destroyed','قاعدة الكهرباء: تم تدمير بطاقة'],['Card destroyed','تم تدمير بطاقة'],['⚡ Zapped!','⚡ صعقة!']].forEach(([k,v])=>add(k,v));

 /* ---------- the zap animation ---------- */
 const st=document.createElement('style');st.textContent=`
.zfx{position:fixed;z-index:9400;pointer-events:none}
.zfx>.zc{position:absolute;inset:0;margin:0!important;transform:none!important;animation:zCard 1.9s linear forwards}
@keyframes zCard{0%{filter:none}8%{filter:brightness(2.2) saturate(.4)}14%{filter:none}40%{filter:brightness(1.15) hue-rotate(-20deg) saturate(.7)}
 70%{filter:brightness(1.6) saturate(.3) contrast(1.3);opacity:1;transform:scale(1)}82%{filter:brightness(3) saturate(0);opacity:1}100%{filter:brightness(4) saturate(0);opacity:0;transform:scale(.92)}}
.zfx>canvas{position:absolute;left:-15%;top:-12%;width:130%;height:124%}
.zfx>.zbk{position:absolute;inset:0;border-radius:9px;border:2px solid #f0c040;background:linear-gradient(160deg,#3a2a7a,#1b1240);box-shadow:0 3px 10px #0008;display:grid;place-items:center;font:700 22px system-ui;color:#ffd84a;animation:zCard 1.9s linear forwards}
.zfx .zsp{position:absolute;width:4px;height:4px;border-radius:50%;background:#e9f6ff;box-shadow:0 0 8px #7fd0ff,0 0 3px #fff;opacity:0;animation:zSp .7s ease-out forwards}
@keyframes zSp{0%{opacity:1;transform:translate(0,0)}100%{opacity:0;transform:translate(var(--sx),var(--sy))}}`;
 document.head.appendChild(st);
 function bolt(ctx,x0,y0,x1,y1,dep,out){const segs=[[x0,y0]];const n=8;for(let k=1;k<n;k++){const t=k/n;segs.push([x0+(x1-x0)*t+(Math.random()-.5)*22,y0+(y1-y0)*t+(Math.random()-.5)*22])}segs.push([x1,y1]);out.push(segs);
  if(dep>0)for(let k=2;k<n-1;k+=2)if(Math.random()<.55){const [bx,by]=segs[k];const a=Math.atan2(y1-y0,x1-x0)+(Math.random()-.5)*2.2,L=25+Math.random()*40;bolt(ctx,bx,by,bx+Math.cos(a)*L,by+Math.sin(a)*L,dep-1,out)}}
 function zapAt(rect,inner){const box=document.createElement('div');box.className='zfx';box.style.cssText+=`left:${rect.left}px;top:${rect.top}px;width:${rect.width}px;height:${rect.height}px`;
  inner.classList.add('zc');if(window.__zapK)inner.style.animationDuration=(1.9*window.__zapK)+'s';box.appendChild(inner);const cv=document.createElement('canvas');const W=cv.width=Math.round(rect.width*1.3*2),H=cv.height=Math.round(rect.height*1.24*2);box.appendChild(cv);
  (document.body).appendChild(box);const ctx=cv.getContext('2d');const ox=W*.115,oy=H*.097,cw=W*.77,ch=H*.806;
  /* the strike lands at the top, then new bolts keep spreading further over the card */
  const hitX=ox+cw*(.3+Math.random()*.4),hitY=oy+ch*.08;const paths=[];const t0=performance.now();let lastAdd=0;
  const add=f=>{const n=paths.length;const sx=n?paths[Math.floor(Math.random()*n)].pts:null;let x=hitX,y=hitY;if(sx){const q=sx[Math.floor(Math.random()*sx.length)];x=q[0];y=q[1]}
   const reach=.25+f*.9;const a=Math.PI/2+(Math.random()-.5)*2.4,L=Math.min(cw,ch)*reach*(.5+Math.random()*.5);const out=[];bolt(ctx,x,y,Math.max(ox,Math.min(ox+cw,x+Math.cos(a)*L)),Math.max(oy,Math.min(oy+ch,y+Math.sin(a)*L)),1,out);
   out.forEach(pts=>paths.push({pts,b:performance.now()}))};
  /* the first strike comes from above the card */
  const first=[];bolt(ctx,hitX+(Math.random()-.5)*30,-10,hitX,hitY,0,first);first.forEach(pts=>paths.push({pts,b:t0,big:1}));
  const CL=q=>[Math.max(ox-6,Math.min(ox+cw+6,q[0])),Math.max(-20,Math.min(oy+ch+6,q[1]))];paths.forEach(p=>{if(!p.c){p.pts=p.pts.map(CL);p.c=1}});
  const draw=()=>{paths.forEach(p=>{if(!p.c){p.pts=p.pts.map(CL);p.c=1}});const t=(performance.now()-t0)/(window.__zapK||1);ctx.clearRect(0,0,W,H);const f=Math.min(1,t/1500);
   if(t<1550&&t-lastAdd>(f<.5?110:70)){lastAdd=t;add(f);if(f>.4)add(f)}
   const fade=t>1550?Math.max(0,1-(t-1550)/350):1;ctx.lineCap='round';ctx.lineJoin='round';
   paths.forEach(p=>{const age=t-(p.b-t0);const life=p.big?380:700;let a=age<life?1:Math.max(.25,1-(age-life)/500);if(p.big&&age>life)a=0;a*=fade;if(a<=0)return;
    const flick=.75+Math.random()*.25;ctx.globalAlpha=a*flick;
    ctx.strokeStyle='#5ab8ff';ctx.lineWidth=p.big?9:5;ctx.shadowColor='#7fd0ff';ctx.shadowBlur=14;ctx.beginPath();p.pts.forEach((q,k)=>k?ctx.lineTo(q[0],q[1]):ctx.moveTo(q[0],q[1]));ctx.stroke();
    ctx.strokeStyle='#f4fbff';ctx.lineWidth=p.big?3.5:2;ctx.shadowBlur=4;ctx.stroke()});
   ctx.globalAlpha=1;ctx.shadowBlur=0;
   if(t<1900)requestAnimationFrame(draw);else box.remove()};
  requestAnimationFrame(draw);
  /* sparks when the card breaks */
  setTimeout(()=>{for(let k=0;k<14;k++){const s=document.createElement('i');s.className='zsp';s.style.left=(20+Math.random()*60)+'%';s.style.top=(20+Math.random()*60)+'%';
   const a=Math.random()*6.28,d=30+Math.random()*40;s.style.setProperty('--sx',Math.cos(a)*d+'px');s.style.setProperty('--sy',Math.sin(a)*d+'px');box.appendChild(s)}},1500*(window.__zapK||1));}
 /* your card: copy of the real card */
 window.__zapFx=(el,r)=>{try{const c=el.cloneNode(true);c.removeAttribute('data-ci');c.removeAttribute('id');c.style.cssText+=';position:absolute!important;inset:0!important;width:100%!important;height:100%!important;margin:0!important';
   const g=document.createElement('div');g.id='hand';g.className='hghost';g.style.cssText='position:fixed!important;inset:0!important;pointer-events:none!important;z-index:9390!important;background:none!important;border:0!important;padding:0!important;margin:0!important;transform:none!important';
   document.body.appendChild(g);const box0=document.createElement('div');g.appendChild(box0);
   zapAt(r,c);/* zapAt puts the box in <body>; move it inside the #hand ghost so the card keeps its look */const b=document.body.lastElementChild;if(b&&b.classList.contains('zfx')){g.appendChild(b)}setTimeout(()=>g.remove(),2100*(window.__zapK||1))}catch(e){}};
 /* enemy card: a card back next to the enemy panel */
 function zapEnemy2(){zapEnemy(1)}
 function zapEnemy(two){try{const h=document.querySelector('#hud .hc.e')||document.querySelector('#hud');if(!h)return;const r=h.getBoundingClientRect();const w=Math.min(64,innerWidth*.14),hh=w*1.4;
   const rect={left:r.left+r.width/2-w/2-(two?w+8:0),top:r.bottom+8,width:w,height:hh};const bk=document.createElement('div');bk.className='zbk';bk.textContent='?';zapAt(rect,bk)}catch(e){}}

 /* ---------- the base effect ---------- */
 const _bf=bfx;bfx=function(i,land){const p=P&&P[i];if(!p||p.bt!=='electric')return _bf.apply(this,arguments);
  const o=P[1-i],nm='Electric base';
  /* 19 Dec (Pix): base level 4 → pass destroys 2 cards, level 5 → landing stuns 2 turns (your own level; the AI's base is level 1) */
  const L=i===0?((SV.blv&&SV.blv.electric)||1):1,nC=L>=4?2:1,nT=L>=5?2:1;
  if(land){if(!o.jail){o.skip=Math.max(o.skip||0,nT);try{lab(1-i,[['Stunned'+(nT>1?' x'+nT:''),'#ffd166']])}catch(e){}}toast(i,nm+': foe stunned','#fff27a');return}
  let done=0;for(let n=0;n<nC;n++){const pool=o.hand.map((c,k)=>k).filter(k=>!o.hand[k].spx);if(!pool.length)break;
   const k=pool[Math.floor(Math.random()*pool.length)];o.hand.splice(k,1);done++}
  if(!done){toast(i,nm+': no card to destroy','#fff27a');return}
  if(1-i===0){window.__zapT=Date.now()+1500;window.__zapN=done}else{zapEnemy();if(done>1)setTimeout(zapEnemy2,140)}  try{lab(1-i,[['Card destroyed','#9fe3ff']])}catch(e){}toast(i,nm+': card destroyed','#fff27a');try{render()}catch(e){}};
})();
