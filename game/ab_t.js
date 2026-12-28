// 底なしの回廊の試験：七体選び→主の発表→三体→盤→主→次の階→敗北。node ab_t.js [ja|en]
const{chromium}=require('playwright');const L=process.argv[2]||'ja';(async()=>{const b=await chromium.launch();await Promise.all([['s',320,568],['m',412,892],['l',844,390]].map(async([n,w,h])=>{const g=await b.newPage({viewport:{width:w,height:h}}),W=t=>g.waitForTimeout(t),E=(f,a)=>g.evaluate(f,a);g.on('pageerror',e=>console.log('ERR',n,e.message));const ok=(t,v,x='')=>console.log(v?'OK':'NG',n,t,v?'':JSON.stringify(x));
const wait=async(f,N=80,a)=>{for(let i=0;i<N;i++){if(await E(f,a))return 1;await W(100)}return 0};
const idle=()=>wait(()=>!locked&&$('#wipe').className==='');const shot=k=>g.screenshot({path:`ab_${L}_${n}_${k}.png`});
const inside=()=>E(()=>{const a=app.getBoundingClientRect();return $$('.abb .btn,.head .rs,.abd .pane').every(e=>{const r=e.getBoundingClientRect();return r.left>=a.left-2&&r.right<=a.right+2&&e.scrollWidth<=e.clientWidth+2})});
// 戦いを勝ち負けどちらかで終わらせる
const boss=async won=>{await E(()=>{S.run.pos=S.run.ns.length-1;fight(2);return 1});await wait(()=>!!$('.skp'));await g.click('.skp');await wait(()=>!!B&&!B.busy&&B.h.length>0);
 await E(w=>{if(w){B.es.forEach(e=>e.hp=0);win()}else{S.run.rel=[];S.run.hp=0;B=null;const f=btEnd;btEnd=null;lose().then(()=>f&&f(false))}return 1},won);await wait(()=>modal.classList.contains('on')&&$$('[data-a=ans]',modal).length>0)};
try{
await g.goto('file://'+__dirname+'/../midnight-dice.html?lang='+L);await W(300);
await E(()=>{S=fresh();S.intro=1;S.clear=6;S.a2=A2K.length;S.spd=1.8;S.fx=0;for(const t of TRO)S.tro[t[0]]=1;for(const k of['b','n','bt','tw','cn','bs','ko','rl'])S.tut[k]=1;stT=0;return 1});
ok('主は40体で、本来の夜と、せりふと、癖がそろう',await E(()=>{const a=abAll();return a.length===40&&new Set(a).size===40&&a.every(i=>home(i)!=null&&ECHO[i]&&GIM[i]&&ABM[i]>.4&&poolOf({st:'e0',boss:i}).filter(q=>SP[q].r>1).length>1)}));
ok('第一幕の前は開かない',await E(()=>{S.clear=5;ACT.stages();const d=$('[data-a=ab]').disabled;S.clear=6;return d}));
await E(()=>{hub();ACT.stages();return 1});await g.click('[data-a=ab]');await W(300);
ok('7体いないと入れない',await E(()=>modal.classList.contains('on')&&/7/.test(modal.textContent)));await g.click('#modal [data-a=ans]');await W(200);
await E(()=>{SP.forEach((s,i)=>{if(i<60&&i!==11){S.own[i]=N(60);S.dex[i]=2}});S.party=[0,4,8];ACT.stages();$('[data-a=ab]').scrollIntoView();return 1});await W(300);await shot(0);
await g.click('[data-a=ab]');await W(300);
ok('はじめは決定できない',await E(()=>$('[data-a=abin]').disabled&&$$('.abg .nc').length===59));
await g.click('[data-a=abr]');ok('おすすめは7体、5属性そろう',await E(()=>abS.length===7&&new Set(abS.map(i=>SP[i].e)).size===5&&!$('[data-a=abin]').disabled&&$$('.abn').length===7));
ok('8体目は選べない',await E(()=>{const q=$$('.abg .nc').find(q=>!abS.includes(+q.dataset.v));q.click();return abS.length===7}));ok('文字がおさまる（七体）',await inside());await W(1000);await shot(1);
await g.click('[data-a=abin]');await wait(()=>!!$('.abd'));await idle();await W(500);
ok('主が発表され、七体だけが並ぶ',await E(()=>S.ab.fl===1&&!S.run&&$$('.abg .nc').length===7&&$$('.abd h2').map(q=>q.textContent).join()===[S.ab.boss,S.ab.b2].map(i=>SP[i].n).join()));
ok('文字がおさまる（主）',await inside());await shot(2);
ok('見なおしても、主は変わらない',await E(()=>{const q=S.ab.boss,z=S.ab.b2;S=norm(JSON.parse(JSON.stringify(S)));hub();ACT.ab();return S.ab.boss===q&&S.ab.b2===z}));await W(900);await idle();
for(const i of[1,3,5])await g.click(`.abg .nc:nth-child(${i})`);ok('先頭の印と三体',await E(()=>abS.length===3&&$$('.abn').length===3&&!$('[data-a=abgo]').disabled));await shot(3);
await g.click('[data-a=abgo]');await wait(()=>!!S.run&&!!$('.bview'));await idle();
ok('三体で盤に出て、いつもの編成は変わらない',await E(()=>S.run.pt.join()===[S.ab.pt[0],S.ab.pt[2],S.ab.pt[4]].join()&&PT()===S.run.pt&&S.party.join()==='0,4,8'&&S.run.lv===60&&S.run.boss===S.ab.boss&&S.run.b2===S.ab.b2&&S.run.hp===maxHP()&&deck().every(k=>k.o<0||S.run.pt.includes(k.o))));await shot(4);
ok('アジトでは、いつもの編成',await E(()=>{hub();const r=PT()===S.party;ACT.stages();return r&&!!$('[data-a=resume]')}));
ok('連れていった仲間は素材にできない',await E(()=>{ACT.fuse();ACT.fsel(S.ab.pt[1]);return fz.length===0&&recipes().every(q=>!abIn(q.a)&&!abIn(q.b))}));
ok('引き継ぎコードでも続きから',await E(()=>{const d=dec(enc());return d&&d.run&&d.run.st==='e0'&&d.ab.fl===1}));
ok('こわれた記録は、やりなおせる',await E(()=>{const d=JSON.parse(JSON.stringify(S));d.ab.pt=[1];const q=norm(d);return q.ab===null&&q.run===null}));
await E(()=>{board();addRel(0);addRel(3);return 1});
const b1=await E(()=>S.run.boss);await boss(1);await g.click('#modal [data-a=ans]');await wait(()=>!!$('.gr',modal));
ok('踏破の知らせと記録',await E(()=>S.abm===1&&S.ab.fl===2&&S.run===null));await shot(5);await g.click('#modal [data-a=ans]');await W(300);await g.click('#modal [data-v="0"]');await wait(()=>!!$('.abd'));await idle();
ok('次の階は、ちがう主。三体は選びなおし',await E(q=>S.ab.boss!==q&&abS.length===0&&S.ab.pt.length===7,b1));
for(const i of[2,4,6])await g.click(`.abg .nc:nth-child(${i})`);await g.click('[data-a=abgo]');await wait(()=>!!S.run&&!!$('.bview'));await idle();
ok('お宝は消え、HPは全快',await E(()=>S.run.rel.length===0&&S.run.hp===maxHP()&&S.run.g===0));
await boss(0);ok('負けると階の記録が出る',await E(()=>S.ab===null&&S.abm===1&&/2/.test($('.pane',modal).textContent)));await shot(6);
await g.click('#modal [data-v="1"]');await wait(()=>!!$('[data-a=abin]'));ok('もう一度は、前の七体が選ばれている',await E(()=>abS.length===7&&!S.run));
ok('主は二体ずつ。重ならず、まんべんなく出る',await E(()=>{S.ab={pt:S.abL,fl:1,boss:-1,b2:-1,q:[]};const c={};let bad=0,p=[];for(let i=0;i<400;i++){abNext();const q=[S.ab.boss,S.ab.b2];if(!abOK(...q)||q.some(x=>!abAll().includes(x))||q[0]===p[0]&&q[1]===p[1])bad++;p=q;q.forEach(x=>c[x]=(c[x]||0)+1)}S.ab=null;const v=abAll().map(i=>c[i]||0);return!bad&&Math.min(...v)>=15&&Math.max(...v)<=26}));
ok('主が一体だった頃の記録には、二体目が補われる',await E(()=>{S.ab={pt:S.abL,fl:4,boss:3,q:[7,11],p3:null};S=norm(JSON.parse(JSON.stringify(S)));const a=S.ab.b2;abBoss();const r=a===null&&abAll().includes(S.ab.b2)&&S.ab.b2!==3&&S.ab.fl===4;S.ab=null;return r}));
// 二体の癖：両方が働き、弱点で両方が止まり、倒した主の癖だけ消える
const two=async(x,y)=>{await E(([x,y])=>{S.ab={pt:S.abL,fl:2,boss:x,b2:y,q:[],p3:S.abL.slice(0,3)};S.dex[x]=S.dex[y]=2;newRun('e0');board();S.run.pos=S.run.ns.length-1;fight(2);return 1},[x,y]);await wait(()=>!!$('.skp'));await g.click('.skp');await wait(()=>!!B&&!B.busy&&B.h.length>0)},off=()=>E(()=>{B=null;S.run=null;S.ab=null;modal.className='';mode='hub';return 1});
await two(66,50);ok('二体が並び、両方の癖が働く',await E(()=>$$('.ens .en.boss').length===2&&B.h.some(k=>k.tmp)&&B.h.some(k=>k.th)&&$$('.ens .blm').length===1));await W(700);await shot(7);
ok('二体の絵と文字が画面におさまる',await E(()=>{const a=$('.ens').getBoundingClientRect(),q=$$('.ens .en').map(e=>e.getBoundingClientRect());return q[0].right<=q[1].left+3&&$$('.ens .art,.ens .nm,.ens .it,.ens .st').every(e=>{const r=e.getBoundingClientRect();return r.left>=a.left-3&&r.right<=a.right+3&&r.top>=a.top-34})}));
await E(()=>{ACT.gim();return 1});ok('癖の説明は二体ぶん',await E(()=>$$('#modal h2').length>=2&&[66,50].every(i=>modal.textContent.includes(SP[i].n))));await shot(8);await g.click('#modal [data-a=ans]');await W(200);
ok('ふたりとも本気になる',await E(async()=>{B.es.forEach(e=>e.hp=Math.floor(e.max*.4));await phase();return B.es.every(e=>e.ph===1)}));
ok('後ろの主を先に倒すと、その癖だけ消える',await E(async()=>{const e=B.es[1];e.hp=1;e.bl=0;e.gd=e.gm;B.tg=1;B.en=9;B.busy=0;B.bl=0;const k=B.h.find(q=>!q.tmp);k.s=Object.keys(SK).find(q=>SK[q].p&&SK[q].t==='one'&&SK[q].e!==weakOf(B.es[0].el)&&SK[q].e!==weakOf(e.el));k.fz=k.th=0;await playC(B.h.indexOf(k));return e.hp<=0&&B&&B.es[0].hp>0&&!B.h.some(q=>q.th)&&!!isG(66)&&!gB(50)}));
ok('残った一体と戦いが続く',await E(async()=>{B.busy=0;B.ask=1;S.run.hp=maxHP();await ACT.endt();return!!B&&B.tg===0&&B.h.some(k=>k.tmp)&&!B.h.some(k=>k.th)}));await off();
await two(57,50);const hit=(q,wk)=>E(async([q,wk])=>{const e=B.es[q];B.es.forEach(e=>{e.bl=0;e.gd=e.gm;e.dn=0;e.hp=e.max});B.tg=q;B.en=9;B.busy=0;const k=B.h.find(z=>!z.th&&!z.sl)||B.h[0];k.th=k.sl=k.fz=0;k.s=Object.keys(SK).find(z=>SK[z].p&&SK[z].t==='one'&&!SK[z].h&&(SK[z].e===weakOf(e.el))===!!wk&&!SK[z].cl);await playC(B.h.indexOf(k));return[B.h.some(z=>z.sl),B.h.some(z=>z.th),!!B.es[0].wh,!!B.es[1].wh]},[q,wk]);
ok('弱点を突いた主の癖だけが解ける（後ろ）',await hit(1,1).then(v=>v.join()==='true,false,false,true'));ok('もう片方の弱点で、残りも解ける',await hit(0,1).then(v=>v.join()==='false,false,true,true'));await off();
await two(57,50);ok('奥義は両方の癖に効く',await E(async()=>{B.es.forEach(e=>e.hp=e.max);S.run.g=100;B.busy=0;B.all=1;await ACT.ult();return!B.h.some(k=>k.sl||k.th)&&B.es.every(e=>e.wh)}));await off();
await two(3,51);ok('次のターンも、突いた主の癖だけ止まる',await E(async()=>{const[a,b]=B.es,go=async(x,y)=>{b.hp=Math.round(b.max*.8);a.hp=a.max;a.wh=x;b.wh=y;B.wh=1;a.it={k:'gd'};b.it={k:'gd'};const p=a.a,h=b.hp;B.busy=0;B.ask=1;S.run.hp=maxHP();await ACT.endt();return[a.a>p,b.hp>h].join()};return[await go(1,0),await go(0,1)].join('/')}).then(v=>v==='false,true/true,false'));await off();
await two(56,59);ok('前の主を倒しても、後ろの癖は続く',await E(async()=>{const a=muL();B.es[0].hp=0;gone_();upd();const e=B.es[1],m=e.mi||0;B.busy=0;B.ask=1;S.run.hp=maxHP();await ACT.endt();return a<9&&muL()===99&&!mute_()&&!!B&&(e.mi||0)!==m}));await off();
ok('別の夜を始めると、回廊は終わる',await E(()=>{S.ab={pt:S.abL,fl:4,boss:3,q:[],p3:S.abL.slice(0,3)};newRun('e0');newRun(0);const r=S.ab===null&&!S.run.pt;S.run=null;mode='hub';return r}));
}catch(e){console.log('NG',n,'停止',e.message.slice(0,300))}}));await b.close()})()
