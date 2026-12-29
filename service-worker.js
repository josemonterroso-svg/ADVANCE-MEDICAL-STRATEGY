const CACHE_NAME = "advance-medical-visits-v2";

const APP_FILES = [
    "./",
    "./index.html",
    "./manifest.json",
    "./LOGO_192.png",
    "./LOGO_512.png"
];
// INSTALACIÓN
self.addEventListener("install", event => {
    event.waitUntil(
        caches.open(CACHE_NAME)
            .then(cache => cache.addAll(APP_FILES))
    );

    self.skipWaiting();
});

// ACTIVACIÓN
self.addEventListener("activate", event => {
    event.waitUntil(
        caches.keys().then(keys =>
            Promise.all(
                keys
                    .filter(key => key !== CACHE_NAME)
                    .map(key => caches.delete(key))
            )
        )
    );

    self.clients.claim();
});

// FUNCIONAMIENTO SIN CONEXIÓN
self.addEventListener("fetch", event => {
    if (event.request.method !== "GET") return;

    if (event.request.mode === "navigate") {
        event.respondWith(
            fetch(event.request).catch(() =>
                caches.match("./index.html")
            )
        );
        return;
    }

    event.respondWith(
        caches.match(event.request).then(
            cached => cached || fetch(event.request)
        )
    );
});