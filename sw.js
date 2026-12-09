const CACHE="motioncraft-shell-v5";
const CORE=["./","./index.html","./styles.css","./app.js","./manifest.webmanifest","./assets/favicon.svg","./engine/interpolation.js","./engine/time.js","./engine/expression.js","./engine/compositing.js","./engine/graph.js","./engine/transform.js","./engine/pixel-effects.js","./engine/render-queue.js","./engine/scene3d.js","./engine/audio-engine.js","./engine/recovery.js","./engine/composition.js"];
self.addEventListener("install",event=>event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(CORE)).then(()=>self.skipWaiting())));
self.addEventListener("activate",event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(key=>key.startsWith("motioncraft-shell-")&&key!==CACHE).map(key=>caches.delete(key)))).then(()=>self.clients.claim())));
self.addEventListener("fetch",event=>{
  if(event.request.method!=="GET")return;
  const url=new URL(event.request.url);
  if(url.origin!==self.location.origin)return;
  const isAppAsset=event.request.destination==="document"||/\\.(?:js|css|html)$/.test(url.pathname);
  if(isAppAsset){
    event.respondWith(fetch(event.request).then(response=>{
      if(response.ok){const copy=response.clone();caches.open(CACHE).then(cache=>cache.put(event.request,copy));}
      return response;
    }).catch(()=>caches.match(event.request).then(cached=>cached||caches.match("./index.html"))));
    return;
  }
  event.respondWith(caches.match(event.request).then(cached=>cached||fetch(event.request).then(response=>{
    if(response.ok){const copy=response.clone();caches.open(CACHE).then(cache=>cache.put(event.request,copy));}
    return response;
  }).catch(()=>caches.match("./index.html"))));
});
