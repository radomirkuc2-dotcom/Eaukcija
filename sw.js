const CACHE_NAME = 'eaukcija-v6';
const assets = [
  './',
  './index.html'
];

// Instalacija Service Workera i keširanje fajlova
self.addEventListener('install', e => {
  e.waitUntil(
    caches.open(CACHE_NAME).then(cache => {
      return cache.addAll(assets);
    })
  );
});

// Aktivacija i brisanje stare memorije (keša)
self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys().then(keys => {
      return Promise.all(
        keys.filter(key => key !== CACHE_NAME).map(key => caches.delete(key))
      );
    })
  );
});

// Strategija: Prvo traži u kešu, ako nema - idi na mrežu
self.addEventListener('fetch', e => {
  e.respondWith(
    caches.match(e.request).then(response => {
      return response || fetch(e.request);
    })
  );
});
