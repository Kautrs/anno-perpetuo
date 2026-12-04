const CACHE_NAME = "anno-perpetuo-v1";
const ASSETS = [
  "/anno-perpetuo/",
  "/anno-perpetuo/index.html",
  "/anno-perpetuo/manifest.json"
];

self.addEventListener("install", (e) => {
  e.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS))
  );
});

self.addEventListener("fetch", (e) => {
  e.respondWith(
    caches.match(e.request).then((res) => res || fetch(e.request))
  );
});
