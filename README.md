# IT4593 LAB · DENIA STUDY

Ứng dụng web học thuộc **100% công thức môn IT4593 — Nhập môn Kỹ thuật Truyền thông (HUST)** theo phương pháp **Quiz-to-Intuition** (làm trắc nghiệm trước, ngộ bản chất dần qua Phản hồi 3 dòng), kế thừa trọn vẹn hệ thống giao diện kính mờ của **DENIA LABORATORY**.

## Tính năng chính
- **Kho 100% Công thức 12 chương** (render sắc nét bằng KaTeX) kèm: *Biến & Đơn vị*, *Bản chất 1 câu*, *Mẹo nhớ 5 giây*, *Bẫy HUST*, và nút gạt **Che công thức (Flashcard)**.
- **Quiz 4 Tầng xoắn ốc**:
  1. *Tầng 1:* Nhớ mặt chữ & Vá lỗ hổng công thức
  2. *Tầng 2:* Hiểu biến số & Bản chất
  3. *Tầng 3:* Thế số siêu tốc
  4. *Tầng 4:* Săn bẫy đề thi HUST (đổi $\sigma^2 \neq N_0/2$, quên đổi dB, RC vs RRC, hệ số 2 PAM/PSK...)
- **Thế số vô hạn (Dynamic Math Generator)**: Random số đầu vào mới mỗi lượt chơi cho Shannon, Nyquist, $E/P$, $m$-PAM/$m$-PSK, $\sigma^2$ biến đổi.
- **Phòng Thi thử GK / CK (20 phút)**: 20 câu trộn chuẩn cấu trúc đề thi, bấm giờ, chấm điểm và chẩn đoán chương yếu.
- **Giao diện DENIA LABORATORY**: Dark/Light mode, Wallpaper kính mờ tùy chỉnh, Nhạc nền & âm báo đúng/sai, hiệu ứng hoa đào rơi, đa hồ sơ `localStorage` & xuất backup JSON.

## Chạy cục bộ
Chỉ cần mở `index.html` bằng live server bất kỳ (hoặc `python -m http.server 8000`) — không cần cài đặt hay build.
