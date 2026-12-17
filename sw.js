const CACHE='luma-reino-mares-v72-controle-pausa-menus';
const FILES=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png','icon-maskable-512.png','apple-touch-icon.png','finale-1.webp','finale-2.webp','finale-3.webp','finale-4.webp','finale-5.webp','bg-1.webp','bg-2.webp','bg-3.webp','bg-4.webp','bg-5.webp','bg-6.webp','bg-7.webp','bg-8.webp','bg-9.webp','bg-10.webp','luma25-0.webp','luma25-1.webp','luma25-2.webp','luma25-3.webp','friend-turtle.webp','friend-crab.webp','friend-owl.webp','friend-frog.webp','friend-bat.webp','friend-firefly.webp','friend-gargoyle.webp','friend-crow.webp','luma-run-0.webp','luma-run-1.webp','luma-run-2.webp','luma-run-3.webp','luma-punch-0.webp','luma-punch-1.webp','boss-shark.webp','boss-owl.webp','boss-spider.webp','boss-mistking.webp','boss-octopus.webp','boss-mushroom.webp','boss-bat.webp','boss-knight.webp','boss-golem.webp','boss-vortex.webp','luma-swim-0.webp','luma-swim-1.webp','luma-swim-2.webp','luma-swim-3.webp','luma-glide-0.webp','luma-glide-1.webp','luma-glide-2.webp','luma-glide-3.webp','enemy-crab.webp','enemy-turtle.webp','enemy-bee.webp','enemy-urchin.webp','enemy-clam.webp','enemy-seagull.webp','enemy-snail.webp','enemy-mushroom.webp','enemy-bat.webp','enemy-spider.webp','enemy-ghost.webp','enemy-snake.webp','enemy-monkey.webp','enemy-skeleton.webp','enemy-rock.webp','enemy-candle.webp','enemy-armor.webp','enemy-book.webp'];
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
