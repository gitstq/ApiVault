<div align="center">

# 🔮 ApiVault · 免費公共 API 探索器

**一站式免費公共 API 發現與探索工具 — 秒級搜尋、多維篩選、一鍵收藏並快速上手 123+ 個真實公共 API。**

零依賴 · 零後端 · 瀏覽器開啟即用

![Version](https://img.shields.io/github/v/release/gitstq/ApiVault?style=flat-square&label=Release&color=6366f1)
![License](https://img.shields.io/github/license/gitstq/ApiVault?style=flat-square&color=34d399)
![Stars](https://img.shields.io/github/stars/gitstq/ApiVault?style=flat-square&color=fbbf24)
![Issues](https://img.shields.io/github/issues/gitstq/ApiVault?style=flat-square)
![PRs](https://img.shields.io/github/issues-pr/gitstq/ApiVault?style=flat-square)
![Repo Size](https://img.shields.io/github/repo-size/gitstq/ApiVault?style=flat-square&color=22d3ee)

**語言版本:** [🇨🇳 簡體中文](README.zh-CN.md) · [🇭🇰 繁體中文](README.zh-TW.md) · [🇬🇧 English](README.md)

<img src="assets/logo.svg" width="120" alt="ApiVault logo">

</div>

---

## 🎉 專案介紹

ApiVault 是一份**精心整理的免費公共 API 目錄**，並包裝為設計精良的純前端 Web 應用。無論你是原型開發、學習程式設計還是做 side project，ApiVault 都能幫你快速找到合適的 API——即時搜尋、多維篩選、收藏夾、一鍵複製的請求範例，應有盡有。

它是**純靜態**專案：**無後端、無需建置、零執行時依賴**。下載後直接開啟 `index.html` 即可開始探索。

## ✨ 核心特性

- 🔍 **即時搜尋** — 對名稱、描述、分類、URL、驗證方式做模糊比對
- 🗂️ **多維篩選** — 按分類、驗證方式、CORS 支援、僅 HTTPS 過濾
- ⭐ **收藏夾** — 本地儲存（localStorage），無需註冊帳號
- 📋 **一鍵複製的範例** — 每個 API 都附帶 `curl` 範例，點擊即複製
- 🌓 **深色 / 淺色主題** — 偏好自動記憶，護眼更舒適
- 📱 **全端響應式** — 桌面、平板、手機皆完美適配
- 🧮 **即時統計** — API 總數、分類數、免金鑰數量與收藏數量
- 🎯 **快捷分類晶片** — 一鍵直達熱門分類（天氣、遊戲、動漫…）
- 🔧 **工程化完備** — 資料驗證腳本、一鍵建置、靜態開發伺服器

## 🚀 快速開始

ApiVault **無需安裝、無需建置**。以下任一方式皆可：

### 方式 A — 直接開啟

Clone 倉庫後雙擊 `index.html`（或將資料夾放到任意靜態伺服器上）：

```bash
git clone https://github.com/gitstq/ApiVault.git
cd ApiVault
open index.html        # macOS
# start index.html    # Windows / Linux
```

### 方式 B — 使用內建開發伺服器（Node >= 16）

```bash
npm install            # 空操作，本專案零依賴
npm start              # → http://localhost:8080
```

### 方式 C — 任意靜態托管

將專案資料夾上傳到 GitHub Pages、Netlify、Vercel 或任何 CDN，即可上線。

## 📖 詳細使用指南

### 搜尋與篩選

| 控制項 | 作用 |
| --- | --- |
| 搜尋框 | 全欄位即時模糊搜尋（`Ctrl/Cmd + K` 聚焦） |
| 分類 | 依 31 個分類之一篩選（天氣、遊戲、金融…） |
| 驗證方式 | `無驗證` / `API Key` / `OAuth` |
| CORS | `支援` / `不支援` / `未知` |
| HTTPS 開關 | 僅顯示啟用 HTTPS 的 API |
| 排序 | 依名稱或依分類 |
| 頂欄愛心 | 僅顯示我的收藏 |

### API 詳情彈窗

點擊任意卡片開啟詳情面板：

- 完整描述、分類、驗證方式、CORS 與 HTTPS 狀態
- 可直接執行的 `curl` 範例，**一鍵複製**
- 直達官方文件的連結

> ⚠️ **貼心提醒:** API 中繼資料由社群維護，可能發生變化。上線前請務必閱讀各 API 官方文件與條款——部分免費方案可能要求署名或存在頻率限制。

### 快捷鍵

| 按鍵 | 作用 |
| --- | --- |
| `Ctrl/Cmd + K` | 聚焦搜尋框 |
| `Esc` | 關閉彈窗 |

## 💡 設計思路與迭代規劃

### 設計哲學

- **克制優先的排版** — 克制的字型、單一強調色、資訊密集但易掃讀
- **預設隱私友善** — 所有狀態（主題、收藏）僅存於 `localStorage`，資料不離開瀏覽器
- **漸進增強** — 從單一 `file://` 頁面到 CDN 部署皆能正常運作

### 迭代規劃

- [x] v1.0 — 核心目錄、搜尋、篩選、收藏、主題
- [ ] v1.1 — 「請求預覽」（對支援 CORS 的 API 在瀏覽器內即時請求）
- [ ] v1.2 — 透過 GitHub Issue 提交新 API 條目
- [ ] v1.3 — UI 介面字串國際化（不止 README）
- [ ] v2.0 — PWA + 離線支援

## 📦 打包與部署指南

專案自帶零依賴建置工具鏈：

```bash
npm run validate    # 驗證 API 資料集（`npm test` 亦會執行）
npm run build       # 驗證 + 產生乾淨的 dist/ 產物
```

`dist/` 是完整自包含的靜態產物，可托管到任意位置。

## 🤝 貢獻指南

熱烈歡迎各類貢獻——新增 API、優化描述、打磨 UI 或補充文件。

1. Fork 本倉庫
2. 在 `js/data.js` 中新增或修正條目（保持分類分組與必填欄位：`id, name, description, category, auth, https, cors, baseUrl, docs, sample`）
3. 執行 `npm run validate` 確保通過
4. 提交 Pull Request

詳見 [CONTRIBUTING.md](CONTRIBUTING.md)。

## 📄 開源協議說明

本專案基於 [MIT License](LICENSE) 開源。其中引用的 API 資料與商標分別歸各自所有者所有，此處僅作資訊展示用途。

---

<div align="center"><b>用 ♥ 與零依賴構建。</b></div>
