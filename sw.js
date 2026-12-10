const C='rudy-v1.2';const F=['./','index.html','apple-touch-icon.png','icon-192.png','icon-512.png','manifest.webmanifest'];
// Von v1.1 (ohne Update-Meldung) sofort übernehmen, ab v1.2 auf "Neu laden" warten
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))).then(()=>caches.has('rudy-v1.1')).then(old=>{if(old)return self.skipWaiting()}))});
self.addEventListener('message',e=>{if(e.data==='skip')self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))));self.clients.claim()});
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request)))});
