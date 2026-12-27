// 物語の夜の初回は、推奨レベルまで下げる。node cap_t.js [ja|en]
const{chromium}=require('playwright');const L=process.argv[2]||'ja';
const ok=(t,v,x='')=>console.log(v?'OK':'NG',t,v?'':JSON.stringify(x));
(async()=>{const b=await chromium.launch();const g=await b.newPage({viewport:{width:390,height:844}});g.on('pageerror',e=>console.log('ERR',e.message));
const E=(f,a)=>g.evaluate(f,a),W=t=>g.waitForTimeout(t),wait=async(f,N=80)=>{for(let i=0;i<N;i++){if(await E(f))return 1;await W(100)}return 0};
try{await g.goto('file://'+__dirname+'/../midnight-dice.html'+(L==='en'?'?lang=en':''));await W(300);
 await E(()=>{window.set=(lv,cl,a2=0)=>{S.intro=1;for(const t of TRO)S.tro[t[0]]=1;for(const k of['b','n','bt','tw','cn','bs','ko','rl'])S.tut[k]=1;for(const k in ACT2){S.tut['o'+k]=1;S.tut['bd'+ACT2[k].bd]=1}for(let i=0;i<9;i++)S.tut['o'+i]=1;S.own={};for(let i=0;i<40;i++)S.own[i]=N(lv);S.clear=cl;S.a2=a2;S.coin=9e6;S.party=[7,14,9];S.run=null;hub()};window.lv=()=>PT().map(i=>OW(i).lv).join();set(70,3);return 1});
 let r=await E(()=>{newRun(3);return[lv(),S.run.hp===maxHP(),S.party.map(i=>S.own[i].lv).join()]});ok('第四夜の初回は全員Lv15、本来のLvは残る',r[0]==='15,15,15'&&r[1]&&r[2]==='70,70,70',r);
 r=await E(()=>{const a=[maxHP(),...deck().map(k=>k.m.toFixed(4))].join();const o=JSON.stringify(S.own);S.own={};for(let i=0;i<40;i++)S.own[i]=N(15);newRun(3);const c=[maxHP(),...deck().map(k=>k.m.toFixed(4))].join();S.own=JSON.parse(o);return[a===c,a,c]});ok('HPも札の威力も、本物のLv15と同じ',r[0],r);
 r=await E(()=>{const o=[];for(const k of A2K){set(90,END,A2K.indexOf(k));newRun(k);o.push(lv()===[1,1,1].fill(ACT2[k].lv).join())}for(let i=0;i<END;i++){set(90,i);newRun(i);o.push(lv()===[1,1,1].fill(STAGES[i].lv).join())}return o});ok('物語の12夜すべてで効く',r.length===12&&r.every(Boolean),r);
 r=await E(()=>{const o=[];set(70,5);newRun(3);o.push(lv());newRun(END);o.push(lv());set(70,END,2);newRun('t0');o.push(lv());newRun(5,-1,1);o.push(lv());return o});ok('踏破済み・終わらない夜・深さでは下げない',r.every(x=>x==='70,70,70'),r);
 r=await E(()=>{set(70,END,6);S.sd={};newRun('s3');return[lv(),PT().map(()=>STAGES.s3.plv).join(),S.run.cap]});ok('外伝はこれまでどおり',r[0]===r[1]&&!r[2],r);
 r=await E(()=>{set(8,3);S.own[7].lv=50;newRun(3);return lv()});ok('低い仲間は上げず、超えた仲間だけ下げる',r==='15,8,8',r);
 r=await E(()=>{set(15,3);newRun(3);board();S.own[7].lv=17;S.own[14].lv=16;return lv()});ok('夜の途中で上がったLvは効く',r==='17,16,15',r);
 r=await E(()=>{hub();S.own[7].lv=40;S.own[9].lv=30;const h=PT().map(i=>OW(i).lv).join();S=JSON.parse(JSON.stringify(S));board();const a=lv();S.own[7].lv++;return[h,a,lv(),S.run.hp<=maxHP()]});ok('途中でアジトに戻って特訓しても、超えない',r[0]==='40,16,30'&&r[1]==='17,16,15'&&r[2]==='18,16,15'&&r[3],r);
 r=await E(()=>{hub();S.own[20].lv=60;S.party=[20,14,9];board();return lv()});ok('途中で入れ替えた仲間も下げる',r==='15,16,15',r);
 r=await E(()=>{hub();delete S.own[39];board();S.own[39]=N(55);S.party=[39,14,9];return lv()});ok('途中で仲間になった高いLvも下げる',r==='15,16,15',r);
 r=await E(()=>{set(70,3);newRun(3);delete S.run.cap;delete S.run.dn;S=JSON.parse(JSON.stringify(S));board();return lv()});ok('前の版で始めた盤は、そのまま続く',r==='70,70,70',r);
 // 画面
 await E(()=>{set(70,3);ACT.stages();return 1});await W(400);ok('夜の一覧に知らせが1つ出る',await E(()=>$$('.cpn').length===1&&/15/.test($('.cpn').textContent)));await E(()=>{$('.cpn').scrollIntoView({block:'center'});return 1});await W(200);await g.screenshot({path:`cap_s_${L}.png`});
 await E(()=>{window.tl=[];new MutationObserver(q=>q.forEach(m=>m.addedNodes.forEach(n=>tl.push(n.textContent||'')))).observe(document.body,{childList:true,subtree:true});ACT.go('3');return 1});await wait(()=>S.run&&mode==='board'&&modal.classList.contains('on'));for(let i=0;i<30&&!await E(()=>tl.some(m=>(m.match(/15/g)||[]).length>1&&m.length<130));i++){await g.mouse.click(195,600);await W(250)}
 ok('出発すると知らせが出る',await E(()=>tl.some(m=>(m.match(/15/g)||[]).length>1&&m.length<130)));await W(300);await g.screenshot({path:`cap_b_${L}.png`});
 await E(()=>{set(70,END,0);ACT.go2('t0');return 1});await wait(()=>!!$('.gst'));await W(400);ok('第二幕の案内にも出る',await E(()=>$$('.ov .btn small')[0].innerHTML.includes('<br>')&&document.documentElement.scrollWidth<=innerWidth));await g.screenshot({path:`cap_g_${L}.png`});await E(()=>{ACT.ans(2);return 1});
 await E(()=>{set(10,3);ACT.stages();return 1});await W(300);ok('推奨以下なら何も出ない',await E(()=>!$('.cpn')));
 // 勝って踏破したら、2度目は本来のLv
 r=await E(()=>{set(70,3);newRun(3);S.clear=4;S.run=null;newRun(3);return lv()});ok('踏破したあとの2度目は本来のLv',r==='70,70,70',r);
}catch(e){console.log('ERR',e.message)}await b.close()})();
