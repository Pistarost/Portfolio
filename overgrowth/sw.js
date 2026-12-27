/* Everglades: Overgrowth without a connection: one page, kept after the first visit. The newest one wins while
   there is a connection. Only its own caches are ever cleaned up: other apps live on this address too. */
const CACHE="overgrowth-b1e4a75f3de3", PAGE=new URL("./",self.location).href;
self.addEventListener("install",e=>e.waitUntil(caches.open(CACHE).then(c=>c.add(new Request(PAGE,{cache:"reload"}))).then(()=>self.skipWaiting())));
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(all=>Promise.all(all.filter(k=>k.startsWith("overgrowth-")&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener("fetch",e=>{ if(e.request.mode!=="navigate"||new URL(e.request.url).pathname!==new URL(PAGE).pathname) return;
  e.respondWith(fetch(e.request).then(r=>{ if(r.ok){ const copy=r.clone(); e.waitUntil(caches.open(CACHE).then(c=>c.put(PAGE,copy))); } return r; }).catch(()=>caches.match(PAGE,{cacheName:CACHE}).then(r=>r||Response.error()))); });
