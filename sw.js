// 自動生成（game/pwa.py）。電波がなくても遊べるように、ゲームを端末に控えておく
const V='mdice-ed4f716c3281',FONT='mdice-font',F=["midnight-dice.html", "manifest.webmanifest", "index.html", "icons/apple-touch-icon.png", "icons/favicon-32.png", "icons/icon-192.png", "icons/icon-512.png", "icons/maskable-192.png", "icons/maskable-512.png"];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(['./',...F].map(u=>new Request(u,{cache:'no-cache'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('mdice-')&&n!==V&&n!==FONT).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET')return;
 if(u.origin===location.origin){e.respondWith(caches.open(V).then(c=>c.match(r,{ignoreSearch:true})).then(m=>m||fetch(r)));return}
 if(/^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname))e.respondWith(caches.open(FONT).then(c=>c.match(r).then(m=>m||fetch(r).then(s=>{if(s.ok||s.type==='opaque')c.put(r,s.clone()).catch(()=>{});return s}))))});
