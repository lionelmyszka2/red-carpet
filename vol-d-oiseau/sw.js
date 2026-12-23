const V='vol-1',F=['./','index.html','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png','fonts/grandstander.woff2','fonts/figtree.woff2'];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('vol-')&&x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
// Page : réseau d'abord, copie enregistrée si la connexion manque. Autres fichiers de l'appli : copie d'abord.
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
 if(e.request.mode==='navigate')e.respondWith(Promise.race([fetch(e.request).then(r=>{if(r.ok){const c=r.clone();e.waitUntil(caches.open(V).then(k=>k.put('index.html',c)))}return r}),new Promise((_,n)=>setTimeout(n,4000))]).catch(()=>caches.match('index.html')));
 else e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request)))});
