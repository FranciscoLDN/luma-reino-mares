const CACHE='luma-reino-mares-v64-visual-25d';
const FILES=['./','index.html','manifest.webmanifest','icon.svg','icon-192.png','icon-512.png','icon-maskable-512.png','apple-touch-icon.png','finale-1.webp','finale-2.webp','finale-3.webp','finale-4.webp','finale-5.webp','bg-1.webp','bg-2.webp','bg-3.webp','bg-4.webp','bg-5.webp','bg-6.webp','bg-7.webp','bg-8.webp','bg-9.webp','bg-10.webp','luma25-0.webp','luma25-1.webp','luma25-2.webp','luma25-3.webp'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
/* v56: cache primeiro (abre na hora mesmo com rede lenta) e atualiza
   em segundo plano — antes era rede primeiro, e abrir pelo navegador
   esperava baixar tudo de novo. */
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;
 e.respondWith(caches.match(e.request).then(cached=>{
  const network=fetch(e.request).then(r=>{const copy=r.clone();
   caches.open(CACHE).then(c=>c.put(e.request,copy));return r;}).catch(()=>cached);
  return cached||network;}))});
