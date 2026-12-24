const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const g=await b.newPage({viewport:{width:390,height:780}});g.on('pageerror',e=>console.log('ERR',e.message));await g.goto('file://'+__dirname+'/../midnight-dice.html');await g.waitForTimeout(400);
const o=(i,f,ms=600)=>g.evaluate(f).then(()=>g.waitForTimeout(ms)).then(()=>g.screenshot({path:`v${i}.png`}));
await g.evaluate(()=>{S.intro=1;S.tut={b:1,bt:1,bs:1,n:1,tw:1,cn:1};S.clear=3;S.coin=300;gain(11,8);S.run=null;hub()});
await o(50,()=>{ACT.go(3)});await o(51,()=>{ACT.ans(0)},1500);await o(52,()=>{modal.classList.contains('on')&&ACT.ans(0);S.run.rel=[1,4];S.run.hot=[S.run.hand[1]];dock()});
await o(53,()=>{repaint('絵描きの影','「数字をひとつ、描き替えてやろう」','この夜のあいだだけ変わる')});await o(54,()=>ACT.ans(0));await g.evaluate(()=>ACT.ans(4));
await o(55,()=>{land('trap')});await g.evaluate(()=>ACT.ans(1));await g.waitForTimeout(700);await o(56,()=>{shop()});await g.evaluate(()=>{ACT.ans(document.querySelectorAll('.ov .btn').length-1);S.run.boss=7;S.run.hp=60;fight(2)});await g.waitForTimeout(300);await g.evaluate(()=>ACT.ans(0));await g.waitForTimeout(2300);
await o(57,()=>{const i=B.h.map((k,i)=>[k.pip,i]).filter(q=>!B.h[q[1]].fz).sort((a,b)=>a[0]-b[0])[0][1];B.sel=i;ACT.card(B.h[i].u)},1300);
await g.click('.twb');await g.waitForTimeout(400);await o(58,()=>{B.es=[3,5,14].map(i=>mkE(i,12,0));B.es[0].it={k:'at',m:.7,h:1,x:'rg'};B.es[1].it={k:'at',m:.7,h:1,x:'fz'};B.es[2].it={k:'at',m:.7,h:1,x:'gu'};B.k=0;drawB()});
await o(59,()=>{ACT.bhelp()});await b.close()})()
