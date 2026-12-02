import type { ThumbnailSpec } from "../thumbnails/EpisodeThumbnail";

// EP023 thumbnail + teaser layouts (data only). Same office row as scene S3 of
// the video (Kiên guarding his labelled pens, Trinh unimpressed). Text shows
// the premise only — never the punchline (the boss thinks KIÊN is a pen
// brand); see episodes/EP023/social/social.json → spoilerGuard.

const ROW_Y = 420;
const SEATED = 1.25;
const DESK_TOP = ROW_Y + 690 * SEATED;

const cast: ThumbnailSpec["cast"] = [
  { character: "kien", x: 40, y: ROW_Y, scale: SEATED, state: { pose: "computer", seated: true, laptop: true, expression: "suspicious", lookX: 0.3, lookY: 0 } },
  { character: "trinh", x: 540, y: ROW_Y, scale: SEATED, state: { pose: "computer", seated: true, laptop: true, expression: "suspicious", lookX: -0.85, lookY: 0 } },
];

/** 9:16 cover for YouTube Shorts / Facebook Reels / TikTok. Rendered at 2x (2160x3840). */
export const ep023Thumb9x16: ThumbnailSpec = {
  width: 1080,
  height: 1920,
  location: "office",
  clock: { hour: 14, minute: 0 },
  camera: { zoom: 1.2, focusX: 540, focusY: 800 },
  deskTop: DESK_TOP,
  cast,
  text: { headline: ["CÂY BÚT", "BIẾN MẤT"], kicker: "…50 cây ghi tên, còn 3", top: 140, left: 60, width: 960, fontSize: 124 },
  freezeFrame: 40,
};

/** 1:1 teaser image (Facebook / TikTok photo post). */
export const ep023Teaser1x1: ThumbnailSpec = {
  width: 1080,
  height: 1080,
  location: "office",
  clock: { hour: 14, minute: 0 },
  camera: { zoom: 1.1, focusX: 540, focusY: 820 },
  deskTop: DESK_TOP,
  cast,
  text: { headline: ["AI LẤY BÚT CỦA KIÊN?"], kicker: "Mười hai cây. Còn một.", top: 44, left: 44, width: 990, fontSize: 70 },
  freezeFrame: 40,
};
