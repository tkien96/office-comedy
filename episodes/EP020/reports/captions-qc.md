# Phụ đề EP020: kiểm tra

File: `episodes/EP020/exports/EP020.srt` · hash `99873dd8a0be40cd`

Tạo bằng `npm run episode:captions -- EP020` từ `episodes/EP020/script/timeline.json` (khoảng lời đo trên âm thanh thật của từng câu). Chữ đúng nguyên văn câu đã tạo giọng; chỉ thêm ngắt dòng.

## Kiểm tra tự động

- 31 cue · 0 lỗi · 7 cảnh báo.
- Quy tắc: tối đa 2 dòng, 42 ký tự mỗi dòng. Hiển thị tối thiểu 0.8 s: chỉ kéo vào khoảng lặng sau câu, không chồng câu sau, cách câu sau ít nhất 2 khung. Tốc độ đọc tối đa 20 ký tự/giây.
- Đã kiểm:
  - chữ = timeline = kịch bản;
  - mốc nằm trong thời lượng video; không chồng cue; độ dài cue;
  - ngắt dòng; Unicode NFC; khoảng trắng và dấu câu;
  - tên Kiên/Trinh; xưng hô theo quan hệ;
  - tiếng nói trong âm thanh của video nằm trong cue, không có đoạn nói nào thiếu phụ đề.

- **CẢNH BÁO** (cue 1): Tốc độ đọc 21.1 ký tự/giây > 20.
- **CẢNH BÁO** (cue 3): Hiển thị 0.71 s < 0.8 s (không kéo dài được vì sát câu sau).
- **GHI CHÚ** (cue 3): Lời dài 0.56 s; giữ chữ trên màn hình 0.71 s (kéo vào khoảng lặng sau câu, không chồng câu sau).
- **CẢNH BÁO** (cue 4): Hiển thị 0.75 s < 0.8 s (không kéo dài được vì sát câu sau).
- **GHI CHÚ** (cue 4): Lời dài 0.60 s; giữ chữ trên màn hình 0.75 s (kéo vào khoảng lặng sau câu, không chồng câu sau).
- **CẢNH BÁO** (cue 5): Tốc độ đọc 20.5 ký tự/giây > 20.
- **CẢNH BÁO** (cue 7): Tốc độ đọc 22.9 ký tự/giây > 20.
- **GHI CHÚ** (cue 9): Lời dài 0.77 s; giữ chữ trên màn hình 0.80 s (kéo vào khoảng lặng sau câu, không chồng câu sau).
- **CẢNH BÁO** (cue 30): Tốc độ đọc 21.3 ký tự/giây > 20.
- **CẢNH BÁO** (cue 31): Tốc độ đọc 24.0 ký tự/giây > 20.
- **GHI CHÚ**: Âm thanh lấy từ video (episodes/EP020/exports/EP020.mp4, 69.33 s). Cue cuối kết thúc 67.800 s; video dài 69.333 s.

## Xưng hô (để đối chiếu nhanh)

- 2. Trinh → Kiên: "Anh ơi, cả phòng chỉ còn đúng một ổ cắm thôi đó."
- 3. Kiên → Trinh: "Ở đâu vậy em?"
- 4. Trinh → Kiên: "Dưới bàn anh."
- 6. Trinh → Kiên: "Anh Kiên, bánh nè. Cho em cắm sạc chút nha."
- 7. Kiên → Trinh: "Máy em còn bao nhiêu phần trăm?"
- 8. Trinh → Kiên: "Ba phần trăm. Em đang cầu nguyện."
- 9. Kiên → Trinh: "Để anh xem lịch đã."
- 11. Trinh → Kiên: "Sao lịch này anh có tới ba lượt vậy?"
- 12. Kiên → Trinh: "Chủ ổ cắm được ưu tiên. Quy định đó em."
- 13. Trinh → Kiên: "Anh lập lịch giỏi vậy sao báo cáo tháng trễ hai ngày?"
- 14. Kiên → Trinh: "Báo cáo đâu có ai mang bánh tới cho anh."
- 15. Trinh → Kiên: "Vậy muốn thêm lượt thì đổi bằng gì anh?"
- 17. Sếp: "Ơ… máy anh hết pin rồi."
- 19. Kiên → Sếp: "Dạ… dưới bàn em ạ."
- 20. Sếp: "Thế em xếp lịch cho anh nhé."
- 21. Kiên → Sếp: "Sếp ơi, sếp cứ cắm trước đi ạ."
- 22. Sếp: "Không được. Lịch là lịch. Anh đợi đến lượt."
- 24. Kiên → Sếp: "Dạ… còn ba phút nữa là đến lượt sếp ạ."
- 26. Kiên → Sếp: "Dạ, em cảm ơn sếp ạ."
- 27. Sếp: "Từ mai em lập lịch họp cho cả phòng nhé."
- 28. Kiên → Sếp: "Dạ… lịch họp ạ?"
- 29. Sếp: "Ừ. Mười lăm phút một cuộc. Anh thấy hợp lý đấy."

## Toàn bộ cue

| # | Thời gian | Hiển thị | Người nói | Chữ (ngắt dòng bằng /) |
|---|---|---|---|---|
| 1 | 00:00:00,250 → 00:00:01,530 | 1.28 s | Kiên (lời dẫn) | Chiều thứ Ba, phòng tôi sửa điện. |
| 2 | 00:00:03,370 → 00:00:05,850 | 2.48 s | Trinh | Anh ơi, cả phòng chỉ còn / đúng một ổ cắm thôi đó. |
| 3 | 00:00:06,150 → 00:00:06,863 | 0.71 s * | Kiên | Ở đâu vậy em? |
| 4 | 00:00:06,930 → 00:00:07,683 | 0.75 s * | Trinh | Dưới bàn anh. |
| 5 | 00:00:07,750 → 00:00:09,800 | 2.05 s | Kiên (lời dẫn) | Lần đầu tiên, / tôi nắm giữ tài nguyên quý nhất phòng. |
| 6 | 00:00:11,370 → 00:00:13,960 | 2.59 s | Trinh | Anh Kiên, bánh nè. / Cho em cắm sạc chút nha. |
| 7 | 00:00:14,200 → 00:00:15,290 | 1.09 s | Kiên | Máy em còn bao nhiêu phần trăm? |
| 8 | 00:00:15,510 → 00:00:17,510 | 2.00 s | Trinh | Ba phần trăm. Em đang cầu nguyện. |
| 9 | 00:00:17,730 → 00:00:18,530 | 0.80 s * | Kiên | Để anh xem lịch đã. |
| 10 | 00:00:18,720 → 00:00:20,490 | 1.77 s | Kiên (lời dẫn) | Tôi chưa có lịch. / Nhưng nói câu đó thấy oai. |
| 11 | 00:00:22,490 → 00:00:24,490 | 2.00 s | Trinh | Sao lịch này anh có tới ba lượt vậy? |
| 12 | 00:00:24,710 → 00:00:26,490 | 1.78 s | Kiên | Chủ ổ cắm được ưu tiên. Quy định đó em. |
| 13 | 00:00:26,710 → 00:00:29,520 | 2.81 s | Trinh | Anh lập lịch giỏi vậy sao / báo cáo tháng trễ hai ngày? |
| 14 | 00:00:29,740 → 00:00:31,460 | 1.72 s | Kiên | Báo cáo đâu có ai mang bánh tới cho anh. |
| 15 | 00:00:31,680 → 00:00:33,630 | 1.95 s | Trinh | Vậy muốn thêm lượt thì đổi bằng gì anh? |
| 16 | 00:00:33,850 → 00:00:35,840 | 1.99 s | Kiên | Bánh ngọt mười lăm phút. / Bánh mặn ba mươi phút. |
| 17 | 00:00:37,620 → 00:00:39,110 | 1.49 s | Sếp | Ơ… máy anh hết pin rồi. |
| 18 | 00:00:39,330 → 00:00:41,350 | 2.02 s | Sếp | Kiên này, ổ cắm còn lại ở đâu nhỉ? |
| 19 | 00:00:41,570 → 00:00:42,400 | 0.83 s | Kiên | Dạ… dưới bàn em ạ. |
| 20 | 00:00:42,620 → 00:00:43,900 | 1.28 s | Sếp | Thế em xếp lịch cho anh nhé. |
| 21 | 00:00:45,860 → 00:00:47,410 | 1.55 s | Kiên | Sếp ơi, sếp cứ cắm trước đi ạ. |
| 22 | 00:00:47,630 → 00:00:49,800 | 2.17 s | Sếp | Không được. Lịch là lịch. / Anh đợi đến lượt. |
| 23 | 00:00:50,020 → 00:00:52,040 | 2.02 s | Kiên (lời dẫn) | Mười lăm phút đó là mười / lăm phút dài nhất đời tôi. |
| 24 | 00:00:52,260 → 00:00:54,280 | 2.02 s | Kiên | Dạ… còn ba phút nữa là đến lượt sếp ạ. |
| 25 | 00:00:54,500 → 00:00:56,980 | 2.48 s | Sếp | Kiên này, lịch này hay đấy. / Rõ ràng, công bằng. |
| 26 | 00:00:57,200 → 00:00:58,280 | 1.08 s | Kiên | Dạ, em cảm ơn sếp ạ. |
| 27 | 00:00:58,500 → 00:01:00,840 | 2.34 s | Sếp | Từ mai em lập lịch họp cho cả phòng nhé. |
| 28 | 00:01:01,060 → 00:01:01,860 | 0.80 s | Kiên | Dạ… lịch họp ạ? |
| 29 | 00:01:02,080 → 00:01:04,610 | 2.53 s | Sếp | Ừ. Mười lăm phút một cuộc. / Anh thấy hợp lý đấy. |
| 30 | 00:01:04,830 → 00:01:06,330 | 1.50 s | Kiên (lời dẫn) | Tôi đã có quyền lực đúng một buổi chiều. |
| 31 | 00:01:06,550 → 00:01:07,800 | 1.25 s | Kiên (lời dẫn) | Phần thưởng của tôi là thêm một việc. |

\* Kéo dài hiển thị vào khoảng lặng sau câu cho đủ 0.8 s.

## Cần người xem và nghe (máy không kiểm được)

- [ ] Chính tả và dấu tiếng Việt từng câu. Máy chỉ so với kịch bản, không bắt được lỗi có sẵn trong kịch bản.
- [ ] Chữ khớp lời nghe được. TTS có thể đọc lệch hoặc nuốt chữ mà mốc thời gian vẫn đúng.
- [ ] Ngắt dòng đọc tự nhiên, không tách cụm từ.
- [ ] Mở `episodes/EP020/exports/EP020.mp4` bằng một trình phát (ví dụ VLC: Phụ đề → Thêm file phụ đề), nạp SRT, xem phụ đề hiện và ẩn đúng lúc.
- [ ] SRT không có nhãn người nói (video đã in phụ đề kèm nhãn). Quyết định có cần nhãn trong SRT không.
