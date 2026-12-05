/* ===== v4 (2 Dec): Settings
   1) a red bubble under the settings with Log out and Delete account (signed-in players);
   2) the settings list scrolls inside its frame;
   3) a small ⚙ button on the game board (in place of the mute button) opens the settings as a popup over the match —
      sound, graphics, board style (switches at once), language (switches at once); no log out / delete there. ===== */
(function w(){if(typeof menu!=='function'||typeof SV==='undefined'){setTimeout(w,500);return}try{
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const pop=html=>{const M=document.getElementById('menu');let p=M.querySelector('.mpop');if(p)p.remove();p=document.createElement('div');p.className='mpop spop';p.innerHTML='<div class="uc">'+html+'</div>';p.onclick=e=>{if(e.target===p)p.remove()};M.appendChild(p);return p};
const close=()=>{const p=document.querySelector('#menu .mpop');if(p)p.remove()};
const O=()=>window.__ON||{};
const signed=()=>!!(O().user)||!!window.__dzTest;

/* ---------- 1) log out / delete account ---------- */
function dz(){const b=document.querySelector('#mb .sset');if(!b)return;const has=b.querySelector('.sdz');if(!signed()){if(has)has.remove();return}if(has)return;
 b.insertAdjacentHTML('beforeend','<div class="sbub sdz"><div class="fr3 st"><b>Log out</b><button class="opr dzb" onclick="__stOut()">Log out</button></div><div class="fr3 st"><b>Delete account</b><button class="opr dzb rm" onclick="__stDelAsk()">Delete</button></div></div>')}
window.__stOut=()=>{pop('<b class="st">Log out?</b><p>Your progress is saved online. You can log back in any time.</p><div class="us2"><button class="opr rm" onclick="soClose()">Cancel</button><button class="opr" onclick="__stOutGo()">Log out</button></div>')};
window.__stOutGo=async()=>{close();const o=O();try{if(o.push)await o.push()}catch(e){}try{if(o.auth)await o.auth.signOut()}catch(e){}setTimeout(()=>location.reload(),200)};
window.__stDelAsk=()=>{pop('<b class="st" style="color:#ff8a7a">Delete account?</b><p>This permanently deletes your account and all your progress: heroes, bases, gold, gems, friends and guild membership. <b>This can’t be undone.</b></p><p style="margin-top:8px">Type <b>DELETE</b> to confirm:</p><input id="dzin" class="sin" maxlength="6" autocomplete="off" style="text-transform:uppercase;text-align:center"><div class="us2"><button class="opr" onclick="soClose()">Cancel</button><button class="opr rm" onclick="__stDelGo()">Delete forever</button></div>')};
window.__stDelGo=async()=>{const v=((document.getElementById('dzin')||{}).value||'').trim().toUpperCase();if(v!=='DELETE'){const i=document.getElementById('dzin');if(i){i.style.borderColor='#ff6b5a';i.focus()}return}
 const o=O(),u=o.user,db=o.db;if(!u||!db){close();return}
 pop('<b class="st">Deleting…</b><p>Please wait.</p>');
 const uid=u.uid,nm=String(SV.pname||'').toLowerCase(),F=window.__FRON||{},num=F.prof&&F.prof.num;
 const jobs=[db.collection('players').doc(uid).delete(),db.collection('profiles').doc(uid).delete()];if(nm)jobs.push(db.collection('names').doc(nm).delete());if(num)jobs.push(db.collection('nums').doc(num).delete());
 try{await Promise.allSettled(jobs)}catch(e){}
 try{await u.delete()}catch(e){console.log('delete user',e&&e.code);
  if(e&&e.code==='auth/requires-recent-login'){pop('<b class="st">Log in again</b><p>For your safety, please log in again and then delete your account.</p><div class="us2"><button class="opr" onclick="__stOutGo()">OK</button></div>');return}
  pop('<b class="st">Could not delete</b><p>Something went wrong. Check your internet connection and try again.</p><div class="us2"><button class="opr" onclick="soClose()">OK</button></div>');return}
 try{localStorage.removeItem('dc7');localStorage.removeItem('dc7_sync')}catch(e){}location.reload()};

/* ---------- 3) settings on the game board ---------- */
function gsetHTML(){const st=SV.set||{},v=x=>Math.round((x==null?1:x)*100);let bs='3';try{bs=localStorage.getItem('dc_board');bs=bs==='5'?bs:'4'}catch(e){}
 const sel=(on,opts)=>'<select onchange="'+on+'">'+opts.map(o=>'<option value="'+o[0]+'"'+(o[2]?' selected':'')+'>'+o[1]+'</option>').join('')+'</select>';
 const gx=st.gfx||'high';
 return '<div class="sbub">'+
  '<label class="fr3 st"><b>Master volume</b><input type="range" min="0" max="100" value="'+v(SV.vol==null?.6:SV.vol)+'" oninput="SV.vol=this.value/100;sv()" onchange="snd(440,.08)"></label>'+
  '<label class="fr3 st"><b>Sound effects</b><input type="range" min="0" max="100" value="'+v(st.sfx)+'" oninput="SV.set.sfx=this.value/100;sv()" onchange="snd(440,.08)"></label>'+
  '<label class="fr3 st"><b>Music</b><input type="range" min="0" max="100" value="'+v(st.music==null?.5:st.music)+'" oninput="SV.set.music=this.value/100;sv()" onchange="snd(440,.08)"></label>'+
  '<label class="fr3 st"><b>Graphics quality</b>'+sel("SV.set.gfx=this.value;applySet();sv()",[['low','Low',gx==='low'],['med','Medium',gx==='med'],['high','High',gx==='high']])+'</label>'+
  (window.__ownAcct&&window.__ownAcct()?'<label class="fr3 st"><b>Board style</b>'+sel("__gsetBoard(this.value)",[['4','Default',bs==='4'],['5','Test board',bs==='5']]/* 4 Dec: Board 1 deleted, Board 2 renamed Test board (Pix) */)+'</label>':'')+
  '<label class="fr3 st"><b>Language</b>'+sel("window.__setLang&&__setLang(this.value)",[['en','English',SV.lang!=='ar'],['ar','العربية',SV.lang==='ar']])+'</label>'+
  '</div>'}
/* 4 Dec: Board 2 ('5', owner only) is the Default board's model with Pix's new bases and portal base (20c, 20_portal); it is drawn as board '4' */
/* 5 Dec 03:08 (Pix): boards switched. The new bases / portal / forest are now the Default board, for everyone; the Test board ('5', owner
   only) is now the previous Default (old bases, old portal). __B2() = "new models on" is therefore true unless the owner picked '5'.
   The owner was on '5' (the new board): moved to Default once, so he keeps seeing the same board. */
try{if(!localStorage.getItem('dc_bswap5')){if(localStorage.getItem('dc_board')==='5')localStorage.setItem('dc_board','4');localStorage.setItem('dc_bswap5','1')}}catch(e){}
/* 5 Dec 03:23 (Pix): "delete test board, and copy the current default board into a new test board". The old board (old bases,
   old portal) is gone; both boards now show the new models (__B2() always true). window.__TB() = the owner is on the Test board:
   use it for changes Pix wants on the Test board only. */
window.__B2=()=>true;
window.__TB=()=>{try{return !!(window.__ownAcct&&window.__ownAcct())&&localStorage.getItem('dc_board')==='5'}catch(e){return false}};
window.__gsetBoard=v=>{try{localStorage.setItem('dc_board',v==='5'?v:'4')}catch(e){}if(v==='2')v='4';if(v==='5')v='4';window.__boardStyle=v;
 /* the first switch to Board 2 has to download the model: say so until it shows */
 const nm='board'+v;if(!(window.__isl3&&window.__isl3.getObjectByName(nm))){const n=document.createElement('div');n.className='m3note';n.textContent='Loading '+(v==='4'?'Default board':v==='3'?'Board 3':'Board 1')+'…';document.body.appendChild(n);
  const t=setInterval(()=>{if((window.__isl3&&window.__isl3.getObjectByName(nm))||localStorage.getItem('dc_board')!==v){clearInterval(t);n.remove()}},300)}};
window.__gsetOpen=()=>{let g=document.getElementById('gset');if(g){g.remove();return}SV.set=SV.set||{};const h=gsetHTML();
 g=document.createElement('div');g.id='gset';g.innerHTML='<div class="gsb"><div class="gsh"><b>Settings</b><button class="gsx" aria-label="Close" onclick="__gsetOpen()">✕</button></div><div class="gsl sset">'+h+'</div></div>';
 g.onclick=e=>{if(e.target===g)g.remove()};document.body.appendChild(g);};
function gbtn(){const c=document.getElementById('bctl');if(!c)return;const mu=document.getElementById('bmu');if(mu&&mu.style.display!=='none')mu.style.display='none';
 if(!document.getElementById('bset')){const b=document.createElement('button');b.id='bset';b.setAttribute('aria-label','Settings');b.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 8.5a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7zm8.9 2.1-1.9-.3a7 7 0 0 0-.7-1.7l1.1-1.6a.9.9 0 0 0-.1-1.2l-1.1-1.1a.9.9 0 0 0-1.2-.1l-1.6 1.1a7 7 0 0 0-1.7-.7l-.3-1.9A.9.9 0 0 0 12.5 2h-1a.9.9 0 0 0-.9.8l-.3 1.9a7 7 0 0 0-1.7.7L7 4.3a.9.9 0 0 0-1.2.1L4.7 5.5a.9.9 0 0 0-.1 1.2l1.1 1.6a7 7 0 0 0-.7 1.7l-1.9.3a.9.9 0 0 0-.8.9v1a.9.9 0 0 0 .8.9l1.9.3c.2.6.4 1.2.7 1.7l-1.1 1.6a.9.9 0 0 0 .1 1.2l1.1 1.1c.3.3.8.4 1.2.1l1.6-1.1c.5.3 1.1.5 1.7.7l.3 1.9c.1.5.5.8.9.8h1c.5 0 .8-.3.9-.8l.3-1.9a7 7 0 0 0 1.7-.7l1.6 1.1c.4.3.9.2 1.2-.1l1.1-1.1c.3-.3.4-.8.1-1.2l-1.1-1.6c.3-.5.5-1.1.7-1.7l1.9-.3c.5-.1.8-.5.8-.9v-1a.9.9 0 0 0-.8-.9z" fill="currentColor"/></svg>';
  b.onclick=e=>{e.stopPropagation();window.__gsetOpen()};
  if(mu)c.insertBefore(b,mu);else c.insertBefore(b,c.firstChild)}
 if(document.getElementById('gset')&&document.getElementById('menu').style.display==='flex')document.getElementById('gset').remove()}

const css=document.createElement('style');css.textContent=`
html body #mb .spn2:has(.sset){overflow-y:auto!important;overflow-x:hidden!important;scrollbar-width:none}
html body #mb .spn2:has(.sset)::-webkit-scrollbar{display:none}
html body #mb.cm4 .sset:has(.sdz),html body #mb .sset:has(.sdz){overflow:visible!important;max-height:none!important;height:auto!important;flex:none!important;padding-bottom:12px}
html body #mb.cm4 .sset:has(.sdz) .sbub,html body #mb .sset:has(.sdz) .sbub{flex:none!important;max-height:none!important}
html body #mb.cm4 .sset:has(.sdz) .sbub .fr3.st,html body #mb .sset:has(.sdz) .sbub .fr3.st{flex:none!important;min-height:42px!important;max-height:none!important}
html body #mb.cm4 .sset .sbub.sdz,html body #mb .sset .sbub.sdz.sdz{flex:none!important;border:2.5px solid #ffb0a0!important;border-radius:14px!important;padding:2px 12px!important;margin-top:12px;background:linear-gradient(#b23a30,#7a1c18)!important;background-image:linear-gradient(#b23a30,#7a1c18)!important;border-color:#ffb0a0!important;box-shadow:0 0 0 2px #4a0d0a,0 4px 10px #0007!important}
#mb .sset .sbub.sdz .fr3{border-color:#ffffff22!important}
#mb .sset .sbub.sdz b{color:#fff}
html body #mb .sset .sbub.sdz .dzb{flex:none!important;width:118px!important;background:linear-gradient(#fff1e0,#ffd2b8)!important;color:#7a1c18!important;border-color:#4a0d0a!important}
html body #mb .sset .sbub.sdz .dzb.rm{background:linear-gradient(#ff6b5a,#c4281c)!important;color:#fff!important}
#bset{display:flex;align-items:center;justify-content:center}
#bset svg{width:19px;height:19px;color:#ffe9b0}
#gset{position:fixed;inset:0;z-index:260;background:#0008;display:flex;align-items:center;justify-content:center;padding:14px}
#gset .gsb{width:min(400px,94vw);max-height:84vh;display:flex;flex-direction:column;background:linear-gradient(#1d2a5c,#141b3c);border:2.5px solid #e8b84e;border-radius:16px;box-shadow:0 10px 30px #000a;overflow:hidden}
#gset .gsh{display:flex;align-items:center;justify-content:center;position:relative;padding:10px 12px;border-bottom:1.5px solid #e8b84e66}
#gset .gsh b{font:400 22px 'Lilita One',system-ui,sans-serif;color:#ffe9b0;text-shadow:0 2px 0 #0008}
#gset .gsx{position:absolute;right:10px;top:8px;width:32px;height:32px;border-radius:50%;border:2px solid #e8b84e;background:#3a1c0c;color:#ffe9b0;font:700 15px system-ui}
#gset .gsl{overflow-y:auto;padding:10px 12px 14px}
#gset .sbub{background:#2a4a9a55;border:1.5px solid #e8b84e88;border-radius:12px;padding:2px 12px}
#gset .fr3.st{display:flex;align-items:center;justify-content:space-between;gap:10px;min-height:44px;border-bottom:1px solid #ffffff1a;color:#fff}
#gset .fr3.st:last-child{border-bottom:0}
#gset .fr3.st b{font:700 14px system-ui;color:#fff}
#gset input[type=range]{width:52%;accent-color:#f5c242}
#gset select{background:#1a1206;color:#fff;border:2px solid #e8b84e;border-radius:9px;padding:4px 8px;font:700 13px system-ui}`;
document.head.appendChild(css);
setInterval(()=>{try{dz();gbtn()}catch(e){}},600);
}catch(e){console.warn('v4 settings',e)}})();
