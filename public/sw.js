// Gene - Dec, 25, 2026: offline-ready PWA service worker caching same-origin pages, assets, and images for island travel
// Gene - Dec, 30, 2026: bump cache version for genexistravel.com launch so clients pull fresh HTML and assets
// const CACHE_NAME = 'genexis-travel-v1-20261225'
// const CACHE_NAME = 'genexis-travel-v2-20261230'
// Gene - Dec, 31, 2026: bump cache key after adding SSG route snapshots and 10 SEO island hubs
// const CACHE_NAME = 'genexis-travel-v3-20261231'
// const SHELL_URLS = ['/', '/index.html', '/site.webmanifest', '/images/logo.png']
// Gene - Dec, 31, 2026: bump cache key after fixing Node 22+ SSR OfflineBanner flash and drop /index.html 308 redirect
const CACHE_NAME = 'genexis-travel-v4-20261231'
const SHELL_URLS = ['/', '/site.webmanifest', '/images/logo.png']

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches
      .open(CACHE_NAME)
      .then((cache) => cache.addAll(SHELL_URLS))
      .then(() => self.skipWaiting())
  )
})

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
      )
      .then(() => self.clients.claim())
  )
})

self.addEventListener('fetch', (event) => {
  const req = event.request
  if (req.method !== 'GET') return

  const url = new URL(req.url)
  // Never intercept cross-origin requests (FormSubmit, Esri map tiles, Google Fonts, YouTube)
  if (url.origin !== self.location.origin) return

  // Navigation requests: network-first with cached route fallback for offline browsing
  if (req.mode === 'navigate') {
    event.respondWith(
      fetch(req)
        .then((res) => {
          if (res.ok) {
            const copy = res.clone()
            caches.open(CACHE_NAME).then((cache) => cache.put(req, copy))
          }
          return res
        })
        .catch(() => caches.match(req).then((cached) => cached || caches.match('/index.html')))
    )
    return
  }

  // Hashed Vite assets & static images: cache-first with background refresh
  if (url.pathname.startsWith('/assets/') || url.pathname.startsWith('/images/')) {
    event.respondWith(
      caches.match(req).then((cached) => {
        const networkFetch = fetch(req)
          .then((res) => {
            if (res.ok) {
              const copy = res.clone()
              caches.open(CACHE_NAME).then((cache) => cache.put(req, copy))
            }
            return res
          })
          .catch(() => cached)
        return cached || networkFetch
      })
    )
  }
})
