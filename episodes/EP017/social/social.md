# EP017: nội dung social (bản đọc)

Tạo từ `social/social.json` bằng `npm run episode:social -- EP017`. Đừng sửa file này; sửa `social.json` rồi chạy lại lệnh.
Đăng thủ công trên từng nền tảng; bản dán và các bước đăng nằm trong bộ delivery (`npm run episode:delivery -- EP017`).

## Giữ bí mật

- Câu chốt (không đưa vào bài): Camera của Sếp bật từ đầu: cả phòng thấy Sếp ở khách sạn xem phim, cầm bánh mì. Sếp cho về sớm, dặn không ai thấy gì; Kiên đáp tụi em cũng chưa từng ra pantry; hai bên giữ bí mật cho nhau.
- Không nhắc: camera của Sếp đang bật; Sếp xem phim, cầm bánh mì; về sớm; giữ bí mật cho nhau.
- Được dùng: Sếp đi công tác ba ngày, dặn có gì sẽ gọi video. Kiên và Trinh thư giãn ở pantry. Sếp bất ngờ gọi video, hai người tức tốc dựng cảnh bận rộn.
- Danh sách từ khóa chỉ là lưới lọc thô, KHÔNG chứng minh bài không spoil. Đọc lại từng bài trước khi đăng.

## Nội dung dùng chung

### Video · `shared.video`

- Dùng cho: `youtube.video`, `facebook.video`, `tiktok.video`

**Tiêu đề** (chỉ YouTube có ô tiêu đề)

```text
Sếp đi công tác 📹 | Hài công sở
```

**Nội dung**

```text
Sếp đi công tác ba ngày: “Có gì anh gọi video nhé.” Ngày đầu, Kiên pha ly cà phê mười lăm phút, Trinh mở nhạc. Rồi điện thoại rung: Sếp gọi video. Mở hết bảng tính, dán giấy nhớ, ngồi thẳng lưng… Một, hai, ba, bấm nhận.

Sếp vắng, phòng bạn có “như mọi ngày” không?

Phim hoạt hình hài công sở, lồng tiếng Việt.

#haicongso #congso #vanphong #hoathinh
```

### Bài nhá hàng · `shared.teaser`

- Dùng cho: `youtube.teaser`, `facebook.teaser`, `tiktok.teaser`

**Nội dung**

```text
Sếp: “Có gì anh gọi video nhé.” 📹
Kiên: “Tụi em làm việc như mọi ngày ạ.”

Bạn đoán cuộc gọi đó sẽ thế nào?

#haicongso #congso
```

## YouTube

### Video · `youtube.video`

- Loại bài: short
- Media: ảnh bìa `thumbnails/thumb-9x16.png` · phụ đề `exports/EP017.srt`
- Dùng chung (`shared.video`): tiêu đề, nội dung, hashtag
- Giới hạn: Tiêu đề ≤ 100 ký tự (nên ≤ 60 để không bị cắt); mô tả ≤ 5000; > 15 hashtag thì YouTube bỏ qua toàn bộ.
- Hash nội dung: `c277f2c78ad3beb1`

**Tiêu đề**

```text
Sếp đi công tác 📹 | Hài công sở
```

**Mô tả (bản dán)**

```text
Sếp đi công tác ba ngày: “Có gì anh gọi video nhé.” Ngày đầu, Kiên pha ly cà phê mười lăm phút, Trinh mở nhạc. Rồi điện thoại rung: Sếp gọi video. Mở hết bảng tính, dán giấy nhớ, ngồi thẳng lưng… Một, hai, ba, bấm nhận.

Sếp vắng, phòng bạn có “như mọi ngày” không?

Phim hoạt hình hài công sở, lồng tiếng Việt.

#haicongso #congso #vanphong #hoathinh #Shorts
```

### Bài nhá hàng (tùy chọn) · `youtube.teaser`

- Loại bài: community_text
- Media: ảnh `thumbnails/teaser-1x1.png`
- Ghi chú: Tùy chọn. Đăng tay trong YouTube Studio (mục Cộng đồng).
- Dùng chung (`shared.teaser`): nội dung, hashtag
- Giới hạn: Bài cộng đồng, đăng tay.
- Hash nội dung: `4c1ebf7ddc8d73af`

**Nội dung (bản dán)**

```text
Sếp: “Có gì anh gọi video nhé.” 📹
Kiên: “Tụi em làm việc như mọi ngày ạ.”

Bạn đoán cuộc gọi đó sẽ thế nào?

#haicongso #congso
```

## Facebook Page

### Video · `facebook.video`

- Loại bài: reel
- Media: ảnh bìa `thumbnails/thumb-9x16.png` · phụ đề `exports/EP017.srt`
- Dùng chung (`shared.video`): nội dung, hashtag
- Giới hạn: Mô tả Reel: không có giới hạn ngắn; dòng đầu hiển thị khoảng 125 ký tự trước “Xem thêm”.
- Hash nội dung: `9e9fabbcc8b10352`

**Nội dung (bản dán)**

```text
Sếp đi công tác ba ngày: “Có gì anh gọi video nhé.” Ngày đầu, Kiên pha ly cà phê mười lăm phút, Trinh mở nhạc. Rồi điện thoại rung: Sếp gọi video. Mở hết bảng tính, dán giấy nhớ, ngồi thẳng lưng… Một, hai, ba, bấm nhận.

Sếp vắng, phòng bạn có “như mọi ngày” không?

Phim hoạt hình hài công sở, lồng tiếng Việt.

#haicongso #congso #vanphong #hoathinh
```

### Bài nhá hàng · `facebook.teaser`

- Loại bài: photo
- Media: ảnh `thumbnails/teaser-1x1.png`
- Dùng chung (`shared.teaser`): nội dung, hashtag
- Giới hạn: Bài ảnh trên Page.
- Hash nội dung: `f48a7a8bd38240ec`

**Nội dung (bản dán)**

```text
Sếp: “Có gì anh gọi video nhé.” 📹
Kiên: “Tụi em làm việc như mọi ngày ạ.”

Bạn đoán cuộc gọi đó sẽ thế nào?

#haicongso #congso
```

## TikTok

### Video · `tiktok.video`

- Loại bài: video
- Media: ảnh bìa `thumbnails/thumb-9x16.png`
- Khung bìa gợi ý: 30.0 s
- Ghi chú: Ảnh bìa: chọn khung hình gợi ý ở coverTimestampMs, hoặc tải ảnh bìa lên nếu app cho phép (xem delivery/tiktok.md).
- Dùng chung (`shared.video`): nội dung, hashtag
- Giới hạn: Caption TikTok ≤ 2200 ký tự (gồm hashtag).
- Hash nội dung: `05925d25f5f9600a`

**Nội dung (bản dán)**

```text
Sếp đi công tác ba ngày: “Có gì anh gọi video nhé.” Ngày đầu, Kiên pha ly cà phê mười lăm phút, Trinh mở nhạc. Rồi điện thoại rung: Sếp gọi video. Mở hết bảng tính, dán giấy nhớ, ngồi thẳng lưng… Một, hai, ba, bấm nhận.

Sếp vắng, phòng bạn có “như mọi ngày” không?

Phim hoạt hình hài công sở, lồng tiếng Việt.

#haicongso #congso #vanphong #hoathinh
```

### Bài nhá hàng · `tiktok.teaser`

- Loại bài: photo
- Media: ảnh `thumbnails/teaser-1x1.png`
- Dùng chung (`shared.teaser`): nội dung, hashtag
- Giới hạn: Bài ảnh TikTok, đăng tay.
- Hash nội dung: `f48a7a8bd38240ec`

**Nội dung (bản dán)**

```text
Sếp: “Có gì anh gọi video nhé.” 📹
Kiên: “Tụi em làm việc như mọi ngày ạ.”

Bạn đoán cuộc gọi đó sẽ thế nào?

#haicongso #congso
```
