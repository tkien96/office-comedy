import type { CastPlacement, EpisodeStaging } from "../episode/types";

// EP020 staging (data only). Script and timing come from
// episodes/EP020/script/script.json + script/timeline.json; this file only says
// where characters stand and which on-screen cards support the story.
// The socket, battery levels and the charging schedule are text cards.
// Stamps stay until the scene ends (shared renderer): at most one per scene.

const ROW_Y = 420;
const SEATED = 1.25;
const DESK_TOP = ROW_Y + 690 * SEATED;

const kienSeat: CastPlacement = { character: "kien", x: 40, y: ROW_Y, scale: SEATED, seated: true, laptop: true };
const trinhSeat: CastPlacement = { character: "trinh", x: 540, y: ROW_Y, scale: SEATED, seated: true, laptop: true };
const sepBehind: CastPlacement = { character: "sep", x: 330, y: 430, scale: 1.05, seated: false, laptop: false };

export const ep020Staging: EpisodeStaging = {
  episode: "EP020",
  scenes: [
    {
      scene: "S1",
      location: "office",
      deskTop: DESK_TOP,
      clockAt: { hour: 13, minute: 30 },
      cast: [kienSeat, trinhSeat],
      camera: [{ atBeat: "n02", zoom: 1.12, focusX: 280, focusY: 760, rampFrames: 18 }],
      cards: [{ kind: "checklist", fromBeat: "a01", toBeat: "t02", title: "Thông báo: phòng đang sửa điện", items: ["Ổ cắm còn hoạt động: 1", "Vị trí: dưới bàn Kiên"] }],
      cues: {
        // a01: "Thẻ thông báo: Phòng đang sửa điện…"
        a01: { expression: { kien: "neutral", trinh: "surprised" } },
      },
    },
    {
      scene: "S2",
      location: "office",
      deskTop: DESK_TOP,
      clockAt: { hour: 13, minute: 55 },
      cast: [kienSeat, trinhSeat],
      cards: [{ kind: "stamp", fromBeat: "t04", text: "Pin: 3%", color: "#b91c1c", x: 420, y: 470, fontSize: 80 }],
      cues: {
        // a02: "Trinh đặt hộp bánh lên bàn Kiên, mỉm cười."
        a02: { expression: { trinh: "happy", kien: "suspicious" } },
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
      cards: [
        { kind: "checklist", fromBeat: "a03", toBeat: "k05", title: "Lịch sạc (chủ ổ cắm: Kiên)", items: ["14:00 · Trinh", "14:15 · Kiên", "14:30 · Kiên", "14:45 · Kiên"] },
        { kind: "checklist", fromBeat: "k05b", title: "Thêm lượt sạc", items: ["Bánh ngọt: 15 phút", "Bánh mặn: 30 phút"] },
      ],
      cues: {
        // a03: "Pantry. Thẻ Lịch sạc chia từng 15 phút…"
        a03: { expression: { kien: "happy", trinh: "suspicious" } },
      },
    },
    {
      scene: "S4",
      location: "meeting",
      deskTop: null,
      cast: [
        { character: "sep", x: 40, y: 540, scale: 1.0, seated: false, laptop: false },
        { character: "kien", x: 560, y: 540, scale: 1.0, seated: false, laptop: false },
      ],
      cards: [{ kind: "stamp", fromBeat: "a04", text: "Pin 0%", color: "#b91c1c", x: 540, y: 170, fontSize: 84 }],
      cues: {
        // a04: "Phòng họp. Sếp đang thuyết trình thì laptop tắt phụt. Thẻ: Pin 0%."
        a04: { expression: { sep: "surprised", kien: "surprised" } },
      },
    },
    {
      scene: "S5",
      location: "office",
      deskTop: DESK_TOP,
      clockAt: { hour: 15, minute: 5 },
      cast: [sepBehind, kienSeat, trinhSeat],
      camera: [
        { atBeat: "n04", zoom: 1.12, focusX: 280, focusY: 760, rampFrames: 18 },
        { atBeat: "k08", zoom: 1, focusX: 540, focusY: 960, rampFrames: 12 },
      ],
      cards: [{ kind: "checklist", fromBeat: "a05", toBeat: "k08", title: "Lịch sạc", items: ["15:00 · Trinh (đang sạc)", "15:15 · Sếp"] }],
      cues: {
        // a05: "Văn phòng. Sếp đứng sau bàn, tay cầm sạc, chờ sau Trinh…"
        a05: { expression: { sep: "neutral", kien: "embarrassed", trinh: "embarrassed" } },
      },
    },
    {
      scene: "S6",
      location: "office",
      deskTop: DESK_TOP,
      clockAt: { hour: 15, minute: 20 },
      cast: [sepBehind, kienSeat, trinhSeat],
      cards: [
        { kind: "checklist", fromBeat: "s06", toBeat: "s07", title: "Việc mới của Kiên", items: ["Lập lịch họp cả phòng", "Mỗi cuộc họp: 15 phút"] },
        { kind: "stamp", fromBeat: "a06", text: "Điện đã có lại", color: "#15803d", x: 420, y: 470, fontSize: 68 },
      ],
      cues: {
        // a06: "Thẻ: Điện đã có lại, mọi ổ cắm hoạt động. Kiên thở dài; kết thúc."
        a06: { expression: { kien: "embarrassed", sep: "happy", trinh: "happy" } },
      },
    },
  ],
};
