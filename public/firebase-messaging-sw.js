self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil(clients.claim()));
self.addEventListener('push', (event) => {
    if (!event.data) return;
    try {
        const payload = event.data.json();
        const data = payload.data || {};
        const notification = payload.notification || {};
        event.waitUntil(
            self.registration.showNotification(notification.title || 'Notification', {
                body: notification.body || '',
                // Branding favicon/logo is injected by the backend into the FCM data payload.
                icon: data.icon || '/images/favicon.png',
                badge: data.icon || '/images/favicon.png',
                image: notification.image || undefined,
                data,
            })
        );
    } catch (e) {
        // silent
    }
});
self.addEventListener('notificationclick', (event) => {
    event.notification.close();
    const data = event.notification.data || {};
    const orderNumber = data.orderNumber;
    let target = '/';
    if (orderNumber) {
        const isGuest = String(orderNumber).startsWith('GST-');
        if (isGuest && data.email) {
            target = `/admin-panel/orders/${encodeURIComponent(orderNumber)}?email=${encodeURIComponent(data.email)}`;
        } else {
            target = `/admin-panel/orders/${encodeURIComponent(orderNumber)}`;
        }
    }
    event.waitUntil(clients.openWindow(target));
});
