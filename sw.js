/* Lawtica PWA service worker — offline core, fresh when online */
const CACHE = 'lawtica-pwa-v65';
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
  './js/content2.js',
  './js/features2.js',
  './js/i18n.js',
  './assets/logo.jpg',
  './assets/logo-rounded.png',
  './assets/apple-touch-icon.png',
  './assets/icon-192.png',
  './assets/icon-512.png',
  './assets/fonts/Vazirmatn.woff2',
  './assets/telegram.svg',
  './assets/instagram.svg',
  './assets/characters/uncle-nader.jpg',
  './assets/characters/arad.jpg',
  './assets/characters/raha.jpg',
  './assets/characters/kamran.jpg',
  './assets/characters/soheil.jpg',
  './assets/characters/mahtab.jpg',
  './assets/characters/nila.jpg',
  './assets/characters/sorena.jpg',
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
          /* Only a successful home/index navigation may refresh the offline
             homepage — a 404 body or a legacy stub page must never poison it. */
          if (res && res.ok && (url.pathname.endsWith('/') || url.pathname.endsWith('/index.html'))) {
            const copy = res.clone();
            caches.open(CACHE).then((c) => c.put('./index.html', copy));
          }
          return res;
        })
        .catch(() => caches.match('./index.html', { ignoreSearch: true }))
    );
    return;
  }

  /* CSS/JS: network first (style fixes must land immediately), cache fallback */
  if (/\.(css|js)$/.test(url.pathname)) {
    e.respondWith(
      fetch(req).then((res) => {
        if (res && res.ok) { const copy = res.clone();
          caches.open(CACHE).then((c) => c.put(req, copy)); }
        return res;
      }).catch(() => caches.match(req, { ignoreSearch: true }))
    );
    return;
  }
  /* Other static assets: stale-while-revalidate */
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
