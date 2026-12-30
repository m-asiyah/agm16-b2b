/* b2b-sales-support-redirect: keeps this one page on the device, so that the fixed link opens without internet too. */
var NAME = 'b2b-link', PAGE = self.registration.scope;
self.addEventListener('install', function (event) {
    self.skipWaiting();
    event.waitUntil(caches.open(NAME).then(function (cache) { return cache.add(new Request(PAGE, { cache: 'no-store' })); }));
});
self.addEventListener('activate', function (event) { event.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', function (event) {
    if (event.request.mode !== 'navigate' || event.request.url.split(/[?#]/)[0] !== PAGE) return;
    event.respondWith(fetch(event.request).then(function (r) {
        if (r.ok) { var copy = r.clone(); event.waitUntil(caches.open(NAME).then(function (cache) { return cache.put(PAGE, copy); })); }
        return r;
    }).catch(function () { return caches.open(NAME).then(function (cache) { return cache.match(PAGE); }).then(function (r) { return r || Response.error(); }); }));
});
