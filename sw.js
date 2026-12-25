const CACHE = "hisab-v1";
const LIBS = ["https://cdn.jsdelivr.net/npm/jspdf@2.5.2/dist/jspdf.umd.min.js", "https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.45.4/dist/umd/supabase.js"];
self.addEventListener("install", e => { self.skipWaiting(); e.waitUntil(caches.open(CACHE).then(c => c.addAll(["./", ...LIBS]))); });
self.addEventListener("activate", e => e.waitUntil(clients.claim()));
self.addEventListener("fetch", e => {
  const url = new URL(e.request.url);
  const own = url.origin === location.origin, lib = LIBS.includes(e.request.url);
  if (e.request.method !== "GET" || (!own && !lib)) return;
  const net = () => fetch(e.request).then(r => { if (r.ok || r.type === "opaque") { const copy = r.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); } return r; });
  e.respondWith(lib ? caches.match(e.request.url).then(hit => hit || net()) : net().catch(() => caches.match(e.request, { ignoreSearch: true })));
});
