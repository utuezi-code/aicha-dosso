/*
 * Service worker de la carte de visite.
 * La carte s'ouvre même sans réseau : réseau d'abord, cache en secours.
 * Changer VERSION à chaque modification de ce fichier.
 */
const VERSION = "carte-v1";
const SHELL = ["/", "/manifest.webmanifest", "/photo.jpg", "/contact.vcf", "/icons/icon-192.png", "/icons/icon-512.png"];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches
      .open(VERSION)
      .then((cache) => cache.addAll(SHELL))
      .then(() => self.skipWaiting()),
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== VERSION).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  const url = new URL(req.url);
  if (req.method !== "GET" || url.origin !== self.location.origin) return;

  // Pages : réseau d'abord (infos toujours à jour), cache si hors ligne
  if (req.mode === "navigate") {
    event.respondWith(
      fetch(req)
        .then((res) => {
          const copie = res.clone();
          caches.open(VERSION).then((c) => c.put("/", copie));
          return res;
        })
        .catch(() => caches.match("/")),
    );
    return;
  }

  // Fichiers statiques : cache d'abord, puis réseau (et mise en cache)
  event.respondWith(
    caches.match(req).then(
      (hit) =>
        hit ||
        fetch(req).then((res) => {
          if (res.ok && /^\/(_next\/static|icons|photo)/.test(url.pathname)) {
            const copie = res.clone();
            caches.open(VERSION).then((c) => c.put(req, copie));
          }
          return res;
        }),
    ),
  );
});
