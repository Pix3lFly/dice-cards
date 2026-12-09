/* ===== V5 (9 Dec 21:37, Pix): (1) tapping a sent friend request ("Request sent · waiting for an answer") opens that player's
   profile; (2) a friend's profile shows when they were last online (the line under the name said only Online/Offline) —
   in landscape the friends list no longer shows that line (5M css). ===== */
(function(){try{
const D=()=>{try{return firebase.firestore()}catch(e){return null}};
async function uidOf(n){const o=(SV.frOut||[]).find(x=>x.n===n);if(o&&o.id&&String(o.id).includes('_'))return String(o.id).split('_')[1];
 try{const d=D();if(!d)return null;const s=await d.collection('names').doc(String(n).toLowerCase()).get();return s.exists?(s.data()||{}).uid:null}catch(e){return null}}
document.addEventListener('click',async e=>{try{const t=e.target;if(!t||!t.closest)return;if(t.closest('button'))return;
 const row=t.closest('#menu .fr3.rq.out');if(!row)return;const b=row.querySelector('.ff b');const n=b&&b.textContent.trim();if(!n)return;
 e.stopPropagation();const u=await uidOf(n);
 if(u&&window.__pfUid)window.__pfUid(u,n);
 else if(window.__pfShow)window.__pfShow({id:'out:'+n,n:n,h:'k',note:'Request sent · waiting for an answer'})}catch(x){}},true);
/* sent-request rows look tappable */
const st=document.createElement('style');st.textContent='#menu .fr3.rq.out .ff{cursor:pointer}';(document.head||document.documentElement).appendChild(st);
/* last online in a friend's profile */
(function w(){const f=window.__pfShow;if(!f){setTimeout(w,700);return}if(f.__lo)return;
 const g=function(o){const r=f.apply(this,arguments);try{o=o||{};const fr=(window.__friends?window.__friends():[]).find(x=>x.id===o.id);
  if(fr&&window.__lastOn){const el=document.querySelector('#menu .mpop .pfp .psel');if(el){const h=window.__lastOn(fr.id,0,fr.seen),tx=String(h).replace(/<[^>]+>/g,'').trim();
   if(tx){el.textContent=tx;el.style.color=/Online now/.test(tx)?'#7dff7d':'#c8c8c8'}}}}catch(x){}return r};
 g.__lo=1;window.__pfShow=g;setTimeout(w,3000)})();
}catch(e){}})();
