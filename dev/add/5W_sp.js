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
  v:['Bat Swarm','🦇','your next 3 hits heal you for all the damage'],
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
 const SHORT={k:'attack ×2.5',v:'next 3 hits heal you',f:'burn a board side',i:'freeze · next hit ×2',s:'dodge 2 attacks',h:'5 quick hits'};
 const BUB={k:'Mighty hit · ×2.5 damage',v:'Next 3 hits heal you',f:'Burn a side + meteor',i:'Freeze · next hit ×2',s:'Dodge 2 attacks, hit back',h:'5 quick hits in a row'};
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
 const FX={
  k:i=>{const o=1-i;P[i].spd=1;try{window.atkFx&&atkFx(i,o,1)}catch(e){}hit(i,o,ap=>R(ap*2.5));log('⚔️ '+P[i].name+' unleashes Royal Strike!')},
  v:i=>{P[i].spd=1;P[i].bats=3;batFx();log('🦇 A bat swarm surrounds '+P[i].name+'!');say(i,'Bat Swarm!','#ff4d6d')},
  i:i=>{const o=1-i,v=P[o];P[i].spd=1;v.skip=Math.max(v.skip||0,1);v.frz=1;v.prism=1;v.prismT=3;log('💎 '+v.name+' is sealed in an ice prism!');say(o,'Frozen!','#7fe3ff')},
  s:i=>{const p=P[i];p.spd=1;p.phan=2;p.phanT=4;log('👻 '+p.name+' fades into the Phantom Veil!');say(i,'Phantom Veil!','#c9a7ff')},
  h:i=>{const o=1-i,p=P[i];p.spd=1;log('🏹 '+p.name+' fires an Arrow Storm!');let n=0;const g=gid;
   const one=()=>{if(g!==gid||over)return;n++;try{if(n===1&&window.atkFx)atkFx(i,o,1);else __3.burst&&__3.burst(o,'#8cff7a',12)}catch(e){}hit(i,o,ap=>R(ap*.4));render();if(n<5)setTimeout(one,420)};one()},
  f:i=>{P[i].spd=1;if(i===0&&!window.__spAuto){sidePick(s=>fireGo(0,s));return}fireGo(i,aiSide(i))}};
 function sideOf(q){for(let s=0;s<4;s++)if(SIDES[s].includes(q))return s;return -1}
 function aiSide(i){const o=P[1-i];let s=sideOf(o.pos);if(s<0)s=sideOf((o.pos+1)%24);return s<0?0:s}
 function fireGo(i,s){if(over||!P)return;const p=P[i],o=P[1-i];p.srw=(SIDES[s][0]-p.base+24)%24;p.srt=3;p.srg=gid;
  log('☄️ '+p.name+' sets a whole side of the board on fire!');say(i,'Meteor Row!','#ff7a2a');
  const tiles=rowTiles(i);if(tiles.includes(o.pos)){meteorFx(1-i);setTimeout(gt0(()=>{if(over)return;hit(i,1-i,ap=>ap*2);log('☄️ The meteor crashes into '+o.name+'!');render()}),700)}else{meteorFx(-1,tiles[2])}
  render()}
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
 const _ai=ai;ai=function(){try{const p=P[1];const j=p.hand.findIndex(isX);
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
  const me=P[0];[...(document.getElementById('hand')||{children:[]}).children].forEach((e,j)=>{const c=me.hand[j];if(e.classList)e.classList.toggle('spx',isX(c))})}catch(e){}return r};

 /* ---------- splash (shown on both phones: watches spd) ---------- */
 const seen=[0,0];let sg=null;
 setInterval(()=>{try{if(!P||typeof gid==='undefined')return;if(sg!==gid){sg=gid;seen[0]=P[0]&&P[0].spd?1:0;seen[1]=P[1]&&P[1].spd?1:0;return}
  for(let k=0;k<2;k++)if(P[k]&&P[k].spd&&!seen[k]){seen[k]=1;splash(k)}}catch(e){}},150);
 function splash(k){try{const p=P[k],h=p.h,d=SPN[h];if(!d)return;const im=(window.__SKI&&(__SKI['b'+(p.skn||0)+h]||__SKI['b0'+h]))||(window.__POR&&__POR[h])||'';
  const el=document.createElement('div');el.className='spsp '+(k?'en':'me');el.style.setProperty('--sc',COL[h]);
  el.innerHTML='<div class="sl"></div><div class="fl2"></div>'+(im?'<img alt="" src="'+im+'">':'')+'<div class="tx"><small>'+(k?tr('ENEMY SP'):tr('SP ATTACK'))+'</small><b>'+tr(d[0])+'</b><span>'+d[1]+'</span></div>';
  document.body.appendChild(el);setTimeout(()=>el.classList.add('out'),1500);setTimeout(()=>el.remove(),2000);
  try{if(h==='i')shatterPre(1-k)}catch(e){}}catch(e){}}

 /* bats on screen */
 function batFx(){const n=22;for(let j=0;j<n;j++){const b=document.createElement('i');b.className='spbat';b.textContent='🦇';
  b.style.cssText='top:'+(10+Math.random()*70)+'vh;font-size:'+(18+Math.random()*26)+'px;animation-delay:'+(Math.random()*.7)+'s;animation-duration:'+(1.1+Math.random()*.8)+'s';
  document.body.appendChild(b);setTimeout(()=>b.remove(),2800)}}

 /* ---------- 3D: prism crystal, veil aura, burning row, meteor ---------- */
 const G=window.__3,V=G.V;
 const glow=c=>new V.MeshBasicMaterial({color:c,transparent:true,opacity:.5,depthWrite:false,fog:false});
 const pris=[null,null],aura=[null,null],FL={};let meteors=[];window.__spDbg={pris,aura,FL};
 function heroPos(k){const v=new V.Vector3();try{G.H[k].getWorldPosition(v)}catch(e){}return v}
 function shatterFx(k){try{G.burst&&G.burst(k,'#bff4ff',30)}catch(e){}}
 function shatterPre(k){try{G.burst&&G.burst(k,'#7fe3ff',20)}catch(e){}}
 function meteorFx(k,q){try{let tgt;if(k>=0)tgt=heroPos(k);else{tgt=new V.Vector3();G.tiles[q].g.getWorldPosition(tgt)}
  const g=new V.Group();const core=new V.Mesh(new V.SphereGeometry(.45,16,12),new V.MeshBasicMaterial({color:0xffd27a,fog:false}));const hal=new V.Mesh(new V.SphereGeometry(.9,16,12),glow(0xff5a1a));g.add(core,hal);
  const tail=new V.Mesh(new V.ConeGeometry(.6,3.2,12,1,true),glow(0xff7a2a));tail.position.y=1.7;g.add(tail);
  g.position.set(tgt.x+3,tgt.y+14,tgt.z-3);G.S.add(g);meteors.push({g,tgt,t:0,k})}catch(e){}}
 (function loop(){try{const t=performance.now()/1000;
  for(let k=0;k<2;k++){const p=P&&P[k];
   const wp=!!(p&&p.prism>0&&!over),wa=!!(p&&p.phan>0&&!over);
   if(wp&&!pris[k]){const g=new V.Group();const m=new V.Mesh(new V.OctahedronGeometry(1,0),new V.MeshPhongMaterial({color:0x9feaff,transparent:true,opacity:.42,shininess:120,emissive:0x1a6a8a,depthWrite:false,fog:false}));m.scale.set(.85,1.55,.85);m.position.y=1.15;
    const e=new V.LineSegments(new V.EdgesGeometry(m.geometry),new V.LineBasicMaterial({color:0xe8fbff,transparent:true,opacity:.9}));e.scale.copy(m.scale);e.position.copy(m.position);g.add(m,e);G.S.add(g);pris[k]=g}
   if(!wp&&pris[k]){G.S.remove(pris[k]);pris[k]=null}
   if(pris[k]){const v=heroPos(k);pris[k].position.set(v.x,v.y,v.z);pris[k].rotation.y=t*.4}
   if(wa&&!aura[k]){const g=new V.Group();const s=new V.Mesh(new V.SphereGeometry(1.05,20,14),glow(0x9a6cff));s.scale.set(1,1.4,1);s.position.y=1.1;const r=new V.Mesh(new V.TorusGeometry(.95,.07,6,40),glow(0xe6dcff));r.material.opacity=.85;r.rotation.x=Math.PI/2;r.position.y=.15;g.add(s,r);G.S.add(g);aura[k]={g,s,r}}
   if(!wa&&aura[k]){G.S.remove(aura[k].g);aura[k]=null}
   if(aura[k]){const v=heroPos(k);aura[k].g.position.set(v.x,v.y,v.z);aura[k].s.material.opacity=.32+.12*Math.sin(t*4);aura[k].r.scale.setScalar(1+.15*Math.sin(t*3));aura[k].g.rotation.y=t}}
  const want=new Set();if(P&&!over)[0,1].forEach(k=>rowTiles(k).forEach(q=>want.add(q)));
  Object.keys(FL).forEach(q=>{if(!want.has(+q)){FL[q].parent&&FL[q].parent.remove(FL[q]);delete FL[q]}});
  want.forEach(q=>{let f=FL[q];const tl=G.tiles[q];if(!tl||!tl.g)return;
   if(!f){f=new V.Group();const ring=new V.Mesh(new V.CircleGeometry(.68,28),glow(0xff3a0a));ring.rotation.x=-Math.PI/2;ring.position.y=.02;f.add(ring);
    for(let j=0;j<9;j++){const a=j/9*Math.PI*2,rr=j%3?.42:.15,c=new V.Mesh(new V.ConeGeometry(j%3?.12:.18,j%3?.7:1,7),glow(j%2?0xffc02a:0xff4a0a));c.material.opacity=.92;c.position.set(Math.cos(a)*rr,.3,Math.sin(a)*rr);c.userData.o=j*1.3;c.userData.h=j%3?.35:.5;f.add(c)}
    f.userData.r=ring;f.position.y=.64;f.scale.setScalar(.72);f.renderOrder=6;tl.g.add(f);FL[q]=f}
   if(f.parent!==tl.g)tl.g.add(f);f.userData.r.material.opacity=.55+.3*Math.sin(t*7+q);
   f.children.forEach(c=>{if(c.userData.o==null)return;const s=.7+.5*Math.abs(Math.sin(t*8+c.userData.o));c.scale.set(1,s,1);c.position.y=c.userData.h*s})});
  meteors=meteors.filter(m=>{m.t+=1/60;const k=Math.min(1,m.t/.65);const sx=m.tgt.x+3*(1-k),sy=m.tgt.y+14*(1-k)+.8,sz=m.tgt.z-3*(1-k);m.g.position.set(sx,sy,sz);m.g.lookAt(m.tgt.x+3,m.tgt.y+16,m.tgt.z-3);
   if(k>=1){G.S.remove(m.g);try{if(m.k>=0)G.burst(m.k,'#ff7a2a',40);window.__eqShake&&__eqShake()}catch(e){}return false}return true});
 }catch(e){window.__spErr=e.message+' '+e.stack.slice(0,200)}requestAnimationFrame(loop)})();

 /* ---------- fire side picker (tap a side of the board) ---------- */
 function sidePick(done){const cv=document.querySelector('#gl canvas')||document.querySelector('canvas');let sel=-1,prev=[];const bar=document.createElement('div');bar.className='spsel';
  bar.innerHTML='<b>☄️ '+tr('Tap a side of the board to burn')+'</b><small>'+tr('Corners don’t burn. Anyone crossing it takes 3 damage for 3 turns — you too!')+'</small><div><button class="no">'+tr('Auto')+'</button><button class="ok" disabled>🔥 '+tr('Burn it')+'</button></div>';
  document.body.appendChild(bar);
  const ok=bar.querySelector('.ok'),fin=s=>{cv&&cv.removeEventListener('pointerup',up,true);bar.remove();clear();done(s)};
  const clear=()=>{prev.forEach(m=>G.S.remove(m));prev=[]};
  const show=s=>{clear();SIDES[s].forEach(q=>{const tl=G.tiles[q];if(!tl)return;const m=new V.Mesh(new V.CircleGeometry(.6,28),glow(0xff7a2a));m.material.opacity=.7;m.rotation.x=-Math.PI/2;const v=new V.Vector3();tl.g.getWorldPosition(v);m.position.set(v.x,v.y+.56,v.z);G.S.add(m);prev.push(m)})};
  const up=e=>{try{const r=cv.getBoundingClientRect();let bi=-1,bd=1e9;const v=new V.Vector3();G.tiles.forEach((t,q)=>{t.g.getWorldPosition(v);const p=v.clone();p.y+=.55;p.project(G.cam);if(p.z>1)return;
    const sx=(p.x+1)/2*r.width+r.left,sy=(1-p.y)/2*r.height+r.top,d=Math.hypot(sx-e.clientX,sy-e.clientY);if(d<bd){bd=d;bi=q}});
   if(bi<0||bd>80)return;e.stopImmediatePropagation();const s=sideOf(bi);if(s<0){tst(0,tr('Corners don’t burn — pick a side'),'#ffd166');return}
   if(s===sel){fin(s);return}sel=s;ok.disabled=false;show(s)}catch(x){}};
  cv&&cv.addEventListener('pointerup',up,true);
  ok.onclick=()=>{if(sel>=0)fin(sel)};bar.querySelector('.no').onclick=()=>fin(aiSide(0));
  const g=gid;(function chk(){if(!document.body.contains(bar))return;if(g!==gid||over){cv&&cv.removeEventListener('pointerup',up,true);bar.remove();clear();return}if(cur!==0){fin(sel>=0?sel:aiSide(0));return}setTimeout(chk,400)})()}

 /* ---------- Play page: Customize under the hero window, SP info bubble in its place ---------- */
 function playFix(){try{const s=document.querySelector('.b4p .b4s');if(!s)return;const st=s.querySelector(':scope>.b4st');
  if(st){const L=document.createElement('div');L.className='b4L';st.before(L);L.appendChild(st)}
  const L=s.querySelector('.b4L');if(!L)return;const cu=s.querySelector('.b4i .b4cu');if(cu)L.appendChild(cu);
  const on=document.querySelector('.b4p .b4c.on');const m=on&&/m3h\('(\w)'\)/.exec(on.getAttribute('onclick')||'');const h=m&&m[1];const I=h&&window.__spInfo(h);
  const i=s.querySelector('.b4i');let b=i&&i.querySelector('.b4sp');
  if(I&&i&&L.querySelector('.b4cu')){if(!b||b.dataset.h!==h){if(b)b.remove();b=document.createElement('div');b.className='b4sp';b.dataset.h=h;b.style.setProperty('--sc',I.c);
    b.innerHTML='<i>'+I.e+'</i><div><b><small>SP</small>'+tr(I.n)+'</b><span>'+tr(I.b)+'</span></div>';i.appendChild(b)}}
  else if(b)b.remove();
  if(st){const im=L.querySelector('.b4hero');if(im&&window.__b4fit)setTimeout(()=>{try{__b4fit(im)}catch(e){}},30)}}catch(e){}}
 setInterval(playFix,250);

 /* ---------- styles ---------- */
 const st=document.createElement('style');st.id='v5spcss';st.textContent=`
#hud .spb{position:relative;height:11px;margin:2px 0 1px;border-radius:7px;background:#0007;box-shadow:inset 0 0 0 1px #ffd16655;overflow:hidden}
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
@keyframes spCard{to{filter:saturate(1.2) drop-shadow(0 0 12px #ffe08a) drop-shadow(0 4px 0 #0007)}}
.spxa{display:inline-flex!important;align-items:center;justify-content:center;aspect-ratio:1;border-radius:50%;position:relative;background:radial-gradient(circle,var(--sc),#5a3a08 72%);box-shadow:0 0 0 2px #ffd166,0 0 12px var(--sc);overflow:visible}
.spxa img{width:92%;height:92%;object-fit:cover;border-radius:50%}
.spxa i{font-style:normal;font-size:1.8em}
.spxa{transform:scale(.86)}
.spxa em{position:absolute;bottom:-2px;right:-8px;font:900 9px/1 system-ui,sans-serif;font-style:normal;color:#3a2006;background:linear-gradient(#fff3b0,#ffc63d);border:1px solid #7a4a08;border-radius:6px;padding:2px 4px}
.spsp{position:fixed;inset:0;z-index:9500;pointer-events:none;display:flex;align-items:center;justify-content:center;background:radial-gradient(circle,color-mix(in srgb,var(--sc) 45%,transparent),#000c 70%);animation:spIn .25s ease-out}
.spsp.out{opacity:0;transition:opacity .45s}
.spsp .sl{position:absolute;inset:-50%;background:repeating-conic-gradient(from 0deg,#fff2 0 3deg,transparent 3deg 12deg);animation:spSpin 2s linear infinite}
.spsp .fl2{position:absolute;inset:0;background:#fff;animation:spFlash .35s ease-out forwards}
.spsp img{position:absolute;height:min(62vh,460px);max-width:80vw;object-fit:contain;filter:drop-shadow(0 0 22px var(--sc)) drop-shadow(0 8px 10px #000a);animation:spHero 1.9s cubic-bezier(.2,.8,.2,1) forwards}
.spsp.en img{animation-name:spHeroE}
.spsp .tx{position:absolute;bottom:16vh;left:0;right:0;text-align:center;animation:spTx .5s .15s cubic-bezier(.3,1.6,.5,1) both}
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
.spsel{position:fixed;left:50%;top:150px;transform:translateX(-50%);z-index:8000;width:min(88vw,360px);background:linear-gradient(#3a1606f2,#1f0a02f2);border:2px solid #ffb02a;border-radius:16px;padding:10px 12px;color:#fff;text-align:center;box-shadow:0 0 22px #ff7a2a88;font-family:system-ui,sans-serif}
.spsel b{display:block;font-size:16px}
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
@media (orientation:landscape) and (max-height:500px){.b4 .b4L .b4st{min-height:60px}.b4 .b4sp{padding:3px 6px}.b4 .b4sp span{font-size:8.5px}.b4 .b4sp b{font-size:12px}}
@media (orientation:landscape) and (max-height:500px){.spsel{top:70px}.spsp img{height:70vh}.spsp .tx{bottom:8vh}}
`;document.head.appendChild(st);

 /* ---------- Arabic ---------- */
 (function arw(){const D=window.__ARD;if(!D){setTimeout(arw,500);return}const add=(k,v)=>{if(!D[k])D[k]=v};
  [['Royal Strike','الضربة الملكية'],['a mighty attack ×2.5','هجوم جبّار ×#.#'],['Bat Swarm','سرب الخفافيش'],['your next 3 hits heal you for all the damage','ضرباتك الـ# التالية تشفيك بكامل الضرر'],
   ['Meteor Row','صف النيازك'],['burn a whole side of the board for 3 turns + a meteor hits the foe there','احرق جانبًا كاملًا من اللوحة لـ# أدوار + نيزك يضرب الخصم هناك'],
   ['Shatter Prism','موشور التحطيم'],['freeze the foe in ice for 1 turn; the next hit on them does ×2','جمّد الخصم في الجليد لدور واحد؛ الضربة التالية عليه ×#'],
   ['Phantom Veil','الحجاب الشبحي'],['dodge the next 2 attacks (4 turns) and hit back for half your AP','تفادَ الهجومين التاليين (# أدوار) واضرب بنصف قوة هجومك'],
   ['Arrow Storm','عاصفة السهام'],['Mighty hit · ×2.5 damage','ضربة جبّارة · ضرر ×#.#'],['Next 3 hits heal you','الضربات الـ# التالية تشفيك'],['Burn a side + meteor','احرق جانبًا + نيزك'],['Freeze · next hit ×2','تجميد · الضربة التالية ×#'],['Dodge 2 attacks, hit back','تفادَ هجومين واضرب'],['5 quick hits in a row','# ضربات سريعة متتالية'],['attack ×2.5','هجوم ×#.#'],['next 3 hits heal you','الضربات الـ# التالية تشفيك'],['burn a board side','احرق جانبًا من اللوحة'],['freeze · next hit ×2','تجميد · الضربة التالية ×#'],['dodge 2 attacks','تفادَ هجومين'],['5 quick hits','# ضربات سريعة'],['5 quick hits in a row (40% AP each)','# ضربات سريعة متتالية (#% من قوة الهجوم لكل منها)'],
   ['heals left','شفاء متبقٍ'],['dodges','تفادي'],['row','الصف'],['SP used','استُخدمت SP'],['SP READY','SP جاهزة'],['ENEMY SP','SP الخصم'],['SP ATTACK','هجوم SP'],
   ['Tap a side of the board to burn','اضغط على جانب من اللوحة لإحراقه'],['Corners don’t burn. Anyone crossing it takes 3 damage for 3 turns — you too!','الزوايا لا تحترق. كل من يعبره يتلقى # ضرر لمدة # أدوار — وأنت أيضًا!'],
   ['Auto','تلقائي'],['Burn it','أحرقه'],['Corners don’t burn — pick a side','الزوايا لا تحترق — اختر جانبًا'],['The SP card can’t be sold','لا يمكن بيع بطاقة SP'],
   ['SP ready!','SP جاهزة!'],['⚡ SP ready! Check your hand','⚡ SP جاهزة! تفقد يدك'],['Enemy SP ready!','SP الخصم جاهزة!'],['🔥 Burning row! -3 HP','🔥 صف مشتعل! -# صحة'],
   ['Bat Swarm!','سرب الخفافيش!'],['Frozen!','متجمّد!'],['Phantom Veil!','الحجاب الشبحي!'],['Meteor Row!','صف النيازك!'],['SHATTER!','تحطّم!'],['DODGE!','تفادٍ!']].forEach(([a,b])=>add(a.replace(/\d+/g,'#'),b))})();
}catch(e){console.warn('v5 sp',e)}})();
