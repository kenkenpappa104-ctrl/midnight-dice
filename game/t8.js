// 新しい仕組みの確認
const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const g=await b.newPage({viewport:{width:360,height:640}});g.on('pageerror',e=>console.log('ERR',e.message));
await g.addInitScript(()=>{if(!localStorage.x){localStorage.x=1}});await g.goto('file://'+__dirname+'/../midnight-dice.html');
console.log(await g.evaluate(async()=>{const out={};S.intro=1;S.tut={b:1,bt:1,bs:1,n:1,tw:1,cn:1};S.spd=50;const nap=m=>new Promise(r=>setTimeout(r,m));
for(const id of [11,7,19,3,15]){newRun(0);S.run.boss=id;S.run.pos=S.run.ns.length-1;board();fight(2);await nap(100);ACT.ans(0);while(!B||B.busy)await nap(30);const r=[];for(let t=0;t<4;t++){S.run.hp=90;if(t===1)B.es[0].hp=B.es[0].max*.4|0;const p0=B.h.map(k=>k.pip).join('');r.push([B.h.length,B.h.filter(k=>k.fz).length,B.ecl,Math.round(B.es[0].a*10)/10,B.es[0].ph||0].join('/'));ACT.endt();await nap(60);while(B&&B.busy)await nap(20)}out[SP[id].n]=r.join(' ');B=null;btEnd=null}
newRun(0);S.run.pos=1;board();fight(0);await nap(200);while(!B||B.busy)await nap(30);const d=B.die,en=B.en;document.querySelector('.twb').click();out.twist=[d,B.die,en,B.en,B.tw];document.querySelector('.twb').click();out.twist2=B.die;
B.en=9;B.die=6;B.h=[1,3,3,5].map(p=>({k:'x',o:-1,s:'p1',pip:p,m:1}));B.es=[mkE(0,30,0)];inten(B.es[0]);drawB();const e=B.es[0];out.stair=[];while(B.h.length){const h=e.hp;await playC(0);out.stair.push(h-e.hp)}
const k=deck().find(q=>q.o>=0);S.run.pm[k.k]=6;S.run.dup=[k.k];out.pm=deck().filter(q=>q.k.startsWith(k.k)).map(q=>q.pip);out.n=deck().length;return JSON.stringify(out,null,1)}));await g.screenshot({path:'v60.png'});
// 旧セーブの読み込み
await g.evaluate(()=>{B=null;newRun(0);for(const k of['law','hot','pm','dup'])delete S.run[k];save()});await g.reload();console.log('旧セーブ',await g.evaluate(()=>{hub();board();return[S.run.law,S.run.hot.length,!!$('.roll')]}));await b.close()})()
