# Office Comedy Studio (website local)

Ứng dụng web chạy trên máy này, dùng để **quản lý tập** bằng giao diện tiếng Việt. Bản đầu ghi ngày 2026-11-11.

Thay đổi ngày **2026-11-16** (theo quyết định của người dùng):
- **Bỏ quy trình duyệt từng phần** (kịch bản, âm thanh, video, phụ đề, ảnh, từng bài social). Mỗi phần chỉ còn trạng thái "có / chưa có", tính từ file thật.
- **Đăng social thủ công.** Đã gỡ kết nối YouTube/Facebook/TikTok (OAuth, kho bí mật DPAPI), job đăng, lịch, dry-run.
- **Không gọi Claude API.** Kịch bản viết trong phiên Claude Code rồi đưa vào Studio thành bản đề xuất.

## Chạy

| Cách | Lệnh |
|---|---|
| Nhấp đúp | `Studio.cmd` ở thư mục gốc dự án. Build giao diện, chạy máy chủ, tự mở trình duyệt |
| PowerShell | `npm run studio` (build + chạy) · `npm run studio:serve` (chỉ chạy, khi đã build) · `npm run studio:build` |

- Địa chỉ: **http://127.0.0.1:5178**. Đổi cổng: `$env:STUDIO_PORT=5180; npm run studio`.
- Chỉ nghe trên `127.0.0.1`, nên máy khác trong mạng LAN không vào được. Dừng bằng Ctrl+C trong cửa sổ đang chạy.
- Cần **Node 22.18 trở lên** (khuyên dùng Node 24): máy chủ chạy thẳng file TypeScript bằng type stripping có sẵn của Node. `studio/start.mjs` kiểm phiên bản trước khi nạp file `.ts`.
- Cần chạy `npm install` **một lần** trước đó. Launcher không tự cài dependency.
- Tự khởi động khi mở phiên Claude Code trong dự án: hook SessionStart trong `.claude/settings.local.json` gọi `.claude/hooks/start-studio.ps1` (chỉ chạy khi cổng chưa có ai nghe; log `runtime/studio/autostart.log`).
  - Hook build giao diện rồi chạy `node studio/supervise.mjs` ở nền, tách khỏi ứng dụng Claude. Supervisor tự khởi động lại Studio nếu nó dừng (nghỉ 3 s; tối đa 5 lần / 10 phút; không chạy thêm khi cổng đã có người nghe).
  - **Không chạy Studio bằng trình duyệt preview của ứng dụng Claude**: server do preview chạy sẽ bị ứng dụng dừng khi đóng/dọn khung preview (nguyên nhân lỗi "Không kết nối được máy chủ Studio" ngày 2026-11-20). `.claude/launch.json` nay chỉ *gắn* preview vào Studio đang chạy (`url`, không có lệnh).
  - Khởi động lại sau khi sửa mã máy chủ: dừng tiến trình `node studiosupervise.mjs` và `node … studio/start.mjs` (Task Manager), rồi chạy lại `.claude/hooks/start-studio.ps1` hoặc `npm run studio`.

### HTTPS: https://office-comedy.ai (thêm 2026-11-20)

Studio có thêm một địa chỉ HTTPS, cũng chỉ nghe `127.0.0.1`. Địa chỉ `http://127.0.0.1:5178` vẫn giữ nguyên (preview, hook).

1. `npm run studio:cert` tạo chứng chỉ cục bộ bằng openssl của Git for Windows (không tải gì về), ghi vào `runtime/certs/` (không đưa vào Git):
   - một CA dùng riêng, bị giới hạn bằng `nameConstraints` để chỉ ký được cho đúng `office-comedy.ai`;
   - chứng chỉ máy chủ (EC P-256, SAN `office-comedy.ai`, hạn 825 ngày);
   - **khoá riêng của CA bị xoá ngay sau khi ký**, nên dù CA được tin cậy cũng không ký thêm được chứng chỉ nào. Gia hạn: `npm run studio:cert -- --force` rồi tin cậy CA mới.
2. Người dùng tự làm (đổi cài đặt Windows; lệnh in ra ở cuối bước 1):
   - file hosts (PowerShell **Run as administrator**): `127.0.0.1 office-comedy.ai`;
   - tin cậy CA cho tài khoản: `Import-Certificate … -CertStoreLocation Cert:CurrentUserRoot` (Windows hỏi xác nhận; so dấu vân tay in ra). Chrome và Edge dùng kho này; Firefox có kho riêng.
3. Khởi động lại Studio. Có chứng chỉ thì máy chủ bật thêm HTTPS ở cổng 443 (`STUDIO_HTTPS_PORT` để đổi, ví dụ 8443). Cổng bận hoặc chứng chỉ lỗi thì chỉ ghi cảnh báo, HTTP vẫn chạy.

- Đổi tên: `STUDIO_HTTPS_HOST` (đặt giống nhau khi tạo chứng chỉ và khi chạy).
- `.ai` là tên miền thật: dòng trong file hosts làm máy này luôn trỏ `office-comedy.ai` về Studio, không ra trang ngoài.
- Host/Origin hợp lệ thêm `office-comedy.ai` / `https://office-comedy.ai`; các lớp bảo vệ khác giữ nguyên.
- Đã kiểm (2026-11-20): TLS 1.3, chuỗi chứng chỉ hợp lệ với CA, tên khác bị từ chối (ERR_TLS_CERT_ALTNAME_INVALID), Host lạ 403, Origin lạ 403. curl (Schannel) cần `--ssl-no-revoke` vì chứng chỉ cục bộ không có điểm thu hồi.

## Chức năng

| Trang / tab | Làm gì |
|---|---|
| Danh sách tập | Ô **Đã đăng** trên mỗi card, lọc đã đăng / chưa đăng. Card dọc 9:16 với ảnh bìa; bấm ▶ để xem video ngay trên card (mỗi lúc một video). Tìm, lọc (đang làm / đủ mọi phần / lỗi dữ liệu), thời lượng, phần còn thiếu |
| Tạo tập mới | Cấp mã tập + lưu yêu cầu (`script/request.json`); không gọi model |
| Tổng quan | Ô **Đã đăng** ở đầu trang tập. Thời lượng, phiên bản nội dung, các phần có/chưa có, file xuất còn khớp nguồn không |
| Kịch bản | Bản hiện hành + kiểm tra tự động, sửa tay, bản đề xuất (xem khác biệt, chấp nhận/bỏ), lịch sử và phục hồi phiên bản, câu yêu cầu để nhờ Claude Code |
| Âm thanh và video | Phát âm thanh đã ghép và video cuối (tua được) |
| Phụ đề | Bảng cue, bấm để tua video |
| Hình ảnh | Thumbnail 9:16, ảnh nhá hàng 1:1 |
| Nội dung social | Nội dung dùng chung cho mọi nền tảng (hoặc riêng từng nền tảng), sao chép bản dán, sửa (tiêu đề, mô tả, hashtag, khung bìa) |
| Bộ đăng thủ công | Tạo/cập nhật `delivery/`, kiểm còn khớp nguồn, tải ZIP |
| Báo cáo | QC tập, kiểm tra phụ đề, kịch bản và social bản đọc |
| Công việc nền | Lịch sử tạo bộ delivery (và bản ghi Claude API cũ, chỉ để xem) |
| Cấu hình | Giọng đã chốt, xưng hô, thông số sản xuất, thư mục |

Tạo giọng và render vẫn dùng lệnh npm (`episode:audio`, `episode:stage-audio`, `render:epxxx`, `episode:verify`).

## Kiến trúc

```
studio/
  build.mjs          esbuild → studio/dist (không đưa vào Git)
  web/               React 19 + TypeScript: index.html, styles.css, src/*.tsx
  server/            Node 24 (chạy thẳng file .ts), node:http, không framework
    main.ts          khởi động, chặn Host/Origin, phục vụ API + giao diện đã build
    api.ts           route tập, media, báo cáo, social, delivery, công việc nền, cấu hình
    scriptapi.ts     route tạo tập, kịch bản, phiên bản, đề xuất
    files.ts         phục vụ file trong thư mục cho phép (kiểm cả symlink/junction), HTTP Range
    tasks.ts         công việc nền (runtime/studio/tasks.json), chạy lệnh CLI trong tiến trình con
    config.ts        cấu hình ở dạng an toàn
    zip.ts           ghi ZIP dạng stream (store), chỉ các file trong manifest
tools/episode/       nghiệp vụ dùng chung cho CLI và Studio
  service.ts         các phần có/chưa có, sửa social, danh sách tập
  scriptstore.ts     phiên bản, đề xuất (proposeScript), yêu cầu
  scriptrequest.ts   tạo tập từ yêu cầu
  delivery.ts        lập, tạo (thư mục tạm → kiểm → thay), kiểm tra, danh sách ZIP
  fsutil.ts          ghi nguyên tử, khoá file dùng chung
```

- **Không có cơ sở dữ liệu.** Mọi dữ liệu nằm trong thư mục tập.

### Nguồn dữ liệu chính (một nguồn cho mỗi loại)

| Dữ liệu | Nguồn duy nhất | Studio làm gì |
|---|---|---|
| Metadata, phiên bản, kết quả kiểm tra | `episodes/EPxxx/episode.json` | Đọc |
| Kịch bản | `episodes/EPxxx/script/` | Đọc; đổi bản hiện hành chỉ qua `commitVersion` |
| Nội dung social | `episodes/EPxxx/social/social.json` | Đọc; sửa nội dung chung qua `updateSharedPost`, từng bài qua `updateSocialPost`, chuyển sang dùng chung qua `shareFromPost`; rồi tạo lại `social.md` |
| Bộ delivery | `episodes/EPxxx/delivery/` + `manifest.json` | Tạo lại bằng `episode:delivery`, chạy trong tiến trình con |
| Công việc nền | `runtime/studio/tasks.json` | Chỉ là dữ liệu vận hành |

### Sửa social

- **Nội dung dùng chung** (thêm 2026-11-20): `social.json` có thể có `shared.video` / `shared.teaser` (`title?`, `body`, `hashtags`).
  - Bài của nền tảng không ghi `title`/`body`/`hashtags` thì lấy từ `shared`; ghi thì dùng chữ riêng (ghi đè). Chỉ `youtube.video` có ô tiêu đề.
  - `extraHashtags` của một bài được nối thêm vào hashtag chung (ví dụ `#Shorts` cho YouTube).
  - Hàm `resolvePost` (`tools/episode/manifest.ts`) cho ra bài như khi đăng; kiểm tra social, `social.md`, bộ delivery và hash đều dùng bản này. File không có `shared` giữ nguyên kết quả cũ.
  - Studio: "Dùng nội dung này cho mọi nền tảng" (`shareFromPost`) lấy chữ của một bài làm nội dung chung và bỏ chữ riêng ở các bài cùng loại (giữ ảnh, khung bìa, ghi chú; YouTube giữ `#Shorts`). "Sửa riêng cho nền tảng này" tạo chữ riêng; "Dùng nội dung chung" bỏ chữ riêng.
  - Sau khi đổi nội dung nên tạo lại bộ đăng thủ công.
- Chỉ sửa được `title`, `body`, `hashtags`, `coverTimestampMs` (tiêu đề chỉ ở bài có ô tiêu đề).
- Máy chủ kiểm hợp lệ: độ dài theo nền tảng, dạng hashtag, Unicode NFC.
- Chống ghi đè: gửi kèm hash bài đang xem (bài đã ghép nội dung chung; nội dung chung có hash riêng). Bài đã bị đổi từ CLI hoặc tab khác thì trả 409.
- Ghi nguyên tử dưới khoá `episodes/EPxxx/.lock`, CLI cũng dùng khoá này. Cảnh báo lộ câu chốt hoặc hứa ngày giờ được hiển thị.

### Đánh dấu đã đăng (thêm 2026-11-20)

- Người dùng tự tích sau khi đăng tay. Ghi `published: { at, by }` vào `episode.json` qua `setPublished` (khoá + ghi nguyên tử); bỏ tích thì xoá trường này.
- Chỉ là ghi nhận của người dùng: không đăng, không kiểm tra trên mạng, không đổi hash nội dung hay phiên bản. Không phải bước duyệt.
- CLI: `npm run episode:published -- EPxxx` (bỏ: `--off`); `episode:status` có dòng "Đã đăng".

### Bộ đăng thủ công (delivery)

- Nút "Tạo/cập nhật" tạo công việc nền chạy `node tools/episode/cli/delivery.ts EPxxx` (đối số cố định, không qua shell).
  - Bấm lặp khi đang chạy trả về đúng công việc đó. Đóng tab thì công việc vẫn chạy.
  - Máy chủ dừng giữa chừng: lần khởi động sau ghi "Bị gián đoạn", không coi là xong.
- Ghi vào `delivery.tmp-*`, kiểm từng bản sao, xong mới đổi chỗ với bộ cũ. Lỗi thì giữ nguyên bộ cũ. Có file lạ trong `delivery/` thì từ chối, **không xoá**.
- ZIP chỉ gồm các file trong `delivery/manifest.json`, cộng README và manifest. Mỗi file được kiểm hash trước khi gửi.

## An toàn

- Nghe `127.0.0.1` (cả HTTP và HTTPS). Kiểm `Host` (chống DNS rebinding): chỉ `127.0.0.1:<cổng>`, `localhost:<cổng>` và tên HTTPS khi đã có chứng chỉ.
- Request thay đổi dữ liệu phải có `Origin` của chính Studio, header `X-Studio: 1` và JSON (chống CSRF).
- API nhận mã tập (phải là thư mục có thật) và tên cố định (loại media, báo cáo, bài social), không nhận đường dẫn hay lệnh.
- File phục vụ phải nằm trong thư mục tập, hoặc trong `studio/dist` với giao diện. Đã kiểm sau khi giải symlink/junction.
- CSP chặt: không script ngoài, không inline script, ảnh chỉ từ chính Studio. Markdown hiển thị bằng React element, không dùng `innerHTML`.
- Không có thao tác xoá tập.

## Viết kịch bản bằng Claude Code (từ 2026-11-16)

Kịch bản viết trong phiên Claude Code của dự án (dùng hạn mức gói Claude của người dùng), rồi đưa vào Studio thành **bản đề xuất**.

1. **Tạo tập** (Studio → "Tạo tập mới", hoặc `npm run episode:new -- "Tiêu đề"`).
   - Studio cấp mã EP mới bằng bộ cấp mã dùng chung và lưu yêu cầu vào `script/request.json`.
   - Gửi lại cùng form trả về đúng tập đã tạo (`requestToken`), không cấp thêm mã.
2. **Nhờ Claude Code viết hoặc sửa.** Tab "Kịch bản" có câu yêu cầu mẫu để chép.
3. **Claude Code lưu đề xuất:** `npm run script:propose -- EPxxx <file.json> [--note "ghi chú"] [--check]`.
   - File cùng cấu trúc `script/script.json`. Thiếu `id` hay `duration` thì lấy theo tập; `id` khác tập thì từ chối.
   - Kiểm tra (`validateScript` + `lintScript`): cấu trúc, vai, dàn nhân vật, xưng hô, vùng giọng, số người nói mỗi cảnh, ước tính thời lượng. Có lỗi chặn thì **không lưu**.
   - Tập chưa được cấp mã thì từ chối (không tạo thư mục tập). Trùng đề xuất đang chờ thì không lưu lần hai.
4. **Xem trong Studio:** tab "Kịch bản" → "Bản đề xuất" → xem khác biệt → chấp nhận (tạo phiên bản mới, nguồn "Claude Code") hoặc bỏ.

Lưu trữ theo tập:

```
script/script.json            bản hiện hành (các công cụ đọc file này)
script/request.json           yêu cầu ban đầu
script/versions/v0001.json…   mọi phiên bản (nguồn: bạn sửa / Claude Code / Claude API cũ / phục hồi / bản có sẵn); không bao giờ xoá
script/proposals/<id>.json    bản đề xuất (source: "claude-code"; bản cũ không có source = Claude API), không tự áp dụng
```

- Bản hiện hành chỉ đổi qua `commitVersion` (kiểm hash bản đang xem); đề xuất chỉ áp dụng được khi bản hiện hành vẫn là bản nó dựa vào (khác thì "xung đột", không ghi đè).
- Lịch sử không xoá; phục hồi tạo phiên bản mới.

## Đã kiểm tra (2026-11-16, bản quản lý tập)

- `npm run lint` sạch (eslint, tsc cho src, tools, studio/server, studio/web); build giao diện thành công.
- EP001, EP002: `episode:status`, `episode:captions`, `episode:social`, `episode:docs`, `episode:delivery` + `--check` chạy đúng; bộ delivery khớp nguồn, không còn trạng thái duyệt.
- Kết quả kiểm trên giao diện: xem `PROGRESS.md` (mục 2026-11-16).

## Chưa triển khai

- Tạo TTS, render video, tạo ảnh bìa từ giao diện. Hiện dùng các lệnh npm có sẵn.
