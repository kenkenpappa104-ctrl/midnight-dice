// 第一幕：幕開けと幕切れの会話（6夜×性格3つ）、一度だけ流れるか、読み返し、主の癖の対処法
const{chromium}=require('playwright');(async()=>{const b=await chromium.launch();await Promise.all([['s',320,568],['m',412,892]].map(async([n,w,h])=>{const g=await b.newPage({viewport:{width:w,height:h}}),W=t=>g.waitForTimeout(t),E=(f,a)=>g.evaluate(f,a);
g.on('pageerror',e=>console.log('ERR',n,e.message));const ok=(t,v,x='')=>console.log(v?'OK':'NG',n,t,v?'':x);
try{await g.goto('file://'+__dirname+'/../midnight-dice.html');await W(300);
const per=await E(()=>{S.intro=1;for(const t of TRO)S.tro[t[0]]=1;for(const k of['b','n','bt','tw','cn','bs','ko'])S.tut[k]=1;SP.forEach((s,i)=>S.own[i]=N(20));hub();return[0,1,2].map(p=>SP.findIndex((s,i)=>s.per===p&&s.e<5&&![3,7,11,15,19,30].includes(i)))});
const read=async(img)=>{const r=[];for(let k=0;k<12;k++){const s=await E(()=>{if(!$('.scn',modal))return null;const q=$('.box',modal),z=q.getBoundingClientRect();return{t:q.textContent,over:q.scrollHeight>q.clientHeight+1||z.bottom>innerHeight,last:!keep_}});if(!s)break;r.push(s);if(img&&k===img[1]){await W(350);await g.screenshot({path:`act${n}${img[0]}.png`})}await g.mouse.click(w/2,h-60);await W(50);if(s.last)break}return r};
const good=(r,len)=>r.length===len&&r.every(s=>!s.over&&!/undefined|\[object/.test(s.t));
const wait=async f=>{for(let i=0;i<60;i++){if(await E(f))return 1;await W(100)}return 0};
for(let st=0;st<6;st++){let bad=[];for(let p=0;p<3;p++){for(const[k,L]of[['OPN',6],['EDN',5]]){await E(([k,st,pt])=>{S.party=pt;const s=STAGES[st];scene(cast_((k==='OPN'?OPN:EDN)[st],s.boss),['第一夜',s.n],s.boss);return 1},[k,st,[per[p],per[(p+1)%3],per[(p+2)%3]]]);const r=await read(p===0?[k+st,k==='OPN'?1:2]:0);if(!good(r,L))bad.push(r)}}ok('会話'+(st+1),!bad.length,JSON.stringify(bad).slice(0,300))}
// 本物の流れ：初めてだけ幕開けが出る→主を倒すと幕切れ
await E(()=>{S.clear=1;S.party=[0,4,8];S.tut.o1=0;hub();stT=0;ACT.stages();return 1});await W(400);await g.screenshot({path:`act${n}list.png`});ok('一覧に第一幕',await E(()=>/第一幕/.test($('.body').textContent)&&$$('.stg').length===STAGES.length+1));
await E(()=>{ACT.go('1');return 1});ok('初めては幕開けが出る',await wait(()=>!!$('.scn',modal)));await read();await W(300);
await E(()=>{S.run=null;hub();ACT.go('1');return 1});await wait(()=>!!$('.dlg',modal));ok('二度目は短い案内',await E(()=>!$('.scn',modal)&&!!$('.dlg',modal)));await g.mouse.click(w/2,h-60);await W(300);
const fightB=async st=>{await E(st=>{B=null;S.clear=Math.max(S.clear,st);S.party=[0,4,8];newRun(st);S.run.pos=S.run.ns.length-1;board();fight(2);return 1},st);await W(400);await g.click('.skp');await wait(()=>!!B&&!B.busy&&B.h.length>0&&!!$('.blm'));await W(200)};
const mk=()=>E(()=>$('.blm').textContent),nx=()=>E(async()=>{S.run.hp=maxHP();B.es[0].it={k:'gd'};B.busy=0;B.ask=1;await ACT.endt();S.run.hp=maxHP();upd();return 1});
const weak=()=>E(async()=>{const e=B.es[0];B.en=9;B.busy=0;e.bl=0;e.gd=e.gm;const h=e.hp,s=Object.keys(SK).find(q=>SK[q].p&&SK[q].t==='one'&&SK[q].e===weakOf(e.el)),k=B.h[0];k.s=s;k.fz=0;k.hot=0;await playC(0);e.hp=h;upd();return[s,B.wh]});
await fightB(1);
ok('ネレイド：1枚凍る',await E(()=>B.h.filter(k=>k.fz).length===1)&&/氷 1枚/.test(await mk()),await mk());await g.screenshot({path:`act${n}g7.png`});
const q=await weak();ok('弱点で氷が割れる',q[1]===1&&await E(()=>!B.h.some(k=>k.fz)),q.join());
await E(()=>{const e=B.es[0];e.hp=1;e.bl=0;const k=B.h[0];k.s=Object.keys(SK).find(q=>SK[q].p&&SK[q].t==='one');k.fz=0;B.en=9;B.busy=0;playC(0);return 1});await wait(()=>!!$('.vt',modal));await g.click('.ov .btn');
ok('倒すと幕切れが出る',await wait(()=>!!$('.scn',modal)&&/泡が/.test($('.box',modal).textContent)));const ed=(await read()).length;ok('幕切れ5つ',ed===5,ed);ok('夜が進む',await E(()=>S.clear===2));
await wait(()=>!!$('.gr',modal));await g.click('.ov .btn');await W(400);for(let i=0;i<5&&await E(()=>!!$('.dlg',modal));i++){await g.mouse.click(w/2,h-60);await W(200)}await W(1000);ok('アジトへ戻る',await E(()=>mode==='hub'&&!!$('.menu')));
await E(()=>{S.clear=6;return 1});
await fightB(0);ok('ハーレク：1枚すり替え',await E(()=>B.h.filter(k=>k.sw).length===1)&&/いかさま 1枚/.test(await mk()),await mk());await g.screenshot({path:`act${n}g11.png`});await weak();ok('種が割れる',/種が割れた/.test(await mk()));await nx();ok('次はすり替わらない',await E(()=>!B.h.some(k=>k.sw)));await nx();ok('また始まる',await E(()=>B.h.filter(k=>k.sw).length===1));
await fightB(2);ok('エクリプス：予告',/月蝕まで 2/.test(await mk()),await mk());await nx();await nx();ok('3ターン目に月蝕',await E(()=>B.ecl===1));await g.screenshot({path:`act${n}g19.png`});await weak();ok('弱点で月が戻る',await E(()=>!B.ecl));
await fightB(3);const a=await E(()=>B.es[0].a);await nx();const c=await E(()=>B.es[0].a);ok('クリムゾン：上がる',Math.abs(c/a-1.06)<.001,c/a);await weak();await nx();ok('弱点のあとは上がらない',await E(()=>B.es[0].a)===c);
await fightB(4);const hit=wk=>E(async wk=>{const e=B.es[0],k=B.h[0];B.fe=0;e.bl=0;B.en=9;B.busy=0;k.s=Object.keys(SK).find(q=>SK[q].p&&!SK[q].h&&SK[q].t==='one'&&(SK[q].e===weakOf(e.el))===wk&&SK[q].e!==e.el);k.fz=0;const v=val(k,e),p=pred(k,e,0),h=e.hp;await playC(0);const d=h-e.hp;e.hp=h;upd();return[v,p,d]},wk);
const u=await hit(false);ok('ソラ：羽の衣で半分、予測も合う',u[1]===u[2]&&u[2]<u[0]*.6,u.join());const v=await hit(true);ok('弱点は羽を貫く',v[0]===v[1]&&v[1]===v[2],v.join());
await fightB(5);const z=await E(()=>{const e=B.es[0],o=e.el;B.en=9;B.busy=0;B.tw=0;B.die=2;ACT.twist();return[o,e.el,B.die]});ok('ダイス卿：ひねると弱点が変わる',z[2]===3&&z[1]===2,z.join());await g.screenshot({path:`act${n}g30.png`});
await E(()=>{B.es[0].ph=1;B.turn=2;return 1});await nx();ok('後半：氷と月蝕',await E(()=>B.ecl===1&&B.h.some(k=>k.fz)));await weak();ok('弱点でどちらも消える',await E(()=>!B.ecl&&!B.h.some(k=>k.fz)));
await E(()=>{B=null;S.run=null;S.clear=3;S.party=[0,4,8];hub();ACT.go('0');return 1});await W(300);const rb=await g.$$('.ov .btn');await rb[3].click();let t=0;for(let i=0;i<3;i++){await wait(()=>!!$('.scn',modal));t+=(await read()).length;await W(80)}ok('読み返し16個',t===16,t);
}catch(e){console.log('NG',n,'停止',e.message.slice(0,300))}}));await b.close()})()
