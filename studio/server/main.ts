// Office Comedy Studio — local backend.
//   npm run studio        (build the web UI, then start)
//   npm run studio:serve  (start only; needs studio/dist from npm run studio:build)
//
// Listens on 127.0.0.1 only. Serves the built UI from studio/dist and a JSON
// API that reuses tools/episode. Data stays in the episode folders
// (episode.json, script/, social.json); background task records go to
// runtime/studio/ (operational data only).
import { existsSync, readFileSync, realpathSync } from "node:fs";
import { createServer, type IncomingMessage, type ServerResponse } from "node:http";
import { createServer as createHttpsServer } from "node:https";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { handleApiError, ROUTES } from "./api.ts";
import { insideRoot, serveFile } from "./files.ts";
import { HttpError, SECURITY_HEADERS } from "./http.ts";
import { loadTasks } from "./tasks.ts";

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..", "..");
process.chdir(ROOT); // tools use paths relative to the project root

const HOST = "127.0.0.1";
const PORT = Number(process.env.STUDIO_PORT ?? 5178);
const DIST = join(ROOT, "studio", "dist");
// Optional HTTPS virtual host (e.g. https://office-comedy.ai), also on
// 127.0.0.1 only. Enabled when the local certificate made by
// `npm run studio:cert` exists; the name must point to 127.0.0.1 in the hosts file.
const HTTPS_NAME = /^[a-z0-9.-]{1,253}$/.test(process.env.STUDIO_HTTPS_HOST ?? "") ? process.env.STUDIO_HTTPS_HOST! : "office-comedy.ai";
const HTTPS_PORT = Number(process.env.STUDIO_HTTPS_PORT ?? 443);
const CERT = join(ROOT, "runtime", "certs", `${HTTPS_NAME}.crt`);
const KEY = join(ROOT, "runtime", "certs", `${HTTPS_NAME}.key`);
const httpsEnabled = existsSync(CERT) && existsSync(KEY);
const httpsBase = `https://${HTTPS_NAME}${HTTPS_PORT === 443 ? "" : `:${HTTPS_PORT}`}`;

const ALLOWED_HOSTS = new Set([`127.0.0.1:${PORT}`, `localhost:${PORT}`]);
const ALLOWED_ORIGINS = new Set([`http://127.0.0.1:${PORT}`, `http://localhost:${PORT}`]);
if (httpsEnabled) {
  // Browsers omit the default port in Host/Origin; accept both spellings.
  for (const h of HTTPS_PORT === 443 ? [HTTPS_NAME, `${HTTPS_NAME}:443`] : [`${HTTPS_NAME}:${HTTPS_PORT}`]) ALLOWED_HOSTS.add(h);
  ALLOWED_ORIGINS.add(httpsBase);
}

if (!existsSync(join(DIST, "index.html"))) {
  console.error("Chưa có giao diện đã build (studio/dist). Chạy: npm run studio (hoặc npm run studio:build).");
  process.exit(1);
}
loadTasks();

const handler = async (req: IncomingMessage, res: ServerResponse) => {
  try {
    // DNS-rebinding guard: only our own host names.
    if (!ALLOWED_HOSTS.has(req.headers.host ?? "")) throw new HttpError(403, "Host không hợp lệ.");
    const url = new URL(req.url ?? "/", `http://${req.headers.host}`);
    const method = req.method ?? "GET";

    if (url.pathname.startsWith("/api/")) {
      // Changes need a same-origin browser request with our custom header (CSRF guard).
      if (!["GET", "HEAD"].includes(method)) {
        if (!ALLOWED_ORIGINS.has(req.headers.origin ?? "")) throw new HttpError(403, "Origin không hợp lệ.");
        if (req.headers["x-studio"] !== "1") throw new HttpError(403, "Thiếu header xác nhận của Studio.");
      }
      const route = ROUTES.find((r) => r.method === (method === "HEAD" ? "GET" : method) && r.re.test(url.pathname));
      if (!route) {
        const exists = ROUTES.some((r) => r.re.test(url.pathname));
        throw new HttpError(exists ? 405 : 404, exists ? "Phương thức không được hỗ trợ." : "Không có API này.");
      }
      await route.handler(req, res, url.pathname.match(route.re)!);
      return;
    }

    if (!["GET", "HEAD"].includes(method)) throw new HttpError(405, "Phương thức không được hỗ trợ.");
    // Static UI: only files inside studio/dist; everything else falls back to index.html (hash routing).
    const rel = decodeURIComponent(url.pathname).replace(/^\/+/, "");
    const candidate = rel && !rel.includes("\0") ? join(DIST, rel) : join(DIST, "index.html");
    let real: string;
    try {
      real = insideRoot(DIST, candidate);
    } catch (e) {
      if (e instanceof HttpError && e.status === 403) throw e;
      real = realpathSync(join(DIST, "index.html"));
    }
    serveFile(req, res, real);
  } catch (e) {
    if (e instanceof HttpError && !req.url?.startsWith("/api/")) {
      if (res.headersSent) return res.destroy();
      res.writeHead(e.status, { ...SECURITY_HEADERS, "Content-Type": "text/plain; charset=utf-8" });
      res.end(e.message);
      return;
    }
    handleApiError(res, e);
  }
};

const server = createServer(handler);

server.on("error", (err: NodeJS.ErrnoException) => {
  if (err.code === "EADDRINUSE") {
    console.error(`Cổng ${PORT} đang bận. Có thể Studio đã chạy (mở http://127.0.0.1:${PORT}) hoặc ứng dụng khác dùng cổng này.`);
    console.error("Đổi cổng: đặt biến STUDIO_PORT, ví dụ  $env:STUDIO_PORT=5180; npm run studio:serve");
  } else console.error(`Không khởi động được: ${err.message}`);
  process.exit(1);
});

server.listen(PORT, HOST, () => {
  console.log(`Office Comedy Studio đang chạy: http://127.0.0.1:${PORT}`);
  console.log("Chỉ truy cập được từ máy này. Dừng: Ctrl+C.");
  if (httpsEnabled) startHttps();
  else console.log(`(HTTPS ${HTTPS_NAME}: chưa có chứng chỉ. Tạo bằng: npm run studio:cert)`);
});

// HTTPS is optional: if it cannot start (port busy, bad certificate) the
// plain local address keeps working.
function startHttps() {
  let https;
  try {
    https = createHttpsServer({ cert: readFileSync(CERT), key: readFileSync(KEY) }, handler);
  } catch (e) {
    console.error(`Không bật được HTTPS: chứng chỉ lỗi (${(e as Error).message}). Tạo lại: npm run studio:cert`);
    return;
  }
  https.on("error", (err: NodeJS.ErrnoException) => {
    const why = err.code === "EADDRINUSE" ? `cổng ${HTTPS_PORT} đang bị ứng dụng khác dùng` : err.code === "EACCES" ? `không có quyền mở cổng ${HTTPS_PORT}` : err.message;
    console.error(`Không bật được HTTPS ${httpsBase}: ${why}. Đổi cổng bằng STUDIO_HTTPS_PORT (ví dụ 8443). Địa chỉ http://127.0.0.1:${PORT} vẫn dùng được.`);
  });
  https.listen(HTTPS_PORT, HOST, () => console.log(`HTTPS: ${httpsBase} (tên này phải trỏ về 127.0.0.1 trong file hosts)`));
}

