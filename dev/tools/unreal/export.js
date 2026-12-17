async()=>{
 const G=__3,S=G.S,T=THREE;
 const vis=o=>{for(let x=o;x;x=x.parent){if(!x.visible)return false}return true};
 const isHero=o=>{for(let x=o;x;x=x.parent){if(G.H.includes(x))return true}return false};
 const out=new T.Scene();let n=0,skipped={};
 S.updateMatrixWorld(true);
 S.traverse(o=>{
  if(!o.isMesh||o.isSkinnedMesh||!vis(o)||isHero(o))return;
  const m=Array.isArray(o.material)?o.material[0]:o.material;if(!m){return}
  let um=null;if(m.isShaderMaterial&&m.side!==T.BackSide&&m.uniforms){for(const k in m.uniforms){const v=m.uniforms[k]&&m.uniforms[k].value;if(v&&v.isTexture&&v.image){um=v;break}}}
  if((m.isShaderMaterial&&!um)||m.side===T.BackSide||m.blending===T.AdditiveBlending||(m.transparent&&m.opacity<.35)){skipped[m.type]=(skipped[m.type]||0)+1;return}
  const g=o.geometry.clone();g.applyMatrix4(o.matrixWorld);if(!g.attributes.position)return;g.computeBoundingBox();const sz=g.boundingBox.getSize(new T.Vector3());if(Math.max(sz.x,sz.y,sz.z)>40){skipped['big '+(o.name||m.type)+' '+Math.round(Math.max(sz.x,sz.y,sz.z))]=1;return}
  let nm;
  if(um)nm=new T.MeshStandardMaterial({map:um,roughness:.8,metalness:0});
  else if(m.isMeshBasicMaterial)nm=new T.MeshStandardMaterial({map:m.map||null,color:m.color.clone(),roughness:.85,metalness:0,transparent:m.transparent,alphaTest:m.alphaTest||0,vertexColors:m.vertexColors});
  else nm=new T.MeshStandardMaterial({map:m.map||null,color:(m.color||new T.Color(1,1,1)).clone(),roughness:m.roughness!=null?m.roughness:.8,metalness:m.metalness||0,
     emissive:(m.emissive||new T.Color(0,0,0)).clone(),emissiveMap:m.emissiveMap||null,transparent:m.transparent,alphaTest:m.alphaTest||0,vertexColors:m.vertexColors});
  (window.__inf=window.__inf||[]).push([o.name,o.parent&&o.parent.name,o.isInstancedMesh?'INST'+o.count:'',m.type,!!m.map,g.boundingBox.getCenter(new T.Vector3()).toArray().map(v=>+v.toFixed(1)),sz.toArray().map(v=>+v.toFixed(1)),g.attributes.position.count].join(' '));const mm=new T.Mesh(g,nm);mm.name='DC_'+(o.name||o.parent&&o.parent.name||'part')+'_'+(n++);out.add(mm)});
 // camera markers
 const cp=G.cam.position.clone(),dir=new T.Vector3();G.cam.getWorldDirection(dir);
 const box=new T.Box3();out.children.forEach(c=>box.expandByObject(c));const ctr=box.getCenter(new T.Vector3());
 const t=cp.clone().add(dir.multiplyScalar(cp.distanceTo(ctr)));
 const mk=(name,p)=>{const k=new T.Mesh(new T.BoxGeometry(.02,.02,.02).translate(p.x,p.y,p.z),new T.MeshBasicMaterial({color:0xff00ff}));k.name=name;out.add(k)};
 mk('CAM_POS',cp);mk('CAM_TGT',t);
 // heroes: bounding boxes of the game heroes
 const hb=G.H.map(h=>{const b=new T.Box3();h.traverse(x=>{if(x.isMesh&&vis(x)&&!(x.material&&x.material.side===T.BackSide))b.expandByObject(x)});const q=new T.Quaternion();h.getWorldQuaternion(q);return {min:b.min.toArray(),max:b.max.toArray(),q:q.toArray()}});
 hb.forEach((H,i)=>mk('HERO_'+['knight','vampire'][i],new T.Vector3((H.min[0]+H.max[0])/2,(H.min[1]+H.max[1])/2,(H.min[2]+H.max[2])/2)));
 const ex=new T.GLTFExporter();
 const glb=await new Promise(r=>ex.parse(out,r,{binary:true,maxTextureSize:2048}));
 const b64=a=>{let s='';const u=new Uint8Array(a);for(let i=0;i<u.length;i+=32768)s+=String.fromCharCode.apply(null,u.subarray(i,i+32768));return btoa(s)};
 // rigged heroes, placed like the game heroes
 const hero=async(key,i)=>{const bin=await (await fetch('ue/'+key+'_raw.glb')).arrayBuffer();
  const gl=await new Promise((r,j)=>new T.GLTFLoader().parse(bin,'',r,j));const root=gl.scene;root.updateMatrixWorld(true);
  const b=new T.Box3();root.traverse(x=>{if(x.isBone)b.expandByPoint(x.getWorldPosition(new T.Vector3()))});b.max.y+=(b.max.y-b.min.y)*.12;const h=b.max.y-b.min.y,H=hb[i],tgtH=H.max[1]-H.min[1];const sc=tgtH/h;
  const wrap=new T.Group();wrap.name='HERO_'+key;wrap.add(root);root.scale.multiplyScalar(sc);
  const c=b.getCenter(new T.Vector3());root.position.set(-c.x*sc,-b.min.y*sc,-c.z*sc);
  wrap.position.set((H.min[0]+H.max[0])/2,H.min[1],(H.min[2]+H.max[2])/2);wrap.quaternion.fromArray(H.q);
  const sc2=new T.Scene();sc2.add(wrap);sc2.updateMatrixWorld(true);
  const g=await new Promise(r=>ex.parse(sc2,r,{binary:true,animations:gl.animations,maxTextureSize:2048}));return {b64:b64(g),anims:gl.animations.map(a=>a.name)}};
 const rs={};for(const [k,i] of [['knight',0],['vampire',1]]){try{rs[k]=await hero(k,i)}catch(e){rs[k]='ERR '+e}}
 return {inf:window.__inf,scene:b64(glb),n,skipped,heroes:Object.fromEntries(Object.entries(rs).map(([k,v])=>[k,v&&v.b64?{b64:v.b64,anims:v.anims}:String(v)])),hb,cam:[cp.toArray(),t.toArray()],fov:G.cam.fov};
}
