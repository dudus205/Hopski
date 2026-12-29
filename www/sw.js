// Gra działa bez internetu. Przy połączeniu zawsze bierze najnowszą wersję, bez sieci otwiera zapisaną.
const CACHE = 'hopski-2';
const FILES = ['./', 'manifest.webmanifest', 'ikony/192.png', 'ikony/512.png', 'ikony/apple-180.png',
  ...['barlow-latin-400', 'barlow-latin-600', 'barlow-latin-ext-400', 'barlow-latin-ext-600', 'barlow-condensed-latin-700', 'barlow-condensed-latin-ext-700'].map(f => `fonts/${f}-normal.woff2`)];

self.addEventListener('install', e => e.waitUntil(
  caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting())));

self.addEventListener('activate', e => e.waitUntil(
  caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('hopski-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())));

self.addEventListener('fetch', e => {
  const r = e.request, u = new URL(r.url);
  if (r.method !== 'GET' || u.origin !== location.origin) return;
  const root = new URL('./', location).pathname, page = u.pathname === root || u.pathname === root + 'index.html', key = page ? './' : r;
  const saved = () => caches.match(key, { ignoreSearch: true });
  const fresh = () => fetch(r).then(x => {
    if (x.ok && !x.redirected) { const y = x.clone(); e.waitUntil(caches.open(CACHE).then(c => c.put(key, y))); }
    return x;
  });
  if (/\.(woff2|png|jpg)$/.test(u.pathname)) { e.respondWith(saved().then(x => x || fresh())); return; }
  // strona: najpierw sieć, ale przy słabym zasięgu nie każ czekać dłużej niż 3 s
  const net = fresh(); net.catch(() => {});
  e.waitUntil(net.catch(() => {}));
  e.respondWith((async () => {
    const wait = new Promise(ok => setTimeout(ok, 3000, null));
    const x = await Promise.race([net.catch(() => null), wait]);
    return x || await saved() || net;
  })());
});
