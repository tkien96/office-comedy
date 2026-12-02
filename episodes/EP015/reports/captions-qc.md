# Phụ đề EP015: kiểm tra

File: `episodes/EP015/exports/EP015.srt` · hash `83378d76f801cea7`

Tạo bằng `npm run episode:captions -- EP015` từ `episodes/EP015/script/timeline.json` (khoảng lời đo trên âm thanh thật của từng câu). Chữ đúng nguyên văn câu đã tạo giọng; chỉ thêm ngắt dòng.

## Kiểm tra tự động

- 37 cue · 0 lỗi · 5 cảnh báo.
- Quy tắc: tối đa 2 dòng, 42 ký tự mỗi dòng. Hiển thị tối thiểu 0.8 s: chỉ kéo vào khoảng lặng sau câu, không chồng câu sau, cách câu sau ít nhất 2 khung. Tốc độ đọc tối đa 20 ký tự/giây.
- Đã kiểm:
  - chữ = timeline = kịch bản;
  - mốc nằm trong thời lượng video; không chồng cue; độ dài cue;
  - ngắt dòng; Unicode NFC; khoảng trắng và dấu câu;
  - tên Kiên/Trinh; xưng hô theo quan hệ;
  - tiếng nói trong âm thanh của video nằm trong cue, không có đoạn nói nào thiếu phụ đề.

- **CẢNH BÁO** (cue 13): Tốc độ đọc 20.7 ký tự/giây > 20.
- **CẢNH BÁO** (cue 14): Tốc độ đọc 21.2 ký tự/giây > 20.
- **CẢNH BÁO** (cue 32): Hiển thị 0.79 s < 0.8 s (không kéo dài được vì sát câu sau).
- **GHI CHÚ** (cue 32): Lời dài 0.64 s; giữ chữ trên màn hình 0.79 s (kéo vào khoảng lặng sau câu, không chồng câu sau).
- **CẢNH BÁO** (cue 36): Tốc độ đọc 20.1 ký tự/giây > 20.
- **CẢNH BÁO** (cue 37): Tốc độ đọc 22.5 ký tự/giây > 20.
- **GHI CHÚ**: Âm thanh lấy từ video (episodes/EP015/exports/EP015.mp4, 86.27 s). Cue cuối kết thúc 84.930 s; video dài 86.267 s.

## Xưng hô (để đối chiếu nhanh)

- 3. Trinh → Kiên: "Anh Kiên, chiều nay chụp lại ảnh thẻ kìa."
- 4. Kiên → Trinh: "Lần này anh phải có một tấm thật đẹp."
- 5. Trinh → Kiên: "Ảnh thẻ thôi mà anh. Ai nhìn đâu."
- 7. Kiên → Trinh: "Em chấm giúp anh. Kiểu cười này được không?"
- 12. Trinh → Kiên: "Anh cứ làm mặt như lúc chạy deadline là được."
- 15. Trinh → Kiên: "Anh nhìn vào máy nha. Cười nhẹ thôi."
- 16. Kiên → Trinh: "Anh chớp mắt hả? Chụp lại đi em."
- 17. Trinh → Kiên: "Anh ơi, đừng căng thẳng. Thả lỏng nè."
- 18. Kiên → Trinh: "Anh thả lỏng lắm rồi mà…"
- 19. Trinh → Kiên: "Hết lượt chụp rồi anh. Ảnh ba là đẹp nhất đó."
- 21. Trinh → Kiên: "Ảnh đẹp quá anh. Có hồn ghê."
- 22. Kiên → Trinh: "Em nhịn cười thì nhịn cho kỹ giùm anh."
- 23. Trinh → Kiên: "Em có cười đâu. Em đang hắt hơi theo anh."
- 25. Kiên → Sếp: "Sếp ơi, em xin chụp lại ảnh thẻ được không ạ?"
- 26. Sếp: "Sao thế? Đưa anh xem nào."
- 28. Kiên → Sếp: "Dạ, có hồn quá nên em mất hồn luôn ạ."
- 29. Sếp: "Để anh suy nghĩ đã nhé."
- 31. Kiên → Sếp: "Sếp ơi… sao ảnh em lại lên bản tin ạ?"
- 32. Sếp: "Anh chọn đấy."
- 34. Kiên → Sếp: "Dạ… em chỉ đang hắt hơi thôi ạ."

## Toàn bộ cue

| # | Thời gian | Hiển thị | Người nói | Chữ (ngắt dòng bằng /) |
|---|---|---|---|---|
| 1 | 00:00:00,250 → 00:00:02,180 | 1.93 s | Kiên (lời dẫn) | Ảnh thẻ nhân viên của tôi / chụp từ ba năm trước. |
| 2 | 00:00:02,400 → 00:00:04,450 | 2.05 s | Kiên (lời dẫn) | Trong ảnh, tôi trông như / vừa bị gọi dậy giữa đêm. |
| 3 | 00:00:06,240 → 00:00:08,250 | 2.01 s | Trinh | Anh Kiên, chiều nay chụp lại ảnh thẻ kìa. |
| 4 | 00:00:08,470 → 00:00:09,990 | 1.52 s | Kiên | Lần này anh phải có một tấm thật đẹp. |
| 5 | 00:00:10,210 → 00:00:11,900 | 1.69 s | Trinh | Ảnh thẻ thôi mà anh. Ai nhìn đâu. |
| 6 | 00:00:12,120 → 00:00:13,580 | 1.46 s | Kiên | Cổng ra vào nhìn. Mỗi sáng hai lần. |
| 7 | 00:00:15,300 → 00:00:17,080 | 1.78 s | Kiên | Em chấm giúp anh. / Kiểu cười này được không? |
| 8 | 00:00:17,300 → 00:00:19,210 | 1.91 s | Trinh | Cười kiểu này giống đang nợ tiền ai. |
| 9 | 00:00:19,430 → 00:00:20,930 | 1.50 s | Kiên | Còn kiểu này? Tự tin, chuyên nghiệp. |
| 10 | 00:00:21,150 → 00:00:22,570 | 1.42 s | Trinh | Giống đang đi đòi nợ ai. |
| 11 | 00:00:22,790 → 00:00:24,500 | 1.71 s | Kiên | Vậy kiểu nào mới giống nhân viên chăm chỉ? |
| 12 | 00:00:24,740 → 00:00:27,190 | 2.45 s | Trinh | Anh cứ làm mặt như lúc / chạy deadline là được. |
| 13 | 00:00:27,420 → 00:00:29,500 | 2.08 s | Kiên (lời dẫn) | Tôi chưa từng biết mặt mình / lúc chạy deadline ra sao. |
| 14 | 00:00:29,730 → 00:00:31,850 | 2.12 s | Kiên (lời dẫn) | Ba giờ chiều, tôi bước vào phòng chụp. / Tức là phòng họp. |
| 15 | 00:00:32,070 → 00:00:33,960 | 1.89 s | Trinh | Anh nhìn vào máy nha. Cười nhẹ thôi. |
| 16 | 00:00:35,340 → 00:00:36,780 | 1.44 s | Kiên | Anh chớp mắt hả? Chụp lại đi em. |
| 17 | 00:00:38,170 → 00:00:40,340 | 2.17 s | Trinh | Anh ơi, đừng căng thẳng. Thả lỏng nè. |
| 18 | 00:00:40,560 → 00:00:41,540 | 0.98 s | Kiên | Anh thả lỏng lắm rồi mà… |
| 19 | 00:00:43,140 → 00:00:45,890 | 2.75 s | Trinh | Hết lượt chụp rồi anh. / Ảnh ba là đẹp nhất đó. |
| 20 | 00:00:46,110 → 00:00:47,860 | 1.75 s | Kiên (lời dẫn) | Sáng hôm sau, tôi đi làm với tấm thẻ mới. |
| 21 | 00:00:49,650 → 00:00:51,310 | 1.66 s | Trinh | Ảnh đẹp quá anh. Có hồn ghê. |
| 22 | 00:00:51,530 → 00:00:53,150 | 1.62 s | Kiên | Em nhịn cười thì nhịn cho kỹ giùm anh. |
| 23 | 00:00:53,370 → 00:00:55,590 | 2.22 s | Trinh | Em có cười đâu. Em đang hắt hơi theo anh. |
| 24 | 00:00:55,810 → 00:00:58,130 | 2.32 s | Kiên (lời dẫn) | Mỗi sáng hai lần, / cổng ra vào chào tôi bằng tấm ảnh đó. |
| 25 | 00:00:58,350 → 00:01:00,300 | 1.95 s | Kiên | Sếp ơi, em xin chụp lại / ảnh thẻ được không ạ? |
| 26 | 00:01:00,520 → 00:01:01,830 | 1.31 s | Sếp | Sao thế? Đưa anh xem nào. |
| 27 | 00:01:03,610 → 00:01:04,900 | 1.29 s | Sếp | Ảnh này… có hồn đấy. |
| 28 | 00:01:05,120 → 00:01:06,740 | 1.62 s | Kiên | Dạ, có hồn quá nên em mất hồn luôn ạ. |
| 29 | 00:01:06,960 → 00:01:08,100 | 1.14 s | Sếp | Để anh suy nghĩ đã nhé. |
| 30 | 00:01:08,320 → 00:01:10,200 | 1.88 s | Kiên (lời dẫn) | Ba ngày sau, / tôi lại đi thang máy cùng sếp. |
| 31 | 00:01:12,210 → 00:01:13,920 | 1.71 s | Kiên | Sếp ơi… sao ảnh em lại lên bản tin ạ? |
| 32 | 00:01:14,140 → 00:01:14,933 | 0.79 s * | Sếp | Anh chọn đấy. |
| 33 | 00:01:15,000 → 00:01:17,500 | 2.50 s | Sếp | Đây là ảnh duy nhất trông / như đang làm việc hết sức. |
| 34 | 00:01:17,720 → 00:01:18,970 | 1.25 s | Kiên | Dạ… em chỉ đang hắt hơi thôi ạ. |
| 35 | 00:01:19,190 → 00:01:21,550 | 2.36 s | Sếp | Thì đấy. Làm gì cũng phải hết sức chứ. |
| 36 | 00:01:21,780 → 00:01:23,420 | 1.64 s | Kiên (lời dẫn) | Từ hôm đó, tôi không xin chụp lại ảnh nữa. |
| 37 | 00:01:23,640 → 00:01:24,930 | 1.29 s | Kiên (lời dẫn) | Tôi chuyển sang tập hắt hơi cho đẹp. |

\* Kéo dài hiển thị vào khoảng lặng sau câu cho đủ 0.8 s.

## Cần người xem và nghe (máy không kiểm được)

- [ ] Chính tả và dấu tiếng Việt từng câu. Máy chỉ so với kịch bản, không bắt được lỗi có sẵn trong kịch bản.
- [ ] Chữ khớp lời nghe được. TTS có thể đọc lệch hoặc nuốt chữ mà mốc thời gian vẫn đúng.
- [ ] Ngắt dòng đọc tự nhiên, không tách cụm từ.
- [ ] Mở `episodes/EP015/exports/EP015.mp4` bằng một trình phát (ví dụ VLC: Phụ đề → Thêm file phụ đề), nạp SRT, xem phụ đề hiện và ẩn đúng lúc.
- [ ] SRT không có nhãn người nói (video đã in phụ đề kèm nhãn). Quyết định có cần nhãn trong SRT không.
