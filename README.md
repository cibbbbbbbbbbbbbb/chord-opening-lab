# Chord Opening Lab｜開頭四和弦實驗室

新年第一首歌，開頭 4 顆怎麼下？選調性與開場風格，立刻得到 4 顆和弦、級數、組成音，還能換算變調夾：用熟悉的指型，彈到目標調。

Pick a key and an opening style to get four opening chords with roman numerals and chord tones, plus a capo helper so familiar shapes can sound in your target key.

## 功能 / Features
- 12 調 × 4 種開場：流行開場 I-V-vi-IV、懷舊搖擺 I-vi-IV-V、抒情先行 vi-IV-I-V、明亮副歌感 IV-I-V-vi
- 和弦名、級數、組成音一次看清；瀏覽器播放（Web Audio）、複製進行、截圖表
- 變調夾換算：指型調＋夾格數→實際音高；目標調→建議夾格（0–7 格內才建議）
- 純前端、無後端、不收集資料 / Pure front-end, no backend, no data collection

## 快速開始 / Quick start
```bash
npm test        # 15 tests
npm run demo    # C流行 / G懷舊 / Eb抒情 + 變調夾範例
```
開啟 `index.html` 即可互動試玩。Open `index.html` for the interactive demo.

## 範例 / Example
```js
import { opening, capoFor } from "./src/opening.js";
opening("C", "pop").copyText; // C 調 流行開場開頭：C → G → Am → F
capoFor("D", "C").text;       // 用 C 調指型、變調夾第 2 格，實際音高是 D 調。
```

## 教學 / Tutorial
中文教學見 [docs/tutorial-zh-TW.md](docs/tutorial-zh-TW.md)：四種開場怎麼選、變調夾怎麼算、彈唱實例。

## 邊界 / Limits
本工具依大調順階和弦產生開頭進行，不分析既有歌曲、不偵測音高、不作曲。This tool generates diatonic major-key openings; it does not analyze songs, detect pitch, or compose.

作者 / Author：胡安格 HUNAG（做音樂的人，做城市的人）× 布丁。需要網站、系統或 AI 工具，歡迎私訊 @hunagsing。
