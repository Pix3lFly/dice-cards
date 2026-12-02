/* 2 Dec: drawn art for the skin window (Pix's mockup): castle hall, gold corners, hanging banners, laurels, pedestals, torches, crown, shield */
window.__SK4ART=(function(){
const G='<linearGradient id="__I__" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff0a8"/><stop offset=".45" stop-color="#f5c242"/><stop offset="1" stop-color="#a8650e"/></linearGradient>';
let n=0;const id=()=>'sk4g'+(n++);
const gold=()=>{const i=id();return [i,G.replace('__I__',i)]};
/* castle hall behind everything */
const hall=(()=>{const a=id(),b=id(),c=id(),d=id(),e=id();return '<svg viewBox="0 0 400 720" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs>'+
 '<linearGradient id="'+a+'" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a2a68"/><stop offset=".6" stop-color="#2a1c4c"/><stop offset="1" stop-color="#1a1030"/></linearGradient>'+
 '<pattern id="'+b+'" width="48" height="26" patternUnits="userSpaceOnUse"><rect width="48" height="26" fill="none"/><path d="M0 25.5h48M24 0v13M0 12.5h48M0 13v13M47.5 13v13" stroke="#ffffff10" stroke-width="1.4"/><rect x="2" y="1" width="20" height="10" fill="#ffffff05"/><rect x="26" y="14" width="19" height="10" fill="#00000012"/></pattern>'+
 '<radialGradient id="'+c+'" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#fff6d0"/><stop offset=".35" stop-color="#ffd36a"/><stop offset=".7" stop-color="#e08a3a" stop-opacity=".55"/><stop offset="1" stop-color="#e08a3a" stop-opacity="0"/></radialGradient>'+
 '<linearGradient id="'+d+'" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#140c26"/><stop offset="1" stop-color="#2c1e50"/></linearGradient>'+
 '<radialGradient id="'+e+'" cx=".5" cy=".3" r=".7"><stop offset="0" stop-color="#6a4e9a"/><stop offset="1" stop-color="#2a1c48"/></radialGradient></defs>'+
 '<rect width="400" height="720" fill="url(#'+a+')"/><rect width="400" height="430" fill="url(#'+b+')"/>'+
 /* arches */
 '<g stroke="#8a74b8" stroke-opacity=".55" stroke-width="5">'+
 '<path d="M14 430V190a52 52 0 0 1 104 0v240z" fill="url(#'+d+')"/><path d="M282 430V190a52 52 0 0 1 104 0v240z" fill="url(#'+d+')"/>'+
 '<path d="M126 430V160a74 74 0 0 1 148 0v270z" fill="url(#'+d+')"/></g>'+
 /* stained-glass window in the middle arch */
 '<g transform="translate(200 175)"><circle r="58" fill="url(#'+c+')" opacity=".85"/><g opacity=".9" stroke="#2a1606" stroke-width="2.5">'+
 '<path d="M-34 60V-6a34 34 0 0 1 68 0v66z" fill="#7aa6ff"/><path d="M-34 -6a34 34 0 0 1 34-34V60h-34z" fill="#ffd36a" opacity=".8"/><path d="M0 -40a34 34 0 0 1 34 34V60H0z" fill="#ff8a5a" opacity=".55"/>'+
 '<path d="M-34 14h68M-34 36h68M0-40v100" fill="none"/></g><circle cy="-6" r="12" fill="#fff3b0" stroke="#2a1606" stroke-width="2.5"/></g>'+
 /* light rays */
 '<path d="M170 210 120 470h160L230 210z" fill="#ffd98a" opacity=".07"/>'+
 /* round stone stage */
 '<ellipse cx="200" cy="470" rx="230" ry="62" fill="#1a1030"/><ellipse cx="200" cy="462" rx="222" ry="56" fill="url(#'+e+')" stroke="#9c86c8" stroke-opacity=".45" stroke-width="3"/>'+
 '<path d="M-22 462q222 70 444 0" fill="none" stroke="#00000055" stroke-width="10"/></svg>'})();
/* gold corner scroll */
const corner=(()=>{const [i,g]=gold();return '<svg viewBox="0 0 60 60" aria-hidden="true"><defs>'+g+'</defs><path d="M4 56V20Q4 4 20 4h36" fill="none" stroke="#5a2f06" stroke-width="11" stroke-linecap="round"/><path d="M4 56V20Q4 4 20 4h36" fill="none" stroke="url(#'+i+')" stroke-width="7" stroke-linecap="round"/>'+
 '<circle cx="16" cy="16" r="8" fill="url(#'+i+')" stroke="#5a2f06" stroke-width="2.5"/><circle cx="16" cy="16" r="3" fill="#5a2f06"/><path d="M30 12q10-8 20 0M12 30q-8 10 0 20" fill="none" stroke="url(#'+i+')" stroke-width="3.5" stroke-linecap="round"/></svg>'})();
/* hanging blue banner with a gold fleur-de-lis */
const fleur='<path d="M0-22c5 6 6 12 2 20 6-4 12-3 14 2-5-1-9 1-11 6h10v5H5c1 6 4 10 8 12H-13c4-2 7-6 8-12h-10v-5h10c-2-5-6-7-11-6 2-5 8-6 14-2-4-8-3-14 2-20z" fill="#f6d26a" stroke="#7a4a08" stroke-width="1.6"/>';
const banner=(()=>{const [i,g]=gold();const b=id();return '<svg viewBox="0 0 64 170" aria-hidden="true"><defs>'+g+'<linearGradient id="'+b+'" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#173a94"/><stop offset=".5" stop-color="#3f78ea"/><stop offset="1" stop-color="#173a94"/></linearGradient></defs>'+
 '<rect x="2" y="2" width="60" height="12" rx="5" fill="url(#'+i+')" stroke="#5a2f06" stroke-width="2"/><path d="M9 14h46v118l-23 24-23-24z" fill="url(#'+b+')" stroke="url(#'+i+')" stroke-width="5"/>'+
 '<path d="M15 20h34v104l-17 18-17-18z" fill="none" stroke="#f6d26a" stroke-opacity=".5" stroke-width="1.5"/><g transform="translate(32 76) scale(1.05)">'+fleur+'</g></svg>'})();
/* gold laurel branch (left side; the right one is mirrored in CSS) */
const laurel=(()=>{const [i,g]=gold();let L='';for(let k=0;k<6;k++){const t=k/5,x=8+t*52,y=50-t*34-Math.sin(t*3)*4;L+='<ellipse cx="'+x.toFixed(1)+'" cy="'+(y-7).toFixed(1)+'" rx="9" ry="4.2" transform="rotate('+(-30-k*6)+' '+x.toFixed(1)+' '+(y-7).toFixed(1)+')" fill="url(#'+i+')" stroke="#6a3a06" stroke-width="1.4"/><ellipse cx="'+(x+3).toFixed(1)+'" cy="'+(y+5).toFixed(1)+'" rx="8" ry="3.8" transform="rotate('+(20-k*8)+' '+(x+3).toFixed(1)+' '+(y+5).toFixed(1)+')" fill="url(#'+i+')" stroke="#6a3a06" stroke-width="1.4"/>'}
 return '<svg viewBox="0 0 70 60" aria-hidden="true"><defs>'+g+'</defs><path d="M4 56Q30 40 66 12" fill="none" stroke="#6a3a06" stroke-width="3"/>'+L+'</svg>'})();
/* pedestals: 0 stone, 1 silver-blue, 2 gold with laurel wings */
const ped=(top,side,rim,extra)=>{const a=id(),b=id();return '<svg viewBox="0 0 140 70" aria-hidden="true"><defs><linearGradient id="'+a+'" x1="0" y1="0" x2="0" y2="1">'+top+'</linearGradient><linearGradient id="'+b+'" x1="0" y1="0" x2="1" y2="0">'+side+'</linearGradient></defs>'+(extra||'')+
 '<path d="M14 24v24q56 24 112 0V24z" fill="url(#'+b+')" stroke="'+rim+'" stroke-width="2.5"/><path d="M14 36q56 22 112 0" fill="none" stroke="#00000033" stroke-width="2"/>'+
 '<ellipse cx="70" cy="24" rx="56" ry="14" fill="url(#'+a+')" stroke="'+rim+'" stroke-width="2.5"/><ellipse cx="70" cy="24" rx="42" ry="9" fill="none" stroke="#ffffff40" stroke-width="2"/></svg>'};
const ped0=ped('<stop offset="0" stop-color="#d9c8a8"/><stop offset="1" stop-color="#9c8668"/>','<stop offset="0" stop-color="#6e5a44"/><stop offset=".5" stop-color="#a88f70"/><stop offset="1" stop-color="#5e4c3a"/>','#3a2a1a');
const ped1=ped('<stop offset="0" stop-color="#eef6ff"/><stop offset="1" stop-color="#9cb8dc"/>','<stop offset="0" stop-color="#4a6a9a"/><stop offset=".5" stop-color="#a8c4ea"/><stop offset="1" stop-color="#3e5a88"/>','#1e3058');
const wing=(()=>{const [i,g]=gold();return '<defs>'+g+'</defs><g fill="url(#'+i+')" stroke="#6a3a06" stroke-width="1.4">'+[0,1,2,3].map(k=>'<path d="M'+(16-k*3)+' '+(44-k*7)+'q-14-6-14-20 12 4 18 16z"/><path d="M'+(124+k*3)+' '+(44-k*7)+'q14-6 14-20-12 4-18 16z"/>').join('')+'</g>'})();
const ped2=ped('<stop offset="0" stop-color="#fff2a8"/><stop offset="1" stop-color="#e0a02a"/>','<stop offset="0" stop-color="#8a4f0a"/><stop offset=".5" stop-color="#ffd25a"/><stop offset="1" stop-color="#7a4208"/>','#5a2f06',wing);
/* crown */
const crown=(()=>{const [i,g]=gold();return '<svg viewBox="0 0 40 28" aria-hidden="true"><defs>'+g+'</defs><path d="M4 24 2 6l10 8 8-12 8 12 10-8-2 18z" fill="url(#'+i+')" stroke="#5a2f06" stroke-width="2" stroke-linejoin="round"/><circle cx="20" cy="17" r="3.2" fill="#e8302a" stroke="#5a2f06" stroke-width="1.2"/><circle cx="10" cy="18" r="2.2" fill="#3a8ee8"/><circle cx="30" cy="18" r="2.2" fill="#3a8ee8"/><circle cx="2" cy="6" r="2.3" fill="#fff0a8"/><circle cx="20" cy="2.5" r="2.3" fill="#fff0a8"/><circle cx="38" cy="6" r="2.3" fill="#fff0a8"/></svg>'})();
/* torch on a stone bracket */
const torch=(()=>{const [i,g]=gold();return '<svg viewBox="0 0 40 120" aria-hidden="true"><defs>'+g+'</defs><g class="sk4fl"><path d="M20 4c8 12 14 20 12 32-1 9-7 14-12 14s-11-5-12-14C6 24 14 18 20 4z" fill="#ff7a1a"/><path d="M20 18c5 8 8 13 7 20-1 5-4 8-7 8s-6-3-7-8c-1-7 3-11 7-20z" fill="#ffd24a"/><path d="M20 30c2 4 3 6 3 9 0 2-1.5 4-3 4s-3-2-3-4c0-3 1-5 3-9z" fill="#fff6c8"/></g>'+
 '<path d="M6 48h28l-5 14H11z" fill="url(#'+i+')" stroke="#5a2f06" stroke-width="2"/><rect x="15" y="62" width="10" height="34" fill="#6a5a4a" stroke="#2a1c10" stroke-width="2"/><path d="M8 96h24l3 20H5z" fill="#8a7a66" stroke="#2a1c10" stroke-width="2"/></svg>'})();
/* bottom shield with a blue ribbon */
const shield=(()=>{const [i,g]=gold();const b=id();return '<svg viewBox="0 0 200 70" aria-hidden="true"><defs>'+g+'<linearGradient id="'+b+'" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3f78ea"/><stop offset="1" stop-color="#173a94"/></linearGradient></defs>'+
 '<path d="M4 22q48 26 96 4 48 22 96-4-6 16-18 22-36 14-78-4-42 18-78 4Q10 38 4 22z" fill="url(#'+b+')" stroke="#f3c95a" stroke-width="3"/>'+
 '<path d="M78 4h44v26q0 22-22 36-22-14-22-36z" fill="url(#'+i+')" stroke="#5a2f06" stroke-width="3"/><path d="M85 10h30v20q0 15-15 25-15-10-15-25z" fill="#2350c4" stroke="#5a2f06" stroke-width="2"/><g transform="translate(100 33) scale(.62)">'+fleur+'</g></svg>'})();
return {hall,corner,banner,laurel,ped0,ped1,ped2,crown,torch,shield}})();
