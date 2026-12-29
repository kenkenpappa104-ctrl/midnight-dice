// ユメモン版を作る：node map/yume/src/build.js → map/yume/index.html
// マップ版（map/index.html）を先に作り、その中身に、言葉・絵・進化・見た目を重ねる。マップ版の仕組みを直すと、作り直したときに取りこまれる
const fs=require('fs'),path=require('path'),crypto=require('crypto'),vm=require('vm'),D=__dirname,rd=f=>fs.readFileSync(path.join(D,f),'utf8'),die=t=>{console.error('作れません：'+t);process.exit(1)};
require('child_process').execFileSync('node',[path.join(D,'../../src/build.js')],{stdio:'inherit'});
let h=fs.readFileSync(path.join(D,'../../index.html'),'utf8');const cut=h.lastIndexOf('<script>\n'),end=h.lastIndexOf('</script>');let body=h.slice(cut+9,end),head=h.slice(0,cut);
// 1. ちょうど1回だけ出る所の差し替え（[もと, あと]。もとが見つからないと止まる）
const {P,V}=require('./y_text.js');for(const[a,b,n=1]of P){const c=body.split(a).length-1;if(c!==n)die(`「${a.slice(0,60)}」が ${c} 回（${n}回のはず）`);body=body.split(a).join(b)}
// 2. 言葉の置きかえ（上から順に、ぜんぶ）
for(const[a,b]of V)body=body.split(a).join(b);
// 3. 名まえと姿は、docs/ の一覧と進化の表から読む
const doc=f=>fs.readFileSync(path.join(D,'../../docs',f),'utf8'),NM={},EV={};
for(const m of doc('ユメモン一覧（第一幕66体）.txt').matchAll(/^　(?:主 )? ?(\d+)　(\S+?)　+(.*)$/gm)){let d=m[3].split('　').filter(Boolean);NM[+m[1]]=[m[2].replace(/（.*/,''),d.at(-1).replace(/（(前の案|案内役|[^）]{2,6})[^）]*）$/,'').trim()]}
for(const m of doc('ユメモンの進化（第一幕66体）.txt').matchAll(/^　(?:主 )? ?(\d+)　(\S+) → (\S+?)（(.*?)） → (\S+?)（(.*)）$/gm))EV[+m[1]]=[m[2],m[3],m[5],m[4],m[6]];
if(Object.keys(NM).length!==66||Object.keys(EV).length!==66)die('一覧の数 '+Object.keys(NM).length+' '+Object.keys(EV).length);
const BOOT='/* ===== 起動 ===== */';if(body.split(BOOT).length!==2)die('起動の印');
body=body.replace(BOOT,()=>`const YNM=${JSON.stringify(NM)},YEV=${JSON.stringify(EV)};\n`+rd('y_data.js')+rd('y_plus.js')+BOOT);
// 4. 絵：art/ にあるものだけを並べる。顔の切り出し範囲は y_text.js の BUST
const A=path.join(D,'../art/'),{BUST}=require('./y_text.js'),pics=fs.readdirSync(A).filter(f=>f.endsWith('.webp')).sort();
const i0=head.indexOf('const PIC={'),i1=head.indexOf('\n/* ===== 絵の読み込み');if(i0<0||i1<0)die('絵の一覧の場所');
head=head.slice(0,i0)+'const PIC={'+pics.map(f=>`${f.slice(0,-5)}:"art/${f}?v=${crypto.createHash('sha256').update(fs.readFileSync(A+f)).digest('hex').slice(0,8)}"`).join(',\n')+'};\nconst BUST='+JSON.stringify(BUST)+';\n'+head.slice(i1);
// 5. 見た目
const rep=(a,b)=>{if(head.split(a).length!==2)die('頭の '+a.slice(0,50));head=head.replace(a,()=>b)};
rep('</style>\n<style id=land',rd('yume.css')+'</style>\n<style id=land');{const i=head.indexOf('</style>',head.indexOf('<style id=land'));head=head.slice(0,i)+rd('yume_land.css')+head.slice(i)}rep('<title>真夜中ダイス　朝までの地図</title>','<title>ユメモン　まどろみ島のちず</title>');rep('../icons/favicon-32.png','art/icon.png');
head=head.replace(/family=Rakkas&family=Kaisei\+Tokumin:wght@800&family=Zen\+Kaku\+Gothic\+New:wght@700;900/g,'family=Zen+Maru+Gothic:wght@700;900').replace(/夜を準備しています/,'夢を準備しています').replace(/<meta name="description"[^>]*>/,'<meta name="description" content="夢の島を歩いて、かわいいモンスター「ユメモン」と出会い、育てるすごろくRPG。">').replace('<meta name="theme-color" content="#0d0b10">','<meta name="theme-color" content="#2a2f63">');
rep('<meta name="theme-color" content="#2a2f63">','<meta name="theme-color" content="#2a2f63">\n<link rel="manifest" href="manifest.webmanifest">\n<link rel="apple-touch-icon" href="art/icon.png">\n<meta name="apple-mobile-web-app-capable" content="yes">\n<meta name="apple-mobile-web-app-title" content="ユメモン">');
try{new vm.Script(body)}catch(e){die('文法 '+e.stack.slice(0,500))}
fs.writeFileSync(path.join(D,'../index.html'),head+'<script>\n'+body+'</script></body></html>\n');{const L=pics.map(f=>`art/${f}?v=${crypto.createHash('sha256').update(fs.readFileSync(A+f)).digest('hex').slice(0,8)}`),V=crypto.createHash('sha256').update(head+body).digest('hex').slice(0,12);fs.writeFileSync(path.join(D,'../sw.js'),rd('sw_t.js').replace('__V__',V).replace('__A__',()=>JSON.stringify(L)));
fs.writeFileSync(path.join(D,'../manifest.webmanifest'),JSON.stringify({name:'ユメモン　まどろみ島のちず',short_name:'ユメモン',lang:'ja',start_url:'./',scope:'./',display:'standalone',background_color:'#232a5c',theme_color:'#2a2f63',icons:[{src:'art/icon.png',sizes:'192x192',type:'image/png'},{src:'art/icon-512.png',sizes:'512x512',type:'image/png'}]}))}
console.log('map/yume/index.html',Math.round((head.length+body.length)/1024)+'K文字・絵',pics.length);
