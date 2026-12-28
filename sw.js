// Keeps the app and the saved map on the phone so it opens without signal.
// The map pictures live in their own box, which an update never empties.
const CACHE = 'cordoba-13', PICS = 'cordoba-map-1', KEEP = [CACHE, PICS, 'cordoba-audio'];
const CORE = ["./", "index.html", "leaflet.css", "leaflet.js", "places.js", "routes.js", "food.js", "themes.js", "es.js", "de.js", "ru.js", "zh.js", "de.js", "ru.js", "zh.js", "de.js", "ru.js", "zh.js", "de.js", "ru.js", "zh.js", "de.js", "ru.js", "zh.js", "de.js", "ru.js", "zh.js", "de.js", "ru.js", "zh.js", "de.js", "ru.js", "zh.js", "guide.js", "manifest.json", "icon.png"];
const MAPS = ["light-far1.webp", "light-near1.webp", "light-near2.webp", "light-near3.webp", "light-near4.webp", "dark-far1.webp", "dark-near1.webp", "dark-near2.webp", "dark-near3.webp", "dark-near4.webp", "tiles/far00.webp", "tiles/far01.webp", "tiles/far10.webp", "tiles/far11.webp", "tiles/near00.webp", "tiles/near01.webp", "tiles/near02.webp", "tiles/near10.webp", "tiles/near11.webp", "tiles/near12.webp", "tiles/near20.webp", "tiles/near21.webp", "tiles/near22.webp", "tiles/near30.webp", "tiles/near31.webp", "tiles/near32.webp"];
const older = f => caches.match(f, { ignoreSearch: true });
const fill = async () => { const c = await caches.open(PICS); for (const f of MAPS) if (!await c.match(f)) try { const r = await older(f) || await fetch(f); if (r.ok) await c.put(f, r); } catch {} };
const core = async () => { const c = await caches.open(CACHE); await Promise.all(CORE.map(async f => { try { await c.add(new Request(f, { cache: 'reload' })); } catch { const r = await older(f); if (r) await c.put(f, r); } })); };
self.addEventListener('install', e => e.waitUntil(core().then(async () => { const c = await caches.open(PICS); for (const f of MAPS) { const r = await older(f); if (r && !await c.match(f)) await c.put(f, r); } }).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n.startsWith('cordoba-') && !KEEP.includes(n)).map(n => caches.delete(n)))).then(() => self.clients.claim())));
self.addEventListener('message', e => { if (e.data === 'fill') e.waitUntil(fill()); });
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url); if (e.request.method !== 'GET' || u.origin !== location.origin || u.pathname.endsWith('.m4a')) return;
  const clean = u.origin + u.pathname;
  if (u.pathname.endsWith('.webp')) return e.respondWith(caches.open(PICS).then(async c => { const had = await c.match(clean); if (had) return had; const r = await fetch(e.request); if (r.ok) e.waitUntil(c.put(clean, r.clone())); return r; }));
  // the newest version when the network answers, the saved one when it is slow or gone
  const net = fetch(e.request).then(r => { if (r.ok) { const copy = r.clone(); e.waitUntil(caches.open(CACHE).then(c => c.put(clean, copy))); } return r; });
  e.respondWith(older(clean).then(had => had ? Promise.race([net.catch(() => had), new Promise(ok => setTimeout(() => ok(had), 5000))]) : net));
});
