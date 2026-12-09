const SHELL_CACHE = 'umrah-companion-shell-v2';
const RUNTIME_CACHE = 'umrah-companion-runtime-v2';

const APP_SHELL = [
  './',
  './index.html',
  './offline.html',
  './manifest.json',
  './style.css',
  './app-v2.js',
  './app.js',
  './data/locations.js',
  './data/duas.js',
  './data/guide.js',
  './assets/icon.svg',
  './assets/icon-192.svg',
  './assets/icon-512.svg',
  './assets/icon-maskable.svg',
  './assets/icon-192.png',
  './assets/icon-512.png',
  './assets/icon-maskable-192.png',
  './assets/icon-maskable-512.png',
  './assets/apple-touch-icon.png',
  './assets/fonts/fonts.css',
  './assets/fonts/amiri-00-J7aRnpd8CGxBHpUrtLMA7w.woff2',
  './assets/fonts/amiri-01-J7aRnpd8CGxBHpUgtLMA7w.woff2',
  './assets/fonts/amiri-02-J7aRnpd8CGxBHpUutLM.woff2',
  './assets/fonts/amiri-03-J7acnpd8CGxBHp2VkaY6zp5yGw.woff2',
  './assets/fonts/amiri-04-J7acnpd8CGxBHp2VkaYxzp5yGw.woff2',
  './assets/fonts/amiri-05-J7acnpd8CGxBHp2VkaY_zp4.woff2',
  './assets/fonts/dmserifdisplay-06--nFnOHM81r4j6k0gjAW3mujVU2B2G_5x0ujy.woff2',
  './assets/fonts/dmserifdisplay-07--nFnOHM81r4j6k0gjAW3mujVU2B2G_Bx0g.woff2',
  './assets/fonts/manrope-08-xn7gYHE41ni1AdIRggqxSuXd.woff2',
  './assets/fonts/manrope-09-xn7gYHE41ni1AdIRggOxSuXd.woff2',
  './assets/fonts/manrope-10-xn7gYHE41ni1AdIRggSxSuXd.woff2',
  './assets/fonts/manrope-11-xn7gYHE41ni1AdIRggixSuXd.woff2',
  './assets/fonts/manrope-12-xn7gYHE41ni1AdIRggmxSuXd.woff2',
  './assets/fonts/manrope-13-xn7gYHE41ni1AdIRggexSg.woff2',
  './assets/fonts/notonastaliqurdu-14-LhW4MUPbN-oZdNFcBy1-DJYsEoTq5pu3SvoMC9Y.woff2',
  './assets/fonts/notonastaliqurdu-15-LhW4MUPbN-oZdNFcBy1-DJYsEoTq5pu3QfoMC9Y.woff2',
  './assets/fonts/notonastaliqurdu-16-LhW4MUPbN-oZdNFcBy1-DJYsEoTq5pu3T_oM.woff2',
  './assets/vendor/leaflet/leaflet.css',
  './assets/vendor/leaflet/leaflet.js',
  './assets/vendor/leaflet/images/layers-2x.png',
  './assets/vendor/leaflet/images/layers.png',
  './assets/vendor/leaflet/images/marker-icon-2x.png',
  './assets/vendor/leaflet/images/marker-icon.png',
  './assets/vendor/leaflet/images/marker-shadow.png',
  './assets/images/welcome.jpg',
  './assets/images/hero.jpg',
  './assets/images/makkah.jpg',
  './assets/images/madinah.jpg'
];

function fetchWithTimeout(request, ms) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), ms);
  return fetch(request, { signal: controller.signal }).finally(() => clearTimeout(timer));
}

async function broadcastProgress(done, total) {
  try {
    const clients = await self.clients.matchAll({ includeUncontrolled: true });
    clients.forEach(c => c.postMessage({ type: 'PRECACHE_PROGRESS', done, total }));
  } catch (e) {}
}

async function precacheBatched(cache) {
  let done = 0;
  const total = APP_SHELL.length;
  const queue = APP_SHELL.slice();
  const workers = Array.from({ length: 6 }, async () => {
    while (queue.length) {
      const url = queue.shift();
      const mode = url.includes('/assets/') ? 'default' : 'no-cache';
      let lastErr;
      for (let attempt = 0; attempt < 2; attempt++) {
        try {
          const res = await fetchWithTimeout(new Request(url, { cache: mode }), 15000);
          if (!res || !res.ok) throw new Error('HTTP ' + (res ? res.status : 'ERR') + ' for ' + url);
          await cache.put(url, res);
          lastErr = null;
          break;
        } catch (err) {
          lastErr = err;
        }
      }
      if (lastErr) throw lastErr;
      done++;
      if (done % 6 === 0 || done === total) broadcastProgress(done, total);
    }
  });
  await Promise.all(workers);
}

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(SHELL_CACHE)
      .then(cache => precacheBatched(cache))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(key => ![SHELL_CACHE, RUNTIME_CACHE].includes(key)).map(key => caches.delete(key))))
      .then(() => self.clients.claim())
      .then(() => self.clients.matchAll({ includeUncontrolled: true }))
      .then(clients => {
        clients.forEach(client => client.postMessage({ type: 'SW_ACTIVATED', cache: SHELL_CACHE }));
      })
  );
});

self.addEventListener('message', event => {
  if (!event.data) return;
  if (event.data.type === 'SKIP_WAITING') {
    self.skipWaiting();
    return;
  }
  if (event.data.type === 'CHECK_CACHE_STATUS') {
    event.waitUntil((async () => {
      const cache = await caches.open(SHELL_CACHE);
      const missing = [];
      for (const url of APP_SHELL) {
        const hit = await cache.match(url, { ignoreSearch: true });
        if (!hit) missing.push(url);
      }
      const reply = { type: 'CACHE_STATUS', ready: missing.length === 0, total: APP_SHELL.length, cached: APP_SHELL.length - missing.length, missing };
      if (event.ports && event.ports[0]) event.ports[0].postMessage(reply);
      else if (event.source) event.source.postMessage(reply);
    })());
  }
});

self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);

  // Live map tiles and external map/guidance links are never precached.
  if (url.hostname.endsWith('tile.openstreetmap.org') || url.hostname.includes('google.')) return;
  if (url.origin !== self.location.origin) return;

  if (request.mode === 'navigate') {
    event.respondWith((async () => {
      try {
        const response = await fetchWithTimeout(request, 2500);
        if (response && response.ok) {
          const copy = response.clone();
          event.waitUntil(caches.open(SHELL_CACHE).then(cache => cache.put('./index.html', copy)));
          return response;
        }
      } catch (e) {}
      return (await caches.match('./index.html', { ignoreSearch: true })) || (await caches.match('./offline.html'));
    })());
    return;
  }

  // Bundled immutable assets (fonts, images, icons, Leaflet): cache-first for instant offline reliability.
  if (url.pathname.includes('/assets/')) {
    event.respondWith((async () => {
      const cached = await caches.match(request, { ignoreSearch: true });
      if (cached) return cached;
      try {
        const response = await fetchWithTimeout(request, 5000);
        if (response && response.ok) {
          const copy = response.clone();
          event.waitUntil(caches.open(SHELL_CACHE).then(cache => cache.put(request, copy)));
          return response;
        }
      } catch (e) {}
      return Response.error();
    })());
    return;
  }

  // App code and data files: network-first with short timeout so updates land quickly without hanging on weak links.
  event.respondWith((async () => {
    try {
      const response = await fetchWithTimeout(request, 2000);
      if (response && response.ok) {
        const copy = response.clone();
        event.waitUntil(caches.open(SHELL_CACHE).then(cache => cache.put(request, copy)));
        return response;
      }
    } catch (e) {}
    const cached = await caches.match(request, { ignoreSearch: true });
    return cached || Response.error();
  })());
});
