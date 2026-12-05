/* ===== ROOM: app (tabs, boot, timers, service worker) ===== */
function tab(t){localStorage.dpt=t;document.querySelectorAll('.tabs button').forEach(b=>b.classList.toggle('on',b.dataset.t===t));$('#p-namaz').hidden=t!=='namaz';$('#p-sched').hidden=t!=='sched';$('#fab').hidden=t!=='sched'}
function render(){rsched();rnamaz()}
$('#qb').textContent=nextQ();
document.addEventListener('click',()=>{try{ac=ac||new(window.AudioContext||window.webkitAudioContext)();ac.resume()}catch(e){}},{once:true});
setInterval(()=>{checkAlarms();if(new Date().getSeconds()===0&&!document.querySelector('dialog[open]'))render()},1000);
document.addEventListener('visibilitychange',()=>{if(!document.hidden){pull();if(D.namaz.d!==ymd(new Date()))nsync(true)}});
if('serviceWorker'in navigator)navigator.serviceWorker.register('sw.js').catch(()=>{});
tab(localStorage.dpt||'namaz');render();pull();if(D.namaz.d!==ymd(new Date()))nsync(true);
