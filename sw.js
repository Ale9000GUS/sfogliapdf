const CACHE_NAME = "sfogliapdf-cache-v6";

const APP_SHELL = [
  "./",
  "./index.html",
  "./manifest.webmanifest",
  "./icons/apple-touch-icon.png",
  "./icons/icon-192.png",
  "./icons/icon-512.png"
];

const CDN_ASSETS = [
  "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js",
  "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    (async () => {
      const cache = await caches.open(CACHE_NAME);
      await cache.addAll(APP_SHELL);
      await Promise.allSettled(
        CDN_ASSETS.map(async (url) => {
          const req = new Request(url, { mode: "cors" });
          const res = await fetch(req);
          if (res.ok) await cache.put(req, res);
        })
      );
      await self.skipWaiting();
    })()
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    (async () => {
      const keys = await caches.keys();
      await Promise.all(
        keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k))
      );
      await self.clients.claim();
    })()
  );
});

self.addEventListener("fetch", (event) => {
  const { request } = event;
  if (request.method !== "GET") return;

  const url = new URL(request.url);

  // Cache-First per asset PDF.js (core, worker, cmaps e standard_fonts) su CDN
  if (CDN_ASSETS.includes(url.href) || url.href.startsWith("https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/")) {
    event.respondWith(
      (async () => {
        const cache = await caches.open(CACHE_NAME);
        const cached = await cache.match(request, { ignoreVary: true }) || await cache.match(url.href);
        if (cached) return cached;
        const networkRes = await fetch(request);
        if (networkRes && networkRes.ok) {
          cache.put(url.href, networkRes.clone());
        }
        return networkRes;
      })()
    );
    return;
  }

  // Network-First con fallback immediato su Cache per l'App Shell same-origin
  if (url.origin === self.location.origin) {
    event.respondWith(
      (async () => {
        const cache = await caches.open(CACHE_NAME);
        try {
          const fresh = await fetch(request);
          if (fresh && fresh.ok) {
            cache.put(request, fresh.clone());
          }
          return fresh;
        } catch {
          const cached = await cache.match(request, { ignoreSearch: true })
            || (request.mode === "navigate" ? (await cache.match("./") || await cache.match("./index.html")) : null);
          if (cached) return cached;
          return new Response("Offline", { status: 503, statusText: "Service Unavailable" });
        }
      })()
    );
  }
});
