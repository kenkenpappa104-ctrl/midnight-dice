const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();await Promise.all([['s',360,640],['m',412,892]].map(async([n,w,h])=>{const g=await b.newPage({viewport:{width:w,height:h}});g.on('pageerror',e=>console.log('ERR',e.message));await g.goto('file://'+__dirname+'/../midnight-dice.html');await g.waitForTimeout(500);
await g.evaluate(()=>{S.intro=1;for(const k of['b','bt','bs','n','tw','cn'])S.tut[k]=1;for(const t of TRO)S.tro[t[0]]=1;S.clear=6;for(const s of SP)S.dex[s.id]=2;for(let i=31;i<50;i++)gain(i,16);S.party=[34,38,49];save()});
const s=(k)=>g.screenshot({path:`y${n}${k}.png`});
await g.evaluate(()=>hub());await g.waitForTimeout(900);await s(1);
await g.evaluate(()=>{ACT.noct(45)});await g.waitForTimeout(700);await s(2);
await g.evaluate(()=>{ACT.dex()});await g.waitForTimeout(300);await g.evaluate(()=>{$('.body').scrollTop=1150});await g.waitForTimeout(500);await s(3);
await g.evaluate(()=>{cutin(38,'合体！')});await g.waitForTimeout(450);await s(4);await g.waitForTimeout(1500);
await g.evaluate(()=>{STAGES[4].pool=[43,44,37];newRun(4);board();S.run.pos=5;fight(0)});await g.waitForTimeout(3600);await s(5);
await g.evaluate(()=>{B=null;STAGES[2].pool=[41,48,46];newRun(2);board();S.run.pos=4;fight(0)});await g.waitForTimeout(3600);await s(6)}));await b.close()})()
