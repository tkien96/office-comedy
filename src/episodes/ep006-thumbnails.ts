import type { ThumbnailSpec } from "../thumbnails/EpisodeThumbnail";

// EP006 thumbnail + teaser layouts (data only). Same rig, office background and
// seated row as scene S2 of the video (Kiên proudly refusing, Trinh stunned).
// Text shows the premise only — never the punchline
// (see episodes/EP006/social/social.json → spoilerGuard).

const ROW_Y = 420;
const SEATED = 1.25;
const DESK_TOP = ROW_Y + 690 * SEATED;

const cast: ThumbnailSpec["cast"] = [
  { character: "kien", x: 40, y: ROW_Y, scale: SEATED, state: { pose: "computer", seated: true, laptop: true, expression: "suspicious", lookX: 0.6, lookY: 0, lean: -4 } },
  { character: "trinh", x: 540, y: ROW_Y, scale: SEATED, state: { pose: "phone", seated: true, laptop: true, expression: "surprised", lookX: -0.85, lookY: 0 } },
];

/** 9:16 cover for YouTube Shorts / Facebook Reels / TikTok. Rendered at 2x (2160x3840). */
export const ep006Thumb9x16: ThumbnailSpec = {
  width: 1080,
  height: 1920,
  location: "office",
  clock: { hour: 9, minute: 0 },
  camera: { zoom: 1.3, focusX: 540, focusY: 700 },
  deskTop: DESK_TOP,
  cast,
  text: { headline: ["HÔM NAY", "TÔI NÓI", "“KHÔNG”"], kicker: "…với mọi thứ", top: 140, left: 60, width: 960, fontSize: 112 },
  freezeFrame: 40,
};

/** 1:1 teaser image (Facebook / TikTok photo post). */
export const ep006Teaser1x1: ThumbnailSpec = {
  width: 1080,
  height: 1080,
  location: "office",
  clock: { hour: 9, minute: 0 },
  camera: { zoom: 1.15, focusX: 540, focusY: 780 },
  deskTop: DESK_TOP,
  cast,
  text: { headline: ["NGÀY NÓI “KHÔNG”."], kicker: "Từ chối tất cả?", top: 44, left: 44, width: 990, fontSize: 84 },
  freezeFrame: 40,
};
