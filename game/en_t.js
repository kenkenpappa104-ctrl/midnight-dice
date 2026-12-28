// 英語版：日本語の残り、はみ出し、切り替えと記録の引き継ぎ。node en_t.js [m s y p]
const{chromium}=require('playwright');(async()=>{const b=await chromium.launch(),U='file://'+__dirname+'/../midnight-dice.html';
await Promise.all([['m',390,844],['s',320,568],['y',844,390],['p',1280,800]].filter(q=>process.argv.length<3||process.argv.includes(q[0])).map(async([n,w,h])=>{const c=await b.newContext({viewport:{width:w,height:h}}),g=await c.newPage(),W=t=>g.waitForTimeout(t),E=(f,a)=>g.evaluate(f,a);
g.on('pageerror',e=>console.log('ERR',n,e.message));const ok=(t,v,x='')=>console.log(v?'OK':'NG',n,t,v?'':x);
const wait=async f=>{for(let i=0;i<100;i++){if(await E(f).catch(()=>0))return 1;await W(100)}return 0};
try{await g.goto(U);await W(400);
ok('はじめは日本語',await E(()=>document.documentElement.lang==='ja'&&!EN&&/タップではじめる/.test(scr.textContent)));
await E(()=>{S.intro=1;S.coin=777;S.own[0].lv=9;return 1});await g.click('.lng');await wait(()=>EN&&!!$('.lng'));
ok('表紙のボタンで英語になり、記録も残る',await E(()=>EN&&S.coin===777&&document.title==='Midnight Dice'&&/Tap to Start/.test(scr.textContent)));
// 画面に出た文をすべて見て、日本語の残りを探す
const kit=()=>E(()=>{window.J=new Set();window.V=new Set();const re=/[\u3000-\u30ff\u3400-\u9fff\uff01-\uff5e]|undefined|NaN|\[object/;
const q=n=>{if(n.nodeType===3){if(re.test(n.data)&&n.data.trim()!=='\u65e5\u672c\u8a9e')J.add(n.data.slice(0,80))}else{if(n.getAttribute&&re.test((n.getAttribute('aria-label')||'')+(n.getAttribute('placeholder')||'')))J.add(n.outerHTML.slice(0,90));n.childNodes.forEach(q)}};
new MutationObserver(L=>L.forEach(m=>{m.addedNodes.forEach(q);if(m.type==='characterData')q(m.target)})).observe(document.body,{childList:true,subtree:true,characterData:true});
window.chk=t=>{for(const e of $$('.btn,.hb,.back,.nc .nm,.en .nm,.dawn,.togo,.stg h2,.stt,.endt,.menu button,.roll,.ult span,.mt .rs,.head .rs,.logo .rs,.gc .t,.nmw,.tlt,.trt')){const r=e.getBoundingClientRect();if(!r.width)continue;if(e.matches('.gc .t')){if(e.offsetLeft+e.scrollWidth>e.closest('.gc').offsetWidth+3)V.add(t+'：'+e.textContent);continue}const rg=document.createRange();rg.selectNodeContents(e);const q=rg.getBoundingClientRect(),lim=e.closest('.gc,.nc,.btn,.hb')||e,l=lim.getBoundingClientRect(),z=3;
if(q.right>l.right+z||q.left<l.left-z||q.right>innerWidth+4||(e.matches('.btn,.hb')&&e.scrollHeight>e.clientHeight+3))V.add(t+'：'+e.textContent.slice(0,40))}};return 1}),J_=new Set(),V_=new Set(),keep=async()=>{(await E(()=>[...J])).forEach(x=>J_.add(x));(await E(()=>[...V])).forEach(x=>V_.add(x))};await kit();
const cl=()=>E(()=>{modal.classList.remove('on');modal.innerHTML='';return 1}),look=async(t,f,a)=>{await E(f,a);await W(260);await E(t=>chk(t),t)};
await E(()=>{chk('表紙');for(const t of TRO)S.tro[t[0]]=1;for(const k of['b','n','bt','tw','cn','bs','ko'])S.tut[k]=1;for(const k in ACT2)S.tut['bd'+ACT2[k].bd]=1;SP.forEach((s,i)=>{S.own[i]=N(35);S.dex[i]=2;S.talk[i]=1});S.clear=6;S.a2=6;S.coin=99999;S.party=[74,77,80];S.spd=1.8;newQ();return 1});
const jm=await E(()=>{const j=JSON.stringify([SK,SP,EL,GIM,STAGES,TILE,RELIC,ITEM,TRO.map(t=>t.slice(0,3)),QU,TR_,LINES,BDT,ACT2,LAW,PERS,TN]);const m=j.match(/.{0,30}[\u3000-\u30ff\u3400-\u9fff\uff01-\uff5e].{0,30}/);return m?m[0]:''});ok('データに日本語が残っていない',!jm,jm);
ok('夜話480話がすべて英語',await E(()=>{let k=0;for(let i=0;i<SP.length;i++)for(let q=0;q<4;q++){const t=tale(i,q);if(t&&t.l.length&&!/[\u3040-\u30ff\u3400-\u9fff]/.test(t.t+t.l.join('')))k++}return k===SP.length*4}));
await look('アジト',()=>{hub();return 1});await look('設定',()=>{ACT.opt();return 1});await cl();await look('遊び方',()=>{help();return 1});await cl();await look('引き継ぎ',()=>{carry();return 1});await cl();
for(const k of[0,1,2,3])await look('夜を選ぶ'+k,k=>{ACT.stt(k);return 1},k);
for(const a of['team','sort','fuse','gacha','quest','dex'])await look(a,a=>{ACT[a]();return 1},a);
await E(()=>{S.own[50].lv=1;S.own[60].lv=5;S.talk={};return 1});for(const i of[3,15,29,60,74,101])await look('仲間'+i,i=>{ACT.noct(i);return 1},i);
for(const i of[0,15,33,60,90,107]){await look('図鑑'+i,i=>{ACT.dexi(i);return 1},i);await cl()}
await E(()=>{S.dex={0:2};delete S.own[90];return 1});for(const i of[7,60,70,90,100]){await look('図鑑（まだ）'+i,i=>{ACT.dexi(i);return 1},i);await cl()}
await E(()=>{SP.forEach((s,i)=>{S.dex[i]=2;S.own[i]=S.own[i]||N(35)});return 1});
await look('召喚',()=>{ACT.pull(5);return 1});await W(1800);await E(()=>chk('召喚の結果'));await cl();
await look('盤',()=>{busy=false;newRun(2);S.run.rel=[0,1,2,3,4,5,6,7,8,9];S.run.law=0;board();return 1});await look('店',()=>{shop();return 1});await cl();await look('道具',()=>{ACT.bag();return 1});await cl();
for(const t of await E(()=>Object.keys(TILE).filter(t=>!['fight','elite','boss','start','enemy'].includes(t)))){await look('マス'+t,t=>{busy=true;Promise.resolve(land(t)).catch(()=>{});return 1},t);await cl()}
for(let i=0;i<16;i++){await E(i=>{const R=Math.random;Math.random=()=>(i+.5)/16;try{event()}finally{Math.random=R}return 1},i);await W(150);await E(i=>chk('出来事'+i),i);await cl()}
for(const k of await E(()=>A2K))await look('第二幕の盤'+k,k=>{busy=false;B=null;S.run=null;newRun(k);board();return 1},k);
// 主との戦い：4つの画面で手分けして、全員ぶん
const all=await E(()=>Object.keys(GIM).map(Number).filter(i=>Object.values(STAGES).some(s=>s.boss===i))),part=all.filter((_,i)=>i%4==='msyp'.indexOf(n));let done=0;
const idle=async N=>{for(let q=0;q<N&&!await E(()=>!B||!B.busy);q++){await E(()=>{const s=$$('[data-a=ans]',modal).at(-1);s&&s.click();return 1});await W(70)}};
await E(()=>{busy=false;B=null;S.run=null;save();return 1});
for(const id of part){await keep();await g.reload();await wait(()=>!!$('.lng'));await kit();await E(id=>{const k=Object.keys(STAGES).find(k=>STAGES[k].boss===id);newRun(isNaN(k)?k:+k);board();fight(2);return 1},id);
for(let q=0;q<80&&!await E(()=>!!B&&!B.busy&&B.h.length>0);q++){await E(()=>{const s=$('.skp',modal)||$('[data-a=ans]',modal);s&&s.click();return 1});await W(100)}
if(await E(id=>!!B&&B.es[0].id===id,id))done++;
for(let t=0;t<3;t++){await E(()=>{if(B&&!B.busy){S.run.hp=maxHP();B.en=9;upd();chk('戦闘')}return 1});
for(let k=0;k<3;k++){await E(()=>{if(B&&!B.busy){const x=B.h.findIndex(k=>cost(k)<=B.en);if(x>=0){B.sel=x;upd();chk('戦闘');playC(x)}}return 1});await idle(30)}
if(!t)await look('癖',()=>{if(B&&!B.busy)ACT.gim();return 1}).then(cl);
await E(()=>{if(B&&!B.busy){const e=B.es[0];if(e&&e.hp>e.max*.5)e.hp=Math.round(e.max*.49);S.run.hp=maxHP();B.ask=1;ACT.endt()}return 1});await idle(40);if(await E(()=>!B))break}}
ok('主'+part.length+'体と戦える',done===part.length,done);
await E(()=>{if(S.run)S.run.hp=1;return 1});
await keep();const j=[...J_],v=[...V_];ok('画面に日本語が出ない',!j.length,j.slice(0,25).join(' / '));ok('文字がはみ出さない',!v.length,v.slice(0,40).join(' / '));
await E(()=>{B=null;btEnd=null;modal.classList.remove('on');modal.innerHTML='';busy=false;S.run=null;newRun(2);S.coin=4321;save();title();return 1});
ok('記録に文が入っていない',await E(()=>!/[\u3040-\u30ff\u3400-\u9fff]/.test(JSON.stringify(S))));
await g.click('.lng');await wait(()=>!EN&&!!$('.lng'));ok('日本語へ戻しても、途中の盤と記録が残る',await E(()=>S.coin===4321&&!!S.run&&/タップではじめる/.test(scr.textContent)));
await g.reload();await wait(()=>!!$('.lng'));ok('開き直しても選んだ言語のまま',await E(()=>!EN));
await g.goto(U+'?lang=en');await wait(()=>!!$('.lng'));ok('?lang=en で英語',await E(()=>EN));
await E(()=>{hub();ACT.opt();return 1});await W(300);await g.click('#modal .btn:has-text("日本語")');await wait(()=>!EN&&!!$('.lng'));ok('設定からも戻せて、URLの指定が消える',await E(()=>!EN&&!/lang=/.test(location.search)));
await E(()=>{hub();ACT.opt();return 1});await W(300);ok('設定に English',await E(()=>/English/.test(modal.textContent)))
}catch(e){console.log('NG',n,'停止',e.message.slice(0,300))}}));await b.close()})();
