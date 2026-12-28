// 「三人の呼吸」の試験：外伝の決戦だけ。階段をつないだまま三人の札を使う。node trio_t.js
const{chromium}=require('playwright');(async()=>{const b=await chromium.launch();await Promise.all([['s',320,568],['m',412,892],['l',844,390]].map(async([n,w,h])=>{const g=await b.newPage({viewport:{width:w,height:h}}),W=t=>g.waitForTimeout(t),E=(f,a)=>g.evaluate(f,a);g.on('pageerror',e=>console.log('ERR',n,e.message));const ok=(t,v,x='')=>console.log(v?'OK':'NG',n,t,v?'':x);
const wait=async(f,N=80)=>{for(let i=0;i<N;i++){if(await E(f))return 1;await W(100)}return 0};
const boss=async(st,tut)=>{await g.goto('file://'+__dirname+'/../midnight-dice.html?lang=ja');await W(300);
 await E(([st,tut])=>{S=fresh();S.intro=1;S.clear=6;S.a2=6;S.spd=1.8;for(const t of TRO)S.tro[t[0]]=1;for(const k of['b','n','bt','tw','cn','bs'])S.tut[k]=1;for(const k in ACT2)S.tut['bd'+ACT2[k].bd]=1;S.tut.ko=tut;SP.forEach((s,i)=>S.own[i]=N(30));newRun(st);S.run.pos=S.run.ns.length-1;board();fight(2);return 1},[st,tut]);
 await wait(()=>!!$('.skp'));await g.click('.skp');return tut?wait(()=>!!B&&!B.busy&&B.h.length>0):wait(()=>!!B&&/三人の呼吸/.test(modal.textContent))};
const deal=ps=>E(async ps=>{const e=B.es[0];B.busy=0;B.kt=0;B.ko=[];B.lp=B.cn=0;B.en=9;e.hp=e.max;e.wk=0;e.dn=0;e.it={k:'at',m:1,h:1};S.run.hp=maxHP();const P=PT();B.h=ps.map(([o,p],i)=>({k:'z'+i,s:'g1',o:P[o],pip:p,m:1}));const a0=idmg(e),R=[];while(B.h.length){R.push($('.pile .kok')&&$('.pile .kok').textContent);await playC(0)}return{lost:(e.max-e.hp)/e.max,cut:idmg(e)/a0,kt:B.kt,ko:B.ko.length,R}},ps);
try{
ok('はじめての外伝の決戦で説明',await boss('s16',0));
await boss('s16',1);let q=await deal([[0,1],[1,3],[2,5]]);
ok('呼吸が合うとダメージ',Math.abs(q.lost-.05)<.01&&q.kt===1,JSON.stringify(q));
ok('主の攻撃が弱まる',Math.abs(q.cut-.25)<.03,q.cut);
ok('数が進む',/0\/3/.test(q.R[0])&&/1\/3/.test(q.R[1])&&/2\/3/.test(q.R[2])&&await E(()=>/呼吸が合った/.test($('.pile .kok').textContent)),q.R.join());
q=await deal([[0,1],[1,3],[2,2]]);ok('階段が切れると合わない',!q.kt&&q.lost===0&&q.ko===1,JSON.stringify(q));
q=await deal([[0,1],[0,3],[1,5]]);ok('二人では合わない',!q.kt&&q.lost===0,JSON.stringify(q));
q=await deal([[0,1],[1,2],[2,3],[0,4],[1,5],[2,6]]);ok('1ターンに1回だけ',Math.abs(q.lost-.05)<.01,q.lost);
ok('最後のひとりの札に印',await E(()=>{const P=PT();B.busy=0;B.kt=0;B.lp=2;B.cn=1;B.ko=[P[0],P[1]];B.h=[{k:'y',s:'g1',o:P[2],pip:6,m:1}];upd();return $('.hand .tg').textContent==='三人！'}));await g.screenshot({path:`tri${n}.png`});
ok('下の行がおさまる',await E(()=>{const r=$$('.pile span').map(x=>x.getBoundingClientRect());return r.length===3&&r[0].right<r[1].left&&r[1].right<r[2].left&&r.every(x=>x.height<24)}));
await E(()=>{ACT.gim();return 1});await W(400);
ok('癖の窓に説明、上が切れない',await E(()=>/三人の呼吸/.test(modal.textContent)&&/最大HPの5%/.test(modal.textContent)&&$('.mt',modal).getBoundingClientRect().top>-12));
await boss('s22',1);q=await deal([[0,1],[1,3],[2,5]]);ok('どの外伝でも5%',Math.abs(q.lost-.05)<.01,q.lost);
await boss('t0',1);q=await deal([[0,1],[1,3],[2,5]]);ok('ほかの夜では起きない',!q.kt&&q.lost===0&&await E(()=>!$('.pile .kok')),JSON.stringify(q));
}catch(e){console.log('NG',n,'停止',e.message.slice(0,300))}}));await b.close()})()
