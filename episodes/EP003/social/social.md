# EP003: nội dung social (bản đọc)

Tạo từ `social/social.json` bằng `npm run episode:social -- EP003`. Đừng sửa file này; sửa `social.json` rồi chạy lại lệnh.
Đăng thủ công trên từng nền tảng; bản dán và các bước đăng nằm trong bộ delivery (`npm run episode:delivery -- EP003`).

## Giữ bí mật

- Câu chốt (không đưa vào bài): Sếp tưởng hộp cơm là cơm phòng đặt chung nên đã ăn và để giấy cảm ơn; Sếp xin lỗi, rồi đặt quy định dán tên cho tủ lạnh và giao Kiên phụ trách. Kiên mất một hộp cơm và được giao quản lý cả cái tủ lạnh.
- Không nhắc: ai đã ăn hộp cơm; Sếp tưởng là cơm chung; quy định dán tên cho tủ lạnh; Kiên bị giao phụ trách tủ lạnh; Trinh nấu dư một hộp cho Kiên.
- Được dùng: Hộp cơm của Kiên biến mất khỏi tủ lạnh văn phòng, chỉ còn tờ giấy "Cảm ơn, ngon lắm!". Kiên điều tra, nghi Trinh vì Trinh đang ăn cơm sườn.
- Danh sách từ khóa chỉ là lưới lọc thô, KHÔNG chứng minh bài không spoil. Đọc lại từng bài trước khi đăng.

## Nội dung dùng chung

### Bài nhá hàng · `shared.teaser`

- Dùng cho: `youtube.teaser`, `facebook.teaser`, `tiktok.teaser`

**Nội dung**

```text
Hộp cơm của Kiên biến mất khỏi tủ lạnh.
Trinh thì đang ăn cơm sườn ngon lành. 👀

Bạn đoán ai là thủ phạm?

#haicongso #congso
```

## YouTube

### Video · `youtube.video`

- Loại bài: short
- Media: ảnh bìa `thumbnails/thumb-9x16.png` · phụ đề `exports/EP003.srt`
- Giới hạn: Tiêu đề ≤ 100 ký tự (nên ≤ 60 để không bị cắt); mô tả ≤ 5000; > 15 hashtag thì YouTube bỏ qua toàn bộ.
- Hash nội dung: `4d0b2cb063ddcdf1`

**Tiêu đề**

```text
Ai lấy hộp cơm của tôi? 🍱 | Hài công sở
```

**Mô tả (bản dán)**

```text
Trưa nay hộp cơm của Kiên biến mất khỏi tủ lạnh văn phòng. Kẻ lấy còn lịch sự để lại tờ giấy: "Cảm ơn, ngon lắm!". Thám tử Kiên bắt đầu điều tra…

Văn phòng bạn có "kẻ trộm cơm" không?

Phim hoạt hình hài công sở, lồng tiếng Việt.

#haicongso #congso #hoathinh #Shorts
```

### Bài nhá hàng (tùy chọn) · `youtube.teaser`

- Loại bài: community_text
- Media: ảnh `thumbnails/teaser-1x1.png`
- Ghi chú: Tùy chọn. Đăng tay trong YouTube Studio (mục Cộng đồng).
- Dùng chung (`shared.teaser`): nội dung, hashtag
- Giới hạn: Bài cộng đồng, đăng tay.
- Hash nội dung: `64fff9e4b9a02305`

**Nội dung (bản dán)**

```text
Hộp cơm của Kiên biến mất khỏi tủ lạnh.
Trinh thì đang ăn cơm sườn ngon lành. 👀

Bạn đoán ai là thủ phạm?

#haicongso #congso
```

## Facebook Page

### Video · `facebook.video`

- Loại bài: reel
- Media: ảnh bìa `thumbnails/thumb-9x16.png` · phụ đề `exports/EP003.srt`
- Giới hạn: Mô tả Reel: không có giới hạn ngắn; dòng đầu hiển thị khoảng 125 ký tự trước “Xem thêm”.
- Hash nội dung: `2cfba0061fd671ad`

**Nội dung (bản dán)**

```text
Hộp cơm biến mất. Kẻ lấy còn để lại lời cảm ơn. 🍱🕵️

Tag ngay đồng nghiệp hay "mượn" đồ trong tủ lạnh 👇

#haicongso #congso #vanphong #hoathinh
```

### Bài nhá hàng · `facebook.teaser`

- Loại bài: photo
- Media: ảnh `thumbnails/teaser-1x1.png`
- Dùng chung (`shared.teaser`): nội dung, hashtag
- Giới hạn: Bài ảnh trên Page.
- Hash nội dung: `a3a330b9f892f48d`

**Nội dung (bản dán)**

```text
Hộp cơm của Kiên biến mất khỏi tủ lạnh.
Trinh thì đang ăn cơm sườn ngon lành. 👀

Bạn đoán ai là thủ phạm?

#haicongso #congso
```

## TikTok

### Video · `tiktok.video`

- Loại bài: video
- Media: ảnh bìa `thumbnails/thumb-9x16.png`
- Khung bìa gợi ý: 9.0 s
- Ghi chú: Ảnh bìa: chọn khung hình gợi ý ở coverTimestampMs, hoặc tải ảnh bìa lên nếu app cho phép (xem delivery/tiktok.md).
- Giới hạn: Caption TikTok ≤ 2200 ký tự (gồm hashtag).
- Hash nội dung: `d26e3685843c3509`

**Nội dung (bản dán)**

```text
Ai lấy hộp cơm của tôi? Còn để lại lời cảm ơn nữa 🍱

#haicongso #congso #vanphong #hoathinh
```

### Bài nhá hàng · `tiktok.teaser`

- Loại bài: photo
- Media: ảnh `thumbnails/teaser-1x1.png`
- Dùng chung (`shared.teaser`): nội dung, hashtag
- Giới hạn: Bài ảnh TikTok, đăng tay.
- Hash nội dung: `a3a330b9f892f48d`

**Nội dung (bản dán)**

```text
Hộp cơm của Kiên biến mất khỏi tủ lạnh.
Trinh thì đang ăn cơm sườn ngon lành. 👀

Bạn đoán ai là thủ phạm?

#haicongso #congso
```
