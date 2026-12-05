/* ===== ROOM: settings (notifications permission, sync config, backup/restore) ===== */
async function notif(){if(!window.Notification)return alert('Notifications not supported here. On iPhone, add to Home Screen first.');const p=await Notification.requestPermission();alert(p==='granted'?'Notifications enabled ✓':'Permission not granted. Check phone settings.')}
function cfg(){D.cfg.api=$('#api').value.trim();D.cfg.pass=$('#pw').value;save();pull();$('#sd').close()}
function exp(){const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify({...D,cfg:undefined})],{type:'application/json'}));a.download='planner-backup.json';a.click()}
$('#imp').onchange=async e=>{try{const R=JSON.parse(await e.target.files[0].text());if(!R.week)throw 0;const c=D.cfg;D=R;D.cfg=c;save();render();alert('Imported ✓')}catch(x){alert('Invalid backup file')}};
$('#snd').checked=D.cfg.sound;$('#api').value=D.cfg.api;$('#pw').value=D.cfg.pass;
