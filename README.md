# MIRA 全球美容指南

這個分支是可獨立檢視的網站原型。名稱、內容和功能方向暫定，尚未取得業主先前的網站規格。四篇原創生活風格短文以城市為題，沒有商家推薦、交易或醫療診斷。示意圖由 OpenAI 圖像工具為原型生成，原始四格圖保存在 assets/beauty.png。正式發行前需審核品牌、圖文及各地法規。

## 執行與測試

使用 Python 3 在專案目錄執行 `python3 -m http.server 3000 --bind 127.0.0.1`，開啟 http://127.0.0.1:3000/ 。正式靜態檔案為 index.html、app.js、style.css 和 assets 目錄，沒有第三方執行期依賴。語言及收藏存在目前瀏覽器的 localStorage，清除網站資料會清除收藏。

使用 Node.js 22 以上，執行 `npm install`。若沒有系統 Chromium，執行 `npx playwright install chromium`，或設定 CHROMIUM_PATH 指向本機瀏覽器。執行 `npm test` 會在回送位址啟動臨時靜態伺服器，自動驗證四種寬度，並將首頁截圖寫入 test-results。瀏覽器模擬無法替代手機實測。

接手前請讀 AI_HANDOFF.md。開發紀錄放在 HANDOFF.md。
