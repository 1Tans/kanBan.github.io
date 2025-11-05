const cacheName = 'Homework';
const filesToCache = [
  './',
  './index.html',
  './manifest.json',
  './Book.png'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(cacheName).then(cache => cache.addAll(filesToCache))
  );
});

// Activate service worker
self.addEventListener('activate', event => {
  event.waitUntil(self.clients.claim());
});

// Fetch requests
self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request).then(response => response || fetch(event.request))
  );
});

