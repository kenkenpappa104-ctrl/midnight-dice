// 実際のボタンを押して遊ぶボット
const {chromium,devices}=require('playwright');(async()=>{const b=await chromium.launch();const runs=+process.argv[2]||4;const nights=+process.argv[3]||6;
await Promise.all([...Array(runs)].map(async(_,ri)=>{const small=ri%2;const g=await (await b.newContext({viewport:small?{width:360,height:640}:{width:390,height:844},hasTouch:true,isMobile:true})).newPage();let log=[];g.on('pageerror',e=>console.log(ri,'ERR',e.message,(e.stack||'').split('\n').slice(1,3).join('|')));
await g.goto('file://'+__dirname+'/../midnight-dice.html');await g.waitForTimeout(600);
const res=await g.evaluate(async([nights,ri])=>{const out=[],miss={};if(ri%2){S.intro=1;S.clear=5;S.party=[2,21,29];for(const i of[2,21,29,23,25,27,14]){S.own[i]=N(30);S.dex[i]=2}for(const i of[2,21,23])S.talk[i]=1}S.spd=60;const real=setTimeout;window.setTimeout=(f,ms,...a)=>real(f,Math.min(ms,ms/25),...a);
const nap=ms=>new Promise(r=>real(r,ms));const vis=e=>e&&!e.disabled;let stuck=0,last='',log=[];const click=e=>{log.push(e.dataset.a+':'+(e.dataset.v||''));if(log.length>14)log.shift();e.scrollIntoView({block:'nearest'});const r=e.getBoundingClientRect(),h=document.elementFromPoint(e.dataset.a==='card'?r.left+16:r.left+r.width/2,r.top+r.height/2);if(!h||!e.contains(h)){const k=e.dataset.a+'<'+(h&&(h.id||h.className.baseVal||h.className||h.tagName));miss[k]=(miss[k]||0)+1}e.click()};
let st=null,t0=performance.now(),cards=0,minHand=99,over=0;
const check=()=>{for(const q of document.querySelectorAll('.btn,.roll,.endt,.menu button')){const r=q.getBoundingClientRect();if(r.width&&(r.right>innerWidth+14||r.left<-20)&&!q.closest('.menu'))over++}};
while(out.length<nights&&performance.now()-t0<48000){await nap(4);
 const sig=JSON.stringify([S.run&&S.run.pos,S.run&&S.run.hp,S.coin,B&&B.h.length,B&&B.en,B&&B.sel,modal.innerHTML.length,mode,scr.innerHTML.length]);if(sig===last)stuck++;else stuck=0;last=sig;if(stuck>700){out.push('STUCK '+log.join(',')+' busy='+busy+' modal='+modal.innerText.slice(0,80));break}
 if(modal.classList.contains('on')){check();const o=[...modal.querySelectorAll('[data-a=ans]')].filter(vis);if(!o.length)continue;const tx=modal.innerText;let c=o[0];
  if(/闇市/.test(tx))c=S.run.hp<maxHP()*.5&&o.length>1?o[0]:o[o.length-1];else if(/全員ダウン/.test(tx))c=o[(Object.keys(S.own).length<8&&o.length>2)?1:0];else if(/もう1体よぶ/.test(tx))c=o[o.length-1];
  else if(/途中の盤/.test(tx))c=o[1];else if(modal.querySelector('.mart')&&o.length===3&&!/丁/.test(tx)){c=o[rnd(3)]}else if(modal.querySelector('.cards,.dpick')||/罠だ/.test(tx))c=o[rnd(o.length)]
  if(/誰と交代/.test(tx)){let m=0;S.party.forEach((i,k)=>{if(S.own[i].lv*2+SP[i].r*3<S.own[S.party[m]].lv*2+SP[S.party[m]].r*3)m=k});c=o[m]}
  click(c);continue}
 if(locked||$('#wipe').style.pointerEvents==='auto')continue;
 if(B){if(B.busy||!$('.endt'))continue;const r=S.run;if(r.g>=100){click($('.ult'));continue}
  if(rnd(6)===0&&!B.tw&&!B.ecl&&B.en>1){click($('.twb'));continue}
  if(B.sel>=0){click($('.hand .gc.on'));cards++;continue}
  const inc=B.es.filter(e=>e.hp>0&&['at','big'].includes(e.it.k)).reduce((a,e)=>a+idmg(e)*e.it.h,0);
  let bi=-1,bs=0;B.h.forEach((k,i)=>{if(cost(k)>B.en)return;const s=SK[k.s];let v;if(s.p||s.dp){const e=B.es[B.tg];v=val(k,e)*(s.h||1)*(s.t==='all'?alive().length:1);if(s.e===weakOf(e.el)&&!e.dn)v+=15}else if(s.bl)v=inc>B.bl?Math.min(s.bl*k.m,inc-B.bl)*1.1:0;else if(s.hl)v=Math.min(s.hl*k.m,maxHP()-r.hp)*.9;else if(s.eg)v=50;else if(s.rr)v=B.h.some(q=>q!==k&&free(q))?0:20;else if(s.dr)v=9;else if(s.wk)v=inc*.4;else v=B.mi?0:8;v/=Math.max(.4,cost(k));if(v>bs){bs=v;bi=i}});
  if(bi>=0){const c=$(`.hand .gc[data-u="${B.h[bi].u}"]`);if(c)click(c)}else click($('.endt'));continue}
 if(btEnd)continue;
 if($('.title')){if($('.title').dataset.a)click($('.title'));continue}
 if($('.menu')){if(st){out.push(`${ri}:面${st.st+1}${st.c<S.clear||st.e<S.endless?'○':'×'} Lv${S.party.map(i=>S.own[i].lv)} own${Object.keys(S.own).length} ¥${S.coin} t${st.turn} b${S.st.win} c${cards}`);st=null;S.rn=(S.rn||0)+1}
  if(S.coin>200&&Object.keys(S.own).length<9){click($('[data-a=gacha]'));await nap(5);click($('[data-a=pull]'));await nap(30);while(!modal.classList.contains('on'))await nap(5);continue}
  // 育成
  for(let q=0;q<9;q++){const id=S.party.slice().sort((a,b)=>S.own[a].lv-S.own[b].lv)[0];if(S.coin>trainCost(S.own[id].lv)+40)ACT.train(id);else break}
  if(Object.keys(S.own).length>=6){const o=owned();let best=null;for(const a of o)for(const b2 of o)if(a<b2){const f=fuseRes(a,b2);if(f!==a&&f!==b2&&!S.own[f]&&SP[f].r>Math.max(SP[a].r,SP[b2].r))best=best||[a,b2]}if(best){ACT.fuse();ACT.fsel(best[0]);ACT.fsel(best[1]);const n=S.st.fus;click($('[data-a=dofuse]'));for(let q=0;q<300&&S.st.fus===n;q++){await nap(5);const c=modal.querySelector('[data-a=ans]');c&&click(c)}await nap(60);while(modal.classList.contains('on')){click(modal.querySelector('.btn'));await nap(5)}hub();}}
  ACT.stages();const k=Math.min(S.clear,6);click(document.querySelectorAll('.stg')[k]);await nap(5);if(modal.classList.contains('on'))click(modal.querySelectorAll('.btn')[1]);st={st:k,c:S.clear,e:S.endless,turn:0};continue}
 if($('.body')){hub();continue}
 if($('.dock')){if(S.run&&st)st.turn=S.run.turn;const f=$('[data-a=fk]');if(f){click([...document.querySelectorAll('[data-a=fk]')][rnd(2)]);continue}if(busy)continue;
  if(S.run.hp<maxHP()*.5&&S.it.po){click($('[data-a=bag]'));await nap(5);const p0=modal.querySelector('.btn:not(:disabled)');p0&&click(p0);await nap(5);continue}
  if(rnd(4)===0){const m=$('.dock .gc');if(m){click(m);await nap(3);const n=$('.dock .gc.on');n&&click(n)}continue}
  const r=$('.roll');r&&click(r)}}
return {out,cards,over,miss,st:S.st,dex:dexN()}},[nights,ri]);console.log(JSON.stringify(res));await g.close()}));await b.close()})()
