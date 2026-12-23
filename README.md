# 🐾 守護牠們｜動物保護知識網

一個以「知識守護生命」為核心的動物保護主題網站，包含前台知識平台與後台管理者高互動數據儀表板。純靜態網站（HTML + CSS + JavaScript），無需建置流程，可直接部署到 GitHub Pages。

## ✨ 功能介紹

### 前台
- **首頁 Hero**：真實犬貓合影、動畫統計數字（救援案件／送養成功／志工／知識文章）
- **知識專欄**：10 篇文章（浪浪救援、TNR、野生保育、海洋保育、寵物照護、法規教育），支援分類篩選、關鍵字搜尋、最新／最熱門排序、全文閱讀視窗、愛心收藏（localStorage 持久化）
- **物種圖鑑**：12 個物種卡片（臺灣黑熊、石虎、穿山甲、臺灣藍鵲、綠蠵龜、鯨鯊…），含保育等級徽章、棲地與威脅，可依哺乳類／鳥類／海洋／爬蟲類篩選
- **救援指南**：5 步驟互動 Stepper（發現受傷動物怎麼辦），含進度條與步驟導覽
- **知識測驗**：5 題即時回饋測驗，含進度條、解析與成績結算
- **通報／參與**：流浪動物通報表單（欄位驗證、成功提示、存入 localStorage）＋志工／領養活動報名

### 後台管理（🔐 後台管理）
- **登入**：示範帳號 `admin`／密碼 `paw2026`（登入畫面亦有提示），錯誤密碼顯示錯誤訊息，sessionStorage 保存登入狀態
- **高互動儀表板**：
  - KPI 卡片（總瀏覽、文章閱讀、通報案件、活動報名、領養諮詢）動畫計數＋與前期比較百分比
  - 日期範圍（7／30／90 天）× 內容分類 × 流量管道（搜尋／社群／直接）三重篩選，**所有圖表、KPI 與通報表同步重新計算**
  - 流量趨勢折線／面積圖（自製 SVG）：滑鼠十字準線＋Tooltip、圖例點選開關曲線
  - 文章分類佔比圓環圖：Hover 高亮＋中心標籤即時更新
  - 每週通報 vs 送養長條圖（Hover Tooltip）
  - 一週 × 時段活躍熱力圖（含強度圖例）
  - 年度目標進度環（送養／志工／文章）
  - 即時動態面板（定時推播、可暫停／繼續）＋即時在線訪客人數
- **通報管理**：搜尋、可排序欄位、狀態下拉選單（待處理／處理中／已結案，持久化並同步 KPI 與待處理徽章）、前台通報自動併入、匯出 CSV
- **內容管理**：文章新增／編輯／刪除（Modal 表單），變更即時反映到前台知識專欄；可一鍵重置為預設文章
- 響應式版面：手機版後台側邊欄收合為抽屜選單

## 🔑 示範帳號

| 項目 | 內容 |
| --- | --- |
| 後台帳號 | `admin` |
| 後台密碼 | `paw2026` |

> ⚠️ 這是課程示範用的前端模擬登入，並非真正的安全驗證機制，請勿用於正式環境。

## 🚀 本機執行

直接用瀏覽器開啟 `index.html` 即可（支援 `file://`），或啟動簡易伺服器：

```bash
python3 -m http.server 8000
# 開啟 http://localhost:8000
```

## 🌐 GitHub Pages 部署

1. 將 `index.html`、`styles.css`、`app.js`、`README.md` 推送到 GitHub 儲存庫（例如 `animal-protection-knowledge`）。
2. 到儲存庫 **Settings → Pages**，Source 選擇 **Deploy from a branch**，Branch 選 `main`／`(root)` 後儲存。
3. 等待約 1 分鐘，網站會發布在 `https://<你的帳號>.github.io/animal-protection-knowledge/`。

本站無建置步驟、無本機二進位檔案，圖片皆以遠端真實照片 URL 引用，因此非常適合 GitHub Pages。

## 📊 資料說明

- 後台儀表板數據為**種子亂數（seeded PRNG）產生的模擬數據**，每次載入數字穩定一致，僅供展示互動效果。
- 通報、報名、收藏、文章編輯與案件狀態皆保存在瀏覽器 **localStorage**，不會上傳到任何伺服器；清除瀏覽器資料即可重置。

## 📷 圖片來源（真實照片）

所有圖片皆為真實照片，透過遠端 URL 載入並附來源頁面連結；若圖片載入失敗會自動切換為備援照片。

| 用途 | 來源 |
| --- | --- |
| 首頁犬貓合影（Alec Favale / Unsplash） | https://envt.fr/services-cliniques/page/14/ |
| 街頭浪犬 | https://www.adoptapet.com/blog/rehome/what-do-i-do-with-a-stray-dog |
| 收容所領養貓咪 | https://www.catster.com/cat-health-care/how-to-take-care-of-a-cat/ |
| 綠蠵龜（Wikimedia Commons） | https://www.wikidata.org/wiki/Q199458 |
| 非洲象（Pexels） | https://www.pexels.com/uk-ua/photo/27574518/ |
| 大貓熊 | https://www.animalsaroundtheglobe.com/whats-being-done-to-protect-the-giant-panda-today-6-342194/ |
| 倉鴞 | https://www.animalsaroundtheglobe.com/the-role-of-owls-in-native-american-spiritual-traditions-2-359016/ |
| 臺灣黑熊 | https://mountainfieldguide.com/dongxiaonan-mountain/ |
| 穿山甲（Wikimedia Commons） | https://commons.wikimedia.org/wiki/File:Pangolin_(51837575293).jpg |
| 小貓熊 | https://www.wildlifefaq.com/red-pandas-survive/ |
| 鯨鯊 | https://bucketlistjourney.net/random-animal-name-list/ |
| 臺灣藍鵲（Wikimedia Commons） | https://commons.wikimedia.org/wiki/File:Taiwan_blue_magpie_(Urocissa_caerulea)_Xindian.jpg |
| 收容所志工 | https://www.dogster.com/ |
| 獸醫檢查 | https://outwardhound.com/furtropolis/dogs/can-dogs-eat-avocado |
| 珊瑚礁魚群（IISD ENB） | https://enb.iisd.org/media/fishes-ocean |
| 石虎／豹貓（Wikimedia Commons） | https://en.wikipedia.org/wiki/Leopard_cat |
| 貓咪特寫（Pexels） | https://www.pexels.com/photo/731637/ |
| 狗狗特寫（Jamie Street / Unsplash，備援圖） | https://dogsoutsf.com/ |
| 志工餵食浪犬 | https://kamdhenusevasamithi.netlify.app |
| 變色龍（Wikimedia Commons） | https://es.wiktionary.org/wiki/camaleón |
| 海豚（Wikimedia Commons） | https://it.wikiquote.org/wiki/Delfino |

## 🛠 技術

HTML5、CSS3（響應式 Grid／Flexbox）、原生 JavaScript（無框架、無圖表函式庫，圖表皆為自製 SVG）、Noto Sans TC 字型（Google Fonts，含系統字型備援）。

---

© 2026 守護牠們動物保護知識網 · 用愛與知識，陪牠們走更遠的路 🐾
