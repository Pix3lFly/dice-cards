/* 19 Dec (Pix): Dice skins. Pick your dice in Edit profile → "Dice" (next to Picture and Frame). The die on the middle island
   wears the skin of whoever is rolling: your pick on your rolls, the opponent's on theirs (live opponents send theirs with the
   match state; AI opponents carry one now and then). 14 skins in 4 rarities; Classic is free, the rest unlock at achievement
   levels (easy → incredibly hard). Owners, moderators and VIPs have every skin. Legendary skins float in a sparkle aura;
   Lava pulses, Prism shifts colour. SV.dice = chosen skin id. */
(function w(){if(typeof SV==='undefined'||typeof ACH==='undefined'||ACH.length<200||!window.__3||!window.__3.die||!window.__3.V||typeof init!=='function'||!window.__pfEditPic){setTimeout(w,600);return}
 if(window.__dice5)return;window.__dice5=1;
 const V=__3.V,DIE=__3.die;
 const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
 const tr=s=>{try{return SV.lang==='ar'&&window.__ARD&&__ARD[s]?__ARD[s]:s}catch(e){return s}};
 /* [id, name, rarity 1-4, achievement level that unlocks it (null = free)] */
 const SK=[
  ['classic','Classic',1,null],['ruby','Ruby',1,'First victory'],['ocean','Ocean',1,'Regular'],['candy','Candy',1,'Curious'],
  ['emerald','Emerald',2,'Monster hunter'],['frost','Frost',2,'Veteran'],['neon','Neon',2,'Hot streak'],['gold','Golden',2,'Six shooter'],
  ['lava','Lava',3,'Destroyer'],['obsidian','Obsidian',3,'Dice lord'],['galaxy','Galaxy',3,'Diamond league'],
  ['dragon','Dragon',4,'Dragon’s hoard'],['diamond','Diamond',4,'Fortune’s favourite'],['prism','Prism',4,'Godlike']];
 const BY={};SK.forEach(s=>BY[s[0]]=s);
 const RN=['','Common','Rare','Epic','Legendary'];
 const achOf=s=>s[3]?ACH.find(a=>a[2]===s[3]):null;
 const prog=s=>{const a=achOf(s);if(!a)return [1,1];let v=0;try{v=+a[3]()||0}catch(e){}return [v,a[4]]};
 const allAccess=()=>{try{return !!((window.__isStaff&&__isStaff())||(window.__isVip&&__isVip()))}catch(e){return false}};
 const has=id=>{const s=BY[id];if(!s)return false;if(!s[3]||allAccess())return true;const [v,n]=prog(s);return v>=n};
 const mine=()=>SV.dice&&BY[SV.dice]&&has(SV.dice)?SV.dice:'classic';
 window.__diceMine=mine;

 /* ---------- textures (drawn once, shared) ---------- */
 const TX={};
 const cnv=(f,n=256)=>{const c=document.createElement('canvas');c.width=c.height=n;f(c.getContext('2d'),n);const t=new V.CanvasTexture(c);t.anisotropy=4;return t};
 const rnd=(s=>()=>(s=(s*16807)%2147483647)/2147483647)(12345);
 const tex=(k)=>{if(TX[k])return TX[k];let t=null;
  if(k==='ocean')t=cnv((x,n)=>{const g=x.createLinearGradient(0,0,n,n);g.addColorStop(0,'#5fd0ff');g.addColorStop(1,'#0d4fb8');x.fillStyle=g;x.fillRect(0,0,n,n);
    x.strokeStyle='rgba(255,255,255,.55)';x.lineWidth=5;for(let y=30;y<n;y+=46){x.beginPath();for(let i=0;i<=n;i+=8)x.lineTo(i,y+Math.sin(i/22+y)*7);x.stroke()}});
  else if(k==='candy')t=cnv((x,n)=>{x.fillStyle='#fff4fa';x.fillRect(0,0,n,n);x.fillStyle='#ff5fa8';x.save();x.translate(n/2,n/2);x.rotate(Math.PI/4);for(let i=-n;i<n;i+=44)x.fillRect(i,-n,20,2*n);x.restore();
    x.fillStyle='rgba(255,255,255,.35)';x.fillRect(0,0,n,n*.18)});
  else if(k==='emerald')t=cnv((x,n)=>{x.fillStyle='#0c7a40';x.fillRect(0,0,n,n);const c=n/2;for(let i=0;i<8;i++){const a=i*Math.PI/4;x.beginPath();x.moveTo(c,c);x.lineTo(c+Math.cos(a)*n,c+Math.sin(a)*n);x.lineTo(c+Math.cos(a+Math.PI/4)*n,c+Math.sin(a+Math.PI/4)*n);x.closePath();
    x.fillStyle=['#18b862','#0f8e4b','#2ad17a','#0b6e39'][i%4];x.fill()}x.fillStyle='rgba(200,255,220,.35)';x.fillRect(c-40,c-40,80,80)});
  else if(k==='frost')t=cnv((x,n)=>{const g=x.createRadialGradient(n/2,n/2,10,n/2,n/2,n*.75);g.addColorStop(0,'#f4fcff');g.addColorStop(1,'#8fd3ff');x.fillStyle=g;x.fillRect(0,0,n,n);
    x.strokeStyle='rgba(255,255,255,.85)';x.lineWidth=2.5;const br=(X,Y,a,L,d)=>{if(d>3||L<6)return;const X2=X+Math.cos(a)*L,Y2=Y+Math.sin(a)*L;x.beginPath();x.moveTo(X,Y);x.lineTo(X2,Y2);x.stroke();br(X2,Y2,a-.6,L*.55,d+1);br(X2,Y2,a+.6,L*.55,d+1);br(X2,Y2,a,L*.6,d+1)};
    [[30,30],[226,40],[40,220],[220,215]].forEach(([X,Y])=>{for(let i=0;i<6;i++)br(X,Y,i*Math.PI/3,26,0)})});
  else if(k==='neonE')t=cnv((x,n)=>{x.fillStyle='#000';x.fillRect(0,0,n,n);x.shadowColor='#3ff6ff';x.shadowBlur=14;x.strokeStyle='#3ff6ff';x.lineWidth=7;x.strokeRect(16,16,n-32,n-32);
    x.lineWidth=2;x.strokeStyle='#ff3fd0';x.shadowColor='#ff3fd0';x.strokeRect(32,32,n-64,n-64)});
  else if(k==='gold')t=cnv((x,n)=>{const g=x.createLinearGradient(0,0,n,n);g.addColorStop(0,'#fff0a8');g.addColorStop(.45,'#f2b52c');g.addColorStop(1,'#a8690c');x.fillStyle=g;x.fillRect(0,0,n,n);
    x.globalAlpha=.18;for(let i=0;i<n;i+=3){x.fillStyle=rnd()>.5?'#fff':'#7a4a00';x.fillRect(0,i,n,1)}x.globalAlpha=1});
  else if(k==='lava'||k==='lavaE'){const C=document.createElement('canvas');C.width=C.height=256;const X=C.getContext('2d');X.fillStyle='#000';X.fillRect(0,0,256,256);
    X.strokeStyle='#fff';X.lineCap='round';const cr=(x0,y0,a,L,wd)=>{let px=x0,py=y0;for(let i=0;i<9;i++){a+=(rnd()-.5)*1.1;const nx=px+Math.cos(a)*L,ny=py+Math.sin(a)*L;X.lineWidth=wd;X.beginPath();X.moveTo(px,py);X.lineTo(nx,ny);X.stroke();if(rnd()<.3&&wd>2)cr(nx,ny,a+(rnd()>.5?1:-1),L*.7,wd*.6);px=nx;py=ny;wd*=.88}};
    for(let i=0;i<7;i++)cr(rnd()*256,rnd()*256,rnd()*6.28,22,7);
    const crack=C;
    TX.lava=cnv((x,n)=>{x.fillStyle='#2a1612';x.fillRect(0,0,n,n);for(let i=0;i<900;i++){x.fillStyle=rnd()>.5?'rgba(0,0,0,.35)':'rgba(120,60,40,.25)';x.fillRect(rnd()*n,rnd()*n,3,3)}
     x.globalCompositeOperation='lighter';x.filter='blur(3px)';x.globalAlpha=.9;x.drawImage(crack,0,0);x.filter='none';x.globalAlpha=1;
     const id=x.getImageData(0,0,n,n),d=id.data;for(let i=0;i<d.length;i+=4){const v=d[i];if(v>80){d[i]=255;d[i+1]=Math.min(255,60+v*.6);d[i+2]=20}}x.putImageData(id,0,0)});
    TX.lavaE=cnv((x,n)=>{x.fillStyle='#000';x.fillRect(0,0,n,n);x.filter='blur(4px)';x.drawImage(crack,0,0);x.filter='none';x.globalCompositeOperation='lighter';x.drawImage(crack,0,0);
     const id=x.getImageData(0,0,n,n),d=id.data;for(let i=0;i<d.length;i+=4){const v=d[i];d[i]=v;d[i+1]=v*.45;d[i+2]=v*.05}x.putImageData(id,0,0)});t=TX[k]}
  else if(k==='galaxy'||k==='galaxyE'){const stars=[];for(let i=0;i<120;i++)stars.push([rnd()*256,rnd()*256,rnd()*1.6+.4,rnd()]);
    TX.galaxy=cnv((x,n)=>{x.fillStyle='#0b0820';x.fillRect(0,0,n,n);[['#5b2bd9',80,90,110],['#d92b9a',190,170,90],['#2b7bd9',150,60,70]].forEach(([c,X,Y,r])=>{const g=x.createRadialGradient(X,Y,0,X,Y,r);g.addColorStop(0,c+'cc');g.addColorStop(1,c+'00');x.fillStyle=g;x.fillRect(0,0,n,n)});
     stars.forEach(([X,Y,r])=>{x.fillStyle='#fff';x.beginPath();x.arc(X,Y,r,0,7);x.fill()})});
    TX.galaxyE=cnv((x,n)=>{x.fillStyle='#000';x.fillRect(0,0,n,n);[['#3a1a90',80,90,110],['#901a66',190,170,90]].forEach(([c,X,Y,r])=>{const g=x.createRadialGradient(X,Y,0,X,Y,r);g.addColorStop(0,c);g.addColorStop(1,'#000');x.globalCompositeOperation='lighter';x.fillStyle=g;x.fillRect(0,0,n,n)});
     stars.forEach(([X,Y,r,b])=>{x.fillStyle='rgba(255,255,255,'+(.5+b*.5)+')';x.beginPath();x.arc(X,Y,r*1.3,0,7);x.fill()})});t=TX[k]}
  else if(k==='dragon')t=cnv((x,n)=>{x.fillStyle='#0e3d24';x.fillRect(0,0,n,n);const s=64;for(let r=0;r<n/s*2+2;r++)for(let c=-1;c<n/s+1;c++){const X=c*s+(r%2?s/2:0),Y=r*s*.55;
    const g=x.createRadialGradient(X,Y-6,2,X,Y,s*.62);g.addColorStop(0,'#5fe08a');g.addColorStop(.7,'#1f8a4a');g.addColorStop(1,'#0b3b20');x.fillStyle=g;x.beginPath();x.arc(X,Y,s*.55,0,Math.PI);x.fill();
    x.strokeStyle='#e8c25a';x.lineWidth=3;x.beginPath();x.arc(X,Y,s*.55,0,Math.PI);x.stroke()}});
  else if(k==='diamond')t=cnv((x,n)=>{x.fillStyle='#dff4ff';x.fillRect(0,0,n,n);const c=n/2;for(let i=0;i<12;i++){const a=i*Math.PI/6;x.beginPath();x.moveTo(c,c);x.lineTo(c+Math.cos(a)*n,c+Math.sin(a)*n);x.lineTo(c+Math.cos(a+Math.PI/6)*n,c+Math.sin(a+Math.PI/6)*n);x.closePath();
    x.fillStyle=['#ffffff','#8fcaff','#ffd0f4','#b6f4ff','#d6c2ff','#fff1b8'][i%6];x.fill();x.strokeStyle='rgba(255,255,255,.95)';x.lineWidth=2;x.stroke()}x.strokeStyle='rgba(255,255,255,.9)';x.lineWidth=3;x.strokeRect(10,10,n-20,n-20)});
  else if(k==='prism')t=cnv((x,n)=>{const g=x.createLinearGradient(0,0,n,n);['#ff5a5a','#ffb84a','#fff35a','#5aff8a','#5ad2ff','#a05aff','#ff5ad8'].forEach((c,i,a)=>g.addColorStop(i/(a.length-1),c));x.fillStyle=g;x.fillRect(0,0,n,n);
    x.fillStyle='rgba(255,255,255,.35)';x.fillRect(0,0,n,n*.22)});
  return TX[k]=t};
 /* ---------- materials ---------- */
 const STD=(o)=>new V.MeshStandardMaterial(o);
 function mats(id){const c=(h)=>new V.Color(h);switch(id){
  case 'ruby':return {b:STD({color:0xd0162f,roughness:.16,metalness:.35,emissive:0x40000a}),p:STD({color:0xffd34a,roughness:.3,metalness:.8,emissive:0x5a3a00})};
  case 'ocean':return {b:STD({map:tex('ocean'),roughness:.2,metalness:.15}),p:STD({color:0xffffff,roughness:.3,emissive:0x335577})};
  case 'candy':return {b:STD({map:tex('candy'),roughness:.35,metalness:.05}),p:STD({color:0x6b3a1e,roughness:.5})};
  case 'emerald':return {b:STD({map:tex('emerald'),roughness:.1,metalness:.4,emissive:0x022a12}),p:STD({color:0xffd34a,roughness:.3,metalness:.8,emissive:0x4a3000})};
  case 'frost':return {b:STD({map:tex('frost'),roughness:.15,metalness:.1,emissive:0x2a6a9a,emissiveIntensity:.3}),p:STD({color:0x2a8fd9,roughness:.2,metalness:.3,emissive:0x0a4a8a,emissiveIntensity:.6})};
  case 'neon':return {b:STD({color:0x0b0b16,roughness:.3,metalness:.4,emissive:0xffffff,emissiveMap:tex('neonE'),emissiveIntensity:1.2}),p:STD({color:0xff3fd0,emissive:0xff3fd0,emissiveIntensity:1.1})};
  case 'gold':return {b:STD({map:tex('gold'),roughness:.22,metalness:.65,emissive:0x5a3a00,emissiveIntensity:.5}),p:STD({color:0x2a1600,roughness:.4,metalness:.3})};
  case 'lava':return {b:STD({map:tex('lava'),roughness:.8,metalness:.1,emissive:0xffffff,emissiveMap:tex('lavaE'),emissiveIntensity:1.3}),p:STD({color:0xffb020,emissive:0xff7a00,emissiveIntensity:1.2}),pulse:1};
  case 'obsidian':return {b:STD({color:0x14101c,roughness:.08,metalness:.55}),p:STD({color:0x7a2ad9,emissive:0x8a2aff,emissiveIntensity:.75})};
  case 'galaxy':return {b:STD({map:tex('galaxy'),roughness:.25,metalness:.2,emissive:0xffffff,emissiveMap:tex('galaxyE'),emissiveIntensity:.9}),p:STD({color:0xffffff,emissive:0xffffff,emissiveIntensity:1})};
  case 'dragon':return {b:STD({map:tex('dragon'),roughness:.35,metalness:.35,emissive:0x05200f}),p:STD({color:0xff5a10,emissive:0xff3a00,emissiveIntensity:1.1}),aura:0xffa040};
  case 'diamond':return {b:STD({map:tex('diamond'),roughness:.04,metalness:.15,emissive:0x6fb8ff,emissiveIntensity:.2}),p:STD({color:0x1aa8ff,roughness:.1,metalness:.5,emissive:0x0a7ad9,emissiveIntensity:.9}),aura:0xbfe9ff};
  case 'prism':return {b:STD({map:tex('prism'),roughness:.15,metalness:.25,emissive:0xffffff,emissiveIntensity:.18}),p:STD({color:0xffffff,emissive:0xffffff,emissiveIntensity:.9}),aura:0xffffff,hue:1};
  default:return {b:STD({color:0xfff3d6,roughness:.3,metalness:.15}),p:STD({color:0x8e1414,roughness:.4,metalness:0,emissive:0x8e1414,emissiveIntensity:.15})}}}
 const MC={};const M=id=>MC[id]||(MC[id]=mats(id));
 /* rounded cube with proper per-face UVs (so a picture sits on every face) — same size as the old die body */
 function rbox(s,r,n){const g=new V.BoxGeometry(s,s,s,n,n,n),p=g.attributes.position,no=g.attributes.normal,h=s/2-r,v=new V.Vector3(),q=new V.Vector3();
  for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i);q.set(Math.max(-h,Math.min(h,v.x)),Math.max(-h,Math.min(h,v.y)),Math.max(-h,Math.min(h,v.z)));
   const d=v.clone().sub(q);if(d.lengthSq()>1e-9){d.normalize();no.setXYZ(i,d.x,d.y,d.z);v.copy(q).addScaledVector(d,r)}p.setXYZ(i,v.x,v.y,v.z)}
  p.needsUpdate=true;no.needsUpdate=true;return g}
 const GEO=rbox(.9,.17,6);
 function aura(col){const n=36,g=new V.BufferGeometry(),a=new Float32Array(n*3);for(let i=0;i<n;i++){const t=i/n*Math.PI*2,r=.72+Math.random()*.18;a[i*3]=Math.cos(t)*r;a[i*3+1]=(Math.random()-.5)*.9;a[i*3+2]=Math.sin(t)*r}
  g.setAttribute('position',new V.BufferAttribute(a,3));const sp=cnv((x,n2)=>{const gr=x.createRadialGradient(n2/2,n2/2,0,n2/2,n2/2,n2/2);gr.addColorStop(0,'#fff');gr.addColorStop(.3,'rgba(255,255,255,.8)');gr.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=gr;x.fillRect(0,0,n2,n2)},32);
  const P=new V.Points(g,new V.PointsMaterial({color:col,size:.13,map:sp,transparent:true,depthWrite:false,blending:V.AdditiveBlending}));P.userData.dAura=1;return P}
 /* dress a die group: [0] = body, the rest = pips (+ our aura) */
 function dress(G,id){const m=M(id),body=G.children[0];if(!body)return;if(body.geometry!==GEO){body.geometry=GEO}body.material=m.b;
  G.children.forEach((c,i)=>{if(i>0&&c.isMesh&&!c.userData.dAura)c.material=m.p});
  let au=G.children.find(c=>c.userData.dAura);if(m.aura){if(!au){au=aura(m.aura);G.add(au)}au.material.color.set(m.aura);au.visible=true}else if(au)au.visible=false;
  G.userData.dSkin=id}
 /* ---------- who's rolling → that player's skin ---------- */
 const hs=t=>{let h=11;for(const c of String(t))h=(h*31+c.charCodeAt(0))%1000003;return h};
 function aiD(n){const k=hs('d'+n);if(k%100<50)return 'classic';const L=SK.filter(s=>s[2]<=(k%100<85?1:k%100<97?2:3));return L[k%L.length][0]}
 const skinOf=k=>{try{const p=P&&P[k];if(!p)return 'classic';if(k===0&&!window.__watching)return mine();return BY[p.dice]?p.dice:'classic'}catch(e){return 'classic'}};
 let want='classic';
 const _in=init;init=function(){const r=_in.apply(this,arguments);try{if(!window.__watching&&P&&P[0]){P[0].dice=mine();let L=null;try{L=window.__LIVE&&__LIVE()}catch(e){}if(P[1]&&!(L&&L.mid)&&!P[1].dice)P[1].dice=aiD(P[1].name)}}catch(e){}return r};
 const sync=force=>{try{const k=typeof cur==='number'?cur:0;want=skinOf(k);if(DIE.userData.dSkin!==want&&(force||(window.__dV||0)<.05))dress(DIE,want)}catch(e){}};
 if(typeof roll==='function'){const _r=roll;const rw=function(){sync(true);return _r.apply(this,arguments)};rw.__lv=_r.__lv;rw.__o=_r.__o||_r;roll=rw}
 setInterval(()=>sync(false),150);
 /* little life: lava pulses, prism shifts colour, auras turn */
 let t0=performance.now();(function an(){requestAnimationFrame(an);try{const id=DIE.userData.dSkin;if(!id||(window.__dV||0)<.02)return;const m=M(id),t=(performance.now()-t0)/1000;
   if(m.pulse)m.b.emissiveIntensity=1+Math.sin(t*3)*.45;if(m.hue){m.b.color.setHSL((t*.12)%1,.85,.72);m.p.emissive.setHSL((t*.12+.5)%1,1,.6)}
   const au=DIE.children.find(c=>c.userData.dAura);if(au&&au.visible){au.rotation.y=t*1.2;au.material.opacity=.7+Math.sin(t*5)*.3}}catch(e){}})();
 sync(true);

 /* ---------- previews for the picker (drawn once with a tiny renderer) ---------- */
 const PV={};
 function previews(){if(Object.keys(PV).length===SK.length)return PV;let R2;try{R2=new V.WebGLRenderer({alpha:true,antialias:true,preserveDrawingBuffer:true})}catch(e){return PV}
  R2.setPixelRatio(1);R2.setSize(160,160);try{R2.outputEncoding=__3.R.outputEncoding}catch(e){}
  const S=new V.Scene();S.add(new V.AmbientLight(0xffffff,.55));const d1=new V.DirectionalLight(0xffffff,.95);d1.position.set(2,4,3);S.add(d1);const d2=new V.DirectionalLight(0xffe2b0,.35);d2.position.set(-3,1,-2);S.add(d2);
  const cam=new V.PerspectiveCamera(30,1,.1,20);cam.position.set(1.9,1.7,2.3);cam.lookAt(0,0,0);
  const G=DIE.clone();G.children=G.children.filter(c=>!c.userData.dAura);G.children.forEach(c=>{c.material=c.material});G.traverse(o=>{o.matrixAutoUpdate=true;o.visible=true;o.frustumCulled=false});G.position.set(0,0,0);G.scale.setScalar(1);
  /* show 1 on top, 2 and 3 to the camera */
  G.quaternion.identity();G.rotation.set(0,-.25,0);S.add(G);
  SK.forEach(s=>{try{dress(G,s[0]);const au=G.children.find(c=>c.userData.dAura);if(au)au.scale.setScalar(.9);R2.render(S,cam);PV[s[0]]=R2.domElement.toDataURL('image/png')}catch(e){}});
  try{R2.dispose();R2.forceContextLoss()}catch(e){}return PV}
 window.__dicePv=id=>previews()[id]||'';

 /* ---------- Edit profile → Dice tab ---------- */
 const st=document.createElement('style');st.textContent=`
#menu .pfe .dcs{display:grid;grid-template-columns:repeat(3,1fr);gap:7px;max-height:min(46vh,380px);overflow:auto;padding:4px 2px 6px;margin:4px 0 2px}
#menu .pfe .dcs button{position:relative;border:0;padding:4px 2px 6px;border-radius:14px;cursor:pointer;background:linear-gradient(180deg,#5a3418,#3e220e);box-shadow:inset 0 0 0 1.5px #d79a3a,inset 0 0 10px rgba(0,0,0,.45)}
#menu .pfe .dcs button img{width:72%;aspect-ratio:1;display:block;margin:0 auto;filter:drop-shadow(0 3px 3px rgba(0,0,0,.5))}
#menu .pfe .dcs button b{display:block;font:400 13px/1.1 'Lilita One',system-ui,sans-serif;color:#fff3dc;-webkit-text-stroke:2px rgba(0,0,0,.5);paint-order:stroke fill}
#menu .pfe .dcs button small{display:block;font:700 9.5px/1.15 system-ui;color:#e8cfa0;margin-top:2px;padding:0 3px}
#menu .pfe .dcs button .rr{display:inline-block;margin-top:2px;padding:0 6px 1px;border-radius:8px;font:400 10px/1.3 'Lilita One',system-ui;color:#fff;-webkit-text-stroke:1.5px rgba(0,0,0,.45);paint-order:stroke fill}
#menu .pfe .dcs .r1 .rr{background:#9a6a38}#menu .pfe .dcs .r2 .rr{background:#2f7fd6}#menu .pfe .dcs .r3 .rr{background:#8a4cd6}
#menu .pfe .dcs .r4 .rr{background:linear-gradient(110deg,#c98a12,#ffd75a,#fff3b0,#ffd75a,#c98a12);background-size:220% 100%;animation:ttlG 2.6s linear infinite;color:#fff6cf;-webkit-text-stroke:1.5px #6a3d00}
#menu .pfe .dcs .r4{box-shadow:inset 0 0 0 1.5px #ffe27a,inset 0 0 14px rgba(255,200,60,.35)}
#menu .pfe .dcs button.on{box-shadow:inset 0 0 0 2.5px #ffe27a,0 0 12px #ffd34a}
#menu .pfe .dcs button.on::after{content:'✔';position:absolute;top:3px;right:6px;font:400 15px 'Lilita One',system-ui;color:#7dff8a;-webkit-text-stroke:2px #0a3a12;paint-order:stroke fill}
#menu .pfe .dcs button.lk img{filter:grayscale(1) brightness(.55)}#menu .pfe .dcs button.lk{cursor:default}
#menu .pfe .dcs button.lk i{position:absolute;top:22%;left:50%;transform:translateX(-50%);font:normal 20px/1 system-ui;font-style:normal}
#menu .pfe .pav.dpv{background:radial-gradient(circle,#4a2d14,#1e140b)!important}#menu .pfe .pav.dpv img{object-fit:contain!important;transform:scale(.92)}`;document.head.appendChild(st);
 let DM=false;
 const _ep=window.__pfEditPic;
 window.__pfEditPic=function(t){if(t==='dice'){DM=true;_ep.call(this,'pic')}else{DM=false;_ep.apply(this,arguments)}try{deco()}catch(e){console.warn('dice tab',e)}};
 function deco(){const box=document.querySelector('#menu .mpop .pfe');if(!box)return;const tabs=box.querySelector('.pft');if(!tabs)return;
  if(!tabs.querySelector('.dct')){const b=document.createElement('button');b.className='dct';b.textContent=tr('Dice');b.onclick=e=>{e.stopPropagation();window.__pfEditPic('dice')};tabs.appendChild(b)}
  const dt=tabs.querySelector('.dct');if(!DM){dt.classList.remove('on');return}
  tabs.querySelectorAll('button').forEach(b=>b.classList.toggle('on',b===dt));
  const pv=previews(),cur0=mine();
  const pav=box.querySelector('.pav');if(pav){pav.classList.add('dpv');const im=pav.querySelector('img');if(im&&pv[cur0])im.src=pv[cur0]}
  const list=box.querySelector('.pics')||box.querySelector('.frs');const note=box.querySelector('.pfn');
  const g=document.createElement('div');g.className='dcs';
  g.innerHTML=SK.map(s=>{const ok=has(s[0]),[v,n]=prog(s),a=achOf(s);
   return '<button class="r'+s[2]+(ok?'':' lk')+(cur0===s[0]?' on':'')+'" data-id="'+s[0]+'"><img alt="" src="'+(pv[s[0]]||'')+'">'+(ok?'':'<i>🔒</i>')+'<b>'+esc(tr(s[1]))+'</b><span class="rr">'+tr(RN[s[2]])+'</span>'+
    (ok?'':'<small>'+esc(a?tr(a[2]):'')+' · '+Math.min(v,n)+' / '+n+'</small>')+'</button>'}).join('');
  g.querySelectorAll('button').forEach(b=>b.onclick=e=>{e.stopPropagation();const id=b.dataset.id;if(!has(id))return;SV.dice=id;try{sv()}catch(x){}try{window.S&&S(880,.06)}catch(x){}
   const sc=g.scrollTop;window.__pfEditPic('dice');const g2=document.querySelector('#menu .pfe .dcs');if(g2)g2.scrollTop=sc});
  if(list)list.replaceWith(g);else box.insertBefore(g,box.querySelector('.us2'));
  if(note)note.textContent=allAccess()?tr('You have every dice skin.'):tr('Unlock more dice by reaching achievement levels. Your dice shows when you roll — online opponents see it too.')}
 /* Arabic */
 try{const A=window.__ARD;if(A){const add=(k,v)=>{if(!A[k])A[k]=v};[['Dice','النرد'],['Classic','كلاسيكي'],['Ruby','ياقوت'],['Ocean','المحيط'],['Candy','حلوى'],['Emerald','زمرد'],['Frost','صقيع'],['Neon','نيون'],['Golden','ذهبي'],
   ['Lava','حمم'],['Obsidian','سبج'],['Galaxy','مجرة'],['Dragon','تنين'],['Diamond','ألماس'],['Prism','منشور'],['Common','عادي'],['Rare','نادر'],['Epic','ملحمي'],['Legendary','أسطوري'],
   ['You have every dice skin.','لديك كل أشكال النرد.'],['Unlock more dice by reaching achievement levels. Your dice shows when you roll — online opponents see it too.','افتح المزيد من النرد بالوصول إلى مستويات الإنجازات. يظهر نردك عندما ترمي — ويراه خصومك أونلاين أيضاً.']].forEach(([k,v])=>add(k,v))}}catch(e){}
})();
