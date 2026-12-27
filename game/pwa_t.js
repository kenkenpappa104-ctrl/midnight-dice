// PWAの試験：小さなサーバーを立て、導入の条件・電波なし・更新・ファイル版への影響を確かめる
const {chromium,devices}=require('playwright'),http=require('http'),fs=require('fs'),os=require('os'),path=require('path');
const R=path.join(__dirname,'..'),T={'.html':'text/html','.js':'text/javascript','.png':'image/png','.webmanifest':'application/manifest+json'};let patch=null;
const srv=http.createServer((q,s)=>{let f=decodeURI(q.url.split('?')[0]).replace('/midnight-dice/','');f=f||'index.html';const p=path.join(R,f);if(!fs.existsSync(p)||q.url==='/'){s.writeHead(404);return s.end()}let b=fs.readFileSync(p);if(patch&&patch[f])b=Buffer.from(patch[f](b.toString()));s.writeHead(200,{'content-type':T[path.extname(f)]||'application/octet-stream','cache-control':'max-age=600'});s.end(b)});
const ok=(n,v,x='')=>console.log(v?'OK':'NG',n,x);
srv.listen(0,'127.0.0.1',async()=>{const U=`http://127.0.0.1:${srv.address().port}/midnight-dice/`,b=await chromium.launch();try{
const c=await b.newContext({viewport:{width:360,height:640}}),g=await c.newPage();g.on('pageerror',e=>console.log('ERR',e.message));
await g.goto(U);await g.waitForURL(/midnight-dice\.html/);await g.evaluate(()=>navigator.serviceWorker.ready);await g.waitForTimeout(800);
const cdp=await c.newCDPSession(g),m=await cdp.send('Page.getAppManifest'),er=await cdp.send('Page.getInstallabilityErrors');
ok('マニフェスト',!m.errors.length&&/manifest/.test(m.url),JSON.stringify(m.errors));ok('インストールできる条件',!er.installabilityErrors.filter(e=>e.errorId!=='in-incognito').length,JSON.stringify(er.installabilityErrors));
await g.evaluate(()=>{S.intro=1;S.coin=4321;save();hub();ACT.opt()});await g.waitForTimeout(500);await g.screenshot({path:'pw1.png'});ok('設定に項目が出る',await g.evaluate(()=>/ホーム画面に追加/.test(modal.innerText)));
await g.locator('#modal .wd:has-text("ホーム画面")').click();await g.waitForTimeout(400);ok('案内が出る',await g.evaluate(()=>/メニュー|Chrome/.test(modal.innerText)));await g.locator('#modal .btn').click();
await c.setOffline(true);srv.closeAllConnections();await g.goto(U+'midnight-dice.html');await g.waitForTimeout(700);ok('電波なしで開き、記録も残る',await g.evaluate(()=>!!$('.title')&&S.coin===4321));
await g.goto(U);await g.waitForURL(/midnight-dice\.html/);ok('電波なしで入口からも開く',true);await c.setOffline(false);
patch={'midnight-dice.html':s=>s.replace('<title>','<meta name="v2"><title>'),'sw.js':s=>s.replace(/mdice-[0-9a-f]{12}/,'mdice-aaaaaaaaaaaa')};
// 知らせは1.5秒で消えるので、出たことを記録しておいて確かめる
await g.addInitScript(()=>{window.seen=[];navigator.serviceWorker.addEventListener('controllerchange',()=>seen.push('交代 '+Math.round(performance.now())));new MutationObserver(l=>{for(const m of l)for(const n of m.addedNodes)if(n.className==='toast'&&/新しい版/.test(n.textContent))seen.push('知らせ')}).observe(document,{childList:true,subtree:true})});
await g.reload();await g.waitForFunction(()=>seen.includes('知らせ'),null,{timeout:15000}).catch(async e=>{console.log('記録',await g.evaluate(async()=>JSON.stringify([seen,await caches.keys()])));throw e});ok('更新の知らせ',true);await g.reload();await g.waitForTimeout(500);
ok('次に開くと新しい版',await g.evaluate(()=>!!document.querySelector('meta[name=v2]')&&S.coin===4321));ok('古い控えは片づく',await g.evaluate(async()=>(await caches.keys()).filter(k=>k!=='mdice-font'&&k!=='mdice-art').join()==='mdice-aaaaaaaaaaaa'));
const i=await (await b.newContext(devices['iPhone SE'])).newPage();await i.goto(U+'midnight-dice.html');await i.evaluate(()=>{S.intro=1;hub();PWA.ask()});await i.waitForTimeout(500);await i.screenshot({path:'pw2.png'});ok('iPhone向けの案内',await i.evaluate(()=>/共有ボタン/.test(modal.innerText)&&!!document.querySelector('link[rel=apple-touch-icon]')));
const f=await b.newPage();await f.goto('file://'+path.join(R,'midnight-dice.html'));ok('ファイル版は今までどおり',await f.evaluate(()=>!PWA.can()&&!document.querySelector('link[rel=manifest]')));
}catch(e){console.log('NG 途中で停止',e.message.slice(0,300))}await b.close();srv.closeAllConnections();srv.close()});
