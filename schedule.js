/* ===== ROOM: schedule (day view, cards, tick animation, add/edit/delete, auto-shift, late) ===== */
let sel=ymd(new Date()),editing=null;const f=document.forms.tf;
const PN=[['Fajr','Fajr','🌅'],['Dhuhr','Zuhr','🌞'],['Asr','Asr','🌤️'],['Maghrib','Maghrib','🌇'],['Isha','Isha','🌙']];
const prayers=()=>PN.map(p=>({id:'n'+p[0],t:p[1],s:D.namaz[p[0]],d:15,c:'namaz',a:!!D.namaz.al[p[0]],f:1,p:1,e:p[2]}));
const items=k=>getT(k).concat(prayers()).sort((a,b)=>a.s-b.s);
const sorted=k=>getT(k).slice().sort((a,b)=>a.s-b.s);
function card(x,k,cur,sub){const dn=D.done[k+x.id],dd=x.d>=60?+(x.d/60).toFixed(1)+'h':x.d+'m',act=x.p?`nal('${x.id.slice(1)}')`:`edit('${x.id}')`;
 return `<div class="task ${cur?'cur':''} ${dn?'dn':''}" style="--cc:${COL[x.c]}"><div class="tm"><b>${hm(x.s)}</b><span>${dd}</span></div><i class="bub">${x.e||IC[x.c]||'📌'}</i><div class="tb" onclick="${act}"><b>${esc(x.t)}</b><span>${sub||''} ${x.a?'🔔':'🔕'}${x.f&&!x.p?' 📍':''}</span></div><button class="tk ${dn?'on':''}" onclick="tog('${x.id}','${k}',this)" aria-label="Mark done"><svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7"/></svg></button></div>`}
function stats(){const L=items(sel),dn=L.filter(x=>D.done[sel+x.id]).length,p=L.length?Math.round(dn/L.length*100):0;
 $('#ring').style.setProperty('--p',p);$('#rp').textContent=p+'%';$('#pg').style.width=p+'%';$('#pt').textContent=dn+' of '+L.length+' done'}
function toast(t){const e=$('#ts');e.textContent=t;e.classList.add('on');clearTimeout(toast.t);toast.t=setTimeout(()=>e.classList.remove('on'),2200)}
function burst(el){if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;const r=el.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2,cl=['#ffb84d','#3ddc97','#5aa9ff','#ff5a7a','#a78bfa'];
 for(let i=0;i<18;i++){const s=document.createElement('i');s.className='cf';s.style.cssText=`left:${x}px;top:${y}px;background:${cl[i%5]}`;document.body.appendChild(s);const a=Math.PI*2*i/18,d=45+Math.random()*45;
  s.animate([{transform:'translate(-50%,-50%) scale(1)',opacity:1},{transform:`translate(${Math.cos(a)*d}px,${Math.sin(a)*d}px) scale(.3)`,opacity:0}],{duration:700,easing:'ease-out'}).onfinish=()=>s.remove()}}
function tog(id,k,btn){const key=k+id,card=btn.closest('.task');
 if(D.done[key]){delete D.done[key];btn.classList.remove('on');card.classList.remove('dn')}
 else{D.done[key]=1;btn.classList.add('on');card.classList.add('dn');burst(btn);navigator.vibrate&&navigator.vibrate(40);
  const all=items(k).every(x=>D.done[k+x.id]);toast(all?'🔥 Everything done today. Legend.':'✅ '+PRAISE[Math.random()*PRAISE.length|0])}
 save();if(k===sel)stats()}
function pick(k){sel=k;rsched()}
function shift(n){const d=new Date(sel+'T12:00:00');d.setDate(d.getDate()+n);sel=ymd(d);rsched()}
function rsched(){
 const now=new Date(),tk=ymd(now),nm=now.getHours()*60+now.getMinutes(),h=now.getHours();
 $('#gr').textContent=h<12?'Good morning':h<18?'Good afternoon':'Good evening';
 $('#hd').textContent=new Date(sel+'T12:00:00').toLocaleDateString('en-GB',{weekday:'long',day:'numeric',month:'short'})+(D.dates[sel]?' ✎':'');
 $('#dp').value=sel;
 const base=new Date(sel+'T12:00:00'),mon=new Date(base);mon.setDate(base.getDate()-((base.getDay()+6)%7));
 let ch='';for(let i=0;i<7;i++){const d=new Date(mon);d.setDate(mon.getDate()+i);const k=ymd(d);ch+=`<button class="chip ${k===sel?'on':''} ${k===tk?'today':''}" onclick="pick('${k}')">${DN[d.getDay()].slice(0,3)}<small>${d.getDate()}</small></button>`}
 $('#chips').innerHTML=ch;
 $('#list').innerHTML=items(sel).map(x=>card(x,sel,sel===tk&&nm>=x.s&&nm<x.s+x.d)).join('');stats()}
function lists(sc){const k=sel;if(sc==='date'){if(!D.dates[k])D.dates[k]=D.week[dow(k)].map(x=>({...x}));return[D.dates[k]]}if(sc==='dow')return[D.week[dow(k)]];return Object.values(D.week)}
function edit(id){const x=id?getT(sel).find(t=>t.id===id):null;editing=x;$('#dt').textContent=x?'Edit task':'Add task';
 f.t.value=x?x.t:'';f.c.value=x?x.c:'work';const n=new Date();f.s.value=hm(x?x.s:Math.ceil((n.getHours()*60+n.getMinutes()+1)/5)*5);f.d.value=x?x.d:60;f.a.checked=x?x.a:true;f.f.checked=x?!!x.f:false;f.p.checked=!x;f.scope.value='date';
 f.scope.options[1].text='Every '+DN[dow(sel)];$('#del').style.display=x?'':'none';$('#dlg').showModal()}
f.onsubmit=e=>{const v={t:f.t.value.trim()||'Task',c:f.c.value,s:tm(f.s.value||'00:00'),d:Math.max(5,+f.d.value||30),a:f.a.checked,f:f.f.checked},id=editing?editing.id:uid();
 lists(f.scope.value).forEach(L=>{let o=L.find(t=>t.id===id),from,delta;
  if(o){from=o.s;delta=v.s+v.d-(o.s+o.d);Object.assign(o,v)}else{o={id,...v};L.push(o);from=v.s;delta=v.d}
  if(f.p.checked&&delta)L.forEach(t=>{if(t!==o&&!t.f&&t.s>=from)t.s=Math.min(1435,Math.max(0,t.s+delta))})});
 save();rsched()};
function del(){if(!editing)return;lists(f.scope.value).forEach(L=>{const i=L.findIndex(t=>t.id===editing.id);if(i>=0)L.splice(i,1)});save();$('#dlg').close();rsched()}
function late(){const m=+prompt('Delay the rest of today by how many minutes?','15');if(!m)return;const n=new Date(),tk=ymd(n),nm=n.getHours()*60+n.getMinutes();
 if(!D.dates[tk])D.dates[tk]=D.week[n.getDay()].map(x=>({...x}));D.dates[tk].forEach(t=>{if(!t.f&&t.s>nm)t.s=Math.min(1435,t.s+m)});sel=tk;save();rsched()}
