const CACHE='strobe-studio-v1.6.0-alpha1.1';
const ASSETS=['./','./index.html','./manifest.json','./icon-192.png','./icon-512.png','./apple-touch-icon.png'];
self.addEventListener('install',event=>event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(ASSETS.map(url=>new Request(url,{cache:'reload'}))))));
self.addEventListener('activate',event=>event.waitUntil((async()=>{for(const key of await caches.keys())if(key.startsWith('strobe-studio-')&&key!==CACHE)await caches.delete(key);await self.clients.claim();})()));
self.addEventListener('message',event=>{if(event.data==='SKIP_WAITING')self.skipWaiting();});
self.addEventListener('fetch',event=>{const r=event.request;if(r.method!=='GET'||!r.url.startsWith(self.registration.scope))return; if(r.mode==='navigate'){event.respondWith(caches.open(CACHE).then(c=>c.match('./index.html')).then(v=>v||fetch(r)));return;}event.respondWith(caches.open(CACHE).then(c=>c.match(r)).then(v=>v||fetch(r)));});