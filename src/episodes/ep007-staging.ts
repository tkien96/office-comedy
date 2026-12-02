import type { EpisodeStaging } from "../episode/types";

// EP007 staging (data only). Script and timing come from
// episodes/EP007/script/script.json + script/timeline.json; this file only says
// where characters stand and which on-screen cards support the story.
// Office: same seated row as earlier episodes. Pantry: same placement as EP003.
// Meeting room: Kiên presents next to the screen, Sếp listens.
// Existing card kinds only (no change to the shared renderer).

const ROW_Y = 420;
const SEATED = 1.25;
const DESK_TOP = ROW_Y + 690 * SEATED;

const kienSeat = { character: "kien" as const, x: 40, y: ROW_Y, scale: SEATED, seated: true, laptop: true };
const trinhSeat = { character: "trinh" as const, x: 540, y: ROW_Y, scale: SEATED, seated: true, laptop: true };
const kienPantry = { character: "kien" as const, x: 560, y: 500, scale: 1.1, seated: false, laptop: false };
const sepPantry = { character: "sep" as const, x: 40, y: 470, scale: 1.1, seated: false, laptop: false };

export const ep007Staging: EpisodeStaging = {
  episode: "EP007",
  scenes: [
    {
      scene: "S1",
      location: "office",
      deskTop: DESK_TOP,
      clockAt: { hour: 9, minute: 0 },
      cast: [kienSeat, trinhSeat],
      camera: [
        { atBeat: "n01", zoom: 1.12, focusX: 290, focusY: 760, rampFrames: 1 },
        { atBeat: "a01", zoom: 1, focusX: 540, focusY: 960, rampFrames: 12 },
      ],
      // a01: "Trinh liếc quanh văn phòng, kéo ghế sát bàn Kiên."
      cues: { a01: { expression: { trinh: "suspicious", kien: "suspicious" }, lean: { trinh: -8 } } },
    },
    {
      scene: "S2",
      location: "office",
      deskTop: DESK_TOP,
      clockAt: { hour: 9, minute: 2 },
      cast: [kienSeat, trinhSeat],
      cards: [{ kind: "checklist", fromBeat: "t02", toBeat: "k02", title: "Kế hoạch bí mật", items: ["Bánh kem: Kiên", "Thiệp: Trinh", "Giữ chân sếp: ???"] }],
    },
    {
      scene: "S3",
      location: "pantry",
      deskTop: null,
      cast: [sepPantry, kienPantry],
      cards: [{ kind: "stamp", fromBeat: "k03", text: "Quy trình bánh kem?!", color: "#db2777", x: 450, y: 320, fontSize: 62 }],
      cues: {
        // a02: "Kiên đang cắm nến thì Sếp bước vào. Kiên giấu vội bánh ra sau lưng."
        a02: { expression: { kien: "surprised", sep: "neutral" } },
        // a03: "Kiên thở phào. Kem dính đầy lưng áo."
        a03: { expression: { kien: "embarrassed", sep: "happy" } },
      },
    },
    {
      scene: "S4",
      location: "office",
      deskTop: DESK_TOP,
      clockAt: { hour: 3, minute: 30 },
      cast: [kienSeat, trinhSeat],
      cards: [{ kind: "stamp", fromBeat: "t05", text: "Giữ chân sếp tới 17:00", color: "#dc2626", x: 400, y: 345, fontSize: 56 }],
      cues: {
        // a04: "Sếp đi ngang qua. Kiên nhét vội tấm thiệp vào trong áo, ngồi thẳng lưng."
        a04: { expression: { kien: "embarrassed", trinh: "surprised" }, lean: { kien: -4 } },
      },
    },
    {
      scene: "S5",
      location: "meeting",
      deskTop: null,
      cast: [
        { character: "sep", x: 40, y: 540, scale: 1.0, seated: false, laptop: false },
        { character: "kien", x: 560, y: 540, scale: 1.0, seated: false, laptop: false },
      ],
      cards: [
        { kind: "progress", fromBeat: "a05", toBeat: "n03b", title: "Họp khẩn: quy trình họp khẩn", doneLabel: "15 phút… vẫn chưa hết" },
        { kind: "stamp", fromBeat: "s05", text: "17:00", color: "#16a34a", x: 800, y: 165, fontSize: 90 },
      ],
      cues: {
        // a05: "Kiên nói huyên thuyên, chỉ lung tung lên màn hình trống."
        a05: { expression: { kien: "embarrassed", sep: "neutral" } },
      },
    },
    {
      scene: "S6",
      location: "pantry",
      deskTop: null,
      cast: [sepPantry, kienPantry],
      camera: [{ atBeat: "a07", zoom: 1.15, focusX: 780, focusY: 780, rampFrames: 10 }],
      cards: [{ kind: "stamp", fromBeat: "s07", text: "Sinh nhật: KIÊN", color: "#16a34a", x: 450, y: 320, fontSize: 72 }],
      cues: {
        // a06: "Kiên bưng bánh kem nến đã thắp, bước ra trước mặt Sếp."
        a06: { expression: { kien: "happy", sep: "happy" } },
        // a07: "Kiên đứng sững, bánh kem trên tay."
        a07: { expression: { kien: "surprised", sep: "happy" } },
      },
    },
    {
      scene: "S7",
      location: "pantry",
      deskTop: null,
      cast: [{ character: "trinh", x: 60, y: 500, scale: 1.1, seated: false, laptop: false }, kienPantry],
      camera: [
        { atBeat: "a08", zoom: 1.05, focusX: 780, focusY: 800, rampFrames: 14 },
        { atBeat: "n04", zoom: 1.2, focusX: 780, focusY: 760, rampFrames: 16 },
      ],
      cards: [{ kind: "checklist", fromBeat: "t08", toBeat: "k08", title: "Thiệp của cả phòng", items: ["Chúc Kiên tuổi mới vui vẻ!", "Bớt cả nể nha anh!", "Cảm ơn vì cái bánh."] }],
      cues: {
        // a08: "Kiên lấy tấm thiệp nhàu nát trong áo ra, mở đọc, rồi bật cười."
        a08: { expression: { kien: "happy", trinh: "happy" } },
        // a09: "Kiên thổi nến."
        a09: { expression: { kien: "happy" } },
      },
    },
  ],
};
