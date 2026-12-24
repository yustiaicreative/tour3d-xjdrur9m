// keeps the downloaded pieces in the browser: the second visit needs no download
const C="tour-8e1c1fa9";
self.addEventListener("install",()=>self.skipWaiting());
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith("tour-")&&n!=C).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener("fetch",e=>{const u=new URL(e.request.url);if(e.request.method!="GET"||u.origin!=location.origin||!/\/(m|hd)\//.test(u.pathname))return;
e.respondWith(caches.open(C).then(async c=>{const h=await c.match(e.request);if(h)return h;const r=await fetch(e.request);if(r.status==200)e.waitUntil(c.put(e.request,r.clone()).catch(()=>{}));return r}).catch(()=>fetch(e.request)))});
