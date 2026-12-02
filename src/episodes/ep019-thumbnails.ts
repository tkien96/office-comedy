import type { ThumbnailSpec } from "../thumbnails/EpisodeThumbnail";

// EP019 thumbnail + teaser layouts (data only). Same stairwell and placement as
// scene S4 of the video (Kiên carrying the boss's plant down twelve floors,
// Trinh not buying it). Text shows the premise only — never the punchline
// (the boss is moved; the team scores lowest); see
// episodes/EP019/social/social.json → spoilerGuard.

const cast: ThumbnailSpec["cast"] = [
  { character: "trinh", x: 60, y: 400, scale: 1.0, state: { pose: "standing", expression: "suspicious", lookX: 0.85, lookY: 0 } },
  { character: "kien", x: 600, y: 400, scale: 1.0, state: { pose: "standing", expression: "neutral", lookX: -0.85, lookY: 0 }, carry: "plant" },
];

/** 9:16 cover for YouTube Shorts / Facebook Reels / TikTok. Rendered at 2x (2160x3840). */
export const ep019Thumb9x16: ThumbnailSpec = {
  width: 1080,
  height: 1920,
  location: "stairwell",
  stairsFloor: 12,
  camera: { zoom: 1.15, focusX: 540, focusY: 690 },
  cast,
  text: { headline: ["DIỄN TẬP", "PHÒNG CHÁY"], kicker: "…không mang theo đồ!", top: 150, left: 60, width: 960, fontSize: 120 },
  freezeFrame: 40,
};

/** 1:1 teaser image (Facebook / TikTok photo post). */
export const ep019Teaser1x1: ThumbnailSpec = {
  width: 1080,
  height: 1080,
  location: "stairwell",
  stairsFloor: 7,
  camera: { zoom: 1.0, focusX: 540, focusY: 760 },
  cast,
  text: { headline: ["ĐỒ QUAN TRỌNG NHẤT?"], kicker: "Đội trưởng Kiên chọn…", top: 44, left: 44, width: 990, fontSize: 76 },
  freezeFrame: 40,
};
