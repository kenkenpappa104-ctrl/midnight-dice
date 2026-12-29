/* ===== 技：4レベルごとに1つ覚え、6枚までを札入れに入れる =====
   はじめの3つ＋Lv4,8,…,60 で15、あわせて18。番号 n は覚える順（0〜2ははじめから、n>2 は Lv(n-2)*4）。
   S.own[id].dk=[札入れに入れた番号]。まだ入れ替えていなければ無く、おすすめ（skA）になる。番号は保存に使うので、順番を変えない */
const DKX=6,DKN=3,skLv=n=>n<3?1:(n-2)*4;
Object.assign(SK,{
La0:{n:'追い火',e:0,c:1,p:8,t:'one',ug:8},La1:{n:'薄氷の刃',e:1,c:1,p:6,t:'one',bl:6},La2:{n:'早鳴り',e:2,c:1,p:3,h:3,t:'one'},La3:{n:'追い風',e:3,c:1,p:7,t:'one',dr:1},La4:{n:'夜の爪',e:4,c:1,p:7,t:'one',ls:.5},
Lb0:{n:'焼け野原',e:0,c:2,p:9,t:'all',ug:12},Lb1:{n:'氷壁返し',e:1,c:2,p:14,t:'one',bl:10},Lb2:{n:'二重落雷',e:2,c:2,p:10,h:2,t:'one'},Lb3:{n:'かまいたち',e:3,c:2,p:6,h:4,t:'rnd'},Lb4:{n:'毒の霧',e:4,c:2,p:7,t:'all',po:4},
Lc0:{n:'火の雨',e:0,c:3,p:7,h:5,t:'rnd',ug:10},Lc1:{n:'白い大波',e:1,c:3,p:18,t:'all',hl:8},Lc2:{n:'雷の檻',e:2,c:3,p:18,t:'all',wk:2},Lc3:{n:'天つ風',e:3,c:3,p:18,t:'all',eg:1},Lc4:{n:'夜の底',e:4,c:3,p:27,t:'one',wk:2},
Ld0:{n:'消えない残り火',e:0,c:1,p:5,t:'one',po:5},Ld1:{n:'雪どけ水',e:6,c:1,t:'self',hl:6,bl:5},Ld2:{n:'雷の備え',e:6,c:1,t:'self',eg:1,dr:1},Ld3:{n:'風の便り',e:6,c:1,t:'self',dr:2,bl:5},Ld4:{n:'影しばり',e:6,c:1,t:'foes',wk:2,bl:6},
Le0:{n:'真髄・大火',e:0,c:3,p:40,t:'one'},Le1:{n:'真髄・氷河',e:1,c:3,p:21,t:'all',bl:14},Le2:{n:'真髄・万雷',e:2,c:3,t:'all',dp:6},Le3:{n:'真髄・大嵐',e:3,c:3,p:8,h:5,t:'rnd',dr:1},Le4:{n:'真髄・常夜',e:4,c:3,p:28,t:'one',ls:.5,po:8}});
// 属性のない技。守りと助け／攻めと工夫から、代わる代わる、まだ持っていないものを覚える
const LNA=['g1','h1','a3','cl','g2','a0','h2','wk','a1','gg'],LNB=['p2','d1','wl','b1','xk','bs','p1','rr','a2','ds','gb','en','a4'];
const LTB={};
const learn=id=>{if(LTB[id])return LTB[id];const s=SP[id],e=s.e,x=weakOf(weakOf(e)),L=s.s.map(k=>k.slice(0,2)),has=k=>L.some(q=>q[0]===k),A=[...LNA.slice(id*3%10),...LNA.slice(0,id*3%10)],B_=[...LNB.slice(id*5%13),...LNB.slice(0,id*5%13)];
 // 数字は、いちばん少ないものを選び、共鳴の目がかたよらないようにする
 const pip=()=>{const c=[1,2,3,4,5,6].map(i=>[L.filter(q=>q[1]===i).length,(i*5+id*7+L.length*3)%7,i]).sort((a,b)=>a[0]-b[0]||a[1]-b[1]);return c[0][2]},add=(...c)=>{const k=c.flat().find(k=>!has(k));L.push([k,pip()])};
 add(A);                                          // Lv12
L.push([has('z'+e)?'Lb'+(e+1)%5:'z'+e,1+id%6]);                       // Lv16 極意
 add('q'+e,'k'+e,'fitwc'[e]+'1',B_);              // Lv20 その属性の小技
 add(B_);add('La'+e);add(A);add('Lb'+e);          // Lv24 28 32 36
 add('Lc'+e);                                     // Lv40 大技
 add('fitwc'[x]+'3','fitwc'[x]+'2');              // Lv44 苦手な相手の弱点を突く、別の属性
 add(B_);add('Ld'+e);add(A);                      // Lv48 52 56
 add('Le'+e);                                     // Lv60 真髄
 return LTB[id]=L.map((k,n)=>[k[0],k[1],n])};
const skN=lv=>Math.min(18,3+Math.floor(lv/4)),skK=(id,o)=>learn(id).slice(0,skN(o.lv));
// おすすめ：6枚までは覚えた順。極意を覚えたら、Lv12の技と入れかえる
const skA=lv=>{const n=skN(lv);return n>6?[0,1,2,3,4,6]:Array.from({length:Math.min(6,n)},(_,i)=>i)};
skills=(id,o=OW(id)||N(1))=>{const K=skK(id,o);let d=skA(o.lv);if(o.dk){d=o.dk.filter(n=>K[n]);for(const k of K)if(d.length<Math.min(o.dk.length,K.length)&&!d.includes(k[2]))d.push(k[2])}return d.sort((a,b)=>a-b).map(n=>K[n])};
const fixDk=o=>{if(!o||!o.dk)return;const d=Array.isArray(o.dk)?[...new Set(o.dk)].filter(n=>Number.isInteger(n)&&n>=0&&n<skN(o.lv)):[];if(d.length<DKN||d.length>DKX)delete o.dk;else o.dk=d};
addXP=(id,x)=>{const o=S.own[id],a=o.lv;o.xp+=x;while(o.lv<CAP&&o.xp>=need(o.lv)){o.xp-=need(o.lv);o.lv++}if(o.lv>=CAP)o.xp=0;const nw=learn(id).slice(skN(a),skN(o.lv));if(o.dk)for(const k of nw)if(o.dk.length<DKX)o.dk.push(k[2]);return{id,a,b:o.lv,nw:nw.map(k=>SK[k[0]].n).join('」「')}};
/* 札入れの画面 */
const skCard=(id,k,on,a,off)=>`<button class="gc skc ${on?'in':''} ${off?'off':''}" data-a="${a}" data-v="${id}:${k[2]}">${cardH({s:k[0],pip:k[1],o:id,m:pow(id)})}${off?`<span class="skl">Lv${skLv(k[2])}</span>`:''}</button>`;
const skSec=id=>{const o=S.own[id],L=skills(id),n=skK(id,o).length,nx=learn(id)[n];return `<div class="sec">札入れ ${L.length}/${DKX}</div><div class="cards">${L.map(k=>skCard(id,k,0,'skv')).join('')}</div><button class="btn r" data-a="skl" data-v="${id}" style="margin-top:10px">札を入れ替える<small>覚えた技 ${n}/18${nx?`・つぎはLv${skLv(n)}で「${SK[nx[0]].n}」`:''}</small></button>`};
const skInfo=v=>{const[id,n]=v.split(':').map(Number),k=learn(id)[n];return cinfo({s:k[0],pip:k[1],o:id,m:pow(id)})};ACT.skv=skInfo;
ACT.skb=v=>{ACT.noct(v);const s=$('.skc');if(s)s.scrollIntoView({block:'center'})};
ACT.skl=v=>{const id=+v,o=S.own[id];if(!o)return;const L=skills(id),d=L.map(k=>k[2]),n=skK(id,o).length,al=learn(id);
 draw(`${bg('dim')}<div class="top"><button class="back" data-a="skb" data-v="${id}">もどる</button><div class="coin"><span>${L.length}/${DKX}枚</span></div></div><div class="head">${rs('札入れ')}</div><div class="body"><div class="skh">${art(id,'',1)}<p><b>${disp(id)}</b> Lv${o.lv}<br>覚えた技から<b>${DKX}枚まで</b>選ぶ。いつでも入れ替えられる。<br>技は<b>4レベルごと</b>に1つ覚える。長押しで説明。</p></div><div class="two"><button class="btn k" data-a="ska" data-v="${id}" ${o.dk?'':'disabled'}>おすすめにもどす</button></div><div class="sec">覚えた技 ${n}/18</div><div class="cards skg">${al.slice(0,n).map(k=>skCard(id,k,d.includes(k[2]),'skt')).join('')}</div>${n<18?`<div class="sec">これから覚える技</div><div class="cards skg">${al.slice(n).map(k=>skCard(id,k,0,'skv',1)).join('')}</div>`:''}</div>`)};
const skSet=(id,d)=>{const o=S.own[id];if(d)o.dk=d;else delete o.dk;fixRun();const t=$('.body').scrollTop;ACT.skl(id);$('.body').scrollTop=t;sfx('get')};
ACT.ska=v=>{skSet(+v,null);toast('おすすめの札にした')};
ACT.skt=async v=>{const[id,n]=v.split(':').map(Number),L=skills(id),d=L.map(k=>k[2]);if(d.includes(n)){if(d.length<=DKN)return toast(`札は、${DKN}枚より減らせない`);return skSet(id,d.filter(i=>i!==n))}
 if(d.length<DKX)return skSet(id,[...d,n]);
 const k=learn(id)[n],i=await ask(`<div class="mt">${rs('どれと替える？')}</div><div class="pane" style="padding:10px 18px"><b>${SK[k[0]].n}</b>（コスト${SK[k[0]].c}・数字${k[1]}）を入れる<br><span style="font-size:14px">${sdesc(k[0],pow(id))}</span></div><div class="cards skg">${L.map((q,i)=>`<button class="gc" data-a="ans" data-v="${i}">${cardH({s:q[0],pip:q[1],o:id,m:pow(id)})}</button>`).join('')}</div>`,[...L.map(()=>null),{t:'やめる',c:'k'}],'sko');
 if(i<L.length){d[i]=n;skSet(id,d);toast(`「${SK[k[0]].n}」を札入れに入れた`)}};
// 長押しで説明（押したあとの入れ替えは起こさない）
document.addEventListener('pointerdown',e=>{const c=e.target.closest('.skc');if(!c||locked||modal.classList.contains('on'))return;lpT=1;lpOff();lpH=setTimeout(()=>{if(!c.isConnected){lpT=0;return}lpT=2;buzz(20);skInfo(c.dataset.v)},430)});
