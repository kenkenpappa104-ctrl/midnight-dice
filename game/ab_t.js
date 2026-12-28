// 底なしの回廊の試験：七体選び→主の発表→三体→盤→主→次の階→敗北。node ab_t.js [ja|en]
const{chromium}=require('playwright');const L=process.argv[2]||'ja';(async()=>{const b=await chromium.launch();await Promise.all([['s',320,568],['m',412,892],['l',844,390]].map(async([n,w,h])=>{const g=await b.newPage({viewport:{width:w,height:h}}),W=t=>g.waitForTimeout(t),E=(f,a)=>g.evaluate(f,a);g.on('pageerror',e=>console.log('ERR',n,e.message));const ok=(t,v,x='')=>console.log(v?'OK':'NG',n,t,v?'':JSON.stringify(x));
const wait=async(f,N=80,a)=>{for(let i=0;i<N;i++){if(await E(f,a))return 1;await W(100)}return 0};
const idle=()=>wait(()=>!locked&&$('#wipe').className==='');const shot=k=>g.screenshot({path:`ab_${L}_${n}_${k}.png`});
const inside=()=>E(()=>{const a=app.getBoundingClientRect();return $$('.abb .btn,.head .rs,.abo .pane').every(e=>{const r=e.getBoundingClientRect();return r.left>=a.left-2&&r.right<=a.right+2&&e.scrollWidth<=e.clientWidth+2})});
// 戦いを勝ち負けどちらかで終わらせる
const boss=async won=>{await E(()=>{S.run.pos=S.run.ns.length-1;fight(2);return 1});await wait(()=>!!$('.skp'));await g.click('.skp');await wait(()=>!!B&&!B.busy&&B.h.length>0);
 await E(w=>{if(w){B.es[0].hp=0;win()}else{S.run.rel=[];S.run.hp=0;B=null;const f=btEnd;btEnd=null;lose().then(()=>f&&f(false))}return 1},won);await wait(()=>modal.classList.contains('on')&&$$('[data-a=ans]',modal).length>0)};
try{
await g.goto('file://'+__dirname+'/../midnight-dice.html?lang='+L);await W(300);
await E(()=>{S=fresh();S.intro=1;S.clear=6;S.a2=6;S.spd=1.8;S.fx=0;for(const t of TRO)S.tro[t[0]]=1;for(const k of['b','n','bt','tw','cn','bs','ko','rl'])S.tut[k]=1;stT=0;return 1});
ok('主は40体で、本来の夜と、せりふと、癖がそろう',await E(()=>{const a=abAll();return a.length===40&&new Set(a).size===40&&a.every(i=>home(i)!=null&&ECHO[i]&&GIM[i]&&ABM[i]>.4&&poolOf({st:'e0',boss:i}).filter(q=>SP[q].r>1).length>1)}));
ok('第一幕の前は開かない',await E(()=>{S.clear=5;ACT.stages();const d=$('[data-a=ab]').disabled;S.clear=6;return d}));
await E(()=>{hub();ACT.stages();return 1});await g.click('[data-a=ab]');await W(300);
ok('7体いないと入れない',await E(()=>modal.classList.contains('on')&&/7/.test(modal.textContent)));await g.click('#modal [data-a=ans]');await W(200);
await E(()=>{SP.forEach((s,i)=>{if(i<60&&i!==11){S.own[i]=N(60);S.dex[i]=2}});S.party=[0,4,8];ACT.stages();$('[data-a=ab]').scrollIntoView();return 1});await W(300);await shot(0);
await g.click('[data-a=ab]');await W(300);
ok('はじめは決定できない',await E(()=>$('[data-a=abin]').disabled&&$$('.abg .nc').length===59));
await g.click('[data-a=abr]');ok('おすすめは7体、5属性そろう',await E(()=>abS.length===7&&new Set(abS.map(i=>SP[i].e)).size===5&&!$('[data-a=abin]').disabled&&$$('.abn').length===7));
ok('8体目は選べない',await E(()=>{const q=$$('.abg .nc').find(q=>!abS.includes(+q.dataset.v));q.click();return abS.length===7}));ok('文字がおさまる（七体）',await inside());await W(1000);await shot(1);
await g.click('[data-a=abin]');await wait(()=>!!$('.abo'));await idle();await W(500);
ok('主が発表され、七体だけが並ぶ',await E(()=>S.ab.fl===1&&!S.run&&$$('.abg .nc').length===7&&$('.abo h2').textContent.includes(SP[S.ab.boss].n)));
ok('文字がおさまる（主）',await inside());await shot(2);
ok('見なおしても、主は変わらない',await E(()=>{const q=S.ab.boss;S=norm(JSON.parse(JSON.stringify(S)));hub();ACT.ab();return S.ab.boss===q}));await W(900);await idle();
for(const i of[1,3,5])await g.click(`.abg .nc:nth-child(${i})`);ok('先頭の印と三体',await E(()=>abS.length===3&&$$('.abn').length===3&&!$('[data-a=abgo]').disabled));await shot(3);
await g.click('[data-a=abgo]');await wait(()=>!!S.run&&!!$('.bview'));await idle();
ok('三体で盤に出て、いつもの編成は変わらない',await E(()=>S.run.pt.join()===[S.ab.pt[0],S.ab.pt[2],S.ab.pt[4]].join()&&PT()===S.run.pt&&S.party.join()==='0,4,8'&&S.run.lv===60&&S.run.boss===S.ab.boss&&S.run.hp===maxHP()&&deck().every(k=>k.o<0||S.run.pt.includes(k.o))));await shot(4);
ok('アジトでは、いつもの編成',await E(()=>{hub();const r=PT()===S.party;ACT.stages();return r&&!!$('[data-a=resume]')}));
ok('連れていった仲間は素材にできない',await E(()=>{ACT.fuse();ACT.fsel(S.ab.pt[1]);return fz.length===0&&recipes().every(q=>!abIn(q.a)&&!abIn(q.b))}));
ok('引き継ぎコードでも続きから',await E(()=>{const d=dec(enc());return d&&d.run&&d.run.st==='e0'&&d.ab.fl===1}));
ok('こわれた記録は、やりなおせる',await E(()=>{const d=JSON.parse(JSON.stringify(S));d.ab.pt=[1];const q=norm(d);return q.ab===null&&q.run===null}));
await E(()=>{board();addRel(0);addRel(3);return 1});
const b1=await E(()=>S.run.boss);await boss(1);await g.click('#modal [data-a=ans]');await wait(()=>!!$('.gr',modal));
ok('踏破の知らせと記録',await E(()=>S.abm===1&&S.ab.fl===2&&S.run===null));await shot(5);await g.click('#modal [data-a=ans]');await W(300);await g.click('#modal [data-v="0"]');await wait(()=>!!$('.abo'));await idle();
ok('次の階は、ちがう主。三体は選びなおし',await E(q=>S.ab.boss!==q&&abS.length===0&&S.ab.pt.length===7,b1));
for(const i of[2,4,6])await g.click(`.abg .nc:nth-child(${i})`);await g.click('[data-a=abgo]');await wait(()=>!!S.run&&!!$('.bview'));await idle();
ok('お宝は消え、HPは全快',await E(()=>S.run.rel.length===0&&S.run.hp===maxHP()&&S.run.g===0));
await boss(0);ok('負けると階の記録が出る',await E(()=>S.ab===null&&S.abm===1&&/2/.test($('.pane',modal).textContent)));await shot(6);
await g.click('#modal [data-v="1"]');await wait(()=>!!$('[data-a=abin]'));ok('もう一度は、前の七体が選ばれている',await E(()=>abS.length===7&&!S.run));
ok('主はひとまわりするまで重ならない',await E(()=>{S.ab={pt:S.abL,fl:1,boss:-1,q:[]};const a=[];for(let i=0;i<41;i++){abNext();a.push(S.ab.boss)}const r=new Set(a.slice(0,40)).size===40&&a[40]!==a[39];S.ab=null;return r}));
ok('別の夜を始めると、回廊は終わる',await E(()=>{S.ab={pt:S.abL,fl:4,boss:3,q:[],p3:S.abL.slice(0,3)};newRun('e0');newRun(0);const r=S.ab===null&&!S.run.pt;S.run=null;mode='hub';return r}));
}catch(e){console.log('NG',n,'停止',e.message.slice(0,300))}}));await b.close()})()
