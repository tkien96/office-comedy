# Phụ đề EP023: kiểm tra

File: `episodes/EP023/exports/EP023.srt` · hash `de96f799607ffd35`

Tạo bằng `npm run episode:captions -- EP023` từ `episodes/EP023/script/timeline.json` (khoảng lời đo trên âm thanh thật của từng câu). Chữ đúng nguyên văn câu đã tạo giọng; chỉ thêm ngắt dòng.

## Kiểm tra tự động

- 31 cue · 0 lỗi · 4 cảnh báo.
- Quy tắc: tối đa 2 dòng, 42 ký tự mỗi dòng. Hiển thị tối thiểu 0.8 s: chỉ kéo vào khoảng lặng sau câu, không chồng câu sau, cách câu sau ít nhất 2 khung. Tốc độ đọc tối đa 20 ký tự/giây.
- Đã kiểm:
  - chữ = timeline = kịch bản;
  - mốc nằm trong thời lượng video; không chồng cue; độ dài cue;
  - ngắt dòng; Unicode NFC; khoảng trắng và dấu câu;
  - tên Kiên/Trinh; xưng hô theo quan hệ;
  - tiếng nói trong âm thanh của video nằm trong cue, không có đoạn nói nào thiếu phụ đề.

- **CẢNH BÁO** (cue 1): Tốc độ đọc 21.8 ký tự/giây > 20.
- **CẢNH BÁO** (cue 2): Hiển thị 0.56 s < 0.8 s (không kéo dài được vì sát câu sau).
- **GHI CHÚ** (cue 2): Lời dài 0.41 s; giữ chữ trên màn hình 0.56 s (kéo vào khoảng lặng sau câu, không chồng câu sau).
- **CẢNH BÁO** (cue 16): Tốc độ đọc 21.1 ký tự/giây > 20.
- **CẢNH BÁO** (cue 24): Hiển thị 0.77 s < 0.8 s (không kéo dài được vì sát câu sau).
- **GHI CHÚ** (cue 24): Lời dài 0.62 s; giữ chữ trên màn hình 0.77 s (kéo vào khoảng lặng sau câu, không chồng câu sau).
- **GHI CHÚ**: Âm thanh lấy từ video (episodes/EP023/exports/EP023.mp4, 69.86 s). Cue cuối kết thúc 68.320 s; video dài 69.867 s.

## Xưng hô (để đối chiếu nhanh)

- 3. Kiên → Trinh: "Trinh ơi, em có thấy bút của anh đâu không?"
- 4. Trinh → Kiên: "Bút nào anh? Bút bi xanh hả?"
- 7. Kiên → Trinh: "Em nói thiệt đi. Em có mượn bút của anh không?"
- 8. Trinh → Kiên: "Em chỉ mượn bút đỏ thôi."
- 9. Trinh → Kiên: "Bút đỏ để chấm lỗi báo cáo của anh."
- 10. Kiên → Trinh: "Báo cáo của anh có nhiều lỗi vậy sao?"
- 11. Trinh → Kiên: "Hết một cây rồi đó anh."
- 13. Trinh → Kiên: "Anh mua tới năm chục cây luôn hả?"
- 15. Trinh → Kiên: "Anh định rình vậy cả ngày hả?"
- 18. Sếp: "Các em xem số liệu quý này nhé."
- 19. Kiên → Sếp: "Dạ… sếp ơi, mấy cây bút đó…"
- 20. Sếp: "À, bút này viết trơn lắm. Em dùng thử không?"
- 21. Kiên → Sếp: "Dạ… em dùng rồi ạ."
- 22. Kiên → Sếp: "Sếp lấy bút này ở đâu vậy ạ?"
- 23. Sếp: "Ở cái ống bút đầu dãy bàn. Anh tưởng bút chung của phòng."
- 24. Kiên → Sếp: "Bốn mươi bảy cây…"
- 25. Sếp: "Bút tốt thì anh để dành. Hết lại khó mua."
- 27. Kiên → Sếp: "Dạ… KIÊN là em đó sếp."
- 28. Sếp: "Ơ, anh tưởng KIÊN là tên hãng bút."
- 29. Sếp: "Viết trơn lắm. Anh tìm mua mãi không thấy bán."
- 30. Sếp: "Thế em mua giúp anh một hộp nhé."

## Toàn bộ cue

| # | Thời gian | Hiển thị | Người nói | Chữ (ngắt dòng bằng /) |
|---|---|---|---|---|
| 1 | 00:00:00,250 → 00:00:01,810 | 1.56 s | Kiên (lời dẫn) | Đầu tháng tôi mua một / hộp mười hai cây bút. |
| 2 | 00:00:03,660 → 00:00:04,223 | 0.56 s * | Kiên (lời dẫn) | Giờ còn một. |
| 3 | 00:00:04,290 → 00:00:06,040 | 1.75 s | Kiên | Trinh ơi, / em có thấy bút của anh đâu không? |
| 4 | 00:00:06,260 → 00:00:07,920 | 1.66 s | Trinh | Bút nào anh? Bút bi xanh hả? |
| 5 | 00:00:08,140 → 00:00:09,290 | 1.15 s | Kiên | Mười một cây bút bi xanh. |
| 6 | 00:00:09,510 → 00:00:11,760 | 2.25 s | Trinh | Trời, vậy là mất gần hết hộp rồi còn gì. |
| 7 | 00:00:11,980 → 00:00:13,940 | 1.96 s | Kiên | Em nói thiệt đi. / Em có mượn bút của anh không? |
| 8 | 00:00:14,160 → 00:00:15,520 | 1.36 s | Trinh | Em chỉ mượn bút đỏ thôi. |
| 9 | 00:00:15,740 → 00:00:17,890 | 2.15 s | Trinh | Bút đỏ để chấm lỗi báo cáo của anh. |
| 10 | 00:00:18,120 → 00:00:19,760 | 1.64 s | Kiên | Báo cáo của anh có nhiều lỗi vậy sao? |
| 11 | 00:00:19,980 → 00:00:21,220 | 1.24 s | Trinh | Hết một cây rồi đó anh. |
| 12 | 00:00:21,440 → 00:00:23,690 | 2.25 s | Kiên (lời dẫn) | Tôi chưa tìm ra bút xanh. / Nhưng biết thêm một tin buồn. |
| 13 | 00:00:25,670 → 00:00:27,500 | 1.83 s | Trinh | Anh mua tới năm chục cây luôn hả? |
| 14 | 00:00:27,750 → 00:00:29,550 | 1.80 s | Kiên | Mua sỉ cho rẻ. Giờ ai lấy là biết ngay. |
| 15 | 00:00:31,350 → 00:00:32,890 | 1.54 s | Trinh | Anh định rình vậy cả ngày hả? |
| 16 | 00:00:33,110 → 00:00:34,440 | 1.33 s | Kiên | Cả tuần. Tới khi bắt được thủ phạm. |
| 17 | 00:00:34,660 → 00:00:36,910 | 2.25 s | Kiên (lời dẫn) | Tôi rình cả tuần. Bút vẫn mất, / toàn lúc tôi đi họp. |
| 18 | 00:00:38,830 → 00:00:40,440 | 1.61 s | Sếp | Các em xem số liệu quý này nhé. |
| 19 | 00:00:40,660 → 00:00:41,940 | 1.28 s | Kiên | Dạ… sếp ơi, mấy cây bút đó… |
| 20 | 00:00:42,160 → 00:00:44,820 | 2.66 s | Sếp | À, bút này viết trơn lắm. / Em dùng thử không? |
| 21 | 00:00:45,040 → 00:00:46,020 | 0.98 s | Kiên | Dạ… em dùng rồi ạ. |
| 22 | 00:00:46,270 → 00:00:47,390 | 1.12 s | Kiên | Sếp lấy bút này ở đâu vậy ạ? |
| 23 | 00:00:47,610 → 00:00:50,620 | 3.01 s | Sếp | Ở cái ống bút đầu dãy bàn. / Anh tưởng bút chung của phòng. |
| 24 | 00:00:52,610 → 00:00:53,383 | 0.77 s * | Kiên | Bốn mươi bảy cây… |
| 25 | 00:00:53,450 → 00:00:55,780 | 2.33 s | Sếp | Bút tốt thì anh để dành. Hết lại khó mua. |
| 26 | 00:00:56,000 → 00:00:58,180 | 2.18 s | Sếp | Mà Kiên này, KIÊN là hãng bút nào thế? |
| 27 | 00:00:58,400 → 00:00:59,470 | 1.07 s | Kiên | Dạ… KIÊN là em đó sếp. |
| 28 | 00:00:59,710 → 00:01:01,690 | 1.98 s | Sếp | Ơ, anh tưởng KIÊN là tên hãng bút. |
| 29 | 00:01:01,910 → 00:01:04,380 | 2.47 s | Sếp | Viết trơn lắm. / Anh tìm mua mãi không thấy bán. |
| 30 | 00:01:04,600 → 00:01:06,050 | 1.45 s | Sếp | Thế em mua giúp anh một hộp nhé. |
| 31 | 00:01:06,270 → 00:01:08,320 | 2.05 s | Kiên (lời dẫn) | Từ hôm đó, tôi có thêm một việc: / nhập bút cho sếp. |

\* Kéo dài hiển thị vào khoảng lặng sau câu cho đủ 0.8 s.

## Cần người xem và nghe (máy không kiểm được)

- [ ] Chính tả và dấu tiếng Việt từng câu. Máy chỉ so với kịch bản, không bắt được lỗi có sẵn trong kịch bản.
- [ ] Chữ khớp lời nghe được. TTS có thể đọc lệch hoặc nuốt chữ mà mốc thời gian vẫn đúng.
- [ ] Ngắt dòng đọc tự nhiên, không tách cụm từ.
- [ ] Mở `episodes/EP023/exports/EP023.mp4` bằng một trình phát (ví dụ VLC: Phụ đề → Thêm file phụ đề), nạp SRT, xem phụ đề hiện và ẩn đúng lúc.
- [ ] SRT không có nhãn người nói (video đã in phụ đề kèm nhãn). Quyết định có cần nhãn trong SRT không.
