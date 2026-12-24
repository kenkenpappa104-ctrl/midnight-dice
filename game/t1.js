const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const g=await b.newPage({viewport:{width:390,height:780}});g.on('pageerror',e=>console.log('ERR',e.message,e.stack.split('\n')[1]));g.on('console',m=>m.type()=='error'&&console.log('C',m.text()));
await g.goto('file://'+__dirname+'/../midnight-dice.html');await g.waitForTimeout(1500);await g.screenshot({path:'s1.png'});
await g.evaluate(()=>{scr.innerHTML='<div style="background:#e60020;display:grid;grid-template-columns:repeat(4,1fr);gap:4px;padding:8px">'+SP.map(s=>art(s.id)).join('')+'</div>'});await g.screenshot({path:'s2.png'});
await g.evaluate(()=>{S.intro=1;S.tut={b:1,bt:1,bs:1,n:1};hub()});await g.waitForTimeout(700);await g.screenshot({path:'s3.png'});
await g.evaluate(()=>{newRun(0);board()});await g.waitForTimeout(700);await g.screenshot({path:'s4.png'});
await g.evaluate(()=>{fight(0)});await g.waitForTimeout(2600);await g.screenshot({path:'s5.png'});
await g.evaluate(()=>{B=null;ACT.noct(0)});await g.waitForTimeout(500);await g.screenshot({path:'s6.png'});
await b.close()})()
