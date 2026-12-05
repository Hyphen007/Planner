/* ===== ROOM: app (tabs, boot, timers, service worker) ===== */
const TABS=['namaz','today','plan','up'];
function tab(t){localStorage.dpt=t;document.querySelectorAll('.tabs button').forEach(b=>b.classList.toggle('on',b.dataset.t===t));TABS.forEach(x=>{$('#p-'+x).hidden=x!==t});$('#fab').hidden=t==='namaz'}
function render(){purge();rsched();rplan();rup();rnamaz()}
$('#qb').textContent=nextQ();
document.addEventListener('click',()=>{try{ac=ac||new(window.AudioContext||window.webkitAudioContext)();ac.resume()}catch(e){}},{once:true});
setInterval(()=>{checkAlarms();if(new Date().getSeconds()===0&&!document.querySelector('dialog[open]'))render()},1000);
document.addEventListener('visibilitychange',()=>{if(!document.hidden){pull();render();if(D.namaz.d!==ymd(new Date()))nsync(true)}});
if('serviceWorker'in navigator)navigator.serviceWorker.register('sw.js').catch(()=>{});
tab(TABS.includes(localStorage.dpt)?localStorage.dpt:'today');render();pull();if(D.namaz.d!==ymd(new Date()))nsync(true);
