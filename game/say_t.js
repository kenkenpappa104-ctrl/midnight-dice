// 会話の試験：台詞を進める間、毎コマの表示を記録し、消えたり透けたりしないか確かめる
const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const g=await b.newPage({viewport:{width:390,height:844}});g.on('pageerror',e=>console.log('ERR',e.message));await g.goto('file://'+__dirname+'/../midnight-dice.html');
const ok=(n,v,x='')=>console.log(v?'OK':'NG',n,x);
const R=await g.evaluate(async()=>{const nap=m=>new Promise(r=>setTimeout(r,m)),out={};S.intro=1;for(const t of TRO)S.tro[t[0]]=1;S.own[0].lv=28;S.talk[0]=1;
for(const [k,f] of [['夜話',()=>ACT.talk('0:1')],['ダイス卿の会話',()=>say(-1,['一つ目','二つ目','三つ目'])]]){ACT.noct(0);const p=f();await nap(400);const seen=new Set();let bad=0,n=0,run=1;const pic=$('.who',modal).firstElementChild;let same=1;
(async()=>{while(run){await new Promise(requestAnimationFrame);const o=$('.ov',modal);n++;if(!modal.classList.contains('on')||!o||+getComputedStyle(o).opacity<1)bad++;else{seen.add($('.box',modal).textContent);if($('.who',modal).firstElementChild!==pic)same=0}}})();
await nap(80);for(let i=0;i<2;i++){$('.ov',modal).click();await nap(350)}run=0;await nap(30);out[k]={コマ数:n,透けたコマ:bad,台詞:seen.size,絵を作り直さない:same};$('.ov',modal).click();await nap(400);if($('.btn',modal))$('.btn',modal).click();await p;out[k].閉じた=!modal.classList.contains('on')}
// 会話の途中で問題が起きて別の画面になっても、ボタンで閉じられる
say(-1,['あ','い']);await nap(50);const q=note('題','文');await nap(50);$('.btn',modal).click();await q;out.途中割り込み={閉じた:!modal.classList.contains('on')};return out});
for(const k in R){const r=R[k];ok(k,r.閉じた&&(r.コマ数==null||!r.透けたコマ&&r.台詞===3&&r.絵を作り直さない),JSON.stringify(r))}await b.close()})()
