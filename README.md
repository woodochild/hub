# Woodochild 工具工作台（Hub）

一站式整合所有個人 GitHub Pages 網頁應用的現代工作台入口，不影響原本放在 `https://woodochild.github.io/` 的「藥品盤點系統」。

🔗 **線上網址**：https://woodochild.github.io/hub/

## 目前收錄的正式應用

| 應用名稱 | 分類 | 網址 |
| --- | --- | --- |
| 藥品盤點系統 | 藥事工作 | https://woodochild.github.io/ |
| 藥師善意溝通・神秘客特訓 | 藥事工作 | https://woodochild.github.io/nvc/ |
| 拍拍算熱量 | 生活工具 | https://woodochild.github.io/calories-scanner/ |
| 旅日隨身譯 | 生活工具 | https://woodochild.github.io/jp-translator/ |
| 白袍鎮魂曲：抗菌譜探險 | 互動遊戲 | https://woodochild.github.io/Requiem-of-the-White-Coat/ |
| 奧術覺醒 6.1：元素共鳴 | 互動遊戲 | https://woodochild.github.io/magictouch/ |

## 主要功能

- **自動偵測未來新增專案**：開啟工作台時會自動透過 GitHub API 同步最新更新時間；未來只要你在帳號下建立新的公開專案並啟用 GitHub Pages，工作台就會自動偵測並顯示在列表裡（無須改程式）。
- **釘選常用 & 最近使用**：點擊卡片右上角的星號即可釘選到上方快速啟動列；排序支援「釘選優先」、「最近使用」、「最近更新」、「名稱排序」。
- **即時搜尋與分類篩選**：按 `/` 立即搜尋，按數字鍵 `1–9` 可快速開啟對應項目。
- **自訂捷徑**：支援在瀏覽器本機新增額外連結（如表單、私人頁面或外部工具）。
- **深淺色模式 & 手機加入主畫面**：支援深淺色自動偵測與手動切換，並附帶 PWA Manifest，可從手機瀏覽器「加入主畫面」當成個人專屬啟動器使用。

## 想幫新專案自訂中文介紹與分類？

編輯 `app.js` 中的 `CURATED_APPS` 陣列即可自訂標題、簡介、標籤與圖示。
