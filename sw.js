const V="1.0.0",C="rccg-"+V,SHELL=["./","index.html","styles.css","app.js","data.js","config.js","manifest.webmanifest","assets/logo.png","assets/hero.jpg"];
self.addEventListener("install",e=>e.waitUntil(caches.open(C).then(c=>c.addAll(SHELL))));
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C&&x.startsWith("rccg-")).map(x=>caches.delete(x)))).then(()=>clients.claim())));
self.addEventListener("message",e=>{if(e.data==="skip")self.skipWaiting()});
// Same-origin files: serve from cache instantly, refresh in the background. Everything else (Supabase, YouTube, fonts) goes straight to the network.
self.addEventListener("fetch",e=>{const r=e.request;if(r.method!=="GET"||new URL(r.url).origin!==location.origin)return;
 e.respondWith(caches.open(C).then(async c=>{const hit=await c.match(r,{ignoreSearch:true}),net=fetch(r).then(res=>{if(res.ok)c.put(r,res.clone());return res}).catch(()=>hit);return hit||net}))});
