const arquivos = [
    "/",
    "index.html",
    "style.css",
    "script.js"
];


self.addEventListener("install", function(event){

    event.waitUntil(
        caches.open("quiz-cache")
        .then(cache=>{
            return cache.addAll(arquivos);
        })
    );

});


self.addEventListener("fetch", function(event){

    event.respondWith(
        caches.match(event.request)
        .then(resposta=>{
            return resposta || fetch(event.request);
        })
    );

});