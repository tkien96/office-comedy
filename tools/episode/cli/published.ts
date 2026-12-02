// npm run episode:published -- EPxxx [--off]
// Marks an episode as posted by hand (or clears the mark with --off).
// Records only what you say; nothing is posted or checked online.
import { existsSync } from "node:fs";
import { EPISODE_ID, episodePaths } from "../paths.ts";
import { setPublished } from "../service.ts";

const [id, ...rest] = process.argv.slice(2);
if (!id || !EPISODE_ID.test(id)) {
  console.error("Dùng: npm run episode:published -- EPxxx [--off]");
  process.exit(2);
}
const P = episodePaths(id);
if (!existsSync(P.episodeJson)) {
  console.error(`Không có tập ${id}.`);
  process.exit(2);
}
const off = rest.includes("--off");
const r = setPublished(P, !off, "cli");
if (off) console.log(r.changed ? `${id}: đã bỏ dấu "đã đăng".` : `${id}: vốn chưa đánh dấu đã đăng.`);
else console.log(r.changed ? `${id}: đã đánh dấu đã đăng (${r.publishedAt}).` : `${id}: đã đánh dấu đã đăng từ trước (${r.publishedAt}).`);
