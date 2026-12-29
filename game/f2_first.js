/* ===== 外伝29〜34の主「初版のいましめ」（番号126〜131）の戦い =====
   三つの章：外伝の決戦だけ。一章と二章は、出撃した仲間の癖を借りる（G.cp=いまの章 G.bh=借りた癖の番号 G.oc=持ち主の札を使った枚数 G.rl=このターンは解けた G.rq=前のターンに解けた）。
   借りた癖は弱点では解けず、持ち主の札2枚か奥義で解ける。三章（HP40%以下）は、主だけの癖が重くなる（G.ph=1）。
   終わらない夜と底なしの回廊では、主だけの癖で戦う（HP半分以下で重くなる） */
const CHB={126:[66,108],127:[67,109],128:[68,116],129:[69,111],130:[70,112],131:[71,119]};
const fst=e=>!!e&&e.k===2&&!!CHB[e.id],chOn=e=>fst(e)&&!!SIDE[S.run.st];
// いま効いている、借りた癖
const bhA=(G,n)=>!CW&&!G.rl&&G.bh===n;
let CW=0,RL=0; // CW=弱点から呼ばれている（借りた癖は解けない） RL=借りた癖だけを解いている（いましめには効かない）
const wI=G=>duo()?!!G.wq:!!B.wq,chN=['','一の章','二の章','三の章'];
const chap_=async()=>{for(const G of gims()){if(!chOn(G))continue;const t=G.hp<=G.max*.4?3:G.hp<=G.max*.7?2:1;if(!G.cp){G.cp=1;G.bh=CHB[G.id][0];continue}if(t<=G.cp)continue;
 G.cp++;G.bh=CHB[G.id][G.cp-1]||0;for(const x of['ft','wo','wl','wv','fk','ns','bc','pg','pq','tor','wp','vo','wg','bo','nd','h0'])delete G[x];B.sm=B.cf=B.md=B.ash=0;B.am=[];B.h=B.h.filter(k=>!k.tmp);G.el=SP[G.id].e;
 if(G.cp>2){G.ph=1;G.a*=1.12}await cutin(G.id,chN[G.cp]);const id=G.bh||G.id;toast(G.bh?`${chN[G.cp]}：<b>${GIM[id][0]}</b>（${SP[id].n}の癖）<br><span style="font-size:13px">${CHT[id]}<br>${SP[id].n}の札を2枚使うと、そのターンは解ける</span>`:`いましめ「<b>${GIM[id][0]}</b>」が重くなった<br><span style="font-size:13px">${GIM[id][2]}</span>`)}};
const rel_=G=>{if(!G.bh||G.rl)return;RL=1;cut2();if(G.bh===112&&G.wg>0)wing_(G,6);RL=0;G.rl=1;num(ix(G),`${GIM[G.bh][0]}が解けた！`,'tx');sfx('win');flash()},rlAll=()=>gims().forEach(G=>chOn(G)&&rel_(G));
// 1 まっすぐ歩け：B.fd=このターンに逆らった G.fD=つぎの攻撃が2倍
const lst=()=>(B.lx||[])[(B.lx||[]).length-1]||0,offR=k=>{const G=gB(126),l=lst();return!!G&&l>0&&!SK[k.s].wl&&(G.ph?k.pip<=l:k.pip<l)};
// 2 いい子の約束：G.fP=ならんだ三つ G.fC=えらんだ約束 G.fB=金の枝 G.fN→B.fg=守ったごほうび
const PRM=[['札を4枚使う',()=>B.uc>=4,1],['守りと回復の札を使わない',()=>!B.fh],['同じ数字の札を使わない',()=>new Set(B.lx).size===B.lx.length],['階段を2段つなげる',()=>(B.fm||0)>=2,1],['三人全員の札を使う',()=>PT().every(i=>(B.fO||[]).includes(i)),1],['0コストの札を使わない',()=>!B.fz]],prmOK=i=>PRM[i][1]()&&(PRM[i][2]||B.uc>=2),prmN=G=>G.ph?2:1;
// 3 声をあずける：G.fV=あずけた数字 G.fA=このターンにあずけた数 B.fr=とりもどした数 G.fW=大波
const vxN=G=>Math.min(G.ph?2:1,6-(G.fV||[]).length+(G.fA||0)),rcN=G=>wI(G)?.35:.25,rcOK=()=>{const G=gB(128);return!!G&&!fiQ()&&(G.fV||[]).length>1};
// 4 半分こ：k.cl=札の色（r赤 w白） B.fR/B.fW=使った数字の合計。毒は「やきもち」と同じ B.px
const clr_=()=>{const G=gB(129);if(G)B.h.forEach(k=>{if(!k.cl&&!k.tmp)k.cl=G.ph?G.fM:rnd(2)?'r':'w'})},hlf=()=>B.fR>0&&B.fR===B.fW;
// 5 靴の大きさ：G.fS=大きさ G.fX=割れた
const shM=k=>{const G=gB(130);return!G||!G.fS?1:G.fX?1.6:k.pip===G.fS?1.5:k.pip>G.fS?Math.max(.4,1-.15*(k.pip-G.fS)):1};
// 6 めざまし：G.fK=これから起こす枚数 G.fU=起こした枚数 G.fT=日の出がのびたターン
const sunN=G=>7+(G.fT||0)-B.turn,sunD=()=>Math.round(maxHP()*.6);
const wake_=i=>{const G=gB(131),k=B.h[i];B.sel=-1;if(k.tmp){toast('この札は起こせない');sfx('block');return}B.h.splice(i,1);G.fK--;G.fU=(G.fU||0)+1;num(-1,`『${SK[k.s].n}』が起きた`,'tx');sfx('get');upd()};
// えらぶまで動けない：1約束 2あずける数字 3起こす札
const fiQ=()=>{if(!B||B.k!==2)return 0;let G=gB(127);if(G&&G.fP&&G.fC.length<prmN(G))return 1;G=gB(128);if(G&&G.fV&&(G.fA||0)<vxN(G))return 2;G=gB(131);return G&&G.fK>0?3:0};
const fiNo=()=>{const q=fiQ();if(!q)return 0;toast(['','まず、約束をえらぼう','まず、海にあずける数字をえらぼう','まず、起こす札をえらぼう'][q]);sfx('block');return 1};
ACT.prm=v=>{const G=gB(127);if(fiQ()!==1||B.busy)return;v=+v;const i=G.fC.indexOf(v);if(i<0)G.fC.push(v);else G.fC.splice(i,1);sfx('get');upd()};
ACT.vox=v=>{const G=gB(128);if(fiQ()!==2||B.busy||G.fV.includes(+v))return;G.fV.push(+v);G.fA=(G.fA||0)+1;sfx('block');if(!fiQ()&&G.fV.length>4){G.fW=1;G.ch=0;G.it={k:'big',m:2.4,h:1};num(ix(G),'大波が来る！','tx');sfx('all');shake()}upd()};
ACT.rcl=()=>{const G=gB(128);if(B.busy||!rcOK())return;B.fr=G.fV.length;G.fV=[];num(-1,`${B.fr}つの声がもどった！`,'tx');sfx('win');flash();upd()};
// 使えない札／札の効き目
const fNo=k=>offR(k)&&!!B.fd||((gB(128)||{}).fV||[]).includes(k.pip),fiM=k=>(B.fd?1.5:1)*(B.fg?1.4:1)*(B.fr&&gB(128)?1+B.fr*rcN(gB(128)):1)*(k.cl==='r'?1.5:1)*shM(k)*(gB(131)?1+.05*(gB(131).fU||0):1);
const fiG=k=>fNo(k)?gB(128)?'海':'禁':gB(131)&&gB(131).fK>0?'起':offR(k)?'逆':(x=>x&&x.fS&&!x.fX&&(k.pip===x.fS?'合':k.pip>x.fS?'大':''))(gB(130))||(k.cl?k.cl==='r'?'赤':'白':'');
// ターンのはじめ／手札を配ったあと
const fiP=()=>{B.fd=B.fg=B.fr=B.fh=B.fm=B.fz=B.fR=B.fW=0;B.fO=[];for(const G of gims())if(fst(G))G.fx=0;let G=gB(127);if(G){B.fg=G.fN||0;G.fN=0;G.fP=shuf([0,1,2,3,4,5]).slice(0,3).sort();G.fC=[];if(B.fg)num(-1,'約束のごほうび 1.4倍','hl')}G=gB(128);if(G){if(G.fW){G.fW=0;G.fV=[];num(ix(G),'海は、また空に','tx')}G.fV=G.fV||[];G.fA=0}G=gB(130);if(G){G.fS=G.ph?1:3;G.fX=0}G=gB(131);if(G){const n=sunN(G);if(n<3)num(ix(G),n>0?`日の出まで、あと${n}`:'朝日が、のぼる','tx')}};
const fiH=()=>{let G=gB(129);if(G){G.fM=rnd(2)?'r':'w';const o=G.fM==='r'?'w':'r',q=shuf(B.h.filter(k=>!k.tmp)),n=G.ph?1:Math.floor(q.length/2);q.forEach((k,i)=>k.cl=i<n?o:G.fM)}G=gB(131);if(G)G.fK=Math.max(0,Math.min(G.ph?2:1,B.dr.length+B.di.length+B.h.length-9,B.h.filter(k=>!k.tmp).length-1))};
// 弱点か奥義／札を使ったあと／ターンの終わり
const fiW=()=>{if(RL)return;let G=gB(126);if(G&&G.fD){G.fD=0;num(ix(G),'番人が、目をそらした！','tx');sfx('get')}G=gB(127);if(G&&!G.fx&&G.fB>0){G.fx=1;G.fB--;num(ix(G),'金の枝が折れた！','tx');sfx('get')}G=gB(129);if(G&&!G.fx&&B.px>0){G.fx=1;B.px=Math.max(0,B.px-3);num(-1,'毒が抜けた！','tx');sfx('get')}G=gB(130);if(G&&!G.fx&&!G.fX&&G.fS<6){G.fx=1;G.fS++;num(ix(G),`靴が${G.fS}に広がった！`,'tx');sfx('get')}G=gB(131);if(G&&!G.fx&&(G.fT||0)<3){G.fx=1;G.fT=(G.fT||0)+1;num(ix(G),'朝が、遠のいた！','tx');sfx('get')}};
const fiC=(k,q)=>{const s=SK[k.s];B.fm=Math.max(B.fm||0,B.cn);if(s.bl||s.hl)B.fh=1;if(q.fr)B.fz=1;if(!B.fO.includes(k.o))B.fO.push(k.o);let G=gB(126);if(G&&q.of){B.fd=1;num(-1,'逆らった！ 1.5倍','tx');sfx('win');if(!wI(G)){G.fD=1;num(ix(G),'つぎの攻撃が2倍','tx')}}G=gB(129);if(G&&k.cl){if(k.cl==='r'){B.fR+=k.pip;B.px=Math.min(10,(B.px||0)+2)}else B.fW+=k.pip;if(hlf()){num(-1,'半分こ！','tx');sfx('get')}k.cl=0}G=gB(130);if(G&&!G.fX&&k.pip===q.sh){if(q.sh===6||G.fS===6&&G.fx){G.fX=1;num(ix(G),'靴が割れた！ 1.6倍','tx');sfx('win');flash()}else{G.fS=Math.min(6,G.fS+1);num(ix(G),`ぴったり！ 靴は${G.fS}`,'tx');sfx('get')}}for(G of gims())if(chOn(G)&&G.bh&&!G.rl&&k.o===G.bh&&!k.tmp){G.oc=(G.oc||0)+1;if(G.oc>1)rel_(G);else num(ix(G),`${SP[G.bh].n} 1/2`,'tx')}};
const fiE=()=>{let G=gB(127);if(G&&G.fC&&G.fC.length){const b=G.fC.filter(i=>!prmOK(i)).length;if(b){G.fB=Math.min(8,(G.fB||0)+b);num(ix(G),`約束を破った 攻撃+${G.fB*15}%`,'tx');sfx('hurt')}else{G.fN=1;num(-1,'約束を守った！','tx');sfx('get')}G.fP=0}if(gB(129)){if(hlf()){B.px=0;const h=heal(maxHP()*.08);num(-1,`半分こ！ +${h}`,'hl');sfx('heal')}[...B.h,...B.di,...B.dr].forEach(k=>k.cl=0)}G=gB(131);if(G&&sunN(G)<=0)hurt_(sunD(),'朝日 ')};
// 借りた癖を解ける持ち主の札
const fiO=k=>!k.tmp&&gims().some(G=>chOn(G)&&G.bh&&!G.rl&&k.o===G.bh);
// 主の下に出す文字
const fiT=e=>{const a=[];switch(e.id){case 126:{const l=lst();a.push(`${l?e.ph&&l>5?'使える数字なし':`${e.ph?l+1:l}以上だけ`:'どの数字でも'} ${e.fD?'攻撃2倍':B.fd?'もう逆らえない':'1度は逆らえる'}`);break}case 127:if(e.fC)e.fC.forEach(i=>a.push(`${prmOK(i)?'○':'・'}${PRM[i][0]}`));if(e.fB)a.push(`金の枝${e.fB} 攻撃+${e.fB*15}%`);if(!a.length)a.push('約束をえらんでいる');break;case 128:a.push(B.fr?`声がもどった ${1+B.fr*rcN(e)}倍`:(e.fV||[]).length?`あずけた数 ${[...e.fV].sort().join('・')}`:'海は空っぽ');break;case 129:a.push(`赤${B.fR||0}／白${B.fW||0}${hlf()?' 半分こ！':B.px?` 毒${B.px} -${pxD()}`:''}`);break;case 130:a.push(e.fX?'靴は割れた 1.6倍':`靴の大きさ ${e.fS||3}`);break;case 131:{const n=sunN(e);a.push(`${n>0?`日の出まで ${n}`:`終わりに朝日 -${sunD()}`}${e.fU?` +${e.fU*5}%`:''}`)}}
 if(e.bh)a.push(e.rl?`${GIM[e.bh][0]}は解けた`:`${(e.bh>107?altT(e,e.bh):g2T(e,e.bh)).replace(/<br>/g,' ')}<br>${SP[e.bh].n}の札 ${e.oc||0}/2で解ける`);return a.join('<br>')};
// えらぶ枠と、とりもどすボタン
const fiU=()=>{const q=B.busy||beP()?0:fiQ();let o=$('.bet2');if(q!==1&&q!==2){if(o)o.remove()}else{const G=gB(q===1?127:128),n=q===1?prmN(G)-G.fC.length:vxN(G)-(G.fA||0),h=q===1?`<p><span><em>どの約束をする？</em><small>${G.ph?`あと${n}つえらぶ。`:''}守ると次のターン<b>1.4倍</b>、破ると主の攻撃<b>+15%</b></small></span></p><div class="c1">${G.fP.map(i=>`<button data-a="prm" data-v="${i}" class="${G.fC.includes(i)?'on':''}"><b>${PRM[i][0]}</b></button>`).join('')}</div>`:`<p><span><em>どの数字を海にあずける？</em><small>${G.ph?`あと${n}つえらぶ。`:''}その数字の札は使えなくなる。5つで<b>大波</b></small></span></p><div class="c6">${[1,2,3,4,5,6].map(i=>`<button data-a="vox" data-v="${i}" ${G.fV.includes(i)?'disabled':''}>${die(i)}<small>${G.fV.includes(i)?'海の中':`手札${B.h.filter(k=>k.pip===i).length}`}</small></button>`).join('')}</div>`;if(o){if(o._h!==h){o.innerHTML=h;o._h=h}}else{o=el(`<div class="bet bet2">${h}</div>`,$('.scr'));o._h=h}betY(o)}
 let r=$('.rcl');const G=gB(128);if(!G||B.busy||!rcOK()){if(r)r.remove()}else{const h=`とりもどす<small>${1+G.fV.length*rcN(G)}倍</small>`;if(!r)r=el('<button class="rcl" data-a="rcl"></button>',$('.scr'));if(r._h!==h){r.innerHTML=h;r._h=h}}};
const fiI=()=>{const q=fiQ();return q===3?`<b>起こす札をえらぶ</b>（あと${gB(131).fK}枚）`:''};
const M3={126:['まっすぐ歩け！ <b>前の数字より小さい札</b>は使えない|1ターンに1度だけ逆らえる。あとの札は1.5倍、主のつぎの攻撃は2倍','まっすぐ歩け！ <b>同じ数字</b>も続けて使えない|弱点を突けば、攻撃は2倍にならない'],127:['いい子の約束！ 毎ターン<b>約束</b>をひとつ|守ると次のターン1.4倍。破ると、主の攻撃が上がったままになる','いい子の約束！ 約束が<b>2つ</b>になった|弱点を突くと、金の枝が1本折れる'],128:['声をあずける！ 毎ターン<b>数字をひとつ</b>海へ|その数字は使えない。まとめてとりもどすと、強くなる','声をあずける！ <b>2つずつ</b>あずける|5つたまると、大波が来る'],129:['半分こ！ <b>赤い札</b>は1.5倍、でも毒がたまる|赤と白の数字の合計を同じにすると、毒が消えて回復','半分こ！ どちらかの色が<b>1枚だけ</b>|弱点を突くと、毒が3つ抜ける'],130:['靴の大きさ！ <b>ぴったりの数字</b>は1.5倍|靴がひとつ大きくなる。はみ出した数字は弱くなる','靴の大きさ！ 靴が<b>1から</b>始まる|弱点を突くと、ひとつ広がる'],131:['めざまし！ 毎ターン<b>1枚起こす</b>|その札は消え、残りの札は5%ずつ強くなる。7ターン目に朝日が来る','めざまし！ <b>2枚ずつ</b>起こす|弱点を突くと、朝が1ターン遠のく']};
