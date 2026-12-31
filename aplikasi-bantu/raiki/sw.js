/* RAIKI Service Worker — V1.6.2 / update-safe */
const CACHE_PREFIX = 'raiki-shell-';
const CACHE_NAME = `${CACHE_PREFIX}v1.6.2-r1`;
const APP_FILES = [
  './',
  './index.html',
  './manifest.json',
  './panduan.html',
  './icon-192.png',
  './icon-512.png',
  './icon-maskable-512.png',
  './favicon.ico',
  './favicon-48.png'
];

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);
    // Halaman dan manifest wajib tersedia; ikon bersifat pelengkap.
    await cache.addAll(['./', './index.html', './manifest.json', './panduan.html']);
    await Promise.allSettled(['./icon-192.png', './icon-512.png', './icon-maskable-512.png'].map(file => cache.add(file)));
  })());
});

self.addEventListener('message', event => {
  if (event.data && event.data.type === 'SKIP_WAITING') self.skipWaiting();
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    // Hanya cache milik RAIKI yang dibersihkan. Cache aplikasi SRP lain tetap aman.
    await Promise.all(keys.filter(key => key.startsWith(CACHE_PREFIX) && key !== CACHE_NAME).map(key => caches.delete(key)));
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET') return;

  const url = new URL(request.url);
  const appUrl = new URL('./', self.registration.scope);
  // Jangan mengintervensi permintaan lintas domain atau di luar folder RAIKI.
  if (url.origin !== self.location.origin || !url.href.startsWith(appUrl.href)) return;

  event.respondWith((async () => {
    try {
      const response = await fetch(request);
      if (response && (response.ok || response.type === 'opaque')) {
        const cache = await caches.open(CACHE_NAME);
        await cache.put(request, response.clone()).catch(() => {});
      }
      return response;
    } catch (error) {
      const cached = await caches.match(request);
      if (cached) return cached;
      if (request.mode === 'navigate') {
        const fallback = await caches.match(new URL('./index.html', self.registration.scope).href);
        if (fallback) return fallback;
      }
      return new Response('RAIKI sedang offline dan halaman ini belum tersimpan. Buka kembali saat terhubung ke internet.', {
        status: 503,
        headers: {'Content-Type':'text/plain; charset=utf-8'}
      });
    }
  })());
});
