// Keeps the app and its voices on the device so it works without internet.
const V='speak-chinese-2aa7a246';
const CORE=['./','index.html','manifest.webmanifest','icons/icon-192.png','icons/apple-180.png','app/index.html','app/app.js','app/cartoon.js','app/data.js','app/strokes.js','app/hanzi-writer.min.js'];
const VOICES=[0,1,2,3,4,5,6,7,8,9,10,11].map(n=>`app/audio/v${n}.js`);
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(CORE.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('speak-chinese-')&&x!=V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('message',e=>{if(e.data=='voices')e.waitUntil((async()=>{const c=await caches.open(V);for(const u of VOICES)if(!await c.match(u))await c.add(u).catch(()=>{})})())});
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!='GET'||u.origin!=location.origin||u.pathname.endsWith('.apk'))return;
 e.respondWith((async()=>{const c=await caches.open(V),hit=await c.match(e.request,{ignoreSearch:true});if(hit)return hit;const r=await fetch(e.request);if(r.ok&&u.pathname.includes('/app/'))c.put(e.request,r.clone());return r})())});
