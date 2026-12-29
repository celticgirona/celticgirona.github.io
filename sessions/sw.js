/* Xarxa primer; si no n'hi ha, la còpia desada. */
const C="gaa-v1",F=["./","index.html","app.js","exercicis.js","manifest.webmanifest","img/icona-192.png","img/icona-512.png",...[1,2,3,4,5].map(i=>`img/esquemes-${i}.webp`)];
self.addEventListener("install",e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener("activate",e=>e.waitUntil(self.clients.claim()));
self.addEventListener("fetch",e=>{if(e.request.method!=="GET"||!e.request.url.startsWith(self.registration.scope))return;
e.respondWith(fetch(e.request).then(r=>{if(r.ok){const k=r.clone();caches.open(C).then(c=>c.put(e.request,k))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true})))});
