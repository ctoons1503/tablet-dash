const cache='jarvis-phone-v1';
self.addEventListener('install',e=>e.waitUntil(caches.open(cache).then(c=>c.addAll(['./','./arena.js','./phone.js','./icon.png','./away.png','./manifest.webmanifest']))));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(u.href.startsWith(self.registration.scope)&&!u.search&&!u.pathname.endsWith('sync.txt'))e.respondWith(fetch(e.request).catch(()=>caches.match(e.request)))});
