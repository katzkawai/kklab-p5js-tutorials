# p5.js Tutorial — Game Portfolio

書籍『p5.js 包括的チュートリアル ── 初心者から上級者まで ──』(河合勝彦著)
の応用編で作成した 5 種類のゲームのソースコードです。
すべて p5.js (v1.11.0) ベースで、ブラウザだけで動作します。

## 公開ページ (GitHub Pages)

- **作品ポータル:** <https://katzkawai.org/kklab-p5js-tutorials/>
  (フォールバック: <https://katzkawai.github.io/kklab-p5js-tutorials/>)

### 各ゲーム

| 章 | ゲーム | 公開URL | 操作 |
|---|---|---|---|
| 第14章 | Pong | <https://katzkawai.org/kklab-p5js-tutorials/14-pong/> | `W/S` と `↑/↓` |
| 第15章 | Snake | <https://katzkawai.org/kklab-p5js-tutorials/15-snake/> | `↑↓←→` |
| 第16章 | Breakout | <https://katzkawai.org/kklab-p5js-tutorials/16-breakout/> | `←→` |
| 第17章 | Space Shooter | <https://katzkawai.org/kklab-p5js-tutorials/17-shooter/> | `←→` と `SPACE` |
| 第18章 | Falling Puzzle | <https://katzkawai.org/kklab-p5js-tutorials/18-puzzle/> | `←↓→` `↑`(回転) `SPACE`(ハードドロップ) |

各ゲームは <https://katzkawai.github.io/kklab-p5js-tutorials/{14-pong,15-snake,16-breakout,17-shooter,18-puzzle}/>
からもアクセス可能です。ヘッドレスChromeで動作確認済み (2026-05-17)。

## ローカルで動かす

```bash
git clone https://github.com/katzkawai/kklab-p5js-tutorials.git
cd kklab-p5js-tutorials
python3 -m http.server 8000
# ブラウザで http://localhost:8000/ を開く
```

`file://` で直接開いても動作しますが、画像や音声を追加する場合は
ローカル Web サーバ経由でアクセスしてください。

## ディレクトリ構成

```
.
├── index.html        # 作品ポータル(5ゲームへのリンク)
├── 14-pong/
│   ├── index.html
│   └── sketch.js
├── 15-snake/
├── 16-breakout/
├── 17-shooter/
└── 18-puzzle/
```

## 参考

各ゲームの実装で参考にした文献・サイト:

- Bushnell, N., Alcorn, A. (1972). *Pong*, Atari Inc.
- Bushnell, N., Bristow, S. (1976). *Breakout*, Atari Inc.
- 西角 友宏 (1978). *Space Invaders*, タイトー.
- Nokia (1997). *Snake*, included with Nokia 6110.
- Pajitnov, A. (1984). *Tetris*.
- p5.js Reference. <https://p5js.org/reference/>
- MDN ``2D breakout game''.
  <https://developer.mozilla.org/ja/docs/Games/Tutorials/2D_Breakout_game_pure_JavaScript>
- Daniel Shiffman, *The Coding Train*. <https://thecodingtrain.com/>

## ライセンス

MIT License (LICENSE ファイルを参照)。
p5.js 自体は LGPL ライセンスで配布されている第三者ライブラリです。

## 著者

- **河合 勝彦** (Katsuhiko Kawai)
- 名古屋市立大学大学院 経済学研究科
- <kkawai@econ.nagoya-cu.ac.jp>
