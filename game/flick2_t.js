// お知らせの箱が、開いてから閉じるまでに1コマ消えないか。何度も開いて数える。node flick2_t.js 回数
const{chromium}=require('playwright'),{execFileSync}=require('child_process'),fs=require('fs'),os=require('os'),path=require('path');
(async()=>{const N_=+process.argv[2]||40,FILE=process.argv[3]||'../midnight-dice.html',b=await chromium.launch(),D=fs.mkdtempSync(path.join(os.tmpdir(),'flick2-'));let F=[],on=-1,k=0;
const g=await b.newPage({viewport:{width:390,height:844}}),E=(f,a)=>g.evaluate(f,a),W=t=>g.waitForTimeout(t);g.on('pageerror',e=>console.log('ERR',e.message));await g.goto('file://'+__dirname+'/'+FILE);await g.waitForSelector('.title');
await E(()=>{S.intro=1;SP.forEach((s,i)=>{S.own[i]=N(30);S.dex[i]=2});ACT.noct(7);return 1});await W(500);const c=await g.context().newCDPSession(g);await c.send('Emulation.setCPUThrottlingRate',{rate:4});
c.on('Page.screencastFrame',e=>{c.send('Page.screencastFrameAck',{sessionId:e.sessionId}).catch(()=>{});if(on<0)return;const f=String(k++).padStart(5,'0')+'.jpg';fs.writeFileSync(path.join(D,f),Buffer.from(e.data,'base64'));F.push([on,f,e.metadata.timestamp])});await c.send('Page.startScreencast',{format:'jpeg',quality:50,maxWidth:390,maxHeight:844});
for(let i=0;i<N_;i++){on=i;await E(i=>{note('第一話',`<div style="width:46%;margin:0 auto">${art(i%50)}</div>得意技が目覚めた！<br>編成に入れていると効果があります。コイン50枚も受け取った。`);return 1},i);await W(650);await E(()=>{ACT.ans(0);return 1});await W(260);on=-1;await W(20);for(let q=0;q<2;q++)await E(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))));await W(250)}
await c.send('Page.stopScreencast');fs.writeFileSync(path.join(D,'f.json'),JSON.stringify(F));await b.close();
process.stdout.write(execFileSync('python3',['-c',`
import json,sys,itertools
from PIL import Image
D=sys.argv[1];F=json.load(open(D+'/f.json'));bad=[]
for i,g in itertools.groupby(F,key=lambda x:x[0]):
    # 箱の明るさ。箱あり→なし→あり、と並んだら、消えたコマ
    m=[(f,Image.open(D+'/'+f).convert('L').crop((30,440,360,520)).resize((1,1),1).getpixel((0,0))) for _,f,_ in sorted(g,key=lambda x:x[2])];up=0  # コマは前後して届くことがあるので、時刻の順に並べる
    hi=max(v for _,v in m)
    for n,(f,v) in enumerate(m):
        if v>hi*.85: up=1
        elif up and v<hi*.6 and any(w>hi*.85 for _,w in m[n:]): bad.append(f);break
print('NG' if bad else 'OK','開いた回数',len(set(x[0] for x in F)),'消えた回数',len(bad),D,*bad[:5])
`,D]).toString())})();
