# EP010: nội dung social (bản đọc)

Tạo từ `social/social.json` bằng `npm run episode:social -- EP010`. Đừng sửa file này; sửa `social.json` rồi chạy lại lệnh.
Đăng thủ công trên từng nền tảng; bản dán và các bước đăng nằm trong bộ delivery (`npm run episode:delivery -- EP010`).

## Giữ bí mật

- Câu chốt (không đưa vào bài): Người đứng đầu bảng là Sếp với mười hai nghìn bước, toàn là đi tìm Kiên; Sếp được giải một ngày nghỉ phép.
- Không nhắc: ai đứng đầu bảng; Sếp đi tìm Kiên; giải thưởng là ngày nghỉ phép.
- Được dùng: Công ty mở thử thách mười nghìn bước. Kiên muốn lên top mà không phải đi, nên nghĩ đủ mẹo cho điện thoại tự đếm bước.
- Danh sách từ khóa chỉ là lưới lọc thô, KHÔNG chứng minh bài không spoil. Đọc lại từng bài trước khi đăng.

## Nội dung dùng chung

### Video · `shared.video`

- Dùng cho: `youtube.video`, `facebook.video`, `tiktok.video`

**Tiêu đề** (chỉ YouTube có ô tiêu đề)

```text
Thử thách 10.000 bước… không cần đi 📱🚶 | Hài công sở
```

**Nội dung**

```text
Công ty mở thử thách mười nghìn bước một ngày. Trinh chăm chỉ đi cầu thang. Còn Kiên có cách khác: buộc điện thoại vào ghế xoay, vừa nghe máy vừa lắc… Bảng xếp hạng cứ thế mà tăng.

Công ty bạn có thử thách đi bộ không? Ai là người “đi” nhiều nhất?

Phim hoạt hình hài công sở, lồng tiếng Việt.

#haicongso #congso #vanphong #hoathinh
```

### Bài nhá hàng · `shared.teaser`

- Dùng cho: `youtube.teaser`, `facebook.teaser`, `tiktok.teaser`

**Nội dung**

```text
Thử thách mười nghìn bước một ngày.
Kiên: “Anh có cách khác. Không cần đi bước nào.” 📱

Bạn đoán mẹo này có ổn không?

#haicongso #congso
```

## YouTube

### Video · `youtube.video`

- Loại bài: short
- Media: ảnh bìa `thumbnails/thumb-9x16.png` · phụ đề `exports/EP010.srt`
- Dùng chung (`shared.video`): tiêu đề, nội dung, hashtag
- Giới hạn: Tiêu đề ≤ 100 ký tự (nên ≤ 60 để không bị cắt); mô tả ≤ 5000; > 15 hashtag thì YouTube bỏ qua toàn bộ.
- Hash nội dung: `a8b0c16043add76a`

**Tiêu đề**

```text
Thử thách 10.000 bước… không cần đi 📱🚶 | Hài công sở
```

**Mô tả (bản dán)**

```text
Công ty mở thử thách mười nghìn bước một ngày. Trinh chăm chỉ đi cầu thang. Còn Kiên có cách khác: buộc điện thoại vào ghế xoay, vừa nghe máy vừa lắc… Bảng xếp hạng cứ thế mà tăng.

Công ty bạn có thử thách đi bộ không? Ai là người “đi” nhiều nhất?

Phim hoạt hình hài công sở, lồng tiếng Việt.

#haicongso #congso #vanphong #hoathinh #Shorts
```

### Bài nhá hàng (tùy chọn) · `youtube.teaser`

- Loại bài: community_text
- Media: ảnh `thumbnails/teaser-1x1.png`
- Ghi chú: Tùy chọn. Đăng tay trong YouTube Studio (mục Cộng đồng).
- Dùng chung (`shared.teaser`): nội dung, hashtag
- Giới hạn: Bài cộng đồng, đăng tay.
- Hash nội dung: `6f9c29b1bde8c76d`

**Nội dung (bản dán)**

```text
Thử thách mười nghìn bước một ngày.
Kiên: “Anh có cách khác. Không cần đi bước nào.” 📱

Bạn đoán mẹo này có ổn không?

#haicongso #congso
```

## Facebook Page

### Video · `facebook.video`

- Loại bài: reel
- Media: ảnh bìa `thumbnails/thumb-9x16.png` · phụ đề `exports/EP010.srt`
- Dùng chung (`shared.video`): nội dung, hashtag
- Giới hạn: Mô tả Reel: không có giới hạn ngắn; dòng đầu hiển thị khoảng 125 ký tự trước “Xem thêm”.
- Hash nội dung: `f986775a9de8eb7f`

**Nội dung (bản dán)**

```text
Công ty mở thử thách mười nghìn bước một ngày. Trinh chăm chỉ đi cầu thang. Còn Kiên có cách khác: buộc điện thoại vào ghế xoay, vừa nghe máy vừa lắc… Bảng xếp hạng cứ thế mà tăng.

Công ty bạn có thử thách đi bộ không? Ai là người “đi” nhiều nhất?

Phim hoạt hình hài công sở, lồng tiếng Việt.

#haicongso #congso #vanphong #hoathinh
```

### Bài nhá hàng · `facebook.teaser`

- Loại bài: photo
- Media: ảnh `thumbnails/teaser-1x1.png`
- Dùng chung (`shared.teaser`): nội dung, hashtag
- Giới hạn: Bài ảnh trên Page.
- Hash nội dung: `d4a264f181677531`

**Nội dung (bản dán)**

```text
Thử thách mười nghìn bước một ngày.
Kiên: “Anh có cách khác. Không cần đi bước nào.” 📱

Bạn đoán mẹo này có ổn không?

#haicongso #congso
```

## TikTok

### Video · `tiktok.video`

- Loại bài: video
- Media: ảnh bìa `thumbnails/thumb-9x16.png`
- Khung bìa gợi ý: 27.0 s
- Ghi chú: Ảnh bìa: chọn khung hình gợi ý ở coverTimestampMs, hoặc tải ảnh bìa lên nếu app cho phép (xem delivery/tiktok.md).
- Dùng chung (`shared.video`): nội dung, hashtag
- Giới hạn: Caption TikTok ≤ 2200 ký tự (gồm hashtag).
- Hash nội dung: `c95614bb76be5fb8`

**Nội dung (bản dán)**

```text
Công ty mở thử thách mười nghìn bước một ngày. Trinh chăm chỉ đi cầu thang. Còn Kiên có cách khác: buộc điện thoại vào ghế xoay, vừa nghe máy vừa lắc… Bảng xếp hạng cứ thế mà tăng.

Công ty bạn có thử thách đi bộ không? Ai là người “đi” nhiều nhất?

Phim hoạt hình hài công sở, lồng tiếng Việt.

#haicongso #congso #vanphong #hoathinh
```

### Bài nhá hàng · `tiktok.teaser`

- Loại bài: photo
- Media: ảnh `thumbnails/teaser-1x1.png`
- Dùng chung (`shared.teaser`): nội dung, hashtag
- Giới hạn: Bài ảnh TikTok, đăng tay.
- Hash nội dung: `d4a264f181677531`

**Nội dung (bản dán)**

```text
Thử thách mười nghìn bước một ngày.
Kiên: “Anh có cách khác. Không cần đi bước nào.” 📱

Bạn đoán mẹo này có ổn không?

#haicongso #congso
```
