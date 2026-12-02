# Phụ đề EP024: kiểm tra

File: `episodes/EP024/exports/EP024.srt` · hash `8ca0f7403237c819`

Tạo bằng `npm run episode:captions -- EP024` từ `episodes/EP024/script/timeline.json` (khoảng lời đo trên âm thanh thật của từng câu). Chữ đúng nguyên văn câu đã tạo giọng; chỉ thêm ngắt dòng.

## Kiểm tra tự động

- 30 cue · 0 lỗi · 1 cảnh báo.
- Quy tắc: tối đa 2 dòng, 42 ký tự mỗi dòng. Hiển thị tối thiểu 0.8 s: chỉ kéo vào khoảng lặng sau câu, không chồng câu sau, cách câu sau ít nhất 2 khung. Tốc độ đọc tối đa 20 ký tự/giây.
- Đã kiểm:
  - chữ = timeline = kịch bản;
  - mốc nằm trong thời lượng video; không chồng cue; độ dài cue;
  - ngắt dòng; Unicode NFC; khoảng trắng và dấu câu;
  - tên Kiên/Trinh; xưng hô theo quan hệ;
  - tiếng nói trong âm thanh của video nằm trong cue, không có đoạn nói nào thiếu phụ đề.

- **CẢNH BÁO** (cue 3): Tốc độ đọc 20.4 ký tự/giây > 20.
- **GHI CHÚ** (cue 7): Lời dài 0.74 s; giữ chữ trên màn hình 0.80 s (kéo vào khoảng lặng sau câu, không chồng câu sau).
- **GHI CHÚ** (cue 25): Lời dài 0.78 s; giữ chữ trên màn hình 0.80 s (kéo vào khoảng lặng sau câu, không chồng câu sau).
- **GHI CHÚ**: Âm thanh lấy từ video (episodes/EP024/exports/EP024.mp4, 74.17 s). Cue cuối kết thúc 72.640 s; video dài 74.167 s.

## Xưng hô (để đối chiếu nhanh)

- 2. Trinh → Kiên: "Anh ơi, em đang gửi file cho khách thì mất mạng."
- 3. Kiên → Trinh: "Cả phòng cũng vậy mà em."
- 4. Trinh → Kiên: "Anh phát wifi từ điện thoại được không? Anh xài 5G mà."
- 5. Kiên → Trinh: "Được chứ. Để anh bật lên."
- 7. Kiên → Trinh: "Tên mặc định đó em."
- 8. Trinh → Kiên: "Mặc định của hãng nào vậy anh?"
- 10. Trinh → Kiên: "Anh ơi, mật khẩu là gì? Cả phòng đang chờ."
- 11. Kiên → Trinh: "Anh viết ra giấy cho em nha."
- 14. Trinh → Kiên: "Anh… đặt mật khẩu này hồi nào vậy?"
- 17. Sếp: "Kiên, mật khẩu wifi của em là gì? Em đọc nhanh nhé."
- 18. Kiên → Sếp: "Dạ… hay để em gõ giúp sếp ạ?"
- 19. Sếp: "Không cần, anh gõ nhanh lắm. Em đọc đi."
- 20. Kiên → Sếp: "Dạ… chữ đầu tiên là chữ m…"
- 21. Sếp: "Đọc cả câu đi em. Khách đang chờ."
- 23. Kiên → Sếp: "Dạ… mai em nghỉ việc. Viết liền, không dấu ạ."
- 24. Sếp: "Mật khẩu này… em đặt từ bao giờ?"
- 25. Kiên → Sếp: "Dạ, ba năm trước ạ."
- 27. Sếp: "Anh cũng có một mật khẩu như thế. Mười năm rồi."
- 28. Kiên → Sếp: "Dạ… là gì vậy sếp?"

## Toàn bộ cue

| # | Thời gian | Hiển thị | Người nói | Chữ (ngắt dòng bằng /) |
|---|---|---|---|---|
| 1 | 00:00:01,900 → 00:00:03,720 | 1.82 s | Kiên (lời dẫn) | Mười giờ sáng, cả tòa nhà tôi mất wifi. |
| 2 | 00:00:03,940 → 00:00:06,460 | 2.52 s | Trinh | Anh ơi, em đang gửi file / cho khách thì mất mạng. |
| 3 | 00:00:06,680 → 00:00:07,610 | 0.93 s | Kiên | Cả phòng cũng vậy mà em. |
| 4 | 00:00:07,830 → 00:00:11,200 | 3.37 s | Trinh | Anh phát wifi từ điện thoại / được không? Anh xài 5G mà. |
| 5 | 00:00:11,420 → 00:00:12,690 | 1.27 s | Kiên | Được chứ. Để anh bật lên. |
| 6 | 00:00:14,690 → 00:00:15,840 | 1.15 s | Trinh | Kiên… đẹp trai… năm G? |
| 7 | 00:00:16,070 → 00:00:16,870 | 0.80 s * | Kiên | Tên mặc định đó em. |
| 8 | 00:00:17,030 → 00:00:18,480 | 1.45 s | Trinh | Mặc định của hãng nào vậy anh? |
| 9 | 00:00:19,910 → 00:00:21,720 | 1.81 s | Kiên (lời dẫn) | Đó chưa phải phần đáng / xấu hổ nhất của tôi. |
| 10 | 00:00:21,940 → 00:00:24,520 | 2.58 s | Trinh | Anh ơi, mật khẩu là gì? Cả phòng đang chờ. |
| 11 | 00:00:24,740 → 00:00:25,860 | 1.12 s | Kiên | Anh viết ra giấy cho em nha. |
| 12 | 00:00:26,080 → 00:00:27,460 | 1.38 s | Trinh | Sao không đọc luôn cho lẹ? |
| 13 | 00:00:27,680 → 00:00:29,320 | 1.64 s | Kiên | Đọc ra… dễ bị người khác nghe lén. |
| 14 | 00:00:31,300 → 00:00:33,020 | 1.72 s | Trinh | Anh… đặt mật khẩu này hồi nào vậy? |
| 15 | 00:00:33,240 → 00:00:35,560 | 2.32 s | Kiên (lời dẫn) | Tôi đặt nó từ ba năm trước. / Lúc đó tôi đang rất bực. |
| 16 | 00:00:37,410 → 00:00:40,330 | 2.92 s | Sếp | Ơ, mất mạng rồi. / Khách đang chờ trong phòng họp ảo. |
| 17 | 00:00:40,550 → 00:00:43,560 | 3.01 s | Sếp | Kiên, mật khẩu wifi của em là gì? / Em đọc nhanh nhé. |
| 18 | 00:00:43,780 → 00:00:45,090 | 1.31 s | Kiên | Dạ… hay để em gõ giúp sếp ạ? |
| 19 | 00:00:45,310 → 00:00:47,880 | 2.57 s | Sếp | Không cần, anh gõ nhanh lắm. Em đọc đi. |
| 20 | 00:00:48,100 → 00:00:49,450 | 1.35 s | Kiên | Dạ… chữ đầu tiên là chữ m… |
| 21 | 00:00:49,670 → 00:00:51,610 | 1.94 s | Sếp | Đọc cả câu đi em. Khách đang chờ. |
| 22 | 00:00:51,830 → 00:00:54,440 | 2.61 s | Kiên (lời dẫn) | Tôi nhắm mắt lại. / Ba năm nay tôi chưa nói câu này với ai. |
| 23 | 00:00:54,660 → 00:00:56,740 | 2.08 s | Kiên | Dạ… mai em nghỉ việc. / Viết liền, không dấu ạ. |
| 24 | 00:00:58,690 → 00:01:00,620 | 1.93 s | Sếp | Mật khẩu này… em đặt từ bao giờ? |
| 25 | 00:01:00,840 → 00:01:01,640 | 0.80 s * | Kiên | Dạ, ba năm trước ạ. |
| 26 | 00:01:01,840 → 00:01:03,960 | 2.12 s | Sếp | Ba năm rồi mà mai vẫn chưa tới nhỉ. |
| 27 | 00:01:04,180 → 00:01:06,840 | 2.66 s | Sếp | Anh cũng có một mật khẩu như thế. / Mười năm rồi. |
| 28 | 00:01:07,060 → 00:01:08,140 | 1.08 s | Kiên | Dạ… là gì vậy sếp? |
| 29 | 00:01:08,360 → 00:01:09,950 | 1.59 s | Sếp | Không nói được. Khách đang chờ. |
| 30 | 00:01:10,170 → 00:01:12,640 | 2.47 s | Kiên (lời dẫn) | Tôi mới biết: ở đây, / ai cũng có một ngày mai chưa tới. |

\* Kéo dài hiển thị vào khoảng lặng sau câu cho đủ 0.8 s.

## Cần người xem và nghe (máy không kiểm được)

- [ ] Chính tả và dấu tiếng Việt từng câu. Máy chỉ so với kịch bản, không bắt được lỗi có sẵn trong kịch bản.
- [ ] Chữ khớp lời nghe được. TTS có thể đọc lệch hoặc nuốt chữ mà mốc thời gian vẫn đúng.
- [ ] Ngắt dòng đọc tự nhiên, không tách cụm từ.
- [ ] Mở `episodes/EP024/exports/EP024.mp4` bằng một trình phát (ví dụ VLC: Phụ đề → Thêm file phụ đề), nạp SRT, xem phụ đề hiện và ẩn đúng lúc.
- [ ] SRT không có nhãn người nói (video đã in phụ đề kèm nhãn). Quyết định có cần nhãn trong SRT không.
