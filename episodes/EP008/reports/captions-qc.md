# Phụ đề EP008: kiểm tra

File: `episodes/EP008/exports/EP008.srt` · hash `e66f0db9e4cd9fac`

Tạo bằng `npm run episode:captions -- EP008` từ `episodes/EP008/script/timeline.json` (khoảng lời đo trên âm thanh thật của từng câu). Chữ đúng nguyên văn câu đã tạo giọng; chỉ thêm ngắt dòng.

## Kiểm tra tự động

- 28 cue · 0 lỗi · 4 cảnh báo.
- Quy tắc: tối đa 2 dòng, 42 ký tự mỗi dòng. Hiển thị tối thiểu 0.8 s: chỉ kéo vào khoảng lặng sau câu, không chồng câu sau, cách câu sau ít nhất 2 khung. Tốc độ đọc tối đa 20 ký tự/giây.
- Đã kiểm:
  - chữ = timeline = kịch bản;
  - mốc nằm trong thời lượng video; không chồng cue; độ dài cue;
  - ngắt dòng; Unicode NFC; khoảng trắng và dấu câu;
  - tên Kiên/Trinh; xưng hô theo quan hệ;
  - tiếng nói trong âm thanh của video nằm trong cue, không có đoạn nói nào thiếu phụ đề.

- **CẢNH BÁO** (cue 2): Tốc độ đọc 20.7 ký tự/giây > 20.
- **CẢNH BÁO** (cue 6): Hiển thị 0.67 s < 0.8 s (không kéo dài được vì sát câu sau).
- **GHI CHÚ** (cue 6): Lời dài 0.52 s; giữ chữ trên màn hình 0.67 s (kéo vào khoảng lặng sau câu, không chồng câu sau).
- **CẢNH BÁO** (cue 16): Tốc độ đọc 20.1 ký tự/giây > 20.
- **CẢNH BÁO** (cue 17): Tốc độ đọc 21.7 ký tự/giây > 20.
- **GHI CHÚ** (cue 10): Nhắc "sếp" khi nói với đồng nghiệp: "Anh ơi, em làm vỡ cốc mà sếp thả tim nè."
- **GHI CHÚ** (cue 11): Nhắc "sếp" khi nói với đồng nghiệp: "Chắc sếp… thích cái cốc mới?"
- **GHI CHÚ** (cue 12): Nhắc "sếp" khi nói với đồng nghiệp: "Ủa? Báo cáo lỗi mà sếp cười?"
- **GHI CHÚ** (cue 13): Nhắc "sếp" khi nói với đồng nghiệp: "Anh dạy sếp kiểu gì vậy?"
- **GHI CHÚ** (cue 15): Nhắc "sếp" khi nói với đồng nghiệp: "Vậy là sếp vui vì báo cáo của anh lỗi."
- **GHI CHÚ**: Âm thanh lấy từ video (episodes/EP008/exports/EP008.mp4, 63.85 s). Cue cuối kết thúc 62.610 s; video dài 63.833 s.

## Xưng hô (để đối chiếu nhanh)

- 3. Sếp: "Kiên này, dạy anh cách thả cảm xúc trong nhóm chat."
- 4. Kiên → Sếp: "Dạ dễ lắm sếp. Nhấn giữ tin nhắn, rồi chọn biểu tượng."
- 6. Kiên → Sếp: "Dạ là thích ạ."
- 8. Kiên → Sếp: "Dạ là buồn cười quá ạ."
- 10. Trinh → Kiên: "Anh ơi, em làm vỡ cốc mà sếp thả tim nè."
- 13. Trinh → Kiên: "Anh dạy sếp kiểu gì vậy?"
- 14. Kiên → Trinh: "Anh dạy đúng mà! Tim là thích, cười là vui."
- 15. Trinh → Kiên: "Vậy là sếp vui vì báo cáo của anh lỗi."
- 18. Kiên → Sếp: "Dạ sếp, mặt cười không hợp với mọi tin đâu ạ."
- 19. Sếp: "Thế à? Anh tưởng nó là thân thiện."
- 20. Kiên → Sếp: "Dạ, tin buồn thì nên thả mặt buồn ạ."
- 21. Sếp: "Hiểu rồi. Để anh xin lỗi cả nhóm cho đàng hoàng."
- 22. Trinh → Kiên: "Anh ơi… cuối tin xin lỗi có cái mặt cười kìa."
- 23. Kiên → Trinh: "Trời ơi. Anh dạy lại từ đầu vậy."
- 25. Sếp: "Anh cố ý đấy. Cho cả phòng cười một cái."
- 26. Kiên → Sếp: "Dạ… sếp học nhanh hơn em tưởng ạ."

## Toàn bộ cue

| # | Thời gian | Hiển thị | Người nói | Chữ (ngắt dòng bằng /) |
|---|---|---|---|---|
| 1 | 00:00:00,250 → 00:00:01,940 | 1.69 s | Kiên (lời dẫn) | Sếp tôi giỏi số liệu, giỏi quy trình. |
| 2 | 00:00:02,140 → 00:00:04,170 | 2.03 s | Kiên (lời dẫn) | Nhưng chưa từng thả một cảm / xúc nào trong nhóm chat. |
| 3 | 00:00:05,440 → 00:00:08,150 | 2.71 s | Sếp | Kiên này, dạy anh cách thả / cảm xúc trong nhóm chat. |
| 4 | 00:00:08,370 → 00:00:10,720 | 2.35 s | Kiên | Dạ dễ lắm sếp. Nhấn giữ tin nhắn, / rồi chọn biểu tượng. |
| 5 | 00:00:10,940 → 00:00:11,800 | 0.86 s | Sếp | Trái tim là gì? |
| 6 | 00:00:12,020 → 00:00:12,693 | 0.67 s * | Kiên | Dạ là thích ạ. |
| 7 | 00:00:12,760 → 00:00:14,090 | 1.33 s | Sếp | Thế cái mặt cười chảy nước mắt? |
| 8 | 00:00:14,310 → 00:00:15,210 | 0.90 s | Kiên | Dạ là buồn cười quá ạ. |
| 9 | 00:00:15,430 → 00:00:17,230 | 1.80 s | Sếp | Hay đấy. Nhanh hơn gõ chữ nhiều. |
| 10 | 00:00:18,910 → 00:00:21,500 | 2.59 s | Trinh | Anh ơi, em làm vỡ cốc mà sếp thả tim nè. |
| 11 | 00:00:21,730 → 00:00:23,050 | 1.32 s | Kiên | Chắc sếp… thích cái cốc mới? |
| 12 | 00:00:24,730 → 00:00:26,080 | 1.35 s | Kiên | Ủa? Báo cáo lỗi mà sếp cười? |
| 13 | 00:00:26,310 → 00:00:27,650 | 1.34 s | Trinh | Anh dạy sếp kiểu gì vậy? |
| 14 | 00:00:27,870 → 00:00:29,680 | 1.81 s | Kiên | Anh dạy đúng mà! / Tim là thích, cười là vui. |
| 15 | 00:00:29,900 → 00:00:32,100 | 2.20 s | Trinh | Vậy là sếp vui vì báo cáo của anh lỗi. |
| 16 | 00:00:32,320 → 00:00:34,310 | 1.99 s | Kiên (lời dẫn) | Trong một buổi sáng, / sếp thả hai mươi bảy cảm xúc. |
| 17 | 00:00:34,530 → 00:00:35,590 | 1.06 s | Kiên (lời dẫn) | Đúng chỗ được khoảng ba cái. |
| 18 | 00:00:36,910 → 00:00:38,910 | 2.00 s | Kiên | Dạ sếp, mặt cười không / hợp với mọi tin đâu ạ. |
| 19 | 00:00:39,130 → 00:00:40,820 | 1.69 s | Sếp | Thế à? Anh tưởng nó là thân thiện. |
| 20 | 00:00:41,040 → 00:00:42,500 | 1.46 s | Kiên | Dạ, tin buồn thì nên thả mặt buồn ạ. |
| 21 | 00:00:42,720 → 00:00:45,670 | 2.95 s | Sếp | Hiểu rồi. Để anh xin lỗi / cả nhóm cho đàng hoàng. |
| 22 | 00:00:47,650 → 00:00:50,280 | 2.63 s | Trinh | Anh ơi… cuối tin xin lỗi / có cái mặt cười kìa. |
| 23 | 00:00:50,500 → 00:00:51,840 | 1.34 s | Kiên | Trời ơi. Anh dạy lại từ đầu vậy. |
| 24 | 00:00:53,160 → 00:00:54,650 | 1.49 s | Sếp | Cái mặt cười cuối tin ấy à? |
| 25 | 00:00:54,850 → 00:00:57,210 | 2.36 s | Sếp | Anh cố ý đấy. Cho cả phòng cười một cái. |
| 26 | 00:00:57,430 → 00:00:58,930 | 1.50 s | Kiên | Dạ… sếp học nhanh hơn em tưởng ạ. |
| 27 | 00:00:59,150 → 00:01:00,630 | 1.48 s | Kiên (lời dẫn) | Hôm đó, tôi dạy sếp cách thả cảm xúc. |
| 28 | 00:01:00,830 → 00:01:02,610 | 1.78 s | Kiên (lời dẫn) | Còn sếp dạy tôi cách làm / cả phòng bật cười. |

\* Kéo dài hiển thị vào khoảng lặng sau câu cho đủ 0.8 s.

## Cần người xem và nghe (máy không kiểm được)

- [ ] Chính tả và dấu tiếng Việt từng câu. Máy chỉ so với kịch bản, không bắt được lỗi có sẵn trong kịch bản.
- [ ] Chữ khớp lời nghe được. TTS có thể đọc lệch hoặc nuốt chữ mà mốc thời gian vẫn đúng.
- [ ] Ngắt dòng đọc tự nhiên, không tách cụm từ.
- [ ] Mở `episodes/EP008/exports/EP008.mp4` bằng một trình phát (ví dụ VLC: Phụ đề → Thêm file phụ đề), nạp SRT, xem phụ đề hiện và ẩn đúng lúc.
- [ ] SRT không có nhãn người nói (video đã in phụ đề kèm nhãn). Quyết định có cần nhãn trong SRT không.
