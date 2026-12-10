/* V4: open mail + reply, real mail between friends (mail/{to}/in/{id}), profile buttons (Add friend / Send mail) */
(function(){try{
const F=()=>window.__FRON||{},ON=()=>!!F().on,UID=()=>F().uid,D=()=>window.__ON&&window.__ON.db;
const esc=t=>String(t==null?'':t).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const pop=html=>{const M=document.getElementById('menu');let p=M.querySelector('.mpop');if(p)p.remove();p=document.createElement('div');p.className='mpop spop';p.innerHTML='<div class="uc">'+html+'</div>';p.onclick=e=>{if(e.target===p)p.remove()};M.appendChild(p);return p};
const shut=()=>{const p=document.querySelector('#menu .mpop');if(p)p.remove()};
const note=t=>{try{const n=document.createElement('div');n.className='m3note';n.textContent=t;document.body.appendChild(n);setTimeout(()=>n.remove(),1800)}catch(e){}};
const POR=()=>window.__POR||{};
const ago=ms=>{if(!ms)return '';const s=(Date.now()-ms)/1e3;if(s<60)return 'just now';if(s<3600)return Math.floor(s/60)+' min ago';if(s<86400)return Math.floor(s/3600)+' h ago';
 const d=new Date(ms);return d.getDate()+' '+['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'][d.getMonth()]};
const inMail=()=>{try{return tab==='comm'&&CMT==='ml'}catch(e){return false}};
const redraw=()=>{try{if(inMail()&&!document.querySelector('#menu .mpop'))menu()}catch(e){}};

/* ---------- real mail from friends ---------- */
let RM=[],unsub=null,who=null;
const ts=d=>{const t=d.t;if(t&&t.toMillis)return t.toMillis();if(typeof t==='number')return t;return +d.c||Date.now()};
function listen(){const u=ON()?UID():null;if(u===who)return;who=u;if(unsub){try{unsub()}catch(e){}unsub=null}RM=[];
 if(!u||!D())return;
 unsub=D().collection('mail').doc(u).collection('in').onSnapshot(q=>{
  RM=q.docs.map(x=>{const d=x.data()||{};return {id:'u_'+x.id,doc:x.id,from:String(d.from||''),f:String(d.fromName||'Player').slice(0,16),h:d.fromH,t:String(d.text||'').slice(0,200),ts:ts(d),read:!!d.read,real:1}}).sort((a,b)=>b.ts-a.ts);
  /* keep the 150 newest (10 Dec: chats keep their history; was 40) */
  RM.slice(150).forEach(m=>{try{D().collection('mail').doc(u).collection('in').doc(m.doc).delete()}catch(e){}});RM=RM.slice(0,150);
  redraw();try{chatLive()}catch(e){}},e=>console.log('mail',e&&e.code))}
setInterval(listen,1000);window.addEventListener('dc-auth',()=>setTimeout(listen,50));

const sysMail=()=>{try{mailInit()}catch(e){}return SV.mail||[]};
const all=()=>RM.concat(sysMail());
const find=id=>all().find(m=>m.id===id);
/* 2 Dec: mail rewards can also hold hero shards (r.sh {hero:n}) and base blueprints (r.bp {base:n}) */
const sum=o=>o&&typeof o==='object'?Object.values(o).reduce((a,b)=>a+(+b||0),0):0;
const hasR=m=>!!(m.r&&((m.r.gold||0)+(m.r.gems||0)+sum(m.r.sh)+sum(m.r.bp)));
const xr=r=>(sum(r.sh)?' <img alt="" src="'+U.s_shard+'">'+sum(r.sh):'')+(sum(r.bp)?' <img alt="" src="'+U.s_bp+'">'+sum(r.bp):'');
window.__mailExtra=function(id){(SV.mail||[]).forEach(m=>{if(!m.c&&(!id||m.id===id)&&m.r&&!m.__x){m.__x=1;SV.sh=SV.sh||{};SV.bs=SV.bs||{};
 Object.entries(m.r.sh||{}).forEach(([h,n])=>{SV.sh[h]=(SV.sh[h]||0)+(+n||0)});Object.entries(m.r.bp||{}).forEach(([b,n])=>{SV.bs[b]=(SV.bs[b]||0)+(+n||0)})}})};
(function wm(){if(typeof window.mclaim!=='function'){setTimeout(wm,600);return}const o=window.mclaim;if(o.__x)return;const f=function(id){try{window.__mailExtra(id)}catch(e){}return o.apply(this,arguments)};Object.assign(f,{__x:1,__g:o.__g,__s:o.__s});window.mclaim=f;try{mclaim=f}catch(e){}})();
const isNew=m=>m.real?!m.read:(hasR(m)&&!m.c);
window.__mailNew=()=>all().filter(isNew).length;

/* ---------- 10 Dec (Pix): mail between two players is one chat — all messages both ways, newest at the bottom ---------- */
/* messages I sent live in SV.sent (saved with the account) — {toId,to,t,at}; old entries had only the name */
const sentL=()=>{SV.sent=SV.sent||[];let fr=[];try{fr=window.__friends?window.__friends():[]}catch(e){}SV.sent.forEach(x=>{if(!x.toId){const f=fr.find(y=>y.n===x.to);if(f)x.toId=f.id}});return SV.sent};
const isFr=u=>ON()&&(F().ids?F().ids():[]).includes(u);
function threads(){const T={};if(!ON())return [];
 RM.forEach(m=>{const x=T[m.from]=T[m.from]||{u:m.from,n:m.f,h:m.h,L:[],hT:0};x.L.push({me:0,t:m.t,ts:m.ts,read:m.read,doc:m.doc,id:m.id});if(m.ts>=x.hT){x.n=m.f;x.h=m.h;x.hT=m.ts}});
 sentL().forEach(z=>{if(!z.toId)return;const x=T[z.toId]=T[z.toId]||{u:z.toId,n:z.to,h:null,L:[],hT:0};x.L.push({me:1,t:z.t,ts:z.at})});
 return Object.values(T).map(x=>{if(isFr(x.u)){try{const f=F().fobj(x.u);if(f){x.n=f.n||x.n;x.h=x.h||f.h}}catch(e){}}
  x.L.sort((a,b)=>a.ts-b.ts);x.last=x.L[x.L.length-1];x.un=x.L.filter(m=>!m.me&&!m.read).length;return x}).filter(x=>!(window.__isBlk&&__isBlk(x.u))).sort((a,b)=>b.last.ts-a.last.ts)}
const tm=ms=>{const d=new Date(ms),n=new Date(),hm=('0'+d.getHours()).slice(-2)+':'+('0'+d.getMinutes()).slice(-2);
 return d.toDateString()===n.toDateString()?hm:d.getDate()+' '+['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'][d.getMonth()]+' '+hm};
let CH=null;/* uid of the open chat */
function chatHTML(x){if(!x||!x.L.length)return '<div class="mcn">No messages yet — say hi!</div>';
 return x.L.map(m=>'<div class="mcb '+(m.me?'me':'th')+'"><span class="notr">'+esc(m.t)+'</span><small>'+tm(m.ts)+'</small></div>').join('')}
function markRead(x){if(!x)return;x.L.forEach(m=>{if(!m.me&&!m.read){m.read=true;const r=RM.find(y=>y.doc===m.doc);if(r)r.read=true;
 try{D().collection('mail').doc(UID()).collection('in').doc(m.doc).update({read:true}).catch(e=>console.log('mail read',e&&e.code))}catch(e){}}})}
const findT=u=>threads().find(x=>x.u===u)||{u,n:(()=>{try{return F().fobj(u).n}catch(e){return 'Player'}})(),h:(()=>{try{return F().fobj(u).h}catch(e){return 'k'}})(),L:[]};
window.mlChat=function(u){if(!u)return;const x=findT(u),fr=isFr(u);CH=u;markRead(x);
 const pic=POR()[x.h]?'<img alt="" src="'+POR()[x.h]+'">':'<img alt="" src="'+U.m_mail+'" style="border-radius:0;background:none;border:0">';
 const p=pop('<div class="mch" data-u="'+esc(u)+'"><div class="mlh tp" onclick="mlWhoU(\''+u+'\')"><span class="mla">'+pic+'</span><span class="mln"><b class="notr">'+esc(x.n)+'</b><small>'+(fr?'Friend':'Not on your friends list')+'</small></span><button class="mcx" onclick="event.stopPropagation();soClose()">✕</button></div>'+
  '<div class="mcr"><button onclick="mcBlk(\''+u+'\')">🚫 Block</button><button class="rb" onclick="mcRep(\''+u+'\')">🚩 Report &amp; block</button></div>'+
  '<div class="mcl">'+chatHTML(x)+'</div>'+
  (fr?'<div class="mci"><textarea id="mctx" maxlength="200" rows="1" placeholder="Write a message…"></textarea><button class="opr" onclick="mcSend(\''+u+'\')">Send</button></div><div id="mcm" class="mcm"></div>':'<div class="mlw">You can only chat with friends.</div>')+
  (x.L.length?'<button class="mldl" onclick="mcDel(\''+u+'\',this)">🗑 Delete chat</button>':'')+'</div>');
 const l=p.querySelector('.mcl');if(l)l.scrollTop=l.scrollHeight;
 const t=p.querySelector('#mctx');if(t){t.addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.shiftKey){e.preventDefault();mcSend(u)}});setTimeout(()=>{try{if(!('ontouchstart' in window))t.focus()}catch(e){}},60)}
 try{menuRows()}catch(e){}};
/* new messages while the chat is open */
function chatLive(){const box=document.querySelector('#menu .mpop .mch');if(!box||box.dataset.u!==CH)return;const x=findT(CH),l=box.querySelector('.mcl');if(!l)return;
 const atEnd=l.scrollHeight-l.scrollTop-l.clientHeight<40;markRead(x);l.innerHTML=chatHTML(x);if(atEnd)l.scrollTop=l.scrollHeight}
function menuRows(){try{if(inMail())setTimeout(()=>{try{const sp=document.querySelector('#mb .spn2');if(sp&&sp.querySelector('.flst')){const L=sp.querySelector('.flst'),kp=L.scrollTop;sp.outerHTML=mailUI([...sp.querySelectorAll(':scope > .pc')].map(e=>e.outerHTML).join(''));const nl=document.querySelector('#mb .flst');if(nl)nl.scrollTop=kp}}catch(e){}},0)}catch(e){}}
let csend=false;
window.mcSend=async function(u){if(csend)return;const tx=document.getElementById('mctx'),msg=document.getElementById('mcm'),say=t=>{if(msg)msg.textContent=t};
 const t=(tx&&tx.value||'').trim();if(!t)return;if(!isFr(u)){say('You can only chat with friends.');return}
 const P=F().prof||{},me=UID(),mid=Date.now().toString(36)+Math.random().toString(36).slice(2,8),b=document.querySelector('#menu .mpop .mci .opr');
 csend=true;if(b)b.disabled=true;say('');
 try{await D().collection('mail').doc(u).collection('in').doc(me+'_'+mid).set({from:me,fromName:P.name||'Player',fromH:F().okH?F().okH(SV.pav||SV.mine):'k',text:t.slice(0,200),t:firebase.firestore.FieldValue.serverTimestamp(),c:Date.now(),read:false});
  logMsg(u,me,me+'_'+mid,t.slice(0,200));
  let fn='Player';try{fn=F().fobj(u).n}catch(e){}
  sentL().push({toId:u,to:fn,t:t.slice(0,200),at:Date.now()});SV.sent=SV.sent.slice(-300);try{sv()}catch(e){}
  if(tx){tx.value='';tx.focus()}try{snd(660,.06,'triangle')}catch(e){}
  const box=document.querySelector('#menu .mpop .mch');if(box&&box.dataset.u===u){const l=box.querySelector('.mcl');l.innerHTML=chatHTML(findT(u));l.scrollTop=l.scrollHeight;
   if(!box.querySelector('.mldl'))box.insertAdjacentHTML('beforeend','<button class="mldl" onclick="mcDel(\''+u+'\',this)">🗑 Delete chat</button>')}
  menuRows()}
 catch(e){console.log('chat send',e&&e.code);say(e&&e.code==='unavailable'?'No internet connection.':e&&e.code==='permission-denied'?'You can only chat with friends.':'Something went wrong — try again.')}
 finally{csend=false;if(b)b.disabled=false}};
window.mcDel=function(u,btn){if(btn&&!btn.dataset.ok){btn.dataset.ok=1;btn.textContent='Tap again to delete';setTimeout(()=>{try{if(btn.isConnected){delete btn.dataset.ok;btn.textContent='🗑 Delete chat'}}catch(e){}},3000);return}
 RM.filter(m=>m.from===u).forEach(m=>{try{D().collection('mail').doc(UID()).collection('in').doc(m.doc).delete().catch(e=>console.log('chat del',e&&e.code))}catch(e){}});
 RM=RM.filter(m=>m.from!==u);SV.sent=sentL().filter(z=>z.toId!==u);try{sv()}catch(e){}CH=null;shut();note('Chat deleted');try{menu()}catch(e){}};
window.mlWhoU=function(u){const x=findT(u);showUid(u,x.n,x.h)};
window.mcBlk=function(u){const x=findT(u);if(window.__blkFor)__blkFor(u,x.n)};
window.mcRep=function(u){const x=findT(u);if(window.__rpFor)__rpFor(u,x.n,'',{block:1,chat:1})};
/* every chat message is also kept in chatlog/{pair}/m for moderators (players can't delete it) */
const logMsg=(u,me,id,t)=>{try{const pair=[me,u].sort().join('_');D().collection('chatlog').doc(pair).collection('m').doc(id).set({from:me,to:u,text:t,c:Date.now(),t:firebase.firestore.FieldValue.serverTimestamp()}).catch(e=>console.log('chatlog',e&&e.code))}catch(e){}};

/* ---------- the Mail page ---------- */
const mailUI=function(PC4){const TH=threads(),L=sysMail().map((m,i)=>[m,i]).sort((a,b)=>((!hasR(b[0])&&isNew(b[0]))-(!hasR(a[0])&&isNew(a[0])))||a[1]-b[1]).map(x=>x[0]),un=L.filter(isNew).length+TH.reduce((a,x)=>a+(x.un?1:0),0),uc=sysMail().filter(m=>hasR(m)&&!m.c).length;
 const row=m=>{const rw=hasR(m)?'<span class="rwd">'+(m.r.gold?'<img alt="" src="'+U.coin+'">'+m.r.gold:'')+(m.r.gems?' <img alt="" src="'+U.gem+'">'+m.r.gems:'')+xr(m.r)+'</span>':'';
  const pic=m.real&&POR()[m.h]?'<div class="fp mlp"><img alt="" src="'+POR()[m.h]+'"></div>':'<img class="mic" alt="" src="'+U.m_mail+'">';
  const right=hasR(m)?(m.c?'<em class="cl">✓ Claimed</em>':'<button class="opr jn" onclick="event.stopPropagation();mlClaim(\''+m.id+'\')">Claim</button>'):(isNew(m)?'<em class="mnew">New</em>':'<em class="cl mopn">Open</em>');
  return '<div class="fr3 mrow '+(isNew(m)?'':'lk')+'" onclick="mlOpen(\''+m.id+'\')">'+pic+'<div class="ff"><b>'+esc(m.f)+'</b><span class="wr">'+esc(m.t.length>60?m.t.slice(0,58)+'…':m.t)+'</span>'+rw+'</div>'+right+'</div>'};
 const trow=x=>{const pic=POR()[x.h]?'<div class="fp mlp"><img alt="" src="'+POR()[x.h]+'"></div>':'<img class="mic" alt="" src="'+U.m_mail+'">',lt=x.last.t.length>56?x.last.t.slice(0,54)+'…':x.last.t;
  return '<div class="fr3 mrow mth '+(x.un?'':'lk')+'" onclick="mlChat(\''+x.u+'\')">'+pic+'<div class="ff"><b class="notr">'+esc(x.n)+'</b><span class="wr">'+(x.last.me?'<i class="mcy">You:</i> ':'')+'<span class="notr">'+esc(lt)+'</span></span></div>'+(x.un?'<em class="mnew">'+x.un+' new</em>':'<em class="cl mopn mct">'+ago(x.last.ts)+'</em>')+'</div>'};
 return '<div class="spn2">'+PC4+'<div class="shd"><div class="spl">Mail'+(un?' · '+un+' new':'')+'</div></div><div class="flst top"><div class="frtop"><button class="opr addf" onclick="mlSendPop()">✉ Send mail</button></div><div class="frh lst">Received</div>'+(TH.length?'<div class="mlsec">💬 Chats</div>'+TH.map(trow).join('')+(L.length?'<div class="mlsec">✉ Game mail</div>':''):'')+(L.length?L.map(row).join(''):(TH.length?'':'<div class="dnt">No mail yet.</div>'))+'</div>'+(uc>1?'<button class="opr all" onclick="mclaim()">Claim all ('+uc+')</button>':(!uc&&sysMail().some(m=>hasR(m)&&m.c))?'<button class="opr all" onclick="mlDelGifts()">Delete all gift mails</button>':'')+'</div>'};

/* the base page code can't be swapped (block-scoped), so redraw the Mail panel after each menu() */
const _m=menu;menu=function(){const r=_m.apply(this,arguments);try{if(inMail()){const sp=document.querySelector('#mb .spn2');if(sp&&sp.querySelector('.flst')){const kp=sp.querySelector('.flst').scrollTop;sp.outerHTML=mailUI([...sp.querySelectorAll(':scope > .pc')].map(e=>e.outerHTML).join(''));const nl=document.querySelector('#mb .flst');if(nl&&kp)nl.scrollTop=kp}}}catch(e){console.log('mail ui',e)}return r};
/* ---------- open a message ---------- */
window.mlOpen=function(id){const m=find(id);if(!m)return;if(m.real&&ON())return mlChat(m.from);
 if(m.real&&!m.read){m.read=true;try{D().collection('mail').doc(UID()).collection('in').doc(m.doc).update({read:true}).catch(e=>console.log('mail read',e&&e.code))}catch(e){}}
 const fr=m.real&&ON()&&(F().ids?F().ids():[]).includes(m.from),sys=!m.real;
 const pic=m.real&&POR()[m.h]?'<img alt="" src="'+POR()[m.h]+'">':'<img alt="" src="'+U.m_mail+'" style="border-radius:0;background:none;border:0">';
 const rw=hasR(m)?'<div class="mlr"><span class="rwd">'+(m.r.gold?'<img alt="" src="'+U.coin+'">'+m.r.gold:'')+(m.r.gems?' <img alt="" src="'+U.gem+'">'+m.r.gems:'')+xr(m.r)+'</span>'+(m.c?'<em class="cl">✓ Claimed</em>':'<button class="opr jn" onclick="mlClaim(\''+m.id+'\',1)">Claim</button>')+'</div>':'';
 const why=sys?'<div class="mlw">This is a game message — you can’t reply.</div>':(!fr?'<div class="mlw">You can only reply to friends.</div>':'');
 pop('<div class="mlv"><b class="st">Mail</b><div class="mlh'+(m.real?' tp':'')+'"'+(m.real?' onclick="mlWho(\''+m.id+'\')"':'')+'><span class="mla">'+pic+'</span><span class="mln"><b>'+esc(m.f)+'</b><small>'+(sys?'Game message':ago(m.ts))+'</small></span></div>'+
  '<div class="mlt">'+esc(m.t)+'</div>'+rw+why+((m.real||!hasR(m)||m.c)?'<button class="mldl" onclick="mlDel(\''+m.id+'\')">🗑 Delete mail</button>':'')+
  '<div class="us2"><button class="opr" '+(fr?'onclick="mlReply(\''+m.id+'\')"':'disabled')+'>↩ Reply</button><button class="opr rm" onclick="soClose()">Close</button></div></div>');
 try{const row=[...document.querySelectorAll('#menu .mrow')].find(r=>(r.getAttribute('onclick')||'').includes("'"+id+"'"));const e=row&&row.querySelector('.mnew');if(e){e.className='cl mopn';e.textContent='Open';row.classList.add('lk')}}catch(e){}};
window.mlDel=function(id){const m=find(id);if(!m)return;
 if(m.real){RM=RM.filter(x=>x.id!==id);try{D().collection('mail').doc(UID()).collection('in').doc(m.doc).delete().catch(e=>console.log('mail del',e&&e.code))}catch(e){}}
 else{if(hasR(m)&&!m.c)return;SV.mail=(SV.mail||[]).filter(x=>x.id!==id);try{sv()}catch(e){}}
 shut();note('Mail deleted');try{menu()}catch(e){}};
window.mlClaim=function(id,reopen){const m=find(id);if(!m||m.real||m.c)return;try{mclaim(id)}catch(e){}try{snd(880,.08,'triangle')}catch(e){}if(reopen)mlOpen(id)};
window.mlDelGifts=function(){SV.mail=(SV.mail||[]).filter(m=>!(hasR(m)&&m.c));try{sv()}catch(e){}try{snd(520,.06,'triangle')}catch(e){}try{menu()}catch(e){}};
window.mlReply=function(id){const m=find(id);if(!m)return;shut();if(ON())return mlChat(m.from);mlSendPop(m.from,'')};
window.mlWho=function(id){const m=find(id);if(!m||!m.real)return;showUid(m.from,m.f,m.h)};

/* ---------- compose: preselect a friend, send through Firestore when online ---------- */
const _sp=window.mlSendPop;
window.mlSendPop=function(to){const r=_sp.apply(this,arguments);try{if(to){const s=document.getElementById('mlto');if(s&&[...s.options].some(o=>o.value===to))s.value=to;const t=document.getElementById('mltx');if(t)setTimeout(()=>{try{t.focus()}catch(e){}},50)}}catch(e){}return r};
const _send=window.mlSend;let sending=false;
window.mlSend=async function(){if(!ON())return _send&&_send.apply(this,arguments);if(sending)return;
 const to=document.getElementById('mlto'),tx=document.getElementById('mltx'),m=document.getElementById('mlm'),say=t=>{if(m)m.textContent=t};
 const id=to&&to.value,t=(tx&&tx.value||'').trim(),fr=(window.__friends?window.__friends():[]).find(x=>x.id===id);
 if(!fr){say('Pick a friend.');return}if(!t){say('Write a message first.');return}
 const P=F().prof||{},u=UID(),mid=Date.now().toString(36)+Math.random().toString(36).slice(2,8);
 sending=true;say('Sending…');const b=document.querySelector('#menu .mpop .us2 .opr:not(.rm)');if(b)b.disabled=true;
 try{await D().collection('mail').doc(id).collection('in').doc(u+'_'+mid).set({from:u,fromName:P.name||'Player',fromH:F().okH?F().okH(SV.pav||SV.mine):'k',text:t.slice(0,200),t:firebase.firestore.FieldValue.serverTimestamp(),c:Date.now(),read:false});
  logMsg(id,u,u+'_'+mid,t.slice(0,200));
  SV.sent=SV.sent||[];SV.sent.push({toId:id,to:fr.n,t:t.slice(0,200),at:Date.now()});SV.sent=SV.sent.slice(-300);try{sv()}catch(e){}
  shut();note('Mail sent to '+fr.n);try{mlChat(id)}catch(e){}try{snd(660,.08,'triangle')}catch(e){}}
 catch(e){console.log('mail send',e&&e.code);say(e&&e.code==='unavailable'?'No internet connection.':e&&e.code==='permission-denied'?'You can only send mail to friends.':'Something went wrong — try again.')}
 finally{sending=false;if(b)b.disabled=false}};

/* ---------- other players' profiles: Add friend / Send mail ---------- */
window.__pfUid=(u,n,h)=>showUid(u,n,h);
async function showUid(u,n,h){if(!u)return;if(u===UID())return;
 const ids=F().ids?F().ids():[];if(ids.includes(u)){const f=F().fobj(u);return window.__pfShow({id:u,n:f.n,h:f.h,rk:f.rk,w:f.w,l:f.l,g:f.g,lv:f.lv,uid:u})}
 let p={};try{const s=await D().collection('profiles').doc(u).get();if(s.exists)p=s.data()||{}}catch(e){console.log('mail who',e&&e.code)}
 window.__pfShow({id:u,uid:u,n:p.name||n||'Player',h:(F().okH?F().okH(p.h||h):h)||'k',rk:p.rk||'Bronze',w:+p.w||0,l:+p.l||0,g:p.g||'No guild',lv:+p.lv||1})}
const _pf=window.__pfShow;
if(_pf)window.__pfShow=function(o){const r=_pf.apply(this,arguments);try{addBtn(o||{})}catch(e){console.log('pf btn',e)}return r};
function addBtn(o){if(!ON())return;const box=document.querySelector('#menu .mpop .pfp .us2');if(!box||box.querySelector('.pfa'))return;
 const ids=F().ids?F().ids():[],req=(SV.frReq||[]).find(x=>x.id===o.id&&x.r);let html='';
 if(ids.includes(o.id))html='<button class="opr pfa" onclick="soClose();mlChat(\''+o.id+'\')">💬 Chat</button>';
 else if(req)html='<button class="opr pfa" onclick="soClose();frAcc(\''+o.id+'\',1)">＋ Add friend</button>';
 else if(o.uid&&o.uid!==UID())html=F().sentTo&&F().sentTo(o.uid)?'<button class="opr pfa" disabled>Request sent</button>':'<button class="opr pfa" onclick="__pfAdd(this,\''+o.uid+'\')">＋ Add friend</button>';
 if(html)box.insertAdjacentHTML('afterbegin',html)}
window.__pfAdd=async function(b,u){if(b)b.disabled=true;const ok=F().reqTo?await F().reqTo(u):false;if(b){b.textContent=ok?'Request sent':'＋ Add friend';b.disabled=!!ok}};
/* 10 Dec: Arabic for the chat texts */
(function arw(){const D=window.__ARD;if(!D){setTimeout(arw,500);return}const add=(k,v)=>{if(!D[k])D[k]=v};
 [['💬 Chats','💬 المحادثات'],['✉ Game mail','✉ رسائل اللعبة'],['No messages yet — say hi!','لا توجد رسائل بعد — قل مرحبًا!'],['Write a message…','اكتب رسالة…'],['Send','إرسال'],
  ['🗑 Delete chat','🗑 حذف المحادثة'],['Tap again to delete','اضغط مرة أخرى للحذف'],['You can only chat with friends.','يمكنك الدردشة مع الأصدقاء فقط.'],['Friend','صديق'],
  ['Not on your friends list','ليس في قائمة أصدقائك'],['Chat deleted','تم حذف المحادثة'],['# new','# جديدة'],['You:','أنت:'],['💬 Chat','💬 دردشة'],['🚫 Block','🚫 حظر'],['🚩 Report & block','🚩 إبلاغ وحظر'],['Report & block','إبلاغ وحظر']].forEach(([a,b])=>add(a,b))})();
}catch(e){console.warn('v4 mail',e)}})();
