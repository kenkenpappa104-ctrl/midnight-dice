# 真夜中ダイス（midnight-dice）

![真夜中ダイス](cover.jpg)

**▶ [ブラウザで遊ぶ](https://kenkenpappa104-ctrl.github.io/midnight-dice/)**（無料、登録不要。約14MBを読み込みます）

記録は、遊んだスマホのブラウザに保存されます。

スマホを横に向けると、横向き用の画面に切り替わります。遊んでいる途中で回しても続けられます。
パソコンでは、はじめから横長の画面で開きます。「設定」→「画面の形」で縦長にもできます。

**ホーム画面に追加**すると、アプリのように全画面で開き、電波がなくても遊べます。やり方は、ゲームの「設定」→「ホーム画面に追加」で見られます。

すごろく、キャラクターの収集と育成、カードバトルを組み合わせた、スマホ向けのゲームです。
完成品は `midnight-dice.html` の1ファイルだけで、ブラウザで開くと遊べます。

## 構成

| 場所 | 内容 |
|---|---|
| `midnight-dice.html` | 完成品。`game/build.sh` で作る |
| `game/a_head.html`、`game/skin.css` | 画面の土台と見た目 |
| `game/b_art.js` | アイコンと絵の表示 |
| `game/c2_story.js`、`game/c3_talk.js` | 物語、依頼、夜話（番号0〜71）、外伝 |
| `game/c4_act2.js` | 第二幕の夜と会話 |
| `game/c5_book.js` | 第二幕の道中の36体（設定、夜話、仮の絵）。夜話は全108体で432話 |
| `game/c_data.js` | カード、ノクト、ステージなどのデータと共通処理 |
| `game/d_hub.js`、`game/e_board.js`、`game/f_battle.js` | アジト、すごろく、カードバトル |
| `game/g_pwa.js`、`game/pwa.py` | ホーム画面への追加と、電波なしで遊ぶ仕組み。`manifest.webmanifest` と `sw.js` は `build.sh` が作る |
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

Python 3 と Pillow が必要です。

絵の切り抜き（`python3 cut.py n43` など）には、ほかに numpy、scipy、onnxruntime と、
切り抜き用モデル `isnet-anime.onnx` が必要です。モデルは入れていないので、`/tmp/isnet-anime.onnx` に置いてください。

`gen_art.js` と `ring.py` は、昔の仮の絵を作るためのものです。実行すると本番の絵を上書きするので、使わないでください。

## 試験

Node.js と Playwright（Chromium）が必要です。`game` の中で実行します。

| 命令 | 内容 |
|---|---|
| `node land_t.js` | 横向きの画面（スマホ4つとパソコン2つの大きさ、途中で回す操作） |
| `node t3.js` | スマホ3機種を想定した実際のタップ操作 |
| `node t4.js`、`node t9.js` | 戦闘の再開、以前のセーブの引き継ぎ |
| `node t15.js`、`node bp2.js`、`node yb.js` | 機能一式、集める機能と敗北画面、夜話 |
| `node lost_t.js` | 合体で手放した仲間が、もとのLvで戻るか |
| `node side_t.js`、`node side_t.js s1 s2`、`node side_t.js s3 s4`、`node side_t.js s5 s6 s7`・`s8 s9`・`s10 s11 s15`・`s12 s13 s14` | 外伝（固定編成、会話、主、報酬） |
| `node act_t.js` | 第一幕の幕開けと幕切れの会話、主の癖の対処法、読み返し |
| `node act2_t.js t0`（t0〜t5） | 第二幕（客演、盤の仕掛け、主の癖、会話、報酬） |
| `node pre_t.js` | 本編と終わらない夜の、主の前の会話 |
| `node bg_t.js s0` | 専用背景（本編は 0〜5、第二幕は t0〜t5、外伝は s0〜s15。取り込みは `python3 addbg.py s0 元画像`） |
| `node say_t.js` | 会話を進めたときのチラつき |
| `node pwa_t.js` | インストール、電波なしでの起動、更新 |
| `node chk50.js`、`node look52.js`、`node look54.js`、`node look56.js` | 全108体のデータと文字切れ |
| `node nb_t.js` | 第二幕の道中の36体（出会い、合体と召喚の開放、新しい札、画面） |
| `node brush_t.js` | 出撃の三つのタブ、おまかせ、終わらない夜の影、第二幕の深さ、札とボタンの重なり |
| `node tour.js`、`node tour2.js` | 全画面を大小2つの大きさで撮影（目で確かめる用） |
| `node load.js` | 起動と画面切り替えの速さ |
| `sh shad.sh 80` | 終わらない夜の影ごとの勝率 |
| `node sim.js '{}' 30` | 自動プレイでの難度確認 |

`t15.js` に出る `ERR test` は、わざと起こした不具合です。
