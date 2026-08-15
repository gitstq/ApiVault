/* =========================================================================
 * ApiVault — zero-dependency static dev server
 *   Usage: node scripts/serve.js [port]   (default 8080)
 * ========================================================================= */
import { createServer } from "node:http";
import { readFileSync, existsSync, statSync } from "node:fs";
import { join, normalize, extname } from "node:path";
import { fileURLToPath } from "node:url";
import { dirname } from "node:path";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const port = Number(process.argv[2]) || 8080;

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".ico": "image/x-icon"
};

createServer((req, res) => {
  const urlPath = decodeURIComponent((req.url || "/").split("?")[0]);
  let filePath = normalize(join(root, urlPath === "/" ? "index.html" : urlPath));

  // 防目录穿越
  if (!filePath.startsWith(root)) {
    res.writeHead(403); return res.end("Forbidden");
  }

  if (!existsSync(filePath) || statSync(filePath).isDirectory()) filePath = join(root, "index.html");

  try {
    const body = readFileSync(filePath);
    res.writeHead(200, { "Content-Type": MIME[extname(filePath).toLowerCase()] || "application/octet-stream" });
    res.end(body);
  } catch {
    res.writeHead(404); res.end("Not Found");
  }
}).listen(port, () => {
  console.log(`ApiVault 已启动: http://localhost:${port}`);
});
