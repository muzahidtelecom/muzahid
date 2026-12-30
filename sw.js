self.addEventListener('install',e=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
const CFG='https://firestore.googleapis.com/v1/projects/muzahid-telecom-283e2/databases/(default)/documents/config/push';
const IMG='https://muzahid-pay.ataul205025.workers.dev/pimg?id=';
async function mine(){
  try{const s=await self.registration.pushManager.getSubscription();if(!s)return null;
    const r=await(await fetch('https://muzahid-pay.ataul205025.workers.dev/pmsg',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({endpoint:s.endpoint})})).json();return r.m||null}catch(x){return null}
}
async function latest(e){
  if(e.data){try{return e.data.json()}catch(x){return{title:'MUZAHID TELECOM',body:e.data.text()}}}
  const m=await mine();if(m)return m;
  // খালি পুশ এলে সর্বশেষ নোটিফিকেশনটি পড়ে দেখানো হয়
  try{const d=await(await fetch(CFG,{cache:'no-store'})).json(),p=JSON.parse(d.fields.json.stringValue)[0];return{title:p.t,body:p.m,image:/^[a-z0-9]{8,32}$/.test(p.i||'')?IMG+p.i:'',url:/^[a-z]{2,8}$/.test(p.u||'')?'test-index.html?go='+p.u:''}}
  catch(x){return{title:'MUZAHID TELECOM',body:'নতুন খবর এসেছে, অ্যাপ খুলে দেখুন'}}
}
self.addEventListener('push',e=>e.waitUntil(latest(e).then(d=>self.registration.showNotification(d.title||'MUZAHID TELECOM',{body:d.body||'',icon:'icon-192.png',badge:'icon-192.png',tag:d.tag||'mz-push',renotify:true,requireInteraction:true,vibrate:[200,100,200],data:{url:d.url||'./'},...(d.image?{image:d.image}:{})}))));
self.addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(l=>{const u=(e.notification.data&&e.notification.data.url)||'./',go=(u.match(/[?]go=([a-z]+)/)||[])[1];const page=u.split('?')[0],adm=page.includes('admin');for(const c of l){if('focus' in c&&c.url.includes('admin')===adm){if(go)c.postMessage({mzGo:go});return c.focus()}}return self.clients.openWindow((e.notification.data&&e.notification.data.url)||'./')}))});
