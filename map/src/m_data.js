/* ===== 地図のデータ =====
   ND[名まえ]={x,y,t:種類,r:地域}。名まえは保存に使うので、あとから変えない（足すのはよい）
   種類：inn宿 night夜 battle敵 elite強敵 coin宝箱 event？ train修練 shop店 fog霧 */
const MW=900,MY0=90,MH=2400;
const MR=[{n:'不夜の下町',c:[450,1840],h:760},{n:'泡の水路',c:[470,1200],h:760},{n:'針の広場',c:[400,560],h:800}];
const ND={},EG=[];
const nd=(k,x,y,t,r,o)=>{ND[k]={x:Math.round(x),y:Math.round(y),t,r,...o};return k},eg=(a,b)=>EG.push([a,b]);
const MT={b:'battle',e:'elite',c:'coin',v:'event',t:'train',s:'shop'};
// a から b まで、ts の文字の数だけマスを並べて道にする。w=ふくらみ
const way=(p,a,b,ts,r,w=0)=>{const A=ND[a],B=ND[b],n=ts.length+1,dx=B.x-A.x,dy=B.y-A.y,L=Math.hypot(dx,dy);let q=a;[...ts].forEach((t,i)=>{const s=(i+1)/n,u=Math.sin(s*Math.PI)*w,k=nd(p+(i+1),A.x+dx*s-dy/L*u,A.y+dy*s+dx/L*u,MT[t],r);eg(q,k);q=k});eg(q,b)};
// 輪になった道。ts の1文字目が角度 a0 の場所（'-' は、すでにあるマス at を使う）
const ring=(p,cx,cy,R,a0,ts,r,at)=>{const K=[...ts].map((t,i)=>{if(t==='-')return at;const a=(a0+i*360/ts.length)*Math.PI/180;return nd(p+(i+1),cx+Math.cos(a)*R,cy+Math.sin(a)*R,MT[t],r)});K.forEach((k,i)=>eg(k,K[(i+1)%K.length]));return K};
// 一、不夜の下町：四角い街区の道
nd('i0',450,2060,'inn',0);nd('j1',215,1965,'coin',0);nd('j2',685,1970,'battle',0);nd('j3',200,1710,'shop',0);nd('j4',695,1720,'event',0);nd('j5',450,1800,'battle',0);nd('n0',450,1545,'night',0,{nt:0});
way('a','i0','j1','bv',0,-14);way('b','i0','j2','cb',0,14);way('c','j1','j3','bt',0,18);way('d','j2','j4','bc',0,-18);way('e','j3','j5','eb',0,-12);way('f','j4','j5','tb',0,12);way('g','i0','j5','vb',0,16);way('h','j5','n0','cb',0,-14);
// 二、泡の水路：大きな泡が二つ
nd('i1',270,1350,'inn',1);way('k','n0','i1','cb',1,-22);
ring('l',270,1180,170,90,'-bcvbtbcebvb',1,'i1');ring('m',680,1200,160,180,'bcbevsbtbcvb',1);
eg('l10','m1');nd('n1',680,860,'night',1,{nt:1});way('o','m4','n1','b',1);
// 三、針の広場：時計の文字盤。まん中に、時計塔
nd('i2',475,705,'inn',2);way('p','n1','i2','vb',2,-18);
ring('q',380,540,190,60,'-bcbtsbvcebv',2,'i2');nd('n2',380,540,'night',2,{nt:2});way('s','q10','n2','b',2);way('t','q4','n2','b',2);
nd('x3',690,215,'fog',2,{rq:3});way('u','q9','x3','c',2,-12);ND.u1.rq=3;
const NX={};for(const k in ND)NX[k]=[];for(const[a,b]of EG){NX[a].push(b);NX[b].push(a)}
const MTL={inn:['宿','HPが全快し、歩いた道の敵や宝箱も元にもどる。負けたときは、最後に寄った宿から','#8a5a24',W],night:['夜','この先へ進むには、踏破しなければならない','#6b0f1c',W],fog:['霧','この先は、まだ見えない','#4a4660',W],battle:['敵','カゲに支配されたノクトとの戦い。経験値とコインが手に入る',K,W],elite:['強敵','手強いが、経験値が多く、道具も手に入る','#7a1020',W],coin:['宝箱','コインや道具が手に入る','#d9a441',K],event:['？','何が起こるかはダイス次第','#d9ccb0',R],train:['修練','サイコロの出目で仲間が成長','#d9ccb0',K],shop:['闇市','夜に持っていく道具と、うわさ話が買える','#d9ccb0',K]};
const LM=t=>t==='inn'||t==='night'||t==='fog'||t==='shop'; // 通りかかれば止まれる目印
