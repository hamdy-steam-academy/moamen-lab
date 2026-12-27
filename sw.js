const C='moamen-lab-v3';
const ASSETS=['./','./index.html','./figs-v2.jpg','./manifest.webmanifest','./icon-512.png'];
self.addEventListener('install',e=>{
  e.waitUntil(caches.open(C).then(c=>c.addAll(ASSETS)).catch(()=>{}).then(()=>self.skipWaiting()));
});
self.addEventListener('activate',e=>{
  e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));
});
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  e.respondWith(
    caches.match(e.request).then(hit=>{
      const net=fetch(e.request).then(res=>{
        const cp=res.clone();
        caches.open(C).then(c=>c.put(e.request,cp)).catch(()=>{});
        return res;
      }).catch(()=>hit||caches.match('./index.html'));
      return hit||net;
    })
  );
});
