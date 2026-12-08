// Offline-Cache. Bei jedem Update VERSION erhöhen.
const VERSION = 'autohaendler-0.29.45';
const FILES = ['./', './index.html', './bilder.js', './manifest.webmanifest', './icons/favicon.svg', './icons/logo.svg', './icons/icon-192.png', './icons/icon-512.png', './icons/icon-maskable-512.png', './icons/apple-touch-icon.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(VERSION).then(c => c.addAll(FILES)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x !== VERSION).map(x => caches.delete(x)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  const url = new URL(e.request.url);
  if (url.origin !== location.origin) return; // Google Fonts usw. direkt laden
  // Fotos, Masken, Felgen, Icons: zuerst aus dem Cache (sofort da), sonst laden und merken
  if (/\/(autos|felgen|icons)\//.test(url.pathname)) {
    e.respondWith(caches.open(VERSION).then(c => c.match(e.request).then(hit => hit || fetch(e.request).then(r => { if (r.ok) c.put(e.request, r.clone()); return r; }))));
    return;
  }
  // Erst Netz (damit Updates sofort ankommen), sonst Cache
  e.respondWith(fetch(e.request).then(r => { const c = r.clone(); caches.open(VERSION).then(x => x.put(e.request, c)); return r; }).catch(() => caches.match(e.request).then(r => r || caches.match('./index.html'))));
});
