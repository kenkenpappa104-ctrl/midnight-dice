// 英語版の仕組み。日本語のソースから文を取り出し、対訳表 en/*.tsv（日本語<TAB>英語）と突き合わせる
//   node tr.js list  … 訳のない文を en/todo_*.txt に番号つきで書き出す
//   node tr.js merge … en/done_*.txt（番号<TAB>英語）を対訳表に取りこむ
//   node tr.js build … 連結したソース（標準入力の1行目がファイル名）から差し替え表 en/patch.json を作る
// 文の中の ⟦0⟧ は元の式の場所。英語では順番を入れかえてよい
const fs=require('fs'),path=require('path');
const acorn=(()=>{for(const p of['acorn','/opt/node-tools/node_modules/acorn'])try{return require(p)}catch(e){}throw Error('npm i acorn が必要です')})();
const FILES='b_art c2_story c3_talk c4_act2 c5_book c6_alt c7_last c8_act3 c9_first c_data d_hub e_board f2_first f_battle g_pwa'.split(' ');
const JA=/[\u3005\u3040-\u30ff\u3400-\u9fff\uff01-\uff5e「」『』、。・…ー]/,JW=/[\u3005\u3040-\u309f\u30a1-\u30fa\u3400-\u9fff]/;
// ソースを式ごとにたどり、文字の並びを集める
function lits(src,has=k=>JW.test(k)){const ast=acorn.parse(src,{ecmaVersion:'latest',sourceType:'script'}),out=[],rx=[];
 const walk=n=>{if(!n||typeof n!=='object')return;if(Array.isArray(n))return n.forEach(walk);if(!n.type)return;
  if(n.type==='Literal'){if(n.regex){if(JW.test(n.raw))rx.push(n)}else if(typeof n.value==='string'&&has(n.raw.slice(1,-1)))out.push({s:n.start,e:n.end,q:n.raw[0],ex:[],key:n.raw.slice(1,-1)});return}
  if(n.type==='TemplateLiteral'){let k='';n.quasis.forEach((q,i)=>{k+=src.slice(q.start,q.end)+(i<n.expressions.length?`⟦${i}⟧`:'')});
   if(has(k)){const t={s:n.start,e:n.end,q:'`',ex:n.expressions.map(x=>[x.start,x.end]),key:k,sub:[]};out.push(t);const keep=out.length;n.expressions.forEach(walk);t.sub=out.splice(keep)}else n.expressions.forEach(walk);return}
  for(const k in n)if(k!=='type'&&k!=='start'&&k!=='end')walk(n[k])};
 walk(ast);return{out,rx}}
// 文を区切る：改行と、<b>・<br> 以外のタグ
const cut=k=>k.split(/(\n|<(?!\/?b>|br>)\/?[a-z][^>]*>)/).filter(x=>x!=='');
// 前後の、文ではない部分をよける（⟦n⟧ だけは文に含める）
const units=k=>cut(k);
const table=()=>{const T=new Map();for(const f of fs.readdirSync('en').filter(f=>f.endsWith('.tsv')).sort())for(const l of fs.readFileSync('en/'+f,'utf8').split('\n')){const i=l.indexOf('\t');if(i>0)T.set(l.slice(0,i),l.slice(i+1))}return T};
// 引用符の形をそろえる。元が「」で囲まれていれば “ ” で囲む
const pretty=(ja,en)=>{if(/^「/.test(ja)&&/」$/.test(ja)&&!/^“/.test(en))return'“'+pretty('',en).replace(/“/g,'‘').replace(/”/g,'’')+'”';
 return en.split(/(<[^>]*>|⟦\d+⟧|\\.)/).map((x,i)=>i%2?x:x.replace(/(^|[\s(“‘—])'(?=\S)/g,'$1‘').replace(/'/g,'’').replace(/(^|[\s(‘—])"(?=\S)/g,'$1“').replace(/"/g,'”').replace(/\.\.\./g,'…')).join('')};
module.exports={lits,units,table,pretty,JA,JW,FILES};
if(require.main===module){const cmd=process.argv[2];
 const each=(t,f)=>{f(t);(t.sub||[]).forEach(x=>each(x,f))};
 if(cmd==='list'){const T=table(),seen=new Set();for(const f of FILES){const{out,rx}=lits(fs.readFileSync(f+'.js','utf8')),L=[];for(const t of out)each(t,t=>units(t.key).forEach(u=>{if(JW.test(u)&&!T.has(u)&&!seen.has(u)){seen.add(u);L.push(u)}}));
   fs.writeFileSync(`en/todo_${f}.txt`,L.map((u,i)=>i+1+'\t'+u).join('\n')+(L.length?'\n':''));console.log(f,L.length,rx.length?'正規表現 '+rx.map(r=>r.raw).join(' '):'')}}
 if(cmd==='merge'){let bad=0;for(const f of FILES){const d=fs.readdirSync('en').filter(x=>x.startsWith('done_'+f)).sort();if(!d.length)continue;const L=new Map(fs.readFileSync(`en/todo_${f}.txt`,'utf8').split('\n').filter(Boolean).map(l=>{const i=l.indexOf('\t');return[l.slice(0,i),l.slice(i+1)]}));const D=new Map();
   for(const x of d)for(const l of fs.readFileSync('en/'+x,'utf8').split('\n')){if(!l.trim())continue;const m=l.match(/^(\d+)(?:[\t ](.*))?$/);if(!m){console.log('形が違う',x,l.slice(0,60));bad++;continue}D.set(m[1],m[2]||'')}
   const R=[];for(const[n,ja]of L){if(!D.has(n)){console.log('訳がない',f,n,ja.slice(0,40));bad++;continue}const en=D.get(n),a=(ja.match(/⟦\d+⟧/g)||[]).sort().join(),b=(en.match(/⟦\d+⟧/g)||[]).sort().join();if(a!==b){console.log('式の数が違う',f,n,ja.slice(0,60),'→',en.slice(0,60));bad++}R.push(ja+'\t'+en)}
   if(!bad){const p=`en/${f}.tsv`,M=new Map((fs.existsSync(p)?fs.readFileSync(p,'utf8').split('\n').filter(Boolean):[]).concat(R).map(l=>{const i=l.indexOf('\t');return[l.slice(0,i),l.slice(i+1)]}));fs.writeFileSync(p,[...M].map(e=>e.join('\t')).join('\n')+'\n')}}console.log(bad?'直すところ '+bad:'取りこみ完了')}
 if(cmd==='build'){const src=fs.readFileSync(0,'utf8'),T=table(),miss=new Set(),{out,rx}=lits(src,k=>JW.test(k)||T.has(k));
  const re=(a,b,subs)=>{let r='',p=a;for(const t of subs){if(t.s<a||t.e>b)continue;r+=src.slice(p,t.s)+gen(t);p=t.e}return r+src.slice(p,b)};
  const gen=t=>{const s=(!JW.test(t.key)&&T.has(t.key)?[t.key]:units(t.key)).map(u=>{if(!JW.test(u)&&!T.has(u))return u;if(!T.has(u)){miss.add(u);return u}const e=pretty(u,T.get(u));return t.q==='`'?e:e.replace(new RegExp('(?<!\\\\)'+t.q,'g'),'\\'+t.q)}).join('');
   if(t.q!=='`')return t.q+s+t.q;return'`'+s.replace(/⟦(\d+)⟧/g,(_,i)=>'${'+re(t.ex[i][0],t.ex[i][1],t.sub)+'}')+'`'};
  const P=[...out.map(t=>[t.s,t.e,gen(t)]),...rx.map(r=>{const k=T.get(r.raw);if(!k)miss.add(r.raw);return[r.start,r.end,k||r.raw]})].filter(([s,e,x])=>src.slice(s,e)!==x).sort((a,b)=>a[0]-b[0]);
  // 確認：差し替えたソースが文法として正しいか
  let o='',p=0;for(const[s,e,x]of P){o+=src.slice(p,s)+x;p=e}o+=src.slice(p);acorn.parse(o,{ecmaVersion:'latest'});{const L=lits(o,k=>/[\u3000-\u30ff\u3400-\u9fff\uff01-\uff5e]/.test(k)),q=new Set();const g=t=>{q.add(t.key.length>90?(t.key.match(/.{0,20}[\u3000-\u30ff\u3400-\u9fff\uff01-\uff5e].{0,20}/g)||[]).join(' | '):t.key);(t.sub||[]).forEach(g)};L.out.forEach(g);L.rx.forEach(r=>q.add(r.raw));fs.writeFileSync('en/rest.txt',[...q].join('\n'))}
  // 位置は前との差、長さ、文
  let q=0;fs.writeFileSync('en/patch.json',JSON.stringify(P.map(([s,e,x])=>{const r=[s-q,e-s,x];q=e;return r})).replace(/<\/(script)/gi,'<\\/$1').replace(/<!--/g,'<\\!--'));
  if(miss.size){fs.writeFileSync('en/miss.txt',[...miss].join('\n'));console.log('訳のない文',miss.size)}else console.log('英訳',P.length,'か所')}
}
