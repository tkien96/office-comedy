import type { CastPlacement, EpisodeStaging } from "../episode/types";

// EP012 staging (data only). Script and timing come from
// episodes/EP012/script/script.json + script/timeline.json; this file only says
// where characters stand, what the elevator shows (floor, flicker, lit button)
// and which on-screen cards support the story.
// Inside the cabin: Kiên on the left, Sếp on the right next to the button panel.

const IN_Y = 520;
const kienCab: CastPlacement = { character: "kien", x: 40, y: IN_Y, scale: 1.0, seated: false, laptop: false };
const sepCab: CastPlacement = { character: "sep", x: 560, y: IN_Y, scale: 1.0, seated: false, laptop: false };

const ROW_Y = 420;
const SEATED = 1.25;
const DESK_TOP = ROW_Y + 690 * SEATED;

export const ep012Staging: EpisodeStaging = {
  episode: "EP012",
  scenes: [
    {
      scene: "S1",
      location: "lobby",
      deskTop: null,
      cast: [
        { character: "kien", x: 120, y: 540, scale: 1.0, seated: false, laptop: false },
        // Sếp walks in from off-frame right at a01 and stops in front of the open elevator.
        { character: "sep", x: 1180, y: 540, scale: 1.0, seated: false, laptop: false, exit: { atBeat: "a01", toX: 600, frames: 30 } },
      ],
      cards: [{ kind: "stamp", fromBeat: "n01", toBeat: "a01", text: "8:59", color: "#b91c1c", x: 540, y: 520, fontSize: 96 }],
      cues: {
        // a01: "Kiên lao vào thang máy. Cửa sắp đóng thì Sếp bước vào, tay cầm tách trà."
        a01: { expression: { kien: "surprised", sep: "neutral" } },
      },
    },
    {
      scene: "S2",
      location: "elevator",
      deskTop: null,
      cast: [kienCab, sepCab],
      elevator: { startFloor: 1, moves: [{ atBeat: "s01", toFloor: 7, frames: 360 }] },
      camera: [{ atBeat: "n03", zoom: 1.12, focusX: 540, focusY: 760, rampFrames: 18 }, { atBeat: "k03", zoom: 1, focusX: 540, focusY: 960, rampFrames: 12 }],
    },
    {
      scene: "S3",
      location: "elevator",
      deskTop: null,
      cast: [kienCab, sepCab],
      elevator: { startFloor: 7, flicker: { atBeat: "a02", frames: 40, afterDim: 0.28 } },
      cards: [
        { kind: "checklist", fromBeat: "k06", toBeat: "s05", title: "Báo cáo nhanh", items: ["Báo cáo tháng: trễ 2 ngày", "Ý tưởng dự án mới"] },
      ],
      cues: {
        // a02: "Thang khựng lại ở tầng 7. Đèn chớp tắt mấy lần rồi tối bớt."
        a02: { expression: { kien: "surprised", sep: "neutral" } },
      },
    },
    {
      scene: "S4",
      location: "office",
      deskTop: DESK_TOP,
      clockAt: { hour: 9, minute: 10 },
      // Kiên's seat is empty.
      cast: [{ character: "trinh", x: 540, y: ROW_Y, scale: SEATED, seated: true, laptop: true }],
      cards: [
        { kind: "checklist", fromBeat: "a03", toBeat: "t02", title: "Tin nhắn", items: ["Trinh: Anh đâu rồi? Họp 9 giờ đó.", "Kiên: Anh kẹt thang máy với sếp!!"] },
      ],
      cues: {
        // a03: "Văn phòng. Ghế Kiên trống. Thẻ tin nhắn…"
        a03: { expression: { trinh: "neutral" } },
      },
    },
    {
      scene: "S5",
      location: "elevator",
      deskTop: null,
      cast: [kienCab, sepCab],
      elevator: { startFloor: 7, flicker: { atBeat: "n04", frames: 0, afterDim: 0.28 } },
      camera: [{ atBeat: "k08", zoom: 1.12, focusX: 540, focusY: 760, rampFrames: 18 }],
      cards: [{ kind: "stamp", fromBeat: "n04", toBeat: "n05", text: "+10 phút", color: "#b91c1c", x: 540, y: 470, fontSize: 80 }],
    },
    {
      scene: "S6",
      location: "elevator",
      deskTop: null,
      cast: [kienCab, sepCab],
      elevator: {
        startFloor: 7,
        flicker: { atBeat: "k09", frames: 0, afterDim: 0.28 },
        lit: [{ atBeat: "a04", floor: 12 }],
        // Lights back on with the move (a move after the flicker clears the dim).
        moves: [{ atBeat: "a04", toFloor: 12, frames: 400 }],
      },
      camera: [{ atBeat: "n06", zoom: 1.12, focusX: 290, focusY: 760, rampFrames: 18 }],
      cues: {
        // a04: "Sếp với tay bấm nút tầng 12. Nút sáng, đèn bật sáng, thang chạy lên êm ru."
        a04: { expression: { sep: "happy", kien: "surprised" }, lean: { sep: 0.4 } },
        // a05: "Thang tới tầng 12. Sếp mỉm cười nhấp trà; Kiên thở dài; kết thúc."
        a05: { expression: { sep: "happy", kien: "embarrassed" } },
      },
    },
  ],
};
