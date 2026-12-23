// Offline support: each app release has its own cache.
importScripts('version.js');
const VERSION = 'mbse-expert-' + APP_VERSION;
const SHELL = ['./', 'index.html', 'about.html', 'styles.css', 'version.js', 'app.js', 'manifest.webmanifest', 'icons/icon.svg', 'icons/icon-192.png', 'icons/apple-touch-icon.png',
  'data/meta.json', 'data/sysml.json', 'data/v2.json', 'data/uml.json', 'data/uaf.json'];
self.addEventListener('install', e => { e.waitUntil(caches.open(VERSION).then(c => c.addAll(SHELL.map(path=>new Request(path,{cache:'reload'})))).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('mbse-expert-') && k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const probe = new URL(e.request.url);
  if (probe.origin === self.location.origin && probe.searchParams.has("app-check")) {
    if (probe.searchParams.get("app-check") === "installed") {
      e.respondWith(caches.match(new URL('version.js', self.registration.scope).href, {cacheName: VERSION}).then(result => result || Response.error()));
    }
    return;
  }

  const req = e.request; if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin === location.origin) {
    // network first for app files so updates arrive, cache as fallback offline
    e.respondWith(fetch(req).then(r => { const copy = r.clone(); caches.open(VERSION).then(c => c.put(req, copy)); return r; }).catch(() => caches.match(req, { ignoreSearch: true }).then(r => r || caches.match('index.html'))));
  } else if (/fonts\.(googleapis|gstatic)\.com$/.test(url.hostname)) {
    e.respondWith(caches.match(req).then(r => r || fetch(req).then(res => { const copy = res.clone(); caches.open(VERSION).then(c => c.put(req, copy)); return res; })));
  }
});
