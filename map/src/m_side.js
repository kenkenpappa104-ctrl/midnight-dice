/* ===== 外伝：会話のあと、自分の編成で主と決戦する =====
   入る条件：物語の三人（SIDE[k].p3、元のゲームの「決まった三人」）を、みな仲間にしていること。出す三体は自由
   決まり：Lvは推奨Lv（lv）に固定（高くても低くても）。弱点を突ける仲間は1体まで */
const SDL={s1:8,s2:9,s0:12,s3:13,s4:14,s12:14,s6:17,s10:18,s15:19,s13:20,s5:22,s11:23,s9:23,s14:24,s7:27,s8:28};
for(const k in SIDE){SIDE[k].p3=SIDE[k].pt||SIDE[k].p3;delete SIDE[k].pt;if(SDL[k])SIDE[k].lv=SDL[k]}
// 主の強さ [HP, 攻撃]。sim.js で、道中の仲間3体・のとき smart 約50% に合わせる（弱点を突ける仲間は1体、Lv固定）
Object.assign(SBM,{s0:[1.92,1.37],s1:[1.64,1.23],s2:[2.76,1.95],s3:[1.52,1.62],s4:[3.29,1.33],s5:[1.9,1.21],s6:[1.46,1.72],s7:[1.93,1.33],s8:[1.25,1.49],s9:[1.82,1.35],s10:[1.88,1.59],s11:[1.8,1.59],s12:[1.63,1.78],s13:[1.77,1.41],s14:[1.82,1.82],s15:[1.8,1.5],
 2:[1.25,1.15],4:[1.4,1.3]}); // 番号は夜（零時の時計塔と雲上の遊園地を、少し手強くした）
const mRun=(o)=>({mp:1,cap:0,dn:{},ef:0,el:0,t0:0,law:-1,rank:0,fr:0,hot:[],pm:{},dup:[],pos:0,turn:9,tired:[],hand:[],rel:[],tw:0,sm:0,g:0,coin:0,got:0,...o});
// 弱点を突ける仲間：属性がそうか、その夜の札に弱点の属性の攻撃がある
const sdWk=(k,id)=>{const s=SIDE[k],we=weakOf(SP[s.boss].e);return SP[id].e===we||skills(id,{...S.own[id],lv:s.lv}).some(c=>{const q=SK[c[0]];return q.e===we&&(q.p||q.dp)})};
const sdMis=k=>SIDE[k].p3.filter(i=>!S.own[i]),sdRdy=k=>!sdMis(k).length;
const mDuel=async k=>{const s=SIDE[k];mode='boss';S.run=mRun({mp:2,st:k,fix:s.lv,ns:[{x:180,lv:0,t:'boss',nx:[1]},{x:180,lv:1,t:'coin',nx:[]}],boss:s.boss,lv:s.lv});S.run.hp=maxHP();theme(k);picFirst(['bg_'+k,pk(s.boss)]);return await fight(2)};
async function side_(k){const s=SIDE[k],b=s.boss,n=S.sd[k]||0,we=weakOf(SP[b].e),W=S.party.filter(i=>sdWk(k,i)),mis=sdMis(k),ok=!mis.length&&W.length<2;
 const v=await ask(`<div class="mart ntm">${n?art(b):`<div style="filter:brightness(0) drop-shadow(0 0 7px #9a6ad8)">${art(b)}</div>`}</div><div class="pane"><h2>外伝　${s.n}</h2>${s.d}<div class="ptl">${s.p3.map(i=>`<div class="${S.own[i]?'':'no'}">${art(i,'',1)}<b>${S.dex[i]||S.own[i]?SP[i].n:'？？？'}</b>${S.own[i]?'仲間':'まだ'}</div>`).join('')}</div>${mis.length?`<b>この三人を、みな仲間にすると入れる（${3-mis.length}/3）</b>`:`<b>Lv${s.lv}に固定</b>・主 ${elB(SP[b].e)}　弱点 ${elB(we)}<br>弱点を突ける仲間は<b>1体まで</b>（いま${W.length}体${W.length?`：${W.map(i=>SP[i].n).join('、')}`:''}）${W.length>1?'<br><b style="color:#a3202f">編成か、札入れを変えよう。</b>':''}<br><span style="font-size:13px">出す三体は自由。HPは満タンで始まる。${n?'倒すと、共鳴が上がる。':'倒すと、主が仲間になる。'}</span>`}</div>`,[mis.length?{t:'三人の探しかた',c:'r'}:{t:'決戦にいどむ',c:'r',off:!ok},{t:'編成を変える'},n?{t:'会話を読み返す',c:'k'}:null,{t:'立ち去る',c:'k'}],'sdo');
 if(v===1){ACT.team();return true}
 if(v===2){await scene(s.on,['はじまり',s.n]);await scene(s.bo,['決戦',s.n]);await scene(s.end,['おわり',s.n]);return false}if(v)return false;
 if(mis.length){await note('探しかた',mis.map(i=>`<b>${S.dex[i]?SP[i].n:'？？？'}</b> ${elB(SP[i].e)}${stars(SP[i].r)}<ul class="whr">${where(i)}</ul>`).join('')+'<span style="font-size:13px">闇市の<b>うわさ話</b>は、外伝の三人を先に呼んでくれる。</span>','わかった');return false}
 if(!S.tut['q'+k]){S.tut['q'+k]=1;save();await scene(s.on,['外伝',s.n])}await mDuel(k);return true}
// いま行ける外伝で、まだ仲間でない「三人」。出会いとうわさ話は、この者たちを先に選ぶ
const sdWant=()=>new Set(Object.keys(SDL).filter(k=>!S.sd[k]&&ND['o'+k].r<=S.clear).flatMap(sdMis));
async function sdClear(){const r=S.run,k=r.st,s=SIDE[k],b=s.boss,f=!S.sd[k],c=(f?300:80)+r.lv*10;S.sd[k]=(S.sd[k]||0)+1;S.coin+=c;const own=!!S.own[b],m=gain(b,r.lv+1);S.run=null;S.mp.hf=1;S.mp.pend=0;mode='hub';save();
 if(f)await scene(s.end,['外伝',s.n]);sfx('win');if(!own)await cutin(b,'仲間入り！');await note('外伝 踏破',`<b>${s.n}</b>を踏破した！<br>コイン<b>${c}枚</b>を手に入れた。<div style="width:46%;margin:6px auto">${art(b)}</div>${m}`);await wipe(hub)}
