import type { ThumbnailSpec } from "../thumbnails/EpisodeThumbnail";

// EP008 thumbnail + teaser layouts (data only). Same rig, office background and
// placement as scene S2 of the video (Sếp with his phone behind the desks,
// Kiên and Trinh at their laptops). Text shows the premise only — never the
// punchline (see episodes/EP008/social/social.json → spoilerGuard).

const ROW_Y = 420;
const SEATED = 1.25;
const DESK_TOP = ROW_Y + 690 * SEATED;

const cast: ThumbnailSpec["cast"] = [
  { character: "sep", x: 330, y: 360, scale: 1.05, state: { pose: "phone", expression: "happy", lookX: 0, lookY: 0.4 } },
  { character: "kien", x: 40, y: ROW_Y, scale: SEATED, state: { pose: "computer", seated: true, laptop: true, expression: "surprised", lookX: 0.4, lookY: -0.2 } },
  { character: "trinh", x: 540, y: ROW_Y, scale: SEATED, state: { pose: "phone", seated: true, laptop: true, expression: "surprised", lookX: -0.4, lookY: -0.2 } },
];

/** 9:16 cover for YouTube Shorts / Facebook Reels / TikTok. Rendered at 2x (2160x3840). */
export const ep008Thumb9x16: ThumbnailSpec = {
  width: 1080,
  height: 1920,
  location: "office",
  clock: { hour: 10, minute: 30 },
  camera: { zoom: 1.3, focusX: 540, focusY: 690 },
  deskTop: DESK_TOP,
  cast,
  text: { headline: ["SẾP HỌC", "THẢ CẢM XÚC"], kicker: "…nhóm chat rung liên tục", top: 130, left: 60, width: 960, fontSize: 112 },
  freezeFrame: 40,
};

/** 1:1 teaser image (Facebook / TikTok photo post). */
export const ep008Teaser1x1: ThumbnailSpec = {
  width: 1080,
  height: 1080,
  location: "office",
  clock: { hour: 10, minute: 30 },
  camera: { zoom: 1.05, focusX: 540, focusY: 690 },
  deskTop: DESK_TOP,
  cast,
  text: { headline: ["SẾP VỪA THẢ TIM."], kicker: "Vào tin nhắn nào vậy?", top: 44, left: 44, width: 990, fontSize: 84 },
  freezeFrame: 40,
};
