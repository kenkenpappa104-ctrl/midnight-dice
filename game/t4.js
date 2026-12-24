const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const g=await b.newPage({viewport:{width:390,height:780}});g.on('pageerror',e=>console.log('ERR',e.message));await g.goto('file://'+__dirname+'/../midnight-dice.html');
await g.evaluate(()=>{S.intro=1;S.tut={b:1,bt:1,bs:1,n:1};newRun(0);const i=S.run.ns.findIndex(n=>n.t==='battle');S.run.pos=i;S.run.pend=1;save()});await g.reload();
await g.evaluate(()=>{hub();ACT.resume()});await g.waitForTimeout(3500);console.log('戦闘に復帰',await g.evaluate(()=>!!B));
await g.evaluate(()=>{B.es.forEach(e=>e.hp=0);after()});await g.waitForTimeout(900);await g.evaluate(()=>ACT.ans(0));await g.waitForTimeout(1500);console.log('盤',await g.evaluate(()=>[S.run.pend,busy,!!$('.roll')]));await b.close()})()
