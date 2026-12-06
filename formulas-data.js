// IT4593 - Nhập môn Kỹ thuật Truyền thông (HUST)
// Trọn bộ 12 chương & 100% công thức cốt lõi (chuẩn KaTeX cả display & inline)

window.IT4593_CHAPTERS = [
  { id: 1, code: '$C = B\\log_2$', title: 'Chương 1 · Giới thiệu & Shannon', short: 'Ch.1 · Shannon', desc: 'Số hóa 3 bước, sơ đồ khối, 1G–5G, WiFi/BT/Vệ tinh, băng thông & dung lượng Shannon.' },
  { id: 2, code: '$E \\;/\\; P$', title: 'Chương 2 · Tín hiệu', short: 'Ch.2 · Tín hiệu', desc: '5 cặp phân loại, lấy mẫu Nyquist, năng lượng, công suất trung bình & biến đổi thời gian.' },
  { id: 3, code: '$d_H$', title: 'Chương 3 · Hệ thống số & Hamming', short: 'Ch.3 · Hamming', desc: 'Bit-rate, symbol-rate, không gian Hamming, gán nhãn song ánh, mã đường truyền & sóng mang.' },
  { id: 4, code: 'G-S', title: 'Chương 4 · Không gian tín hiệu', short: 'Ch.4 · Không gian', desc: 'Ergodic, kênh AWGN, cơ sở trực chuẩn, thuật toán Gram-Schmidt, Parseval & năng lượng $E_s, E_b$.' },
  { id: 5, code: 'MAP/ML', title: 'Chương 5 · Lý thuyết ra quyết định', short: 'Ch.5 · MAP / ML', desc: 'Thống kê đầy đủ, tiêu chuẩn MAP, ML, khoảng cách Euclid min & vùng Voronoi.' },
  { id: 6, code: '$h(T-t)$', title: 'Chương 6 · Kiến trúc bộ thu', short: 'Ch.6 · Bộ thu', desc: 'Bộ thu tích phân, bộ lọc phối hợp (Matched Filter), SNR cực đại & bộ thu tương quan.' },
  { id: 7, code: '$\\operatorname{erfc}$', title: 'Chương 7 · Hiệu năng bộ thu', short: 'Ch.7 · Hiệu năng', desc: 'SER, BER, hiệu suất phổ $\\eta$, hàm $\\operatorname{erfc}/Q$, lỗi đối cực vs trực giao & bẫy phương sai $\\sigma^2$.' },
  { id: 8, code: '$G_s(f)$', title: 'Chương 8 · Mật độ phổ công suất', short: 'Ch.8 · PSD & Gray', desc: 'Friis, SER/BER tiệm cận ($d_{\\min}, A_{\\min}, w_{\\min}$), mã Gray, Wiener–Khinchin & dịch phổ.' },
  { id: 9, code: 'No-ISI', title: 'Chương 9 · Nhiễu liên ký hiệu (ISI)', short: 'Ch.9 · Nyquist ISI', desc: 'Phân tách ISI, tiêu chuẩn Nyquist thời gian & tần số, bộ lọc Raised Cosine (RC) & RRC.' },
  { id: 10, code: '$m\\text{-PAM}$', title: 'Chương 10 · PAM, Mã đường & ASK', short: 'Ch.10 · m-PAM', desc: '6 định nghĩa băng thông, Biểu đồ mắt, 6 mã đường truyền 2-PAM, m-PAM & m-ASK.' },
  { id: 11, code: '$m\\text{-PSK}$', title: 'Chương 11 · Khóa dịch pha & I/Q', short: 'Ch.11 · m-PSK', desc: '2-PSK, điều chế cầu phương I/Q, đường bao phức, 4-PSK (QPSK) & m-PSK.' },
  { id: 12, code: 'Sim', title: 'Chương 12 · Mô phỏng Monte-Carlo', short: 'Ch.12 · Mô phỏng', desc: 'Thống kê thực nghiệm, sinh nhiễu AWGN từ $\\left(\\frac{E_b}{N_0}\\right)_{\\text{dB}}$ và tính BER mô phỏng.' }
];

window.IT4593_FORMULAS = [
  // ================= CHƯƠNG 1 =================
  {
    id: 'ch1_bw', chapter: 1, code: '$B$', title: 'Băng thông kênh truyền',
    latex: 'B = f_{\\max} - f_{\\min} \\quad [\\text{Hz}]',
    vars: '$f_{\\max}, f_{\\min}\\;[\\text{Hz}]$: tần số lớn nhất và nhỏ nhất của dải tần sử dụng.',
    intuition: 'Băng thông giống như "độ rộng mặt đường" cho sóng điện từ đi qua — đường càng rộng thì truyền càng nhanh.',
    hook: 'Băng thông $=$ Tần cao trừ Tần thấp.',
    trap: 'Đừng nhầm với băng thông dải gốc của xung $\\operatorname{sinc}$ là $\\dfrac{1}{2T}$ hay độ rộng $2$ phía.',
    tags: ['băng thông']
  },
  {
    id: 'ch1_nyquist', chapter: 1, code: '$f_s$', title: 'Định lý lấy mẫu Nyquist–Shannon',
    latex: 'f_s \\ge 2 f_{\\max}',
    vars: '$f_s\\;[\\text{Hz}]$: tần số lấy mẫu; $f_{\\max}\\;[\\text{Hz}]$: tần số lớn nhất trong phổ tín hiệu.',
    intuition: 'Muốn chụp ảnh một con lắc mà không bị ảo giác quay ngược (aliasing), phải chụp ít nhất $2$ lần mỗi chu kỳ nhanh nhất của nó.',
    hook: 'Lấy mẫu $\\ge 2$ lần tần số lớn nhất: $f_s \\ge 2 f_{\\max}$.',
    trap: 'Bẫy HUST: Nếu tín hiệu có $\\cos^2(8\\pi t)$, phải hạ bậc thành $\\dfrac{1+\\cos(16\\pi t)}{2}$ để thấy $f_{\\max} = 8\\text{ Hz}$ chứ không phải $4\\text{ Hz}$!',
    tags: ['lấy mẫu', 'bẫy HUST']
  },
  {
    id: 'ch1_awgn', chapter: 1, code: 'AWGN', title: 'Mô hình kênh AWGN cơ bản',
    latex: 'y = \\sqrt{P}\\,s + n',
    vars: '$P\\;[\\text{W}]$: công suất phát; $s$: tín hiệu chuẩn hóa; $n$: nhiễu trắng cộng Gaussian; $y$: tín hiệu thu.',
    intuition: 'Tín hiệu thu được là tín hiệu phát khuếch đại biên độ theo $\\sqrt{P}$ rồi cộng thêm nhiễu nhiệt ngẫu nhiên.',
    hook: 'Công suất $P$ thì biên độ là $\\sqrt{P}$, cộng thẳng nhiễu $n$.',
    trap: 'Công suất tỉ lệ với bình phương biên độ nên hệ số nhân trước $s$ là $\\sqrt{P}$ chứ không phải $P$.',
    tags: ['AWGN']
  },
  {
    id: 'ch1_snr_db', chapter: 1, code: 'SNR', title: 'Tỉ số $\\mathrm{SNR}$ & Chuyển đổi $\\text{dB}$',
    latex: '\\mathrm{SNR} = \\frac{P}{N} = \\frac{P}{B N_0}, \\qquad \\mathrm{SNR}_{\\text{dB}} = 10\\log_{10}(\\mathrm{SNR}) \\iff \\mathrm{SNR} = 10^{\\mathrm{SNR}_{\\text{dB}}/10}',
    vars: '$P\\;[\\text{W}]$: công suất tín hiệu; $N\\;[\\text{W}]$: tổng công suất nhiễu; $N_0\\;[\\text{W/Hz}]$: mật độ phổ công suất nhiễu; $B\\;[\\text{Hz}]$: băng thông.',
    intuition: '$\\mathrm{SNR}$ đo độ "to rõ" của tín hiệu so với nhiễu nền; $\\text{dB}$ chỉ là thước đo logarit nén các số hàng triệu về vài chục.',
    hook: 'Thấy $N_0\\;[\\text{W/Hz}]$ phải nhân thêm $B$; thấy $\\text{dB}$ phải đổi $10^{\\text{dB}/10}$ trước khi tính!',
    trap: 'Top 1 bẫy HUST: Thay thẳng $30\\text{ dB}$ vào công thức Shannon thay vì $10^{30/10} = 1000$, hoặc quên nhân $B$ với $N_0$!',
    tags: ['SNR', 'bẫy HUST']
  },
  {
    id: 'ch1_shannon', chapter: 1, code: '$R$', title: 'Dung lượng kênh Shannon',
    latex: 'R = B\\log_2(1 + \\mathrm{SNR}) = B\\log_2\\!\\left(1 + \\frac{S}{B N_0}\\right) \\quad [\\text{bps}]',
    vars: '$R\\;[\\text{bps}]$: tốc độ truyền tối đa không lỗi; $B\\;[\\text{Hz}]$: băng thông; $\\mathrm{SNR}$ tuyến tính; $S\\;[\\text{W}]$: công suất tín hiệu.',
    intuition: 'Trần tốc độ lý thuyết của mọi hệ thống truyền thông: tăng $B$ giúp tăng tuyến tính, tăng công suất chỉ tăng theo logarit.',
    hook: '$B\\log_2(1 + \\mathrm{SNR})$. Muốn tìm $B_{\\min}$ thì tính $\\dfrac{R}{\\log_2(1 + \\mathrm{SNR})}$.',
    trap: 'Nhớ đổi $\\text{mW} \\to \\text{W}$, $\\text{MHz} \\to \\text{Hz}$, và $\\log_2 x = \\dfrac{\\log_{10} x}{0.30103}$.',
    tags: ['Shannon', 'băng thông', 'bẫy HUST']
  },
  {
    id: 'ch1_shannon_inf', chapter: 1, code: '$R_\\infty$', title: 'Giới hạn Shannon khi $B \\to \\infty$',
    latex: '\\lim_{B \\to \\infty} R = \\frac{S}{N_0}\\log_2 e \\approx 1.4427\\,\\frac{S}{N_0} \\quad [\\text{bps}]',
    vars: '$S\\;[\\text{W}]$: công suất tín hiệu; $N_0\\;[\\text{W/Hz}]$: mật độ phổ công suất nhiễu.',
    intuition: 'Dù cho băng thông vô hạn, tốc độ truyền vẫn bị chặn trên vì mở rộng $B$ cũng kéo theo tổng công suất nhiễu $B N_0$ tăng theo.',
    hook: '$B \\to \\infty$ thì $R$ dừng ở $1.44\\,\\dfrac{S}{N_0}$.',
    trap: 'Tăng $B \\to \\infty$ KHÔNG làm tốc độ $R$ tiến ra vô cùng!',
    tags: ['Shannon']
  },
  {
    id: 'ch1_quant', chapter: 1, code: '$e_q$', title: 'Bước lượng tử & Sai số lượng tử tối đa',
    latex: '\\Delta = \\frac{x_{\\max}-x_{\\min}}{2^n}, \\qquad e_{\\max} = \\frac{\\Delta}{2} = \\frac{x_{\\max}-x_{\\min}}{2^{n+1}}',
    vars: '$n$: số bit/mẫu ($L = 2^n$ mức); $\\Delta$: bước lượng tử; $e_{\\max}$: sai số làm tròn lớn nhất.',
    intuition: 'Khi làm tròn về mức gần nhất trong các bậc thang cao $\\Delta$, bạn lệch tối đa chỉ bằng một nửa bậc thang ($\\dfrac{\\Delta}{2}$).',
    hook: 'Bước lượng tử chia $2^n$, sai số cực đại chia $2^{n+1}$.',
    trap: 'Rất dễ chọn nhầm $\\dfrac{x_{\\max} - x_{\\min}}{2^n}$ khi đề hỏi sai số lượng tử tối đa!',
    tags: ['lấy mẫu', 'bẫy HUST']
  },

  // ================= CHƯƠNG 2 =================
  {
    id: 'ch2_sampling', chapter: 2, code: '$\\delta_T$', title: 'Lấy mẫu bằng chuỗi xung Dirac',
    latex: '\\delta_T(t) = \\sum_{n=-\\infty}^{\\infty}\\delta(t-nT), \\qquad s_{\\text{samp}}(t) = s(t)\\delta_T(t) = \\sum_{n=-\\infty}^{\\infty} s(nT)\\delta(t-nT)',
    vars: '$T = \\dfrac{1}{f_s}\\;[\\text{s}]$: chu kỳ lấy mẫu; $s[n] = s(nT)$: dãy mẫu rời rạc.',
    intuition: 'Nhân tín hiệu liên tục với chiếc lược răng đều nhau cách nhau $T$ giây để trích xuất các giá trị rời rạc.',
    hook: 'Lấy mẫu miền thời gian $=$ nhân với lược Dirac $\\delta_T(t)$.',
    trap: 'Thời gian rời rạc (discrete-time) khác với tín hiệu số (digital — cả thời gian lẫn biên độ đều rời rạc).',
    tags: ['lấy mẫu']
  },
  {
    id: 'ch2_periodic', chapter: 2, code: '$T_0$', title: 'Điều kiện tín hiệu tuần hoàn & Công thức Euler',
    latex: 'g(t) = g(t+T_0), \\quad x[n] = x[n+N], \\quad e^{j\\omega_0 t} = \\cos(\\omega_0 t) + j\\sin(\\omega_0 t)',
    vars: '$T_0 > 0$: chu kỳ liên tục; $N \\in \\mathbb{Z}^+$: chu kỳ rời rạc; $\\omega_0 = \\dfrac{2\\pi}{T_0} = 2\\pi f_0$.',
    intuition: 'Tín hiệu lặp lại y hệt chính nó sau mỗi chu kỳ cố định.',
    hook: 'Rời rạc $\\cos(\\Omega_0 n)$ chỉ tuần hoàn khi $\\dfrac{\\Omega_0}{2\\pi} \\in \\mathbb{Q}$!',
    trap: 'Bẫy HUST: $x[n] = \\cos(2n)$ KHÔNG tuần hoàn vì $\\dfrac{2}{2\\pi} = \\dfrac{1}{\\pi}$ là số vô tỉ!',
    tags: ['tín hiệu', 'bẫy HUST']
  },
  {
    id: 'ch2_energy', chapter: 2, code: '$E_g$', title: 'Năng lượng tín hiệu (Liên tục & Rời rạc)',
    latex: 'E_g = \\int_{-\\infty}^{\\infty} |g(t)|^2\\,dt, \\qquad E_x = \\sum_{n=-\\infty}^{\\infty} |x[n]|^2',
    vars: '$E_g\\;[\\text{J}]$: tổng năng lượng; tín hiệu năng lượng thỏa $0 < E_g < \\infty$ (suy ra $P_g = 0$).',
    intuition: 'Tín hiệu sống hữu hạn hoặc tắt dần về $0$ sẽ có tổng năng lượng hữu hạn, nhưng chia cho thời gian vô cùng thì công suất bằng $0$.',
    hook: 'Năng lượng $=$ Tích phân bình phương mô-đun trên toàn trục thời gian.',
    trap: 'Một tín hiệu KHÔNG THỂ vừa là tín hiệu năng lượng vừa là tín hiệu công suất.',
    tags: ['năng lượng']
  },
  {
    id: 'ch2_power', chapter: 2, code: '$P_g$', title: 'Công suất trung bình tín hiệu',
    latex: 'P_g = \\lim_{T\\to\\infty}\\frac{1}{T}\\int_{-T/2}^{T/2} |g(t)|^2\\,dt \\xlongequal{\\text{tuần hoàn}} \\frac{1}{T_0}\\int_{-T_0/2}^{T_0/2} |g(t)|^2\\,dt',
    vars: '$P_g\\;[\\text{W}]$: công suất trung bình; rời rạc: $\\lim_{N\\to\\infty}\\dfrac{1}{2N+1}\\sum_{n=-N}^{N}|x[n]|^2$.',
    intuition: 'Sóng tuần hoàn chạy mãi không tắt nên tổng năng lượng là vô cùng, ta đo năng lượng trung bình trong $1$ giây.',
    hook: 'Tuần hoàn khác $0 \\implies$ luôn là tín hiệu công suất (nhưng ngược lại chưa chắc!).',
    trap: 'Tín hiệu công suất CHƯA CHẮC tuần hoàn (ví dụ nhiễu dừng ngẫu nhiên).',
    tags: ['năng lượng', 'bẫy HUST']
  },
  {
    id: 'ch2_quick_ep', chapter: 2, code: '$\\frac{A^2}{2}$', title: 'Bảng tính nhanh Năng lượng & Công suất',
    latex: '\\begin{aligned} &A\\cos(\\omega_0 t+\\theta) \\Rightarrow P = \\frac{A^2}{2},\\quad A e^{j(\\omega_0 t+\\varphi)} \\Rightarrow P = A^2 \\\\ &A e^{-at}u(t) \\Rightarrow E = \\frac{A^2}{2a},\\quad V P_T(t) \\Rightarrow E = V^2 T,\\quad A\\cos(2\\pi f_0 t)P_{T_0}(t) \\Rightarrow E = \\frac{A^2 T_0}{2} \\end{aligned}',
    vars: '$A, V$: biên độ; $a > 0$: hệ số suy giảm; $T, T_0$: độ rộng xung / chu kỳ.',
    intuition: 'Sóng $\\cos$ thực dao động nên trung bình bình phương là $\\dfrac{1}{2}$; sóng phức $e^{j\\omega t}$ có mô-đun luôn bằng $1$ nên giữ nguyên $A^2$.',
    hook: '$\\cos$ thực $\\to \\dfrac{A^2}{2}$ · $e^{j\\omega t} \\to A^2$ · mũ giảm $\\to \\dfrac{A^2}{2a}$.',
    trap: 'Bẫy HUST hay gặp nhất: Quên chia $2$ khi tính năng lượng sóng mang $A\\cos(2\\pi f_0 t)$ trên $[0,T]$, hoặc chia $2$ nhầm cho hàm phức $A e^{j\\omega t}$!',
    tags: ['năng lượng', 'bẫy HUST']
  },
  {
    id: 'ch2_time_ops', chapter: 2, code: '$x(at+b)$', title: 'Biến đổi trục thời gian & Hệ quả năng lượng',
    latex: 'y(t) = x(at + b) \\implies E_y = \\frac{E_x}{|a|}',
    vars: '$x(t-T)$: dịch phải (trễ); $x(t+T)$: dịch trái (sớm); $x(kt)$: nén nếu $k>1$; $x(-t)$: đảo ngược.',
    intuition: 'Dịch trái/phải hay lật ngược không làm thay đổi diện tích dưới đồ thị, chỉ có nén ngang $|a|$ lần mới làm năng lượng giảm $|a|$ lần.',
    hook: 'Dịch thời gian không đổi $E$; co giãn $a$ lần thì chia $E$ cho $|a|$.',
    trap: '$x(-t+1) = x(-(t-1))$: lật ngược rồi dịch PHẢI $1$ đơn vị (rất dễ dịch nhầm sang trái!).',
    tags: ['tín hiệu', 'năng lượng']
  },
  {
    id: 'ch2_rect_spec', chapter: 2, code: '$|\\operatorname{sinc}|$', title: 'Phổ biên độ xung chữ nhật $\\operatorname{rect}(t)$',
    latex: 'x(t) = \\operatorname{rect}(t) \\implies |X(f)| = \\left|\\frac{\\sin(\\pi f)}{\\pi f}\\right| = |\\operatorname{sinc}(f)|',
    vars: '$\\operatorname{rect}(t) = 1$ trên $\\left[-\\dfrac{1}{2}, \\dfrac{1}{2}\\right]$; phổ biên độ luôn không âm.',
    intuition: 'Biến đổi Fourier của hộp chữ nhật là sóng $\\operatorname{sinc}$ tắt dần; đã là "phổ biên độ" thì không bao giờ được âm.',
    hook: 'Phổ BIÊN ĐỘ bắt buộc có dấu trị tuyệt đối $\\left|\\dfrac{\\sin(\\pi f)}{\\pi f}\\right|$.',
    trap: 'Bẫy trắc nghiệm Chương 2: Chọn nhầm $\\dfrac{\\sin(\\pi f)}{\\pi f}$ thiếu dấu trị tuyệt đối!',
    tags: ['PSD', 'bẫy HUST']
  },

  // ================= CHƯƠNG 3 =================
  {
    id: 'ch3_rates', chapter: 3, code: '$R_b, R_s$', title: 'Quan hệ Tốc độ bit, Chu kỳ ký hiệu & PCM',
    latex: 'T_b = \\frac{1}{R_b}, \\quad m = 2^k \\iff k = \\log_2 m, \\quad T = k T_b, \\quad R = R_s = \\frac{1}{T} = \\frac{R_b}{k}, \\quad R_{b,\\text{PCM}} = f_s \\cdot n_{\\text{bit}}',
    vars: '$R_b\\;[\\text{bps}]$: tốc độ bit; $R_s\\;[\\text{Baud}]$: tốc độ ký hiệu; $k$: số bit/ký hiệu; $m$: số tín hiệu trong chùm.',
    intuition: 'Gom $k$ bit thành $1$ gói (ký hiệu) để gửi một lần $\\implies$ thời gian mỗi gói dài gấp $k$ lần ($T = k T_b$), số gói mỗi giây giảm $k$ lần ($R = \\dfrac{R_b}{k}$).',
    hook: 'Chu kỳ ký hiệu nhân $k$ ($T = kT_b$), tốc độ ký hiệu chia $k$ ($R = \\dfrac{R_b}{k}$).',
    trap: 'Bẫy HUST: Nói tốc độ ký hiệu của $4$-ASK gấp đôi tốc độ bit $\\to$ SAI! Phải bằng một nửa ($R = \\dfrac{R_b}{2}$).',
    tags: ['tốc độ', 'bẫy HUST']
  },
  {
    id: 'ch3_ideal_bits', chapter: 3, code: '$\\mathbb{E}\\{u^2\\}$', title: 'Kỳ vọng chuỗi bit ngẫu nhiên lý tưởng',
    latex: '\\Pr(0)=\\Pr(1)=0.5 \\implies \\mathbb{E}\\{u_T[i]\\} = \\frac{1}{2}, \\qquad \\mathbb{E}\\{u_T[i]^2\\} = \\frac{1}{2}',
    vars: '$u_T[i] \\in \\{0, 1\\}$: các bit độc lập thống kê và đồng xác suất.',
    intuition: 'Vì bit chỉ nhận $0$ hoặc $1$, mà $0^2 = 0$ và $1^2 = 1$ nên bình phương của nó vẫn y hệt chính nó!',
    hook: 'Bit $0/1$ bình phương vẫn là chính nó $\\implies \\mathbb{E}\\{u^2\\} = \\dfrac{1}{2}$ (KHÔNG phải $\\dfrac{1}{4}$!).',
    trap: 'Cực dễ nhầm $\\mathbb{E}\\{u^2\\}$ với $(\\mathbb{E}\\{u\\})^2 = \\left(\\dfrac{1}{2}\\right)^2 = \\dfrac{1}{4}$!',
    tags: ['Hamming', 'bẫy HUST']
  },
  {
    id: 'ch3_hamming', chapter: 3, code: '$d_H$', title: 'Khoảng cách Hamming & Số cặp kề nhau',
    latex: 'd_H(\\mathbf{x}, \\mathbf{y}) = \\sum_{i=1}^{k} |x_i - y_i|, \\qquad N_{d_H=1}(H_k) = k\\cdot 2^{k-1}',
    vars: '$H_k$: không gian $2^k$ vector nhị phân độ dài $k$; $d_H$: số vị trí bit khác nhau.',
    intuition: 'Đếm xem hai chuỗi nhị phân khác nhau ở bao nhiêu cột; mỗi đỉnh lập phương $k$ chiều nối với $k$ đỉnh kề, chia $2$ vì đếm lặp.',
    hook: '$d_H =$ số bit khác nhau; số cạnh kề trong $H_k$ là $k\\cdot 2^{k-1}$.',
    trap: '$d_H(\\mathbf{u}, \\mathbf{0})$ bằng số bit $1$ trong $\\mathbf{u}$ (trọng số Hamming), KHÔNG phải luôn bằng $0$.',
    tags: ['Hamming']
  },
  {
    id: 'ch3_ber_def', chapter: 3, code: 'BER', title: 'Tỉ lệ lỗi bit ($\\mathrm{BER}$) & Gán nhãn song ánh',
    latex: 'P_b = \\Pr(u_R[i] \\neq u_T[i]), \\qquad \\mathrm{BER} = \\frac{\\text{Số bit sai}}{\\text{Tổng số bit truyền}}, \\qquad e: H_k \\leftrightarrow \\mathcal{M}',
    vars: '$e$: ánh xạ $1$–$1$ (song ánh) từ vector $k$-bit sang tín hiệu trong chùm $\\mathcal{M}$.',
    intuition: '$\\mathrm{BER}$ là tỉ lệ bit giải mã bị lệch so với bit gửi đi; muốn ánh xạ ngược không bị lẫn thì gán nhãn phải là $1$–$1$.',
    hook: 'Khi $k = 1$ ($m = 2$) thì $\\mathrm{SER} = \\mathrm{BER}$.',
    trap: 'Bẫy Chương 7: Đề cho chuỗi $8$ bit chia $4$ ký hiệu ($k=2$), hỏi $\\mathrm{SER}$ lại đi chia cho $8$ (tính nhầm sang $\\mathrm{BER}$)!',
    tags: ['BER/SER']
  },
  {
    id: 'ch3_hamming74', chapter: 3, code: '$H(7,4)$', title: 'Mã sửa lỗi Hamming $(7,4)$',
    latex: '\\begin{cases} p_1 = m_1 \\oplus m_2 \\oplus m_3 \\\\ p_2 = m_0 \\oplus m_2 \\oplus m_3 \\\\ p_3 = m_0 \\oplus m_1 \\oplus m_2 \\end{cases}, \\quad \\mathbf{c} = (m_0,m_1,m_2,m_3,p_1,p_2,p_3)',
    vars: '$m_0,\\dots,m_3$: $4$ bit thông điệp; $p_1,p_2,p_3$: $3$ bit kiểm tra chẵn lẻ (cộng $\\bmod 2$).',
    intuition: 'Thêm $3$ bit kiểm tra vào $4$ bit dữ liệu để nếu $1$ bit bị nhiễu lật trên đường truyền, phía thu vẫn dò ra đúng vị trí và sửa lại.',
    hook: '$p_1$ bỏ $m_0$ · $p_2$ bỏ $m_1$ · $p_3$ bỏ $m_3$ (cộng XOR $3$ bit còn lại).',
    trap: 'Cẩn thận cộng $\\bmod 2$ (XOR): $1 \\oplus 1 = 0$.',
    tags: ['Hamming']
  },

  // ================= CHƯƠNG 4 =================
  {
    id: 'ch4_ergodic', chapter: 4, code: 'Ergodic', title: 'Điều kiện quá trình Ergodic & Phổ AWGN',
    latex: '\\bar{X}_n = \\lim_{T\\to\\infty}\\frac{1}{T}\\int_0^T x_n(t)\\,dt = \\bar{X}, \\qquad G_n(f) = \\frac{N_0}{2}, \\quad N_0 = kT',
    vars: '$k = 1.38\\times 10^{-23}\\text{ J/K}$ (Boltzmann); $T\\;[\\text{K}]$: nhiệt độ tuyệt đối; $G_n(f)$: PSD nhiễu trắng $2$ phía.',
    intuition: 'Ergodic nghĩa là chỉ cần đo $1$ đường tín hiệu đủ lâu là biết hết tính chất thống kê của cả tập hợp. Nhiệt độ càng thấp, nhiễu nhiệt $N_0$ càng nhỏ.',
    hook: 'AWGN $=$ Cộng $+$ Phổ phẳng ($\\dfrac{N_0}{2}$) $+$ Gaussian $+$ Ergodic.',
    trap: 'Đề thi hay hỏi: Nhiệt độ hoạt động bộ thu nên cao hay thấp? $\\to$ THẤP để giảm tạp âm nhiệt $N_0 = kT$!',
    tags: ['AWGN']
  },
  {
    id: 'ch4_orthonormal', chapter: 4, code: '$B$', title: 'Điều kiện Cơ sở trực chuẩn $B$',
    latex: '\\int_0^T b_j(t)b_i(t)\\,dt = \\begin{cases} 1, & j = i \\\\ 0, & j \\neq i \\end{cases}, \\qquad d \\le m',
    vars: '$B = \\{b_1(t), \\dots, b_d(t)\\}$: tập $d$ hàm cơ sở trực giao và có năng lượng đơn vị.',
    intuition: 'Giống như trục $Ox, Oy$ vuông góc nhau và có độ dài chuẩn bằng $1$ để biến mọi dạng sóng phức tạp thành tọa độ điểm đơn giản.',
    hook: 'Trực chuẩn $=$ Vuông góc (tích phân $= 0$) $+$ Năng lượng bằng $1$. Luôn có $d \\le m$.',
    trap: 'Bẫy HUST: Hai vector vuông góc nhưng năng lượng bằng $2$ (chưa chia $\\sqrt{2}$) KHÔNG phải cơ sở trực chuẩn! Cơ sở $B$ KHÔNG duy nhất.',
    tags: ['không gian', 'bẫy HUST']
  },
  {
    id: 'ch4_gram_schmidt', chapter: 4, code: 'G-S', title: 'Thuật toán trực chuẩn hóa Gram-Schmidt',
    latex: 's_{ij} = \\int_0^T s_i(t)b_j(t)\\,dt, \\quad b_i^*(t) = s_i(t) - \\sum_{j=1}^{i-1} s_{ij}b_j(t), \\quad b_i(t) = \\frac{b_i^*(t)}{\\sqrt{E\\{b_i^*(t)\\}}}',
    vars: '$b_i^*(t)$: phần thông tin mới trực giao với các cơ sở trước; nếu $b_i^*(t) \\equiv 0$ thì bỏ qua.',
    intuition: 'Lấy tín hiệu tiếp theo, trừ đi những phần đã nằm trong các trục cũ, phần thừa ra là trục vuông góc mới — rồi chia cho $\\sqrt{E}$ để dài đúng bằng $1$.',
    hook: 'Chiếu $\\to$ Trừ hình chiếu $\\to$ Chia $\\sqrt{E}$. Ra $0$ thì bỏ qua!',
    trap: 'Nếu $s_1(t) = 0$ (như NRZ đơn cực) thì bỏ qua $s_1$, lấy $s_2$ làm cơ sở đầu tiên. Đổi thứ tự $s_i$ sẽ ra cơ sở $B$ khác!',
    tags: ['không gian']
  },
  {
    id: 'ch4_common_basis', chapter: 4, code: '$b_1, b_2$', title: 'Cơ sở trực chuẩn mẫu (Baseband & Passband)',
    latex: 'b_{\\text{BB}}(t) = \\frac{1}{\\sqrt{T}}P_T(t), \\qquad b_1(t) = \\sqrt{\\frac{2}{T}}P_T(t)\\cos(2\\pi f_0 t), \\qquad b_2(t) = \\sqrt{\\frac{2}{T}}P_T(t)\\sin(2\\pi f_0 t)',
    vars: 'Điều kiện trực giao $\\cos$ và $\\sin$ trên $[0,T]$: $2f_0 T \\in \\mathbb{Z}$.',
    intuition: 'Xung chữ nhật có năng lượng $T$ nên chia $\\sqrt{T}$; sóng $\\cos/\\sin$ có năng lượng $\\dfrac{T}{2}$ nên chia $\\sqrt{\\dfrac{T}{2}}$, tức nhân $\\sqrt{\\dfrac{2}{T}}$.',
    hook: 'Xung vuông: $\\dfrac{1}{\\sqrt{T}}$ · Sóng mang $\\cos/\\sin$: $\\sqrt{\\dfrac{2}{T}}$.',
    trap: 'Quên số $2$ trong căn $\\sqrt{\\dfrac{2}{T}}$ cho sóng mang $\\cos/\\sin$!',
    tags: ['không gian', 'bẫy HUST']
  },
  {
    id: 'ch4_parseval', chapter: 4, code: '$E_s, E_b$', title: 'Định lý Parseval & Năng lượng trung bình $E_s, E_b$',
    latex: 'E_{\\mathbf{s}_i} = \\int_0^T s_i^2(t)\\,dt = \\sum_{j=1}^{d} s_{ij}^2 = \\|\\mathbf{s}_i\\|^2, \\qquad E_s = \\frac{1}{m}\\sum_{i=1}^{m} E_{\\mathbf{s}_i}, \\qquad E_b = \\frac{E_s}{\\log_2 m}',
    vars: '$E_{\\mathbf{s}_i}$: năng lượng $1$ ký hiệu; $E_s$: năng lượng TB/ký hiệu (khi đồng XS); $E_b$: năng lượng/bit.',
    intuition: 'Chuyển từ dạng sóng sang vector tọa độ không làm mất một giọt năng lượng nào; năng lượng vector chính là bình phương khoảng cách từ gốc $O$.',
    hook: 'Năng lượng $=$ Bình phương tọa độ (không lấy căn!). $E_b = \\dfrac{E_s}{\\log_2 m}$.',
    trap: 'Bẫy HUST: (1) Lấy căn $\\sqrt{1^2+2^2}$ thay vì $1^2+2^2=5$; (2) Chia $E_s$ cho $m=16$ thay vì $k=\\log_2 16 = 4$!',
    tags: ['năng lượng', 'không gian', 'bẫy HUST']
  },

  // ================= CHƯƠNG 5 =================
  {
    id: 'ch5_noise_proj', chapter: 5, code: '$n_j$', title: 'Chiếu nhiễu AWGN lên cơ sở trực chuẩn',
    latex: 'n_j = \\int_0^T n(t)b_j(t)\\,dt \\sim \\mathcal{N}\\!\\left(0, \\frac{N_0}{2}\\right), \\qquad \\mathbf{r} = \\mathbf{s}_T + \\mathbf{n}',
    vars: '$r_j \\mid \\mathbf{s}_i \\sim \\mathcal{N}\\!\\left(s_{ij}, \\dfrac{N_0}{2}\\right)$; các thành phần $n_j$ độc lập thống kê đôi một.',
    intuition: 'Chiếu nhiễu trắng lên các trục vuông góc sẽ tách ra các biến nhiễu Gaussian độc lập có phương sai đúng bằng $\\dfrac{N_0}{2}$; phần nhiễu ngoài không gian tín hiệu vô hại nên bỏ đi.',
    hook: 'Mỗi trục tọa độ chỉ dính $1$ biến nhiễu độc lập $\\mathcal{N}\\!\\left(0, \\dfrac{N_0}{2}\\right)$.',
    trap: '$r_S(t)$ là thống kê đầy đủ tối giản; thành phần $e(t)$ ngoài không gian tín hiệu độc lập với cả $s(t)$ và $n_S(t)$.',
    tags: ['AWGN', 'quyết định']
  },
  {
    id: 'ch5_map_ml', chapter: 5, code: 'MAP/ML', title: 'Tiêu chuẩn ra quyết định MAP & ML',
    latex: '\\text{MAP: } d(y) = \\arg\\max_x \\Pr(X=x \\mid Y=y), \\qquad \\text{ML: } d(y) = \\arg\\max_x \\Pr(Y=y \\mid X=x)',
    vars: 'Định lý Bayes: $\\Pr(X\\mid Y) = \\dfrac{\\Pr(Y\\mid X)\\Pr(X)}{\\Pr(Y)}$. $\\text{MAP} = \\text{ML}$ khi $\\Pr(X=x) = \\dfrac{1}{m}$ (đồng xác suất).',
    intuition: 'MAP hỏi "thấy kết quả $y$, khả năng cao nhất là gửi $x$ nào?" (cần biết xác suất gửi trước). Nếu mọi tín hiệu gửi đều nhau, ML chính là MAP.',
    hook: 'MAP tối ưu tuyệt đối (cần tiên nghiệm) · ML không cần tiên nghiệm (bằng MAP khi đồng xác suất).',
    trap: 'Bẫy HUST: Nói "ML chỉ dùng khi biết chính xác phân phối tiên nghiệm" $\\to$ SAI! Đó là MAP.',
    tags: ['quyết định', 'bẫy HUST']
  },
  {
    id: 'ch5_ml_awgn', chapter: 5, code: '$\\min d_E$', title: 'PDF Gaussian $d$-chiều & Khoảng cách ngắn nhất',
    latex: 'f_{\\mathbf{r}}(\\boldsymbol{\\rho}\\mid\\mathbf{s}_i) = \\frac{1}{(\\sqrt{\\pi N_0})^d}\\exp\\!\\left(-\\frac{d_E^2(\\boldsymbol{\\rho},\\mathbf{s}_i)}{N_0}\\right) \\implies \\mathbf{s}_R = \\arg\\min_{\\mathbf{s}_i \\in \\mathcal{M}} d_E^2(\\boldsymbol{\\rho}, \\mathbf{s}_i)',
    vars: '$d_E^2(\\boldsymbol{\\rho}, \\mathbf{s}_i) = \\sum_{j=1}^d (\\rho_j - s_{ij})^2$: bình phương khoảng cách Euclid trong $\\mathbb{R}^d$.',
    intuition: 'Do dấu trừ trong hàm mũ $\\exp\\!\\left(-\\frac{d_E^2}{N_0}\\right)$, điểm mẫu nào càng gần điểm thu thì xác suất phát ra nó càng cao $\\implies$ chọn điểm gần nhất!',
    hook: 'ML trong AWGN $=$ Chọn điểm chòm sao gần nhất ($\\min d_E^2$).',
    trap: 'PDF nghịch biến theo $d_E^2$ (không tỉ lệ thuận). Trên kênh Rayleigh fading $r = hs + n$ (biết $h$), phải cực tiểu $d_E^2(\\boldsymbol{\\rho}, h\\mathbf{s}_i)$.',
    tags: ['quyết định', 'bẫy HUST']
  },
  {
    id: 'ch5_voronoi', chapter: 5, code: '$V(\\mathbf{s}_i)$', title: 'Định nghĩa Vùng Voronoi',
    latex: 'V(\\mathbf{s}_i) = \\left\\{\\boldsymbol{\\rho} \\in \\mathbb{R}^d \\;\\middle|\\; d_E^2(\\boldsymbol{\\rho}, \\mathbf{s}_i) \\le d_E^2(\\boldsymbol{\\rho}, \\mathbf{s}),\\; \\forall \\mathbf{s}\\in\\mathcal{M}\\right\\}',
    vars: '$V(\\mathbf{s}_i)$: miền lãnh thổ quyết định chọn $\\mathbf{s}_i$; ranh giới là các đường trung trực.',
    intuition: 'Chia bản đồ không gian tín hiệu thành từng "lãnh thổ" bằng các đường trung trực; điểm thu rơi vào lãnh thổ ai thì quyết định là người đó.',
    hook: 'Biên Voronoi $=$ đường trung trực, cố định theo chùm sao, không phụ thuộc nhiễu $N_0$!',
    trap: 'Bẫy HUST: Tưởng nhiễu tăng làm đường biên Voronoi dịch chuyển hoặc mở rộng $\\to$ SAI! Biên luôn cố định.',
    tags: ['quyết định', 'bẫy HUST']
  },

  // ================= CHƯƠNG 6 =================
  {
    id: 'ch6_mf', chapter: 6, code: '$h(T-t)$', title: 'Bộ lọc phối hợp (Matched Filter)',
    latex: 'h_j(t) = b_j(T - t), \\qquad y_j(t) = \\rho(t) \\otimes h_j(t) \\implies y_j\\big((n+1)T\\big) = \\rho_j[n]',
    vars: 'Đảo ngược thời gian và dịch phải $T$ (với tín hiệu phức: $h(t) = s^*(T-t)$).',
    intuition: 'Lật ngược dạng xung mẫu thành chiếc khuôn bộ lọc; khi tín hiệu thu trượt vừa khít vào khuôn tại cuối chu kỳ $(n+1)T$, đầu ra vọt lên đỉnh cực đại!',
    hook: 'Lật ngược $+$ Dịch $T$: $h(t) = b(T-t)$. Lấy mẫu ở cuối chu kỳ: $t = (n+1)T$!',
    trap: 'Top bẫy HUST: (1) Lấy mẫu nhầm ở $t = nT$ thay vì $(n+1)T$; (2) Tưởng MF dùng để "loại bỏ nhiễu" $\\to$ SAI, MF để tối đa hóa $\\mathrm{SNR}$!',
    tags: ['bộ thu', 'bẫy HUST']
  },
  {
    id: 'ch6_mf_snr', chapter: 6, code: '$\\mathrm{SNR}_{\\max}$', title: '$\\mathrm{SNR}_{\\max}$ & Phổ biên độ đầu ra Matched Filter',
    latex: '\\mathrm{SNR}_{\\max} = \\frac{2 E_s}{N_0}, \\qquad H(\\omega) = S^*(\\omega)e^{-j\\omega T} \\implies |Y(\\omega)| = |S(\\omega)|^2',
    vars: '$E_s$: năng lượng tín hiệu; $\\dfrac{N_0}{2}$: PSD nhiễu $2$ phía; $Y(\\omega) = S(\\omega)H(\\omega)$.',
    intuition: 'Tỉ số $\\mathrm{SNR}$ cực đại ở đầu ra MF chỉ phụ thuộc tổng năng lượng tín hiệu $E_s$ và mật độ nhiễu $N_0$, không phụ thuộc hình dạng xung!',
    hook: '$\\mathrm{SNR}_{\\max} = \\dfrac{2E_s}{N_0}$ (nhớ số $2$!) · Phổ đầu ra $|Y(\\omega)| = |S(\\omega)|^2$ (bình phương phổ!).',
    trap: 'Đề thi GK HUST thật: Cho $s(t)=e^{-|t|}$ có $S(\\omega)=\\dfrac{2}{1+\\omega^2}$, hỏi $|Y(\\omega)|$ đầu ra MF $\\to$ phải là $\\dfrac{4}{(1+\\omega^2)^2}$, rất nhiều bạn quên bình phương!',
    tags: ['bộ thu', 'SNR', 'bẫy HUST']
  },
  {
    id: 'ch6_mf_rect', chapter: 6, code: '$\\Delta(t)$', title: 'Đầu ra MF với xung chữ nhật $A P_T(t)$',
    latex: 'y(t) = \\begin{cases} A^2 t, & 0 \\le t \\le T \\\\ A^2(2T-t), & T < t \\le 2T \\\\ 0, & \\text{khác} \\end{cases}',
    vars: 'Đạt đỉnh tam giác $y(T) = A^2 T = E_s$ tại $t = T$.',
    intuition: 'Tích chập hai hình chữ nhật giống nhau luôn tạo ra một hình tam giác cân có đỉnh nhọn ngay tại $t = T$.',
    hook: 'Nhánh lên $A^2 t$ ($0\\le t\\le T$) · Nhánh xuống $A^2(2T-t)$ ($T<t\\le 2T$) · Đỉnh $A^2 T$ tại $t=T$.',
    trap: 'Dễ nhầm nhánh xuống thành $A^2(T-t)$ thay vì $A^2(2T-t)$!',
    tags: ['bộ thu']
  },
  {
    id: 'ch6_correlator', chapter: 6, code: 'Corr', title: 'Tiêu chuẩn ML của Bộ thu tương quan (Correlator)',
    latex: '\\mathbf{s}_R = \\arg\\max_{\\mathbf{s}_i \\in \\mathcal{M}} \\left(\\int_0^T \\rho(t)s_i(t)\\,dt - \\frac{1}{2} E_{\\mathbf{s}_i}\\right)',
    vars: 'Gồm $m$ nhánh ($m \\ge d$) tương quan với từng $s_i(t)$ rồi trừ $\\dfrac{1}{2}$ năng lượng của $s_i$.',
    intuition: 'Nhân tín hiệu thu với từng mẫu $s_i$ để đo độ giống nhau, nhưng phải trừ bớt $\\dfrac{1}{2}$ năng lượng để các tín hiệu "to xác" hơn không ăn gian.',
    hook: 'Tích phân $\\rho(t)s_i(t)$ trừ $\\dfrac{1}{2}E_{\\mathbf{s}_i} \\to$ Chọn $\\max$. Dùng $m$ nhánh (MF chỉ cần $d$ nhánh).',
    trap: 'Bẫy HUST: Đổi dấu thành $+E_{\\mathbf{s}_i}$, quên hệ số $\\dfrac{1}{2}$, hoặc nói bộ thu tương quan dùng $d$ nhánh!',
    tags: ['bộ thu', 'bẫy HUST']
  },

  // ================= CHƯƠNG 7 =================
  {
    id: 'ch7_snr_eta', chapter: 7, code: '$\\eta$', title: 'Hiệu suất sử dụng phổ $\\eta$ & Quan hệ $\\mathrm{SNR} - \\dfrac{E_b}{N_0}$',
    latex: '\\eta = \\frac{R_b}{B} \\; [\\text{bps/Hz}], \\qquad \\mathrm{SNR} = \\frac{S}{N} = \\frac{E_b}{N_0}\\cdot\\frac{R_b}{B} = \\frac{E_b}{N_0}\\,\\eta',
    vars: '$S = E_b R_b = E_s R\\;[\\text{W}]$; $N = N_0 B\\;[\\text{W}]$; $\\eta\\;[\\text{bps/Hz}]$: hiệu suất phổ.',
    intuition: 'Hiệu suất phổ $\\eta$ cho biết bạn nhồi được bao nhiêu bit/giây vào mỗi $1\\text{ Hz}$ băng thông; $\\mathrm{SNR}$ chỉ là $\\dfrac{E_b}{N_0}$ nhân với $\\eta$.',
    hook: '$\\mathrm{SNR} = \\dfrac{E_b}{N_0}\\cdot\\eta$, với $\\eta = \\dfrac{R_b}{B}$.',
    trap: 'Phân biệt $\\mathrm{SNR}$ (phụ thuộc băng thông $B$) với $\\dfrac{E_b}{N_0}$ (chuẩn hóa theo $1$ bit để so sánh công bằng các điều chế).',
    tags: ['băng thông', 'SNR']
  },
  {
    id: 'ch7_ser_ber', chapter: 7, code: 'SER→BER', title: 'Liên hệ tổng quát SER và BER qua Voronoi & Hamming',
    latex: '\\Pr_s(e) = \\frac{1}{m}\\sum_{i=1}^m \\sum_{j\\neq i}\\Pr(\\boldsymbol{\\rho}\\in V(\\mathbf{s}_j)\\mid\\mathbf{s}_i), \\qquad \\Pr_b(e) = \\frac{1}{m}\\sum_{i=1}^m \\sum_{j\\neq i}\\frac{d_H(\\mathbf{v}_j,\\mathbf{v}_i)}{k}\\Pr(\\boldsymbol{\\rho}\\in V(\\mathbf{s}_j)\\mid\\mathbf{s}_i)',
    vars: '$\\dfrac{d_H(\\mathbf{v}_j, \\mathbf{v}_i)}{k}$: tỉ lệ bit bị sai khi gửi $\\mathbf{s}_i$ nhưng nhận nhầm thành $\\mathbf{s}_j$.',
    intuition: 'Mỗi lần nhận nhầm $1$ ký hiệu, ta bị sai trung bình $\\dfrac{d_H}{k}$ bit; vì vậy nếu $2$ ký hiệu cạnh nhau chỉ khác $1$ bit (mã Gray) thì BER nhỏ nhất.',
    hook: 'BER $=$ tổng xác suất nhầm ký hiệu nhân với $\\dfrac{d_H}{k}$.',
    trap: 'Đổi nhãn nhị phân làm thay đổi BER nhưng KHÔNG làm thay đổi SER!',
    tags: ['BER/SER']
  },
  {
    id: 'ch7_erfc', chapter: 7, code: '$\\operatorname{erfc}(x)$', title: 'Hàm $\\operatorname{erfc}(x)$ & Đuôi phân phối Gaussian',
    latex: '\\operatorname{erfc}(x) = \\frac{2}{\\sqrt{\\pi}}\\int_x^{\\infty} e^{-t^2}\\,dt, \\qquad n\\sim\\mathcal{N}(\\mu,\\sigma^2) \\implies \\Pr(n>x) = \\frac{1}{2}\\operatorname{erfc}\\!\\left(\\frac{x-\\mu}{\\sqrt{2}\\,\\sigma}\\right)',
    vars: 'Đơn điệu giảm trên $[0,\\infty)$; $\\operatorname{erfc}(0)=1$; $Q(x) = \\dfrac{1}{2}\\operatorname{erfc}\\!\\left(\\dfrac{x}{\\sqrt{2}}\\right)$. Khi $\\sigma^2 = \\dfrac{N_0}{2}$ thì $\\sqrt{2}\\,\\sigma = \\sqrt{N_0}$.',
    intuition: 'Hàm $\\operatorname{erfc}$ đo phần "đuôi" xác suất nhiễu vượt quá ngưỡng biên gây lỗi; đối số bên trong càng lớn thì xác suất lỗi càng giảm siêu nhanh.',
    hook: 'Mẫu số trong $\\operatorname{erfc}$ luôn là $\\sqrt{2}\\,\\sigma = \\sqrt{2\\sigma^2}$! Với AWGN chuẩn $\\sigma^2=\\dfrac{N_0}{2}$ mới ra $\\sqrt{N_0}$.',
    trap: 'SIÊU BẪY ĐỀ THI HUST: Đề cố tình cho $n \\sim \\mathcal{N}(0, N_0)$ hoặc $\\mathcal{N}(0, 2N_0) \\implies$ phải thay $N_0$ bằng $2\\sigma^2$ trong mọi công thức $\\operatorname{erfc}$!',
    tags: ['BER/SER', 'bẫy HUST']
  },
  {
    id: 'ch7_antipodal_orth', chapter: 7, code: '3 dB', title: 'BER Tín hiệu đối cực vs Trực giao nhị phân',
    latex: '\\Pr_b(e)\\big|_{\\text{đối cực}} = \\frac{1}{2}\\operatorname{erfc}\\!\\left(\\sqrt{\\frac{E_b}{N_0}}\\right), \\qquad \\Pr_b(e)\\big|_{\\text{trực giao}} = \\frac{1}{2}\\operatorname{erfc}\\!\\left(\\sqrt{\\frac{E_b}{2N_0}}\\right)',
    vars: 'Đối cực (BPSK/$2$-PAM): $\\{\\pm\\sqrt{E_b}\\}$; Trực giao (BFSK): $(\\sqrt{E_b}, 0)$ và $(0, \\sqrt{E_b})$.',
    intuition: 'Hai điểm đối xứng qua $O$ cách nhau $2\\sqrt{E_b}$, còn hai điểm vuông góc chỉ cách nhau $\\sqrt{2}\\sqrt{E_b} \\implies$ bình phương khoảng cách nhỏ hơn $1$ nửa (tốn gấp đôi công suất $= 3\\text{ dB}$).',
    hook: 'Đối cực: $\\sqrt{\\dfrac{E_b}{N_0}}$ · Trực giao: $\\sqrt{\\dfrac{E_b}{2N_0}} \\implies$ Đối cực lợi $3\\text{ dB}$!',
    trap: 'Vì $\\operatorname{erfc}$ nghịch biến, bên trong càng nhỏ thì lỗi càng LỚN $\\implies$ trực giao cần $\\dfrac{E_b}{N_0}$ gấp $2$ lần đối cực để đạt cùng BER.',
    tags: ['BER/SER', 'bẫy HUST']
  },
  {
    id: 'ch7_mpam_ser', chapter: 7, code: '$\\frac{m-1}{m}$', title: 'SER chính xác của $m$-PAM theo $\\alpha$',
    latex: 's_k = (2k-1-m)\\alpha \\implies \\Pr_s(e) = \\frac{m-1}{m}\\operatorname{erfc}\\!\\left(\\frac{\\alpha}{\\sqrt{N_0}}\\right)',
    vars: '$d_{\\min} = 2\\alpha$; $m=4 \\to \\dfrac{3}{4}\\operatorname{erfc}\\!\\left(\\dfrac{\\alpha}{\\sqrt{N_0}}\\right)$; $m=16 \\to \\dfrac{15}{16}\\operatorname{erfc}\\!\\left(\\sqrt{\\dfrac{4E_b}{85N_0}}\\right)$.',
    intuition: 'Trong $m$ điểm thẳng hàng, $2$ điểm ngoài cùng chỉ bị lỗi $1$ phía ($\\frac{1}{2}\\operatorname{erfc}$), $(m-2)$ điểm giữa lỗi $2$ phía ($1\\cdot\\operatorname{erfc}$) $\\implies$ trung bình là $\\dfrac{m-1}{m}$.',
    hook: 'Hệ số $m$-PAM luôn là $\\dfrac{m-1}{m}$ (SER) và $\\dfrac{m-1}{mk}$ (BER Gray)!',
    trap: 'Quên hệ số $\\dfrac{m-1}{m}$ hoặc viết nhầm $2\\alpha$ thay vì $\\alpha$ trên tử số của $\\operatorname{erfc}$!',
    tags: ['BER/SER', 'bẫy HUST']
  },

  // ================= CHƯƠNG 8 =================
  {
    id: 'ch8_friis', chapter: 8, code: 'Friis', title: 'Phương trình truyền sóng không gian tự do Friis',
    latex: 'P_R = P_T G_T G_R \\left(\\frac{\\lambda}{4\\pi d}\\right)^2 \\implies d_{\\text{đối cực}} = \\sqrt{2}\\,d_{\\text{trực giao}}',
    vars: '$P_R, P_T\\;[\\text{W}]$: công suất thu/phát; $G_T, G_R$: độ lợi ăng-ten; $\\lambda\\;[\\text{m}]$: bước sóng; $d\\;[\\text{m}]$: khoảng cách.',
    intuition: 'Sóng lan tỏa theo mặt cầu diện tích $4\\pi d^2$ nên công suất thu giảm tỉ lệ nghịch với $d^2$. Đối cực cần ít công suất hơn $1$ nửa nên đi xa hơn $\\sqrt{2}$ lần.',
    hook: 'Công suất thu tỉ lệ $\\dfrac{1}{d^2} \\implies$ lợi $2$ lần công suất $=$ đi xa gấp $\\sqrt{2}$ lần.',
    trap: 'Giáo trình gốc (8.5) bị in ngược phân số thành $\\left(\\dfrac{4\\pi d}{\\lambda}\\right)^2$, công thức đúng là $\\left(\\dfrac{\\lambda}{4\\pi d}\\right)^2$!',
    tags: ['AWGN']
  },
  {
    id: 'ch8_asymptotic', chapter: 8, code: '$d_{\\min}$', title: 'SER & BER tiệm cận khi $\\dfrac{E_b}{N_0} \\to \\infty$',
    latex: '\\Pr_s(e) \\approx \\frac{1}{2}A_{\\min}\\operatorname{erfc}\\!\\left(\\sqrt{\\frac{d_{\\min}^2}{4N_0}}\\right), \\qquad \\Pr_b(e) \\approx \\frac{1}{2}\\frac{w_{\\min}}{k}\\operatorname{erfc}\\!\\left(\\sqrt{\\frac{d_{\\min}^2}{4N_0}}\\right)',
    vars: '$d_{\\min}$: khoảng cách Euclid nhỏ nhất; $A_{\\min}$: số láng giềng TB ở $d_{\\min}$; $w_{\\min}$: tổng $d_H$ TB tới láng giềng $d_{\\min}$ (Gray: $w_{\\min} = A_{\\min}$).',
    intuition: 'Khi tín hiệu rất mạnh so với nhiễu, lỗi hầu như chỉ xảy ra khi điểm bị đẩy sang nhà hàng xóm gần nhất (cách $d_{\\min}$).',
    hook: 'SER: $\\dfrac{1}{2}A_{\\min}\\operatorname{erfc}\\!\\left(\\sqrt{\\dfrac{d_{\\min}^2}{4N_0}}\\right)$ · Đổi $\\sigma^2$ tổng quát: thay $4N_0 \\to 8\\sigma^2$!',
    trap: 'Tráo nhãn phá vỡ mã Gray (VD $4$-PSK) làm $w_{\\min}$ tăng từ $2$ lên $3 \\implies$ BER tăng $1.5$ lần dù SER giữ nguyên!',
    tags: ['BER/SER', 'bẫy HUST']
  },
  {
    id: 'ch8_wiener', chapter: 8, code: '$G_s(f)$', title: 'Định lý Wiener–Khinchin & Công suất từ PSD',
    latex: 'G_s(f) = \\mathcal{F}\\{R_s(\\tau)\\} = \\int_{-\\infty}^{\\infty} R_s(\\tau)e^{-j2\\pi f\\tau}\\,d\\tau, \\qquad P_s = \\int_{-\\infty}^{\\infty} G_s(f)\\,df',
    vars: '$G_s(f)\\;[\\text{W/Hz}]$: mật độ phổ công suất; $R_s(\\tau) = \\mathbb{E}\\{s(t)s(t+\\tau)\\}$: hàm tự tương quan.',
    intuition: 'PSD cho biết công suất tín hiệu phân bổ ở từng tần số như thế nào; cộng hết các tần số lại ra tổng công suất trung bình.',
    hook: 'Tích phân PSD ra CÔNG SUẤT $P_s$ (KHÔNG phải năng lượng!).',
    trap: 'Bẫy Chương 8: Chọn nhầm "PSD dùng để tính năng lượng tín hiệu" $\\to$ SAI!',
    tags: ['PSD', 'bẫy HUST']
  },
  {
    id: 'ch8_psd_linear', chapter: 8, code: '$|P(f)|^2$', title: 'Định lý 8.1: PSD tín hiệu điều chế tuyến tính',
    latex: 'G_s(f) = \\frac{S_a(f)|P(f)|^2}{T} \\xlongequal{\\text{độc lập, }\\mu_a=0} \\frac{\\sigma_a^2 |P(f)|^2}{T}',
    vars: '$S_a(f) = \\sum M_a(i)e^{-j2\\pi fiT}$; $P(f) = \\mathcal{F}\\{p(t)\\}$; $\\sigma_a^2$: phương sai chuỗi biên độ $a[n]$.',
    intuition: 'Khi các ký hiệu độc lập và đối xứng ($\\mu_a = 0$), hình dạng phổ tín hiệu phụ thuộc hoàn toàn vào bình phương phổ xung định hình $|P(f)|^2$.',
    hook: '$\\mu_a = 0 \\implies G_s(f) = \\dfrac{\\sigma_a^2}{T}|P(f)|^2$.',
    trap: 'Chỉ bỏ được thành phần xung Dirac khi $\\mu_a = 0$; nếu $\\mu_a \\neq 0$ (như Unipolar NRZ) sẽ xuất hiện thêm vạch phổ DC!',
    tags: ['PSD']
  },
  {
    id: 'ch8_lti_shift', chapter: 8, code: '$\\frac{1}{4}$', title: 'PSD qua hệ LTI & Quy tắc dịch phổ thông dải',
    latex: 'G_r(f) = |H(f)|^2 G_s(f), \\qquad p\'(t)=p(t)\\cos(2\\pi f_0 t) \\implies G_{s\'}(f) = \\frac{1}{4}\\big[G_s(f-f_0) + G_s(f+f_0)\\big]',
    vars: '$H(f)$: đáp ứng tần số hệ LTI; $f_0$: tần số sóng mang.',
    intuition: 'Nhân tín hiệu với $\\cos(2\\pi f_0 t)$ sẽ chẻ đôi phổ gốc rồi đẩy sang hai bên $\\pm f_0$; vì biên độ chia $2$ nên công suất (bình phương) chia $4$.',
    hook: 'Dịch biên độ nhân $\\dfrac{1}{2} \\implies$ Dịch phổ công suất PSD nhân $\\dfrac{1}{4}$!',
    trap: 'Cặp Fourier hay ra thi: $\\mathcal{F}\\{e^{-|t|}\\} = \\dfrac{2}{1 + 4\\pi^2 f^2} = \\dfrac{2}{1 + \\omega^2}$.',
    tags: ['PSD']
  },
  {
    id: 'ch8_psd_samples', chapter: 8, code: '$\\operatorname{sinc}^2$', title: '3 Phổ công suất mẫu kinh điển',
    latex: '\\begin{aligned} &\\text{Xung vuông } \\pm A P_T(t):\\; G_s(f) = A^2 T\\operatorname{sinc}^2(fT) \\\\ &\\text{Thông dải } \\pm A P_T(t)\\cos(2\\pi f_0 t):\\; G_s(f) = \\frac{A^2 T}{4}\\big[\\operatorname{sinc}^2((f-f_0)T)+\\operatorname{sinc}^2((f+f_0)T)\\big] \\\\ &\\text{Xung sinc } \\pm A\\operatorname{sinc}\\!\\left(\\frac{t}{T}\\right):\\; G_s(f) = A^2 T\\operatorname{rect}_{1/T}(f) \\end{aligned}',
    vars: 'Xung vuông: búp chính rộng $\\dfrac{2}{T}$, búp phụ rộng $\\dfrac{1}{T}$; xung $\\operatorname{sinc}$: phổ chữ nhật hữu hạn trên $\\left[-\\dfrac{1}{2T}, \\dfrac{1}{2T}\\right]$.',
    intuition: 'Hữu hạn thời gian (vuông) $\\leftrightarrow$ Vô hạn tần số ($\\operatorname{sinc}^2$), và ngược lại Vô hạn thời gian ($\\operatorname{sinc}$) $\\leftrightarrow$ Hữu hạn tần số (vuông).',
    hook: 'Vuông thời gian ra $\\operatorname{sinc}^2$ tần số · $\\operatorname{sinc}$ thời gian ra vuông tần số!',
    trap: 'Phổ thông dải của $\\cos$ có hệ số $\\dfrac{A^2 T}{4}$ chứ không phải $\\dfrac{A^2 T}{2}$.',
    tags: ['PSD']
  },

  // ================= CHƯƠNG 9 =================
  {
    id: 'ch9_isi_decomp', chapter: 9, code: 'ISI', title: 'Phân tách đầu ra & Nhiễu liên ký hiệu (ISI)',
    latex: 'x(t) = p(t)\\otimes q(t), \\qquad \\rho[n] = \\underbrace{x[0]a[n]}_{\\text{Mong muốn}} + \\underbrace{\\sum_{i=1}^{\\infty}x[i]a[n-i]}_{\\text{ISI trước}} + \\underbrace{\\sum_{i=-\\infty}^{-1}x[i]a[n-i]}_{\\text{ISI sau}}',
    vars: '$x[i] = x(t_0 + iT)$; $t_0 = T + D$ ($D$: độ trễ).',
    intuition: 'Khi xung bị kênh giới hạn băng thông làm bè ra, đuôi của ký hiệu trước và sau sẽ đè lên thời điểm lấy mẫu của ký hiệu hiện tại gây ISI.',
    hook: 'Muốn hết ISI: tại thời điểm lấy mẫu, chỉ $x[0] = 1$, mọi $x[i \\neq 0] = 0$.',
    trap: 'Nếu xung $p(t)$ hữu hạn trong $[0,T]$ $+$ bộ lọc phối hợp $q(t)=p(T-t)$ thì tự động không có ISI (còn xung rộng $2T$ sẽ gây ISI!).',
    tags: ['ISI']
  },
  {
    id: 'ch9_nyquist_isi', chapter: 9, code: 'Nyquist', title: 'Tiêu chuẩn Nyquist không ISI (Thời gian & Tần số)',
    latex: 'x(t_0 + iT) = \\begin{cases} 1, & i=0 \\\\ 0, & i\\neq 0 \\end{cases} \\iff \\sum_{n=-\\infty}^{+\\infty} X\\!\\left(f - \\frac{n}{T}\\right) = T, \\quad \\forall f',
    vars: '$X(f) = \\mathcal{F}\\{x(t)\\} = P(f)Q(f)$; Băng thông tối thiểu băng gốc $B_{\\min} = \\dfrac{1}{2T}$.',
    intuition: 'Xếp các bản sao phổ cách nhau $\\dfrac{1}{T}$ cộng lại phải phẳng lì bằng $T$; nếu phổ hẹp hơn $\\dfrac{1}{2T}$ sẽ bị hổng lỗ $\\implies$ KHÔNG BAO GIỜ hết ISI.',
    hook: 'Băng gốc không ISI đòi hỏi $f_{\\max} \\ge \\dfrac{1}{2T}$. Nhỏ hơn $\\dfrac{1}{2T}$ là vô nghiệm!',
    trap: 'Bẫy HUST: Nhầm băng thông tối thiểu băng gốc $\\dfrac{1}{2T}$ thành $\\dfrac{1}{T}$!',
    tags: ['ISI', 'băng thông', 'bẫy HUST']
  },
  {
    id: 'ch9_rc', chapter: 9, code: 'RC', title: 'Bộ lọc Cosine nâng (Raised Cosine - RC)',
    latex: 'x(t) = \\frac{\\sin(\\pi t/T)}{\\pi t/T}\\cdot\\frac{\\cos(\\alpha\\pi t/T)}{1 - (2\\alpha t/T)^2}, \\qquad B = \\frac{1+\\alpha}{2T} = \\frac{1+\\alpha}{2}R',
    vars: '$0 \\le \\alpha \\le 1$: hệ số cuốn (roll-off); $\\alpha = 0$ là lọc lý tưởng $\\operatorname{sinc}$ ($B = \\dfrac{1}{2T}$); $\\alpha = 1$ có $B = \\dfrac{1}{T}$.',
    intuition: 'Chấp nhận tốn thêm $\\alpha$ phần băng thông để làm đuôi xung tắt cực nhanh, nhờ đó giảm mạnh rủi ro ISI khi lấy mẫu hơi lệch nhịp.',
    hook: 'RC: mẫu số $1 - \\left(\\dfrac{2\\alpha t}{T}\\right)^2$ · Băng thông băng gốc $B = \\dfrac{1+\\alpha}{2T}$.',
    trap: 'Giáo trình (9.29) in nhầm nhánh đầu $X(f)$ là $1$ thay vì $T$; và (12.4) in nhầm mẫu số thành $1-(\\alpha\\pi t/T)^2$.',
    tags: ['ISI', 'băng thông']
  },
  {
    id: 'ch9_rrc', chapter: 9, code: 'RRC', title: 'Bộ lọc Căn Cosine nâng (Root Raised Cosine - RRC)',
    latex: 'P(f) = Q(f) = \\sqrt{X(f)}, \\qquad p(t) = \\frac{1}{\\sqrt{T}}\\cdot\\frac{\\sin\\!\\left(\\frac{\\pi t}{T}(1-\\alpha)\\right) + \\frac{4\\alpha t}{T}\\cos\\!\\left(\\frac{\\pi t}{T}(1+\\alpha)\\right)}{\\frac{\\pi t}{T}\\left[1 - \\left(\\frac{4\\alpha t}{T}\\right)^2\\right]}',
    vars: 'Đặt RRC ở cả bên phát (TX) và bên thu (RX); băng thông mỗi bên $B = \\dfrac{1+\\alpha}{2T}$.',
    intuition: 'Chẻ đôi bộ lọc RC cho cả phát và thu ($\\sqrt{X}\\cdot\\sqrt{X} = X$) để vừa thỏa mãn Nyquist không ISI, vừa làm bộ lọc phối hợp tối đa hóa SNR!',
    hook: 'RRC có hệ số $\\dfrac{4\\alpha t}{T}$ (RC là $\\dfrac{2\\alpha t}{T}$). Ghép $2$ RRC $= 1$ RC!',
    trap: 'SIÊU BẪY HUST: Bản thân $1$ bộ lọc RRC đứng riêng KHÔNG thỏa mãn Nyquist không ISI! Chỉ khi ghép cặp $\\text{RRC(TX)} + \\text{RRC(RX)}$ mới thành RC không ISI.',
    tags: ['ISI', 'bẫy HUST']
  },

  // ================= CHƯƠNG 10 =================
  {
    id: 'ch10_line_gen', chapter: 10, code: 'Line PSD', title: 'PSD tổng quát của Mã đường truyền ($\\mu_a \\neq 0$)',
    latex: 'G_s(f) = \\frac{\\sigma_a^2 |P(f)|^2}{T} + \\frac{\\mu_a^2}{T^2}\\sum_{n=-\\infty}^{\\infty}\\left|P\\!\\left(\\frac{n}{T}\\right)\\right|^2\\delta\\!\\left(f - \\frac{n}{T}\\right)',
    vars: '$\\mu_a = \\mathbb{E}\\{a[n]\\}$; $\\sigma_a^2 = \\mathbb{E}\\{a^2[n]\\} - \\mu_a^2$; $\\delta(\\cdot)$: xung Dirac (vạch phổ rời rạc).',
    intuition: 'Nếu tín hiệu bị lệch trung bình ($\\mu_a \\neq 0$, như đơn cực chỉ có $+A$ và $0$), nó sinh ra thành phần một chiều (DC) tạo thành các gai xung Dirac trên phổ.',
    hook: 'Lưỡng cực ($\\mu_a=0$) $\\to$ phổ mượt không gai · Đơn cực ($\\mu_a\\neq 0$) $\\to$ có gai $\\delta(f)$ ở DC!',
    trap: 'Unipolar NRZ có $1$ gai ở $f=0$; Unipolar RZ có gai ở $f=0$ và các bội lẻ $\\dfrac{1}{T}$.',
    tags: ['PSD']
  },
  {
    id: 'ch10_6lines', chapter: 10, code: '6 Codes', title: 'Phổ PSD của $6$ Mã đường truyền $2$-PAM',
    latex: '\\begin{aligned} &\\text{Bipolar NRZ: } A^2 T\\operatorname{sinc}^2(fT) \\quad|\\quad \\text{Bipolar RZ: } \\frac{A^2 T}{4}\\operatorname{sinc}^2\\!\\left(\\frac{fT}{2}\\right) \\\\ &\\text{Triangular: } \\frac{A^2 T}{4}\\operatorname{sinc}^4\\!\\left(\\frac{fT}{2}\\right) \\quad|\\quad \\text{Manchester: } A^2 T\\frac{\\sin^4(\\pi fT/2)}{(\\pi fT/2)^2} \\\\ &\\text{Unipolar NRZ: } \\frac{A^2 T}{4}\\operatorname{sinc}^2(fT) + \\frac{A^2}{4}\\delta(f) \\end{aligned}',
    vars: 'Manchester không có DC và đạt đỉnh tại $f \\approx \\dfrac{0.74}{T}$; Triangular có cơ sở $b_1(t) = \\sqrt{\\dfrac{3}{T}}\\Delta_T(t)$.',
    intuition: 'Xung càng hẹp (RZ) phổ càng rộng; xung càng trơn (Tam giác) phổ càng tắt nhanh ($\\operatorname{sinc}^4$); Manchester đảo pha giữa bit nên triệt tiêu hẳn DC.',
    hook: 'NRZ: $\\operatorname{sinc}^2(fT)$ · RZ: $\\operatorname{sinc}^2\\!\\left(\\frac{fT}{2}\\right)$ · Tam giác: $\\operatorname{sinc}^4$ · Manchester: $\\dfrac{\\sin^4(\\pi fT/2)}{(\\pi fT/2)^2}$ ($0$ DC!).',
    trap: 'Unipolar RZ có thêm tổng các gai $\\delta\\!\\left(f - \\dfrac{2i+1}{T}\\right)$ dùng để trích xung đồng hồ.',
    tags: ['PSD']
  },
  {
    id: 'ch10_mpam_energy', chapter: 10, code: '$m\\text{-PAM}$', title: 'Chùm sao, Khoảng cách & Năng lượng $m$-PAM',
    latex: 's_i = (2i-1-m)\\alpha,\\quad d_{\\min} = 2\\alpha,\\quad E_s = \\frac{m^2-1}{3}\\alpha^2 = k E_b \\implies \\alpha = \\sqrt{\\frac{3k E_b}{m^2-1}}',
    vars: '$d = 1$ chiều (bất kể $m$!); $k = \\log_2 m$; $4$-PAM: $\\{\\pm\\alpha, \\pm 3\\alpha\\} \\implies E_s = 5\\alpha^2,\\; E_b = \\dfrac{5}{2}\\alpha^2$.',
    intuition: '$m$ mức biên độ xếp đều trên $1$ đường thẳng đối xứng qua $0$; $m$ càng lớn, năng lượng trung bình tăng theo $m^2$ nên khoảng cách giữa các mức bị nén rất chặt.',
    hook: '$E_s = \\dfrac{m^2-1}{3}\\alpha^2$. Thử $m=4 \\implies \\dfrac{16-1}{3}\\alpha^2 = 5\\alpha^2$!',
    trap: 'Bẫy HUST: Tưởng $4$-PAM hay $16$-PAM có số chiều $d = 4$ hay $16 \\to$ SAI! $m$-PAM luôn là $1$ chiều ($d = 1$).',
    tags: ['năng lượng', 'PAM', 'bẫy HUST']
  },
  {
    id: 'ch10_mpam_bw', chapter: 10, code: '$\\eta_{\\text{PAM}}$', title: 'Băng thông & Hiệu suất phổ $m$-PAM (Băng gốc)',
    latex: 'B_{\\text{id}} = \\frac{R_b}{2k},\\quad \\eta_{\\text{id}} = 2k; \\qquad B_{\\text{RRC}} = \\frac{R_b}{2k}(1+\\alpha),\\quad \\eta_{\\text{RRC}} = \\frac{2k}{1+\\alpha} \\;[\\text{bps/Hz}]',
    vars: '$k = \\log_2 m$; $\\alpha \\in [0,1]$: hệ số cuốn RRC; $R_b = \\eta B$.',
    intuition: 'Vì $m$-PAM truyền ở băng tần cơ sở (chỉ tính phía tần số dương $0\\dots B$), hiệu suất phổ luôn có hệ số $2$ ở tử số.',
    hook: 'PAM băng gốc có số $2$: $\\eta = \\dfrac{2k}{1 + \\alpha}$.',
    trap: 'Top bẫy HUST: Nhầm hệ số $2$ giữa $m$-PAM (băng gốc: $\\dfrac{2k}{1+\\alpha}$) và $m$-PSK / $m$-ASK (thông dải: $\\dfrac{k}{1+\\alpha}$)!',
    tags: ['băng thông', 'PAM', 'bẫy HUST']
  },
  {
    id: 'ch10_mpam_ber', chapter: 10, code: '$\\mathrm{BER}_{\\text{PAM}}$', title: 'BER xấp xỉ của $m$-PAM (Gán nhãn Gray)',
    latex: '\\Pr_b(e) \\approx \\frac{m-1}{mk}\\operatorname{erfc}\\!\\left(\\sqrt{\\frac{3k}{m^2-1}\\frac{E_b}{N_0}}\\right)',
    vars: '$2$-PAM: $\\dfrac{1}{2}\\operatorname{erfc}\\!\\left(\\sqrt{\\dfrac{E_b}{N_0}}\\right)$; $4$-PAM: $\\dfrac{3}{8}\\operatorname{erfc}\\!\\left(\\sqrt{\\dfrac{2}{5}\\dfrac{E_b}{N_0}}\\right)$ — kém $2$-PAM khoảng $4\\text{ dB}$.',
    intuition: 'Thay $\\alpha = \\sqrt{\\dfrac{3k E_b}{m^2-1}}$ vào công thức SER $\\dfrac{m-1}{m}\\operatorname{erfc}\\!\\left(\\dfrac{\\alpha}{\\sqrt{N_0}}\\right)$ rồi chia $k$ (nhờ mã Gray) là ra ngay!',
    hook: 'Ngoài: $\\dfrac{m-1}{mk}$ · Trong căn: $\\dfrac{3k}{m^2-1}$. Thử $m=2, k=1$ ra đúng BPSK!',
    trap: '$4$-PAM kém $2$-PAM khoảng $10\\log_{10}\\!\\left(\\dfrac{5}{2}\\right) \\approx 4\\text{ dB}$ công suất.',
    tags: ['BER/SER', 'PAM']
  },
  {
    id: 'ch10_mask_bw', chapter: 10, code: '$\\eta_{\\text{ASK}}$', title: 'Băng thông & Hiệu suất phổ $m$-ASK (Thông dải)',
    latex: 'B_{\\text{id}} = R = \\frac{R_b}{k},\\quad \\eta_{\\text{id}} = k; \\qquad B_{\\text{RRC}} = \\frac{R_b}{k}(1+\\alpha),\\quad \\eta_{\\text{RRC}} = \\frac{k}{1+\\alpha} \\;[\\text{bps/Hz}]',
    vars: '$p\'(t) = p(t)\\cos(2\\pi f_0 t)$; $d = 1$ chiều; $2$-ASK đối cực chính là $2$-PSK.',
    intuition: 'Đưa $m$-PAM lên sóng mang $\\cos(2\\pi f_0 t)$ tạo ra phổ hai biên đối xứng quanh $f_0 \\implies$ tốn gấp đôi băng thông nên hiệu suất phổ giảm $1$ nửa, nhưng BER giữ nguyên nếu đồng bộ tốt.',
    hook: 'ASK thông dải bỏ số $2$: $\\eta = \\dfrac{k}{1 + \\alpha}$. BER không đổi so với PAM!',
    trap: 'PAM, ASK, PSK, QAM đều là điều chế TUYẾN TÍNH; FSK là phi tuyến!',
    tags: ['băng thông', 'PAM']
  },

  // ================= CHƯƠNG 11 =================
  {
    id: 'ch11_iq', chapter: 11, code: 'I / Q', title: 'Điều chế cầu phương (I/Q) & Đường bao phức',
    latex: 's(t) = i(t)\\cos(2\\pi f_0 t) + q(t)\\sin(2\\pi f_0 t) = \\operatorname{Re}\\{\\tilde{s}(t)e^{j2\\pi f_0 t}\\}, \\qquad \\tilde{s}(t) = i(t) - j q(t)',
    vars: '$d = 2$ chiều; $i(t)$: nhánh đồng pha (I); $q(t)$: nhánh vuông pha (Q); $\\gamma[n] = \\alpha[n] - j\\beta[n]$.',
    intuition: 'Vì $\\cos$ và $\\sin$ vuông góc nhau, ta có thể "cưỡi" $2$ luồng dữ liệu độc lập lên cùng $1$ sóng mang mà không dính vào nhau $\\implies$ tăng gấp đôi hiệu suất phổ!',
    hook: '$s(t) = i\\cos + q\\sin = \\operatorname{Re}\\{(i - jq)e^{j2\\pi f_0 t}\\}$. Nhớ dấu TRỪ trong đường bao phức $i - jq$!',
    trap: 'Mật độ phổ công suất cầu phương: $G_s(f) = \\dfrac{\\sigma_\\alpha^2 + \\sigma_\\beta^2}{4T}\\big[|P(f-f_0)|^2 + |P(f+f_0)|^2\\big]$.',
    tags: ['PSK']
  },
  {
    id: 'ch11_4psk_err', chapter: 11, code: 'QPSK', title: 'BER & SER chính xác của $4$-PSK / QPSK (Gray)',
    latex: '\\Pr_b(e) = \\frac{1}{2}\\operatorname{erfc}\\!\\left(\\sqrt{\\frac{E_b}{N_0}}\\right), \\qquad \\Pr_s(e) = 1 - \\big(1 - \\Pr_b(e)\\big)^2 = \\operatorname{erfc}\\!\\left(\\sqrt{\\frac{E_b}{N_0}}\\right) - \\frac{1}{4}\\operatorname{erfc}^2\\!\\left(\\sqrt{\\frac{E_b}{N_0}}\\right)',
    vars: '$E_s = 2E_b$; $1 \\le \\dfrac{\\mathrm{SER}}{\\mathrm{BER}} \\le 2$; khi $\\dfrac{E_b}{N_0} \\to \\infty$ thì $\\mathrm{SER} \\approx \\operatorname{erfc}\\!\\left(\\sqrt{\\dfrac{E_b}{N_0}}\\right)$.',
    intuition: 'QPSK thực chất là $2$ kênh BPSK chạy song song trên trục I và Q độc lập nhau $\\implies$ BER y hệt BPSK nhưng tốc độ gấp đôi!',
    hook: '$\\mathrm{BER}(4\\text{-PSK}) = \\mathrm{BER}(2\\text{-PSK})$ · $\\mathrm{SER}(4\\text{-PSK})$ tiệm cận $\\approx \\operatorname{erfc}\\!\\left(\\sqrt{\\dfrac{E_b}{N_0}}\\right)$ (KHÔNG có $\\dfrac{1}{2}$!).',
    trap: 'Bẫy HUST cực hay dính: Đề hỏi SER của $4$-PSK khi $\\dfrac{E_b}{N_0} \\to \\infty$ lại chọn nhầm $\\dfrac{1}{2}\\operatorname{erfc}\\!\\left(\\sqrt{\\dfrac{E_b}{N_0}}\\right)$ của BER!',
    tags: ['BER/SER', 'PSK', 'bẫy HUST']
  },
  {
    id: 'ch11_4psk_rect', chapter: 11, code: 'Rect 4P', title: 'SER chính xác $4$-PSK hình chữ nhật $(\\pm\\alpha_1, \\pm\\beta_1)$',
    latex: 'P_s(e) = 1 - \\left[1 - \\frac{1}{2}\\operatorname{erfc}\\!\\left(\\frac{\\alpha_1}{\\sqrt{N_0}}\\right)\\right]\\left[1 - \\frac{1}{2}\\operatorname{erfc}\\!\\left(\\frac{\\beta_1}{\\sqrt{N_0}}\\right)\\right]',
    vars: '$E_s = \\alpha_1^2 + \\beta_1^2$, $E_b = \\dfrac{\\alpha_1^2 + \\beta_1^2}{2}$; nhiễu $2$ nhánh độc lập $\\mathcal{N}\\!\\left(0, \\dfrac{N_0}{2}\\right)$.',
    intuition: 'Nhận đúng ký hiệu 2D khi đồng thời không lỗi trục ngang ($1 - P_I$) VÀ không lỗi trục dọc ($1 - P_Q$).',
    hook: '$P_s = 1 - (1 - P_I)(1 - P_Q) = P_I + P_Q - P_I P_Q$.',
    trap: 'Đừng quên số hạng trừ tích $-\\dfrac{1}{4}\\operatorname{erfc}\\!\\left(\\dfrac{\\alpha_1}{\\sqrt{N_0}}\\right)\\operatorname{erfc}\\!\\left(\\dfrac{\\beta_1}{\\sqrt{N_0}}\\right)$!',
    tags: ['BER/SER', 'PSK']
  },
  {
    id: 'ch11_mpsk_dmin', chapter: 11, code: '$d_{\\text{PSK}}$', title: 'Khoảng cách $d_{\\min}$ & Hiệu suất phổ $m$-PSK',
    latex: 'd_{\\min} = 2\\sqrt{E_s}\\sin\\!\\left(\\frac{\\pi}{m}\\right) = 2\\sqrt{k E_b}\\sin\\!\\left(\\frac{\\pi}{m}\\right), \\qquad B_{\\text{RRC}} = \\frac{R_b}{k}(1+\\alpha), \\quad \\eta_{\\text{RRC}} = \\frac{k}{1+\\alpha}',
    vars: '$d = 2$ chiều ($m \\ge 4$), mọi điểm cùng năng lượng $E_s = kE_b$ trên vòng tròn bán kính $\\sqrt{E_s}$.',
    intuition: '$m$ điểm chia đều vòng tròn $2\\pi$ nên dây cung nối $2$ điểm kề nhau dài đúng $2R\\sin\\!\\left(\\dfrac{\\pi}{m}\\right)$.',
    hook: '$d_{\\min} = 2\\sqrt{kE_b}\\sin\\!\\left(\\dfrac{\\pi}{m}\\right)$ · Hiệu suất phổ thông dải: $\\eta = \\dfrac{k}{1+\\alpha}$.',
    trap: '$4$-PSK lý tưởng có $\\eta = 2\\text{ bps/Hz}$ (không phải $4\\text{ bps/Hz}$!). $2$-PSK có $d=1$, còn $m$-PSK ($m\\ge 4$) luôn có $d=2$.',
    tags: ['PSK', 'băng thông', 'bẫy HUST']
  },
  {
    id: 'ch11_mpsk_ber', chapter: 11, code: '$\\mathrm{BER}_{\\text{PSK}}$', title: 'BER xấp xỉ của $m$-PSK ($m \\ge 4$, Gray, SNR cao)',
    latex: '\\Pr_b(e) \\approx \\frac{1}{k}\\operatorname{erfc}\\!\\left(\\sqrt{\\frac{k E_b}{N_0}\\sin^2\\!\\left(\\frac{\\pi}{m}\\right)}\\right)',
    vars: '$8$-PSK ($k=3$): $\\dfrac{1}{3}\\operatorname{erfc}\\!\\left(\\sqrt{0.439\\dfrac{E_b}{N_0}}\\right)$; $16$-PSK ($k=4$): $\\dfrac{1}{4}\\operatorname{erfc}\\!\\left(\\sqrt{0.152\\dfrac{E_b}{N_0}}\\right)$.',
    intuition: 'Mỗi điểm trên vòng tròn có đúng $A_{\\min} = 2$ hàng xóm gần nhất $\\implies$ hệ số $\\dfrac{1}{2}\\cdot\\dfrac{2}{k}$ rút gọn cực đẹp còn đúng $\\dfrac{1}{k}$!',
    hook: 'Ngoài: $\\dfrac{1}{k}$ · Trong căn: $k\\sin^2\\!\\left(\\dfrac{\\pi}{m}\\right)\\dfrac{E_b}{N_0}$. Nhớ $8$-PSK là $0.439$, $16$-PSK là $0.152$!',
    trap: 'Công thức này áp dụng cho $m \\ge 4$ (với $2$-PSK chỉ có $1$ hàng xóm nên là $\\dfrac{1}{2}\\operatorname{erfc}$, không phải $1\\cdot\\operatorname{erfc}$).',
    tags: ['BER/SER', 'PSK']
  },

  // ================= CHƯƠNG 12 =================
  {
    id: 'ch12_montecarlo', chapter: 12, code: 'AWGN Sim', title: 'Sinh nhiễu AWGN từ $(E_b/N_0)_{\\text{dB}}$ trong Monte-Carlo',
    latex: '\\gamma = 10^{(E_b/N_0)_{\\text{dB}}/10}, \\qquad N_0 = \\frac{E_b}{\\gamma}, \\qquad n[m] = \\sqrt{\\frac{N_0}{2}}\\cdot\\mathrm{randn}',
    vars: '$E_b = \\dfrac{1}{k}\\int_0^{T_s} s^2(t)\\,dt$; $\\mathrm{BER}_{\\text{sim}} = \\dfrac{\\text{số bit sai}}{\\text{tổng số bit mô phỏng}}$.',
    intuition: 'Hàm randn() sinh nhiễu chuẩn phương sai $1$; muốn có phương sai $\\dfrac{N_0}{2}$ thì nhân với độ lệch chuẩn $\\sqrt{\\dfrac{N_0}{2}}$.',
    hook: 'Đổi $\\text{dB} \\to$ tính $N_0 = \\dfrac{E_b}{\\gamma} \\to$ nhân randn với $\\sqrt{\\dfrac{N_0}{2}}$.',
    trap: 'Quên lấy căn bậc hai $\\sqrt{\\dfrac{N_0}{2}}$ khi nhân với randn() sẽ làm sai phương sai nhiễu!',
    tags: ['AWGN']
  }
];
