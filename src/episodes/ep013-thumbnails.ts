import type { ThumbnailSpec } from "../thumbnails/EpisodeThumbnail";

// EP013 thumbnail + teaser layouts (data only). Same rig, office background and
// placement as scene S5 of the video (Sếp stops and stares at the plant in the
// corner, Kiên frozen at his desk). Text shows the premise only — never the
// punchline (Kiên is the third to replace the plant, Sếp the second); see
// episodes/EP013/social/social.json → spoilerGuard.

const ROW_Y = 420;
const SEATED = 1.25;
const DESK_TOP = ROW_Y + 690 * SEATED;

const cast: ThumbnailSpec["cast"] = [
  { character: "kien", x: 40, y: ROW_Y, scale: SEATED, state: { pose: "computer", seated: true, laptop: true, expression: "embarrassed", lookX: 0.85, lookY: 0 } },
  { character: "sep", x: 520, y: 430, scale: 1.05, state: { pose: "standing", expression: "suspicious", lookX: 0.85, lookY: 0.1 } },
];

/** 9:16 cover for YouTube Shorts / Facebook Reels / TikTok. Rendered at 2x (2160x3840). */
export const ep013Thumb9x16: ThumbnailSpec = {
  width: 1080,
  height: 1920,
  location: "office",
  clock: { hour: 9, minute: 30 },
  camera: { zoom: 1.2, focusX: 600, focusY: 760 },
  deskTop: DESK_TOP,
  cast,
  text: { headline: ["CÂY CỦA SẾP"], kicker: "…12 năm tuổi", top: 150, left: 60, width: 960, fontSize: 124 },
  freezeFrame: 40,
};

/** 1:1 teaser image (Facebook / TikTok photo post). */
export const ep013Teaser1x1: ThumbnailSpec = {
  width: 1080,
  height: 1080,
  location: "office",
  clock: { hour: 9, minute: 30 },
  camera: { zoom: 1.1, focusX: 560, focusY: 800 },
  deskTop: DESK_TOP,
  cast,
  text: { headline: ["CHĂM CÂY GIÚP SẾP."], kicker: "Ba tuần sau…", top: 44, left: 44, width: 990, fontSize: 80 },
  freezeFrame: 40,
};
