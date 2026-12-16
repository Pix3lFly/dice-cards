/* v5 (16 Dec 13:30, Pix): TEST — 2D sprite hero rendered from a 3D animated model. Test board only (__TB()), Knight with the
   Basic skin (P[k].h==='k', no skin), either player. The old rigged Knight (m/knight.js: Idle, Left_Slash, Hit_Reaction,
   Victory_Cheer, Casual_Walk_inplace, X_Die, X_SpellCard) was rendered (dev/tools/k0s: render.html + render.py + build.py) at the
   board camera's angle (37° down) from 5 directions — front, front-right, right, back-right, back — and the left side is the
   mirror. One atlas per animation: m/k0s_<anim>.webp, rows = directions, columns = frames, dark 1 px outline.
   On the board: the 3D hero is hidden (drawn on layer 7) and an upright card turned to the camera shows the frame for the hero's
   facing relative to the camera (the game already turns the hero group to where it walks / attacks), same size as the 3D hero.
   Animations follow the game: walk while moving, attack (__rigAtk; slash lands at the release), hit (__rigHit), cast (__rigCast),
   victory / defeat at the end. window.__k0s=0 turns it off; __k0sState() for debugging. */
(function w(){const G=window.__3;if(!G||!G.H||!G.S||!G.V||!G.cam||typeof window.__TB!=='function'||typeof window.__rigAtk!=='function'){setTimeout(w,600);return}try{
 const {V,H,cam}=G;
 const M={"upx":150.147,"dirs":[0,45,90,135,180],"a":{"idle":{"n":12,"cw":202,"ch":190,"ax":0.5,"fy":0.2041},"walk":{"n":12,"cw":196,"ch":198,"ax":0.5,"fy":0.1949},"atk":{"n":14,"cw":242,"ch":206,"ax":0.5,"fy":0.2351},"hit":{"n":8,"cw":182,"ch":200,"ax":0.5,"fy":0.2399},"win":{"n":16,"cw":204,"ch":251,"ax":0.5,"fy":0.1519},"die":{"n":12,"cw":270,"ch":227,"ax":0.5,"fy":0.3073},"cast":{"n":12,"cw":190,"ch":191,"ax":0.5,"fy":0.1927}}};
 /* seconds each animation lasts on the board (loops: one cycle) */
 const DUR={idle:4,walk:1.0,atk:1.35,hit:.8,win:3.2,die:2.2,cast:1.6};const REL=.55;/* attack: time of the slash */
 const TX={};const tex=a=>{if(TX[a])return TX[a];const t=new V.TextureLoader().load('m/k0s_'+a+'.webp?v=1');t.minFilter=V.LinearFilter;t.magFilter=V.LinearFilter;t.generateMipmaps=false;t.repeat.set(1/M.a[a].n,1/5);TX[a]=t;return t};
 const on=k=>{try{return window.__k0s===1/* 16 Dec 13:59 (Pix didn't like it): off unless __k0s=1 */&&window.__TB()&&typeof P!=='undefined'&&P&&P[k]&&P[k].h==='k'&&!P[k].skn}catch(e){return false}};
 const st=[null,null];
 let hc=0;function hide(g,y){if(y&&g.__k0hid&&(hc++%30))return;g.__k0hid=y;g.children.forEach(c=>{if(c.userData.k0s)return;if(!(c.isGroup||c.type==='Object3D'))return;
   c.traverse(o=>{if(y){if(o.__k0L==null)o.__k0L=o.layers.mask;o.layers.set(7)}else if(o.__k0L!=null){o.layers.mask=o.__k0L;delete o.__k0L}})})}
 const tmp=new V.Vector3();function place(s,k){const g=H[k];g.updateMatrixWorld();g.getWorldPosition(tmp);s.sp.position.copy(tmp);s.sh.position.set(tmp.x,tmp.y+.035,tmp.z)}
 const GEO={};const geo=a=>{if(GEO[a])return GEO[a];const m=M.a[a],g=new V.PlaneGeometry(1,1);g.translate(.5-m.ax,.5-m.fy,0);return GEO[a]=g};
 function make(k){const mat=new V.MeshBasicMaterial({map:null,transparent:true,alphaTest:.12,fog:false,depthWrite:true,side:V.DoubleSide});const sp=new V.Mesh(geo('idle'),mat);sp.renderOrder=2;sp.userData.k0s=1;
  sp.onBeforeRender=()=>{try{const kk=st.findIndex(x=>x&&x.sp===sp);if(kk>=0){place(st[kk],kk);sp.updateMatrixWorld();st[kk].sh.updateMatrixWorld()}}catch(e){}};
  const sh=new V.Mesh(new V.CircleGeometry(.36,24),new V.MeshBasicMaterial({color:0x000000,transparent:true,opacity:.3,depthWrite:false}));sh.rotation.x=-Math.PI/2;sh.scale.set(1,.62,1);sh.userData.k0s=1;
  ['idle','walk'].forEach(tex);return {sp,sh,once:null,t0:performance.now(),hgt:0,cur:'idle',tx:{}}}
 /* per-sprite texture copies (offset differs per hero) */
 function texFor(s,a){let t=s.tx[a];const base=tex(a);if(!t){t=base.clone();t.repeat.copy(base.repeat);s.tx[a]=t}if(!t.__ok&&base.image&&base.image.complete&&base.image.naturalWidth){t.image=base.image;t.needsUpdate=true;t.__ok=1}return t.__ok?t:null}
 function size(s,k){if(!s.hgt){let h=0;try{const g=H[k],m0=g.userData.m,L=g.children.filter(c=>(c.isGroup||c.type==='Object3D')&&!c.userData.k0s);g.updateMatrixWorld(true);(m0?[m0]:L).forEach(c=>{const b=new V.Box3().setFromObject(c),y=(b.max.y-b.min.y)*.96;if(y>.6&&y<4&&y>h)h=y})}catch(e){}s.hgt=h||1.66}}
 const play=(k,a)=>{const s=st[k];if(!s)return;tex(a);s.once={a,t0:performance.now()}};
 const oA=window.__rigAtk;window.__rigAtk=function(i){const r=oA.apply(this,arguments);if(st[i]&&on(i)){play(i,'atk');return REL}return r};
 const oH=window.__rigHit;window.__rigHit=function(i){const r=oH&&oH.apply(this,arguments);if(st[i]&&on(i))play(i,'hit');return r};
 const oC=window.__rigCast;window.__rigCast=function(i){const r=oC&&oC.apply(this,arguments);if(st[i]&&on(i))play(i,'cast');return r};
 let last=performance.now();
 function tick(){requestAnimationFrame(tick);const now=performance.now(),dt=Math.min(.1,(now-last)/1000);last=now;
  for(let k=0;k<2;k++){const g=H[k];if(!g)continue;let s=st[k];const m=g.userData.m;
   if(!on(k)){if(s){G.S.remove(s.sp);G.S.remove(s.sh);st[k]=null;hide(g,false)}continue}
   if(!s){s=st[k]=make(k);G.S.add(s.sp);G.S.add(s.sh)}
   if(m&&s.mref!==m){s.mref=m;s.hgt=0}hide(g,true);
   let vis=true;for(let o=g;o;o=o.parent)if(!o.visible){vis=false;break}s.sp.visible=s.sh.visible=vis;place(s,k);size(s,k);
   const p=P[k],gp=g.position;if(s.lp&&dt>0){const v=Math.hypot(gp.x-s.lp.x,gp.z-s.lp.z)/dt;if(v>1.6&&!s.once)s.mv=.15}s.lp={x:gp.x,z:gp.z};s.mv=Math.max(0,(s.mv||0)-dt);
   let a='idle',u=((now-s.t0)/1000/DUR.idle)%1,hold=false;
   if(typeof over!=='undefined'&&over){if(p.hp>0){a='win';u=((now-s.t0)/1000/DUR.win)%1}else{a='die';if(!s.end)s.end=now;u=Math.min(1,(now-s.end)/1000/DUR.die);hold=true}}
   else{s.end=0;if(s.once){const o=s.once,q=(now-o.t0)/1000/DUR[o.a];if(q>=1)s.once=null;else{a=o.a;u=q}}
    if(!s.once&&s.mv>0){a='walk';u=((now-s.t0)/1000/DUR.walk)%1}}
   const t=texFor(s,a)||texFor(s,'idle');if(!t){s.sp.visible=false;continue}if(t!==s.tx[a]){a='idle';u=((now-s.t0)/1000/DUR.idle)%1}
   const A=M.a[a],fi=Math.min(A.n-1,Math.floor(u*A.n));
   /* direction: hero facing relative to the camera; 0 = towards the camera, +90 = screen right */
   const c=cam.position,dx=c.x-gp.x,dz=c.z-gp.z,dy=c.y-g.getWorldPosition(tmp).y,az=Math.atan2(dx,dz);let rel=((g.rotation.y-az)*180/Math.PI)%360;if(rel>180)rel-=360;if(rel<-180)rel+=360;
   const ar=Math.abs(rel),di=Math.min(4,Math.round(ar/45)),flip=rel<0&&di>0&&di<4?-1:1;
   t.offset.set(fi/A.n,1-(di+1)/5);if(s.sp.material.map!==t){s.sp.material.map=t;s.sp.material.needsUpdate=true}if(s.sp.geometry!==geo(a))s.sp.geometry=geo(a);
   const e=Math.atan2(dy,Math.hypot(dx,dz)),wpp=s.hgt/M.upx;s.sp.rotation.set(0,az,0);s.sp.scale.set(A.cw*wpp*flip,A.ch*wpp/Math.max(.45,Math.cos(e)),1);
   s.cur=a;s.dir=di*45*(flip<0?-1:1)}}
 requestAnimationFrame(tick);
 window.__k0sState=()=>st.map(s=>s&&{a:s.cur,dir:s.dir,once:s.once&&s.once.a,hgt:s.hgt});
}catch(e){console.warn('v5 k0s',e)}})();
