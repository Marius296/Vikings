// Gemmer appen paa telefonen, saa den kan aabnes uden net. Henter altid nyeste version, naar der er net.
const C='vikings';
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(['./','icon.png'])))});
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
  const r=e.request,u=new URL(r.url),own=u.origin===location.origin;
  if(r.method!=='GET'||!(own||/^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname)))return;
  const net=fetch(r.url,own?{cache:'no-cache'}:{mode:r.mode==='navigate'?'cors':r.mode,credentials:'omit'}).then(a=>{if(a.ok||a.type==='opaque'){const k=a.clone();e.waitUntil(caches.open(C).then(c=>c.put(r.url,k)))}return a});
  e.respondWith((async()=>{const old=await caches.match(r.url);if(!old)return net;
    return Promise.race([net.catch(()=>old),new Promise(f=>setTimeout(()=>f(old),4000))])})());
});
