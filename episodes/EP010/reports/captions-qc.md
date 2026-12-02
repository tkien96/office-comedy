# Phụ đề EP010: kiểm tra

File: `episodes/EP010/exports/EP010.srt` · hash `1e9b6fc60b511b32`

Tạo bằng `npm run episode:captions -- EP010` từ `episodes/EP010/script/timeline.json` (khoảng lời đo trên âm thanh thật của từng câu). Chữ đúng nguyên văn câu đã tạo giọng; chỉ thêm ngắt dòng.

## Kiểm tra tự động

- 32 cue · 0 lỗi · 8 cảnh báo.
- Quy tắc: tối đa 2 dòng, 42 ký tự mỗi dòng. Hiển thị tối thiểu 0.8 s: chỉ kéo vào khoảng lặng sau câu, không chồng câu sau, cách câu sau ít nhất 2 khung. Tốc độ đọc tối đa 20 ký tự/giây.
- Đã kiểm:
  - chữ = timeline = kịch bản;
  - mốc nằm trong thời lượng video; không chồng cue; độ dài cue;
  - ngắt dòng; Unicode NFC; khoảng trắng và dấu câu;
  - tên Kiên/Trinh; xưng hô theo quan hệ;
  - tiếng nói trong âm thanh của video nằm trong cue, không có đoạn nói nào thiếu phụ đề.

- **CẢNH BÁO** (cue 1): Tốc độ đọc 20.3 ký tự/giây > 20.
- **CẢNH BÁO** (cue 2): Tốc độ đọc 23.0 ký tự/giây > 20.
- **CẢNH BÁO** (cue 9): Tốc độ đọc 20.8 ký tự/giây > 20.
- **CẢNH BÁO** (cue 15): Tốc độ đọc 20.6 ký tự/giây > 20.
- **CẢNH BÁO** (cue 19): Tốc độ đọc 21.4 ký tự/giây > 20.
- **CẢNH BÁO** (cue 24): Tốc độ đọc 21.9 ký tự/giây > 20.
- **CẢNH BÁO** (cue 25): Tốc độ đọc 21.2 ký tự/giây > 20.
- **CẢNH BÁO** (cue 26): Tốc độ đọc 21.6 ký tự/giây > 20.
- **GHI CHÚ** (cue 22): Nhắc "sếp" khi nói với đồng nghiệp: "Sếp đang đi tìm anh khắp tầng đó."
- **GHI CHÚ**: Âm thanh lấy từ video (episodes/EP010/exports/EP010.mp4, 66.66 s). Cue cuối kết thúc 65.320 s; video dài 66.667 s.

## Xưng hô (để đối chiếu nhanh)

- 3. Trinh → Kiên: "Em đi cầu thang từ sáng, được ba nghìn bước rồi nè."
- 4. Kiên → Trinh: "Anh có cách khác. Không cần đi bước nào."
- 5. Trinh → Kiên: "Anh xoay ghế làm gì vậy?"
- 7. Trinh → Kiên: "Ghế xoay mà cũng tính bước hả anh?"
- 10. Sếp: "Trinh, Kiên đâu rồi em?"
- 11. Trinh → Sếp: "Dạ, anh Kiên vừa ra pantry ạ."
- 12. Sếp: "Thế anh ra đó tìm."
- 13. Kiên → Sếp: "Dạ alo, dạ, dạ vâng ạ."
- 14. Sếp: "Kiên, anh tìm em nãy giờ."
- 15. Kiên → Sếp: "Dạ, em đang nghe điện thoại khách ạ."
- 17. Kiên → Sếp: "Dạ… sóng hơi yếu ạ."
- 18. Sếp: "Xong thì mang báo cáo qua phòng anh nhé."
- 20. Trinh → Kiên: "Anh trốn trong phòng họp làm gì vậy?"
- 21. Kiên → Trinh: "Suỵt. Anh còn thiếu hai nghìn bước nữa thôi."
- 22. Trinh → Kiên: "Sếp đang đi tìm anh khắp tầng đó."
- 23. Kiên → Trinh: "Kệ, báo cáo để chiều anh nộp."
- 26. Kiên → Sếp: "Sếp… mười hai nghìn bước ạ?"
- 27. Sếp: "Ừ. Hôm nay anh đi mười hai nghìn bước."
- 28. Sếp: "Toàn là đi tìm em."
- 29. Kiên → Sếp: "Dạ… báo cáo của sếp đây ạ."
- 30. Sếp: "Cảm ơn em. Mai anh nghỉ phép, em cứ để trên bàn nhé."

## Toàn bộ cue

| # | Thời gian | Hiển thị | Người nói | Chữ (ngắt dòng bằng /) |
|---|---|---|---|---|
| 1 | 00:00:00,250 → 00:00:02,220 | 1.97 s | Kiên (lời dẫn) | Công ty tôi mở thử thách / mười nghìn bước một ngày. |
| 2 | 00:00:02,430 → 00:00:03,560 | 1.13 s | Kiên (lời dẫn) | Giải nhất là một ngày nghỉ phép. |
| 3 | 00:00:03,780 → 00:00:06,580 | 2.80 s | Trinh | Em đi cầu thang từ sáng, / được ba nghìn bước rồi nè. |
| 4 | 00:00:06,800 → 00:00:08,550 | 1.75 s | Kiên | Anh có cách khác. Không cần đi bước nào. |
| 5 | 00:00:10,380 → 00:00:11,770 | 1.39 s | Trinh | Anh xoay ghế làm gì vậy? |
| 6 | 00:00:11,990 → 00:00:13,100 | 1.11 s | Kiên | Đang tập thể dục tại chỗ. |
| 7 | 00:00:13,330 → 00:00:15,450 | 2.12 s | Trinh | Ghế xoay mà cũng tính bước hả anh? |
| 8 | 00:00:15,700 → 00:00:17,420 | 1.72 s | Kiên | Điện thoại đâu có biết đó là cái ghế. |
| 9 | 00:00:17,640 → 00:00:19,420 | 1.78 s | Kiên (lời dẫn) | Mẹo một: được hai trăm bước, / và hơi chóng mặt. |
| 10 | 00:00:20,640 → 00:00:21,870 | 1.23 s | Sếp | Trinh, Kiên đâu rồi em? |
| 11 | 00:00:22,100 → 00:00:24,010 | 1.91 s | Trinh | Dạ, anh Kiên vừa ra pantry ạ. |
| 12 | 00:00:24,230 → 00:00:25,250 | 1.02 s | Sếp | Thế anh ra đó tìm. |
| 13 | 00:00:26,870 → 00:00:28,000 | 1.13 s | Kiên | Dạ alo, dạ, dạ vâng ạ. |
| 14 | 00:00:28,220 → 00:00:29,790 | 1.57 s | Sếp | Kiên, anh tìm em nãy giờ. |
| 15 | 00:00:30,010 → 00:00:31,420 | 1.41 s | Kiên | Dạ, em đang nghe điện thoại khách ạ. |
| 16 | 00:00:31,640 → 00:00:33,200 | 1.56 s | Sếp | Nghe điện thoại mà phải lắc à? |
| 17 | 00:00:33,420 → 00:00:34,360 | 0.94 s | Kiên | Dạ… sóng hơi yếu ạ. |
| 18 | 00:00:34,580 → 00:00:36,510 | 1.93 s | Sếp | Xong thì mang báo cáo qua phòng anh nhé. |
| 19 | 00:00:36,730 → 00:00:38,410 | 1.68 s | Kiên (lời dẫn) | Mẹo hai: mỗi cuộc gọi / giả được một trăm bước. |
| 20 | 00:00:40,030 → 00:00:41,920 | 1.89 s | Trinh | Anh trốn trong phòng họp làm gì vậy? |
| 21 | 00:00:42,140 → 00:00:44,060 | 1.92 s | Kiên | Suỵt. Anh còn thiếu hai / nghìn bước nữa thôi. |
| 22 | 00:00:44,280 → 00:00:46,310 | 2.03 s | Trinh | Sếp đang đi tìm anh khắp tầng đó. |
| 23 | 00:00:46,530 → 00:00:47,760 | 1.23 s | Kiên | Kệ, báo cáo để chiều anh nộp. |
| 24 | 00:00:47,980 → 00:00:49,350 | 1.37 s | Kiên (lời dẫn) | Đến bốn giờ chiều, tôi đứng đầu bảng. |
| 25 | 00:00:49,550 → 00:00:50,590 | 1.04 s | Kiên (lời dẫn) | Rồi bảng cập nhật lần cuối. |
| 26 | 00:00:52,590 → 00:00:53,610 | 1.02 s | Kiên | Sếp… mười hai nghìn bước ạ? |
| 27 | 00:00:53,830 → 00:00:55,590 | 1.76 s | Sếp | Ừ. Hôm nay anh đi mười hai nghìn bước. |
| 28 | 00:00:55,790 → 00:00:56,850 | 1.06 s | Sếp | Toàn là đi tìm em. |
| 29 | 00:00:57,070 → 00:00:58,320 | 1.25 s | Kiên | Dạ… báo cáo của sếp đây ạ. |
| 30 | 00:00:58,540 → 00:01:01,360 | 2.82 s | Sếp | Cảm ơn em. Mai anh nghỉ phép, / em cứ để trên bàn nhé. |
| 31 | 00:01:01,580 → 00:01:03,600 | 2.02 s | Kiên (lời dẫn) | Hôm đó tôi về nhì, / gần như không rời khỏi chỗ. |
| 32 | 00:01:03,800 → 00:01:05,320 | 1.52 s | Kiên (lời dẫn) | Còn sếp được nghỉ một ngày. Nhờ tôi. |

\* Kéo dài hiển thị vào khoảng lặng sau câu cho đủ 0.8 s.

## Cần người xem và nghe (máy không kiểm được)

- [ ] Chính tả và dấu tiếng Việt từng câu. Máy chỉ so với kịch bản, không bắt được lỗi có sẵn trong kịch bản.
- [ ] Chữ khớp lời nghe được. TTS có thể đọc lệch hoặc nuốt chữ mà mốc thời gian vẫn đúng.
- [ ] Ngắt dòng đọc tự nhiên, không tách cụm từ.
- [ ] Mở `episodes/EP010/exports/EP010.mp4` bằng một trình phát (ví dụ VLC: Phụ đề → Thêm file phụ đề), nạp SRT, xem phụ đề hiện và ẩn đúng lúc.
- [ ] SRT không có nhãn người nói (video đã in phụ đề kèm nhãn). Quyết định có cần nhãn trong SRT không.
