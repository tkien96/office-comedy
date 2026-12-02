# EP021: nội dung social (bản đọc)

Tạo từ `social/social.json` bằng `npm run episode:social -- EP021`. Đừng sửa file này; sửa `social.json` rồi chạy lại lệnh.
Đăng thủ công trên từng nền tảng; bản dán và các bước đăng nằm trong bộ delivery (`npm run episode:delivery -- EP021`).

## Giữ bí mật

- Câu chốt (không đưa vào bài): Năm giờ năm mươi lăm, Sếp hỏi Kiên có muốn về sớm không; Kiên buột miệng "Dạ có!" và thua cược: nhịn được chín việc, không nhịn được một lần về sớm.
- Không nhắc: Sếp cho về sớm; Kiên buột miệng nói dạ; Kiên thua cược.
- Được dùng: Trinh thách Kiên nhịn chữ "dạ" cả ngày, cược trà sữa một tuần. Kiên né bằng đủ cách: chắc chắn rồi ạ, em xin nhận, gật đầu, giơ ngón cái. Và nhận liền chín việc.
- Danh sách từ khóa chỉ là lưới lọc thô, KHÔNG chứng minh bài không spoil. Đọc lại từng bài trước khi đăng.

## Nội dung dùng chung

### Video · `shared.video`

- Dùng cho: `youtube.video`, `facebook.video`, `tiktok.video`

**Tiêu đề** (chỉ YouTube có ô tiêu đề)

```text
Một ngày không nói "dạ" 🤐 | Hài công sở
```

**Nội dung**

```text
Trinh thách Kiên nhịn chữ "dạ" tới sáu giờ chiều. Cược: trà sữa một tuần. Kiên tự tin lắm, và né được thật: "Chắc chắn rồi ạ", "Em xin nhận ạ", gật đầu, giơ ngón cái. Tới trưa, Kiên đã nhận chín việc. Không một chữ "dạ".

Bạn nói chữ "dạ" bao nhiêu lần một ngày?

Phim hoạt hình hài công sở, lồng tiếng Việt.

#haicongso #congso #vanphong #hoathinh
```

### Bài nhá hàng · `shared.teaser`

- Dùng cho: `youtube.teaser`, `facebook.teaser`, `tiktok.teaser`

**Nội dung**

```text
Thử thách: cả ngày không nói chữ "dạ". 🤐
Kết quả buổi sáng: chín việc đã nhận, không chữ "dạ" nào.

Bạn trụ được tới mấy giờ?

#haicongso #congso
```

## YouTube

### Video · `youtube.video`

- Loại bài: short
- Media: ảnh bìa `thumbnails/thumb-9x16.png` · phụ đề `exports/EP021.srt`
- Dùng chung (`shared.video`): tiêu đề, nội dung, hashtag
- Giới hạn: Tiêu đề ≤ 100 ký tự (nên ≤ 60 để không bị cắt); mô tả ≤ 5000; > 15 hashtag thì YouTube bỏ qua toàn bộ.
- Hash nội dung: `b702811c1698bcb5`

**Tiêu đề**

```text
Một ngày không nói "dạ" 🤐 | Hài công sở
```

**Mô tả (bản dán)**

```text
Trinh thách Kiên nhịn chữ "dạ" tới sáu giờ chiều. Cược: trà sữa một tuần. Kiên tự tin lắm, và né được thật: "Chắc chắn rồi ạ", "Em xin nhận ạ", gật đầu, giơ ngón cái. Tới trưa, Kiên đã nhận chín việc. Không một chữ "dạ".

Bạn nói chữ "dạ" bao nhiêu lần một ngày?

Phim hoạt hình hài công sở, lồng tiếng Việt.

#haicongso #congso #vanphong #hoathinh #Shorts
```

### Bài nhá hàng (tùy chọn) · `youtube.teaser`

- Loại bài: community_text
- Media: ảnh `thumbnails/teaser-1x1.png`
- Ghi chú: Tùy chọn. Đăng tay trong YouTube Studio (mục Cộng đồng).
- Dùng chung (`shared.teaser`): nội dung, hashtag
- Giới hạn: Bài cộng đồng, đăng tay.
- Hash nội dung: `cbbb1c31b65af74e`

**Nội dung (bản dán)**

```text
Thử thách: cả ngày không nói chữ "dạ". 🤐
Kết quả buổi sáng: chín việc đã nhận, không chữ "dạ" nào.

Bạn trụ được tới mấy giờ?

#haicongso #congso
```

## Facebook Page

### Video · `facebook.video`

- Loại bài: reel
- Media: ảnh bìa `thumbnails/thumb-9x16.png` · phụ đề `exports/EP021.srt`
- Dùng chung (`shared.video`): nội dung, hashtag
- Giới hạn: Mô tả Reel: không có giới hạn ngắn; dòng đầu hiển thị khoảng 125 ký tự trước “Xem thêm”.
- Hash nội dung: `c647cdae46f497ce`

**Nội dung (bản dán)**

```text
Trinh thách Kiên nhịn chữ "dạ" tới sáu giờ chiều. Cược: trà sữa một tuần. Kiên tự tin lắm, và né được thật: "Chắc chắn rồi ạ", "Em xin nhận ạ", gật đầu, giơ ngón cái. Tới trưa, Kiên đã nhận chín việc. Không một chữ "dạ".

Bạn nói chữ "dạ" bao nhiêu lần một ngày?

Phim hoạt hình hài công sở, lồng tiếng Việt.

#haicongso #congso #vanphong #hoathinh
```

### Bài nhá hàng · `facebook.teaser`

- Loại bài: photo
- Media: ảnh `thumbnails/teaser-1x1.png`
- Dùng chung (`shared.teaser`): nội dung, hashtag
- Giới hạn: Bài ảnh trên Page.
- Hash nội dung: `10de025dc0df194a`

**Nội dung (bản dán)**

```text
Thử thách: cả ngày không nói chữ "dạ". 🤐
Kết quả buổi sáng: chín việc đã nhận, không chữ "dạ" nào.

Bạn trụ được tới mấy giờ?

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
- Hash nội dung: `88666fc226337e81`

**Nội dung (bản dán)**

```text
Trinh thách Kiên nhịn chữ "dạ" tới sáu giờ chiều. Cược: trà sữa một tuần. Kiên tự tin lắm, và né được thật: "Chắc chắn rồi ạ", "Em xin nhận ạ", gật đầu, giơ ngón cái. Tới trưa, Kiên đã nhận chín việc. Không một chữ "dạ".

Bạn nói chữ "dạ" bao nhiêu lần một ngày?

Phim hoạt hình hài công sở, lồng tiếng Việt.

#haicongso #congso #vanphong #hoathinh
```

### Bài nhá hàng · `tiktok.teaser`

- Loại bài: photo
- Media: ảnh `thumbnails/teaser-1x1.png`
- Dùng chung (`shared.teaser`): nội dung, hashtag
- Giới hạn: Bài ảnh TikTok, đăng tay.
- Hash nội dung: `10de025dc0df194a`

**Nội dung (bản dán)**

```text
Thử thách: cả ngày không nói chữ "dạ". 🤐
Kết quả buổi sáng: chín việc đã nhận, không chữ "dạ" nào.

Bạn trụ được tới mấy giờ?

#haicongso #congso
```
