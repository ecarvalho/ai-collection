/* Service worker do pife-online — escopo: esta subpasta.
   Só apaga caches com o próprio prefixo, para não derrubar os outros apps da coleção. */
const CACHE = "pife-online-v1";
const ASSETS = [
  "./",
  "./index.html",
  "../tema.css",
  "./manifest.webmanifest",
  "./icon-192.png",
  "./icon-512.png",
  "https://unpkg.com/peerjs@1.5.4/dist/peerjs.min.js"
];
self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(ASSETS)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith("pife-online-") && k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});
self.addEventListener("fetch", (e) => {
  if (e.request.method !== "GET") return;
  const url = new URL(e.request.url);
  if (url.origin !== self.location.origin) return; // rede externa (ex.: PeerJS) passa direto
  e.respondWith(
    caches.match(e.request, { ignoreSearch: true }).then((hit) => {
      const network = fetch(e.request).then((res) => {
        if (res && res.status === 200) {
          const copy = res.clone();
          caches.open(CACHE).then((c) => c.put(e.request, copy));
        }
        return res;
      }).catch(() => hit || caches.match("./index.html"));
      return hit || network;
    })
  );
});
/* PvP usa PeerJS (broker público + WebRTC P2P): precisa de internet para conectar,
   mas nenhum servidor próprio — funciona hospedado no GitHub Pages. */
