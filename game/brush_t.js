// 見直しの試験：三つのタブ、おまかせ、影、第二幕の深さ、札とボタンの重なり。node brush_t.js
const{chromium}=require('playwright');(async()=>{const b=await chromium.launch();await Promise.all([['s',320,568],['m',412,892]].map(async([n,w,h])=>{const g=await b.newPage({viewport:{width:w,height:h}}),W=t=>g.waitForTimeout(t),E=(f,a)=>g.evaluate(f,a);g.on('pageerror',e=>console.log('ERR',n,e.message));const ok=(t,v,x='')=>console.log(v?'OK':'NG',n,t,v?'':x),sh=t=>g.screenshot({path:`br${n}${t}.png`});
const wait=async(f,N=80)=>{for(let i=0;i<N;i++){if(await E(f))return 1;await W(100)}return 0};
const clr=()=>E(()=>{modal.classList.remove('on');modal.innerHTML='';return 1});
const btn=i=>E(i=>{$$('.ov .btn',modal)[i].click();return 1},i);
try{await g.goto('file://'+__dirname+'/../midnight-dice.html');await W(300);
await E(()=>{S.intro=1;for(const t of TRO)S.tro[t[0]]=1;for(const k of['b','n','bt','tw','cn','bs','ko'])S.tut[k]=1;SP.forEach((s,i)=>{S.own[i]=N(30);S.dex[i]=2});S.clear=0;stT=0;hub();ACT.stages();return 1});
ok('はじめはタブなし',await E(()=>!$('.stt')));
await E(()=>{S.clear=2;hub();ACT.stages();return 1});ok('途中は二つ',await E(()=>$$('.stt button').length===2));
await E(()=>{S.clear=6;S.a2=0;stT=0;hub();ACT.stages();return 1});await W(300);
ok('第二幕が開くと三つになり、そこから始まる',await E(()=>$$('.stt button').length===3&&stT===2&&!!$('[data-a=go2]')&&!$('[data-a=go]')));await sh('tab');
ok('タブの字がおさまる',await E(()=>$$('.stt button').every(e=>e.scrollWidth<=e.clientWidth+1)));
await g.click('.stt button:nth-child(1)');await W(200);ok('第一幕と終わらない夜',await E(()=>$$('[data-a=go]').length===7&&!$('[data-a=go2]')));
// アジト
await E(()=>{hub();$('.navi p').innerHTML='外伝の扉が開いているぞ。「出撃」から入れる。仲間は向こうで待っているから、育っていなくても大丈夫だ。';return 1});await W(700);
// 混んでいても測れるように、出てくる動きが終わる（位置が3回続けて同じになる）まで待つ
for(let p='',n=0,i=0;i<30&&n<3;i++){await W(150);const q=await E(()=>Math.round($$('.menu button').pop().getBoundingClientRect().bottom)+'/'+Math.round($('.navi p').getBoundingClientRect().top));n=q===p?n+1:0;p=q}
ok('図鑑が吹き出しに隠れない',await E(()=>$$('.menu button').pop().getBoundingClientRect().bottom<=$('.navi p').getBoundingClientRect().top+6));
// 盤の札
await E(()=>{newRun(0);board();return 1});await W(300);
ok('何マス進むか書いてある',await E(()=>$$('.dock .gc').every(c=>/[1-6]マス進む/.test(c.textContent)&&(q=>q.scrollWidth<=q.clientWidth+1)($('.x',c)))));await sh('dock');
// 戦闘
await E(()=>{S.auto=0;fight(0);return 1});await wait(()=>!!B&&!B.busy&&B.h.length>4);await W(400);
const lap=()=>E(()=>{const e=$('.endt').getBoundingClientRect();return $$('.hand .c').every(c=>{const r=c.getBoundingClientRect();return r.right<=e.left||r.top>=e.bottom-4})});
ok('ターン終了がコストに重ならない',await lap());
await E(()=>{while(B.h.length<9)B.h.push({...B.h[0],u:0});upd();return 1});await W(400);ok('札が9枚でも重ならない',await lap());await sh('hand');
ok('おまかせは切ってある',await E(()=>$('#au').textContent==='おまかせ'));await g.click('#au');
ok('押すと始まる',await E(()=>S.auto===1&&$('#au').textContent==='おまかせ中'));await sh('auto');
ok('最後まで戦い、選ぶところで止まる',await wait(()=>modal.classList.contains('on'),400));
const z=await E(()=>modal.textContent.slice(0,40));await W(1200);ok('勝手に選ばない',await E(z=>modal.textContent.slice(0,40)===z,z));await sh('autoend');
await E(()=>{B=null;btEnd=null;return 1});await clr();await E(()=>{board();fight(2);return 1});await W(500);await g.click('.skp');await wait(()=>!!B&&!B.busy&&B.h.length>4);
const c0=await E(()=>B.turn+':'+B.h.length);await W(1500);ok('主との戦いでは働かない',await E(()=>B.turn+':'+B.h.length)===c0&&await E(()=>!$('#au')));
await E(()=>{S.auto=0;B=null;btEnd=null;board();S.clear=0;fight(0);return 1});await wait(()=>!!B&&!B.busy);ok('最初の夜には出ない',await E(()=>!$('#au')));
await E(()=>{S.clear=6;B=null;btEnd=null;return 1});
// 影
ok('影は倒した主だけ',await E(()=>{S.sd={s0:1};S.a2=2;const a=shadows();return a.length===8&&a.includes(50)&&a.includes(67)&&!a.includes(68)}));
ok('同じ影は続かない',await E(()=>{let l=-1;for(let i=0;i<60;i++){newRun(6);if(S.run.boss===l)return false;l=S.run.boss}return true}));
ok('どの主にも影の台詞がある',await E(()=>{S.a2=6;for(const k in SIDE)S.sd[k]=1;return shadows().length===39&&shadows().every(b=>ECHO[b]&&GIM[b])}));
const bad=[];for(let id=50;id<72;id++){await E(id=>{B=null;btEnd=null;modal.classList.remove('on');modal.innerHTML='';newRun(6);S.run.boss=id;S.run.pos=S.run.ns.length-1;S.spd=1.8;board();fight(2);return 1},id);await wait(()=>!!$('.skp'));if(id===71)await sh('echo');await g.click('.skp');if(!await wait(()=>!!B&&!B.busy&&B.h.length>0))bad.push(id)}
ok('22体の影と戦える',!bad.length,bad.join());
await E(()=>{S.own[71].plus=1;const e=B.es[0];e.rv=1;e.hp=0;win();return 1});
ok('影を倒すと共鳴が上がる',await(async()=>{for(let i=0;i<50;i++){if(await E(()=>S.own[71].plus===2))return 1;await E(()=>{const q=$('.ov .btn',modal);if(q)q.click();return 1});await W(200)}return 0})());
await W(800);for(let i=0;i<6;i++){await E(()=>{const q=$('.ov .btn',modal);if(q)q.click();else if($('.dlg',modal))$('.dlg',modal).click();return 1});await W(400)}
// 深さ
await clr();await E(()=>{S.run=null;S.a2=6;S.rk={};S.tut.bdwolf=1;stT=2;hub();ACT.stages();return 1});await W(200);await sh('done');
await E(()=>{ACT.go2('t0');return 1});await wait(()=>!!$('.gst',modal));await btn(0);
ok('全部踏破すると深さを選べる',await wait(()=>/夜の深さ/.test(modal.textContent)));await W(300);await sh('deep');await btn(1);
await wait(()=>/今夜の掟/.test(modal.textContent));await W(300);await btn(2);
ok('深さ1はLv+5',await wait(()=>!!S.run&&S.run.st==='t0')&&await E(()=>S.run.rank===1&&S.run.lv===35));await W(900);
ok('踏破すると残る',await E(()=>{const c=S.coin;S.run.pos=S.run.ns.length-1;clear();return S.rk.t0===1&&S.coin-c>=800}));
}catch(e){console.log('NG',n,'停止',e.message.slice(0,300))}}));await b.close()})()
