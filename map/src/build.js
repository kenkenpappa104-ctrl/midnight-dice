// マップ版を作る：node map/src/build.js → map/index.html
// 元のゲーム（../../game）のソースを読むだけで、決めた所を差し替え、地図の部分（m_*.js）を足す。
// 差し替える元の文が見つからないときは止まる（元のゲームが変わった合図。P の表を直す）
const fs=require('fs'),path=require('path'),crypto=require('crypto'),vm=require('vm');
const G=path.join(__dirname,'../../game/'),ART=path.join(__dirname,'../../art/'),rd=f=>fs.readFileSync(G+f,'utf8'),my=f=>fs.readFileSync(path.join(__dirname,f),'utf8');
const die=t=>{console.error('作れません：'+t);process.exit(1)};
// [ファイル, 元の文, 新しい文]。元の文は、そのファイルにちょうど1回だけ出ること
const P=[
['c_data.js',"const KEY='midnight-dice-v1'","const KEY='midnight-dice-map-v1'"],   // セーブは必ず別にする
['c_data.js',"const fresh=","let fresh="],['c_data.js',"const norm=","let norm="],
['c_data.js',"'MD1.'+btoa","'MDM1.'+btoa"],['c_data.js',"/^MD1\\./","/^MDM1\\./"],
['c_data.js',"return o&&r&&r.cap?","return o&&r&&r.fix?{...o,lv:r.fix}:o&&r&&r.cap?"],   // 外伝：Lvを固定
['c_data.js',"const skills=","let skills="],['c_data.js',"const addXP=","let addXP="],
['c_data.js',"a.push({k:id+':'+i,o:id","a.push({k:id+':'+(s[2]??i),o:id"],
['e_board.js',"mode='board';capOut();","mode='board';capOut();fixRun();"],
['d_hub.js',"<div class=\"sec\">カード</div><div class=\"cards\">${skills(id).map((k,i)=>`<button class=\"gc\" data-a=\"cinfo\" data-v=\"${id}:${i}\">${cardH({s:k[0],pip:k[1],o:id,m:pow(id)})}</button>`).join('')}${o.lv<15?`<div class=\"gc off\" style=\"display:grid;place-items:center;text-align:center;font-size:13px\">Lv${o.lv<4?4:o.lv<8?8:15}で<br>新カード</div>`:''}</div>","${skSec(id)}"],
['d_hub.js',"`Lv${o.lv}！ 新カード「${u.nw}」`","`Lv${o.lv}！ 新しい技「${u.nw}」を覚えた`"],
['c_data.js',"新カード「${u.nw}」","新しい技「${u.nw}」"],
['c_data.js',"(1+.08*(SP[id].r-1))*(o.lv>=8","(1+.08*(SP[id].r+(o.up||0)-1))*(o.lv>=8"],          // 昇格の★を、威力とHPに入れる
['c_data.js',"OW(i).lv*3+SP[i].r*2,0)","OW(i).lv*3+(SP[i].r+(OW(i).up||0))*2,0)"],
['d_hub.js',"<br>${stars(SP[id].r)}${o&&o.plus","<br>${stars(rkO(id))}${o&&o.plus"],
['d_hub.js',"S.so===1?SP[b].r-SP[a].r:","S.so===1?rkO(b)-rkO(a):"],
['d_hub.js',"${elB(s.e)}${stars(s.r)}<span class=\"n\"","${elB(s.e)}${stars(rkO(id))}<span class=\"n\""],
['d_hub.js',"<div class=\"sec\">夜話 ","${proSec(id)}<div class=\"sec\">夜話 "],
['d_hub.js',"const fuseRes=","let fuseRes="],['d_hub.js',"const recipes=","let recipes="],['d_hub.js',"const drawFuse=","let drawFuse="],
['d_hub.js',"深い夜の強敵にまれに混じる","まれに、旅人として地図を歩いている"],
['f_battle.js',"async function clear(){if(S.run.pt)","async function clear(){if(S.run.mp===2)return sdClear();if(S.run.pt)"],
['c2_story.js',",'盤の底に眠る<b>終わらない夜</b>への道も開いた。腕を磨くなら、そちらもどうぞ。'",""],   // 終わらない夜は、あとで入れる
['d_hub.js',"const tip=","let tip="],['d_hub.js',"const help=","let help="],
['d_hub.js',"まだいません。盤で勧誘するか、召喚しよう。","まだいません。地図を歩くノクトに、声をかけてみよう。"],
['d_hub.js',"if(q)a.push(`合体：<b>${disp(q.a)}＋${disp(q.b)}</b>で作れる`);if(SP[id].r<5&&nbOK(id))a.push(`召喚：★${SP[id].r}から出る`);","const wk=S.mp.w.find(w=>w.id===id);if(q)a.push(`合体：<b>${disp(q.a)}＋${disp(q.b)}</b>で呼べる`);if(wk)a.unshift(`<b>いま、「${MR[ND[wk.at].r].n}」を歩いている</b>`);"],
['d_hub.js',"{t:EN?'\\u65e5\\u672c\\u8a9e':'English',s:'言語を切り替える',c:'k wd'},",""],
['d_hub.js',"if(i===8+ins+pc)return ACT.lang();if(S.a2>11&&i===9+ins+pc)","if(S.a2>11&&i===8+ins+pc)"],
['e_board.js',"const rele=","let rele="],
['e_board.js','data-a="leave">アジト</button>','data-a="leave">地図</button>'],
['e_board.js',"${rs('アジト')}</div><div class=\"pane\">いまの盤はそのまま残ります。仲間の入れ替えや特訓をして、続きから戻れます。","${rs('地図')}</div><div class=\"pane\">いまの盤はそのまま残ります。仲間の入れ替えや特訓をして、続きから戻れます。地図で賽を振ると、この盤は消えます。"],
['e_board.js',"アジトに戻る","地図に戻る"],
['e_board.js',"async function lose(){","async function lose(){if(S.run.mp)return mLose();"],
['e_board.js',"特訓か合体で力をつけたまえ","特訓か、地図での戦いで力をつけたまえ"],
['e_board.js',"{t:'アジトで立て直す',c:'r'}","{t:'宿へ戻る',s:'地図で立て直す',c:'r'}"],
['e_board.js',"else await wipe(hub);return false}\nconst ns_l","else{toInn();await wipe(hub)}return false}\nconst ns_l"],
['f_battle.js',"await wipe(board);busy=true;f(true);return true}","await wipe(r.mp?mBack:board);busy=true;f(true);return true}"],
['f_battle.js',"S.run=null;mode='hub';save();if(sd){","S.run=null;mode='hub';S.mp.hf=1;save();if(sd){"],
['f_battle.js',"アジトに戻りました。記録は残っています。盤の途中なら「出撃」から続けられます。","地図に戻りました。記録は残っています。盤の途中なら、地図から続けられます。"],
];
const JS='b_art.js c2_story.js c3_talk.js c4_act2.js c5_book.js c6_alt.js c7_last.js c8_act3.js c9_first.js c_data.js d_hub.js e_board.js f2_first.js f_battle.js'.split(' '),src={};
JS.forEach(f=>src[f]=rd(f));
for(const[f,a,b,opt]of P){const n=src[f].split(a).length-1;if(opt&&!n)continue;if(n!==1)die(`${f} に「${a.slice(0,50)}」が ${n} 回`);src[f]=src[f].replace(a,()=>b)}
// 地図の部分は、起動のすぐ前に入れる
const BOOT='/* ===== 起動 ===== */';if(src['f_battle.js'].split(BOOT).length!==2)die('起動の印がない');
const map="const PWA={can:()=>false,ask(){}};\n"+my('m_data.js')+my('m_side.js')+my('m_skill.js')+my('m_grow.js')+my('m_list.js')+my('m_map.js');
src['f_battle.js']=src['f_battle.js'].replace(BOOT,()=>map+BOOT);
const body=JS.map(f=>src[f]).join('');
// 絵は、元のゲームの art/ をそのまま使う（版の番号も同じ形なので、控えも共通になる）
const bust=(rd('mkimg.py').match(/const BUST=\{.*?\};/)||die('BUST がない'))[0];
const pic=fs.readdirSync(ART).filter(f=>f.endsWith('.webp')).sort().map(f=>`${f.slice(0,-5)}:"../art/${f}?v=${crypto.createHash('sha256').update(fs.readFileSync(ART+f)).digest('hex').slice(0,8)}"`).join(',\n');
const head0="'use strict';\nconst PIC={"+pic+"};\n"+bust+"\n"+rd('b1_pic.js');
let h=rd('a_head.html');const rep=(a,b)=>{if(h.split(a).length!==2)die('a_head.html の '+a.slice(0,40));h=h.replace(a,()=>b)};
rep('/*SKIN*/',rd('skin.css')+my('map.css')+'</style>\n<style id=land media="not all">\n'+rd('land.css')+my('map_land.css'));
rep('<title>真夜中ダイス</title>','<title>真夜中ダイス　朝までの地図</title>\n<link rel="icon" type="image/png" href="../icons/favicon-32.png">');
h=h.replace(/<meta name="claude:search"[^>]*>\n/,'<meta name="description" content="地図を歩いて、夜の住人「ノクト」と出会い、育てるすごろくRPG。「真夜中ダイス」の別バージョン。">\n');
for(const s of[head0,body])try{new vm.Script(s)}catch(e){die('文法 '+e.stack.slice(0,600))}
if(/<\/script/i.test(body))die('</script が入っている');
fs.writeFileSync(path.join(__dirname,'../index.html'),h+head0+'</script>\n<script>\n'+body+'</script></body></html>\n');
console.log('map/index.html',Math.round((h.length+head0.length+body.length)/1024)+'K文字');
