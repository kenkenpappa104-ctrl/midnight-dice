# ../manifest.webmanifest と ../sw.js を作る。中身が変わると版の番号も変わり、遊ぶ人に新しい版が届く
import json,hashlib,glob,os
os.chdir('..')
ic=[{'src':f'icons/{k}-{n}.png','sizes':f'{n}x{n}','type':'image/png','purpose':p} for k,p in(('icon','any'),('maskable','maskable')) for n in(192,512)]
json.dump({'id':'./','name':'真夜中ダイス','short_name':'真夜中ダイス','description':'賽を振れ、夜を盗め。すごろく、キャラ集め、カードバトルのゲーム。','lang':'ja','start_url':'midnight-dice.html','scope':'./','display':'standalone','orientation':'portrait','background_color':'#0d0b10','theme_color':'#0d0b10','categories':['games'],'icons':ic},open('manifest.webmanifest','w'),ensure_ascii=False,indent=1)
F=['midnight-dice.html','manifest.webmanifest','index.html']+sorted(glob.glob('icons/*.png'))
v=hashlib.sha256(b''.join(open(f,'rb').read() for f in F)).hexdigest()[:12]
open('sw.js','w').write("""// 自動生成（game/pwa.py）。電波がなくても遊べるように、ゲームを端末に控えておく
const V='mdice-%s',FONT='mdice-font',F=%s;
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(['./',...F].map(u=>new Request(u,{cache:'no-cache'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('mdice-')&&n!==V&&n!==FONT).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET')return;
 if(u.origin===location.origin){e.respondWith(caches.open(V).then(c=>c.match(r,{ignoreSearch:true})).then(m=>m||fetch(r)));return}
 if(/^fonts\\.(googleapis|gstatic)\\.com$/.test(u.hostname))e.respondWith(caches.open(FONT).then(c=>c.match(r).then(m=>m||fetch(r).then(s=>{if(s.ok||s.type==='opaque')c.put(r,s.clone()).catch(()=>{});return s}))))});
"""%(v,json.dumps(F)))
print('版',v)
