const prefix = "kanti:" + self.registration.scope + ":"
const cacheName = prefix + "VERSION_HASH"
const files = ["./", "./index.html", "./reader.js", "./index.js", "./voice.js", "./core.js",
  "./LICENSE", "./NOTICE", "./CMUDICT-LICENSE"]

self.addEventListener("install", event => {
  event.waitUntil(caches.open(cacheName).then(cache => cache.addAll(files)))
})
self.addEventListener("activate", event => {
  event.waitUntil((async () => {
    for (const name of await caches.keys()) {
      if (name.startsWith(prefix) && name !== cacheName) await caches.delete(name)
    }
    await self.clients.claim()
  })())
})
self.addEventListener("fetch", event => {
  if (event.request.method !== "GET" || !event.request.url.startsWith(self.registration.scope)) return
  event.respondWith((async () => {
    const cache = await caches.open(cacheName)
    return await cache.match(event.request, {ignoreSearch:true}) || fetch(event.request)
  })())
})
