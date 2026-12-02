const C='luma-v14',F=['./','index.html','manifest.json','icon.svg',
 'assets/welcome/welcome01.webp','assets/welcome/welcome03.webp','assets/welcome/stone-lit.webp',
 'assets/welcome/forest-path.webp','assets/welcome/cabin-door-ajar.webp','assets/welcome/cabin-door-open.webp',
 'assets/welcome/luma-running-01.webp','assets/welcome/luma-running-02.webp','assets/welcome/luma-hey01.webp','assets/welcome/luma-hey02.webp','assets/sound/light-rain.mp3'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>clients.claim())));
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request).then(res=>{
    const cp=res.clone();caches.open(C).then(c=>c.put(e.request,cp));return res;
  }).catch(()=>caches.match('index.html'))));
});
