/* v5 (16 Dec 18:06, Pix): TEST — the heroes' painted look (5ZE) on the bases and portals (18:43: tiles + island reverted).
   (17 Dec 00:07, Pix: now on ALL boards, like the Test board) Test board only (__TB()). Not on heroes, monsters, the bat, dice, tile items (chests, potions… = props), sky, water or effects.
   - outlines: the dark ink line becomes near-black and a little thicker; the thin bright edge just inside it (a glow-like band) is hidden;
   - lit models: same painted shading as the heroes (richer colour, contrast, 3 hard light steps with cool purple shadows,
     top highlight, darker silhouette edges, ink lines where the texture's colours change — lines on WebGL2 only);
   - unlit / custom-shaded parts: richer colour + contrast + the same ink lines.
   Materials are changed in place (onBeforeCompile) and put back when leaving the Test board. window.__bdlook=0 turns it off. */
(function w(){const G=window.__3;if(!G||!G.S||!G.V||!G.tiles||!G.tiles.length||typeof window.__TB!=='function'){setTimeout(w,800);return}try{
 const V=G.V,S=G.S;const K={ink:0x140a0e,inkMul:1.35};
 const on=()=>{try{return window.__bdlook!==0}catch(e){return false}};
 const LIT=`
{vec3 b4=diffuseColor.rgb;float L4=dot(b4,vec3(.299,.587,.114));
 b4=mix(vec3(L4),b4,1.38);b4=clamp((b4-.5)*1.12+.5,0.,1.);
 vec3 n4=normalize(normal);vec3 v4=normalize(vViewPosition);
 float d4=dot(n4,normalize(vec3(-.45,.6,.65)));
 float s4=d4>.25?1.0:(d4>-.2?.86:.72);
 vec3 c4=b4*mix(vec3(.62,.56,.84),vec3(1.0),(s4-.72)/.28)*1.14;
 c4+=vec3(.08,.07,.05)*smoothstep(.72,.9,d4);
 float r4=1.0-abs(dot(n4,v4));c4*=1.0-smoothstep(.62,.95,r4)*.22;
#if __VERSION__>=300
 float e4=length(vec2(dFdx(L4),dFdy(L4)));c4=mix(c4,vec3(.08,.04,.06),clamp((e4-.07)*2.6,0.,.35));
#endif
 gl_FragColor=vec4(min(c4,vec3(1.0)),gl_FragColor.a);}
`;
 const FLAT=`
{vec3 c4=gl_FragColor.rgb;float L4=dot(c4,vec3(.299,.587,.114));c4=mix(vec3(L4),c4,1.3);c4=clamp((c4-.5)*1.1+.5,0.,1.);
#if __VERSION__>=300
 float e4=length(vec2(dFdx(L4),dFdy(L4)));c4=mix(c4,vec3(.08,.04,.06),clamp((e4-.07)*2.6,0.,.3));
#endif
 gl_FragColor.rgb=c4;}
`;
 const done=new Set(),mats=new Set(),edges=new Set(),inks=new Set();
 function patch(m,lit){if(!m||m.userData.__bdp)return;m.userData.__bdp={ob:m.onBeforeCompile,ck:m.customProgramCacheKey};const ob=m.onBeforeCompile,ck=m.customProgramCacheKey?m.customProgramCacheKey.bind(m):null;
  m.onBeforeCompile=function(s,r){if(ob)ob.call(this,s,r);s.fragmentShader=s.fragmentShader.replace(/}\s*$/,(lit?LIT:FLAT)+'}')};m.customProgramCacheKey=()=>(ck?ck():'')+(lit?'bdL':'bdF');m.needsUpdate=true;mats.add(m)}
 function unpatch(m){const b=m.userData.__bdp;if(!b)return;m.onBeforeCompile=b.ob;if(b.ck)m.customProgramCacheKey=b.ck;else delete m.customProgramCacheKey;delete m.userData.__bdp;m.needsUpdate=true}
 const isInk=m=>m&&m.isShaderMaterial&&m.uniforms&&m.uniforms.uC&&m.uniforms.uW&&!m.uniforms.mp&&/gl_FragColor=vec4\(uC,1\.0\)/.test(m.fragmentShader||'');
 const isEdge=m=>m&&m.isShaderMaterial&&m.uniforms&&m.uniforms.mp&&m.uniforms.uT&&m.uniforms.uW&&m.side===V.BackSide;
 function skip(o){let p=o;const H=new Set(G.H||[]);while(p&&p!==S){if(H.has(p)||p===G.die||p.isSprite||p.isPoints)return true;const u=p.userData||{};if(u.__bat||u.rig||u.__k2d||u.__k1s||u.__k0s)return true;p=p.parent}return false}
 /* 16 Dec 18:43 (Pix): only the bases and the portals (tiles + island back to normal). Their models count as tile "props"
    (glb / __pcel), so those are included here. */
 /* 16 Dec 19:04 (Pix): bases back to normal; portals keep it; the items on the tiles (chests, potions, swords, shop, books, dragons…)
    get it too but with a much lighter outline (thinner, colour unchanged) */
 const roots=()=>{const r=[];try{(G.tiles||[]).forEach((o,i)=>{if(!o)return;if(typeof T!=='undefined'&&T[i]==='portal'){if(o.g)r.push([o.g,0])}else if(o.prop)r.push([o.prop,1])})}catch(e){}return r};
 function scan(){roots().forEach(([R,lite])=>R.traverse(o=>{if(!o.isMesh||done.has(o)||o.isSkinnedMesh)return;done.add(o);if(skip(o))return;
   const ms=Array.isArray(o.material)?o.material:[o.material];
   if(o.geometry&&o.geometry.boundingSphere==null)try{o.geometry.computeBoundingSphere()}catch(e){}
   const r=o.geometry&&o.geometry.boundingSphere?o.geometry.boundingSphere.radius*Math.max(o.scale.x,o.scale.y,o.scale.z):0;
   ms.forEach(m=>{if(!m)return;
    if(isInk(m)){if(!m.userData.__bdi){m.userData.__bdi=[m.uniforms.uW.value,m.uniforms.uC.value.getHex()];if(lite){m.uniforms.uW.value*=.55}else{m.uniforms.uW.value*=K.inkMul;m.uniforms.uC.value.setHex(K.ink)}inks.add(m)}return}
    if(isEdge(m)){if(o.__bdv==null){o.__bdv=o.visible;o.visible=false;edges.add(o)}return}
    if(m.transparent||m.blending!==V.NormalBlending||m.isPointsMaterial||m.isSpriteMaterial||m.isLineBasicMaterial)return;
    if(m.userData&&(m.userData.__hb4||m.userData.__v2p))return;/* heroes */
    if(r>40)return;/* sky dome, far background */
    if(m.side===V.BackSide&&m.isMeshBasicMaterial&&!m.map){/* old dark outline shells */return}
    if(m.isMeshStandardMaterial||m.isMeshToonMaterial||m.isMeshPhongMaterial||m.isMeshPhysicalMaterial)patch(m,true);
    else if(m.isMeshBasicMaterial||m.isShaderMaterial||m.isMeshLambertMaterial)patch(m,false)})}))}
 function revert(){mats.forEach(unpatch);mats.clear();inks.forEach(m=>{const a=m.userData.__bdi;if(a){m.uniforms.uW.value=a[0];m.uniforms.uC.value.setHex(a[1]);delete m.userData.__bdi}});inks.clear();
  edges.forEach(o=>{if(o.__bdv!=null){o.visible=o.__bdv;delete o.__bdv}});edges.clear();done.clear()}
 let was=false;setInterval(()=>{const y=on();if(y)scan();else if(was)revert();was=y},1500);
 window.__bdState=()=>({mats:mats.size,inks:inks.size,edges:edges.size,done:done.size});
}catch(e){console.warn('v5 bdlook',e)}})();
