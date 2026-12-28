self.addEventListener('install',e=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
const CFG='https://firestore.googleapis.com/v1/projects/muzahid-telecom-283e2/databases/(default)/documents/config/push';
async function latest(e){
  if(e.data){try{return e.data.json()}catch(x){return{title:'MUZAHID TELECOM',body:e.data.text()}}}
  // খালি পুশ এলে সর্বশেষ নোটিফিকেশনটি পড়ে দেখানো হয়
  try{const d=await(await fetch(CFG,{cache:'no-store'})).json(),p=JSON.parse(d.fields.json.stringValue)[0];return{title:p.t,body:p.m}}
  catch(x){return{title:'MUZAHID TELECOM',body:'নতুন খবর এসেছে, অ্যাপ খুলে দেখুন'}}
}
self.addEventListener('push',e=>e.waitUntil(latest(e).then(d=>self.registration.showNotification(d.title||'MUZAHID TELECOM',{body:d.body||'',icon:'icon-192.png',badge:'icon-192.png',tag:'mz-push',renotify:true,requireInteraction:true,vibrate:[200,100,200],data:{url:d.url||'./'}}))));
self.addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(l=>{for(const c of l){if('focus' in c)return c.focus()}return self.clients.openWindow((e.notification.data&&e.notification.data.url)||'./')}))});
