# EP024: nội dung social (bản đọc)

Tạo từ `social/social.json` bằng `npm run episode:social -- EP024`. Đừng sửa file này; sửa `social.json` rồi chạy lại lệnh.
Đăng thủ công trên từng nền tảng; bản dán và các bước đăng nằm trong bộ delivery (`npm run episode:delivery -- EP024`).

## Giữ bí mật

- Câu chốt (không đưa vào bài): Mật khẩu là "mai em nghỉ việc", đặt từ ba năm trước; Kiên vẫn ở đây. Sếp: ba năm rồi mà mai vẫn chưa tới; anh cũng có một mật khẩu như thế, mười năm rồi.
- Không nhắc: mật khẩu là mai em nghỉ việc; Sếp cũng có một mật khẩu như thế; ngày mai chưa tới.
- Được dùng: Cả tòa nhà mất wifi, Kiên phát mạng từ điện thoại với tên "Kiên đẹp trai 5G". Mật khẩu thì Kiên chỉ chịu viết ra giấy, không dám đọc to. Rồi Sếp cần mạng gấp cho cuộc họp với khách.
- Danh sách từ khóa chỉ là lưới lọc thô, KHÔNG chứng minh bài không spoil. Đọc lại từng bài trước khi đăng.

## Nội dung dùng chung

### Video · `shared.video`

- Dùng cho: `youtube.video`, `facebook.video`, `tiktok.video`

**Tiêu đề** (chỉ YouTube có ô tiêu đề)

```text
Mất wifi 📶 | Hài công sở
```

**Nội dung**

```text
Cả tòa nhà mất wifi. Kiên hào phóng phát mạng từ điện thoại, và cả phòng thấy tên mạng hiện lên: "Kiên đẹp trai 5G". Nhưng đó chưa phải phần xấu hổ nhất. Mật khẩu thì Kiên nhất quyết không đọc to, chỉ chịu viết ra giấy. Cho tới khi Sếp cần mạng gấp, khách đang chờ.

Mật khẩu wifi của bạn có dám đọc to không?

Phim hoạt hình hài công sở, lồng tiếng Việt.

#haicongso #congso #vanphong #hoathinh
```

### Bài nhá hàng · `shared.teaser`

- Dùng cho: `youtube.teaser`, `facebook.teaser`, `tiktok.teaser`

**Nội dung**

```text
Wifi khả dụng: "Kiên đẹp trai 5G" 📶
Đó chưa phải phần xấu hổ nhất.

Bạn đoán mật khẩu là gì?

#haicongso #congso
```

## YouTube

### Video · `youtube.video`

- Loại bài: short
- Media: ảnh bìa `thumbnails/thumb-9x16.png` · phụ đề `exports/EP024.srt`
- Dùng chung (`shared.video`): tiêu đề, nội dung, hashtag
- Giới hạn: Tiêu đề ≤ 100 ký tự (nên ≤ 60 để không bị cắt); mô tả ≤ 5000; > 15 hashtag thì YouTube bỏ qua toàn bộ.
- Hash nội dung: `f0b2896483aee478`

**Tiêu đề**

```text
Mất wifi 📶 | Hài công sở
```

**Mô tả (bản dán)**

```text
Cả tòa nhà mất wifi. Kiên hào phóng phát mạng từ điện thoại, và cả phòng thấy tên mạng hiện lên: "Kiên đẹp trai 5G". Nhưng đó chưa phải phần xấu hổ nhất. Mật khẩu thì Kiên nhất quyết không đọc to, chỉ chịu viết ra giấy. Cho tới khi Sếp cần mạng gấp, khách đang chờ.

Mật khẩu wifi của bạn có dám đọc to không?

Phim hoạt hình hài công sở, lồng tiếng Việt.

#haicongso #congso #vanphong #hoathinh #Shorts
```

### Bài nhá hàng (tùy chọn) · `youtube.teaser`

- Loại bài: community_text
- Media: ảnh `thumbnails/teaser-1x1.png`
- Ghi chú: Tùy chọn. Đăng tay trong YouTube Studio (mục Cộng đồng).
- Dùng chung (`shared.teaser`): nội dung, hashtag
- Giới hạn: Bài cộng đồng, đăng tay.
- Hash nội dung: `a8761b84b2d374b7`

**Nội dung (bản dán)**

```text
Wifi khả dụng: "Kiên đẹp trai 5G" 📶
Đó chưa phải phần xấu hổ nhất.

Bạn đoán mật khẩu là gì?

#haicongso #congso
```

## Facebook Page

### Video · `facebook.video`

- Loại bài: reel
- Media: ảnh bìa `thumbnails/thumb-9x16.png` · phụ đề `exports/EP024.srt`
- Dùng chung (`shared.video`): nội dung, hashtag
- Giới hạn: Mô tả Reel: không có giới hạn ngắn; dòng đầu hiển thị khoảng 125 ký tự trước “Xem thêm”.
- Hash nội dung: `061b42cd9c3aee68`

**Nội dung (bản dán)**

```text
Cả tòa nhà mất wifi. Kiên hào phóng phát mạng từ điện thoại, và cả phòng thấy tên mạng hiện lên: "Kiên đẹp trai 5G". Nhưng đó chưa phải phần xấu hổ nhất. Mật khẩu thì Kiên nhất quyết không đọc to, chỉ chịu viết ra giấy. Cho tới khi Sếp cần mạng gấp, khách đang chờ.

Mật khẩu wifi của bạn có dám đọc to không?

Phim hoạt hình hài công sở, lồng tiếng Việt.

#haicongso #congso #vanphong #hoathinh
```

### Bài nhá hàng · `facebook.teaser`

- Loại bài: photo
- Media: ảnh `thumbnails/teaser-1x1.png`
- Dùng chung (`shared.teaser`): nội dung, hashtag
- Giới hạn: Bài ảnh trên Page.
- Hash nội dung: `7252ce3b0289d312`

**Nội dung (bản dán)**

```text
Wifi khả dụng: "Kiên đẹp trai 5G" 📶
Đó chưa phải phần xấu hổ nhất.

Bạn đoán mật khẩu là gì?

#haicongso #congso
```

## TikTok

### Video · `tiktok.video`

- Loại bài: video
- Media: ảnh bìa `thumbnails/thumb-9x16.png`
- Khung bìa gợi ý: 20.0 s
- Ghi chú: Ảnh bìa: chọn khung hình gợi ý ở coverTimestampMs, hoặc tải ảnh bìa lên nếu app cho phép (xem delivery/tiktok.md).
- Dùng chung (`shared.video`): nội dung, hashtag
- Giới hạn: Caption TikTok ≤ 2200 ký tự (gồm hashtag).
- Hash nội dung: `d1ff8851464eaf5a`

**Nội dung (bản dán)**

```text
Cả tòa nhà mất wifi. Kiên hào phóng phát mạng từ điện thoại, và cả phòng thấy tên mạng hiện lên: "Kiên đẹp trai 5G". Nhưng đó chưa phải phần xấu hổ nhất. Mật khẩu thì Kiên nhất quyết không đọc to, chỉ chịu viết ra giấy. Cho tới khi Sếp cần mạng gấp, khách đang chờ.

Mật khẩu wifi của bạn có dám đọc to không?

Phim hoạt hình hài công sở, lồng tiếng Việt.

#haicongso #congso #vanphong #hoathinh
```

### Bài nhá hàng · `tiktok.teaser`

- Loại bài: photo
- Media: ảnh `thumbnails/teaser-1x1.png`
- Dùng chung (`shared.teaser`): nội dung, hashtag
- Giới hạn: Bài ảnh TikTok, đăng tay.
- Hash nội dung: `7252ce3b0289d312`

**Nội dung (bản dán)**

```text
Wifi khả dụng: "Kiên đẹp trai 5G" 📶
Đó chưa phải phần xấu hổ nhất.

Bạn đoán mật khẩu là gì?

#haicongso #congso
```
