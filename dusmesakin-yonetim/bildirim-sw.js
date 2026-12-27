// Panel kapalıyken gelen sipariş bildirimini gösterir. Sayfaları önbelleğe almaz.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (o) => o.waitUntil(self.clients.claim()));
self.addEventListener('push', (o) => {
  let v = {};
  try { v = o.data.json().data ?? {}; } catch { /* boş mesaj */ }
  o.waitUntil(self.registration.showNotification(v.baslik || 'AKK Panel', {
    body: v.metin || 'Panelde yeni bir şey var.', icon: 'ikon-192.png', badge: 'ikon-rozet.png', tag: v.etiket || 'akk', renotify: true, vibrate: [200, 100, 200], data: { sayfa: v.sayfa || 'genel' },
  }));
});
self.addEventListener('notificationclick', (o) => {
  o.notification.close();
  const adres = `${self.registration.scope}#${o.notification.data?.sayfa ?? 'genel'}`;
  o.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(async (l) => {
    const acik = l.find((c) => c.url.startsWith(self.registration.scope));
    if (!acik) return self.clients.openWindow(adres);
    await acik.focus();
    acik.postMessage({ sayfa: o.notification.data?.sayfa });
  }));
});
