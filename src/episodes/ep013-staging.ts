import type { CastPlacement, EpisodeStaging } from "../episode/types";

// EP013 staging (data only). Script and timing come from
// episodes/EP013/script/script.json + script/timeline.json; this file only says
// where characters stand and which on-screen cards support the story.
// "The plant" is the potted plant already in the office background (right
// corner, ~x985 y800); its state over the weeks is shown with cards, not by
// redrawing it. Existing backgrounds and card kinds only.

const ROW_Y = 420;
const SEATED = 1.25;
const DESK_TOP = ROW_Y + 690 * SEATED;

const kienSeat: CastPlacement = { character: "kien", x: 40, y: ROW_Y, scale: SEATED, seated: true, laptop: true };
const trinhSeat: CastPlacement = { character: "trinh", x: 540, y: ROW_Y, scale: SEATED, seated: true, laptop: true };
/** Sếp standing by the plant, behind the desk row. */
const sepByPlant: CastPlacement = { character: "sep", x: 520, y: 430, scale: 1.05, seated: false, laptop: false };

export const ep013Staging: EpisodeStaging = {
  episode: "EP013",
  scenes: [
    {
      scene: "S1",
      location: "office",
      deskTop: DESK_TOP,
      clockAt: { hour: 9, minute: 0 },
      cast: [sepByPlant, kienSeat],
      camera: [{ atBeat: "s02", zoom: 1.15, focusX: 760, focusY: 760, rampFrames: 18 }],
      cards: [{ kind: "stamp", fromBeat: "s03", toBeat: "n02", text: "12 năm tuổi", color: "#15803d", x: 560, y: 300, fontSize: 72 }],
    },
    {
      scene: "S2",
      location: "pantry",
      deskTop: null,
      cast: [
        { character: "trinh", x: 60, y: 500, scale: 1.1, seated: false, laptop: false },
        { character: "kien", x: 560, y: 500, scale: 1.1, seated: false, laptop: false },
      ],
      cards: [
        { kind: "checklist", fromBeat: "a01", toBeat: "t03", title: "Công thức chăm cây (theo video)", items: ["Tưới: 3 lần/ngày", "Nước dinh dưỡng: 1 ly mỗi sáng", "Nghe nhạc: cả ngày"] },
      ],
      cues: {
        // a01: "Pantry. Kiên pha nước dinh dưỡng theo video trên điện thoại, cạnh một cái loa nhỏ."
        a01: { expression: { kien: "happy", trinh: "suspicious" } },
      },
    },
    {
      scene: "S3",
      location: "office",
      deskTop: DESK_TOP,
      clockAt: { hour: 16, minute: 0 },
      cast: [kienSeat, trinhSeat],
      camera: [
        { atBeat: "a02", zoom: 1.25, focusX: 985, focusY: 800, rampFrames: 18 },
        { atBeat: "k06", zoom: 1, focusX: 540, focusY: 960, rampFrames: 12 },
      ],
      cards: [
        { kind: "checklist", fromBeat: "a02", toBeat: "t04", title: "Nhật ký cây", items: ["Tuần 1: xanh tốt", "Tuần 2: vàng lá", "Tuần 3: rụng lá"] },
        { kind: "stamp", fromBeat: "t06", toBeat: "n04", text: "Úng nước", color: "#1e3a8a", x: 560, y: 300, fontSize: 80 },
      ],
      cues: {
        // a02: "Văn phòng. Thẻ nhật ký cây: tuần 1 xanh tốt, tuần 2 vàng lá, tuần 3 rụng lá."
        a02: { expression: { kien: "embarrassed", trinh: "neutral" } },
      },
    },
    {
      scene: "S4",
      location: "lobby",
      deskTop: null,
      cast: [
        // Trinh walks in from off-frame left at a03.
        { character: "trinh", x: -460, y: 540, scale: 1.0, seated: false, laptop: false, exit: { atBeat: "a03", toX: 60, frames: 30 } },
        { character: "kien", x: 600, y: 540, scale: 1.0, seated: false, laptop: false },
      ],
      cards: [
        { kind: "stamp", fromBeat: "t08", toBeat: "k09", text: "Tem: Chợ hoa", color: "#b91c1c", x: 540, y: 330, fontSize: 72 },
        { kind: "checklist", fromBeat: "t09", title: "Phí giữ bí mật", items: ["Trà sữa: 1 ly mỗi sáng", "Size: lớn"] },
      ],
      cues: {
        // a03: "Sảnh tòa nhà. Kiên ôm một chậu cây mới giống hệt… Trinh bước vào sảnh."
        a03: { expression: { kien: "embarrassed", trinh: "surprised" } },
      },
    },
    {
      scene: "S5",
      location: "office",
      deskTop: DESK_TOP,
      clockAt: { hour: 9, minute: 30 },
      cast: [
        // Sếp walks in from off-frame right at a04 and stops by the plant.
        { ...sepByPlant, x: 1180, exit: { atBeat: "a04", toX: 520, frames: 36 } },
        kienSeat,
      ],
      camera: [{ atBeat: "s04", zoom: 1.15, focusX: 760, focusY: 760, rampFrames: 18 }],
      cues: {
        // a04: "Văn phòng. Sếp đi ngang qua, dừng lại trước chậu cây."
        a04: { expression: { sep: "suspicious", kien: "embarrassed" } },
      },
    },
    {
      scene: "S6",
      location: "meeting",
      deskTop: null,
      cast: [
        { character: "sep", x: 40, y: 540, scale: 1.0, seated: false, laptop: false },
        { character: "kien", x: 560, y: 540, scale: 1.0, seated: false, laptop: false },
      ],
      camera: [
        { atBeat: "s07", zoom: 1.12, focusX: 280, focusY: 820, rampFrames: 12 },
        { atBeat: "k15", zoom: 1, focusX: 540, focusY: 960, rampFrames: 12 },
      ],
      cards: [
        { kind: "checklist", fromBeat: "s09", toBeat: "k15", title: "Những người từng chăm cây", items: ["1. ???", "2. Sếp (tưới trà)", "3. Kiên (tưới quá nhiều)"] },
        { kind: "stamp", fromBeat: "s10", toBeat: "a05", text: "Chậu: 12 năm tuổi", color: "#15803d", x: 540, y: 150, fontSize: 64 },
      ],
      cues: {
        // a05: "Sếp và Kiên nhìn nhau rồi cùng bật cười; kết thúc."
        a05: { expression: { sep: "happy", kien: "happy" } },
      },
    },
  ],
};
