// 合体で手放した仲間が、もとのLvで戻るかの試験
const {chromium}=require('playwright');
(async()=>{
  const b=await chromium.launch(),g=await b.newPage({viewport:{width:360,height:640}}),E=(f,a)=>g.evaluate(f,a),W=t=>g.waitForTimeout(t);
  const ok=(t,v,x='')=>console.log(v?'OK':'NG',t,v?'':x);
  g.on('pageerror',e=>console.log('ERR',e.message));
  await g.goto('file://'+__dirname+'/../midnight-dice.html');await W(300);
  ok('以前のセーブ',await E(()=>{S.intro=1;for(const t of TRO)S.tro[t[0]]=1;S.lost=undefined;save();S=norm(JSON.parse(localStorage.getItem(KEY)));return typeof S.lost==='object'&&lostLv(1)===0}));
  const r=await E(()=>{S.clear=1;for(const i of [1,5,9,13,17])S.own[i]=N(5);S.own[1].lv=20;S.own[5].lv=7;S.party=[0,4,8];S.coin=9000;for(const i in S.own)S.dex[i]=2;hub();ACT.fuse();ACT.fsel(1);ACT.fsel(5);return fuseRes(1,5)});
  await W(200);await g.screenshot({path:'lo1.png'});
  await g.click('[data-a=dofuse]');await W(300);await g.click('#modal .gc');await W(1500);
  ok('手放したLvを記録',await E(()=>!S.own[1]&&!S.own[5]&&S.lost[1]===20&&S.lost[5]===7));
  await g.click('#modal .btn');await W(200);
  await E(()=>{S.lost[1]=20;save();ACT.dexi(1);return 1});await W(300);await g.screenshot({path:'lo2.png'});
  ok('図鑑に戻るLv',await E(()=>/Lv20で戻ってくる/.test(modal.innerText)&&$('.ov',modal).scrollWidth<=$('.ov',modal).clientWidth));
  await g.click('#modal .btn:last-of-type');
  await g.reload();await W(300);
  ok('低いLvで会っても20で戻る',await E(()=>{const m=gain(1,3);return S.own[1].lv===20&&/別れたときの強さのまま/.test(m)&&lostLv(1)===0}));
  ok('今のLvが高ければ高いほう',await E(()=>{const m=gain(5,12);return S.own[5].lv===12&&/さらに強く/.test(m)}));
  ok('持っているときは共鳴',await E(()=>{const p=S.own[1].plus;gain(1,40);return S.own[1].plus===p+1&&S.own[1].lv===20}));
  ok('はじめての仲間は今までどおり',await E(()=>/仲間になった/.test(gain(33,6))&&S.own[33].lv===6));
  ok('手放した子が合体で生まれる',await E(async i=>{const L=S.own[i]?S.own[i].lv:0;S.lost[i]=25;S.party=[0,4,8];const o=S.own;const c={};for(const k in o)if(+k!==i)c[k]=o[k];S.own=c;fz=[1,5];const t=(drawFuse(),scr.innerText);return /Lv25で誕生/.test(t)&&(gain(i,8),S.own[i].lv===25)},r));
  ok('引き継ぎコードに残る',await E(()=>{S.lost[2]=31;const d=dec(enc());return d.lost[2]===31}));
  await E(()=>{const q={};for(const s of SP)q[s.id]=18;S.lost=q;S.own={0:N(5),4:N(5),8:N(5)};S.coin=5000;ACT.gacha();ACT.pull(5);return 1});
  await g.waitForSelector('.g5',{timeout:8000});await W(700);await g.screenshot({path:'lo3.png'});
  ok('召喚でも復帰',await E(()=>/Lv18で復帰/.test(modal.innerText)&&$$('.g5c i').every(n=>n.scrollWidth<=n.clientWidth+1)));
  await b.close();
})().catch(e=>{console.log('NG 停止',e.message.slice(0,300));process.exit(1)});
