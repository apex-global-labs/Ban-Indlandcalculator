const CACHE_NAME = "ban-ind-land-shell-v7";
const BASE = new URL("./", self.registration.scope);
const SHELL = [
  "", "index.html", "en/index.html", "hi/index.html", "offline.html",
  "about.html", "contact.html", "privacy.html", "disclaimer.html",
  "styles.css", "pages.css", "pages.js", "robots.txt",
  "src/app.js", "src/calculations.js", "src/geo-tools.js", "src/geo.js", "src/geolocation.js", "src/workspace-loader.js", "src/workspace.js", "src/hindi-content.js", "src/pwa.js",
  "manifest.webmanifest", "icons/icon.svg",
  "calculators/area-converter.html", "calculators/rectangle-area.html",
  "calculators/triangle-area.html", "calculators/quadrilateral-area.html",
  "calculators/ownership-share.html", "calculators/polygon-area.html",
  "calculators/plot-perimeter.html", "calculators/rect-perimeter.html",
  "calculators/plot-price-comparison.html", "calculators/map-scale.html",
  "calculators/circle-area.html", "calculators/trapezoid-area.html", "calculators/multi-plot-area.html",
  "en/calculators/area-converter.html", "en/calculators/rectangle-area.html",
  "en/calculators/triangle-area.html", "en/calculators/quadrilateral-area.html",
  "en/calculators/ownership-share.html", "en/calculators/polygon-area.html",
  "en/calculators/plot-perimeter.html", "en/calculators/rect-perimeter.html",
  "en/calculators/plot-price-comparison.html", "en/calculators/map-scale.html",
  "en/calculators/circle-area.html", "en/calculators/trapezoid-area.html", "en/calculators/multi-plot-area.html",
  "hi/",
  "hi/calculators/area-converter.html",
  "hi/calculators/rectangle-area.html",
  "hi/calculators/triangle-area.html",
  "hi/calculators/quadrilateral-area.html",
  "hi/calculators/ownership-share.html",
  "hi/calculators/polygon-area.html",
  "hi/calculators/plot-perimeter.html",
  "hi/calculators/rect-perimeter.html",
  "hi/calculators/plot-price-comparison.html",
  "hi/calculators/map-scale.html",
  "hi/calculators/circle-area.html",
  "hi/calculators/trapezoid-area.html",
  "hi/calculators/multi-plot-area.html"
];

self.addEventListener("install", event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);
    await cache.addAll(SHELL.map(path => new URL(path, BASE).href));
  })());
});

self.addEventListener("message", event => {
  if (event.data?.type === "SKIP_WAITING") self.skipWaiting();
});

self.addEventListener("activate", event => {
  event.waitUntil((async () => {
    const names = await caches.keys();
    await Promise.all(names.filter(name => name.startsWith("ban-ind-land-shell-") && name !== CACHE_NAME).map(name => caches.delete(name)));
    await self.clients.claim();
  })());
});

self.addEventListener("fetch", event => {
  const request = event.request;
  if (request.method !== "GET") return;
  const url = new URL(request.url);
  const basePath = new URL("./", BASE).pathname;
  if (url.origin !== self.location.origin || !url.pathname.startsWith(basePath)) return;

  event.respondWith((async () => {
    const cache = await caches.open(CACHE_NAME);
    // Always revalidate same-origin documents and assets while online. The previous
    // cache-first branch kept old CSS/JS indefinitely after a hard refresh, causing
    // the new branding to appear briefly and then revert on the next navigation.
    try {
      const response = await fetch(request, { cache: "no-cache" });
      if (response.ok && response.type === "basic") {
        await cache.put(request, response.clone());
      }
      return response;
    } catch {
      const cached = await cache.match(request);
      if (cached) return cached;
      if (request.mode === "navigate") {
        return await cache.match(new URL("offline.html", BASE).href) ||
          await cache.match(new URL("index.html", BASE).href);
      }
      return new Response("Offline resource unavailable.", { status: 503, headers: { "content-type": "text/plain; charset=utf-8" } });
    }
  })());
});
