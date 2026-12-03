// Chalet Ruffus — fonctionnement hors connexion.
// La page est d'abord demandée au réseau (prix toujours à jour) ; sans réseau, la dernière version gardée sert de secours.
const CACHE = "chalet-ruffus-v1";
const BASE = ["./", "index.html", "manifest.webmanifest", "qrcode.min.js", "icon-180.png", "icon-192.png", "icon-512.png",
  "cinzel-latin-500-normal.woff2", "cinzel-latin-600-normal.woff2", "montserrat-latin-300-normal.woff2", "montserrat-latin-400-normal.woff2", "montserrat-latin-500-normal.woff2", "montserrat-latin-600-normal.woff2", "montserrat-latin-700-normal.woff2", "montserrat-latin-400-italic.woff2"];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(BASE)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", e => {
  e.waitUntil(caches.keys()
    .then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin === self.location.origin) {
    e.respondWith(
      fetch(req)
        .then(res => { const copie = res.clone(); caches.open(CACHE).then(c => c.put(req, copie)); return res; })
        .catch(() => caches.match(req, { ignoreSearch: true }).then(r => r || caches.match("index.html")))
    );
  } else if (/cdn\.jsdelivr\.net|cdnjs\.cloudflare\.com/.test(url.host)) {
    e.respondWith(
      caches.match(req).then(r => r || fetch(req).then(res => { const copie = res.clone(); caches.open(CACHE).then(c => c.put(req, copie)); return res; }))
    );
  }
});
