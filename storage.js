/* ===== ROOM: storage (ask browser to keep data, list automatic backups, restore one) ===== */
try{navigator.storage&&navigator.storage.persist&&navigator.storage.persist()}catch(e){}
function bkList(){let B={};try{B=JSON.parse(localStorage.dpb||'{}')}catch(e){}return Object.keys(B).sort((a,b)=>B[b].t-B[a].t).map(k=>({k,t:B[k].t,d:B[k].d}))}
function rbk(){const L=bkList();$('#bks').innerHTML=L.map(x=>`<option value="${esc(x.k)}">${new Date(x.t).toLocaleString('en-GB',{day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'})} · ${/^(before|pre)/.test(x.k)?'before update':'daily'}</option>`).join('')||'<option value="">No backups yet</option>';
 $('#bkh').textContent=L.length?L.length+' automatic backups are kept on this phone.':''}
function restoreSnap(){const x=bkList().find(b=>b.k===$('#bks').value);if(!x)return;if(!confirm('Restore this backup? Your current data is saved as a backup first.'))return;
 snap('before-restore');const c=D.cfg;D=JSON.parse(x.d);D.cfg=c;D.v=Date.now();save();render();rbk();alert('Backup restored ✓')}
rbk();
