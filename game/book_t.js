// 書きなおした絵本：6本そろうと開く。進み具合の表示、一覧での読みかえし、画面におさまるか
const {chromium}=require('playwright');
(async()=>{
const b=await chromium.launch();
await Promise.all([['m',412,892,''],['s',320,568,''],['e',320,568,'?lang=en'],['l',844,390,'?lang=en']].map(async([n,w,h,q])=>{
  const g=await b.newPage({viewport:{width:w,height:h}}),W=t=>g.waitForTimeout(t),E=(f,a)=>g.evaluate(f,a),ok=(t,v,x)=>console.log(v?'OK':'NG',n,t,x||'');
  g.on('pageerror',e=>console.log('ERR',n,e.message));
  await g.goto('file://'+__dirname+'/../midnight-dice.html'+q);await W(400);
  await E(()=>{S.intro=1;S.clear=6;S.a2=A2K.length;for(const t of TRO)if(!/^j/.test(t[0]))S.tro[t[0]]=1;for(const k of['b','n','bt','tw','cn','bs','ko','rl','ch'])S.tut[k]=1;SP.forEach(s=>{S.dex[s.id]=2});stT=1;ACT.stages();return 1});await W(300);
  ok('踏破前は、読むボタンがない',await E(()=>!$('[data-a=fbk]')));
  ok('五つでは開かない',await E(()=>{FBS.slice(0,5).forEach(k=>{S.sd[k]=1});ACT.stages();return !$('[data-a=fbk]')&&/5\/6/.test(document.body.innerText)}));
  ok('六つで読める',await E(()=>{S.sd[FBS[5]]=1;ACT.stages();return !!$('[data-a=fbk]')}));
  await E(()=>$('[data-a=fbk]').scrollIntoView({block:'center'}));await W(300);await g.screenshot({path:'bo'+n+'0.png'});
  await g.click('[data-a=fbk]');await W(700);
  let c=0,bad=0;
  for(;c<30&&await E(()=>!!$('.scn',modal));c++){
    if(!await E(()=>document.documentElement.scrollWidth<=innerWidth&&[...modal.querySelectorAll('.scn p')].every(x=>{const a=x.getBoundingClientRect();return a.bottom<=innerHeight+1&&a.right<=innerWidth+1})))bad++;
    if(c===3)await g.screenshot({path:'bo'+n+'1.png'});
    await g.mouse.click(w/2,h-40);await W(260);
  }
  ok('会話がさいごまで進み、おさまる',c>=10&&c<30&&!bad,c+' '+bad);await W(400);
  ok('読みおえると一覧にもどる',await E(()=>!!$('[data-a=fbk]')&&!$('.scn',modal)));
  ok('実績「いましめのない本」',await E(()=>!!TRO.find(t=>t[0]==='j7')[3](S)));
  await g.close();
}));
await b.close();
})();
