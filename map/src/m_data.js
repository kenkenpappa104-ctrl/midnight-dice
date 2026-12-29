/* ===== 地図のデータ =====
   ND[名まえ]={x,y,t:種類,r:地域}。名まえは保存に使うので、あとから変えない（足すのはよい）
   種類：inn宿 night夜 battle敵 elite強敵 coin宝箱 event？ train修練 shop店 fog霧 */
const MW=900,MH=2400;let MY0=90; // MY0=地図の上の端（霧が晴れると、上へのびる）
const MR=[{n:'不夜の下町',c:[450,1840],h:760},{n:'泡の水路',c:[470,1200],h:760},{n:'針の広場',c:[400,560],h:800},
 {n:'火の粉の広小路',c:[450,-90],h:780},{n:'雲の桟橋',c:[450,-790],h:820},{n:'賽の目の坂',c:[450,-1760],h:900}];
const ND={},EG=[];
const nd=(k,x,y,t,r,o)=>{if(ND[k])throw Error('マスの名まえが重なった '+k);ND[k]={x:Math.round(x),y:Math.round(y),t,r,...o};return k},eg=(a,b)=>EG.push([a,b]);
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
nd('x3',690,215,'inn',3);way('u','q9','x3','c',2,-12);ND.u1.rq=3;
// 弧になった道（両はしは、つながらない）
const arc=(p,cx,cy,R,a0,a1,ts,r)=>{let q;[...ts].forEach((t,i)=>{const a=(a0+(a1-a0)*i/(ts.length-1))*Math.PI/180,k=nd(p+(i+1),cx+Math.cos(a)*R,cy+Math.sin(a)*R,MT[t],r);if(q)eg(q,k);q=k})};
// 四、火の粉の広小路：大劇場の客席。まん前が、舞台の門
arc('v',450,-250,330,20,160,'bcbvebtbc',3);arc('w',450,-250,180,10,170,'bvbcbs',3);
way('va','x3','v3','c',3);way('vb','v5','w3','b',3);way('vc','v1','w1','v',3);way('vd','v9','w6','b',3);
nd('n3',450,-360,'night',3,{nt:3});way('ve','w1','n3','eb',3,10);way('vf','w6','n3','tb',3,-10);
// 五、雲の桟橋：行ったり来たりの、空のレール。はしごで近道
nd('i4',250,-480,'inn',4);way('xa','n3','i4','cb',4);
nd('y1',740,-540,'event',4);nd('y2',760,-730,'coin',4);nd('y3',150,-780,'battle',4);nd('y4',140,-970,'shop',4);nd('y5',720,-1010,'battle',4);
way('ya','i4','y1','bcbtb',4,14);way('yb','y1','y2','b',4);way('yc','y2','y3','bebvbc',4,-10);way('yd','y3','y4','b',4);way('ye','y4','y5','bvbcbt',4,12);
way('yf','i4','yc6','vb',4);way('yg','yc1','ye6','be',4);
nd('n4',450,-1180,'night',4,{nt:4});way('yh','y5','n4','bcb',4,-16);way('yi','ye3','n4','b',4);
// 六、賽の目の坂：四角と、ななめの道。まん中にひとつ
nd('i5',450,-1400,'inn',5);way('za','n4','i5','vb',5);
nd('z1',210,-1420,'battle',5);nd('z2',690,-1420,'coin',5);nd('z3',200,-1860,'event',5);nd('z4',700,-1860,'battle',5);nd('z5',450,-1640,'shop',5);nd('z6',450,-1895,'elite',5);
way('zb','i5','z1','cb',5);way('zc','i5','z2','bv',5);way('zd','z1','z3','btcb',5,-12);way('ze','z2','z4','bebt',5,12);way('zf','z3','z6','cb',5);way('zg','z4','z6','bc',5);
way('zh','z1','z5','vbc',5);way('zi','z2','z5','bcb',5);way('zj','z5','z3','beb',5);way('zk','z5','z4','bvb',5);
nd('n5',450,-2055,'night',5,{nt:5});way('zl','z6','n5','b',5);nd('x6',660,-2170,'fog',5,{rq:6});way('zm','n5','x6','cb',5);ND.zm1.rq=ND.zm2.rq=6;
// 外伝：道のはずれの、行き止まり
const sd_=(k,at,x,y,r,rq)=>{nd('o'+k,x,y,'side',r,{sd:k,...(rq?{rq}:{})});eg(at,'o'+k)};
// 三人（SIDE[k].p3）が、その地域までにそろう場所に置く（t_side.js が確かめる）
sd_('s1','l2',75,1385,1);sd_('s2','m9',800,1455,1);
sd_('s0','q4',90,700,2);sd_('s3','q7',150,300,2);sd_('s4','q12',685,605,2);sd_('s12','q10',695,455,2);
sd_('s6','v9',65,-255,3);sd_('s10','v7',120,115,3);sd_('s15','v1',840,-265,3);sd_('s13','v2',845,30,3);
sd_('s5','y1',840,-430,4);sd_('s11','y3',75,-650,4);sd_('s9','y2',840,-850,4);sd_('s14','y4',80,-1095,4);
sd_('s7','z1',80,-1320,5);sd_('s8','z2',820,-1320,5);
const NX={};for(const k in ND)NX[k]=[];for(const[a,b]of EG){NX[a].push(b);NX[b].push(a)}
const MTL={inn:['宿','HPが全快し、歩いた道の敵や宝箱も元にもどる。負けたときは、最後に寄った宿から','#8a5a24',W],night:['夜','この先へ進むには、踏破しなければならない','#6b0f1c',W],side:['外伝','物語の三人を仲間にすると入れる。勝つと、主が仲間になる','#4c2f7c',W],fog:['霧','この先は、まだ見えない','#4a4660',W],battle:['敵','カゲに支配されたノクトとの戦い。経験値とコインが手に入る',K,W],elite:['強敵','手強いが、経験値が多く、道具も手に入る','#7a1020',W],coin:['宝箱','コインや道具が手に入る','#d9a441',K],event:['？','何が起こるかはダイス次第','#d9ccb0',R],train:['修練','サイコロの出目で仲間が成長','#d9ccb0',K],shop:['闇市','夜に持っていく道具と、うわさ話が買える','#d9ccb0',K]};
const LM=t=>t==='inn'||t==='night'||t==='fog'||t==='shop'||t==='side'; // 通りかかれば止まれる目印
