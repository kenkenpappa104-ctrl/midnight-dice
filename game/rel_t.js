// お宝：段階、選択肢、置きかわり、効きめ、画面。node rel_t.js [ja|en]
const{chromium}=require('playwright');const L=process.argv[2]||'ja';
const ok=(t,v,x='')=>console.log(v?'OK':'NG',t,v?'':JSON.stringify(x));
(async()=>{const b=await chromium.launch();
const open=async(w,h)=>{const g=await b.newPage({viewport:{width:w,height:h},deviceScaleFactor:1});g.on('pageerror',e=>console.log('ERR',e.message));
 await g.goto('file://'+__dirname+'/../midnight-dice.html'+(L==='en'?'?lang=en':''));await g.waitForTimeout(300);
 await g.evaluate(()=>{S.intro=1;for(const t of TRO)S.tro[t[0]]=1;for(const k of['b','n','bt','tw','cn','bs','ko','rl'])S.tut[k]=1;SP.forEach((s,i)=>{if(i<40){S.own[i]=N(20);S.dex[i]=2}});S.clear=4;S.coin=5000;S.party=[7,14,9];newRun(2);board();
  window.id_=(k,t)=>RELIC.findIndex(x=>x[4]===k&&x[3]===t);return 1});return g};
try{
 const g=await open(390,844),W=t=>g.waitForTimeout(t),E=(f,a)=>g.evaluate(f,a);
 const wait=async(f,N=80)=>{for(let i=0;i<N;i++){if(await E(f))return 1;await W(100)}return 0};
 let r;
 // 表
 r=await E(()=>[RELIC.length,[0,1,2].map(q=>RELIC.filter(x=>x[3]===q).length),new Set(RELIC.map(x=>x[1])).size,RELIC.every(x=>x.length===6&&x[5]>0)]);
 ok('64種で、名前が重ならない',r[0]===64&&r[2]===64&&r[3],r);ok('銅・銀・金がどれも15種以上',r[1].every(n=>n>14),r);
 ok('同じ系統は、上の段階ほど強い',await E(()=>RELIC.every((a,i)=>RELIC.every((c,j)=>i===j||a[4]!==c[4]||a[3]!==c[3]&&(a[3]>c[3])===(a[5]>c[5])))));
 // 出方
 r=await E(()=>{const F=k=>{const c=[0,0,0];let any=0,dup=0;for(let i=0;i<3000;i++){S.run.rel=[];const o=relP(relG(k));if(new Set(o.map(i=>RELIC[i][4])).size!==o.length)dup++;o.forEach(i=>c[RELIC[i][3]]++);if(o.some(i=>RELIC[i][3]===2))any++}return[...c,any/3000,dup]};return{w:F('w'),e:F('e'),c:F('c'),m:F('m')}});
 ok('敵マスは銅だけの二択',r.w[0]===6000,r.w);ok('強敵は銀が中心の三択',r.e[0]===0&&r.e[1]+r.e[2]===9000,r.e);ok('強敵の金は、およそ3割',Math.abs(r.e[3]-.3)<.04,r.e);
 ok('宝箱と試練は、3つの段階が混じる',r.c.slice(0,3).every(n=>n>50)&&r.m[1]>r.m[0]&&r.m[2]>50,r);ok('同じ系統が並んで出ない',!r.w[4]&&!r.e[4]&&!r.c[4]&&!r.m[4],r);
 // 置きかわり
 r=await E(()=>{S.run.rel=[];addRel(id_('bt',0));const v=rx('bt');addRel(id_('bt',1));const w=rx('bt'),n=S.run.rel.length,lo=relA(0).includes(id_('bt',0));addRel(id_('bt',2));return[v<w,n,lo,S.run.rel.length,rx('bt')>w]});
 ok('上の段階を取ると置きかわり、下は出なくなる',r[0]&&r[1]===1&&!r[2]&&r[3]===1&&r[4],r);
 r=await E(()=>{S.run.rel=[];const m=maxHP();S.run.hp=m;addRel(id_('mh',2));const q=[maxHP()/m,S.run.hp===maxHP()];S.run.rel=[];S.run.hp=maxHP();return q});
 ok('最大HPのお宝は、いまのHPも増える',Math.abs(r[0]-1.25)<.01&&r[1],r);
 r=await E(()=>{S.run.rel=RELIC.map((_,i)=>i).filter(i=>RELIC[i][3]===0);return relP(relG('w')).length});ok('銅を取り尽くすと、候補がなくなる',r===0,r);
 r=await E(async()=>{S.run.rel=RELIC.map((_,i)=>i);const c=S.coin;await rele('x','w');return S.coin-c});ok('候補がないときはコインになる',r>0,r);
 r=await E(()=>{let n=0;for(let i=0;i<400;i++){S.run.rel=[];n+=relP([1,1],0).includes(0)}return n});ok('交換で同じお宝は出ない',!r,r);
 r=await E(()=>{S.run.rel=[0,2,4,17];S.run.hp=30;S=JSON.parse(JSON.stringify(S));board();return[rx('ev'),rx('dr'),rx('i6'),rx('ek'),$$('.rel button').length]});
 ok('前の版の盤が、そのまま続く',r[0]===1&&r[1]===1&&r[2]===1&&r[3]===.12&&r[4]===4,r);
 // 効きめ
 await E(()=>{S.run.rel=[];S.run.hp=maxHP();fight(0,0,[1,5]);return 1});await wait(()=>!!B&&!B.busy&&B.h.length>0);
 r=await E(()=>{const k=B.h.find(k=>SK[k.s].p),e=B.es[0],T=(n,f)=>{S.run.rel=[];const a=f();S.run.rel=[id_(n,2)];const v=f();S.run.rel=[];return v/a},V=()=>val(k,e);
  B.die=2;S.run.hp=maxHP();const dm=T('dm',V);B.die=6;const k6=T('k6',V);B.die=2;S.run.hp=1;const hf=T('hf',V);S.run.hp=maxHP();
  const ek=T('ek',()=>idmg({a:500,k:2,tr:0,id:1,hp:9},{k:'at',m:1,h:1}));S.run.rel=[id_('tw',1)];const tw=twC();S.run.rel=[id_('ul',2)];S.run.g=0;gG(10);const ul=S.run.g;S.run.rel=[];S.run.g=0;return{dm,k6,hf,ek,tw,ul}});
 ok('威力+20%',Math.abs(r.dm-1.2)<.06,r);ok('出目6で+70%',Math.abs(r.k6-1.7)<.06,r);ok('HP半分以下で+45%',Math.abs(r.hf-1.45)<.06,r);ok('強敵の攻撃-20%',Math.abs(r.ek-.8)<.02,r);ok('ひねるが0、奥義が2倍',r.tw===0&&r.ul===20,r);
 r=await E(async()=>{S.run.rel=[id_('en',2),id_('dr',2),id_('bt',2)];B.turn=3;B.h=[];B.st=0;B.nfz=0;B.ngu=0;await turn();return[B.en,B.h.length,B.bl,Math.round(maxHP()*.14)]});
 ok('毎ターンの効きめ（エナジー・札・防御）',r[0]>=4&&r[1]===7&&r[2]>=r[3],r);
 r=await E(async()=>{S.run.rel=[id_('kh',2)];S.run.hp=10;B.es.forEach(e=>e.hp=1);await dmg(0,50,{raw:1});return[S.run.hp,10+Math.round(maxHP()*.15)]});ok('倒すと回復する',r[0]===r[1],r);
 // 敵マスに勝つ → 銅の二択
 await E(()=>{S.run.rel=[];S.run.hp=maxHP();B.es.forEach(e=>e.hp=0);win();return 1});ok('敵に勝つと「勝利」が出る',await wait(()=>!!$('.mt.vt')));await E(()=>{ACT.ans(0);return 1});
 ok('続いて銅のお宝の二択が出る',await wait(()=>$$('.btn.rl.k0').length===2&&$$('.btn.rl').length===2));await W(500);await g.screenshot({path:`rel_w_${L}.png`});
 await E(()=>{ACT.ans(1);return 1});ok('選ぶと盤に戻って1つ増える',await wait(()=>S.run.rel.length===1&&!B&&$$('.rel button').length===1));await W(900);
 // 強敵の三択の見た目
 await E(()=>{S.run.rel=[3,26,38];ask('<div class="mt">'+rs(TILE.elite[0])+'</div>',[id_('wk',2),id_('bt',1),id_('po',1)].map(i=>({t:relT(i),s:relD(i),c:'rl k'+RELIC[i][3]})));return 1});await W(500);
 ok('持っている下の段階からの格上げが分かる',await E(()=>$$('.btn .up').length===2));
 ok('選択肢の文がはみ出さない',await E(()=>$$('.btn.rl').every(e=>e.scrollWidth<=e.clientWidth+1&&e.getBoundingClientRect().bottom<innerHeight)));await g.screenshot({path:`rel_e_${L}.png`});await E(()=>{ACT.ans(0);return 1});
 // 不死鳥の灰
 r=await E(async()=>{S.run.rel=[id_('rv',2),2];S.run.hp=0;const a=await phx(),h=S.run.hp,b=await phx();return[a,h,Math.round(maxHP()*.4),b,S.run.rel.join()]});ok('不死鳥の灰は一度だけ',r[0]&&r[1]===r[2]&&!r[3]&&r[4]==='2',r);
 await E(()=>{busy=false;S.run.rel=[id_('rv',2)];S.run.hp=maxHP();fight(1);return 1});await wait(()=>!!B&&!B.busy&&B.h.length>0);
 await E(()=>{S.run.hp=1;B.bl=0;B.ask=1;B.es.forEach(e=>{e.it={k:'at',m:3,h:1,n:9};e.dn=0});ACT.endt();return 1});ok('戦闘で倒れても、灰で続く',await wait(()=>!!B&&!B.busy&&!!S.run&&S.run.hp>1&&!S.run.rel.length,100));
 // 盤の丸、一覧、店
 const many=()=>{S.run.law=0;S.run.rel=[];for(let i=0;i<64;i++)if(i%3===0)addRel(i);S.run.turn=5;board();return 1};
 await E(()=>{B=null;btEnd=null;busy=false;S.run.pos=S.run.ns.findIndex(n=>n.lv===5);return 1});await E(many);await W(600);
 ok('丸は1列に収まり、残りは「+数」',await E(()=>{const q=$$('.rel button');return q.length<=6&&!!$('.rel .more')&&q.every(e=>Math.abs(e.getBoundingClientRect().top-q[0].getBoundingClientRect().top)<2)}));await g.screenshot({path:`rel_b_${L}.png`});
 await E(()=>{ACT.rel();return 1});await W(400);ok('一覧にすべて出る',await E(()=>$$('.rll').length===S.run.rel.length));await g.screenshot({path:`rel_l_${L}.png`});
 const reach=()=>{const b=$('.ov .btn');b.scrollIntoView();const r=b.getBoundingClientRect(),t=document.elementFromPoint(r.left+r.width/2,r.top+r.height/2);return b===t||b.contains(t)};
 ok('一覧は先頭から見え、最後まで送れる',await E(()=>{const l=$('.rls'),t=l.getBoundingClientRect(),q=$$('.rll'),a=q[0].getBoundingClientRect().top>=t.top-1&&t.top>=0;l.scrollTop=9999;return a&&q[q.length-1].getBoundingClientRect().bottom<=t.bottom+1}));ok('一覧を閉じられる',await E(reach));await E(()=>{ACT.ans(0);S.run.rel=[3];shop();return 1});await W(400);
 r=await E(()=>$$('.btn .rk').length);ok('店に2つ並び、段階が分かる',r===2,r);await g.screenshot({path:`rel_s_${L}.png`});
 if(L==='en')ok('英語版に日本語が残らない',await E(()=>!/[\u3040-\u30ff\u4e00-\u9fff]/.test(JSON.stringify(RELIC)+RGN+$('.ov').textContent)));
 const h=await open(740,360);await h.evaluate(many);await h.waitForTimeout(500);await h.screenshot({path:`rel_h_${L}.png`});await h.evaluate(()=>{ACT.rel();return 1});await h.waitForTimeout(300);ok('横画面でも一覧を閉じられる',await h.evaluate(reach));
}catch(e){console.log('ERR',e.message)}
await b.close()})();
