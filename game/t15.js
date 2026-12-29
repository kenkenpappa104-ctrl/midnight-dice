const {chromium,devices}=require('playwright');(async()=>{const b=await chromium.launch();const c=await b.newContext({...devices['Pixel 7']});const g=await c.newPage();g.on('pageerror',e=>console.log('ERR',e.message));
await g.goto('file://'+__dirname+'/../midnight-dice.html');await g.waitForTimeout(500);const ok=(n,v,x='')=>console.log(v?'OK ':'NG ',n,x);const E=(f,a)=>g.evaluate(f,a),W=m=>g.waitForTimeout(m);let q=0;const shot=async()=>g.screenshot({path:`q${q++}.png`});
await E(()=>{S.intro=1;for(const k of['b','bt','bs','n','tw','cn'])S.tut[k]=1;for(const t of TRO)S.tro[t[0]]=1;S.clear=2;S.coin=900;for(const i of[3,5,10,9])gain(i,9);S.party=[0,5,8];ACT.team()});
await W(300);await shot();await E(()=>ACT.best());ok('おすすめ編成',await E(()=>S.party.length===3&&new Set(S.party).size===3),await E(()=>S.party.map(i=>SP[i].n).join()));
const L=await E(()=>[0,1,2].map(()=>{ACT.sort();return owned().join()}));ok('並べ替え',new Set(L).size>1,L.join(' | '));
await E(()=>{newRun(0);board()});await W(300);
// 盤の長押し
const lp=async sel=>{const r=await E(s=>{const r=document.querySelector(s).getBoundingClientRect();return[r.left+14,r.top+60]},sel);await g.mouse.move(...r);await g.mouse.down();await W(600);await g.mouse.up();await W(200)};
await lp('.dock .gc');ok('盤で長押し→詳細',await E(()=>modal.classList.contains('on')&&/持ち主/.test(modal.innerText)&&!sel));await g.locator('#modal .btn').click();ok('詳細を閉じる',await E(()=>!modal.classList.contains('on')));
await g.locator('.dock .gc').first().click();ok('その後の普通のタップ',await E(()=>!!sel));await E(()=>{sel=null;dock();fight(0)});await W(3000);
await lp('.hand .gc');await shot();ok('戦闘で長押し→詳細',await E(()=>modal.classList.contains('on')&&B.sel<0));await g.locator('#modal .btn').click();
// 予測と実ダメージ
const R=await E(async()=>{const nap=m=>new Promise(r=>setTimeout(r,m));const out=[];S.spd=20;for(const id of Object.keys(SK).filter(k=>(SK[k].p||SK[k].dp)&&SK[k].t!=='rnd')){B.es=[mkE(4,9,0),mkE(8,9,0)];B.es.forEach(e=>{e.hp=e.max=9999;e.gd=9;inten(e)});B.es[0].bl=5;B.tg=0;B.en=9;B.bl=7;B.mi=B.cu=0;B.lp=0;B.cn=0;B.busy=0;B.h=[{s:id,pip:3,o:0,m:1.3,k:'x'}];B.sel=0;S.run.g=0;drawB();const p=B.es.map((e,i)=>pred(B.h[0],e,i));await playC(0);while(B&&B.busy)await nap(5);const d=B.es.map(e=>9999-e.hp);if(p.join()!==d.join())out.push([id,p,d])}return out});ok('予測ダメージ＝実際（全攻撃カード）',!R.length,JSON.stringify(R));
await E(()=>{S.spd=1;B.es=[mkE(4,9,0),mkE(9,9,0)];B.es[0].hp=9;B.es.forEach(inten);B.tg=0;B.en=3;B.busy=0;B.sel=-1;B.h=[{s:'f3',pip:3,o:3,m:1.3,k:'x'},{s:'t2',pip:4,o:10,m:1.3,k:'y'},{s:'g1',pip:B.die,o:-1,m:1,k:'z'}];S.run.hp=Math.round(maxHP()*.2);drawB();ACT.card(B.h[0].u)});await W(300);await shot();ok('撃破の表示',await E(()=>!$('.en .bar b').hidden));ok('ピンチ表示',await E(()=>$('.scr').classList.contains('low')));
await E(()=>{ACT.card(B.h[B.sel].u)});await W(170);await shot();await W(900);
await E(()=>ACT.endt());ok('0コスト残りの確認',await E(()=>B.ask===1&&!B.busy));const t0=await E(()=>B.turn);await E(()=>ACT.endt());ok('2回目で終了',await E(()=>!B||B.turn)!==t0);await W(400);
// 引き継ぎ
const C=await E(()=>{const t=enc(),d=dec(t),n=JSON.parse(JSON.stringify(S));return{len:t.length,same:JSON.stringify(d)===JSON.stringify(norm(n)),bad:[dec(''),dec('MD1.xx'),dec(t.slice(0,300)),dec('MD1.'+btoa('{"v":1}')),dec('MD1.'+btoa(unescape(encodeURIComponent(JSON.stringify({...S,x:'<img>'})))))].every(x=>x===null),sp:!!dec(' '+t.replace(/(.{70})/g,'$1\n'))}});ok('コード往復',C.same&&C.sp,C.len+'文字');ok('こわれたコードを拒否',C.bad);
// 不具合からの復帰
await E(()=>{Promise.reject(new Error('test'))});await W(600);ok('止まったときの復帰',await E(()=>!!$('.menu')&&modal.classList.contains('on')&&!!S.run&&!B));await E(()=>ACT.ans(0));
await E(()=>{ACT.opt()});await W(300);await g.locator('#modal .btn').nth(6).click();await W(200);await g.locator('#modal .btn').nth(1).click();await W(200);
const code=await E(()=>{const d=JSON.parse(JSON.stringify(S));d.coin=4321;const o=S;S=d;const t=enc();S=o;return t});await g.locator('#modal textarea').fill(code);await g.locator('#modal .btn').first().click();await W(200);await g.locator('#modal .btn').nth(1).click();await W(900);ok('画面からの読み込み',await E(()=>S.coin===4321));
// 盤→決戦→評価
await E(async()=>{S.spd=1;newRun(0);S.run.pos=S.run.ns.length-1;S.run.turn=3;S.run.el=1;board();B=null;const nap=m=>new Promise(r=>setTimeout(r,m));fight(2)});await W(400);await E(()=>ACT.ans(9));await W(3000);await E(()=>{B.es[0].hp=0;after()});await W(900);await E(()=>ACT.ans(0));await W(900);await shot();ok('評価',await E(()=>S.gr[0]===4),await E(()=>modal.innerText.slice(0,60).replace(/\n/g,' ')));await E(()=>ACT.ans(0));await W(900);await E(()=>ACT.stages());await W(200);await shot();
await b.close()})()
