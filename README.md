# 真夜中ダイス（midnight-dice）

![真夜中ダイス](cover.jpg)

**▶ [ブラウザで遊ぶ](https://kenkenpappa104-ctrl.github.io/midnight-dice/)**（無料、登録不要。本体は約1MB、絵は約13MBで、遊びながら読み込みます）

**▶ [Play in English](https://kenkenpappa104-ctrl.github.io/midnight-dice/?lang=en)** (free, no sign-up, about 1 MB to start, plus 13 MB of art loaded as you play)

日本語と英語で遊べます。表紙の右上のボタンか、「設定」で切り替えます。記録はどちらの言語でも共通です。

記録は、遊んだスマホのブラウザに保存されます。

スマホを横に向けると、横向き用の画面に切り替わります。遊んでいる途中で回しても続けられます。
パソコンでは、はじめから横長の画面で開きます。「設定」→「画面の形」で縦長にもできます。

**ホーム画面に追加**すると、アプリのように全画面で開き、電波がなくても遊べます。やり方は、ゲームの「設定」→「ホーム画面に追加」で見られます。

すごろく、キャラクターの収集と育成、カードバトルを組み合わせた、スマホ向けのゲームです。
完成品は `midnight-dice.html` と、絵の入った `art/` です。2つを同じ場所に置いて、ブラウザで開くと遊べます。
1ファイルだけで持ち運びたいときは、`game` で `sh build.sh one` を実行すると、絵も中に入った `midnight-dice-one.html` ができます。

## 構成

| 場所 | 内容 |
|---|---|
| `midnight-dice.html`、`art/` | 完成品の本体と絵。どちらも `game/build.sh` で作る（`art/` は `game/img/*.webp` の写し） |
| `game/b1_pic.js`、`game/mkimg.py` | 絵の読み込み（題字を先に、残りは裏で読み、場面の絵がそろうまで幕を閉じて待つ）と、絵の一覧作り |
| `game/a_head.html`、`game/skin.css` | 画面の土台と見た目 |
| `game/b_art.js` | アイコンと絵の表示 |
| `game/c2_story.js`、`game/c3_talk.js` | 物語、依頼、夜話（番号0〜71）、外伝 |
| `game/c4_act2.js` | 第二幕の夜と会話 |
| `game/c5_book.js` | 第二幕の道中の36体（設定、夜話、仮の絵）。夜話は、ほかの主と客演を足して全123体で492話 |
| `game/c6_alt.js` | 外伝17〜22「破りすてた下書き」（六人の主の札・癖の説明・夜話・会話。癖の動きは `f_battle.js` の alt* ） |
| `game/c7_last.js` | 外伝23〜28「おしまいの、つづき」（六人の主の札・癖の説明・夜話・会話） |
| `game/c_data.js` | カード、ノクト、ステージなどのデータと共通処理 |
| `game/d_hub.js`、`game/e_board.js`、`game/f_battle.js` | アジト、すごろく、カードバトル |
| `game/g_pwa.js`、`game/pwa.py` | ホーム画面への追加と、電波なしで遊ぶ仕組み。`manifest.webmanifest` と `sw.js` は `build.sh` が作る |
| `game/en/*.tsv`、`game/en.css` | 英語の対訳表（日本語、タブ、英語）と、英語のときの見た目 |
| `game/tr.js`、`game/boot.js` | 対訳表から差し替え表を作る道具と、起動時に言語を決める部分 |
| `game/icon.py`、`icons/` | アプリのアイコン |
| `game/img/` | 元の絵（jpg）と、切り抜いた絵（webp） |
| `game/cut.py`、`game/addfix.py` | 絵の切り抜きと手直し |
| `game/plate.py` | 背景が共通の絵から背景だけを復元し、細部の切り抜きに使う |
| `docs/` | 絵の指示文 |

## 作り方

```sh
cd game
sh build.sh
```

Python 3 と Pillow、Node.js と acorn（`npm i acorn`）が必要です。

日本語の文を足したり直したりすると、作るときに「訳のない文」の数が出て、`game/en/miss.txt` に並びます。
`game/en/` の対訳表に英語を足してください（`⟦0⟧` は数や名前が入る場所）。足すまでは、英語版でもその文だけ日本語で出ます。

絵の切り抜き（`python3 cut.py n43` など）には、ほかに numpy、scipy、onnxruntime と、
切り抜き用モデル `isnet-anime.onnx` が必要です。モデルは入れていないので、`/tmp/isnet-anime.onnx` に置いてください。

`gen_art.js` と `ring.py` は、昔の仮の絵を作るためのものです。実行すると本番の絵を上書きするので、使わないでください。

## 試験

Node.js と Playwright（Chromium）が必要です。`game` の中で実行します。

| 命令 | 内容 |
|---|---|
| `node art_t.js` | 別ファイルの絵（遅い回線、読み込みの失敗、電波なし、前の版からの更新） |
| `node flick_t.js m`・`l` | ちらつき（画面を1コマずつ録り、一瞬だけ別の絵や白一色になるコマを探す） |
| `node flick2_t.js 40` | お知らせの箱が、開いてから閉じるまでに一瞬消えないか |
| `node read_t.js m ja 0` | 文字の読みやすさの一覧（背景との明暗差、隠れ、重なり）。`m`・`s`・`l` は画面の大きさ、`ja`・`en`、`0` は画面と盤、`1`〜`3` は主との戦い。目で見て判断するための道具で、合否は出ない |
| `node land_t.js` | 横向きの画面（スマホ4つとパソコン2つの大きさ、途中で回す操作） |
| `node en_t.js` | 英語版（日本語の残り、文字のはみ出し、主28体との戦い、切り替えと記録） |
| `node t3.js` | スマホ3機種を想定した実際のタップ操作 |
| `node t4.js`、`node t9.js` | 戦闘の再開、以前のセーブの引き継ぎ |
| `node t15.js`、`node bp2.js`、`node yb.js` | 機能一式、集める機能と敗北画面、夜話 |
| `node lost_t.js` | 合体で手放した仲間が、もとのLvで戻るか |
| `node alt_look.js`、`node alt_look.js "s22 s23 s24 s25 s26 s27"` | 外伝17〜28の主の状態表示が、小さい画面・横画面・英語で収まるか |
| `node side_t.js`、`node side_t.js s1 s2`、`node side_t.js s3 s4`、`node side_t.js s5 s6 s7`・`s8 s9`・`s10 s11 s15`・`s12 s13 s14`・`s16 s17 s18`・`s19 s20 s21`・`s22 s23`・`s24 s25`・`s26 s27` | 外伝（固定編成、会話、主、報酬） |
| `node act_t.js` | 第一幕の幕開けと幕切れの会話、主の癖の対処法、読み返し |
| `node act2_t.js t0`（t0〜t5） | 第二幕（客演、盤の仕掛け、主の癖、会話、報酬） |
| `node pre_t.js` | 本編と終わらない夜の、主の前の会話 |
| `node bg_t.js s0` | 専用背景（本編は 0〜5、第二幕は t0〜t5、外伝は s0〜s27。取り込みは `python3 addbg.py s0 元画像`） |
| `node say_t.js` | 会話を進めたときのチラつき |
| `node pwa_t.js` | インストール、電波なしでの起動、更新 |
| `node chk50.js`、`node look52.js`、`node look54.js`、`node look56.js` | 全114体のデータと文字切れ |
| `node nb_t.js` | 第二幕の道中の36体（出会い、合体と召喚の開放、新しい札、画面） |
| `node brush_t.js` | 出撃の三つのタブ、おまかせ、終わらない夜の影、第二幕の深さ、札とボタンの重なり |
| `node tour.js`、`node tour2.js` | 全画面を大小2つの大きさで撮影（目で確かめる用） |
| `node load.js` | 起動と画面切り替えの速さ |
| `sh shad.sh 80` | 終わらない夜の影ごとの勝率 |
| `node sim.js '{}' 30` | 自動プレイでの難度確認 |

`t15.js` に出る `ERR test` は、わざと起こした不具合です。
