const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const g=await b.newPage({viewport:{width:390,height:780}});g.on('pageerror',e=>console.log('ERR',e.message));await g.goto('file://'+__dirname+'/../midnight-dice.html');
console.log(JSON.stringify(await g.evaluate(()=>{const n=SP.length,o={n};
o.pic=SP.filter(s=>!PIC[s.id===30?'navi':'n'+s.id]).map(s=>s.n);o.bust=SP.filter(s=>!BUST[s.id===30?'navi':'n'+s.id]).map(s=>s.n);
o.badCard=SP.flatMap(s=>s.s.filter(k=>!SK[k[0]]||k[1]<1||k[1]>6).map(k=>s.n+k));o.dupCard=SP.filter(s=>new Set(s.s.map(k=>k[0])).size<5).map(s=>s.n);
o.badTr=SP.filter(s=>!TR_[s.tr]).map(s=>s.n);o.badMeta=SP.filter(s=>!(s.e>=0&&s.e<5&&s.per>=0&&s.per<3)).map(s=>s.n);o.talk=TALK.length;o.dupName=n-new Set(SP.map(s=>s.n)).size;
const fu=new Set();for(let a=0;a<n;a++)for(let c=0;c<n;c++)if(a!==c&&a!==30&&c!==30)fu.add(fuseRes(a,c));
const pool=new Set(STAGES.flatMap(s=>[...s.pool,s.boss]));
o.fuse=fu.size;o.noFuse=SP.filter(s=>s.r>1&&s.r<5&&!fu.has(s.id)).map(s=>s.n);o.noPool=SP.filter(s=>!pool.has(s.id)&&!RARE.includes(s.id)&&![3,7,11,15,19,30].includes(s.id)).map(s=>s.n);
o.cnt=[0,1,2,3,4].map(e=>[1,2,3,4,5].map(r=>SP.filter(s=>s.e===e&&s.r===r).length).join(''));
o.longDesc=Object.keys(SK).filter(k=>/^(k\d|u[6-9])$/.test(k)).map(k=>SK[k].n+':'+sdesc(k));return o}),null,1));
await g.evaluate(()=>{S.intro=1;for(const s of SP)S.dex[s.id]=2;S.own={};for(let i=31;i<50;i++)S.own[i]={lv:16,xp:0,n:0,k:0};ACT.dex()});await g.waitForTimeout(700);
await g.screenshot({path:'c1.png',fullPage:false});await g.evaluate(()=>{$('.body').scrollTop=1250});await g.waitForTimeout(400);await g.screenshot({path:'c2.png'});
await b.close()})()
