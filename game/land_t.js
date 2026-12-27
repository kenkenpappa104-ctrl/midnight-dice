// 横向きの画面：はみ出し、押せるか、回しても続くか。node land_t.js
const{chromium}=require('playwright');(async()=>{const b=await chromium.launch();await Promise.all([[568,320],[667,375],[844,390],[932,430],[1366,650],[1920,950]].filter(([w])=>!process.argv[2]||(process.argv[2]==='pc')===w>1000).map(async([w,h])=>{const n=w,pc=w>1000,g=await b.newPage({viewport:{width:w,height:h}}),W=t=>g.waitForTimeout(t),E=(f,a)=>g.evaluate(f,a);g.on('pageerror',e=>console.log('ERR',n,e.message));const ok=(t,v,x='')=>console.log(v?'OK':'NG',n,t,v?'':JSON.stringify(x));
const wait=async(f,N=100)=>{for(let i=0;i<N;i++){if(await E(f))return 1;await W(100)}return 0};
// 押す物が画面の中にあり、まん中を押すと本人に当たる（札は重なるので左端で見る）
const hit=q=>E(q=>$$(q).filter(e=>e.offsetParent&&!e.disabled).map(e=>{const r=e.getBoundingClientRect(),x=e.closest('.hand')?r.left+11*Z:r.left+r.width/2,y=r.top+r.height/2,t=document.elementFromPoint(x,y);return r.left<-24*Z||r.right>innerWidth+8||r.top<-1||r.bottom>innerHeight+4||!(e===t||e.contains(t))||r.height<33?(e.textContent.trim().slice(0,12)+[r.left,r.top,r.right,r.bottom].map(Math.round)):0}).filter(Boolean),q);
const wide=()=>E(()=>$$('.scr *').filter(e=>!e.closest('svg,.bg,.hubart')&&e.children.length===0&&e.textContent.trim()&&(r=>r.width&&(r.right>innerWidth+1||r.left<-1))(e.getBoundingClientRect())).map(e=>e.textContent.slice(0,14)));
try{await g.goto('file://'+__dirname+'/../midnight-dice.html');await W(300);ok('画面いっぱいに広がる',await E(()=>LS()&&Math.abs(app.getBoundingClientRect().width-innerWidth)<2&&Math.abs(app.getBoundingClientRect().height-innerHeight)<2));
await E(()=>{S.intro=1;for(const t of TRO)S.tro[t[0]]=1;for(const k of['b','n','bt','tw','cn','bs','ko'])S.tut[k]=1;for(const k in ACT2)S.tut['bd'+ACT2[k].bd]=1;SP.forEach((s,i)=>{if(i<70){S.own[i]=N(35);S.dex[i]=2}});S.clear=6;S.a2=3;S.coin=99999;S.party=[7,40,9];hub();return 1});await wait(()=>$$('.menu button').every(e=>e.getAnimations().every(a=>a.playState==='finished')));await W(200);
let r=await hit('.menu button,.top button');ok('アジトのボタンが押せる',!r.length,r);
for(const a of['stages','team','fuse','gacha','quest','dex']){await E(a=>{ACT[a]();return 1},a);await W(200);r=await wide();const s=await E(()=>$('.body').scrollWidth<=$('.body').clientWidth+1);ok(a+' が横にはみ出さない',!r.length&&s,r)}
await E(()=>{ACT.gacha();return 1});r=await hit('.gch .btn');ok('召喚のボタンがひと目で入る',!r.length,r);
await E(()=>{ACT.stt(1);return 1});await W(150);ok('夜の札の文が切れない',await E(()=>$$('.stg').every(e=>e.scrollHeight<=e.clientHeight+14)));
await E(()=>{ACT.noct(7);return 1});await W(150);r=await wide();ok('詳細が横にはみ出さない',!r.length,r);
// 盤
await E(()=>{newRun(2);S.run.rel=[0,1,2,3,4,5,6,7,8,9];S.run.pos=S.run.ns.findIndex(n=>n.lv===8);board();return 1});await W(700);r=[...await hit('.hud button,.dock button,.rel button'),...await wide()];ok('盤の操作が押せる',!r.length,r);
ok('駒が道の側に見える',await E(()=>{const p=$('#pawnb').getBoundingClientRect(),d=$('.dock').getBoundingClientRect();return p.top>20&&p.bottom<innerHeight-20&&p.left>0&&p.right<d.left+4}));
ok('「駒へもどる」は駒が見えるあいだ出ない',await E(()=>{here();return !$('.here')}));await E(()=>{$('.bview').scrollTop=0;return 1});ok('離れると「駒へもどる」が出る',await wait(()=>!!$('.here'),40));await E(()=>{place(true);return 1});await W(250);
ok('残りの数字が欠けない',await E(()=>$('.togo').getBoundingClientRect().right<=$('.hpw').getBoundingClientRect().right));
// 戦闘
for(const[k,q]of[['3体',[1,5,9]],['2体',[2,6]]]){await E(q=>{B=null;btEnd=null;fight(0,0,q);return 1},q);await wait(()=>!!B&&!B.busy&&B.h.length>0);await W(300);await wait(()=>$$('.hand .gc').every(e=>e.getAnimations().every(a=>a.playState==='finished')));await W(200);r=[...await hit('.scr>.hud button,.en,.bdock .endt,.twb,.ult,.hand .gc'),...await E(()=>{const d=$('.bdock').getBoundingClientRect().left;return $$('.en .it,.en .nm,.en .hp,.en .st').filter(e=>e.textContent.trim()&&(a=>a.left<-1||a.right>d+1||a.bottom>innerHeight+1)(e.getBoundingClientRect())).map(e=>e.textContent.slice(0,12))})];ok(k+'の戦闘がすべて押せて収まる',!r.length,r)}
ok('手札とターン終了が重ならない',await E(()=>{const a=$('.endt').getBoundingClientRect();return $$('.hand .gc').every(c=>c.getBoundingClientRect().top>=a.bottom-6)}));
ok('HPの数字が欠けない',await E(()=>{const a=$('.bh .n').getBoundingClientRect(),u=$('.ult').getBoundingClientRect(),l=$('.eng').getBoundingClientRect();return a.right<=u.left+1&&a.left>=l.right-1}));
// 回す
const st=()=>E(()=>JSON.stringify([S.run.hp,B.en,B.die,B.h.map(k=>k.u),B.es.map(e=>e.hp)])),s0=await st();await g.setViewportSize({width:h,height:w+80});await W(500);
ok('縦に回しても戦闘が続く',await st()===s0&&await E(()=>!LS()&&$('.bdock').getBoundingClientRect().width===app.clientWidth&&$$('.hand .gc').every(c=>(a=>a.left>=-6&&a.right<=innerWidth+6)(c.getBoundingClientRect()))));
await g.setViewportSize({width:w,height:h});await W(500);r=await hit('.hand .gc,.endt');ok('横に戻しても押せる',await st()===s0&&!r.length,r);
const c=await E(()=>{B.en=9;upd();const c=$$('.hand .gc')[0].getBoundingClientRect();return[c.left+11*Z,c.top+90*Z]});await g.mouse.click(c[0],c[1]);await W(250);ok('札を選べる',await E(()=>B.sel===0));
const h0=await E(()=>B.h.map(k=>k.u).join());await g.click('.endt');await W(200);if(await E(()=>B.ask))await g.click('.endt');await W(300);ok('ターンを終えられる',await wait(()=>!B||!B.busy)&&await E(h=>!B||B.h.map(k=>k.u).join()!==h,h0));
if(pc){ok('敵の上に数字が出る',await E(()=>{if(!B){S.run=null;newRun(2);board();fight(0,0,[1,5]);}const i=B.es.findIndex(e=>e.hp>0),[x,y]=pos(i),q=$$('.en')[i].querySelector('.art').getBoundingClientRect();return Math.abs(x*Z-(q.left+q.width/2))<2&&Math.abs(y*Z-(q.top+q.height/2))<2}))}
// 会話
await E(()=>{B=null;btEnd=null;S.run=null;newRun('t0');S.run.pos=S.run.ns.length-1;board();fight(2);return 1});await wait(()=>!!$('.scn',modal));await W(500);ok('掛け合いの顔と台詞が収まる',await E(()=>{const x=$('.scn .box').getBoundingClientRect(),d=[...$$('.cast>div')].map(e=>e.getBoundingClientRect());return x.bottom<=innerHeight&&$('.scn .box').scrollHeight<=$('.scn .box').clientHeight+1&&d.every(a=>a.top>-30&&a.left>-40&&a.right<innerWidth+40)}));
await E(()=>{const T=[...Array(120).keys()].flatMap(i=>[0,1,2,3].flatMap(k=>tale(i,k).l)).sort((a,b)=>b.length-a.length)[0];say(7,[T],[TN[0],'長い話']);return 1});await W(400);ok('いちばん長い夜話が収まる',await E(()=>{const x=$('.dlg .box').getBoundingClientRect();return x.top>60&&x.bottom<=innerHeight}));
if(pc){await E(()=>{modal.classList.remove('on');modal.innerHTML='';B=null;btEnd=null;S.run=null;hub();ACT.opt();return 1});await W(300);await g.click('#modal .btn:has-text("画面の形")');await W(300);ok('設定で縦長にできる',await E(()=>!LS()&&app.clientWidth===480&&Z===1&&JSON.parse(localStorage.getItem(KEY)).pv===1));await g.click('#modal .btn:has-text("画面の形")');await W(300);ok('横長に戻せる',await E(()=>LS()&&Z>1))}
// 文字入力で縦画面の高さが縮んでも、横向き扱いにしない
await g.setViewportSize({width:412,height:380});ok('入力中の縦画面は縦のまま',await E(()=>!LS()));
}catch(e){console.log('NG',n,'停止',e.message.slice(0,300))}}));await b.close()})()
