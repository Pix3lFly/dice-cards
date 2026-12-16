/* v5 (16 Dec 18:27, Pix): new Knight attack shot (all boards, all Knight skins). The old one was a yellow ring arc with a blue ball
   in the middle — gone. Now: a sword slash wave of light — a sharp crescent (thick in the middle, needle-thin tips) in icy blue
   with a white-hot leading edge, a soft glow around it and a smaller echo crescent just behind, leaving a pale blue sparkle trail.
   It flies the same path as before (v3_8 attack(): faces the target, grows a little on the way). Built here; v3_8's shot('k')
   calls window.__kSlash(V) (patch "knight slash shot" in dev/patches.py). */
(function(){
 const VS='varying vec2 vU;void main(){vU=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}';
 /* uv.x = along the blade (-1 tip … 1 tip), uv.y = 0 inner edge … 1 leading (outer) edge */
 const FS='uniform float uA;uniform float uG;varying vec2 vU;void main(){float s=abs(vU.x),t=vU.y;'+
  'float tip=1.0-smoothstep(.55,1.0,s);'+
  'float body=smoothstep(0.0,.35,t)*(1.0-smoothstep(.97,1.0,t));'+
  'vec3 c=mix(vec3(.18,.55,1.0),vec3(.62,.9,1.0),smoothstep(.2,.7,t));c=mix(c,vec3(1.0),smoothstep(.72,.95,t));'+
  'float a=mix(body*tip,(1.0-abs(t-.6)*1.6)*tip,uG);gl_FragColor=vec4(c,clamp(a,0.0,1.0)*uA);}';
 let GEO=null;
 function crescent(V){if(GEO)return GEO;const N=36,R=.62,pos=[],uv=[],idx=[];
  for(let i=0;i<=N;i++){const s=i/N*2-1,a=s*1.25,w=.24*(1-s*s)+.012;/* thickness: widest in the middle, sharp tips */
   const ca=Math.cos(a),sa=Math.sin(a);
   /* plane: x = across, z = forward (bulges towards the target); centred so the middle of the blade is at the origin */
   pos.push(sa*(R-w),0,ca*(R-w)-R+.08, sa*R,0,ca*R-R+.08);uv.push(s,0,s,1);
   if(i<N){const b=i*2;idx.push(b,b+1,b+2,b+1,b+3,b+2)}}
  const g=new V.BufferGeometry();g.setAttribute('position',new V.Float32BufferAttribute(pos,3));g.setAttribute('uv',new V.Float32BufferAttribute(uv,2));g.setIndex(idx);GEO=g;return g}
 function mat(V,a,glow,add){const m=new V.ShaderMaterial({uniforms:{uA:{value:a},uG:{value:glow}},vertexShader:VS,fragmentShader:FS,transparent:true,depthWrite:false,side:V.DoubleSide,blending:add?V.AdditiveBlending:V.NormalBlending,fog:false});m.userData.__ct=1;return m}
 window.__kSlash=function(V){const out=new V.Group(),g=new V.Group();out.add(g);
  const geo=crescent(V);
  const glow=new V.Mesh(geo,mat(V,.55,1,true));glow.scale.set(1.2,1,1.45);glow.position.z=-.03;g.add(glow);
  const main=new V.Mesh(geo,mat(V,.95,0,false));g.add(main);
  const echo=new V.Mesh(geo,mat(V,.42,0,false));echo.scale.set(.74,1,.74);echo.position.z=-.34;g.add(echo);
  [glow,main,echo].forEach(m=>{m.renderOrder=6;m.frustumCulled=false});
  /* the blade lies across the flight direction (wide sideways, bulging towards the target), tilted like a diagonal sword swing */
  g.rotation.z=window.__kSlashTilt!=null?window.__kSlashTilt:.5;g.scale.setScalar(window.__kSlashS||1.7);
  out.userData={col:0xbfe8ff,arc:.25,spd:11,face:1,tr:.1,kslash:1};
  return out};
})();
