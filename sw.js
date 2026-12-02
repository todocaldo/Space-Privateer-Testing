/* Space Privateer v0.5.5: cache only this app's own files. No third-party requests. */
const PREFIX='space-privateer:'+self.registration.scope+':';
const CACHE=PREFIX+'0.5.5';
const INDEX=new URL('index.html',self.registration.scope).href;
const ASSETS=['manifest.webmanifest','icon-192.png','icon-512.png'].map(x=>new URL(x,self.registration.scope).href);
self.addEventListener('install',event=>event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll([INDEX,...ASSETS].map(url=>new Request(url,{cache:'reload'}))))));
// Let the previous worker finish its session before replacing it. No forced reload during flight.
self.addEventListener('activate',event=>event.waitUntil((async()=>{for(const key of await caches.keys())if(key.startsWith(PREFIX)&&key!==CACHE)await caches.delete(key);await self.clients.claim();})()));
self.addEventListener('fetch',event=>{
 const req=event.request;if(req.method!=='GET')return;
 const url=new URL(req.url),scope=new URL(self.registration.scope);
 if(url.origin!==scope.origin)return;
 const page=req.mode==='navigate'&&(url.pathname===scope.pathname||url.pathname===new URL(INDEX).pathname);
 if(page){event.respondWith((async()=>{const c=await caches.open(CACHE);try{const r=await fetch(req);if(r.ok){await c.put(INDEX,r.clone());return r;}}catch{}return (await c.match(INDEX))||Response.error();})());return;}
 if(ASSETS.includes(url.href))event.respondWith((async()=>{const c=await caches.open(CACHE);return (await c.match(req))||fetch(req);})());
});
