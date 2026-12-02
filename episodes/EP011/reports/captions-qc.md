# Phụ đề EP011: kiểm tra

File: `episodes/EP011/exports/EP011.srt` · hash `8c2faba767eff65d`

Tạo bằng `npm run episode:captions -- EP011` từ `episodes/EP011/script/timeline.json` (khoảng lời đo trên âm thanh thật của từng câu). Chữ đúng nguyên văn câu đã tạo giọng; chỉ thêm ngắt dòng.

## Kiểm tra tự động

- 29 cue · 0 lỗi · 6 cảnh báo.
- Quy tắc: tối đa 2 dòng, 42 ký tự mỗi dòng. Hiển thị tối thiểu 0.8 s: chỉ kéo vào khoảng lặng sau câu, không chồng câu sau, cách câu sau ít nhất 2 khung. Tốc độ đọc tối đa 20 ký tự/giây.
- Đã kiểm:
  - chữ = timeline = kịch bản;
  - mốc nằm trong thời lượng video; không chồng cue; độ dài cue;
  - ngắt dòng; Unicode NFC; khoảng trắng và dấu câu;
  - tên Kiên/Trinh; xưng hô theo quan hệ;
  - tiếng nói trong âm thanh của video nằm trong cue, không có đoạn nói nào thiếu phụ đề.

- **CẢNH BÁO** (cue 9): Tốc độ đọc 21.0 ký tự/giây > 20.
- **CẢNH BÁO** (cue 12): Tốc độ đọc 21.1 ký tự/giây > 20.
- **CẢNH BÁO** (cue 13): Tốc độ đọc 22.3 ký tự/giây > 20.
- **CẢNH BÁO** (cue 18): Hiển thị 0.75 s < 0.8 s (không kéo dài được vì sát câu sau).
- **GHI CHÚ** (cue 18): Lời dài 0.60 s; giữ chữ trên màn hình 0.75 s (kéo vào khoảng lặng sau câu, không chồng câu sau).
- **CẢNH BÁO** (cue 23): Tốc độ đọc 22.9 ký tự/giây > 20.
- **CẢNH BÁO** (cue 28): Tốc độ đọc 20.1 ký tự/giây > 20.
- **GHI CHÚ** (cue 14): Nhắc "sếp" khi nói với đồng nghiệp: "Trời ơi, giấu đi em! Sếp mà thấy là xong."
- **GHI CHÚ** (cue 15): Nhắc "sếp" khi nói với đồng nghiệp: "Nhanh lên anh, em nghe tiếng sếp ngoài hành lang."
- **GHI CHÚ**: Âm thanh lấy từ video (episodes/EP011/exports/EP011.mp4, 66.77 s). Cue cuối kết thúc 65.380 s; video dài 66.767 s.

## Xưng hô (để đối chiếu nhanh)

- 3. Trinh → Kiên: "Anh bấm mấy lần rồi vậy?"
- 4. Kiên → Trinh: "Chắc… vài lần thôi. Máy không chạy em ơi."
- 7. Trinh → Kiên: "Máy đó phải có bí kíp. Ra đây em chỉ."
- 9. Kiên → Trinh: "Chạy rồi! Em đúng là thần tượng."
- 11. Trinh → Kiên: "Vì anh bấm mười hai lần đó anh."
- 14. Kiên → Trinh: "Trời ơi, giấu đi em! Sếp mà thấy là xong."
- 15. Trinh → Kiên: "Nhanh lên anh, em nghe tiếng sếp ngoài hành lang."
- 16. Sếp: "Kiên, hợp đồng in xong chưa em?"
- 17. Kiên → Sếp: "Dạ… xong rồi ạ. Hơi… nhiều ạ."
- 19. Kiên → Sếp: "Dạ… mười hai bản ạ. Em xin lỗi sếp."
- 21. Sếp: "Em chuẩn bị chu đáo đấy."
- 24. Sếp: "Từ nay họp gì, em lo in tài liệu giúp anh nhé."
- 25. Kiên → Sếp: "Dạ… vâng ạ. Em sẽ cố gắng ạ."
- 27. Kiên → Sếp: "Dạ, lần sau em bấm đúng số người ạ."

## Toàn bộ cue

| # | Thời gian | Hiển thị | Người nói | Chữ (ngắt dòng bằng /) |
|---|---|---|---|---|
| 1 | 00:00:00,250 → 00:00:02,330 | 2.08 s | Kiên (lời dẫn) | Chín giờ họp. Tám giờ năm mươi, / tôi mới in hợp đồng. |
| 2 | 00:00:03,930 → 00:00:05,890 | 1.96 s | Kiên (lời dẫn) | Tôi bấm In. Rồi bấm thêm. / Rồi bấm thêm nữa. |
| 3 | 00:00:06,120 → 00:00:07,360 | 1.24 s | Trinh | Anh bấm mấy lần rồi vậy? |
| 4 | 00:00:07,580 → 00:00:09,410 | 1.83 s | Kiên | Chắc… vài lần thôi. Máy không chạy em ơi. |
| 5 | 00:00:09,630 → 00:00:10,630 | 1.00 s | Trinh | Máy in báo gì? |
| 6 | 00:00:10,850 → 00:00:12,600 | 1.75 s | Kiên | Báo là đang chờ. Chờ gì thì nó không nói. |
| 7 | 00:00:12,820 → 00:00:15,440 | 2.62 s | Trinh | Máy đó phải có bí kíp. Ra đây em chỉ. |
| 8 | 00:00:17,070 → 00:00:19,510 | 2.44 s | Trinh | Vỗ nhẹ bên hông ba cái. Nghe nó kêu chưa? |
| 9 | 00:00:19,730 → 00:00:20,970 | 1.24 s | Kiên | Chạy rồi! Em đúng là thần tượng. |
| 10 | 00:00:22,770 → 00:00:24,160 | 1.39 s | Kiên | Ủa? Sao nó không chịu dừng? |
| 11 | 00:00:24,380 → 00:00:25,970 | 1.59 s | Trinh | Vì anh bấm mười hai lần đó anh. |
| 12 | 00:00:26,190 → 00:00:27,520 | 1.33 s | Kiên (lời dẫn) | Mỗi bản hợp đồng dày ba mươi trang. |
| 13 | 00:00:27,740 → 00:00:28,950 | 1.21 s | Kiên (lời dẫn) | Tổng cộng ba trăm sáu mươi trang. |
| 14 | 00:00:29,180 → 00:00:31,140 | 1.96 s | Kiên | Trời ơi, giấu đi em! Sếp mà thấy là xong. |
| 15 | 00:00:31,360 → 00:00:34,170 | 2.81 s | Trinh | Nhanh lên anh, / em nghe tiếng sếp ngoài hành lang. |
| 16 | 00:00:35,900 → 00:00:37,610 | 1.71 s | Sếp | Kiên, hợp đồng in xong chưa em? |
| 17 | 00:00:37,830 → 00:00:39,190 | 1.36 s | Kiên | Dạ… xong rồi ạ. Hơi… nhiều ạ. |
| 18 | 00:00:39,410 → 00:00:40,163 | 0.75 s * | Sếp | Bao nhiêu bản? |
| 19 | 00:00:40,230 → 00:00:41,840 | 1.61 s | Kiên | Dạ… mười hai bản ạ. Em xin lỗi sếp. |
| 20 | 00:00:43,510 → 00:00:45,030 | 1.52 s | Sếp | Mười hai bản. Đúng số người họp. |
| 21 | 00:00:45,230 → 00:00:46,580 | 1.35 s | Sếp | Em chuẩn bị chu đáo đấy. |
| 22 | 00:00:46,820 → 00:00:49,420 | 2.60 s | Sếp | Lần trước thiếu bản, / cả phòng phải chụm đầu đọc chung. |
| 23 | 00:00:49,640 → 00:00:51,210 | 1.57 s | Kiên (lời dẫn) | Tôi không hề biết cuộc / họp có mười hai người. |
| 24 | 00:00:52,800 → 00:00:55,330 | 2.53 s | Sếp | Từ nay họp gì, / em lo in tài liệu giúp anh nhé. |
| 25 | 00:00:55,550 → 00:00:57,200 | 1.65 s | Kiên | Dạ… vâng ạ. Em sẽ cố gắng ạ. |
| 26 | 00:00:57,420 → 00:00:59,580 | 2.16 s | Sếp | Lần sau nhớ hỏi trước / có bao nhiêu người nhé. |
| 27 | 00:00:59,800 → 00:01:01,470 | 1.67 s | Kiên | Dạ, lần sau em bấm đúng số người ạ. |
| 28 | 00:01:01,690 → 00:01:03,280 | 1.59 s | Kiên (lời dẫn) | Thế là tôi thành người phụ trách máy in. |
| 29 | 00:01:03,480 → 00:01:05,380 | 1.90 s | Kiên (lời dẫn) | Lần nào in, / tôi cũng vỗ hông máy ba cái trước. |

\* Kéo dài hiển thị vào khoảng lặng sau câu cho đủ 0.8 s.

## Cần người xem và nghe (máy không kiểm được)

- [ ] Chính tả và dấu tiếng Việt từng câu. Máy chỉ so với kịch bản, không bắt được lỗi có sẵn trong kịch bản.
- [ ] Chữ khớp lời nghe được. TTS có thể đọc lệch hoặc nuốt chữ mà mốc thời gian vẫn đúng.
- [ ] Ngắt dòng đọc tự nhiên, không tách cụm từ.
- [ ] Mở `episodes/EP011/exports/EP011.mp4` bằng một trình phát (ví dụ VLC: Phụ đề → Thêm file phụ đề), nạp SRT, xem phụ đề hiện và ẩn đúng lúc.
- [ ] SRT không có nhãn người nói (video đã in phụ đề kèm nhãn). Quyết định có cần nhãn trong SRT không.
