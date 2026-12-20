// Guarda la app para que funcione sin internet.
// Sube el número de versión cuando cambies index.html para que los móviles descarguen la nueva.
const CACHE = 'test-armas-v13';
const FILES = ['./', 'index.html', 'plan.ics', 'manifest.webmanifest', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/apple-touch-icon.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k.startsWith('test-armas') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
// Primero intenta internet (para tener siempre la última versión) y, si no hay, usa la copia guardada.
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(
    fetch(e.request).then(res => {
      if (res.ok || res.type === 'opaque') { const copy = res.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); }
      return res;
    }).catch(() => caches.match(e.request, {ignoreSearch: true}).then(r => r || caches.match('index.html')))
  );
});
