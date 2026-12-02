import type { CastPlacement, EpisodeStaging } from "../episode/types";

// EP023 staging (data only). Script and timing come from
// episodes/EP023/script/script.json + script/timeline.json; this file only says
// where characters stand and which on-screen cards support the story.
// Pens and pen counts are text cards (checklists with an explicit toBeat).
// Stamps stay until the scene ends (shared renderer): at most one per scene.

const ROW_Y = 420;
const SEATED = 1.25;
const DESK_TOP = ROW_Y + 690 * SEATED;

const kienSeat: CastPlacement = { character: "kien", x: 40, y: ROW_Y, scale: SEATED, seated: true, laptop: true };
const trinhSeat: CastPlacement = { character: "trinh", x: 540, y: ROW_Y, scale: SEATED, seated: true, laptop: true };

const meetingCast: CastPlacement[] = [
  { character: "sep", x: 40, y: 540, scale: 1.0, seated: false, laptop: false },
  { character: "kien", x: 560, y: 540, scale: 1.0, seated: false, laptop: false },
];

export const ep023Staging: EpisodeStaging = {
  episode: "EP023",
  scenes: [
    {
      scene: "S1",
      location: "office",
      deskTop: DESK_TOP,
      clockAt: { hour: 9, minute: 10 },
      cast: [kienSeat, trinhSeat],
      cards: [{ kind: "checklist", fromBeat: "a01", toBeat: "t02", title: "Ống bút của Kiên", items: ["Đầu tháng: 12 cây", "Bây giờ: 1 cây"] }],
      cues: {
        // a01: "Kiên lục ống bút trên bàn, chỉ còn một cây."
        a01: { expression: { kien: "surprised", trinh: "neutral" }, lean: { kien: 0.3 } },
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
      cards: [{ kind: "checklist", fromBeat: "t04", toBeat: "n03", title: "Bút đỏ của Trinh", items: ["Dùng để: chấm lỗi báo cáo của Kiên", "Đã hết: 1 cây"] }],
    },
    {
      scene: "S3",
      location: "office",
      deskTop: DESK_TOP,
      clockAt: { hour: 14, minute: 0 },
      cast: [kienSeat, trinhSeat],
      camera: [
        { atBeat: "a03", zoom: 1.15, focusX: 280, focusY: 800, rampFrames: 12 },
        { atBeat: "t07", zoom: 1, focusX: 540, focusY: 960, rampFrames: 12 },
      ],
      cards: [
        { kind: "checklist", fromBeat: "a02", toBeat: "k05", title: "Bút mới của Kiên", items: ["50 cây", "Cây nào cũng ghi: KIÊN"] },
        { kind: "checklist", fromBeat: "n04", toBeat: "n04", title: "Một tuần sau", items: ["Bút ghi KIÊN còn lại: 3"] },
      ],
      cues: {
        // a02: "Kiên mở hộp bút mới, ghi chữ KIÊN lên từng cây."
        a02: { expression: { kien: "happy", trinh: "surprised" } },
        // a03: "Kiên đặt một cây bút giữa bàn làm mồi, núp sau màn hình rình."
        a03: { expression: { kien: "suspicious", trinh: "neutral" }, lean: { kien: -0.4 } },
      },
    },
    {
      scene: "S4",
      location: "meeting",
      deskTop: null,
      cast: meetingCast,
      cards: [{ kind: "checklist", fromBeat: "a04", toBeat: "k08", title: "Túi áo Sếp", items: ["Bút ghi KIÊN: 3 cây"] }],
      cues: {
        // a04: "Sếp rút từ túi áo ra ba cây bút, cây nào cũng ghi chữ KIÊN."
        a04: { expression: { sep: "neutral", kien: "surprised" } },
      },
    },
    {
      scene: "S5",
      location: "meeting",
      deskTop: null,
      cast: meetingCast,
      cards: [{ kind: "checklist", fromBeat: "a05", toBeat: "s04", title: "Trong cặp Sếp", items: ["47 cây bút", "Cây nào cũng ghi: KIÊN"] }],
      cues: {
        // a05: "Sếp mở cặp ra. Bên trong đầy bút."
        a05: { expression: { sep: "happy", kien: "surprised" } },
      },
    },
    {
      scene: "S6",
      location: "meeting",
      deskTop: null,
      cast: meetingCast,
      // No zoom here: the stamp sits just above the KPI board and would cover its title.
      cards: [{ kind: "stamp", fromBeat: "s06", text: "Hãng bút KIÊN?", color: "#1e3a8a", x: 540, y: 200, fontSize: 72 }],
      cues: {
        // a06: "Sếp trả cặp bút cho Kiên, nhưng giữ lại một cây trong túi áo; kết thúc."
        a06: { expression: { sep: "happy", kien: "embarrassed" } },
      },
    },
  ],
};
