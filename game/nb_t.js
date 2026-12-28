// 第二幕の道中の36体：データ、出会い、合体と召喚の開放、新しい札、画面の収まり。node nb_t.js
const{chromium}=require('playwright');(async()=>{const b=await chromium.launch();await Promise.all([['s',320,568],['m',412,892]].map(async([n,w,h])=>{const g=await b.newPage({viewport:{width:w,height:h}}),W=t=>g.waitForTimeout(t),E=(f,a)=>g.evaluate(f,a);g.on('pageerror',e=>console.log('ERR',n,e.message));const ok=(t,v,x='')=>console.log(v?'OK':'NG',n,t,v?'':x),sh=t=>g.screenshot({path:`nb${n}${t}.png`});
const wait=async(f,N=80)=>{for(let i=0;i<N;i++){if(await E(f))return 1;await W(100)}return 0};
try{await g.goto('file://'+__dirname+'/../midnight-dice.html');await W(300);
await E(()=>{S.intro=1;for(const t of TRO)S.tro[t[0]]=1;for(const k of['b','n','bt','tw','cn','bs','ko'])S.tut[k]=1;SP.slice(0,72).forEach((s,i)=>{S.own[i]=N(35);S.dex[i]=2});S.clear=5;S.a2=0;S.coin=99999;hub();return 1});
ok('36体、★2〜4が12体ずつ、性格も12体ずつ',await E(()=>{const A=SP.slice(72,108);return A.length===36&&[2,3,4].every(r=>A.filter(s=>s.r===r).length===12)&&[0,1,2].every(p=>A.filter(s=>s.per===p).length===12)}));
ok('三人組は★も性格も属性もばらばら',await E(()=>{for(let i=72;i<108;i+=3)for(const k of['r','per','e'])if(new Set([0,1,2].map(j=>SP[i+j][k])).size<3)return false;return true}));
ok('各夜に六体ずつ',await E(()=>A2K.slice(0,6).every(k=>nbK(k).every(i=>ACT2[k].pool.includes(i))&&ACT2[k].pool.filter(i=>i>=72).length===6)));
ok('夜話が4話ずつ',await E(()=>SP.slice(72,108).every(s=>[0,1,2,3].every(i=>{const T=tale(s.id,i);return T.t&&T.l.length>=2&&T.l.every(l=>l.length>5)}))));
ok('第二幕の前は合体と召喚に出ない',await E(()=>{for(let a=0;a<72;a++)for(let c=0;c<72;c++)if(a!==c&&a!==30&&c!==30&&fuseRes(a,c)>=72)return false;return!SP.slice(72,108).some(s=>nbOK(s.id))&&/まだ見ぬ夜の道中/.test(where(72))}));
await E(()=>{S.clear=6;S.a2=2;return 1});ok('進んだ夜までの18体が召喚に出る',await E(()=>SP.slice(72,108).filter(s=>nbOK(s.id)).length===18&&/狼のいない森」の道中/.test(where(72))&&/召喚/.test(where(72))&&!/召喚/.test(where(107))));
ok('全員が合体でも作れる',await E(()=>{const f=new Set();for(let a=0;a<108;a++)for(let c=72;c<108;c++)if(a!==c&&a!==30)f.add(fuseRes(a,c));return SP.slice(72,108).every(s=>f.has(s.id))}));
// 出会いと戦い
for(let i=0;i<6;i++){const r=await E(i=>{S.a2=i;S.run=null;S.auto=0;B=null;btEnd=null;modal.classList.remove('on');modal.innerHTML='';for(const k in ACT2)S.tut['bd'+ACT2[k].bd]=1;newRun(A2K[i]);S.run.pos=1;board();fight(0,0,nbK(A2K[i]).slice(0,3));return 1},i);await wait(()=>!!B&&!B.busy&&B.h.length>0);await W(200);
ok('t'+i+' 三体と戦える',await E(()=>$$('.en').length===3&&$$('.en .nm').every(e=>{const r=e.getBoundingClientRect();return r.left>=-1&&r.right<=innerWidth+1})),await E(()=>$$('.en .nm').map(e=>Math.round(e.getBoundingClientRect().left)+'-'+Math.round(e.getBoundingClientRect().right)).join()));await sh('f'+i);
await E(i=>{B=null;btEnd=null;board();fight(1,0,[nbK(A2K[i])[5]]);return 1},i);await wait(()=>!!B&&!B.busy&&B.k===1&&B.h.length>0);await W(150);if(i===1)await sh('elite')}
// 新しい札
const cards=await E(()=>['uA','uB','uC','uD','uE','uF','uG','uH','uI','uJ','uK','uL','a0','a1','a2','a3','a4','a5'].filter(k=>SK[k]));ok('新しい札18枚',cards.length===18);let bad=[];
for(const s of cards){const r=await E(async s=>{const c=SK[s],R=S.run,e=B.es[0];e.max=e.hp=9999;e.bl=e.wk=e.dn=0;e.gd=e.gm=99;B.en=9;B.busy=0;B.die=4;B.bl=0;R.hp=20;R.g=0;B.dr=B.dr.length>4?B.dr:deck().slice(0,8);const k={o:0,m:1,s,pip:2,u:++B.uid,fz:0,hot:0,th:0,sl:0};B.h=[k];upd();const hp=e.hp,en=9-c.c;await playC(0);const o=[];if((c.p||c.dp)&&!(e.hp<hp))o.push('傷');if(c.hl&&!(R.hp>20))o.push('回復');if(c.bl&&!(B.bl>0))o.push('防御');if(c.dr&&B.h.length<c.dr)o.push('引く');if(c.wk&&!e.wk)o.push('弱体');if(c.ug&&R.g<c.ug)o.push('奥義');if(c.eg&&B.en<=en)o.push('エナジー');if(!sdesc(s))o.push('説明');return o.join('')},s);if(r)bad.push(s+r)}ok('どの札も説明どおりに効く',!bad.length,bad.join());
await E(()=>{const Z={o:0,m:1};const u=['uA','uD','uJ','uK','a1'];B.h=u.map((s,i)=>({...Z,s,pip:i+1,u:++B.uid,o:72+i}));B.en=9;B.busy=0;upd();return 1});await W(400);await sh('card');
// 仲間入り・詳細・図鑑・編成
await E(()=>{B=null;btEnd=null;S.run=null;S.a2=6;for(let i=72;i<108;i++){gain(i,30);S.talk[i]=1}S.party=[74,77,80];save();hub();return 1});await W(500);await sh('hub');
ok('36体そろうと実績',await E(()=>TRO.find(t=>t[0]==='d72')[3]()&&TRO.find(t=>t[0]==='d108')[3]()));
ok('記録を書き出して読み戻せる',await E(()=>{const d=dec(enc());return!!d&&d.own[107].lv===30&&d.party.join()==='74,77,80'}));
bad=[];for(let i=72;i<108;i++){const r=await E(i=>{ACT.noct(i);const o=$$('.body *').filter(e=>e.children.length===0&&e.textContent.trim()&&e.getBoundingClientRect().right>innerWidth+1&&!e.closest('svg')).length;return o},i);if(r)bad.push(i+':'+r);if([79,94,104].includes(i)){await W(150);await sh('n'+i)}}ok('詳細がはみ出さない',!bad.length,bad.join());
await E(()=>{ACT.team();return 1});await W(400);await E(()=>{$('.body').scrollTop=99999});await W(300);await sh('team');await E(()=>{dxE=-1;ACT.dex();const c=$$('.grid .nc')[74];c.scrollIntoView();return 1});await W(300);await sh('dex');
// 会話の並び：新しい仲間は、主より左
await E(()=>{newRun('t0');S.run.pos=S.run.ns.length-1;board();fight(2);return 1});await wait(()=>!!$('.scn',modal));await W(500);ok('会話では主が右端',await E(()=>[...$$('.cast>div')].pop().dataset.w==='66'));await sh('scene');
}catch(e){console.log('NG',n,'停止',e.message.slice(0,300))}}));await b.close()})()
