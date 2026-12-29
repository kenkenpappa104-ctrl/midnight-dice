// 地図の試験：node map/src/t_map.js（約20秒）。全部「よし」なら成功
const {chromium}=require('playwright'),path=require('path'),U='file://'+path.join(__dirname,'../index.html');let ng=0;const ok=(n,v,x='')=>{if(!v)ng++;console.log(v?'よし':'だめ',n,v?'':x)};
(async()=>{const b=await chromium.launch();
const open=async(w,h)=>{const c=await b.newContext({viewport:{width:w,height:h},hasTouch:true,isMobile:true}),g=await c.newPage();g.on('pageerror',e=>ok('不具合',0,e.message+(e.stack||'').split('\n')[1]));await g.goto(U);await g.waitForTimeout(500);return g};
const go=async g=>{await g.evaluate(()=>{S.intro=1;S.spd=30;S.tut=new Proxy({},{get:()=>1});ACT.begin()});await g.waitForFunction(()=>$('.mview')&&!$('#wipe').className&&!busy);await g.waitForTimeout(100)};
await Promise.all([
(async()=>{const g=await open(390,844),r=await g.evaluate(()=>{const O={};S.clear=6;const ks=Object.keys(ND);O.eg=EG.every(([a,b])=>ND[a]&&ND[b]);const D=new Set(['i0']),Q=['i0'];while(Q.length)for(const q of mNx(Q.shift()))if(!D.has(q)){D.add(q);Q.push(q)}O.all=D.size===ks.length;
 let nr=[];ks.forEach((a,i)=>ks.slice(i+1).forEach(b=>{const x=Math.abs(ND[a].x-ND[b].x),y=Math.abs(ND[a].y-ND[b].y);if(x<62&&y<40)nr.push(a+b)}));O.nr=nr;
 S.mp.w=[];O.d=[];for(let c=0;c<7;c++){S.clear=c;for(const k of ks.filter(open_))for(let n=1;n<7;n++){const d=dest(k,n);if(!d.size)O.d.push([c,k,n]);d.forEach((p,q)=>{let z=k;p.forEach((y,i)=>{if(!mNx(z).includes(y)||i<p.length-1&&gate(y))O.d.push([c,k,n,'道',q]);z=y});if(p.length!==n&&!LM(ND[q].t)&&mNx(q).length>1)O.d.push([c,k,n,'出目',q])})}}
 S.clear=0;O.lock=[...dest('h2',6).keys()].every(k=>ND[k].r===0);return O});
 ok('道のつながり',r.eg&&r.all);ok('マスの重なり',!r.nr.length,r.nr);ok('行き先の決まり',!r.d.length,JSON.stringify(r.d.slice(0,5)));ok('門の先へは行けない',r.lock)})(),
...[[390,844],[360,640],[844,390],[667,375]].map(async([w,h])=>{const g=await open(w,h);await go(g);const r=await g.evaluate(async()=>{const o=[],st=document.createElement('style');st.textContent='*{transition:none!important;animation:none!important}';document.head.append(st);S.clear=6;S.mp.wr=0;S.mp.w=[];hub();$('.scr').classList.add('sel');let sm=99,far=0;
 for(const k of Object.keys(ND)){S.mp.pos=k;mPlace(true);$('.mdock').innerHTML='<div class="mhint big">出目 <b>4</b>　光っているマスから、行き先をえらぶ</div>';for(const n of[1,3,6]){const D=dest(k,n);mDs={D,r(){}};D.forEach((p,q)=>mkOf(q).innerHTML=MARK);const f=mSee([...D.keys(),k]);if(!f)far++;
  for(const q of D.keys()){const g=()=>mkOf(q).getBoundingClientRect(),v=$('.mview'),c=e=>[e.x+e.width/2,e.y+e.height/2],s0=[v.scrollLeft,v.scrollTop];let[x,y]=c(g());sm=Math.min(sm,g().width);const hit=()=>{const t=document.elementFromPoint(x,y);return!!t&&!!t.closest('.mview')&&mNear(x,y)===q};let h=hit();if(!h&&!f)for(const p of[150,80,220]){v.scrollLeft+=x-150;v.scrollTop+=y-p;[x,y]=c(g());if(h=hit())break}if(!h)o.push(k+n+q);v.scrollLeft=s0[0];v.scrollTop=s0[1]}
  $$('.mk').forEach(q=>q.innerHTML='')}mDs=null;mSee()}return{o,sm,far}});ok(`行き先を押せる ${w}x${h}`,!r.o.length&&r.sm>24,r.o.length+' '+r.o.slice(0,6)+' 小ささ'+r.sm);if(r.far)console.log('　　（引ききれず、指で動かす場面',r.far,'）')}),
(async()=>{const g=await open(390,844);await go(g);
 const press=async t=>{for(let i=0;i<60;i++){if(await g.evaluate(t=>{const e=[...modal.querySelectorAll('[data-a=ans]:not(:disabled)')].find(e=>e.innerText.includes(t));if(e&&!locked){e.click();return 1}},t))return;await g.waitForTimeout(50)}ok('ボタン '+t,0,await g.evaluate(()=>modal.innerText.slice(0,80)))};
 // 断られる→顔なじみ→三度目は必ず
 for(let q=0;q<3;q++){await g.evaluate(q=>{S.mp.pos='a1';S.mp.w=[{id:46,at:'a1'}];mapV();window.nr=Math.random;const s=SP[46];busy=false;Math.random=()=>0;mLand()},q);if(q<2){await press('話して誘う');await g.waitForTimeout(150);await g.evaluate(()=>{const o=[...modal.querySelectorAll('[data-a=ans]')],q=NEG[0].a;(o.find(e=>q.find(a=>a[0]===e.innerText)[1]!==SP[46].per)).click()});await press('運命の賽');await press('次へ')}else{await press('声をかける');await press('次へ')}await g.waitForTimeout(150);await g.evaluate(()=>{Math.random=window.nr})}
 ok('三度目で仲間',await g.evaluate(()=>!!S.own[46]&&!S.mp.w.some(w=>w.id===46)),await g.evaluate(()=>JSON.stringify([S.mp.fc,modal.innerText])));
 // 負けると宿へ
 await g.evaluate(()=>{modal.classList.remove('on');S.mp.pos='g1';S.mp.w=[];S.mp.q={};S.mp.hf=.05;ND.g1.t='battle';busy=false;S.coin=77;mapV();mLand()});for(let i=0;i<60&&!await g.evaluate(()=>!!B&&!B.busy);i++)await g.waitForTimeout(60);
 ok('戦いのHPは地図のまま',await g.evaluate(()=>S.run.hp<=Math.ceil(maxHP()*.06)));await g.evaluate(()=>{S.run.hp=0;B.es.forEach(e=>{e.it={k:'at',h:1};e.a=99});B.h=[];ACT.endt()});await press('起きあがる');await g.waitForTimeout(900);
 ok('負けて宿へ',await g.evaluate(()=>S.mp.pos==='i0'&&S.mp.hf===1&&!S.run&&S.coin===77&&!!$('.mview')&&!busy));
 // 戦いの途中で開きなおすと、同じマスからやり直し
 await g.evaluate(()=>{S.mp.pos='g1';S.mp.pend=1;S.mp.q={};mFight(0)});await g.waitForTimeout(900);await g.evaluate(()=>save());await g.reload();await g.waitForTimeout(400);ok('開きなおし',await g.evaluate(()=>!S.run&&S.mp.pos==='g1'&&S.mp.pend===1));
 await g.evaluate(()=>{S.tut=new Proxy({},{get:()=>1});ACT.begin()});await g.waitForTimeout(1900);ok('つづきが起きる',await g.evaluate(()=>!!B||modal.classList.contains('on')));
 ok('セーブの分離',await g.evaluate(()=>Object.keys(localStorage).filter(k=>/dice/.test(k)).join()==='midnight-dice-map-v1'),await g.evaluate(()=>Object.keys(localStorage).join()));
 ok('引き継ぎコード',await g.evaluate(()=>{const S0=S;S.mp.fc={9:2};S.tut={a:1};const d=dec(enc());return d&&d.mp.pos===S0.mp.pos&&d.mp.fc[9]===2&&dec('MD1.'+enc().slice(5))===null}));
})(),
(async()=>{const g=await open(390,844);await go(g);const r=await g.evaluate(async()=>{const o=[],A=['team','dex','quest'];for(const a of A){ACT[a]();const t=scr.innerText;if(/召喚|アジト|出撃/.test(t))o.push(a+t.match(/.{8}(召喚|アジト|出撃).{8}/))}ACT.noct(0);ACT.train(0);ACT.dexi(5);if(/召喚/.test(modal.innerText))o.push('dexi');modal.classList.remove('on');for(let i=0;i<40;i++){S.q=[];fillQ();}
 for(const s of MTIP.concat(tip()))if(/召喚|アジト|出撃/.test(s))o.push(s);S.coin=500;mShop(0);await new Promise(r=>setTimeout(r,50));[...modal.querySelectorAll('.btn')].at(-2).click();await new Promise(r=>setTimeout(r,80));if(S.coin!==420||S.mp.w.length!==4)o.push('うわさ'+S.coin+S.mp.w.length);return o});ok('文と店',!r.length,JSON.stringify(r))})()]);
await b.close();console.log(ng?`だめ ${ng}件`:'すべてよし');process.exit(ng?1:0)})();
