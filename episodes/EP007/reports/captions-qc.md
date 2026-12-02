# Phụ đề EP007: kiểm tra

File: `episodes/EP007/exports/EP007.srt` · hash `86cb554b533edad7`

Tạo bằng `npm run episode:captions -- EP007` từ `episodes/EP007/script/timeline.json` (khoảng lời đo trên âm thanh thật của từng câu). Chữ đúng nguyên văn câu đã tạo giọng; chỉ thêm ngắt dòng.

## Kiểm tra tự động

- 31 cue · 0 lỗi · 6 cảnh báo.
- Quy tắc: tối đa 2 dòng, 42 ký tự mỗi dòng. Hiển thị tối thiểu 0.8 s: chỉ kéo vào khoảng lặng sau câu, không chồng câu sau, cách câu sau ít nhất 2 khung. Tốc độ đọc tối đa 20 ký tự/giây.
- Đã kiểm:
  - chữ = timeline = kịch bản;
  - mốc nằm trong thời lượng video; không chồng cue; độ dài cue;
  - ngắt dòng; Unicode NFC; khoảng trắng và dấu câu;
  - tên Kiên/Trinh; xưng hô theo quan hệ;
  - tiếng nói trong âm thanh của video nằm trong cue, không có đoạn nói nào thiếu phụ đề.

- **CẢNH BÁO** (cue 1): Tốc độ đọc 22.0 ký tự/giây > 20.
- **CẢNH BÁO** (cue 11): Tốc độ đọc 21.6 ký tự/giây > 20.
- **CẢNH BÁO** (cue 19): Tốc độ đọc 21.2 ký tự/giây > 20.
- **CẢNH BÁO** (cue 20): Tốc độ đọc 21.8 ký tự/giây > 20.
- **GHI CHÚ** (cue 22): Lời dài 0.76 s; giữ chữ trên màn hình 0.80 s (kéo vào khoảng lặng sau câu, không chồng câu sau).
- **CẢNH BÁO** (cue 22): Tốc độ đọc 21.3 ký tự/giây > 20.
- **GHI CHÚ** (cue 27): Lời dài 0.69 s; giữ chữ trên màn hình 0.80 s (kéo vào khoảng lặng sau câu, không chồng câu sau).
- **CẢNH BÁO** (cue 30): Tốc độ đọc 20.2 ký tự/giây > 20.
- **GHI CHÚ** (cue 2): Nhắc "sếp" khi nói với đồng nghiệp: "Anh ơi, hôm nay sinh nhật sếp đó."
- **GHI CHÚ** (cue 5): Nhắc "sếp" khi nói với đồng nghiệp: "Tại anh hiền. Anh làm gì sếp cũng không nghi."
- **GHI CHÚ** (cue 12): Nhắc "sếp" khi nói với đồng nghiệp: "Năm giờ thổi nến. Anh giữ sếp ở phòng họp tới lúc đó nha."
- **GHI CHÚ**: Âm thanh lấy từ video (episodes/EP007/exports/EP007.mp4, 72.70 s). Cue cuối kết thúc 71.370 s; video dài 72.700 s.

## Xưng hô (để đối chiếu nhanh)

- 2. Trinh → Kiên: "Anh ơi, hôm nay sinh nhật sếp đó."
- 3. Trinh → Kiên: "Mình làm bất ngờ nha. Anh lo bánh kem."
- 4. Kiên → Trinh: "Sao lại là anh lo bánh?"
- 5. Trinh → Kiên: "Tại anh hiền. Anh làm gì sếp cũng không nghi."
- 7. Sếp: "Kiên đấy à? Em giấu gì sau lưng thế?"
- 8. Kiên → Sếp: "Dạ… em đang nghiên cứu quy trình bánh kem ạ."
- 10. Trinh → Kiên: "Thiệp nè anh. Cả phòng ký rồi, còn mỗi anh."
- 12. Trinh → Kiên: "Năm giờ thổi nến. Anh giữ sếp ở phòng họp tới lúc đó nha."
- 13. Kiên → Trinh: "Giữ bằng cách nào em?"
- 14. Trinh → Kiên: "Anh tự nghĩ đi. Anh giỏi mà."
- 15. Kiên → Sếp: "Dạ sếp, em xin mở một cuộc họp khẩn ạ."
- 17. Kiên → Sếp: "Dạ… về quy trình tổ chức họp khẩn ạ."
- 18. Sếp: "Hay đấy. Em trình bày đi, anh nghe."
- 21. Sếp: "Năm giờ rồi đấy. Mình ra pantry đi em."
- 22. Kiên → Sếp: "Mừng sinh nhật sếp ạ!"
- 23. Sếp: "Sinh nhật anh tháng Ba cơ mà."
- 24. Sếp: "Hôm nay là sinh nhật em đấy, Kiên."
- 25. Trinh → Kiên: "Chúc mừng sinh nhật anh!"
- 26. Trinh → Kiên: "Tấm thiệp trong áo anh là cả phòng viết cho anh đó."
- 28. Trinh → Kiên: "Anh tự mua, tự cắm nến, tự bưng ra luôn."
- 29. Trinh → Kiên: "Tiết kiệm cho tụi em quá trời."

## Toàn bộ cue

| # | Thời gian | Hiển thị | Người nói | Chữ (ngắt dòng bằng /) |
|---|---|---|---|---|
| 1 | 00:00:00,250 → 00:00:02,160 | 1.91 s | Kiên (lời dẫn) | Sáng nay, Trinh giao cho / tôi một nhiệm vụ tuyệt mật. |
| 2 | 00:00:03,430 → 00:00:05,460 | 2.03 s | Trinh | Anh ơi, hôm nay sinh nhật sếp đó. |
| 3 | 00:00:05,670 → 00:00:07,750 | 2.08 s | Trinh | Mình làm bất ngờ nha. Anh lo bánh kem. |
| 4 | 00:00:07,970 → 00:00:08,920 | 0.95 s | Kiên | Sao lại là anh lo bánh? |
| 5 | 00:00:09,140 → 00:00:11,580 | 2.44 s | Trinh | Tại anh hiền. / Anh làm gì sếp cũng không nghi. |
| 6 | 00:00:11,800 → 00:00:12,700 | 0.90 s | Kiên | Ờ… nghe cũng có lý. |
| 7 | 00:00:14,220 → 00:00:16,300 | 2.08 s | Sếp | Kiên đấy à? Em giấu gì sau lưng thế? |
| 8 | 00:00:16,520 → 00:00:18,380 | 1.86 s | Kiên | Dạ… em đang nghiên cứu / quy trình bánh kem ạ. |
| 9 | 00:00:18,600 → 00:00:20,850 | 2.25 s | Sếp | Quy trình à? Tốt. Nhớ ghi lại số liệu nhé. |
| 10 | 00:00:22,230 → 00:00:24,940 | 2.71 s | Trinh | Thiệp nè anh. / Cả phòng ký rồi, còn mỗi anh. |
| 11 | 00:00:26,420 → 00:00:28,090 | 1.67 s | Kiên (lời dẫn) | Tôi chưa bao giờ nhanh / tay như vậy trong đời. |
| 12 | 00:00:28,310 → 00:00:31,910 | 3.60 s | Trinh | Năm giờ thổi nến. / Anh giữ sếp ở phòng họp tới lúc đó nha. |
| 13 | 00:00:32,140 → 00:00:33,010 | 0.87 s | Kiên | Giữ bằng cách nào em? |
| 14 | 00:00:33,230 → 00:00:34,760 | 1.53 s | Trinh | Anh tự nghĩ đi. Anh giỏi mà. |
| 15 | 00:00:34,980 → 00:00:36,830 | 1.85 s | Kiên | Dạ sếp, em xin mở một cuộc họp khẩn ạ. |
| 16 | 00:00:37,050 → 00:00:38,580 | 1.53 s | Sếp | Khẩn à? Chủ đề gì thế? |
| 17 | 00:00:38,810 → 00:00:40,400 | 1.59 s | Kiên | Dạ… về quy trình tổ chức họp khẩn ạ. |
| 18 | 00:00:40,620 → 00:00:42,640 | 2.02 s | Sếp | Hay đấy. Em trình bày đi, anh nghe. |
| 19 | 00:00:44,320 → 00:00:45,360 | 1.04 s | Kiên (lời dẫn) | Tôi nói liền mười lăm phút. |
| 20 | 00:00:45,560 → 00:00:46,980 | 1.42 s | Kiên (lời dẫn) | Chính tôi cũng không biết mình nói gì. |
| 21 | 00:00:47,200 → 00:00:49,490 | 2.29 s | Sếp | Năm giờ rồi đấy. Mình ra pantry đi em. |
| 22 | 00:00:51,020 → 00:00:51,820 | 0.80 s * | Kiên | Mừng sinh nhật sếp ạ! |
| 23 | 00:00:52,000 → 00:00:53,370 | 1.37 s | Sếp | Sinh nhật anh tháng Ba cơ mà. |
| 24 | 00:00:53,570 → 00:00:55,260 | 1.69 s | Sếp | Hôm nay là sinh nhật em đấy, Kiên. |
| 25 | 00:00:56,780 → 00:00:57,900 | 1.12 s | Trinh | Chúc mừng sinh nhật anh! |
| 26 | 00:00:58,110 → 00:01:00,460 | 2.35 s | Trinh | Tấm thiệp trong áo anh là / cả phòng viết cho anh đó. |
| 27 | 00:01:00,760 → 00:01:01,560 | 0.80 s * | Kiên | Vậy… cái bánh này… |
| 28 | 00:01:01,670 → 00:01:04,070 | 2.40 s | Trinh | Anh tự mua, tự cắm nến, tự bưng ra luôn. |
| 29 | 00:01:04,290 → 00:01:05,970 | 1.68 s | Trinh | Tiết kiệm cho tụi em quá trời. |
| 30 | 00:01:07,570 → 00:01:09,450 | 1.88 s | Kiên (lời dẫn) | Năm nay tôi tự tổ chức / sinh nhật cho chính mình. |
| 31 | 00:01:09,650 → 00:01:11,370 | 1.72 s | Kiên (lời dẫn) | Và đó là lần sinh nhật vui nhất của tôi. |

\* Kéo dài hiển thị vào khoảng lặng sau câu cho đủ 0.8 s.

## Cần người xem và nghe (máy không kiểm được)

- [ ] Chính tả và dấu tiếng Việt từng câu. Máy chỉ so với kịch bản, không bắt được lỗi có sẵn trong kịch bản.
- [ ] Chữ khớp lời nghe được. TTS có thể đọc lệch hoặc nuốt chữ mà mốc thời gian vẫn đúng.
- [ ] Ngắt dòng đọc tự nhiên, không tách cụm từ.
- [ ] Mở `episodes/EP007/exports/EP007.mp4` bằng một trình phát (ví dụ VLC: Phụ đề → Thêm file phụ đề), nạp SRT, xem phụ đề hiện và ẩn đúng lúc.
- [ ] SRT không có nhãn người nói (video đã in phụ đề kèm nhãn). Quyết định có cần nhãn trong SRT không.
