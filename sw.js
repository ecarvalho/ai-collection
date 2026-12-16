/* Service worker da página da coleção.
   Escopo é a raiz, mas ele SÓ responde pela própria página —
   os apps nas subpastas têm service workers próprios e passam direto. */
const CACHE = "colecao-creme-cafe-v1";
const ASSETS = ["./", "./index.html", "./tema.css", "./manifest.webmanifest", "./icon-192.png", "./icon-512.png"];
self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(ASSETS)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith("colecao-creme-cafe-") && k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});
self.addEventListener("fetch", (e) => {
  if (e.request.method !== "GET") return;
  const url = new URL(e.request.url);
  const scope = new URL(self.registration.scope);
  const rel = url.pathname.slice(scope.pathname.length);
  const own = url.origin === scope.origin &&
    (rel === "" || rel === "index.html" || rel === "tema.css" ||
     rel === "manifest.webmanifest" || rel === "icon-192.png" || rel === "icon-512.png");
  if (!own) return; // apps das subpastas: nem toca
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
