# Phụ đề EP022: kiểm tra

File: `episodes/EP022/exports/EP022.srt` · hash `3b55fc585d0ae3ea`

Tạo bằng `npm run episode:captions -- EP022` từ `episodes/EP022/script/timeline.json` (khoảng lời đo trên âm thanh thật của từng câu). Chữ đúng nguyên văn câu đã tạo giọng; chỉ thêm ngắt dòng.

## Kiểm tra tự động

- 26 cue · 0 lỗi · 2 cảnh báo.
- Quy tắc: tối đa 2 dòng, 42 ký tự mỗi dòng. Hiển thị tối thiểu 0.8 s: chỉ kéo vào khoảng lặng sau câu, không chồng câu sau, cách câu sau ít nhất 2 khung. Tốc độ đọc tối đa 20 ký tự/giây.
- Đã kiểm:
  - chữ = timeline = kịch bản;
  - mốc nằm trong thời lượng video; không chồng cue; độ dài cue;
  - ngắt dòng; Unicode NFC; khoảng trắng và dấu câu;
  - tên Kiên/Trinh; xưng hô theo quan hệ;
  - tiếng nói trong âm thanh của video nằm trong cue, không có đoạn nói nào thiếu phụ đề.

- **CẢNH BÁO** (cue 7): Tốc độ đọc 23.2 ký tự/giây > 20.
- **CẢNH BÁO** (cue 11): Tốc độ đọc 20.8 ký tự/giây > 20.
- **GHI CHÚ** (cue 15): Lời dài 0.43 s; giữ chữ trên màn hình 0.80 s (kéo vào khoảng lặng sau câu, không chồng câu sau).
- **GHI CHÚ**: Âm thanh lấy từ video (episodes/EP022/exports/EP022.mp4, 74.70 s). Cue cuối kết thúc 73.150 s; video dài 74.700 s.

## Xưng hô (để đối chiếu nhanh)

- 1. Sếp: "Từ mai các em không cần quẹt thẻ nữa nhé."
- 3. Kiên → Sếp: "Hiện đại quá sếp. Máy học mặt tụi em từ đâu vậy ạ?"
- 7. Kiên → Trinh: "Chắc tại anh chưa cười."
- 8. Trinh → Kiên: "Anh ơi, phía sau có mười người đang xếp hàng đó."
- 10. Trinh → Kiên: "Máy học từ ảnh thẻ mà. Ảnh thẻ của anh là tấm nào?"
- 12. Trinh → Kiên: "Tấm anh đang hắt hơi đó hả?"
- 14. Trinh → Kiên: "Vậy thì anh phải tự nhiên giống y vậy."
- 19. Trinh → Kiên: "Cả phòng tưởng anh bị cúm nặng lắm đó."
- 20. Kiên → Trinh: "Anh khỏe mà. Anh chỉ đang đi làm thôi."
- 21. Trinh → Kiên: "Chị kế toán còn hỏi có cần cho anh làm ở nhà không."
- 23. Kiên → Sếp: "Dạ sếp, ảnh thẻ của sếp chụp lúc nào ạ?"
- 24. Sếp: "Hôm đi công tác. Anh đang ăn sáng thì nhân sự chụp."

## Toàn bộ cue

| # | Thời gian | Hiển thị | Người nói | Chữ (ngắt dòng bằng /) |
|---|---|---|---|---|
| 1 | 00:00:01,660 → 00:00:03,950 | 2.29 s | Sếp | Từ mai các em không cần quẹt thẻ nữa nhé. |
| 2 | 00:00:04,170 → 00:00:06,310 | 2.14 s | Sếp | Cứ nhìn vào máy là xong. Nhanh, chính xác. |
| 3 | 00:00:06,530 → 00:00:08,700 | 2.17 s | Kiên | Hiện đại quá sếp. / Máy học mặt tụi em từ đâu vậy ạ? |
| 4 | 00:00:08,920 → 00:00:11,600 | 2.68 s | Sếp | Từ ảnh thẻ nhân viên. / Phòng nhân sự nạp sẵn rồi. |
| 5 | 00:00:11,820 → 00:00:13,410 | 1.59 s | Kiên (lời dẫn) | Lúc đó tôi chưa thấy có gì đáng lo. |
| 6 | 00:00:15,030 → 00:00:16,780 | 1.75 s | Trinh | Nhanh thiệt. Chưa tới một giây luôn. |
| 7 | 00:00:18,390 → 00:00:19,210 | 0.82 s | Kiên | Chắc tại anh chưa cười. |
| 8 | 00:00:21,210 → 00:00:23,910 | 2.70 s | Trinh | Anh ơi, phía sau có mười / người đang xếp hàng đó. |
| 9 | 00:00:24,140 → 00:00:26,150 | 2.01 s | Kiên (lời dẫn) | Sáng đó tôi chấm công / bằng sổ tay của bảo vệ. |
| 10 | 00:00:26,370 → 00:00:29,350 | 2.98 s | Trinh | Máy học từ ảnh thẻ mà. / Ảnh thẻ của anh là tấm nào? |
| 11 | 00:00:29,610 → 00:00:30,570 | 0.96 s | Kiên | Tấm chụp lại lần thứ năm. |
| 12 | 00:00:30,790 → 00:00:32,230 | 1.44 s | Trinh | Tấm anh đang hắt hơi đó hả? |
| 13 | 00:00:34,070 → 00:00:35,840 | 1.77 s | Kiên | Phòng nhân sự nói tấm / đó nhìn tự nhiên nhất. |
| 14 | 00:00:36,060 → 00:00:38,080 | 2.02 s | Trinh | Vậy thì anh phải tự nhiên giống y vậy. |
| 15 | 00:00:39,660 → 00:00:40,460 | 0.80 s * | Kiên | Hắt… xì! |
| 16 | 00:00:41,860 → 00:00:43,100 | 1.24 s | Trinh | Trời ơi, được thiệt luôn. |
| 17 | 00:00:43,320 → 00:00:45,380 | 2.06 s | Kiên (lời dẫn) | Anh bảo vệ nhìn tôi rất lâu. / Tôi gật đầu chào lại. |
| 18 | 00:00:45,600 → 00:00:47,430 | 1.83 s | Kiên (lời dẫn) | Cả tuần đó, / sáng nào tôi cũng hắt hơi ở cổng. |
| 19 | 00:00:49,450 → 00:00:51,590 | 2.14 s | Trinh | Cả phòng tưởng anh bị cúm nặng lắm đó. |
| 20 | 00:00:51,810 → 00:00:53,420 | 1.61 s | Kiên | Anh khỏe mà. Anh chỉ đang đi làm thôi. |
| 21 | 00:00:53,640 → 00:00:56,490 | 2.85 s | Trinh | Chị kế toán còn hỏi có cần / cho anh làm ở nhà không. |
| 22 | 00:00:58,270 → 00:00:59,680 | 1.41 s | Sếp | Ơ… máy này hỏng rồi à? |
| 23 | 00:00:59,900 → 00:01:01,910 | 2.01 s | Kiên | Dạ sếp, ảnh thẻ của sếp chụp lúc nào ạ? |
| 24 | 00:01:02,130 → 00:01:04,820 | 2.69 s | Sếp | Hôm đi công tác. / Anh đang ăn sáng thì nhân sự chụp. |
| 25 | 00:01:09,820 → 00:01:11,750 | 1.93 s | Kiên (lời dẫn) | Từ đó, sáng nào tới cổng tôi cũng hắt hơi. |
| 26 | 00:01:11,970 → 00:01:13,150 | 1.18 s | Kiên (lời dẫn) | Còn sếp tôi thì ăn bánh mì. |

\* Kéo dài hiển thị vào khoảng lặng sau câu cho đủ 0.8 s.

## Cần người xem và nghe (máy không kiểm được)

- [ ] Chính tả và dấu tiếng Việt từng câu. Máy chỉ so với kịch bản, không bắt được lỗi có sẵn trong kịch bản.
- [ ] Chữ khớp lời nghe được. TTS có thể đọc lệch hoặc nuốt chữ mà mốc thời gian vẫn đúng.
- [ ] Ngắt dòng đọc tự nhiên, không tách cụm từ.
- [ ] Mở `episodes/EP022/exports/EP022.mp4` bằng một trình phát (ví dụ VLC: Phụ đề → Thêm file phụ đề), nạp SRT, xem phụ đề hiện và ẩn đúng lúc.
- [ ] SRT không có nhãn người nói (video đã in phụ đề kèm nhãn). Quyết định có cần nhãn trong SRT không.
