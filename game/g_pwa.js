/* ===== インストール（PWA）：GitHub Pagesで開いたときだけ働く ===== */
const PWA=(()=>{const h=location.hostname,on=/^https?:$/.test(location.protocol)&&(/\.github\.io$/.test(h)||h==='localhost'||h==='127.0.0.1');
const app_=matchMedia('(display-mode: standalone)').matches||matchMedia('(display-mode: fullscreen)').matches||navigator.standalone===true;
const ios=/iPhone|iPad|iPod/.test(navigator.userAgent)||navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1;let ev=null;
if(on){const add=(t,a)=>document.head.append(Object.assign(document.createElement(t),a));
add('link',{rel:'manifest',href:'manifest.webmanifest'});add('link',{rel:'icon',type:'image/png',href:'icons/favicon-32.png'});add('link',{rel:'apple-touch-icon',href:'icons/apple-touch-icon.png'});
add('meta',{name:'apple-mobile-web-app-capable',content:'yes'});add('meta',{name:'mobile-web-app-capable',content:'yes'});add('meta',{name:'apple-mobile-web-app-title',content:'真夜中ダイス'});add('meta',{name:'apple-mobile-web-app-status-bar-style',content:'black'});
addEventListener('beforeinstallprompt',e=>{e.preventDefault();ev=e});
addEventListener('appinstalled',()=>{ev=null;toast('ホーム画面に追加した')});
if('serviceWorker'in navigator){// 新しい版の準備ができても、まれに交代が始まらないことがある。待ったままなら、もう一度うながす
navigator.serviceWorker.register('sw.js').then(r=>{let n=0;const go=()=>{if(!r.waiting)return;r.waiting.postMessage('skip');if(++n<20)setTimeout(go,1500)},w=v=>v&&v.addEventListener('statechange',()=>{if(v.state==='installed')setTimeout(go,1000)});r.addEventListener('updatefound',()=>w(r.installing));w(r.installing);go()}).catch(()=>{});
window.swTell=()=>toast('新しい版が届いた<br><span style="font-size:13px">次に開くと新しくなる</span>');if(window.swNew)addEventListener('load',()=>setTimeout(swTell,300))}
if(app_&&navigator.storage&&navigator.storage.persist)navigator.storage.persist().catch(()=>{})}
return{can:()=>on&&!app_,async ask(){if(ev){const e=ev;ev=null;e.prompt();await e.userChoice.catch(()=>{});return}
await note('追加のしかた',ios?'<ol class="help" style="font-size:14px;padding-left:1.4em"><li>画面の<b>共有ボタン</b>（四角から上向きの矢印）を押す</li><li><b>「ホーム画面に追加」</b>を選ぶ</li><li>右上の<b>「追加」</b>を押す</li></ol><span style="font-size:13px">見つからないときは、Safariでこのページを開いてください。<br>記録はアプリの方へ移りません。先に「記録の引き継ぎ」でコードを作っておいてください。</span>':'<ol class="help" style="font-size:14px;padding-left:1.4em"><li>ブラウザの<b>メニュー</b>（︙など）を開く</li><li><b>「ホーム画面に追加」</b>か<b>「アプリをインストール」</b>を選ぶ</li></ol><span style="font-size:13px">見つからないときは、Chromeでこのページを開いてください。</span>','わかった')}}})();
