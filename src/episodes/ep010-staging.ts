import type { EpisodeStaging } from "../episode/types";

// EP010 staging (data only). Script and timing come from
// episodes/EP010/script/script.json + script/timeline.json; this file only says
// where characters stand and which on-screen cards support the story.
// Office seated row as in earlier episodes, pantry (S4) and meeting room (S5).
// The step leaderboard is shown with checklist/progress cards; the prize (a day
// off) is planted in S1. Existing card kinds only (no change to the shared renderer).

const ROW_Y = 420;
const SEATED = 1.25;
const DESK_TOP = ROW_Y + 690 * SEATED;

const kienSeat = { character: "kien" as const, x: 40, y: ROW_Y, scale: SEATED, seated: true, laptop: true };
const trinhSeat = { character: "trinh" as const, x: 540, y: ROW_Y, scale: SEATED, seated: true, laptop: true };
// Sếp behind the desks (drawn first); a little low so top cards clear his head.
const sepBehind = { character: "sep" as const, x: 330, y: 430, scale: 1.05, seated: false, laptop: false };

export const ep010Staging: EpisodeStaging = {
  episode: "EP010",
  scenes: [
    {
      scene: "S1",
      location: "office",
      deskTop: DESK_TOP,
      clockAt: { hour: 9, minute: 0 },
      cast: [kienSeat, trinhSeat],
      camera: [
        { atBeat: "n01", zoom: 1.12, focusX: 290, focusY: 760, rampFrames: 1 },
        { atBeat: "t01", zoom: 1, focusX: 540, focusY: 960, rampFrames: 12 },
      ],
      cards: [{ kind: "checklist", fromBeat: "n01", toBeat: "t01", title: "Thử thách 10.000 bước / ngày", items: ["Giải nhất: 1 ngày nghỉ phép", "Bảng xếp hạng cập nhật cả ngày"] }],
    },
    {
      scene: "S2",
      location: "office",
      deskTop: DESK_TOP,
      clockAt: { hour: 10, minute: 0 },
      cast: [kienSeat, trinhSeat],
      cards: [
        { kind: "checklist", fromBeat: "a01", toBeat: "k02b", title: "Mẹo 1: ghế xoay", items: ["Buộc điện thoại vào chân ghế", "Xoay. Xoay nữa. Xoay tiếp."] },
        { kind: "stamp", fromBeat: "n03", text: "+200 bước", color: "#16a34a", x: 380, y: 340, fontSize: 72 },
      ],
      cues: {
        // a01: "Kiên buộc điện thoại vào chân ghế xoay rồi xoay ghế liên tục."
        a01: { expression: { kien: "happy", trinh: "suspicious" }, lean: { kien: 8 } },
      },
    },
    {
      scene: "S3",
      location: "office",
      deskTop: DESK_TOP,
      clockAt: { hour: 11, minute: 0 },
      // Kiên's seat is empty; Sếp stands behind it.
      cast: [{ ...sepBehind, x: 60 }, trinhSeat],
      cues: {
        // a02: "Ghế Kiên trống. Sếp đi tới, cầm tập hồ sơ."
        a02: { expression: { sep: "neutral", trinh: "neutral" } },
      },
    },
    {
      scene: "S4",
      location: "pantry",
      deskTop: null,
      cast: [
        { character: "sep", x: 40, y: 470, scale: 1.1, seated: false, laptop: false },
        { character: "kien", x: 560, y: 500, scale: 1.1, seated: false, laptop: false },
      ],
      cards: [
        { kind: "checklist", fromBeat: "a03", toBeat: "k03", title: "Mẹo 2: nghe máy", items: ["Áp điện thoại vào tai", "Tay kia lắc thật đều"] },
        { kind: "stamp", fromBeat: "n04", text: "+100 bước", color: "#16a34a", x: 420, y: 320, fontSize: 72 },
      ],
      cues: {
        // a03: "Kiên áp điện thoại vào tai, tay kia lắc lia lịa."
        a03: { expression: { kien: "happy", sep: "neutral" } },
      },
    },
    {
      scene: "S5",
      location: "meeting",
      deskTop: null,
      cast: [
        { character: "trinh", x: 40, y: 540, scale: 1.0, seated: false, laptop: false },
        { character: "kien", x: 560, y: 540, scale: 1.0, seated: false, laptop: false },
      ],
      cards: [{ kind: "progress", fromBeat: "n05", toBeat: "n06", title: "Bảng xếp hạng · 16:00", doneLabel: "Hạng 1: Kiên · 11.300 bước" }],
      cues: {
        // a04: "Kiên ngồi khuất sau ghế, lắc điện thoại bằng cả hai tay. Trinh mở cửa bước vào."
        a04: { expression: { kien: "suspicious", trinh: "surprised" } },
      },
    },
    {
      scene: "S6",
      location: "office",
      deskTop: DESK_TOP,
      clockAt: { hour: 5, minute: 30 },
      cast: [sepBehind, kienSeat, trinhSeat],
      camera: [{ atBeat: "n07", zoom: 1.1, focusX: 400, focusY: 760, rampFrames: 14 }],
      cards: [
        { kind: "checklist", fromBeat: "a05", toBeat: "k08", title: "Bảng xếp hạng · cuối ngày", items: ["1. Sếp: 12.000 bước", "2. Kiên: 11.300 bước", "3. Trinh: 9.800 bước"] },
        { kind: "stamp", fromBeat: "s08", text: "Nghỉ phép: Sếp", color: "#ca8a04", x: 400, y: 330, fontSize: 64 },
      ],
      cues: {
        // a05: "Thẻ bảng xếp hạng cuối: Sếp 12.000 bước…"
        a05: { expression: { kien: "surprised", trinh: "surprised", sep: "neutral" } },
        // a06: "Sếp nhấp ngụm trà, mỉm cười đi về phòng; Kiên ngồi thụp xuống ghế."
        a06: { expression: { sep: "happy", kien: "embarrassed", trinh: "happy" }, lean: { kien: -6 } },
      },
    },
  ],
};
