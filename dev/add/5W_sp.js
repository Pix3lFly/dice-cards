/* v5 (11 Dec, Pix): SP super attacks.
   Each hero has an SP bar that fills during the match (walking, passing your base, dealing and taking damage).
   The player who is behind on HP fills it faster (×1.5 / ×2). Once per match, when it is full, the hero gets a golden SP card.
   The SP card: uses the one-special-per-turn rule, does not take a hand slot, can't be stolen, swapped, burned, sold or discarded,
   is not bounced by Mirror and still works while silenced.
   Rules run on the phone whose turn it is (live matches stream P[], so everything is kept on P[i]). */
(function w(){if(typeof CAT==='undefined'||typeof attack!=='function'||typeof hurt!=='function'||typeof move!=='function'||typeof play!=='function'||typeof next!=='function'||typeof render!=='function'||typeof ai!=='function'||typeof draw!=='function'||!window.__3){setTimeout(w,300);return}
try{
 if(window.__spOn)return;window.__spOn=1;
 const MAX=130;
 const SPN={k:['Royal Strike','⚔️','a mighty attack ×2.5'],
  v:['Absorb Blood','🩸','drain 10 HP from the enemy and heal yourself by that much'],
  f:['Meteor Row','☄️','burn a whole side of the board for 3 turns + a meteor hits the foe there'],
  i:['Shatter Prism','💎','freeze the foe in ice for 1 turn; the next hit on them does ×2'],
  s:['Phantom Veil','👻','dodge the next 2 attacks (4 turns) and hit back for half your AP'],
  h:['Arrow Storm','🏹','5 quick hits in a row (40% AP each)']};
 const COL={k:'#ffd166',v:'#ff4d6d',f:'#ff7a2a',i:'#7fe3ff',s:'#c9a7ff',h:'#8cff7a'};
 const SIDES=[[1,2,3,4,5],[7,8,9,10,11],[13,14,15,16,17],[19,20,21,22,23]];
 const isLive=()=>{try{const L=window.__LIVE&&window.__LIVE();return !!(L&&L.started&&!L.done)}catch(e){return false}};
 const off=()=>!!window.__tutM;
 const say=(i,t,c)=>{try{lab(i,[[t,c]])}catch(e){}};
 const tst=(i,t,c)=>{try{toast(i,t,c,1)}catch(e){}};
 const R=x=>Math.max(1,Math.round(x));

 /* ---------- SP card ---------- */
 const SHORT={k:'attack ×2.5',v:'drain 10 HP',f:'burn a board side',i:'freeze · next hit ×2',s:'dodge 2 attacks',h:'5 quick hits'};
 const BUB={k:'Mighty hit · ×2.5 damage',v:'Steal 10 HP from the enemy',f:'Burn a side + meteor',i:'Freeze · next hit ×2',s:'Dodge 2 attacks, hit back',h:'5 quick hits in a row'};
 window.__spInfo=h=>SPN[h]?{n:SPN[h][0],e:SPN[h][1],d:SPN[h][2],s:SHORT[h],b:BUB[h],c:COL[h]}:null;
 function mk(h){const d=SPN[h];if(!d)return null;return{id:'sp_'+h,n:d[0],h:SHORT[h],a:d[1],cost:0,sp:1,spx:1,hh:h,fx:i=>FX[h](i)}}
 window.__spCard=id=>mk(String(id).slice(3));
 const isX=c=>!!(c&&c.spx);
 /* pull SP cards out of both hands while fn runs, then give them back (at the end of their owner's hand) */
 function guard(fn,self,args){const keep=[];try{for(let k=0;k<2;k++){const p=P&&P[k];if(!p||!p.hand)continue;for(let j=p.hand.length-1;j>=0;j--)if(isX(p.hand[j]))keep.push([k,p.hand.splice(j,1)[0]])}}catch(e){}
  try{return fn.apply(self,args)}finally{keep.forEach(([k,c])=>{const p=P&&P[k];if(!p)return;if(!Array.isArray(p.hand))p.hand=[];
   for(let q=0;q<2;q++){const o=P[q];if(o&&o.hand){const j=o.hand.indexOf(c);if(j>=0)o.hand.splice(j,1)}if(o&&o.disc){const j=o.disc.indexOf(c);if(j>=0)o.disc.splice(j,1)}}
   if(!p.spd)p.hand.push(c)})}}

 /* ---------- filling the bar ---------- */
 function mult(i){try{const a=P[i],b=P[1-i],d=a.hp/a.max-b.hp/b.max;return d<-.25?2:d<-.08?1.5:1}catch(e){return 1}}
 function gain(i,n){try{if(off()||over||!P||!P[i]||n<=0)return;const p=P[i];if(p.spg||p.spd||!SPN[p.h])return;
  p.spm=Math.min(MAX,(p.spm||0)+n*mult(i));
  if(p.spm>=MAX){p.spg=1;const c=mk(p.h);p.hand.push(c);log('⚡ '+p.name+'’s SP is ready!');tst(i,i?'Enemy SP ready!':'⚡ SP ready! Check your hand','#ffd166')}}catch(e){}}
 window.__spGain=gain;

 const _mv=move;move=function(i,steps){try{if(P&&P[i]&&steps>0&&!window.__spNoFill){const p=P[i],from=p.pos;gain(i,steps);const db=(p.base-from+24)%24;if(db>0&&db<=steps)gain(i,5);rowCheck(i,from,steps)}}catch(e){}return _mv.apply(this,arguments)};
 const _hu=hurt;hurt=function(i,d,s){const p=P&&P[i],h0=p?p.hp:0;const r=_hu.apply(this,arguments);try{if(p&&p.hp<h0)gain(i,3*(h0-p.hp))}catch(e){}return r};

 /* ---------- attacks: veil, prism, bats, fill ---------- */
 const _at=attack;attack=function(i,o){const a=P&&P[i],v=P&&P[o];if(!a||!v)return _at.apply(this,arguments);
  if(v.phan>0&&!over){v.phan--;log('👻 '+v.name+' phases through the attack!');say(o,'DODGE!','#c9a7ff');try{fl(o,'DODGE!','#c9a7ff')}catch(e){}
   const d=Math.max(1,Math.ceil(v.ap/2));setTimeout(gt0(()=>{if(!over){hurt(i,d,'reflect');log('👻 The veil strikes back at '+a.name+'!');render()}}),350);if(!v.phan)v.phanT=0;render();return}
  const hp0=v.hp,ap=a.ap;let pr=0;if(v.prism>0){pr=1;v.prism=0;v.prismT=0;a.ap=ap*2;log('💎 The ice prism shatters! Double damage!');say(o,'SHATTER!','#7fe3ff');shatterFx(o)}
  let r;try{r=guard(_at,this,arguments)}finally{if(pr)a.ap=ap}
  try{const dealt=Math.max(0,hp0-v.hp);if(dealt){gain(i,2*dealt);if(a.bats>0&&!over){a.bats--;heal(i,dealt);log('🦇 The bats feed '+a.name+' +'+dealt)}}}catch(e){}
  return r};
 const gt0=f=>{const g=gid;return()=>{if(g===gid)f()}};

 /* ---------- effects ---------- */
 const hit=(i,o,k)=>{const a=P[i],ap=a.ap;a.ap=k(ap);try{attack(i,o)}finally{a.ap=ap}};
 /* the SP effect starts when the full-screen splash has ended (SPD ms); the turn waits meanwhile */
 const SPD=2900;let run=0;window.__spRun=()=>run;
 const idle=(cb,max)=>{const g=gid,t0=Date.now();const f=()=>{if(g!==gid||over){run=0;return}let b=false;try{b=!!(window.__stageBusy&&__stageBusy())}catch(e){}if(b&&Date.now()-t0<(max||4000)){setTimeout(f,120);return}cb()};setTimeout(f,60)};
 function seq(i,body){const g=gid;run=1;if(i===0)busy=1;render();
  setTimeout(()=>{if(g!==gid||over){run=0;return}try{body(()=>{run=0;if(g!==gid||over)return;if(cur===i&&i===0){busy=0}render()})}catch(e){run=0;if(i===0)busy=0;render()}},SPD)}
 const FX={
  k:i=>{const o=1-i;P[i].spd=1;seq(i,done=>{log('⚔️ '+P[i].name+' unleashes Royal Strike!');hit(i,o,ap=>R(ap*2.5));render();idle(done,6000)})},
  v:i=>{const o=1-i;P[i].spd=1;seq(i,done=>{log('🩸 '+P[i].name+' absorbs the enemy’s blood!');say(i,'Absorb Blood!','#ff4d6d');let n=0;
   for(let j=0;j<12;j++)setTimeout(()=>bloodFx(o,i,()=>{if(++n===12){const h0=P[o].hp;if(!over)hurt(o,10,'attack');const got=Math.max(0,h0-P[o].hp);if(got&&!over){heal(i,got);log('🩸 '+P[i].name+' drains '+got+' HP')}render();idle(done,2500)}}),j*70)})},
  i:i=>{const o=1-i,v=P[o];P[i].spd=1;seq(i,done=>{v.skip=Math.max(v.skip||0,1);v.frz=1;v.prism=1;v.prismT=3;shatterPre(o);log('💎 '+v.name+' is sealed in an ice prism!');say(o,'Frozen!','#7fe3ff');done()})},
  s:i=>{const p=P[i];p.spd=1;seq(i,done=>{p.phan=2;p.phanT=4;log('👻 '+p.name+' fades into the Phantom Veil!');say(i,'Phantom Veil!','#c9a7ff');done()})},
  h:i=>{const o=1-i,p=P[i];p.spd=1;seq(i,done=>{log('🏹 '+p.name+' fires an Arrow Storm!');let n=0,left=5;
   const one=()=>{if(over||n>=5)return;n++;arrowFx(i,o,()=>{if(!over)quick(()=>hit(i,o,ap=>R(ap*.4)));render();if(--left<=0)idle(done,3000)});if(n<5)setTimeout(one,260)};try{window.atkFx&&atkFx(i,o,true,[])}catch(e){}setTimeout(one,250)})},
  f:i=>{P[i].spd=1;seq(i,done=>{const go=s=>fireGo(i,s,done);if(i===0&&!window.__spAuto)sidePick(go);else go(aiSide(i))})}};
 function sideOf(q){for(let s=0;s<4;s++)if(SIDES[s].includes(q))return s;return -1}
 function aiSide(i){const o=P[1-i];let s=sideOf(o.pos);if(s<0)s=sideOf((o.pos+1)%24);return s<0?0:s}
 function fireGo(i,s,done){if(over||!P){done&&done();return}const p=P[i],o=P[1-i];p.srw=(SIDES[s][0]-p.base+24)%24;p.srt=0;
  log('☄️ '+p.name+' calls down a meteor!');const mid=SIDES[s][2];
  meteorFx(mid,()=>{if(over){done&&done();return}p.srt=3;log('🔥 A whole side of the board bursts into flames!');say(i,'Meteor Row!','#ff7a2a');
   if(rowTiles(i).includes(o.pos)){hit(i,1-i,ap=>ap*2);log('☄️ The meteor crashes into '+o.name+'!')}render();idle(()=>done&&done(),4000)});render()}
 function rowTiles(k){const p=P&&P[k];if(!p||p.srw==null||!(p.srt>0))return[];const a=(p.base+p.srw)%24;return[0,1,2,3,4].map(d=>(a+d)%24)}
 window.__spRow=rowTiles;
 function rowCheck(i,from,steps){const path=[];for(let s=1;s<=steps;s++)path.push((from+s)%24);
  const hitR=[0,1].some(k=>{const t=rowTiles(k);return t.length&&path.some(q=>t.includes(q))});if(!hitR)return;
  const g=gid,t0=Date.now();const f=()=>{if(g!==gid||over)return;let ok=true;try{ok=window.__arr?__arr(i):true}catch(e){}if(!ok&&Date.now()-t0<7000){setTimeout(f,150);return}
   hurt(i,3,'burn');tst(i,'🔥 Burning row! -3 HP','#ff7a2a');log('🔥 '+P[i].name+' runs through the burning row');render()};setTimeout(f,300)}

 /* turn counters */
 const _nx=next;next=function(){const c0=cur,r0=typeof round!=='undefined'?round:0,x0=P&&P[cur]&&P[cur].xturn;const r=_nx.apply(this,arguments);try{const adv=cur!==c0||(typeof round!=='undefined'&&round!==r0)||(x0&&P[c0]&&!P[c0].xturn);if(P&&!over&&adv){const p=P[cur];
   if(p.phanT>0&&--p.phanT<=0){p.phan=0;p.phanT=0}
   if(p.prismT>0&&--p.prismT<=0){p.prism=0}
   if(p.srt>0&&--p.srt<=0){p.srw=null;p.srt=0}
  }}catch(e){}return r};

 /* ---------- play / draw / AI / shop ---------- */
 const _pl=play;play=function(i,ci){const p=P&&P[i],c=p&&p.hand[ci];
  if(isX(c)){if(p.spd){p.hand.splice(ci,1);render();return}const r=_pl.apply(this,arguments);try{[0,1].forEach(k=>{if(P[k]&&P[k].disc)P[k].disc=P[k].disc.filter(x=>!isX(x))})}catch(e){}return r}
  if(c&&c.sp)return guard(_pl,this,arguments);return _pl.apply(this,arguments)};
 const _dr=draw;draw=function(i){const p=P&&P[i];if(!p||!p.hand||!p.hand.some(isX))return _dr.apply(this,arguments);
  const x=p.hand.filter(isX);p.hand=p.hand.filter(c=>!isX(c));try{return _dr.apply(this,arguments)}finally{p.hand=p.hand.concat(x)}};
 const _ai=ai;ai=function(){if(run){const g=gid;setTimeout(()=>{if(g===gid&&!over&&cur===1)ai()},300);return}try{const p=P[1];const j=p.hand.findIndex(isX);
   if(j>=0&&!p.spu&&!p.jail&&!p.skip&&!over&&!isLive()){const low=p.hp<=p.max*.5;if(p.h==='v'||p.h==='s'?low:true){play(1,j);return}}
   if(j>=0){const x=p.hand.filter(isX);p.hand=p.hand.filter(c=>!isX(c));try{return _ai.apply(this,arguments)}finally{const q=P[1];if(q&&!q.spd)x.forEach(c=>{if(!q.hand.includes(c))q.hand.push(c)})}}}catch(e){}
  return _ai.apply(this,arguments)};
 if(typeof sc==='function'){const _sc=sc;sc=function(j){try{if(isX(P[0].hand[j])){tst(0,'The SP card can’t be sold','#ffd166');return}}catch(e){}return _sc.apply(this,arguments)}}
 if(typeof sy==='function'){const _sy=sy;sy=function(){try{if(FT&&isX(P[0].hand[FT.sell])){FT.sell=null;return}}catch(e){}return _sy.apply(this,arguments)}}
 ['fshow','bs'].forEach(n=>{try{const f=window[n];if(typeof f!=='function')return;const g=function(){const p=P&&P[0];if(!p||!p.hand||!p.hand.some(isX))return f.apply(this,arguments);
   const x=p.hand.filter(isX);p.hand=p.hand.filter(c=>!isX(c));try{return f.apply(this,arguments)}finally{p.hand=p.hand.concat(x)}};
   if(n==='fshow')fshow=g;else bs=g}catch(e){}});

 /* every special card (also when cast by other means) keeps its hands off SP cards */
 CAT.forEach(c=>{if(c.__spg||typeof c.fx!=='function')return;const f=c.fx;c.fx=function(){return guard(f,this,arguments)};c.__spg=1});

 /* ---------- frozen cards (Ice Mage skill): stay in hand under ice, can't be played on the owner's next turn ---------- */
 window.__frzCard=k=>{try{const p=P[k];const ix=p.hand.map((c,j)=>j).filter(j=>{const c=p.hand[j];return c&&!isX(c)&&!c.fzt});if(!ix.length)return false;
   const j=ix[Math.floor(Math.random()*ix.length)];p.hand[j]=Object.assign({},p.hand[j],{fzt:2});return true}catch(e){return false}};
 const isF=c=>!!(c&&c.fzt>0);
 {const _p2=play;play=function(i,ci){const p=P&&P[i],c=p&&p.hand[ci];if(isF(c)){if(i===0){tst(0,'❄️ '+tr('This card is frozen'),'#9fe3ff');render();return}
   const j=p.hand.findIndex(x=>!isF(x)&&!x.sp);if(j>=0)return play(1,j);try{end()}catch(e){}return}return _p2.apply(this,arguments)}}
 {const _a2=ai;ai=function(){const p=P&&P[1];if(!p||!p.hand||!p.hand.some(isF))return _a2.apply(this,arguments);const x=p.hand.filter(isF);p.hand=p.hand.filter(c=>!isF(c));
   try{return _a2.apply(this,arguments)}finally{const q=P[1];if(q)x.forEach(c=>{if(!q.hand.includes(c))q.hand.push(c)})}}}
 {const _n2=next;next=function(){const c0=cur,r0=typeof round!=='undefined'?round:0;const r=_n2.apply(this,arguments);try{if(P&&!over&&(cur!==c0||round!==r0)){const p=P[cur];
   p.hand.forEach(c=>{if(c&&c.fzt>0)c.fzt--;if(c&&c.fzt<=0)delete c.fzt});
   if(!p.hand.some(c=>!c.sp&&!isF(c))){let d=0;while(d++<3&&p.hand.length<6&&!p.hand.some(c=>!c.sp&&!isF(c)))draw(cur);if(!p.hand.some(c=>!c.sp&&!isF(c)))p.hand.forEach(c=>{delete c.fzt})}render()}}catch(e){}return r}}

 /* 12 Dec (Pix): Ice base freezes enemy cards — pass: 1 (2 from Lv 3), land: 2 (3 at Lv 5) */
 try{BN.ice=L=>({p:L>=3?2:1,l:L>=5?3:2});BASES.ice.d='Pass: freeze 1 foe card · Land: freeze 2 foe cards'}catch(e){}
 if(typeof bdesc==='function'){const _bd=bdesc;bdesc=function(b,L){if(b==='ice'){const v=BN.ice(L);return 'Pass: freeze '+v.p+' foe card'+(v.p>1?'s':'')+' · Land: freeze '+v.l+' foe cards'}return _bd.apply(this,arguments)}}
 {const _bf=bfx;bfx=function(i,land){const p=P&&P[i];if(!p||p.bt!=='ice')return _bf.apply(this,arguments);
  const v=BN.ice(i===0&&typeof BL==='function'?BL('ice'):1),n=land?v.l:v.p;let c=0;for(let k=0;k<n;k++)if(window.__frzCard(1-i))c++;
  if(c)lab(1-i,[[c+(c===1?' card':' cards')+' frozen','#9fe3ff']]);toast(i,'Ice base: '+c+' foe card'+(c===1?'':'s')+' frozen','#9fe3ff');render()}}

 /* ---------- card look ---------- */
 const a0=window.__art;window.__art=function(c){if(isX(c)){const h=c.hh||String(c.id).slice(3);const u=(window.__POR&&__POR[h])||'';
  return '<span class="cimg spxa" style="--sc:'+(COL[h]||'#ffd166')+'">'+(u?'<img alt="" src="'+u+'">':'<i>'+c.a+'</i>')+'<em>SP</em></span>'}return a0?a0(c):null};

 /* ---------- HUD bar + card frame ---------- */
 function stat(p){if(p.bats>0)return '🦇 ×'+p.bats;if(p.phan>0)return '👻 ×'+p.phan;
  const k=P.indexOf(p);if(rowTiles(k).length)return '☄️🔥 ×'+p.srt;if(p.spd)return tr('SP used');if(p.spg)return '⚡ '+tr('SP READY');return 'SP '+Math.floor(100*(p.spm||0)/MAX)+'%'}
 function tr(t){try{return window.__trAR&&document.documentElement.lang==='ar'?__trAR(t):t}catch(e){return t}}
 const _rd=render;render=function(){const r=_rd.apply(this,arguments);try{if(!P||off())return r;
  document.querySelectorAll('#hud .hc').forEach((el,k)=>{const p=P[k];if(!p)return;let b=el.querySelector('.spb');const bar=el.querySelector('.bar');if(!bar)return;
   if(!b){b=document.createElement('div');b.className='spb';b.innerHTML='<i></i><span></span>';bar.after(b)}
   const f=p.spd?0:Math.min(1,(p.spm||0)/MAX);b.firstChild.style.width=(p.spg&&!p.spd?100:100*f)+'%';b.lastChild.textContent=stat(p);
   b.classList.toggle('rd',!!(p.spg&&!p.spd));b.classList.toggle('us',!!p.spd&&!(p.bats>0||p.phan>0||rowTiles(k).length))});
  const me=P[0];[...(document.getElementById('hand')||{children:[]}).children].forEach((e,j)=>{const c=me.hand[j];if(e.classList){e.classList.toggle('spx',isX(c));e.classList.toggle('frz',isF(c));if(isF(c))e.disabled=true}})}catch(e){}return r};

 /* ---------- splash (shown on both phones: watches spd) ---------- */
 /* 12 Dec (Pix): jail wipes buffs and debuffs, so it also removes the ice prism and the Phantom Veil */
 setInterval(()=>{try{if(!P||over)return;for(let k=0;k<2;k++){const p=P[k];if(p&&p.jail>0&&(p.prism>0||p.phan>0)){p.prism=0;p.prismT=0;p.phan=0;p.phanT=0;render()}}}catch(e){}},150);
 const seen=[0,0];let sg=null;
 setInterval(()=>{try{if(!P||typeof gid==='undefined')return;if(sg!==gid){sg=gid;seen[0]=P[0]&&P[0].spd?1:0;seen[1]=P[1]&&P[1].spd?1:0;return}
  for(let k=0;k<2;k++)if(P[k]&&P[k].spd&&!seen[k]){seen[k]=1;splash(k)}}catch(e){}},150);
 function splash(k){try{const p=P[k],h=p.h,d=SPN[h];if(!d)return;let sk=p.skn;if(sk==null&&k===0)try{sk=(SV.skin||{})[h]}catch(e){}const im=(window.__SKI&&(__SKI['b'+(sk||0)+h]||__SKI['b0'+h]))||(window.__POR&&__POR[h])||'';
  const el=document.createElement('div');el.className='spsp '+(k?'en':'me');el.style.setProperty('--sc',COL[h]);
  el.innerHTML='<div class="sl"></div><div class="fl2"></div>'+(im?'<img alt="" src="'+im+'">':'')+'<div class="tx"><small>'+(k?tr('ENEMY SP'):tr('SP ATTACK'))+'</small><b>'+tr(d[0])+'</b><span>'+d[1]+'</span></div>';
  /* 12 Dec (Pix): his SP art (portrait / landscape picture), when it has loaded */
  const A=artFor(h);if(A&&A.complete&&A.naturalWidth){el.classList.add('art');el.innerHTML='<div class="sl"></div><div class="fl2"></div><img class="spa" alt="" src="'+A.src+'">'+(k?'<div class="ens">'+tr('ENEMY')+'</div>':'')}
  document.body.appendChild(el);setTimeout(()=>el.classList.add('out'),2500);setTimeout(()=>el.remove(),3000);
  }catch(e){}}
 const ART={};const land=()=>innerWidth>innerHeight;
 function artFor(h){const k=(land()?'L_':'P_')+h;let im=ART[k];
  /* 16 Dec (Pix: Huntress SP showed the old hero-picture splash): a picture that failed to load was kept failed forever — now it is
     loaded again (new address) until it works */
  if(im&&im.__bad&&Date.now()-im.__bad>2500){im=null}
  if(!im){const n=(ART['n'+k]=(ART['n'+k]||0)+1);im=new Image();im.decoding='async';im.onerror=()=>{im.__bad=Date.now()};im.src='m/sp_'+k+'.webp?v=1'+(n>1?'&r='+n:'');ART[k]=im}return im}
 setInterval(()=>{try{if(P&&P[0]&&P[1]&&typeof gid!=='undefined'&&!over){artFor(P[0].h);artFor(P[1].h)}}catch(e){}},1500);
 /* also fetch both pictures for every hero early (menu), so the first SP of a match never misses its art */
 setTimeout(()=>{try{['k','v','s','f','i','h'].forEach(h=>{artFor(h)})}catch(e){}},8000);

 /* bats on screen */
 function batFx(){const n=22;for(let j=0;j<n;j++){const b=document.createElement('i');b.className='spbat';b.textContent='🦇';
  b.style.cssText='top:'+(10+Math.random()*70)+'vh;font-size:'+(18+Math.random()*26)+'px;animation-delay:'+(Math.random()*.7)+'s;animation-duration:'+(1.1+Math.random()*.8)+'s';
  document.body.appendChild(b);setTimeout(()=>b.remove(),2800)}}

 /* ---------- 3D: prism crystal, veil aura, burning row, meteor ---------- */
 const G=window.__3,V=G.V;
 const glow=c=>new V.MeshBasicMaterial({color:c,transparent:true,opacity:.5,depthWrite:false,fog:false});
 const pris=[null,null],aura=[null,null],hb=[null,null],FL={};let meteors=[];window.__spDbg={pris,aura,FL,hb};
 /* 12 Dec (Pix): the prism wraps the whole hero model (any skin): measured from the model's meshes */
 const _bx=new V.Box3(),_tb=new V.Box3();
 function fitPrism(k,g){try{const H=G.H[k];if(!H)return;_bx.makeEmpty();H.updateMatrixWorld(true);
   H.traverse(o=>{if(!(o.isMesh||o.isSkinnedMesh)||!o.visible||o.isSprite||o.userData.spfx)return;let vis=true,p=o;while(p){if(p.visible===false){vis=false;break}if(p===H)break;p=p.parent}if(!vis||!o.geometry)return;
    if(!o.geometry.boundingBox)o.geometry.computeBoundingBox();_tb.copy(o.geometry.boundingBox).applyMatrix4(o.matrixWorld);_bx.union(_tb)});
   if(_bx.isEmpty())return;const sz=new V.Vector3(),c=new V.Vector3();_bx.getSize(sz);_bx.getCenter(c);if(sz.y<.2||sz.y>20)return;
   const h=sz.y*1.18,w=Math.max(sz.x,sz.z)*1.15;g.scale.set(w/2,h/2,w/2);g.userData.box={cx:c.x,cy:c.y,cz:c.z}}catch(e){}}
 function heroPos(k){const v=new V.Vector3();try{G.H[k].getWorldPosition(v)}catch(e){}return v}
 function shatterFx(k){try{G.burst&&G.burst(k,'#bff4ff',30)}catch(e){}}
 function shatterPre(k){try{G.burst&&G.burst(k,'#7fe3ff',20)}catch(e){}}
 function meteorFx(q,cb){try{const tgt=new V.Vector3();G.tiles[q].g.getWorldPosition(tgt);tgt.y+=.7;
  const g=new V.Group();const core=new V.Mesh(new V.SphereGeometry(.55,18,14),new V.MeshBasicMaterial({color:0xfff0b0,fog:false}));
  const rock=new V.Mesh(new V.IcosahedronGeometry(.62,1),new V.MeshBasicMaterial({color:0x5a2a10,fog:false,transparent:true,opacity:.55}));
  g.add(core,rock);for(let j=0;j<10;j++){const sp=new V.Sprite(new V.SpriteMaterial({map:flameTex(),color:j%2?0xffb02a:0xff5a1a,transparent:true,depthWrite:false,fog:false}));sp.userData.k=j;g.add(sp)}
  g.position.set(tgt.x+4,tgt.y+16,tgt.z-4);G.S.add(g);meteors.push({g,tgt,t:0,cb,q})}catch(e){cb&&setTimeout(cb,700)}}
 let FT0=null;function flameTex(){if(FT0)return FT0;const c=document.createElement('canvas');c.width=64;c.height=128;const x=c.getContext('2d');
  const gr=x.createRadialGradient(32,92,2,32,80,44);gr.addColorStop(0,'rgba(255,255,220,1)');gr.addColorStop(.25,'rgba(255,220,80,.95)');gr.addColorStop(.55,'rgba(255,110,20,.75)');gr.addColorStop(1,'rgba(200,30,0,0)');
  x.fillStyle=gr;x.beginPath();x.moveTo(32,4);x.bezierCurveTo(44,40,62,70,56,100);x.bezierCurveTo(50,124,14,124,8,100);x.bezierCurveTo(2,70,20,40,32,4);x.fill();FT0=new V.CanvasTexture(c);return FT0}
 window.__flameTex=()=>flameTex();
 (function loop(){try{const t=performance.now()/1000;
  for(let k=0;k<2;k++){const p=P&&P[k];
   const wp=!!(p&&p.prism>0&&!over),wa=!!(p&&p.phan>0&&!over);
   if(wp&&!pris[k]){const g=new V.Group();const mat=new V.MeshPhongMaterial({color:0x9feaff,transparent:true,opacity:.4,shininess:120,emissive:0x1a6a8a,depthWrite:false,fog:false,side:V.DoubleSide}),lm=new V.LineBasicMaterial({color:0xe8fbff,transparent:true,opacity:.9});
    const add=(geo,y,flip)=>{const m=new V.Mesh(geo,mat);m.position.y=y;if(flip)m.rotation.x=Math.PI;const e=new V.LineSegments(new V.EdgesGeometry(geo),lm);e.position.y=y;if(flip)e.rotation.x=Math.PI;m.userData.spfx=1;g.add(m,e)};
    add(new V.CylinderGeometry(1,1,2,6,1,true),0);add(new V.ConeGeometry(1,.55,6,1,true),1.275);add(new V.ConeGeometry(1,.55,6,1,true),-1.275,1);
    g.scale.set(.6,1.1,.6);G.S.add(g);pris[k]=g}
   if(!wp&&pris[k]){G.S.remove(pris[k]);pris[k]=null}
   if(pris[k]){const g=pris[k];if(!g.userData.bt||t-g.userData.bt>.5){g.userData.bt=t;fitPrism(k,g)}const b=g.userData.box;if(b){g.position.set(b.cx,b.cy,b.cz)}else{const v=heroPos(k);g.position.set(v.x,v.y+1.15,v.z)}g.rotation.y=t*.4}
   if(wa&&!aura[k]){const g=new V.Group();const s=new V.Mesh(new V.SphereGeometry(1.05,20,14),glow(0x9a6cff));s.scale.set(1,1.4,1);s.position.y=1.1;const r=new V.Mesh(new V.TorusGeometry(.95,.07,6,40),glow(0xe6dcff));r.material.opacity=.85;r.rotation.x=Math.PI/2;r.position.y=.15;g.add(s,r);G.S.add(g);aura[k]={g,s,r}}
   if(!wa&&aura[k]){G.S.remove(aura[k].g);aura[k]=null}
   if(aura[k]){const v=heroPos(k);aura[k].g.position.set(v.x,v.y,v.z);aura[k].s.material.opacity=.32+.12*Math.sin(t*4);aura[k].r.scale.setScalar(1+.15*Math.sin(t*3));aura[k].g.rotation.y=t}}
  for(let k=0;k<2;k++){const p=P&&P[k],on=!!(p&&p.burn>0&&!over);if(on&&!hb[k]){const f=new V.Group();for(let j=0;j<9;j++){const sp=new V.Sprite(new V.SpriteMaterial({map:flameTex(),color:j%3?0xffc040:0xff6a1a,transparent:true,depthWrite:false,fog:false}));const a=j/9*6.28;sp.userData.f=[Math.cos(a)*.42,Math.sin(a)*.42,j*.37,1.5];sp.renderOrder=8;f.add(sp)}
    hb[k]=f}
   if(!on&&hb[k]){hb[k].parent&&hb[k].parent.remove(hb[k]);hb[k]=null}
   if(hb[k]){const H=G.H[k];if(H&&hb[k].parent!==H)H.add(hb[k]);if(H){const ws=new V.Vector3();H.getWorldScale(ws);hb[k].scale.set(1/ws.x,1/ws.y,1/ws.z);hb[k].position.set(0,.05/ws.y,0)}hb[k].children.forEach(c=>{const u=c.userData.f;if(!u)return;const a=(t*1.9+u[2])%1;c.position.set(u[0]*(1-a*.3),.3+a*.8,u[1]*(1-a*.3));const s=u[3]*(.7+.3*Math.sin(t*14+u[2]*5))*(1-a*.5);c.scale.set(s*.55,s,1);c.material.opacity=Math.min(.85,(1-a)*1.4)})}}
  const want=new Set();if(P&&!over){[0,1].forEach(k=>rowTiles(k).forEach(q=>want.add(q)));try{(window.__burn||[]).forEach(b=>{if(b&&b.gid===gid&&b.tiles)b.tiles.forEach(q=>want.add(q))})}catch(e){}}
  Object.keys(FL).forEach(q=>{if(!want.has(+q)){FL[q].parent&&FL[q].parent.remove(FL[q]);delete FL[q]}});
  want.forEach(q=>{let f=FL[q];const tl=G.tiles[q];if(!tl||!tl.g)return;if(!f){f=mkFire();f.position.y=.64;FL[q]=f}if(f.parent!==tl.g)tl.g.add(f);animFire(f,t+q*.13)});
  meteors=meteors.filter(m=>{if(!m.t0)m.t0=performance.now();m.t=(performance.now()-m.t0)/1000;const k=Math.min(1,m.t/.8),e=k*k;m.g.position.set(m.tgt.x+4*(1-e),m.tgt.y+16*(1-e),m.tgt.z-4*(1-e));m.g.rotation.x+=.2;
   m.g.children.forEach(c=>{if(c.userData.k==null)return;const j=c.userData.k,a=(t*9+j*.7)%1;c.position.set(.55*a*(j%3-1)*.6,.45+a*2.6,-.55*a*((j+1)%3-1)*.6);const sc=(1.5-a)*1.1;c.scale.set(sc,sc*1.6,1);c.material.opacity=1-a});
   if(k>=1){G.S.remove(m.g);try{boom(m.tgt);window.__eqShake&&__eqShake()}catch(e){}try{m.cb&&m.cb()}catch(e){}return false}return true});
 }catch(e){window.__spErr=e.message+' '+e.stack.slice(0,200)}requestAnimationFrame(loop)})();

 /* an attack without the hero's lunge animation: only the damage numbers pop */
 function quick(f){const A=window.atkFx;window.atkFx=(i,o,h,lb)=>{try{(lb||[]).forEach(l=>G.popAt(l[0],l[1],l[2]));if(h)G.burst(o,'#8cff7a',10)}catch(e){}};try{f()}finally{window.atkFx=A}}
 const arrows=[];
 function arrowFx(i,o,cb){try{const a=heroPos(i),b=heroPos(o);a.y+=1.2;b.y+=1;const g=new V.Group();
   const sh=new V.Mesh(new V.CylinderGeometry(.03,.03,1,6),new V.MeshBasicMaterial({color:0xfff2c0,fog:false}));sh.rotation.x=Math.PI/2;g.add(sh);
   const hd=new V.Mesh(new V.ConeGeometry(.09,.25,6),new V.MeshBasicMaterial({color:0xd8ffd0,fog:false}));hd.rotation.x=Math.PI/2;hd.position.z=.6;g.add(hd);
   const tr=new V.Sprite(new V.SpriteMaterial({map:flameTex(),color:0x8cff7a,transparent:true,opacity:.8,depthWrite:false,fog:false}));tr.scale.set(.35,.9,1);tr.position.z=-.5;g.add(tr);
   g.position.copy(a);G.S.add(g);const A={g,a,b,t0:performance.now()};A.cb=()=>{if(A.x)return;A.x=1;cb()};arrows.push(A);setTimeout(()=>{if(!A.x){G.S.remove(g);const j=arrows.indexOf(A);if(j>=0)arrows.splice(j,1);A.cb()}},1500)}catch(e){setTimeout(cb,350)}}
 (function al(){try{for(let j=arrows.length-1;j>=0;j--){const A=arrows[j],k=Math.min(1,(performance.now()-A.t0)/(A.blood?650:380));const p=A.a.clone().lerp(A.b,k);p.y+=Math.sin(k*Math.PI)*(A.h||1.1);if(!A.blood)A.g.lookAt(p.x+(A.b.x-A.a.x),p.y+Math.cos(k*Math.PI)*1.1*.6,p.z+(A.b.z-A.a.z));A.g.position.copy(p);
   if(k>=1){G.S.remove(A.g);arrows.splice(j,1);try{A.cb()}catch(e){}}}}catch(e){}requestAnimationFrame(al)})();
 /* blood orbs flying from the enemy to the vampire */
 function bloodFx(o,i,cb){try{const a=heroPos(o),b=heroPos(i);a.y+=1+Math.random()*.6;b.y+=1.2;a.x+=(Math.random()-.5)*.6;a.z+=(Math.random()-.5)*.6;
   const sp=new V.Sprite(new V.SpriteMaterial({map:flameTex(),color:0xd0102a,transparent:true,depthWrite:false,fog:false}));sp.scale.set(.32,.32,1);sp.position.copy(a);G.S.add(sp);
   const A={g:sp,a,b,t0:performance.now(),blood:1,h:.6+Math.random()*1.2};A.cb=()=>{if(A.x)return;A.x=1;cb()};arrows.push(A);setTimeout(()=>{if(!A.x){G.S.remove(sp);const j=arrows.indexOf(A);if(j>=0)arrows.splice(j,1);A.cb()}},1800)}catch(e){setTimeout(cb,500)}}
 function boom(p){try{for(let j=0;j<26;j++){const sp=new V.Sprite(new V.SpriteMaterial({map:flameTex(),color:[0xfff0a0,0xffb02a,0xff5a1a][j%3],transparent:true,depthWrite:false,fog:false}));
   sp.position.copy(p);const a=Math.random()*6.28,v=new V.Vector3(Math.cos(a)*(1+Math.random()*2.5),1.5+Math.random()*3,Math.sin(a)*(1+Math.random()*2.5));G.S.add(sp);booms.push({sp,v,l:0})}}catch(e){}}
 const booms=[];(function bl(){try{for(let j=booms.length-1;j>=0;j--){const b=booms[j];const dt=Math.min(.05,(performance.now()-(b.lt||performance.now()))/1000)||1/60;b.lt=performance.now();b.l+=dt;b.sp.position.addScaledVector(b.v,dt);b.v.y-=4*dt;const s=.9+b.l*1.5;b.sp.scale.set(s,s*1.4,1);b.sp.material.opacity=Math.max(0,1-b.l/.8);if(b.l>.8){G.S.remove(b.sp);booms.splice(j,1)}}}catch(e){}requestAnimationFrame(bl)})();
 function mkFire(){const f=new V.Group();const disc=new V.Mesh(new V.RingGeometry(.46,.68,32),new V.MeshBasicMaterial({color:0xff4a0a,transparent:true,opacity:.35,depthWrite:false,fog:false}));disc.rotation.x=-Math.PI/2;disc.position.y=.02;f.add(disc);f.userData.d=disc;
  for(let j=0;j<10;j++){const sp=new V.Sprite(new V.SpriteMaterial({map:flameTex(),color:j%3?0xffc040:0xff6a1a,transparent:true,depthWrite:false,fog:false}));const a=j/10*6.28,r=.56;sp.userData.f=[Math.cos(a)*r,Math.sin(a)*r,j*.31,.8];sp.renderOrder=7;f.add(sp)}
  return f}
 function animFire(f,t){f.userData.d.material.opacity=.25+.12*Math.sin(t*9);f.children.forEach(c=>{const u=c.userData.f;if(!u)return;const a=(t*1.7+u[2])%1;
   c.position.set(u[0],.12+a*.45*u[3],u[1]);const s=u[3]*(.75+.25*Math.sin(t*13+u[2]*7))*(1-a*.5);c.scale.set(s*.55,s,1);c.material.opacity=Math.min(.8,(1-a)*1.3)})}
 /* ---------- fire side picker (tap a side of the board) ---------- */
 function sidePick(done){const cv=document.querySelector('#gl canvas')||document.querySelector('canvas');const bar=document.createElement('div');bar.className='spsel';
  bar.innerHTML='<b>☄️ '+tr('Pick a row to burn')+'</b>';document.body.appendChild(bar);
  const place=()=>{if(!bar.isConnected)return;try{const r=cv.getBoundingClientRect(),v=new V.Vector3(0,.8,0);v.project(G.cam);bar.style.left=((v.x+1)/2*r.width+r.left)+'px';bar.style.top=((1-v.y)/2*r.height+r.top)+'px'}catch(e){}requestAnimationFrame(place)};place();
  let prev=[];const clear=()=>{prev.forEach(m=>m.parent&&m.parent.remove(m));prev=[]};
  SIDES.forEach(S=>S.forEach(q=>{const tl=G.tiles[q];if(!tl)return;const m=new V.Mesh(new V.CircleGeometry(.62,28),new V.MeshBasicMaterial({color:0xffb040,transparent:true,opacity:.6,depthWrite:false,fog:false}));m.rotation.x=-Math.PI/2;m.position.y=.68;m.renderOrder=6;tl.g.add(m);prev.push(m)}));
  let t0=performance.now();(function pulse(){if(!prev.length)return;const o=.55+.25*Math.sin((performance.now()-t0)/180);prev.forEach(m=>m.material.opacity=o);requestAnimationFrame(pulse)})();
  const fin=s=>{cv&&cv.removeEventListener('pointerup',up,true);bar.remove();clear();done(s)};
  const up=e=>{try{const r=cv.getBoundingClientRect();let bi=-1,bd=1e9;const v=new V.Vector3();G.tiles.forEach((t,q)=>{t.g.getWorldPosition(v);const p=v.clone();p.y+=.55;p.project(G.cam);if(p.z>1)return;
    const sx=(p.x+1)/2*r.width+r.left,sy=(1-p.y)/2*r.height+r.top,d=Math.hypot(sx-e.clientX,sy-e.clientY);if(d<bd){bd=d;bi=q}});
   if(bi<0||bd>80)return;e.stopImmediatePropagation();const s=sideOf(bi);if(s<0)return;fin(s)}catch(x){}};
  cv&&cv.addEventListener('pointerup',up,true);
  const g=gid;(function chk(){if(!document.body.contains(bar))return;if(g!==gid||over){cv&&cv.removeEventListener('pointerup',up,true);bar.remove();clear();return}if(cur!==0){fin(aiSide(0));return}setTimeout(chk,400)})()}

 /* ---------- Play page: Customize under the hero window, SP info bubble in its place ---------- */
 function playFix(){try{const s=document.querySelector('.b4p:not(.bs) .b4s');if(!s)return;const st=s.querySelector(':scope>.b4st');
  if(st){const L=document.createElement('div');L.className='b4L';st.before(L);L.appendChild(st)}
  const L=s.querySelector('.b4L');if(!L)return;const cu=s.querySelector('.b4i .b4cu');if(cu)L.appendChild(cu);
  const on=document.querySelector('.b4p .b4c.on');const m=on&&/m3h\('(\w)'\)/.exec(on.getAttribute('onclick')||'');const h=m&&m[1];const I=h&&window.__spInfo(h);
  const i=s.querySelector('.b4i');let b=i&&i.querySelector('.b4sp');
  if(I&&i&&L.querySelector('.b4cu')){if(!b||b.dataset.h!==h){if(b)b.remove();b=document.createElement('div');b.className='b4sp';b.dataset.h=h;b.style.setProperty('--sc',I.c);
    b.innerHTML='<i>'+I.e+'</i><div><b><small>SP</small>'+tr(I.n)+'</b><span>'+tr(I.b)+'</span></div>';i.appendChild(b)}}
  else if(b)b.remove();
  if(st){const im=L.querySelector('.b4hero');if(im&&window.__b4fit){try{__b4fit(im)}catch(e){}setTimeout(()=>{try{__b4fit(im)}catch(e){}},60)}}}catch(e){}}
 setInterval(playFix,250);
 /* run the change before the browser paints the re-rendered panel (no flash of the old layout) */
 try{new MutationObserver(()=>{if(document.querySelector('.b4p:not(.bs) .b4s>.b4st')||document.querySelector('.b4p:not(.bs) .b4i .b4cu'))playFix()}).observe(document.body,{childList:true,subtree:true})}catch(e){}

 /* ---------- styles ---------- */
 const st=document.createElement('style');st.id='v5spcss';st.textContent=`
#hud .spb{position:relative;align-self:stretch;width:auto;box-sizing:border-box;height:11px;margin:2px 0 1px;border-radius:7px;background:#0007;box-shadow:inset 0 0 0 1px #ffd16655;overflow:hidden}
#hud .spb i{position:absolute;left:0;top:0;bottom:0;border-radius:7px;background:linear-gradient(90deg,#b26cff,#ffd166);transition:width .5s}
#hud .spb span{position:relative;display:block;font:800 8.5px/11px system-ui,sans-serif;color:#fff;text-align:center;text-shadow:0 1px 1px #000;letter-spacing:.3px;white-space:nowrap}
#hud .spb.rd{box-shadow:inset 0 0 0 1px #fff7cc,0 0 10px #ffd166;animation:spRd 1s ease-in-out infinite alternate}
#hud .spb.rd i{background:linear-gradient(90deg,#ffd166,#fff3b0,#ffd166)}
#hud .spb.rd span{color:#3a2006;text-shadow:none}
#hud .spb.us{opacity:.55}
@keyframes spRd{to{box-shadow:inset 0 0 0 1px #fff,0 0 18px #ffe08a}}
#hand .c.spx{filter:saturate(1.2) drop-shadow(0 0 5px #ffd166) drop-shadow(0 4px 0 #0007)!important;animation:spCard 1.3s ease-in-out infinite alternate}
#hand .c.spx::before{content:'';position:absolute;inset:0;background:inherit;filter:sepia(1) saturate(4.5) hue-rotate(-6deg) brightness(1.18);pointer-events:none}
#hand .c.spx small{color:#ffe9a0!important}
#hand .c.frz{filter:saturate(.6) hue-rotate(10deg)!important;opacity:1!important}
#hand .c.frz::after{content:'❄️';position:absolute;inset:4%;border-radius:10%;pointer-events:none;z-index:5;display:flex;align-items:flex-start;justify-content:flex-end;padding:4%;font-size:18px;
 background:linear-gradient(160deg,#e8fbff70,#9fe3ff30 35%,#5ab8e028 60%,#d8f6ff70),repeating-linear-gradient(120deg,#ffffff40 0 2px,transparent 2px 16px);
 box-shadow:inset 0 0 0 2px #e8fbff,inset 0 0 14px #fff,0 0 10px #9fe3ff;}
@keyframes spCard{to{filter:saturate(1.2) drop-shadow(0 0 12px #ffe08a) drop-shadow(0 4px 0 #0007)}}
.spxa{display:inline-flex!important;align-items:center;justify-content:center;aspect-ratio:1;border-radius:50%;position:relative;background:radial-gradient(circle,var(--sc),#5a3a08 72%);box-shadow:0 0 0 2px #ffd166,0 0 12px var(--sc);overflow:visible}
.spxa img{width:92%;height:92%;object-fit:cover;border-radius:50%}
.spxa i{font-style:normal;font-size:1.8em}
.spxa{transform:scale(.86)}
.spxa em{position:absolute;bottom:-2px;right:-8px;font:900 9px/1 system-ui,sans-serif;font-style:normal;color:#3a2006;background:linear-gradient(#fff3b0,#ffc63d);border:1px solid #7a4a08;border-radius:6px;padding:2px 4px}
.spsp{position:fixed;inset:0;z-index:9500;pointer-events:none;display:flex;align-items:center;justify-content:center;background:radial-gradient(circle,color-mix(in srgb,var(--sc) 45%,transparent),#000c 70%);animation:spIn .25s ease-out}
.spsp.out{opacity:0;transition:opacity .45s}
.spsp.art{background:radial-gradient(circle,color-mix(in srgb,var(--sc) 22%,#000b),#000c 75%)}
.spsp.art .sl,.spsp.art .fl2{display:none}
.spsp.art img.spa{position:absolute;top:50%;left:50%;width:min(94vw,600px);height:auto;max-height:86vh;object-fit:contain;transform:translate(-50%,-50%);filter:drop-shadow(0 0 24px var(--sc));animation:spArt 2.9s cubic-bezier(.2,.9,.25,1) forwards!important}
@media (orientation:landscape){.spsp.art img.spa{width:auto;height:min(58vh,400px);max-width:70vw}}
@keyframes spArt{0%{transform:translate(-50%,-50%) scale(1.5) rotate(-3deg);opacity:0}12%{transform:translate(-50%,-50%) scale(.96) rotate(1deg);opacity:1}20%{transform:translate(-50%,-50%) scale(1.02)}28%,100%{transform:translate(-50%,-50%) scale(1)}}
.spsp .ens{position:absolute;top:6vh;left:50%;transform:translateX(-50%);font:900 18px system-ui,sans-serif;letter-spacing:3px;color:#fff;background:#c8102e;border:2px solid #fff3;border-radius:10px;padding:3px 14px;box-shadow:0 0 14px #ff3a4a}
.spsp .sl{position:absolute;inset:-50%;background:repeating-conic-gradient(from 0deg,#fff2 0 3deg,transparent 3deg 12deg);animation:spSpin 2s linear infinite}
.spsp .fl2{position:absolute;inset:0;background:#fff;animation:spFlash .35s ease-out forwards}
.spsp img{position:absolute;top:9vh;height:min(50vh,390px);max-width:78vw;object-fit:contain;filter:drop-shadow(0 0 22px var(--sc)) drop-shadow(0 8px 10px #000a);animation:spHero 1.9s cubic-bezier(.2,.8,.2,1) forwards}
.spsp.en img{animation-name:spHeroE}
.spsp .tx{position:absolute;bottom:13vh;left:0;right:0;text-align:center;animation:spTx .5s .15s cubic-bezier(.3,1.6,.5,1) both}
.spsp .tx small{display:block;font:900 15px system-ui,sans-serif;letter-spacing:3px;color:#fff;text-shadow:0 2px 4px #000}
.spsp .tx b{display:block;font:900 min(13vw,64px)/1 system-ui,sans-serif;font-style:italic;color:#fff;-webkit-text-stroke:2px #3a2006;text-shadow:0 0 18px var(--sc),0 4px 0 #3a2006;letter-spacing:1px;transform:skewX(-8deg)}
.spsp .tx span{font-size:46px;display:block;margin-top:6px;filter:drop-shadow(0 0 10px var(--sc))}
@keyframes spIn{from{opacity:0}}
@keyframes spSpin{to{transform:rotate(360deg)}}
@keyframes spFlash{to{opacity:0}}
@keyframes spHero{0%{transform:translateX(-80vw) scale(.8)}25%{transform:translateX(0) scale(1.08)}100%{transform:translateX(4vw) scale(1.12)}}
@keyframes spHeroE{0%{transform:translateX(80vw) scale(.8) scaleX(-1)}25%{transform:translateX(0) scale(1.08) scaleX(-1)}100%{transform:translateX(-4vw) scale(1.12) scaleX(-1)}}
@keyframes spTx{from{transform:scale(2.6);opacity:0}}
.spbat{position:fixed;left:-60px;z-index:9400;pointer-events:none;font-style:normal;animation:spBat 1.4s linear forwards;filter:drop-shadow(0 0 6px #ff4d6d)}
@keyframes spBat{0%{transform:translate(0,0)}25%{transform:translate(30vw,-6vh)}50%{transform:translate(60vw,5vh)}75%{transform:translate(90vw,-4vh)}100%{transform:translate(120vw,2vh)}}
.spsel{position:fixed;left:50%;top:50%;transform:translate(-50%,-50%);z-index:8000;max-width:130px;background:linear-gradient(#3a1606e8,#1f0a02e8);border:2px solid #ffb02a;border-radius:14px;padding:6px 9px;color:#fff;text-align:center;box-shadow:0 0 16px #ff7a2a88;font-family:system-ui,sans-serif;pointer-events:none}
.spsel b{display:block;font-size:13px;line-height:1.2;font-weight:800}
.spsel small{display:block;font-size:11.5px;opacity:.85;margin:4px 0 8px}
.spsel div{display:flex;gap:8px;justify-content:center}
.spsel button{font:800 14px system-ui,sans-serif;border-radius:10px;padding:7px 14px;border:2px solid #7a4a08;color:#3a2006;background:linear-gradient(#fff3b0,#ffc63d)}
.spsel button.no{background:linear-gradient(#e6e0d0,#b8ad96)}
.spsel button:disabled{opacity:.45}
.b4 .b4L{flex:0 0 46%;min-width:0;display:flex;flex-direction:column;gap:4px}
.b4 .b4L .b4st{flex:1 1 0!important;width:100%!important;height:auto!important;min-height:96px}
.b4 .b4L .b4cu{margin:0}
.b4 .b4sp{display:flex;gap:6px;align-items:center;padding:3px 7px;border-radius:12px;background:linear-gradient(135deg,#3a2a08f0,#1c1404f0);border:1.5px solid #ffd166;box-shadow:0 0 8px color-mix(in srgb,var(--sc) 55%,transparent),inset 0 0 10px #ffd16633}
.b4 .b4sp>i{font-style:normal;font-size:22px;line-height:1;flex:none;filter:drop-shadow(0 0 5px var(--sc))}
.b4 .b4sp>div{min-width:0;display:flex;flex-direction:column}
.b4 .b4sp b small{font:900 8px/1 system-ui,sans-serif;color:#3a2006;background:linear-gradient(#fff3b0,#ffc63d);border-radius:5px;padding:2px 3px;margin-right:4px;vertical-align:2px;text-shadow:none}
.b4 .b4i:has(.b4sp){gap:4px}
.b4 .b4sp b{font-weight:400;font-size:13px;line-height:1.15;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;color:#fff6e0;text-shadow:0 1px 0 #000,1px 0 0 #000,-1px 0 0 #000}
.b4 .b4sp span{font:600 9.5px/1.15 system-ui,sans-serif;color:#e6dcc8;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
html.ls5 .b4p .b4s:has(.b4L){zoom:.91}
@media (orientation:landscape) and (max-height:500px){.b4 .b4L .b4st{min-height:60px}.b4 .b4sp{padding:3px 6px}.b4 .b4sp span{font-size:8.5px}.b4 .b4sp b{font-size:12px}}
@media (orientation:landscape) and (max-height:500px){.spsp img{top:4vh;height:54vh}.spsp .tx{bottom:5vh}.spsp .tx b{font-size:min(9vh,56px)}.spsp .tx span{font-size:30px;margin-top:2px}}
`;document.head.appendChild(st);

 /* ---------- Arabic ---------- */
 (function arw(){const D=window.__ARD;if(!D){setTimeout(arw,500);return}const add=(k,v)=>{if(!D[k])D[k]=v};
  [['Royal Strike','الضربة الملكية'],['a mighty attack ×2.5','هجوم جبّار ×#.#'],['Absorb Blood','امتصاص الدم'],['Absorb Blood!','امتصاص الدم!'],['drain 10 HP from the enemy and heal yourself by that much','امتص # صحة من الخصم واشفِ نفسك بنفس القدر'],['drain 10 HP','امتص # صحة'],['Steal 10 HP from the enemy','اسرق # صحة من الخصم'],['your next 3 hits heal you for all the damage','ضرباتك الـ# التالية تشفيك بكامل الضرر'],
   ['Meteor Row','صف النيازك'],['burn a whole side of the board for 3 turns + a meteor hits the foe there','احرق جانبًا كاملًا من اللوحة لـ# أدوار + نيزك يضرب الخصم هناك'],
   ['Shatter Prism','موشور التحطيم'],['freeze the foe in ice for 1 turn; the next hit on them does ×2','جمّد الخصم في الجليد لدور واحد؛ الضربة التالية عليه ×#'],
   ['Phantom Veil','الحجاب الشبحي'],['dodge the next 2 attacks (4 turns) and hit back for half your AP','تفادَ الهجومين التاليين (# أدوار) واضرب بنصف قوة هجومك'],
   ['Arrow Storm','عاصفة السهام'],['Mighty hit · ×2.5 damage','ضربة جبّارة · ضرر ×#.#'],['Next 3 hits heal you','الضربات الـ# التالية تشفيك'],['Burn a side + meteor','احرق جانبًا + نيزك'],['Freeze · next hit ×2','تجميد · الضربة التالية ×#'],['Dodge 2 attacks, hit back','تفادَ هجومين واضرب'],['5 quick hits in a row','# ضربات سريعة متتالية'],['attack ×2.5','هجوم ×#.#'],['next 3 hits heal you','الضربات الـ# التالية تشفيك'],['burn a board side','احرق جانبًا من اللوحة'],['freeze · next hit ×2','تجميد · الضربة التالية ×#'],['dodge 2 attacks','تفادَ هجومين'],['5 quick hits','# ضربات سريعة'],['5 quick hits in a row (40% AP each)','# ضربات سريعة متتالية (#% من قوة الهجوم لكل منها)'],
   ['heals left','شفاء متبقٍ'],['dodges','تفادي'],['row','الصف'],['SP used','استُخدمت SP'],['SP READY','SP جاهزة'],['ENEMY SP','SP الخصم'],['ENEMY','الخصم'],['SP ATTACK','هجوم SP'],
   ['Pick a row to burn','اختر صفًا لإحراقه'],['Pass: freeze # foe card · Land: freeze # foe cards','المرور: تجميد # بطاقة للخصم · الوقوف: تجميد # بطاقات للخصم'],['Pass: freeze # foe cards · Land: freeze # foe cards','المرور: تجميد # بطاقات للخصم · الوقوف: تجميد # بطاقات للخصم'],
   ['Pass: freeze # foe card','المرور: تجميد # بطاقة للخصم'],['Pass: freeze # foe cards','المرور: تجميد # بطاقات للخصم'],['Land: freeze # foe cards','الوقوف: تجميد # بطاقات للخصم'],
   ['<i>💚</i>Pass: freeze # foe card','<i>💚</i>المرور: تجميد # بطاقة للخصم'],['<i>💚</i>Pass: freeze # foe cards','<i>💚</i>المرور: تجميد # بطاقات للخصم'],['<i>💚</i>Land: freeze # foe cards','<i>💚</i>الوقوف: تجميد # بطاقات للخصم'],
   ['<b>Ice Lv #:</b> Pass: freeze # foe card · Land: freeze # foe cards','<b>الجليد مستوى #:</b> المرور: تجميد # بطاقة للخصم · الوقوف: تجميد # بطاقات للخصم'],['<b>Ice Lv #:</b> Pass: freeze # foe cards · Land: freeze # foe cards','<b>الجليد مستوى #:</b> المرور: تجميد # بطاقات للخصم · الوقوف: تجميد # بطاقات للخصم'],
   ['<b>❄️ Ice (Lv #)</b>: Pass: freeze # foe card · Land: freeze # foe cards','<b>❄️ الجليد (مستوى #)</b>: المرور: تجميد # بطاقة للخصم · الوقوف: تجميد # بطاقات للخصم'],['<b>❄️ Ice (Lv #)</b>: Pass: freeze # foe cards · Land: freeze # foe cards','<b>❄️ الجليد (مستوى #)</b>: المرور: تجميد # بطاقات للخصم · الوقوف: تجميد # بطاقات للخصم'],
   ['<b>❄️ Ice</b>: Pass: freeze # foe card · Land: freeze # foe cards','<b>❄️ الجليد</b>: المرور: تجميد # بطاقة للخصم · الوقوف: تجميد # بطاقات للخصم'],
   ['Ice base: # foe card frozen','قاعدة الجليد: تجميد # بطاقة للخصم'],['Ice base: # foe cards frozen','قاعدة الجليد: تجميد # بطاقات للخصم'],['# cards frozen','# بطاقات مجمَّدة'],['❄️ This card is frozen','❄️ هذه البطاقة مجمّدة'],['This card is frozen','هذه البطاقة مجمّدة'],['Corners don’t burn. Anyone crossing it takes 3 damage for 3 turns — you too!','الزوايا لا تحترق. كل من يعبره يتلقى # ضرر لمدة # أدوار — وأنت أيضًا!'],
   ['Auto','تلقائي'],['Burn it','أحرقه'],['Corners don’t burn — pick a side','الزوايا لا تحترق — اختر جانبًا'],['The SP card can’t be sold','لا يمكن بيع بطاقة SP'],
   ['SP ready!','SP جاهزة!'],['⚡ SP ready! Check your hand','⚡ SP جاهزة! تفقد يدك'],['Enemy SP ready!','SP الخصم جاهزة!'],['🔥 Burning row! -3 HP','🔥 صف مشتعل! -# صحة'],
   ['Bat Swarm!','سرب الخفافيش!'],['Frozen!','متجمّد!'],['Phantom Veil!','الحجاب الشبحي!'],['Meteor Row!','صف النيازك!'],['SHATTER!','تحطّم!'],['DODGE!','تفادٍ!']].forEach(([a,b])=>add(a.replace(/\d+/g,'#'),b))})();
}catch(e){console.warn('v5 sp',e)}})();
