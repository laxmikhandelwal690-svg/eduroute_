/* School-only offline shell. Never cache APIs, college routes or user data. */
const CACHE = "eduroute-school-shell-v1";
self.addEventListener("install", (event) =>
  event.waitUntil(
    (async () => {
      const response = await fetch("/school/", { cache: "reload" });
      if (!response.ok) throw new Error("School shell unavailable");
      const text = await response.text();
      // The production build inlines scripts/styles. Do not save an incomplete Vite dev shell.
      if (text.includes("/@vite/client"))
        throw new Error("Offline support requires a production build");
      const cache = await caches.open(CACHE);
      await cache.put(
        "/school/",
        new Response(text, { headers: { "Content-Type": "text/html" } }),
      );
      await self.skipWaiting();
    })(),
  ),
);
self.addEventListener("activate", (event) =>
  event.waitUntil(
    (async () => {
      for (const key of await caches.keys()) {
        if (key.startsWith("eduroute-school-shell-") && key !== CACHE)
          await caches.delete(key);
      }
      await self.clients.claim();
    })(),
  ),
);
self.addEventListener("fetch", (event) => {
  const url = new URL(event.request.url);
  if (
    event.request.method !== "GET" ||
    event.request.mode !== "navigate" ||
    url.origin !== self.location.origin ||
    !(url.pathname === "/school" || url.pathname.startsWith("/school/"))
  )
    return;
  event.respondWith(
    (async () => {
      try {
        const response = await fetch(event.request);
        if (response.ok) {
          // Refresh the public inlined shell on online navigation so future offline
          // launches receive content updates. No progress or API responses are stored.
          const cache = await caches.open(CACHE);
          await cache.put("/school/", response.clone());
          return response;
        }
        throw Error("Unavailable");
      } catch {
        return (
          (await caches.match("/school/")) ||
          new Response(
            "School is not saved offline yet. Reconnect to save it.",
            { status: 503 },
          )
        );
      }
    })(),
  );
});
