# Phụ đề EP006: kiểm tra

File: `episodes/EP006/exports/EP006.srt` · hash `3eef04b255f044b3`

Tạo bằng `npm run episode:captions -- EP006` từ `episodes/EP006/script/timeline.json` (khoảng lời đo trên âm thanh thật của từng câu). Chữ đúng nguyên văn câu đã tạo giọng; chỉ thêm ngắt dòng.

## Kiểm tra tự động

- 35 cue · 0 lỗi · 11 cảnh báo.
- Quy tắc: tối đa 2 dòng, 42 ký tự mỗi dòng. Hiển thị tối thiểu 0.8 s: chỉ kéo vào khoảng lặng sau câu, không chồng câu sau, cách câu sau ít nhất 2 khung. Tốc độ đọc tối đa 20 ký tự/giây.
- Đã kiểm:
  - chữ = timeline = kịch bản;
  - mốc nằm trong thời lượng video; không chồng cue; độ dài cue;
  - ngắt dòng; Unicode NFC; khoảng trắng và dấu câu;
  - tên Kiên/Trinh; xưng hô theo quan hệ;
  - tiếng nói trong âm thanh của video nằm trong cue, không có đoạn nói nào thiếu phụ đề.

- **GHI CHÚ** (cue 4): Lời dài 0.23 s; giữ chữ trên màn hình 0.80 s (kéo vào khoảng lặng sau câu, không chồng câu sau).
- **CẢNH BÁO** (cue 6): Hiển thị 0.62 s < 0.8 s (không kéo dài được vì sát câu sau).
- **GHI CHÚ** (cue 6): Lời dài 0.47 s; giữ chữ trên màn hình 0.62 s (kéo vào khoảng lặng sau câu, không chồng câu sau).
- **CẢNH BÁO** (cue 6): Tốc độ đọc 20.9 ký tự/giây > 20.
- **CẢNH BÁO** (cue 12): Tốc độ đọc 21.6 ký tự/giây > 20.
- **CẢNH BÁO** (cue 13): Tốc độ đọc 23.5 ký tự/giây > 20.
- **CẢNH BÁO** (cue 14): Tốc độ đọc 22.3 ký tự/giây > 20.
- **CẢNH BÁO** (cue 16): Hiển thị 0.38 s < 0.8 s (không kéo dài được vì sát câu sau).
- **GHI CHÚ** (cue 16): Lời dài 0.23 s; giữ chữ trên màn hình 0.38 s (kéo vào khoảng lặng sau câu, không chồng câu sau).
- **CẢNH BÁO** (cue 18): Hiển thị 0.33 s < 0.8 s (không kéo dài được vì sát câu sau).
- **GHI CHÚ** (cue 18): Lời dài 0.18 s; giữ chữ trên màn hình 0.33 s (kéo vào khoảng lặng sau câu, không chồng câu sau).
- **CẢNH BÁO** (cue 20): Hiển thị 0.34 s < 0.8 s (không kéo dài được vì sát câu sau).
- **GHI CHÚ** (cue 20): Lời dài 0.19 s; giữ chữ trên màn hình 0.34 s (kéo vào khoảng lặng sau câu, không chồng câu sau).
- **CẢNH BÁO** (cue 20): Tốc độ đọc 20.4 ký tự/giây > 20.
- **CẢNH BÁO** (cue 21): Tốc độ đọc 20.9 ký tự/giây > 20.
- **GHI CHÚ** (cue 26): Lời dài 0.37 s; giữ chữ trên màn hình 0.80 s (kéo vào khoảng lặng sau câu, không chồng câu sau).
- **CẢNH BÁO** (cue 33): Hiển thị 0.52 s < 0.8 s (không kéo dài được vì sát câu sau).
- **GHI CHÚ** (cue 33): Lời dài 0.37 s; giữ chữ trên màn hình 0.52 s (kéo vào khoảng lặng sau câu, không chồng câu sau).
- **GHI CHÚ**: Âm thanh lấy từ video (episodes/EP006/exports/EP006.mp4, 66.41 s). Cue cuối kết thúc 65.060 s; video dài 66.400 s.

## Xưng hô (để đối chiếu nhanh)

- 3. Trinh → Kiên: "Anh ơi, chiều đi trà sữa không? Em đặt luôn nha."
- 5. Trinh → Kiên: "Ủa? Trà sữa mà anh?"
- 8. Trinh → Kiên: "Vậy anh sửa giùm em cái máy in nha. Nó kẹt giấy."
- 9. Kiên → Trinh: "Không. Em gọi bên kỹ thuật đi."
- 10. Trinh → Kiên: "Trời, hôm nay anh lạ ghê."
- 11. Trinh → Kiên: "Vậy chiều anh cho em đi nhờ xe về nha?"
- 12. Kiên → Trinh: "Không. Nhà em ngược đường."
- 13. Kiên → Trinh: "Anh đang phát triển bản thân."
- 15. Trinh → Kiên: "Anh cho em mượn cái sạc điện thoại nha?"
- 17. Trinh → Kiên: "Anh có muốn ăn bánh em làm không?"
- 22. Sếp: "Kiên này. Quý này em làm việc tốt lắm."
- 23. Sếp: "Anh xem số liệu rồi, em tăng ca nhiều quá."
- 24. Kiên → Sếp: "Dạ, dạo này việc hơi nhiều ạ."
- 25. Sếp: "Thứ Sáu này em có muốn nghỉ phép một hôm không?"
- 26. Kiên → Sếp: "Dạ không!"
- 27. Sếp: "Thế à? Anh thích tinh thần đấy."
- 28. Kiên → Sếp: "Dạ khoan, ý em là…"
- 29. Sếp: "Trinh này. Thế còn em?"
- 30. Trinh → Sếp: "Dạ có! Em có muốn ạ!"
- 31. Sếp: "Được. Thứ Sáu em nghỉ nhé."
- 32. Trinh → Kiên: "Anh ơi, thứ Sáu anh trực giùm em nha?"

## Toàn bộ cue

| # | Thời gian | Hiển thị | Người nói | Chữ (ngắt dòng bằng /) |
|---|---|---|---|---|
| 1 | 00:00:00,250 → 00:00:02,280 | 2.03 s | Kiên (lời dẫn) | Hôm qua, tôi đọc xong / cuốn "Học cách từ chối". |
| 2 | 00:00:02,480 → 00:00:04,230 | 1.75 s | Kiên (lời dẫn) | Hôm nay, tôi sẽ nói không với mọi thứ. |
| 3 | 00:00:05,520 → 00:00:08,250 | 2.73 s | Trinh | Anh ơi, chiều đi trà sữa không? / Em đặt luôn nha. |
| 4 | 00:00:08,500 → 00:00:09,300 | 0.80 s * | Kiên | Không. |
| 5 | 00:00:09,810 → 00:00:10,990 | 1.18 s | Trinh | Ủa? Trà sữa mà anh? |
| 6 | 00:00:11,330 → 00:00:11,953 | 0.62 s * | Kiên | Không là không. |
| 7 | 00:00:12,020 → 00:00:14,020 | 2.00 s | Kiên (lời dẫn) | Lần đầu tiên trong đời, / tôi từ chối trà sữa. |
| 8 | 00:00:14,240 → 00:00:17,290 | 3.05 s | Trinh | Vậy anh sửa giùm em cái máy in nha. / Nó kẹt giấy. |
| 9 | 00:00:17,510 → 00:00:18,950 | 1.44 s | Kiên | Không. Em gọi bên kỹ thuật đi. |
| 10 | 00:00:19,170 → 00:00:20,500 | 1.33 s | Trinh | Trời, hôm nay anh lạ ghê. |
| 11 | 00:00:20,720 → 00:00:23,040 | 2.32 s | Trinh | Vậy chiều anh cho em đi nhờ xe về nha? |
| 12 | 00:00:23,260 → 00:00:24,280 | 1.02 s | Kiên | Không. Nhà em ngược đường. |
| 13 | 00:00:24,500 → 00:00:25,520 | 1.02 s | Kiên | Anh đang phát triển bản thân. |
| 14 | 00:00:25,740 → 00:00:26,680 | 0.94 s | Kiên (lời dẫn) | Cảm giác này… thật tuyệt. |
| 15 | 00:00:28,060 → 00:00:30,000 | 1.94 s | Trinh | Anh cho em mượn cái sạc điện thoại nha? |
| 16 | 00:00:30,250 → 00:00:30,633 | 0.38 s * | Kiên | Không. |
| 17 | 00:00:30,700 → 00:00:32,320 | 1.62 s | Trinh | Anh có muốn ăn bánh em làm không? |
| 18 | 00:00:32,680 → 00:00:33,013 | 0.33 s * | Kiên | Không! |
| 19 | 00:00:33,080 → 00:00:34,290 | 1.21 s | Trinh | Bông lan trứng muối đó. |
| 20 | 00:00:35,700 → 00:00:36,043 | 0.34 s * | Kiên | …Không. |
| 21 | 00:00:36,110 → 00:00:38,220 | 2.11 s | Kiên (lời dẫn) | Tới trưa, chữ "không" tự bật / ra trước khi tôi kịp nghĩ. |
| 22 | 00:00:39,600 → 00:00:41,630 | 2.03 s | Sếp | Kiên này. Quý này em làm việc tốt lắm. |
| 23 | 00:00:41,880 → 00:00:44,220 | 2.34 s | Sếp | Anh xem số liệu rồi, em tăng ca nhiều quá. |
| 24 | 00:00:44,440 → 00:00:45,610 | 1.17 s | Kiên | Dạ, dạo này việc hơi nhiều ạ. |
| 25 | 00:00:45,830 → 00:00:48,370 | 2.54 s | Sếp | Thứ Sáu này em có muốn / nghỉ phép một hôm không? |
| 26 | 00:00:48,590 → 00:00:49,390 | 0.80 s * | Kiên | Dạ không! |
| 27 | 00:00:50,440 → 00:00:51,870 | 1.43 s | Sếp | Thế à? Anh thích tinh thần đấy. |
| 28 | 00:00:52,090 → 00:00:52,890 | 0.80 s | Kiên | Dạ khoan, ý em là… |
| 29 | 00:00:53,130 → 00:00:54,240 | 1.11 s | Sếp | Trinh này. Thế còn em? |
| 30 | 00:00:54,460 → 00:00:55,830 | 1.37 s | Trinh | Dạ có! Em có muốn ạ! |
| 31 | 00:00:56,050 → 00:00:57,370 | 1.32 s | Sếp | Được. Thứ Sáu em nghỉ nhé. |
| 32 | 00:00:58,860 → 00:01:00,720 | 1.86 s | Trinh | Anh ơi, thứ Sáu anh trực giùm em nha? |
| 33 | 00:01:00,940 → 00:01:01,463 | 0.52 s * | Kiên | Ừ… được. |
| 34 | 00:01:01,530 → 00:01:03,120 | 1.59 s | Kiên (lời dẫn) | Hôm đó, tôi đã học được cách nói không. |
| 35 | 00:01:03,320 → 00:01:05,060 | 1.74 s | Kiên (lời dẫn) | Nhưng tôi chưa học được / lúc nào nên nói có. |

\* Kéo dài hiển thị vào khoảng lặng sau câu cho đủ 0.8 s.

## Cần người xem và nghe (máy không kiểm được)

- [ ] Chính tả và dấu tiếng Việt từng câu. Máy chỉ so với kịch bản, không bắt được lỗi có sẵn trong kịch bản.
- [ ] Chữ khớp lời nghe được. TTS có thể đọc lệch hoặc nuốt chữ mà mốc thời gian vẫn đúng.
- [ ] Ngắt dòng đọc tự nhiên, không tách cụm từ.
- [ ] Mở `episodes/EP006/exports/EP006.mp4` bằng một trình phát (ví dụ VLC: Phụ đề → Thêm file phụ đề), nạp SRT, xem phụ đề hiện và ẩn đúng lúc.
- [ ] SRT không có nhãn người nói (video đã in phụ đề kèm nhãn). Quyết định có cần nhãn trong SRT không.
