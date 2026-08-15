/* =========================================================================
 * ApiVault — build & validate script (Node >= 16, zero dependencies)
 *   npm run build      -> validate data, then build dist/
 *   npm run validate   -> validate data only (also used by `npm test`)
 * ========================================================================= */
import { readFileSync, writeFileSync, mkdirSync, cpSync, rmSync, existsSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const validateOnly = process.argv.includes("--validate");

/* ------------------------------ 校验数据 ------------------------------ */
function loadAPIs() {
  const src = readFileSync(join(root, "js", "data.js"), "utf8");
  const m = src.match(/const APIS = \[[\s\S]*\];/);
  if (!m) throw new Error("无法在 js/data.js 中找到 APIS 数组定义");
  // 在无浏览器环境下执行数据模块
  return Function(m[0] + "\nreturn APIS;")();
}

const errors = [];
const apis = loadAPIs();

const REQUIRED = ["id", "name", "description", "category", "auth", "https", "cors", "baseUrl", "docs", "sample"];
const VALID_AUTH = ["No", "apiKey", "OAuth", "User-Agent", "X-Mashape-Key"];
const VALID_CORS = ["yes", "no", "unknown"];

const seen = new Set();
for (const a of apis) {
  for (const k of REQUIRED) {
    if (a[k] === undefined || a[k] === null || a[k] === "") errors.push(`[${a.id || "?"}] 缺少字段: ${k}`);
  }
  if (seen.has(a.id)) errors.push(`[${a.id}] 重复的 id`);
  seen.add(a.id);
  if (!VALID_AUTH.includes(a.auth)) errors.push(`[${a.id}] 非法 auth: ${a.auth}`);
  if (!VALID_CORS.includes(a.cors)) errors.push(`[${a.id}] 非法 cors: ${a.cors}`);
  if (typeof a.https !== "boolean") errors.push(`[${a.id}] https 必须是布尔值`);
}

if (errors.length) {
  console.error("✗ 数据校验失败:");
  errors.forEach((e) => console.error("  - " + e));
  process.exit(1);
}

const cats = new Set(apis.map((a) => a.category)).size;
const free = apis.filter((a) => a.auth === "No").length;
console.log(`✓ 数据校验通过：${apis.length} 个 API，${cats} 个分类，${free} 个免密钥`);

/* ------------------------------ 构建 dist ----------------------------- */
if (!validateOnly) {
  const dist = join(root, "dist");
  if (existsSync(dist)) rmSync(dist, { recursive: true });
  mkdirSync(dist, { recursive: true });

  for (const f of ["index.html", "css", "js", "assets"]) {
    cpSync(join(root, f), join(dist, f), { recursive: true });
  }
  writeFileSync(
    join(dist, "version.json"),
    JSON.stringify({
      name: "ApiVault",
      version: process.env.npm_package_version || "1.0.0",
      apis: apis.length,
      categories: cats,
      free: free,
      builtAt: new Date().toISOString()
    }, null, 2)
  );
  console.log(`✓ 构建完成：dist/ 已生成（${apis.length} 个 API）`);
}
