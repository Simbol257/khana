self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open('your-app-cache').then((cache) => cache.addAll([
      '/',
      '/app/home',
      // Add CSS/JS paths
    ])),
  );
});

self.addEventListener('fetch', (e) => {
  e.respondWith(
    caches.match(e.request).then((response) => response || fetch(e.request)),
  );
});