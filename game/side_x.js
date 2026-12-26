// 外伝17〜22の主の癖の試験（side_t.js から読みこむ）
// 手札の先頭を札sにして使う。o：数字、持ち主、共鳴させるか
const H=E=>({play:(s,o={})=>E(async([s,o])=>{B.busy=0;B.sel=-1;B.en=9;while(B.h.length<2)drawC(1);const k=B.h[0];k.s=s;k.fz=k.th=k.sl=0;if(o.pip)k.pip=o.pip;if(o.o!=null)k.o=o.o;B.ue=[];B.die=o.free?k.pip:k.pip%6+1;const h=B.es[0].hp,p=S.run.hp;await playC(0);upd();return[h-B.es[0].hp,p-S.run.hp,$('.blm').textContent]},[s,o]),
end:(o={})=>E(async o=>{const e=B.es[0];if(o.ph!=null)e.ph=o.ph;e.it={k:'gd'};S.run.hp=maxHP();B.busy=0;B.ask=1;const p=S.run.hp;await ACT.endt();const d=p-S.run.hp;S.run.hp=maxHP();upd();return d},o)});
const mk=E=>E(()=>$('.blm').textContent),snap=async(g,n,t)=>{await g.waitForTimeout(500);await g.screenshot({path:t+n+'.png'})},calm=E=>E(()=>{B.es[0].ph=0;B.px=0;return 1});
module.exports={
s16:{boss:108,name:'ロート',tro:'i1',gim:async(g,E,W,ok,n)=>{const{play,end}=H(E);
  ok('手札の数字がひとつ狙われる',await E(()=>B.am.length===1&&B.h.some(k=>k.pip===B.am[0])&&$$('.hand .gc.hdk').length>0&&/照準 \d 残すと/.test($('.blm').textContent)));await snap(g,n,'aim');
  const a=await E(()=>B.am[0]);await play('g1',{pip:a%6+1});ok('ちがう数字では残る',await E(a=>B.am[0]===a,a));
  await play('g1',{pip:a});ok('その数字でよけられる',await mk(E)==='照準なし');ok('よければ撃たれない',await end()===0);
  const d=await end();ok('残すと狙撃される',d===await E(()=>shot_()),d);
  await end({ph:1});ok('後半は2つ',await E(()=>B.am.length===2));await play('w1');ok('弱点ではずれる',await mk(E)==='照準なし');
  ok('倒れはしない',await E(()=>{S.run.hp=5;B.am=[1,2];altE();const r=S.run.hp;S.run.hp=maxHP();return r===1}));await calm(E)}},
s17:{boss:109,name:'アルマンド',tro:'i2',gim:async(g,E,W,ok,n)=>{const{play,end}=H(E),wp=()=>E(()=>B.es[0].wp.length);
  ok('はじめに武装ひとつ',await wp()===1);await end();ok('ふえる',await wp()===2);
  const v=await E(()=>{const e=B.es[0],k={...B.h[0],s:'f3'},w=e.wp,i=e.it;e.it={k:'at',m:1,h:1};e.wp=[2];const a=[val(k,e),idmg(e)];e.wp=[0,1];const b=[val(k,e),idmg(e)];e.wp=w;e.it=i;return[b[0]/a[0],b[1]/a[1]]});ok('鉄板と大砲の効き目',Math.abs(v[0]-.8)<.06&&Math.abs(v[1]-1.2)<.06,v.join());
  ok('噴射器で回数がふえる',await E(()=>{const e=B.es[0],w=e.wp,i=e.it;e.wp=[2];e.it={k:'at',m:1,h:1};altI();const r=e.it.h===2;e.wp=w;e.it=i;return r}));
  await play('i1');ok('弱点で最新がはずれる',await wp()===1);await play('i1');ok('1ターンに1回だけ',await wp()===1);
  await end();await end();ok('三つそろうと予告',await wp()===3&&/次は一斉砲撃/.test(await mk(E)),await mk(E));await snap(g,n,'arm');
  await end();ok('一斉砲撃で空になる',await wp()===0&&await E(()=>B.es[0].it.k==='big'&&B.es[0].it.m===2.4&&/一斉砲撃/.test($('.blm').textContent)));
  await end({ph:1});ok('後半は2つずつ',await wp()===2);await calm(E)}},
s18:{boss:110,name:'アビサル',tro:'i3',gim:async(g,E,W,ok,n)=>{const{play,end}=H(E),dp=()=>E(()=>B.es[0].dp);
  ok('深さ1から',await dp()===1&&/コスト4まで/.test(await mk(E)));await end();await end();ok('深く潜る',await dp()===3&&/コスト2まで/.test(await mk(E)),await mk(E));await snap(g,n,'deep');
  const c=await E(()=>SK.g1.c),z=await play('g1',{free:1});ok('共鳴なら0コストで安全',z[1]===0&&/コスト2まで/.test(z[2]),z.join());
  let s=0,r=0;for(let i=0;i<4;i++){r+=(await play('g1'))[1];s+=c}ok('こえたぶんだけ傷',r===Math.max(0,s-2)*await E(()=>prs_()),[r,s].join());
  ok('圧の印',await E(()=>{B.en=9;B.die=1;while(B.h.length<2)drawC(1);B.h.forEach(k=>{k.s='g1';k.pip=3});upd();return $$('.hand .gc.jd').length>0}));
  await play('t1',{free:1});ok('弱点で2浮く',await dp()===1);await play('t1',{free:1});ok('1ターンに1回だけ',await dp()===1);
  await end({ph:1});ok('後半は2ずつ',await dp()===3);await end();ok('深さは4まで',await dp()===4);await calm(E)}},
s19:{boss:111,name:'ヴェレーナ',tro:'i4',gim:async(g,E,W,ok,n)=>{const{play,end}=H(E),px=()=>E(()=>B.px||0),fv=()=>E(()=>B.fv),ot=()=>E(()=>PT().find(i=>i!==B.fv));
  ok('お気に入りが決まる',await E(()=>PT().includes(B.fv)&&$('.blm').textContent.includes(SP[B.fv].n)));await snap(g,n,'jeal');
  const f=await fv(),o=await ot();
  await play('g1',{o:f});ok('お気に入りではたまらない',await px()===0);await play('g1',{o:-1});ok('主人公の札でもたまらない',await px()===0);
  await play('g1',{o});await play('g1',{o});ok('ほかの札で毒',await px()===2);
  const v=await E(()=>{const e=B.es[0],k={...B.h[0],s:'f3',o:B.fv},a=val(k,e),s=B.fv;B.fv=-9;const b=val(k,e);B.fv=s;return a/b});ok('効き目1.2倍',Math.abs(v-1.2)<.06,v);
  const w=await E(()=>pxD()),d=await end();ok('終わりに毒が効き、残る',d===w&&await px()===2,[d,w].join());ok('お気に入りは入れかわる',await fv()!==f);
  await E(()=>{B.px=5;return 1});await play('f1',{o:await fv()});ok('弱点で3つ抜ける',await px()===2);
  await end({ph:1});await play('g1',{o:await ot()});ok('後半は2つずつ',await px()===4);await calm(E)}},
s20:{boss:112,name:'セラフィナ',tro:'i5',gim:async(g,E,W,ok,n)=>{const{play,end}=H(E),wg=()=>E(()=>B.es[0].wg);
  ok('翼は6枚',await wg()===6&&/-60%/.test(await mk(E)));await snap(g,n,'wing');
  await play('g1');ok('ふつうの札では落ちない',await wg()===6);await play('g1',{free:1});ok('共鳴で1枚',await wg()===5);await play('w1');ok('弱点で2枚',await wg()===3);
  const v=await E(()=>{const e=B.es[0],k={...B.h[0],s:'f3'},w=e.wg,r=[6,3,0].map(i=>{e.wg=i;return val(k,e)});e.wg=w;return r});ok('効き目',Math.abs(v[0]/v[1]-4/7)<.06&&Math.abs(v[2]/v[1]-2)<.1,v.join());
  await play('w1',{free:1});ok('すべて落ちると地に下りる',await wg()===0&&/地に下り/.test(await mk(E)));await snap(g,n,'fall');
  await end();ok('次のターンも地上',await wg()===0);await end();ok('そのあと6枚にもどる',await wg()===6);
  await play('g1',{free:1});await play('g1',{free:1});await end({ph:1});ok('後半は毎ターン1枚もどる',await wg()===5);await calm(E)}},
s21:{boss:113,name:'ティラリス',tro:'i6',gim:async(g,E,W,ok,n)=>{const{play,end}=H(E);
  ok('命令がひとつ出る',await E(()=>B.es[0].dc.length===1&&$('.blm').textContent.includes(DCR[B.es[0].dc[0]][0])));await snap(g,n,'cmd');
  const set=d=>E(d=>{const e=B.es[0];e.dc=d;B.bk=0;B.uc=0;B.lp=0;B.le=-1;upd();return e.a},d),up=a=>E(a=>Math.abs(B.es[0].a/a-1.1)<.001&&B.bk===1,a);
  let a=await set([3]);ok('禁の印',await E(()=>{B.en=9;B.h[0].pip=3;upd();return $$('.hand .gc.jd').length>0}));
  await play('g1',{pip:2});await play('g1',{pip:4});ok('守れば上がらない',await E(a=>B.es[0].a===a&&!B.bk,a));
  await end();ok('次のターンにすき',await E(()=>B.op===1&&/1\.35倍/.test($('.blm').textContent)));
  a=await set([3]);await play('g1',{pip:3});ok('そむくと攻撃+10%',await up(a));await play('g1',{pip:5});ok('1ターンに1回だけ',await up(a));
  await end();ok('そむいたらすきはない',await E(()=>!B.op));
  a=await set([3]);await play('c1',{pip:3});ok('弱点なら許される',await E(a=>B.es[0].a===a&&!B.bk&&B.es[0].dc.length===0,a));
  const q=async(d,l)=>{await set([d]);for(const p of l)await play('g1',{pip:p});return E(()=>!!B.bk)};
  ok('小さい順',!await q(0,[2,5])&&await q(0,[5,2]));ok('札は三枚まで',!await q(2,[2,2,2])&&await q(2,[2,2,2,2]));ok('同じ属性',await q(1,[2,3]));
  await end({ph:1});ok('後半は2つ',await E(()=>B.es[0].dc.length===2));await calm(E)}}};
Object.assign(module.exports,require('./side_y.js')(H,mk,snap,calm));
