/* v5 (9 Dec, Pix): "add a lot more different types of achievements and make them more organized into categories and then sub
   categories". Keeps the 14 old achievement families (ids, progress and claims unchanged) and adds ~30 new families, each in
   levels like the old ones. New stats are counted in SV.st2 (saved with the rest of SV). The Achievements page gets a row of
   category buttons; inside a category the families are listed under sub-category headings. Portrait and landscape. */
(function w(){if(typeof SV==='undefined'||typeof ACH==='undefined'||!window.__achV||typeof menu!=='function'||typeof HD==='undefined'||typeof BASES==='undefined'||typeof cla!=='function'){setTimeout(w,500);return}
try{
 const S=()=>{const s=SV.st2=SV.st2||{};['cw','rw','fl','cb','qw','cws','bws','atk','mv','six','por','shv','fre','heal','gs','lvl','spc','xc','bdm','bmo','days','bls','ld'].forEach(k=>{if(typeof s[k]!=='number')s[k]=0});
  s.bw=s.bw||{};s.ch=s.ch||{};if(!Array.isArray(s.spn))s.spn=[];return s};S();
 const st=()=>SV.st2,HK=Object.keys(HD),BK=Object.keys(BASES);

 /* ---------- counting ---------- */
 let M={dmg:0,mon:0,done:0};
 const wrap=(name,f)=>{try{const o=window[name];if(typeof o!=='function')return;window[name]=f(o)}catch(e){}};
 const real=()=>typeof mode!=='undefined'&&mode!=='train';
 wrap('go',o=>function(){M={dmg:0,mon:0,done:0};return o.apply(this,arguments)});
 wrap('hurt',o=>function(i){let b=0;try{b=P&&P[i]?P[i].hp:0}catch(e){}const r=o.apply(this,arguments);try{if(i===1&&real()&&P&&P[1])M.dmg+=Math.max(0,b-P[1].hp)}catch(e){}return r});
 wrap('log',o=>function(t){const r=o.apply(this,arguments);try{if(!real()||typeof t!=='string'||!P||!P[0])return r;const me=P[0].name,s=st();if(!me||!t.startsWith(me))return r;const x=t.slice(me.length);
   let m;if((m=x.match(/^ plays .*→ moves (\d+)/))){const n=+m[1];s.mv+=n;if(n>=6)s.six++}
   else if(/monster slain/.test(x))M.mon++;
   else if(/^ uses the portal/.test(x))s.por++;
   else if(/^ uses (.+)!$/.test(x)){const n=x.match(/^ uses (.+)!$/)[1];s.spc++;if(!s.spn.includes(n))s.spn.push(n);try{if(typeof CAT!=='undefined'&&CAT.some(c=>c.n===n&&c.x))s.xc++}catch(e){}}
   else if(/^ browses the shop/.test(x))s.shv++;
   else if(/^ finds a free card/.test(x))s.fre++;
   else if(/^ heals/.test(x))s.heal++;
   else if(/^ \+5 gold/.test(x))s.gs++;
   else if(/^ levels up!/.test(x))s.lvl++;
   else if(/^ attacks with /.test(x))s.atk++}catch(e){}return r});
 wrap('fin',o=>function(win){const r=o.apply(this,arguments);try{if(real()&&!M.done&&P&&P[0]){M.done=1;const s=st();
   if(win){if(mode==='rank')s.rw++;else s.cw++;if(P[0].hp>=P[0].max)s.fl++;if(P[0].hp<=5)s.cb++;if(typeof round!=='undefined'&&round<=10)s.qw++;s.bw[SV.base]=(s.bw[SV.base]||0)+1;s.cws++;s.bws=Math.max(s.bws,s.cws)}else s.cws=0;
   s.bdm=Math.max(s.bdm,M.dmg);s.bmo=Math.max(s.bmo,M.mon);if(typeof sv==='function')sv()}}catch(e){}return r});
 wrap('ob2',o=>function(i){let rr=-1,n=0;try{rr=SV.boxes[i].r;n=SV.boxes.length}catch(e){}const r=o.apply(this,arguments);try{if(rr>=0&&SV.boxes.length<n){const s=st();s.ch[rr]=(s.ch[rr]||0)+1;if(typeof sv==='function')sv()}}catch(e){}return r});
 const daily=()=>{try{const s=st(),d=Math.floor(Date.now()/864e5);if(s.ld!==d){s.ld=d;s.days++}s.bls=Math.max(s.bls,SV.streak||0)}catch(e){}};daily();setInterval(daily,60000);

 /* ---------- the new families ---------- */
 const gearMax=()=>{try{return Object.values(SV.gear).flat().filter(v=>v>=10).length}catch(e){return 0}};
 const skins=()=>{let n=0;try{HK.forEach(h=>[1,2].forEach(v=>{if(window.__skOwned&&__skOwned(h,v))n++}))}catch(e){}return n};
 const blSum=()=>{try{return BK.reduce((a,b)=>a+(typeof BL==='function'?BL(b):1),0)}catch(e){return 0}};
 const blMax=()=>{try{return BK.filter(b=>BL(b)>=5).length}catch(e){return 0}};
 const T6=[1,10,25,50,100,250];
 const pl=(n,w,x)=>n+' '+(n===1?w:(x||w+'s'));
 /* [key, emoji, names, value, thresholds, description] */
 const NEW=[
  ['cw','🗡️',['Casual winner','Casual pro','Casual star','Casual hero','Casual champion','Casual legend'],()=>st().cw,T6,n=>'Win '+pl(n,'Casual match','Casual matches')],
  ['rw','👑',['Ranked winner','Ranked contender','Ranked fighter','Ranked veteran','Ranked elite','Ranked legend'],()=>st().rw,T6,n=>'Win '+pl(n,'Ranked match','Ranked matches')],
  ['ws','🔥',['On a roll','Hot streak','Unstoppable','Rampage','Godlike'],()=>st().bws,[2,3,5,7,10],n=>'Win '+n+' matches in a row'],
  ['fl','🛡️',['Untouched','Flawless','Spotless','Perfect guard','Invincible'],()=>st().fl,[1,5,15,40,100],n=>'Win '+pl(n,'match','matches')+' with full HP'],
  ['cb','💪',['Comeback kid','Survivor','Last stand','Never give up','Phoenix'],()=>st().cb,[1,5,15,40,100],n=>'Win '+pl(n,'match','matches')+' with 5 HP or less'],
  ['qw','⚡',['Quick win','Swift','Lightning','Blitz','Speed demon'],()=>st().qw,[1,5,15,40,100],n=>'Win '+pl(n,'match','matches')+' within 10 rounds'],
  ['dy','📅',['Visitor','Regular visitor','Loyal player','Dedicated','Lifer','Ancient'],()=>st().days,[3,7,15,30,60,100],n=>'Play on '+n+' different days'],
  ['at','🤺',['Brawler','Duelist','Fighter','Gladiator','Warmaster','War god'],()=>st().atk,[10,50,100,250,500,1000],n=>'Attack your enemy '+pl(n,'time')],
  ['bd','💢',['Heavy blow','Crusher','Smasher','Obliterator','Cataclysm'],()=>st().bdm,[20,40,60,80,100],n=>'Deal '+n+' damage in a single match'],
  ['bm','🐉',['Beast tamer','Monster rush','Monster mayhem','Monster storm','Monster apocalypse'],()=>st().bmo,[2,3,4,5,7],n=>'Defeat '+pl(n,'monster')+' in a single match'],
  ['mv','👣',['Wanderer','Traveller','Explorer','Pathfinder','Globetrotter','World walker'],()=>st().mv,[100,500,1000,2500,5000,10000],n=>'Move '+n+' tiles'],
  ['sx','🎲',['Lucky six','Six shooter','High roller','Dice lord','Fortune’s favourite'],()=>st().six,[5,25,50,100,250],n=>'Move 6 or more tiles in one go '+pl(n,'time')],
  ['po','🌀',['Portal hopper','Gate walker','Rift runner','Void traveller','Portal master'],()=>st().por,[5,25,50,100,250],n=>'Use a portal '+pl(n,'time')],
  ['he','❤️',['Medic','Healer','Life giver','Lifebinder','Immortal soul'],()=>st().heal,[10,50,100,250,500],n=>'Land on a potion '+pl(n,'time')],
  ['gs','💰',['Coin finder','Gold digger','Treasure seeker','Fortune hunter','Midas'],()=>st().gs,[10,50,100,250,500],n=>'Land on a gold sack '+pl(n,'time')],
  ['fr','🎁',['Lucky find','Free loader','Gift magnet','Fortune’s child','Jackpot'],()=>st().fre,[5,25,50,100,250],n=>'Find '+pl(n,'free card')+' in chests on the board'],
  ['sv','🛒',['Window shopper','Browser','Shop regular','Market fan','Shopaholic'],()=>st().shv,[10,50,100,250,500],n=>'Visit a shop on the board '+pl(n,'time')],
  ['lv','⭐',['Level up','Rising','Ascending','Empowered','Transcendent'],()=>st().lvl,[10,50,100,250,500],n=>'Level up '+pl(n,'time')+' in matches'],
  ['sp','✨',['Trickster','Tactician','Strategist','Mastermind','Grandmaster of tricks'],()=>st().spc,[10,50,100,250,500],n=>'Use '+pl(n,'special card')],
  ['xc','☄️',['Extreme!','Extreme player','Extreme master','Extreme legend'],()=>st().xc,[1,10,50,150],n=>'Use '+pl(n,'Extreme card')],
  ['un','🗂️',['Curious','Experimenter','Versatile','Card scholar','Card encyclopedia'],()=>st().spn.length,[3,6,10,15,20],n=>'Use '+n+' different special cards'],
  ['gm','🔨',['Maxed gear','Gear master','Armoury','Full armoury','Forge legend'],gearMax,[1,3,6,10,18],n=>'Fully upgrade '+pl(n,'gear item')+' (level 10)'],
  ['sk','👗',['Stylish','Fashionista','Wardrobe','Skin collector','Skin legend'],skins,[1,3,6,9,12],n=>'Own '+pl(n,'hero skin')],
  ['bl','🏗️',['Builder','Mason','Architect','Master builder','Kingdom builder'],blSum,[10,15,20,28,35],n=>'Reach '+n+' base levels in total'],
  ['bx','🏰','Fortress,Stronghold,Citadel,Empire'.split(','),blMax,[1,3,5,7],n=>'Max out '+pl(n,'base')+' (level 5)'],
  ['c2','🟡',['Golden find','Golden touch','Golden hoard','Golden vault'],()=>st().ch[2]||0,[1,5,15,40],n=>'Open '+pl(n,'Gold chest')],
  ['c3','🟣',['Platinum find','Platinum touch','Platinum hoard','Platinum vault'],()=>st().ch[3]||0,[1,5,15,40],n=>'Open '+pl(n,'Platinum chest')],
  ['c4','🌟',['Legendary find','Legendary luck','Legendary hoard','Legendary vault'],()=>st().ch[4]||0,[1,3,10,25],n=>'Open '+pl(n,'Legendary chest')],
  ['ls','📆',['Faithful','Devoted fan','Steadfast','Unbreakable','Eternal flame'],()=>st().bls,[7,14,30,60,100],n=>'Reach a '+n+'-day login streak'],
  ['gp','🛡️',['Guild helper','Guild pillar','Guild hero','Guild legend','Guild founder'],()=>SV.gp||0,[10,100,250,500,1000],n=>'Earn '+n+' guild points']];
 HK.forEach(h=>{const nm=(HD[h]&&HD[h].n)||h;NEW.push(['h_'+h,'🦸',[nm+' rookie',nm+' adept',nm+' veteran',nm+' expert',nm+' master',nm+' legend'],()=>(SV.st&&SV.st.hw&&SV.st.hw[h])||0,T6,n=>'Win '+pl(n,'match','matches')+' as the '+nm])});
 BK.forEach(b=>{const nm=(BASES[b]&&BASES[b].n)||b;NEW.push(['b_'+b,'🏯',[nm+' keeper',nm+' guardian',nm+' warden',nm+' lord',nm+' master',nm+' legend'],()=>st().bw[b]||0,T6,n=>'Win '+pl(n,'match','matches')+' with the '+nm+' base'])});
 const DESC={};
 const rew=(k)=>k%3===2?{gems:[5,10,20][Math.floor(k/3)]||20}:{gold:[50,100,0,200,300][k]||150};
 const NEWE=[];NEW.forEach(f=>{const key='n_'+f[0];DESC[key]=f[5];f[4].forEach((t,k)=>NEWE.push(['n_'+f[0]+'_'+t,f[1],f[2][k]||f[2][f[2].length-1],f[3],t,rew(k),key,k+1,f[4].length]))});
 /* 51_admin keeps a copy of the original table and puts it back whenever the online settings arrive (owner balance):
    add the new entries to that copy too, and put any missing ones back */
 const ensure=()=>{try{const have=new Set(ACH.map(a=>a[0]));NEWE.forEach(e=>{if(!have.has(e[0]))ACH.push(e)});
  const T=window.__admTables&&__admTables();if(T&&T.DEF&&Array.isArray(T.DEF.ACH)&&!T.DEF.ACH.some(a=>a&&a[0]==='n_cw_1')){const ser=JSON.parse(JSON.stringify(NEWE,(k,v)=>typeof v==='function'?undefined:v));ser.forEach(x=>T.DEF.ACH.push(x))}
  if(T&&T.TB&&T.TB.ACH&&T.TB.ACH!==ACH)NEWE.forEach(e=>{if(!T.TB.ACH.some(a=>a[0]===e[0]))T.TB.ACH.push(e)})}catch(e){}};
 ensure();setInterval(ensure,1000);
 /* old families: same wording as before */
 const OD=(f,n)=>{const p=(w,x)=>pl(n,w,x);return ({w:'Win '+p('battle'),p:'Play '+p('match','matches'),d:'Deal '+n+' damage to enemies',m:'Defeat '+p('monster'),b:'Cast '+p('magic book spell'),s:'Buy '+p('card')+' in shops',j:'Send your enemy to jail '+p('time'),e:'Escape jail '+p('time'),c:'Play '+p('card'),x:'Open '+p('chest'),g:'Make '+p('gear upgrade')+' in total',h:'Win a match with all 6 heroes',sh:'Collect '+p('hero shard'),r:'Reach '+n+' rank points (RP)'})[f]||('Reach '+n)};
 const desc=(key,n)=>DESC[key]?DESC[key](n):OD(key,n);

 /* ---------- grouping ---------- */
 const fams=()=>{const G={};ACH.forEach(a=>{const k=a[6]||a[0];(G[k]=G[k]||[]).push(a)});return G};
 const curOf=g=>g.find(a=>!SV.ach[a[0]])||g[g.length-1];
 window.__achV=()=>Object.values(fams()).map(curOf);
 const N=k=>'n_'+k;
 const CATS=[
  ['bat','⚔️','Battle',[['Victories',['w',N('cw'),N('ws'),N('fl'),N('cb'),N('qw')]],['Matches',['p',N('dy')]],['Combat',['d',N('at'),N('bd')]],['Monsters',['m',N('bm')]]]],
  ['brd','🎲','Board',[['Movement',[N('mv'),N('sx'),N('po')]],['Jail',['j','e']],['Tiles',[N('he'),N('gs'),N('fr'),N('sv'),N('lv')]]]],
  ['crd','🃏','Cards',[['Dice cards',['c']],['Special cards',[N('sp'),N('xc'),N('un')]],['Spells',['b']],['Shopping',['s']]]],
  ['her','🦸','Heroes',[['Hero mastery',HK.map(h=>N('h_'+h)).concat(['h'])],['Gear',['g',N('gm')]],['Skins',[N('sk')]]]],
  ['bas','🏰','Bases',[['Base mastery',BK.map(b=>N('b_'+b))],['Building',[N('bl'),N('bx')]]]],
  ['col','💎','Collection',[['Chests',['x',N('c2'),N('c3'),N('c4')]],['Shards',['sh']],['Loyalty',[N('ls')]]]],
  ['rnk','🏅','Ranked & Guild',[['Ranked',['r',N('rw')]],['Guild',[N('gp')]]]]];
 /* anything not placed above (future families) goes to the last category */
 const placed=new Set(CATS.flatMap(c=>c[3].flatMap(s=>s[1])));
 const ready=a=>{try{return !SV.ach[a[0]]&&a[3]()>=a[4]}catch(e){return false}};
 let CUR=null,keepTop=0;
 window.__achCat=k=>{CUR=k;keepTop=0;try{menu()}catch(e){}};
 const U=window.__U||{};
 const row=a=>{let v=0;try{v=Math.min(a[3](),a[4])}catch(e){}const ok=v>=a[4],cl=SV.ach[a[0]],gem=!a[5].gold,rw='<img alt="" src="'+(gem?U.gem:U.coin)+'">'+(a[5].gold||a[5].gems);
  return `<div class="arow ${cl?'cl':''}" onclick="window.achPop&&achPop('${a[0]}')"><span class="ae">${a[1]}</span><div class="ai"><b>${a[2]}${a[8]>1?'<i class="axp">+</i>':''}</b><div class="gbar"><i style="width:${100*v/a[4]}%"></i></div><small>${v} / ${a[4]}${a[7]?' · Level '+a[7]+' of '+a[8]:''}</small></div>${cl?'<em>✓ Done</em>':ok?`<button class="opr" onclick="event.stopPropagation();cla('${a[0]}')">${rw}</button>`:`<span class="arw">${rw}</span>`}</div>`};
 function build(){try{ensure();
  if(typeof tab==='undefined'||tab!=='jour'||typeof JT==='undefined'||JT!=='ach')return;const L=document.querySelector('#mb .spn2 .alist');if(!L||L.dataset.c2)return;
  const G=fams(),extra=Object.keys(G).filter(k=>!placed.has(k));
  const cats=CATS.map(c=>[c[0],c[1],c[2],c[3].concat(c[0]==='rnk'&&extra.length?[['More',extra]]:[])]);
  const info=cats.map(c=>{const ks=c[3].flatMap(s=>s[1]).filter(k=>G[k]),all=ks.flatMap(k=>G[k]);return{done:all.filter(a=>SV.ach[a[0]]).length,tot:all.length,rdy:ks.filter(k=>ready(curOf(G[k]))).length}});
  if(!CUR||!cats.some(c=>c[0]===CUR)){const i=info.findIndex(x=>x.rdy);CUR=cats[i>=0?i:0][0]}
  const c=cats.find(x=>x[0]===CUR);
  const bar='<div class="acat">'+cats.map((x,i)=>`<button class="${x[0]===CUR?'on':''}" onclick="__achCat('${x[0]}')"><span>${x[1]}</span><b>${x[2]}</b><small>${info[i].done}/${info[i].tot}</small>${info[i].rdy?'<i class="v4d"></i>':''}</button>`).join('')+'</div>';
  let h='';c[3].forEach(([sub,ks])=>{const fs=ks.filter(k=>G[k]);if(!fs.length)return;const all=fs.flatMap(k=>G[k]);h+=`<div class="ash"><b>${sub}</b><small>${all.filter(a=>SV.ach[a[0]]).length} / ${all.length}</small></div>`+fs.map(k=>row(curOf(G[k]))).join('')});
  L.insertAdjacentHTML('beforebegin',bar);L.innerHTML=h;L.dataset.c2=1;L.scrollTop=keepTop;L.addEventListener('scroll',()=>{keepTop=L.scrollTop},{passive:true});
  const b=document.querySelector('#mb .acat .on');if(b)b.scrollIntoView({block:'nearest',inline:'center'})}catch(e){console.warn('ach2',e)}}
 const _m=menu;menu=function(){const r=_m.apply(this,arguments);build();return r};
 /* the claim-all helper and other code call cla → menu, which rebuilds; also catch a page drawn some other way */
 setInterval(build,600);

 /* ---------- the levels window (all families) ---------- */
 window.achPop=function(id){const a=ACH.find(x=>x[0]===id);if(!a)return;const g=fams()[a[6]||a[0]]||[a],cur=curOf(g);let v=0;try{v=a[3]()}catch(e){}const Mn=document.getElementById('menu');let p=Mn.querySelector('.mpop');if(p)p.remove();p=document.createElement('div');p.className='mpop apop';
  p.innerHTML='<div class="pn"><b>'+a[1]+' '+g[0][2]+(g.length>1?' · '+g.length+' levels':'')+'</b><div class="tl">'+g.map(t=>{const dn=SV.ach[t[0]],cu=!dn&&t===cur,rw=t[5].gold?'🪙 '+t[5].gold:'💎 '+t[5].gems;return '<div class="tr '+(dn?'dn':cu?'cu':'lk')+'"><i>'+(dn?'✓':t[7])+'</i><div>'+t[2]+'<small>'+desc(t[6]||t[0],t[4])+(dn?' · Completed':cu?' · you have '+Math.min(v,t[4]):'')+'</small></div><span>'+rw+'</span></div>'}).join('')+'</div><button class="bt x" onclick="this.closest(\'.mpop\').remove()">Close</button></div>';
  p.onclick=e=>{if(e.target===p)p.remove()};Mn.appendChild(p)};


 /* ---------- Arabic (10 Dec, Pix): names, descriptions, categories for the Settings → Language translator (__ARD, numbers as #) ---------- */
 (function arw(){const D=window.__ARD;if(!D){setTimeout(arw,400);return}try{
  const add=(k,v)=>{k=String(k).replace(/\s+/g,' ').trim().replace(/\d+([.,]\d+)?/g,'#');if(k&&!D[k])D[k]=v};
  const AN={cw:['فائز ودّي','محترف ودّي','نجم ودّي','بطل ودّي','زعيم الوديات','أسطورة الوديات'],
   rw:['فائز مصنَّف','منافس مصنَّف','مقاتل مصنَّف','مخضرم مصنَّف','نخبة المصنفات','أسطورة المصنفات'],
   ws:['في أوج العطاء','سلسلة ملتهبة','لا يُوقَف','اكتساح','خارق'],fl:['لم يُمَس','بلا خدش','ناصع','حارس مثالي','لا يُقهَر'],
   cb:['فتى العودة','الناجي','الصمود الأخير','لا تستسلم أبدًا','العنقاء'],qw:['فوز سريع','خاطف','البرق','الهجوم الخاطف','شيطان السرعة'],
   dy:['زائر','زائر دائم','لاعب وفيّ','مخلص','مدى الحياة','عريق'],at:['مشاكس','مبارز','مقاتل','مصارع','سيد الحرب','إله الحرب'],
   bd:['ضربة قوية','الساحق','المحطِّم','المُبيد','الكارثة'],bm:['مروِّض الوحوش','اندفاع الوحوش','فوضى الوحوش','عاصفة الوحوش','نهاية الوحوش'],
   mv:['متجوِّل','مسافر','مستكشف','رائد الطريق','جوّاب الآفاق','عابر العالم'],sx:['ستة محظوظة','صاحب الستات','المغامر الكبير','سيد النرد','محبوب الحظ'],
   po:['قافز البوابات','عابر البوابات','عدّاء الصدوع','مسافر الفراغ','سيد البوابات'],he:['مسعف','معالج','واهب الحياة','حارس الحياة','روح خالدة'],
   gs:['جامع العملات','باحث عن الذهب','باحث عن الكنوز','صائد الثروات','ميداس'],fr:['لُقية محظوظة','صياد المجّاني','مغناطيس الهدايا','ابن الحظ','الجائزة الكبرى'],
   sv:['متفرج المتاجر','متصفِّح','زبون دائم','عاشق السوق','مدمن التسوق'],lv:['ترقية','في صعود','في ارتقاء','مُعزَّز','متجاوز الحدود'],
   sp:['المخادع','التكتيكي','الاستراتيجي','العقل المدبِّر','أستاذ الحيل الأكبر'],xc:['خارق!','لاعب خارق','سيد الخوارق','أسطورة الخوارق'],
   un:['فضولي','مجرِّب','متعدد المواهب','عالِم البطاقات','موسوعة البطاقات'],gm:['عتاد كامل','سيد العتاد','مستودع أسلحة','ترسانة كاملة','أسطورة الحدادة'],
   sk:['أنيق','خبير الموضة','خزانة أزياء','جامع الأزياء','أسطورة الأزياء'],bl:['بنّاء','حجّار','مهندس','كبير البنّائين','باني الممالك'],
   bx:['حصن','معقل','قلعة حصينة','إمبراطورية'],c2:['لُقية ذهبية','لمسة ذهبية','كنز ذهبي','خزنة ذهبية'],
   c3:['لُقية بلاتينية','لمسة بلاتينية','كنز بلاتيني','خزنة بلاتينية'],c4:['لُقية أسطورية','حظ أسطوري','كنز أسطوري','خزنة أسطورية'],
   ls:['وفيّ','معجب مخلص','ثابت','لا ينكسر','الشعلة الأبدية'],gp:['مساعد العشيرة','عماد العشيرة','بطل العشيرة','أسطورة العشيرة','مؤسس العشيرة']};
  const AD={cw:'انتصارات في مباريات ودية: #',rw:'انتصارات في مباريات مصنَّفة: #',ws:'انتصارات متتالية: #',fl:'انتصارات بصحة كاملة: #',
   cb:'انتصارات: # وصحتك # أو أقل',qw:'انتصارات: # خلال # جولات أو أقل',dy:'العب في # أيام مختلفة',at:'هاجم خصمك # مرة',
   bd:'أحدث # ضرر في مباراة واحدة',bm:'اهزم # وحوش في مباراة واحدة',mv:'تحرَّك # خانة',sx:'تحرَّك # خانات أو أكثر دفعة واحدة # مرة',
   po:'استخدم بوابة # مرة',he:'قف على جرعة # مرة',gs:'قف على كيس ذهب # مرة',fr:'اعثر على # بطاقة مجانية في صناديق اللوحة',
   sv:'زُر متجرًا على اللوحة # مرة',lv:'ارتقِ # مرة في المباريات',sp:'استخدم # بطاقة خاصة',xc:'استخدم # بطاقة خارقة',
   un:'استخدم # بطاقات خاصة مختلفة',gm:'طوِّر # قطع عتاد بالكامل (المستوى #)',sk:'امتلك # أزياء أبطال',bl:'اجمع # مستوى للقواعد إجمالًا',
   bx:'طوِّر # قواعد إلى الحد الأقصى (المستوى #)',c2:'افتح # صناديق ذهبية',c3:'افتح # صناديق بلاتينية',c4:'افتح # صناديق أسطورية',
   ls:'حقِّق سلسلة دخول لمدة # يومًا',gp:'اكسب # نقطة عشيرة'};
  const HR=['مبتدئ','ماهر','مخضرم','خبير','سيد','أسطورة'],BR=['حافظ','حارس','آمر','حاكم','سيد','أسطورة'];
  NEW.forEach(f=>{const k=f[0];let an=AN[k],ad=AD[k];
   if(k.startsWith('h_')){const h=k.slice(2),x=D[(HD[h]&&HD[h].n)||h]||(HD[h]&&HD[h].n)||h;an=HR.map(r=>r+' '+x);ad='اربح # مباراة بصفتك '+x}
   if(k.startsWith('b_')){const b=k.slice(2),x=D[(BASES[b]&&BASES[b].n)||b]||(BASES[b]&&BASES[b].n)||b;an=BR.map(r=>r+' قاعدة '+x);ad='اربح # مباراة بقاعدة '+x}
   if(!an||!ad)return;
   f[2].forEach((n,i)=>add(n,an[i]||an[an.length-1]));
   add(f[1]+' '+f[2][0]+' · '+f[4].length+' levels',f[1]+' '+an[0]+' · # مستويات');
   f[4].forEach(t=>{const en=f[5](t);add(en,ad);add(en+' · Completed',ad+' · مكتمل');add(en+' · you have '+t,ad+' · لديك #')})});
  [['Board','اللوحة'],['Cards','البطاقات'],['Collection','المجموعة'],['Ranked & Guild','المصنفة والعشيرة'],['Victories','الانتصارات'],['Matches','المباريات'],
   ['Combat','القتال'],['Monsters','الوحوش'],['Movement','الحركة'],['Jail','السجن'],['Tiles','الخانات'],['Special cards','البطاقات الخاصة'],['Spells','التعاويذ'],
   ['Shopping','التسوق'],['Hero mastery','إتقان الأبطال'],['Gear','العتاد'],['Base mastery','إتقان القواعد'],['Building','البناء'],['Loyalty','الولاء'],
   ['Ranked','المصنفة'],['More','المزيد']].forEach(([a,b])=>add(a,b));
 }catch(e){console.warn('ach2 ar',e)}})();
 const css=document.createElement('style');css.textContent=`
#mb .acat{display:flex;gap:6px;overflow-x:auto;overflow-y:hidden;padding:4px 2px 6px;margin:2px 0 4px;flex:none;scrollbar-width:none}
#mb .acat::-webkit-scrollbar{display:none}
#mb .acat button{position:relative;flex:none;display:flex;align-items:center;gap:5px;padding:5px 10px;border-radius:12px;border:2px solid #b88a3a;background:linear-gradient(#262a48,#151830);color:#f3e7c8;font:400 14px 'Lilita One',system-ui,sans-serif;cursor:pointer;box-shadow:inset 0 1px 0 #ffffff1a,0 2px 3px #0008}
#mb .acat button span{font-size:16px;line-height:1}
#mb .acat button small{font:700 10px system-ui,sans-serif;color:#d8cfa8;opacity:.85}
#mb .acat button.on{background:linear-gradient(#ffe9a6,#f5c242 55%,#d4901c);color:#3a2006;border-color:#7a4a0e}
#mb .acat button.on small{color:#5a3608}
#mb .acat button .v4d{position:absolute;top:-4px;right:-4px;width:11px;height:11px;border-radius:50%;background:#ff3b30;border:2px solid #fff}
#mb .alist .ash{display:flex;align-items:baseline;justify-content:space-between;gap:8px;margin:8px 2px 3px;padding:0 4px 3px;border-bottom:2px solid #e8b84e66}
#mb .alist .ash:first-child{margin-top:2px}
#mb .alist .ash b{font:400 16px 'Lilita One',system-ui,sans-serif;color:#ffd87a;text-shadow:0 2px 0 #000a}
#mb .alist .ash small{font:700 11px system-ui,sans-serif;color:#e8dcc0cc}
`;document.head.appendChild(css);
 try{if(typeof sv==='function')sv()}catch(e){}
}catch(e){console.warn('v5 ach2',e)}})();
