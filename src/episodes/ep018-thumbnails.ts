import type { ThumbnailSpec } from "../thumbnails/EpisodeThumbnail";

// EP018 thumbnail + teaser layouts (data only). Same office row as scene S3 of
// the video (Kiên finds his assistant accepted twelve tasks; Trinh amused).
// Text shows the premise only — never the punchline (the boss's assistant is
// on the other end); see episodes/EP018/social/social.json → spoilerGuard.

const ROW_Y = 420;
const SEATED = 1.25;
const DESK_TOP = ROW_Y + 690 * SEATED;

const cast: ThumbnailSpec["cast"] = [
  { character: "kien", x: 40, y: ROW_Y, scale: SEATED, state: { pose: "phone", seated: true, laptop: true, expression: "surprised", lookX: 0.3, lookY: 0.2 } },
  { character: "trinh", x: 540, y: ROW_Y, scale: SEATED, state: { pose: "computer", seated: true, laptop: true, expression: "happy", lookX: -0.85, lookY: 0 } },
];

/** 9:16 cover for YouTube Shorts / Facebook Reels / TikTok. Rendered at 2x (2160x3840). */
export const ep018Thumb9x16: ThumbnailSpec = {
  width: 1080,
  height: 1920,
  location: "office",
  clock: { hour: 9, minute: 40 },
  camera: { zoom: 1.25, focusX: 540, focusY: 760 },
  deskTop: DESK_TOP,
  cast,
  text: { headline: ["TRỢ LÝ ẢO", "TRẢ LỜI THAY"], kicker: "…12 việc trong 5 phút", top: 140, left: 60, width: 960, fontSize: 112 },
  freezeFrame: 40,
};

/** 1:1 teaser image (Facebook / TikTok photo post). */
export const ep018Teaser1x1: ThumbnailSpec = {
  width: 1080,
  height: 1080,
  location: "office",
  clock: { hour: 9, minute: 40 },
  camera: { zoom: 1.15, focusX: 540, focusY: 780 },
  deskTop: DESK_TOP,
  cast,
  text: { headline: ["“DẠ EM LÀM ĐƯỢC Ạ.”"], kicker: "Trợ lý ảo của Kiên", top: 44, left: 44, width: 990, fontSize: 76 },
  freezeFrame: 40,
};
