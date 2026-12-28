# 真夜中ダイス（個人用）の作業メモ

このリポジトリは個人用・公開。販売版は別の非公開リポジトリと別のチャットで扱うので、ここには販売の情報を書かない。
返答は日本語で簡潔に。main へ直接 push してよい（PR は不要）。鍵や個人の情報は入れない。

- 作業は `game/`。`sh build.sh` で `midnight-dice.html`・`art/`・`sw.js` ができる。直接書きかえない
- 日本語の文を足したら `node tr.js list` で未訳を見て、`en/<元ファイル>.tsv` に「日本語<TAB>英語」を足す
- 全試験は `bash all.sh`（約9分、4本並列。流している間はビルドしない）。`r3.txt:ERR test` と a11 の「停止中の表示」は想定内。r5 は混雑で時間切れになることがあり、`node pwa_t.js` 単独で確かめる
- 難しさは `node sim.js '{"st":"s16","camp":1}' 回数 greedy|smart` で測る。外伝の目標は greedy（大雑把）約25%、smart（上手）との差はなるべく大きく。主の強さは `f_battle.js` の `SBM`

## 設定資料集（book/）
- `book/index.html` は自動生成。キャラ・夜・設定メモ（docs/）を変えたら `cd game && python3 mkbook.py && node mkbook.js` で作り直す。見た目は `game/book.html`。
- 第三幕の主の絵は、まだゲームに入れていないので `book/a3/`（n120〜n125）。組み込むときに `game/img/` へ移す。
- 絵は `art/` をそのまま使い、一覧用の小さい絵だけ `book/t/` に置く。`sh build.sh` のあとに実行する（絵の版の番号を `b0_img.js` から読むため）。
- Artifact版は `../art/` を `art/` に置きかえた index.html と、`t/`・`art/` を一緒に送る。
