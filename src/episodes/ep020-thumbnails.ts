import type { ThumbnailSpec } from "../thumbnails/EpisodeThumbnail";

// EP020 thumbnail + teaser layouts (data only). Same office row as scene S5 of
// the video (the boss waits his turn behind the desks, Kiên sweating at the
// socket). Text shows the premise only — never the punchline (Kiên gets a new
// job scheduling every meeting); see episodes/EP020/social/social.json → spoilerGuard.

const ROW_Y = 420;
const SEATED = 1.25;
const DESK_TOP = ROW_Y + 690 * SEATED;

const cast: ThumbnailSpec["cast"] = [
  { character: "sep", x: 330, y: 430, scale: 1.05, state: { pose: "phone", expression: "neutral", lookX: -0.6, lookY: 0.2 } },
  { character: "kien", x: 40, y: ROW_Y, scale: SEATED, state: { pose: "computer", seated: true, laptop: true, expression: "embarrassed", lookX: 0.6, lookY: -0.2 } },
  { character: "trinh", x: 540, y: ROW_Y, scale: SEATED, state: { pose: "computer", seated: true, laptop: true, expression: "embarrassed", lookX: -0.85, lookY: 0 } },
];

/** 9:16 cover for YouTube Shorts / Facebook Reels / TikTok. Rendered at 2x (2160x3840). */
export const ep020Thumb9x16: ThumbnailSpec = {
  width: 1080,
  height: 1920,
  location: "office",
  clock: { hour: 15, minute: 5 },
  camera: { zoom: 1.2, focusX: 540, focusY: 760 },
  deskTop: DESK_TOP,
  cast,
  text: { headline: ["Ổ CẮM", "CUỐI CÙNG"], kicker: "…ngay dưới bàn Kiên", top: 140, left: 60, width: 960, fontSize: 124 },
  freezeFrame: 40,
};

/** 1:1 teaser image (Facebook / TikTok photo post). */
export const ep020Teaser1x1: ThumbnailSpec = {
  width: 1080,
  height: 1080,
  location: "office",
  clock: { hour: 15, minute: 5 },
  camera: { zoom: 1.1, focusX: 540, focusY: 800 },
  deskTop: DESK_TOP,
  cast,
  text: { headline: ["LỊCH SẠC 15 PHÚT."], kicker: "Chủ ổ cắm: Kiên", top: 44, left: 44, width: 990, fontSize: 80 },
  freezeFrame: 40,
};
