# Phụ đề EP013: kiểm tra

File: `episodes/EP013/exports/EP013.srt` · hash `a021e2892de8bfca`

Tạo bằng `npm run episode:captions -- EP013` từ `episodes/EP013/script/timeline.json` (khoảng lời đo trên âm thanh thật của từng câu). Chữ đúng nguyên văn câu đã tạo giọng; chỉ thêm ngắt dòng.

## Kiểm tra tự động

- 36 cue · 0 lỗi · 3 cảnh báo.
- Quy tắc: tối đa 2 dòng, 42 ký tự mỗi dòng. Hiển thị tối thiểu 0.8 s: chỉ kéo vào khoảng lặng sau câu, không chồng câu sau, cách câu sau ít nhất 2 khung. Tốc độ đọc tối đa 20 ký tự/giây.
- Đã kiểm:
  - chữ = timeline = kịch bản;
  - mốc nằm trong thời lượng video; không chồng cue; độ dài cue;
  - ngắt dòng; Unicode NFC; khoảng trắng và dấu câu;
  - tên Kiên/Trinh; xưng hô theo quan hệ;
  - tiếng nói trong âm thanh của video nằm trong cue, không có đoạn nói nào thiếu phụ đề.

- **CẢNH BÁO** (cue 6): Tốc độ đọc 20.5 ký tự/giây > 20.
- **CẢNH BÁO** (cue 8): Tốc độ đọc 20.3 ký tự/giây > 20.
- **CẢNH BÁO** (cue 10): Tốc độ đọc 20.1 ký tự/giây > 20.
- **GHI CHÚ** (cue 11): Nhắc "sếp" khi nói với đồng nghiệp: "Anh chăm cây hay chăm sếp vậy?"
- **GHI CHÚ**: Âm thanh lấy từ video (episodes/EP013/exports/EP013.mp4, 87.91 s). Cue cuối kết thúc 86.570 s; video dài 87.900 s.

## Xưng hô (để đối chiếu nhanh)

- 2. Sếp: "Kiên này, từ hôm nay em chăm cây này giúp anh nhé."
- 3. Kiên → Sếp: "Dạ, cây cảnh thôi mà sếp, em lo được ạ."
- 4. Sếp: "Cây này theo anh từ ngày mở công ty đấy."
- 5. Sếp: "Mười hai năm rồi. Em chăm cẩn thận giúp anh nhé."
- 7. Trinh → Kiên: "Anh pha gì mà như pha thuốc bắc vậy?"
- 11. Trinh → Kiên: "Anh chăm cây hay chăm sếp vậy?"
- 12. Kiên → Trinh: "Cả hai. Cây chết là anh chết theo đó em."
- 13. Kiên → Trinh: "Em ơi, sao lá cứ vàng dần vậy? Anh chăm kỹ lắm mà."
- 14. Trinh → Kiên: "Anh ơi… đất ướt như ruộng lúa luôn."
- 15. Trinh → Kiên: "Cây bị úng nước rồi. Anh tưới nhiều quá đó."
- 16. Kiên → Trinh: "Vậy là… anh chăm nó tới chết hả?"
- 17. Trinh → Kiên: "Nói đúng hơn là anh tưới nó tới chết."
- 20. Trinh → Kiên: "Anh Kiên? Anh ôm cái gì vậy?"
- 21. Kiên → Trinh: "Cây… cây anh mang đi khám bệnh về."
- 22. Trinh → Kiên: "Khám ở đâu mà còn nguyên tem chợ hoa vậy anh?"
- 23. Kiên → Trinh: "Em giữ bí mật giùm anh nha. Năn nỉ đó."
- 26. Kiên → Sếp: "Dạ… chắc nhờ em cho nó nghe nhạc ạ."
- 27. Sếp: "Thế à. Em vào phòng họp gặp anh một lát nhé."
- 28. Sếp: "Anh hỏi thật nhé. Cây cũ đâu rồi em?"
- 29. Kiên → Sếp: "Dạ, em xin lỗi sếp. Em tưới nhiều quá, cây bị úng ạ."
- 30. Sếp: "Không sao. Em là người thứ ba thay cây đấy."
- 31. Kiên → Sếp: "Dạ? Vậy người thứ hai là ai ạ?"
- 32. Sếp: "Người thứ hai là anh."
- 33. Sếp: "Anh tưới mỗi ngày một ấm trà. Cây trụ được đúng một tháng."
- 34. Kiên → Sếp: "Vậy cây theo sếp từ ngày mở công ty là…"

## Toàn bộ cue

| # | Thời gian | Hiển thị | Người nói | Chữ (ngắt dòng bằng /) |
|---|---|---|---|---|
| 1 | 00:00:00,250 → 00:00:02,370 | 2.12 s | Kiên (lời dẫn) | Thứ Hai. Sếp gọi tôi đến / giao một nhiệm vụ đặc biệt. |
| 2 | 00:00:02,590 → 00:00:05,190 | 2.60 s | Sếp | Kiên này, từ hôm nay em / chăm cây này giúp anh nhé. |
| 3 | 00:00:05,410 → 00:00:07,270 | 1.86 s | Kiên | Dạ, cây cảnh thôi mà sếp, em lo được ạ. |
| 4 | 00:00:07,490 → 00:00:09,650 | 2.16 s | Sếp | Cây này theo anh từ ngày mở công ty đấy. |
| 5 | 00:00:09,870 → 00:00:12,360 | 2.49 s | Sếp | Mười hai năm rồi. / Em chăm cẩn thận giúp anh nhé. |
| 6 | 00:00:12,590 → 00:00:14,050 | 1.46 s | Kiên (lời dẫn) | Cái cây có thâm niên hơn tôi chín năm. |
| 7 | 00:00:15,820 → 00:00:17,710 | 1.89 s | Trinh | Anh pha gì mà như pha thuốc bắc vậy? |
| 8 | 00:00:17,930 → 00:00:19,950 | 2.02 s | Kiên | Nước dinh dưỡng cho cây. / Video dạy mỗi sáng một ly. |
| 9 | 00:00:20,170 → 00:00:21,150 | 0.98 s | Trinh | Còn cái loa kia? |
| 10 | 00:00:21,370 → 00:00:23,260 | 1.89 s | Kiên | Cho cây nghe nhạc. / Nghe nhạc cây mới lớn nhanh. |
| 11 | 00:00:23,480 → 00:00:25,430 | 1.95 s | Trinh | Anh chăm cây hay chăm sếp vậy? |
| 12 | 00:00:25,650 → 00:00:27,240 | 1.59 s | Kiên | Cả hai. Cây chết là anh chết theo đó em. |
| 13 | 00:00:29,220 → 00:00:31,300 | 2.08 s | Kiên | Em ơi, sao lá cứ vàng dần vậy? / Anh chăm kỹ lắm mà. |
| 14 | 00:00:31,520 → 00:00:33,430 | 1.91 s | Trinh | Anh ơi… đất ướt như ruộng lúa luôn. |
| 15 | 00:00:33,690 → 00:00:36,070 | 2.38 s | Trinh | Cây bị úng nước rồi. / Anh tưới nhiều quá đó. |
| 16 | 00:00:36,360 → 00:00:37,850 | 1.49 s | Kiên | Vậy là… anh chăm nó tới chết hả? |
| 17 | 00:00:38,070 → 00:00:40,370 | 2.30 s | Trinh | Nói đúng hơn là anh tưới nó tới chết. |
| 18 | 00:00:40,590 → 00:00:42,960 | 2.37 s | Kiên (lời dẫn) | Mười hai năm sống sót. / Gặp tôi được đúng ba tuần. |
| 19 | 00:00:43,180 → 00:00:45,290 | 2.11 s | Kiên (lời dẫn) | Bảy giờ sáng hôm sau, / tôi đến công ty sớm nhất. |
| 20 | 00:00:47,070 → 00:00:48,790 | 1.72 s | Trinh | Anh Kiên? Anh ôm cái gì vậy? |
| 21 | 00:00:49,010 → 00:00:50,420 | 1.41 s | Kiên | Cây… cây anh mang đi khám bệnh về. |
| 22 | 00:00:50,640 → 00:00:53,300 | 2.66 s | Trinh | Khám ở đâu mà còn nguyên / tem chợ hoa vậy anh? |
| 23 | 00:00:53,520 → 00:00:55,570 | 2.05 s | Kiên | Em giữ bí mật giùm anh nha. Năn nỉ đó. |
| 24 | 00:00:55,790 → 00:00:58,060 | 2.27 s | Trinh | Được. Mỗi sáng một ly trà sữa, size lớn. |
| 25 | 00:00:59,740 → 00:01:01,860 | 2.12 s | Sếp | Lạ nhỉ. Cây này… hôm nay xanh hơn hẳn. |
| 26 | 00:01:02,090 → 00:01:03,610 | 1.52 s | Kiên | Dạ… chắc nhờ em cho nó nghe nhạc ạ. |
| 27 | 00:01:03,830 → 00:01:06,210 | 2.38 s | Sếp | Thế à. Em vào phòng họp / gặp anh một lát nhé. |
| 28 | 00:01:06,430 → 00:01:08,370 | 1.94 s | Sếp | Anh hỏi thật nhé. Cây cũ đâu rồi em? |
| 29 | 00:01:08,590 → 00:01:10,930 | 2.34 s | Kiên | Dạ, em xin lỗi sếp. / Em tưới nhiều quá, cây bị úng ạ. |
| 30 | 00:01:11,150 → 00:01:13,510 | 2.36 s | Sếp | Không sao. / Em là người thứ ba thay cây đấy. |
| 31 | 00:01:13,730 → 00:01:15,010 | 1.28 s | Kiên | Dạ? Vậy người thứ hai là ai ạ? |
| 32 | 00:01:15,230 → 00:01:16,160 | 0.93 s | Sếp | Người thứ hai là anh. |
| 33 | 00:01:16,380 → 00:01:19,410 | 3.03 s | Sếp | Anh tưới mỗi ngày một ấm trà. / Cây trụ được đúng một tháng. |
| 34 | 00:01:19,630 → 00:01:21,240 | 1.61 s | Kiên | Vậy cây theo sếp từ ngày mở công ty là… |
| 35 | 00:01:21,460 → 00:01:24,120 | 2.66 s | Sếp | Là cái chậu. / Chậu thì đúng là từ ngày mở công ty. |
| 36 | 00:01:24,340 → 00:01:26,570 | 2.23 s | Kiên (lời dẫn) | Từ đó, cây sống rất khỏe. / Vì tôi không dám tưới nữa. |

\* Kéo dài hiển thị vào khoảng lặng sau câu cho đủ 0.8 s.

## Cần người xem và nghe (máy không kiểm được)

- [ ] Chính tả và dấu tiếng Việt từng câu. Máy chỉ so với kịch bản, không bắt được lỗi có sẵn trong kịch bản.
- [ ] Chữ khớp lời nghe được. TTS có thể đọc lệch hoặc nuốt chữ mà mốc thời gian vẫn đúng.
- [ ] Ngắt dòng đọc tự nhiên, không tách cụm từ.
- [ ] Mở `episodes/EP013/exports/EP013.mp4` bằng một trình phát (ví dụ VLC: Phụ đề → Thêm file phụ đề), nạp SRT, xem phụ đề hiện và ẩn đúng lúc.
- [ ] SRT không có nhãn người nói (video đã in phụ đề kèm nhãn). Quyết định có cần nhãn trong SRT không.
