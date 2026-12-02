import type { CastPlacement, EpisodeStaging } from "../episode/types";

// EP017 staging (data only). Script and timing come from
// episodes/EP017/script/script.json + script/timeline.json; this file only says
// where characters stand and which on-screen cards support the story.
// New: hotel room background (S4). In S5–S6 Sếp speaks over the video call:
// he is off frame and shown with "video call" cards. No costume changes.

const ROW_Y = 420;
const SEATED = 1.25;
const DESK_TOP = ROW_Y + 690 * SEATED;

const kienSeat: CastPlacement = { character: "kien", x: 40, y: ROW_Y, scale: SEATED, seated: true, laptop: true };
const trinhSeat: CastPlacement = { character: "trinh", x: 540, y: ROW_Y, scale: SEATED, seated: true, laptop: true };
const sepBehind: CastPlacement = { character: "sep", x: 330, y: 430, scale: 1.05, seated: false, laptop: false };

export const ep017Staging: EpisodeStaging = {
  episode: "EP017",
  scenes: [
    {
      scene: "S1",
      location: "office",
      deskTop: DESK_TOP,
      clockAt: { hour: 8, minute: 30 },
      cast: [sepBehind, kienSeat, trinhSeat],
      camera: [{ atBeat: "n02", zoom: 1.12, focusX: 280, focusY: 760, rampFrames: 18 }],
    },
    {
      scene: "S2",
      location: "pantry",
      deskTop: null,
      cast: [
        { character: "trinh", x: 60, y: 500, scale: 1.1, seated: false, laptop: false },
        { character: "kien", x: 560, y: 500, scale: 1.1, seated: false, laptop: false },
      ],
      cards: [{ kind: "stamp", fromBeat: "t01", text: "15 phút", color: "#1e3a8a", x: 430, y: 320, fontSize: 80 }],
      cues: {
        // a01: "Pantry. Trinh mở nhạc trên điện thoại, Kiên pha cà phê thật chậm."
        a01: { expression: { trinh: "happy", kien: "happy" } },
      },
    },
    {
      scene: "S3",
      location: "office",
      deskTop: DESK_TOP,
      clockAt: { hour: 10, minute: 15 },
      cast: [kienSeat, trinhSeat],
      cards: [{ kind: "checklist", fromBeat: "a02", toBeat: "k05", title: "Cuộc gọi video đến", items: ["Sếp", "Nhận  ·  Từ chối"] }],
      cues: {
        // a02: "Văn phòng. Điện thoại Kiên rung. Thẻ: Cuộc gọi video đến · Sếp."
        a02: { expression: { kien: "surprised", trinh: "surprised" } },
        // a03: "Kiên bấm nhận. Cả hai ngồi thẳng lưng, mặt nghiêm túc như đang họp quý."
        a03: { expression: { kien: "neutral", trinh: "neutral" }, lean: { kien: -4, trinh: -4 } },
      },
    },
    {
      scene: "S4",
      location: "hotel",
      deskTop: null,
      cast: [{ character: "sep", x: 330, y: 520, scale: 1.1, seated: true, laptop: false }],
      camera: [{ atBeat: "n04", zoom: 1.12, focusX: 540, focusY: 760, rampFrames: 12 }],
      cards: [{ kind: "stamp", fromBeat: "n04", text: "Camera: ĐANG BẬT", color: "#b91c1c", x: 500, y: 170, fontSize: 64 }],
      cues: {
        // a04: "Phòng khách sạn. Sếp ngồi trước giường, TV đang chiếu phim, tay cầm ổ bánh mì. Camera của Sếp đang bật."
        a04: { expression: { sep: "happy" } },
      },
    },
    {
      scene: "S5",
      location: "office",
      deskTop: DESK_TOP,
      clockAt: { hour: 10, minute: 16 },
      cast: [kienSeat, trinhSeat],
      camera: [
        { atBeat: "a06", zoom: 1.1, focusX: 540, focusY: 760, rampFrames: 18 },
        { atBeat: "k08", zoom: 1, focusX: 540, focusY: 960, rampFrames: 12 },
      ],
      cards: [
        { kind: "checklist", fromBeat: "a05", toBeat: "k08", title: "Cuộc gọi video · Sếp", items: ["Phòng khách sạn, TV đang chiếu phim", "Trên tay: một ổ bánh mì"] },
      ],
      cues: {
        // a05: "Văn phòng. Thẻ màn hình gọi video: Sếp, TV chiếu phim, ổ bánh mì. Kiên và Trinh đứng hình."
        a05: { expression: { kien: "surprised", trinh: "surprised" } },
        // a06: "Ba giây im lặng. Hai bên nhìn nhau qua màn hình."
        a06: { expression: { kien: "embarrassed", trinh: "embarrassed" } },
      },
    },
    {
      scene: "S6",
      location: "office",
      deskTop: DESK_TOP,
      clockAt: { hour: 10, minute: 18 },
      cast: [kienSeat, trinhSeat],
      cards: [
        { kind: "checklist", fromBeat: "s07", toBeat: "s09", title: "Cuộc gọi video · Sếp", items: ["Hôm nay: các em về sớm", "Cuộc gọi này: không ai thấy gì"] },
        { kind: "stamp", fromBeat: "n05", text: "Về sớm!", color: "#15803d", x: 560, y: 300, fontSize: 84 },
      ],
      cues: {
        // a07: "Kiên tắt cuộc gọi, thở phào; Trinh giơ ngón cái; kết thúc."
        a07: { expression: { kien: "happy", trinh: "happy" } },
      },
    },
  ],
};
