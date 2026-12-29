// Behält die Dateien unter fest/ auf dem Gerät (Programm, D3, Schriften, Startbild). Ihr Name enthält die Prüfsumme, sie ändern sich nie.
// Alles andere lädt der Browser wie gewohnt, neue Fassungen der Karte kommen also sofort an.
const C="ww-fest",stamm=u=>new URL(u).pathname.replace(/\.[0-9a-f]{10}\./,".");
self.addEventListener("install",()=>self.skipWaiting());
self.addEventListener("activate",e=>e.waitUntil(self.clients.claim()));
async function hol(e){const u=e.request.url;let c=null;
  try{c=await caches.open(C);const t=await c.match(u);if(t)return t}catch(x){}
  const r=await fetch(e.request);
  if(c&&r.status===200&&r.type==="basic"){const k=r.clone();e.waitUntil((async()=>{for(const q of await c.keys())if(q.url!==u&&stamm(q.url)===stamm(u))await c.delete(q);await c.put(u,k)})().catch(()=>{}))}
  return r}
self.addEventListener("fetch",e=>{const u=new URL(e.request.url);if(e.request.method==="GET"&&u.origin===self.location.origin&&/\/fest\/[^/]+\.[0-9a-f]{10}\.\w+$/.test(u.pathname))e.respondWith(hol(e))});
