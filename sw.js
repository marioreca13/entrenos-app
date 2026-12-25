/* Permite abrir la app sin conexión. Guarda juntos todos los archivos de una misma versión
   y solo toca los de esta lista: nunca pide nada a otras webs. */
const C="entrenos-79981bab60d1",F=["./","index.html","estilo.css","local.js","app.js","manifest.webmanifest","icono-180.png","icono-192.png","icono-512.png"];
const URLS=new Set(F.map(f=>new URL(f,location).href));
self.addEventListener("install",e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(f=>new Request(f,{cache:"reload"})))).then(()=>self.skipWaiting())));
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith("entrenos-")&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener("fetch",e=>{
  const u=e.request.url.split(/[?#]/)[0];
  if(e.request.method!=="GET"||!URLS.has(u)) return;
  e.respondWith(caches.open(C).then(c=>c.match(u)).then(g=>g||fetch(e.request)));
});
