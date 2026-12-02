// Keeps Office Comedy Studio running in the background (used by the Claude
// Code SessionStart hook, .claude/hooks/start-studio.ps1).
//
//   node studio/supervise.mjs
//
// Runs studio/start.mjs as a child process. If the server stops on its own
// (crash), it is started again after a short pause. It does NOT restart when
// another process already serves the port (a second Studio), or after too many
// restarts in a short time (a persistent error is printed instead of looping).
// Every event is printed with a timestamp (the hook appends it to
// runtime/studio/autostart.log). Stop: end this process (or the node.exe
// processes of Studio) in Task Manager.
import { spawn } from "node:child_process";
import { createConnection } from "node:net";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const PORT = Number(process.env.STUDIO_PORT ?? 5178);
const WINDOW_MS = 10 * 60 * 1000; // restart budget window
const MAX_RESTARTS = 5; // per window
const PAUSE_MS = 3000;

const log = (msg) => console.log(`[${new Date().toISOString()}] ${msg}`);

const portBusy = () =>
  new Promise((done) => {
    const s = createConnection({ host: "127.0.0.1", port: PORT });
    s.setTimeout(500);
    s.once("connect", () => (s.destroy(), done(true)));
    s.once("timeout", () => (s.destroy(), done(false)));
    s.once("error", () => done(false));
  });

const restarts = [];
let child = null;
let stopping = false;

const run = async () => {
  if (await portBusy()) {
    log(`Cổng ${PORT} đã có Studio (hoặc ứng dụng khác) nghe. Không khởi động thêm.`);
    process.exit(0);
  }
  log("Khởi động Studio.");
  child = spawn(process.execPath, ["--env-file-if-exists=.env", join(ROOT, "studio", "start.mjs")], { cwd: ROOT, stdio: "inherit", windowsHide: true });
  child.on("exit", async (code, signal) => {
    child = null;
    if (stopping) return;
    log(`Studio dừng (mã ${code ?? "-"}${signal ? `, tín hiệu ${signal}` : ""}).`);
    const now = Date.now();
    while (restarts.length && now - restarts[0] > WINDOW_MS) restarts.shift();
    if (restarts.length >= MAX_RESTARTS) {
      log(`Đã khởi động lại ${MAX_RESTARTS} lần trong ${WINDOW_MS / 60000} phút, vẫn dừng. Ngừng tự khởi động lại; xem lỗi phía trên rồi chạy: npm run studio`);
      process.exit(1);
    }
    restarts.push(now);
    await new Promise((r) => setTimeout(r, PAUSE_MS));
    run();
  });
};

const stop = () => {
  stopping = true;
  if (child) child.kill();
  process.exit(0);
};
process.on("SIGINT", stop);
process.on("SIGTERM", stop);

run();
