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
function seed(){const T=[['Wake up',330,15,'wake'],['Posture + face exercise',375,20,'health'],['Gym',405,75,'gym'],['Breakfast',490,30,'meal'],['YouTube: script + video',540,180,'youtube'],['Amazon / eBay work',780,120,'work'],['Study (BBA)',960,90,'study'],['Dinner',1100,40,'meal'],['Deep work block',1200,90,'work'],['Plan tomorrow',1320,15,'other'],['Sleep',1380,420,'sleep']].map(([t,s,d,c,f])=>({id:uid(),t,s,d,c,a:true,f:!!f}));const w={};for(let i=0;i<7;i++)w[i]=T.map(x=>({...x}));return w}
let D;try{D=JSON.parse(localStorage.dp)}catch(e){}
if(!D||!D.week)D={v:Date.now(),week:seed(),dates:{},done:{},cfg:{api:'',pass:'',sound:true}};
if(!D.namaz){ /* migration v2: prayers moved to their own tab */
 Object.values(D.week).forEach((L,i)=>{D.week[i]=L.filter(t=>t.c!=='namaz')});Object.keys(D.dates).forEach(k=>{D.dates[k]=D.dates[k].filter(t=>t.c!=='namaz')});
 D.namaz={d:'',Fajr:350,Dhuhr:745,Asr:935,Maghrib:1070,Isha:1155,al:{Fajr:1,Dhuhr:1,Asr:1,Maghrib:1,Isha:1}}}
let pt;
const getT=k=>D.dates[k]||D.week[dow(k)];
const sy=t=>{const e=$('#sy');if(e)e.textContent=t};
function save(){D.v=Date.now();localStorage.dp=JSON.stringify(D);clearTimeout(pt);if(D.cfg.api)pt=setTimeout(push,800)}
const url=()=>D.cfg.api.replace(/\/$/,'')+'/data';
async function push(){try{const r=await fetch(url(),{method:'PUT',headers:{'x-pass':D.cfg.pass,'content-type':'application/json'},body:JSON.stringify({...D,cfg:undefined})});if(!r.ok)throw 0;sy('Synced ✓')}catch(e){sy('Sync failed')}}
async function pull(){if(!D.cfg.api)return;try{const r=await fetch(url(),{headers:{'x-pass':D.cfg.pass}});if(!r.ok)throw 0;const R=await r.json();if(R&&R.week&&R.v>D.v){const c=D.cfg;D=R;D.cfg=c;localStorage.dp=JSON.stringify(D);render()}sy('Synced ✓')}catch(e){sy('Sync failed')}}
