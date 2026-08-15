/* =========================================================================
 * ApiVault — application logic
 * 纯原生 JS：无任何运行时依赖。负责渲染、筛选、搜索、收藏、主题与详情弹窗。
 * ========================================================================= */
(function () {
  "use strict";

  /* ------------------------------------------------------------ 状态 */
  const state = {
    search: "",
    cat: "",
    auth: "",
    cors: "",
    https: false,
    sort: "name",
    onlyFav: false,
    theme: localStorage.getItem("apivault-theme") || "dark"
  };

  let favorites = new Set(JSON.parse(localStorage.getItem("apivault-favs") || "[]"));

  /* ------------------------------------------------------------ DOM */
  const $ = (id) => document.getElementById(id);
  const els = {
    grid: $("grid"),
    search: $("search"),
    fCat: $("f-cat"),
    fAuth: $("f-auth"),
    fCors: $("f-cors"),
    fHttps: $("f-https"),
    fSort: $("f-sort"),
    resultCount: $("result-count"),
    statTotal: $("stat-total"),
    statCats: $("stat-cats"),
    statFree: $("stat-free"),
    statFav: $("stat-fav"),
    quickChips: $("quick-chips"),
    themeBtn: $("theme-btn"),
    iconMoon: $("icon-moon"),
    iconSun: $("icon-sun"),
    favToggle: $("fav-toggle"),
    backdrop: $("modal-backdrop"),
    modalTitle: $("modal-title"),
    modalUrl: $("modal-url"),
    modalDesc: $("modal-desc"),
    modalBadges: $("modal-badges"),
    modalCode: $("modal-code"),
    modalDocs: $("modal-docs"),
    modalFav: $("modal-fav"),
    toast: $("toast")
  };

  const CATEGORIES = [...new Set(APIS.map((a) => a.category))].sort();

  /* ------------------------------------------------------------ 工具 */
  function highlight(code) {
    // 极简语法高亮：URL 与查询参数
    return code
      .replace(/https?:\/\/[^\s'"]+/g, (m) => `<span class="tok-url">${m}</span>`)
      .replace(/\$[A-Z_]+/g, (m) => `<span class="tok-flag">${m}</span>`);
  }

  function toast(msg) {
    els.toast.textContent = msg;
    els.toast.classList.add("show");
    clearTimeout(toast._t);
    toast._t = setTimeout(() => els.toast.classList.remove("show"), 1600);
  }

  function esc(s) {
    return s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  }

  /* ------------------------------------------------------------ 主题 */
  function applyTheme() {
    document.documentElement.dataset.theme = state.theme;
    const dark = state.theme === "dark";
    els.iconMoon.style.display = dark ? "none" : "block";
    els.iconSun.style.display = dark ? "block" : "none";
    localStorage.setItem("apivault-theme", state.theme);
  }

  /* ------------------------------------------------------------ 收藏 */
  function saveFavs() {
    localStorage.setItem("apivault-favs", JSON.stringify([...favorites]));
  }

  function favBtnHtml(id) {
    const on = favorites.has(id);
    return `<button class="fav ${on ? "on" : ""}" data-fav="${esc(id)}" title="${on ? "取消收藏" : "收藏"}">
      <svg viewBox="0 0 24 24" fill="${on ? "currentColor" : "none"}" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
    </button>`;
  }

  /* ------------------------------------------------------------ 过滤 */
  function filtered() {
    const q = state.search.trim().toLowerCase();
    return APIS.filter((a) => {
      if (state.onlyFav && !favorites.has(a.id)) return false;
      if (state.cat && a.category !== state.cat) return false;
      if (state.auth && a.auth !== state.auth) return false;
      if (state.cors && a.cors !== state.cors) return false;
      if (state.https && !a.https) return false;
      if (q && ![a.name, a.description, a.category, a.baseUrl, a.auth].join(" ").toLowerCase().includes(q)) return false;
      return true;
    }).sort((x, y) => (state.sort === "cat" ? x.category.localeCompare(y.category) : x.name.localeCompare(y.name)));
  }

  /* ------------------------------------------------------------ 渲染 */
  function render() {
    const list = filtered();
    els.resultCount.innerHTML = `共 <b>${list.length}</b> 个`;

    if (!list.length) {
      els.grid.innerHTML = `<div class="empty">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/><path d="M8 11h6"/></svg>
        <p>没有匹配的 API</p>
        <p class="hint">试试更换关键词或清除筛选条件</p>
      </div>`;
      return;
    }

    els.grid.innerHTML = list.map((a, i) => `
      <article class="api-card" style="animation-delay:${Math.min(i * 22, 260)}ms" data-open="${esc(a.id)}">
        <div class="top">
          <h3>${esc(a.name)}</h3>
          ${favBtnHtml(a.id)}
        </div>
        <p>${esc(a.description)}</p>
        <div class="url" title="${esc(a.baseUrl)}">${esc(a.baseUrl)}</div>
        <div class="meta">
          <span class="badge cat">${esc(a.category)}</span>
          <span class="badge auth-${esc(a.auth === "No" ? "no" : a.auth === "apiKey" ? "key" : "oauth")}"><span class="dot"></span>${esc(a.auth)}</span>
          <span class="badge cors-${esc(a.cors)}"><span class="dot"></span>CORS ${esc(a.cors)}</span>
          ${a.https ? '<span class="badge" style="color:var(--ok);border-color:color-mix(in srgb,var(--ok) 35%,transparent)">HTTPS</span>' : ""}
        </div>
      </article>`).join("");
  }

  /* ------------------------------------------------------------ 统计 */
  function renderStats() {
    els.statTotal.textContent = APIS.length;
    els.statCats.textContent = CATEGORIES.length;
    els.statFree.textContent = APIS.filter((a) => a.auth === "No").length;
    els.statFav.textContent = favorites.size;
    els.favToggle.style.color = state.onlyFav ? "var(--danger)" : "";
  }

  /* ------------------------------------------------------------ 快速筛选 chips */
  function renderChips() {
    const presets = ["Weather", "Games", "Anime", "Books", "Finance", "Music", "Test Data"];
    els.quickChips.innerHTML = presets
      .map((c) => `<button class="chip ${state.cat === c ? "active" : ""}" data-chip="${esc(c)}">${esc(c)}</button>`)
      .join("");
  }

  /* ------------------------------------------------------------ 详情弹窗 */
  function openModal(id) {
    const a = APIS.find((x) => x.id === id);
    if (!a) return;
    els.modalTitle.textContent = a.name;
    els.modalUrl.textContent = a.baseUrl;
    els.modalDesc.textContent = a.description;
    els.modalCode.innerHTML = highlight(esc(a.sample));
    els.modalDocs.href = a.docs && a.docs.trim() ? a.docs : a.baseUrl;
    els.modalBadges.innerHTML = `
      <span class="badge cat">${esc(a.category)}</span>
      <span class="badge auth-${esc(a.auth === "No" ? "no" : a.auth === "apiKey" ? "key" : "oauth")}"><span class="dot"></span>认证：${esc(a.auth)}</span>
      <span class="badge cors-${esc(a.cors)}"><span class="dot"></span>CORS：${esc(a.cors)}</span>
      <span class="badge" style="color:${a.https ? "var(--ok)" : "var(--danger)"}">${a.https ? "HTTPS 已启用" : "无 HTTPS"}</span>`;
    updateModalFav(a.id);
    els.backdrop.classList.add("open");
    document.body.style.overflow = "hidden";
  }

  function closeModal() {
    els.backdrop.classList.remove("open");
    document.body.style.overflow = "";
  }

  function updateModalFav(id) {
    const on = favorites.has(id);
    els.modalFav.innerHTML = `<svg viewBox="0 0 24 24" fill="${on ? "currentColor" : "none"}" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>`;
    els.modalFav.classList.toggle("on", on);
    els.modalFav.title = on ? "取消收藏" : "收藏";
  }

  function toggleFav(id) {
    const a = APIS.find((x) => x.id === id);
    if (favorites.has(id)) {
      favorites.delete(id);
      toast(`已取消收藏「${a.name}」`);
    } else {
      favorites.add(id);
      toast(`已收藏「${a.name}」`);
    }
    saveFavs();
    renderStats();
    render();
    if (els.backdrop.classList.contains("open")) updateModalFav(id);
  }

  /* ------------------------------------------------------------ 复制 */
  async function copyText(text) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch (e) {
      const ta = document.createElement("textarea");
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      const ok = document.execCommand("copy");
      document.body.removeChild(ta);
      return ok;
    }
  }

  /* ------------------------------------------------------------ 事件绑定 */
  els.search.addEventListener("input", (e) => { state.search = e.target.value; render(); });
  els.fCat.addEventListener("change", (e) => { state.cat = e.target.value; renderChips(); render(); });
  els.fAuth.addEventListener("change", (e) => { state.auth = e.target.value; render(); });
  els.fCors.addEventListener("change", (e) => { state.cors = e.target.value; render(); });
  els.fHttps.addEventListener("change", (e) => { state.https = e.target.checked; render(); });
  els.fSort.addEventListener("change", (e) => { state.sort = e.target.value; render(); });
  els.favToggle.addEventListener("click", () => { state.onlyFav = !state.onlyFav; renderStats(); render(); });
  els.themeBtn.addEventListener("click", () => {
    state.theme = state.theme === "dark" ? "light" : "dark";
    applyTheme();
  });

  els.quickChips.addEventListener("click", (e) => {
    const chip = e.target.closest("[data-chip]");
    if (!chip) return;
    state.cat = state.cat === chip.dataset.chip ? "" : chip.dataset.chip;
    els.fCat.value = state.cat;
    renderChips();
    render();
  });

  els.grid.addEventListener("click", (e) => {
    const fav = e.target.closest("[data-fav]");
    if (fav) { e.stopPropagation(); toggleFav(fav.dataset.fav); return; }
    const card = e.target.closest("[data-open]");
    if (card) openModal(card.dataset.open);
  });

  els.modalFav.addEventListener("click", () => {
    const id = els.modalTitle.textContent && APIS.find((x) => x.name === els.modalTitle.textContent);
    if (id) toggleFav(id.id);
  });

  els.modalDocs.addEventListener("click", (e) => {
    if (els.modalDocs.href === "#" || els.modalDocs.href === " ") e.preventDefault();
  });

  els.modalClose = $("modal-close");
  els.modalClose.addEventListener("click", closeModal);
  els.backdrop.addEventListener("click", (e) => { if (e.target === els.backdrop) closeModal(); });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeModal();
    if ((e.ctrlKey || e.metaKey) && e.key === "k") { e.preventDefault(); els.search.focus(); }
  });

  const copyBtn = $("modal-copy");
  copyBtn.addEventListener("click", async () => {
    const ok = await copyText(APIS.find((x) => x.name === els.modalTitle.textContent)?.sample || "");
    copyBtn.classList.add("ok");
    copyBtn.textContent = ok ? "已复制 ✓" : "复制失败";
    toast(ok ? "已复制到剪贴板" : "复制失败");
    setTimeout(() => { copyBtn.classList.remove("ok"); copyBtn.textContent = "复制"; }, 1400);
  });

  /* ------------------------------------------------------------ 初始化 */
  function init() {
    // 填充分类下拉
    els.fCat.innerHTML = `<option value="">全部分类</option>` +
      CATEGORIES.map((c) => `<option value="${esc(c)}">${esc(c)}</option>`).join("");

    applyTheme();
    renderChips();
    renderStats();
    render();
  }

  init();
})();
