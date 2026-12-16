/* v5 (9 Dec, Pix): "Test board: final game board polish — do whatever you feel would make the board look more polished, only in the Test
   board. Don't change how the board / game works or the sizes of anything. List the changes so I can keep or revert each."
   Everything here runs only while window.__TB() is true (owner + Test board) and is undone when it isn't. Each part has its own switch:
   window.__tbp = {grade, vig, motes, rim, glow} (set any to 0 to turn that part off).
   - grade: colour grade of the 3D view (a touch more saturation and contrast, very slightly warmer) — CSS filter on the board canvas
   - vig:   soft dark vignette at the screen edges so the eye goes to the board (above the 3D view, below the HUD and cards)
   - motes: ~70 slow golden light motes drifting over the board (additive points, no gameplay effect)
   - rim:   a warm back light + cool fill on the heroes and models, so they stand out from the board (two extra lights)
   - glow:  a soft breathing golden glow under the hero whose turn it is */
(function w(){const G=window.__3;if(!G||!G.S||!G.V||!G.H){setTimeout(w,700);return}try{
 const {S,V,H}=G,O=()=>Object.assign({grade:1,vig:1,motes:1,rim:1,glow:1},window.__tbp||{});
 let on=false,parts=null;
 const st=document.createElement('style');st.textContent=`
html.tbp-grade #cv{filter:saturate(1.12) contrast(1.06) brightness(1.02) sepia(.04)}
#tbpVig{position:absolute;inset:0;pointer-events:none;z-index:1;background:radial-gradient(ellipse 75% 70% at 50% 48%,transparent 55%,rgba(10,6,30,.38) 100%)}
`;document.head.appendChild(st);
 const dot=(()=>{const c=document.createElement('canvas');c.width=c.height=64;const x=c.getContext('2d'),g=x.createRadialGradient(32,32,0,32,32,32);g.addColorStop(0,'rgba(255,240,190,1)');g.addColorStop(.35,'rgba(255,210,120,.55)');g.addColorStop(1,'rgba(255,190,80,0)');x.fillStyle=g;x.fillRect(0,0,64,64);return new V.CanvasTexture(c)})();
 function build(){const o=O(),p={};
  if(o.grade)document.documentElement.classList.add('tbp-grade');
  if(o.vig){const gl=document.getElementById('gl');if(gl){const d=document.createElement('div');d.id='tbpVig';gl.appendChild(d);p.vig=d}}
  if(o.motes){const N=70,pos=new Float32Array(N*3),sd=[];for(let i=0;i<N;i++){const a=Math.random()*6.283,r=Math.sqrt(Math.random())*7;pos[i*3]=Math.cos(a)*r;pos[i*3+1]=.6+Math.random()*3.2;pos[i*3+2]=Math.sin(a)*r;sd.push([Math.random()*6.283,.15+Math.random()*.25])}
   const g=new V.BufferGeometry();g.setAttribute('position',new V.BufferAttribute(pos,3));const m=new V.PointsMaterial({map:dot,size:.16,transparent:true,depthWrite:false,blending:V.AdditiveBlending,opacity:.75,sizeAttenuation:true});
   const pts=new V.Points(g,m);pts.renderOrder=5;pts.frustumCulled=false;S.add(pts);p.motes={pts,sd,N}}
  if(o.rim){const a=new V.DirectionalLight(0xffc27a,.2);a.position.set(-6,5,-9);const b=new V.DirectionalLight(0x8fb6ff,.1);b.position.set(7,3,6);S.add(a);S.add(b);p.rim=[a,b]}
  if(o.glow){const c=document.createElement('canvas');c.width=c.height=128;const x=c.getContext('2d'),gr=x.createRadialGradient(64,64,0,64,64,64);gr.addColorStop(0,'rgba(255,214,110,.75)');gr.addColorStop(.5,'rgba(255,180,60,.28)');gr.addColorStop(1,'rgba(255,160,40,0)');x.fillStyle=gr;x.fillRect(0,0,128,128);
   const gm=new V.Mesh(new V.PlaneGeometry(1.5,1.5),new V.MeshBasicMaterial({map:new V.CanvasTexture(c),transparent:true,depthWrite:false,blending:V.AdditiveBlending}));gm.rotation.x=-Math.PI/2;gm.renderOrder=3;S.add(gm);p.glow=gm}
  return p}
 function tear(p){document.documentElement.classList.remove('tbp-grade');if(!p)return;if(p.vig)p.vig.remove();if(p.motes){S.remove(p.motes.pts);p.motes.pts.geometry.dispose();p.motes.pts.material.dispose()}if(p.rim)p.rim.forEach(l=>S.remove(l));if(p.glow){S.remove(p.glow);p.glow.geometry.dispose();p.glow.material.map.dispose();p.glow.material.dispose()}}
 let last=performance.now(),sig='';
 (function tick(){const t=performance.now(),dt=Math.min(.05,(t-last)/1000);last=t;
  const want=/* 16 Dec (Pix): Default board = Test board — on for both boards */true,s2=JSON.stringify(O());
  if(want!==on||(on&&s2!==sig)){tear(parts);parts=null;on=want;sig=s2;if(on)parts=build()}
  if(on&&parts){
   if(parts.motes){const a=parts.motes.pts.geometry.attributes.position,v=a.array;for(let i=0;i<parts.motes.N;i++){const d=parts.motes.sd[i];d[0]+=dt*.35;v[i*3]+=Math.cos(d[0])*dt*.12;v[i*3+2]+=Math.sin(d[0]*.8)*dt*.12;v[i*3+1]+=d[1]*dt*.25;if(v[i*3+1]>4.2){v[i*3+1]=.5;const an=Math.random()*6.283,r=Math.sqrt(Math.random())*7;v[i*3]=Math.cos(an)*r;v[i*3+2]=Math.sin(an)*r}}a.needsUpdate=true;parts.motes.pts.material.opacity=.55+.2*Math.sin(t/900)}
   if(parts.glow){const k=typeof cur!=='undefined'?cur:-1,h=H[k];if(h&&typeof over!=='undefined'&&!over){parts.glow.visible=true;parts.glow.position.set(h.position.x,h.position.y+.04,h.position.z);const s=1+.12*Math.sin(t/420);parts.glow.scale.set(s,s,s);parts.glow.material.opacity=.75+.25*Math.sin(t/420)}else parts.glow.visible=false}}
  requestAnimationFrame(tick)})();
}catch(e){console.warn('v5 tb polish',e)}})();
