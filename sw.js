// Keeps the app and the saved map on the phone so it opens without signal.
const CACHE = 'cordoba-10', FILES = ["./", "index.html", "leaflet.css", "leaflet.js", "places.js", "routes.js", "food.js", "themes.js", "es.js", "guide.js", "light-far1.webp", "light-near1.webp", "light-near2.webp", "light-near3.webp", "light-near4.webp", "dark-far1.webp", "dark-near1.webp", "dark-near2.webp", "dark-near3.webp", "dark-near4.webp", "manifest.json", "icon.png", "tiles/far00.webp", "tiles/far01.webp", "tiles/far10.webp", "tiles/far11.webp", "tiles/near00.webp", "tiles/near01.webp", "tiles/near02.webp", "tiles/near10.webp", "tiles/near11.webp", "tiles/near12.webp", "tiles/near20.webp", "tiles/near21.webp", "tiles/near22.webp", "tiles/near30.webp", "tiles/near31.webp", "tiles/near32.webp"];
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => Promise.allSettled(FILES.map(f => c.add(f)))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n !== CACHE && n !== 'cordoba-audio').map(n => caches.delete(n)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin || e.request.url.endsWith('.m4a')) return;
  e.respondWith(fetch(e.request).then(r => { if (r.ok) { const copy = r.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); } return r; }).catch(() => caches.match(e.request, { ignoreSearch: true })));
});
