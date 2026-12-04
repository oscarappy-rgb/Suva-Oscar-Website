// Net chalu ho to hamesha nayi file, net band ho to saved copy
const CACHE = "suva-v1";

self.addEventListener("install", e => {
  self.skipWaiting();
  e.waitUntil(caches.open(CACHE).then(c => c.add("oscar.html")).catch(() => {}));

self.addEventListener("activate", e => e.waitUntil(self.clients.claim()));

self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method !== "GET" || new URL(req.url).origin !== location.origin) return;
  e.respondWith(
    fetch(req).then(res => {
      if (res.status === 200) {
        const copy = res.clone();
        e.waitUntil(caches.open(CACHE).then(c => c.put(req, copy)));
      }
      return res;
    }).catch(async () =>
      (await caches.match(req, { ignoreSearch: req.mode === "navigate" })) || Response.error()
    )
  );
});