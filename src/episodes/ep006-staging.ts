import type { EpisodeStaging } from "../episode/types";

// EP006 staging (data only). Script and timing come from
// episodes/EP006/script/script.json + script/timeline.json; this file only says
// where characters stand and which on-screen cards support the story.
// A running "Đã từ chối: N" card counts Kiên's refusals (title = counter).
// Office: same seated row as earlier episodes; Sếp stands behind, between the
// desks (drawn first). Pantry: same placement as EP003.
// Existing card kinds only (no change to the shared renderer).

const ROW_Y = 420;
const SEATED = 1.25;
const DESK_TOP = ROW_Y + 690 * SEATED;

const kienSeat = { character: "kien" as const, x: 40, y: ROW_Y, scale: SEATED, seated: true, laptop: true };
const trinhSeat = { character: "trinh" as const, x: 540, y: ROW_Y, scale: SEATED, seated: true, laptop: true };
const sepBehind = { character: "sep" as const, x: 330, y: 360, scale: 1.05, seated: false, laptop: false };

export const ep006Staging: EpisodeStaging = {
  episode: "EP006",
  scenes: [
    {
      scene: "S1",
      location: "office",
      deskTop: DESK_TOP,
      clockAt: { hour: 8, minute: 30 },
      cast: [kienSeat, trinhSeat],
      camera: [
        { atBeat: "n01", zoom: 1.12, focusX: 290, focusY: 760, rampFrames: 1 },
        { atBeat: "a01", zoom: 1, focusX: 540, focusY: 960, rampFrames: 12 },
      ],
      cards: [{ kind: "checklist", fromBeat: "n02", title: "Học cách từ chối", items: ["Bước 1: Nói “không”", "Bước 2: Không giải thích", "Bước 3: Không áy náy"] }],
      // a01: "Kiên hít một hơi thật sâu, ưỡn ngực, gật đầu với chính mình."
      cues: { a01: { expression: { kien: "happy" }, lean: { kien: -4 } } },
    },
    {
      scene: "S2",
      location: "office",
      deskTop: DESK_TOP,
      clockAt: { hour: 9, minute: 0 },
      cast: [kienSeat, trinhSeat],
      cards: [
        { kind: "checklist", fromBeat: "k02", toBeat: "t03", title: "Đã từ chối: 1", items: ["Trà sữa"] },
        { kind: "checklist", fromBeat: "k03", toBeat: "t04b", title: "Đã từ chối: 2", items: ["Trà sữa", "Sửa máy in"] },
        { kind: "checklist", fromBeat: "k03b", toBeat: "n04", title: "Đã từ chối: 3", items: ["Trà sữa", "Sửa máy in", "Cho đi nhờ xe"] },
      ],
      cues: {
        // a02: "Trinh khựng lại, điện thoại vẫn giơ lưng chừng."
        a02: { expression: { trinh: "surprised", kien: "neutral" } },
      },
    },
    {
      scene: "S3",
      location: "pantry",
      deskTop: null,
      cast: [
        { character: "trinh", x: 60, y: 500, scale: 1.1, seated: false, laptop: false },
        { character: "kien", x: 560, y: 500, scale: 1.1, seated: false, laptop: false },
      ],
      camera: [
        { atBeat: "a04", zoom: 1.15, focusX: 780, focusY: 780, rampFrames: 10 },
        { atBeat: "n05", zoom: 1, focusX: 540, focusY: 960, rampFrames: 12 },
      ],
      cards: [
        { kind: "checklist", fromBeat: "k05", toBeat: "t06", title: "Đã từ chối: 4", items: ["…", "Cho mượn sạc"] },
        { kind: "checklist", fromBeat: "k06", toBeat: "t07", title: "Đã từ chối: 5", items: ["…", "Bánh Trinh làm"] },
        { kind: "checklist", fromBeat: "k07", toBeat: "n05", title: "Đã từ chối: 6", items: ["…", "Bông lan trứng muối (đau lòng)"] },
      ],
      cues: {
        // a03: "Kiên rót cà phê. Trinh đi vào, tay cầm hộp bánh, mắt nheo lại thử thách."
        a03: { expression: { kien: "neutral", trinh: "suspicious" } },
        // a04: "Kiên nhìn hộp bánh, nuốt nước bọt, mặt đau khổ."
        a04: { expression: { kien: "embarrassed", trinh: "happy" } },
      },
    },
    {
      scene: "S4",
      location: "office",
      deskTop: DESK_TOP,
      clockAt: { hour: 2, minute: 0 },
      cast: [sepBehind, kienSeat, trinhSeat],
      camera: [
        { atBeat: "a06", zoom: 1.14, focusX: 290, focusY: 760, rampFrames: 8 },
        { atBeat: "s03", zoom: 1, focusX: 540, focusY: 960, rampFrames: 12 },
      ],
      cards: [{ kind: "stamp", fromBeat: "k09", text: "“Dạ KHÔNG!”", color: "#dc2626", x: 400, y: 340, fontSize: 80 }],
      cues: {
        // a05: "Sếp đi tới bàn Kiên, tay cầm tờ giấy. Trinh ở bàn bên dỏng tai nghe."
        a05: { expression: { sep: "neutral", kien: "neutral", trinh: "suspicious" } },
        // a06: "Một giây im lặng. Nụ cười của Kiên tắt dần. Kiên tái mặt."
        a06: { expression: { kien: "surprised", sep: "neutral" } },
      },
    },
    {
      scene: "S5",
      location: "office",
      deskTop: DESK_TOP,
      clockAt: { hour: 2, minute: 2 },
      cast: [sepBehind, kienSeat, trinhSeat],
      cards: [{ kind: "stamp", fromBeat: "s05", text: "Thứ Sáu: Trinh nghỉ", color: "#16a34a", x: 400, y: 345, fontSize: 60 }],
      cues: {
        // a07: "Sếp đi khỏi. Trinh quay sang Kiên, nháy mắt, làm động tác cảm ơn."
        a07: { expression: { trinh: "happy", kien: "embarrassed", sep: "happy" } },
      },
    },
    {
      scene: "S6",
      location: "office",
      deskTop: DESK_TOP,
      clockAt: { hour: 5, minute: 0 },
      cast: [kienSeat, trinhSeat],
      camera: [{ atBeat: "n06", zoom: 1.12, focusX: 290, focusY: 760, rampFrames: 14 }],
      cards: [{ kind: "stamp", fromBeat: "k11", text: "Trực thứ Sáu: Kiên", color: "#dc2626", x: 400, y: 345, fontSize: 60 }],
      // a08: "Kiên lặng lẽ cất cuốn sách vào ngăn kéo."
      cues: { a08: { expression: { kien: "embarrassed" }, lean: { kien: 6 } } },
    },
  ],
};
