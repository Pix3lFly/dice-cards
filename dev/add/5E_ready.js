/* v5 (5 Dec 09:24, Pix): "There should be some indicator that you can claim a finished daily quests and that a chest is ready to open".
   Quests page: a finished quest's CLAIM (.dqw.go) turns gold and pulses, its row glows and gets a red dot; a ready chest (.cs.rdy) glows,
   bobs, gets a red "!" badge and a pulsing gold Open button. CSS only.
   Also (09:26): the owner panel's text areas (Mail message, maintenance / update messages…) keep their full height. */
(function(){const st=document.createElement('style');st.id='rdycss';st.textContent=`
@keyframes rdyP{0%,100%{transform:scale(1);box-shadow:0 0 0 2px #7a4a0c,0 0 6px #ffd16688}50%{transform:scale(1.07);box-shadow:0 0 0 2px #7a4a0c,0 0 16px #ffd166}}
@keyframes rdyG{0%,100%{box-shadow:0 0 0 2px #ffd166,0 0 8px #ffd16677}50%{box-shadow:0 0 0 2px #ffe9a0,0 0 20px #ffd166cc}}
@keyframes rdyB{0%,100%{transform:translateY(0) rotate(0)}25%{transform:translateY(-4px) rotate(-3deg)}50%{transform:translateY(0) rotate(0)}75%{transform:translateY(-2px) rotate(3deg)}}
@keyframes rdyD{0%,100%{transform:scale(1)}50%{transform:scale(1.25)}}
.dqr:has(.dqw.go){position:relative;animation:rdyG 1.6s ease-in-out infinite;border-color:#ffd166!important}
.dqr:has(.dqw.go)::after{content:'';position:absolute;top:-4px;right:-4px;width:11px;height:11px;border-radius:50%;background:#ff3b30;border:2px solid #fff;box-shadow:0 1px 3px #0008;animation:rdyD 1s ease-in-out infinite;z-index:2}
html body #mb .dqw.go,html body #mb.jr4 .dq3 .dqw.go{background:linear-gradient(#ffe46a,#f6b51f 60%,#e39414)!important;color:#3a1d08!important;text-shadow:0 1px 0 #fff6c0!important;border-color:#fff0a0!important;animation:rdyP 1s ease-in-out infinite;cursor:pointer}
.cs.rdy{position:relative;animation:rdyG 1.6s ease-in-out infinite;border-color:#ffd166!important}
.cs.rdy .ci{animation:rdyB 1.4s ease-in-out infinite;filter:drop-shadow(0 0 8px #ffd166)}
.cs.rdy::after{content:'!';position:absolute;top:-6px;right:-6px;width:20px;height:20px;border-radius:50%;background:#ff3b30;border:2px solid #fff;color:#fff;font:900 13px/16px system-ui,sans-serif;text-align:center;box-shadow:0 1px 3px #0008;animation:rdyD 1s ease-in-out infinite;z-index:2}
.cs.rdy small{color:#8dff4a!important;font-weight:800!important}
.cs.rdy .opr:not(.fr){animation:rdyP 1s ease-in-out infinite}
/* 5 Dec 09:26 (Pix): owner panel message boxes were squashed to a sliver — text areas get their full height back */
textarea.sin{height:auto!important;min-height:5.2em!important;flex:none!important;line-height:1.35!important;padding:10px 14px!important;resize:vertical;box-sizing:border-box!important;overflow:auto!important}
textarea.sin[rows="14"]{min-height:16em!important}
`;document.head.appendChild(st)})();
