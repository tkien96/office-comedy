# Phụ đề EP012: kiểm tra

File: `episodes/EP012/exports/EP012.srt` · hash `1fa66998ddbe153a`

Tạo bằng `npm run episode:captions -- EP012` từ `episodes/EP012/script/timeline.json` (khoảng lời đo trên âm thanh thật của từng câu). Chữ đúng nguyên văn câu đã tạo giọng; chỉ thêm ngắt dòng.

## Kiểm tra tự động

- 32 cue · 0 lỗi · 9 cảnh báo.
- Quy tắc: tối đa 2 dòng, 42 ký tự mỗi dòng. Hiển thị tối thiểu 0.8 s: chỉ kéo vào khoảng lặng sau câu, không chồng câu sau, cách câu sau ít nhất 2 khung. Tốc độ đọc tối đa 20 ký tự/giây.
- Đã kiểm:
  - chữ = timeline = kịch bản;
  - mốc nằm trong thời lượng video; không chồng cue; độ dài cue;
  - ngắt dòng; Unicode NFC; khoảng trắng và dấu câu;
  - tên Kiên/Trinh; xưng hô theo quan hệ;
  - tiếng nói trong âm thanh của video nằm trong cue, không có đoạn nói nào thiếu phụ đề.

- **CẢNH BÁO** (cue 2): Tốc độ đọc 21.8 ký tự/giây > 20.
- **CẢNH BÁO** (cue 3): Hiển thị 0.53 s < 0.8 s (không kéo dài được vì sát câu sau).
- **GHI CHÚ** (cue 3): Lời dài 0.38 s; giữ chữ trên màn hình 0.53 s (kéo vào khoảng lặng sau câu, không chồng câu sau).
- **CẢNH BÁO** (cue 7): Tốc độ đọc 20.1 ký tự/giây > 20.
- **CẢNH BÁO** (cue 8): Tốc độ đọc 20.1 ký tự/giây > 20.
- **CẢNH BÁO** (cue 9): Hiển thị 0.46 s < 0.8 s (không kéo dài được vì sát câu sau).
- **GHI CHÚ** (cue 9): Lời dài 0.31 s; giữ chữ trên màn hình 0.46 s (kéo vào khoảng lặng sau câu, không chồng câu sau).
- **GHI CHÚ** (cue 13): Lời dài 0.66 s; giữ chữ trên màn hình 0.80 s (kéo vào khoảng lặng sau câu, không chồng câu sau).
- **CẢNH BÁO** (cue 20): Tốc độ đọc 20.5 ký tự/giây > 20.
- **CẢNH BÁO** (cue 21): Tốc độ đọc 22.8 ký tự/giây > 20.
- **CẢNH BÁO** (cue 31): Tốc độ đọc 20.1 ký tự/giây > 20.
- **CẢNH BÁO** (cue 32): Tốc độ đọc 20.4 ký tự/giây > 20.
- **GHI CHÚ** (cue 18): Nhắc "sếp" khi nói với đồng nghiệp: "Kẹt thang máy với sếp? Mười phút rồi đó."
- **GHI CHÚ**: Âm thanh lấy từ video (episodes/EP012/exports/EP012.mp4, 64.93 s). Cue cuối kết thúc 63.600 s; video dài 64.933 s.

## Xưng hô (để đối chiếu nhanh)

- 3. Sếp: "Chào em."
- 4. Kiên → Sếp: "Dạ chào sếp! Hôm nay… trời đẹp quá ạ."
- 6. Kiên → Sếp: "Dạ… mưa cũng đẹp ạ."
- 8. Kiên → Sếp: "Cà phê dưới sảnh lại tăng giá rồi ạ."
- 10. Sếp: "Hôm nay em đi muộn à?"
- 11. Kiên → Sếp: "Dạ không ạ. Em đi sớm, chỉ là đến muộn thôi ạ."
- 12. Kiên → Sếp: "Kẹt rồi sếp ơi!"
- 14. Kiên → Sếp: "Dạ. Nhân tiện… em báo cáo nhanh luôn ạ."
- 15. Kiên → Sếp: "Báo cáo tháng em trễ hai ngày, em đang làm ạ."
- 16. Kiên → Sếp: "Còn dự án mới, em có một ý tưởng thế này ạ…"
- 17. Sếp: "Ừ. Em nói tiếp đi."
- 19. Trinh → Kiên: "Chắc anh ấy báo cáo xong cả năm luôn rồi."
- 22. Kiên → Sếp: "Con mèo nhà em cũng hay trễ giờ ăn sáng ạ."
- 23. Kiên → Sếp: "Mẹ em còn hỏi bao giờ em được tăng lương ạ."
- 24. Sếp: "Ừ. Câu cuối anh ghi riêng."
- 25. Kiên → Sếp: "Sếp ơi, có nên bấm chuông cứu hộ không ạ?"
- 28. Kiên → Sếp: "Dạ?! Vậy sao sếp không bấm sớm ạ?"
- 29. Sếp: "Vì báo cáo của em hay hơn mọi cuộc họp."
- 30. Sếp: "Từ mai, sáng nào em cũng đi thang máy với anh nhé."

## Toàn bộ cue

| # | Thời gian | Hiển thị | Người nói | Chữ (ngắt dòng bằng /) |
|---|---|---|---|---|
| 1 | 00:00:00,250 → 00:00:01,900 | 1.65 s | Kiên (lời dẫn) | Tám giờ năm mươi chín. Họp lúc chín giờ. |
| 2 | 00:00:03,610 → 00:00:05,310 | 1.70 s | Kiên (lời dẫn) | Người cuối cùng tôi muốn / gặp lúc đang đi muộn. |
| 3 | 00:00:05,530 → 00:00:06,063 | 0.53 s * | Sếp | Chào em. |
| 4 | 00:00:06,130 → 00:00:07,840 | 1.71 s | Kiên | Dạ chào sếp! Hôm nay… trời đẹp quá ạ. |
| 5 | 00:00:08,070 → 00:00:08,980 | 0.91 s | Sếp | Mưa từ sáng đấy. |
| 6 | 00:00:09,200 → 00:00:10,060 | 0.86 s | Kiên | Dạ… mưa cũng đẹp ạ. |
| 7 | 00:00:10,280 → 00:00:11,970 | 1.69 s | Kiên (lời dẫn) | Năm giây im lặng. / Dài như một cuộc họp quý. |
| 8 | 00:00:12,200 → 00:00:13,590 | 1.39 s | Kiên | Cà phê dưới sảnh lại tăng giá rồi ạ. |
| 9 | 00:00:13,810 → 00:00:14,273 | 0.46 s * | Sếp | Thế à. |
| 10 | 00:00:14,340 → 00:00:15,720 | 1.38 s | Sếp | Hôm nay em đi muộn à? |
| 11 | 00:00:15,940 → 00:00:18,080 | 2.14 s | Kiên | Dạ không ạ. Em đi sớm, / chỉ là đến muộn thôi ạ. |
| 12 | 00:00:19,860 → 00:00:20,690 | 0.83 s | Kiên | Kẹt rồi sếp ơi! |
| 13 | 00:00:20,910 → 00:00:21,710 | 0.80 s * | Sếp | Bình tĩnh nào. |
| 14 | 00:00:21,790 → 00:00:23,440 | 1.65 s | Kiên | Dạ. Nhân tiện… em báo cáo nhanh luôn ạ. |
| 15 | 00:00:23,670 → 00:00:25,580 | 1.91 s | Kiên | Báo cáo tháng em trễ hai ngày, / em đang làm ạ. |
| 16 | 00:00:25,800 → 00:00:27,480 | 1.68 s | Kiên | Còn dự án mới, / em có một ý tưởng thế này ạ… |
| 17 | 00:00:27,700 → 00:00:28,810 | 1.11 s | Sếp | Ừ. Em nói tiếp đi. |
| 18 | 00:00:30,800 → 00:00:33,140 | 2.34 s | Trinh | Kẹt thang máy với sếp? Mười phút rồi đó. |
| 19 | 00:00:33,340 → 00:00:35,430 | 2.09 s | Trinh | Chắc anh ấy báo cáo xong cả năm luôn rồi. |
| 20 | 00:00:35,650 → 00:00:37,360 | 1.71 s | Kiên (lời dẫn) | Mười phút sau, / tôi đã báo cáo xong mọi việc. |
| 21 | 00:00:37,590 → 00:00:38,600 | 1.01 s | Kiên (lời dẫn) | Rồi chuyển sang chuyện nhà. |
| 22 | 00:00:38,820 → 00:00:40,600 | 1.78 s | Kiên | Con mèo nhà em cũng hay trễ giờ ăn sáng ạ. |
| 23 | 00:00:40,800 → 00:00:42,550 | 1.75 s | Kiên | Mẹ em còn hỏi bao giờ / em được tăng lương ạ. |
| 24 | 00:00:42,770 → 00:00:44,260 | 1.49 s | Sếp | Ừ. Câu cuối anh ghi riêng. |
| 25 | 00:00:44,480 → 00:00:46,440 | 1.96 s | Kiên | Sếp ơi, có nên bấm chuông cứu hộ không ạ? |
| 26 | 00:00:48,220 → 00:00:50,470 | 2.25 s | Sếp | Thang không kẹt. Chỉ là chưa ai bấm tầng. |
| 27 | 00:00:50,680 → 00:00:52,780 | 2.10 s | Sếp | Đèn tối là chế độ tiết kiệm điện thôi. |
| 28 | 00:00:53,000 → 00:00:54,850 | 1.85 s | Kiên | Dạ?! Vậy sao sếp không bấm sớm ạ? |
| 29 | 00:00:55,070 → 00:00:57,230 | 2.16 s | Sếp | Vì báo cáo của em hay hơn mọi cuộc họp. |
| 30 | 00:00:57,430 → 00:01:00,090 | 2.66 s | Sếp | Từ mai, sáng nào em cũng / đi thang máy với anh nhé. |
| 31 | 00:01:00,310 → 00:01:01,900 | 1.59 s | Kiên (lời dẫn) | Từ hôm đó, tôi không bao giờ đi muộn nữa. |
| 32 | 00:01:02,130 → 00:01:03,600 | 1.47 s | Kiên (lời dẫn) | Vì tôi đi thang bộ, lên tầng mười hai. |

\* Kéo dài hiển thị vào khoảng lặng sau câu cho đủ 0.8 s.

## Cần người xem và nghe (máy không kiểm được)

- [ ] Chính tả và dấu tiếng Việt từng câu. Máy chỉ so với kịch bản, không bắt được lỗi có sẵn trong kịch bản.
- [ ] Chữ khớp lời nghe được. TTS có thể đọc lệch hoặc nuốt chữ mà mốc thời gian vẫn đúng.
- [ ] Ngắt dòng đọc tự nhiên, không tách cụm từ.
- [ ] Mở `episodes/EP012/exports/EP012.mp4` bằng một trình phát (ví dụ VLC: Phụ đề → Thêm file phụ đề), nạp SRT, xem phụ đề hiện và ẩn đúng lúc.
- [ ] SRT không có nhãn người nói (video đã in phụ đề kèm nhãn). Quyết định có cần nhãn trong SRT không.
