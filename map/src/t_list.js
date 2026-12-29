// 地域の仲間の試験：node map/src/t_list.js（約5秒）。引数に置き場所を渡すと、画面も撮る
const {chromium}=require('playwright'),path=require('path'),U='file://'+path.join(__dirname,'../index.html'),OUT=process.argv[2];let ng=0;const ok=(n,v,x='')=>{if(!v)ng++;console.log(v?'よし':'だめ',n,v?'':JSON.stringify(x))};
(async()=>{const b=await chromium.launch();await Promise.all([[390,844],[360,640],[844,390]].map(async([w,h])=>{const g=await(await b.newContext({viewport:{width:w,height:h},hasTouch:true,isMobile:true})).newPage(),T=w+'x'+h;g.setDefaultTimeout(6000);g.on('pageerror',e=>ok('不具合',0,e.message));await g.goto(U);await g.waitForTimeout(400);
 await g.evaluate(()=>{S.intro=1;S.spd=30;S.tut=new Proxy({},{get:()=>1});ACT.begin()});await g.waitForFunction(()=>$('.mview')&&!$('#wipe').className&&!busy);
 const r=await g.evaluate(()=>{const o={};o.un=MR.every((_,r)=>new Set(rgL(r).map(q=>q[0])).size===rgL(r).length);o.t0=$('.mpl').innerText;const L=rgL(0);o.n0=L.filter(q=>!S.own[q[0]]).length;for(const q of L)S.own[q[0]]=S.own[q[0]]||N(3);mDock();o.t1=$('.mpl').innerText;
  S.own={};for(const i of[0,4,8,1,9,22,20])S.own[i]=N(8);S.clear=2;S.mp.sc=2;S.mp.wr=0;S.mp.w=[];S.mp.pos='l3';S.dex={0:2,4:2,8:2,1:2,9:2,22:2,20:2,13:1};hub();return o});
 ok('数えかた '+T,r.un&&r.t0.includes(`あと${r.n0}体`)&&/100%/.test(r.t1)&&/そろった/.test(r.t1),r);
 ok('左上がはみ出さない '+T,await g.evaluate(()=>{const q=$('.mpl');return $('.mhud .coin').getBoundingClientRect().right<=innerWidth&&$('.mhud .hpw').clientWidth>90&&q.scrollWidth<=q.clientWidth+1}));
 if(OUT){await g.waitForTimeout(1800);await g.screenshot({path:`${OUT}/r${w}a.png`})}
 await g.tap('.mpl');await g.waitForTimeout(OUT?700:200);if(OUT)await g.screenshot({path:`${OUT}/r${w}b.png`});
 const z=await g.evaluate(()=>{const s=$('.rgs.cur');return{cur:s.innerText,no:$$('.grid')[1].querySelectorAll('.rno').length,c:rgC(rgL(1)),sec:$$('.rgs').length,over:$$('.rgs').some(e=>e.scrollWidth>e.clientWidth)||document.documentElement.scrollWidth>innerWidth}});
 ok('一覧 '+T,z.no===z.c.z&&z.cur.includes(z.c.p+'%')&&z.cur.includes('いま')&&z.sec===7&&!z.over,z);
 await g.evaluate(()=>$('.rno').click());ok('会いかた '+T,await g.evaluate(()=>!!modal.querySelector('.whr')));await g.evaluate(()=>[...modal.querySelectorAll('.btn')].at(-1).click());
 await g.evaluate(()=>$('.top .back').click());ok('地図にもどる '+T,await g.evaluate(()=>!!$('.mview')))}));
await b.close();console.log(ng?`だめ ${ng}件`:'すべてよし');process.exit(ng?1:0)})().catch(e=>{console.log('だめ',e.message.slice(0,300));process.exit(1)});
