/* ===== 地図 =====
   S.mp={pos:いる場所, inn:最後に寄った宿, hf:HPの割合, q:静かになったマス, w:[{id,at}] 歩いているノクト, fc:{id:断られた回数}, wr:ノクトを置いた地域の数, pend:途中の出来事} */
const freshM=()=>({pos:'i0',inn:'i0',hf:1,q:{},w:[],fc:{},wr:0,pend:0});
const fixM=d=>{const m={...freshM(),...(d.mp||{})};if(!ND[m.pos])m.pos='i0';if(!ND[m.inn]||ND[m.inn].t!=='inn')m.inn='i0';m.hf=Math.min(1,Math.max(.01,+m.hf||1));m.w=(Array.isArray(m.w)?m.w:[]).filter(w=>w&&SP[w.id]&&ND[w.at]);for(const k of['q','fc'])if(!m[k]||typeof m[k]!=='object')m[k]={};d.mp=m;for(const i in d.own){fixUp(i,d.own[i]);fixDk(d.own[i])}if(d.run&&d.run.mp)d.run=null;return d};
fresh=(f=>()=>({...f(),mp:freshM()}))(fresh);norm=(f=>d=>fixM(f(d)))(norm);fixM(S);
rele=(f=>async(...a)=>S.run&&S.run.mp?undefined:f(...a))(rele);
const open_=k=>ND[k].r<=S.clear&&!(ND[k].rq>S.clear),gate=k=>ND[k].t==='night'&&ND[k].nt>=S.clear;
const mNx=k=>gate(k)?NX[k].filter(q=>ND[q].r<=ND[k].r&&open_(q)):NX[k].filter(open_);
const wAt=k=>S.mp.w.find(w=>w.at===k),mLv=r=>STAGES[r].lv,mHP=()=>Math.max(1,Math.round(S.mp.hf*maxHP()));
const toInn=()=>{S.mp.pos=S.mp.inn;S.mp.hf=1;S.mp.pend=0;save()};
// ノクトを置く：まだ仲間でない者を優先する
const free_=r=>Object.keys(ND).filter(k=>ND[k].r===r&&open_(k)&&!LM(ND[k].t)&&!wAt(k)&&k!==S.mp.pos);
const newW=(r,at)=>{const on=S.mp.w.map(w=>w.id),P=[...new Set(STAGES[r].pool)].filter(i=>!on.includes(i)&&!(S.own[i]&&S.own[i].plus>4)),N_=P.filter(i=>!S.own[i]),L=N_.length&&rnd(100)<75?N_:P;at=at||pick(free_(r));if(!at)return;
 // まれな旅人（★4）：第二夜を越えると、ときどき混じる
 const T=S.clear>1&&rnd(100)<4?RARE.filter(i=>!on.includes(i)&&!(S.own[i]&&S.own[i].plus>4)):[];if(!T.length&&!L.length)return;S.mp.w.push({id:pick(T.length?T:L),at});return at};
const wSet=r=>{S.mp.w=S.mp.w.filter(w=>ND[w.at].r!==r);for(let i=0;i<3;i++)newW(r)};
const wFill=()=>{const n=Math.min(MR.length,S.clear+1);while(S.mp.wr<n)wSet(S.mp.wr++)};
// 行き先：出目ちょうどのマスと、通りかかる目印・ノクト。来た道をすぐ引き返すことはできない（行き止まりは別）
const dest=(from,n)=>{const D=new Map(),add=(k,p)=>{if(k!==from&&(!D.has(k)||D.get(k).length>p.length))D.set(k,p)};
 const go=(k,pv,p)=>{const l=p.length,o=mNx(k).filter(q=>q!==pv);if(l===n||l&&(gate(k)||!o.length)){add(k,p);return}if(l&&(LM(ND[k].t)||wAt(k)))add(k,p);for(const q of o)go(q,k,[...p,q])};go(from,null,[]);return D};
/* 画面 */
let mK=1,mDs=null;
const mTile=k=>{const n=ND[k],t=MTL[n.t],dm=S.mp.q[k],gt=n.t==='night',cl=gt&&n.nt<S.clear,lm=LM(n.t);
 return `<g class="mt_ ${dm?'dm':''}" data-a="mtap" data-v="${k}" transform="translate(${n.x} ${n.y})${lm?' scale(1.25)':''}" color="${t[3]}"><path d="M-34-10L28-18 35 9 35 19-26 27-34 0z" fill="#0b090e" stroke="#0b090e" stroke-width="5" stroke-linejoin="round"/><path d="M-34-10L28-18 35 9-26 17z" fill="${cl?'#7d6a3a':t[2]}" stroke="${t[2]==='#d9ccb0'||t[2]==='#d9a441'?'#2a1d14':'#b9b4a8'}" stroke-width="2.5" stroke-linejoin="round"/>${gt?'':`<g transform="translate(-13 -15) skewX(-6) scale(1.1)">${IC[{inn:'rest',fog:'event'}[n.t]||n.t]}</g>`}${gt?`<image href="${PIC[pk(STAGES[n.nt].boss)]}" x="-54" y="-94" width="108" height="108" ${cl?'':'style="filter:brightness(0) drop-shadow(0 0 5px #d23a4a)"'}/>`:''}</g>`};
// 名札と、行き先の印は、マスより手前にまとめて描く
const mTag=k=>{const n=ND[k],g=n.t==='night';return LM(n.t)?`<text x="${n.x}" y="${n.y+(g?49:51)}" text-anchor="middle" font-size="${g?19:16}">${g?STAGES[n.nt].n:n.t==='inn'?MR[n.r].n+'の宿':MTL[n.t][0]}</text>`:''},mMk=k=>`<g class="mk" data-k="${k}" transform="translate(${ND[k].x} ${ND[k].y})"></g>`;
const wH=(w,i)=>`<g class="wk_" data-w="${i}" data-a="mtap" data-v="${w.at}" style="transform:translate(${ND[w.at].x}px,${ND[w.at].y}px)"><ellipse cy="2" rx="22" ry="7" fill="#0009"/><g class="wb_"><image href="${PIC[pk(w.id)]}" x="-38" y="-70" width="76" height="76"/>${S.dex[w.id]===2?'':'<g transform="translate(26 -58)"><circle r="10" fill="#e2b250" stroke="#1a1210" stroke-width="2.5"/><text y="5" text-anchor="middle" font-size="14" style="stroke:none;fill:#1a1210">！</text></g>'}</g></g>`;
function hub(){fit();if(S.run&&S.run.mp)S.run=null;mode='hub';busy=false;mDs=null;capIn();if(S.run)fixRun();wFill();fillQ();mapV();save();trophies();if(S.mp.pend&&!S.run)setTimeout(()=>{if($('.mview')&&!busy&&!modal.classList.contains('on'))mLand()},350)}
function mapV(){const r=ND[S.mp.pos].r,m=S.mp;theme(r,1);mK=0;picFirst([...S.party.map(pk),...m.w.map(w=>pk(w.id)),...MR.map((_,i)=>'bg_'+i)]);
 const V=Object.keys(ND).filter(open_),line=EG.filter(([a,b])=>open_(a)&&open_(b)).map(([a,b])=>`M${ND[a].x} ${ND[a].y}L${ND[b].x} ${ND[b].y}`).join('');
 const pc=(y,h)=>`top:${(y-h/2-MY0)/(MH-MY0)*100}%;height:${h/(MH-MY0)*100}%`;
 draw(`<div class="mview"><div class="mworld">${MR.map((q,i)=>i<=S.clear?`<i class="mbg" style="${pc(q.c[1],q.h)};background-image:url(${PIC['bg_'+i]})"></i>`:'').join('')}<svg viewBox="0 ${MY0} ${MW} ${MH-MY0}"><path d="${line}" class="ml0"/><path d="${line}" class="ml1"/>${V.sort((a,b)=>ND[a].y-ND[b].y).map(mTile).join('')}<g id="mws">${m.w.filter(w=>open_(w.at)).map(wH).join('')}</g>${V.map(mTag).join('')}${V.map(mMk).join('')}<g id="mpw"><g id="mpwb"><ellipse cy="4" rx="17" ry="6" fill="#0008"/>${PAWN}</g></g></svg>${MR.map((q,i)=>i>S.clear?`<div class="mfog" style="${pc(q.c[1],q.h)}"><span>霧の向こう<small>「${STAGES[i-1].n}」を踏破すると晴れる</small></span></div>`:'').join('')}</div></div><div class="mhud"></div><div class="mdock"></div>`);
 mFit();mDock()}
const mFit=()=>{const v=$('.mview');if(!v)return;const k=Math.max(v.clientWidth/MW,LS()?.62:v.clientWidth/470);if(k!==mK){mK=k;const w=$('.mworld');w.style.width=MW*k+'px';w.style.height=(MH-MY0)*k+'px'}mPlace(true)};
const mPlace=now=>{const n=ND[S.mp.pos],v=$('.mview');if(!v)return;$('#mpw').setAttribute('style',`transform:translate(${n.x}px,${n.y-4}px)${now?';transition:none':''}`);const pw=LS()?($('.mdock').offsetWidth||0):0;v.scrollTo({left:n.x*mK-(v.clientWidth-pw)/2,top:(n.y-MY0)*mK-v.clientHeight*(LS()?.55:.48),behavior:now?'auto':'smooth'})};
addEventListener('resize',()=>{if($('.mview'))mFit()});
// いまいるマスで、いつでもできること
const mHere=()=>{const k=S.mp.pos,n=ND[k];return n.t==='night'?S.run&&S.run.st===n.nt?'夜のつづきへ':n.nt<S.clear?'もう一度、夜へ':'夜に入る':n.t==='inn'?'宿で休む':n.t==='shop'?'店をのぞく':''};
function mDock(){const d=$('.mdock');if(!d)return;const m=S.mp,R=recipes().filter(q=>fuC(q.f)<=S.coin),h=mHP(),M=maxHP(),r=ND[m.pos].r,b=(a,t,s,n)=>`<button data-a="${a}" class="${n?'nw':''}">${t}<small>${s}</small></button>`,he=mHere();
 $('.mhud').innerHTML=`<div class="mpl"><b>${MR[r].n}</b><small>夜の奪還 ${Math.min(S.clear,END)}/${END}</small></div><div class="hpw"><div class="hpl"><span>HP</span><span class="n">${h}/${M}</span></div><div class="bar"><i class="g" style="width:${h/M*100}%"></i></div></div><div class="coin">${COIN}<span>${S.coin}</span></div>`;
 d.innerHTML=`<div class="mhint">${nmR(tip())}</div>${S.run&&!(ND[m.pos].t==='night'&&S.run.st===ND[m.pos].nt)?`<button class="btn r" data-a="resume">夜のつづきへ<small>${STAGES[S.run.st].n}</small></button>`:''}${he?`<button class="btn r" data-a="mhere">${he}</button>`:''}<div class="mrow"><div class="mmn">${b('team','仲間',S.party.some(talkOK)?'夜話あり':Object.keys(S.own).length+'体',S.party.some(talkOK))}${b('fuse','合体',R.length?`新顔${R.length}`:'',R.length)}${b('dex','図鑑',`${dexN()}/${SP.length}`)}${b('quest','依頼',S.q.some(qOK)?'達成！':'3件',S.q.some(qOK))}${b('opt','設定','')}</div><button class="roll" data-a="mroll">${die(5)}振る</button></div>`}
const MARK='<path class="reach" d="M-44-18L36-28 46 15-34 35z" fill="none" stroke="#e2b250" stroke-width="7"/>';
const mkOf=k=>$(`.mk[data-k="${k}"]`);
// 行き先がぜんぶ見えるように、地図を引いて見せる
const mSee=L=>{const v=$('.mview'),w=$('.mworld');if(!L){w.style.transform='';return}const d=$('.mdock'),ls=LS(),X=L.map(k=>ND[k].x),Y=L.map(k=>ND[k].y-MY0),x0=Math.min(...X)-55,x1=Math.max(...X)+55,y0=Math.min(...Y)-95,y1=Math.max(...Y)+60,tp=ls?6:70,aw=v.clientWidth-(ls?d.offsetWidth:0),ah=v.clientHeight-tp-(ls?0:d.offsetHeight-20),z0=Math.min(1,aw/((x1-x0)*mK),ah/((y1-y0)*mK)),z=Math.max(z0,.36/mK),fit=z===z0,P=ND[S.mp.pos],cx=fit?(x0+x1)/2:P.x,cy=fit?(y0+y1)/2:P.y-MY0;w.style.transform=`translate(${v.scrollLeft+aw/2-cx*mK*z}px,${v.scrollTop+tp+ah/2-cy*mK*z}px) scale(${z})`;return fit};
// 行き先は、少しずれて押しても、いちばん近いものを選ぶ
const mNear=(x,y)=>{let b=null,m=46;for(const k of mDs.D.keys()){const q=mkOf(k).getBoundingClientRect(),d=Math.hypot(q.x+q.width/2-x,q.y+q.height/2-y);if(d<m){m=d;b=k}}return b};
document.addEventListener('click',e=>{if(!mDs||!e.isTrusted||!e.target.closest('.mview'))return;const k=mNear(e.clientX,e.clientY);if(k){e.stopPropagation();mDs.r(k)}},true);
ACT.mtap=v=>{if(mDs){if(mDs.D.has(v))mDs.r(v);else toast('そこには、この出目では止まれない');return}if(busy||!ND[v])return;if(v===S.mp.pos&&mHere())return ACT.mhere();const w=wAt(v),n=ND[v];if(w){const s=SP[w.id];return toast(`${S.dex[w.id]===2?s.n:'見なれないノクト'} ${stars(s.r)}<br><span style="font-size:13px">そばを通れば、声をかけられる</span>`)}toast(n.t==='night'?`第${'一二三四五六'[n.nt]}夜「${STAGES[n.nt].n}」<br><span style="font-size:13px">推奨Lv${STAGES[n.nt].lv}${n.nt<S.clear?'・踏破済み':''}</span>`:`${MTL[n.t][0]}${S.mp.q[v]?'（いまは静かだ）':''}<br><span style="font-size:13px">${S.mp.q[v]?'宿で休むと、元にもどる':MTL[n.t][1]}</span>`)};
ACT.mroll=async()=>{if(busy)return;busy=true;if(S.run){if(await ask('<div class="pane">途中の夜があります。地図を歩きだすと、その盤は消えます。</div>',[{t:'やめておく'},{t:'歩きだす',c:'r'}])!==1){busy=false;return}S.run=null;save()}
 const n=d6();await showDie(n);const D=dest(S.mp.pos,n);let to=[...D.keys()][0];
 if(D.size>1){D.forEach((p,k)=>{mkOf(k).innerHTML=MARK+(p.length<n?`<g transform="translate(-34 -22)"><rect x="-19" y="-11" width="38" height="20" rx="4" fill="#e2b250" stroke="#000" stroke-width="2"/><text y="4" text-anchor="middle" font-size="12" style="stroke:none;fill:#1a1210">寄る</text></g>`:'')});$('.scr').classList.add('sel');
  $('.mdock').innerHTML=`<div class="mhint big">出目 <b>${n}</b>　光っているマスから、行き先をえらぶ</div>`;if(!mSee([...D.keys(),S.mp.pos]))$('.mdock .mhint').insertAdjacentHTML('beforeend','<small>地図を指で動かすと、先も見える</small>');to=await new Promise(r=>mDs={D,r});mDs=null;sfx('tap');$$('.mk').forEach(q=>q.innerHTML='');$('.scr').classList.remove('sel');mSee()}
 $('.mdock').innerHTML='';for(const k of D.get(to)){S.mp.pos=k;mPlace();const b=$('#mpwb');b.classList.remove('hop');void b.getBoundingClientRect();b.classList.add('hop');sfx('hop');await sleep(250)}
 sfx('land');S.mp.pend=1;save();await sleep(200);await mLand()};
ACT.mhere=async()=>{if(busy)return;busy=true;await mLand(1)};
// ノクトが一歩ずつ歩く
const wWalk=()=>{S.mp.w.forEach((w,i)=>{if(rnd(2))return;const o=NX[w.at].filter(k=>open_(k)&&ND[k].r===ND[w.at].r&&!LM(ND[k].t)&&!wAt(k)&&k!==S.mp.pos);if(!o.length)return;w.at=pick(o)});const g=$('#mws');if(!g)return;const L=S.mp.w.filter(w=>open_(w.at)),E=$$('.wk_',g);if(E.length!==L.length){g.innerHTML=L.map(wH).join('');return}L.forEach((w,i)=>{E[i].dataset.v=w.at;E[i].style.transform=`translate(${ND[w.at].x}px,${ND[w.at].y}px)`})};
// 地図の戦い：一戦だけの小さな盤 S.run を作り、元の戦いをそのまま使う
const mFight=async(k,ids)=>{const r=ND[S.mp.pos].r,lv=mLv(r);S.run={mp:1,cap:0,dn:{},ef:0,el:0,t0:0,law:-1,rank:0,fr:0,hot:[],pm:{},dup:[],st:r,ns:[{x:180,lv:0,t:k?'elite':'battle',nx:[1]},{x:180,lv:1,t:'coin',nx:[]}],pos:0,turn:9,hp:mHP(),tired:[],hand:[],rel:[],tw:0,sm:0,g:0,coin:0,got:0,boss:STAGES[r].boss,lv};return await fight(k,0,ids)};
function mBack(){const r=S.run;if(r){S.mp.hf=Math.min(1,r.hp/maxHP());S.run=null}mode='hub';mapV()}
async function mLose(){busy=true;const r=S.run,av=avgLv();S.run=null;mode='hub';sfx('lose');toInn();await ask(`<div class="mt">${rs('力つきた')}</div><div class="pane">気がつくと、<b>${MR[ND[S.mp.inn].r].n}の宿</b>の寝台だった。<br>仲間・経験値・コインは、そのままです。</div><div class="pane" style="font-size:14px"><b>ダイス卿の見立て</b><br>${av<r.lv?`いまの平均はLv${Math.round(av)}。このあたりの敵は、Lv${r.lv}くらいだ。特訓で力をつけたまえ。`:'HPが減ったまま歩きまわるのは危ない。こまめに宿へ寄りたまえ。'}</div>`,[{t:'起きあがる',c:'r'}]);await wipe(hub);return false}
const mItem=()=>{const i=pick(['po','po','tw','sm','hg','mg','fr']);S.it[i]++;sfx('get');return `<b>${ITEM[i][0]}</b>を手に入れた。<br><span style="font-size:14px">${ITEM[i][1]}（夜の盤で使える）</span>`};
const mCoin=n=>{S.coin+=n;sfx('get');return n};
// マスに着いたときの出来事。最後に、ノクトたちが歩く
async function mLand(re){busy=true;const m=S.mp,k=m.pos,n=ND[k],lv=mLv(n.r),w=wAt(k);let q=1;
 if(w){if(await meet(w)===false)return;q=0}
 else if(n.t==='inn')await inn(k);
 else if(n.t==='night'){m.pend=0;save();if(await night_(n.nt))return}
 else if(n.t==='shop')await mShop(n.r);
 else if(n.t==='fog')await note('霧の中','針の広場の先は、まだ霧にとざされている。<br><b>第四夜からのつづきは、準備中です。</b><br>それまでは、地図のノクトを集め、育てて待とう。','わかった');
 else if(!m.q[k]){
  if(n.t==='battle'||n.t==='elite'){if(!await mFight(n.t==='elite'?1:0))return;if(n.t==='elite')await note('強敵の忘れもの',mItem())}
  if(n.t==='coin')await note('宝箱',rnd(10)<7?`コイン<b>${mCoin(25+rnd(20)+lv*4)}枚</b>を手に入れた。`:mItem());
  if(n.t==='train')await mTrain(lv);
  if(n.t==='event')await mEvent(n.r,lv);
  m.q[k]=1}
 m.pend=0;if(!re&&n.t!=='inn')wWalk();busy=false;save();const t=$(`.mt_[data-v="${k}"]`);if(t){t.classList.toggle('dm',!!m.q[k])}trophies();mDock()}
async function inn(k){const m=S.mp,nw=m.inn!==k,f=m.hf>=1&&!Object.keys(m.q).length;m.inn=k;m.pend=0;save();const v=await ask(`<div class="mt">${rs('宿')}</div><div class="pane"><b>${MR[ND[k].r].n}の宿</b>${nw?'<br>今夜から、負けたときはここへもどる。':''}<br>休むと<b>HPが全快</b>し、静かになったマスに、敵や宝箱がもどる。歩いているノクトの顔ぶれも変わる。</div>`,[{t:'休む',s:f?'いまは元気いっぱい':'お代はいらない',c:'r'},{t:'出かける'}]);if(v)return;m.hf=1;m.q={};for(let r=0;r<m.wr;r++)wSet(r);save();await wipe(mapV);busy=true;toast('よく眠った。HPが全快した')}
// 夜の門
async function night_(i){const s=STAGES[i],cl=i<S.clear,b=s.boss;if(S.run&&S.run.st===i){await ACT.resume();return true}
 const v=await ask(`<div class="mart ntm">${cl?art(b):`<div style="filter:brightness(0) drop-shadow(0 0 7px #d23a4a)">${art(b)}</div>`}</div><div class="pane"><h2>第${'一二三四五六'[i]}夜　${s.n}</h2>${s.d}<br><b>推奨Lv${s.lv}</b>・いまの平均Lv${Math.round(avgLv())}${!cl&&capT(s.lv)?`<br><span style="font-size:13px">${capT(s.lv)}</span>`:''}${cl?'<br>踏破済み。この門は、いつでも通りぬけられる。':'<br>この夜を踏破すると、先の道が開く。<br><span style="font-size:13px">夜には、HPが満タンの状態で入る。</span>'}</div>`,[{t:cl?'もう一度、夜へ':'夜に入る',c:'r'},{t:cl?'通りぬける':'まだ準備する'}]);if(v)return false;await ACT.go(i);return true}
/* 出会い：断られるたびに顔なじみになり、三度目は必ず仲間になる */
async function meet(w){const id=w.id,s=SP[id],m=S.mp,f=m.fc[id]||0,lv=mLv(ND[w.at].r),own=S.own[id];S.dex[id]=S.dex[id]||1;save();
 await tut('mw',['地図を歩いているノクトは、まだ<b>だれの支配も受けていない</b>者たちだ。話せば、仲間になってくれるかもしれぬ。','断られても、気を落とすな。会うたびに<b>顔なじみ</b>になり、<b>三度目には必ず</b>仲間になってくれる。','腕ずくで認めさせる手もある。手強いが、勝てば確実だ。負ければ、宿に逆もどりだがね。']);
 const v=await ask(`<div class="mart">${art(id)}</div><div class="pane"><h2>${s.n} ${stars(s.r)}</h2>${elB(s.e)} 性格 ${PERS[s.per]}${own?`・共鳴 +${own.plus}`:'・<b>まだ仲間にいない</b>'}<br>${s.d}<br><b>顔なじみ</b> ${'●'.repeat(f)}${'○'.repeat(Math.max(0,3-f))}</div>`,[f>1?{t:'声をかける',s:'もう、すっかり顔なじみだ。必ず仲間になる',c:'r'}:{t:'話して誘う',s:'性格に合う返事で、賽の目が有利になる',c:'r'},{t:'戦って誘う',s:`Lv${lv}の強敵。勝てば必ず仲間になる`,c:'k'},{t:'見送る'}],'mls');
 if(v===2)return;let ok;
 if(v===1){ok=await mFight(1,[id]);if(!ok)return false}else ok=f>1||await nego(id,1);
 if(ok){S.st.rec++;m.w=m.w.filter(q=>q!==w);m.fc[id]=0;const t=gain(id,lv);save();sfx('win');flash();if(!own)await cutin(id,s.r>3?'極上！':s.r>2?'大物だ！':'仲間入り！');await note('仲間入り',`<div style="width:50%;margin:auto">${art(id)}</div>${t}`)}
 else{m.fc[id]=f+1;const at=pick(free_(ND[w.at].r));if(at)w.at=at;save();await note('またこんど',`${s.n}は、少し手をふって、歩いていった。<br><b>顔なじみ</b> ${'●'.repeat(f+1)}${'○'.repeat(2-f)}<br>${f?'つぎに会えたら、<b>必ず仲間になる</b>。':'まだ、このあたりにいるようだ。'}`)}
 const g=$('#mws');if(g)g.innerHTML=m.w.filter(q=>open_(q.at)).map(wH).join('')}
async function mTrain(lv){const P=S.party,i=await ask(`<div class="mt">${rs('修練')}</div><div class="pane">だれを鍛える？ 出目が大きいほど経験値が増える。</div>`,P.map(i=>({t:`${disp(i)} Lv${S.own[i].lv}`,s:`次まで ${need(S.own[i].lv)-S.own[i].xp}`}))),n=d6();await showDie(n);const x=Math.round((8+lv*3.2)*(1+n*.35)),u=addXP(P[i],x);sfx(u.b>u.a?'win':'get');await note('修練',`出目${n}！ 経験値<b>${x}</b>を得た。${lvRow(u)}`)}
// 闇市：夜に持っていく道具と、うわさ話（まだ仲間でないノクトを近くに呼ぶ）
const RUM=80;
const rumor=r=>{const on=S.mp.w.map(w=>w.id),P=[...new Set(STAGES[r].pool)].filter(i=>!S.own[i]&&!on.includes(i));if(!P.length)return 0;const D=new Map([[S.mp.pos,0]]),Q=[S.mp.pos];while(Q.length){const k=Q.shift();for(const q of mNx(k))if(!D.has(q)){D.set(q,D.get(k)+1);Q.push(q)}}const at=free_(r).filter(k=>D.has(k)).sort((a,b)=>D.get(a)-D.get(b)).slice(1,5);if(!at.length)return 0;const id=pick(P);S.mp.w.push({id,at:pick(at)});const g=$('#mws');if(g)g.innerHTML=S.mp.w.filter(q=>open_(q.at)).map(wH).join('');return SP[id]};
async function mShop(r){for(;;){const ks=Object.keys(ITEM),v=await ask(`<div class="mt">${rs('闇市')}</div><div class="coin" style="align-self:flex-start">${COIN}<span>${S.coin}</span></div>`,[...ks.map(k=>({t:ITEM[k][0],s:`${ITEM[k][1]}<em>${ITEM[k][2]}枚・所持${S.it[k]}</em>`,off:S.coin<ITEM[k][2]})),{t:'うわさ話',s:`まだ仲間でないノクトが、近くに現れる<em>${RUM}枚</em>`,off:S.coin<RUM},{t:'店を出る',c:'r'}],'g2 shop');if(v>ks.length)return;
 if(v===ks.length){const s=rumor(r);if(!s){toast('「このあたりに、新顔はいないねえ」');continue}S.coin-=RUM;sfx('get');toast(`「${s.n}を、すぐ近くで見たよ」`)}else{S.coin-=ITEM[ks[v]][2];S.it[ks[v]]++;sfx('get')}save()}}
async function mEvent(r,lv){const E=[
 async()=>{const b=Math.min(S.coin,30+lv*5);if(b<10)return void await note('ダイス卿の気まぐれ',`「ふところが寒そうだな。とっておきたまえ」<br>コイン<b>${mCoin(40)}枚</b>をもらった。`);const v=await ask(`<div class="mart">${NAVI}</div><div class="pane">「丁か、半か。コイン${b}枚でひと勝負どうかね？」</div>`,[{t:'丁（偶数）',c:'r'},{t:'半（奇数）',c:'k'},{t:'やめておく'}]);if(v===2)return;const n=d6();await showDie(n);if((n%2===0)===(v===0))await note('大当たり',`出目は${n}。コイン<b>${mCoin(b)}枚</b>の儲け！`);else{S.coin-=b;sfx('lose');await note('はずれ',`出目は${n}。コイン${b}枚を失った。`)}},
 async()=>{S.mp.hf=Math.min(1,S.mp.hf+.4);sfx('heal');await note('屋台のあかり','温かい汁物を、ごちそうになった。<br><b>HPが40%回復</b>した。')},
 async()=>{const s=rumor(r);if(s)await note('立ち話',`「見かけない顔を、すぐそこで見たよ」<br><b>${s.n}</b>が、近くに現れた。`);else await note('立ち話',`「この街のことなら、もう、あんたのほうがくわしいね」<br>コイン<b>${mCoin(40+lv*4)}枚</b>をもらった。`)},
 async()=>{await note('落としもの',mItem())},
 async()=>{const x=10+lv*5,u=S.party.map(i=>addXP(i,x));sfx('get');await note('月あかりの広場',`三人で、しばらく月を見た。経験値<b>${x}</b>を得た。${u.map(lvRow).join('')}`)}];await pick(E)()}
/* 案内と、はじまり */
const MTIP=['<b>合体</b>をしても、素材の2体はいなくならない。コインがたまったら、ためしたまえ。','おなじノクトとまた会えば<b>共鳴</b>が深まる。共鳴が深まれば、<b>昇格</b>で★が上がるぞ。','<b>札みがき</b>で数字をそろえれば共鳴、ずらせば階段だ。','技は<b>4レベルごと</b>に覚える。札入れは6枚まで。「仲間」から、好きに入れ替えたまえ。','賽は、何度振ってもいい。この地図に、夜明けの刻限はないのだからね。','<b>宿</b>や<b>店</b>、<b>夜の門</b>は、通りかかれば寄っていける。','静かになったマスは、宿で休むと元にもどる。鍛えたいときは、ぐるぐる歩くといい。','<b>！</b>のついたノクトは、まだ仲間にいない者だ。そばを通って、声をかけたまえ。','闇市の<b>うわさ話</b>を買うと、新顔が近くに現れるぞ。','夜の盤でも、勧誘はできる。全員ダウンが合図だ。','三色そろえるか、一色に染めるか。編成は美学だよ。','控えの仲間にも、戦いの経験値の半分が入る。'];
tip=()=>{const a=[],p=ND[S.mp.pos],w=S.party.find(i=>S.own[i].lv<CAP&&S.coin>=trainCost(S.own[i].lv)),t=owned().find(talkOK);if(S.run)return'夜の途中だ。準備ができたら、つづきへ戻りたまえ。';if(S.mp.hf<.45)return'だいぶ傷ついているな。<b>宿</b>で休んでは、どうだね。';if(p.t==='night'&&p.nt===S.clear)return`ここが<b>${STAGES[p.nt].n}</b>の門だ。支度ができたら、入りたまえ。`;if(S.q.some(qOK))a.push('<b>依頼</b>がひとつ片づいたようだ。報酬を受け取りたまえ。');if(t!=null)a.push(`<b>${disp(t)}</b>が話したそうにしているぞ。「仲間」から声をかけたまえ。`);const u=owned().find(i=>rkO(i)<5&&S.own[i].plus>=PRO[rkO(i)+1][0]&&S.coin>=PRO[rkO(i)+1][1]);if(u!=null)a.push(`<b>${disp(u)}</b>は、<b>昇格</b>できるぞ。「仲間」から★を上げたまえ。`);if(w!=null)a.push(`コインに余裕があるな。<b>${disp(w)}</b>を特訓してはどうだね？`);return a.length&&rnd(3)?pick(a):pick(MTIP)};
help=()=>note('遊び方',`<ul class="help" style="font-size:14px"><li><b>地図</b>：賽を振り、光ったマスから行き先を選ぶ。何度でも振れて、来た道にも戻れる。宿・店・夜の門・ノクトのいるマスは、通りかかれば寄れる。</li><li><b>夜の門</b>：踏破するまで、その先へは進めない。中は、すごろくの盤と主との決戦。</li><li><b>宿</b>：HPが全快し、敵や宝箱が元にもどる。負けると、最後に寄った宿へもどる。仲間・経験値・コインは減らない。</li><li><b>出会い</b>：話すか、戦って誘う。断られても顔なじみになり、三度目は必ず仲間になる。同じノクトをまた誘うと、共鳴が上がる。</li><li><b>夜の盤</b>：サイコロか、カードの数字で進む。使ったカードは疲れて次の戦闘に出られない。</li><li><b>戦闘</b>：毎ターン出目が決まり、同じ数字のカードは<b>共鳴して0コスト</b>。サイコロを押せば、エナジー1で出目を+1できる（ひねる）。</li><li><b>階段</b>：前より大きい数字を続けて出すと、1段ごとに威力+20%。</li><li><b>弱点</b>：突くとダウン、エナジー+1・1枚ドロー。全員ダウンで総攻撃か勧誘。</li><li><b>技</b>：4レベルごとに1つ覚える（Lv60で18個）。戦いに持っていける札は、ひとり6枚まで。「仲間」の画面で、いつでも入れ替えられる。</li><li><b>札みがき</b>：札の数字を、コインで好きな目に変えられる。</li><li><b>昇格</b>：共鳴を深めると★が上がり、威力と最大HPがのびる。★1も★5まで育つ。</li><li><b>合体</b>：2体の力を合わせて、上の★を呼ぶ。素材の2体はいなくならない。同じ相手をまた呼ぶと、共鳴が上がる。</li><li><b>育成</b>：Lv8で覚醒。Lv6・12・20・28で「夜話」が一話ずつ開く。</li></ul><div class="kv" style="font-size:14px;gap:4px"><b style="width:100%">弱点の輪</b>${[0,1,2,3,4,0].map(e=>elB(e)).join('←')}</div><div style="font-size:13px">右の属性が、左の属性に強い</div>`,'わかった');
function title(){fit();theme(0,1);draw(`${bg()}<div class="hero" style="background-image:url(${PIC.title})"></div><div class="logo">${rs('真夜中')}<br>${rs('ダイス')}<br><p>朝までの地図</p></div><div class="go">タップではじめる</div>`);const c=$('.scr');c.classList.add('title');c.dataset.a='begin';if(!picS.all)picAll(['title','hero','navi','bg',...S.party.map(pk),...MR.map((_,i)=>'bg_'+i),...S.mp.w.map(w=>pk(w.id)),pk(11),pk(7),pk(19)])}
ACT.begin=async()=>{delete $('.scr').dataset.a;await wipe(hub);if(!S.intro){await say(-1,['ようこそ、怪盗クン。吾輩はダイス卿。この街の夜を取り仕切る……いや、取り仕切って<b>いた</b>者だ。','「夜の主」たちが時計を止め、街から朝を奪ってしまった。これは、<b>朝までの地図</b>だ。','賽を振り、好きな道を歩きたまえ。夜の住人<b>「ノクト」</b>が、あちこちを歩いている。声をかけ、仲間にして、育てるのだ。','道の先には<b>夜の門</b>がある。中で待つ主を倒せば、霧が晴れて、その先へ進める。','さあ、最初の仲間を三体預けよう。賽を振りたまえ！']);S.intro=1;save()}};
