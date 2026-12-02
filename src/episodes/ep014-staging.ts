import type { CastPlacement, EpisodeStaging } from "../episode/types";

// EP014 staging (data only). Script and timing come from
// episodes/EP014/script/script.json + script/timeline.json; this file only says
// where characters stand and which on-screen cards support the story.
// Existing backgrounds and card kinds only. Stamps stay until the scene ends
// (shared renderer), so each scene has at most one stamp.

const ROW_Y = 420;
const SEATED = 1.25;
const DESK_TOP = ROW_Y + 690 * SEATED;

const kienSeat: CastPlacement = { character: "kien", x: 40, y: ROW_Y, scale: SEATED, seated: true, laptop: true };
const trinhSeat: CastPlacement = { character: "trinh", x: 540, y: ROW_Y, scale: SEATED, seated: true, laptop: true };
const sepBehind: CastPlacement = { character: "sep", x: 520, y: 430, scale: 1.05, seated: false, laptop: false };

export const ep014Staging: EpisodeStaging = {
  episode: "EP014",
  scenes: [
    {
      scene: "S1",
      location: "office",
      deskTop: DESK_TOP,
      clockAt: { hour: 16, minute: 30 },
      cast: [sepBehind, kienSeat],
      camera: [{ atBeat: "n02", zoom: 1.15, focusX: 280, focusY: 760, rampFrames: 18 }],
    },
    {
      scene: "S2",
      location: "office",
      deskTop: DESK_TOP,
      clockAt: { hour: 17, minute: 0 },
      cast: [kienSeat, trinhSeat],
      cards: [
        {
          kind: "checklist",
          fromBeat: "a01",
          toBeat: "k05",
          title: "Bàn giao (20 mục)",
          items: ["1. Trả lời email khách hàng", "2. Nhắc sếp ký hồ sơ", "17. Tưới cây (ĐỪNG tưới nhiều!)", "… và 17 mục nữa"],
        },
      ],
      cues: {
        // a01: "Kiên đặt lên bàn Trinh một tờ bàn giao dài. Thẻ checklist: hai mươi mục."
        a01: { expression: { kien: "happy", trinh: "surprised" } },
      },
    },
    {
      scene: "S3",
      location: "lobby",
      deskTop: null,
      cast: [
        // Kiên walks in from off-frame left at a02; Trinh is at the open elevator.
        { character: "kien", x: -460, y: 540, scale: 1.0, seated: false, laptop: false, exit: { atBeat: "a02", toX: 80, frames: 30 } },
        { character: "trinh", x: 600, y: 540, scale: 1.0, seated: false, laptop: false },
      ],
      cards: [{ kind: "stamp", fromBeat: "n03", text: "Ngày nghỉ phép", color: "#166534", x: 540, y: 330, fontSize: 72 }],
      cues: {
        // a02: "Sảnh tòa nhà. Kiên đi vào, vai đeo ba lô. Trinh từ thang máy bước ra."
        a02: { expression: { kien: "happy", trinh: "surprised" } },
      },
    },
    {
      scene: "S4",
      location: "pantry",
      deskTop: null,
      cast: [
        { character: "trinh", x: 60, y: 500, scale: 1.1, seated: false, laptop: false },
        { character: "kien", x: 560, y: 500, scale: 1.1, seated: false, laptop: false },
      ],
      cards: [
        {
          kind: "checklist",
          fromBeat: "a03",
          toBeat: "t07",
          title: "Nhóm chat phòng",
          items: ["10:15 · Kiên: Mục 4 sửa chút nha", "11:40 · Kiên: Báo cáo anh góp ý rồi đó", "14:05 · Kiên: Có ai cần anh giúp không?"],
        },
      ],
      cues: {
        // a03: "Pantry. Kiên pha cà phê. Thẻ tin nhắn: Kiên trả lời nhóm chat lúc 10:15, 11:40, 14:05."
        a03: { expression: { kien: "happy", trinh: "suspicious" } },
      },
    },
    {
      scene: "S5",
      location: "meeting",
      deskTop: null,
      cast: [
        // Sếp walks in from off-frame left at a04.
        { character: "sep", x: -460, y: 540, scale: 1.0, seated: false, laptop: false, exit: { atBeat: "a04", toX: 40, frames: 30 } },
        { character: "kien", x: 560, y: 540, scale: 1.0, seated: false, laptop: false },
      ],
      camera: [
        { atBeat: "n05", zoom: 1.15, focusX: 760, focusY: 820, rampFrames: 12 },
        { atBeat: "s05", zoom: 1, focusX: 540, focusY: 960, rampFrames: 12 },
      ],
      cues: {
        // a04: "Ba giờ chiều. Phòng họp. Kiên đứng ở góc, ôm laptop. Sếp bước vào."
        a04: { expression: { kien: "embarrassed", sep: "suspicious" } },
      },
    },
    {
      scene: "S6",
      location: "office",
      deskTop: DESK_TOP,
      clockAt: { hour: 17, minute: 0 },
      cast: [sepBehind, kienSeat],
      cards: [
        { kind: "checklist", fromBeat: "s07", toBeat: "k13", title: "Chấm công · ngày nghỉ phép", items: ["Kiên: làm 8 tiếng", "Ghi: ngày công", "Phép: giữ nguyên"] },
        { kind: "stamp", fromBeat: "n07", text: "Tháng sau…", color: "#b91c1c", x: 560, y: 300, fontSize: 80 },
      ],
      cues: {
        // a05: "Kiên cắm sạc vào ổ dưới bàn, mở laptop. Sếp mỉm cười đi ngang; kết thúc."
        a05: { expression: { kien: "happy", sep: "happy" } },
      },
    },
  ],
};
