/* v5 (5 Dec 04:24, Pix): "in test board. lets see how it looks with even more dynamic camera. your choice on what to add".
   5 Dec 04:37 (Pix): now on all boards, without the turn-start lean. On top of 57_dyncam (attacks, portals, jail, level up, match end — now at most every 3 s here):
   - turn start: the camera leans a little towards the hero whose turn it is (zoom .94, ~1 s);
   - walking: the camera follows the moving hero (zoom .9) and eases back shortly after they stop;
   - a big hit (6+ HP lost): a short zoom pulse towards the hurt hero.
   These are "soft" moves (look point flagged __soft): 57's attack / portal / jail moves take over from them at once.
   window.__dynCam2=0 turns them off. */
(function w(){const G3=window.__3;if(!G3||!G3.V){setTimeout(w,500);return}try{const V=G3.V,now=()=>performance.now();
 let mine=null,end=0,kind='',tgt=null;
 const on=()=>window.__dynCam!==0&&window.__dynCam2!==0&&/* 5 Dec 04:37 (Pix): all boards */typeof P!=='undefined'&&P&&typeof over!=='undefined'&&!over&&!(document.getElementById('tut3')&&document.getElementById('tut3').style.display==='block');
 const free=()=>(!window.__lookT||window.__lookT===mine)&&(!window.__camHold||window.__lookT===mine);
 const stop=()=>{if(mine&&window.__lookT===mine){window.__lookT=null;window.__zmT=1;window.__camHold=0}mine=null;kind='';tgt=null};
 const soft=(k,x,z,zoom,ms,who)=>{if(!free())return false;if(!mine){mine=new V.Vector3();mine.__soft=1}mine.set(x,0,z);window.__lookT=mine;window.__camHold=1;window.__zmT=zoom;end=now()+ms;kind=k;tgt=who;return true};
 window.__dc2k=()=>kind;const H=k=>G3.H&&G3.H[k]&&G3.H[k].position;
 let lastCur=null,lp=[null,null],still=[0,0],hp=[null,null],walking=-1;
 setInterval(()=>{try{
  if(!on()){if(mine)stop();lastCur=null;hp=[null,null];return}
  if(mine&&window.__lookT!==mine){mine=null;kind='';tgt=null}/* a 57 move took over */
  const t=now();
  /* walking: follow the hero that moves */
  [0,1].forEach(k=>{const q=H(k);if(!q)return;const p=lp[k];const mv=p&&Math.hypot(q.x-p.x,q.z-p.z)>.012;lp[k]={x:q.x,z:q.z};
   if(mv){still[k]=t;if(walking!==k&&(kind!=='walk'||tgt!==k)){if(soft('walk',q.x*.55,q.z*.55,.9,99999,k))walking=k}else if(kind==='walk'&&tgt===k)mine.set(q.x*.55,0,q.z*.55)}});
  if(kind==='walk'&&t-still[tgt]>450){stop();walking=-1}
  if(walking>=0&&kind!=='walk')walking=-1;
  /* 5 Dec 04:37 (Pix): the turn-start lean is removed */
  /* big hit */
  [0,1].forEach(k=>{const v=P[k]&&P[k].hp;if(hp[k]!=null&&v!=null&&hp[k]-v>=6&&kind!=='walk'){const q=H(k);if(q)soft('hit',q.x*.45,q.z*.45,.92,600,k)}hp[k]=v});
  if(mine&&kind!=='walk'&&t>end)stop();
 }catch(e){}},60);
}catch(e){console.warn('dyncam2',e)}})();
