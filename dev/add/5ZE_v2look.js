/* v5 (16 Dec 15:50, Pix; all heroes + skins since 16:34): TEST — make the 3D heroes look like the hand-drawn 2D Legendary Knight sheet, still 3D.
   (17 Dec 00:07, Pix: now on ALL boards, like the Test board) Test board only (__TB()), Vampire with skin 2, either player. On that hero only:
   - no coloured glow around him (the two see-through red bands) and no red inner outline;
   - a thicker, near-black ink outline (like the drawn sheet);
   - painted shading instead of the soft toon light: richer colour and contrast, 3 hard light steps with cool purple shadows,
     a small bright top highlight, edges darkening towards the silhouette, and dark ink lines where the texture's colours change
     (WebGL2 devices; others skip only the lines). Hit flashes etc. still work (emissive is kept).
   window.__v2look=0 turns it off (everything is put back). */
(function w(){const G=window.__3;if(!G||!G.H||!G.V||typeof window.__TB!=='function'){setTimeout(w,700);return}try{
 const V=G.V;const K={ink:0x140a14,inkW:.0044};
 const on=k=>{try{return window.__v2look!==0&&typeof P!=='undefined'&&P&&P[k]&&P[k].h/* 16 Dec 16:34 (Pix): every hero and every skin */}catch(e){return false}};
 const FR=`
{vec3 b4=diffuseColor.rgb;float L4=dot(b4,vec3(.299,.587,.114));
 b4=mix(vec3(L4),b4,1.45);b4=clamp((b4-.5)*1.15+.5,0.,1.);
 vec3 n4=normalize(normal);vec3 v4=normalize(vViewPosition);
 float d4=dot(n4,normalize(vec3(-.45,.6,.65)));
 float s4=d4>.25?1.0:(d4>-.2?.86:.72);
 vec3 c4=b4*mix(vec3(.62,.56,.84),vec3(1.0),(s4-.72)/.28)*1.16;
 c4+=vec3(.10,.09,.07)*smoothstep(.72,.9,d4);
 float r4=1.0-abs(dot(n4,v4));c4*=1.0-smoothstep(.6,.95,r4)*.25;
#if __VERSION__>=300
 float e4=length(vec2(dFdx(L4),dFdy(L4)));c4=mix(c4,vec3(.08,.04,.08),clamp((e4-.06)*3.,0.,.4));
#endif
 gl_FragColor=vec4(min(c4,vec3(1.0))+totalEmissiveRadiance,gl_FragColor.a);}
`;
 function painted(mat){if(mat.userData.__v2p)return mat;const m=mat.clone();m.userData=Object.assign({},mat.userData,{__v2p:1});const ob=mat.onBeforeCompile;
  m.onBeforeCompile=function(s,r){if(ob)ob.call(this,s,r);s.fragmentShader=s.fragmentShader.replace(/}\s*$/,FR+'}')};
  const ck=mat.customProgramCacheKey?mat.customProgramCacheKey.bind(mat):null;m.customProgramCacheKey=()=>(ck?ck():'')+'v2p';return m}
 const isHeroMesh=c=>c.isMesh&&c.userData.__hk4&&c.material&&!Array.isArray(c.material)&&c.material.map&&c.material.isMaterial&&!c.material.isShaderMaterial;
 function apply(k,y){const g=H(k);if(!g)return;
  g.traverse(c=>{if(!isHeroMesh(c)&&!(c.isMesh&&c.userData.__v2o))return;
   if(y){if(!c.material.userData.__v2p){c.userData.__v2o=c.material;c.material=painted(c.material)}}
   else if(c.userData.__v2o){c.material=c.userData.__v2o;delete c.userData.__v2o}
   c.children.forEach(x=>{if(!x.userData.__ink4)return;
    if(x.userData.__gl4||x.userData.__in4){if(y){if(x.__v2v==null)x.__v2v=x.visible;x.visible=false}else if(x.__v2v!=null){x.visible=x.__v2v;delete x.__v2v}return}
    const u=x.material&&x.material.uniforms;if(!u||!u.uW||!u.uC)return;
    if(y){if(!x.__v2u){x.__v2u=[u.uW.value,u.uC.value.getHex()]}u.uW.value=K.inkW;u.uC.value.setHex(K.ink)}
    else if(x.__v2u){u.uW.value=x.__v2u[0];u.uC.value.setHex(x.__v2u[1]);delete x.__v2u}})})}
 /* the vampire's bat (flies while he moves): bigger on every board (it was too small and dark to see against the sky);
    on the test board it also gets the painted finish and the ink outline */
 const VS='uniform float uW;void main(){vec4 c=projectionMatrix*modelViewMatrix*vec4(position,1.0);vec3 n=normalize(normalMatrix*normal);vec2 o=(projectionMatrix*vec4(n,0.0)).xy;float l=length(o);if(l>1e-5)c.xy+=o/l*uW*c.w;gl_Position=c;}';
 function bats(){const S=G.S;if(!S)return;const tb=(()=>{try{return window.__v2look!==0}catch(e){return false}})();
  S.children.forEach(b=>{if(!b.userData||!b.userData.__bat)return;if(b.userData.s0===1)b.userData.s0=window.__batS||1.7;
   b.traverse(c=>{if(!c.isMesh||c.userData.__v2ink)return;
    if(tb){if(!c.material.userData.__v2p&&c.material.map){c.userData.__v2o=c.material;c.material=painted(c.material)}
     if(!c.userData.__v2h){const m=new V.ShaderMaterial({side:V.BackSide,uniforms:{uW:{value:.0036},uC:{value:new V.Color(K.ink)}},vertexShader:VS,fragmentShader:'uniform vec3 uC;void main(){gl_FragColor=vec4(uC,1.0);}'});m.userData.__ct=1;
      const h=new V.Mesh(c.geometry,m);h.userData.__v2ink=1;h.userData.__mine=1;h.raycast=()=>{};h.renderOrder=-1;c.add(h);c.userData.__v2h=h}c.userData.__v2h.visible=true}
    else{if(c.userData.__v2o){c.material=c.userData.__v2o;delete c.userData.__v2o}if(c.userData.__v2h)c.userData.__v2h.visible=false}})})}
 const H=k=>G.H&&G.H[k];const was=[false,false];setInterval(()=>{try{bats()}catch(e){}},700);
 setInterval(()=>{for(let k=0;k<2;k++){const y=on(k);if(y||was[k])apply(k,y);was[k]=y}},500);
}catch(e){console.warn('v5 v2look',e)}})();
