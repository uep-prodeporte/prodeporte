// Service worker mínimo: permite instalar la app. Los datos siempre se piden en vivo (no se guardan en caché).
var CACHE = 'prodeporte-v1';
var BASE = ['./', 'index.html', 'logos.png', 'icon-192.png', 'icon-512.png', 'manifest.webmanifest'];
self.addEventListener('install', function (e) { e.waitUntil(caches.open(CACHE).then(function (c) { return c.addAll(BASE); })); self.skipWaiting(); });
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', function (e) {
  if (e.request.url.indexOf(self.location.origin) !== 0) return;          // la API de Google va directo, en vivo
  e.respondWith(fetch(e.request).catch(function () { return caches.match(e.request); }));
});
