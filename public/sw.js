// Service Worker for Mr D PWA & Notifications
const CACHE_NAME = 'mrd-pwa-v1';

self.addEventListener('install', (event) => {
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(self.clients.claim());
});

// Push Notification handler
self.addEventListener('push', (event) => {
  const data = event.data ? event.data.json() : { title: 'Mr D Reminder', body: 'Time to check your habits today!' };
  const options = {
    body: data.body,
    icon: 'https://api.dicebear.com/7.x/shapes/svg?seed=MrD&backgroundColor=ffd5dc',
    badge: 'https://api.dicebear.com/7.x/shapes/svg?seed=MrD&backgroundColor=ffd5dc',
    vibrate: [100, 50, 100],
    data: {
      dateOfArrival: Date.now(),
      primaryKey: 1,
    },
  };
  event.waitUntil(self.registration.showNotification(data.title, options));
});

self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  event.waitUntil(
    clients.matchAll({ type: 'window' }).then((clientList) => {
      for (const client of clientList) {
        if (client.url === '/' && 'focus' in client) {
          return client.focus();
        }
      }
      if (clients.openWindow) {
        return clients.openWindow('/');
      }
    })
  );
});
