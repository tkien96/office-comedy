import type { ThumbnailSpec } from "../thumbnails/EpisodeThumbnail";

// EP024 thumbnail + teaser layouts (data only). Same office row as scene S2 of
// the video (the hotspot name just popped up, Trinh delighted, Kiên mortified).
// Text shows the premise only — never the password (the punchline); see
// episodes/EP024/social/social.json → spoilerGuard.

const ROW_Y = 420;
const SEATED = 1.25;
const DESK_TOP = ROW_Y + 690 * SEATED;

const cast: ThumbnailSpec["cast"] = [
  { character: "kien", x: 40, y: ROW_Y, scale: SEATED, state: { pose: "computer", seated: true, laptop: true, expression: "embarrassed", lookX: 0.6, lookY: -0.2 } },
  { character: "trinh", x: 540, y: ROW_Y, scale: SEATED, state: { pose: "computer", seated: true, laptop: true, expression: "happy", lookX: -0.85, lookY: 0 } },
];

/** 9:16 cover for YouTube Shorts / Facebook Reels / TikTok. Rendered at 2x (2160x3840). */
export const ep024Thumb9x16: ThumbnailSpec = {
  width: 1080,
  height: 1920,
  location: "office",
  clock: { hour: 10, minute: 2 },
  camera: { zoom: 1.2, focusX: 540, focusY: 800 },
  deskTop: DESK_TOP,
  cast,
  text: { headline: ["MẤT WIFI"], kicker: "…mật khẩu không dám đọc to", top: 160, left: 60, width: 960, fontSize: 104 },
  freezeFrame: 40,
};

/** 1:1 teaser image (Facebook / TikTok photo post). */
export const ep024Teaser1x1: ThumbnailSpec = {
  width: 1080,
  height: 1080,
  location: "office",
  clock: { hour: 10, minute: 2 },
  camera: { zoom: 1.1, focusX: 540, focusY: 820 },
  deskTop: DESK_TOP,
  cast,
  text: { headline: ["\"KIÊN ĐẸP TRAI 5G\""], kicker: "Đó chưa phải phần xấu hổ nhất", top: 44, left: 44, width: 990, fontSize: 70 },
  freezeFrame: 40,
};
