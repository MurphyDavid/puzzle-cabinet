const version='cabinet-f074a89688efa0b6'
self.oninstall=e=>e.waitUntil(caches.open(version).then(c=>c.addAll(['./','./app.webmanifest'].map(path=>new Request(new URL(path,self.registration.scope),{cache:'reload'})))).then(()=>self.skipWaiting()))
self.onactivate=e=>e.waitUntil(self.clients.claim())
self.onfetch=e=>{
 const url=new URL(e.request.url)
 if(url.origin!==location.origin||e.request.method!=='GET')return
 e.respondWith(caches.open(version).then(async c=>await c.match(e.request.mode==='navigate'?'./':e.request)||fetch(e.request)))
}
