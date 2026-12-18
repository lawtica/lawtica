/* Lawtica PWA service worker — offline core, fresh when online */
const CACHE = 'lawtica-pwa-v37';
const CORE = [
  './',
  './index.html',
  './css/style.css',
  './js/articles.js',
  './js/game.js',
  './js/features.js',
  './js/help.js',
  './js/forms.js',
  './js/risk.js',
  './js/planner.js',
  './js/calculators.js',
  './assets/logo.jpg',
  './assets/logo-rounded.png',
  './assets/apple-touch-icon.png',
  './assets/icon-192.png',
  './assets/icon-512.png',
  './assets/fonts/Vazirmatn.woff2',
  './manifest.webmanifest'
];

self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(CACHE)
      .then((c) => Promise.allSettled(CORE.map((u) => c.add(u))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);

  /* Cross-origin (legal reference API, stats, prices): network only, never cached here */
  if (url.origin !== self.location.origin) return;

  /* Never cache the APK download or version check */
  if (url.pathname.endsWith('.apk') || url.pathname.endsWith('version.json')) return;

  /* Page navigations: network first so updates arrive, cache fallback offline */
  if (req.mode === 'navigate') {
    e.respondWith(
      fetch(req)
        .then((res) => {
          const copy = res.clone();
          caches.open(CACHE).then((c) => c.put('./index.html', copy));
          return res;
        })
        .catch(() => caches.match('./index.html', { ignoreSearch: true }))
    );
    return;
  }

  /* Static assets: stale-while-revalidate */
  e.respondWith(
    caches.match(req, { ignoreSearch: true }).then((cached) => {
      const network = fetch(req)
        .then((res) => {
          if (res && res.ok) {
            const copy = res.clone();
            caches.open(CACHE).then((c) => c.put(req, copy));
          }
          return res;
        })
        .catch(() => cached);
      return cached || network;
    })
  );
});
