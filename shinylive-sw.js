/* The earlier version of this app installed a service worker with this name in its visitors' browsers.
   This file takes its place, clears what it stored and removes itself. Keep it. */
self.addEventListener("install",()=>self.skipWaiting());
self.addEventListener("activate",e=>e.waitUntil((async()=>{
  for(const k of await caches.keys())if(k.includes("shinylive"))await caches.delete(k);
  await self.registration.unregister();
  for(const c of await self.clients.matchAll({type:"window"}))c.navigate(c.url);
})()));
