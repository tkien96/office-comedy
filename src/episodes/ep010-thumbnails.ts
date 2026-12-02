import type { ThumbnailSpec } from "../thumbnails/EpisodeThumbnail";

// EP010 thumbnail + teaser layouts (data only). Same rig, pantry background and
// placement as scene S4 of the video (Kiên "on a call", shaking his phone;
// Sếp walks in). Text shows the premise only — never the punchline (who
// tops the leaderboard, and why); see episodes/EP010/social/social.json → spoilerGuard.

const cast: ThumbnailSpec["cast"] = [
  { character: "sep", x: 40, y: 470, scale: 1.1, state: { pose: "standing", expression: "suspicious", lookX: 0.85, lookY: 0 } },
  { character: "kien", x: 560, y: 500, scale: 1.1, state: { pose: "phone", expression: "happy", lookX: -0.3, lookY: 0 } },
];

/** 9:16 cover for YouTube Shorts / Facebook Reels / TikTok. Rendered at 2x (2160x3840). */
export const ep010Thumb9x16: ThumbnailSpec = {
  width: 1080,
  height: 1920,
  location: "pantry",
  camera: { zoom: 1.25, focusX: 540, focusY: 760 },
  cast,
  text: { headline: ["THỬ THÁCH", "10.000 BƯỚC"], kicker: "…không cần đi bước nào", top: 150, left: 60, width: 960, fontSize: 116 },
  freezeFrame: 40,
};

/** 1:1 teaser image (Facebook / TikTok photo post). */
export const ep010Teaser1x1: ThumbnailSpec = {
  width: 1080,
  height: 1080,
  location: "pantry",
  camera: { zoom: 1.0, focusX: 540, focusY: 770 },
  cast,
  text: { headline: ["ĐIỆN THOẠI TỰ ĐI BỘ?"], kicker: "Mẹo của Kiên có ổn không?", top: 44, left: 44, width: 990, fontSize: 80 },
  freezeFrame: 40,
};
