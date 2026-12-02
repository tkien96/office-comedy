import type { CastPlacement, EpisodeStaging } from "../episode/types";

// EP015 staging (data only). Script and timing come from
// episodes/EP015/script/script.json + script/timeline.json; this file only says
// where characters stand and which on-screen cards support the story.
// The ID photo itself is never drawn: shots, the gate screen and the elevator
// newsletter are text cards. The photographer is off frame. Camera "punches"
// stand in for the flash. Existing backgrounds and card kinds only.

const ROW_Y = 420;
const SEATED = 1.25;
const DESK_TOP = ROW_Y + 690 * SEATED;

const kienSeat: CastPlacement = { character: "kien", x: 40, y: ROW_Y, scale: SEATED, seated: true, laptop: true };
const trinhSeat: CastPlacement = { character: "trinh", x: 540, y: ROW_Y, scale: SEATED, seated: true, laptop: true };
const sepBehind: CastPlacement = { character: "sep", x: 520, y: 430, scale: 1.05, seated: false, laptop: false };

const SHOT1 = "Ảnh 1: nhắm mắt";
const SHOT2 = "Ảnh 2: nhắm mắt";
const SHOT3 = "Ảnh 3: đang hắt hơi";

export const ep015Staging: EpisodeStaging = {
  episode: "EP015",
  scenes: [
    {
      scene: "S1",
      location: "office",
      deskTop: DESK_TOP,
      clockAt: { hour: 10, minute: 0 },
      cast: [kienSeat, trinhSeat],
      camera: [
        { atBeat: "n01", zoom: 1.15, focusX: 280, focusY: 760, rampFrames: 1 },
        { atBeat: "a01", zoom: 1, focusX: 540, focusY: 960, rampFrames: 12 },
      ],
      cards: [{ kind: "checklist", fromBeat: "a01", toBeat: "k01", title: "Thông báo", items: ["Chiều nay chụp lại ảnh thẻ", "Dùng cho thẻ ra vào và trang nội bộ"] }],
      cues: {
        // a01: "Thẻ thông báo: Chiều nay chụp lại ảnh thẻ…"
        a01: { expression: { kien: "surprised", trinh: "happy" } },
      },
    },
    {
      scene: "S2",
      location: "pantry",
      deskTop: null,
      cast: [
        { character: "trinh", x: 60, y: 500, scale: 1.1, seated: false, laptop: false },
        { character: "kien", x: 560, y: 500, scale: 1.1, seated: false, laptop: false },
      ],
      camera: [{ atBeat: "k04", zoom: 1.12, focusX: 760, focusY: 800, rampFrames: 12 }, { atBeat: "t04", zoom: 1, focusX: 540, focusY: 960, rampFrames: 8 }],
      cues: {
        // a02: "Pantry. Kiên đứng trước cửa kính tủ lạnh, tập cười."
        a02: { expression: { kien: "happy", trinh: "suspicious" } },
      },
    },
    {
      scene: "S3",
      location: "meeting",
      deskTop: null,
      cast: [
        { character: "trinh", x: 40, y: 540, scale: 1.0, seated: false, laptop: false },
        { character: "kien", x: 560, y: 540, scale: 1.0, seated: false, laptop: false },
      ],
      // Short zoom punches on each flash.
      camera: [
        { atBeat: "a03", zoom: 1.08, focusX: 760, focusY: 820, rampFrames: 2 },
        { atBeat: "k06", zoom: 1, focusX: 540, focusY: 960, rampFrames: 6 },
        { atBeat: "a04", zoom: 1.08, focusX: 760, focusY: 820, rampFrames: 2 },
        { atBeat: "t07", zoom: 1, focusX: 540, focusY: 960, rampFrames: 6 },
        { atBeat: "a05", zoom: 1.2, focusX: 760, focusY: 780, rampFrames: 2 },
        { atBeat: "t08", zoom: 1, focusX: 540, focusY: 960, rampFrames: 8 },
      ],
      cards: [
        { kind: "checklist", fromBeat: "a03", toBeat: "k06", title: "Kết quả chụp", items: [SHOT1] },
        { kind: "checklist", fromBeat: "a04", toBeat: "k07", title: "Kết quả chụp", items: [SHOT1, SHOT2] },
        { kind: "checklist", fromBeat: "a05", toBeat: "t08", title: "Kết quả chụp", items: [SHOT1, SHOT2, SHOT3] },
      ],
      cues: {
        // a03: "Đèn flash. Thẻ: Ảnh 1: nhắm mắt."
        a03: { expression: { kien: "embarrassed", trinh: "neutral" } },
        // a04: "Flash lần hai. Thẻ: Ảnh 2: nhắm mắt."
        a04: { expression: { kien: "embarrassed", trinh: "annoyed" } },
        // a05: "Kiên hắt hơi đúng lúc flash. Thẻ: Ảnh 3: đang hắt hơi."
        a05: { expression: { kien: "surprised", trinh: "surprised" }, lean: { kien: -8 } },
      },
    },
    {
      scene: "S4",
      location: "lobby",
      deskTop: null,
      cast: [
        // Kiên walks in from off-frame left during the narration.
        { character: "kien", x: -460, y: 540, scale: 1.0, seated: false, laptop: false, exit: { atBeat: "n05", toX: 80, frames: 30 } },
        { character: "trinh", x: 600, y: 540, scale: 1.0, seated: false, laptop: false },
      ],
      cards: [{ kind: "checklist", fromBeat: "a06", toBeat: "t10", title: "Cổng ra vào", items: ["Xin chào, Kiên", "Ảnh: Ảnh 3 (đang hắt hơi)"] }],
      cues: {
        // a06: "Sảnh tòa nhà. Kiên quẹt thẻ ở cổng. Màn hình cổng: Xin chào, Kiên, kèm ảnh đang hắt hơi."
        a06: { expression: { kien: "embarrassed", trinh: "happy" } },
      },
    },
    {
      scene: "S5",
      location: "office",
      deskTop: DESK_TOP,
      clockAt: { hour: 9, minute: 15 },
      cast: [sepBehind, kienSeat],
      camera: [
        { atBeat: "a07", zoom: 1.15, focusX: 760, focusY: 760, rampFrames: 18 },
        { atBeat: "k10", zoom: 1, focusX: 540, focusY: 960, rampFrames: 12 },
      ],
      cues: {
        // a07: "Sếp cầm thẻ của Kiên, nhìn rất lâu."
        a07: { expression: { sep: "suspicious", kien: "embarrassed" } },
      },
    },
    {
      scene: "S6",
      location: "elevator",
      deskTop: null,
      cast: [
        { character: "kien", x: 40, y: 520, scale: 1.0, seated: false, laptop: false },
        { character: "sep", x: 560, y: 520, scale: 1.0, seated: false, laptop: false },
      ],
      elevator: { startFloor: 1, moves: [{ atBeat: "n07", toFloor: 12, frames: 480 }] },
      cards: [
        { kind: "checklist", fromBeat: "a08", toBeat: "a09", title: "Bản tin công ty", items: ["Gương mặt nhân viên chăm chỉ của tháng", "Kiên (Ảnh 3: đang hắt hơi)"] },
      ],
      cues: {
        // a08: "Màn hình thang máy chiếu bản tin…"
        a08: { expression: { kien: "surprised", sep: "happy" } },
        // a09: "Kiên nhìn màn hình bản tin, khẽ cười; Sếp gật gù; kết thúc."
        a09: { expression: { kien: "happy", sep: "happy" } },
      },
    },
  ],
};
