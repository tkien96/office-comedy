import type { ThumbnailSpec } from "../thumbnails/EpisodeThumbnail";

// EP017 thumbnail + teaser layouts (data only). 9:16: same office row as scene
// S3 (Kiên and Trinh freeze when the boss video-calls). 1:1: the hotel room of
// scene S4. Text shows the premise only — never the punchline (both sides keep
// each other's secret); see episodes/EP017/social/social.json → spoilerGuard.

const ROW_Y = 420;
const SEATED = 1.25;
const DESK_TOP = ROW_Y + 690 * SEATED;

/** 9:16 cover for YouTube Shorts / Facebook Reels / TikTok. Rendered at 2x (2160x3840). */
export const ep017Thumb9x16: ThumbnailSpec = {
  width: 1080,
  height: 1920,
  location: "office",
  clock: { hour: 10, minute: 15 },
  camera: { zoom: 1.25, focusX: 540, focusY: 760 },
  deskTop: DESK_TOP,
  cast: [
    { character: "kien", x: 40, y: ROW_Y, scale: SEATED, state: { pose: "phone", seated: true, laptop: true, expression: "surprised", lookX: 0.3, lookY: 0.2 } },
    { character: "trinh", x: 540, y: ROW_Y, scale: SEATED, state: { pose: "computer", seated: true, laptop: true, expression: "surprised", lookX: -0.85, lookY: 0 } },
  ],
  text: { headline: ["SẾP GỌI VIDEO!"], kicker: "…mở hết bảng tính lên!", top: 150, left: 60, width: 960, fontSize: 112 },
  freezeFrame: 40,
};

/** 1:1 teaser image (Facebook / TikTok photo post). */
export const ep017Teaser1x1: ThumbnailSpec = {
  width: 1080,
  height: 1080,
  location: "hotel",
  camera: { zoom: 1.0, focusX: 540, focusY: 780 },
  cast: [{ character: "sep", x: 330, y: 520, scale: 1.1, state: { pose: "phone", seated: true, laptop: false, expression: "happy", lookX: 0, lookY: 0.2 } }],
  text: { headline: ["SẾP ĐI CÔNG TÁC."], kicker: "Có gì anh gọi video nhé.", top: 44, left: 44, width: 990, fontSize: 80 },
  freezeFrame: 40,
};
