// 見回りの後半：仲間、夜話、勝利、敗北、手札の多い戦闘
const{chromium}=require('playwright');(async()=>{const b=await chromium.launch();await Promise.all([['s',320,568],['m',412,892]].map(async([n,w,h])=>{const g=await b.newPage({viewport:{width:w,height:h}}),W=t=>g.waitForTimeout(t),E=(f,a)=>g.evaluate(f,a);g.on('pageerror',e=>console.log('ERR',n,e.message));await g.goto('file://'+__dirname+'/../midnight-dice.html');await W(400);
await E(()=>{S=fresh();S.intro=1;for(const k of['b','n','bt','tw','cn','bs'])S.tut[k]=1;for(const t of TRO)S.tro[t[0]]=1;SP.forEach((s,i)=>{S.own[i]=N(20+i%40);S.dex[i]=2;S.talk[i]=i%5});S.clear=6;S.a2=6;S.coin=5000;S.party=[70,71,30];hub();return 1});
const sh=async t=>{await W(450);await g.screenshot({path:`ts${n}_${t}.png`})};
const go=async(t,c)=>{await E(c=>{(0,eval)(c);return 1},c);await sh(t);await E(()=>{modal.classList.remove('on');modal.innerHTML='';hub();return 1})};
await go('team',"ACT.team();0");await go('noct',"ACT.noct(70);0");await go('dexi',"ACT.dexi(68);0");await go('side',"stT=1;ACT.stages();0");await go('opt',"ACT.opt();0");
await E(()=>{stT=0;newRun(0);board();fight(0);return 1});await W(3200);await E(()=>{while(B.h.length<8)B.h.push({...B.h[0]});upd();return 1});await sh('hand8');
await E(()=>{B.es.forEach(e=>e.hp=0);win();return 1});await W(1200);await sh('win');
await E(()=>{B=null;modal.classList.remove('on');modal.innerHTML='';board();return 1});await W(500);await E(()=>{ACT.bag();return 1});await sh('bag');await E(()=>{modal.classList.remove('on');modal.innerHTML='';ACT.card&&0;rele('お宝');return 1});await sh('rele');
}));await b.close()})()
