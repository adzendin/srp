const CACHE = 'srw-shell-v1.1.8-r1';
const FILES = ['./', './index.html', './manifest.json', './panduan.html', './icon-192.png', './icon-512.png', './icon-maskable-512.png'];
const ASET = new Set(FILES.map(f => new URL(f, self.registration.scope).pathname));
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(cache =>
    Promise.allSettled(FILES.map(f => cache.add(f)))
  ).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(
    keys.filter(k => /^srw-shell-v\d+\.\d+\.\d+-r\d+$/.test(k) && k !== CACHE)
        .map(k => caches.delete(k))
  )).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  const url = new URL(e.request.url);
  if (url.origin !== self.location.origin) return;
  if (!url.pathname.startsWith(new URL(self.registration.scope).pathname)) return;
  const asetSRW = ASET.has(url.pathname);
  if (!asetSRW && e.request.mode !== 'navigate') return;
  e.respondWith(fetch(e.request).then(res => {
    if (asetSRW && res && res.ok && res.type === 'basic') {
      const copy = res.clone();
      caches.open(CACHE).then(c => c.put(e.request, copy)).catch(() => {});
    }
    return res;
  }).catch(() => caches.open(CACHE).then(cache =>
    cache.match(e.request).then(hit => hit || (e.request.mode === 'navigate' ? cache.match('./index.html') : Response.error()))
  )));
});
