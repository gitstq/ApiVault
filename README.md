<div align="center">

# 🔮 ApiVault

**A free public API directory & explorer — discover, filter, favorite and start using 123+ real public APIs in seconds.**

Zero-dependency · Zero-backend · Open in browser and go

![Version](https://img.shields.io/github/v/release/gitstq/ApiVault?style=flat-square&label=Release&color=6366f1)
![License](https://img.shields.io/github/license/gitstq/ApiVault?style=flat-square&color=34d399)
![Stars](https://img.shields.io/github/stars/gitstq/ApiVault?style=flat-square&color=fbbf24)
![Issues](https://img.shields.io/github/issues/gitstq/ApiVault?style=flat-square)
![PRs](https://img.shields.io/github/issues-pr/gitstq/ApiVault?style=flat-square)
![Repo Size](https://img.shields.io/github/repo-size/gitstq/ApiVault?style=flat-square&color=22d3ee)

**Languages:** [🇨🇳 简体中文](README.zh-CN.md) · [🇭🇰 繁體中文](README.zh-TW.md) · [🇬🇧 English](README.md)

<img src="assets/logo.svg" width="120" alt="ApiVault logo">

</div>

---

## 🎉 Introduction

ApiVault is a **curated directory of free public APIs** wrapped in a beautifully designed, fully client-side web app. Whether you are prototyping, learning, or building a side project, ApiVault helps you find the right API fast — with instant search, multi-dimensional filtering, favorites, and copy-paste-ready request samples.

It is 100% static: **no backend, no build tools required, no runtime dependencies**. Download it, open `index.html`, and you are ready to explore.

## ✨ Core Features

- 🔍 **Instant search** — fuzzy match across name, description, category, URL and auth type
- 🗂️ **Multi-dimensional filters** — category, auth method, CORS support, HTTPS-only
- ⭐ **Favorites** — save APIs locally (localStorage), no account needed
- 📋 **Copy-ready samples** — every API ships with a `curl` example, one click to copy
- 🌓 **Dark / light themes** — persistent preference, reduces eye strain
- 📱 **Fully responsive** — works on desktop, tablet and mobile
- 🧮 **Live statistics** — total APIs, categories, no-key APIs and your favorites
- 🎯 **Quick chips** — one-tap popular categories (Weather, Games, Anime, …)
- 🔧 **Engineering ready** — validation script, one-command build, static dev server

## 🚀 Quick Start

ApiVault needs **no installation and no build step**. Any of the following works:

### Option A — Just open it

Clone the repo and double-click `index.html` (or drop the folder onto any static server):

```bash
git clone https://github.com/gitstq/ApiVault.git
cd ApiVault
open index.html        # macOS
# start index.html    # Windows / Linux
```

### Option B — With the built-in dev server (Node >= 16)

```bash
npm install            # no-op, this project has zero dependencies
npm start              # → http://localhost:8080
```

### Option C — Any static host

Upload the project folder to GitHub Pages, Netlify, Vercel or any CDN. Done.

## 📖 Detailed Usage Guide

### Search & Filter

| Control | What it does |
| --- | --- |
| Search box | Instant fuzzy search across all fields (`Ctrl/Cmd + K` to focus) |
| Category | Filter by one of 31 categories (Weather, Games, Finance, …) |
| Auth | `No` / `apiKey` / `OAuth` |
| CORS | `yes` / `no` / `unknown` |
| HTTPS toggle | Show HTTPS-enabled APIs only |
| Sort | By name or by category |
| Heart icon (top bar) | Show only your favorites |

### API Detail Modal

Click any card to open the detail panel:

- Full description, category, auth, CORS and HTTPS status
- A ready-to-run `curl` sample with **one-click copy**
- Direct link to the official documentation

> ⚠️ **Please note:** API metadata is community-maintained and can change. Always check the official documentation and terms before going to production — some free tiers may require attribution or have rate limits.

### Keyboard shortcuts

| Key | Action |
| --- | --- |
| `Ctrl/Cmd + K` | Focus search |
| `Esc` | Close modal |

## 💡 Design & Roadmap

### Design philosophy

- **Cardless-first composition** — restrained typography, one accent color, dense-but-scannable layout
- **Privacy by default** — all state (theme, favorites) stays in `localStorage`, nothing leaves the browser
- **Progressive enhancement** — works from a single `file://` page to a CDN deployment

### Roadmap

- [x] v1.0 — core directory, search, filters, favorites, themes
- [ ] v1.1 — "request preview" (live in-browser fetch with CORS-friendly APIs)
- [ ] v1.2 — user-submitted API entries via GitHub issues
- [ ] v1.3 — i18n for UI strings (not just README)
- [ ] v2.0 — PWA + offline support

## 📦 Packaging & Deployment

The project ships with a zero-dependency build toolchain:

```bash
npm run validate    # validate the API dataset (also run by `npm test`)
npm run build       # validate + generate a clean dist/ bundle
```

The `dist/` output is a fully self-contained static bundle — host it anywhere.

## 🤝 Contributing

Contributions are warmly welcomed — new APIs, better descriptions, UI polish or docs.

1. Fork the repository
2. Add or fix entries in `js/data.js` (keep the alphabetical-ish grouping and required fields: `id, name, description, category, auth, https, cors, baseUrl, docs, sample`)
3. Run `npm run validate` and make sure it passes
4. Open a Pull Request

See [CONTRIBUTING.md](CONTRIBUTING.md) for details.

## 📄 License

This project is released under the [MIT License](LICENSE). The API data and trademarks referenced inside belong to their respective owners and are used for informational purposes only.

---

<div align="center"><b>Built with ♥ and zero dependencies.</b></div>
