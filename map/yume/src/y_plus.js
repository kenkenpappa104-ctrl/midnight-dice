/* ===== ユメモン版だけの、おたのしみ =====
   ゆめいろ（色ちがい）S.own[id].sh=1、.so=1で元の色にもどして見せる／なでる .pd=なでた日／連れ歩き／町のごほうび S.yr[地域]=もらった段階／モコロのおくりもの S.yd=日・S.yn=回数 */
const yDay=()=>{const d=new Date();return d.getFullYear()*1e4+(d.getMonth()+1)*100+d.getDate()};
/* ゆめいろ：絵はそのまま、画面で色を変える。YHU は、きれいに見える色を選んだもの（ない番号は、番号から決める） */
const YHU={22:120,23:200,26:240,40:200,47:60,1:200,5:165,9:240,13:240,17:290,20:200,0:165,4:120,7:290,51:325,52:200,8:300,11:190,12:120,16:75,24:290,28:290,31:290,35:165,39:290,42:215,46:90},yHue=id=>YHU[id]||[165,75,215,120,290][id%5],YFX={36:'sepia(.55) hue-rotate(290deg) saturate(1.9)'},yFil=id=>YFX[id]||`sepia(.2) hue-rotate(${yHue(id)}deg) saturate(1.45)`;
let SHW=-1; // いま会っている、ゆめいろの子
const yOn=id=>SHW===id||!!(S.own[id]&&S.own[id].sh&&!S.own[id].so),yStar=`<g fill="#fff6b8" stroke="#e8a93a" stroke-width="10" paint-order="stroke" stroke-linejoin="round">${[[130,170,1],[860,120,.7],[900,560,.9]].map(([x,y,s])=>`<path class="ysp" transform="translate(${x} ${y}) scale(${s})" d="M0-70Q8-8 70 0 8 8 0 70-8 8-70 0-8-8 0-70z"/>`).join('')}</g>`;
const yPic=(id,h)=>h.replace('<image ',`<image style="filter:${yFil(id)}" `).replace('</svg>',yStar+'</svg>');
art=(f=>(id,...a)=>yOn(id)?yPic(id,f(id,...a)):f(id,...a))(art);
const ySh=()=>rnd(Object.values(S.yr||{}).some(v=>v>1)?12:24)?{}:{sh:1}; // 出る割合：1/24、どこかの町をぜんぶ集めると 1/12
const yGot=(w,t)=>{if(!w.sh)return t;const o=S.own[w.id],n=!o.sh;o.sh=1;return t+(n?'<br><b style="color:#d9577a">ゆめいろの子</b>だ！ きらきらの、とくべつな色だよ。':'')};
meet=(f=>async w=>{if(w.sh){SHW=w.id;if(!S.tut.ysh){S.tut.ysh=1;save();await say(-1,['わあ、見て見て！ あの子、いつもと色がちがうよ〜！','<b>ゆめいろ</b>の子だ。めったに会えない、きらきらの子なんだよ。なかよくなれると、いいね〜。'])}}try{return await f(w)}finally{SHW=-1}})(meet);
ACT.yso=v=>{const o=S.own[v];if(!o||!o.sh)return;o.so=o.so?0:1;save();sfx('get');ACT.noct(v)};
/* なでる：よろこんで、ひとこと。その日のはじめは、経験値も少し */
const YPT=[['えへへ、くすぐったーい！','もっともっと！','キミの手、あったかいね！','ぼうけん、いつ行く？ いま？'],['えへ……。もうちょっとだけ……','な、なでてくれるの……？ うれしい……','ぽかぽかする……。ねむくなっちゃう……','……ずっと、こうしてたいな'],['ふふん、いい手つきね。','とくべつに、なでさせてあげる。','……もうおわり？ べつに、いいけど。','毛なみのみだれは、ゆるさないわよ。……でも、いまはいいわ。']];
const yHeart=(b,n=7)=>{const r=b.getBoundingClientRect(),q=app.getBoundingClientRect();for(let i=0;i<n;i++)el(`<i class="yht" style="left:${(r.left-q.left)/Z+r.width/Z*(.2+Math.random()*.6)}px;top:${(r.top-q.top)/Z+r.height/Z*(.25+Math.random()*.4)}px;animation-delay:${i*.07}s;--dx:${rnd(60)-30}px">${i%3?'♥':'★'}</i>`,fx,1700)};
ACT.pet=async(v,b)=>{const id=+v,o=S.own[id];if(!o||evB)return;sfx('pet');buzz(15);yHeart(b);b.classList.remove('ypk');void b.offsetWidth;b.classList.add('ypk');const s=$('.ysay');if(s)s.textContent='「'+pick(YPT[SP[id].per])+'」';
 if(o.pd!==yDay()){o.pd=yDay();const x=Math.max(6,Math.round(need(o.lv)*.15)),u=addXP(id,x);inc('pet');save();if(u.b>u.a)await sleep(700);if($('.ypet')===b||!b.isConnected){const t=s&&s.textContent;if($('.ypet')){ACT.noct(id);const q=$('.ysay');if(q&&t)q.textContent=t;yHeart($('.ypet'),3)}}toast(u.b>u.a?`よろこんで、Lv${u.b}になった！`:`よろこんでいる！ 経験値 +${x}`);if(u.b>u.a){sfx('win');if(await evoFlush())ACT.noct(id)}}};
ACT.noct=(f=>v=>{f(v);const id=+v,o=S.own[id],a=$('.body svg');if(!a||!o)return;const p=a.parentElement,b=document.createElement('button');b.className='ypet';b.dataset.a='pet';b.dataset.v=id;b.setAttribute('aria-label',SP[id].n+'をなでる');p.append(b);b.append(a);b.insertAdjacentHTML('beforeend',`<small>${o.pd===yDay()?'なでなで':'なでてみて♥'}</small>`);
 const d=$('.body>p');if(d)d.insertAdjacentHTML('beforeend','<span class="ysay"></span>');if(o.sh)(d||p).insertAdjacentHTML('afterend',`<button class="yclr" data-a="yso" data-v="${id}">★ ゆめいろの子　<u>${o.so?'ゆめいろで見る':'もとの色で見る'}</u></button>`)})(ACT.noct);
/* 連れ歩き：リーダーが、うしろをついてくる */
let yFs=-1;
const yFol=(n,now)=>{const g=$('#yfl');if(!g)return;const q=g._n;if(q&&q.x!==n.x)yFs=n.x>q.x?-1:1;g._n=n;g.setAttribute('style',`transform:translate(${n.x+yFs*37}px,${n.y+3}px)${now?';transition:none':''}`);const i=g.querySelector('.yf1');if(i)i.setAttribute('transform',`scale(${yFs},1)`)};
const yFolH=()=>{const id=S.party[0];return `<g id="yfl"><ellipse cy="1" rx="16" ry="5" fill="#0006"/><g class="yf1"><g class="yf2"><image href="${PIC[pk(id)]}" x="-29" y="-54" width="58" height="58" ${yOn(id)?`style="filter:${yFil(id)}"`:''}/></g></g></g>`};
/* 町のごほうび：その町の仲間を、半分・ぜんぶ集めたとき */
const YRW=[[.5,r=>200+200*r],[1,r=>800+400*r]];
const yRew=async()=>{S.yr=S.yr||{};for(let r=0;r<=CL();r++){const c=rgC(rgL(r));for(let k=S.yr[r]||0;k<2;k++){if(c.n<c.a*YRW[k][0])break;S.yr[r]=k+1;const x=YRW[k][1](r);S.coin+=x;const f=k&&Object.values(S.yr).filter(v=>v>1).length===1;save();flash();sfx('win');mDock();
 await ask(`<div class="mt">${rs(k?'ぜんぶ集めた！':'半分集めた！')}</div><div class="mart">${NAVI}</div><div class="pane"><b>${MR[r].n}</b>のユメモン、${k?`<b>${c.a}体みんな</b>とおともだちになったよ！ すごいすごい〜！`:`<b>${c.n}体</b>とおともだちになったね。その調子〜！`}<br>コイン<b>${x}枚</b>をもらった。${f?'<br><b style="color:#d9577a">これからは、ゆめいろの子に、会いやすくなるよ！</b>':''}</div>`,[{t:'やったー！',c:'r'}])}}};
ACT.rgl=(f=>v=>{f(v);$$('.rgb').forEach((b,r)=>{if(r>CL())return;const g=(S.yr||{})[r]||0;b.insertAdjacentHTML('afterend',`<div class="yrw">${YRW.map(([p,x],k)=>`<span class="${g>k?'ok':''}">${k?'ぜんぶ':'半分'}で コイン${x(r)}枚${k?'・ゆめいろUP':''}${g>k?'　済':''}</span>`).join('')}</div>`)})})(ACT.rgl);
/* モコロのおくりもの：1日に1回。休んでも、回数はへらない */
const yGift=async()=>{const t=yDay();if(S.yd===t)return;if(!S.yd&&!S.st.win&&!S.clear){S.yd=t;save();return}S.yd=t;S.yn=(S.yn||0)+1;const b=S.yn%7===0,c=b?400:80+20*(S.yn%7);S.coin+=c;const m=mItem();save();
 await ask(`<div class="mt">${rs('おかえり')}</div><div class="mart">${NAVI}</div><div class="pane">「${pick(['おかえり〜。きょうも、いい夢を見ようね。','まってたよ〜。……ふわぁ。はい、これ、おくりもの。','きょうは、どこへ行く？ ボクは、ここでおひるね〜。'])}」<br>コイン<b>${c}枚</b>と、${m}<br><span style="font-size:13px">${b?'7回めの、とくべつなおくりものだよ！':`あと${7-S.yn%7}回で、とくべつなおくりもの`}</span></div>`,[{t:'ありがとう！',c:'r'}]);mDock()};
/* 地図にもどって、手があいたとき */
let yB=0;const yIdle=()=>setTimeout(async()=>{if(yB||evB||locked||busy||S.run||B||!S.intro||!$('.mview')||modal.classList.contains('on')||$('#wipe').style.pointerEvents==='auto')return;yB=1;busy=true;try{await yGift();await yRew()}finally{yB=0;busy=false}},650);
hub=(f=>()=>{f();yIdle()})(hub);mLand=(f=>async(...a)=>{const r=await f(...a);yIdle();return r})(mLand);
/* おんがく：オルゴールのような音。1マス=8分音符、4小節でひとまわり。数字はドからの半音 */
const Yn=t=>t.split(' ').map(x=>x==='.'?null:+x),YM={
 0:{b:104,c:[[0,4,7],[7,11,14],[9,12,16],[5,9,12]],m:Yn('16 . 19 16 . 12 14 . 14 . 19 . 23 . 19 . 16 . 21 16 . 12 14 . 17 16 14 . 12 . . .')},
 1:{b:88,c:[[0,4,7],[5,9,12],[9,12,16],[7,11,14]],m:Yn('19 . . 16 . . 12 . 17 . . 21 . . . . 16 . . 24 . . 21 . 19 . 17 16 14 . . .')},
 board:{b:116,c:[[0,4,7],[9,12,16],[5,9,12],[7,11,14]],m:Yn('12 . 16 19 . 16 19 . 21 . 19 16 . 12 16 . 17 . 21 24 . 21 17 . 19 . 23 . 26 . 23 .')},
 battle:{b:138,c:[[9,12,16],[5,9,12],[0,4,7],[7,11,14]],m:Yn('21 . 21 24 . 21 24 . 21 . 21 24 . 21 17 . 19 . 19 24 . 19 16 . 19 . 23 . 26 . 23 .')},
 boss:{b:152,c:[[9,12,16],[5,9,12],[2,5,9],[4,8,11]],m:Yn('21 . 24 . 28 . 24 21 20 . 21 . 24 . 21 . 21 . 26 . 29 . 26 . 28 26 24 23 20 . 23 .')}};
seq=()=>{if(!AC||AC.state!=='running'||document.hidden){if(AC)nt=AC.currentTime+.1;return}bus=mu;const st=S.run&&mode!=='hub'?S.run.st:ND[S.mp.pos].r,rg=typeof st==='number'?st:1,T=mode==='hub'?YM[rg%2]:YM[mode]||YM.board,ky=3+(mode==='hub'?0:[0,2,-3,4,-1,1][rg%6]),h=n=>55*2**((n+ky)/12),d=60/T.b/2,F=mode==='battle'||mode==='boss';if(nt<AC.currentTime-.3)nt=AC.currentTime+.05;
 while(nt<AC.currentTime+.18){const i=step%32,q=i%8,c=T.c[i>>3],v2=step%64>31;if(q===0||q===4||F&&q%2===0)osc(h(c[q===4?2:0]+12),nt,d*1.8,'triangle',.2);
  const m=T.m[i];if(m!=null){osc(h(m+24),nt,d*2.6,'triangle',.13);osc(h(m+36),nt,d*1.3,'sine',.05)}
  if(v2||F)osc(h(c[[0,1,2,1,0,1,2,1][q]]+36),nt+(F?0:d*.5),d*1.1,'sine',.045);else if(q===2||q===6)c.forEach(n=>osc(h(n+24),nt,d*1.2,'sine',.04));
  if(F){if(q%4===0)osc(130,nt,.1,'sine',.3,50);if(q%4===2)noise(nt,.07,.07,3500)}else if(mode==='board'&&q%2)noise(nt,.03,.03,7000);nt+=d;step++}bus=mg};
sfx=(f=>k=>{if(!AC||!S.snd)return;const t=AC.currentTime,z=n=>55*2**(n/12);if(k==='win')return[0,4,7,12,16,19].forEach((n,i)=>osc(z(39+n),t+i*.08,.4,'triangle',.2));if(k==='lose')return[12,9,5,4].forEach((n,i)=>osc(z(27+n),t+i*.2,.45,'triangle',.2));if(k==='pet')return[0,5,9].forEach((n,i)=>osc(z(51+n),t+i*.06,.16,'sine',.16));return f(k)})(sfx);
/* 電波がなくても遊べるように */
if('serviceWorker'in navigator&&/^https?:$/.test(location.protocol))addEventListener('load',()=>navigator.serviceWorker.register('sw.js').catch(()=>{}));
