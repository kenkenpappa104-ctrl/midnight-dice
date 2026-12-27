/* ===== データ ===== */
// 相性の輪：炎 ← 氷 ← 雷 ← 風 ← 呪 ← 炎（右の属性に弱い）
const EL=[{n:'炎',c:'#c4502a'},{n:'氷',c:'#5aa6c8'},{n:'雷',c:'#cf9f36'},{n:'風',c:'#5a9a72'},{n:'呪',c:'#9678c4'},{n:'斬',c:'#a9abb4'},{n:'援',c:'#c08a92'}];
const weakOf=e=>(e+1)%5;
const EN=document.documentElement.lang==='en';
const elB=(e)=>`<span class="el" style="--e:${EL[e].c}">${EL[e].n[0]}${EN?`<i>${EL[e].n.slice(1)}</i>`:''}</span>`;
// c:コスト p:威力 t:one/all/self h:ヒット数
const SK={
f1:{n:'火花',e:0,c:1,p:8,t:'one'},f2:{n:'火炎輪',e:0,c:2,p:9,t:'all'},f3:{n:'紅蓮撃',e:0,c:2,p:19,t:'one'},
i1:{n:'氷針',e:1,c:1,p:8,t:'one'},i2:{n:'吹雪',e:1,c:2,p:9,t:'all'},i3:{n:'氷結槍',e:1,c:2,p:19,t:'one'},
t1:{n:'電撃',e:2,c:1,p:8,t:'one'},t2:{n:'放電',e:2,c:2,p:9,t:'all'},t3:{n:'雷轟',e:2,c:2,p:19,t:'one'},
w1:{n:'疾風',e:3,c:1,p:8,t:'one'},w2:{n:'旋風',e:3,c:2,p:9,t:'all'},w3:{n:'嵐刃',e:3,c:2,p:19,t:'one'},
c1:{n:'呪詛',e:4,c:1,p:8,t:'one'},c2:{n:'黒霧',e:4,c:2,p:9,t:'all'},c3:{n:'深淵',e:4,c:2,p:19,t:'one'},
p1:{n:'斬撃',e:5,c:1,p:9,t:'one'},p2:{n:'連撃',e:5,c:1,p:4,h:3,t:'one'},
g1:{n:'構え',e:6,c:1,t:'self',bl:8},g2:{n:'鉄壁',e:6,c:2,t:'self',bl:19},
h1:{n:'癒し',e:6,c:1,t:'self',hl:7},h2:{n:'大癒し',e:6,c:2,t:'self',hl:16},
b1:{n:'鼓舞',e:6,c:1,t:'self',mi:3},d1:{n:'先読み',e:6,c:1,t:'self',dr:3},en:{n:'充電',e:6,c:0,t:'self',eg:1},
wk:{n:'威嚇',e:6,c:1,t:'foes',wk:2},po:{n:'毒牙',e:4,c:1,p:5,t:'one',po:5},ls:{n:'吸命',e:4,c:2,p:13,t:'one',ls:.5},
gb:{n:'賭け札',e:5,c:1,t:'one',dp:3},rr:{n:'振り直し',e:6,c:0,t:'self',rr:1,dr:1},
q0:{n:'火走り',e:0,c:1,p:6,t:'one',dr:1},q1:{n:'霜走り',e:1,c:1,p:6,t:'one',dr:1},q2:{n:'稲走り',e:2,c:1,p:6,t:'one',dr:1},q3:{n:'風走り',e:3,c:1,p:6,t:'one',dr:1},q4:{n:'影走り',e:4,c:1,p:6,t:'one',dr:1},
bs:{n:'盾撃',e:5,c:1,p:5,t:'one',bd:1},wl:{n:'万能札',e:5,c:1,p:7,t:'one',wl:1},xk:{n:'とどめ',e:5,c:2,p:14,t:'one',xk:1},ds:{n:'仕込み賽',e:6,c:1,t:'self',ds:1,dr:1},cl:{n:'浄め火',e:6,c:1,t:'self',cl:1,hl:5,bl:5},gg:{n:'前口上',e:6,c:1,t:'self',ug:22,bl:4},
z0:{n:'極意・焔',e:0,c:3,p:36,t:'one'},z1:{n:'極意・氷',e:1,c:2,p:11,t:'all',bl:9},z2:{n:'極意・雷',e:2,c:2,t:'all',dp:3.5},z3:{n:'極意・嵐',e:3,c:2,p:8,h:3,t:'rnd',dr:1},z4:{n:'極意・呪',e:4,c:2,p:15,t:'one',ls:.5,po:5},y0:{n:'千糸の舞',e:3,c:3,p:8,h:5,t:'rnd',wk:2},y1:{n:'花あかり',e:0,c:3,p:20,t:'all',hl:12},y2:{n:'もう一回',e:3,c:3,p:11,h:3,t:'one',eg:1},y3:{n:'フルコース',e:4,c:3,p:26,t:'one',ls:.5,po:6},y4:{n:'無敗の一閃',e:2,c:3,p:28,t:'one',xk:1},y5:{n:'白雷の判決',e:2,c:3,p:18,t:'all',bl:12},y6:{n:'最後の一音',e:1,c:3,p:24,t:'one',dr:2},y7:{n:'千通の返事',e:1,c:3,p:9,h:4,t:'rnd',dr:1},y8:{n:'最後のページ',e:0,c:3,p:27,t:'one',hl:12},y9:{n:'月面着陸',e:4,c:3,p:19,t:'all',wk:2},yA:{n:'百狐夜行',e:4,c:3,p:7,h:5,t:'rnd',ls:.25},yB:{n:'定刻発車',e:3,c:3,p:20,t:'all',bl:10},yC:{n:'夢のあぶく',e:3,c:3,p:6,h:4,t:'rnd',hl:16},yD:{n:'余計なひと鐘',e:1,c:3,p:19,t:'all',eg:1},yE:{n:'岬の灯',e:2,c:3,p:27,t:'one',ug:30},yF:{n:'夜通しの宴',e:0,c:3,p:8,h:4,t:'rnd',bl:12},yG:{n:'狼の遠吠え',e:0,c:3,p:22,t:'all',wk:2},yH:{n:'木づちの音',e:3,c:3,p:26,t:'one',dr:2},yI:{n:'泡になる歌',e:1,c:3,p:7,h:4,t:'rnd',hl:14},yJ:{n:'硝子の棺',e:4,c:3,p:18,t:'all',bl:14},yK:{n:'十二時の円舞',e:2,c:3,p:21,t:'all',eg:1},yL:{n:'おしまいの続き',e:4,c:3,p:7,h:4,t:'rnd',dr:2},
fl:{n:'道草の花',e:6,c:0,t:'self',hl:9,fl:1},gA:{n:'竜のひと睨み',e:6,c:1,t:'foes',wk:2,bl:9,ft:1},gB:{n:'借りものの牙',e:5,c:2,p:20,t:'one'},gC:{n:'種明かし',e:6,c:1,t:'self',dr:2,bl:4,tu:1},gD:{n:'道化の早業',e:2,c:1,p:5,h:3,t:'rnd'},gE:{n:'引き潮の扇',e:6,c:1,t:'self',hl:6,bl:6,wv:1},gF:{n:'水底の抱擁',e:5,c:2,p:12,t:'all',bl:9},gG:{n:'七通の手紙',e:6,c:1,t:'self',dr:2,op:1},gH:{n:'朝の羽音',e:3,c:2,p:7,h:3,t:'rnd'},gI:{n:'零時の手招き',e:6,c:1,t:'self',dr:1,bl:7,be:3},gJ:{n:'三日月の一閃',e:4,c:2,p:20,t:'one'},gK:{n:'運命の頁めくり',e:6,c:0,t:'self',rr:1,dr:1,pf:1},gL:{n:'いかさまなしの一投',e:5,c:2,t:'one',dp:5},u5:{n:'運命の一投',e:2,c:2,t:'all',dp:5,dr:1},
u0:{n:'竜の咆哮',e:0,c:3,p:24,t:'all'},u1:{n:'大海嘯',e:1,c:3,p:18,t:'all',bl:12},u2:{n:'大当たり',e:2,c:2,t:'one',dp:7},u3:{n:'千羽鶴',e:3,c:2,p:6,h:5,t:'rnd'},k0:{n:'火種',e:0,c:1,p:6,t:'one',ug:10},k1:{n:'氷鏡',e:1,c:1,p:5,t:'one',bl:5},k2:{n:'静電気',e:2,c:0,p:4,t:'one'},k3:{n:'つむじ風',e:3,c:1,p:3,h:3,t:'rnd'},k4:{n:'道連れ',e:4,c:2,p:11,t:'one',wk:2},
// 絵本の住人たちの札
uA:{n:'銀の大鋏',e:3,c:3,p:29,t:'one',wk:2},uB:{n:'空への一発',e:2,c:3,p:29,t:'one',ug:25},uC:{n:'大くしゃみ',e:0,c:3,p:20,t:'all',ug:20},uD:{n:'ひと呑み',e:2,c:3,p:25,t:'one',ls:.5},uE:{n:'声の小瓶',e:4,c:3,p:17,t:'all',hl:10},uF:{n:'三百年の風',e:3,c:2,p:5,h:4,t:'rnd',hl:7},uG:{n:'焼けた靴',e:0,c:3,p:7,h:5,t:'rnd',ug:15},uH:{n:'大発破',e:2,c:3,p:20,t:'all',bl:8},uI:{n:'一夜の馬車',e:4,c:3,p:16,t:'all',eg:1},uJ:{n:'一夜の魔法',e:1,c:2,t:'one',dp:6,hl:5},uK:{n:'六時の乾杯',e:1,c:3,p:16,t:'all',dr:1,hl:6},uL:{n:'おだまり！',e:0,c:3,p:26,t:'one',xk:1},
a0:{n:'焼きたて',e:6,c:1,t:'self',hl:5,dr:1},a1:{n:'九時間の殻',e:6,c:2,t:'self',bl:13,hl:6},a2:{n:'さびた短剣',e:5,c:1,p:7,t:'one',xk:1},a3:{n:'七つみがき',e:6,c:1,t:'self',bl:6,dr:1},a4:{n:'鈴の手綱',e:6,c:1,t:'self',ug:14,dr:1},a5:{n:'ペンキの雨',e:1,c:2,p:6,t:'all',wk:2},
u6:{n:'不死の舞',e:0,c:3,p:17,t:'all',hl:11},u7:{n:'絶対零度',e:1,c:3,p:33,t:'one',bl:14},u8:{n:'神渡し',e:3,c:3,p:18,t:'all',dr:2},u9:{n:'終幕の鐘',e:4,c:3,p:16,t:'all',po:6},
u4:{n:'月蝕',e:4,c:3,p:19,t:'all',wk:2}};
Object.assign(SK,ASK,LSK);
// r:説明 / s:[スキル,出目] Lv1で3枚, Lv4・Lv8で追加
const SP=[
['ヒダネコ',1,'左右の瞳に、炎と月を宿す路地裏の猫。',[['f1',2],['g1',5],['p1',1],['f2',4],['f3',6]]],
['チョウチン頭',2,'宴の終わりが許せない赤提灯。',[['f1',3],['f2',5],['d1',2],['f3',6],['b1',1]]],
['ホムラダチ',3,'負けた数だけ刀を研ぐ鎧武者。',[['f1',1],['f3',4],['p2',6],['f2',3],['b1',5]]],
['クリムゾン',4,'月を焦がした真紅の竜。',[['u0',6],['f3',3],['f1',1],['g2',4],['b1',2]]],
['ユキミミ',1,'凍った噂を聞き集める兎。',[['i1',1],['h1',4],['g1',6],['i2',3],['i3',5]]],
['ヒョウガメ',2,'百年に一度だけ急ぐ氷の亀。',[['i1',6],['g2',3],['i2',2],['h1',5],['i3',1]]],
['ツララクジラ',3,'空の底を泳ぐ、歌う氷山。',[['i1',4],['i3',2],['h2',5],['i2',6],['wk',1]]],
['ネレイド',4,'沈んだ水族館のさみしい女王。',[['u1',5],['i3',1],['i2',3],['h2',6],['i1',2]]],
['ビリガエル',1,'鳴き声だけは大物の雷蛙。',[['t1',3],['en',6],['p1',5],['t2',2],['t3',4]]],
['ライデン狐',2,'嘘をつくと尾が光る。',[['t1',1],['t2',4],['rr',5],['t3',3],['en',2]]],
['イカヅチ丸',3,'太鼓の代わりに空を叩く獣。',[['t1',5],['t3',6],['wk',2],['t2',1],['p2',4]]],
['ハーレク',4,'勝敗より拍手がほしい道化師。',[['u2',6],['t3',2],['gb',5],['rr',1],['t2',3]]],
['ハネボウ',1,'夜更かしが得意すぎる梟。',[['w1',4],['d1',1],['p1',3],['w2',6],['w3',2]]],
['カザグルマ',2,'止まると泣いてしまう。',[['w1',5],['w2',1],['en',3],['w3',4],['d1',6]]],
['テングレイヴ',3,'高い鼻は折れたことがない。',[['w1',2],['w3',5],['b1',4],['w2',3],['p2',1]]],
['ソラ',4,'朝を運ぶと噂される大鶴。',[['u3',4],['w3',6],['w1',2],['d1',5],['h2',1]]],
['クロテル',1,'雨の日にだけ笑う布人形。',[['c1',5],['po',2],['g1',3],['c2',1],['c3',6]]],
['ドクロ紳士',2,'礼儀正しく命を奪う。',[['c1',4],['ls',6],['gb',1],['c2',5],['c3',3]]],
['ヨルノガ',3,'眠れない人の窓に降りる蛾。',[['c1',3],['ls',1],['c2',4],['po',6],['wk',5]]],
['エクリプス',4,'時計を止めた月蝕の王。',[['u4',6],['c3',4],['ls',2],['wk',3],['c2',5]]],
['ランプ魔人',2,'願いごとを三つ聞いて、全部忘れる。',[['q0',3],['cl',5],['f1',1],['f2',6],['gg',2]]],
['ホオズキ姫',3,'赤い実の中で百年眠っていた姫。',[['f2',2],['q0',5],['cl',4],['f3',6],['wl',1]]],
['ペンギン執事',2,'お茶会の時刻だけは、必ず守る。',[['bs',4],['g1',2],['q1',6],['i2',5],['g2',1]]],
['グラシア',3,'歌うたび、客席を凍らせる歌姫。',[['i2',4],['gg',1],['q1',3],['i3',6],['h2',5]]],
['ネオンラット',2,'看板の裏で電気をかじる鼠。',[['q2',2],['wl',4],['en',1],['t2',5],['t1',6]]],
['デンパ博士',3,'月と交信したと言い張る。',[['ds',6],['t2',3],['q2',4],['t3',1],['gb',5]]],
['オリガミ鴉',2,'手紙から折られた。宛先はもうない。',[['q3',1],['wl',3],['w1',6],['w2',4],['xk',5]]],
['フウセン男爵',3,'風船ひとつで海を渡ったらしい。',[['w2',5],['g2',1],['q3',2],['w3',6],['ds',4]]],
['ツギハギ熊',2,'持ち主をずっと待つ縫いぐるみ。',[['g1',1],['bs',3],['c1',6],['po',4],['q4',5]]],
['カンオケ番',3,'開けるなと言いながら、開ける。',[['xk',5],['q4',2],['wk',1],['c3',6],['c2',3]]],
['ダイス卿',5,'朝を恐れ、時計を止めた案内人。',[['u5',6],['ds',1],['t3',3],['wl',4],['rr',2]]],
// 31以降は [名前,★,説明,札,属性,性格]
['マッチ小僧',1,'一本につき、夢をひとつ見せてくれる。',[['k0',3],['g1',6],['f1',4],['b1',1],['f3',5]],0,0],
['カマド婆',2,'食べ残しと嘘を、決して許さない。',[['f1',5],['h2',2],['k0',4],['f2',1],['cl',6]],0,2],
['ヒクイドリ',3,'火を食べ、火の卵を産む大鳥。',[['q0',4],['f3',2],['k0',6],['p2',3],['f2',5]],0,0],
['フェニカ',4,'燃え尽きるたび、前より美しくなる踊り子。',[['u6',6],['q0',2],['f3',5],['k0',1],['h1',3]],0,2],
['ユキダル',1,'春が来る話だけは、聞こえないふりをする。',[['k1',2],['p1',5],['i1',3],['g2',6],['bs',1]],1,0],
['シロクマ門番',2,'大きな体で、いちばんの怖がり。',[['g2',4],['k1',1],['bs',6],['i3',2],['wk',3]],1,1],
['シグレ',3,'触れたものを、思い出ごと凍らせる雪女。',[['k1',5],['i2',1],['q1',4],['i3',3],['wk',6]],1,1],
['フェンリス',4,'月を追いかけ続ける、氷の大狼。',[['u7',6],['q1',1],['p2',4],['xk',5],['k1',3]],1,2],
['マメデンキ',1,'切れかけの電球に宿る、心配性の灯り。',[['k2',4],['t1',2],['en',5],['d1',1],['t2',6]],2,1],
['カミナリ屋',2,'夕立を量り売りする、あやしい商人。',[['k2',3],['t2',6],['gb',4],['t1',5],['rr',1]],2,0],
['ゼンマイ姫',3,'三千年巻かれ続けた、機械仕掛けの姫。',[['k2',1],['t3',5],['ds',2],['q2',6],['g2',3]],2,2],
['コノハ',1,'葉に化けたまま、戻り方を忘れた子狸。',[['k3',2],['h1',5],['w1',1],['d1',4],['w2',3]],3,1],
['カマイタチ',2,'三兄弟のはずが、いつも一人で来る。',[['k3',5],['p2',3],['q3',6],['xk',1],['w3',4]],3,0],
['ハーピア',3,'風に歌詞をつけて歩く、翼の吟遊詩人。',[['w2',4],['gg',6],['k3',1],['w3',2],['b1',5]],3,2],
['シルフィ',4,'風の止む場所をただひとり知る、精霊の女王。',[['u8',6],['k3',3],['h2',4],['q3',1],['w3',5]],3,0],
['イトマキ',1,'切れた縁を、こっそり結び直す小さな蜘蛛。',[['po',1],['c1',6],['q4',4],['k4',3],['g1',2]],4,1],
['ヒトツメ和尚',2,'三つ目の質問にだけ、本当のことを答える。',[['k4',5],['c1',2],['h1',3],['po',6],['c2',4]],4,0],
['ウツロ鎧',3,'着る者のいない、魂だけの鎧。',[['g2',5],['k4',2],['xk',6],['c3',1],['bs',4]],4,2],
['ネクロア',4,'死者の舞踏会を開く、夜の指揮者。',[['u9',6],['k4',4],['gg',2],['ls',5],['c3',3]],4,2],
['マリエッタ',5,'だれも帰さない、糸仕掛けの館の女主人。',[['y0',6],['q3',2],['k3',4],['w3',5],['wl',1]],3,0],
['プリムラ',5,'春をまるごと、温室にしまいこんだ花の姫。',[['y1',6],['h1',2],['q0',4],['f3',5],['cl',1]],0,1],
['カルーセラ',5,'「もう一回」の約束を守って、回り続ける木馬の騎士。',[['y2',6],['w1',3],['q3',5],['en',1],['b1',4]],3,0],
['アペリーナ',5,'「ごちそうさま」が言えないまま、食べ続ける女伯爵。',[['y3',6],['ls',2],['q4',5],['po',3],['c2',4]],4,2],
['ライゴウ',5,'負けを知らず、次の約束も知らない老剣豪。',[['y4',6],['q2',3],['t3',5],['p2',4],['g2',2]],2,2],
['ユスティス',5,'嘘を裁く白獅子。自分の嘘だけは、見えていない。',[['y5',6],['t2',4],['q2',1],['gg',3],['g2',5]],2,2],
['シランス',5,'最後の一音を守るため、街の音を消した調律師。',[['y6',6],['i1',1],['i2',4],['k1',2],['g2',5]],1,1],
['ポスティーノ',5,'待つ人をなくすため、街の手紙を止めた郵便受け。',[['y7',6],['i3',2],['i1',4],['gg',3],['g2',5]],1,1],
['カンデラ',5,'悲しいページだけを燃やす司書。なぜ始めたのかは、もう燃えた。',[['y8',6],['f3',2],['f1',4],['gg',3],['g2',5]],0,2],
['ルナリア',5,'退屈しのぎに、空から降りてきた月の娘。',[['y9',6],['k4',2],['c1',4],['po',3],['c2',5]],4,0],
['オモカゲ',5,'「もういいかい」の返事を、百年待っている狐のお面。',[['yA',6],['c3',2],['q4',4],['ls',3],['po',5]],4,0],
['テルミナス',5,'最後の一人が来るまで、汽車を出さないと決めた車掌。',[['yB',6],['w3',2],['w1',4],['gg',3],['g2',5]],3,2],
['ユメハミ',5,'悪い夢を食べる獏。自分だけは、眠ったことがない。',[['yC',6],['h2',4],['w1',1],['w3',3],['g2',5]],3,1],
['セコンダ',5,'「行かないで」と引き止められた、最後の一秒。',[['yD',6],['i3',2],['q1',4],['g2',5],['i1',1]],1,2],
['ファロス',5,'嵐の夜に一度だけ消えて、それきり光るのをやめた灯台。',[['yE',6],['t3',3],['q2',1],['g2',4],['t2',5]],2,1],
['トモリビ',5,'「ここだよ」と手を振るうちに、森を燃やしてしまった、たき火。',[['yF',6],['f3',3],['q0',1],['h2',4],['f2',5]],0,0],
['ルージュ',5,'悪い狼は自分だと言いはる、狼の毛皮をかぶった少女。',[['yG',6],['f3',2],['q0',4],['h1',3],['g2',5]],0,2],
['ノッキオ',5,'「もうすぐ帰るよ」と嘘をつくたび、鼻が枝になった人形。',[['yH',6],['w3',3],['q3',1],['k3',4],['g2',5]],3,0],
['メロウ',5,'言えなかった言葉が多すぎて、泡になれなかった人魚。',[['yI',6],['i3',3],['q1',1],['h2',4],['g2',5]],1,1],
['シュネー',5,'七つの椅子が空になった朝から、もう一度眠った姫。',[['yJ',6],['k4',2],['ls',4],['c1',5],['po',3]],4,2],
['サンドリヨン',5,'十二時を過ぎた自分を見せたくなくて、靴を砕いた灰の踊り子。',[['yK',6],['q2',2],['t3',4],['g2',5],['t2',1]],2,1],
['アリス',5,'「おしまい」がこわくて、最後のページを盗ませた、夢見る少女。',[['yL',6],['q4',2],['k4',4],['ls',5],['b1',1]],4,0],
...NB.map(b=>b.a),...ALT,...LAST
].map((a,i)=>({id:i,n:a[0],r:a[1],d:a[2],s:a[3],e:i<20?i>>2:i<30?i-20>>1:i<31?2:a[4],tr:TALK[i][0],per:[0,1,2,2,1,1,0,2,0,0,2,0,1,0,2,1,1,2,1,2,0,1,2,1,0,0,2,0,1,2,2,...Array(99).fill(a[5])][i]}));
const HEROSK=[['p1',1],['g1',4],['p2',6]];
const stars=r=>`<span class="stars">${'★'.repeat(r)}</span>`;
const STAGES=[
{n:'不夜の歓楽街',d:'ネオンが眠りを奪う街。主は道化師ハーレク。',a:'#8e1626',o:'#f6ecd8',len:20,lv:1,pool:[0,4,8,12,16,0,4,8,12,16,24,28,31,35,39,42,46],boss:11},
{n:'沈黙の水族館',d:'水槽の中で時が止まっている。女王ネレイドが待つ。',a:'#1f5478',o:'#f6ecd8',len:23,lv:5,pool:[1,5,9,13,17,0,8,12,22,23,20,26,35,36,40,47],boss:7},
{n:'零時の時計塔',d:'針を止めた王エクリプス。夜を終わらせに行こう。',a:'#80601c',o:'#f6ecd8',len:26,lv:10,pool:[2,6,10,14,18,1,5,9,13,17,25,29,32,41,43,48],boss:19},
{n:'灼熱の大劇場',d:'幕の下りない舞台。竜クリムゾンが喝采を待つ。',a:'#9a3d18',o:'#f6ecd8',len:26,lv:15,pool:[1,2,20,21,20,21,17,29,10,9,28,13,33,32,41,44],boss:3},
{n:'雲上の遊園地',d:'観覧車は止まらない。大鶴ソラが空を閉ざす。',a:'#285f49',o:'#f6ecd8',len:28,lv:20,pool:[13,14,26,27,26,27,24,25,6,23,18,43,44,37,40],boss:15},
{n:'賽の目の間',d:'最後の部屋。待っているのは、よく知る声。',a:'#4c2f7c',o:'#f6ecd8',len:30,lv:25,pool:[2,6,10,14,18,21,23,25,27,29,33,37,41,44,48],boss:30},
{n:'終わらない夜',d:'踏破するほど深くなる無限の盤。',a:'#742250',o:'#f6ecd8',len:26,lv:13,pool:[2,6,10,14,18,1,5,9,13,17,20,21,22,23,24,25,26,27,28,29,32,33,36,37,40,41,43,44,47,48],boss:-1}];
Object.assign(STAGES,SIDE,ACT2); // 外伝は STAGES.s0 のように名前で引く（番号の夜には混ざらない）
// 外伝の盤にいる間は、編成とLvが固定になる。自分の編成と記録には触れない
const sideS=()=>mode!=='hub'&&S.run&&STAGES[S.run.st].pt?STAGES[S.run.st]:null,PT=()=>(sideS()||S).pt||S.party,OW=id=>{const s=sideS();return s&&s.pt.includes(id)?N(s.plv):S.own[id]},TK=i=>!!sideS()||S.talk[i];
const RARE=[34,38,45,49]; // 深い夜の強敵にまれに混じる★4
// 終わらない夜に出る影：第一幕の五人と、倒したことのある外伝・第二幕の主
const shadows=()=>[3,7,11,15,19,...Object.keys(SIDE).filter(k=>S.sd[k]>0).map(k=>SIDE[k].boss),...A2K.slice(0,S.a2).map(k=>ACT2[k].boss)];
// 絵本の住人は、その夜まで進むと合体と召喚にも出る
const nbOK=id=>id<NB0||id>=NB0+NB.length||S.clear>=END&&Math.floor((id-NB0)/6)<=S.a2;
const END=6; // 終わらない夜の番号
// 夜ごとの名物マス
const SPT=[['casino'],['lift'],['clock'],['show'],['lift','casino'],['show','clock','casino'],['casino','lift','clock','show']];
Object.assign(SPT,{t0:['flow','flow','flow','clock'],t1:['casino','show'],t2:['lift','clock'],t3:['show','casino'],t4:['clock','casino'],t5:['casino','lift','clock','show']});
const TILE={
flow:['花畑','花をつむか、走りぬけるか','#8e3a4a',W],
casino:['賭場','大小を当てて倍々に増やす','#2f6b4a',W],lift:['抜け道','ターンを使わず、出目のぶん進む','#2f6480',W],clock:['古時計','時間を賭けて賽を振る','#d9a441',K],show:['舞台','お題つきの戦闘。こなせばお宝','#6b4a9c',W],
battle:['敵','カゲに支配されたノクトとの戦闘',K,W],elite:['強敵','手強いが、必ずお宝を落とす','#7a1020',W],coin:['宝箱','コインや道具が手に入る','#d9a441',K],train:['修練','サイコロの出目で仲間が成長','#d9ccb0',K],shop:['闇市','道具とお宝が買える','#d9ccb0',K],rest:['隠れ家','HP回復＋疲れたカードが復活','#d9ccb0',K],event:['？','何が起こるかはダイス次第','#d9ccb0',R],trap:['罠','賽で跳び越えるか、カードで防ぐ','#3d3a46',W],recruit:['出会い','戦わずにノクトを勧誘できる','#8a5268',W],start:['出発','ここから始まる',W,K],boss:['主','この夜の主。必ず止まる',R,W]};
const RELIC=[['偶','偶数のカフス','戦闘で偶数が出たターン、エナジー+1'],['血','血染めのコイン','敵を倒すたびHPを5回復'],['羽','黒い羽根','毎ターン、引くカード+1'],['鉄','鉄のトランプ','ターン開始時に防御5'],['欺','イカサマ賽','戦闘の出目「1」が「6」になる'],['糸','赤い糸','弱点へのダメージがさらに+25%'],['砂','逆さ砂時計','夜明けまでのターン+4'],['招','銀の招待状','勧誘ダイスの出目+1'],['靴','真夜中の靴','盤でサイコロを振るたびHPを4回復'],['響','共鳴石','共鳴カードの威力+50%'],['捻','ゆるんだ賽','「ひねる」がエナジー0で使える'],['段','螺旋階段','「階段」のボーナスが2倍'],['盾','騎士の駒','各ターン最初の攻撃カードで防御4'],['影','影ぼうし','疲れたカードが戦闘に出られる'],['月','三日月の耳飾り','総攻撃の威力+50%'],['薬','薬草の小袋','戦闘に勝つたびHPを6回復'],['鏡','割れた手鏡','戦闘の1ターン目、エナジー+1'],['鎖','封じの鎖','強敵と主の攻撃力-12%'],['眼','千里眼の目薬','戦闘の1ターン目、引くカード+2'],['毒','紫の小瓶','「斬」のカードに毒2がつく'],['王','王様の切り札','出目が6のターン、威力+30%'],['盗','盗賊の手袋','戦闘のコイン+50%'],['心','燃える心臓','HPが半分以下のとき、威力+25%'],['奥','奥義の巻物','奥義ゲージが1.5倍たまる'],['套','氷よけの外套','凍結・突風・攻撃低下を受けない'],['蝋','消えない蝋燭','朝日のダメージを受けない']];
const ITEM={po:['回復薬','HPを40%回復',40],tw:['双子ダイス','次はサイコロを2個振る',45],sm:['煙幕','次に止まる敵マスを素通り',35],hg:['夜更かし珈琲','夜明けまでのターン+2',50],mg:['魔法の絵筆','カード1枚の数字を今夜だけ変える',45],fr:['打ち上げ花火','次の戦闘開始時、敵全体のHPを2割削る',55]};
const TRO=[['w1','はじめての一勝','戦闘に1回勝つ',s=>s.win>=1,50],['w30','常勝の怪盗','戦闘に30回勝つ',s=>s.win>=30,300],['a10','喝采','総攻撃を10回決める',s=>s.all>=10,150],['r5','口説き上手','勧誘に5回成功',s=>s.rec>=5,150],['f1','禁断の実験','はじめて合体する',s=>s.fus>=1,80],['m10','一歩ずつ確実に','移動カードを10回使う',s=>s.mv>=10,100],['q10','運命の共鳴','共鳴カードを25回使う',s=>s.res>=25,120],['d10','仲間は十人力','ノクトを10種見つける',()=>dexN()>=10,200],['d20','夜の集会','ノクトを20種集める',()=>dexN()>=20,1000],['c3','朝を取り戻せ','時計塔を踏破する',()=>S.clear>=3,500],['e5','まだ眠らない','終わらない夜を5回踏破',()=>S.endless>=5,800],['d31','夜の住人、勢ぞろい','ノクトを31種集める',()=>dexN()>=31,2000],['d50','真夜中の大舞踏会','ノクトを50種集める',()=>dexN()>=50,4000],['d72','絵本の住人たち','第二幕の道中のノクトを36種集める',()=>NB.every((_,i)=>S.dex[NB0+i]===2),5000],['d108','百八つの夜','ノクトを108種集める',()=>dexN()>=108,8000],['d114','下書きの住人まで','ノクトを114種集める',()=>dexN()>=114,10000],['d120','おしまいの住人まで','ノクトを120種集める',()=>dexN()>=120,12000],['c4','幕引き','大劇場を踏破する',()=>S.clear>=4,400],['c6','最後の一投','ダイス卿に勝つ',()=>S.clear>=6,1000],['w100','夜の伝説','戦闘に100回勝つ',s=>s.win>=100,800],['s30','階段の達人','階段を2段以上つなげる（30回）',s=>(s.sc||0)>=30,300],['t5','聞き上手','夜話を5話聞く',()=>talkN()>=5,200],['t31','千夜一夜','夜話を31話聞く',()=>talkN()>=31,1500],['t50','五十夜物語','50体から夜話を聞く',()=>Object.keys(S.talk).length>=50,3000],['t200','夜明けの語り部','夜話を200話聞く',()=>talkN()>=200,5000],['g1','ちょうちょ結び','外伝「ほどけない人形館」を踏破する',()=>S.sd.s0>0,600],['g2','雪どけの約束','外伝「来ない春の温室」を踏破する',()=>S.sd.s1>0,600],['g3','おしまいの鐘','外伝「屋上の回転木馬」を踏破する',()=>S.sd.s2>0,600],['g4','ごちそうさま','外伝「終わらない晩餐」を踏破する',()=>S.sd.s3>0,600],['g5','次の約束','外伝「無敗の道場」を踏破する',()=>S.sd.s4>0,600],['g6','やり直しの判決','外伝「嘘つきの法廷」を踏破する',()=>S.sd.s5>0,600],['g7','返ってきた一音','外伝「音のない音楽堂」を踏破する',()=>S.sd.s6>0,600],['g8','何百年ぶりの返事','外伝「宛先のない郵便局」を踏破する',()=>S.sd.s7>0,600],['g9','しおりをはさんだ夜','外伝「忘却の図書館」を踏破する',()=>S.sd.s8>0,600],['ga','もしもし、月ですか','外伝「月が落ちた天文台」を踏破する',()=>S.sd.s9>0,600],['gb','みいつけた','外伝「終わらない縁日」を踏破する',()=>S.sd.s10>0,600],['gc','途中下車','外伝「発車しない終着駅」を踏破する',()=>S.sd.s11>0,600],['gd','はじめてのおやすみ','外伝「夢のない寝室」を踏破する',()=>S.sd.s12>0,600],['ge','一秒の会釈','外伝「零時一秒前の塔」を踏破する',()=>S.sd.s13>0,600],['gf','ただいまの灯','外伝「光らない灯台」を踏破する',()=>S.sd.s14>0,600],['gg','小さなたき火','外伝「消し忘れた火の森」を踏破する',()=>S.sd.s15>0,600],['i1','ミチシルベ','外伝「赤い照準の街」を踏破する',()=>S.sd.s16>0,800],['i2','ただ、寒くないように','外伝「鳴りやまない兵器廠」を踏破する',()=>S.sd.s17>0,800],['i3','ごめん、おかえり','外伝「灯りのとどかない海溝」を踏破する',()=>S.sd.s18>0,800],['i4','夕方には帰ってきてね','外伝「七つの寝台の部屋」を踏破する',()=>S.sd.s19>0,800],['i5','十二時一分の魔法','外伝「天から落ちた舞踏会」を踏破する',()=>S.sd.s20>0,800],['i6','いまのは、咳ではない','外伝「首のない玉座」を踏破する',()=>S.sd.s21>0,800],['i7','三つのせきばらい','外伝「開かない小さな家」を踏破する',()=>S.sd.s22>0,800],['i8','日曜の朝ごはん','外伝「毎日が土曜日の国」を踏破する',()=>S.sd.s23>0,800],['i9','三千と、十三個目','外伝「宛先は海」を踏破する',()=>S.sd.s24>0,800],['ia','ごくろうさまの手','外伝「交代の時間」を踏破する',()=>S.sd.s25>0,800],['ib','カボチャで帰ろう','外伝「十二時一分の道」を踏破する',()=>S.sd.s26>0,800],['ic','なぞなぞの答え','外伝「七時のお茶会」を踏破する',()=>S.sd.s27>0,800],['h0','花をつんだ帰り道','第二幕「狼のいない森」を踏破する',()=>S.a2>0,800],['h1','本物の子ども','第二幕「嘘の咲く工房」を踏破する',()=>S.a2>1,800],['h2','歌になった泡','第二幕「泡の降る入り江」を踏破する',()=>S.a2>2,800],['h3','七回のおはよう','第二幕「七つの空き椅子」を踏破する',()=>S.a2>3,800],['h4','十二時を過ぎて','第二幕「灰の舞踏会」を踏破する',()=>S.a2>4,800],['h5','おしまいと、またあした','第二幕「目ざめない茶会」を踏破する',()=>S.a2>5,2000],['k5','ゴーストバスター','強敵を15体倒す',s=>(s.eli||0)>=15,300],['j3','賭場荒らし','賭場で4連勝する',s=>(s.jp||0)>=1,300],['q10b','頼れる怪盗','依頼を10件こなす',s=>(s.qd||0)>=10,400],['lv30','真夜中の頂','ノクトをLv30にする',()=>Object.values(S.own).some(o=>o.lv>=30),500],['r1','もっと深くへ','深さ1の夜を踏破する',()=>Object.values(S.rk).some(v=>v>=1),500],['r18','夜の底','6つの夜を深さ3で踏破する',()=>[0,1,2,3,4,5].every(i=>S.rk[i]>=3),3000]];
const NEG=[
{q:['ねえねえ、キミ何しに来たの？ 遊び？','あ、あの…どうして、わたしを倒すの…？','ほう。この我に膝をつかせるとは、何者だ？'],a:[['一緒に大騒ぎしに来た！',0],['怖がらせてごめんね',1],['あなたに見合う者だ',2]]},
{q:['ついてったら、何かいいことある？','つ、ついて行っても…いじめない…？','我を従えたいなら、相応の理由を示せ。'],a:[['毎晩がパーティーだよ',0],['ずっと隣で守るよ',1],['あなたの力が必要だ',2]]},
{q:['ボクの特技、当ててみて！','わたしなんて…何の役にも立たないよ…','我が力、いかほどと見る？'],a:[['腹踊りでしょ！',0],['いてくれるだけでいい',1],['この夜で一番だ',2]]}];
const PERS=['陽気','臆病','尊大'];
// 性格ごとの、勝ったときのひとこと／アジトでつついたときのひとこと
const WL=[['やったね！ もう一戦いく？','ほら、笑ったほうが勝つんだって！','いまの見た？ 見てたよね？'],['か、勝てた…。よかった…','足、まだ震えてます…','みんなが無事なら、それで…'],['当然の結果だ。','我が前に立つには、百年早い。','拍手はまだか？']];
const PL=[['ひまー！ 夜はまだ長いよ、出かけよう！','キミの賽の音、けっこう好きなんだ。','つっつくなら、おやつも持ってきて！'],['わっ…！ び、びっくりした…','ここは静かで、落ち着きます…','つぎの夜も、いっしょに行っていいですか…？'],['気安く触れるでない。……まあ、よい。','次の獲物は決めたのか？','退屈だ。賽を振れ。']];
const LINK=p=>{const e=p.map(i=>SP[i].e),u=new Set(e).size;return u===1?['一色染め','全ダメージ+30%',1.3]:u===2?['双刃','全ダメージ+12%',1.12]:['三色の夜','最大HP+15・勧誘+1',1]};

// 主の癖：[名前, 前半, 後半(HP半分以下)]
const GIM={70:['十二の鐘','札を1枚使うたびに、鐘がひとつ鳴る（ターンをまたいで続く）。12枚目の札は、効き目が3倍になる。そのかわり魔法がとけ、次のターンの手札は灰をかぶって、効き目が半分になる。そのターンに弱点を突くか奥義を使っていれば、灰はかぶらない','鐘が2つずつ鳴る'],71:['つぎはぎのお話','2ターンごとにページがめくれ、これまでの五夜の主の癖が、ひとつずつ現れる。属性と弱点も、そのお話の主のものになる。弱点を突くか奥義を使うと、そのターンのあいだページが破れ、癖が消える。倒しても、一度だけHP3割で立ち上がる。かわりに、こちらも一度だけ、倒れてもその場で立ち上がれる','二つのお話がまざる'],66:['寄り道の花','毎ターン、手札に「道草の花」がまざる。0コストでHPを回復できるが、使うたびに狼の足音が近づき、3つたまると次のターンに狼の一撃（攻撃の2.6倍）が来る。弱点を突くか奥義を使うと、足音がひとつ遠ざかる（1ターンに1回）','花が2枚になる'],67:['のびる鼻','次の行動の予告が、ときどき嘘になる。攻撃と言って守ったり、守ると言って攻撃したりする。嘘をつくたびに鼻がのび、受けるダメージが15%ずつ増える（4段まで）。弱点を突くか奥義を使うと、そのターンの本当の行動がわかる','予告はいつも嘘になる。裏を読めば、必ず当たる'],68:['満ち潮','毎ターン、水かさが1ずつ上がる。水かさ以下の数字の札は水に沈み、効き目が半分になる。6になったターンの終わりに大波（攻撃の2.4倍）が来て、また1に戻る。弱点を突くか奥義を使うと、水かさが2下がる（1ターンに1回）','2ずつ上がる'],69:['七つの椅子','硝子の棺に守られ、受けるダメージが半分になる。そのターンに使った札の数字の合計が、7か14か21ちょうどになると棺が開き、ターンの終わりまで1.5倍通る。弱点を突くか奥義を使うと、棺にひびが入り、そのターンは半減しない','棺が閉じているあいだ、受けるダメージが3分の1になる'],65:['飛び火','毎ターン、手札の1枚に火がつく。火のついた札は効き目が1.5倍になるが、使わずにターンを終えると、やけどのダメージを受ける。弱点を突くか奥義を使うと、火は消える','2枚に火がつく'],64:['闇夜','主が次に何をするかが見えない。攻撃の大きさも、溜めもわからない。弱点を突くか奥義を使うと光がさし、次のターンの終わりまで見えるようになる','手札の数字も見えなくなる'],63:['止まった針','ターンを終えても、出目は変わらず、使わなかった手札も残る（引けるのは5枚まで）。弱点を突くか奥義を使ったターンのあとだけ、時が動いて引き直せる','時を止めたまま終えるたびに、主の攻撃が8%上がる'],62:['子守うた','毎ターン、仲間が一人眠り、その仲間の札の効き目が半分になる。同じ仲間は続けて眠らない。弱点を突くか奥義を使うと、全員が目をさます','二人が眠る'],61:['発車時刻','ターンのはじめに、発車までの数字が3、2、1と減り、0になったターンの終わりに汽車が突っこむ（攻撃の2.6倍）。弱点の札を2枚使ったターンは、数字が進まない。発車のターンでも、ダウンさせれば止められる','数字が2から始まる'],60:['かくれんぼ','毎ターン、1〜6のどれかの数字に隠れる。見つけるまで、受けるダメージは半分。ちがう数字の札を使うと、上か下かを教えてくれる。同じ数字の札なら見つかり、そのターンはダメージが1.3倍通る。弱点を突くと、隠れた数字がわかる。奥義は必ず見つける','見つけるまで、受けるダメージが3分の1になる'],59:['満ち欠け','新月→半月→満月とめぐる。新月は受けるダメージが半分。満月は攻撃が1.4倍になるが、受けるダメージも1.5倍になる','満月が2ターン続く'],58:['焚書','ターンのはじめに、山札が1枚燃えて、この戦闘では使えなくなる。1枚燃えるごとに、主の攻撃が上がる。弱点を突いたターンのあとは燃えない','2枚ずつ燃える'],57:['封かん','毎ターン、手札の2枚が封筒に入り、何の札かわからなくなる（使うことはできる）。弱点を突くと、封が開く','4枚が封筒に入る'],56:['消音','1ターンに使える札は4枚まで。弱点を突くと音が戻り、そのターンは何枚でも使える','使える札が3枚までに減る'],55:['判決','毎ターン、数字が1つ言い渡される。その数字の札を使うと、最大HPの6%のダメージを受ける（倒れはしない）','言い渡される数字が2つに増える'],54:['見切り','同じ属性の札を続けて使うと、2枚目からダメージが半分になる。ほかの属性か、援の札をはさめば戻る','そのターンに一度使った属性は、すべて見切られる'],53:['おかわり','ターンの終わりに、使わなかった手札を1枚食べて、HPを回復する。使い切れば、回復しない','食べる手札が2枚に増える'],52:['めぐる木馬','札を使うたび、残りの手札の数字が1つ進む（6の次は1）','数字が2つずつ進む'],51:['花ざかり','毎ターン、HPが少し回復する。弱点か奥義を当てたターンは、回復しない','回復する量が増える'],50:['操り糸','毎ターン、手札1枚が糸で縛られて使えない。弱点を突くか奥義を使うと、糸はすべて切れる','毎ターン、手札2枚が縛られる'],11:['いかさま','毎ターン、手札1枚の数字がすり替わる（1つ増える）。弱点を突くか奥義を使うと種が割れ、次のターンはすり替わらない','2枚ずつすり替わる'],7:['凍る指先','毎ターン、手札1枚が凍る（コスト+1・共鳴しない）。弱点を突くか奥義を使うと、氷はすべて割れる','毎ターン、手札2枚が凍る'],19:['月蝕','3ターンごとに出目が隠れ、共鳴できない。弱点を突くか奥義を使うと、その場で月が戻る','2ターンごとに出目が隠れる'],3:['逆鱗','毎ターン、攻撃力が6%上がる。弱点を突くか奥義を使ったターンのあとは、上がらない','攻撃力の上がり方が12%になる'],30:['賽は投げられた','毎ターン、出目に応じて弱点が変わる。賽を「ひねる」と、弱点も変わる','さらに手札1枚が凍り、3ターンごとに出目が隠れる。弱点を突くか奥義を使うと、どちらも消える'],15:['羽の衣','毎ターン、最初に受けるダメージが半分になる。弱点の札なら、羽を貫いてそのまま通る','さらに引くカードが1枚減る。弱点を突くか奥義を使ったターンのあとは減らない']};
Object.assign(GIM,AGIM,LGIM);
// 今夜の掟（踏破済みの夜と、終わらない夜）
const LAW=[['共鳴の夜','共鳴カードの威力+50%。それ以外は-15%'],['黄金の夜','盤と戦闘のコイン2倍。敵のHP+15%'],['短い夜','戦闘の経験値+50%。夜明けまでのターン-2'],['強者の夜','敵の一部が強敵に。そのぶんお宝が増える']];
const lawIs=i=>S.run&&S.run.law===i;
// 敵の強さの倍率 [通常,強敵,主]（sim.jsで調整）
const EH=[1.2,1.25,1.2],EA=[2,1.7,1.15];

/* ===== 保存 ===== */
const KEY='midnight-dice-v1';let S;
const fresh=()=>({v:1,coin:100,m:2,q:[],talk:{},rk:{},sd:{},lost:{},it:{po:1,tw:1,sm:0,hg:0,mg:0,fr:0},own:{0:N(1),4:N(1),8:N(1)},party:[0,4,8],dex:{0:2,4:2,8:2},clear:0,a2:0,endless:0,run:null,snd:1,mus:1,fx:1,vib:1,so:0,gr:{},spd:1,intro:0,tut:{},st:{win:0,all:0,rec:0,fus:0,mv:0,res:0},tro:{}});
const N=lv=>({lv,xp:0,plus:0,ex:null});
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};
// 古い記録に足りない項目を補う
const norm=d=>{const f=fresh();for(const k of['q','talk','rk','gr','sd','lost'])d[k]=d[k]||f[k];d.a2=Math.min(A2K.length,Math.max(0,Math.floor(+d.a2)||0));if(d.mus==null)d.mus=d.snd;for(const k of['fx','vib','so'])if(d[k]==null)d[k]=f[k];d.it={mg:0,fr:0,...d.it};if(!d.m){d.m=2;if(d.run&&d.run.st===3)d.run.st=END}if(d.run)d.run={law:-1,hot:[],pm:{},dup:[],el:0,...d.run};return d};
try{const d=JSON.parse(localStorage.getItem(KEY));if(d&&d.v===1)S=norm(d)}catch(e){}
// 引き継ぎコード：記録を文字にする／読みもどす（こわれたコードは null）
const enc=()=>'MD1.'+btoa(unescape(encodeURIComponent(JSON.stringify(S))));
const dec=t=>{try{const j=decodeURIComponent(escape(atob(t.replace(/\s/g,'').replace(/^MD1\./,''))));if(/[<>]/.test(j))return null;const d=JSON.parse(j),ok=i=>Number.isInteger(+i)&&!!SP[i];if(d.v!==1||!Number.isFinite(d.coin)||!Array.isArray(d.party)||d.party.length!==3||new Set(d.party).size!==3||!d.party.every(i=>ok(i)&&d.own[i])||!Object.keys(d.own).every(i=>ok(i)&&Number.isFinite(d.own[i].lv)&&d.own[i].lv>0&&d.own[i].lv<=CAP)||!d.st||!d.dex||!d.tut||!d.tro)return null;if(d.run&&!(STAGES[d.run.st]&&STAGES[d.run.st].pool&&d.run.ns&&d.run.ns[d.run.pos]&&Number.isFinite(d.run.hp)))d.run=null;return norm(d)}catch(e){return null}};
S=S||fresh();
const dexN=()=>Object.values(S.dex).filter(v=>v===2).length;
const need=lv=>10+lv*9,CAP=60;
const disp=id=>((OW(id)||{}).lv>=8?'真・':'')+SP[id].n;
const skills=(id,o=OW(id)||N(1))=>{const a=SP[id].s.filter((_,i)=>i<3||(i===3&&o.lv>=4)||(i===4&&o.lv>=8));if(o.lv>=15)a.push(['z'+SP[id].e,1+id%6]);return o.ex?a.concat([o.ex]):a};
const pow=(id)=>{const o=OW(id);return (1+.1*(o.lv-1))*(1+.08*(SP[id].r-1))*(o.lv>=8?1.12:1)*(o.lv>=15?1.08:1)*(1+.06*o.plus)};
// 客演の札の強さ。Lvは夜に合わせて決まる
const gPow=lv=>(1+.1*(lv-1))*1.32*1.12*1.08;
const avgLv=()=>PT().reduce((a,i)=>a+OW(i).lv,0)/PT().length;
const maxHP=()=>Math.round(46+PT().reduce((a,i)=>a+7+OW(i).lv*3+SP[i].r*2,0)+(LINK(PT())[2]===1?15:0)+tr('hp')*12);
const deck=()=>{const a=HEROSK.map((s,i)=>({k:'h'+i,o:-1,s:s[0],pip:s[1],m:1+.1*(avgLv()-1)}));PT().forEach(id=>skills(id).forEach((s,i)=>a.push({k:id+':'+i,o:id,s:s[0],pip:s[1],m:pow(id)})));const r=S.run;if(r){const g=STAGES[r.st];if(g.gs!=null)g.gk.forEach((q,i)=>a.push({k:'g'+i,o:g.gs,s:q[0],pip:q[1],m:gPow(g.lv)}));for(const q of r.dup||[]){const k=a.find(z=>z.k===q);if(k)a.push({...k,k:q+'*'})}if(r.pm)a.forEach(k=>{if(r.pm[k.k])k.pip=r.pm[k.k]})}return a};
const sdesc=(k,m=1)=>{const s=SK[k],v=x=>Math.round(x*m),a=[];if(s.p)a.push(`${s.t==='all'?'全体に':s.t==='rnd'?'ランダムに':''}${v(s.p)}${s.h?'×'+s.h:''}ダメージ`);if(s.dp)a.push(`${s.t==='all'?'全体に':''}出目×${v(s.dp)}ダメージ`);if(s.bl)a.push(`防御${v(s.bl)}`);if(s.hl)a.push(`HP${v(s.hl)}回復`);if(s.mi)a.push('3ターン攻撃+40%');if(s.dr)a.push(`${s.dr}枚引く`);if(s.eg)a.push('エナジー+1');if(s.wk)a.push('敵全体の攻撃低下');if(s.po)a.push(`毒${v(s.po)}`);if(s.ls)a.push('半分を吸収');if(s.rr)a.unshift('出目を振り直す');if(s.bd)a.push('+防御の値');if(s.wl)a.push('必ず階段');if(s.xk)a.push('ダウンに2倍');if(s.ds)a.unshift('出目→この数字');if(s.cl)a.push('凍結と呪い解除');if(s.ug)a.push(`奥義+${s.ug}%`);if(s.fl)a.push('足音が近づく');if(s.ft)a.push('足音を遠ざける');if(s.tu)a.push('嘘を見やぶる');if(s.wv)a.push('潮を引かせる');if(s.op)a.push('棺を開く');if(s.be)a.push(`鐘を${s.be}つ進める`);if(s.pf)a.push('ページをめくる');return a.join('・')};
const ENV='<svg viewBox="0 0 100 90"><path d="M4 14h92v66H4z" fill="#efe4c8" stroke="#2a1d14" stroke-width="4"/><path d="M4 80l36-34M96 80L60 46M4 14l46 40 46-40" fill="none" stroke="#2a1d14" stroke-width="3.5"/><circle cx="50" cy="52" r="12" fill="#a51c26" stroke="#4d0b12" stroke-width="3"/></svg>';
const cardH=(k,big)=>{const s=SK[k.s];return `<span class="f" style="--e:${EL[s.e].c}">${k.o>=0?art(k.o,'',1):pic('hero','',1)}</span><span class="c">${big?big.cost:s.c}</span><span class="d">${die(k.pip)}</span>${big&&big.tag?`<span class="tg">${big.tag}</span>`:''}<span class="t${EN&&s.n.length>9&&s.n.includes(' ')?' w':!EN&&s.n.length>5?' lg':''}">${s.n}</span>${(x=>`<span class="x${!x.includes("<")&&x.length>(big?10:14)*(EN?1.6:1)?" s":""}">${x}</span>`)(big&&big.x?big.x:sdesc(k.s,k.m))}`};

/* ===== 音 ===== */
let AC,mg,mu,bus,bgmT,mode='hub',step=0,nt=0;
const initA=()=>{if(AC)return AC.state==='suspended'&&AC.resume();try{AC=new (window.AudioContext||window.webkitAudioContext)();mg=AC.createGain();mg.gain.value=.5;mg.connect(AC.destination);mu=AC.createGain();mu.gain.value=S.mus?.5:0;mu.connect(AC.destination);bus=mg;nt=AC.currentTime+.1;bgmT=setInterval(seq,60)}catch(e){AC=null}};
const osc=(f,t,d,ty='square',v=.12,f2,flt)=>{const o=AC.createOscillator(),g=AC.createGain();o.type=ty;o.frequency.setValueAtTime(f,t);if(f2)o.frequency.exponentialRampToValueAtTime(f2,t+d);g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0008,t+d);let n=o;if(flt){const b=AC.createBiquadFilter();b.type='lowpass';b.frequency.setValueAtTime(flt,t);b.Q.value=6;b.frequency.exponentialRampToValueAtTime(200,t+d);o.connect(b);n=b}n.connect(g);g.connect(bus);o.start(t);o.stop(t+d+.02)};
let nb;const noise=(t,d,v=.15,hp=5000)=>{if(!nb){nb=AC.createBuffer(1,AC.sampleRate*.5,AC.sampleRate);const a=nb.getChannelData(0);for(let i=0;i<a.length;i++)a[i]=Math.random()*2-1}const s=AC.createBufferSource(),g=AC.createGain(),b=AC.createBiquadFilter();s.buffer=nb;b.type='highpass';b.frequency.value=hp;g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0008,t+d);s.connect(b);b.connect(g);g.connect(bus);s.start(t);s.stop(t+d)};
const hz=n=>55*2**(n/12);
const TR={hub:{b:104,bs:[0,,,0,,3,,5,,,7,,10,,7,,-4,,,-4,,-1,,3,-2,,,-2,,2,5,7],ch:[[24,27,31,34],[20,24,27,31]]},board:{b:122,bs:[0,,0,12,,10,,7,3,,3,5,,7,,10,5,,5,17,,15,,12,7,,7,5,,3,2,],ch:[[24,27,31,34],[29,32,36,39]]},battle:{b:146,bs:[0,0,12,0,,0,10,0,3,0,12,0,,7,6,5,-4,-4,8,-4,,-4,6,,-2,-2,10,-2,,2,5,7],ch:[[24,27,30,34],[20,24,27,34]]},boss:{b:160,bs:[0,0,0,12,0,0,11,0,1,1,1,13,1,1,12,1,0,0,0,12,0,0,15,0,-2,-2,10,-2,-1,-1,11,-1],ch:[[24,27,31,35],[25,28,32,36]]}};
// 夜ごとに調・速さ・旋律を変える
const KEYS=[0,-3,2,-1,4,-5,1],RIFF=[7,5,3,11,9,13,7];
function seq(){if(!AC||AC.state!=='running'||document.hidden){if(AC)nt=AC.currentTime+.1;return}bus=mu;const T=TR[mode],sn=mode!=='hub'&&S.run?isNaN(S.run.st)?3:S.run.st:0,kz=KEYS[sn],hz=n=>55*2**((n+kz)/12),d=60/(T.b+(mode==='hub'?0:sn*1.5))/4;if(nt<AC.currentTime-.3)nt=AC.currentTime+.05;while(nt<AC.currentTime+.18){const i=step%32,q=i%16,b=T.bs[i];if(b!=null)osc(hz(b),nt,d*1.7,'sawtooth',.17,0,900);if(q%4===0&&(mode!=='hub'||q%8===0))osc(150,nt,.13,'sine',.4,42);if(q%8===4)noise(nt,.12,.16,1800);if(q%2===0||(mode!=='hub'&&Math.random()<.4))noise(nt,.035,.05,8000);if(q===3||q===6||(q===11&&mode!=='hub'))T.ch[i>>4].forEach(n=>osc(hz(n),nt,d*2.2,'triangle',.045));if(step%64>31&&[0,3,6,10,12].includes(q)&&mode!=='hub')osc(hz(T.ch[i>>4][(step*RIFF[sn]+(sn>>1)*(step>>3))%4]+12),nt,d*2,'square',.022);nt+=d;step++}bus=mg}
const sfx=(k)=>{if(!AC||!S.snd)return;const t=AC.currentTime;try{({tap(){osc(700,t,.05,'square',.08,1100)},hop(){osc(320,t,.08,'triangle',.25,620)},roll(){for(let i=0;i<7;i++)noise(t+i*.055,.03,.3,2500+i*300)},land(){osc(160,t,.2,'sine',.5,50);noise(t,.08,.2,900)},hit(){noise(t,.14,.4,700);osc(220,t,.14,'sawtooth',.2,60)},weak(){noise(t,.25,.5,500);osc(900,t,.3,'sawtooth',.2,90);osc(1400,t+.03,.2,'square',.1,300)},block(){osc(420,t,.15,'triangle',.3,300);noise(t,.05,.15,4000)},heal(){[0,4,7,12].forEach((n,i)=>osc(hz(36+n),t+i*.06,.2,'triangle',.18))},hurt(){osc(180,t,.25,'sawtooth',.3,45);noise(t,.2,.25,300)},all(){for(let i=0;i<9;i++){noise(t+i*.07,.12,.4,500+i*200);osc(300+i*60,t+i*.07,.1,'sawtooth',.14,80)}},win(){[0,3,7,12,15,19].forEach((n,i)=>osc(hz(36+n),t+i*.08,.35,'square',.11))},lose(){[12,8,5,0].forEach((n,i)=>osc(hz(24+n),t+i*.18,.4,'sawtooth',.14))},get(){[0,7,12,16].forEach((n,i)=>osc(hz(41+n),t+i*.07,.25,'square',.09))},wipe(){noise(t,.3,.25,1200)}})[k]()}catch(e){}};

/* ===== 共通UI ===== */
const $=(q,r=document)=>r.querySelector(q),$$=(q,r=document)=>[...r.querySelectorAll(q)];
const scr=$('#scr'),modal=$('#modal'),fx=$('#fx'),app=$('#app');
const sleep=ms=>new Promise(r=>setTimeout(r,ms/S.spd));
const rnd=n=>Math.floor(Math.random()*n),pick=a=>a[rnd(a.length)],d6=()=>1+rnd(6),shuf=a=>{for(let i=a.length;i>1;){const j=rnd(i--);[a[i],a[j]]=[a[j],a[i]]}return a};
const rs=t=>{const st=[['var(--pp)','var(--ink)'],['var(--lt)','#f1e6cf'],['var(--acc)','var(--on)'],['var(--pp)','var(--ink)'],['var(--lt)','#e2b250']];return `<span class="rs" role="text" aria-label="${t}">${(a=>EN?`<span>${a.map(x=>x===' '?'</span><span>':x).join('')}</span>`:a.join(''))([...t].map((ch,i)=>{if(EN&&ch===' ')return ch;const s=st[(i*3+ch.charCodeAt(0))%5];return `<b style="background:${s[0]};color:${s[1]};transform:rotate(${[-7,4,-3,8,-5][(i+ch.charCodeAt(0))%5]}deg) scale(${[1,.86,1.1,.94][(i*3+t.length)%4]})">${ch}</b>`}))}</span>`};
// 背景：キャラクターの絵と同じ、霧の夜の街。c='bt'は戦闘（石畳が見える位置）、'dim'は一覧用の暗め
const FEA='<svg viewBox="0 0 60 20" aria-hidden="true"><path d="M1 14Q14 3 32 3q16 0 27 5-9 7-24 9-14 2-22-2zM1 14l32-5" fill="#14121c" stroke="#4a4660" stroke-width=".8"/></svg>';
// 横画面の配置（land.css）を使うか。スマホは横に向けたとき、パソコンはいつも（設定で縦長にもできる）。Zはパソコンでの拡大率
const LQ='(orientation:landscape) and (max-height:560px) and (min-width:520px)',PC=()=>matchMedia('(hover:hover) and (pointer:fine) and (orientation:landscape) and (min-width:760px) and (min-height:561px)').matches,LS=()=>PC()?!S.pv:matchMedia(LQ).matches;
let Z=1;const fit=()=>{const p=PC()&&!S.pv,h=document.documentElement;Z=p?Math.min(innerHeight/430,innerWidth/760):1;h.classList.toggle('pc',p);h.style.setProperty('--z',Z);document.getElementById('land').media=p?'all':LQ};
fit();addEventListener('resize',fit);
const bg=(c='')=>`<div class="bg ${c}"><i class="ct"></i><i class="tn"></i><i class="fg"></i>${[0,1,2,3,4,5,6].map(i=>`<b class="em" style="left:${(i*37+8)%96}%;animation-delay:${-i*1.7}s;animation-duration:${8+i%3*3}s"></b>`).join('')}${[0,1].map(i=>`<b class="fe" style="animation-delay:${-i*9-3}s">${FEA}</b>`).join('')}</div>`;
app.style.setProperty('--city',`url(${PIC.bg})`);
const theme=(i,hb)=>{const s=STAGES[i];app.style.setProperty('--acc',s.a);app.style.setProperty('--on',s.o);app.style.setProperty('--pop','#d9a441');const p=!hb&&PIC['bg_'+i];app.style.setProperty('--city',`url(${p||PIC.bg})`);app.classList.toggle('own',!!p)};
const ACT={};let lpT=0;
document.addEventListener('click',e=>{initA();if(locked)return;const b=e.target.closest('[data-a]');if(!b||b.disabled)return;const f=ACT[b.dataset.a];if(lpT===2){lpT=0;return}if(f){sfx('tap');f(b.dataset.v,b)}});
const el=(h,par,ms)=>{const d=document.createElement('div');d.innerHTML=h;const n=d.firstElementChild;par.append(n);if(ms)setTimeout(()=>n.remove(),ms);return n};
const toast=t=>{$$('.toast',fx).forEach(n=>n.remove());el(`<div class="toast">${t}</div>`,fx,1500)};
const buzz=p=>{if(S.vib)try{navigator.vibrate&&navigator.vibrate(p)}catch(e){}};
const shake=()=>{buzz(35);if(!S.fx)return;app.classList.remove('shake');void app.offsetWidth;app.classList.add('shake')};
// 光る演出：続けて出すと、ちらついて見えるので、間をあける
let flT=0;const flash=()=>{const t=performance.now();if(S.fx&&t-flT>600){flT=t;el('<div class="flash"></div>',fx,330)}};
const wipe=async f=>{const w=$('#wipe');w.className='a';w.style.pointerEvents='auto';sfx('wipe');$$('i',w).forEach((n,i)=>n.style.animationDelay=i*.03+'s');await new Promise(r=>setTimeout(r,440));f();const pw=picWait(document.body);if(pw){const t=setTimeout(()=>{w.dataset.t='絵を読み込んでいます'},500);await pw;clearTimeout(t);delete w.dataset.t}w.className='b';await new Promise(r=>setTimeout(r,300));w.style.pointerEvents='';setTimeout(()=>{if(w.className==='b')w.className=''},200)};
let locked=0;const cutin=async(id,t)=>{locked++;el(`<div class="cut"><div class="st"></div>${id>=0?art(id,'',1):''}<b>${t}</b></div>`,fx,860);sfx('weak');await sleep(700);locked--};
const showDie=async n=>{locked++;sfx('roll');const d=el(`<div class="bigd">${die(d6())}</div>`,fx);for(let i=0;i<5;i++){await sleep(70);d.innerHTML=die(d6())}d.innerHTML=die(n);sfx('land');await sleep(480);d.remove();locked--};
let res_=null,keep_=false;
const ask=(h,o,cl='')=>new Promise(r=>{keep_=false;modal.innerHTML=`<div class="ov ${cl}">${h}${o.map((b,i)=>b?`<button class="btn ${b.c||''}" data-a="ans" data-v="${i}" ${b.off?'disabled':''}>${b.t}${b.s?`<small>${b.s}</small>`:''}</button>`:'').join('')}</div>`;modal.classList.add('on');res_=r});
ACT.ans=v=>{const r=res_;if(!r)return;res_=null;if(keep_)return r(+v);modal.classList.remove('on');modal.innerHTML='';r(+v)};
// 会話：台詞だけを入れ替え、画面は作り直さない（作り直すとチラつく）
const say=async(who,lines,ttl)=>{let n=0;for(const t of lines){n++;const h=`${t}${ttl?`<i class="pgn">${n}/${lines.length}</i>`:''}`;await new Promise(r=>{if(n>1&&$('.dlg .box',modal))$('.box',modal).innerHTML=h;else{modal.innerHTML=`<div class="ov dlg ${ttl?'tal':''}" data-a="ans" data-v="0">${ttl?`<div class="tlt"><small>${ttl[0]}</small>${ttl[1]}</div>`:''}<div class="who">${who<0?NAVI:art(who)}</div><div class="nmw">${who<0?'ダイス卿':SP[who].n}</div><div class="box">${h}</div></div>`;modal.classList.add('on')}keep_=n<lines.length;res_=r})}};
// 掛け合い：全員を並べておき、話し手だけを明るくする。c=[[話し手,台詞]…]（話し手-2は語り）
const scene=async(c,ttl,bs)=>{const ids=[...new Set(c.map(q=>q[0]))].filter(i=>i>=0).sort((a,b)=>(SP[a].r>4||a===bs)-(SP[b].r>4||b===bs)),n=ids.length,ow=PIC['bg_'+Object.keys(STAGES).find(k=>STAGES[k].n===ttl[1])];modal.innerHTML=`<div class="ov dlg scn${ow?' own':''}"${ow?` style="--city:url(${ow})"`:''} data-a="ans" data-v="0"><div class="tlt"><small>${ttl[0]}</small>${ttl[1]}</div><button class="skp" data-a="ans" data-v="9">とばす</button><div class="cast">${ids.map((i,q)=>`<div data-w="${i}" style="left:${n<2?20:-12+q*(56/(n-1))}%">${art(i)}</div>`).join('')}</div><div class="nmw"></div><div class="box"></div></div>`;modal.classList.add('on');
const pw=picWait(modal,6000);if(pw){modal.classList.add('wt');await pw;modal.classList.remove('wt')}
for(let k=0;k<c.length;k++){const [w,t]=c[k],m=$('.nmw',modal);$$('.cast>div',modal).forEach(d=>d.classList.toggle('on',+d.dataset.w===w));m.style.visibility=w<0?'hidden':'';m.textContent=w<0?'語り':SP[w].n;$('.box',modal).innerHTML=`${t}<i class="pgn">${k+1}/${c.length}</i>`;$('.box',modal).classList.toggle('nar',w<0);const v=await new Promise(r=>{keep_=k<c.length-1;res_=r});if(v===9){keep_=false;modal.classList.remove('on');modal.innerHTML='';return}}};
const tut=async(k,lines)=>{if(S.tut[k])return;S.tut[k]=1;save();await say(-1,lines)};
const note=(t,h,btn='次へ')=>ask(`<div class="mt">${rs(t)}</div><div class="pane">${h}</div>`,[{t:btn,c:'r'}]);
const trophies=()=>{for(const t of TRO)if(!S.tro[t[0]]&&t[3](S.st)){S.tro[t[0]]=1;S.coin+=t[4];setTimeout(()=>{toast(`実績「${t[1]}」 +${t[4]}枚`);sfx('get')},300)}save()};
// 合体で手放したときのLv。もう一度手に入れると、このLvで戻る
const lostLv=id=>S.own[id]?0:Math.min(CAP,Math.floor(+S.lost[id])||0);
const gain=(id,lv)=>{ // 仲間入り（重複は共鳴）
 S.dex[id]=2;const o=S.own[id];if(o){if(o.plus<5){o.plus++;return `${SP[id].n}との共鳴が+${o.plus}になった！（威力アップ）`}S.coin+=100;return `共鳴は最大。かわりにコイン100枚を得た`}const b=lostLv(id),L=Math.min(CAP,Math.max(1,lv,b));S.own[id]=N(L);S.lost[id]=0;return b?`${SP[id].n}が、${L>b?'さらに強くなって':'別れたときの強さのまま'}帰ってきた！（Lv${L}）`:`${SP[id].n}（Lv${L}）が仲間になった！`};
const addXP=(id,x)=>{const o=S.own[id],a=o.lv,b=skills(id,o).length;o.xp+=x;while(o.lv<CAP&&o.xp>=need(o.lv)){o.xp-=need(o.lv);o.lv++}if(o.lv>=CAP)o.xp=0;return{id,a,b:o.lv,nw:skills(id,o).length>b?SK[a<15&&o.lv>=15?'z'+SP[id].e:SP[id].s[o.lv>=8&&a<8?4:3][0]].n:''}};
const lvRow=u=>{const o=S.own[u.id];return `<div class="lvup">${art(u.id,'',1)}<div style="flex:1">${disp(u.id)} <span class="n">Lv${o.lv}</span>${u.b>u.a?' <b style="color:#e2b250">UP！</b>':''}<div class="bar xp"><i style="width:${o.xp/need(o.lv)*100}%"></i></div>${tAv(u.b)>tAv(u.a)&&talkOK(u.id)?`<span style="color:#e2b250">夜話・${TN[tAv(u.b)-1]}が聞けるようになった</span><br>`:''}${u.nw?`<span style="color:#e2b250">新カード「${u.nw}」${u.a<8&&u.b>=8?'・覚醒！':''}</span>`:''}</div></div>`};

/* 長押しでカードの詳細 */
const KW=s=>[s.e<5&&`<b>${EL[s.e].n}属性</b>：${EL[(s.e+4)%5].n}の敵の弱点を突ける。${EL[s.e].n}の敵には半減`,s.bl&&'<b>防御</b>：次の自分のターンまで、受けるダメージを肩代わりする',s.po&&'<b>毒</b>：敵の行動前に、その数字ぶんのダメージ。毎ターン2ずつ減る',s.mi&&'<b>攻撃UP</b>：3ターンのあいだ威力+40%',s.wk&&'<b>弱体</b>：2ターンのあいだ、敵の攻撃力-30%',s.ls&&'<b>吸収</b>：与えたダメージの半分だけ回復',s.dp&&'<b>出目×</b>：いまのサイコロの目が大きいほど強い',s.wl&&'<b>必ず階段</b>：どの数字のあとでも階段がつながる'].filter(Boolean).map(t=>`<p>${t}</p>`).join('');
const cinfo=k=>{const s=SK[k.s];return ask(`<div class="mt">${rs(s.n)}</div><div class="pane cinf"><div class="gc">${cardH(k)}</div><div><p><b>${sdesc(k.s,k.m)}</b></p><p>コスト ${s.c}　数字 ${k.pip}<br>持ち主 ${k.o<0?'怪盗':disp(k.o)}</p>${KW(s)}</div></div>`,[{t:'とじる'}])};
ACT.cinfo=v=>{const [o,i]=v.split(':'),k=skills(+o)[i];cinfo({s:k[0],pip:k[1],o:+o,m:pow(+o)})};
let lpH=0;const lpOff=()=>{clearTimeout(lpH);lpH=0};
document.addEventListener('pointerdown',e=>{lpT=0;lpOff();const c=e.target.closest('.gc[data-a=card],.gc[data-a=mv]');if(!c||locked||modal.classList.contains('on')||(B?B.busy:busy))return;const x=e.clientX,y=e.clientY;lpT=1;lpH=setTimeout(()=>{const k=c.dataset.a==='card'?B&&!B.busy&&B.h.find(q=>q.u===+c.dataset.v):!busy&&S.run&&deck().find(q=>q.k===c.dataset.v);if(!k||!c.isConnected){lpT=0;return}lpT=2;buzz(20);cinfo(k)},430)});
for(const t of['pointerup','pointercancel','scroll'])document.addEventListener(t,()=>{lpOff();if(lpT===2)setTimeout(()=>{if(lpT===2)lpT=0},60)},true);
document.addEventListener('contextmenu',e=>{if(!e.target.closest('textarea'))e.preventDefault()});
