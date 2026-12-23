const VERSION = 'icp-v2.10.0';
const ASSETS = ['./', 'index.html', 'styles.css', 'app.js', 'data.js', 'data2.js', 'data3.js', 'data4.js', 'data5.js', 'data6.js','data7.js','data8.js','data9.js', 'data10.js', 'live.js', 'manifest.webmanifest',
  'icons/icon.svg', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/icon-maskable-512.png'];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(ASSETS)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  e.respondWith(
    caches.match(req, {ignoreSearch: true}).then(hit => {
      const net = fetch(req).then(res => {
        if (res && res.ok) { const copy = res.clone(); return caches.open(VERSION).then(c => c.put(req, copy)).then(() => res); }
        return res;
      }).catch(() => hit || caches.match('index.html'));
      e.waitUntil(net.catch(() => {}));
      return hit || net;
    })
  );
});
