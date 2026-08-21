# 図書館謎 2025

ポスター企画として制作した図書館謎を、Tom Etoile Studio 用に再構成するための移植版です。

## 方針

* 月別企画としてではなく、Stage 01〜06 の作品として扱う
* ストーリー仕立てに変更できるよう、`story-panel` を用意する
* ヒントは `hints.html` に分離する
* 問題画像は、将来的に `assets/` に切り抜き画像を置いて差し替える

## ファイル

```text
libnazo\\\_2025/
├─ index.html
├─ hints.html
├─ style.css
├─ script.js
├─ README.md
└─ assets/
   └─ README.md
```

# assets

ポスターから切り抜いた謎画像をここに置く想定です。

現在の `index.html` は、元ページで参照されていた画像URLを仮に使用しています。
ローカル管理に切り替える場合は、以下のような名前で配置して `src` を差し替えてください。

* `stage-01.png`
* `stage-02.png`
* `stage-03.png`
* `stage-04.png`
* `stage-05.png`
* `stage-06.png`

