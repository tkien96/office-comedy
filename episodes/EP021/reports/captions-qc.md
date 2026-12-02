# Phụ đề EP021: kiểm tra

File: `episodes/EP021/exports/EP021.srt` · hash `5461f496cc4277dd`

Tạo bằng `npm run episode:captions -- EP021` từ `episodes/EP021/script/timeline.json` (khoảng lời đo trên âm thanh thật của từng câu). Chữ đúng nguyên văn câu đã tạo giọng; chỉ thêm ngắt dòng.

## Kiểm tra tự động

- 36 cue · 0 lỗi · 9 cảnh báo.
- Quy tắc: tối đa 2 dòng, 42 ký tự mỗi dòng. Hiển thị tối thiểu 0.8 s: chỉ kéo vào khoảng lặng sau câu, không chồng câu sau, cách câu sau ít nhất 2 khung. Tốc độ đọc tối đa 20 ký tự/giây.
- Đã kiểm:
  - chữ = timeline = kịch bản;
  - mốc nằm trong thời lượng video; không chồng cue; độ dài cue;
  - ngắt dòng; Unicode NFC; khoảng trắng và dấu câu;
  - tên Kiên/Trinh; xưng hô theo quan hệ;
  - tiếng nói trong âm thanh của video nằm trong cue, không có đoạn nói nào thiếu phụ đề.

- **CẢNH BÁO** (cue 1): Tốc độ đọc 22.2 ký tự/giây > 20.
- **CẢNH BÁO** (cue 6): Hiển thị 0.79 s < 0.8 s (không kéo dài được vì sát câu sau).
- **GHI CHÚ** (cue 6): Lời dài 0.64 s; giữ chữ trên màn hình 0.79 s (kéo vào khoảng lặng sau câu, không chồng câu sau).
- **GHI CHÚ** (cue 8): Lời dài 0.63 s; giữ chữ trên màn hình 0.80 s (kéo vào khoảng lặng sau câu, không chồng câu sau).
- **CẢNH BÁO** (cue 11): Tốc độ đọc 20.0 ký tự/giây > 20.
- **CẢNH BÁO** (cue 13): Hiển thị 0.74 s < 0.8 s (không kéo dài được vì sát câu sau).
- **GHI CHÚ** (cue 13): Lời dài 0.59 s; giữ chữ trên màn hình 0.74 s (kéo vào khoảng lặng sau câu, không chồng câu sau).
- **CẢNH BÁO** (cue 16): Tốc độ đọc 20.6 ký tự/giây > 20.
- **CẢNH BÁO** (cue 20): Tốc độ đọc 20.8 ký tự/giây > 20.
- **CẢNH BÁO** (cue 27): Tốc độ đọc 20.9 ký tự/giây > 20.
- **GHI CHÚ** (cue 29): Lời dài 0.78 s; giữ chữ trên màn hình 0.80 s (kéo vào khoảng lặng sau câu, không chồng câu sau).
- **GHI CHÚ** (cue 33): Lời dài 0.40 s; giữ chữ trên màn hình 0.80 s (kéo vào khoảng lặng sau câu, không chồng câu sau).
- **GHI CHÚ** (cue 35): Lời dài 0.75 s; giữ chữ trên màn hình 0.80 s (kéo vào khoảng lặng sau câu, không chồng câu sau).
- **CẢNH BÁO** (cue 35): Tốc độ đọc 25.0 ký tự/giây > 20.
- **CẢNH BÁO** (cue 36): Tốc độ đọc 24.3 ký tự/giây > 20.
- **GHI CHÚ**: Âm thanh lấy từ video (episodes/EP021/exports/EP021.mp4, 85.73 s). Cue cuối kết thúc 84.210 s; video dài 85.733 s.

## Xưng hô (để đối chiếu nhanh)

- 2. Trinh → Kiên: "Anh Kiên, ngày nào anh cũng nói dạ cả trăm lần."
- 3. Kiên → Trinh: "Đâu có. Anh nói vừa phải thôi mà."
- 4. Trinh → Kiên: "Vậy hôm nay anh nhịn chữ đó tới sáu giờ được không?"
- 5. Trinh → Kiên: "Nhịn được, em bao trà sữa một tuần."
- 7. Trinh → Kiên: "Thì anh bao em. Một tuần."
- 10. Sếp: "Kiên này, em làm giúp anh bảng số liệu quý nhé."
- 11. Kiên → Sếp: "Chắc chắn rồi ạ, sếp."
- 13. Kiên → Sếp: "Em xin nhận ạ."
- 14. Sếp: "À, sửa giúp anh slide chiều nay nữa."
- 15. Kiên → Sếp: "Vâng ạ… à, ô kê sếp."
- 17. Sếp: "Dự án mới cần người phụ trách. Em làm được không?"
- 19. Sếp: "Tốt. Anh thích thái độ này đấy."
- 23. Kiên → Trinh: "Chị… để em… xem lịch đã nha chị."
- 26. Trinh → Kiên: "Còn năm phút nữa thôi. Anh chắc chưa đó?"
- 27. Kiên → Trinh: "Chắc. Hôm nay anh luyện thành công rồi."
- 28. Trinh → Kiên: "Vậy trân châu đen hay trắng, anh chọn trước đi."
- 31. Sếp: "Hôm nay các em vất vả rồi."
- 32. Sếp: "Kiên, em có muốn về sớm không?"
- 33. Kiên → Sếp: "Dạ có!"
- 34. Trinh → Kiên: "Một tuần trà sữa nha anh. Size lớn, trân châu đen."

## Toàn bộ cue

| # | Thời gian | Hiển thị | Người nói | Chữ (ngắt dòng bằng /) |
|---|---|---|---|---|
| 1 | 00:00:00,250 → 00:00:01,600 | 1.35 s | Kiên (lời dẫn) | Sáng thứ Hai, tôi nhận một lời thách. |
| 2 | 00:00:01,820 → 00:00:04,600 | 2.78 s | Trinh | Anh Kiên, ngày nào anh / cũng nói dạ cả trăm lần. |
| 3 | 00:00:04,820 → 00:00:06,200 | 1.38 s | Kiên | Đâu có. Anh nói vừa phải thôi mà. |
| 4 | 00:00:06,420 → 00:00:09,220 | 2.80 s | Trinh | Vậy hôm nay anh nhịn chữ / đó tới sáu giờ được không? |
| 5 | 00:00:09,440 → 00:00:11,680 | 2.24 s | Trinh | Nhịn được, em bao trà sữa một tuần. |
| 6 | 00:00:11,900 → 00:00:12,693 | 0.79 s * | Kiên | Còn thua thì sao? |
| 7 | 00:00:12,760 → 00:00:14,380 | 1.62 s | Trinh | Thì anh bao em. Một tuần. |
| 8 | 00:00:14,600 → 00:00:15,400 | 0.80 s * | Kiên | Được. Chơi luôn. |
| 9 | 00:00:17,030 → 00:00:19,120 | 2.09 s | Kiên (lời dẫn) | Tôi tự tin lắm. / Tôi đâu có cả nể tới mức đó. |
| 10 | 00:00:20,640 → 00:00:23,040 | 2.40 s | Sếp | Kiên này, em làm giúp anh / bảng số liệu quý nhé. |
| 11 | 00:00:23,260 → 00:00:24,110 | 0.85 s | Kiên | Chắc chắn rồi ạ, sếp. |
| 12 | 00:00:24,330 → 00:00:26,320 | 1.99 s | Sếp | Gửi luôn biên bản cuộc họp thứ Sáu nhé. |
| 13 | 00:00:26,540 → 00:00:27,283 | 0.74 s * | Kiên | Em xin nhận ạ. |
| 14 | 00:00:27,350 → 00:00:29,410 | 2.06 s | Sếp | À, sửa giúp anh slide chiều nay nữa. |
| 15 | 00:00:29,630 → 00:00:30,560 | 0.93 s | Kiên | Vâng ạ… à, ô kê sếp. |
| 16 | 00:00:30,780 → 00:00:32,870 | 2.09 s | Kiên (lời dẫn) | Tôi không nói dạ. / Nhưng tôi cũng chưa biết nói không. |
| 17 | 00:00:34,200 → 00:00:36,860 | 2.66 s | Sếp | Dự án mới cần người phụ trách. / Em làm được không? |
| 18 | 00:00:38,400 → 00:00:40,180 | 1.78 s | Sếp | Thế còn phần báo cáo cho khách hàng? |
| 19 | 00:00:41,760 → 00:00:43,340 | 1.58 s | Sếp | Tốt. Anh thích thái độ này đấy. |
| 20 | 00:00:43,560 → 00:00:45,390 | 1.83 s | Kiên (lời dẫn) | Tới trưa, tôi nhận chín việc. / Không một chữ dạ. |
| 21 | 00:00:46,970 → 00:00:48,890 | 1.92 s | Chị Hạnh | Ủa Kiên, gặp em đúng lúc quá. |
| 22 | 00:00:49,110 → 00:00:52,290 | 3.18 s | Chị Hạnh | Em sửa giúp chị bản thứ tám nha? / Chị đổi ý chút xíu. |
| 23 | 00:00:54,090 → 00:00:55,720 | 1.63 s | Kiên | Chị… để em… xem lịch đã nha chị. |
| 24 | 00:00:55,940 → 00:00:58,620 | 2.68 s | Chị Hạnh | Vậy là được rồi ha. / Chị cảm ơn em nhiều nha. |
| 25 | 00:00:58,860 → 00:01:01,070 | 2.21 s | Kiên (lời dẫn) | Hóa ra tôi không nói dạ, / người ta vẫn nghe ra chữ dạ. |
| 26 | 00:01:02,450 → 00:01:04,780 | 2.33 s | Trinh | Còn năm phút nữa thôi. Anh chắc chưa đó? |
| 27 | 00:01:05,000 → 00:01:06,530 | 1.53 s | Kiên | Chắc. Hôm nay anh luyện thành công rồi. |
| 28 | 00:01:06,750 → 00:01:09,330 | 2.58 s | Trinh | Vậy trân châu đen hay trắng, / anh chọn trước đi. |
| 29 | 00:01:09,550 → 00:01:10,350 | 0.80 s * | Kiên | Đen. Size lớn. |
| 30 | 00:01:10,550 → 00:01:11,800 | 1.25 s | Kiên (lời dẫn) | Năm phút. Tôi gần như đã thắng. |
| 31 | 00:01:13,170 → 00:01:14,490 | 1.32 s | Sếp | Hôm nay các em vất vả rồi. |
| 32 | 00:01:14,710 → 00:01:16,590 | 1.88 s | Sếp | Kiên, em có muốn về sớm không? |
| 33 | 00:01:16,810 → 00:01:17,610 | 0.80 s * | Kiên | Dạ có! |
| 34 | 00:01:19,000 → 00:01:21,990 | 2.99 s | Trinh | Một tuần trà sữa nha anh. / Size lớn, trân châu đen. |
| 35 | 00:01:22,210 → 00:01:23,010 | 0.80 s * | Kiên (lời dẫn) | Tôi nhịn được chín việc. |
| 36 | 00:01:23,180 → 00:01:24,210 | 1.03 s | Kiên (lời dẫn) | Không nhịn được một lần về sớm. |

\* Kéo dài hiển thị vào khoảng lặng sau câu cho đủ 0.8 s.

## Cần người xem và nghe (máy không kiểm được)

- [ ] Chính tả và dấu tiếng Việt từng câu. Máy chỉ so với kịch bản, không bắt được lỗi có sẵn trong kịch bản.
- [ ] Chữ khớp lời nghe được. TTS có thể đọc lệch hoặc nuốt chữ mà mốc thời gian vẫn đúng.
- [ ] Ngắt dòng đọc tự nhiên, không tách cụm từ.
- [ ] Mở `episodes/EP021/exports/EP021.mp4` bằng một trình phát (ví dụ VLC: Phụ đề → Thêm file phụ đề), nạp SRT, xem phụ đề hiện và ẩn đúng lúc.
- [ ] SRT không có nhãn người nói (video đã in phụ đề kèm nhãn). Quyết định có cần nhãn trong SRT không.
