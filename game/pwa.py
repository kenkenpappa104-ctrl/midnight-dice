# ../manifest.webmanifest と ../sw.js を作る。中身が変わると版の番号も変わり、遊ぶ人に新しい版が届く
import json,hashlib,glob,os
os.chdir('..')
# sw.js の中身。絵（art/）は別の控えに入れ、中身が変わった絵だけを取りなおす
SRC='''// 自動生成（game/pwa.py）。電波がなくても遊べるように、ゲームを端末に控えておく
const V='mdice-%s',FONT='mdice-font',ART='mdice-art',F=%s,A=%s;
const art=async()=>{const c=await caches.open(ART),h=new Set((await c.keys()).map(r=>r.url)),q=A.map(u=>new URL(u,registration.scope).href).filter(u=>!h.has(u));
 await Promise.all(Array.from({length:6},async()=>{while(q.length){const u=q.shift(),s=await fetch(u);if(!s.ok)throw new Error(u);await c.put(u,s)}}))};
// 前の版がある人には、絵までそろえてから新しい版に替える。初めての人は、遊びながら絵を控える
self.addEventListener('install',e=>e.waitUntil((async()=>{const old=(await caches.keys()).some(n=>n.startsWith('mdice-')&&n!==V&&n!==FONT);const c=await caches.open(V);await c.addAll(['./',...F].map(u=>new Request(u,{cache:'no-cache'})));if(old)await art();self.skipWaiting()})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const n of await caches.keys())if(n.startsWith('mdice-')&&n!==V&&n!==FONT&&n!==ART)await caches.delete(n);
 const c=await caches.open(ART),k=new Set(A.map(u=>new URL(u,registration.scope).href));for(const r of await c.keys())if(!k.has(r.url))await c.delete(r);await self.clients.claim()})()));
self.addEventListener('message',e=>{if(e.data==='skip')self.skipWaiting();if(e.data==='art')e.waitUntil(art().catch(()=>{}))});
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET')return;
 if(u.origin===location.origin){if(/\\/art\\/[^/]+$/.test(u.pathname)){e.respondWith(caches.open(ART).then(c=>c.match(r).then(m=>m||fetch(r).then(s=>{if(s.ok&&s.status===200)c.put(r,s.clone()).catch(()=>{});return s}))));return}
  e.respondWith(caches.open(V).then(c=>c.match(r,{ignoreSearch:true})).then(m=>m||fetch(r)));return}
 if(/^fonts\\.(googleapis|gstatic)\\.com$/.test(u.hostname))e.respondWith(caches.open(FONT).then(c=>c.match(r).then(m=>m||fetch(r).then(s=>{if(s.ok||s.type==='opaque')c.put(r,s.clone()).catch(()=>{});return s}))))});
'''
ic=[{'src':f'icons/{k}-{n}.png','sizes':f'{n}x{n}','type':'image/png','purpose':p} for k,p in(('icon','any'),('maskable','maskable')) for n in(192,512)]
json.dump({'id':'./','name':'真夜中ダイス','short_name':'真夜中ダイス','description':'賽を振れ、夜を盗め。すごろく、キャラ集め、カードバトルのゲーム。','lang':'ja','start_url':'midnight-dice.html','scope':'./','display':'standalone','orientation':'any','background_color':'#0d0b10','theme_color':'#0d0b10','categories':['games'],'icons':ic},open('manifest.webmanifest','w'),ensure_ascii=False,indent=1)
F=['midnight-dice.html','manifest.webmanifest','index.html']+sorted(glob.glob('icons/*.png'))
A=[f'{p}?v='+hashlib.sha256(open(p,'rb').read()).hexdigest()[:8] for p in sorted(glob.glob('art/*.webp'))]
v=hashlib.sha256(b''.join(open(f,'rb').read() for f in F)+SRC.encode()).hexdigest()[:12]
open('sw.js','w').write(SRC%(v,json.dumps(F),json.dumps(A)))
print('版',v,'絵',len(A))
