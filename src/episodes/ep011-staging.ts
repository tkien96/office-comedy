import type { EpisodeStaging } from "../episode/types";

// EP011 staging (data only). Script and timing come from
// episodes/EP011/script/script.json + script/timeline.json; this file only says
// where characters stand and which on-screen cards support the story.
// The printer stands in the pantry corner, off frame: its state is shown with
// progress/checklist cards. Existing card kinds only (no change to the shared renderer).

const ROW_Y = 420;
const SEATED = 1.25;
const DESK_TOP = ROW_Y + 690 * SEATED;

const kienSeat = { character: "kien" as const, x: 40, y: ROW_Y, scale: SEATED, seated: true, laptop: true };
const trinhSeat = { character: "trinh" as const, x: 540, y: ROW_Y, scale: SEATED, seated: true, laptop: true };
const kienPantry = { character: "kien" as const, x: 560, y: 500, scale: 1.1, seated: false, laptop: false };

export const ep011Staging: EpisodeStaging = {
  episode: "EP011",
  scenes: [
    {
      scene: "S1",
      location: "office",
      deskTop: DESK_TOP,
      clockAt: { hour: 8, minute: 50 },
      cast: [kienSeat, trinhSeat],
      camera: [
        { atBeat: "n01", zoom: 1.12, focusX: 290, focusY: 760, rampFrames: 1 },
        { atBeat: "a01", zoom: 1, focusX: 540, focusY: 960, rampFrames: 12 },
      ],
      cards: [
        { kind: "progress", fromBeat: "a01", toBeat: "n02", title: "Gửi tới máy in…", doneLabel: "Máy in: không phản hồi" },
        { kind: "checklist", fromBeat: "t01", toBeat: "k01b", title: "Hàng đợi máy in", items: ["Hợp đồng.pdf · đang chờ", "Hợp đồng.pdf · đang chờ", "… và 10 lệnh nữa"] },
      ],
      cues: {
        // a01: "Kiên bấm In. Thẻ: Gửi tới máy in… rồi Máy in không phản hồi."
        a01: { expression: { kien: "neutral", trinh: "neutral" } },
      },
    },
    {
      scene: "S2",
      location: "pantry",
      deskTop: null,
      cast: [{ character: "trinh", x: 60, y: 500, scale: 1.1, seated: false, laptop: false }, kienPantry],
      cards: [
        { kind: "progress", fromBeat: "a02", toBeat: "k02", title: "Máy in · góc pantry", doneLabel: "Đang in…" },
        { kind: "checklist", fromBeat: "a03", toBeat: "t04", title: "Máy in · đang in", items: ["Bản 2/12… 3/12… 4/12…", "Còn 8 bản nữa"] },
        { kind: "stamp", fromBeat: "n03", text: "360 trang", color: "#1e3a8a", x: 420, y: 320, fontSize: 72 },
      ],
      cues: {
        // a02: "Trinh vỗ nhẹ hông máy ba cái."
        a02: { expression: { trinh: "happy", kien: "suspicious" } },
        // a03: "Đang in bản 2/12… Giấy nhả ra liên tục."
        a03: { expression: { kien: "surprised", trinh: "surprised" } },
      },
    },
    {
      scene: "S3",
      location: "pantry",
      deskTop: null,
      cast: [{ character: "sep", x: 40, y: 470, scale: 1.1, seated: false, laptop: false }, kienPantry],
      cards: [{ kind: "stamp", fromBeat: "s03", text: "12 bản = 12 người họp", color: "#1e3a8a", x: 430, y: 320, fontSize: 56 }],
      cues: {
        // a04: "Kiên ôm chồng giấy… thì Sếp bước vào pantry."
        a04: { expression: { kien: "embarrassed", sep: "neutral" } },
        // a05: "Sếp lật từng bản, đếm thầm."
        a05: { expression: { sep: "neutral", kien: "embarrassed" } },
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
      camera: [{ atBeat: "n05", zoom: 1.15, focusX: 760, focusY: 820, rampFrames: 12 }],
      cards: [{ kind: "checklist", fromBeat: "s05", toBeat: "k08", title: "Phân công mới", items: ["In tài liệu họp: Kiên", "Nhớ hỏi trước số người họp"] }],
      cues: {
        // a06: "Sếp phát tài liệu, mỗi người một bản. Kiên đứng cạnh, cười gượng."
        a06: { expression: { sep: "happy", kien: "embarrassed" } },
        // a07: "Sếp gật đầu hài lòng; Kiên thở phào."
        a07: { expression: { sep: "happy", kien: "happy" } },
      },
    },
  ],
};
