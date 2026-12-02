import type { EpisodeStaging } from "../episode/types";

// EP008 staging (data only). Script and timing come from
// episodes/EP008/script/script.json + script/timeline.json; this file only says
// where characters stand and which on-screen cards support the story.
// Office only: seated row as in earlier episodes; Sếp stands behind, between
// the desks (drawn first). The group chat is shown as checklist cards, with
// reactions written as words (the video font may not render emoji).
// Existing card kinds only (no change to the shared renderer).

const ROW_Y = 420;
const SEATED = 1.25;
const DESK_TOP = ROW_Y + 690 * SEATED;

const kienSeat = { character: "kien" as const, x: 40, y: ROW_Y, scale: SEATED, seated: true, laptop: true };
const trinhSeat = { character: "trinh" as const, x: 540, y: ROW_Y, scale: SEATED, seated: true, laptop: true };
const sepBehind = { character: "sep" as const, x: 330, y: 360, scale: 1.05, seated: false, laptop: false };
const CHAT = "Nhóm chat · Phòng Kinh doanh";

export const ep008Staging: EpisodeStaging = {
  episode: "EP008",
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
      // a01: "Sếp đi tới bàn Kiên, cầm điện thoại, vẻ quyết tâm."
      cues: { a01: { expression: { kien: "surprised", trinh: "neutral" } } },
    },
    {
      scene: "S2",
      location: "office",
      deskTop: DESK_TOP,
      clockAt: { hour: 9, minute: 5 },
      // Sếp a little lower here so the lesson card does not cover his head.
      cast: [{ ...sepBehind, y: 430 }, kienSeat, trinhSeat],
      cards: [{ kind: "checklist", fromBeat: "k01", toBeat: "k03", title: "Bài học: thả cảm xúc", items: ["Nhấn giữ tin nhắn", "Trái tim = thích", "Mặt cười chảy nước mắt = buồn cười"] }],
    },
    {
      scene: "S3",
      location: "office",
      deskTop: DESK_TOP,
      clockAt: { hour: 10, minute: 30 },
      cast: [kienSeat, trinhSeat],
      cards: [
        { kind: "checklist", fromBeat: "a02", toBeat: "k04", title: CHAT, items: ["Trinh: Em lỡ làm vỡ cốc của sếp rồi ạ.", "Sếp đã thả: trái tim"] },
        { kind: "checklist", fromBeat: "a03", toBeat: "k05", title: CHAT, items: ["Kiên: Báo cáo tháng bị lỗi, em đang sửa ạ.", "Sếp đã thả: mặt cười chảy nước mắt"] },
        { kind: "stamp", fromBeat: "n03", text: "27 cảm xúc · 3 đúng chỗ", color: "#dc2626", x: 370, y: 350, fontSize: 48 },
      ],
      cues: {
        // a02: "Trinh nhắn… Ngay lập tức: Sếp thả trái tim."
        a02: { expression: { trinh: "surprised", kien: "neutral" } },
        // a03: "Kiên nhắn… Ngay lập tức: Sếp thả mặt cười chảy nước mắt."
        a03: { expression: { kien: "surprised", trinh: "suspicious" } },
      },
    },
    {
      scene: "S4",
      location: "office",
      deskTop: DESK_TOP,
      clockAt: { hour: 11, minute: 0 },
      cast: [sepBehind, kienSeat, trinhSeat],
      cues: {
        // a04: "Kiên rón rén tới bên Sếp, tay cầm điện thoại."
        a04: { expression: { kien: "embarrassed", sep: "neutral", trinh: "neutral" } },
      },
    },
    {
      scene: "S5",
      location: "office",
      deskTop: DESK_TOP,
      clockAt: { hour: 11, minute: 10 },
      cast: [kienSeat, trinhSeat],
      cards: [
        {
          kind: "checklist",
          fromBeat: "a05",
          toBeat: "k09",
          title: CHAT,
          items: ["Sếp: Anh xin lỗi các em vì đã thả", "cảm xúc chưa đúng chỗ. Anh sẽ học thêm.", "(kèm: mặt cười chảy nước mắt)"],
        },
      ],
      cues: {
        // a05: "Cuối tin: một mặt cười chảy nước mắt."
        a05: { expression: { kien: "surprised", trinh: "surprised" } },
      },
    },
    {
      scene: "S6",
      location: "office",
      deskTop: DESK_TOP,
      clockAt: { hour: 11, minute: 12 },
      cast: [sepBehind, kienSeat, trinhSeat],
      camera: [{ atBeat: "n05", zoom: 1.1, focusX: 400, focusY: 720, rampFrames: 14 }],
      cards: [{ kind: "stamp", fromBeat: "s08", text: "Cố ý!", color: "#16a34a", x: 260, y: 300, fontSize: 96 }],
      cues: {
        // a06: "Kiên vừa đứng dậy thì Sếp đã đứng sau lưng, tay cầm tách trà, mỉm cười."
        a06: { expression: { sep: "happy", kien: "surprised", trinh: "happy" } },
        // a07: "Giữ khung hình Kiên và Sếp cùng cười."
        a07: { expression: { sep: "happy", kien: "happy", trinh: "happy" } },
      },
    },
  ],
};
