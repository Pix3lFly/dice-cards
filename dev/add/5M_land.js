/* v5 (9 Dec, Pix): landscape / PC layout for the menus, from Pix's 15 mock-ups. Portrait is untouched: every rule here needs
   html.ls5, which is only set while the window is wider than tall. The menu is laid out on a virtual screen 540 px tall
   (at least 960 wide) and zoomed to fit, so a phone held sideways and a PC monitor look the same.
   window.__LS5=0 turns it off. */
(function(){
 const CSS=`/* ---------- shell ---------- */
html.ls5 body #menu.v2{box-sizing:border-box!important;padding:10px 40px 8px!important;}
html.ls5 body #menu.v2:not([style*="display: none"]):not([style*="display:none"]){display:flex!important;flex-direction:column!important;align-items:center!important}
html.ls5 body #menu.v2 #mt{flex:none!important;width:540px!important;max-width:none!important;height:46px!important;margin:4px auto 6px!important;transform:scale(1.12);transform-origin:50% 0}
html.ls5 body #menu.v2 #mb{flex:1 1 0!important;min-height:0!important;width:min(880px,100%)!important;max-width:none!important;margin:6px auto 0!important;padding:0!important;overflow:visible!important}
html.ls5 body #menu.v2 #nv{flex:none!important;width:640px!important;max-width:none!important;margin:4px auto 0!important;gap:6px!important;justify-content:center!important}
html.ls5 body #menu.v2 #nv button{flex:0 0 112px!important;width:112px!important;height:78px!important;background-size:contain!important;background-repeat:no-repeat!important;background-position:center bottom!important}
html.ls5 body #menu.v2 #nv button.on{transform:scale(1.1) translateY(-3px)!important}
html.ls5 body #menu.v2 #mt{width:470px!important;transform:none!important;height:44px!important;margin-top:2px!important}

/* ---------- Play ---------- */
html.ls5 body #menu.v2 #mb .b4{position:relative!important;inset:auto!important;width:100%!important;height:100%!important;display:flex!important;align-items:center!important;justify-content:center!important}
html.ls5 body #menu.v2 #mb .b4in{zoom:1!important;transform:none!important;width:100%!important;max-width:none!important;height:auto!important;display:grid!important;grid-template-columns:1fr 1fr!important;column-gap:44px!important;row-gap:10px!important;align-items:stretch!important;justify-items:center!important}
html.ls5 body #menu.v2 #mb .b4in>.b4p{zoom:.86;width:410px!important;margin:26px 0 0!important;height:auto!important}
html.ls5 body #menu.v2 #mb .b4in>.b4g{grid-column:1/-1!important;zoom:.86;width:390px!important;margin:0!important}
html.ls5 body #menu.v2 #mb .b4in>.b4p .b4r,html.ls5 body #menu.v2 #mb .b4in>.b4p .b4s{width:auto!important;max-width:none!important}
html.ls5 body #menu.v2 #mb .b4in>.b4p .b4r{justify-content:center!important;gap:6px!important}
html.ls5 body #menu.v2 #mb .b4in>.b4p .b4st.bst{height:192px!important}
html.ls5 body #menu.v2 #mb .b4in>.b4p .b4st.bst img.b4emp.b,html.ls5 body #menu.v2 #mb .b4in>.b4p .b4st.bst>img{object-fit:contain!important}

/* ---------- pages with tabs: tabs row, big framed panel, "?" next to the tabs ---------- */
html.ls5 body #menu.v2 #mb:has(>.stabs){display:flex!important;flex-direction:column!important;align-items:stretch!important;position:relative!important;width:min(800px,100%)!important;gap:0!important}
html.ls5 body #menu.v2 #mb:has(>.stabs)>*{zoom:1!important;width:auto!important;max-width:none!important;margin-left:0!important;margin-right:0!important}
html.ls5 body #menu.v2 #mb>.stabs{flex:none!important;width:590px!important;align-self:center!important;margin:0 0 -2px!important;height:38px!important;gap:6px!important;padding:0!important;z-index:2}
html.ls5 body #menu.v2 #mb>.stabs .stb{flex:1 1 0!important;height:36px!important;font-size:17px!important;margin-top:2px!important}
html.ls5 body #menu.v2 #mb>.stabs .stb.on{height:38px!important;margin-top:0!important}
html.ls5 body #menu.v2 #mb>.stabs .stb span{font-size:17px!important}
html.ls5 body #mtq{left:var(--mtqx)!important;right:auto!important;top:var(--mtqy)!important;width:calc(34px * var(--lsz))!important;height:calc(34px * var(--lsz))!important;font-size:calc(21px * var(--lsz))!important}
html.ls5 body #menu.v2 #mb>.spn2{flex:1 1 0!important;min-height:0!important;box-sizing:border-box!important;border:3px solid #e8b84e!important;border-radius:16px!important;background:linear-gradient(#1f2440,#161a2e)!important;box-shadow:inset 0 0 0 2px #6a4a12,0 0 0 2px #3a2208,0 6px 14px #000a!important;padding:12px!important;overflow:hidden!important}

/* ---------- Arsenal → Heroes ---------- */
html.ls5 body #menu.v2 #mb.ch4>.prow{position:absolute!important;left:12px!important;top:52px!important;bottom:12px!important;width:56px!important;display:flex!important;flex-direction:column!important;justify-content:space-around!important;align-items:center!important;padding:4px 0!important;background:none!important;border:0!important;box-shadow:none!important;z-index:3}
html.ls5 body #menu.v2 #mb.ch4>.prow .pb{width:46px!important;height:46px!important;flex:none!important;margin:0!important}
html.ls5 body #menu.v2 #mb.ch4>.prow .pb img{width:100%!important;height:100%!important}
html.ls5 body #menu.v2 #mb.ch4>.spn2.hv3{display:grid!important;grid-template-columns:330px 1fr!important;column-gap:14px!important;padding:12px 12px 12px 72px!important}
html.ls5 body #menu.v2 #mb.ch4 .hv3 .hst{height:auto!important;min-height:0!important;margin:0!important}
html.ls5 body #menu.v2 #mb.ch4 .hv3 .hsh{height:auto!important;min-height:0!important;margin:0!important;display:flex!important}
html.ls5 body #menu.v2 #mb.ch4 .hv3 .hsh .grs{flex:1!important;display:grid!important;grid-template-columns:repeat(3,1fr)!important;gap:10px!important;height:100%!important}
html.ls5 body #menu.v2 #mb.ch4 .hv3 .hsh .gr.g3{width:auto!important;height:100%!important;justify-content:space-evenly!important}
html.ls5 body #menu.v2 #mb.ch4 .hv3 .hst img.chh{zoom:1.45}

/* ---------- Arsenal → Bases ---------- */
html.ls5 body #menu.v2 #mb>.brow{flex:none!important;height:56px!important;margin:0 0 8px!important;padding:0 20px!important;display:flex!important;justify-content:center!important;gap:24px!important;align-items:center!important}
html.ls5 body #menu.v2 #mb>.brow .pb{width:46px!important;height:46px!important;flex:none!important;margin:0!important}
html.ls5 body #menu.v2 #mb>.brow .pb img{width:100%!important;height:100%!important}
html.ls5 body #menu.v2 #mb>.spn2.bv3{display:grid!important;grid-template-columns:1.25fr 1fr!important;column-gap:12px!important}
html.ls5 body #menu.v2 #mb.cb4 .bv3 .bsh,html.ls5 body #menu.v2 #mb .bv3 .bsh{height:auto!important;min-height:0!important;margin:0!important}
html.ls5 body #menu.v2 #mb .bv3 .bef4{height:auto!important;margin:0!important;display:flex!important;flex-direction:column!important;justify-content:space-evenly!important}

/* ---------- Arsenal → Deck ---------- */
html.ls5 body #menu.v2 #mb>.spn2.dk3{display:grid!important;grid-template-columns:118px 1fr 1fr!important;grid-template-rows:auto auto auto auto 1fr!important;
 grid-template-areas:"ld h1 g" "ld sl g" "ld pp g" "ld h2 g" "ld fl n"!important;column-gap:14px!important;row-gap:6px!important;align-content:stretch!important}
html.ls5 body #menu.v2 #mb>.spn2.dk3>*{margin:0!important;width:auto!important;max-width:none!important}
html.ls5 body #menu.v2 #mb>.spn2.dk3>.lds{grid-area:ld!important;display:flex!important;flex-direction:column!important;gap:8px!important;height:auto!important;padding:8px!important;border:2px solid #e8b84e99!important;border-radius:12px!important;background:#0003!important}
html.ls5 body #menu.v2 #mb>.spn2.dk3>.lds .ld{flex:1 1 0!important;width:100%!important;height:auto!important;max-height:72px!important}
html.ls5 body #menu.v2 #mb>.spn2.dk3>.lds .ld b{font-size:19px!important}
html.ls5 body #menu.v2 #mb>.spn2.dk3>.lds .ld small{font-size:12px!important}
html.ls5 body #menu.v2 #mb>.spn2.dk3>.lds+.dkh{grid-area:h1!important}
html.ls5 body #menu.v2 #mb>.spn2.dk3>.dsl{grid-area:sl!important}
html.ls5 body #menu.v2 #mb>.spn2.dk3>.pps{grid-area:pp!important}
html.ls5 body #menu.v2 #mb>.spn2.dk3>.pps+.dkh{grid-area:h2!important}
html.ls5 body #menu.v2 #mb>.spn2.dk3>.dflt{grid-area:fl!important;align-self:start!important}
html.ls5 body #menu.v2 #mb>.spn2.dk3>.dgd{grid-area:g!important;min-height:0!important;height:auto!important;overflow-y:auto!important}
html.ls5 body #menu.v2 #mb>.spn2.dk3>.dnf{grid-area:n!important;align-self:end!important}
html.ls5 body #menu.v2 #mb>.spn2.dk3>.dsl{height:auto!important;min-height:0!important;padding:8px!important}
html.ls5 body #menu.v2 #mb>.spn2.dk3>.dflt{gap:5px!important;justify-content:flex-start!important;flex-wrap:nowrap!important}
html.ls5 body #menu.v2 #mb>.spn2.dk3>.dflt button{font-size:14px!important;padding:0 9px!important;height:26px!important;flex:none!important}

/* ---------- Shop ---------- */
html.ls5 body #menu.v2 #mb.sh4>.stabs{height:44px!important;width:620px!important}
html.ls5 body #menu.v2 #mb.sh4>.stabs .stb{flex-direction:row!important;align-items:center!important;justify-content:center!important;gap:10px!important;height:42px!important;padding:0 10px!important}
html.ls5 body #menu.v2 #mb.sh4>.stabs .stb.on{height:44px!important}
html.ls5 body #menu.v2 #mb.sh4>.stabs .stb img{height:34px!important;width:auto!important;position:static!important;margin:0!important;transform:none!important}
html.ls5 body #menu.v2 #mb.sh4>.stabs .stb span{position:static!important;font-size:18px!important;transform:none!important}
html.ls5 body #menu.v2 #mb.sh4>.spn2{display:flex!important;flex-direction:column!important;padding:12px 22px 46px!important;gap:10px!important}
html.ls5 body #menu.v2 #mb.sh4>.spn2>.shd{flex:none!important;width:auto!important;display:flex!important;align-items:center!important}
html.ls5 body #menu.v2 #mb.sh4>.spn2>.ogr,html.ls5 body #menu.v2 #mb.sh4>.spn2>.gpk3>.ogr{display:grid!important;grid-template-columns:none!important;grid-auto-flow:column!important;grid-auto-columns:1fr!important;grid-template-rows:none!important;grid-auto-rows:1fr!important;align-items:stretch!important;gap:14px!important;flex:1 1 0!important;min-height:0!important;width:auto!important;height:auto!important}
html.ls5 body #menu.v2 #mb.sh4>.spn2>.ogr>.ocd,html.ls5 body #menu.v2 #mb.sh4>.spn2>.gpk3>.ogr>.ocd{width:auto!important;height:auto!important;min-height:0!important;justify-content:space-evenly!important}
html.ls5 body #menu.v2 #mb.sh4>.stl{position:absolute!important;left:50%!important;bottom:-20px!important;transform:translateX(-50%)!important;width:520px!important;height:74px!important;margin:0!important;z-index:4;pointer-events:none}
html.ls5 body #menu.v2 #mb.sh4>.stl img.stl4{width:100%!important;height:74px!important;object-fit:contain!important}
html.ls5 body #menu.v2 #mb.sh4:has(.gpk3)>.stl{display:none!important}
html.ls5 body #menu.v2 #mb.sh4>.spn2:has(.gpk3){padding-bottom:12px!important}
html.ls5 body #menu.v2 #mb.sh4>.spn2:has(.gpk3)>*{zoom:.74}
html.ls5 body #menu.v2 #mb.sh4>.spn2:has(.gpk3){gap:6px!important}
html.ls5 body #menu.v2 #mb.sh4>.spn2>.gpk3>.ogr{flex:1 1 auto!important}
html.ls5 body #menu.v2 #mb.sh4>.spn2>.gpk3{flex:1.25 1 0!important;min-height:0!important;display:flex!important;flex-direction:column!important;gap:6px!important;margin:0!important;width:auto!important;height:auto!important;padding:0!important}
html.ls5 body #menu.v2 #mb.sh4>.spn2:has(.gpk3){justify-content:space-between!important}
html.ls5 body #menu.v2 #mb.sh4>.spn2:has(.gpk3)>.shd{height:auto!important;min-height:0!important;margin:0!important}
html.ls5 body #menu.v2 #mb.sh4>.spn2:has(.gpk3)>.ogr,html.ls5 body #menu.v2 #mb.sh4>.spn2>.gpk3,html.ls5 body #menu.v2 #mb.sh4>.spn2>.gpk3>.ogr{flex:none!important}
html.ls5 body #menu.v2 #mb.sh4>.spn2:has(.gpk3) .ocd{justify-content:flex-start!important;gap:4px!important}

/* ---------- Social ---------- */
html body #menu.v2 #mb .spn2>:is(.ls5l,.ls5r){display:none}
html.ls5 body #menu.v2 #mb .ls5x{display:none!important}
html.ls5 body #menu.v2 #mb>.stabs .stb .v4d.tb{top:4px!important}
html.ls5 body #menu.v2 #mb.c3>.stabs,html.ls5 body #menu.v2 #mb:has(>.stabs .stb:nth-child(4))>.stabs{width:640px!important}
html.ls5 body #menu.v2 #mb>.stabs .stb:has(img){flex-direction:row!important;align-items:center!important;justify-content:center!important;gap:10px!important;padding:0 8px!important}
html.ls5 body #menu.v2 #mb>.stabs .stb:has(img) img{height:32px!important;width:auto!important;position:static!important;margin:0!important;transform:none!important}
html.ls5 body #menu.v2 #mb>.stabs .stb:has(img) span{position:static!important;transform:none!important;font-size:18px!important}
html.ls5 body #menu.v2 #mb>.spn2>.shd{flex:none!important}
html.ls5 body #menu.v2 #mb>.spn2.ls5fr{display:grid!important;grid-template-columns:150px 1fr 1fr!important;grid-template-rows:auto 1fr auto!important;column-gap:12px!important;row-gap:6px!important}
html.ls5 body #menu.v2 #mb>.spn2.ls5fr>.shd{grid-column:1/-1!important;grid-row:1!important}
html.ls5 body #menu.v2 #mb>.spn2.ls5fr>.ls5l{display:flex!important;flex-direction:column!important;gap:12px!important;grid-column:1!important;grid-row:2!important;padding:10px 8px!important;border:2px solid #e8b84e66!important;border-radius:12px!important;background:#0003!important}
html.ls5 body #menu.v2 #mb>.spn2.ls5fr>.flst{grid-column:2!important;grid-row:2!important;min-height:0!important;height:auto!important;overflow-y:auto!important;margin:0!important}
html.ls5 body #menu.v2 #mb>.spn2.ls5fr>.ls5r{display:block!important;grid-column:3!important;grid-row:2!important;min-height:0!important;overflow-y:auto!important;padding-left:12px!important;border-left:2px solid #e8b84e55!important}
html.ls5 body #menu.v2 #mb>.spn2.ls5fr>.dnt{grid-column:1/-1!important;grid-row:3!important;margin:0!important}
html.ls5 body #menu.v2 #mb>.spn2.ls5fr>.ls5l .frtop{width:100%!important;margin:0!important}
html.ls5 body #menu.v2 #mb>.spn2.ls5fr>.ls5l .gf3{margin:0!important}
html.ls5 body #menu.v2 #mb>.spn2.ls5ml{display:grid!important;grid-template-columns:170px 1fr!important;grid-template-rows:auto 1fr auto!important;column-gap:14px!important;row-gap:6px!important}
html.ls5 body #menu.v2 #mb>.spn2.ls5ml>.shd{grid-column:1/-1!important}
html.ls5 body #menu.v2 #mb>.spn2.ls5ml>.ls5l{display:flex!important;flex-direction:column!important;gap:14px!important;grid-column:1!important;grid-row:2/4!important;padding:6px 14px 0 0!important;border-right:2px solid #e8b84e55!important}
html.ls5 body #menu.v2 #mb>.spn2.ls5ml>.flst{grid-column:2!important;grid-row:2!important;min-height:0!important;height:auto!important;overflow-y:auto!important;margin:0!important}
html.ls5 body #menu.v2 #mb>.spn2.ls5ml>.opr.all{grid-column:2!important;grid-row:3!important;margin:0!important;width:auto!important}
html.ls5 body #menu.v2 #mb>.spn2.ls5ml>.ls5l .frh{justify-content:center!important;border-radius:12px!important;padding:8px!important;border:2px solid #e8b84e!important;background:linear-gradient(#2a3266,#1a1f44)!important}
html.ls5 body #menu.v2 #mb>.spn2:has(>.flst.top)>.flst.top{flex:1 1 0!important;min-height:0!important;height:auto!important}
/* settings: owner panel on the left, settings list on the right */
html.ls5 body #menu.v2 #mb>.spn2>.flst.sset .fr3.st{height:26px!important;min-height:26px!important;padding:0 10px!important}
html.ls5 body #menu.v2 #mb>.spn2>.flst.sset .fr3.st b{font-size:15px!important}
html.ls5 body #menu.v2 #mb>.spn2>.flst.sset .sbub{padding:4px 10px!important}
/* guild (member view): level + message on the left, perks on the right */
html.ls5 body #menu.v2 #mb>.spn2:has(>.ghd){display:grid!important;grid-template-columns:1.1fr 1fr!important;grid-template-rows:auto auto auto 1fr auto!important;column-gap:16px!important;row-gap:8px!important}
html.ls5 body #menu.v2 #mb>.spn2:has(>.ghd)>.shd{grid-column:1/-1!important}
html.ls5 body #menu.v2 #mb>.spn2:has(>.ghd)>:is(.gpl,.ghd,.gmb){grid-column:1!important;margin:0!important}
html.ls5 body #menu.v2 #mb>.spn2:has(>.ghd)>.flst{grid-column:2!important;grid-row:2/5!important;margin:0!important;overflow-y:auto!important;min-height:0!important}
html.ls5 body #menu.v2 #mb>.spn2:has(>.ghd)>.lv{grid-column:1/-1!important;justify-self:center!important;width:260px!important;margin:0!important}

/* ---------- Quests → Rewards: daily login left, quests + chests right ---------- */
html.ls5 body #menu.v2 #mb:has(>.dq3){display:grid!important;grid-template-columns:1fr 1.25fr!important;grid-template-rows:auto 1fr 1.15fr!important;column-gap:10px!important;row-gap:8px!important;padding:0 12px 12px!important;box-sizing:border-box!important}
/* one big frame behind both panels, the tabs sit on it (Pix: tabs looked cut off / not linked) */
html.ls5 body #menu.v2 #mb:has(>.dq3)::before{content:'';position:absolute;left:0;right:0;top:36px;bottom:0;z-index:0;border:3px solid #e8b84e;border-radius:16px;background:linear-gradient(#1f2440,#161a2e);box-shadow:inset 0 0 0 2px #6a4a12,0 0 0 2px #3a2208,0 6px 14px #000a;pointer-events:none}
html.ls5 body #menu.v2 #mb:has(>.dq3)>*{position:relative;z-index:1}
html.ls5 body #menu.v2 #mb:has(>.dq3)>.stabs{margin-bottom:2px!important;z-index:2}
html.ls5 body #menu.v2 #mb:has(>.dq3)>.stabs{grid-column:1/-1!important;grid-row:1!important;justify-self:center!important}
html.ls5 body #menu.v2 #mb:has(>.dq3)>.spn2{grid-column:1!important;grid-row:2/4!important;display:flex!important;flex-direction:column!important;justify-content:space-evenly!important;align-items:center!important;padding:12px!important}
html.ls5 body #menu.v2 #mb:has(>.dq3)>.spn2>.dls{zoom:1.3}
html.ls5 body #menu.v2 #mb:has(>.dq3)>.dq3{grid-column:2!important;grid-row:2!important;margin:0!important;height:auto!important;min-height:0!important;overflow:hidden!important}
html.ls5 body #menu.v2 #mb:has(>.dq3)>.csh .csg{zoom:.9}
html.ls5 body #menu.v2 #mb:has(>.dq3)>.csh{grid-column:2!important;grid-row:3!important;margin:0!important;height:auto!important;min-height:0!important;padding-right:104px!important;position:relative!important}
html.ls5 body #menu.v2 #mb:has(>.dq3)>.jsc{position:relative!important;inset:auto!important;grid-column:2!important;grid-row:3!important;justify-self:end!important;align-self:end!important;margin:0 14px 16px 0!important;width:84px!important;height:96px!important;z-index:3;border-radius:10px!important;border:2px solid #8a5a1a!important;background:linear-gradient(#f7e9c8,#e4c78e)!important;box-shadow:0 3px 6px #0008!important;cursor:pointer;overflow:hidden!important}
html.ls5 body #menu.v2 #mb:has(>.dq3)>.jsc img{display:none!important}
html.ls5 body #menu.v2 #mb:has(>.dq3)>.jsc *{color:#4a2a08!important;text-shadow:none!important;white-space:normal!important}
html.ls5 body #menu.v2 #mb:has(>.dq3)>.jsc>div{position:absolute!important;inset:0!important;width:auto!important;display:flex!important;align-items:center!important;justify-content:center!important;text-align:center!important}
html.ls5 body #menu.v2 #mb:has(>.dq3)>.jsc b{font-size:11px!important}
/* achievements: wide rows */
html.ls5 body #menu.v2 #mb>.spn2:has(>.alist)>.alist{flex:1 1 0!important;min-height:0!important;height:auto!important;overflow-y:auto!important}

/* ---------- start screen ---------- */
html.ls5 body #splash .spB{zoom:calc(var(--lsz) * .8);width:640px!important;flex:none!important;max-width:none!important;position:relative;z-index:2}

/* ---------- popups: never taller than the screen ---------- */
html.ls5 body #menu.v2 .sk5p .s5{zoom:.68}
html.ls5 body #menu.v2 .mpop>.uc{max-height:calc(100% - 20px)!important;overflow-y:auto!important}
/* Sparky's tips live outside the menu: scale them with it */
html.ls5 body #sp4{zoom:calc(var(--lsz) * .62)}
/* 9 Dec fixes from Pix's PC photos: signed-in settings (Log out / Delete account box) overlapped the list; gift counter ran out of its box */
html.ls5 body #menu.v2 #mb>.spn2>.flst.sset>.sbub.sdz .fr3.st{height:auto!important;min-height:36px!important;padding:3px 10px!important}
html.ls5 body #menu.v2 #mb>.spn2.ls5fr>.ls5l .gf3,html.ls5 body #menu.v2 #mb>.spn2.ls5fr>.ls5l .gf3 *{white-space:normal!important;overflow:visible!important;text-overflow:clip!important;max-width:none!important}
html.ls5 body #menu.v2 #mb>.spn2.ls5fr>.ls5l .gf3{width:auto!important;height:auto!important;font-size:13px!important;line-height:1.35!important;padding:8px 10px!important;text-align:left!important}

html.ls5 body #menu.v2 #mb>.spn2>.flst.sset{display:block!important;overflow-y:auto!important;position:relative!important}
html.ls5 body #menu.v2 #mb>.spn2>.flst.sset>.opent{position:absolute!important;left:0!important;top:6px!important;width:200px!important;margin:0!important}
html.ls5 body #menu.v2 #mb>.spn2>.flst.sset:has(>.opent)>.sbub{margin-left:216px!important}
html.ls5 body #menu.v2 #mb>.spn2>.flst.sset>.sbub{display:block!important;max-height:none!important;overflow:visible!important;height:auto!important;margin-bottom:10px!important}
html.ls5 body #menu.v2 #mb>.spn2>.flst.sset>.sbub>.fr3.st{display:flex!important}
html.ls5 body #menu.v2 #mb>.spn2>.flst.sset>.sbub.sdz .fr3.st{height:auto!important;min-height:36px!important;padding:3px 10px!important}

/* 9 Dec (Pix): spacing from the top bar and the bottom buttons; nav and tab dots on the art */
html.ls5 body #menu.v2 #mb{margin-top:12px!important;margin-bottom:10px!important}
html.ls5 body #menu.v2 #nv button i.v4d,html.ls5 body #menu.v2 #nv button i.nvdot{right:calc(50% - 40px)!important;top:6px!important}
html.ls5 body #menu.v2 #mb>.stabs .stb .v4d.tb{top:5px!important;right:12px!important;left:auto!important}
/* Play: fixed panel heights (no resizing while picking a hero/base), a bit smaller so nothing touches the bars */
html.ls5 body #menu.v2 #mb .b4in>.b4p,html.ls5 body #menu.v2 #mb .b4in>.b4p.bs{height:327px!important;zoom:.8!important;margin-top:30px!important}
html.ls5 body #menu.v2 #mb .b4in>.b4p .b4s{height:226px!important;box-sizing:border-box!important}
html.ls5 body #menu.v2 #mb .b4in>.b4g{zoom:.8!important}
html.ls5 body #menu.v2 #mb .b4{align-items:center!important}
html.ls5 body #menu.v2 #mb.ch4 .hv3 .hsh{zoom:.9}
html.ls5 body #menu.v2 #mb>.spn2.dk3>.dsl{height:98px!important;min-height:98px!important;box-sizing:border-box!important;align-items:center!important}

html.ls5 body #splash::after{bottom:calc(var(--lsz) * 128px)!important;top:calc(14px + 40svh * .521 + 4px)!important}
html.ls5 body #splash::before{width:40svh!important}

/* Play (Pix 12:52 / 13:15): panels closer together (each hugs the middle), arrows stay where they were, outside the panels */
html.ls5 body #menu.v2 #mb .b4in{column-gap:72px!important}
html.ls5 body #menu.v2 #mb .b4in>.b4p:not(.bs){justify-self:end!important}
html.ls5 body #menu.v2 #mb .b4in>.b4p.bs{justify-self:start!important}
html.ls5 body #menu.v2 #mb .b4in>.b4g{justify-self:center!important}
/* never let anything make the page wider than the screen (a sideways overflow re-sizes the layout on phones) */
html.ls5,html.ls5 body{overflow:hidden!important;overscroll-behavior:none!important}
/* 9 Dec (Pix video): picking a hero/base keeps the OLD page on top (absolute) while the new pictures decode (19_battle hold());
   the landscape .b4 rule made that copy a second, normal-flow page for a moment = the flicker. Keep it exactly over the new one. */
html.ls5 body #menu.v2 #mb>.b4[style*="absolute"]{position:absolute!important;left:0!important;top:0!important;right:0!important;bottom:0!important;width:auto!important;height:auto!important;z-index:5!important}
html.ls5 body #menu.v2 #mb.b4on{position:relative!important}
/* 9 Dec 13:16 (Pix): top bar and bottom buttons clear of the gold screen frame */
html.ls5 body #menu.v2{padding:22px 40px 20px!important}
html.ls5 body #menu.v2 #mt{margin-top:0!important}
html.ls5 body #menu.v2 #mb{margin-top:8px!important;margin-bottom:6px!important}
html.ls5 body #menu.v2 #nv button{height:72px!important;flex-basis:104px!important;width:104px!important}
html.ls5 body #menu.v2 #mb:has(>.dq3){grid-template-rows:auto 1.05fr 1fr!important}
html.ls5 body #menu.v2 #mb:has(>.dq3)>.dq3{zoom:.92}
html.ls5 body #menu.v2 #mb:has(>.dq3)>.spn2>.dls{zoom:1.2!important}
html.ls5 body #menu.v2 #mb.sh4>.spn2:has(.gpk3)>*{zoom:.7!important}
/* 9 Dec 13:29 (Pix): chests overlapped the "Chests" title; achievements: two per row so more fit on the page */
html.ls5 body #menu.v2 #mb:has(>.dq3)>.csh{display:flex!important;flex-direction:column!important;justify-content:space-between!important;padding-top:8px!important;padding-bottom:8px!important}
html.ls5 body #menu.v2 #mb:has(>.dq3)>.csh .csh-h{flex:none!important;margin:0 0 2px!important;zoom:.85}
html.ls5 body #menu.v2 #mb:has(>.dq3)>.csh .csg{zoom:.78!important;flex:none!important;margin:0!important;align-items:flex-end!important;padding-top:22px!important}
html.ls5 body #menu.v2 #mb>.spn2:has(>.alist)>.alist{display:grid!important;grid-template-columns:1fr 1fr!important;grid-auto-rows:min-content!important;gap:6px 10px!important;align-content:start!important}
html.ls5 body #menu.v2 #mb>.spn2:has(>.alist)>.alist>.arow{margin:0!important;min-height:0!important;height:auto!important;padding:5px 8px!important}
html.ls5 body #menu.v2 #mb>.spn2:has(>.alist)>.alist>.arow .ae{zoom:.85}
html.ls5 body #menu.v2 #mb>.spn2:has(>.alist)>.alist>:not(.arow){grid-column:1/-1!important}
/* 9 Dec 13:47 (Pix phone photos): Arsenal pages and chests must stay inside their windows on every screen */
html.ls5 body #menu.v2 #mb.ch4>.prow{justify-content:space-evenly!important;padding:2px 0!important}
html.ls5 body #menu.v2 #mb.ch4>.prow .pb{width:38px!important;height:38px!important}
html.ls5 body #menu.v2 #mb.ch4 .hv3 .hst img.chh{zoom:1.2}
html.ls5 body #menu.v2 #mb>.spn2.bv3{grid-template-rows:minmax(0,1fr)!important;grid-template-columns:1.12fr 1fr!important}
html.ls5 body #menu.v2 #mb .bv3>.bsh,html.ls5 body #menu.v2 #mb .bv3>.bef4{min-height:0!important;overflow:hidden!important}
html.ls5 body #menu.v2 #mb .bv3>.bef4>:not(.cco){zoom:var(--fz,1)}
html.ls5 body #menu.v2 #mb .bv3 .bfx3>div:not(.ar3){font-size:12px!important;line-height:1.25!important}
html.ls5 body #menu.v2 #mb:has(>.dq3)>.csh{overflow:hidden!important}
html.ls5 body #menu.v2 #mb:has(>.dq3)>.csh .csg{zoom:calc(.78*var(--fz,1))!important}
html.ls5 body #menu.v2 #mb:has(>.dq3)>.csh .csh-h{zoom:calc(.85*var(--fz,1))}
/* skin window: the wide design (16_skins builds .sk5p.ls with plate m/skls.webp); sized to the screen, never cut */
html.ls5 body #menu .mpop.sk5p.ls{container-type:size;padding:0!important}
html.ls5 body #menu.v2 .sk5p.ls .s5.ls{zoom:1;width:min(94cqw,calc((100cqh - 12px)*var(--lar)));max-width:none}
html.ls5 #menu .s5.ls .s5bg{filter:drop-shadow(0 10px 18px #000c)}
html.ls5 #menu .s5.ls .s5in{position:absolute;left:0;top:0;bottom:0;width:calc(100%*780/940);container-type:inline-size;pointer-events:none}
html.ls5 #menu .s5.ls .s5in>*{position:absolute;box-sizing:border-box}
html.ls5 #menu .s5.ls .s5in>button{pointer-events:auto}
html.ls5 body #menu .sk5p.ls>.s5.ls{background:none!important;border:0!important;box-shadow:none!important;padding:0!important;border-radius:0!important;outline:0!important}
/* 9 Dec 19:26 (Pix): Achievements — Claim all sits beside the "Achievements ##/##" banner, so more rows show below */
html.ls5 body #menu.v2 #mb>.spn2:has(>.alist){display:grid!important;grid-template-columns:1fr auto 1fr!important;grid-template-rows:auto auto minmax(0,1fr)!important;align-items:center!important;column-gap:14px!important;row-gap:6px!important}
html.ls5 body #menu.v2 #mb>.spn2:has(>.alist)>.shd{grid-column:2!important;grid-row:1!important;width:auto!important}
html.ls5 body #menu.v2 #mb>.spn2:has(>.alist)>.acall{grid-column:3!important;grid-row:1!important;justify-self:start!important;margin:0!important}
html.ls5 body #menu.v2 #mb>.spn2:has(>.alist)>.acat{grid-column:1/-1!important;grid-row:2!important}
html.ls5 body #menu.v2 #mb>.spn2:has(>.alist)>.alist{grid-column:1/-1!important;grid-row:3!important;align-self:stretch!important;min-height:0!important}
/* 9 Dec 21:37 (Pix): Friends in landscape — gift counter up beside the "Friends" banner, no "last online" line in the rows (it is in the profile) */
html.ls5 body #menu.v2 #mb>.spn2.ls5fr>.ls5l .gf3{position:absolute!important;left:14px!important;top:7px!important;width:212px!important;padding:5px 9px!important;font-size:11.5px!important;line-height:1.3!important;z-index:2!important}
html.ls5 body #menu.v2 #mb .fr3 .lso{display:none!important}
/* 9 Dec 21:46 (Pix): Friends — "+ Add friend" up on the right of the "Friends" banner; the left column is gone, the two lists share the width */
html.ls5 body #menu.v2 #mb>.spn2.ls5fr:has(>.ls5l [onclick*="frAddPop"]){grid-template-columns:1fr 1fr!important}
html.ls5 body #menu.v2 #mb>.spn2.ls5fr:has(>.ls5l [onclick*="frAddPop"])>.ls5l{display:contents!important}
html.ls5 body #menu.v2 #mb>.spn2.ls5fr:has(>.ls5l [onclick*="frAddPop"])>.flst{grid-column:1!important}
html.ls5 body #menu.v2 #mb>.spn2.ls5fr:has(>.ls5l [onclick*="frAddPop"])>.ls5r{grid-column:2!important}
html.ls5 body #menu.v2 #mb>.spn2.ls5fr>.ls5l .frtop:has([onclick*="frAddPop"]){position:absolute!important;right:14px!important;top:9px!important;width:auto!important;z-index:2!important}
html.ls5 body #menu.v2 #mb>.spn2.ls5fr>.ls5l .frtop:has([onclick*="frAddPop"]) .addf{width:auto!important;padding:6px 16px!important;margin:0!important}
`;
 const VH=540,VW=960,R=document.documentElement;
 window.__ls5on=()=>R.classList.contains('ls5');
 function fit(){try{
  const W=innerWidth,H=innerHeight,on=window.__LS5!==0&&W>H*1.05;
  R.classList.toggle('ls5',on);const M=document.getElementById('menu');if(!M)return;
  if(!on){if(M.dataset.ls5){delete M.dataset.ls5;M.style.zoom='';M.style.width='';M.style.height='';M.style.right='';M.style.bottom='';delete M.dataset.fz}return}
  const z=Math.min(H/VH,W/VW),k=z.toFixed(4)+'|'+W+'x'+H;if(M.dataset.ls5===k)return;
  /* ignore tiny size wobbles (bars sliding in/out) so the menu doesn't rescale and flicker */
  const pz=parseFloat(M.style.zoom)||0;if(M.dataset.ls5&&pz&&Math.abs(z-pz)/pz<.015&&Math.abs(W/pz-parseFloat(M.style.width))<12)return;M.dataset.ls5=k;M.dataset.fz='ls5';
  M.style.zoom=z.toFixed(4);M.style.right='auto';M.style.bottom='auto';M.style.width=(W/z).toFixed(1)+'px';M.style.height=(H/z).toFixed(1)+'px';
  R.style.setProperty('--lsz',z.toFixed(4))}catch(e){}}
 addEventListener('resize',fit);setInterval(fit,700);fit();

 /* Social → Friends / Mail: side columns. The page code keeps checking its own list for some items (gift counter, add-friend…),
    so nothing is moved: the side items are hidden in the list and shown as copies (inline onclick handlers come along). */
 function col(sp,cls,before){let c=sp.querySelector(':scope>.'+cls);if(!c){c=document.createElement('div');c.className=cls;before?sp.insertBefore(c,before):sp.appendChild(c)}return c}
 function sync(c,nodes){const cl=nodes.map(n=>{const k=n.cloneNode(true);k.classList.remove('ls5x');k.querySelectorAll('[id]').forEach(e=>e.removeAttribute('id'));return k.outerHTML}).join('');
  if(c.__h!==cl){c.__h=cl;c.innerHTML=cl}nodes.forEach(n=>n.classList.add('ls5x'))}
 function split(){try{
  if(!R.classList.contains('ls5'))return;const mb=document.getElementById('mb');if(!mb||typeof tab==='undefined'||tab!=='comm'||typeof CMT==='undefined')return;
  const sp=mb.querySelector(':scope>.spn2'),l=sp&&sp.querySelector(':scope>.flst');if(!l)return;
  if(CMT==='fr'&&!l.classList.contains('top')){sp.classList.add('ls5fr');
   const left=[],side=[];let s=false;[...l.children].forEach(n=>{if(n.classList.contains('frsec')){side.push(n);return}if(n.classList.contains('frh'))s=n.classList.contains('sgh');
    if(n.classList.contains('gf3')||n.classList.contains('frtop'))left.push(n);else if(s)side.push(n)});
   sync(col(sp,'ls5l',l),left);sync(col(sp,'ls5r',l.nextSibling),side)}
  else if(CMT==='ml'){sp.classList.add('ls5ml');const left=[...l.querySelectorAll(':scope>.frtop,:scope>.frh')];sync(col(sp,'ls5l',l),left)}
 }catch(e){}}
 let sq=0;new MutationObserver(()=>{if(sq)return;sq=1;requestAnimationFrame(()=>{sq=0;split()})}).observe(document.documentElement,{childList:true,subtree:true});
 /* the page help "?" (#mtq) lives outside the menu: park it just right of the tabs */
 setInterval(()=>{try{if(!R.classList.contains('ls5'))return;const t=document.querySelector('#mb>.stabs');if(!t)return;const r=t.getBoundingClientRect();if(!r.width)return;
  const z=parseFloat(getComputedStyle(R).getPropertyValue('--lsz'))||1;R.style.setProperty('--mtqx',(r.right+8*z).toFixed(1)+'px');R.style.setProperty('--mtqy',(r.top+(r.height-34*z)/2).toFixed(1)+'px')}catch(e){}},300);
 /* shrink a window's contents (CSS var --fz on the window) until they fit, whatever the screen, text length or chest count */
 const FIT=['#mb .bv3>.bef4','#mb:has(>.dq3)>.csh'];
 setInterval(()=>{try{if(!R.classList.contains('ls5'))return;FIT.forEach(q=>{const b=document.querySelector(q);if(!b||!b.clientHeight)return;
  const old=b.style.getPropertyValue('--fz');b.style.setProperty('--fz','1');let z=1;
  for(let i=0;i<10&&b.scrollHeight>b.clientHeight+1;i++){z=+(z-.05).toFixed(2);b.style.setProperty('--fz',String(z))}
  if(z===1)b.style.removeProperty('--fz');else if(old===String(z))b.style.setProperty('--fz',old)})}catch(e){}},400);
 const css=document.createElement('style');css.id='ls5css';css.textContent=CSS;document.head.appendChild(css);
 /* add-ons that inject their styles later must not win: keep this sheet last in <head> */
 setInterval(()=>{if(document.head.lastElementChild!==css)document.head.appendChild(css)},1500);
})();
