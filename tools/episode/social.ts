import { existsSync, readFileSync } from "node:fs";
import { hashJson, inheritedFields, readSocial, resolvePost, sharedOf, socialPostKeys, type SocialDoc } from "./manifest.ts";
import type { EpisodePaths } from "./paths.ts";

// Social copy helpers. social.json is the source; social.md is a readable
// export, generated deterministically (it only changes when the copy changes).
// Every post is published by hand.

export type Post = {
  kind?: string;
  optional?: boolean;
  title?: string;
  body?: string;
  hashtags?: string[];
  image?: string;
  coverImage?: string;
  thumbnail?: string;
  captionsFile?: string;
  coverTimestampMs?: number;
  note?: string;
  [k: string]: unknown;
};

/** Text exactly as it is pasted/sent: body, blank line, hashtags. */
export const pasteText = (p: Post) => [p.body ?? "", (p.hashtags ?? []).join(" ")].filter(Boolean).join("\n\n");

export const DATE_PROMISE =
  /(\b\d{1,2}[/.-]\d{1,2}\b|\b\d{1,2}\s?(h|giờ)\b|ngày\s+\d|thứ\s+(hai|ba|tư|năm|sáu|bảy)\s+(này|tới|sau)|chủ nhật (này|tới)|tối nay|ngày mai|tuần (sau|tới)|sắp (lên|ra|có)|lên sóng|ra mắt|công chiếu|premiere)/iu;

/** Limits from each platform's own help/docs (checked 2026-11-11). */
export const LIMITS: Record<string, { title?: number; text?: number; hashtagsMax?: number; note: string }> = {
  "youtube.video": { title: 100, text: 5000, hashtagsMax: 15, note: "Tiêu đề ≤ 100 ký tự (nên ≤ 60 để không bị cắt); mô tả ≤ 5000; > 15 hashtag thì YouTube bỏ qua toàn bộ." },
  "youtube.teaser": { text: 5000, note: "Bài cộng đồng, đăng tay." },
  "facebook.video": { text: 63206, note: "Mô tả Reel: không có giới hạn ngắn; dòng đầu hiển thị khoảng 125 ký tự trước “Xem thêm”." },
  "facebook.teaser": { text: 63206, note: "Bài ảnh trên Page." },
  "tiktok.video": { text: 2200, note: "Caption TikTok ≤ 2200 ký tự (gồm hashtag)." },
  "tiktok.teaser": { text: 2200, note: "Bài ảnh TikTok, đăng tay." },
};

export type SocialFinding = { level: "LỖI" | "CẢNH BÁO" | "GHI CHÚ"; post: string; msg: string };

export const checkSocial = (social: SocialDoc): SocialFinding[] => {
  const out: SocialFinding[] = [];
  const guard = ((social.spoilerGuard as { punchlineMustNotAppear?: string[] })?.punchlineMustNotAppear ?? []).map((s) => s.toLowerCase());
  for (const key of socialPostKeys(social)) {
    const p = resolvePost(social, key) as Post;
    const text = [p.title ?? "", pasteText(p)].join("\n");
    const lim = LIMITS[key];
    const len = (s: string) => [...s].length;
    if (!p.body) out.push({ level: "LỖI", post: key, msg: "Chưa có nội dung." });
    for (const g of guard) if (text.toLowerCase().includes(g)) out.push({ level: "LỖI", post: key, msg: `Có cụm bị cấm vì lộ câu chốt: "${g}".` });
    if (DATE_PROMISE.test(text)) out.push({ level: "LỖI", post: key, msg: `Có vẻ hứa ngày/giờ phát hành: "${text.match(DATE_PROMISE)![0]}".` });
    if (lim?.title && p.title && len(p.title) > lim.title) out.push({ level: "LỖI", post: key, msg: `Tiêu đề ${len(p.title)} > ${lim.title} ký tự.` });
    if (p.title && len(p.title) > 60) out.push({ level: "CẢNH BÁO", post: key, msg: `Tiêu đề ${len(p.title)} ký tự, có thể bị cắt trên điện thoại.` });
    if (lim?.text && len(pasteText(p)) > lim.text) out.push({ level: "LỖI", post: key, msg: `Nội dung ${len(pasteText(p))} > ${lim.text} ký tự.` });
    if (lim?.hashtagsMax && (p.hashtags?.length ?? 0) > lim.hashtagsMax) out.push({ level: "LỖI", post: key, msg: `Quá ${lim.hashtagsMax} hashtag.` });
    for (const h of p.hashtags ?? []) if (!/^#[\p{L}\p{N}_]+$/u.test(h)) out.push({ level: "LỖI", post: key, msg: `Hashtag không hợp lệ: "${h}".` });
    if (text !== text.normalize("NFC")) out.push({ level: "LỖI", post: key, msg: "Chữ chưa chuẩn hoá Unicode NFC." });
  }
  return out;
};

const PLATFORM_LABEL: Record<string, string> = { youtube: "YouTube", facebook: "Facebook Page", tiktok: "TikTok" };
const POST_LABEL: Record<string, string> = { video: "Video", teaser: "Bài nhá hàng" };

/** Per-platform Markdown (also used for delivery/<platform>.md). */
export const platformMd = (social: SocialDoc, platform: string, opts: { mapPath?: (p: string) => string } = {}) => {
  const mp = opts.mapPath ?? ((p: string) => p);
  const names = Object.entries(social.platforms[platform] ?? {})
    .filter(([, v]) => v && typeof v === "object" && !Array.isArray(v))
    .map(([name]) => name);
  const parts = names.map((name) => {
    const key = `${platform}.${name}`;
    const p = resolvePost(social, key) as Post;
    const inh = inheritedFields(social, key);
    const FIELD_VN: Record<string, string> = { title: "tiêu đề", body: "nội dung", hashtags: "hashtag" };
    const media = [p.thumbnail && `ảnh bìa \`${mp(p.thumbnail)}\``, p.coverImage && `ảnh bìa \`${mp(p.coverImage)}\``, p.image && `ảnh \`${mp(p.image)}\``, p.captionsFile && `phụ đề \`${mp(p.captionsFile)}\``]
      .filter(Boolean)
      .join(" · ");
    return [
      `### ${POST_LABEL[name] ?? name}${p.optional ? " (tùy chọn)" : ""} · \`${key}\``,
      "",
      p.kind ? `- Loại bài: ${p.kind}` : null,
      media ? `- Media: ${media}` : null,
      p.coverTimestampMs !== undefined ? `- Khung bìa gợi ý: ${(p.coverTimestampMs / 1000).toFixed(1)} s` : null,
      p.note ? `- Ghi chú: ${p.note}` : null,
      inh.length ? `- Dùng chung (\`shared.${name}\`): ${inh.map((f) => FIELD_VN[f]).join(", ")}` : null,
      LIMITS[key] ? `- Giới hạn: ${LIMITS[key].note}` : null,
      `- Hash nội dung: \`${hashJson(p).slice(0, 16)}\``,
      "",
      p.title ? `**Tiêu đề**\n\n\`\`\`text\n${p.title}\n\`\`\`\n` : null,
      `**${p.title ? "Mô tả" : "Nội dung"} (bản dán)**`,
      "",
      "```text",
      pasteText(p),
      "```",
      "",
    ]
      .filter((x) => x !== null)
      .join("\n");
  });
  return `## ${PLATFORM_LABEL[platform] ?? platform}\n\n${parts.join("\n")}`;
};

export const buildSocialMd = (P: EpisodePaths, social: SocialDoc) => {
  const g = social.spoilerGuard as { punchline?: string; keepSecret?: string[]; allowedPremise?: string; note?: string };
  return `# ${P.id}: nội dung social (bản đọc)

Tạo từ \`social/social.json\` bằng \`npm run episode:social -- ${P.id}\`. Đừng sửa file này; sửa \`social.json\` rồi chạy lại lệnh.
Đăng thủ công trên từng nền tảng; bản dán và các bước đăng nằm trong bộ delivery (\`npm run episode:delivery -- ${P.id}\`).

## Giữ bí mật

- Câu chốt (không đưa vào bài): ${g?.punchline ?? "—"}
- Không nhắc: ${(g?.keepSecret ?? []).join("; ")}.
- Được dùng: ${g?.allowedPremise ?? "—"}
- ${g?.note ?? ""}

${sharedMd(social)}${Object.keys(social.platforms).map((p) => platformMd(social, p)).join("\n")}`;
};

/** "Nội dung dùng chung" section (empty when social.json has no `shared`). */
const sharedMd = (social: SocialDoc) => {
  const names = Object.keys((social.shared as Record<string, unknown> | undefined) ?? {}).filter((n) => sharedOf(social, n));
  if (!names.length) return "";
  const blocks = names.map((n) => {
    const s = sharedOf(social, n)!;
    const users = socialPostKeys(social).filter((k) => k.endsWith(`.${n}`) && inheritedFields(social, k).length);
    return [
      `### ${POST_LABEL[n] ?? n} · \`shared.${n}\``,
      "",
      `- Dùng cho: ${users.length ? users.map((k) => `\`${k}\``).join(", ") : "(chưa bài nào)"}`,
      "",
      s.title !== undefined ? `**Tiêu đề** (chỉ YouTube có ô tiêu đề)\n\n\`\`\`text\n${s.title}\n\`\`\`\n` : null,
      "**Nội dung**",
      "",
      "```text",
      pasteText(s),
      "```",
      "",
    ]
      .filter((x) => x !== null)
      .join("\n");
  });
  return `## Nội dung dùng chung\n\n${blocks.join("\n")}\n`;
};

export const socialMdPath = (P: EpisodePaths) => `${P.socialDir}/social.md`;

export const socialMdFreshness = (P: EpisodePaths) => {
  const social = readSocial(P);
  const md = socialMdPath(P);
  if (!social) return "chưa có social.json";
  if (!existsSync(md)) return "chưa có";
  return readFileSync(md, "utf8").replace(/\r\n/g, "\n") === buildSocialMd(P, social) ? "khớp nguồn" : "LỆCH NGUỒN: chạy lại npm run episode:social";
};
