const V = "sc-v2";
const SHELL = ["/", "/styles.css", "/app.js", "/manifest.webmanifest", "/icon-192.png"];
self.addEventListener("install", e => { e.waitUntil(caches.open(V).then(c => c.addAll(SHELL)).then(() => self.skipWaiting())) });
self.addEventListener("activate", e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== V).map(k => caches.delete(k)))).then(() => self.clients.claim())) });
// Network-first so updates always arrive; the cache is only an offline fallback.
self.addEventListener("fetch", e => {
  const u = new URL(e.request.url);
  if (e.request.method !== "GET" || u.origin !== location.origin || u.pathname.startsWith("/api/")) return;
  e.respondWith(fetch(e.request).then(r => { const c = r.clone(); caches.open(V).then(x => x.put(e.request, c)); return r })
    .catch(() => caches.match(e.request).then(r => r || caches.match("/"))));
});
self.addEventListener("notificationclick", e => {
  e.notification.close(); const tab = e.notification.data && e.notification.data.tab;
  e.waitUntil(clients.matchAll({ type: "window", includeUncontrolled: true }).then(cs => {
    if (cs[0]) { cs[0].focus(); cs[0].postMessage({ tab }); return }
    return clients.openWindow("/#/dashboard");
  }));
});
