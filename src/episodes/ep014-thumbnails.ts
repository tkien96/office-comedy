import type { ThumbnailSpec } from "../thumbnails/EpisodeThumbnail";

// EP014 thumbnail + teaser layouts (data only). Same rig, lobby background and
// placement as scene S3 of the video (Kiên "just dropping by for his charger"
// on his day off, Trinh not buying it). Text shows the premise only — never
// the punchline (Sếp counts the day as worked and keeps his leave); see
// episodes/EP014/social/social.json → spoilerGuard.

const cast: ThumbnailSpec["cast"] = [
  { character: "kien", x: 80, y: 540, scale: 1.0, state: { pose: "standing", expression: "happy", lookX: 0.85, lookY: 0 } },
  { character: "trinh", x: 600, y: 540, scale: 1.0, state: { pose: "standing", expression: "suspicious", lookX: -0.85, lookY: 0 } },
];

/** 9:16 cover for YouTube Shorts / Facebook Reels / TikTok. Rendered at 2x (2160x3840). */
export const ep014Thumb9x16: ThumbnailSpec = {
  width: 1080,
  height: 1920,
  location: "lobby",
  camera: { zoom: 1.15, focusX: 540, focusY: 860 },
  cast,
  text: { headline: ["NGHỈ PHÉP", "MỘT NGÀY"], kicker: "…ghé lấy cái sạc thôi", top: 150, left: 60, width: 960, fontSize: 124 },
  freezeFrame: 40,
};

/** 1:1 teaser image (Facebook / TikTok photo post). */
export const ep014Teaser1x1: ThumbnailSpec = {
  width: 1080,
  height: 1080,
  location: "lobby",
  camera: { zoom: 1.0, focusX: 540, focusY: 820 },
  cast,
  text: { headline: ["XIN NGHỈ MỘT NGÀY."], kicker: "Sếp duyệt ngay. Hơi lo…", top: 44, left: 44, width: 990, fontSize: 80 },
  freezeFrame: 40,
};
