/* ED_icons — V6 (25 Dec 2026): painted icons (made with Higgsfield) in place of the UI's icon emojis.
   An emoji is swapped only where it works as an icon: alone in its own element, or in a short label in a known
   spot (help guide, HUD chips, quest rewards, buttons). Sentences, the match log, chat and the owner panel keep
   their emojis. Which picture is used comes from the label next to it (🛡️ by "Guard" = knight shield, by "Ward" =
   ghost shield, by "Knight" = knight helmet), so a shared emoji still gets the right picture.
   Off switch: window.__icons6=0 before this script runs. */
(function w(){
 if(typeof HERO==='undefined'||typeof HD==='undefined'||typeof BASES==='undefined'||typeof ST==='undefined'||!document.body||(typeof window.__spInfo!=='function'&&(w.t=(w.t||0)+1)<40)){setTimeout(w,400);return}
 if(window.__ic6||window.__icons6===0)return;window.__ic6=1;
 try{
 const RAW=/*ART*/{};
 /* one blob URL per picture, so every <img> carries a short src */
 const U={};for(const k in RAW){try{const b=atob(RAW[k].split(',')[1]),a=new Uint8Array(b.length);for(let i=0;i<b.length;i++)a[i]=b.charCodeAt(i);U[k]=URL.createObjectURL(new Blob([a],{type:'image/webp'}))}catch(e){U[k]=RAW[k]}}
 const N=e=>e.replace(/\uFE0F/g,'');
 const EMO=/\p{Extended_Pictographic}/u,ONE=/^(\p{Extended_Pictographic}\uFE0F?)$/u,EMG=/\p{Extended_Pictographic}\uFE0F?/gu;
 const SKK={k:['k_hunter','k_guard','k_crit'],v:['v_drain','v_evade','v_curse'],s:['s_ward','s_mend','mirror'],f:['f_ignite','f_scorch','f_ember'],i:['i_chill','i_freeze','i_prison'],h:['h_snare','h_trapper','h_hunt']};
 const STK={regen:'s_mend',haste:'st_haste',barrier:'st_barrier',godlike:'st_godlike',vamp:'v_drain',immune:'st_immune',vip:'st_vip',god:'st_undying',silence:'st_silence',fear:'st_fear',mirror:'mirror',overch:'st_overch'};
 /* emojis whose meaning is the same wherever they stand */
 const DEF={'❤':'stat_hp','⚔':'stat_ap','🔒':'ui_lock','💬':'ui_chat','✉':'ui_mail','📩':'ui_mail','🗑':'ui_trash','🚫':'ui_block','🚩':'ui_report','📺':'ui_ad','🏷':'ui_title','🪙':'coin','💎':'gem','🎲':'a_board','🃏':'a_cards','🦸':'a_heroes','🏅':'a_ranked','🏆':'a_ranked','🎮':'a_battle','🎟':'st_vip','🧱':'st_barrier','💪':'st_godlike','👼':'st_undying','🔇':'st_silence','😱':'st_fear','🔋':'st_overch','🪞':'mirror'};
 /* the tile guide uses the board's own tile pictures */
 const HELP={'⚔':'t_atk','🍹':'t_heal','💰':'t_gold','💣':'t_trap','🃏':'t_free','🦀':'t_mon','🛍':'t_shop','📖':'t_book','🌀':'t_portal','🏰':'b_castle','⛓':'t_jail'};
 const BE={},SE={};for(const b in BASES)BE[N(BASES[b].e)]='b_'+b;for(const k in ST)if(STK[k])SE[N(ST[k][0])]=STK[k];
 /* emoji -> [label, picture, test] pairs, Arabic labels included; longest label first */
 let PR=new Map();
 function pairs(){const m=new Map(),D=window.__ARD||{},add=(e,l,k)=>{if(!e||!l||!U[k])return;e=N(e);const a=m.get(e)||[];[l,D[l]].forEach(x=>{if(x&&typeof x==='string'&&!/[#<]/.test(x)&&!a.some(y=>y[0]===x&&y[1]===k))a.push([x,k,/^[\x20-\x7e]+$/.test(x)?new RegExp('(^|[^A-Za-z])'+x.replace(/[.*+?^${}()|[\]\\&]/g,'\\$&')+'($|[^A-Za-z])','i'):null])});m.set(e,a)};
  for(const h in SKK){const H=HERO[h];if(H&&H.sk)H.sk.forEach((s,i)=>add(s[0],s[1],SKK[h][i]))}
  for(const h in HD){const d=HD[h];add(d.e,d.n,'cls_'+h);add(d.e,d.nm,'cls_'+h)}
  if(typeof window.__spInfo==='function')for(const h in SKK){const I=window.__spInfo(h);if(I){add(I.e,I.n,'sp_'+h);if(h==='k')add('👑',I.n,'sp_k')}}
  for(const b in BASES)add(BASES[b].e,BASES[b].n,'b_'+b);
  for(const k in ST)if(STK[k])add(ST[k][0],ST[k][1],STK[k]);
  [['⚔','Battle','a_battle'],['🎲','Board','a_board'],['🃏','Cards','a_cards'],['🦸','Heroes','a_heroes'],['🏰','Bases','b_castle'],['💎','Collection','a_collection'],['🏅','Ranked & Guild','a_ranked']].forEach(x=>add(...x));
  for(const a of m.values())a.sort((x,y)=>y[0].length-x[0].length);PR=m}
 const hit=(c,t)=>{for(const [l,k,re] of c)if(re?re.test(t):t.includes(l))return k;return null};
 /* text of an element with a space between its parts (so <b>Guard</b><small>Halve</small> reads "Guard Halve") */
 const txt=p=>{const tw=document.createTreeWalker(p,NodeFilter.SHOW_TEXT),a=[];let n;while(n=tw.nextNode())a.push(n.nodeValue);return a.join(' ')};
 /* nearest label wins: climb from the icon until an ancestor's text names it (stop at big blocks) */
 function byLabel(e,el,deep){const c=PR.get(N(e));if(!c||!c.length)return null;let p=el;for(let d=0;d<(deep?4:1)&&p&&p!==document.body;d++,p=p.parentElement){if((p.textContent||'').length>220)break;const t=(p.getAttribute('data-tip')||p.getAttribute('data-t')||'')+' '+txt(p);const k=hit(c,t);if(k)return k}return null}
 function ctx(e,el){const n=N(e);
  if(el.closest('#help'))return HELP[n]||null;
  if(el.closest('.b4bl')){const s=el.closest('.b4bl>span');return s?(s.previousElementSibling?'land':'pass'):null}
  if(el.closest('.bpSt'))return DEF[n]||null;
  if(el.closest('.hc .nm'))return BE[n]||null;
  if(n==='⛓'&&el.closest('.hc'))return 't_jail';
  if(el.closest('.stc'))return SE[n]||DEF[n]||null;
  return undefined}
 const NO='.ae,#log,#logt,[id^="op"],.opn,.dnt,.mlt,.wr,.sin,textarea,input,script,style,svg,[contenteditable],.ic6';
 const LBL='#help,.s5st,.stc,.hc,.dqw,.dqr,.fe,.mlsec,.ttl5,.adtv,.b4n>em,button,.pn>b,.acat';
 function img(k,dim){const i=document.createElement('img');i.className='ic6'+(dim?' dim':'');i.alt='';i.draggable=false;i.src=U[k];i.dataset.k=k;return i}
 function keyFor(e,el,deep){const c=ctx(e,el);if(c!==undefined)return c&&U[c]?c:null;const k=byLabel(e,el,deep)||DEF[N(e)]||null;return k&&U[k]?k:null}
 function doText(tn){const v=tn.nodeValue;if(!v||!EMO.test(v))return;const el=tn.parentElement;if(!el||el.closest(NO))return;if(el.closest('.notr')&&!el.closest('.bpSP'))return;
  const tr=v.trim();
  if(ONE.test(tr)&&[...el.childNodes].every(n=>n===tn||(n.nodeType===3&&!n.nodeValue.trim()))){const k=keyFor(tr,el,1);if(k)tn.replaceWith(img(k,el.closest('.b4bl.dim')));return}
  if(!el.closest(LBL)||(v.length>44&&!el.closest('#help')))return;
  let last=0,f=null;v.replace(EMG,(m,i)=>{const k=keyFor(m,el,0);if(!k)return m;f=f||document.createDocumentFragment();if(i>last)f.appendChild(document.createTextNode(v.slice(last,i)));f.appendChild(img(k));last=i+m.length;return m});
  if(f){if(last<v.length)f.appendChild(document.createTextNode(v.slice(last)));tn.replaceWith(f)}}
 function walk(root){if(root.nodeType===3){doText(root);return}if(root.nodeType!==1||!EMO.test(root.textContent||''))return;if(root.closest&&root.closest(NO))return;
  const tw=document.createTreeWalker(root,NodeFilter.SHOW_TEXT),L=[];let n;while(n=tw.nextNode())if(EMO.test(n.nodeValue))L.push(n);L.forEach(doText)}
 const css=document.createElement('style');css.id='ic6css';
 css.textContent='img.ic6{display:inline-block;width:1.2em;height:1.2em;object-fit:contain;vertical-align:-.24em;margin:0 .03em;pointer-events:none;-webkit-user-drag:none} img.ic6.dim{opacity:.45;filter:grayscale(1)} .b4sh>i>img.ic6{width:1.25em;height:1.25em;filter:drop-shadow(0 0 1.5px rgba(255,236,190,.95))} .b4k img.ic6{width:1.5em;height:1.5em} .bpSP img.ic6{width:1.35em;height:1.35em}';
 document.head.appendChild(css);
 pairs();walk(document.body);
 /* synchronous, so the emoji never paints before its picture */
 new MutationObserver(rs=>{for(const r of rs){if(r.type==='characterData'){doText(r.target);continue}for(const n of r.addedNodes){if(n.nodeType===1&&n.classList.contains('ic6'))continue;if(n.isConnected)walk(n)}}}).observe(document.body,{childList:true,subtree:true,characterData:true});
 /* SP texts and the Arabic dictionary arrive later: rebuild the pairs then and look again */
 [2500,7000].forEach(t=>setTimeout(()=>{try{pairs();walk(document.body)}catch(e){}},t));
 window.__ic6U=U;
 }catch(e){console.warn('icons6',e)}
})();
