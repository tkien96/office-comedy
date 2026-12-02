import type { ThumbnailSpec } from "../thumbnails/EpisodeThumbnail";

// EP015 thumbnail + teaser layouts (data only). Same rig, meeting-room background
// and placement as scene S3 of the video (the photo session: Trinh helping,
// Kiên tense in front of the camera). Text shows the premise only — never the
// punchline (Sếp picks the sneeze photo for the company newsletter); see
// episodes/EP015/social/social.json → spoilerGuard.

const cast: ThumbnailSpec["cast"] = [
  { character: "trinh", x: 40, y: 540, scale: 1.0, state: { pose: "standing", expression: "happy", lookX: 0.85, lookY: 0 } },
  { character: "kien", x: 560, y: 540, scale: 1.0, state: { pose: "standing", expression: "embarrassed", lookX: 0, lookY: 0 } },
];

/** 9:16 cover for YouTube Shorts / Facebook Reels / TikTok. Rendered at 2x (2160x3840). */
export const ep015Thumb9x16: ThumbnailSpec = {
  width: 1080,
  height: 1920,
  location: "meeting",
  camera: { zoom: 1.15, focusX: 540, focusY: 860 },
  cast,
  text: { headline: ["ẢNH THẺ", "NHÂN VIÊN"], kicker: "…lần này phải thật đẹp", top: 150, left: 60, width: 960, fontSize: 124 },
  freezeFrame: 40,
};

/** 1:1 teaser image (Facebook / TikTok photo post). */
export const ep015Teaser1x1: ThumbnailSpec = {
  width: 1080,
  height: 1080,
  location: "meeting",
  camera: { zoom: 1.0, focusX: 540, focusY: 820 },
  cast,
  text: { headline: ["CHỤP ẢNH THẺ."], kicker: "Cười lên nào, anh Kiên…", top: 44, left: 44, width: 990, fontSize: 84 },
  freezeFrame: 40,
};
