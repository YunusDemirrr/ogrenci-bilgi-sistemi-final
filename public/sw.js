// Sürüm ve liste, yayın derlemesinden sonra scripts/yayin.cjs ile doldurulur.
const prefix = 'obs-final-';
const cacheName = prefix + 'DEV_VERSION';
const files = [/*DOSYALAR*/];
const root = self.registration.scope;
self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(cacheName);
    // Üç ekran için gerekli HTML, JS ve CSS dosyalarını sakla.
    // Expo'nun isteğe bağlı görselleri kurulumu engellemesin.
    const core = files.filter(file => /\.(js|css)$/i.test(file));
    const urls = [root, ...core.map(file => new URL(file, root).href)];
    await Promise.all(urls.map(async url => {
      const response = await fetch(url, {cache: 'reload'});
      if (!response.ok) throw new Error('Önbelleğe alınamadı ' + response.status + ' ' + url);
      await cache.put(url, response);
    }));
    await Promise.allSettled(['manifest.json', 'icon-192.png', 'icon-512.png', 'favicon.ico']
      .map(file => cache.add(new URL(file, root).href)));
    await self.skipWaiting();
  })());
});
self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    for (const key of await caches.keys()) {
      if (key.startsWith(prefix) && key !== cacheName) await caches.delete(key);
    }
    await self.clients.claim();
  })());
});
self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET' || !request.url.startsWith(root)) return;
  event.respondWith((async () => {
    const cache = await caches.open(cacheName);
    const path = request.url.slice(root.length).split('?')[0];
    const page = request.mode === 'navigate' && ['', 'index.html','explore','explore/','explore.html','ders','ders/','ders.html'].includes(path);
    const hit = await cache.match(page ? root : request, {ignoreSearch:true});
    return hit || fetch(request);
  })());
});
