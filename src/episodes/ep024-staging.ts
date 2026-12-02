import type { CastPlacement, EpisodeStaging } from "../episode/types";

// EP024 staging (data only). Script and timing come from
// episodes/EP024/script/script.json + script/timeline.json; this file only says
// where characters stand and which on-screen cards support the story.
// The outage notice, network name and password are text cards (checklists with
// an explicit toBeat). Stamps stay until the scene ends: at most one per scene.

const ROW_Y = 420;
const SEATED = 1.25;
const DESK_TOP = ROW_Y + 690 * SEATED;

const kienSeat: CastPlacement = { character: "kien", x: 40, y: ROW_Y, scale: SEATED, seated: true, laptop: true };
const trinhSeat: CastPlacement = { character: "trinh", x: 540, y: ROW_Y, scale: SEATED, seated: true, laptop: true };

const meetingCast: CastPlacement[] = [
  { character: "sep", x: 40, y: 540, scale: 1.0, seated: false, laptop: false },
  { character: "kien", x: 560, y: 540, scale: 1.0, seated: false, laptop: false },
];

export const ep024Staging: EpisodeStaging = {
  episode: "EP024",
  scenes: [
    {
      scene: "S1",
      location: "office",
      deskTop: DESK_TOP,
      clockAt: { hour: 10, minute: 0 },
      cast: [kienSeat, trinhSeat],
      cards: [{ kind: "checklist", fromBeat: "a01", toBeat: "k01", title: "Thông báo tòa nhà", items: ["Wifi gặp sự cố", "Dự kiến sửa xong: chưa rõ"] }],
      cues: {
        // a01: "Laptop báo mất mạng…"
        a01: { expression: { kien: "surprised", trinh: "surprised" } },
      },
    },
    {
      scene: "S2",
      location: "office",
      deskTop: DESK_TOP,
      clockAt: { hour: 10, minute: 2 },
      cast: [kienSeat, trinhSeat],
      cards: [{ kind: "checklist", fromBeat: "a02", toBeat: "n02", title: "Wifi khả dụng", items: ["Kiên đẹp trai 5G"] }],
      cues: {
        // a02: "Kiên bật điểm phát. Thẻ: Wifi khả dụng: Kiên đẹp trai 5G."
        a02: { expression: { kien: "happy", trinh: "surprised" } },
        // a03: "Trinh giơ điện thoại chụp màn hình."
        a03: { expression: { kien: "embarrassed", trinh: "happy" } },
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
      cards: [{ kind: "checklist", fromBeat: "a04", toBeat: "n03", title: "Tờ giấy của Kiên", items: ["Mật khẩu: (gấp làm tư)"] }],
      cues: {
        // a04: "Kiên viết mật khẩu ra giấy… Trinh mở ra đọc, cố nhịn cười."
        a04: { expression: { kien: "embarrassed", trinh: "happy" } },
      },
    },
    {
      scene: "S4",
      location: "meeting",
      deskTop: null,
      cast: meetingCast,
      cards: [{ kind: "stamp", fromBeat: "a05", text: "Mất kết nối", color: "#b91c1c", x: 540, y: 200, fontSize: 76 }],
      cues: {
        // a05: "Sếp mở cuộc gọi trực tuyến với khách thì màn hình báo mất mạng."
        a05: { expression: { sep: "surprised", kien: "neutral" } },
      },
    },
    {
      scene: "S5",
      location: "meeting",
      deskTop: null,
      cast: meetingCast,
      camera: [
        { atBeat: "n04", zoom: 1.15, focusX: 760, focusY: 800, rampFrames: 18 },
        { atBeat: "a06", zoom: 1, focusX: 540, focusY: 960, rampFrames: 12 },
      ],
      cards: [{ kind: "checklist", fromBeat: "a06", toBeat: "a06", title: "Wifi: Kiên đẹp trai 5G", items: ["Mật khẩu: maiemnghiviec", "Đã kết nối"] }],
      cues: {
        // a06: "Sếp gõ chậm từng chữ. Thẻ: maiemnghiviec. Đã kết nối."
        a06: { expression: { sep: "neutral", kien: "embarrassed" }, lean: { sep: 0.3 } },
      },
    },
    {
      scene: "S6",
      location: "meeting",
      deskTop: null,
      cast: meetingCast,
      camera: [{ atBeat: "n05", zoom: 1.12, focusX: 540, focusY: 820, rampFrames: 18 }],
      cards: [{ kind: "checklist", fromBeat: "a07", toBeat: "a07", title: "Đổi tên mạng", items: ["Kiên 5G"] }],
      cues: {
        // a07: "Sếp quay lại màn hình chào khách. Kiên lặng lẽ đổi tên mạng; kết thúc."
        a07: { expression: { sep: "happy", kien: "neutral" } },
      },
    },
  ],
};
