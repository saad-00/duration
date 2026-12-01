importScripts("version.js");
const V = VERSION, FILES = ["./", "index.html", "style.css", "version.js", "app.js", "data.js", "manifest.json", "icons/icon-192.png"];
self.addEventListener("install", e => { e.waitUntil(caches.open(V).then(c => c.addAll(FILES))); self.skipWaiting(); });
self.addEventListener("activate", e => { e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x !== V).map(x => caches.delete(x))))); self.clients.claim(); });
// الأحدث من الشبكة أولاً، ثم النسخة المحفوظة عند انقطاع الإنترنت
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET") return;
  // تُحفظ الردود الناجحة فقط، حتى لا تحل صفحة خطأ محل النسخة السليمة
  e.respondWith(fetch(e.request).then(r => { if (r.ok) { const c = r.clone(); caches.open(V).then(x => x.put(e.request, c)); } return r; })
    .catch(() => caches.match(e.request, { ignoreSearch: true })));
});
