const CACHE_NAME = "mother-dearest-v1";

const filesToCache = [
    "index.html",
    "style.css",
    "script.js",
    "manifest.json",
    "images/icon.png"
];


self.addEventListener("install", event => {

    event.waitUntil(

        caches.open(CACHE_NAME)
        .then(cache => {
            return cache.addAll(filesToCache);
        })

    );

});



self.addEventListener("fetch", event => {

    event.respondWith(

        caches.match(event.request)
        .then(response => {

            return response || fetch(event.request);

        })

    );

});