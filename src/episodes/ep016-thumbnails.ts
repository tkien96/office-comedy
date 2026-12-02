import type { ThumbnailSpec } from "../thumbnails/EpisodeThumbnail";

// EP016 thumbnail + teaser layouts (data only). Same rig, café background and
// placement as scene S5 of the video (client Hạnh across the table from Kiên).
// Text shows the premise only — never the punchline (Trinh re-sends version 1
// renamed "final"); see episodes/EP016/social/social.json → spoilerGuard.

const ROW_Y = 420;
const SEATED = 1.25;
const DESK_TOP = ROW_Y + 690 * SEATED;

const cast: ThumbnailSpec["cast"] = [
  { character: "hanh", x: 40, y: ROW_Y, scale: SEATED, state: { pose: "pointing", seated: true, laptop: false, expression: "neutral", lookX: 0.85, lookY: 0 } },
  { character: "kien", x: 540, y: ROW_Y, scale: SEATED, state: { pose: "standing", seated: true, laptop: false, expression: "embarrassed", lookX: -0.85, lookY: 0 } },
];

/** 9:16 cover for YouTube Shorts / Facebook Reels / TikTok. Rendered at 2x (2160x3840). */
export const ep016Thumb9x16: ThumbnailSpec = {
  width: 1080,
  height: 1920,
  location: "cafe",
  camera: { zoom: 1.2, focusX: 540, focusY: 760 },
  deskTop: DESK_TOP,
  cast,
  text: { headline: ["KHÁCH HÀNG", "KHÓ TÍNH"], kicker: "…logo to hơn, mà nhỏ lại?", top: 140, left: 60, width: 960, fontSize: 116 },
  freezeFrame: 40,
};

/** 1:1 teaser image (Facebook / TikTok photo post). */
export const ep016Teaser1x1: ThumbnailSpec = {
  width: 1080,
  height: 1080,
  location: "cafe",
  camera: { zoom: 1.1, focusX: 540, focusY: 800 },
  deskTop: DESK_TOP,
  cast,
  text: { headline: ["GÓP Ý CHÚT XÍU THÔI."], kicker: "Bản 7 rồi…", top: 44, left: 44, width: 990, fontSize: 76 },
  freezeFrame: 40,
};
