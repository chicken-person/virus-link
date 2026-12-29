/* 🦠 Hop.Virus Service Worker — 只干两件事: 弹假系统通知 + 点通知回到病毒 */
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", e => e.waitUntil(self.clients.claim()));
self.addEventListener("notificationclick", e => {
  e.notification.close();
  e.waitUntil(
    self.clients.matchAll({ type: "window", includeUncontrolled: true }).then(cs => {
      for (const c of cs) {
        if (c.url.indexOf("/virus-link/") >= 0 || c.url.indexOf("localhost") >= 0) return c.focus();
      }
      return self.clients.openWindow("./");
    })
  );
});
