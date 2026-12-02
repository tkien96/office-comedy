import type { ThumbnailSpec } from "../thumbnails/EpisodeThumbnail";

// EP012 thumbnail + teaser layouts (data only). Same rig, elevator background and
// placement as scene S3 of the video (stopped at floor 7, Kiên panicking next to
// Sếp). Text shows the premise only — never the punchline (nobody pressed a
// floor); see episodes/EP012/social/social.json → spoilerGuard.

const castAt = (y: number, scale: number): ThumbnailSpec["cast"] => [
  { character: "kien", x: 40, y, scale, state: { pose: "standing", expression: "surprised", lookX: 0.85, lookY: 0 } },
  { character: "sep", x: 1040 - 400 * scale, y, scale, state: { pose: "standing", expression: "neutral", lookX: -0.85, lookY: 0 } },
];

/** 9:16 cover for YouTube Shorts / Facebook Reels / TikTok. Rendered at 2x (2160x3840). */
export const ep012Thumb9x16: ThumbnailSpec = {
  width: 1080,
  height: 1920,
  location: "elevator",
  elevator: { floor: 7 },
  camera: { zoom: 1.0, focusX: 540, focusY: 960 },
  // Characters stand low so the floor indicator ("7") stays visible above the text.
  cast: castAt(880, 1.05),
  text: { headline: ["KẸT THANG MÁY", "VỚI SẾP"], kicker: "…lúc đang đi muộn", top: 430, left: 60, width: 960, fontSize: 112 },
  freezeFrame: 40,
};

/** 1:1 teaser image (Facebook / TikTok photo post). */
export const ep012Teaser1x1: ThumbnailSpec = {
  width: 1080,
  height: 1080,
  location: "elevator",
  elevator: { floor: 7 },
  camera: { zoom: 1.0, focusX: 540, focusY: 760 },
  cast: castAt(580, 1.0),
  text: { headline: ["KẸT Ở TẦNG 7."], kicker: "Cùng sếp. Mười phút.", top: 170, left: 44, width: 740, fontSize: 84 },
  freezeFrame: 40,
};
