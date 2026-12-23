// BharatGyanPath Service Worker notification handler
// Loaded via Workbox importScripts inside the generated service worker.

self.addEventListener('notificationclick', (event) => {
  const notification = event.notification;
  notification.close();

  const targetUrl =
    (notification.data && typeof notification.data.url === 'string' && notification.data.url) ||
    '/';

  event.waitUntil(
    self.clients
      .matchAll({ type: 'window', includeUncontrolled: true })
      .then((clientList) => {
        for (const client of clientList) {
          if (client.url.startsWith(self.location.origin) && 'focus' in client) {
            if (targetUrl !== '/' && 'navigate' in client) {
              return client.navigate(targetUrl).then(() => client.focus()).catch(() => client.focus());
            }
            return client.focus();
          }
        }
        if (self.clients.openWindow) {
          return self.clients.openWindow(targetUrl);
        }
        return undefined;
      }),
  );
});

// Ready for future Web Push (VAPID) server messages when background push backend is configured.
self.addEventListener('push', (event) => {
  let payload = {
    title: 'BharatGyanPath',
    body: 'નવું કરંટ અફેર્સ અને મહત્વપૂર્ણ અપડેટ ઉપલબ્ધ છે.',
    icon: '/pwa-192x192.png',
    badge: '/pwa-192x192.png',
    url: '/',
    tag: 'bgp-push-alert',
  };

  if (event.data) {
    try {
      const parsed = event.data.json();
      payload = {
        title: typeof parsed.title === 'string' ? parsed.title : payload.title,
        body: typeof parsed.body === 'string' ? parsed.body : payload.body,
        icon: typeof parsed.icon === 'string' ? parsed.icon : payload.icon,
        badge: typeof parsed.badge === 'string' ? parsed.badge : payload.badge,
        url: typeof parsed.url === 'string' ? parsed.url : payload.url,
        tag: typeof parsed.tag === 'string' ? parsed.tag : payload.tag,
        ...(typeof parsed.image === 'string' ? { image: parsed.image } : {}),
      };
    } catch {
      const text = event.data.text();
      if (text) payload.body = text;
    }
  }

  event.waitUntil(
    self.registration.showNotification(payload.title, {
      body: payload.body,
      icon: payload.icon,
      badge: payload.badge,
      image: payload.image,
      tag: payload.tag,
      renotify: true,
      vibrate: [200, 100, 200],
      data: { url: payload.url },
    }),
  );
});
