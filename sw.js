const CACHE_NAME = "mystyle-ai-v4";

const FILES_TO_CACHE = [
  "./",
  "./index.html",
  "./wardrobe.html",
  "./outfit.html",
  "./model.html",
  "./saved.html",
  "./body-profile.html",
  "./ai-tryon.html",

  "./css/style.css",
  "./css/wardrobe.css",
  "./css/outfit.css",
  "./css/model.css",
  "./css/saved.css",
  "./css/body-profile.css",
  "./css/ai-tryon.css",

  "./js/storage.js",
  "./js/wardrobe.js",
  "./js/outfit-storage.js",
  "./js/outfit.js",
  "./js/model-storage.js",
  "./js/model.js",
  "./js/saved.js",
  "./js/profile-storage.js",
  "./js/body-profile.js",
  "./js/api.js",
  "./js/ai-tryon.js",
  "./js/language.js"
];

self.addEventListener("install", event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => cache.addAll(FILES_TO_CACHE))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", event => {
  event.waitUntil(
    caches.keys().then(keys =>
      Promise.all(
        keys
          .filter(key => key !== CACHE_NAME)
          .map(key => caches.delete(key))
      )
    ).then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", event => {
  if (event.request.method !== "GET") return;

  const url = new URL(event.request.url);

  if (url.origin !== self.location.origin) return;

  event.respondWith(
    caches.match(event.request).then(cachedResponse => {
      if (cachedResponse) return cachedResponse;

      return fetch(event.request);
    })
  );
});
