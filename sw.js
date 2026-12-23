const CACHE="bichinho-cell-v3-viva";
const ASSETS=["./","index.html","manifest.webmanifest","assets/cell-avatar.jpg","assets/cell-idle.jpg","assets/cell-eat.jpg","assets/cell-bath.jpg","assets/cell-sleep.jpg","assets/cell-brush.jpg","assets/cell-play.jpg","assets/cell-sad.jpg","assets/cell-hug.jpg","assets/icon-192.png","assets/icon-512.png","assets/icon-maskable-512.png","assets/apple-touch-icon.png","assets/favicon-32.png"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS)).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{e.respondWith(fetch(e.request).then(r=>{let c=r.clone();caches.open(CACHE).then(x=>x.put(e.request,c));return r}).catch(()=>caches.match(e.request)))});
