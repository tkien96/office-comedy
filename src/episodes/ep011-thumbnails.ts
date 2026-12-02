import type { ThumbnailSpec } from "../thumbnails/EpisodeThumbnail";

// EP011 thumbnail + teaser layouts (data only). Same rig, pantry background and
// placement as scene S3 of the video (Kiên caught with the pile of prints,
// Sếp walks in). Text shows the premise only — never the punchline (Sếp's
// praise: twelve copies, one per attendee); see episodes/EP011/social/social.json → spoilerGuard.

const cast: ThumbnailSpec["cast"] = [
  { character: "sep", x: 40, y: 470, scale: 1.1, state: { pose: "standing", expression: "suspicious", lookX: 0.85, lookY: 0 } },
  { character: "kien", x: 560, y: 500, scale: 1.1, state: { pose: "standing", expression: "embarrassed", lookX: -0.85, lookY: 0 } },
];

/** 9:16 cover for YouTube Shorts / Facebook Reels / TikTok. Rendered at 2x (2160x3840). */
export const ep011Thumb9x16: ThumbnailSpec = {
  width: 1080,
  height: 1920,
  location: "pantry",
  camera: { zoom: 1.25, focusX: 540, focusY: 760 },
  cast,
  text: { headline: ["MƯỜI HAI", "BẢN IN"], kicker: "…ngay trước giờ họp", top: 150, left: 60, width: 960, fontSize: 124 },
  freezeFrame: 40,
};

/** 1:1 teaser image (Facebook / TikTok photo post). */
export const ep011Teaser1x1: ThumbnailSpec = {
  width: 1080,
  height: 1080,
  location: "pantry",
  camera: { zoom: 1.0, focusX: 540, focusY: 770 },
  cast,
  text: { headline: ["BẤM IN 12 LẦN."], kicker: "Và sếp đang tới…", top: 44, left: 44, width: 990, fontSize: 84 },
  freezeFrame: 40,
};
