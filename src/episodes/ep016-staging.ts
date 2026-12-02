import type { CastPlacement, EpisodeStaging } from "../episode/types";

// EP016 staging (data only). Script and timing come from
// episodes/EP016/script/script.json + script/timeline.json; this file only says
// where characters stand and which on-screen cards support the story.
// New: guest character Hạnh (client) and the café background; at the café the
// desk row reads as the café's long wooden table.

const ROW_Y = 420;
const SEATED = 1.25;
const DESK_TOP = ROW_Y + 690 * SEATED;

const kienSeat: CastPlacement = { character: "kien", x: 40, y: ROW_Y, scale: SEATED, seated: true, laptop: true };
const trinhSeat: CastPlacement = { character: "trinh", x: 540, y: ROW_Y, scale: SEATED, seated: true, laptop: true };
const sepBehind: CastPlacement = { character: "sep", x: 330, y: 430, scale: 1.05, seated: false, laptop: false };

/** Three at the café table (S2): smaller scale, same table height as the two-seat layout. */
const CAFE3 = 1.0;
const CAFE3_Y = DESK_TOP - 690 * CAFE3;

export const ep016Staging: EpisodeStaging = {
  episode: "EP016",
  scenes: [
    {
      scene: "S1",
      location: "office",
      deskTop: DESK_TOP,
      clockAt: { hour: 9, minute: 0 },
      cast: [sepBehind, kienSeat, trinhSeat],
      camera: [{ atBeat: "n02", zoom: 1.12, focusX: 280, focusY: 760, rampFrames: 18 }],
    },
    {
      scene: "S2",
      location: "cafe",
      deskTop: DESK_TOP,
      cast: [
        { character: "hanh", x: 0, y: CAFE3_Y, scale: CAFE3, seated: true, laptop: false },
        { character: "kien", x: 350, y: CAFE3_Y, scale: CAFE3, seated: true, laptop: true },
        { character: "trinh", x: 690, y: CAFE3_Y, scale: CAFE3, seated: true, laptop: false },
      ],
      camera: [
        { atBeat: "h03", zoom: 1.15, focusX: 200, focusY: 900, rampFrames: 12 },
        { atBeat: "k03", zoom: 1.15, focusX: 540, focusY: 900, rampFrames: 10 },
        { atBeat: "h04", zoom: 1, focusX: 540, focusY: 960, rampFrames: 12 },
      ],
      cards: [{ kind: "checklist", fromBeat: "h03", toBeat: "n03", title: "Góp ý của chị Hạnh", items: ["Logo: to hơn, mà nhìn nhỏ lại", "Màu: nổi hơn, mà nhẹ nhàng", "Chữ: ít thôi, mà đủ ý"] }],
    },
    {
      scene: "S3",
      location: "office",
      deskTop: DESK_TOP,
      clock: { fromHour: 18, toHour: 23 },
      cast: [kienSeat, trinhSeat],
      mugs: { xs: [330, 400, 470], color: "#e2e8f0" },
      cards: [
        { kind: "checklist", fromBeat: "a01", toBeat: "k06", title: "Mẫu quảng cáo", items: ["Bản 2: chưa có hồn", "Bản 3: chưa có hồn", "Bản 4 → bản 7: chưa có hồn"] },
      ],
      cues: {
        // a01: "Văn phòng về đêm. Thẻ phiên bản: bản 2, bản 3, bản 4… đồng hồ quay tới 11 giờ đêm."
        a01: { expression: { kien: "embarrassed", trinh: "neutral" } },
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
      cards: [{ kind: "stamp", fromBeat: "n04", text: "2 phút", color: "#1e3a8a", x: 430, y: 320, fontSize: 80 }],
      cues: {
        // a02: "Sáng hôm sau. Pantry. Trinh bình thản pha trà."
        a02: { expression: { trinh: "happy", kien: "embarrassed" } },
      },
    },
    {
      scene: "S5",
      location: "cafe",
      deskTop: DESK_TOP,
      cast: [
        { character: "hanh", x: 40, y: ROW_Y, scale: SEATED, seated: true, laptop: false },
        { ...kienSeat, x: 540, laptop: false },
      ],
      camera: [
        { atBeat: "h06", zoom: 1.15, focusX: 290, focusY: 760, rampFrames: 12 },
        { atBeat: "k08", zoom: 1, focusX: 540, focusY: 960, rampFrames: 12 },
      ],
      cues: {
        // a03: "Quán cà phê. Chị Hạnh cầm bản in mới, nhìn rất lâu."
        a03: { expression: { hanh: "suspicious", kien: "embarrassed" } },
      },
    },
    {
      scene: "S6",
      location: "office",
      deskTop: DESK_TOP,
      clockAt: { hour: 11, minute: 30 },
      cast: [kienSeat, trinhSeat],
      cards: [{ kind: "checklist", fromBeat: "a04", toBeat: "t06", title: "Tên file", items: ["ban-1.pdf", "→ ban-cuoi-that-su-final-2.pdf"] }],
      cues: {
        // a04: "Thẻ tên file: ban-cuoi-that-su-final-2.pdf"
        a04: { expression: { kien: "surprised", trinh: "happy" } },
      },
    },
    {
      scene: "S7",
      location: "office",
      deskTop: DESK_TOP,
      clockAt: { hour: 14, minute: 0 },
      cast: [sepBehind, kienSeat, trinhSeat],
      cards: [{ kind: "checklist", fromBeat: "a05", title: "Buổi học đặt tên file", items: ["Thời lượng: 2 phút", "Kiên: ghi kín 3 trang sổ"] }],
      cues: {
        // a05: "Thẻ: Buổi học đặt tên file: 2 phút. Kiên ngồi bàn bên cắm cúi ghi kín ba trang sổ; Trinh nháy mắt; kết thúc."
        a05: { expression: { kien: "embarrassed", trinh: "happy", sep: "happy" } },
      },
    },
  ],
};
