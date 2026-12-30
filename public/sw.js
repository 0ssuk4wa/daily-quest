// The service worker. It runs in the background, separate from the page,
// and sees every request the page makes.
//
// To force everyone to throw away old saved copies, change this name (v1 -> v2).
const CACHE = "daily-quest-v1";

// "install" = a new version of this file was found. skipWaiting = start using it now.
self.addEventListener("install", () => self.skipWaiting());

// "activate" = this version takes over. We delete caches left by older versions,
// then claim any pages that are already open.
self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((names) =>
        Promise.all(names.filter((n) => n !== CACHE).map((n) => caches.delete(n)))
      )
      .then(() => self.clients.claim())
  );
});

// Every request from the page comes through here
self.addEventListener("fetch", (event) => {
  const req = event.request;

  // Only GET requests, and only for OUR OWN files. Requests to other sites
  // (like api.github.com) are never touched, so they always go to the network.
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  // Files in /assets/ have a hash in their name, so a saved copy is never stale.
  // Everything else (the page itself, the manifest) goes network-first.
  const hashed = url.pathname.includes("/assets/");
  event.respondWith(hashed ? cacheFirst(req) : networkFirst(req));
});

// Saved copy if we have it, otherwise fetch it and save it for next time
async function cacheFirst(req) {
  const cache = await caches.open(CACHE);
  const hit = await cache.match(req);
  if (hit) return hit;

  const res = await fetch(req);
  if (res.ok) cache.put(req, res.clone()); // a response can only be read once, so we save a clone
  return res;
}

// Ask the server first (so updates arrive). If it's unreachable, use the saved copy.
async function networkFirst(req) {
  const cache = await caches.open(CACHE);
  try {
    const res = await fetch(req);
    if (res.ok) cache.put(req, res.clone());
    return res;
  } catch {
    // Offline: the exact request, or else the app's home page (the "shell")
    return (
      (await cache.match(req)) ??
      (await cache.match(self.registration.scope)) ??
      Response.error()
    );
  }
}