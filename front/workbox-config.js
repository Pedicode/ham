module.exports = {
  globDirectory: 'web-build/', // دایرکتوری خروجی expo export -p web
  globPatterns: ['**/*.{js,css,html,json,png,jpg,jpeg,svg,woff2}'],
  swDest: 'web-build/sw.js', // محل خروجی فایل Service Worker
  clientsClaim: true,
  skipWaiting: true,
  runtimeCaching: [
    {
      // کش فایل‌های JS, CSS, تصاویر نسخه شده (hashed)
      urlPattern: /\.(?:js|css|png|jpg|jpeg|svg|woff2)$/,
      handler: 'CacheFirst',
      options: {
        cacheName: 'static-resources',
        expiration: {
          maxEntries: 100,
          maxAgeSeconds: 60 * 60 * 24 * 30 // 30 روز
        }
      }
    },
    {
      // کش درخواست API یا سایر درخواست‌ها با استراتژی NetworkFirst
      urlPattern: /^https?.*/,
      handler: 'NetworkFirst',
      options: {
        cacheName: 'http-requests',
        networkTimeoutSeconds: 10,
        expiration: {
          maxEntries: 50,
          maxAgeSeconds: 60 * 60 * 24 * 7 // 7 روز
        },
        cacheableResponse: {
          statuses: [0, 200]
        }
      }
    }
  ],
  navigateFallback: '/index.html', // این مهمه برای SPA تا روتینگ کلاینت جواب بده
  navigateFallbackDenylist: [
    // اگر روت‌هایی مثل API یا فایل‌های خاص دارید که نباید fallback شوند اینجا قرار دهید
    new RegExp('^/_'),
    new RegExp('/[^/?]+\\.[^/]+$') // درخواست‌های به فایل‌های واقعی (مثل .json, .xml, .txt)
  ]
}
