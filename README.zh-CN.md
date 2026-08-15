<div align="center">

# 🔮 ApiVault · 免费公共 API 探索器

**一站式免费公共 API 发现与探索工具 — 秒级搜索、多维筛选、一键收藏并快速上手 123+ 个真实公共 API。**

零依赖 · 零后端 · 浏览器打开即用

![Version](https://img.shields.io/github/v/release/gitstq/ApiVault?style=flat-square&label=Release&color=6366f1)
![License](https://img.shields.io/github/license/gitstq/ApiVault?style=flat-square&color=34d399)
![Stars](https://img.shields.io/github/stars/gitstq/ApiVault?style=flat-square&color=fbbf24)
![Issues](https://img.shields.io/github/issues/gitstq/ApiVault?style=flat-square)
![PRs](https://img.shields.io/github/issues-pr/gitstq/ApiVault?style=flat-square)
![Repo Size](https://img.shields.io/github/repo-size/gitstq/ApiVault?style=flat-square&color=22d3ee)

**语言版本:** [🇨🇳 简体中文](README.zh-CN.md) · [🇭🇰 繁體中文](README.zh-TW.md) · [🇬🇧 English](README.md)

<img src="assets/logo.svg" width="120" alt="ApiVault logo">

</div>

---

## 🎉 项目介绍

ApiVault 是一份**精心整理的免费公共 API 目录**，并包装为设计精良的纯前端 Web 应用。无论你是原型开发、学习编程还是做副业项目，ApiVault 都能帮你快速找到合适的 API——即时搜索、多维筛选、收藏夹、可一键复制的请求示例，应有尽有。

它是**纯静态**项目：**无后端、无需构建、零运行时依赖**。下载后直接打开 `index.html` 即可开始探索。

## ✨ 核心特性

- 🔍 **即时搜索** — 对名称、描述、分类、URL、认证方式做模糊匹配
- 🗂️ **多维筛选** — 按分类、认证方式、CORS 支持、仅 HTTPS 过滤
- ⭐ **收藏夹** — 本地保存（localStorage），无需注册账号
- 📋 **一键复制的示例** — 每个 API 都附带 `curl` 示例，点击即复制
- 🌓 **深色 / 浅色主题** — 偏好自动记忆，护眼更舒适
- 📱 **全端响应式** — 桌面、平板、手机均完美适配
- 🧮 **实时统计** — API 总数、分类数、免密钥数量与收藏数量
- 🎯 **快捷分类芯片** — 一键直达热门分类（天气、游戏、动漫…）
- 🔧 **工程化完备** — 数据校验脚本、一键构建、静态开发服务器

## 🚀 快速开始

ApiVault **无需安装、无需构建**。以下任意一种方式均可：

### 方式 A — 直接打开

克隆仓库后双击 `index.html`（或将文件夹放到任意静态服务器上）：

```bash
git clone https://github.com/gitstq/ApiVault.git
cd ApiVault
open index.html        # macOS
# start index.html    # Windows / Linux
```

### 方式 B — 使用内置开发服务器（Node >= 16）

```bash
npm install            # 空操作，本项目零依赖
npm start              # → http://localhost:8080
```

### 方式 C — 任意静态托管

将项目文件夹上传到 GitHub Pages、Netlify、Vercel 或任何 CDN，即可上线。

## 📖 详细使用指南

### 搜索与筛选

| 控件 | 作用 |
| --- | --- |
| 搜索框 | 全字段即时模糊搜索（`Ctrl/Cmd + K` 聚焦） |
| 分类 | 按 31 个分类之一筛选（天气、游戏、金融…） |
| 认证方式 | `无认证` / `API Key` / `OAuth` |
| CORS | `支持` / `不支持` / `未知` |
| HTTPS 开关 | 仅显示启用 HTTPS 的 API |
| 排序 | 按名称或按分类 |
| 顶栏爱心 | 仅显示我的收藏 |

### API 详情弹窗

点击任意卡片打开详情面板：

- 完整描述、分类、认证方式、CORS 与 HTTPS 状态
- 可直接运行的 `curl` 示例，**一键复制**
- 直达官方文档的链接

> ⚠️ **温馨提示:** API 元数据由社区维护，可能发生变化。上线前请务必阅读各 API 官方文档与条款——部分免费套餐可能要求署名或存在频率限制。

### 快捷键

| 按键 | 作用 |
| --- | --- |
| `Ctrl/Cmd + K` | 聚焦搜索框 |
| `Esc` | 关闭弹窗 |

## 💡 设计思路与迭代规划

### 设计哲学

- **克制优先的排版** — 克制的字体、单一强调色、信息密集但易扫读
- **默认隐私友好** — 所有状态（主题、收藏）仅存于 `localStorage`，数据不离开浏览器
- **渐进增强** — 从单个 `file://` 页面到 CDN 部署都能正常工作

### 迭代规划

- [x] v1.0 — 核心目录、搜索、筛选、收藏、主题
- [ ] v1.1 — "请求预览"（对支持 CORS 的 API 在浏览器内实时请求）
- [ ] v1.2 — 通过 GitHub Issue 提交新 API 条目
- [ ] v1.3 — UI 界面字符串国际化（不止 README）
- [ ] v2.0 — PWA + 离线支持

## 📦 打包与部署指南

项目自带零依赖构建工具链：

```bash
npm run validate    # 校验 API 数据集（`npm test` 亦会运行）
npm run build       # 校验 + 生成干净的 dist/ 产物
```

`dist/` 是完整自包含的静态产物，可托管到任意位置。

## 🤝 贡献指南

热烈欢迎各类贡献——新增 API、优化描述、打磨 UI 或补充文档。

1. Fork 本仓库
2. 在 `js/data.js` 中新增或修正条目（保持分类分组与必填字段：`id, name, description, category, auth, https, cors, baseUrl, docs, sample`）
3. 运行 `npm run validate` 确保通过
4. 提交 Pull Request

详见 [CONTRIBUTING.md](CONTRIBUTING.md)。

## 📄 开源协议说明

本项目基于 [MIT License](LICENSE) 开源。其中引用的 API 数据与商标分别归各自所有者所有，此处仅作信息展示用途。

---

<div align="center"><b>用 ♥ 与零依赖构建。</b></div>
