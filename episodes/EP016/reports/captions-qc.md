# Phụ đề EP016: kiểm tra

File: `episodes/EP016/exports/EP016.srt` · hash `79beb05fcb8ff3ba`

Tạo bằng `npm run episode:captions -- EP016` từ `episodes/EP016/script/timeline.json` (khoảng lời đo trên âm thanh thật của từng câu). Chữ đúng nguyên văn câu đã tạo giọng; chỉ thêm ngắt dòng.

## Kiểm tra tự động

- 33 cue · 0 lỗi · 4 cảnh báo.
- Quy tắc: tối đa 2 dòng, 42 ký tự mỗi dòng. Hiển thị tối thiểu 0.8 s: chỉ kéo vào khoảng lặng sau câu, không chồng câu sau, cách câu sau ít nhất 2 khung. Tốc độ đọc tối đa 20 ký tự/giây.
- Đã kiểm:
  - chữ = timeline = kịch bản;
  - mốc nằm trong thời lượng video; không chồng cue; độ dài cue;
  - ngắt dòng; Unicode NFC; khoảng trắng và dấu câu;
  - tên Kiên/Trinh; xưng hô theo quan hệ;
  - tiếng nói trong âm thanh của video nằm trong cue, không có đoạn nói nào thiếu phụ đề.

- **CẢNH BÁO** (cue 1): Tốc độ đọc 22.5 ký tự/giây > 20.
- **CẢNH BÁO** (cue 13): Tốc độ đọc 22.0 ký tự/giây > 20.
- **CẢNH BÁO** (cue 18): Tốc độ đọc 20.5 ký tự/giây > 20.
- **CẢNH BÁO** (cue 22): Tốc độ đọc 20.4 ký tự/giây > 20.
- **GHI CHÚ**: Âm thanh lấy từ video (episodes/EP016/exports/EP016.mp4, 83.37 s). Cue cuối kết thúc 81.240 s; video dài 83.367 s.

## Xưng hô (để đối chiếu nhanh)

- 2. Sếp: "Kiên, Trinh, mẫu quảng cáo cho chị Hạnh giao các em nhé."
- 3. Kiên → Sếp: "Dạ, khách có dễ không sếp?"
- 4. Sếp: "Khách này khó đấy. Các em cẩn thận nhé."
- 14. Kiên → Trinh: "Bản bảy rồi em. Chị Hạnh vẫn nói chưa đúng ý."
- 19. Trinh → Kiên: "Anh để em gửi bản tiếp theo cho."
- 20. Kiên → Trinh: "Em sửa kịp hả? Mười giờ gặp chị Hạnh rồi đó."
- 21. Trinh → Kiên: "Kịp. Em sửa nhanh lắm."
- 25. Kiên → Trinh: "Dạ… chị thấy được là em mừng rồi ạ."
- 27. Kiên → Trinh: "Em sửa gì vậy? Anh nhìn mãi không ra."
- 28. Trinh → Kiên: "Em mở bản một, rồi đổi tên file thôi."
- 30. Trinh → Kiên: "Dạ. Khách nào cũng thích chữ final hết anh."
- 32. Trinh → Sếp: "Dạ, em chỉ đặt tên file cho đúng thôi ạ."
- 33. Sếp: "Thế tuần sau em dạy cả phòng cách đặt tên file nhé."

## Toàn bộ cue

| # | Thời gian | Hiển thị | Người nói | Chữ (ngắt dòng bằng /) |
|---|---|---|---|---|
| 1 | 00:00:00,250 → 00:00:02,030 | 1.78 s | Kiên (lời dẫn) | Công ty tôi vừa nhận một / khách hàng mới: chị Hạnh. |
| 2 | 00:00:02,250 → 00:00:05,370 | 3.12 s | Sếp | Kiên, Trinh, mẫu quảng cáo / cho chị Hạnh giao các em nhé. |
| 3 | 00:00:05,590 → 00:00:06,730 | 1.14 s | Kiên | Dạ, khách có dễ không sếp? |
| 4 | 00:00:06,950 → 00:00:09,290 | 2.34 s | Sếp | Khách này khó đấy. Các em cẩn thận nhé. |
| 5 | 00:00:09,510 → 00:00:11,990 | 2.48 s | Kiên (lời dẫn) | Lần cuối sếp nói câu đó, / chúng tôi sửa mười bốn bản. |
| 6 | 00:00:12,210 → 00:00:14,410 | 2.20 s | Chị Hạnh | Chị xem rồi. Ý tưởng tốt lắm em. |
| 7 | 00:00:14,630 → 00:00:16,310 | 1.68 s | Kiên | Dạ, vậy mình chốt bản này luôn hả chị? |
| 8 | 00:00:16,530 → 00:00:18,120 | 1.59 s | Chị Hạnh | Chị góp ý chút xíu thôi nha. |
| 9 | 00:00:18,340 → 00:00:21,450 | 3.11 s | Chị Hạnh | Logo em làm to hơn chút, / mà nhìn nhỏ lại giùm chị. |
| 10 | 00:00:21,670 → 00:00:22,930 | 1.26 s | Kiên | Dạ… to hơn, mà nhìn nhỏ lại ạ? |
| 11 | 00:00:23,150 → 00:00:25,270 | 2.12 s | Chị Hạnh | Màu thì nổi hơn, nhưng nhẹ nhàng thôi em. |
| 12 | 00:00:25,490 → 00:00:28,050 | 2.56 s | Chị Hạnh | Với lại chữ ít thôi, mà phải đủ ý hết nha. |
| 13 | 00:00:28,280 → 00:00:30,140 | 1.86 s | Kiên (lời dẫn) | Tôi ghi kín ba trang sổ. / Không trang nào hiểu được. |
| 14 | 00:00:32,350 → 00:00:34,360 | 2.01 s | Kiên | Bản bảy rồi em. / Chị Hạnh vẫn nói chưa đúng ý. |
| 15 | 00:00:34,580 → 00:00:36,190 | 1.61 s | Trinh | Chị ấy nói chưa đúng chỗ nào? |
| 16 | 00:00:36,410 → 00:00:37,830 | 1.42 s | Kiên | Chị nói nó còn thiếu… cái hồn. |
| 17 | 00:00:38,050 → 00:00:40,080 | 2.03 s | Trinh | Trong bảy bản, chị ấy thích bản nào nhất? |
| 18 | 00:00:40,300 → 00:00:42,010 | 1.71 s | Kiên | Không bản nào. / Nhưng bản một bị chê ít nhất. |
| 19 | 00:00:43,600 → 00:00:45,290 | 1.69 s | Trinh | Anh để em gửi bản tiếp theo cho. |
| 20 | 00:00:45,510 → 00:00:47,700 | 2.19 s | Kiên | Em sửa kịp hả? / Mười giờ gặp chị Hạnh rồi đó. |
| 21 | 00:00:47,920 → 00:00:49,270 | 1.35 s | Trinh | Kịp. Em sửa nhanh lắm. |
| 22 | 00:00:49,490 → 00:00:51,550 | 2.06 s | Kiên (lời dẫn) | Trinh sửa đúng hai phút. / Tôi không thấy Trinh vẽ gì. |
| 23 | 00:00:53,350 → 00:00:55,550 | 2.20 s | Chị Hạnh | Đây rồi. Đúng cái chị cần ngay từ đầu. |
| 24 | 00:00:55,770 → 00:00:58,490 | 2.72 s | Chị Hạnh | Logo vừa to vừa nhỏ. Màu vừa nổi vừa nhẹ. |
| 25 | 00:00:58,710 → 00:01:00,360 | 1.65 s | Kiên | Dạ… chị thấy được là em mừng rồi ạ. |
| 26 | 00:01:00,580 → 00:01:03,040 | 2.46 s | Chị Hạnh | Lần sau mấy em cứ làm vầy ngay từ đầu nha. |
| 27 | 00:01:03,260 → 00:01:04,980 | 1.72 s | Kiên | Em sửa gì vậy? Anh nhìn mãi không ra. |
| 28 | 00:01:05,200 → 00:01:07,470 | 2.27 s | Trinh | Em mở bản một, rồi đổi tên file thôi. |
| 29 | 00:01:09,290 → 00:01:10,720 | 1.43 s | Kiên | Bản một? Bản bị chê đầu tiên đó hả? |
| 30 | 00:01:10,940 → 00:01:13,360 | 2.42 s | Trinh | Dạ. Khách nào cũng thích / chữ final hết anh. |
| 31 | 00:01:13,580 → 00:01:15,650 | 2.07 s | Sếp | Trinh này, chị Hạnh vừa gọi điện khen đấy. |
| 32 | 00:01:15,870 → 00:01:18,240 | 2.37 s | Trinh | Dạ, em chỉ đặt tên file cho đúng thôi ạ. |
| 33 | 00:01:18,460 → 00:01:21,240 | 2.78 s | Sếp | Thế tuần sau em dạy cả phòng / cách đặt tên file nhé. |

\* Kéo dài hiển thị vào khoảng lặng sau câu cho đủ 0.8 s.

## Cần người xem và nghe (máy không kiểm được)

- [ ] Chính tả và dấu tiếng Việt từng câu. Máy chỉ so với kịch bản, không bắt được lỗi có sẵn trong kịch bản.
- [ ] Chữ khớp lời nghe được. TTS có thể đọc lệch hoặc nuốt chữ mà mốc thời gian vẫn đúng.
- [ ] Ngắt dòng đọc tự nhiên, không tách cụm từ.
- [ ] Mở `episodes/EP016/exports/EP016.mp4` bằng một trình phát (ví dụ VLC: Phụ đề → Thêm file phụ đề), nạp SRT, xem phụ đề hiện và ẩn đúng lúc.
- [ ] SRT không có nhãn người nói (video đã in phụ đề kèm nhãn). Quyết định có cần nhãn trong SRT không.
