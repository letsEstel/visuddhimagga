// Pages: network first, so a new version shows up at once; cached copy when offline.
// Everything else (fonts, icons): cache first.
const CACHE='vism-v3';
const CORE=['./','index.html','manifest.webmanifest','manifest-dark.webmanifest','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const r=e.request;
  if(r.method!=='GET')return;
  const page=r.mode==='navigate'||/\.webmanifest$/.test(new URL(r.url).pathname);
  e.respondWith(caches.open(CACHE).then(async c=>{
    if(page){
      try{const res=await fetch(r,{cache:'no-store'});if(res.ok)c.put(r.mode==='navigate'?'index.html':r,res.clone());return res}
      catch(err){return (await c.match(r,{ignoreSearch:true}))||(await c.match('index.html'))}
    }
    const hit=await c.match(r,{ignoreSearch:true});
    if(hit)return hit;
    const res=await fetch(r);if(res&&(res.ok||res.type==='opaque'))c.put(r,res.clone());return res;
  }));
});
