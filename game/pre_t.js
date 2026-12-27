// 主の前の会話：本編6夜×性格3つ、終わらない夜5体、主が編成にいるとき、とばす
const{chromium}=require('playwright');(async()=>{const b=await chromium.launch();await Promise.all([['s',320,568],['m',412,892]].map(async([n,w,h])=>{const g=await b.newPage({viewport:{width:w,height:h}}),W=t=>g.waitForTimeout(t),E=(f,a)=>g.evaluate(f,a);
g.on('pageerror',e=>console.log('ERR',n,e.message));const ok=(t,v,x='')=>console.log(v?'OK':'NG',n,t,v?'':x);
try{await g.goto('file://'+__dirname+'/../midnight-dice.html');await W(300);
await E(()=>{S.intro=1;for(const t of TRO)S.tro[t[0]]=1;S.clear=6;for(const k of['b','n','bt','tw','cn','bs','ko'])S.tut[k]=1;SP.forEach((s,i)=>S.own[i]=N(20));hub()});
const go=(st,pt,boss)=>E(([st,pt,boss])=>{B=null;S.party=pt;newRun(st);if(boss!=null)S.run.boss=boss;S.run.pos=S.run.ns.length-1;board();fight(2);return 1},[st,pt,boss]);
// 最後の1つ手前まで読み、残りは画面を閉じて次へ（戦闘は始めない）
const talk=async img=>{const r=[];for(let k=0;k<12;k++){const s=await E(()=>{if(!$('.scn',modal))return null;const q=$('.box',modal),z=q.getBoundingClientRect(),m=$('.cast .on',modal),c=$$('.cast>div',modal).map(d=>+d.dataset.w);return{t:q.textContent,over:q.scrollHeight>q.clientHeight+1||z.bottom>innerHeight,on:m?SP[+m.dataset.w].n:null,n:$('.nmw',modal).textContent,c,last:!keep_}});if(!s)break;r.push(s);if(img&&k===img[1]){await W(350);await g.screenshot({path:`pre${n}${img[0]}.png`})}if(s.last)break;await g.mouse.click(w/2,h-60);await W(50)}return r};
const good=(r,len,boss)=>r.length===len&&r.every(s=>!s.over&&!/undefined|\[object/.test(s.t)&&(!s.on||s.on===s.n)&&s.c[s.c.length-1]===boss);
const per=await E(()=>[0,1,2].map(p=>SP.findIndex((s,i)=>s.per===p&&s.e<5&&![3,7,11,15,19,30].includes(i))));
for(let st=0;st<6;st++){const bs=await E(s=>STAGES[s].boss,st),bad=[],tx=new Set;for(let p=0;p<3;p++){await go(st,[per[p],per[(p+1)%3],per[(p+2)%3]]);await W(120);const r=await talk(p===st%3?[st,2]:0);if(!good(r,5,bs)||r[0].c[0]!==per[p])bad.push(r);tx.add(r.map(s=>s.t).join())}ok('本編'+(st+1),!bad.length&&tx.size===3,JSON.stringify(bad).slice(0,400))}
{const bad=[];for(const i of[3,7,11,15,19]){await go(6,per,i);await W(120);const r=await talk(i===7?['e',1]:0);if(!good(r,2,i))bad.push(r)}ok('終わらない夜',!bad.length,JSON.stringify(bad).slice(0,400))}
await go(0,[11,per[1],per[2]]);await W(120);ok('主が編成にいても別の仲間が話す',await E(p=>$$('.cast>div',modal).map(d=>+d.dataset.w).join()===p+',11',per[1]));
await g.click('.skp');await W(2600);ok('とばすと戦いが始まる',await E(()=>!!B&&B.k===2&&B.es[0].id===11&&!modal.classList.contains('on')&&B.h.length>0&&!keep_));
}catch(e){console.log('NG',n,'停止',e.message.slice(0,300))}}));await b.close()})()
