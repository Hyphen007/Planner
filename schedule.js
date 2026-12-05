/* ===== ROOM: schedule (Today list, Plan tab = weekly routine + specific-date tasks, tick animation, add/edit/delete, auto-shift, running late) ===== */
let editing=null,ectx='week',pmode=localStorage.dpm||'week',pwd=new Date().getDay(),pdt=ymd(new Date());const f=document.forms.tf;
const PN=[['Fajr','Fajr','🌅'],['Dhuhr','Zuhr','🌞'],['Asr','Asr','🌤️'],['Maghrib','Maghrib','🌇'],['Isha','Isha','🌙']];
const prayers=()=>PN.map(p=>({id:'n'+p[0],t:p[1],s:D.namaz[p[0]],d:15,c:'namaz',a:!!D.namaz.al[p[0]],f:1,p:1,e:p[2]}));
const todayK=()=>ymd(new Date());
const clamp=m=>Math.min(1435,Math.max(0,m));
const items=k=>getT(k).concat(prayers()).sort((a,b)=>a.s-b.s);
$('#dys').innerHTML=[1,2,3,4,5,6,0].map(i=>`<label class="dy"><input type="checkbox" value="${i}"><span>${DN[i].slice(0,3)}</span></label>`).join('');
function card(x,k,cur,sub,plan){const dn=k&&D.done[k+x.id],dd=x.d>=60?+(x.d/60).toFixed(1)+'h':x.d+'m',act=x.p?`nal('${x.id.slice(1)}')`:plan?`edit('${x.id}','${plan}')`:x.k?`edit('${x.id}','once')`:'';
 const end=plan?'<span class="chev">✎</span>':`<button class="tk ${dn?'on':''}" onclick="tog('${x.id}','${k}',this)" aria-label="Mark done"><svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7"/></svg></button>`;
 return `<div class="task ${cur?'cur':''} ${dn?'dn':''}" style="--cc:${COL[x.c]}"><div class="tm"><b>${hm(x.s)}</b><span>${dd}</span></div><i class="bub">${x.e||IC[x.c]||'📌'}</i><div class="tb" onclick="${act}"><b>${esc(x.t)}</b><span>${sub||''} ${x.a?'🔔':'🔕'}${x.f&&!x.p?' 📍':''}${x.k?' 📌':''}</span></div>${end}</div>`}
function stats(){const k=todayK(),L=items(k),dn=L.filter(x=>D.done[k+x.id]).length,p=L.length?Math.round(dn/L.length*100):0;
 $('#ring').style.setProperty('--p',p);$('#rp').textContent=p+'%';$('#pg').style.width=p+'%';$('#pt').textContent=dn+' of '+L.length+' done'}
function toast(t){const e=$('#ts');e.textContent=t;e.classList.add('on');clearTimeout(toast.t);toast.t=setTimeout(()=>e.classList.remove('on'),2200)}
function burst(el){if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;const r=el.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2,cl=['#ffb84d','#3ddc97','#5aa9ff','#ff5a7a','#a78bfa'];
 for(let i=0;i<18;i++){const s=document.createElement('i');s.className='cf';s.style.cssText=`left:${x}px;top:${y}px;background:${cl[i%5]}`;document.body.appendChild(s);const a=Math.PI*2*i/18,d=45+Math.random()*45;
  s.animate([{transform:'translate(-50%,-50%) scale(1)',opacity:1},{transform:`translate(${Math.cos(a)*d}px,${Math.sin(a)*d}px) scale(.3)`,opacity:0}],{duration:700,easing:'ease-out'}).onfinish=()=>s.remove()}}
function tog(id,k,btn){const key=k+id,c=btn.closest('.task');
 if(D.done[key]){delete D.done[key];btn.classList.remove('on');c.classList.remove('dn')}
 else{D.done[key]=1;btn.classList.add('on');c.classList.add('dn');burst(btn);navigator.vibrate&&navigator.vibrate(40);
  const all=items(k).every(x=>D.done[k+x.id]);toast(all?'🔥 Everything done today. Legend.':'✅ '+PRAISE[Math.random()*PRAISE.length|0])}
 save();if(k===todayK())stats();rup()}
function rsched(){const now=new Date(),tk=todayK(),nm=now.getHours()*60+now.getMinutes(),h=now.getHours();
 $('#gr').textContent=h<12?'Good morning':h<18?'Good afternoon':'Good evening';$('#hd').textContent=DN[now.getDay()];
 $('#list').innerHTML=items(tk).map(x=>card(x,tk,nm>=x.s&&nm<x.s+x.d)).join('');stats()}
function setPm(m){pmode=m;localStorage.dpm=m;rplan()}
function pwk(i){pwd=i;rplan()}
function rplan(){document.querySelectorAll('.pm button').forEach(b=>b.classList.toggle('on',b.dataset.m===pmode));
 $('#pdw').hidden=pmode!=='week';$('#pdo').hidden=pmode!=='once';let L;
 if(pmode==='week'){$('#wchips').innerHTML=[1,2,3,4,5,6,0].map(i=>`<button class="chip ${i===pwd?'on':''}" onclick="pwk(${i})">${DN[i].slice(0,3)}</button>`).join('');
  $('#phint').textContent='Everything you add here repeats every '+DN[pwd]+'.';L=D.week[pwd].slice().sort((a,b)=>a.s-b.s)}
 else{$('#pdate').value=pdt;$('#phint').textContent='Only for the chosen date. It disappears once you complete it.';L=D.once.filter(x=>x.k===pdt).sort((a,b)=>a.s-b.s)}
 $('#plist').innerHTML=L.map(x=>card(x,pmode==='once'?pdt:null,false,'',pmode)).join('')||'<p class="m">Nothing here yet. Tap + to add.</p>'}
function fabAdd(){edit(null,localStorage.dpt==='plan'&&pmode==='week'?'week':'once')}
function edit(id,m){ectx=m;const x=id?(m==='once'?D.once:D.week[pwd]).find(t=>t.id===id):null;editing=x;
 $('#dt').textContent=(x?'Edit ':'Add ')+(m==='once'?'specific task':'weekly task · '+DN[pwd]);
 f.t.value=x?x.t:'';f.c.value=x?x.c:'work';const n=new Date();f.s.value=hm(x?x.s:Math.ceil((n.getHours()*60+n.getMinutes()+1)/5)*5);f.d.value=x?x.d:60;f.a.checked=x?x.a:true;f.f.checked=x?!!x.f:false;f.p.checked=!x;
 $('#fk').hidden=m!=='once';$('#fd').hidden=m!=='week'||!!x;f.k.value=(x&&x.k)||(localStorage.dpt==='plan'?pdt:todayK());
 document.querySelectorAll('#dys input').forEach(i=>i.checked=+i.value===pwd);$('#del').style.display=x?'':'none';$('#dlg').showModal()}
function shiftDay(k,self,from,delta){if(!D.dates[k])D.dates[k]=D.week[dow(k)].map(x=>({...x}));D.dates[k].concat(D.once.filter(x=>x.k===k)).forEach(t=>{if(t!==self&&!t.f&&t.s>=from)t.s=clamp(t.s+delta)})}
f.onsubmit=e=>{const v={t:f.t.value.trim()||'Task',c:f.c.value,s:tm(f.s.value||'00:00'),d:Math.max(5,+f.d.value||30),a:f.a.checked,f:f.f.checked},id=editing?editing.id:uid();
 if(ectx==='once'){const k=f.k.value||todayK(),oldk=editing&&editing.k;let o=editing,from,delta;
  if(o){from=o.s;delta=v.s+v.d-(o.s+o.d);Object.assign(o,v,{k})}else{o={id,k,...v};D.once.push(o);from=v.s;delta=v.d}
  if(f.p.checked&&delta&&(!oldk||oldk===k))shiftDay(k,o,from,delta);pdt=k}
 else{const c=[...document.querySelectorAll('#dys input:checked')].map(i=>+i.value),days=editing?[pwd]:(c.length?c:[pwd]);
  days.forEach(d=>{const L=D.week[d];let o=editing&&d===pwd?editing:null,from,delta;
   if(o){from=o.s;delta=v.s+v.d-(o.s+o.d);Object.assign(o,v)}else{o={id,...v};L.push(o);from=v.s;delta=v.d}
   if(f.p.checked&&delta)L.forEach(t=>{if(t!==o&&!t.f&&t.s>=from)t.s=clamp(t.s+delta)})});
  if(!days.includes(pwd))pwd=days[0]}
 save();render()};
function del(){if(!editing)return;if(ectx==='once')D.once=D.once.filter(t=>t!==editing);else{const i=D.week[pwd].indexOf(editing);if(i>=0)D.week[pwd].splice(i,1)}save();$('#dlg').close();render()}
function late(){const m=+prompt('Delay the rest of today by how many minutes?','15');if(!m)return;const n=new Date();shiftDay(todayK(),null,n.getHours()*60+n.getMinutes()+1,m);save();render()}
