/* v5 (16 Dec 13:59, Pix): TEST — Champion Knight as a 2D character sheet made from its 3D model. Test board only (__TB()),
   Knight with the Champion skin (P[k].skn===1), either player. The Champion model (m/sk_k1.js) was drawn at the board camera's
   angle (37° down) from 5 directions — front, front-right, right, back-right, back (left side = mirror), with a dark outline:
   m/k1s_knight.webp (5 cells; dev/tools/k0s/statue.html + statue.py + stbuild.py). The model has no skeleton, so the motions are
   whole-figure moves of the picture: still when standing, hop + sway when walking, lean back then lunge forward for an attack
   (the hit lands at the lunge), knocked back + red flash when hit, rise for a card / cast, hop for victory, fall over on defeat,
   wobble while stunned. The 3D hero stays (hidden, layer 7) so all other code keeps working.
   window.__k1s=0 turns it off; __k1sState() for debugging. */
(function w(){const G=window.__3;if(!G||!G.H||!G.S||!G.V||!G.cam||typeof window.__TB!=='function'||typeof window.__rigAtk!=='function'){setTimeout(w,600);return}try{
 const {V,H,cam}=G;
 const M={"cw":320,"ch":337,"ax":0.5,"fy":0.2093,"upx":289.191,"n":5};
 const DUR={atk:.95,hit:.55,cast:.9,die:.7};const REL=.42;
 let TEX=null;const tex=()=>{if(TEX)return TEX;TEX=new V.TextureLoader().load('m/k1s_knight.webp?v=2');TEX.minFilter=V.LinearFilter;TEX.magFilter=V.LinearFilter;TEX.generateMipmaps=false;return TEX};
 const on=k=>{try{return window.__k1s===1/* 16 Dec 16:34 (Pix): back to 3D (painted look) — only with __k1s=1 */&&window.__TB()&&typeof P!=='undefined'&&P&&P[k]&&P[k].h==='k'&&P[k].skn===1}catch(e){return false}};
 const st=[null,null];
 let hc=0;function hide(g,y){if(y&&g.__k1hid&&(hc++%30))return;g.__k1hid=y;g.children.forEach(c=>{if(c.userData.k1s)return;if(!(c.isGroup||c.type==='Object3D'))return;
   c.traverse(o=>{if(y){if(o.__k1L==null)o.__k1L=o.layers.mask;o.layers.set(7)}else if(o.__k1L!=null){o.layers.mask=o.__k1L;delete o.__k1L}})})}
 const tmp=new V.Vector3(),fw=new V.Vector3();
 function make(){const t=tex().clone();t.repeat.set(1/M.n,1);const g=new V.PlaneGeometry(1,1);g.translate(.5-M.ax,.5-M.fy,0);
  const mat=new V.MeshBasicMaterial({map:t,transparent:true,alphaTest:.12,fog:false,depthWrite:true,side:V.DoubleSide,color:0xffffff});const sp=new V.Mesh(g,mat);sp.renderOrder=2;sp.userData.k1s=1;sp.rotation.order='YXZ';
  const sh=new V.Mesh(new V.CircleGeometry(.36,24),new V.MeshBasicMaterial({color:0x000000,transparent:true,opacity:.3,depthWrite:false}));sh.rotation.x=-Math.PI/2;sh.scale.set(1,.62,1);sh.userData.k1s=1;
  const s={sp,sh,t,once:null,hgt:0,face:1,fz:null,mv:0,ph:0};sp.onBeforeRender=()=>{try{pose(s);sp.updateMatrixWorld();sh.updateMatrixWorld()}catch(e){}};return s}
 function size(s,k){if(!s.hgt){let h=0;try{const g=H[k],m0=g.userData.m,L=g.children.filter(c=>(c.isGroup||c.type==='Object3D')&&!c.userData.k1s);g.updateMatrixWorld(true);(m0?[m0]:L).forEach(c=>{const b=new V.Box3().setFromObject(c),y=(b.max.y-b.min.y)*.96;if(y>.6&&y<4&&y>h)h=y})}catch(e){}s.hgt=h||1.66}}
 const play=(k,a)=>{const s=st[k];if(s)s.once={a,t0:performance.now()}};
 const oA=window.__rigAtk;window.__rigAtk=function(i){const r=oA.apply(this,arguments);if(st[i]&&on(i)){play(i,'atk');return REL}return r};
 const oH=window.__rigHit;window.__rigHit=function(i){const r=oH&&oH.apply(this,arguments);if(st[i]&&on(i))play(i,'hit');return r};
 const oC=window.__rigCast;window.__rigCast=function(i){const r=oC&&oC.apply(this,arguments);if(st[i]&&on(i))play(i,'cast');return r};
 const ease=x=>x<.5?2*x*x:1-Math.pow(-2*x+2,2)/2;
 /* the picture's place + motion (also run just before drawing) */
 function pose(s){const k=s.k,g=H[k];if(!g)return;g.updateMatrixWorld();g.getWorldPosition(tmp);
  /* standing still: the picture does not follow the small idle bob of the 3D hero */
  if(!s.fz||s.mv>0||s.once||Math.hypot(tmp.x-s.fz.x,tmp.z-s.fz.z)>.05||Math.abs(tmp.y-s.fz.y)>.25)s.fz=tmp.clone();
  const p=s.fz,c=cam.position,dx=c.x-p.x,dz=c.z-p.z,az=Math.atan2(dx,dz),e=Math.atan2(c.y-p.y,Math.hypot(dx,dz));
  /* facing: the hidden 3D model's forward direction, relative to the camera (0 = towards the camera, +90 = screen right) */
  const m=g.userData.m||g;m.getWorldDirection(fw);let rel=(Math.atan2(fw.x,fw.z)-az)*180/Math.PI;rel=((rel%360)+540)%360-180;
  const di=Math.min(4,Math.round(Math.abs(rel)/45)),flip=rel<0&&di>0&&di<4?-1:1;s.t.offset.set(di/M.n,0);s.dir=di*45*flip;
  /* screen side of "forward" (towards the enemy when facing the camera or away from it) */
  let fs=Math.sign(rel)||1;if(di===0||di===4){try{const o=H[1-k].position.clone().project(cam).x,me=p.clone().project(cam).x;fs=o>=me?1:-1}catch(x){}}s.face=fs;
  let y=0,rot=0,sx=1,sy=1,red=0;const now=performance.now();
  if(typeof over!=='undefined'&&over&&P[k]){if(P[k].hp>0){const q=(now/1000*2.2)%1;y=Math.abs(Math.sin(q*Math.PI))*.16;sy=1+Math.sin(q*Math.PI)*.05}
   else{if(!s.end)s.end=now;const q=Math.min(1,(now-s.end)/1000/DUR.die);rot=fs*ease(q)*1.45;y=-q*.04}}
  else{s.end=0;
   if(s.once){const o=s.once,q=(now-o.t0)/1000/DUR[o.a];if(q>=1)s.once=null;else if(o.a==='atk'){/* lean back, lunge forward at REL, settle */const r=REL/DUR.atk;
     if(q<r){const u=ease(q/r);rot=fs*.2*u;sy=1-.06*u;sx=1+.04*u}else if(q<r+.12){const u=(q-r)/.12;rot=fs*(.2-.55*u);sy=.94+.12*u;sx=1.04-.08*u;y=.04*u}else{const u=ease((q-r-.12)/(1-r-.12));rot=fs*-.35*(1-u);sy=1.06-.06*u;sx=.96+.04*u;y=.04*(1-u)}}
    else if(o.a==='hit'){const u=1-q;rot=fs*.28*Math.sin(Math.min(1,q*3)*Math.PI/2)*u;red=u;sx=1+.04*Math.sin(q*40)*u}
    else if(o.a==='cast'){const u=Math.sin(q*Math.PI);y=.14*u;sy=1+.07*u;sx=1-.04*u}}
   if(!s.once){if(s.mv>0){s.ph+=1;const q=(now/1000/.34)%1;y=Math.abs(Math.sin(q*Math.PI))*.09;rot=Math.sin(now/1000/.34*Math.PI)*.07;sy=1-.05*(1-Math.abs(Math.sin(q*Math.PI)))}
    else if(P[k]&&P[k].skip>0&&!P[k].frz){rot=Math.sin(now/1000*7)*.09}}}
  const h=s.hgt||1.66,wpp=h/M.upx,ce=Math.max(.45,Math.cos(e));
  s.sp.position.set(p.x,p.y+y*h,p.z);s.sp.rotation.set(0,az,rot);s.sp.scale.set(M.cw*wpp*flip*sx,M.ch*wpp/ce*sy,1);
  s.sh.position.set(p.x,p.y+.035,p.z);s.sh.scale.set(1-y*.8,.62*(1-y*.8),1);s.sp.material.color.setRGB(1,1-red*.55,1-red*.6)}
 let last=performance.now();
 function tick(){requestAnimationFrame(tick);const now=performance.now(),dt=Math.min(.1,(now-last)/1000);last=now;
  for(let k=0;k<2;k++){const g=H[k];if(!g)continue;let s=st[k];const m=g.userData.m;
   if(!on(k)){if(s){G.S.remove(s.sp);G.S.remove(s.sh);st[k]=null;hide(g,false)}continue}
   if(!s){s=st[k]=make();s.k=k;G.S.add(s.sp);G.S.add(s.sh)}
   if(m&&s.mref!==m){s.mref=m;s.hgt=0}hide(g,true);size(s,k);
   if(!s.t.__ok&&TEX.image&&TEX.image.complete&&TEX.image.naturalWidth){s.t.image=TEX.image;s.t.needsUpdate=true;s.t.__ok=1}
   let vis=!!s.t.__ok;for(let o=g;o;o=o.parent)if(!o.visible){vis=false;break}s.sp.visible=s.sh.visible=vis;
   const gp=g.position;if(s.lp&&dt>0){const v=Math.hypot(gp.x-s.lp.x,gp.z-s.lp.z)/dt;if(v>1.6&&!s.once)s.mv=.15}s.lp={x:gp.x,z:gp.z};s.mv=Math.max(0,s.mv-dt);
   pose(s)}}
 requestAnimationFrame(tick);
 window.__k1sState=()=>st.map(s=>s&&{dir:s.dir,face:s.face,once:s.once&&s.once.a,mv:s.mv>0,hgt:s.hgt});
}catch(e){console.warn('v5 k1s',e)}})();
