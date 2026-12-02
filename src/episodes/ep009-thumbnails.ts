import type { ThumbnailSpec } from "../thumbnails/EpisodeThumbnail";

// EP009 thumbnail + teaser layouts (data only). Same rig, meeting-room
// background and placement as scene S3 of the video (Sếp presents the survey
// result, Kiên caught out). Text shows the premise only — never the punchline
// (the 23:40 clue, the end of evening overtime); see
// episodes/EP009/social/social.json → spoilerGuard.

const cast: ThumbnailSpec["cast"] = [
  { character: "sep", x: 40, y: 540, scale: 1.0, state: { pose: "pointing", expression: "happy", lookX: 0.85, lookY: 0 } },
  { character: "kien", x: 560, y: 540, scale: 1.0, state: { pose: "standing", expression: "embarrassed", lookX: -0.85, lookY: 0 } },
];

/** 9:16 cover for YouTube Shorts / Facebook Reels / TikTok. Rendered at 2x (2160x3840). */
export const ep009Thumb9x16: ThumbnailSpec = {
  width: 1080,
  height: 1920,
  location: "meeting",
  camera: { zoom: 1.25, focusX: 540, focusY: 820 },
  cast,
  text: { headline: ["KHẢO SÁT", "ẨN DANH"], kicker: "…ai chấm tăng ca 5 sao?", top: 140, left: 60, width: 960, fontSize: 120 },
  freezeFrame: 40,
};

/** 1:1 teaser image (Facebook / TikTok photo post). */
export const ep009Teaser1x1: ThumbnailSpec = {
  width: 1080,
  height: 1080,
  location: "meeting",
  camera: { zoom: 1.0, focusX: 540, focusY: 830 },
  cast,
  text: { headline: ["TĂNG CA: 5 SAO?"], kicker: "Sếp muốn tuyên dương người này.", top: 44, left: 44, width: 990, fontSize: 84 },
  freezeFrame: 40,
};
