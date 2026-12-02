import type { CastPlacement, EpisodeStaging } from "../episode/types";

// EP019 staging (data only). Script and timing come from
// episodes/EP019/script/script.json + script/timeline.json; this file only says
// where characters stand and which on-screen cards support the story.
// New shared pieces used here: stairwell background (floor counts down over the
// scene) and the "carry plant" prop on a cast placement. Stamps stay until the
// scene ends (shared renderer), so each scene has at most one stamp.

const ROW_Y = 420;
const SEATED = 1.25;
const DESK_TOP = ROW_Y + 690 * SEATED;

const kienSeat: CastPlacement = { character: "kien", x: 40, y: ROW_Y, scale: SEATED, seated: true, laptop: true };
const trinhSeat: CastPlacement = { character: "trinh", x: 540, y: ROW_Y, scale: SEATED, seated: true, laptop: true };
const sepBehind: CastPlacement = { character: "sep", x: 330, y: 430, scale: 1.05, seated: false, laptop: false };

export const ep019Staging: EpisodeStaging = {
  episode: "EP019",
  scenes: [
    {
      scene: "S1",
      location: "office",
      deskTop: DESK_TOP,
      clockAt: { hour: 14, minute: 0 },
      cast: [sepBehind, kienSeat, trinhSeat],
      camera: [{ atBeat: "n02", zoom: 1.12, focusX: 280, focusY: 760, rampFrames: 18 }],
    },
    {
      scene: "S2",
      location: "meeting",
      deskTop: null,
      cast: [
        { character: "kien", x: 40, y: 540, scale: 1.0, seated: false, laptop: false },
        { character: "trinh", x: 560, y: 540, scale: 1.0, seated: false, laptop: false },
      ],
      cards: [
        { kind: "checklist", fromBeat: "k02", toBeat: "k05", title: "Sơ đồ thoát hiểm (đội trưởng Kiên)", items: ["Đi theo mũi tên xanh", "Không đi thang máy", "Không mang theo đồ đạc"] },
      ],
      cues: {
        // a01: "Phòng họp. Kiên vẽ sơ đồ thoát hiểm lên bảng, mũi tên chằng chịt."
        a01: { expression: { kien: "neutral", trinh: "suspicious" } },
      },
    },
    {
      scene: "S3",
      location: "office",
      deskTop: DESK_TOP,
      clockAt: { hour: 15, minute: 0 },
      cast: [
        // Kiên is up and moving: standing behind the desk row, grabs the plant at a03.
        { character: "kien", x: 60, y: 430, scale: 1.05, seated: false, laptop: false, carry: { item: "plant", fromBeat: "a03" } },
        trinhSeat,
      ],
      // Stay on Kiên until the scene ends so the corner plant (now in his arms) is out of frame.
      camera: [{ atBeat: "a03", zoom: 1.25, focusX: 200, focusY: 800, rampFrames: 10 }],
      cards: [{ kind: "stamp", fromBeat: "a02", text: "CHUÔNG BÁO CHÁY!", color: "#b91c1c", x: 560, y: 280, fontSize: 64 }],
      cues: {
        // a02: "Ba giờ. Chuông báo cháy vang lên."
        a02: { expression: { kien: "surprised", trinh: "surprised" } },
        // a03: "Kiên chạy ngang góc phòng, theo phản xạ ôm luôn chậu cây của Sếp."
        a03: { expression: { kien: "neutral", trinh: "surprised" } },
      },
    },
    {
      scene: "S4",
      location: "stairwell",
      deskTop: null,
      stairs: { fromFloor: 12, toFloor: 1 },
      cast: [
        { character: "trinh", x: 60, y: 400, scale: 1.0, seated: false, laptop: false },
        { character: "kien", x: 600, y: 400, scale: 1.0, seated: false, laptop: false, carry: { item: "plant" } },
      ],
    },
    {
      scene: "S5",
      location: "lobby",
      deskTop: null,
      cast: [
        { character: "trinh", x: 80, y: 540, scale: 1.0, seated: false, laptop: false },
        { character: "kien", x: 600, y: 540, scale: 1.0, seated: false, laptop: false, carry: { item: "plant" } },
      ],
      cards: [{ kind: "checklist", fromBeat: "a04", toBeat: "k10", title: "Ban an toàn điểm danh", items: ["Có mặt: 48/48 người", "Thêm: 1 chậu cây"] }],
      cues: {
        // a04: "Sảnh tòa nhà. Cả công ty tập trung. Thẻ: Ban an toàn đếm người…"
        a04: { expression: { kien: "neutral", trinh: "happy" } },
      },
    },
    {
      scene: "S6",
      location: "lobby",
      deskTop: null,
      cast: [
        // Sếp walks in from off-frame left; at a06 he takes the plant from Kiên.
        { character: "sep", x: -460, y: 540, scale: 1.0, seated: false, laptop: false, exit: { atBeat: "s03", toX: 80, frames: 24 }, carry: { item: "plant", fromBeat: "a06" } },
        { character: "kien", x: 600, y: 540, scale: 1.0, seated: false, laptop: false, carry: { item: "plant", toBeat: "n05" } },
      ],
      cards: [
        { kind: "checklist", fromBeat: "a05", toBeat: "s05", title: "Kết quả diễn tập", items: ["Phòng Kiên: điểm thấp nhất", "Lý do: đội trưởng mang vật cản lối thoát hiểm"] },
        { kind: "stamp", fromBeat: "n05", text: "Bản tin: Cây được cứu!", color: "#14532d", x: 540, y: 335, fontSize: 54 },
      ],
      cues: {
        // a05: "Thẻ kết quả diễn tập: Phòng Kiên điểm thấp nhất…"
        a05: { expression: { kien: "surprised", sep: "neutral" } },
        // a06: "Sếp đỡ lấy chậu cây, gật gù; Kiên cười; kết thúc."
        a06: { expression: { kien: "happy", sep: "happy" } },
      },
    },
  ],
};
