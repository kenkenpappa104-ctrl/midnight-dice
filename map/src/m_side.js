/* ===== 外伝：会話のあと、自分の編成で主と決戦する =====
   元のゲームの「決まった三人」（pt）は使わない。推奨Lv（lv）は地図の場所で決まり、Lvはそろえない（育てれば楽になる） */
const SDL={s0:6,s1:7,s2:9,s3:10,s4:11,s5:13,s6:14,s7:15,s8:18,s9:19,s10:20,s11:22,s12:23,s13:24,s14:27,s15:28};
for(const k in SIDE){SIDE[k].p3=SIDE[k].pt||SIDE[k].p3;delete SIDE[k].pt;if(SDL[k])SIDE[k].lv=SDL[k]}
// 主の強さ [HP, 攻撃]。sim.js で、道中の仲間3体・推奨Lvちょうどのとき smart 約70% に合わせる
Object.assign(SBM,{s0:[1.67,1.19],s1:[1.39,1.05],s2:[2.55,1.8],s3:[1.3,1.39],s4:[2.75,1.11],s5:[1.6,1.02],s6:[1.32,1.56],s7:[2.05,1.41],s8:[1.1,1.31],s9:[1.76,1.3],s10:[1.65,1.4],s11:[1.61,1.42],s12:[1.42,1.55],s13:[1.5,1.2],s14:[1.52,1.52],s15:[1.44,1.2],
 2:[1.25,1.15],4:[1.4,1.3]}); // 番号は夜（零時の時計塔と雲上の遊園地を、少し手強くした）
const mRun=(o)=>({mp:1,cap:0,dn:{},ef:0,el:0,t0:0,law:-1,rank:0,fr:0,hot:[],pm:{},dup:[],pos:0,turn:9,tired:[],hand:[],rel:[],tw:0,sm:0,g:0,coin:0,got:0,...o});
const mDuel=async k=>{const s=SIDE[k];S.run=mRun({mp:2,st:k,ns:[{x:180,lv:0,t:'boss',nx:[1]},{x:180,lv:1,t:'coin',nx:[]}],boss:s.boss,lv:s.lv});S.run.hp=maxHP();theme(k);picFirst(['bg_'+k,pk(s.boss)]);return await fight(2)};
async function side_(k){const s=SIDE[k],b=s.boss,n=S.sd[k]||0,av=Math.round(avgLv()),we=weakOf(SP[b].e),ha=S.party.some(i=>SP[i].e===we);
 const v=await ask(`<div class="mart ntm">${n?art(b):`<div style="filter:brightness(0) drop-shadow(0 0 7px #9a6ad8)">${art(b)}</div>`}</div><div class="pane"><h2>外伝　${s.n}</h2>${s.d}<br><b>推奨Lv${s.lv}</b>・いまの平均Lv${av}<br>主 ${elB(SP[b].e)}　弱点 ${elB(we)}${ha?'（編成にいる）':''}<br><span style="font-size:13px">いまの編成とLvで、主と決戦する。HPは満タンで始まる。${n?`<br>踏破${n}回。倒すと、共鳴が上がる。`:'<br>倒すと、主が仲間になる。'}</span></div>`,[{t:'決戦にいどむ',c:'r'},n?{t:'会話を読み返す',c:'k'}:null,{t:'立ち去る'}],'sdo');
 if(v===1){await scene(s.on,['はじまり',s.n]);await scene(s.bo,['決戦',s.n]);await scene(s.end,['おわり',s.n]);return false}if(v)return false;
 if(!S.tut['q'+k]){S.tut['q'+k]=1;save();await scene(s.on,['外伝',s.n])}await mDuel(k);return true}
async function sdClear(){const r=S.run,k=r.st,s=SIDE[k],b=s.boss,f=!S.sd[k],c=(f?300:80)+r.lv*10;S.sd[k]=(S.sd[k]||0)+1;S.coin+=c;const own=!!S.own[b],m=gain(b,r.lv+1);S.run=null;S.mp.hf=1;S.mp.pend=0;mode='hub';save();
 if(f)await scene(s.end,['外伝',s.n]);sfx('win');if(!own)await cutin(b,'仲間入り！');await note('外伝 踏破',`<b>${s.n}</b>を踏破した！<br>コイン<b>${c}枚</b>を手に入れた。<div style="width:46%;margin:6px auto">${art(b)}</div>${m}`);await wipe(hub)}
