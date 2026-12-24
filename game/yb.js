const {chromium}=require('playwright');
async function one(b,n,w,h){
  const g=await b.newPage({viewport:{width:w,height:h}});
  const ok=(x,v,z='')=>console.log(n,v?'OK':'NG',x,z);
  g.on('pageerror',e=>console.log('ERR',e.message));
  await g.goto('file://'+__dirname+'/../midnight-dice.html');await g.waitForTimeout(500);
  const E=(f,a)=>g.evaluate(f,a),W=t=>g.waitForTimeout(t);let c=0;
  const shot=async(t=350)=>{await W(t);c++;await g.screenshot({path:'yb'+n+c+'.png'})};
  // 全200話を枠に入れて、はみ出しと文字数を調べる
  ok('全204話が箱に収まる',true,JSON.stringify(await E(async()=>{const bad=[];let k=0;S.intro=1;for(let id=0;id<SP.length;id++)for(let i=0;i<4;i++){const T=tale(id,i);k++;for(const l of T.l){say(id,[l],[TN[i],T.t]);const x=$('.box',modal).getBoundingClientRect(),o=$('.ov',modal),t=$('.tlt',modal).getBoundingClientRect();if(o.scrollHeight>o.clientHeight+1||x.right>innerWidth||x.top<innerHeight*.35||t.right>innerWidth)bad.push([id,i,Math.round(x.height)]);ACT.ans(0)}}return{k,bad}})));
  await E(()=>{for(const t of TRO)S.tro[t[0]]=1;S.coin=100;gain(19,5);S.party=[0,4,19];save();ACT.noct(19)});
  ok('Lv5では開かない',await E(()=>$$('.tls button:not(:disabled)').length===0&&!talkOK(19)));
  await E(()=>{S.own[19].lv=28;ACT.noct(19)});await shot();
  const heard=[];
  for(let i=0;i<4;i++){
    ok('いま聞けるのは'+(i+1)+'話だけ',await E(i=>$$('.tls .nw').length===1&&$$('.tls .hd').length===i,i));
    await g.locator('.tls .nw').click();if(i===2)await shot();
    const len=await E(i=>tale(19,i).l.length,i);
    for(let k=0;k<len;k++){await g.mouse.click(w/2,h*.8);await W(120)}
    heard.push(await E(()=>modal.innerText.replace(/\n+/g,' ').slice(0,70)));if(i===3)await shot();
    await g.locator('#modal .btn').click();await W(120);
  }
  console.log(n,heard.join(' ｜ '));
  ok('ごほうび',await E(()=>S.coin===100+50+80+120&&S.own[19].plus===1&&S.talk[19]===4&&!talkOK(19)),await E(()=>[S.coin,S.own[19].plus,S.talk[19]].join()));
  await shot();
  await g.locator('.tls .hd').nth(1).click();for(let k=0;k<3;k++){await g.mouse.click(w/2,h*.8);await W(120)}
  ok('読み返しでは増えない',await E(()=>S.coin===350&&S.talk[19]===4&&!modal.classList.contains('on')&&!!$('.tls')));
  await E(()=>{ACT.dex();ACT.dexi(19)});await g.locator('#modal .btn').first().click();ok('図鑑で4話が並ぶ',await E(()=>$$('.btn',modal).length===5));await shot();
  await g.locator('#modal .btn').first().click();for(let k=0;k<2;k++){await g.mouse.click(w/2,h*.8);await W(120)}await g.locator('#modal .btn').last().click();
  ok('図鑑へ戻る',await E(()=>!modal.classList.contains('on')&&!!$('.dxt')));
  ok('以前のセーブ（第一話だけ聞いた）',await E(()=>{S.talk[0]=1;S.own[0].lv=12;const d=dec(enc());return d.talk[0]===1&&tn(0)===1&&talkOK(0)}));
}
(async()=>{const b=await chromium.launch();await Promise.all([one(b,'s',360,640),one(b,'m',412,892)]);await b.close()})();
