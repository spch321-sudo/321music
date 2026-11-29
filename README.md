# v2026.1129.5：新增 7 個系列——回家（古典吉他與鋼琴）、在母懷中的孩子（女聲哼唱）、你的國降臨（弦樂四重奏）、榮光充滿全地（人聲合唱）、以永遠的愛愛你、憑著信心行走、這盼望如同靈魂的錨（各 10 首，共 70 首靈修）；共 19 個系列、190 首

---

# v2026.1129.4：新增「聖靈是我的引導」系列（id: spirit，大提琴與長笛，10 首）；共 12 個系列、120 首

---

# v2026.1129.3：內建音檔（大陸家人不需 YouTube）

1. 把每首 mp3 放進 `audio/`，檔名 `系列id-01.mp3`～`-10.mp3`（id：example standard king glory system heal peace thanks praise shepherd sleep）。
2. 建議壓縮：`ffmpeg -i in.wav -b:a 96k -ac 2 example-01.mp3`（約 3 MB／首，110 首約 330 MB，GitHub Pages 上限 1 GB）。
3. 執行 `python3 genaudio.py` 更新 `audio.js`，再推上 repo。
4. 有音檔的曲目預設播內建音檔；同時有 YouTube 時，曲目頁可切換音源。沒有 YouTube 也能播。

---

# 321音樂靈修 v2026.1129.2

- 11 個默想音樂系列、共 110 首（新增：榜樣、準則、作王、榮耀、建立屬神的體系、領受醫治、獻上讚美、安歇在牧者懷中）
- 繁／简／EN 切換（右上角「繁」鈕；團契帶 `?lang321=zh|zs|en` 進來會自動套用）。英文模式翻譯介面、系列與曲名、情緒；靈修本文維持中文，可請小智寫英文靈修
- 小智（右上 ✨ 或曲目頁「問小智這一首」）：依目前曲目與經文回答；禱告採「引導禱告」
- 新封面首頁與圖示
- 填影片：編輯 `videos.js`，貼上每首 YouTube 11 碼（或播放清單代碼）

---

# 321音樂靈修

默想音樂系列（YouTube 影片）＋ 每首一篇靈修小品。純靜態 PWA（ES5），可直接放 GitHub Pages。

## 上線
1. GitHub 新增 repo `321music`（帳號 spch321-sudo），把本資料夾所有檔案放到根目錄。
2. Settings → Pages → Branch: main / root。網址：https://spch321-sudo.github.io/321music/

## 加入 YouTube 影片
只改 `videos.js`：每一首貼 11 碼影片 ID（`ids`），或整個系列貼播放清單代碼（`list`）。
改完把 `version.json`、`sw.js` 的 `VER`、`app.js` 的 `APPVER`、`index.html` 的 `?v=` 四處改成同一個新版本號。

## 新增系列
複製 `data-peace.js` 改成新系列（id、name、tracks…），在 `index.html` 加一行 script，
在 `app.js` 的 `ORDER`、`videos.js`、`sw.js` 的 SHELL 各加上該系列。
