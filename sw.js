const version='cabinet-950fc55b36b4a274'
self.oninstall=e=>e.waitUntil(caches.open(version).then(c=>c.addAll(['./','./app.webmanifest'])).then(()=>self.skipWaiting()))
self.onactivate=e=>e.waitUntil(self.clients.claim())
self.onfetch=e=>{
 const url=new URL(e.request.url)
 if(url.origin!==location.origin||e.request.method!=='GET')return
 e.respondWith(caches.open(version).then(async c=>await c.match(e.request.mode==='navigate'?'./':e.request)||fetch(e.request)))
}
