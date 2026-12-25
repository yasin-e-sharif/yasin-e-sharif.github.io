const FILES=['./','index.html','manifest.json','share.png','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open('yasin-app-v9').then(c=>c.addAll(FILES)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('yasin-app')&&n!='yasin-app-v9').map(n=>caches.delete(n)))).then(()=>clients.claim())));
self.addEventListener('fetch',e=>{
  if(e.request.url.includes('.mp3'))return;
  e.respondWith(caches.match(e.request,{ignoreVary:true}).then(r=>r||fetch(e.request)));
});
