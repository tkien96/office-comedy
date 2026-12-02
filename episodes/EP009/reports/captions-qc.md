# Phụ đề EP009: kiểm tra

File: `episodes/EP009/exports/EP009.srt` · hash `0e276a7c49ee1b20`

Tạo bằng `npm run episode:captions -- EP009` từ `episodes/EP009/script/timeline.json` (khoảng lời đo trên âm thanh thật của từng câu). Chữ đúng nguyên văn câu đã tạo giọng; chỉ thêm ngắt dòng.

## Kiểm tra tự động

- 37 cue · 0 lỗi · 7 cảnh báo.
- Quy tắc: tối đa 2 dòng, 42 ký tự mỗi dòng. Hiển thị tối thiểu 0.8 s: chỉ kéo vào khoảng lặng sau câu, không chồng câu sau, cách câu sau ít nhất 2 khung. Tốc độ đọc tối đa 20 ký tự/giây.
- Đã kiểm:
  - chữ = timeline = kịch bản;
  - mốc nằm trong thời lượng video; không chồng cue; độ dài cue;
  - ngắt dòng; Unicode NFC; khoảng trắng và dấu câu;
  - tên Kiên/Trinh; xưng hô theo quan hệ;
  - tiếng nói trong âm thanh của video nằm trong cue, không có đoạn nói nào thiếu phụ đề.

- **CẢNH BÁO** (cue 4): Tốc độ đọc 21.6 ký tự/giây > 20.
- **CẢNH BÁO** (cue 5): Tốc độ đọc 20.8 ký tự/giây > 20.
- **CẢNH BÁO** (cue 14): Tốc độ đọc 20.4 ký tự/giây > 20.
- **CẢNH BÁO** (cue 17): Tốc độ đọc 21.7 ký tự/giây > 20.
- **CẢNH BÁO** (cue 20): Tốc độ đọc 20.6 ký tự/giây > 20.
- **GHI CHÚ** (cue 25): Lời dài 0.57 s; giữ chữ trên màn hình 0.80 s (kéo vào khoảng lặng sau câu, không chồng câu sau).
- **CẢNH BÁO** (cue 28): Hiển thị 0.68 s < 0.8 s (không kéo dài được vì sát câu sau).
- **GHI CHÚ** (cue 28): Lời dài 0.55 s; giữ chữ trên màn hình 0.68 s (kéo vào khoảng lặng sau câu, không chồng câu sau).
- **CẢNH BÁO** (cue 31): Tốc độ đọc 20.1 ký tự/giây > 20.
- **GHI CHÚ** (cue 8): Nhắc "sếp" khi nói với đồng nghiệp: "Phải vậy chứ. Điểm thấp thì sếp mới bớt tăng ca."
- **GHI CHÚ** (cue 22): Nhắc "sếp" khi nói với đồng nghiệp: "Anh sợ sếp buồn thôi mà."
- **GHI CHÚ** (cue 23): Nhắc "sếp" khi nói với đồng nghiệp: "Giờ sếp vui rồi. Còn cả phòng thì sao?"
- **GHI CHÚ**: Âm thanh lấy từ video (episodes/EP009/exports/EP009.mp4, 85.48 s). Cue cuối kết thúc 84.220 s; video dài 85.467 s.

## Xưng hô (để đối chiếu nhanh)

- 6. Trinh → Kiên: "Anh điền khảo sát chưa? Em chấm tăng ca một sao."
- 7. Kiên → Trinh: "Ờ… anh cũng chấm… thấp lắm."
- 10. Kiên → Trinh: "Ai mà chấm vậy chứ em."
- 13. Sếp: "Anh rất bất ngờ. Anh muốn tuyên dương người này."
- 14. Kiên → Sếp: "Dạ… nhưng phiếu ẩn danh mà."
- 15. Sếp: "Đúng thế. Anh không biết là ai."
- 16. Sếp: "Anh chỉ biết phiếu nộp lúc hai mươi ba giờ bốn mươi."
- 19. Trinh → Kiên: "Anh Kiên. Tối qua ai ở lại muộn nhất nhỉ?"
- 20. Kiên → Trinh: "Em nghe anh giải thích đã."
- 21. Trinh → Kiên: "Chấm thấp lắm hả anh? Năm sao là thấp hả?"
- 22. Kiên → Trinh: "Anh sợ sếp buồn thôi mà."
- 24. Kiên → Trinh: "Em giữ bí mật giùm anh nha. Anh bao trà sữa."
- 26. Sếp: "Kiên, anh hỏi riêng nhé. Phiếu năm sao là của em à?"
- 27. Kiên → Sếp: "Dạ… em xin lỗi sếp. Em chấm không thật lòng."
- 28. Sếp: "Anh biết mà."
- 31. Kiên → Sếp: "Dạ? Vậy… em không được tuyên dương nữa ạ?"
- 32. Sếp: "Vẫn có chứ. Em là người tăng ca cuối cùng của phòng."
- 33. Trinh → Kiên: "Anh chấm năm sao mà cả phòng được bỏ tăng ca?"
- 34. Kiên → Trinh: "Anh nói rồi mà. Anh có tính hết."

## Toàn bộ cue

| # | Thời gian | Hiển thị | Người nói | Chữ (ngắt dòng bằng /) |
|---|---|---|---|---|
| 1 | 00:00:00,250 → 00:00:02,390 | 2.14 s | Kiên (lời dẫn) | Công ty gửi phiếu khảo / sát ẩn danh cho cả phòng. |
| 2 | 00:00:02,590 → 00:00:04,590 | 2.00 s | Kiên (lời dẫn) | Tôi điền nó lúc gần nửa đêm. / Vẫn đang tăng ca. |
| 3 | 00:00:06,410 → 00:00:07,500 | 1.09 s | Kiên (lời dẫn) | Ẩn danh mà. Cứ chấm thật. |
| 4 | 00:00:07,700 → 00:00:08,670 | 0.97 s | Kiên (lời dẫn) | Nhưng lỡ sếp buồn thì sao? |
| 5 | 00:00:10,080 → 00:00:11,570 | 1.49 s | Kiên (lời dẫn) | Năm sao. Chắc cũng chẳng ai đọc kỹ đâu. |
| 6 | 00:00:11,790 → 00:00:14,340 | 2.55 s | Trinh | Anh điền khảo sát chưa? / Em chấm tăng ca một sao. |
| 7 | 00:00:14,560 → 00:00:15,730 | 1.17 s | Kiên | Ờ… anh cũng chấm… thấp lắm. |
| 8 | 00:00:15,950 → 00:00:18,710 | 2.76 s | Trinh | Phải vậy chứ. / Điểm thấp thì sếp mới bớt tăng ca. |
| 9 | 00:00:18,920 → 00:00:21,860 | 2.94 s | Trinh | Chỉ sợ có ai chấm năm sao, / cả phòng tăng ca dài dài. |
| 10 | 00:00:22,080 → 00:00:22,950 | 0.87 s | Kiên | Ai mà chấm vậy chứ em. |
| 11 | 00:00:24,270 → 00:00:26,950 | 2.68 s | Sếp | Kết quả khảo sát đây. / Tăng ca: một phẩy hai sao. |
| 12 | 00:00:27,150 → 00:00:28,850 | 1.70 s | Sếp | Nhưng có đúng một phiếu chấm năm sao. |
| 13 | 00:00:29,050 → 00:00:31,420 | 2.37 s | Sếp | Anh rất bất ngờ. / Anh muốn tuyên dương người này. |
| 14 | 00:00:31,640 → 00:00:32,720 | 1.08 s | Kiên | Dạ… nhưng phiếu ẩn danh mà. |
| 15 | 00:00:32,940 → 00:00:34,630 | 1.69 s | Sếp | Đúng thế. Anh không biết là ai. |
| 16 | 00:00:34,830 → 00:00:37,440 | 2.61 s | Sếp | Anh chỉ biết phiếu nộp lúc / hai mươi ba giờ bốn mươi. |
| 17 | 00:00:38,630 → 00:00:39,550 | 0.92 s | Kiên (lời dẫn) | Hai mươi ba giờ bốn mươi. |
| 18 | 00:00:39,770 → 00:00:41,290 | 1.52 s | Kiên (lời dẫn) | Lúc đó công ty chỉ còn đúng một người. |
| 19 | 00:00:41,530 → 00:00:43,890 | 2.36 s | Trinh | Anh Kiên. Tối qua ai ở lại muộn nhất nhỉ? |
| 20 | 00:00:44,110 → 00:00:45,130 | 1.02 s | Kiên | Em nghe anh giải thích đã. |
| 21 | 00:00:45,350 → 00:00:47,790 | 2.44 s | Trinh | Chấm thấp lắm hả anh? Năm sao là thấp hả? |
| 22 | 00:00:48,010 → 00:00:49,000 | 0.99 s | Kiên | Anh sợ sếp buồn thôi mà. |
| 23 | 00:00:49,220 → 00:00:51,310 | 2.09 s | Trinh | Giờ sếp vui rồi. Còn cả phòng thì sao? |
| 24 | 00:00:51,530 → 00:00:53,530 | 2.00 s | Kiên | Em giữ bí mật giùm anh nha. / Anh bao trà sữa. |
| 25 | 00:00:53,750 → 00:00:54,550 | 0.80 s * | Trinh | Hai ly nha. |
| 26 | 00:00:55,600 → 00:00:58,450 | 2.85 s | Sếp | Kiên, anh hỏi riêng nhé. / Phiếu năm sao là của em à? |
| 27 | 00:00:58,670 → 00:01:00,930 | 2.26 s | Kiên | Dạ… em xin lỗi sếp. / Em chấm không thật lòng. |
| 28 | 00:01:01,150 → 00:01:01,833 | 0.68 s * | Sếp | Anh biết mà. |
| 29 | 00:01:01,900 → 00:01:04,790 | 2.89 s | Sếp | Ở lại đến gần nửa đêm thì / chẳng ai thích tăng ca cả. |
| 30 | 00:01:04,990 → 00:01:07,520 | 2.53 s | Sếp | Từ tháng sau, / phòng mình bỏ tăng ca buổi tối nhé. |
| 31 | 00:01:07,740 → 00:01:09,380 | 1.64 s | Kiên | Dạ? Vậy… em không được tuyên dương nữa ạ? |
| 32 | 00:01:09,600 → 00:01:12,760 | 3.16 s | Sếp | Vẫn có chứ. Em là người tăng / ca cuối cùng của phòng. |
| 33 | 00:01:13,930 → 00:01:16,440 | 2.51 s | Trinh | Anh chấm năm sao mà / cả phòng được bỏ tăng ca? |
| 34 | 00:01:16,660 → 00:01:18,100 | 1.44 s | Kiên | Anh nói rồi mà. Anh có tính hết. |
| 35 | 00:01:18,320 → 00:01:19,980 | 1.66 s | Trinh | Vậy trà sữa vẫn hai ly nha. |
| 36 | 00:01:20,200 → 00:01:22,350 | 2.15 s | Kiên (lời dẫn) | Lần đầu tiên, / sự cả nể của tôi giúp được cả phòng. |
| 37 | 00:01:22,550 → 00:01:24,220 | 1.67 s | Kiên (lời dẫn) | Lần sau tôi sẽ chấm thật. Chắc vậy. |

\* Kéo dài hiển thị vào khoảng lặng sau câu cho đủ 0.8 s.

## Cần người xem và nghe (máy không kiểm được)

- [ ] Chính tả và dấu tiếng Việt từng câu. Máy chỉ so với kịch bản, không bắt được lỗi có sẵn trong kịch bản.
- [ ] Chữ khớp lời nghe được. TTS có thể đọc lệch hoặc nuốt chữ mà mốc thời gian vẫn đúng.
- [ ] Ngắt dòng đọc tự nhiên, không tách cụm từ.
- [ ] Mở `episodes/EP009/exports/EP009.mp4` bằng một trình phát (ví dụ VLC: Phụ đề → Thêm file phụ đề), nạp SRT, xem phụ đề hiện và ẩn đúng lúc.
- [ ] SRT không có nhãn người nói (video đã in phụ đề kèm nhãn). Quyết định có cần nhãn trong SRT không.
