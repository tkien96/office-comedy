import type { CastPlacement, EpisodeStaging } from "../episode/types";

// EP018 staging (data only). Script and timing come from
// episodes/EP018/script/script.json + script/timeline.json; this file only says
// where characters stand and which on-screen cards support the story.
// The virtual assistant only exists as text cards (its replies, the task list,
// the message count). Existing backgrounds and card kinds only.

const ROW_Y = 420;
const SEATED = 1.25;
const DESK_TOP = ROW_Y + 690 * SEATED;

const kienSeat: CastPlacement = { character: "kien", x: 40, y: ROW_Y, scale: SEATED, seated: true, laptop: true };
const trinhSeat: CastPlacement = { character: "trinh", x: 540, y: ROW_Y, scale: SEATED, seated: true, laptop: true };
const pantryCast: CastPlacement[] = [
  { character: "trinh", x: 60, y: 500, scale: 1.1, seated: false, laptop: false },
  { character: "kien", x: 560, y: 500, scale: 1.1, seated: false, laptop: false },
];
const meetingCast: CastPlacement[] = [
  { character: "sep", x: 40, y: 540, scale: 1.0, seated: false, laptop: false },
  { character: "kien", x: 560, y: 540, scale: 1.0, seated: false, laptop: false },
];

export const ep018Staging: EpisodeStaging = {
  episode: "EP018",
  scenes: [
    {
      scene: "S1",
      location: "office",
      deskTop: DESK_TOP,
      clockAt: { hour: 9, minute: 5 },
      cast: [kienSeat, trinhSeat],
      cards: [{ kind: "stamp", fromBeat: "a01", text: "128 tin chưa đọc", color: "#b91c1c", x: 420, y: 470, fontSize: 60 }],
      cues: {
        // a01: "Thẻ tin nhắn chồng lên nhau: 128 tin chưa đọc."
        a01: { expression: { kien: "embarrassed", trinh: "surprised" } },
      },
    },
    {
      scene: "S2",
      location: "pantry",
      deskTop: null,
      cast: pantryCast,
      cards: [
        { kind: "checklist", fromBeat: "a02", toBeat: "k04", title: "Trợ lý ảo của Kiên đã trả lời", items: ["Dạ em làm được ạ", "Dạ để em lo ạ", "Dạ cuối tuần em rảnh ạ"] },
      ],
      cues: {
        // a02: "Pantry. Kiên pha cà phê. Thẻ: trợ lý trả lời…"
        a02: { expression: { kien: "happy", trinh: "suspicious" } },
      },
    },
    {
      scene: "S3",
      location: "office",
      deskTop: DESK_TOP,
      clockAt: { hour: 9, minute: 40 },
      cast: [kienSeat, trinhSeat],
      camera: [{ atBeat: "n03", zoom: 1.12, focusX: 280, focusY: 760, rampFrames: 18 }],
      cards: [
        { kind: "checklist", fromBeat: "a03", toBeat: "t07", title: "Trợ lý đã nhận: 12 việc mới", items: ["Trực văn phòng: Chủ nhật", "Đón khách sân bay: 5 giờ sáng", "… và 10 việc nữa"] },
      ],
      cues: {
        // a03: "Văn phòng. Kiên mở lại tin nhắn. Thẻ: Trợ lý đã nhận 12 việc mới."
        a03: { expression: { kien: "surprised", trinh: "happy" } },
      },
    },
    {
      scene: "S4",
      location: "pantry",
      deskTop: null,
      cast: pantryCast,
      cards: [{ kind: "checklist", fromBeat: "a04", toBeat: "t09", title: "Trợ lý ảo trả lời", items: ["Dạ không ạ…", "…mà thôi, để em lo ạ."] }],
      cues: {
        // a04: "Thẻ trợ lý trả lời: Dạ không ạ… mà thôi, để em lo ạ."
        a04: { expression: { kien: "surprised", trinh: "happy" } },
      },
    },
    {
      scene: "S5",
      location: "meeting",
      deskTop: null,
      cast: meetingCast,
      camera: [{ atBeat: "k09", zoom: 1.12, focusX: 760, focusY: 820, rampFrames: 12 }, { atBeat: "s02", zoom: 1.12, focusX: 280, focusY: 820, rampFrames: 10 }],
    },
    {
      scene: "S6",
      location: "meeting",
      deskTop: null,
      cast: meetingCast,
      camera: [
        { atBeat: "s03", zoom: 1, focusX: 540, focusY: 960, rampFrames: 10 },
        { atBeat: "n05", zoom: 1.15, focusX: 760, focusY: 820, rampFrames: 18 },
      ],
      cards: [
        { kind: "checklist", fromBeat: "a05", toBeat: "s06", title: "Tin nhắn tuần qua", items: ["Trợ lý của Sếp ↔ Trợ lý của Kiên", "Tổng cộng: 214 tin"] },
        { kind: "stamp", fromBeat: "a06", text: "+1 việc", color: "#b91c1c", x: 540, y: 260, fontSize: 84 },
      ],
      cues: {
        // a05: "Thẻ: Tuần qua, hai trợ lý ảo đã nhắn qua lại 214 tin."
        a05: { expression: { kien: "surprised", sep: "happy" } },
        // a06: "Điện thoại Kiên rung: trợ lý vừa nhận thêm một việc; kết thúc."
        a06: { expression: { kien: "embarrassed", sep: "happy" } },
      },
    },
  ],
};
