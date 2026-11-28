/* CCNA Ranked service worker: only handles notifications (study reminder and term of the day).
   The app is always online, so nothing is cached here. */
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", e => e.waitUntil(self.clients.claim()));

self.addEventListener("push", e => {
  let d = {};
  try { d = e.data ? e.data.json() : {}; } catch (_) { d = { body: e.data ? e.data.text() : "" }; }
  e.waitUntil(self.registration.showNotification(d.title || "CCNA Ranked", {
    body: d.body || "Time for a quick lesson.",
    icon: "icon-192.png",
    badge: "icon-192.png",
    tag: d.tag || "ccna-daily",          /* separate tags, so a term notification never replaces the study reminder */
    renotify: true,
    data: { url: d.url || "./" }
  }));
});

self.addEventListener("notificationclick", e => {
  e.notification.close();
  const url = (e.notification.data && e.notification.data.url) || "./";
  e.waitUntil(self.clients.matchAll({ type: "window", includeUncontrolled: true }).then(list => {
    for (const w of list){
      if ("navigate" in w) return w.navigate(url).then(c => (c || w).focus()).catch(() => w.focus());
      if ("focus" in w) return w.focus();
    }
    return self.clients.openWindow(url);
  }));
});
