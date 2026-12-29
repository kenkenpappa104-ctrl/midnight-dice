/* ===== 地域ごとの仲間：どれだけ集めたか =====
   数えるのは、その地域の地図を歩く者・夜の主・外伝の主。まれな旅人は、どの地域にも出るので別に数える */
const rgL=r=>{const w=[...new Set(STAGES[r].pool)].filter(i=>!BSS.has(i)).map(i=>[i,'']),o=Object.keys(SDL).filter(k=>ND['o'+k].r===r).map(k=>[SIDE[k].boss,'外伝']);return[...w,[STAGES[r].boss,'夜の主'],...o]};
const rgC=L=>{const n=L.filter(q=>S.own[q[0]]).length,a=L.length;return{n,a,z:a-n,p:n===a?100:Math.floor(n/a*100)}};
const rgT=c=>c.z?`あと<b>${c.z}体</b>`:'<b>みな仲間</b>';
ACT.rgl=()=>{if(busy)return;const cur=ND[S.mp.pos].r,on=new Set(S.mp.w.map(w=>w.id)),all=[...new Set([...MR.flatMap((_,r)=>rgL(r).map(q=>q[0])),...RARE])].map(i=>[i]),A=rgC(all);
 const cell=([i,k])=>{const own=S.own[i],h=nc(i,own?'':S.dex[i]?'d':'q','dexi'),l=own?'':on.has(i)?'地図にいる':k;return h.replace(/^<button class="nc/,`<button class="nc ${own?'':'rno'}`).replace(/<\/button>$/,(l?`<span class="in">${l}</span>`:'')+'</button>')};
 const sec=(t,L,x='')=>{const c=rgC(L);return `<div class="sec rgs ${x}"><span>${t}</span><span class="rgn"><b class="n">${c.p}%</b>${c.n}/${c.a}体・${rgT(c)}</span></div><div class="bar rgb"><i class="g" style="width:${c.n/c.a*100}%"></i></div><div class="grid">${L.slice().sort((a,b)=>!!S.own[a[0]]-!!S.own[b[0]]).map(cell).join('')}</div>`};
 draw(`${bg('dim')}${top_()}<div class="head">${rs('地域の仲間')}</div><div class="body"><div class="pane" style="font-size:14px;padding:12px 18px">この地図の仲間 <b>${A.p}%</b>（${A.n}/${A.a}体）・${rgT(A)}<div class="bar" style="margin:6px 0"><i class="g" style="width:${A.n/A.a*100}%"></i></div><span style="font-size:13px">まだの者が先に並ぶ。押すと、会いかたがわかる。いくつかの地域に出る者は、それぞれの地域で数える。<br>夜の奪還 ${Math.min(S.clear,END)}/${END}</span></div>${MR.map((q,r)=>r<=S.clear?sec(`${q.n}${r===cur?'<em>いま</em>':''}`,rgL(r),r===cur?'cur':''):`<div class="sec rgs"><span>？？？</span><span class="rgn">まだ霧の中</span></div>`).join('')}${S.clear>1?sec('まれな旅人',RARE.map(i=>[i,''])):''}</div>`);
 const e=$('.rgs.cur');if(e&&cur)e.scrollIntoView({block:'start'})};
