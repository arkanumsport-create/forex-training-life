const CACHE_NAME = "ftl-trading-pwa-v30";
const RELATIVE_ASSETS = [
  "./",
  "manifest.json",
  "logo.png",
  "favicon.png",
  "icons/icon-192x192.png",
  "icons/icon-512x512.png",
  "icons/apple-touch-icon.png",
  "icons/bull-head.png"
];

self.addEventListener("install", (event) => {
  const scopeUrl = self.registration ? self.registration.scope : self.location.origin + "/";
  const assets = RELATIVE_ASSETS.map((path) => new URL(path, scopeUrl).toString());
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(assets);
    })
  );
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys.map((key) => {
          if (key !== CACHE_NAME) {
            return caches.delete(key);
          }
        })
      )
    )
  );
  self.clients.claim();
});

self.addEventListener("fetch", (event) => {
  const { request } = event;
  if (request.method !== "GET") return;

  const url = new URL(request.url);

  // Внешние домены (TradingView, GitHub Raw, YouTube, rss2json, biquote.io) никогда не перехватываем
  if (url.origin !== self.location.origin) return;

  // Для API YouTube всегда используем Network-First
  if (url.pathname.endsWith("/api/youtube")) {
    event.respondWith(
      fetch(request)
        .then((response) => {
          const clone = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(request, clone));
          return response;
        })
        .catch(() => caches.match(request))
    );
    return;
  }

  // Для HTML-навигации используем Network-First, чтобы всегда отдавать свежую версию сайта/PWA
  if (request.mode === "navigate" || request.destination === "document") {
    event.respondWith(
      fetch(request)
        .then((networkResponse) => {
          if (networkResponse && networkResponse.status === 200) {
            const clone = networkResponse.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(request, clone));
          }
          return networkResponse;
        })
        .catch(() => caches.match(request).then((res) => res || caches.match("./")))
    );
    return;
  }

  // Для статики и страниц: Stale-While-Revalidate
  event.respondWith(
    caches.match(request).then((cachedResponse) => {
      const fetchPromise = fetch(request)
        .then((networkResponse) => {
          if (
            networkResponse &&
            networkResponse.status === 200 &&
            networkResponse.type === "basic"
          ) {
            const clone = networkResponse.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(request, clone));
          }
          return networkResponse;
        })
        .catch(() => cachedResponse);

      return cachedResponse || fetchPromise;
    })
  );
});
