// Sürüm ve liste, yayın derlemesinden sonra scripts/yayin.cjs ile doldurulur.
const prefix = 'obs-final-';
const cacheName = prefix + 'cd1487d05c3e';
const files = ["./_expo/static/js/web/__common-d807e07b4091c9ac0144ab0d87e13e06.js","./_expo/static/js/web/__expo-metro-runtime-9f1a7b6acd20011e290bc79f0164ae37.js","./_expo/static/js/web/_layout-7a1092a7e104640401e12ec364f91724.js","./_expo/static/js/web/ders-8fb1f501fcdeee60b49aaebde18e5996.js","./_expo/static/js/web/entry-5e33025291f1a4bc3cfe043d849ce1ce.js","./_expo/static/js/web/explore-56e697317ac9a6ba67025f02cd5f63a7.js","./_expo/static/js/web/index-a9113a99b5871ce423994f41d4cf8770.js","./assets/node_modules/expo-router/assets/arrow_down.017bc6ba3fc25503e5eb5e53826d48a8.png","./assets/node_modules/expo-router/assets/error.d1ea1496f9057eb392d5bbf3732a61b7.png","./assets/node_modules/expo-router/assets/file.19eeb73b9593a38f8e9f418337fc7d10.png","./assets/node_modules/expo-router/assets/forward.d8b800c443b8972542883e0b9de2bdc6.png","./assets/node_modules/expo-router/assets/pkg.ab19f4cbc543357183a20571f68380a3.png","./assets/node_modules/expo-router/assets/react-navigation/elements/back-icon-mask.0a328cd9c1afd0afe8e3b1ec5165b1b4.png","./assets/node_modules/expo-router/assets/react-navigation/elements/back-icon.35ba0eaec5a4f5ed12ca16fabeae451d.png","./assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55.png","./assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55@2x.png","./assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55@3x.png","./assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55@4x.png","./assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7.png","./assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7@2x.png","./assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7@3x.png","./assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7@4x.png","./assets/node_modules/expo-router/assets/react-navigation/elements/search-icon.286d67d3f74808a60a78d3ebf1a5fb57.png","./assets/node_modules/expo-router/assets/sitemap.412dd9275b6b48ad28f5e3d81bb1f626.png","./assets/node_modules/expo-router/assets/unmatched.20e71bdf79e3a97bf55fd9e164041578.png","./favicon.ico","./icon-192.png","./icon-512.png","./index.html","./manifest.json","./metadata.json"];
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
