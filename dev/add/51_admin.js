/* ===== v4 (2 Dec): owner controls — the player side
   cfg/game (one doc, owner writes, everyone reads):
     bal   — table overrides: HD (heroes), RK (rank points), RW (rank rewards), QP (daily quests), ACH (achievements), LV (level steps)
     shop  — pk: gem packs [[gems,'$price','bonus'],…]; deal: {id,n,cost:{gems|gold},r:{gold,gems,sh,bp},until}
     ev    — {gold:x, rp:x, banner:'text', until}
     sea   — {start, days}   (season length / reset)
     maint — {on, msg}       (staff are let in)
     upd   — {ver, msg}      (older app versions see "please update")
   adm/{id}  — {uid, ops} changes for one player (gold, gems, rp, lv, sh, bp, skinAdd, skinDel, mail); the player's game applies and deletes it
   bcast/{id} — {t, f, title, text, r, until} mail to everyone ===== */
(function w(){if(typeof SV==='undefined'||typeof menu!=='function'){setTimeout(w,600);return}try{
window.__APPV='4.6';
const O=()=>window.__ON||{};const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const staff=()=>{try{return !!(window.__isStaff&&window.__isStaff())}catch(e){return false}};
const save=()=>{try{sv()}catch(e){}try{const o=O();if(o.push)o.push()}catch(e){}};
/* ---------- tables that can be overridden (kept as-is in place, so the game's own code sees the change) ---------- */
const TB={};const grab=(k,f)=>{try{const v=f();if(v)TB[k]=v}catch(e){}};
grab('HD',()=>HD);grab('RK',()=>RK);grab('RW',()=>RW);grab('QP',()=>window.__QP);grab('ACH',()=>ACH);grab('LV',()=>LV);
const DEF={};Object.keys(TB).forEach(k=>DEF[k]=JSON.parse(JSON.stringify(TB[k],(kk,v)=>typeof v==='function'?undefined:v)));
window.__admTables=()=>({TB,DEF});
function setTable(k,v){const t=TB[k];if(!t||v==null)return;
 if(Array.isArray(t)){if(!Array.isArray(v))return;const old=t.map(x=>x),byId={};old.forEach(x=>{if(Array.isArray(x))byId[x[0]]=x});t.length=0;
  v.forEach(x=>{if(Array.isArray(x)){const o=byId[x[0]];const need=o&&o.some(y=>typeof y==='function');if(need)o.forEach((y,j)=>{if(typeof y==='function')x[j]=y});else if(!o&&old.some(y=>Array.isArray(y)&&y.some(z=>typeof z==='function')))return}t.push(x)});
  if(k==='QP'&&window.__QD){const D=window.__QD;Object.keys(D).forEach(x=>delete D[x]);t.forEach(q=>D[q[0]]=q)}}
 else Object.keys(v).forEach(h=>{if(t[h]&&typeof v[h]==='object')Object.assign(t[h],v[h]);else t[h]=v[h]})}
let CFG={};window.__CFG=()=>CFG;
function apply(){const c=CFG||{};
 /* balance: start from the defaults every time, then the owner's changes */
 Object.keys(TB).forEach(k=>{const d=JSON.parse(JSON.stringify(DEF[k]));if(Array.isArray(TB[k]))setTable(k,d);else Object.keys(d).forEach(h=>{if(TB[k][h]&&typeof d[h]==='object')Object.assign(TB[k][h],d[h])})});
 Object.entries(c.bal||{}).forEach(([k,v])=>{try{setTable(k,v)}catch(e){console.warn('bal',k,e)}});
 window.__cfgPK=()=>Array.isArray(c.shop&&c.shop.pk)&&c.shop.pk.length?c.shop.pk:null;
 maint();upd();banner()}
/* ---------- season length / reset ---------- */
window.__sidO=()=>{const s=CFG.sea;if(!s||!s.start||!s.days)return null;return 100000+Math.floor((Date.now()-s.start)/(s.days*864e5))};
window.__seaEnd=()=>{const s=CFG.sea;if(!s||!s.start||!s.days)return null;const L=s.days*864e5;return s.start+(Math.floor((Date.now()-s.start)/L)+1)*L};
/* ---------- events: extra gold / RP from matches ---------- */
const evOn=()=>{const e=CFG.ev;return e&&(!e.until||e.until>Date.now())?e:null};
try{const _fin=fin;fin=function(){const g0=SV.gold||0,r0=SV.rp||0;const r=_fin.apply(this,arguments);try{const e=evOn();if(e){const dg=(SV.gold||0)-g0,dr=(SV.rp||0)-r0;
 if(e.gold>1&&dg>0)SV.gold+=Math.round(dg*(e.gold-1));if(e.rp>1&&dr>0)SV.rp+=Math.round(dr*(e.rp-1));sv()}}catch(x){}return r}}catch(e){}
function banner(){try{let b=document.getElementById('evb4');const e=evOn(),on=e&&e.banner&&document.getElementById('menu').style.display==='flex';
 if(!on){if(b)b.remove();return}if(!b){b=document.createElement('div');b.id='evb4';document.body.appendChild(b)}
 const left=e.until?Math.max(0,e.until-Date.now()):0,d=Math.floor(left/864e5),hh=Math.floor(left%864e5/36e5),mm=Math.floor(left%36e5/6e4);
 b.innerHTML='🎉 '+esc(e.banner)+(e.until?' <small>· ends in '+(d?d+'d ':'')+hh+'h '+(d?'':mm+'m')+'</small>':'')}catch(e){}}
/* ---------- maintenance & update ---------- */
function maint(){const m=CFG.maint,on=m&&m.on&&!staff();let o=document.getElementById('mnt4');
 if(!on){if(o)o.remove();return}if(!o){o=document.createElement('div');o.id='mnt4';document.body.appendChild(o)}
 o.innerHTML='<div class="mb"><img alt="" src="'+((window.__MASC||{}).think||'')+'"><b>Down for maintenance</b><p>'+esc(m.msg||'We’re making the game better. Please come back soon!')+'</p></div>'}
let updShown=0;function upd(){const u=CFG.upd;if(!u||!u.ver||updShown)return;const a=String(window.__APPV).split('.').map(Number),b=String(u.ver).split('.').map(Number);let old=false;for(let i=0;i<Math.max(a.length,b.length);i++){const x=a[i]||0,y=b[i]||0;if(x!==y){old=x<y;break}}
 if(!old)return;updShown=1;const d=document.createElement('div');d.id='upd4';d.innerHTML='<div class="mb"><b>Update available</b><p>'+esc(u.msg||'A new version of Dice Cards is ready. Please update to keep playing online.')+'</p><button class="opr" onclick="this.closest(\'#upd4\').remove()">OK</button></div>';document.body.appendChild(d)}
/* ---------- owner changes for this player ---------- */
const HK='kvsfih';
function applyOps(o){if(!o)return;SV.sh=SV.sh||{};SV.bs=SV.bs||{};
 if(o.gold)SV.gold=Math.max(0,(SV.gold||0)+(+o.gold||0));if(o.gems)SV.gems=Math.max(0,(SV.gems||0)+(+o.gems||0));if(o.rp)SV.rp=Math.max(0,(SV.rp||0)+(+o.rp||0));
 if(o.setGold!=null)SV.gold=Math.max(0,+o.setGold||0);if(o.setGems!=null)SV.gems=Math.max(0,+o.setGems||0);if(o.setRp!=null)SV.rp=Math.max(0,+o.setRp||0);
 if(o.lv){const pl=Math.max(0,(+o.lv-1)*3);SV.played=Math.max(pl,SV.wins||0)}
 Object.entries(o.sh||{}).forEach(([h,n])=>{SV.sh[h]=Math.max(0,(SV.sh[h]||0)+(+n||0))});Object.entries(o.bp||{}).forEach(([b,n])=>{SV.bs[b]=Math.max(0,(SV.bs[b]||0)+(+n||0))});
 SV.skg=SV.skg||{};(o.skinAdd||[]).forEach(k=>{SV.skg[k]=1;if(k[1]==='2'){SV.skb=SV.skb||{};SV.skb[k[0]]=1}});(o.skinDel||[]).forEach(k=>{delete SV.skg[k];if(k[1]==='2'&&SV.skb)delete SV.skb[k[0]];if(SV.skin&&SV.skin[k[0]]===+k[1])SV.skin[k[0]]=0});
 if(o.mail){SV.mail=SV.mail||[];SV.mail.unshift({id:'adm'+Date.now().toString(36),f:o.mail.f||'Dice Cards',t:o.mail.t||'',r:o.mail.r||null})}
 save();try{if(document.getElementById('menu').style.display==='flex')menu()}catch(e){}}
/* ---------- mail to everyone ---------- */
function bc(docs){SV.bcs=SV.bcs||[];let n=0;docs.forEach(d=>{const x=d.data();if(SV.bcs.includes(d.id))return;if(x.until&&x.until<Date.now())return;SV.bcs.push(d.id);n++;
 SV.mail=SV.mail||[];SV.mail.unshift({id:'bc'+d.id,f:x.f||'Dice Cards',t:(x.title?x.title+' — ':'')+(x.text||''),r:x.r||null})});if(SV.bcs.length>200)SV.bcs=SV.bcs.slice(-200);if(n){save();try{if(document.getElementById('menu').style.display==='flex')menu()}catch(e){}}}
/* ---------- limited-time deal in the shop ---------- */
window.__dealBuy=()=>{const d=CFG.shop&&CFG.shop.deal;if(!d||(d.until&&d.until<Date.now()))return;SV.dealB=SV.dealB||{};if(SV.dealB[d.id])return;const c=d.cost||{};
 if(c.gems&&(SV.gems||0)<c.gems){try{toast4('Not enough gems')}catch(e){}return}if(c.gold&&(SV.gold||0)<c.gold){try{toast4('Not enough gold')}catch(e){}return}
 SV.gems-=c.gems||0;SV.gold-=c.gold||0;SV.dealB[d.id]=1;const r=d.r||{};SV.gold+=r.gold||0;SV.gems+=r.gems||0;SV.sh=SV.sh||{};SV.bs=SV.bs||{};Object.entries(r.sh||{}).forEach(([h,n])=>SV.sh[h]=(SV.sh[h]||0)+n);Object.entries(r.bp||{}).forEach(([b,n])=>SV.bs[b]=(SV.bs[b]||0)+n);
 try{__sfx&&__sfx('chest')}catch(e){}save();menu()};
function toast4(t){const n=document.createElement('div');n.className='m3note';n.textContent=t;document.body.appendChild(n);setTimeout(()=>n.remove(),1800)}
function deal(){try{const d=CFG.shop&&CFG.shop.deal,pn=document.querySelector('#mb .s3 .spn2');if(!pn)return;let e=pn.querySelector('.deal4');
 const on=d&&d.n&&(!d.until||d.until>Date.now());if(!on){if(e)e.remove();return}const got=SV.dealB&&SV.dealB[d.id];
 const r=d.r||{},sum=o=>Object.values(o||{}).reduce((a,b)=>a+(+b||0),0),c=d.cost||{};
 const what=[r.gold?r.gold+' gold':'',r.gems?r.gems+' gems':'',sum(r.sh)?sum(r.sh)+' hero shards':'',sum(r.bp)?sum(r.bp)+' blueprints':''].filter(Boolean).join(' · ');
 const left=d.until?Math.max(0,d.until-Date.now()):0,tl=d.until?(Math.floor(left/36e5)+'h '+Math.floor(left%36e5/6e4)+'m left'):'';
 const h='<div class="dl"><b>⚡ '+esc(d.n)+'</b><span>'+esc(what)+'</span><small>'+tl+'</small></div><button class="opr"'+(got?' disabled':'')+' onclick="__dealBuy()">'+(got?'Bought':(c.gems?c.gems+' 💎':c.gold+' 🪙'))+'</button>';
 if(!e){e=document.createElement('div');e.className='deal4';pn.insertBefore(e,pn.children[1]||null)}if(e.__h!==h){e.__h=h;e.innerHTML=h}}catch(x){}}
/* ---------- listeners ---------- */
let L1=null,L2=null,L3=null,who=null;
setInterval(()=>{try{const o=O(),u=o.user,db=o.db;if(!db)return;
 if(!L1){L1=db.collection('cfg').doc('game').onSnapshot(s=>{CFG=s.exists?s.data():{};apply()},e=>console.log('cfg',e&&e.code))}
 if(u&&who!==u.uid){who=u.uid;if(L2)L2();if(L3)L3();
  L2=db.collection('adm').where('uid','==',u.uid).onSnapshot(q=>{q.docs.forEach(d=>{const x=d.data();if(x.done)return;try{applyOps(x.ops)}catch(e){console.warn('adm',e)}d.ref.delete().catch(()=>{})})},e=>console.log('adm',e&&e.code));
  L3=db.collection('bcast').where('t','>',Date.now()-30*864e5).onSnapshot(q=>bc(q.docs),e=>console.log('bcast',e&&e.code))}
 maint();banner();deal()}catch(e){}},1500);
const css=document.createElement('style');css.textContent=`
#evb4{position:fixed;left:50%;top:calc(env(safe-area-inset-top,0px) + 4px);transform:translateX(-50%);z-index:60;max-width:92vw;padding:4px 14px;border-radius:14px;background:linear-gradient(#ff7a3a,#d83a1a);border:2px solid #ffe08a;box-shadow:0 3px 8px #0008;font:400 14px 'Lilita One',system-ui,sans-serif;color:#fff;text-shadow:0 1px 0 #6a1a06;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;pointer-events:none}
#evb4 small{font:700 11px system-ui;opacity:.9}
#mnt4,#upd4{position:fixed;inset:0;z-index:999;display:flex;align-items:center;justify-content:center;background:#0b1024ee;padding:20px}
#upd4{background:#000a}
#mnt4 .mb,#upd4 .mb{max-width:340px;text-align:center;background:linear-gradient(#26305a,#161c3a);border:3px solid #e8b84e;border-radius:18px;padding:18px;color:#fff;box-shadow:0 10px 30px #000c}
#mnt4 img{width:110px}#mnt4 b,#upd4 b{display:block;font:400 24px 'Lilita One',system-ui,sans-serif;color:#ffe08a;margin:4px 0 8px}#mnt4 p,#upd4 p{font:600 14px/1.4 system-ui;margin:0 0 10px}
#mb .deal4{display:flex;align-items:center;gap:10px;margin:6px 8px 8px;padding:8px 10px;border-radius:12px;background:linear-gradient(#6a2ab8,#3a1070);border:2px solid #ffd65a;box-shadow:0 0 12px #ffb32066}
#mb .deal4 .dl{flex:1;display:flex;flex-direction:column;min-width:0}#mb .deal4 b{font:400 16px 'Lilita One',system-ui,sans-serif;color:#ffe08a}#mb .deal4 span{font:700 12px system-ui;color:#fff}#mb .deal4 small{font:700 11px system-ui;color:#ffd0a0}
#mb .deal4 .opr{flex:none;min-width:84px}`;document.head.appendChild(css);
}catch(e){console.warn('v4 admin',e)}})();
