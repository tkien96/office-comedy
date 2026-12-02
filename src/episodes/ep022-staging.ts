import type { CastPlacement, EpisodeStaging } from "../episode/types";

// EP022 staging (data only). Script and timing come from
// episodes/EP022/script/script.json + script/timeline.json; this file only says
// where characters stand and which on-screen cards support the story.
// The face-recognition gate, the ID photo and the get-well gifts are text cards
// (checklists with an explicit toBeat so each message stays up as long as needed).

const ROW_Y = 420;
const SEATED = 1.25;
const DESK_TOP = ROW_Y + 690 * SEATED;

const kienSeat: CastPlacement = { character: "kien", x: 40, y: ROW_Y, scale: SEATED, seated: true, laptop: true };
const trinhSeat: CastPlacement = { character: "trinh", x: 540, y: ROW_Y, scale: SEATED, seated: true, laptop: true };

const LOBBY_Y = 540;
const trinhLobby: CastPlacement = { character: "trinh", x: 80, y: LOBBY_Y, scale: 1.0, seated: false, laptop: false };
const kienLobby: CastPlacement = { character: "kien", x: 600, y: LOBBY_Y, scale: 1.0, seated: false, laptop: false };

export const ep022Staging: EpisodeStaging = {
  episode: "EP022",
  scenes: [
    {
      scene: "S1",
      location: "lobby",
      deskTop: null,
      cast: [
        { character: "sep", x: 0, y: 560, scale: 0.95, seated: false, laptop: false },
        { character: "kien", x: 340, y: 560, scale: 0.95, seated: false, laptop: false },
        { character: "trinh", x: 680, y: 560, scale: 0.95, seated: false, laptop: false },
      ],
      cards: [{ kind: "checklist", fromBeat: "a01", toBeat: "s03", title: "Cổng chấm công mới", items: ["Chấm công bằng khuôn mặt", "Dữ liệu: ảnh thẻ nhân viên"] }],
      cues: {
        // a01: "Sảnh tòa nhà. Cổng chấm công mới có màn hình…"
        a01: { expression: { sep: "happy", kien: "surprised", trinh: "happy" } },
      },
    },
    {
      scene: "S2",
      location: "lobby",
      deskTop: null,
      cast: [trinhLobby, kienLobby],
      cards: [
        { kind: "checklist", fromBeat: "a02", toBeat: "t01", title: "Cổng chấm công", items: ["Xin chào, Trinh!"] },
        { kind: "checklist", fromBeat: "a03", toBeat: "t02", title: "Cổng chấm công", items: ["Không nhận diện được"] },
      ],
      cues: {
        // a02: "Trinh bước qua cổng. Thẻ: Xin chào, Trinh!"
        a02: { expression: { trinh: "happy", kien: "happy" } },
        // a03: "Kiên bước tới cổng. Thẻ: Không nhận diện được."
        a03: { expression: { kien: "surprised", trinh: "neutral" } },
        // a04: "Kiên cười tươi, rồi nghiêm mặt, rồi nghiêng đầu…"
        a04: { expression: { kien: "happy", trinh: "suspicious" }, lean: { kien: 0.5 } },
      },
    },
    {
      scene: "S3",
      location: "pantry",
      deskTop: null,
      cast: [
        { character: "trinh", x: 60, y: 500, scale: 1.1, seated: false, laptop: false },
        { character: "kien", x: 560, y: 500, scale: 1.1, seated: false, laptop: false },
      ],
      cards: [{ kind: "checklist", fromBeat: "a05", toBeat: "t05", title: "Ảnh thẻ của Kiên", items: ["Mắt: nhắm", "Miệng: méo", "Trạng thái: đang hắt hơi"] }],
      cues: {
        // a05: "Thẻ: Ảnh thẻ của Kiên: mắt nhắm, miệng méo, đang hắt hơi."
        a05: { expression: { kien: "embarrassed", trinh: "happy" } },
      },
    },
    {
      scene: "S4",
      location: "lobby",
      deskTop: null,
      cast: [trinhLobby, kienLobby],
      camera: [
        { atBeat: "a06", zoom: 1.15, focusX: 790, focusY: 800, rampFrames: 12 },
        { atBeat: "t06", zoom: 1, focusX: 540, focusY: 960, rampFrames: 12 },
      ],
      cards: [{ kind: "checklist", fromBeat: "a07", toBeat: "n03", title: "Cổng chấm công", items: ["Xin chào, Kiên!", "Chúc bạn một ngày tốt lành"] }],
      cues: {
        // a06: "Kiên đứng trước cổng, hít một hơi thật sâu."
        a06: { expression: { kien: "neutral", trinh: "suspicious" }, lean: { kien: -0.3 } },
        // a07: "Thẻ: Xin chào, Kiên!…"
        a07: { expression: { kien: "happy", trinh: "surprised" } },
      },
    },
    {
      scene: "S5",
      location: "office",
      deskTop: DESK_TOP,
      clockAt: { hour: 9, minute: 5 },
      cast: [kienSeat, trinhSeat],
      cards: [{ kind: "checklist", fromBeat: "a08", toBeat: "t08", title: "Quà trên bàn Kiên", items: ["Thuốc cảm: 3 hộp", "Gừng: 1 túi", "Khẩu trang: 2 hộp"] }],
      cues: {
        // a08: "Trên bàn Kiên chất đầy quà…"
        a08: { expression: { kien: "embarrassed", trinh: "happy" } },
      },
    },
    {
      scene: "S6",
      location: "lobby",
      deskTop: null,
      cast: [
        // Sếp walks up to the gate from off-frame left.
        { character: "sep", x: -460, y: LOBBY_Y, scale: 1.0, seated: false, laptop: false, exit: { atBeat: "a09", toX: 80, frames: 24 } },
        kienLobby,
      ],
      cards: [
        { kind: "checklist", fromBeat: "a09", toBeat: "s05", title: "Cổng chấm công", items: ["Không nhận diện được"] },
        { kind: "checklist", fromBeat: "a11", toBeat: "a12", title: "Cổng chấm công", items: ["Xin chào, sếp!", "Chúc sếp ngon miệng"] },
      ],
      cues: {
        // a09: "Sếp bước tới cổng. Thẻ: Không nhận diện được."
        a09: { expression: { sep: "neutral", kien: "surprised" } },
        // a10: "Sếp lẳng lặng mở cặp, lấy ra một ổ bánh mì, cắn một miếng trước máy."
        a10: { expression: { sep: "neutral", kien: "surprised" }, lean: { sep: 0.3 } },
        // a11: "Thẻ: Xin chào, sếp!…"
        a11: { expression: { sep: "happy", kien: "surprised" } },
        // a12: "Kiên và Sếp nhìn nhau, không ai nói gì."
        a12: { expression: { sep: "neutral", kien: "neutral" } },
        // a13: "Sếp bẻ đôi ổ bánh mì, đưa Kiên một nửa; kết thúc."
        a13: { expression: { sep: "happy", kien: "happy" }, lean: { sep: 0.3 } },
      },
    },
  ],
};
