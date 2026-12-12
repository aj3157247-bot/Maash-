const V='maash-v4',F=['./','index.html','manifest.json','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!=V).map(x=>caches.delete(x)))).then(()=>clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!='GET')return;
const put=x=>{if(x&&(x.ok||x.type=='opaque')){const c=x.clone();caches.open(V).then(h=>h.put(r,c))}return x};
if(r.mode=='navigate'||/\.(html|json|js)$/.test(new URL(r.url).pathname)){e.respondWith(fetch(r,{cache:'no-store'}).then(put).catch(()=>caches.match(r).then(h=>h||caches.match('index.html'))));return}
e.respondWith(caches.match(r).then(h=>h||fetch(r).then(put)))});
