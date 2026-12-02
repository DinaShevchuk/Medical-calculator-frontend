/* Dosage Drugs: offline Service Worker. */
const CACHE_NAME = 'dosage-drugs-shell-v2'
const BASE_URL = new URL('./', self.location.href)
const APP_URL = BASE_URL.toString()

self.addEventListener('install', (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME)
    await cache.addAll([APP_URL, new URL('manifest.webmanifest', BASE_URL).toString(), new URL('pwa-icon.svg', BASE_URL).toString(), new URL('pwa-icon-180.png', BASE_URL).toString(), new URL('pwa-icon-192.png', BASE_URL).toString(), new URL('pwa-icon-512.png', BASE_URL).toString()])
    const html = await cache.match(APP_URL)
    if (html) {
      const source = await html.text()
      const assetPaths = [...source.matchAll(/(?:src|href)=\"([^\"]+\.(?:js|css))\"/g)].map((match) => match[1])
      await cache.addAll(assetPaths)
    }
    await self.skipWaiting()
  })())
})

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    const keys = await caches.keys()
    await Promise.all(keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key)))
    await self.clients.claim()
  })())
})

self.addEventListener('fetch', (event) => {
  const request = event.request
  const url = new URL(request.url)
  if (request.method !== 'GET' || request.headers.has('range') || url.origin !== self.location.origin || url.pathname.includes('/api') || url.pathname.includes('/minio')) return

  if (request.mode === 'navigate') {
    event.respondWith(
      fetch(request).then((response) => {
        if (response.ok) caches.open(CACHE_NAME).then((cache) => cache.put(APP_URL, response.clone()))
        return response
      }).catch(async () => (await caches.match(APP_URL)) || Response.error()),
    )
    return
  }

  event.respondWith(
    caches.match(request).then((cached) => {
      if (cached) return cached
      return fetch(request).then((response) => {
        if (response.ok) caches.open(CACHE_NAME).then((cache) => cache.put(request, response.clone()))
        return response
      })
    }),
  )
})
