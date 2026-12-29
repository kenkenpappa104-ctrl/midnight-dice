// 設定資料集を作る。node mkbook.js → ../book/index.html。ゲームのデータと docs の設定メモを読む（絵の小さい版は mkbook.py）
const fs=require('fs'),vm=require('vm'),d=__dirname+'/';
const D=new Proxy(function(){},{get:(t,k)=>k===Symbol.toPrimitive?()=>0:k===Symbol.iterator?function*(){}:k==='then'?undefined:D,set:()=>true,apply:()=>D});
const src=['c2_story.js','c3_talk.js','c4_act2.js','c5_book.js','c6_alt.js','c7_last.js','c8_act3.js','c9_first.js','c_data.js','d_hub.js','e_board.js','f2_first.js','f_battle.js'].map(f=>fs.readFileSync(d+f,'utf8')).join('\n').replace(/^((?:let [\w=\[\]]+;)?)const /gm,'$1var ').replace(/\/\* ===== 起動[\s\S]*/,'').replace("document.addEventListener('click'","D.x('click'").replace(/^let /gm,'var ');
const g={matchMedia:()=>({matches:false,addEventListener(){}}),innerWidth:390,innerHeight:844,addEventListener(){},location:{search:''},navigator:{},console,Math,JSON,Promise,D,Object,setTimeout:()=>0,document:D,window:{},localStorage:{getItem:()=>null,setItem(){}},PIC:{},BUST:{},IC:{},ART:{push(){}}};
for(const k of['K','W','R','E','G','STAR','COIN','NAVI','NAVIUP'])g[k]='';for(const k of['pk','pic','art','die','l','p','c','mir'])g[k]=()=>'';
vm.createContext(g);vm.runInContext(src,g);const x=c=>vm.runInContext(c,g);
const SP=x('SP'),SK=x('SK'),EL=x('EL'),TALK=x('TALK'),NT=x('NT'),TR_=x('TR_'),PERS=x('PERS'),ST=x('STAGES'),SIDE=x('SIDE'),A2=x('ACT2'),GIM=x('GIM'),ECHO=x('ECHO'),A2J=x('A2J');
const en={};for(const f of fs.readdirSync(d+'en').filter(f=>/\.tsv$/.test(f)))for(const l of fs.readFileSync(d+'en/'+f,'utf8').split('\n')){const[a,b]=l.split('\t');if(a&&b&&!en[a])en[a]=b;const n=a.split(',')[0];if(/^c5_/.test(f)&&b&&/^[^,]+,\d,\d,\d,/.test(a)&&!en[n])en[n]=b.split(',')[0]}
// 設定メモ：主ごとの「生い立ち」など
const docs=fs.readdirSync(d+'../docs').filter(f=>/設定と絵の指示文|仲間36体/.test(f)),memo={};let team={};
const field=(b,k)=>{const m=b.match(new RegExp('^　'+k+'：(.*)$','m'));return m?m[1].trim():''};
const act3=[];
for(const f of docs){const t=fs.readFileSync(d+'../docs/'+f,'utf8');for(const s of t.split(/\n━+\n(?=[^\n]*\n━+\n)/).slice(1)){const m=s.match(/■ 主：([^（\n]+)（([^）]*)）([^\n]*)\n([\s\S]*?)(?=\n■|$)/);if(!m)continue;
 const o={q:(m[4].match(/^　(「.*)$/m)||[])[1]||'',bio:field(m[4],'生い立ち'),dig:field(m[4],'掘り下げ'),end:field(m[4],'結末')};
 if(/第三幕/.test(f)){const h=s.split('\n')[0];memo[m[1]]=o;act3.push({n:m[1],pic:'n'+(120+act3.length),bg:'bg_u'+act3.length,a:m[2],night:h.split('　')[0],h:h.split('　').slice(1),...o,lost:field(m[4],'賭けで取られたもの'),gim:(m[4].match(/^　癖「([^」]+)」：(.*)$/m)||[]).slice(1),half:field(m[4],'HP半分以下'),bd:(m[4].match(/^　盤「([^」]+)」：(.*)$/m)||[]).slice(1)})}else memo[m[1]]=o}}
// もとの童話と、三人組のつながり
const tale={},tie={};for(const f of docs){const t=fs.readFileSync(d+'../docs/'+f,'utf8');for(const m of t.matchAll(/^第.+?夜「(.+?)」　もとの童話：([^　\n]+)/gm))tale[m[1]]=tale[m[1]]||m[2].replace(/^アリス$/,'不思議の国のアリス');
 for(const m of t.matchAll(/^外伝\d+「(.+?)」　\S*?(赤ずきん|ピノキオ|人魚姫|白雪姫|シンデレラ|アリス)$/gm))tale[m[1]]=m[2].replace(/^アリス$/,'不思議の国のアリス');
 for(const p of t.split('◆ 三人組').slice(1)){const m=p.match(/^　つながり：(.*)$/m),q=[...p.matchAll(/^■ ([^（\n]+)（★/gm)].map(z=>z[1]);if(m)for(const n of q)tie[n]=[m[1],q]}}
const act1J=['第一夜','第二夜','第三夜','第四夜','第五夜','第六夜'],nights=[];
const say=a=>(a||[]).map(l=>Array.isArray(l[1])?[l[0],l[1]]:[l[0],l[1]]);
for(let i=0;i<6;i++){const s=ST[i];nights.push({k:'a'+i,g:0,j:act1J[i],n:s.n,d:s.d,bg:'bg_'+i,lv:s.lv,boss:s.boss,pool:[...new Set(s.pool)],on:say(x('OPN')[i]),bo:say(x('BOSST')[s.boss]),end:say(x('EDN')[i])})}
Object.keys(A2).forEach((k,i)=>{const s=A2[k];nights.push({k,g:i<6?1:3,j:A2J[i],n:s.n,d:s.d,bg:'bg_'+k,lv:s.lv,boss:s.boss,gs:s.gs,pool:[...new Set(s.pool)],page:s.page,on:say(s.on),bo:say(s.bo),end:say(s.end)})});
Object.keys(SIDE).forEach((k,i)=>{const s=SIDE[k];nights.push({k,g:2,j:'外伝'+(i+1),n:s.n,d:s.d,bg:'bg_'+k,lv:s.lv,boss:s.boss,pt:s.pt,pool:[...new Set(s.pool)],on:say(s.on),bo:say(s.bo),end:say(s.end)})});
const b1=ST.slice(0,6).map(s=>s.boss),b2=Object.values(A2).map(s=>s.boss),b3=Object.values(SIDE).map(s=>s.boss);
for(const n of nights)n.tale=tale[n.n];
const card=(k,p)=>{const s=SK[k];return[s.n,s.e,s.c,x(`sdesc(${JSON.stringify(k)})`),p]};
const ch=SP.map((s,i)=>({id:i,n:s.n,en:en[s.n]||'',r:s.r,e:s.e,p:s.per,d:s.d,g:b1.includes(i)?0:b2.includes(i)?i>119?5:1:b3.includes(i)?2:i<72?3:4,tr:TR_[s.tr],sk:s.s.map(q=>card(q[0],q[1])),t:[{t:NT[i].t1,l:TALK[i].slice(1)},...NT[i].s],gim:GIM[i],echo:ECHO[i],m:memo[s.n],tie:tie[s.n]&&tie[s.n][0],trio:tie[s.n]&&tie[s.n][1].map(n=>SP.findIndex(z=>z.n===n)),tale:(nights.find(q=>q.tale&&(q.boss===i||i>71&&i<108&&q.g===1&&q.pool.includes(i)))||{}).tale,
 at:nights.filter(q=>q.boss===i||(q.pt||[]).includes(i)||q.gs===i||q.pool.includes(i)).map(q=>[q.k,q.boss===i?'主':(q.pt||[]).includes(i)?'出撃':q.gs===i?'客演':'道中'])}));
const pic=fs.readFileSync(d+'b0_img.js','utf8'),V={};for(const m of pic.matchAll(/(\w+):"art\/\w+\.webp\?v=(\w+)"/g))V[m[1]]=m[2];
const sd=fs.readFileSync(d+'../docs/外伝29-34の設定と絵の指示文.txt','utf8').split(/\n外伝(?=\d\d「)/).slice(1).map(s=>{const g=r=>{const m=s.match(r);if(!m)throw Error('外伝の設定が読めない '+r+s.slice(0,20));return m.slice(1)},[n,a,w]=g(/^■ 主：([^（]+)（([^）]+)）　弱点：(.+?)（/m);return{n,a,w,h:['外伝'+s.split('\n')[0].split('　')[0],...s.split('\n')[0].split('　').slice(1)],q:g(/^■ 主：.*\n　(「.*)$/m)[0],rule:g(/^　いましめ：(.*)$/m)[0],pt:g(/^■ 出撃する三人（★5）：(.*)$/m)[0],bio:g(/^　生い立ち：(.*)$/m)[0],end:g(/^　結末：(.*)$/m)[0],line:g(/^　新しい一行：(.*)$/m)[0],gim:g(/^　癖「([^」]+)」：(.*)$/m)}});
const data={side:sd,EL:EL.map(e=>[e.n,e.c]),PERS,ch,nights,act3,V,hero:x('HEROSK').map(q=>card(q[0],q[1]))};
for(const a of act3)a.in=!!V[a.pic];
const out=fs.readFileSync(d+'book.html','utf8').replace('/*DATA*/',()=>JSON.stringify(data).replace(/</g,'\\u003c'));
fs.writeFileSync(d+'../book/index.html',out);
const miss=ch.filter(c=>c.g<3&&!c.m).map(c=>c.n);console.log('キャラ',ch.length,'夜',nights.length,'第三幕',act3.length,'外伝29〜34',sd.length,'英名なし',ch.filter(c=>!c.en).length,'メモなしの主',miss.join('・'),Math.round(out.length/1024)+'KB');
