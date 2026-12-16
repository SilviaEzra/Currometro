// Sube la versiÃ³n cada vez que cambies archivos, para que los mÃ³viles se actualicen.
const CACHE = "currometro-v31";
// Con poca cobertura, si la red tarda mÃ¡s de esto se abre la copia guardada (y se actualiza por detrÃ¡s).
const NET_WAIT = 1500;
const ASSETS = ["./", "./index.html", "./manifest.webmanifest", "./favicon.svg", "./icon-192.png", "./icon-512.png", "./icon-maskable-512.png", "./apple-touch-icon.png"];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS)));
  self.skipWaiting();
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))));
  self.clients.claim();
});
self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method !== "GET") return;
  // La app: primero la red (para recibir actualizaciones). Si no hay conexiÃ³n, o la red tarda,
  // la copia guardada; la descarga sigue y deja la versiÃ³n nueva para la prÃ³xima vez.
  if (req.mode === "navigate") {
    const net = fetch(req).then(res => {
      if (res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put("./index.html", copy)); }
      return res;
    });
    e.waitUntil(net.catch(() => {}));
    e.respondWith(caches.match("./index.html").then(cached => {
      if (!cached) return net;
      const slow = new Promise(r => setTimeout(() => r(cached), NET_WAIT));
      return Promise.race([net.catch(() => cached), slow]);
    }));
    return;
  }
  // Resto (iconos, fuentes): primero la copia guardada.
  e.respondWith(caches.match(req).then(hit => hit || fetch(req).then(res => {
    if (res.ok || res.type === "opaque") { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); }
    return res;
  })));
});
