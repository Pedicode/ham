// self.addEventListener('push', function (event) {
//   const data = event.data.json()
//   event.waitUntil(
//     self.registration.showNotification(data.notification.title, {
//       body: data.notification.body,
//       icon: data.notification.icon,
//       vibrate: data.notification.vibrate,
//       data: data.notification.data
//     })
//   )
// })

self.addEventListener('push', function (event) {
  const data = event.data.json()
  const options = {
    body: data.body,
    icon: data.icon || '/icon-192x192.png',
    badge: data.badge || '/icon-192x192.png',
    data: data.data || {}
  }

  event.waitUntil(self.registration.showNotification(data.title, options))
})
