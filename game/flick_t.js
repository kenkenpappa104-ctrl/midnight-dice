// ちらつき：画面を1コマずつ録り、前後と違う絵が一瞬だけ挟まるコマを探す（CPUを4分の1に絞る）。node flick_t.js m|l
const{chromium}=require('playwright'),fs=require('fs'),os=require('os'),path=require('path'),http=require('http'),{execFileSync}=require('child_process');
const R=path.join(__dirname,'..'),n=process.argv[2]||'m',[w,h]={m:[390,844],l:[844,390]}[n],T={'.html':'text/html','.js':'text/javascript','.webp':'image/webp'};
const srv=http.createServer((q,r)=>{const p=path.join(R,decodeURI(q.url.split('?')[0]));if(!fs.existsSync(p)||q.url==='/')return r.writeHead(404),r.end();r.writeHead(200,{'content-type':T[path.extname(p)]||'application/octet-stream','cache-control':'max-age=600'});r.end(fs.readFileSync(p))});
srv.listen(0,'127.0.0.1',async()=>{const b=await chromium.launch(),g=await(await b.newContext({viewport:{width:w,height:h},serviceWorkers:'block'})).newPage(),E=(f,a)=>g.evaluate(f,a),W=t=>g.waitForTimeout(t);g.on('pageerror',e=>console.log('ERR',e.message));
await g.goto(`http://127.0.0.1:${srv.address().port}/midnight-dice.html`);await g.waitForFunction(()=>picS.all&&picS.n>=picS.all,null,{timeout:40000});
// コマは毎回、新しい一時置き場に録る
const D=fs.mkdtempSync(path.join(os.tmpdir(),'flick-'+n+'-'));let F=[],tag='',k=0;
const c=await g.context().newCDPSession(g);await c.send('Emulation.setCPUThrottlingRate',{rate:4});
c.on('Page.screencastFrame',e=>{c.send('Page.screencastFrameAck',{sessionId:e.sessionId}).catch(()=>{});if(!tag)return;const f=String(k++).padStart(5,'0')+'.jpg';fs.writeFileSync(path.join(D,f),Buffer.from(e.data,'base64'));F.push([tag,f,Math.round(e.metadata.timestamp*1000)])});
await c.send('Page.startScreencast',{format:'jpeg',quality:60,maxWidth:w,maxHeight:h,everyNthFrame:1});
const rec=async(t,f,a,ms=900)=>{tag=t;try{if(f)await E(f,a);await W(ms)}catch(e){console.log('NG',t,e.message.slice(0,160))}tag='';await W(60)};
const tap=async(t,q,ms=700)=>{tag=t;try{await E(q=>{const e=$$(q).at(-1);if(e)e.click();return 1},q);await W(ms)}catch(e){console.log('NG',t,e.message.slice(0,160))}tag=''};
const shut=()=>E(()=>{modal.classList.remove('on');modal.innerHTML='';res_=null;return 1});
await E(()=>{S.intro=1;for(const t of TRO)S.tro[t[0]]=1;for(const k of['b','n','bt','tw','cn','bs','ko'])S.tut[k]=1;for(const k in ACT2)S.tut['bd'+ACT2[k].bd]=1;SP.forEach((s,i)=>{S.own[i]=N(30);S.dex[i]=2});S.clear=6;S.a2=6;S.coin=99999;S.party=[7,40,9];return 1});
await rec('表紙からアジト',()=>{wipe(hub);return 1},0,1800);await rec('アジト（待機）',null,0,1500);
for(const a of['stages','team','fuse','gacha','quest','dex','hub'])await rec('切り替え '+a,a=>{ACT[a]();return 1},a,700);
await rec('仲間の詳細',()=>{ACT.noct(7);return 1},0,600);await rec('特訓',()=>{ACT.train(7);return 1},0,900);
await rec('夜話を開く',()=>{ACT.talk('7:0');return 1});for(let i=0;i<5;i++)await tap('夜話を進める','#modal [data-a=ans]:not(.skp)',500);await shut();
await rec('外伝の会話を開く',()=>{const s=SIDE.s27;scene(s.end,['外伝',s.n]);return 1});for(let i=0;i<6;i++)await tap('外伝の会話を進める','#modal .scn',500);await shut();
await rec('盤を開く',()=>{newRun('s27');S.run.pos=0;wipe(board);return 1},0,1800);await tap('サイコロを振る','.roll',3000);await shut();for(let i=0;i<60&&await E(()=>busy);i++){await W(150);await shut()}await E(()=>{B=null;btEnd=null;S.run=null;hub();return 1});await W(1500);await shut();
await rec('戦闘を開く',()=>{B=null;busy=false;S.run=null;newRun(2);board();fight(0,0,[1,5,9]);return 1},0,3500);
for(let i=0;i<3;i++){await tap('札を選ぶ','.hand .gc',450);await tap('札を使う','.hand .gc',1500)}await rec('ターン終了',()=>{if(B){B.ask=1;ACT.endt()}return 1},0,3500);
await c.send('Page.stopScreencast');fs.writeFileSync(path.join(D,'f.json'),JSON.stringify(F));await b.close();srv.closeAllConnections();srv.close();console.log(D);process.stdout.write(execFileSync('python3',['flick_t.py',D]).toString())});
