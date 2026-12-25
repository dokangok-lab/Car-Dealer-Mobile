// Offline-Cache. Bei jedem Update VERSION erhöhen.
// Alles, was das Spiel braucht, wird beim Installieren lokal gespeichert – danach läuft es komplett ohne Internet.
const VERSION = 'autohaendler-0.52.0';
// Bilderpakete tragen einen Fingerabdruck im Namen (schreibt mk_bilder.py). Gleicher Name = gleicher Inhalt.
const BILDER = ['./bilder-1-b20d58b4.js', './bilder-2-32d1e888.js', './bilder-3-6ba6da28.js', './bilder-4-627e19f1.js'];
// Übersetzungen, ebenfalls mit Fingerabdruck im Namen (schreibt i18n/build.py)
const SPRACHEN = ['./sprache-en-a86c6bd3.js', './sprache-tr-b4a9a52c.js', './sprache-fr-39f74587.js', './sprache-es-6079eeb9.js'];
// Straßen, Bahnlinien und Orte für die Fahrten (schreibt pack.py)
const KARTE = ['./karte-c3181a91.js'];
const FILES = ['./', './index.html', './manrope.ttf', './figtree.ttf', './f-inter.ttf', './f-nunito.ttf', './f-jbmono.ttf', './f-source.ttf', './f-montserrat.woff2', './f-gelasio.ttf', './f-dmsans.ttf', './f-anton.ttf', './f-opensans.ttf', './f-roboto.ttf', './fx-albert.woff2', './fx-dm.woff2', './fx-dmi.woff2', './fx-gelasio.woff2', './fx-gelasioi.woff2', './fx-hanken.woff2', './fx-mont.woff2', './fx-open.woff2', './fx-openi.woff2', './fx-roboto.woff2', './fx-robotoi.woff2', './fx-arch.woff2', './fx-anton.woff2', './fx-antoni.woff2', './f-archivo.woff2', './f-albert.woff2', './f-hanken.woff2', './f-outfit.woff2', './f-outfit-ext.woff2', './manifest.webmanifest', './favicon.svg', './logo.svg', './icon-192.png', './icon-512.png', './icon-maskable-512.png', './apple-touch-icon.png', './icon-180.png', './icon-1024.png', './icon-any-192.png', './icon-any-512.png'];

// Unveränderte Bilderpakete werden aus dem alten Speicher übernommen statt neu geladen.
// Jede fertige Datei bleibt liegen: Bricht das Laden ab, geht es beim nächsten Mal dort weiter.
self.addEventListener('install', e => {
  e.waitUntil((async () => {
    const c = await caches.open(VERSION);
    await c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })));
    for (const f of BILDER.concat(SPRACHEN, KARTE)) {
      if (await c.match(f)) continue;
      const r = await caches.match(f) || await fetch(f);
      if (!r.ok) throw new Error(f);
      await c.put(f, r);
    }
    await self.skipWaiting();
  })());
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x !== VERSION).map(x => caches.delete(x)))).then(() => self.clients.claim()));
});

const fromCache = req => caches.open(VERSION).then(c => c.match(req, { ignoreSearch: true }));
const store = (req, r) => { if (r && r.ok) { const c = r.clone(); caches.open(VERSION).then(x => x.put(req, c)); } return r; };

self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  const url = new URL(e.request.url);
  if (url.origin !== location.origin || url.searchParams.has('u')) return;
  const page = e.request.mode === 'navigate' || /\/(index\.html)?$/.test(url.pathname);
  if (page) {
    // Seite: kurz im Netz nach einem Update schauen (max. 2,5 s), sonst sofort die lokale Kopie
    e.respondWith(new Promise(res => {
      let done = false;
      const fallback = () => fromCache('./index.html').then(r => { if (!done && r) { done = true; res(r); } });
      const t = setTimeout(fallback, 2500);
      fetch(new Request(e.request.url, { cache: 'no-cache', credentials: 'same-origin' })).then(r => { clearTimeout(t); store('./index.html', r); if (!done) { done = true; res(r); } })
        .catch(() => { clearTimeout(t); fromCache('./index.html').then(r => { if (!done) { done = true; res(r || Response.error()); } }); });
    }));
    return;
  }
  if (/\/(bilder-\d|sprache-[a-z]{2}|karte)-[0-9a-f]+\.js$/.test(url.pathname)) {
    e.respondWith(caches.match(e.request, { ignoreSearch: true }).then(hit => hit || fetch(e.request).then(r => store(e.request, r))));
    return;
  }
  // Alles andere (Schrift, Icons): zuerst lokal, sonst laden und merken
  e.respondWith(fromCache(e.request).then(hit => hit || fetch(e.request).then(r => store(e.request, r))));
});

// Push-Benachrichtigungen (vom Cloudflare-Worker)
self.addEventListener('push', e => {
  let d = {};
  try { d = e.data ? e.data.json() : {}; } catch (x) { d = { body: e.data && e.data.text() }; }
  e.waitUntil((async () => {
    await self.registration.showNotification(d.title || 'Autohändler', { body: d.body || '', tag: d.tag || undefined, icon: './icon-192.png', badge: './icon-192.png', data: { url: './' } });
    try { if (self.navigator && self.navigator.setAppBadge) { const n = await self.registration.getNotifications(); await self.navigator.setAppBadge(n.length); } } catch (x) {}
  })());
});
self.addEventListener('notificationclick', e => {
  e.notification.close();
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(cs => {
    for (const c of cs) { if ('focus' in c) return c.focus(); }
    return self.clients.openWindow('./');
  }));
});
