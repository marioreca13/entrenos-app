/* Permite abrir la app sin conexión. Con conexión busca siempre la versión nueva. */
const C="entrenos-v2",F=["./","index.html","local.js","manifest.webmanifest","icono-180.png","icono-192.png","icono-512.png"];
self.addEventListener("install",e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith("entrenos-")&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener("fetch",e=>{
  const r=e.request,u=new URL(r.url);if(r.method!=="GET") return;
  const letra=/^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname);
  if(u.origin!==location.origin&&!letra) return;
  e.respondWith((async()=>{
    const c=await caches.open(C),g=await c.match(r,{ignoreSearch:!letra});
    if(letra&&g) return g;
    const red=fetch(r).then(x=>{if(x.ok) c.put(r,x.clone());return x;});
    if(!g) return red;
    red.catch(()=>{});
    return Promise.race([red.then(x=>x.ok?x:g,()=>g),new Promise(o=>setTimeout(()=>o(g),2500))]);
  })());
});
