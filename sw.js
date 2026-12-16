// Cache do app para abrir rápido e funcionar com internet fraca.
const V='trilha-cdc-v22';
const ARQ=['./','index.html','manifest.webmanifest','firebase.js','firebase-config.js','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(ARQ)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
  // páginas e configuração: rede primeiro (pega atualizações); demais: cache primeiro
  const rede=e.request.mode==='navigate'||u.pathname.endsWith('.html')||u.pathname.endsWith('firebase-config.js');
  if(rede)e.respondWith(fetch(e.request,{cache:'no-cache'}).then(r=>{const c=r.clone();caches.open(V).then(x=>x.put(e.request,c));return r}).catch(()=>caches.match(e.request).then(r=>r||caches.match('index.html'))));
  else e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request).then(r2=>{const c=r2.clone();caches.open(V).then(x=>x.put(e.request,c));return r2})));
});
