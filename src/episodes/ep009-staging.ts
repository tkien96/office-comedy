import type { EpisodeStaging } from "../episode/types";

// EP009 staging (data only). Script and timing come from
// episodes/EP009/script/script.json + script/timeline.json; this file only says
// where characters stand and which on-screen cards support the story.
// S1 plants the clue: the wall clock shows 11:40 (23:40) while Kiên fills in
// the survey alone. Existing card kinds only (no change to the shared renderer).

const ROW_Y = 420;
const SEATED = 1.25;
const DESK_TOP = ROW_Y + 690 * SEATED;

const kienSeat = { character: "kien" as const, x: 40, y: ROW_Y, scale: SEATED, seated: true, laptop: true };
const trinhSeat = { character: "trinh" as const, x: 540, y: ROW_Y, scale: SEATED, seated: true, laptop: true };
const sepBehind = { character: "sep" as const, x: 330, y: 430, scale: 1.05, seated: false, laptop: false };
const trinhPantry = { character: "trinh" as const, x: 60, y: 500, scale: 1.1, seated: false, laptop: false };
const kienPantry = { character: "kien" as const, x: 560, y: 500, scale: 1.1, seated: false, laptop: false };

export const ep009Staging: EpisodeStaging = {
  episode: "EP009",
  scenes: [
    {
      scene: "S1",
      location: "office",
      deskTop: DESK_TOP,
      clockAt: { hour: 11, minute: 40 },
      // Alone in the office near midnight.
      cast: [kienSeat],
      camera: [
        { atBeat: "n01", zoom: 1.12, focusX: 290, focusY: 760, rampFrames: 1 },
        { atBeat: "a01", zoom: 1, focusX: 540, focusY: 960, rampFrames: 12 },
      ],
      cards: [
        { kind: "checklist", fromBeat: "a01", toBeat: "n04", title: "Khảo sát ẩn danh · Câu 7", items: ["Bạn hài lòng với việc tăng ca?", "1 sao · 2 · 3 · 4 · 5 sao"] },
        { kind: "stamp", fromBeat: "a02", text: "5 sao", color: "#16a34a", x: 400, y: 340, fontSize: 80 },
      ],
      cues: {
        // a01: "Kiên rê chuột qua một sao, ngập ngừng."
        a01: { expression: { kien: "suspicious" } },
        // a02: "Kiên bấm năm sao rồi gửi đi thật nhanh."
        a02: { expression: { kien: "embarrassed" } },
      },
    },
    {
      scene: "S2",
      location: "pantry",
      deskTop: null,
      cast: [trinhPantry, kienPantry],
      cards: [{ kind: "stamp", fromBeat: "t01", text: "Trinh: 1 sao", color: "#dc2626", x: 420, y: 320, fontSize: 60 }],
    },
    {
      scene: "S3",
      location: "meeting",
      deskTop: null,
      cast: [
        { character: "sep", x: 40, y: 540, scale: 1.0, seated: false, laptop: false },
        { character: "kien", x: 560, y: 540, scale: 1.0, seated: false, laptop: false },
      ],
      camera: [{ atBeat: "a04", zoom: 1.15, focusX: 760, focusY: 820, rampFrames: 10 }],
      cards: [
        { kind: "progress", fromBeat: "a03", toBeat: "s03", title: "Khảo sát · Hài lòng với tăng ca", doneLabel: "Trung bình 1,2 sao · có 1 phiếu 5 sao" },
        { kind: "stamp", fromBeat: "s05", text: "Nộp lúc 23:40", color: "#dc2626", x: 560, y: 130, fontSize: 58 },
      ],
      cues: {
        // a03: "Sếp chiếu biểu đồ kết quả khảo sát."
        a03: { expression: { sep: "neutral", kien: "neutral" } },
        // a04: "Kiên đứng hình."
        a04: { expression: { kien: "surprised", sep: "neutral" } },
      },
    },
    {
      scene: "S4",
      location: "office",
      deskTop: DESK_TOP,
      clockAt: { hour: 10, minute: 0 },
      cast: [kienSeat, trinhSeat],
      cards: [{ kind: "checklist", fromBeat: "k06", toBeat: "t07", title: "Phí giữ bí mật", items: ["Trà sữa: 1 ly", "Trinh: hai ly nha"] }],
    },
    {
      scene: "S5",
      location: "office",
      deskTop: DESK_TOP,
      clockAt: { hour: 10, minute: 30 },
      cast: [sepBehind, kienSeat, trinhSeat],
      cards: [
        { kind: "progress", fromBeat: "s09", toBeat: "k08", title: "Từ tháng sau", doneLabel: "Bỏ tăng ca buổi tối" },
        { kind: "stamp", fromBeat: "s10", text: "Tuyên dương!", color: "#ca8a04", x: 400, y: 330, fontSize: 64 },
      ],
      cues: {
        // a05: "Sếp đi tới bàn Kiên. Trinh cúi mặt vào laptop, tai vẫn nghe."
        a05: { expression: { sep: "neutral", kien: "surprised", trinh: "embarrassed" } },
      },
    },
    {
      scene: "S6",
      location: "office",
      deskTop: DESK_TOP,
      clockAt: { hour: 10, minute: 35 },
      cast: [kienSeat, trinhSeat],
      camera: [{ atBeat: "n08", zoom: 1.1, focusX: 400, focusY: 760, rampFrames: 14 }],
      cards: [{ kind: "stamp", fromBeat: "t09", text: "Trà sữa × 2", color: "#db2777", x: 400, y: 340, fontSize: 60 }],
      cues: {
        // a06: "Sếp đi khỏi. Trinh quay sang Kiên, cười tươi."
        a06: { expression: { trinh: "happy", kien: "surprised" } },
        // a07: "Kiên cười gượng, Trinh ra hiệu hai ly; kết thúc."
        a07: { expression: { kien: "embarrassed", trinh: "happy" } },
      },
    },
  ],
};
