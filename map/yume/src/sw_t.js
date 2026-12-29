// 自動生成（map/yume/src/build.js）。ページは新しいものを先に見に行き、電波がないときだけ控えを使う
const V='yumemon-__V__',ART='yumemon-art',FONT='yumemon-font',F=['./','manifest.webmanifest','art/icon.png','art/icon-512.png'],A=__A__;
const art=async()=>{const c=await caches.open(ART);for(const u of A){const q=new URL(u,registration.scope).href;if(!await c.match(q)){const s=await fetch(q);if(s.ok)await c.put(q,s)}}const k=new Set(A.map(u=>new URL(u,registration.scope).href));for(const r of await c.keys())if(!k.has(r.url))await c.delete(r)};
self.addEventListener('install',e=>e.waitUntil((async()=>{const c=await caches.open(V);await c.addAll(F.map(u=>new Request(u,{cache:'no-cache'})));self.skipWaiting()})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const n of await caches.keys())if(n.startsWith('yumemon-')&&![V,ART,FONT].includes(n))await caches.delete(n)})()));
self.addEventListener('message',e=>{if(e.data==='art')e.waitUntil(art().catch(()=>{}))});
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET')return;
 if(/^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname)||u.origin===location.origin&&/\/art\/[^/]+\.webp$/.test(u.pathname)&&u.search){e.respondWith(caches.open(u.origin===location.origin?ART:FONT).then(c=>c.match(r).then(m=>m||fetch(r).then(s=>{if(s.ok||s.type==='opaque')c.put(r,s.clone()).catch(()=>{});return s}))));return}
 if(u.origin!==location.origin)return;
 e.respondWith((async()=>{const c=await caches.open(V),nav=r.mode==='navigate',k=nav?new URL('./',registration.scope).href:r;try{const s=await Promise.race([fetch(r),new Promise((_,j)=>setTimeout(j,6000,Error('slow')))]);if(s.ok)c.put(k,s.clone()).catch(()=>{});return s}catch(x){return await c.match(k,{ignoreSearch:true})||fetch(r)}})())});
