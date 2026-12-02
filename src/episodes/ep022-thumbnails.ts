import type { ThumbnailSpec } from "../thumbnails/EpisodeThumbnail";

// EP022 thumbnail + teaser layouts (data only). Same lobby placement as scene
// S2 of the video (the gate refuses Kiên, Trinh already through). Text shows
// the premise only — never the punchline (the boss's ID photo has him eating
// bánh mì); see episodes/EP022/social/social.json → spoilerGuard.

const cast: ThumbnailSpec["cast"] = [
  { character: "trinh", x: 80, y: 540, scale: 1.0, state: { pose: "standing", expression: "suspicious", lookX: 0.85, lookY: 0 } },
  { character: "kien", x: 600, y: 540, scale: 1.0, state: { pose: "standing", expression: "embarrassed", lookX: -0.4, lookY: -0.3 } },
];

/** 9:16 cover for YouTube Shorts / Facebook Reels / TikTok. Rendered at 2x (2160x3840). */
export const ep022Thumb9x16: ThumbnailSpec = {
  width: 1080,
  height: 1920,
  location: "lobby",
  camera: { zoom: 1.15, focusX: 540, focusY: 820 },
  cast,
  text: { headline: ["MÁY CHẤM CÔNG", "KHÔNG NHẬN", "RA KIÊN"], kicker: "…ảnh thẻ là tấm đang hắt hơi", top: 120, left: 60, width: 960, fontSize: 100 },
  freezeFrame: 40,
};

/** 1:1 teaser image (Facebook / TikTok photo post). */
export const ep022Teaser1x1: ThumbnailSpec = {
  width: 1080,
  height: 1080,
  location: "lobby",
  camera: { zoom: 1.0, focusX: 540, focusY: 880 },
  cast,
  text: { headline: ["KHÔNG NHẬN DIỆN ĐƯỢC"], kicker: "Thử cười? Nghiêm mặt? Hắt hơi?", top: 50, left: 44, width: 990, fontSize: 64 },
  freezeFrame: 40,
};
