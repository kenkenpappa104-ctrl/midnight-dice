const {chromium}=require('playwright');const pre=process.argv[2]||'bp';(async()=>{const b=await chromium.launch();await Promise.all([['s',360,640],['m',412,892]].map(async([n,w,h])=>{const g=await b.newPage({viewport:{width:w,height:h}});g.on('pageerror',e=>console.log('ERR',e.message));await g.goto('file://'+__dirname+'/../midnight-dice.html');await g.waitForTimeout(500);let c=0;const s=async(f,t=600)=>{await g.evaluate(f);await g.waitForTimeout(t);await g.screenshot({path:`${pre}${n}${String(++c).padStart(2,'0')}.png`})};
await s(()=>{},100);
await g.evaluate(()=>{S.intro=1;for(const k of['b','bt','bs','n','tw','cn'])S.tut[k]=1;for(const t of TRO)S.tro[t[0]]=1;S.clear=3;S.coin=900;for(const i of[2,6,14,21,29,33,40,44,8,11,12,17])gain(i,9);S.party=[2,21,14];save()});
await s(()=>hub(),900);await s(()=>ACT.stages());await s(()=>ACT.team());await s(()=>ACT.fuse());await s(()=>{ACT.fsel(2);ACT.fsel(21)});await s(()=>ACT.gacha());await s(()=>ACT.quest());await s(()=>ACT.dex());
await s(()=>{newRun(1);board()},900);await s(()=>{addRel(3);addRel(7);dock();ACT.mv(S.run.hand[0])},400);await s(()=>{shop()},500);
await s(()=>{modal.classList.remove('on');modal.innerHTML='';locked=0;casino()},500);
await s(()=>{modal.classList.remove('on');modal.innerHTML='';locked=0;fight(0)},3600);
await s(()=>{ACT.card(B.h.find(k=>SK[k.s].p).u)},300);
await s(()=>{B.es.forEach(e=>e.hp=0);win()},1200);
await s(()=>{modal.classList.remove('on');modal.innerHTML='';locked=0;B=null;btEnd=null;S.run.pos=S.run.ns.length-1;S.run.tired=[];ACT.opt()},500)}));await b.close()})()
