// 外伝の背景が、一覧・会話・盤・戦闘に出て、抜けると戻るか
const{chromium}=require('playwright');const st=process.argv[2];(async()=>{const b=await chromium.launch();await Promise.all([['s',320,568],['m',412,892]].map(async([n,w,h])=>{const g=await b.newPage({viewport:{width:w,height:h}}),W=t=>g.waitForTimeout(t),E=(f,a)=>g.evaluate(f,a);let c=0;const shot=async()=>g.screenshot({path:`bg${st}${n}${++c}.png`});
g.on('pageerror',e=>console.log('ERR',e.message));const ok=(t,v)=>console.log(v?'OK':'NG',n,t);
await g.goto('file://'+__dirname+'/../midnight-dice.html');await W(300);
const U=await E(k=>PIC['bg_'+k],st);
await E(k=>{S.intro=1;for(const t of TRO)S.tro[t[0]]=1;S.clear=SIDE[k]&&!SIDE[k].a2?2:6;S.a2=ACT2[k]?A2K.indexOf(k):SIDE[k]?SIDE[k].a2||0:0;for(const i in SP)S.dex[i]=2;for(const k of['b','n','bt','tw','cn','bs','ko'])S.tut[k]=1;hub();stT=SIDE[k]?1:ACT2[k]?k[0]==='u'?3:2:0;ACT.stages();$(`.stg[data-v="${k}"]`).scrollIntoView({block:'center'})},st);await W(500);ok('一覧',await E(([k,u])=>getComputedStyle($(`.stg[data-v="${k}"]`)).backgroundImage.includes(u),[st,U]));await shot();
await E(k=>{scene(SIDE[k]?SIDE[k].on:ACT2[k]?cast_(ACT2[k].on,[ACT2[k].boss,ACT2[k].gs]):cast_(OPN[k],STAGES[k].boss),['外伝',STAGES[k].n],STAGES[k].boss);return 1},st);await W(500);await g.mouse.click(w/2,h-60);await W(400);ok('会話',await E(u=>getComputedStyle($('.scn')).backgroundImage.includes(u),U));await shot();
await E(k=>{modal.innerHTML='';modal.classList.remove('on');newRun(SIDE[k]||ACT2[k]?k:+k);board();return 1},st);await W(900);const cur=()=>E(u=>getComputedStyle($('.bg .ct')).backgroundImage.includes(u),U);ok('盤',await cur());await shot();
await E(()=>{S.run.pos=S.run.ns.length-1;fight(2);return 1});await W(700);await g.click('.skp');await W(3200);ok('戦闘',await cur());await shot();
await E(()=>{B=null;hub();return 1});await W(600);ok('アジトでは元の街',!await cur()&&await E(()=>!app.classList.contains('own')));
await E(()=>{board();return 1});await W(600);ok('盤へ戻ると専用',await cur());}));await b.close()})()
