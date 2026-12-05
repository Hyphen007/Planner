/* ===== ROOM: core (helpers, data model, storage, sync) ===== */
const $=s=>document.querySelector(s),uid=()=>Math.random().toString(36).slice(2,9);
const DN=['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
const IC={wake:'☀️',namaz:'🕌',gym:'🏋️',work:'💼',youtube:'🎬',study:'📚',health:'🧘',meal:'🍽️',sleep:'😴',other:'📌'};
const COL={wake:'#ffb84d',namaz:'#3ddc97',gym:'#ff7a59',work:'#5aa9ff',youtube:'#ff5a7a',study:'#a78bfa',health:'#3ddc97',meal:'#f5d76e',sleep:'#7d8bff',other:'#8aa8a6'};
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const hm=m=>{m=((m%1440)+1440)%1440;return String(m/60|0).padStart(2,'0')+':'+String(m%60).padStart(2,'0')};
const tm=s=>{const[a,b]=s.split(':');return +a*60+ +b};
const ymd=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const dow=k=>new Date(k+'T12:00:00').getDay();
const seed=()=>({0:[],1:[],2:[],3:[],4:[],5:[],6:[]});
let D;try{D=JSON.parse(localStorage.dp)}catch(e){}
if(!D||!D.week){try{const B=JSON.parse(localStorage.dpb||'{}'),k=Object.keys(B).sort((x,y)=>B[y].t-B[x].t)[0];if(k){D=JSON.parse(B[k].d);D.cfg=D.cfg||{api:'',pass:'',sound:true}}}catch(e){}} /* auto-restore if main data is missing/corrupt */
if(!D||!D.week)D={v:Date.now(),week:seed(),dates:{},done:{},cfg:{api:'',pass:'',sound:true}};
/* DATA SAFETY: never delete user data in migrations. Bump APPV on each release; a snapshot is taken before the new code touches data. */
const APPV='4';
function snap(tag){try{const B=JSON.parse(localStorage.dpb||'{}'),d={...D};delete d.cfg;B[tag||ymd(new Date())]={t:Date.now(),d:JSON.stringify(d)};Object.keys(B).sort((a,b)=>B[b].t-B[a].t).slice(10).forEach(x=>delete B[x]);localStorage.dpb=JSON.stringify(B)}catch(e){}}
(()=>{let B={};try{B=JSON.parse(localStorage.dpb||'{}')}catch(e){}if(localStorage.dpver!==APPV){snap('before-update-'+APPV);localStorage.dpver=APPV}else if(!B[ymd(new Date())])snap()})();
if(!D.namaz){ /* migration v2: prayers moved to their own tab */
 Object.values(D.week).forEach((L,i)=>{D.week[i]=L.filter(t=>t.c!=='namaz')});Object.keys(D.dates).forEach(k=>{D.dates[k]=D.dates[k].filter(t=>t.c!=='namaz')});
 D.namaz={d:'',Fajr:350,Dhuhr:745,Asr:935,Maghrib:1070,Isha:1155,al:{Fajr:1,Dhuhr:1,Asr:1,Maghrib:1,Isha:1}}}
let pt;
D.once=D.once||[];
if(!D.v3){const S=['Wake up','Posture + face exercise','Gym','Breakfast','YouTube: script + video','Amazon / eBay work','Study (BBA)','Dinner','Deep work block','Plan tomorrow','Sleep'];Object.keys(D.week).forEach(i=>{D.week[i]=D.week[i].filter(t=>!S.includes(t.t))});Object.keys(D.dates).forEach(k=>{D.dates[k]=D.dates[k].filter(t=>!S.includes(t.t))});D.v3=1;localStorage.dp=JSON.stringify(D)}
const getT=k=>(D.dates[k]||D.week[dow(k)]).concat(D.once||[]).filter(x=>!x.k||x.k===k);
function purge(){const t=ymd(new Date());D.once=(D.once||[]).filter(x=>!(x.k<t&&D.done[x.k+x.id]));Object.keys(D.dates).forEach(k=>{if(k<t)delete D.dates[k]})}
const sy=t=>{const e=$('#sy');if(e)e.textContent=t};
function save(){D.v=Date.now();localStorage.dp=JSON.stringify(D);clearTimeout(pt);if(D.cfg.api)pt=setTimeout(push,800)}
const url=()=>D.cfg.api.replace(/\/$/,'')+'/data';
async function push(){try{const r=await fetch(url(),{method:'PUT',headers:{'x-pass':D.cfg.pass,'content-type':'application/json'},body:JSON.stringify({...D,cfg:undefined})});if(!r.ok)throw 0;sy('Synced ✓')}catch(e){sy('Sync failed')}}
async function pull(){if(!D.cfg.api)return;try{const r=await fetch(url(),{headers:{'x-pass':D.cfg.pass}});if(!r.ok)throw 0;const R=await r.json();if(R&&R.week&&R.v>D.v){const c=D.cfg;D=R;D.cfg=c;localStorage.dp=JSON.stringify(D);render()}sy('Synced ✓')}catch(e){sy('Sync failed')}}
