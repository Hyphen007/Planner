/* ===== ROOM: reminders (Upcoming tab: specific-date tasks listed by date, with missed ones in red) ===== */
function rup(){const t=todayK(),L=D.once.filter(x=>!D.done[x.k+x.id]).sort((a,b)=>a.k<b.k?-1:a.k>b.k?1:a.s-b.s);
 if(!L.length){$('#ulist').innerHTML='<p class="m">No specific tasks coming up.<br>Add one from Plan → Specific task.</p>';return}
 let h='',last='';L.forEach(x=>{if(x.k!==last){last=x.k;const d=new Date(x.k+'T12:00:00'),n=Math.round((d-new Date(t+'T12:00:00'))/864e5),lab=n<0?'Missed':n===0?'Today':n===1?'Tomorrow':'In '+n+' days';
  h+=`<h4 class="dh ${n<0?'ms':''}">${d.toLocaleDateString('en-GB',{weekday:'long',day:'numeric',month:'short'})} · ${lab}</h4>`}
  h+=card(x,x.k,false,'','once')});$('#ulist').innerHTML=h}
