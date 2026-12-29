// 外伝の試験：開放、一覧、会話、固定編成、中断と再開、操り糸、踏破と報酬、敗北
const {chromium}=require('playwright');
const run=async(b,n,w,h)=>{
  const g=await b.newPage({viewport:{width:w,height:h}});
  const W=t=>g.waitForTimeout(t),E=(f,a)=>g.evaluate(f,a);
  let c=0;
  g.on('pageerror',e=>console.log('ERR',n,e.message.slice(0,200)));
  const ok=(t,v,x='')=>console.log(v?'OK':'NG',n,t,v?'':x);
  const shot=async(t=450)=>{await W(t);c++;await g.screenshot({path:'sd'+n+c+'.png'})};
  const seen=[];
  const talk=async first=>{
    for(let k=0;k<20;k++){
      const s=await E(()=>{
        const o=$('.scn',modal);if(!o)return null;
        const x=$('.box',modal),r=x.getBoundingClientRect(),m=$('.cast .on',modal);
        return{t:x.textContent,over:x.scrollHeight>x.clientHeight+1||r.bottom>innerHeight||r.top<0,on:m?+m.dataset.w:null,n:$('.nmw',modal).textContent};
      });
      if(!s)return k;
      seen.push(s);if(k===first)await shot(300);
      await g.mouse.click(w/2,h-60);await W(60);
    }
    return 99;
  };
  try{
    await g.goto('file://'+__dirname+'/../midnight-dice.html');await W(300);
    ok('はじめは開いていない',await E(()=>{S.intro=1;for(const t of TRO)S.tro[t[0]]=1;S.sd=undefined;save();S=norm(JSON.parse(localStorage.getItem(KEY)));hub();ACT.stages();return !$('.stt')&&!sdNew()&&typeof S.sd==='object'}));
    await E(()=>{S.clear=1;S.own[41]=N(3);S.own[0].lv=9;S.tro.g1=0;S.tut={b:1,n:1,bt:1,tw:1,cn:1,bs:1,ko:1};save();hub()});
    ok('三人がそろうまで開かない',await E(()=>{S.dex[41]=2;S.dex[48]=1;hub();stT=1;ACT.stages();return !sdNew()&&!!$('.stg.sd.lock')&&!$('.stg.sd .nxt')&&/1\/3/.test(scr.innerText)&&$$('.stg.sd[data-v=s0] .ptr .no').length===2}));await shot(500);
    await g.click('.stg.sd');await shot();
    ok('会いかたの案内',await E(()=>/ウツロ鎧/.test(modal.innerText)&&/まだ/.test(modal.innerText)&&$$('.whr',modal).length===2&&$('.ov',modal).scrollWidth<=$('.ov',modal).clientWidth&&!S.run));
    await g.click('#modal .btn.r');
    ok('手放した仲間も数える',await E(()=>{S.dex[48]=2;S.dex[46]=2;const r=!S.own[48]&&!S.own[46]&&sdOpen('s0')&&sdNew();stT=0;hub();return r}));
    ok('踏破ずみなら開いたまま',await E(()=>{const d=S.dex;S.dex={0:2};S.sd.s0=1;const r=sdOpen('s0');S.dex=d;S.sd={};return r&&sdOpen('s0')}));
    ok('アジトに印',await E(()=>/外伝あり/.test(scr.innerText)));
    await g.click('[data-a=stages]');await W(300);await shot();
    await g.click('.stt button:nth-child(2)');await shot();
    ok('一覧と姿かくし',await E(()=>!!$('.stg.sd .slh')&&/編成固定/.test(scr.innerText)));
    await g.click('.stg.sd');await shot();
    ok('説明が収まる',await E(()=>{const o=$('.ov',modal);return o.scrollWidth<=o.clientWidth}));
    await g.click('#modal .btn.r');await W(1100);
    const n0=await talk(2);ok('始まりの会話9つ',n0===9,n0);
    ok('三人の固定編成',await E(()=>PT().join()==='41,48,46'&&deck().filter(k=>k.o>=0).length===15&&S.party.join()==='0,4,8'&&S.own[41].lv===3&&S.run.hp===maxHP()));
    await shot(200);
    const mx=await E(()=>maxHP());
    await E(()=>wipe(hub));await W(900);
    ok('アジトでは自分の編成',await E(m=>PT().join()==='0,4,8'&&maxHP()!==m&&/つづき/.test(scr.innerText),mx));
    await E(()=>{S.coin=1000;ACT.train(41)});ok('自分の仲間は特訓できる',await E(()=>S.own[41].lv===4));
    await E(()=>save());await g.reload();await W(300);
    await E(()=>{hub();ACT.stages()});await W(200);
    ok('再開ボタン',await E(()=>/つづきから：ほどけない人形館/.test(scr.innerText)));
    ok('引き継ぎコード',await E(()=>{const d=dec(enc());return !!d&&d.run.st==='s0'&&!!d.sd}));
    await g.click('[data-a=resume]');await W(1000);
    ok('再開しても三人',await E(m=>PT().join()==='41,48,46'&&maxHP()===m,mx));
    await E(()=>{const r=S.run;r.pos=r.ns.length-1;r.hp=maxHP();window.P=settle();return 1});await W(500);
    const nb=await talk(1);ok('主の前の会話',nb===5,nb);await W(1500);await shot(1500);
    ok('糸で1枚縛られる',await E(()=>B.h.filter(k=>k.th).length===1&&!!$('.gc.th')));
    ok('縛られた札は使えない',await E(async()=>{const i=B.h.findIndex(k=>k.th),e=B.en,z=B.h.length;await playC(i);return B.h.length===z&&B.en===e}));
    ok('弱点で切れる',await E(async()=>{B.en=9;const k=B.h.find(q=>!q.th);k.s='c1';await playC(B.h.indexOf(k));return B.h.every(q=>!q.th)}));
    await E(()=>{S.run.hp=maxHP();B.es[0].hp=Math.floor(B.es[0].max*.4);B.ask=1;ACT.endt();return 1});await W(4200);
    ok('後半は2枚',await E(()=>!!B&&B.es[0].ph===1&&B.h.filter(k=>k.th).length===2),await E(()=>JSON.stringify(B&&[B.es[0].ph,B.h.map(k=>k.th),B.turn])));
    await shot(200);
    const own=await E(()=>[S.own[0].xp+S.own[0].lv*1000,S.coin]);
    await E(()=>{B.es[0].hp=0;B.busy=1;win();return 1});await W(900);await shot(200);
    await g.click('#modal .btn.r');await W(900);
    const n1=await talk(6);ok('終わりの会話10',n1===10,n1);
    ok('台詞がすべて箱に収まる',seen.length===24&&seen.every(s=>!s.over),JSON.stringify(seen.filter(s=>s.over)));
    const NM={41:'ゼンマイ姫',48:'ウツロ鎧',46:'イトマキ',50:'マリエッタ'};
    ok('話し手の表示',seen.every(s=>s.on==null||s.n===NM[s.on]));
    await shot(500);
    ok('マリエッタが仲間入り',await E(()=>!!S.own[50]&&S.dex[50]===2&&S.sd.s0===1&&!S.run&&/仲間になった/.test(modal.innerText)));
    ok('経験値は自分の編成へ',await E(o=>S.own[0].xp+S.own[0].lv*1000>o[0]&&S.coin>o[1]+500,own));
    await g.click('#modal .btn.r');await W(1300);
    ok('アジトへ戻り実績',await E(()=>mode==='hub'&&!!$('.menu')&&S.tro.g1===1));
    await E(()=>{S.own[50].lv=28;ACT.noct(50)});await shot(300);
    await E(()=>{ACT.dexi(50);return 1});await shot(300);await E(()=>ACT.ans(1));
    await E(()=>{stT=1;ACT.stages()});await shot(300);
    await g.click('.stg.sd');await W(200);
    ok('読み返しボタン',await E(()=>$$('#modal .btn').length)===3);
    await g.click('#modal .btn.k');await W(200);for(let i=0;i<3;i++){await g.click('.skp');await W(100)}
    ok('とばせる',await E(()=>!modal.classList.contains('on')&&!keep_));
    await E(async()=>{newRun('s0');await wipe(board);S.run.pos=S.run.ns.length-1;lose();return 1});await W(400);
    ok('敗北の助言',await E(()=>/操り糸/.test(modal.innerText)&&/ほどけない人形館/.test(modal.innerText)));await shot(200);
    await E(()=>ACT.ans(1));await W(1000);
    ok('すぐ再挑戦',await E(()=>!!S.run&&S.run.st==='s0'&&PT().length===3&&S.run.hp===maxHP()));
    ok('ふつうの夜は元どおり',await E(async()=>{await wipe(hub);newRun(0);await wipe(board);return PT().join()==='0,4,8'&&S.run.hp===maxHP()&&!sideS()}));
    ok('もう一度踏破で共鳴',await E(()=>{const p=S.own[50].plus;gain(50,1);return S.own[50].plus===p+1}));
  }catch(e){console.log('NG',n,'停止',e.message.slice(0,300))}
};
// 2本目以降の外伝：会話、固定編成、主の癖、踏破と仲間入り
const X={s1:{boss:51,name:'プリムラ',tro:'g2',gim:async(g,E,W,ok,n)=>{
  ok('回復の量が出る',await E(()=>/回復\d+/.test($('.blm').textContent)));
  const r=await E(async()=>{B.es[0].hp-=300;const h=B.es[0].hp;S.run.hp=maxHP();B.wh=0;B.ask=1;await ACT.endt();return[h,B.es[0].hp,blm(B.es[0])]});
  ok('突かないと回復',r[1]===r[0]+r[2],r.join());
  const q=await E(async()=>{const k=B.h[0];k.s='i1';B.en=9;B.sel=-1;await playC(0);const h=B.es[0].hp,t=$('.blm').textContent;S.run.hp=maxHP();B.ask=1;await ACT.endt();return[h,B.es[0].hp,t]});
  ok('突くと回復しない',q[0]===q[1]&&q[2]==='回復なし',q.join());
  const v=await E(async()=>{const e=B.es[0],k=B.h[0];k.s='i1';e.bl=999;B.wh=0;B.en=9;B.sel=-1;const h=e.hp;await playC(0);const z=[h,e.hp,B.wh,$('.blm').textContent];e.bl=0;upd();return z});
  ok('防がれても、弱点を突けば数える',v[0]===v[1]&&v[2]===1&&v[3]==='回復なし',v.join());
  ok('後半は増える',await E(()=>{const e=B.es[0],a=blm(e);e.ph=1;const b=blm(e);e.ph=0;return b>a}));
}},s2:{boss:52,name:'カルーセラ',tro:'g3',gim:async(g,E,W,ok,n)=>{
  const f=p=>E(async p=>{B.es[0].ph=p;B.en=9;const k=B.h[0];k.s='g1';const a=B.h.slice(1).map(q=>q.pip);await playC(0);const z=B.h.slice(0,a.length).map(q=>q.pip);B.es[0].ph=0;return a.length>0&&a.every((v,i)=>z[i]===(v-1+(p?2:1))%6+1)},p);
  ok('札を使うと数字が進む',await f(0));ok('後半は2つ進む',await f(1));
}},s3:{boss:53,name:'アペリーナ',tro:'g4',gim:async(g,E,W,ok,n)=>{
  const f=(p,keep)=>E(async([p,keep])=>{const e=B.es[0];e.ph=p;e.hp=e.max-500;e.po=0;B.h=B.h.slice(0,keep);upd();const t=$('.blm').textContent,h=e.hp,w=eatH(e),m=eat(e);S.run.hp=9999;B.ask=1;await ACT.endt();const z=[h,e.hp,w,m,t,B.h.length+B.di.length+B.dr.length];e.ph=0;return z},[p,keep]);
  const a=await f(0,5);ok('残すと1枚食べて回復',a[3]===1&&a[1]===a[0]+a[2]&&/^おかわり\d+$/.test(a[4]),a.join());
  const c=await f(1,5);ok('後半は2枚食べる',c[3]===2&&c[1]===c[0]+c[2]&&c[2]===a[2]*2,c.join());
  ok('食べた札は捨て札へ戻る',a[5]===c[5],a[5]+','+c[5]);
  const z=await f(0,0);ok('使い切れば回復しない',z[0]===z[1]&&z[4]==='おかわりなし',z.join());await E(()=>{S.run.hp=maxHP();upd()});
}},s4:{boss:54,name:'ライゴウ',tro:'g5',gim:async(g,E,W,ok,n)=>{
  const f=(p,l)=>E(async([p,l])=>{const e=B.es[0];e.ph=p;e.hp=e.max;e.bl=0;e.dn=0;B.ue=[];B.di.push(...B.h.splice(4));while(B.h.length<4)drawC(1);const out=[];B.h.forEach((k,i)=>{k.s=l[i]||'g2';k.pip=1;k.hot=0;k.fz=0});for(let i=0;i<l.length;i++){B.en=9;B.lp=6;B.cn=0;e.dn=0;e.gd=3;const k=B.h.find(q=>q.s===l[i]);B.die=6;const u=B.ue;B.ue=[];const full=val(k,e);B.ue=u;upd();const tag=!!$$('.hand .gc').find(c=>+c.dataset.u===k.u&&c.textContent.includes('半減'));const h=e.hp;await playC(B.h.indexOf(k));out.push([full,h-e.hp,tag])}e.ph=0;return out},[p,l]);
  const hf=a=>Math.abs(a[1]-a[0]/2)<=1&&a[2],fu=a=>a[1]===a[0]&&!a[2];
  const a=await f(0,['f1','f1','w1','f1']);ok('続けると半分、はさむと戻る',fu(a[0])&&hf(a[1])&&fu(a[2])&&fu(a[3]),JSON.stringify(a));
  const c=await f(0,['w1','g1','w1']);ok('援の札でも戻る',fu(c[0])&&fu(c[2]),JSON.stringify(c));
  const d=await f(1,['f1','w1','f1']);ok('後半は使った属性すべて',fu(d[0])&&fu(d[1])&&hf(d[2]),JSON.stringify(d));
  ok('見切りの印',await E(()=>{const e=B.es[0];e.ph=1;upd();const t=$('.blm').textContent;e.ph=0;return /炎/.test(t)&&/風/.test(t)}));
}},s5:{boss:55,name:'ユスティス',tro:'g6',gim:async(g,E,W,ok,n)=>{
  ok('はじめは数字1つ、手札にある',await E(()=>B.jd.length===1&&B.h.some(jd_)&&$('.blm').textContent.includes(B.jd[0])));
  const f=(hp,sin)=>E(async([hp,sin])=>{const k=B.h[0];k.s='g1';B.jd=[sin?k.pip:k.pip%6+1];B.en=9;S.run.hp=hp;upd();const m=$$('.hand .gc.jd').some(c=>+c.dataset.u===k.u);await playC(0);return[hp-S.run.hp,jdH(),m]},[hp,sin]);
  const a=await f(100,1);ok('罪の札は傷を負う',a[0]===a[1]&&a[2],a.join());
  const c=await f(100,0);ok('ほかの札は負わない',c[0]===0&&!c[2],c.join());
  const d=await f(3,1);ok('倒れはしない',d[0]===2,d.join());
  ok('後半は2つ',await E(async()=>{const e=B.es[0];e.ph=1;e.bl=0;S.run.hp=9999;B.ask=1;await ACT.endt();const z=B.jd.length;e.ph=0;S.run.hp=maxHP();upd();return z===2}));
}},s6:{boss:56,name:'シランス',tro:'g7',gim:async(g,E,W,ok,n)=>{
  const f=(p,wk)=>E(async([p,wk])=>{const e=B.es[0];e.ph=p;e.hp=e.max;B.uc=0;B.wh=0;upd();const u=[];let c=0;const tx=()=>$('.st',$$('.en')[0]).textContent;u.push(tx());for(let i=0;i<6;i++){B.busy=0;B.en=9;while(B.h.length<3)drawC(1);if(B.h.length<3)break;const k=B.h[0];k.s=wk&&i===0?'t1':'g1';k.th=k.fz=0;upd();const z=B.uc;await playC(0);if(B.uc>z)c++;u.push(tx())}upd();const r=[c,u,!!$$('.hand .gc').length&&$$('.hand .gc').every(q=>q.textContent.includes('消')),$('.endt').classList.contains('go')];e.ph=0;return r},[p,wk]);
  const a=await f(0,0);ok('4枚で音が消える',a[0]===4&&a[2]&&a[3]&&/あと4枚/.test(a[1][0])&&/消音/.test(a[1][4]),JSON.stringify(a));
  const c=await f(1,0);ok('後半は3枚',c[0]===3&&/あと3枚/.test(c[1][0]),JSON.stringify(c));
  await shotM(g,n);
  const d=await f(0,1);ok('弱点を突けば外れる',d[0]>4&&!d[2]&&/音が戻った/.test(d[1][1]),JSON.stringify(d));
  ok('次のターンは数え直す',await E(async()=>{S.run.hp=9999;B.busy=0;B.ask=1;await ACT.endt();const z=B.uc===0&&!B.wh&&/あと4枚/.test($('.st',$$('.en')[0]).textContent);S.run.hp=maxHP();upd();return z}));
}},s7:{boss:57,name:'ポスティーノ',tro:'g8',gim:async(g,E,W,ok,n)=>{
  const see=()=>E(()=>{upd();const c=$$('.hand .gc');return[B.h.filter(k=>k.sl).length,B.h.every(k=>{const q=c.find(x=>+x.dataset.u===k.u).textContent;return k.sl?q.includes('封')&&!q.includes(SK[k.s].n):q.includes(SK[k.s].n)}),B.h.length]});
  const a=await see();ok('2枚が封筒に入る',a[0]===2&&a[1],a.join());
  ok('選んでも中身は出ない',await E(()=>{B.busy=0;const i=B.h.findIndex(k=>k.sl),k=B.h[i],o=k.s;k.s='f3';ACT.card(k.u);const t=$('.info').textContent,p=pred(k,B.es[0],0);k.s=o;B.sel=-1;upd();return /封がされている/.test(t)&&!t.includes(SK.f3.n)&&p===0}));
  const b=await E(async()=>{B.en=9;B.busy=0;const i=B.h.findIndex(k=>k.sl),k=B.h[i];k.s='g1';const z=B.bl;await playC(i);return[B.bl>z,k.sl,B.h.filter(q=>q.sl).length]});ok('封のまま使える',b[0]&&!b[1]&&b[2]===1,b.join());
  await E(async()=>{const e=B.es[0];e.ph=1;S.run.hp=9999;B.busy=0;B.ask=1;await ACT.endt();S.run.hp=maxHP();upd();return 1});await W(400);await g.screenshot({path:'seal'+n+'.png'});
  const c=await see();ok('後半は4枚',c[0]===Math.min(4,c[2])&&c[1],c.join());
  ok('弱点で封が開く',await E(async()=>{B.en=9;B.busy=0;const k=B.h.find(q=>!q.sl);k.s='t1';k.fz=0;await playC(B.h.indexOf(k));const z=B.h.length>0&&B.h.every(q=>!q.sl);B.es[0].ph=0;return z}));
  ok('捨てた札に封は残らない',await E(async()=>{B.h.forEach(k=>k.sl=1);S.run.hp=9999;B.busy=0;B.ask=1;await ACT.endt();const z=B.h.filter(k=>k.sl).length;S.run.hp=maxHP();upd();return z===2&&B.di.concat(B.dr).every(k=>!k.sl)}));
}},s8:{boss:58,name:'カンデラ',tro:'g9',gim:async(g,E,W,ok,n)=>{
  const all=()=>E(()=>B.dr.length+B.di.length+B.h.length),end=o=>E(async o=>{const e=B.es[0];if(o.ph!=null)e.ph=o.ph;if(o.wh!=null)B.wh=o.wh;const a=e.a;e.it={k:'gd'};S.run.hp=9999;B.busy=0;B.ask=1;await ACT.endt();S.run.hp=maxHP();upd();return[B.dr.length+B.di.length+B.h.length,B.bn.length,e.a/a]},o),mk=()=>E(()=>$('.blm').textContent);
  const n0=await all();ok('最初のターンは燃えない',await E(()=>B.bn.length===0));ok('予告が出る',/焚書 1枚/.test(await mk()),await mk());
  const a=await end({wh:0});ok('1枚燃えて攻撃が上がる',a[0]===n0-1&&a[1]===1&&Math.abs(a[2]-1.04)<.001,[n0,...a].join());
  ok('山札の欄に出る',await E(()=>/燃 1/.test($('.pile').textContent)));
  await E(async()=>{B.en=9;B.busy=0;const k=B.h[0];k.s='i1';k.fz=0;await playC(0);return 1});ok('弱点で「燃えない」',/燃えない/.test(await mk()),await mk());
  const b=await end({});ok('弱点のあとは燃えない',b[1]===1&&b[0]===n0-1,b.join());
  const c=await end({wh:0,ph:1});ok('後半は2枚',c[1]===3&&c[0]===n0-3,c.join());await W(300);await g.screenshot({path:'burn'+n+'.png'});
  let d;for(let i=0;i<12;i++)d=await end({wh:0});ok('8枚は必ず残る',d[0]===8&&await E(()=>B.h.length>0&&/燃えない/.test($('.blm').textContent)),d.join());
  ok('戦闘のあとは元に戻る',await E(n=>deck().length===n,n0));await E(()=>{B.es[0].ph=0;return 1});
}},s9:{boss:59,name:'ルナリア',tro:'ga',gim:async(g,E,W,ok,n)=>{
  const st=()=>E(()=>{const e=B.es[0],h=B.h[0],k={...h,s:'i3'};const f=e.mi,r=val(k,e);e.mi=1;const z=val(k,e);const y={...e.it};e.it={k:'at',m:1,h:1};const a1=idmg(e);e.mi=f;const a2=idmg(e);e.it=y;return[moS(e),r/z,a2/a1,$('.blm').textContent]});
  const nx=()=>E(async()=>{const e=B.es[0];e.it={k:'gd'};S.run.hp=9999;B.busy=0;B.ask=1;await ACT.endt();S.run.hp=maxHP();upd();return 1});const nr=(a,b)=>Math.abs(a-b)<.08;
  const a=await st();ok('新月は半分',a[0]===0&&nr(a[1],.5)&&nr(a[2],1)&&a[3]==='新月→半月',a.join());await g.screenshot({path:'moon0'+n+'.png'});
  await nx();const b=await st();ok('半月',b[0]===1&&b[3]==='半月→満月',b.join());
  await nx();const c=await st();ok('満月は攻撃も被ダメージも上がる',c[0]===2&&nr(c[1],1.5)&&nr(c[2],1.4)&&c[3]==='満月→新月',c.join());await g.screenshot({path:'moon2'+n+'.png'});
  ok('奥義などにもかかる',await E(async()=>{const e=B.es[0],h=e.hp;e.bl=0;const z=await dmg(0,10,{raw:1,q:1});e.hp=h;upd();return z===15}));
  ok('予告どおりの数字',await E(async()=>{const e=B.es[0];e.bl=0;B.en=9;B.busy=0;const k=B.h[0];k.s='i3';k.fz=0;const p=val(k,e),h=e.hp;await playC(0);const z=h-e.hp===p;e.hp=h;upd();return z}));
  await E(()=>{const e=B.es[0];e.ph=1;e.mi=1;return 1});await nx();const d=await st();await nx();const f=await st();await nx();const q=await st();ok('後半は満月が2ターン',d[0]===2&&f[0]===2&&q[0]===0&&d[3]==='満月→満月',[d[3],f[3],q[3]].join());
  await E(()=>{B.es[0].ph=0;B.es[0].mi=0;return 1});
}},s10:{boss:60,name:'オモカゲ',tro:'gb',gim:async(g,E,W,ok,n)=>{
  const st=()=>E(()=>{const e=B.es[0],k={...B.h[0],s:'i3',pip:B.hd},b=B.hd;const v=val(k,e);B.hd=0;const z=val(k,e);B.hd=b;return[v/z,$('.blm').textContent,$$('.en')[0].classList.contains('hid')]}),nr=(a,b)=>Math.abs(a-b)<.06;
  const set=o=>E(o=>{B.hd=o.hd;B.lo=o.lo||1;B.hi=o.hi||6;B.fo=0;B.en=9;B.busy=0;B.wh=0;upd();return 1},o),use=(s,p)=>E(async([s,p])=>{const k=B.h[0];k.s=s;k.pip=p;k.fz=0;B.busy=0;B.en=9;const e=B.es[0];e.bl=0;const h=e.hp;await playC(0);const d=h-e.hp;e.hp=h;e.dn=0;e.gd=3;upd();return[B.lo,B.hi,B.fo,d]},[s,p]);
  await set({hd:4});const a=await st();ok('隠れている間は半分',nr(a[0],.5)&&a[1]==='どこかな 1〜6'&&a[2],a.join());await g.screenshot({path:'hide'+n+'.png'});
  ok('見つけていない札の見こみで、ばれない',await E(()=>{const e=B.es[0];return new Set([1,2,3,4,5,6].map(p=>{const l=B.lp;B.lp=0;const v=val({...B.h[0],s:'i3',pip:p,fz:1},e);B.lp=l;return v})).size===1}));
  const b=await use('g1',2),b2=await use('g1',6);ok('上と下のヒント',b.slice(0,3).join()==='3,6,0'&&b2.slice(0,3).join()==='3,5,0',[b,b2].join('|'));
  const c=await use('i3',4);ok('同じ数字で見つかる',c[2]===1&&nr((await st())[0],1.3)&&(await st())[1]==='見つけた！'&&!(await st())[2],c.join());await g.screenshot({path:'found'+n+'.png'});
  await E(()=>{while(B.h.length<3)drawC(1);return 1});await set({hd:5});const d=await use('f1',2),m=await st();ok('弱点で場所がわかる',d[0]===5&&d[1]===5&&!d[2]&&m[1]==='5に隠れている',[d,m].join('|'));
  ok('その数字の札に印',await E(()=>{B.h[0].pip=5;upd();return $$('.hand .gc')[0].classList.contains('hdk')&&/ここ/.test($$('.hand .gc')[0].textContent)}));await g.screenshot({path:'here'+n+'.png'});
  await set({hd:3});ok('奥義で見つかる',await E(async()=>{const e=B.es[0],h=e.hp;S.run.g=100;B.busy=0;B.all=1;await ACT.ult();const f=B.fo;e.hp=h;e.dn=0;e.gd=3;S.run.g=0;upd();return f===1}));
  await E(async()=>{const e=B.es[0];e.ph=1;e.it={k:'gd'};S.run.hp=9999;B.busy=0;B.ask=1;await ACT.endt();S.run.hp=maxHP();upd();return 1});const q=await st();ok('次のターンはまた隠れ、後半は3分の1',nr(q[0],.33)&&q[2],q.join());
  await E(()=>{B.es[0].ph=0;return 1});
}},s11:{boss:61,name:'テルミナス',tro:'gc',gim:async(g,E,W,ok,n)=>{
  const nx=()=>E(async()=>{const e=B.es[0];if(!e.tr)e.it={k:'gd'};S.run.hp=9999;B.busy=0;B.ask=1;await ACT.endt();const l=9999-S.run.hp;S.run.hp=maxHP();upd();return l}),st=()=>E(()=>{const e=B.es[0];return[e.tm,e.tr||0,e.it.k,$('.blm').textContent,$('.it').textContent]}),hit=()=>E(async()=>{B.en=9;B.busy=0;const e=B.es[0],k=B.h[0];k.s='c1';k.fz=0;const h=e.hp;e.bl=0;await playC(0);e.hp=h;if(e.gd<2)e.gd=2;upd();return 1});
  const a=await st();ok('3から始まる',a[0]===3&&/発車まで3 止める0\/2/.test(a[3]),a.join());await g.screenshot({path:'tr3'+n+'.png'});
  await hit();await nx();const b=await st();ok('弱点1枚では進む',b[0]===2,b.join());
  await hit();await hit();const c=await st();ok('2枚で停車中',/停車中/.test(c[3]),c.join());await nx();ok('数字が止まる',(await st())[0]===2);
  await nx();await nx();const d=await st();ok('0で汽車が来る',d[1]===1&&d[2]==='big'&&d[3]==='発車！'&&/汽車/.test(d[4]),d.join());await g.screenshot({path:'tr0'+n+'.png'});
  ok('表示どおりのダメージ',await E(async()=>{const e=B.es[0],w=idmg(e);B.bl=0;S.run.hp=9999;B.busy=0;B.ask=1;await ACT.endt();const l=9999-S.run.hp;S.run.hp=maxHP();upd();return l===w}));
  const f=await st();ok('また3から',f[0]===3&&!f[1],f.join());
  await nx();await nx();await nx();ok('ダウンで急停車',await E(async()=>{const e=B.es[0];if(!e.tr)return false;e.gd=1;e.dn=0;B.all=1;B.en=9;B.busy=0;const k=B.h[0];k.s='c1';k.fz=0;const h=e.hp;e.bl=0;await playC(0);const z=e.dn===1&&e.it.k==='cu';e.hp=h;upd();return z}));
  await E(()=>{B.es[0].ph=1;return 1});await nx();const q=await st();ok('後半は2から',q[0]===2,q.join());await E(()=>{B.es[0].ph=0;return 1});
}},s12:{boss:62,name:'ユメハミ',tro:'gd',gim:async(g,E,W,ok,n)=>{
  const nx=()=>E(async()=>{const e=B.es[0];e.it={k:'gd'};S.run.hp=9999;B.busy=0;B.ask=1;await ACT.endt();S.run.hp=maxHP();upd();return B.zz.slice()}),mk=()=>E(()=>$('.blm').textContent);
  ok('一人眠る',await E(()=>B.zz.length===1&&PT().includes(B.zz[0]))&&/眠り 1人/.test(await mk()),await mk());
  ok('攻撃も防御も半分',await E(()=>{const z=B.zz,k={...B.h[0],o:z[0],s:'i3'},e=B.es[0],a=val(k,e);B.zz=[];const b=val(k,e);B.zz=z;return Math.abs(a/b-.5)<.06&&mz({o:-1})===1}));
  ok('札に印',await E(()=>{B.h[0].o=B.zz[0];B.h[0].th=0;upd();const c=$$('.hand .gc')[0];return c.classList.contains('zz')&&/眠/.test(c.textContent)}));await g.screenshot({path:'zz'+n+'.png'});
  ok('表示どおりに防御が増える',await E(async()=>{const k=B.h[0];k.s='g1';k.fz=0;k.pip=1;B.lp=0;B.en=9;B.busy=0;const w=Math.round(SK.g1.bl*k.m*cm(k)*.5),b=B.bl;await playC(0);return B.bl-b===w}));
  ok('弱点で目をさます',await E(async()=>{B.en=9;B.busy=0;const e=B.es[0],k=B.h[0];k.s='c1';k.fz=0;const h=e.hp;e.bl=0;await playC(0);e.hp=h;upd();return B.zz.length===0&&!$('.hand .gc.zz')})&&/みんな起きている/.test(await mk()),await mk());
  let p=await nx(),same=0;for(let i=0;i<4;i++){const q=await nx();if(q[0]===p[0])same++;p=q}ok('続けて同じ仲間は眠らない',!same);
  await E(()=>{B.es[0].ph=1;return 1});const q=await nx();ok('後半は二人',q.length===2&&q[0]!==q[1],q.join());await g.screenshot({path:'zzz'+n+'.png'});await E(()=>{B.es[0].ph=0;return 1});
}},s13:{boss:63,name:'セコンダ',tro:'ge',gim:async(g,E,W,ok,n)=>{
  const nx=()=>E(async()=>{const e=B.es[0];e.it={k:'gd'};S.run.hp=9999;B.busy=0;B.ask=1;await ACT.endt();S.run.hp=maxHP();upd();return 1}),mk=()=>E(()=>$('.blm').textContent);
  ok('停止中の表示',/停止中/.test(await mk()),await mk());await g.screenshot({path:'st'+n+'.png'});
  let bad=0;for(let i=0;i<4;i++){await E(()=>{B.di.push(...B.h.splice(2));window._d=B.die;window._h=[...B.h];return 1});await nx();if(!await E(()=>B.die===_d&&_h.every(k=>B.h.includes(k))&&B.h.length===5))bad++}ok('出目と手札が残り、5枚まで引く',!bad,bad);
  ok('札は増えも減りもしない',await E(()=>new Set([...B.h,...B.dr,...B.di]).size===B.h.length+B.dr.length+B.di.length));
  ok('弱点で時が動く',await E(async()=>{B.en=9;B.busy=0;const e=B.es[0],k=B.h[0];k.s='t1';k.fz=0;const h=e.hp;e.bl=0;await playC(0);e.hp=h;upd();window._h=[...B.h];window._n=B.di.length;return /時が動く/.test($('.blm').textContent)}));
  await nx();ok('引き直す',await E(()=>B.st===0&&B.h.length===5&&!_h.every(k=>B.h.includes(k))));
  const a=await E(()=>{B.es[0].ph=1;upd();return B.es[0].a});await nx();ok('後半は攻撃が上がる',await E(a=>Math.abs(B.es[0].a/a-1.08)<.001,a));ok('後半の表示',/攻撃/.test(await mk()),await mk());await g.screenshot({path:'sth'+n+'.png'});
  await E(()=>{B.es[0].ph=0;return 1});
}},s14:{boss:64,name:'ファロス',tro:'gf',gim:async(g,E,W,ok,n)=>{
  const nx=()=>E(async()=>{const e=B.es[0];e.it={k:'gd'};S.run.hp=9999;B.busy=0;B.ask=1;await ACT.endt();S.run.hp=maxHP();e.it={k:'big',m:2.5,h:1};upd();return 1}),v=()=>E(()=>[$('.it').textContent,$('.it').className,$('.bh .bf').textContent,$('.blm').textContent,$$('.hand .qd').length].join('|'));
  await E(()=>{B.es[0].it={k:'big',m:2.5,h:1};upd();return 1});
  const a=await v();ok('行動が見えない',a.startsWith('？？？|it|')&&a.includes('来る？')&&a.endsWith('|闇夜|0'),a);await g.screenshot({path:'dk'+n+'.png'});
  const hit=()=>E(async()=>{B.en=9;B.busy=0;const e=B.es[0],k=B.h[0];k.s='w1';k.fz=0;const h=e.hp;e.bl=0;e.gd=3;await playC(0);e.hp=h;upd();return 1});
  await hit();const b=await v();ok('弱点で光がさす',b.includes('大技')&&!b.includes('来る？')&&b.includes('光がさす'),b);
  await nx();const c=await v();ok('次のターンも見える',c.includes('大技')&&c.includes('光がさす'),c);await nx();ok('その次は闇夜',(await v()).includes('闇夜'));
  await E(()=>{B.es[0].ph=1;upd();return 1});const d=await v();ok('後半は手札の数字も隠れる',await E(()=>$$('.hand .qd').length===B.h.length&&B.h.length>0),d);await g.screenshot({path:'dkh'+n+'.png'});
  await hit();ok('光がさすと数字も戻る',(await v()).endsWith('|0'));
  await E(()=>{B.es[0].ph=0;return 1});
}},s15:{boss:65,name:'トモリビ',tro:'gg',gim:async(g,E,W,ok,n)=>{
  const nx=()=>E(async()=>{const e=B.es[0];e.it={k:'gd'};S.run.hp=maxHP();const h=S.run.hp,w=brN()*brD();B.busy=0;B.ask=1;await ACT.endt();const l=h-S.run.hp;S.run.hp=maxHP();upd();return[l,w,brN()]}),mk=()=>E(()=>$('.blm').textContent);
  ok('1枚に火がつく',await E(()=>brN()===1&&$$('.hand .gc.br').length===1)&&/火 1枚 残すと-/.test(await mk()),await mk());await g.screenshot({path:'br'+n+'.png'});
  ok('効き目1.5倍',await E(()=>{const e=B.es[0],k={...B.h[0],s:'i3',br:0},a=val(k,e);k.br=1;return Math.abs(val(k,e)/a-1.5)<.05}));
  ok('火の札を使うと消える',await E(async()=>{B.en=9;B.busy=0;const i=B.h.findIndex(k=>k.br),k=B.h[i];k.s='p1';k.fz=0;const e=B.es[0],h=e.hp;e.bl=0;await playC(i);e.hp=h;upd();return brN()===0}));
  const a=await nx();ok('使えばやけどしない',a[0]===0&&a[2]===1,a.join());
  const b=await nx();ok('残すと表示どおりやけど',b[1]>0&&b[0]===b[1],b.join());
  ok('やけどでは倒れない',await E(async()=>{const e=B.es[0];e.it={k:'gd'};S.run.hp=2;B.busy=0;B.ask=1;await ACT.endt();const v=S.run.hp;S.run.hp=maxHP();upd();return v===1}));
  ok('弱点で火が消える',await E(async()=>{B.en=9;B.busy=0;const e=B.es[0],i=B.h.findIndex(k=>!k.br),k=B.h[i];k.s='i1';k.fz=0;const h=e.hp;e.bl=0;await playC(i);e.hp=h;upd();return brN()===0&&!$('.hand .gc.br')}));
  let bad=0;for(let i=0;i<5;i++){await nx();if(await E(()=>brN()!==1||[...B.dr,...B.di].some(k=>k.br)))bad++}ok('火は手札だけ、毎ターン1枚',!bad,bad);
  await E(()=>{B.es[0].ph=1;return 1});const c=await nx();ok('後半は2枚',c[2]===2,c.join());await g.screenshot({path:'brh'+n+'.png'});await E(()=>{B.es[0].ph=0;return 1});
}},s28:{boss:126,name:'ドロワ',tro:'j0',gim:async(g,E,W,ok,n)=>{
  const H=L=>E(L=>{const P=PT();B.busy=0;B.en=30;B.h=L.map(([s,p,o],i)=>({k:'z'+i,s,o:o==null?-1:P[o],pip:p,m:1}));B.die=1;B.es[0].bl=99999;S.run.hp=maxHP();upd()},L);
  const play=()=>E(async()=>{const z=B.h.length;await playC(0);return z-B.h.length});
  ok('一の章はルージュの癖',await E(()=>{const G=B.es[0];return G.cp===1&&G.bh===66&&B.h.some(k=>k.tmp)&&/ルージュの札 0\/2/.test($('.blm').innerText)}));
  await E(()=>{B.lx=[];B.fd=0});await H([['g1',4],['g1',2],['g1',1],['g1',5]]);
  await play();ok('小さい数字に印',await E(()=>offR(B.h[0])&&!fNo(B.h[0])&&/4以上/.test($('.blm').innerText)));
  const a0=await E(()=>idmg(B.es[0],{k:'at',m:1,h:1}));await play();
  ok('逆らうと、攻撃2倍と1.5倍',await E(a0=>B.fd===1&&Math.abs(idmg(B.es[0],{k:'at',m:1,h:1})/a0-2)<.02&&Math.abs(fiM(B.h[1])-1.5)<.01,a0));
  ok('二度目は使えない',await play()===0&&await E(()=>fNo(B.h[0])&&$$('.gc')[0].classList.contains('off')));
  await E(()=>{const G=B.es[0];G.fD=1;B.fd=0;B.lx=[];B.wq=0;G.wq=0});await H([['t1',3]]);await play();
  ok('弱点で、2倍が消える',await E(()=>B.es[0].fD===0&&!B.es[0].rl&&B.wh===1));
  ok('弱点では、借りた癖は解けない',await E(()=>{const G=B.es[0];G.ft=2;G.fw=0;cut_();return G.ft===2&&!!isG(66)}));
  await E(()=>{const G=B.es[0];G.oc=0;B.lx=[];B.fd=0;G.ft=2;G.fw=0});await H([['g1',3,0],['g1',4,0],['g1',5]]);await play();
  ok('持ち主の札1枚で1/2',await E(()=>B.es[0].oc===1&&!!isG(66)));await play();
  ok('2枚で解ける',await E(()=>B.es[0].rl===1&&!isG(66)&&B.es[0].ft===1&&/は解けた/.test($('.blm').innerText)));
  const nt=async hp=>{await E(hp=>{const e=B.es[0];e.hp=Math.round(e.max*hp);e.bl=0;B.busy=0;B.ask=1;S.run.hp=99999;B.h=[];ACT.endt();return 1},hp);await W(700);for(let i=0;i<80&&!await E(()=>!!B&&!B.busy&&B.h.length>0);i++)await W(100);await W(200)};
  await nt(.6);ok('70%で二の章、ロートの癖',await E(()=>{const G=B.es[0];return G.cp===2&&G.bh===108&&!G.ph&&!G.rl&&B.am.length===1&&!B.h.some(k=>k.tmp)}));
  await nt(.3);ok('40%で三の章',await E(()=>{const G=B.es[0];return G.cp===3&&!G.bh&&G.ph===1&&!gB(108)}));
  await E(()=>{B.lx=[4];B.fd=0});ok('同じ数字も逆らいになる',await E(()=>offR({s:'g1',pip:4})&&!offR({s:'g1',pip:5})));
  await E(()=>{B.busy=0;ACT.gim();return 1});await W(400);ok('癖の窓に三つの章',await E(()=>/一の章/.test(modal.innerText)&&/赤い照準/.test(modal.innerText)&&/HP40%以下/.test(modal.innerText)&&$('.ov',modal).scrollWidth<=$('.ov',modal).clientWidth));await g.screenshot({path:'fg'+n+'.png'});await E(()=>ACT.ans(0));await W(300);
}},s29:{boss:127,name:'ベニーノ',tro:'j1',gim:async(g,E,W,ok,n)=>{
  ok('約束が三つならぶ',await E(()=>fiQ()===1&&$$('.bet2 .c1 button').length===3));
  ok('枠が、主の名まえと手札を隠さない',await E(()=>{const a=$('.bet2').getBoundingClientRect(),b=$('.en .nm').getBoundingClientRect(),c=$('.hand').getBoundingClientRect();return a.bottom<=b.top+1&&a.bottom<=c.top&&a.top>=0}));
  ok('えらぶまで動けない',await E(async()=>{const z=B.h.length,t=B.turn;await playC(0);await ACT.endt();await ACT.ult();return B.h.length===z&&B.turn===t}));
  await E(()=>{B.es[0].fP=[0,1,2];upd()});await g.click('.bet2 button:nth-child(2)');await W(200);
  ok('えらぶと枠が消える',await E(()=>!$('.bet2')&&B.es[0].fC.join()==='1'));
  ok('約束の判定',await E(()=>{const f=(i,q)=>{Object.assign(B,{uc:3,fh:0,lx:[1,2,3],fm:0,fO:[],fz:0},q);return!!prmOK(i)},r=[f(0,{uc:4}),!f(0),f(1),!f(1,{fh:1}),!f(1,{uc:1}),f(2),!f(2,{lx:[2,2]}),f(3,{fm:2}),!f(3,{fm:1}),f(4,{fO:PT()}),!f(4,{fO:PT().slice(1)}),f(5),!f(5,{fz:1})];return r.every(Boolean)}));
  const q=await E(()=>{const G=B.es[0];G.fC=[1];Object.assign(B,{uc:3,fh:1});const a=altA1(G,127);fiE();const b=altA1(G,127),n1=G.fN;G.fP=[1];G.fC=[1];B.fh=0;fiE();const n2=G.fN;fiP();return[a,b,n1,n2,B.fg,fiM({s:'g1',pip:1})]});
  ok('破ると+15%、守ると次に1.4倍',Math.abs(q[1]-q[0]-.15)<.001&&!q[2]&&q[3]===1&&q[4]===1&&Math.abs(q[5]-1.4)<.01,q.join());
  ok('弱点で枝が1本折れる',await E(()=>{const G=B.es[0];G.fB=3;G.fx=0;fiW();fiW();return G.fB===2}));
  ok('後半は二つえらぶ',await E(()=>{const G=B.es[0];G.ph=1;G.fP=[0,1,2];G.fC=[];B.busy=0;ACT.prm(0);const a=fiQ();ACT.prm(0);ACT.prm(1);ACT.prm(2);const r=a===1&&fiQ()===0&&G.fC.join()==='1,2';G.ph=0;return r}));
  ok('のびる鼻と増設を借りる',await E(()=>{const G=B.es[0],a=isG(67)===G;G.bh=109;G.wp=[0];const b=gB(109)===G&&Math.abs(altA1(G,109)-1.2)<.01;G.rl=1;const c=!gB(109);G.rl=0;G.bh=67;return a&&b&&c}));
}},s30:{boss:128,name:'マレア',tro:'j2',gim:async(g,E,W,ok,n)=>{
  ok('六つの数字がならぶ',await E(()=>fiQ()===2&&$$('.bet2 .c6 button').length===6&&!$('.rcl')));
  ok('枠が、主の名まえを隠さない',await E(()=>$('.bet2').getBoundingClientRect().bottom<=$('.en .nm').getBoundingClientRect().top+1));
  await g.click('.bet2 .c6 button:nth-child(4)');await W(200);
  ok('あずけた数字は使えない',await E(async()=>{B.h[0].pip=4;B.en=9;const z=B.h.length;await playC(0);return fiQ()===0&&B.h.length===z&&fNo(B.h[0])&&!$('.rcl')}));
  await E(()=>{B.es[0].fV=[2,4,6];upd()});
  ok('とりもどすボタン',await E(()=>{const r=$('.rcl').getBoundingClientRect(),i=$('.en .it').getBoundingClientRect(),h=$$('.hud>*').map(x=>x.getBoundingClientRect());return/1.75倍/.test($('.rcl').innerText)&&r.right<=i.left+1&&h.every(q=>q.bottom<=r.top||q.left>=r.right||q.right<=r.left)}));await g.screenshot({path:'fr'+n+'.png'});
  await g.click('.rcl');await W(200);
  ok('まとめてもどり、強くなる',await E(()=>B.fr===3&&B.es[0].fV.length===0&&Math.abs(fiM({s:'g1',pip:4})-1.75)<.01&&!fNo({s:'g1',pip:4})&&!$('.rcl')));
  ok('五つで大波',await E(()=>{const G=B.es[0];G.fV=[1,2,3,4];G.fA=0;B.busy=0;ACT.vox(5);const r=G.fW===1&&G.it.k==='big'&&G.it.m===2.4&&/大波/.test($('.it').innerText);fiP();return r&&G.fV.length===0&&!G.fW}));
  ok('後半は二つずつ',await E(()=>{const G=B.es[0];G.ph=1;G.fA=0;G.fV=[];ACT.vox(1);const a=fiQ();ACT.vox(2);const r=a===2&&fiQ()===0;G.ph=0;return r}));
  ok('満ち潮と宛先ちがいを借りる',await E(()=>{const G=B.es[0],a=isG(68)===G;G.bh=116;B.bq=[];B.uc=0;const k={s:'t1',pip:1,o:PT()[2],m:1},b=botK(k);G.bo=100;const h=G.hp;rel_(G);const c=h-G.hp===140&&!botK(k);G.rl=0;G.bh=68;return a&&b&&c}));
}},s31:{boss:129,name:'ポムローズ',tro:'j4',gim:async(g,E,W,ok,n)=>{
  ok('手札が赤と白に分かれる',await E(()=>B.h.every(k=>k.cl)&&B.h.some(k=>k.cl==='r')&&B.h.some(k=>k.cl==='w')&&$$('.gc.clr').length+$$('.gc.clw').length===B.h.length));
  const deal=L=>E(async L=>{const G=B.es[0];G.bl=99999;B.busy=0;B.en=30;B.px=0;B.fR=B.fW=0;B.die=1;B.h=L.map(([c,p],i)=>({k:'z'+i,s:'g1',o:-1,pip:p,m:1,cl:c}));const m=fiM(B.h[0]);while(B.h.length)await playC(0);const h=hlf(),px=B.px;S.run.hp=Math.round(maxHP()*.5);const a=S.run.hp;fiE();return[m,h,px,B.px,S.run.hp-a,Math.round(maxHP()*.08)]},L);
  let q=await deal([['r',2],['w',5],['r',3]]);ok('合計が同じなら、毒が消えて回復',Math.abs(q[0]-1.5)<.01&&q[1]===true&&q[2]===4&&q[3]===0&&Math.abs(q[4]-q[5])<2,q.join());
  q=await deal([['r',2],['w',5]]);ok('ちがえば、毒が残る',!q[1]&&q[3]===2&&q[4]===0,q.join());
  ok('毒のダメージは1つ2.5%',await E(()=>{B.px=4;const r=pxD()===Math.round(maxHP()*.1);B.es[0].fx=0;fiW();return r&&B.px===1}));
  ok('後半は、どちらかが1枚',await E(()=>{const G=B.es[0];G.ph=1;B.h=[1,2,3,4,5].map(i=>({k:'y'+i,s:'g1',o:-1,pip:i,m:1}));fiH();const c=B.h.filter(k=>k.cl==='r').length;G.ph=0;upd();return c===1||c===4}));
}},s32:{boss:130,name:'クリスタリナ',tro:'j5',gim:async(g,E,W,ok,n)=>{
  const r=await E(async()=>{const G=B.es[0],o=[];G.bl=99999;B.busy=0;B.en=60;B.die=1;S.run.hp=maxHP();o.push(G.fS,shM({pip:3}),shM({pip:6}),shM({pip:2}));B.h=[3,4,5,6,1].map((p,i)=>({k:'z'+i,s:'g1',o:-1,pip:p,m:1}));for(let i=0;i<4;i++){await playC(0);o.push(G.fX?'X':G.fS)}o.push(shM({pip:1}));return o});
  ok('ぴったり1.5倍、はみ出すと弱い',r[0]===3&&r[1]===1.5&&Math.abs(r[2]-.55)<.01&&r[3]===1,r.join());
  ok('3→4→5→6で割れる',r.slice(4).join()==='4,5,6,X,1.6',r.join());
  ok('弱点で、ひとつ広がる',await E(()=>{const G=B.es[0];G.fX=0;G.fS=3;G.fx=0;fiW();fiW();return G.fS===4}));
  ok('後半は1から',await E(()=>{const G=B.es[0];G.ph=1;fiP();const a=G.fS;G.ph=0;fiP();return a===1&&G.fS===3}));
  ok('十二の鐘と六枚の翼を借りる',await E(()=>{const G=B.es[0],a=isG(70)===G;G.bh=112;G.wg=6;const b=Math.abs(altD(G)-.4)<.01;rel_(G);const c=G.wg===0&&altD(G)===1.4;G.rl=0;G.bh=70;delete G.wg;upd();return a&&b&&c}));
}},s33:{boss:131,name:'マティーナ',tro:'j6',gim:async(g,E,W,ok,n)=>{
  ok('起こす札をえらぶ',await E(()=>fiQ()===3&&/起こす札をえらぶ/.test($('.info').innerText)));
  ok('えらぶまで終われない',await E(async()=>{const t=B.turn;await ACT.endt();return B.turn===t&&!B.busy}));
  const z=await E(()=>[B.h.length,B.h.length+B.dr.length+B.di.length]);
  await E(()=>{const i=B.h.findIndex(k=>!k.tmp);ACT.card(B.h[i].u)});ok('一度目は、たしかめる',await E(z=>B.h.length===z&&/もう一度押すと/.test($('.info').innerText),z[0]));await g.screenshot({path:'fw'+n+'.png'});
  await E(()=>ACT.card(B.h[B.sel].u));ok('札が消え、残りが強くなる',await E(z=>B.h.length+B.dr.length+B.di.length===z-1&&fiQ()===0&&Math.abs(fiM({s:'g1',pip:1})-1.05)<.001,z[1]));
  ok('朝日は7ターン目の終わり',await E(()=>{const G=B.es[0],t=B.turn;G.fT=0;B.turn=6;S.run.hp=maxHP();fiE();const a=S.run.hp===maxHP();B.turn=7;fiE();const b=maxHP()-S.run.hp===sunD();B.turn=t;return a&&b}));
  ok('弱点で、朝が遠のく（3回まで）',await E(()=>{const G=B.es[0],a=sunN(G);for(let i=0;i<5;i++){G.fx=0;fiW()}return sunN(G)===a+3}));
  ok('後半は2枚',await E(()=>{const G=B.es[0];G.ph=1;fiH();const a=G.fK;G.ph=0;G.fK=0;return a===2}));
  ok('つぎはぎのお話を借りる。倒しても立ち上がらない',await E(()=>{const G=B.es[0];return G.bh===71&&(G.pg||[]).length===1&&G.el===SP[G.pg[0]].e&&!!isG(G.pg[0])&&!isA_()}));
}}};
const shotM=async(g,n)=>{await g.evaluate(()=>{B.busy=0;B.uc=4;B.wh=0;upd()});await g.waitForTimeout(400);await g.screenshot({path:'mute'+n+'.png'})};
Object.assign(X,require('./side_x.js'));
const more=async(b,n,w,h,id)=>{
  const g=await b.newPage({viewport:{width:w,height:h}}),W=t=>g.waitForTimeout(t),E=(f,a)=>g.evaluate(f,a),x=X[id];let c=0;
  g.on('pageerror',e=>console.log('ERR',n,e.message.slice(0,200)));
  const ok=(t,v,q='')=>console.log(v?'OK':'NG',n,id,t,v?'':q),shot=async(t=350)=>{await W(t);await g.screenshot({path:'se'+id+n+(++c)+'.png'})};
  const talk=async first=>{const seen=[];for(let k=0;k<20;k++){const s=await E(()=>{if(!$('.scn',modal))return null;const q=$('.box',modal),r=q.getBoundingClientRect(),m=$('.cast .on',modal);return{over:q.scrollHeight>q.clientHeight+1||r.bottom>innerHeight,on:m?SP[+m.dataset.w].n:null,n:$('.nmw',modal).textContent}});if(!s)break;seen.push(s);if(k===first)await shot();const p=await E(()=>$('.pgn',modal)?.textContent);await g.mouse.click(w/2,h-60);await g.waitForFunction(p=>!$('.scn',modal)||$('.pgn',modal)?.textContent!==p,p,{timeout:2500}).catch(()=>{});await W(60)}return seen};
  try{
    await g.goto('file://'+__dirname+'/../midnight-dice.html');await W(300);
    await E(k=>{S.intro=1;for(const t of TRO)S.tro[t[0]]=1;S.tro[k.tro]=0;S.clear=2;if(SIDE[k.id].a2){S.clear=6;S.a2=6}S.sd={s0:1};S.dex[50]=2;S.tut={b:1,n:1,bt:1,tw:1,cn:1,bs:1,ko:1,ch:1};for(const i of SIDE[k.id].pt)S.dex[i]=2;hub();stT=1;ACT.stages()},{tro:x.tro,id});await shot();
    ok('一覧に出る',await E(k=>!!$(`.stg.sd[data-v=${k}]:not(.lock) .slh`),id));
    await g.click(`.stg.sd[data-v=${id}]`);await shot();
    ok('説明が収まる',await E(()=>{const o=$('.ov',modal);return o.scrollWidth<=o.clientWidth}));
    await g.click('#modal .btn.r');await g.waitForFunction(()=>$('.scn',modal)&&!locked,null,{timeout:15000});await W(300);
    const a=await talk(3);
    ok('固定編成',await E(k=>PT().join()===SIDE[k].pt.join()&&S.run.st===k&&S.run.hp===maxHP(),id));
    await E(()=>{const r=S.run;r.pos=r.ns.length-1;settle();return 1});await W(700);
    const m=await talk(2);ok('主の前の会話',m.length===await E(k=>SIDE[k].bo.length,id),m.length);await W(1500);await shot(1500);
    await x.gim(g,E,W,ok,n);await shot();
    await E(()=>{B.es[0].hp=0;B.busy=1;win();return 1});for(let i=0;i<12;i++){await W(700);if(await E(()=>!!$('.scn',modal)))break;if(await E(()=>!!$('.btn.r',modal)))await g.click('#modal .btn.r')}
    const z=await talk(5);await shot();
    const all=a.concat(m,z);ok('会話の数',all.length===await E(k=>SIDE[k].on.length+SIDE[k].bo.length+SIDE[k].end.length,id),all.length);
    ok('台詞が収まり、話し手が正しい',all.every(s=>!s.over&&(!s.on||s.on===s.n)),JSON.stringify(all.filter(s=>s.over||s.on&&s.on!==s.n)));
    ok('性格がある',await E(i=>!!PERS[SP[i].per]&&SP[i].e<5,x.boss));
    ok('主が仲間入り',await E(k=>!!S.own[k.boss]&&S.sd[k.id]===1&&!S.run,{boss:x.boss,id}));
    await g.click('#modal .btn.r');await W(1300);
    ok('実績',await E(t=>mode==='hub'&&S.tro[t]===1,x.tro));
    await E(i=>{S.own[i].lv=9;S.party[0]=i;hub();return 1},x.boss);await shot(700);
    await E(i=>{ACT.noct(i);return 1},x.boss);await shot();
  }catch(e){console.log('NG',n,id,'停止',e.message.slice(0,300))}
};
(async()=>{const b=await chromium.launch();const L=process.argv.slice(2);if(L.length){await Promise.all(L.flatMap(q=>[more(b,'s',320,568,q),more(b,'m',412,892,q)]));await b.close();return}await Promise.all([run(b,'s',320,568),run(b,'m',412,892)]);await b.close()})();
