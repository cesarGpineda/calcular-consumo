const CACHE = "tela-app-v2";

const archivos = [
  "./",
  "./index.html",
  "./manifest.json"
];

self.addEventListener("install", e => {

  e.waitUntil(

    caches.open(CACHE).then(cache => {
      return cache.addAll(archivos);
    })

  );

});

self.addEventListener("fetch", e => {

  e.respondWith(

    caches.match(e.request).then(res => {
      return res || fetch(e.request);
    })

  );

});
