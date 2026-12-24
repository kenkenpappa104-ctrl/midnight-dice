const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();await Promise.all([[360,640,'s'],[390,844,'m']].map(async([w,h,t])=>{const g=await b.newPage({viewport:{width:w,height:h}});g.on('pageerror',e=>console.log('ERR',e.message));await g.goto('file://'+__dirname+'/../midnight-dice.html');await g.waitForTimeout(600);
let n=0;const o=async(f,ms=500)=>{await g.evaluate(f);await g.waitForTimeout(ms);await g.screenshot({path:`k${t}${n++}.png`})};
await o(()=>{});
await g.evaluate(()=>{S.intro=1;for(const k of['b','bt','bs','n','tw','cn'])S.tut[k]=1;for(const t of TRO)S.tro[t[0]]=1;S.clear=3;S.coin=900;for(const i of[3,5,11,9])gain(i,9);S.party=[11,5,9]});
await o(()=>ACT.stages());await o(()=>{newRun(1);board()});
await o(()=>{fight(0)},3500);await o(()=>{ACT.card(B.h.find(k=>SK[k.s].p&&cost(k)<=B.en).u)},300);
await o(()=>{ACT.opt()},300)})); await b.close()})()
