/* v5 (16 Dec 11:39, Pix): TEST — a 2D animated hero on the 3D board. Test board only (__TB()), Knight with the Legendary skin
   (P[k].h==='k' && P[k].skn===2), either player. The 3D model is hidden and a camera-facing sprite from Pix's sprite sheet
   (m/k2d_knight.webp, 34 frames: idle 6, walk 8, attack 7, hit 3, stun 3, victory 3, defeat 4; cut with dev/tools/cut.py + atlas.py)
   stands on the same spot, the same height as the 3D hero. Animations follow the game: walk while moving, attack on the existing
   attack hook (__rigAtk; the slash frame lands at the release), hit (__rigHit), stunned (skips a turn), victory / defeat at the end.
   It faces left/right on screen towards where it walks or the enemy. window.__k2d=0 turns it off. */
(function w(){const G=window.__3;if(!G||!G.H||!G.S||!G.V||!G.cam||typeof window.__TB!=='function'||typeof window.__rigAtk!=='function'){setTimeout(w,600);return}try{
 const {V,H,cam}=G;
 const M={"cols":8,"rows":5,"cw":230,"ch":150,"ax":0.41304347826086957,"fy":0.04,"fig":0.7066666666666667,"a":{"idle":[0,1,2,3,4,5],"walk":[6,7,8,9,10,11,12,13],"atk":[14,15,16,17,18,19,20],"hit":[21,22,23],"stun":[24,25,26],"win":[27,28,29],"die":[30,31,32,33]}};
 const FPS={idle:6,walk:12,atk:10,hit:10,stun:6,win:5,die:7,cast:6};
 let TEX=null;const tex=()=>{if(TEX)return TEX;TEX=new V.TextureLoader().load('m/k2d_knight.webp?v=1');TEX.minFilter=V.LinearMipmapLinearFilter;TEX.magFilter=V.LinearFilter;try{TEX.anisotropy=G.R.capabilities.getMaxAnisotropy()}catch(e){}return TEX};
 const on=k=>{try{return window.__k2d===1/* 16 Dec 16:34 (Pix): back to 3D (painted look) — only with __k2d=1 */&&window.__TB()&&typeof P!=='undefined'&&P&&P[k]&&P[k].h==='k'&&P[k].skn===2}catch(e){return false}};
 const st=[null,null];
 /* the 3D hero is kept (other code moves / turns / shows it every frame) but drawn on a layer the camera does not render */
 let hc=0;function hide(g,y){if(y&&g.__k2hid&&(hc++%30))return;g.__k2hid=y;g.children.forEach(c=>{if(c.userData.k2d||c===g.userData.halo)return;if(!(c.isGroup||c.type==='Object3D'))return;
   c.traverse(o=>{if(y){if(o.__k2L==null)o.__k2L=o.layers.mask;o.layers.set(7)}else if(o.__k2L!=null){o.layers.mask=o.__k2L;delete o.__k2L}})})}
 /* sprite + shadow live in the scene and follow the hero group (position read again just before drawing) */
 const tmp=new V.Vector3();function place(s,k){const g=H[k];g.updateMatrixWorld();g.getWorldPosition(tmp);/* standing still: ignore the 3D hero's small idle bob */if(!s.fz||s.mv>0||s.once||Math.hypot(tmp.x-s.fz.x,tmp.z-s.fz.z)>.05||Math.abs(tmp.y-s.fz.y)>.25)s.fz=tmp.clone();s.sp.position.copy(s.fz);s.sh.position.set(s.fz.x,s.fz.y+.035,s.fz.z)}
 function make(k){const t=tex().clone();t.needsUpdate=true;t.repeat.set(1/M.cols,1/M.rows);
  /* an upright card turned to the camera around the vertical only (a full camera-facing sprite leans back into the ground behind it) */const mat=new V.MeshBasicMaterial({map:t,transparent:true,alphaTest:.08,fog:false,depthWrite:true,side:V.DoubleSide});const geo=new V.PlaneGeometry(1,1);geo.translate(.5-M.ax,.5-M.fy,0);const sp=new V.Mesh(geo,mat);sp.renderOrder=2;sp.userData.k2d=1;sp.onBeforeRender=()=>{try{const kk=st.findIndex(x=>x&&x.sp===sp);if(kk>=0){place(st[kk],kk);sp.updateMatrixWorld();st[kk].sh.updateMatrixWorld()}}catch(e){}};
  const sh=new V.Mesh(new V.CircleGeometry(.36,24),new V.MeshBasicMaterial({color:0x000000,transparent:true,opacity:.32,depthWrite:false}));sh.rotation.x=-Math.PI/2;sh.scale.set(1,.62,1);sh.position.y=.035;sh.userData.k2d=1;
  return {sp,sh,t,once:null,t0:performance.now(),face:1,lx:null,mv:0,hgt:0}}
 function frame(s,i){if(!s.t.__ok&&TEX.image&&TEX.image.complete&&TEX.image.naturalWidth){s.t.image=TEX.image;s.t.needsUpdate=true;s.t.__ok=1}const c=i%M.cols,r=Math.floor(i/M.cols);s.t.offset.set(c/M.cols,1-(r+1)/M.rows)}
 function size(s,k){/* the 3D hero's height (measured once from its model) */if(!s.hgt){let h=0;try{const g=H[k],L=g.children.filter(c=>(c.isGroup||c.type==='Object3D')&&!c.userData.k2d),m0=g.userData.m;g.updateMatrixWorld(true);(m0?[m0]:L).forEach(c=>{const b=new V.Box3().setFromObject(c),y=(b.max.y-b.min.y)*.96;if(y>.6&&y<4&&y>h)h=y})}catch(e){}s.hgt=h||1.66}
  const wh=s.hgt/M.fig;/* world height so the figure is as tall as the 3D hero; the camera looks down, so the card is made taller by 1/cos(view angle) to keep its on-screen shape */
  const p=s.sp.position,c=cam.position,dx=c.x-p.x,dz=c.z-p.z,dy=c.y-p.y,hz=Math.hypot(dx,dz)||1e-3,e=Math.atan2(dy,hz);s.sp.rotation.set(0,Math.atan2(dx,dz),0);
  s.sp.scale.set(wh*(M.cw/M.ch)*s.face,wh/Math.max(.45,Math.cos(e)),1)}
 const scr=p=>{const v=p.clone();v.project(cam);return v.x};
 const play=(k,a,dur)=>{const s=st[k];if(!s)return;s.once={a,t0:performance.now(),dur:dur||M.a[a].length/FPS[a]}};
 /* hooks: attack (wind-up returned = time until the slash frame), hit, cast */
 const oA=window.__rigAtk;window.__rigAtk=function(i){const r=oA.apply(this,arguments);if(st[i]&&on(i)){const s=st[i];try{s.face=scr(H[1-i].position)>=scr(H[i].position)?1:-1}catch(e){}play(i,'atk');return 3/FPS.atk}return r};
 const oH=window.__rigHit;window.__rigHit=function(i){const r=oH&&oH.apply(this,arguments);if(st[i]&&on(i))play(i,'hit');return r};
 const oC=window.__rigCast;window.__rigCast=function(i){const r=oC&&oC.apply(this,arguments);if(st[i]&&on(i))play(i,'win',.9);return r};
 let last=performance.now();
 function tick(){requestAnimationFrame(tick);const now=performance.now(),dt=Math.min(.1,(now-last)/1000);last=now;
  for(let k=0;k<2;k++){const g=H[k];if(!g)continue;let s=st[k];const m=g.userData.m;
   if(!on(k)){if(s){G.S.remove(s.sp);G.S.remove(s.sh);st[k]=null;hide(g,false)}continue}
   if(!s){s=st[k]=make(k);G.S.add(s.sp);G.S.add(s.sh)}
   if(m&&s.mref!==m){s.mref=m;s.hgt=0}hide(g,true);
   let vis=true;for(let o=g;o;o=o.parent)if(!o.visible){vis=false;break}s.sp.visible=s.sh.visible=vis;place(s,k);
   /* the group turns to face things (h.rotation.y) — the sprite always faces the camera, so nothing to undo */
   const p=P[k];let a='idle',i=0;const x=scr(g.position);
   /* walking = the hero group travels faster than 1.6 units/s on the ground (the attack lunge and idle bob are slower) */
   const gp=g.position;if(s.lp&&dt>0){const sp=Math.hypot(gp.x-s.lp.x,gp.z-s.lp.z)/dt;if(sp>1.6&&!s.once){s.mv=.15;const dx=x-s.lx;if(Math.abs(dx)>.0004)s.face=dx>0?1:-1}}s.lp={x:gp.x,z:gp.z};s.lx=x;s.mv=Math.max(0,s.mv-dt);
   const t=(now-s.t0)/1000;
   if(typeof over!=='undefined'&&over){const won=p.hp>0;a=won?'win':'die';const L=M.a[a].length;i=won?Math.floor(t*FPS.win)%L:Math.min(L-1,Math.floor(((now-(s.end||(s.end=now)))/1000)*FPS.die))}
   else{s.end=0;
    if(s.once){const o=s.once,u=(now-o.t0)/1000/o.dur;if(u>=1)s.once=null;else{a=o.a;i=Math.min(M.a[a].length-1,Math.floor(u*M.a[a].length))}}
    if(!s.once){if(s.mv>0||(G.hop&&G.hop[k])){a='walk';i=Math.floor(t*FPS.walk)%M.a.walk.length}
     else if(p.skip>0&&!p.frz){a='stun';i=Math.floor(t*FPS.stun)%3}
     else{/* idle: face the enemy, ping-pong */try{const ox=scr(H[1-k].position);if(Math.abs(ox-x)>.02)s.face=ox>=x?1:-1}catch(e){}i=0/* 16 Dec 13:59 (Pix): standing still = one still frame */}}}
   s.cur=a;frame(s,M.a[a][i]);size(s,k)}}
 requestAnimationFrame(tick);
 window.__k2dState=()=>st.map(s=>s&&{a:s.cur,once:s.once&&s.once.a,face:s.face,hgt:s.hgt});
}catch(e){console.warn('v5 k2d',e)}})();
