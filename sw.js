// Offline support: the app keeps working at a gig with no signal.
// Bump VERSION whenever index.html changes so devices pick up the new copy.
const VERSION = 'gigroll-v16';
const SHELL = ['./', 'index.html', 'manifest.webmanifest', 'icon.svg', 'icon-192.png', 'icon-512.png', 'icon-maskable-512.png', 'apple-touch-icon.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(SHELL)));
  self.skipWaiting();
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== VERSION).map(k => caches.delete(k)))));
  self.clients.claim();
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  const fonts = /(^|\.)fonts\.(googleapis|gstatic)\.com$/.test(url.hostname);
  if (url.origin !== location.origin && !fonts) return;

  // Pages: network first so updates arrive, the saved copy when offline.
  // On a weak signal, open the saved copy after 3 seconds and let the download finish in the background for next time.
  if (req.mode === 'navigate') {
    const app = url.pathname === new URL(self.registration.scope).pathname || url.pathname.endsWith('/index.html');
    let saved;
    const net = fetch(req).then(res => {
      if (res.ok && app) { // only the app page itself, never an error page or a file opened on its own
        const copy = res.clone();
        saved = caches.open(VERSION).then(c => c.put('index.html', copy));
      }
      return res;
    });
    e.respondWith(new Promise(resolve => {
      let done = false;
      const use = r => { if (r && !done) { done = true; resolve(r); } };
      const slow = setTimeout(() => caches.match('index.html').then(use), 3000); // nothing saved yet: keep waiting
      net.then(r => { clearTimeout(slow); use(r); },
               () => { clearTimeout(slow); caches.match('index.html').then(r => use(r || Response.error())); });
    }));
    e.waitUntil(net.then(() => saved).catch(() => {}));
    return;
  }

  // Everything else (icons, fonts): cache first.
  e.respondWith(
    caches.match(req).then(hit => hit || fetch(req).then(res => {
      if (res.ok || res.type === 'opaque') {
        const copy = res.clone();
        caches.open(VERSION).then(c => c.put(req, copy));
      }
      return res;
    }))
  );
});
