// 外伝23〜28の主の癖の試験（side_t.js から読みこむ）。play・end は side_x.js と同じもの
// 主の守りに防がれないよう、使う前に防御を消す
module.exports=(H0,mk,snap,calm)=>{const H=E=>{const h=H0(E);return{...h,play:async(s,o)=>{await E(()=>{B.es[0].bl=0;return 1});return h.play(s,o)}}};return{
s22:{boss:114,name:'ノワルー',tro:'i7',gim:async(g,E,W,ok,n)=>{const{play,end}=H(E),be=()=>E(()=>B.es[0].be.length);
  ok('手札を1枚のむ',await be()===1&&/おなかに1枚/.test(await mk(E)));await snap(g,n,'be');await end();ok('ふえていく',await be()===2);
  const v=await E(()=>{const e=B.es[0],w=e.be,i=e.it;e.it={k:'at',m:1,h:1};e.be=[];const a=idmg(e);e.be=[1,2,3,4,5];const b=idmg(e);e.be=w;e.it=i;return b/a});ok('攻撃が上がる',Math.abs(v-1.4)<.06,v);
  await play('f1');ok('弱点ではきだす',await be()===0&&await E(()=>B.h.filter(k=>k.sp).length===2&&$$('.hand .gc.hdk').length>=2));await snap(g,n,'sp');
  ok('もどった札は1.3倍',await E(()=>Math.abs(mz(B.h.find(k=>k.sp))-1.3)<.001));
  await end();ok('強いのはそのターンだけ',await E(()=>[...B.h,...B.dr,...B.di].every(k=>!k.sp)));
  await end({ph:1});ok('後半は2枚',await be()===3,await be());
  ok('札はなくならない',await E(()=>B.h.length+B.dr.length+B.di.length+B.es[0].be.length===deck().length));
  for(let i=0;i<2;i++)await end({ph:1});ok('6枚まで',await be()===6&&await E(()=>B.h.length>=2));await play('f1');await calm(E)}},
s23:{boss:115,name:'ドルチェッロ',tro:'i8',gim:async(g,E,W,ok,n)=>{const{play,end}=H(E),ow=()=>E(()=>B.es[0].ow||0),en=x=>E(async x=>{B.en=x;B.busy=0;const k=B.h[0];k.s='g1';k.pip=1;k.fz=0;B.die=2;await playC(0);upd();return 1},x);
  ok('エナジーが2つ多い',await E(()=>B.en>=5)&&await mk(E)==='ツケなし');await en(3);ok('自分のぶんならツケなし',await ow()===0);
  ok('ツケの印',await E(()=>{B.en=2;B.h.forEach(k=>{k.s='g1';k.pip=3});B.die=1;upd();return $$('.hand .gc.jd').length>0&&/ツケ/.test($('.hand').textContent)}));await snap(g,n,'ow');
  await en(2);ok('借りるとたまる',await ow()===1);await en(1);ok('もうひとつ',await ow()===2&&/攻撃\+20%/.test(await mk(E)));await end();ok('残る',await ow()===2);
  const v=await E(()=>{const e=B.es[0],w=e.ow,i=e.it;e.it={k:'at',m:1,h:1};e.ow=0;const a=idmg(e);e.ow=10;const b=idmg(e);e.ow=w;e.it=i;return b/a});ok('攻撃が上がる',Math.abs(v-2)<.06,v);
  await play('c1');ok('弱点で帳消し',await ow()===0);await end({ph:1});await en(2);ok('後半は2つずつ',await ow()===2);await calm(E)}},
s24:{boss:116,name:'リヴァージュ',tro:'i9',gim:async(g,E,W,ok,n)=>{const{play,end}=H(E),bo=()=>E(()=>B.es[0].bo||0);
  await E(()=>{B.es[0].bl=0;return 1});ok('はじめは空',await mk(E)==='瓶は空っぽ');
  let a=await play('i3');const b1=await bo();ok('最初の札は瓶に入る',a[0]===0&&b1>0,[a,b1].join());await snap(g,n,'bo');a=await play('i1');ok('2枚目は届く',a[0]>0&&await bo()===b1);
  await end();await play('p2');const b2=await bo();ok('何度も当たる札は、まるごと入る',b2>b1&&await E(()=>B.bq.length===1),[b1,b2].join());
  a=await play('w1');const r=Math.round(b2*1.4);ok('弱点で割れて1.4倍',await bo()===0&&a[0]>r&&/空っぽ/.test(a[2]),[a[0],r].join());
  a=await play('i1');ok('突いたターンはもう入らない',a[0]>0&&await bo()===0);
  await end({ph:1});await play('i1');await play('i1');a=await play('i1');ok('後半は2枚',a[0]>0&&await E(()=>B.bq.length===2));await calm(E)}},
s25:{boss:117,name:'アハト',tro:'ia',gim:async(g,E,W,ok,n)=>{const{play,end}=H(E);
  ok('ノルマが出る',await E(()=>B.nq>=3&&B.nq<=4&&$('.blm').textContent===`ノルマ 0/${B.nq}枚`));await snap(g,n,'nq');
  const v=await E(()=>{const e=B.es[0],k={...B.h[0],s:'t3'},u=B.uc,a=val(k,e);B.uc=B.nq;const b=val(k,e);B.uc=u;return b/a});ok('届くと1.25倍',Math.abs(v-1.25)<.05,v);
  const f=(q,it)=>E(([q,it])=>{B.nq=3;B.wq=0;B.uc=q;B.es[0].it=it;altE();return B.es[0].it},[q,it]);
  ok('届かないと1回ふえる',(await f(2,{k:'at',m:1,h:1})).h===2);ok('守りも攻撃になる',(await f(0,{k:'gd'})).k==='at');ok('届けばふえない',(await f(3,{k:'at',m:1,h:1})).h===1);
  await end();await E(()=>{B.nq=3;return 1});for(let i=0;i<2;i++)await play('g1');ok('あと1枚で達成の印',await E(()=>/達成/.test($('.hand').textContent)));await play('g1');ok('達成',/達成 1\.25倍/.test(await mk(E)));
  await end();await play('i1');ok('弱点で免除',/達成 1\.25倍/.test(await mk(E)));await end({ph:1});ok('後半は1枚ふえる',await E(()=>B.nq>=4));await calm(E)}},
s26:{boss:118,name:'カンパーナ',tro:'ib',gim:async(g,E,W,ok,n)=>{const{play,end}=H(E),d=await E(()=>belD());
  ok('はじめは6回',/^鐘6回/.test(await mk(E)));await play('g1',{pip:5});await play('g1',{pip:2});ok('最後の数字になる',/^鐘2回/.test(await mk(E)));await snap(g,n,'bel');
  ok('その回数だけ傷',await end()===2*d);ok('使わなければ6回',await end()===6*d);
  await play('c1',{pip:6});ok('弱点で止まる',await mk(E)==='鐘は鳴らない'&&await end()===0);
  await end({ph:1});await play('g1',{pip:5});await play('g1',{pip:3});ok('後半は2枚の合計',/^鐘8回/.test(await mk(E))&&await end()===8*d);
  ok('倒れはしない',await E(()=>{S.run.hp=5;B.wq=0;B.lx=[6,6];altE();const r=S.run.hp;S.run.hp=maxHP();return r===1}));await calm(E)}},
s27:{boss:119,name:'オーロージュ',tro:'ic',gim:async(g,E,W,ok,n)=>{const{play,end}=H(E),st=()=>E(()=>[B.es[0].hp,B.es[0].nd||0]);
  await E(()=>{const e=B.es[0];e.h0=e.hp=Math.round(e.max*.95);e.po=0;return 1});const h=(await st())[0],a=await play('i3'),c=await play('f3'),L=a[0]+c[0];
  ok('巻きもどりの予告',(await mk(E)).includes('終わりに+'+Math.round(L*.4)),await mk(E));await snap(g,n,'rw');
  await end();ok('40%もどる',(await st())[0]===h-L+Math.round(L*.4),[h,L,await st()].join());
  const k=(await st())[0];await play('t1');ok('弱点で針が進む',(await st())[1]===1&&/巻きもどらない/.test(await mk(E)));await play('t1');ok('1ターンに1回だけ',(await st())[1]===1);
  const z=(await st())[0];await end();ok('そのターンは巻きもどらない',(await st())[0]===z&&z<k);
  const v=await E(()=>{const e=B.es[0],q={...B.h[0],s:'f3'},w=e.nd;e.nd=0;const a=val(q,e);e.nd=3;const b=val(q,e);e.nd=w;return b/a});ok('針3つで1.3倍',Math.abs(v-1.3)<.05,v);
  ok('針は3つまで動く',await E(()=>{for(let i=0;i<4;i++){B.wq=0;altW()}return B.es[0].nd===3}));await end();ok('針は3つまで',(await st())[1]===3);
  await end({ph:1});const y=(await st())[0],m=(await play('f1'))[0];await end({ph:1});ok('後半は70%',(await st())[0]===y-m+Math.round(m*.7),[y,m,await st()].join());await calm(E)}}}};
