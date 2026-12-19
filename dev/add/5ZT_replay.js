/* 19 Dec (Pix): Match replays. Every match that goes into Match history (casual, ranked, friend — not training / tutorial)
   is recorded on this phone: the match state a few times a second (only what changed) plus the animations (moves, hits,
   rolls, spells, monsters…), the opponent's too in live matches. In your own Match history each recorded match gets a ▶
   button that plays it back on the board (same quiet board as spectating: nothing can be played; 1× / 2× / 4× speed;
   Leave goes back to the history). Kept for the same last 20 matches, in the phone's IndexedDB ("dcReplay"). Other players'
   histories have no replays (recordings stay on the phone that played). */
(function w(){if(typeof SV==='undefined'||typeof init!=='function'||typeof fin!=='function'||!window.__lvX||!window.__lvX.snap||!window.__replayRun||!window.__histMine||!window.__hist5){setTimeout(w,600);return}
 if(window.__rply5)return;window.__rply5=1;
 const tr=s=>{try{return SV.lang==='ar'&&window.__ARD&&__ARD[s]?__ARD[s]:s}catch(e){return s}};
 /* ---------- storage ---------- */
 let dbp=null;const DB=()=>dbp||(dbp=new Promise((res,rej)=>{try{const q=indexedDB.open('dcReplay',1);q.onupgradeneeded=()=>{try{q.result.createObjectStore('r')}catch(e){}};q.onsuccess=()=>res(q.result);q.onerror=()=>rej(q.error)}catch(e){rej(e)}}));
 const tx=(m,f)=>DB().then(d=>new Promise((res,rej)=>{const t=d.transaction('r',m),s=t.objectStore('r');let out;try{out=f(s)}catch(e){rej(e);return}t.oncomplete=()=>res(out&&out.result!==undefined?out.result:out);t.onerror=()=>rej(t.error)}));
 const put=(k,v)=>tx('readwrite',s=>s.put(v,k));
 const get=k=>tx('readonly',s=>s.get(k));
 const keys=()=>tx('readonly',s=>s.getAllKeys());
 const tidy=()=>{const keep=new Set((SV.hist||[]).map(e=>e.t));keys().then(ks=>{const old=(ks||[]).filter(k=>!keep.has(k));if(old.length)tx('readwrite',s=>{old.forEach(k=>s.delete(k))})}).catch(()=>{})};
 /* ---------- recording ---------- */
 let R=null;const J=JSON.stringify;
 const recOK=()=>!window.__watching&&!(typeof mode!=='undefined'&&mode==='train')&&!window.__tutM;
 const _in=init;init=function(){const r=_in.apply(this,arguments);try{R=recOK()&&P&&P[0]?{t0:Date.now(),items:[],pj0:{},pj:[{},{}],names:[String(P[0].name||''),String(P[1].name||'')]}:null}catch(e){R=null}return r};
 const push=x=>{if(R&&R.items.length<9000)R.items.push(x)};
 function delta(S){const d={};let any=false;
  for(const k in S){if(k==='P')continue;const j=J(S[k]);if(j!==R.pj0[k]){R.pj0[k]=j;d[k]=S[k];any=true}}
  const dp=[{},{}],del=[];
  for(let s=0;s<2;s++){const p=S.P[s]||{},pv=R.pj[s];for(const key in p){const j=J(p[key]);if(j!==pv[key]){pv[key]=j;dp[s][key]=p[key];any=true}}
   for(const key in pv)if(!(key in p)){delete pv[key];del.push([s,key]);any=true}}
  if(Object.keys(dp[0]).length||Object.keys(dp[1]).length)d.P=dp;if(del.length)d.del=del;return any?d:null}
 const shot=()=>{if(!R||window.__watching)return;try{if(!P||!P[0])return;const S=__lvX.snap();S.logs=(S.logs||[]).slice(-12);const d=delta(S);if(d)push({t:Date.now(),k:'s',d})}catch(e){}};
 setInterval(()=>{if(R&&!(typeof over!=='undefined'&&over))shot()},350);
 /* animations (both sides in AI matches; my side in live matches — the opponent's arrive through the live hook below) */
 let depth=0;const KIND={fl:'fl',toast:'to',roll:'ro',lab:'la',cast:'ca',atkFx:'ak',__monFx:'mf',__x2:'x2',lvl:'lv',mfight:'mo'};
 const wrapE=name=>{const f=window[name];if(typeof f!=='function'||f.__rp)return;
  const g=function(){if(depth===0&&R&&!window.__watching){try{push({t:Date.now(),k:'e',e:KIND[name],a:JSON.parse(J([...arguments].map(v=>typeof v==='function'?null:v)))})}catch(e){}}
   depth++;try{return f.apply(this,arguments)}finally{depth--}};
  g.__rp=1;g.__lv=f.__lv;g.__o=f.__o||f;window[name]=g};
 const wrapAll=()=>Object.keys(KIND).forEach(wrapE);wrapAll();setInterval(wrapAll,1500);
 window.__rpHook=(e,a)=>{try{if(R&&!window.__watching)push({t:Date.now(),k:'e',e,a:JSON.parse(J(a||[])),o:1})}catch(x){}};
 /* match over → store it under its Match history entry */
 const _fin=fin;fin=function(){const r=_fin.apply(this,arguments);try{shot();const rec=R;R=null;
   setTimeout(()=>{try{const h=SV.hist&&SV.hist[0];if(!rec||!h||h.t<rec.t0||rec.items.length<2)return;
     put(h.t,{v:1,names:rec.names,items:rec.items}).then(tidy).catch(e=>console.log('replay save',e))}catch(e){}},60)}catch(e){}return r};
 /* ---------- playing one back ---------- */
 function expand(items){const S={P:[{},{}]},out=[];
  items.forEach(x=>{if(x.k!=='s'){out.push(x);return}const d=x.d;
   for(const k in d){if(k==='P'){for(let s=0;s<2;s++)Object.assign(S.P[s],d.P[s]||{})}else if(k!=='del')S[k]=d[k]}
   (d.del||[]).forEach(([s,k])=>{delete S.P[s][k]});
   out.push({t:x.t,k:'s',d:JSON.parse(J(S))})});return out}
 const play=k=>get(k).then(rec=>{if(!rec||!rec.items)return;window.__replayRun({names:rec.names,items:expand(rec.items)},()=>{try{window.__histMine()}catch(e){}})}).catch(e=>console.log('replay load',e));
 window.__replayPlay=play;
 /* ▶ on your own Match history rows */
 const st=document.createElement('style');st.textContent=`
#menu .mpop .mhr.rpl{grid-template-columns:30px 30px 12px 30px minmax(0,1fr) auto 28px}
#menu .mpop .mhr .rpb{width:28px;height:28px;border-radius:50%;padding:0 0 0 2px;border:2px solid #6b3f0a;background:linear-gradient(#ffe38e,#e9ac2e);box-shadow:0 2px 0 #5a3608,0 2px 5px #0008;
 font:normal 12px/1 system-ui;color:#4a2706;cursor:pointer}`;document.head.appendChild(st);
 const _hm=window.__histMine;window.__histMine=function(){const r=_hm.apply(this,arguments);
  keys().then(ks=>{const have=new Set(ks||[]);const p=document.querySelector('#menu .mpop .p9hw');if(!p||p.querySelector('.psel'))return;
   const L=SV.hist||[];p.querySelectorAll('.mhr').forEach((row,i)=>{const e=L[i];if(!e||!have.has(e.t)||row.querySelector('.rpb'))return;
    const b=document.createElement('button');b.className='rpb';b.textContent='▶';b.title=tr('Replay');b.onclick=ev=>{ev.stopPropagation();play(e.t)};{row.classList.add('rpl');row.appendChild(b)}})}).catch(()=>{});
  return r};
 setTimeout(tidy,5000);
 try{const A=window.__ARD;if(A&&!A['Replay'])A['Replay']='إعادة'}catch(e){}
})();
