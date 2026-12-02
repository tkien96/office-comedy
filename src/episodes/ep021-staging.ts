import type { CastPlacement, EpisodeStaging } from "../episode/types";

// EP021 staging (data only). Script and timing come from
// episodes/EP021/script/script.json + script/timeline.json; this file only says
// where characters stand and which on-screen cards support the story.
// The bet rules, Trinh's tally notebook and Kiên's "OK ạ" note are text cards.
// Stamps stay until the scene ends (shared renderer): at most one per scene.

const ROW_Y = 420;
const SEATED = 1.25;
const DESK_TOP = ROW_Y + 690 * SEATED;

const kienSeat: CastPlacement = { character: "kien", x: 40, y: ROW_Y, scale: SEATED, seated: true, laptop: true };
const trinhSeat: CastPlacement = { character: "trinh", x: 540, y: ROW_Y, scale: SEATED, seated: true, laptop: true };
const sepBehind: CastPlacement = { character: "sep", x: 330, y: 430, scale: 1.05, seated: false, laptop: false };

const IN_Y = 520;

export const ep021Staging: EpisodeStaging = {
  episode: "EP021",
  scenes: [
    {
      scene: "S1",
      location: "pantry",
      deskTop: null,
      cast: [
        { character: "trinh", x: 60, y: 500, scale: 1.1, seated: false, laptop: false },
        { character: "kien", x: 560, y: 500, scale: 1.1, seated: false, laptop: false },
      ],
      cards: [{ kind: "checklist", fromBeat: "a01", toBeat: "n02", title: "Luật chơi", items: ["Không nói \"dạ\" đến 18:00", "Cược: trà sữa một tuần"] }],
      cues: {
        // a01: "Thẻ luật chơi: Không nói dạ đến 18:00…"
        a01: { expression: { kien: "happy", trinh: "suspicious" } },
      },
    },
    {
      scene: "S2",
      location: "office",
      deskTop: DESK_TOP,
      clockAt: { hour: 9, minute: 0 },
      cast: [sepBehind, kienSeat, trinhSeat],
      cards: [{ kind: "checklist", fromBeat: "n03", title: "Sổ của Trinh", items: ["Việc Kiên đã nhận: 3", "Chữ \"dạ\": 0"] }],
      cues: {
        // a02: "Sếp đi tới sau bàn Kiên, cầm tập hồ sơ. Trinh mở sổ, cầm bút ghi."
        a02: { expression: { sep: "neutral", kien: "neutral", trinh: "happy" } },
      },
    },
    {
      scene: "S3",
      location: "meeting",
      deskTop: null,
      cast: [
        { character: "sep", x: 40, y: 540, scale: 1.0, seated: false, laptop: false },
        { character: "kien", x: 560, y: 540, scale: 1.0, seated: false, laptop: false },
      ],
      cards: [
        { kind: "checklist", fromBeat: "a05", toBeat: "s06", title: "Tờ giấy của Kiên", items: ["OK ạ"] },
        { kind: "checklist", fromBeat: "n04", title: "Sổ của Trinh", items: ["Việc Kiên đã nhận: 9", "Chữ \"dạ\": 0"] },
      ],
      cues: {
        // a03: "Phòng họp. Sếp đứng cạnh bảng, Kiên đứng đối diện."
        a03: { expression: { sep: "neutral", kien: "neutral" } },
        // a04: "Kiên không nói, gật đầu lia lịa, giơ ngón cái."
        a04: { expression: { kien: "happy", sep: "neutral" }, lean: { kien: 0.4 } },
        // a05: "Kiên giơ tờ giấy viết sẵn. Thẻ chữ: OK ạ."
        a05: { expression: { kien: "happy", sep: "suspicious" } },
      },
    },
    {
      scene: "S4",
      location: "elevator",
      deskTop: null,
      cast: [
        { character: "kien", x: 40, y: IN_Y, scale: 1.0, seated: false, laptop: false },
        // Chị Hạnh steps in from the right as the doors open.
        { character: "hanh", x: 1180, y: IN_Y, scale: 1.0, seated: false, laptop: false, exit: { atBeat: "a06", toX: 560, frames: 24 } },
      ],
      elevator: { startFloor: 3, moves: [{ atBeat: "h03", toFloor: 9, frames: 300 }] },
      camera: [
        { atBeat: "a07", zoom: 1.15, focusX: 290, focusY: 760, rampFrames: 12 },
        { atBeat: "h03", zoom: 1, focusX: 540, focusY: 960, rampFrames: 12 },
      ],
      cues: {
        // a06: "Cửa mở, chị Hạnh bước vào, mắt sáng lên khi thấy Kiên."
        a06: { expression: { hanh: "happy", kien: "surprised" } },
        // a07: "Kiên mở miệng rồi ngậm lại, đứng hình."
        a07: { expression: { kien: "embarrassed", hanh: "happy" } },
      },
    },
    {
      scene: "S5",
      location: "office",
      deskTop: DESK_TOP,
      clockAt: { hour: 17, minute: 55 },
      cast: [kienSeat, trinhSeat],
      cards: [{ kind: "stamp", fromBeat: "a08", text: "Còn 5 phút", color: "#b91c1c", x: 420, y: 470, fontSize: 80 }],
      cues: {
        // a08: "Văn phòng. Đồng hồ chỉ năm giờ năm mươi lăm."
        a08: { expression: { kien: "happy", trinh: "suspicious" } },
      },
    },
    {
      scene: "S6",
      location: "office",
      deskTop: DESK_TOP,
      clockAt: { hour: 17, minute: 57 },
      cast: [sepBehind, kienSeat, trinhSeat],
      cards: [{ kind: "stamp", fromBeat: "k10", text: "DẠ!", color: "#b91c1c", x: 420, y: 250, fontSize: 120 }],
      cues: {
        // a09: "Sếp đi tới sau hai bàn, tay xách cặp, vẻ mặt vui."
        a09: { expression: { sep: "happy", kien: "happy", trinh: "neutral" } },
        // a10: "Kiên khựng lại, tay bịt miệng. Trinh giơ sổ lên, cười."
        a10: { expression: { kien: "surprised", trinh: "happy", sep: "happy" } },
      },
    },
    {
      scene: "S7",
      location: "office",
      deskTop: DESK_TOP,
      clockAt: { hour: 17, minute: 58 },
      cast: [kienSeat, trinhSeat],
      camera: [{ atBeat: "n07", zoom: 1.12, focusX: 280, focusY: 760, rampFrames: 18 }],
      cards: [{ kind: "checklist", fromBeat: "n07", toBeat: "a11", title: "Sổ của Trinh", items: ["Việc Kiên đã nhận: 9", "Chữ \"dạ\": 1", "Trà sữa: Kiên bao một tuần"] }],
      cues: {
        // a11: "Kiên gục đầu xuống bàn. Thẻ sổ của Trinh: Chữ dạ: 1. Kết thúc."
        a11: { expression: { kien: "embarrassed", trinh: "happy" }, lean: { kien: 0.5 } },
      },
    },
  ],
};
