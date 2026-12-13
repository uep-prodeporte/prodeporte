// Service worker mínimo: permite instalar la app. Los datos siempre se piden en vivo (no se guardan en caché).
var CACHE = 'prodeporte-v1';
var BASE = ['./', 'index.html', 'logos.png', 'icon-192.png', 'icon-512.png', 'manifest.webmanifest'];
self.addEventListener('install', function (e) { e.waitUntil(caches.open(CACHE).then(function (c) { return c.addAll(BASE); })); self.skipWaiting(); });
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', function (e) {
  if (e.request.url.indexOf(self.location.origin) !== 0) return;          // la API de Google va directo, en vivo
  e.respondWith(fetch(e.request).catch(function () { return caches.match(e.request); }));
});

// ---------- Notificaciones push ----------
var API = 'https://script.google.com/macros/s/AKfycbweAxGB6RCxsDsmPGPFUn0UdnPIjWfuDV7jbwdd3W4GTLboyeLFLBov8X61HzPS9CJF/exec';
self.addEventListener('push', function (e) {
  e.waitUntil(self.registration.pushManager.getSubscription()
    .then(function (s) { return fetch(API + '?' + new URLSearchParams({ a: 'pushMensaje', e: s.endpoint }).toString()); })
    .then(function (r) { return r.json(); })
    .catch(function () { return {}; })
    .then(function (d) {
      return self.registration.showNotification(d.titulo || 'Prodeporte II', {
        body: d.cuerpo || 'Tienes una alerta nueva. Toca para ver el tablero.', icon: 'icon-192.png'
      });
    }));
});
self.addEventListener('notificationclick', function (e) {
  e.notification.close();
  e.waitUntil(self.clients.matchAll({ type: 'window' }).then(function (l) {
    return l.length ? l[0].focus() : self.clients.openWindow('./');
  }));
});
