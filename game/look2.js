const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();await Promise.all([[360,640,'s'],[390,844,'m']].map(async([w,h,t])=>{const g=await b.newPage({viewport:{width:w,height:h}});g.on('pageerror',e=>console.log('ERR',e.message));await g.goto('file://'+__dirname+'/../midnight-dice.html');await g.waitForTimeout(900);
let n=0;const o=async(f,ms=600)=>{await g.evaluate(f);await g.waitForTimeout(ms);await g.screenshot({path:`q${t}${n++}.png`})};
await g.evaluate(()=>{S.intro=1;for(const k of['b','bt','bs','n','tw','cn'])S.tut[k]=1;for(const t of TRO)S.tro[t[0]]=1;S.clear=3;S.coin=900;for(const i of[3,5,11,9,16,17,18,19,28,29])gain(i,9);S.party=[19,18,17]});
await o(()=>hub(),900);await o(()=>ACT.team());await o(()=>ACT.noct(18));await o(()=>ACT.fuse());await o(()=>ACT.gacha());await o(()=>ACT.dex());await o(()=>ACT.quest());
await o(()=>{newRun(0);board()});await o(()=>{S.run.pos=S.run.ns.length-3;board()});
await o(()=>{S.run.pos=S.run.ns.length-1;S.run.boss=19;fight(2)},700);await o(()=>{$('.dlg')&&$('.dlg').click()},3200);
await o(()=>{cutin(18,'アンコール！')},330);
})); await b.close()})()
