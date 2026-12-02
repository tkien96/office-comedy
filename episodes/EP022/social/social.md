# EP022: nội dung social (bản đọc)

Tạo từ `social/social.json` bằng `npm run episode:social -- EP022`. Đừng sửa file này; sửa `social.json` rồi chạy lại lệnh.
Đăng thủ công trên từng nền tảng; bản dán và các bước đăng nằm trong bộ delivery (`npm run episode:delivery -- EP022`).

## Giữ bí mật

- Câu chốt (không đưa vào bài): Sếp cũng không qua được cổng: ảnh thẻ của Sếp chụp lúc đang ăn bánh mì. Sếp lẳng lặng cắn bánh mì trước máy; Kiên và Sếp nhìn nhau, không ai nói gì.
- Không nhắc: Sếp không qua được cổng; ảnh thẻ của Sếp đang ăn bánh mì; Sếp cắn bánh mì trước máy.
- Được dùng: Công ty lắp cổng chấm công nhận diện khuôn mặt, học từ ảnh thẻ. Máy nhận ra mọi người, trừ Kiên: ảnh thẻ của Kiên là tấm đang hắt hơi. Cả tuần Kiên hắt hơi ở cổng, đồng nghiệp tưởng Kiên bị cúm.
- Danh sách từ khóa chỉ là lưới lọc thô, KHÔNG chứng minh bài không spoil. Đọc lại từng bài trước khi đăng.

## Nội dung dùng chung

### Video · `shared.video`

- Dùng cho: `youtube.video`, `facebook.video`, `tiktok.video`

**Tiêu đề** (chỉ YouTube có ô tiêu đề)

```text
Máy chấm công nhận diện khuôn mặt 🤧 | Hài công sở
```

**Nội dung**

```text
Công ty lắp cổng chấm công bằng khuôn mặt, máy học từ ảnh thẻ nhân viên. Trinh qua cổng chưa tới một giây. Đến lượt Kiên: "Không nhận diện được". Cười cũng không được, nghiêm mặt cũng không. Vì ảnh thẻ của Kiên là tấm… đang hắt hơi.

Ảnh thẻ của bạn chụp lúc nào?

Phim hoạt hình hài công sở, lồng tiếng Việt.

#haicongso #congso #vanphong #hoathinh
```

### Bài nhá hàng · `shared.teaser`

- Dùng cho: `youtube.teaser`, `facebook.teaser`, `tiktok.teaser`

**Nội dung**

```text
Máy chấm công nhận ra cả phòng. 🤧
Trừ Kiên.

Gợi ý: ảnh thẻ của Kiên là tấm đang hắt hơi.

#haicongso #congso
```

## YouTube

### Video · `youtube.video`

- Loại bài: short
- Media: ảnh bìa `thumbnails/thumb-9x16.png` · phụ đề `exports/EP022.srt`
- Dùng chung (`shared.video`): tiêu đề, nội dung, hashtag
- Giới hạn: Tiêu đề ≤ 100 ký tự (nên ≤ 60 để không bị cắt); mô tả ≤ 5000; > 15 hashtag thì YouTube bỏ qua toàn bộ.
- Hash nội dung: `b645edd7cd6922e8`

**Tiêu đề**

```text
Máy chấm công nhận diện khuôn mặt 🤧 | Hài công sở
```

**Mô tả (bản dán)**

```text
Công ty lắp cổng chấm công bằng khuôn mặt, máy học từ ảnh thẻ nhân viên. Trinh qua cổng chưa tới một giây. Đến lượt Kiên: "Không nhận diện được". Cười cũng không được, nghiêm mặt cũng không. Vì ảnh thẻ của Kiên là tấm… đang hắt hơi.

Ảnh thẻ của bạn chụp lúc nào?

Phim hoạt hình hài công sở, lồng tiếng Việt.

#haicongso #congso #vanphong #hoathinh #Shorts
```

### Bài nhá hàng (tùy chọn) · `youtube.teaser`

- Loại bài: community_text
- Media: ảnh `thumbnails/teaser-1x1.png`
- Ghi chú: Tùy chọn. Đăng tay trong YouTube Studio (mục Cộng đồng).
- Dùng chung (`shared.teaser`): nội dung, hashtag
- Giới hạn: Bài cộng đồng, đăng tay.
- Hash nội dung: `ca768278bb0b9a83`

**Nội dung (bản dán)**

```text
Máy chấm công nhận ra cả phòng. 🤧
Trừ Kiên.

Gợi ý: ảnh thẻ của Kiên là tấm đang hắt hơi.

#haicongso #congso
```

## Facebook Page

### Video · `facebook.video`

- Loại bài: reel
- Media: ảnh bìa `thumbnails/thumb-9x16.png` · phụ đề `exports/EP022.srt`
- Dùng chung (`shared.video`): nội dung, hashtag
- Giới hạn: Mô tả Reel: không có giới hạn ngắn; dòng đầu hiển thị khoảng 125 ký tự trước “Xem thêm”.
- Hash nội dung: `56a8c5b6351f903f`

**Nội dung (bản dán)**

```text
Công ty lắp cổng chấm công bằng khuôn mặt, máy học từ ảnh thẻ nhân viên. Trinh qua cổng chưa tới một giây. Đến lượt Kiên: "Không nhận diện được". Cười cũng không được, nghiêm mặt cũng không. Vì ảnh thẻ của Kiên là tấm… đang hắt hơi.

Ảnh thẻ của bạn chụp lúc nào?

Phim hoạt hình hài công sở, lồng tiếng Việt.

#haicongso #congso #vanphong #hoathinh
```

### Bài nhá hàng · `facebook.teaser`

- Loại bài: photo
- Media: ảnh `thumbnails/teaser-1x1.png`
- Dùng chung (`shared.teaser`): nội dung, hashtag
- Giới hạn: Bài ảnh trên Page.
- Hash nội dung: `282bad29a3e385fb`

**Nội dung (bản dán)**

```text
Máy chấm công nhận ra cả phòng. 🤧
Trừ Kiên.

Gợi ý: ảnh thẻ của Kiên là tấm đang hắt hơi.

#haicongso #congso
```

## TikTok

### Video · `tiktok.video`

- Loại bài: video
- Media: ảnh bìa `thumbnails/thumb-9x16.png`
- Khung bìa gợi ý: 38.0 s
- Ghi chú: Ảnh bìa: chọn khung hình gợi ý ở coverTimestampMs, hoặc tải ảnh bìa lên nếu app cho phép (xem delivery/tiktok.md).
- Dùng chung (`shared.video`): nội dung, hashtag
- Giới hạn: Caption TikTok ≤ 2200 ký tự (gồm hashtag).
- Hash nội dung: `b2287a35cf69d983`

**Nội dung (bản dán)**

```text
Công ty lắp cổng chấm công bằng khuôn mặt, máy học từ ảnh thẻ nhân viên. Trinh qua cổng chưa tới một giây. Đến lượt Kiên: "Không nhận diện được". Cười cũng không được, nghiêm mặt cũng không. Vì ảnh thẻ của Kiên là tấm… đang hắt hơi.

Ảnh thẻ của bạn chụp lúc nào?

Phim hoạt hình hài công sở, lồng tiếng Việt.

#haicongso #congso #vanphong #hoathinh
```

### Bài nhá hàng · `tiktok.teaser`

- Loại bài: photo
- Media: ảnh `thumbnails/teaser-1x1.png`
- Dùng chung (`shared.teaser`): nội dung, hashtag
- Giới hạn: Bài ảnh TikTok, đăng tay.
- Hash nội dung: `282bad29a3e385fb`

**Nội dung (bản dán)**

```text
Máy chấm công nhận ra cả phòng. 🤧
Trừ Kiên.

Gợi ý: ảnh thẻ của Kiên là tấm đang hắt hơi.

#haicongso #congso
```
