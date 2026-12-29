// マップ版の難しさを測る（画面なし）。元のゲームの sim.js の自動操作（greedy=大雑把 / smart=上手）を借りる
//   node map/src/sim.js side s0,s1 回数 smart [Lvの差]   外伝の決戦（条件どおり：Lv固定、弱点を突ける仲間1体と、突けない仲間2体を、その地域までの仲間から無作為に）
//   node map/src/sim.js night 3,4 回数 smart [Lvの差]    夜（盤と主。最初の夜と同じく推奨Lvにそろえる）
//   node map/src/sim.js map 3,4 回数 smart               地図の敵（一戦だけ。0敵 1強敵）
//   環境変数 BM='{"s0":[2,1.5]}' で、主の強さをためす
const fs=require('fs'),path=require('path'),vm=require('vm'),G=path.join(__dirname,'../../game/');
const [KIND,KS,NQ,POL,DL]=process.argv.slice(2),html=fs.readFileSync(path.join(__dirname,'../index.html'),'utf8'),body=html.slice(html.lastIndexOf('<script>\n')+9,html.lastIndexOf('</script>'));
let s=fs.readFileSync(G+'sim.js','utf8');const cut=(a,b,x)=>{const i=s.indexOf(a),j=s.indexOf(b,i);if(i<0||j<0)throw Error('sim.js の形が変わった：'+a);s=s.slice(0,i)+x+s.slice(j)};
cut("['c2_story.js'",".replace(/^((?:let ","BODY");
const main=`(async()=>{const V=${JSON.stringify({KIND,KS:KS.split(','),N:+NQ||50,DL:+DL||0,BM:JSON.parse(process.env.BM||'{}')})};for(const k in V.BM)SBM[k]=V.BM[k];const OUT=[];
 const REG_=k=>V.KIND==='side'?ND['o'+k].r:+k;
 for(const k of V.KS){let w=0,tn=0,hp=0;for(let q=0;q<V.N;q++){S=fresh();S.intro=1;const r=REG_(k),lv=(V.KIND==='side'?SIDE[k].lv:STAGES[r].lv)+V.DL,sd=V.KIND==='side',P=[...new Set([...STAGES.slice(0,r+1).flatMap(s=>s.pool).filter(i=>!BSS.has(i)),...(sd?[...SIDE[k].p3,...STAGES.slice(0,r).map(s=>s.boss)]:[])])];S.own={};
  // 3体の属性は別々にし、推奨画面が知らせる「弱点を突ける仲間」を1体入れる
  const bs=V.KIND==='side'?SIDE[k].boss:STAGES[r].boss,we=weakOf(SP[bs].e),T=[],pk_=f=>{const c=P.filter(i=>!T.includes(i)&&f(i));if(c.length)T.push(pick(c))};pk_(i=>SP[i].e===we);while(T.length<3)pk_(i=>!(sd&&(SP[i].e===we||(S.own[i]=N(lv),sdWk(k,i))))&&(!T.some(j=>SP[j].e===SP[i].e)||rnd(4)===0));S.own={};shuf(T);
  for(const i of T){S.own[i]=N(lv);S.own[i].plus=Math.min(5,r>1?1:0);if(lv>=6)S.talk[i]=1}S.party=T;S.clear=r;S.mp.pos=V.KIND==='side'?'o'+k:'i0';const b0=M.bT||0;let ok;
  if(V.KIND==='side'){await mDuel(k);ok=!!S.sd[k]}
  else if(V.KIND==='map'){ok=await mFight(V.DL)}
  else{const c=S.clear;await night(r);ok=S.clear>c}
  w+=!!ok;tn+=(M.bT||0)-b0}OUT.push(k+' '+Math.round(w/V.N*100)+'%'+(V.KIND==='map'?'':' '+(tn/V.N).toFixed(1)+'T'))}
 console.log(V.KIND,POL,'Lv差'+V.DL,OUT.join('  '))})().catch(e=>{console.log('ERR',e.stack);process.exit(1)})\``;
cut("(async()=>{if(A.EA)","`,g,{timeout",
 `mLose=async()=>{S.run=null;mode='hub';return false};mapV=()=>{};var picFirst=()=>{};\n`+main.slice(0,-1)+'\n');
s=s.replace("process.argv[2]||'{}'","'{}'").replace("+process.argv[3]||60","60").replace("process.argv[4]||'smart'",JSON.stringify(POL||'smart'));
new Function('require','process','BODY','__dirname',s)(require,process,body,G);
