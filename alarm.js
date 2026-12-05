/* ===== ROOM: alarm (beep, full-screen alert, notification, snooze, per-second checker) ===== */
let ac,beepT,cur=null;
function beep(){try{ac=ac||new(window.AudioContext||window.webkitAudioContext)();[0,.25,.5].forEach(o=>{const s=ac.createOscillator(),g=ac.createGain();s.type='square';s.frequency.value=880;g.gain.value=.2;s.connect(g);g.connect(ac.destination);s.start(ac.currentTime+o);s.stop(ac.currentTime+o+.15)})}catch(e){}navigator.vibrate&&navigator.vibrate([300,150,300])}
function ring(x,k){cur={x,k};const q=nextQ(),ti=x.p?x.t+' — namaz time':x.t+' — time!';
 $('#ai').textContent=x.e||IC[x.c]||'📌';$('#an').textContent=ti;$('#at').textContent=x.id==='t'?'':hm(x.s)+' – '+hm(x.s+x.d);$('#aq').textContent='"'+q+'"';$('#al').classList.add('on');
 if(D.cfg.sound){beep();clearInterval(beepT);beepT=setInterval(beep,1500)}
 if(window.Notification&&Notification.permission==='granted'&&navigator.serviceWorker)navigator.serviceWorker.ready.then(r=>r.showNotification((x.e||IC[x.c]||'')+' '+ti,{body:q,tag:k+x.id,requireInteraction:true,icon:'icon-192.png'}))}
function stop(done){clearInterval(beepT);$('#al').classList.remove('on');if(done&&cur&&cur.x.id!=='t'){D.done[cur.k+cur.x.id]=1;save();render()}}
function snooze(){const c=cur;stop();setTimeout(()=>ring(c.x,c.k+'s'),300000)}
let fired={};try{fired=JSON.parse(localStorage.dpf||'{}')}catch(e){}
fired=Object.fromEntries(Object.entries(fired).filter(([k])=>k.startsWith(ymd(new Date()))));
function checkAlarms(){const n=new Date(),k=ymd(n),m=n.getHours()*60+n.getMinutes();
 items(k).forEach(x=>{const key=k+x.id;if(x.a&&!fired[key]&&m>=x.s&&m-x.s<=2){fired[key]=1;localStorage.dpf=JSON.stringify(fired);ring(x,k)}})}
