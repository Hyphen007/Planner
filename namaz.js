/* ===== ROOM: namaz (prayer tab, Karachi time sync, per-prayer alarm toggle) ===== */
function nal(n){D.namaz.al[n]=D.namaz.al[n]?0:1;save();rnamaz()}
function rnamaz(){const now=new Date(),tk=ymd(now),nm=now.getHours()*60+now.getMinutes(),P=prayers();
 const nx=P.find(x=>x.s>nm);
 $('#nd').textContent=now.toLocaleDateString('en-GB',{weekday:'long',day:'numeric',month:'short'})+(D.namaz.d===tk?' · times synced':' · tap Sync time');
 $('#nlist').innerHTML=P.map(x=>{const cur=nm>=x.s&&nm<x.s+15;let sub='';if(nx&&x.id===nx.id){const d=x.s-nm;sub='Next · in '+(d>=60?(d/60|0)+'h ':'')+d%60+'m'}return card(x,tk,cur,sub)}).join('')}
async function nsync(silent){const b=$('#nsb');b.textContent='Syncing…';
 try{const r=await fetch('https://api.aladhan.com/v1/timingsByCity?city=Karachi&country=Pakistan&method=1&school=1'),T=(await r.json()).data.timings;
  PN.forEach(p=>{D.namaz[p[0]]=tm(String(T[p[0]]).slice(0,5))});D.namaz.d=ymd(new Date());save();rnamaz();rsched();b.textContent='🔄 Synced ✓'}
 catch(e){b.textContent='🔄 Retry sync';if(!silent)alert('Internet needed to sync prayer times.')}}
