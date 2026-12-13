# 臺科散步指南

這是一個可直接部署到 Netlify 的非官方靜態網站，使用純 HTML、CSS 和 JavaScript，沒有建置步驟或後端服務。

## 上傳到 Netlify

1. 開啟 Netlify 的手動部署頁面：[Netlify Drop](https://app.netlify.com/drop)。
2. 將「臺科大互動校園圖-Netlify.zip」或這個含有 index.html 的資料夾拖放到頁面上。
4. 等待 Netlify 完成部署後，便會提供網站網址。

網站入口是 index.html；styles.css、app.js 和 assets 資料夾需與它放在同一層。

## 網站內容

- 官方校園圖上列出的 33 個建築與校園地點皆可點擊。
- 首頁、校園地圖、地點索引分成三個分頁，可由上方導覽切換。
- 首頁提供四個分類小方塊；地點索引提供搜尋、分類與分頁瀏覽。
- 支援繁體中文與英文切換、地點搜尋及分類篩選。
- 桌機版資訊卡會靠近選取地點顯示；手機版會固定顯示於畫面下方。
- 地圖影像已放在 assets 資料夾，部署後不必依賴官網圖片載入。

## 資料來源

- [臺科大官方校內配置圖](https://www.ntust.edu.tw/p/412-1000-102.php?Lang=zh-tw)
- [臺科大校內配置圖文字說明](https://www.ntust.edu.tw/p/404-1000-88778.php?Lang=zh-tw)

網站以官方地圖和文字說明整理建築用途。校方資料若有更新，請以臺科大官網公告為準。
