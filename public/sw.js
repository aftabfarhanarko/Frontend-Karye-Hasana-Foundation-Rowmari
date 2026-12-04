const CACHE_VERSION = "v1";
const STATIC_CACHE = `kjfr-static-${CACHE_VERSION}`;
const PAGES_CACHE = `kjfr-pages-${CACHE_VERSION}`;

const PRECACHE_URLS = [
  "/offline",
  "/images/logo.png",
  "/icons/icon-192x192.png",
  "/icons/icon-512x512.png",
];

const EXCLUDED_PATH_PREFIXES = [
  "/api",
  "/dashboard",
  "/login",
  "/account",
  "/donate/payment",
  "/donate/success",
];

const PUBLIC_NAV_ALLOWLIST = [
  "/",
  "/about",
  "/activities",
  "/advisors",
  "/beneficiary-stories",
  "/committee",
  "/contact",
  "/donors",
  "/financial-reports",
  "/gallery",
  "/notices",
  "/qard-hasana",
  "/donate",
  "/offline",
];

function isExcludedPath(pathname) {
  return EXCLUDED_PATH_PREFIXES.some(
    (prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`),
  );
}

function isPublicCacheablePage(pathname) {
  return PUBLIC_NAV_ALLOWLIST.some(
    (route) =>
      route === "/"
        ? pathname === "/"
        : pathname === route || pathname.startsWith(`${route}/`),
  );
}

function isCacheableResponse(response) {
  if (!response || !response.ok || response.type !== "basic") {
    return false;
  }
  const cacheControl = (response.headers.get("cache-control") || "").toLowerCase();
  if (cacheControl.includes("no-store") || cacheControl.includes("private")) {
    return false;
  }
  return true;
}

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches
      .open(STATIC_CACHE)
      .then((cache) => cache.addAll(PRECACHE_URLS))
      .then(() => self.skipWaiting()),
  );
});

self.addEventListener("activate", (event) => {
  const activeCaches = new Set([STATIC_CACHE, PAGES_CACHE]);
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys.map((key) => {
            if (!activeCaches.has(key)) {
              return caches.delete(key);
            }
            return Promise.resolve();
          }),
        ),
      )
      .then(() => self.clients.claim()),
  );
});

self.addEventListener("fetch", (event) => {
  const { request } = event;

  if (request.method !== "GET") {
    return;
  }

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) {
    return;
  }

  // Never intercept or cache private, authenticated, payment, or API routes
  if (isExcludedPath(url.pathname)) {
    return;
  }

  // Never intercept Next.js RSC / router prefetch payloads or authenticated headers
  if (
    request.headers.has("authorization") ||
    request.headers.has("rsc") ||
    request.headers.has("next-router-prefetch") ||
    request.headers.has("next-router-state-tree")
  ) {
    return;
  }

  // Immutable hashed Next.js static bundles and app icons -> Cache-First
  if (
    url.pathname.startsWith("/_next/static/") ||
    url.pathname.startsWith("/icons/")
  ) {
    event.respondWith(
      caches.match(request).then((cached) => {
        if (cached) {
          return cached;
        }
        return fetch(request).then((response) => {
          if (isCacheableResponse(response)) {
            const copy = response.clone();
            caches.open(STATIC_CACHE).then((cache) => cache.put(request, copy));
          }
          return response;
        });
      }),
    );
    return;
  }

  // Lightweight static assets (logo, small SVGs, fonts) -> Stale-While-Revalidate
  if (
    url.pathname === "/images/logo.png" ||
    /\.(?:svg|woff2?|ttf|ico)$/i.test(url.pathname)
  ) {
    event.respondWith(
      caches.match(request).then((cached) => {
        const networkFetch = fetch(request)
          .then((response) => {
            if (isCacheableResponse(response)) {
              const copy = response.clone();
              caches.open(STATIC_CACHE).then((cache) => cache.put(request, copy));
            }
            return response;
          })
          .catch(() => cached);

        return cached || networkFetch;
      }),
    );
    return;
  }

  // Public HTML navigation -> Network-First with offline fallback
  if (request.mode === "navigate") {
    event.respondWith(
      fetch(request)
        .then((response) => {
          if (isPublicCacheablePage(url.pathname) && isCacheableResponse(response)) {
            const copy = response.clone();
            caches.open(PAGES_CACHE).then((cache) => cache.put(request, copy));
          }
          return response;
        })
        .catch(async () => {
          const cachedPage = await caches.match(request);
          if (cachedPage) {
            return cachedPage;
          }
          const offlineFallback = await caches.match("/offline");
          return (
            offlineFallback ||
            new Response("You are offline.", {
              status: 503,
              headers: { "Content-Type": "text/plain; charset=utf-8" },
            })
          );
        }),
    );
  }
});
