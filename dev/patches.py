# V4 build-time patches to the V3 code inside base.html (base.html itself and the locked V3 artifact stay untouched).
# Each patch: (name, old, new) - old must appear exactly once.
P = [
 # V5 (4 Dec): the turn clock keeps running on the skill-upgrade page
 ('skill page timer 0', "function upTb(){const el=$('tb');if(over||!P||$('intro').style.display==='flex'){el.style.display='none';return}\n const me=cur===0,res=me&&busy&&!FT,", "/* V5 4 Dec (Pix): the turn clock keeps running while the skill-upgrade page is open */const upO=()=>{const u=$('upm');return !!(u&&u.style.display==='flex')};\nfunction upTb(){const el=$('tb');if(over||!P||$('intro').style.display==='flex'){el.style.display='none';return}\n const me=cur===0,res=me&&busy&&!FT&&!upO(),"),
 ('skill page timer 1', "function tick1(){if($('menu').style.display==='flex'||over||!P||cur!==0||(busy&&!FT)||", "function tick1(){if($('menu').style.display==='flex'||over||!P||cur!==0||(busy&&!FT&&!upO())||"),
 ('skill page timer 2', "function tmo(){tm=0;miss++;log('⏱ Time is up! Missed turns: '+miss+'/4');if(miss>=4){forfeit();return}\n", "function tmo(){tm=0;miss++;log('⏱ Time is up! Missed turns: '+miss+'/4');if(miss>=4){forfeit();return}\n if(upO()){/* time ran out on the skill page: pick for the player, then the turn carries on */try{const p=P[0];let n=20;while(p.pts>0&&n--){const c=p.sk.map((l,j)=>l<3?j:-1).filter(j=>j>=0);if(!c.length)break;up(c[Math.floor(Math.random()*c.length)])}log('⭐ A skill was upgraded for you')}catch(e){}try{ask()}catch(e){}$('upm').style.display='none';return}\n"),
 # V5 (4 Dec): tapping a base says which base it is and what it does (Pix)
 ('base tile info', "if(t==='base'){n=i===(P&&P[0]?P[0].base:0)?['🏰 Your base','Pass or land to level up']:['🏰 Enemy base','Landing here gets you jailed']}", "if(t==='base'){const me=i===(P&&P[0]?P[0].base:0),q=P&&P[me?0:1],bt=q&&q.bt;let nm='',d='',e='🏰';try{if(bt&&BASES[bt]){nm=BASES[bt].n+' ';e=BASES[bt].e;d=bdesc(bt,me?BL(bt):1).replace(' · ','<br>')+'<br>'}}catch(x){}n=me?[e+' Your '+nm+'base',d+'Pass or land to level up']:[e+' Enemy '+nm+'base',d+'Landing here gets you jailed']}"),
 # V5 (4 Dec): heroes stand on the lifted new base platforms (window.__hyB from 20c_sqbase.js)
 ('hero on lifted base 0', 'hop[k]={a:WB(a),b:WB(b),t:0,to:b}}', 'hop[k]={a:WB(a),b:WB(b),t:0,to:b,fa:a}}'),
 ('hero on lifted base 1', 'h.position.set(q.a.x+(q.b.x-q.a.x)*u+o[0],.56+Math.sin(u*Math.PI)*', 'h.position.set(q.a.x+(q.b.x-q.a.x)*u+o[0],.56+(window.__hyB?window.__hyB(q.fa)*(1-u)+window.__hyB(q.to)*u:0)+Math.sin(u*Math.PI)*'),
 ('hero on lifted base 2', 'h.position.set(w.x+o[0],.56+Math.sin(t*2+k)*.02,w.z+o[1]);', 'h.position.set(w.x+o[0],.56+(window.__hyB?window.__hyB(vis[k]):0)+Math.sin(t*2+k)*.02,w.z+o[1]);'),
 # V5 (4 Dec): holding a card shows its target tiles
 ('hold shows targets 2', 'if(!found)selC=null;hlOn=new Set(selC?spots(selC):[])}', 'if(!found)selC=null;const hc=window.__hlHold!=null&&P&&P[0]?P[0].hand[+window.__hlHold]:null;hlOn=new Set(selC?spots(selC):hc?spots(hc):[])}'),
 ('hold shows targets 0', 'let hlOn=new Set();window.__hlGet=()=>hlOn;', 'let hlOn=new Set();window.__hlGet=()=>hlOn;/* v5 (4 Dec): holding a card (before a swipe) lights its target tiles like a first tap */window.__hlHold=null;window.__hlNow=()=>{try{if(selC)return;const c=window.__hlHold!=null&&P&&P[0]?P[0].hand[+window.__hlHold]:null;hlOn=new Set(c?spots(c):[])}catch(x){}};'),
 ('hold shows targets 1', "}else if(hlOn.size&&!document.querySelector('#hand .c:hover'))hlOn=new Set()}catch(x){}},200);", "}else if(window.__hlHold!=null)window.__hlNow();else if(hlOn.size&&!document.querySelector('#hand .c:hover'))hlOn=new Set()}catch(x){}},200);"),
 # V5 (4 Dec): swipe up to play a card — hint texts
 ('swipe text 0', "'👇 Tap a card, then tap it again to play'", "'👇 Swipe a card up to play it, or tap it twice'"),
 ('swipe text 1', '#hand .c.csel::after{content:"Tap again to play";', '#hand .c.csel::after{content:"Tap again or swipe up";'),
 ('swipe text 2', 'These are your <b>dice cards</b>. Tap a card, then tap it again to play it and move on the board.', 'These are your <b>dice cards</b>. Swipe a card up to play it and move on the board (or tap it twice).'),
 # V5: base upgrade blueprint costs (Pix, 3 Dec)
 ('base blueprint costs', 'const BPN=[0,2,4,7,12];', 'const BPN=[0,2,6,15,40];'),
 # V5: chest shards each go to a random hero (was: all shards to one hero)
 ('chest shards spread', "h=pick(Object.keys(HD));SV.sh[h]=(SV.sh[h]||0)+q;SV.boxes.splice(i,1);SV.msg='Chest opened: +'+q+' '+HD[h].n+' shards'", "HK=Object.keys(HD);for(let j=0;j<q;j++){const h=pick(HK);SV.sh[h]=(SV.sh[h]||0)+1}SV.boxes.splice(i,1);SV.msg='Chest opened: +'+q+' shards'"),
 ('chest info text', "Shards go to a random hero.", "Each shard goes to a random hero."),
 # guild perks: drop the "Guild name change" reward
 ('guild perk name change', "[8,'Guild name change',0],", ""),
 # guild list: Cancel request button sized like the other row buttons
 ('guild cancel btn', '<button class="opr rm" onclick="guCancelReq()">Cancel</button>', '<button class="opr jn rm" onclick="guCancelReq()">Cancel</button>'),
 # guild list rows + overview header: the guild's logo
 ('guild list logo', '<img class="gbn" alt="" style="filter:${HU[i%3]}" src="${U.m_guild}">', '${window.__glgH?window.__glgH(g.n,i,""):""}',2),
 ('guild overview logo', "<img class=\"gbn big\" alt=\"\" style=\"filter:'+HU[gi%3]+'\" src=\"'+U.m_guild+'\">", "'+(window.__glgH?window.__glgH(g.n,gi,'big'):'')+'"),
 # guild create: logo picker under the name, saved with the guild
 ('guild create picker', "(all?'<input id=\"gun\" class=\"sin\" maxlength=\"18\" placeholder=\"Guild name\">':'')", "(all?'<input id=\"gun\" class=\"sin\" maxlength=\"18\" placeholder=\"Guild name\">'+(window.__glgPick?window.__glgPick(0):''):'')"),
 ('guild create save', "SV.myGuild={n};GU.push({n,m:1});", "SV.myGuild={n,lg:window.__glgSel||0};GU.push({n,m:1});"),
 # guild manage: logo picker section; Save stores it
 ('guild manage picker', "'<div class=\"frh\">Guild message</div><div class=\"gbx\">", "'<div class=\"frh\">Guild logo</div><div class=\"gbx glbx\">'+(window.__glgPick?window.__glgPick(g.lg||0):'')+'</div><div class=\"frh\">Guild message</div><div class=\"gbx\">"),
 ('guild manage save', "g.msg=(v('gmsg')||'').trim();", "g.msg=(v('gmsg')||'').trim();if(window.__glgSel!=null)g.lg=window.__glgSel;"),
 # guild members: role colours, leader → co-leaders → members when sorted by role, last online line
 ('guild member sort', "L.sort((a,b)=>(isOn(b.id)-isOn(a.id))||(F[SORT]||F.role)(a,b));", "L.sort((a,b)=>SORT==='role'?(RO[a.role]-RO[b.role])||(isOn(b.id)-isOn(a.id))||(b.rp-a.rp):(isOn(b.id)-isOn(a.id))||(F[SORT]||F.role)(a,b));"),
 ('guild member row', '<div class="fr3 gm ${m.you?\'you\':\'\'}" onclick="guMem(\'${m.id}\')">', '<div class="fr3 gm g${m.role} ${m.you?\'you\':\'\'}" onclick="guMem(\'${m.id}\')">'),
 ('guild member last online', "<span>${RK[rkOf(m.rp)][0]} · Lv ${m.lv} · ${m.w} wins</span></div><div class=\"gpv\">", "<span>${RK[rkOf(m.rp)][0]} · Lv ${m.lv} · ${m.w} wins</span><span class=\"lso\">${window.__lastOn?window.__lastOn(m.id,m.you):''}</span></div><div class=\"gpv\">"),
 # guild overview: members count next to the guild level
 ('guild overview count', "let h=_g();const I=info(SV.guild);", "let h=_g();const I=info(SV.guild);h=h.replace(/(<b>Guild level \\d+<\\/b>)/,'<div class=\"glr\">$1<em class=\"gmc\">'+members().length+' / '+MAXM+' members</em></div>');"),
 # friends list: last online line
 ('friends last online', "<span>W-L ${f.w}-${f.l} · vs you ${f.wv}-${f.lv}</span></div>", "<span>W-L ${f.w}-${f.l} · vs you ${f.wv}-${f.lv}</span><span class=\"lso\">${window.__lastOn?window.__lastOn(f.id,0,f.seen):''}</span></div>"),
 # board: "HP" in the health bars
 ('hp label', "<span>${p.hp}/${p.max}</span>", "<span>HP ${p.hp}/${p.max}</span>"),
 ('hp label live', "if(sp)sp.textContent=v+'/'+p.max", "if(sp)sp.textContent='HP '+v+'/'+p.max"),
 # rank road: show what each reward is, and a reward window after claiming
 ('rank road reward', "const st=i===0?'<em>Start</em>':SV.rku[i]?'<em>✔ Claimed</em>':i<=cur?'<button class=\"rcl\" onclick=\"__rkClaim('+i+')\">CLAIM</button>':'<span>'+r.gold+' 🪙 '+r.gems+' 💎</span>';",
  "const rw=r?'<span class=\"rrw\"><img alt=\"\" src=\"'+U.coin+'\">'+r.gold+'<img alt=\"\" src=\"'+U.gem+'\">'+r.gems+'</span>':'';const st=i===0?'<em>Start</em>':SV.rku[i]?rw+'<em>✔ Claimed</em>':i<=cur?rw+'<button class=\"rcl\" onclick=\"__rkClaim('+i+')\">CLAIM</button>':rw;"),
 ('rank claim popup', "if(SV.rkPend===i)SV.rkPend=0;try{__sfx&&__sfx('chest')}catch(e){}try{sv()}catch(e){}__rrClose();menu()};",
  "if(SV.rkPend===i)SV.rkPend=0;try{__sfx&&__sfx('chest')}catch(e){}try{sv()}catch(e){}__rrClose();menu();try{window.__rwShow&&window.__rwShow(bad(i),RK[i][0]+' reward!',[[U.coin,'+'+(r.gold||0),'Gold'],[U.gem,'+'+(r.gems||0),'Gems']])}catch(e){}};"),
 # mail: no simulated friend gifts when playing online (03_friends meant to switch these off, but mailInit can't be swapped from an add-on)
 ('no fake gifts online', "if(SV.mday!==day){SV.mday=day;shuf(FR)", "if(SV.mday!==day&&!(window.__FRON&&window.__FRON.on)){SV.mday=day;shuf(FR)"),
 # V4 heroes from Pix's character sheet: a 7th model file m/mdl6.js sets window.__H4 = {name:{g,t}}, merged over the V3 models
 ('model part 7', "var N=6,i=0,tries=0;", "var N=7,i=0,tries=0;"),
 ('model merge v4 heroes', "try{D=JSON.parse(el.textContent)}catch(e){}", "try{D=JSON.parse(el.textContent)}catch(e){}try{if(D&&window.__H4){Object.assign(D,window.__H4);window.__H4=null}}catch(e){}"),
 # new spectre (already glowing cyan): skip the old darken + pale-blue tint, keep a light glow
 ('spectre loader tint', "(k==='spectre'?o.material.color.setRGB(.46,.5,.62)", "(k==='spectre'&&!window.__H4S?o.material.color.setRGB(.46,.5,.62)"),
 ('spectre board tint', "m.userData.__spB=1;m.color.lerp(new G.V.Color(0xdff6ff),.6);if(m.emissive){m.emissive.setRGB(.22,.32,.38)}", "m.userData.__spB=1;if(window.__H4S){const sv=window.__specL||.55;m.color.setRGB(sv,sv,sv*1.04);if(m.emissive){m.emissive.setRGB(.1,.1,.1);if(m.map)m.emissiveMap=m.map}}else{m.color.lerp(new G.V.Color(0xdff6ff),.6);if(m.emissive){m.emissive.setRGB(.22,.32,.38)}}"),
 # sudden death: the big V4 banner instead of the small one
 ('sudden death banner', "try{window.__bigPop&&window.__bigPop('Sudden death!',false)}catch(e){}", "try{window.__sdPop?window.__sdPop():window.__bigPop&&window.__bigPop('Sudden death!',false)}catch(e){}"),
 # daily quests only on Journal → Rewards (not on Achievements)
 ('dq not on achievements', "if(tab==='jour'){const sp=document.querySelector('#mb .spn2');if(sp&&!document.querySelector('#mb .dq3'))", "if(tab==='jour'&&(()=>{try{return JT!=='ach'}catch(e){return true}})()){const sp=document.querySelector('#mb .spn2');if(sp&&!document.querySelector('#mb .dq3'))"),
 # journal tutorial: a step for daily quests
 ('journal tutorial dq', "{s:'rew',t:()=>$q('.csh'),m:'<b>Chests</b>", "{s:'rew',t:()=>$q('.dq3'),m:'<b>Daily quests</b>: 3 new quests every day. Play matches to finish them, then tap <b>CLAIM</b> for gold or gems. New quests come at midnight.'},\n   {s:'rew',t:()=>$q('.csh'),m:'<b>Chests</b>"),
 # board tutorial: Back / Next buttons instead of tap anywhere
 ('tutorial buttons', "'<small>Tap anywhere to continue</small></div>';try{window.__tutP&&window.__tutP(s.x,r,bx,ar)}catch(e){}}",
  "'<div class=\"tnv\"><button class=\"bt tbk\" '+(k?'':'disabled')+'>◀ Back</button><button class=\"bt tnx\">'+(k===STEPS.length-1?'Done ✓':'Next ▶')+'</button></div></div>';bx.querySelector('.tbk').onclick=e=>{e.stopPropagation();if(k>0){k--;show();try{snd(500,.05,'triangle')}catch(x){}}};bx.querySelector('.tnx').onclick=e=>{e.stopPropagation();k++;show();try{snd(600,.05,'triangle')}catch(x){}};try{window.__tutP&&window.__tutP(s.x,r,bx,ar)}catch(e){}}"),
 ('tutorial no tap', "T3.addEventListener('click',()=>{if(k>=STEPS.length)return;k++;show();try{snd(600,.05,'triangle')}catch(e){}});", ""),
 # online guilds: guild perks follow the guild's level (from all members' points) when online
 ('glv online', "glv=()=>Math.min(10,1+Math.floor((SV.gp||0)/100));", "glv=()=>(window.__glv&&window.__glv())||Math.min(10,1+Math.floor((SV.gp||0)/100));"),
 # hero pictures in menus (Collection etc.) = the same 2D art as the Battle page
 ('heroShot 2D', "function heroShot(h){if(SNAP[h])return SNAP[h];", "function heroShot(h){try{const S=window.__SKI||{},k=(SV.skin&&SV.skin[h])||0,a=S['b'+k+h]||S['b0'+h];if(a)return a}catch(e){}if(SNAP[h])return SNAP[h];"),
 # new 3D bases: the hero's base spot is the corner tile itself (the base's round platform sits there)
 ('base spot on corner', "const d=(i?.38:-.38)*1.14;w.x+=d;w.z+=d", "const d=(i?.38:-.38)*1.14*(i===0&&window.__WBk0!=null?window.__WBk0:(i!==0&&window.__WBk12!=null?window.__WBk12:(window.__WBk!=null?window.__WBk:-.35)));w.x+=d;w.z+=d"),
 # enemy base (tile 12): 20% larger like yours, and a little further into the corner
 ('enemy base size', "if(i===0){const BS=1.2;m.updateMatrix();const pp=new V.Vector3(Mt.px,Mt.plat,Mt.pz).applyMatrix4(m.matrix);m.scale.multiplyScalar(BS);m.position.sub(pp).multiplyScalar(BS).add(pp);m.userData.__bs=BS}",
  "if(i===0||i===12){const BS=1.2;m.updateMatrix();const pp=new V.Vector3(Mt.px,Mt.plat,Mt.pz).applyMatrix4(m.matrix);m.scale.multiplyScalar(BS);m.position.sub(pp).multiplyScalar(BS).add(pp);m.userData.__bs=BS;if(i===12){const k=window.__EBin!=null?window.__EBin:.05;m.position.x-=k;m.position.z-=k}}"),
 # Debug box: only the owners see it; everyone's messages are queued for the owner panel's Debug tab
 ('debug owners only', "L.push(m);let d=document.getElementById('dbgbox');", "L.push(m);try{(window.__dbgQ=window.__dbgQ||[]).push({m:m.slice(0,400),t:Date.now()});if(window.__dbgQ.length>60)window.__dbgQ.shift()}catch(e){}if(!(window.__dbgOK&&window.__dbgOK()))return;let d=document.getElementById('dbgbox');"),
 # camera a little further back so the bigger corner bases and portals stay on screen
 ('camera back', "window.__fitCR=base*1.12*wide}", "window.__fitCR=base*1.12*wide*(window.__fitK||1.1)}"),
 # 3D die: never crash on an odd roll value (0, NaN, negative) -> "NV[v] is not iterable"
 ('die roll safe', "roll=function(s){const v=(s-1)%6+1,", "roll=function(s){const v=((((Math.round(+s)||1)-1)%6)+6)%6+1,"),
 # shop: test gold button removed for players (owners have "Give myself" in the owner panel)
 ('shop test btn', "hint='<button class=\"bt sm\" onclick=\"SV.gold+=200;SV.gems+=10;sv();menu()\">Test: +200 gold, +10 gems</button>';", "hint='';"),
 # frozen (ice mage) shows FROZEN instead of STUNNED when the turn is skipped
 ('frozen 0', "v.skip=1;log('❄️ '+v.name+' is frozen in ice!')", "v.skip=1;v.frz=1;log('❄️ '+v.name+' is frozen in ice!')"),
 ('frozen 1', "if(cur===0&&p.skip){p.skip--;log('You are stunned!');", "if(cur===0&&p.skip){p.skip--;log(p.frz?'You are frozen!':'You are stunned!');p.frz=0;"),
 ('frozen 2', "if(p.skip){p.skip--;log(p.name+' is stunned!');end();return}", "if(p.skip){p.skip--;log(p.name+(p.frz?' is frozen!':' is stunned!'));p.frz=0;end();return}"),
 ('frozen 3', "if(t==='You are stunned!')window.__stunAt=Date.now();else if(cur===1&&/ is stunned!$/.test(String(t))){Q.push([0,'Enemy stunned!','#ffd23a',0,'tS']);pop()}", "if(t==='You are stunned!'||t==='You are frozen!'){window.__stunAt=Date.now();window.__stunF=t==='You are frozen!'}else if(cur===1&&/ is (stunned|frozen)!$/.test(String(t))){const fz=/frozen!$/.test(String(t));Q.push([0,fz?'Enemy frozen!':'Enemy stunned!',fz?'#9fe3ff':'#ffd23a',0,'tS']);pop()}"),
 ('frozen 4', "Q.push([0,'Stunned!','#ffd23a',0,'tS'])", "Q.push([0,window.__stunF?'Frozen!':'Stunned!',window.__stunF?'#9fe3ff':'#ffd23a',0,'tS'])"),
 # Blizzard freezes too
 ('blizzard 0', "log('📖 Blizzard: foe slowed and stunned');o.slow=3;o.skip=1", "log('📖 Blizzard: foe slowed and frozen');o.slow=3;o.skip=1;o.frz=1"),
 ('blizzard 1', "nm='Blizzard';o.slow=3;o.skip=1;cast('blizzard',i,1-i,[['Slowed','#9fe3ff'],['Stunned','#ffd166']])", "nm='Blizzard';o.slow=3;o.skip=1;o.frz=1;cast('blizzard',i,1-i,[['Slowed','#9fe3ff'],['Frozen','#9fe3ff']])"),
 # board tiles: smoother cartoon look (no colour banding, soft-shaded cliffs instead of facets). Revert: window.__TSM=0 or drop these 4
 ('tile smooth u', 'uniforms:{mp:{value:map},tn:{value:new V.Color(tn)},ry:{value:ry},ck:{value:1},cq:{value:6}},side:V.DoubleSide,', 'uniforms:{mp:{value:map},tn:{value:new V.Color(tn)},ry:{value:ry},ck:{value:1},cq:{value:6},sm:{value:0}},side:V.DoubleSide,'),
 ('tile smooth u2', "fragmentShader:'uniform sampler2D mp;uniform vec3 tn;uniform float ry;uniform float ck;uniform float cq;", "fragmentShader:'uniform sampler2D mp;uniform vec3 tn;uniform float ry;uniform float ck;uniform float cq;uniform float sm;"),
 ('tile smooth rock', 'if(rock){vec3 fn=normalize(cross(dFdx(vW),dFdy(vW)));float h=fract(sin(dot(floor(fn*3.),vec3(12.9,78.2,37.7)))*43758.5);float fd=dot(fn,normalize(vec3(.55,.35,.75)));float fs=fd>.45?1.08:fd>.0?.86:.64;vec3 rc=mix(vec3(.88,.55,.3),vec3(.8,.47,.24),h);', 'if(rock){vec3 fn=sm>.5?normalize(vN):normalize(cross(dFdx(vW),dFdy(vW)));float h=sm>.5?clamp(.45-vY*.9,0.,1.):fract(sin(dot(floor(fn*3.),vec3(12.9,78.2,37.7)))*43758.5);float fd=dot(fn,normalize(vec3(.55,.35,.75)));float fs=sm>.5?(fd>.3?1.1:fd>-.15?.92:.74):(fd>.45?1.08:fd>.0?.86:.64);vec3 rc=sm>.5?mix(vec3(.96,.64,.36),vec3(.74,.41,.21),h):mix(vec3(.88,.55,.3),vec3(.8,.47,.24),h);'),
 ('tile smooth on', 'tgM=mkTex(T.map,0xffffff,.06);tgMe=mkTex(T.map,0xcdb68a,.06);tgM.userData.__ct=tgMe.userData.__ct=1}', 'tgM=mkTex(T.map,0xffffff,.06);tgMe=mkTex(T.map,0xcdb68a,.06);tgM.userData.__ct=tgMe.userData.__ct=1;if(window.__TSM!==0)[tgM,tgMe].forEach(m=>{m.uniforms.sm.value=1;m.uniforms.cq.value=28;m.uniforms.ck.value=.75;if(window.__TNEW){m.uniforms.ry.value=-99;m.uniforms.ck.value=window.__tileCk||1;m.uniforms.cq.value=window.__tileCq||9;if(window.__TOY!==0&&m.uniforms.ty){m.uniforms.ty.value=1;m.uniforms.tb.value=window.__toyTb||.9;m.uniforms.yr.value.set(-.3,window.__tileCliffY||.24)}m.uniforms.tn.value.multiplyScalar(1.12)}})}'),
 # new tile: taller (chunky block) and a little wider (smaller gaps); top stays at the same height
 ('tile size', "top.scale.set(sx,sx,sx);top.position.y=.565-bb.max.y*sx;", "{const kw=window.__TNEW?(window.__tileW||.96):1,kh=window.__TNEW?(window.__TTOY?(window.__tileH||1.75):1.45):1;top.scale.set(sx*kw,sx*kh,sx*kw);top.position.y=.565-bb.max.y*sx*kh}"),
 # tiles: flat even light on the top (no dark triangle from the model's top faces)
 ('tile flat top', 'float s=mix(.95,d>.55?1.12:d>.1?.82:.58,ck);', 'float s=mix(.95,d>.55?1.12:d>.1?.82:.58,ck);if(sm>.5&&vN.y>.45)s=1.04;'),
  ('tile top solid', "vec3 c=texture2D(mp,vU).rgb*tn;bool gr", "vec3 c=texture2D(mp,vU).rgb*tn;if(sm>.5&&vN.y>(ty>.5?.55:.85)&&vY>.28)c=vec3(.975,.83,.59)*tn;bool gr"),
  ('turn min 1', "<div class=\"tn\">Turn<br>${round}", "<div class=\"tn\">Turn<br>${Math.max(1,round)}"),
  ('no cliff spikes on new tiles', "if(hs(i,7,7)>.35){const cl=new V.Mesh(cliffG,cliffM)", "if(!window.__TNEW&&hs(i,7,7)>.35){const cl=new V.Mesh(cliffG,cliffM)"),
  ('skin model', "MOD[h]=()=>mk(HM[h],2.62,'h')||f0()", "MOD[h]=()=>{let sk=null;try{sk=window.__skinKey?window.__skinKey(h):null}catch(e){}const HS=window.__heroS||.87;return (sk&&GM[sk]&&mk(sk,2.62*HS*(window.__skinS||1.1),'h'))||mk(HM[h],2.62*HS*(h==='s'?(window.__specS||.9):1),'h')||f0()}"),
  ('skin loader', "window.__mdlRun=function(){window.__mdlRun=null;if(V.GLTFLoader){", "window.__addGM=(k,d,cb)=>{try{const s=atob(d.g),u=new Uint8Array(s.length);for(let j=0;j<s.length;j++)u[j]=s.charCodeAt(j);const img=new Image(),tx=new V.Texture(img);tx.flipY=false;tx.encoding=V.LinearEncoding;img.onload=()=>{tx.needsUpdate=true};img.src='data:image/jpeg;base64,'+d.t;new V.GLTFLoader().parse(u.buffer,'',g=>{g.scene.traverse(o=>{if(o.isMesh&&o.material){o.material.map=tx;o.material.color&&o.material.color.setRGB(1,1,1);o.material.metalness=0;o.material.roughness=.85;o.material.needsUpdate=true}});GM[k]=g.scene;cb&&cb(1)},e=>{console.warn('skin model',k,e);cb&&cb(0)})}catch(e){console.warn('skin model',k,e);cb&&cb(0)}};window.__mdlRun=function(){window.__mdlRun=null;if(V.GLTFLoader){"),
  ('pfp only owned', "Object.keys(POR()).map(k=>", "Object.keys(POR()).filter(k=>!window.__pfOK||window.__pfOK(k)).map(k=>"),
  ('vs my pic', "<div class=\"vs3\"><div class=\"av\"><img alt=\"\" src=\"'+(POR()[SV.mine]||'')", "<div class=\"vs3\"><div class=\"av\"><img alt=\"\" src=\"'+((window.__myPic&&__myPic())||POR()[SV.mine]||'')"),
  ('rolloff pic', "const prt=p=>'<div class=\"rp\">'+(HD[p.h]?pimg(p.h)", "const prt=p=>'<div class=\"rp\">'+(HD[p.h]?((window.__plPic&&__plPic(p))?'<img alt=\"\" src=\"'+__plPic(p)+'\">':pimg(p.h))"),
  ('idle facing', 'else{const w=WB(vis[k]);h.position.set(w.x+o[0],.56+Math.sin(t*2+k)*.02,w.z+o[1])}', "else{const w=WB(vis[k]);h.position.set(w.x+o[0],.56+Math.sin(t*2+k)*.02,w.z+o[1]);if(window.__faceIdle===1&&!TP[k]){let ty;try{if(typeof cur!=='undefined'&&cur===k&&!over){const n=WB((vis[k]+1)%N);ty=Math.atan2(n.x-w.x,n.z-w.z)}else ty=Math.atan2(-w.x,-w.z)}catch(e){ty=Math.atan2(-w.x,-w.z)}const d=Math.atan2(Math.sin(ty-h.rotation.y),Math.cos(ty-h.rotation.y));h.rotation.y+=d*Math.min(1,dt*5)}}"),
  ('base cel', "mat.uniforms.ck.value=1.3;mat.uniforms.cq.value=5;", "mat.uniforms.ck.value=window.__baseCk||1.6;if(mat.uniforms.tb)mat.uniforms.tb.value=window.__baseTb||1.8;if(window.__TOY!==0&&mat.uniforms.ty){mat.uniforms.ty.value=1;mat.uniforms.yr.value.set(-.37,window.__baseCliffY||-.13)}mat.uniforms.cq.value=window.__baseCq||9;"),
  ('tile depth row', "top=new V.Mesh(window.__TG.geo,tgM);top.userData.__wd=1;", "top=new V.Mesh((()=>{const DF=window.__TDF||{13:1.12,14:1.0,15:1.22,16:1.1,17:1.17},f=window.__TNEW&&DF[i];if(!f)return window.__TG.geo;const g=window.__TG.geo.clone(),p=g.attributes.position,b=window.__TG.geo.boundingBox,cut=b.max.y-.07;for(let k=0;k<p.count;k++){const y=p.getY(k);if(y<cut)p.setY(k,cut-(cut-y)*f)}p.needsUpdate=true;g.computeBoundingBox();g.computeBoundingSphere();return g})(),tgM);top.userData.__wd=1;"),
  ('idle face centre', 'let ty=p.jail?toCam:head;const d0=ang(head,toCam);if(!p.jail&&Math.abs(d0)>Math.PI*.45)ty=head+d0*.5;', "let ty;if(p.jail)ty=toCam;else if(window.__faceV3===1){ty=head;const d0=ang(head,toCam);if(Math.abs(d0)>Math.PI*.45)ty=head+d0*.5}else if(typeof cur!=='undefined'&&cur===k&&!over)ty=head;else{const dc=G3.die&&G3.die.position;const cx=dc?dc.x:0,cz=dc?dc.z:0;ty=Math.atan2(cx-h.position.x,cz-h.position.z)}"),
  ('turn arrow cel', ' const mkA=c=>{const g=new V.Group(),m=new V.Mesh(new V.ConeGeometry(.13,.26,4),new V.MeshBasicMaterial({color:c,depthTest:false,transparent:true}));m.rotation.x=Math.PI;m.renderOrder=20;\n  const o=new V.Mesh(new V.ConeGeometry(.17,.33,4),new V.MeshBasicMaterial({color:0x1d1126,depthTest:false,transparent:true}));o.rotation.x=Math.PI;o.position.y=.01;o.renderOrder=19;g.add(o);g.add(m);g.visible=false;S.add(g);return g};', ' const mkA=c=>{const g=new V.Group(),gm=new V.DataTexture(new Uint8Array([120,120,200,200,255,255]),6,1,V.LuminanceFormat);gm.minFilter=gm.magFilter=V.NearestFilter;gm.generateMipmaps=false;gm.needsUpdate=true;\n  const geo=new V.ConeGeometry(.28,.58,4,1);geo.computeVertexNormals();\n  const m=new V.Mesh(geo,new V.MeshToonMaterial({color:c,gradientMap:gm,emissive:c,emissiveIntensity:.12,depthTest:false,transparent:true}));m.rotation.x=Math.PI;m.renderOrder=20;\n  const o=new V.Mesh(geo,new V.MeshBasicMaterial({color:0x1d1126,side:V.BackSide,depthTest:false,transparent:true}));o.rotation.x=Math.PI;o.scale.setScalar(1.2);o.renderOrder=19;\n  const hl=new V.Mesh(new V.ConeGeometry(.09,.2,4,1),new V.MeshBasicMaterial({color:0xffffff,depthTest:false,transparent:true}));hl.rotation.x=Math.PI;hl.position.set(-.07,.09,.07);hl.renderOrder=21;\n  g.add(o);g.add(m);g.add(hl);g.visible=false;S.add(g);return g};'),
  ('turn arrow height', 'a.position.set(h.position.x,h.position.y+3.0+Math.sin(t*4)*.08,h.position.z)', 'a.position.set(h.position.x,h.position.y+((P[k]&&P[k].skn)?3.05:2.8)+Math.sin(t*4)*.1,h.position.z)'),
  ('turn arrow colours', 'const A=[mkA(0x4fb3ff),mkA(0xff5a4f)]', 'const A=[mkA(0x2f8cff),mkA(0xff3b30)]'),
  ('new item art', 'const tex=(V,k)=>{if(T[k])return T[k];const t=new V.TextureLoader().load(D[k]);', "const tex=(V,k)=>{if(T[k])return T[k];const t=window.__celTex?window.__celTex(V,(window.__NSP&&window.__NSP[k.replace(/^shop[TRBL]$/,'shop')])||D[k]):new V.TextureLoader().load((window.__NSP&&window.__NSP[k.replace(/^shop[TRBL]$/,'shop')])||D[k]);"),
  ('new item size', 'h=H[kk]||.7', 'h=(H[kk]||.7)*(window.__NSP&&window.__NSP[kk]?(window.__nspK||1.2):1)*(window.__TOY!==0?1.08:1)'),
  ('new item centre', 'M[k]=new V.SpriteMaterial({map:tex(V,k),transparent:true,alphaTest:.15,depthWrite:true}));s=new V.Sprite(m);s.center.set(.5,.02)', 'M[k]=new V.SpriteMaterial({map:tex(V,k),transparent:true,alphaTest:.15,depthWrite:true}));s=new V.Sprite(m);s.center.set(.5,window.__NSP&&window.__NSP[k]?(window.__nspC||.12):(window.__sprC||.1))'),
  ('base tex smooth u', 'uniforms:{mp:{value:map},tn:{value:new V.Color(tn)},ry:{value:ry},ck:{value:1},cq:{value:6},sm:{value:0}}', 'uniforms:{mp:{value:map},tn:{value:new V.Color(tn)},ry:{value:ry},ck:{value:1},cq:{value:6},sm:{value:0},tb:{value:0}}'),
  ('base tex smooth d', 'uniform float sm;varying', 'uniform float sm;uniform float tb;varying'),
  ('base tex smooth s', 'vec3 c=texture2D(mp,vU).rgb*tn;if(sm>.5', 'vec3 c=texture2D(mp,vU,tb).rgb*tn;if(sm>.5'),
  ('tile side soft', 'float l=dot(c,vec3(.299,.587,.114));float d=dot(normalize(vN)', 'if(sm>.5&&vN.y<=.45)c=mix(c,vec3(.92,.64,.42),.3);float l=dot(c,vec3(.299,.587,.114));float d=dot(normalize(vN)'),
  ('tile outline thin', 'o.cBlk=top;outline(top);', 'o.cBlk=top;outline(top);try{const ol=top.children.find(c=>c.userData.__olc);if(ol&&window.__TTOY&&window.__toyOL!==1)ol.visible=false;if(ol){if(!window.__OUTT){window.__OUTT=mkOut(V);window.__OUTT.uniforms.uW.value=window.__tileOW||.0025;window.__OUTT.uniforms.uC.value.set(0x4a2c18)}ol.material=window.__OUTT}}catch(e){}'),
  ('cage smaller', 'cg.scale.setScalar(1.3);S.add(cg)', 'cg.scale.setScalar(1.3*(window.__cageS||.75));S.add(cg)'),
  ('toy u', 'sm:{value:0},tb:{value:0}}', 'sm:{value:0},tb:{value:0},ty:{value:0},yr:{value:new V.Vector2(-.3,.3)}}'),
  ('toy d', 'uniform float tb;varying', 'uniform float tb;uniform float ty;uniform vec2 yr;varying'),
  ('toy s', "c=floor(c*cq+.5)/cq;gl_FragColor=vec4(c*s,1.);}'});\n    tgM=mkTex", "if(ty>.5){if(gr)c*=vec3(.88,.8,.86);if(!gr&&vY<yr.y-.03){float gl=dot(c,vec3(.299,.587,.114));c=vec3(.6,.62,.66)*(.6+.75*gl);}if(vN.y>.3&&vN.y<.93)s*=1.1;if(vN.y<=.3){float a=clamp((vY-yr.x)/(yr.y-yr.x),0.,1.);s*=mix(.68,1.03,a*a*(3.-2.*a));}}c=floor(c*cq+.5)/cq;gl_FragColor=vec4(c*s,1.);}'});\n    tgM=mkTex"),
  ('toy island merge', 'if(D&&window.__H4){Object.assign(D,window.__H4);window.__H4=null}', 'if(D&&window.__H4){Object.assign(D,window.__H4);window.__H4=null}if(D&&window.__TOYM){Object.assign(D,window.__TOYM);window.__TOYI=1;window.__TOYM=null}'),
  ('toy island place', "if(GM.cisland){const m=mk('cisland',5.51);if(m){m.rotation.y=-Math.PI/2;const k=5.51/.9541;m.position.y+=.13-.4618*k;", "if(GM.cisland){const m=mk('cisland',5.51);if(m){const TI=window.__TOYI;m.rotation.y=TI?-.04:-Math.PI/2;const k=5.51/(TI?.951:.9541);m.position.y+=.13-(TI?.377:.4618)*k;"),
  ('cage fits hero', 'cg.position.set(h.position.x,cg.userData.y,h.position.z);cg.visible=cg.userData.y<4.8}}', 'cg.position.set(h.position.x,cg.userData.y,h.position.z);cg.visible=cg.userData.y<4.8;try{const mm=h.userData.m;const sf=window.__skF?window.__skF(k):1;if(mm&&(cg.userData.fm!==mm||cg.userData.sf!==sf)){cg.userData.fm=mm;cg.userData.sf=sf;const b=new V.Box3().setFromObject(mm),hh=(b.max.y-b.min.y)/(h.scale.y||1)*.95*sf;if(hh>0)cg.scale.setScalar(Math.max(1.3*(window.__cageS||.75)*sf,hh*1.1/1.55))}}catch(e){}}}'),
  ('mm real a', 'later(wait,()=>{clr();const foe={n:NM[', 'const AI=()=>{clr();const foe={n:NM['),
  ('mm real b', "later(1600,()=>start(m,foe,rnk(rp),'Opponent found!'))})};\n window.__mmCancel=()=>close();", "later(1600,()=>start(m,foe,rnk(rp),'Opponent found!'))};if(window.__mmReal&&window.__mmReal(m,later,AI,close))return;later(wait,AI)};\n window.__mmCancel=()=>{try{window.__mmStop&&window.__mmStop()}catch(e){}close()};"),
  ('portal jump spots', 'TP[k]={ph:0,t:0,a:WB(vis[k]),b:WB(p.via2)}', 'TP[k]={ph:0,t:0,a:(window.__portSpotL&&window.__portSpotL(k,vis[k]))||WB(vis[k]),b:(window.__portSpotL&&window.__portSpotL(k,p.via2))||WB(p.via2)}'),
  ('models parallel', "<script>(function(){var N=7,i=0,tries=0;function nx(){if(i>=N){var e=document.createElement('script');e.type='application/json';e.id='mdl';e.textContent=window.__MD.join('');window.__MD=null;document.body.appendChild(e);if(window.__mdlRun)window.__mdlRun();return}var s=document.createElement('script');s.src='m/mdl'+i+'.js?v=3'+(tries?'&r='+tries:'');window.__mdlI=i;s.onload=function(){if(window.__MD&&window.__MD[i]!=null){i++;tries=0;nx()}else retry()};s.onerror=retry;document.head.appendChild(s)}function retry(){tries++;if(tries>6)window.__mdlSlow=1;setTimeout(nx,Math.min(4000,800*tries))}nx()})();", "<script>(function(){var N=7,got=0,done=0;window.__MD=window.__MD||[];function fin(){if(done)return;for(var q=0;q<N;q++)if(window.__MD[q]==null)return;done=1;var e=document.createElement('script');e.type='application/json';e.id='mdl';e.textContent=window.__MD.join('');window.__MD=null;document.body.appendChild(e);if(window.__mdlRun)window.__mdlRun()}function one(i,tries){var s=document.createElement('script');s.src='m/mdl'+i+'.js?v=4'+(tries?'&r='+tries:'');s.onload=function(){if(window.__MD&&window.__MD[i]!=null)fin();else retry(i,tries)};s.onerror=function(){retry(i,tries)};document.head.appendChild(s)}function retry(i,tries){tries++;if(tries>6)window.__mdlSlow=1;setTimeout(function(){one(i,tries)},Math.min(4000,800*tries))}for(var k=0;k<N;k++)one(k,0)})();"),
  ('skip unused animated heroes', "const files=Object.values(HERO).concat(MON,['bat']);", "const files=window.__RIGHERO?Object.values(HERO).concat(MON,['bat']):['bat'];"),
  ('mail keeps 30', 'SV.mail=SV.mail.slice(0,8)}', 'SV.mail=SV.mail.filter((m,i)=>i<30||(m.g&&!m.c))}'),
  ('season frame line', '+sw(s)+\'<p class="rsz">A new season has started.', '+sw(s)+(window.__frLine?window.__frLine(s.rk):\'\')+\'<p class="rsz">A new season has started.'),
("collection hero logos follow equipped skin",
 """onclick="c3h('${k}')">${pimg(k)}</button>""",
 """onclick="c3h('${k}')">${window.__hLogo&&__hLogo(k)?'<img alt="" src="'+__hLogo(k)+'">':pimg(k)}</button>"""),
("guild perks: 7 perks, max level 8",
 "GPK=[[2,'Loot box timers -10%',0],[3,'+1 starting AP',1],[4,'+2 starting HP',1],[5,'+5 starting gold',1],[6,'Deck points +1',0],[7,'More guild members',0],[9,'Shard shop discount',0]],glv=()=>(window.__glv&&window.__glv())||Math.min(10,",
 "GPK=[[2,'Loot box timers -10%',1],[3,'+1 starting AP',1],[4,'+2 starting HP',1],[5,'+5 starting gold',1],[6,'Deck points +1',1],[7,'+10 guild members',1],[8,'Shard shop -20%',1]],glv=()=>(window.__glv&&window.__glv())||Math.min(8,"),
("deck max (tg)","else if(d.length<5&&dpts(d)+c.cost<=10&&","else if(d.length<5&&dpts(d)+c.cost<=(window.__dmx?__dmx():10)&&"),
("deck max (grid)","const on=d.includes(c.id),can=d.length<5&&pts+c.cost<=10&&","const on=d.includes(c.id),can=d.length<5&&pts+c.cost<=(window.__dmx?__dmx():10)&&"),
("deck max (why)","pts+sel.cost>10?'Not enough points left'","pts+sel.cost>(window.__dmx?__dmx():10)?'Not enough points left'"),
("deck max (pips)","[1,2,3,4,5,6,7,8,9,10].map(n=>'<i class=\"'+(n<=pts?'on':'')+'\"></i>').join('')+'<span>'+pts+' / 10 points","Array.from({length:(window.__dmx?__dmx():10)},(_,j)=>j+1).map(n=>'<i class=\"'+(n<=pts?'on':'')+'\"></i>').join('')+'<span>'+pts+' / '+(window.__dmx?__dmx():10)+' points"),
("shard discount (card)","<div class=\"ocd\">${pc}<div class=\"otop\"><div class=\"omed\">${pimg(o.h)}</div><div class=\"oqty\"><img alt=\"\" src=\"${U.s_gem}\"><b>×${o.q}</b></div></div><div class=\"onm\">${HD[o.h].n}</div>${price(o.c,o.gem,(o.gem?SV.gems:SV.gold)>=o.c,'buy('+i+')')}",
 "<div class=\"ocd\">${pc}${window.__sdc&&__sdc(o)<o.c?'<span class=\"gbn\">-20%</span>':''}<div class=\"otop\"><div class=\"omed\">${pimg(o.h)}</div><div class=\"oqty\"><img alt=\"\" src=\"${U.s_gem}\"><b>×${o.q}</b></div></div><div class=\"onm\">${HD[o.h].n}</div>${price(window.__sdc?__sdc(o):o.c,o.gem,(o.gem?SV.gems:SV.gold)>=(window.__sdc?__sdc(o):o.c),'buy('+i+')')}"),
("shard discount (buy)","function buy(i){const o=SV.offers[i],k=o.gem?'gems':'gold';if(SV[k]>=o.c){SV[k]-=o.c;","function buy(i){const o=SV.offers[i],k=o.gem?'gems':'gold',cc=window.__sdc?__sdc(o):o.c;if(SV[k]>=cc){SV[k]-=cc;"),
("nav labels (Pix 26 Nov)","[['shop','Shop'],['coll','Collection'],['main','Battle'],['comm','Community'],['jour','Journal']]","[['shop','Shop'],['coll','Arsenal'],['main','Play'],['comm','Social'],['jour','Quests']]"),
('rename (used to upgrade bas','(used to upgrade bases in Collection → Base)','(used to upgrade bases in Arsenal → Base)'),
('rename gear in Collection →','gear in Collection → Hero.','gear in Arsenal → Hero.'),
('rename bases in Collection ','bases in Collection → Base.','bases in Arsenal → Base.'),
("rename coll:{name:'Collecti","coll:{name:'Collection'","coll:{name:'Arsenal'"),
("rename comm:{name:'Communit","comm:{name:'Community'","comm:{name:'Social'"),
("rename jour:{name:'Journal'","jour:{name:'Journal'","jour:{name:'Quests'"),
("rename ['coll','🃏','Collect","['coll','🃏','Collection'],['main','⚔️','Main'],['comm','👥','Community'],['jour','📜','Journal']","['coll','🃏','Arsenal'],['main','⚔️','Play'],['comm','👥','Social'],['jour','📜','Quests']"),
('rename hero shards</b> here','hero shards</b> here. Use them in the <b>Collection</b> page','hero shards</b> here. Use them in the <b>Arsenal</b> page'),
('rename base blueprints</b> ','base blueprints</b> here. Use them in the <b>Collection</b> page','base blueprints</b> here. Use them in the <b>Arsenal</b> page'),
("cel bands soft edges (fire base blotches)","float qq=lf>.75?1.18:lf>.4?1.0:.8;","float qq=.8+.2*smoothstep(.3,.5,lf)+.18*smoothstep(.65,.85,lf);"),
("lava is not rock (fire base blotches)","c.r>c.g*1.2&&c.b<c.g&&vN.y<.55","c.r>c.g*1.2&&c.b<c.g&&vN.y<.55&&c.r<.62"),
("pond centre island hook","m.userData.toonW=.01;S.add(m)}","m.userData.toonW=.01;S.add(m);if(window.__POND)window.__POND(V,S,m)}"),
("tile + base cliffs warm brown like Pix's pond picture","c=vec3(.6,.62,.66)*(.6+.75*gl);","c=vec3(.8,.55,.34)*(.6+.75*gl);"),
("landing ring above the portal surface (flicker)","m=MK[i]=mk(V);m.position.y=.7;o.g.add(m)","m=MK[i]=mk(V);m.position.y=o.t==='portal'?.86:.7;o.g.add(m)"),
("__arr safe when player is gone (menu errors @433)","window.__arr=k=>vis[k]===P[k].pos&&!hop[k]&&P[k].via==null;","window.__arr=k=>{const q=P&&P[k];if(!q)return true;return vis[k]===q.pos&&!hop[k]&&q.via==null};"),
('top bar short numbers','src="\'+U.coin+\'">\'+SV.gold+\'</div><div class="rs"><img alt="" src="\'+U.gem+\'">\'+SV.gems+\'</div>','src="\'+U.coin+\'">\'+(window.__kf?__kf(SV.gold):SV.gold)+\'</div><div class="rs"><img alt="" src="\'+U.gem+\'">\'+(window.__kf?__kf(SV.gems):SV.gems)+\'</div>'),
('hp bar also waits for the killing blow','if(S[k]==null&&S[k+2]!=null&&p.hp<S[k+2]&&!over){S[k]=S[k+2];drop[k]=now()}','if(S[k]==null&&S[k+2]!=null&&p.hp<S[k+2]){S[k]=S[k+2];drop[k]=now()}'),
('name pick holds the page guide',"const onMenu=vis('menu')&&!vis('splash')&&","const onMenu=!(window.__nmHold&&__nmHold())&&vis('menu')&&!vis('splash')&&"),
('skip drawing the board while a full screen menu covers it',"cam.lookAt(look);\n R.render(S,cam);requestAnimationFrame(fr)}","cam.lookAt(look);\n if(!(window.__covered&&window.__covered()))R.render(S,cam);requestAnimationFrame(fr)}"),
('arabic: win look',"ovl.classList.toggle('win',/win/i.test(ot.textContent))","ovl.classList.toggle('win',/win|فزت|النصر|فوز/i.test(ot.textContent))"),
('arabic: shop popup',"if(/Shop/.test(ttl.textContent))","if(/Shop|المتجر/.test(ttl.textContent))"),
('arabic: maxed label',"(/max/i.test(sp.textContent)?'Maxed':'Next level')","(/max|الأقصى/i.test(sp.textContent)?'Maxed':'Next level')"),
('arabic: language picker',"row('Language','<select><option>English</option><option disabled>More coming soon</option></select>')","row('Language','<select onchange=\"window.__setLang&&__setLang(this.value)\"><option value=\"en\">English</option><option value=\"ar\" '+(SV.lang==='ar'?'selected':'')+'>العربية</option></select>')"),
('island tile: spin each tile so the rocks differ, sand at the tile top',"top.rotation.y=(i%4)*Math.PI/2;o.g.add(top);","top.rotation.y=window.__TISL?((i*2.39996+.7)%6.2832):(i%4)*Math.PI/2;if(window.__TISL)top.position.y+=(bb.max.y-(window.__tSand||.742))*sx*(window.__tileH||1);o.g.add(top);"),
('island tile: no cream wash on the sand when flat-lit',"if(vN.y>.8&&c.r>c.g&&c.g>c.b&&c.g>.35)c=mix(","if(ck>.01&&vN.y>.8&&c.r>c.g&&c.g>c.b&&c.g>.35)c=mix("),

 # 2 Dec: friends list deco survives a half-loaded save; offline gift line without the "simulated" note
 ('friends deco req safe', "const req=SV.frReq.map(", "const req=(SV.frReq=SV.frReq||[]).map("),
 ('friends deco out safe', "const out=SV.frOut.map(", "const out=(SV.frOut=SV.frOut||[]).map("),
 ('friends footer', " · friends are simulated in this prototype</div>", "</div>"),

 # 2 Dec: 3 more real-money gem packs
 ('gem packs +3', "const PK=[[100,'$0.99',''],[550,'$4.99','+10%'],[1200,'$9.99','+20%']];", "const PK=[[100,'$0.99',''],[550,'$4.99','+10%'],[1200,'$9.99','+20%'],[2600,'$19.99','+30%'],[7000,'$49.99','+40%'],[15000,'$99.99','+50%']];"),

 # 2 Dec: until the first match is finished, every match is the guided tutorial (no "want a guide?" question)
 ('first match always tutorial', "if(!SV.m1){const M=$('menu');let p=M.querySelector('.mpop');if(p)p.remove();p=document.createElement('div');p.className='mpop';", "if(!SV.m1&&m!=='train'){SV.tutAsked=1;window.__tut=1;window.__tutM=1;return _go4(m)}if(!SV.m1){const M=$('menu');let p=M.querySelector('.mpop');if(p)p.remove();p=document.createElement('div');p.className='mpop';"),

 # 2 Dec: the winning hit always animates — the (still hidden) victory window no longer blocks the attack text, and the attack doesn't wait for it once the match is decided
 ('popOpen ignores hidden ov', "popOpen=()=>['upm','fgt','ov','help','xq'].some(id=>{const e=document.getElementById(id);return e&&e.style.display&&e.style.display!=='none'}", "popOpen=()=>['upm','fgt','ov','help','xq'].some(id=>{const e=document.getElementById(id);return e&&e.style.display&&e.style.display!=='none'&&!(id==='ov'&&e.classList.contains('v4wait'))}"),
 ('attack no wait when decided', "const tw=()=>{const ap=window.__atkPend;if(ap&&Date.now()-ap<7000)return false;", "const tw=()=>{try{if(over||P.some(p=>p&&p.hp<=0))return true}catch(e){}const ap=window.__atkPend;if(ap&&Date.now()-ap<7000)return false;"),

 # 2 Dec: owner panel controls — quests table reachable, season length/reset from cfg, gem packs from cfg
 ('quests global', "const QD={};QP.forEach(q=>QD[q[0]]=q);", "const QD={};QP.forEach(q=>QD[q[0]]=q);window.__QP=QP;window.__QD=QD;"),
 ('season from cfg', "sid=()=>Math.floor(Date.now()/SEA);", "sid=()=>{const o=window.__sidO&&window.__sidO();return o!=null?o:Math.floor(Date.now()/SEA)};"),
 ('gem packs from cfg', "const PK=[[100,'$0.99',''],[550,'$4.99','+10%'],[1200,'$9.99','+20%'],[2600,'$19.99','+30%'],[7000,'$49.99','+40%'],[15000,'$99.99','+50%']];", "const PK=(window.__cfgPK&&window.__cfgPK())||[[100,'$0.99',''],[550,'$4.99','+10%'],[1200,'$9.99','+20%'],[2600,'$19.99','+30%'],[7000,'$49.99','+40%'],[15000,'$99.99','+50%']];"),

 # 2 Dec: picking a hero/base made the page jump — the sparkle burst was aimed at the hidden old layout (x ≈ -9860), which widened the page for a moment. Only burst on-screen, on the new logos.
 ('burst on screen only', "const burst=(el,n)=>{if(!el)return;const r=el.getBoundingClientRect();if(!r.width)return;", "const burst=(el,n)=>{if(!el)return;const r=el.getBoundingClientRect();if(!r.width||r.right<0||r.left>innerWidth||r.bottom<0||r.top>innerHeight)return;"),
 ('burst new logos', "burst(document.getElementById('hroi')||document.querySelector('#mb .stb3 .hro'),16);burst(document.querySelector('#mb .pb.sel'),8)", "burst(document.querySelector('#mb .b4c.on')||document.getElementById('hroi'),12)"),

 # 2 Dec: new base models (20b_nb4.js) — painted texture as-is, and the base tile is rebuilt when a newer model arrives
 ('nb4 material', "const mat=nbM[bt]||(nbM[bt]=mkTex(B.map,0xffffff,Mt.ry));", "const mat=B.v4?(B.mat||(B.mat=(()=>{const q=mkTex(B.map,0xffffff,-99);q.uniforms.uT={value:[new V.Vector3(),new V.Vector3(),new V.Vector3(),new V.Vector3()]};q.uniforms.uOn={value:0};q.fragmentShader='uniform sampler2D mp;uniform vec3 uT[4];uniform float uOn;varying vec2 vU;varying vec3 vW;void main(){if(uOn>.5){for(int i=0;i<4;i++){if(distance(vW.xz,uT[i].xy)<uT[i].z)discard;}}gl_FragColor=vec4(texture2D(mp,vU).rgb,1.);}';q.userData.__pcel=1;return q})())):(nbM[bt]||(nbM[bt]=mkTex(B.map,0xffffff,Mt.ry)));"),
 ('nb4 rebuild', "if(bt&&window.__BG[bt]&&o.__nbk!==bt){o.t=null;G.setTile(i)}", "if(bt&&window.__BG[bt]&&(o.__nbk!==bt||o.__nbB!==window.__BG[bt])){o.t=null;G.setTile(i)}"),
 ('nb4 mark', "g.add(m);try{G.tiles[i].__nbk=bt}catch(e){}return g}", "g.add(m);try{G.tiles[i].__nbk=bt;G.tiles[i].__nbB=B}catch(e){}return g}"),
('no orbit crystals', "const ob=[0,1,2,3,4,5].map(()=>{const m=new V.Mesh(new V.OctahedronGeometry(.16),mt(0x7fd6ff,1.2));S.add(m);return m});",
 "const ob=[0,1,2,3,4,5].map(()=>{const m=new V.Mesh(new V.OctahedronGeometry(.16),mt(0x7fd6ff,1.2));m.visible=false;/* 2 Dec: removed */return m});"),
('shard costs lv7+', "const LV=[2,4,6,10,14,20,30,46,68,100],", "const LV=[2,4,8,15,30,60,120,200,300,400],/* 2 Dec: Pix's new shard costs (was 2,4,6,10,14,20,30,46,68,100) */"),
('timer no rerender while card picked', "if(--tm<=0)tmo();else render()}",
 "if(--tm<=0)tmo();else if(document.querySelector('#hand .c.csel')){/* 3 Dec: a card is picked: only the clock text updates, so the picked card and its target glow don't restart every second */try{upTb()}catch(e){}const st=$('st');if(st&&/\u23f1 \\d+s/.test(st.textContent))st.textContent=st.textContent.replace(/\u23f1 \\d+s/,'\u23f1 '+tm+'s')}else render()}"),
('skin size on board', "h.userData.sw=Math.max(0,sw-dt);h.scale.setScalar(.95*(1+sw*.9));", "h.userData.sw=Math.max(0,sw-dt);h.scale.setScalar(.95*(1+sw*.9)*(window.__skF?window.__skF(k):1));"),
('fitMenu not on play page', "function fitMenu(){const mb=$('mb');if(!mb||!mb.style)return;", "function fitMenu(){const mb=$('mb');if(!mb||!mb.style)return;if(mb.classList.contains('b4on')){mb.style.zoom='';return}/* 3 Dec: the Play page scales itself; this shrink made it jump on every hero/base pick */"),
('deck filter no 4 pts', "['3','3 pts'],['4','4 pts'],['x','★']]", "['3','3 pts'],['x','★ Extreme']]/* 5 Dec (Pix): no 4 pts filter; the star filter reads ★ Extreme */"),
('music resume no reject', "try{if(c.state!=='running')c.resume()}catch(e){}", "try{if(c.state!=='running'){const p=c.resume();if(p&&p.catch)p.catch(()=>{})}}catch(e){}"),
('music suspend no reject', 'if(document.hidden)c.suspend();else if(want){c.resume();sync()}', 'if(document.hidden){const p=c.suspend();if(p&&p.catch)p.catch(()=>{})}else if(want){const p=c.resume();if(p&&p.catch)p.catch(()=>{});sync()}'),
('die stays until move ends', '{const on=!!dr||(window.__dOn&&window.__dOn());', '{const on=!!dr||(window.__dOn&&window.__dOn())||(window.__dHold&&window.__dHold());'),
('tutorial wins roll-off', 'n++;RO.a=r(6);RO.b=r(6);if(n<9){drawRO();return}', 'n++;RO.a=r(6);RO.b=r(6);if(n>=9&&window.__tutM){/* 9 Dec (Pix): the tutorial match — the player always wins the roll-off */RO.a=2+Math.floor(Math.random()*5);RO.b=1+Math.floor(Math.random()*(RO.a-1))}if(n<9){drawRO();return}'),
('no ImageBitmap textures', '<script src="https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js"></script>', '<script>/* 9 Dec (Pix: after minimizing, "WEBGL CONTEXT LOST" and most models vanished): three r128\'s GLTFLoader decodes model textures into ImageBitmaps, which phones can drop when the graphics context is lost, so after it comes back those models have no picture. Without createImageBitmap the loader uses normal images, which survive and are uploaded again automatically. */try{window.createImageBitmap=undefined}catch(e){}</script><script src="https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js"></script>'),
('context restored hides warning', "if(c)c.addEventListener('webglcontextlost',()=>show('WEBGL CONTEXT LOST (phone ran out of graphics memory)'))},0);", "if(c){c.addEventListener('webglcontextlost',()=>show('WEBGL CONTEXT LOST (phone ran out of graphics memory)'));c.addEventListener('webglcontextrestored',()=>{/* 9 Dec: graphics came back, so drop the warning */for(let i=L.length-1;i>=0;i--)if(/WEBGL CONTEXT LOST/.test(L[i]))L.splice(i,1);const d=document.getElementById('dbgbox');if(d){if(L.length)d.textContent='Debug (tap to close):\\n'+L.slice(-8).join('\\n');else d.remove()}})}},0);"),
('landscape menus allowed', "const chk=()=>{const land=innerWidth>innerHeight*1.05;d.style.display=phone()&&land?'flex':'none'};\n const lock=()=>{try{screen.orientation&&screen.orientation.lock&&screen.orientation.lock('portrait').catch(()=>{})}catch(e){}};", "/* 9 Dec (Pix): landscape is allowed in the menus now (5M); only a match on a phone still asks to turn upright until the board has its landscape layout */\n const inGame=()=>{const m=document.getElementById('menu'),s=document.getElementById('splash');return !(m&&m.style.display==='flex')&&!(s&&getComputedStyle(s).display!=='none')};\n const chk=()=>{const land=innerWidth>innerHeight*1.05;d.style.display=phone()&&land&&inGame()?'flex':'none'};setInterval(chk,800);\n const lock=()=>{};"),
('fit multiplier', 'window.__fitCR=base*1.12*wide*(window.__fitK||1.1)}', 'window.__fitCR=base*1.12*wide*(window.__fitK||1.1)*(window.__fitM||1)}'),
('portal card from a base: into the portal ahead', 'd=[6,18].sort((a,b)=>cd(p.pos,a)-cd(p.pos,b))[0],e=d===6?18:6;p.via=p.pos;p.via2=d;p.pos=e;', "fw=q=>(q-p.pos+24)%24;if(cd(p.pos,6)===cd(p.pos,18)){/* 11 Dec (Pix): from a base the hero jumps forward into the portal ahead, which then sends them to the other portal */const a=fw(6)<fw(18)?6:18,b=a===6?18:6;p.via=p.pos;p.via2=a;p.pos=b;if(o.pos===b){o.via=o.pos;o.wf=i;o.pos=p.base;o.jail=1;o.fails=0;o.esc=null;log(p.name+' uses the portal and jails '+o.name+'!')}else log(p.name+' uses the portal!');return}const d=[6,18].sort((a,b)=>cd(p.pos,a)-cd(p.pos,b))[0],e=d===6?18:6;p.via=p.pos;p.via2=d;p.pos=e;"),
('arcane tome: Meteor renamed Fireball 0', "log('📖 Meteor! burns 2 cards')", "log('📖 Fireball! burns 2 cards')"),
('arcane tome: Meteor renamed Fireball 1', "if(x===1){nm='Meteor';", "if(x===1){nm='Fireball';"),
('arcane tome: Meteor renamed Fireball 2', "'Meteor':'Enemy loses 2 cards'", "'Fireball':'Enemy loses 2 cards'"),
('ice mage skill freezes a card in hand', "if(Math.random()<.7&&v.hand.length>1){v.hand.splice(Math.floor(Math.random()*v.hand.length),1);log('❄️ A card freezes!')}", "if(Math.random()<[.3,.5,.7][(a.sk[1]||1)-1]&&v.hand.length>1){if(!(window.__frzCard&&window.__frzCard(o)))v.hand.splice(Math.floor(Math.random()*v.hand.length),1);log('❄️ A card freezes!')}"),
('no daily gifts from made-up friends', "if(SV.mday!==day&&!(window.__FRON&&window.__FRON.on)){SV.mday=day;shuf(FR).slice(0,2).forEach((f,k)=>SV.mail.unshift({id:'g'+day+k,f:f.n,t:'sent you a friendly gift.',r:{gold:20}}))}", "/* 12 Dec (Pix): no more daily gifts from made-up friends; unclaimed old ones are removed */SV.mday=day;SV.mail=SV.mail.filter(m=>m.c||m.t!=='sent you a friendly gift.');"),
('ice mage Freeze skill 30/50/70%', "['❄️','Freeze','70% to freeze a card:',l=>'1 card']", "['❄️','Freeze','chance to freeze 1 card:',l=>[30,50,70][l-1]+'%']"),
('link preview picture', "<title>Dice Cards</title>", "<title>Dice Cards</title><link rel=\"artifact-thumbnail\" href=\"thumb.jpg\">"),
# 16 Dec 19:43: keep blob: links of model pictures (re-decode after the graphics context comes back)
('keep blob links', 'try{window.createImageBitmap=undefined}catch(e){}</script>', 'try{window.createImageBitmap=undefined}catch(e){}/* 16 Dec: GLTFLoader shows model pictures through blob: links and throws the link away once loaded; a phone that drops the decoded pictures in the background then cannot decode them again after the graphics come back (invisible items, flat-coloured heroes). Keep the links. */try{URL.revokeObjectURL=function(){}}catch(e){}</script>'),
# 16 Dec 18:27 (Pix): new Knight attack shot (add/5ZG_kslash.js builds it)
('knight slash shot', "function shot(h){const g=new V.Group();\n  if(h==='k'){", "function shot(h){const g=new V.Group();\n  if(h==='k'&&window.__kSlash){try{return window.__kSlash(V)}catch(e){}}\n  if(h==='k'){"),
# 16 Dec (Pix): the start screen shows a small copy of the new picture at once, never the old splash (assets/splpre.html)
('start screen: no old splash while loading', "<title>Dice Cards</title>", "<title>Dice Cards</title>"+open(__import__('os').path.join(__import__('os').path.dirname(__import__('os').path.abspath(__file__)),'assets','splpre.html')).read()),
 # 25 Dec (Pix): Portal card used from a base: an enemy standing on EITHER portal is jailed (the hero passes through both)
 ('portal card from base jails on both portals', "p.via=p.pos;p.via2=a;p.pos=b;if(o.pos===b){o.via=o.pos;", "p.via=p.pos;p.via2=a;p.pos=b;if(o.pos===a||o.pos===b){o.via=o.pos;"),
 # 26 Dec (Pix): Fire-base burning tiles (3), Tornado (4) and Soul Drain (5) now deal their damage (their sources were filtered out by hurt())
 ('hurt accepts fire/tornado/soul drain', "if(!['attack','trap','burn','curse','reflect','monster'].includes(s))return;", "if(!['attack','trap','burn','curse','reflect','monster','fire','tornado','soul drain'].includes(s))return;"),
]
import os
def tile_model(s):
    # new Meshy tile (25 Nov) replaces the V3 tile GLB; it keeps its own painted cliffs (no procedural rock)
    k='<script id="v3_22">(function(){const B=\'';i=s.find(k);assert i>0,'tile model';i+=len(k);j=s.find("'",i)
    TOY=True  # toy pass tile (25 Nov); False = previous Meshy tile
    NEWT=True # Pix's floating-island tile (27 Nov, assets/tile_new.b64, merged 940k → 28k triangles); False = toy tile
    nb=open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'assets','tile_new.b64' if NEWT else ('tile_toy.b64' if TOY else 'tile.b64'))).read().strip()
    s=s[:i]+nb+s[j:]
    if NEWT:s=s.replace('<script id="v3_22">','<script>window.__TISL=1;window.__toyOL=1;window.__tileOW=.0042;window.__tileH=1;window.__tileW=1.2</script><script id="v3_22">',1)
    return s.replace('<script id="v3_22">',('<script>window.__TNEW=1;window.__TTOY=1</script>' if TOY else '<script>window.__TNEW=1</script>')+'<script id="v3_22">',1)
def apply(s):
    s=tile_model(s)
    for t in P:
        n,o,w=t[:3];k=t[3
 ('electric base v2 numbers','electric:L=>({p:1,l:2+(L>=5?1:0)})','electric:L=>({p:1,l:1})'),

 ('electric base v2 text','electric:`Pass: foe stunned ${v.p} turn · Land: stunned ${v.l} turns`','electric:`Pass: foe loses ${v.p} card · Land: foe stunned ${v.l} turn`'),

 ('electric base v2 old text',"d:'Pass: the foe is stunned for 1 turn · Land: stunned for 2 turns'","d:'Pass: the foe loses 1 card · Land: stunned for 1 turn'"),

 ('electric base v3 numbers','electric:L=>({p:1,l:1})','electric:L=>({p:L>=4?2:1,l:L>=5?2:1})'),

 ('electric base v3 text','electric:`Pass: foe loses ${v.p} card · Land: foe stunned ${v.l} turn`',"electric:`Pass: foe loses ${v.p} card${v.p>1?'s':''} · Land: foe stunned ${v.l} turn${v.l>1?'s':''}`"),

 ('expose live helpers (spectate)','window.__LIVE=()=>L;\n','window.__LIVE=()=>L;window.__lvX={deC:o=>deC(o),mir:S=>mir(S),inner:n=>inner(n)};\n'),

 ('expose friend profiles (spectate)','window.__friends=function(){if(!ON())return _fr?_fr():[];','window.__frPr=id=>frP[id];window.__friends=function(){if(!ON())return _fr?_fr():[];'),

 ('expose snap (replays)','window.__lvX={deC:o=>deC(o),mir:S=>mir(S),inner:n=>inner(n)};','window.__lvX={deC:o=>deC(o),mir:S=>mir(S),inner:n=>inner(n),snap:()=>snap()};'),

 ('replay hook (replays)','function replay(e,a){a=a||[];const o=i=>','function replay(e,a){a=a||[];try{window.__rpHook&&window.__rpHook(e,a)}catch(_){}const o=i=>'),

 ('colorblind numbers (cb)','const _f=fl;fl=function(i,t,c){popAt(i,t,c);','const _f=fl;fl=function(i,t,c){if(window.__cbC){const q=__cbC(t,c);t=q[0];c=q[1]}popAt(i,t,c);'),

 ('colorblind toasts (cb)','toast=function(i,text,col,raw){if(SKIP.test(String(text)))return;',"toast=function(i,text,col,raw){if(window.__cbC)col=__cbC('',col)[1];if(SKIP.test(String(text)))return;"),

 ('dice lands lower (19 Dec)','DY=.13+.122*5.775+.42+.35;','DY=.13+.122*5.775+.42+.31;'),

 ('dice floor lower (19 Dec)','B.mid)*B.s+.52:P.y+.671*P.sy+.52}','B.mid)*B.s+.48:P.y+.671*P.sy+.48}'),

 ('splash bar smooth (19 Dec)','f=window.__loadF?window.__loadF():Math.min(1,n/N),stuck=false;','f=(window.__spS||(window.__spS=(()=>{let d=0,last=performance.now(),tc=0;return r=>{const now=performance.now(),dt=Math.min(1000,now-last);last=now;if(r>=1){d=1;return 1}let tg;if(r<.955)tg=r*.8;else{if(!tc)tc=now;tg=.77+.22*(1-Math.exp(-(now-tc)/8000))}if(tg>d)d+=(tg-d)*(1-Math.exp(-dt/450));return Math.min(.99,d)}})()))(window.__loadF?window.__loadF():Math.min(1,n/N)),stuck=false;'),
] if len(t)>3 else 1
        c=s.count(o)
        assert c==k, f'patch "{n}": found {c} times'
        s=s.replace(o,w)
    return s
