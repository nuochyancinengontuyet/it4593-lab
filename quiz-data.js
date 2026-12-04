// IT4593 - Ngân hàng Quiz 4 Tầng + Bộ sinh bài thế số động (Dynamic Math Generator)
// Toàn bộ công thức inline & display đều chuẩn KaTeX ($...$ / $$...$$)

window.IT4593_TIERS = {
  1: { name: 'Tầng 1 · Nhớ mặt chữ', short: 'Nhớ mặt chữ', badge: 'TIER 1' },
  2: { name: 'Tầng 2 · Hiểu bản chất', short: 'Hiểu bản chất', badge: 'TIER 2' },
  3: { name: 'Tầng 3 · Thế số siêu tốc', short: 'Thế số nhanh', badge: 'TIER 3' },
  4: { name: 'Tầng 4 · Săn bẫy HUST', short: 'Săn bẫy HUST', badge: 'BẪY HUST' }
};

window.IT4593_QUIZ = [
  // ================= CHƯƠNG 1 =================
  {
    id: 'q1_1', chapter: 1, tier: 1, formulaId: 'ch1_shannon',
    prompt: 'Chọn công thức đúng của Dung lượng kênh Shannon (tốc độ tối đa không lỗi):',
    displayLatex: 'R = \\boxed{?}',
    options: [
      { latex: 'B\\log_2(1 + \\mathrm{SNR})' },
      { latex: 'B\\log_{10}(1 + \\mathrm{SNR})' },
      { latex: '2B\\log_2(1 + \\mathrm{SNR})' },
      { latex: 'B\\log_2(\\mathrm{SNR})' }
    ],
    correct: 0,
    hint: 'Đơn vị là $\\text{bps}$ nên dùng $\\log_2$, và bên trong phải có $1 + \\mathrm{SNR}$.',
    feedback: {
      why: 'Dung lượng Shannon $R = B\\log_2(1 + \\mathrm{SNR})\\;[\\text{bps}]$ đo số bit tối đa truyền qua băng thông $B$ trong $1\\text{ giây}$.',
      trap: 'Dễ nhầm sang $\\log_{10}$ hoặc nhân thêm hệ số $2$ như định lý Nyquist.',
      hook: 'Cứ nhớ $B\\log_2(1 + \\mathrm{SNR})$ — không có số $2$ phía trước!'
    }
  },
  {
    id: 'q1_2', chapter: 1, tier: 2, formulaId: 'ch1_shannon_inf',
    prompt: 'Khi tăng băng thông $B \\to \\infty$ với công suất phát $S$ và mật độ nhiễu $N_0$ cố định, dung lượng kênh Shannon $R$ sẽ:',
    options: [
      { text: 'Tiến tới giới hạn hữu hạn $\\dfrac{S}{N_0}\\log_2 e \\approx 1.44\\,\\dfrac{S}{N_0}$' },
      { text: 'Tiến ra vô cùng ($+\\infty$) vì $R$ tỉ lệ thuận với $B$' },
      { text: 'Giảm dần về $0$ vì nhiễu $B N_0$ tăng ra vô cùng' },
      { text: 'Không đổi và luôn bằng $\\dfrac{S}{N_0}$' }
    ],
    correct: 0,
    hint: 'Mở rộng băng thông $B$ cũng làm tổng công suất nhiễu $N = B N_0$ tăng theo!',
    feedback: {
      why: 'Đặt $x = \\dfrac{S}{B N_0} \\to 0$, ta có $\\log_2(1+x) \\approx x\\log_2 e$, nên $B$ bị triệt tiêu còn $\\dfrac{S}{N_0}\\log_2 e$.',
      trap: 'Nhiều bạn nhìn $B$ phía trước tưởng $B \\to \\infty$ thì $R \\to \\infty$, quên mất $B$ cũng nằm ở mẫu số của $\\mathrm{SNR} = \\dfrac{S}{B N_0}$!',
      hook: '$B \\to \\infty$ không cho tốc độ vô hạn, bị chặn trần ở $1.44\\,\\dfrac{S}{N_0}$.'
    }
  },
  {
    id: 'q1_3', chapter: 1, tier: 3, formulaId: 'ch1_snr_db',
    prompt: 'Một kênh truyền có băng thông $B = 20\\text{ MHz}$ và $\\mathrm{SNR} = 30\\text{ dB}$. Dung lượng kênh Shannon $R$ xấp xỉ bằng:',
    options: [
      { text: '$199.34\\text{ Mbps}$' },
      { text: '$99.08\\text{ Mbps}$' },
      { text: '$600\\text{ Mbps}$' },
      { text: '$19.93\\text{ Mbps}$' }
    ],
    correct: 0,
    hint: 'Bắt buộc đổi $30\\text{ dB}$ sang tuyến tính $10^{30/10} = 1000$ trước khi thay vào $\\log_2$!',
    feedback: {
      why: '$\\mathrm{SNR} = 10^{30/10} = 1000 \\implies R = 20 \\log_2(1001) \\approx 20 \\times 9.967 = 199.34\\text{ Mbps}$.',
      trap: 'Đáp án $99.08\\text{ Mbps}$ là bẫy cho ai thay thẳng số $30$ vào $20\\log_2(1+30)$ mà quên đổi $\\text{dB}$!',
      hook: '$30\\text{ dB} = 1000$ · $20\\text{ dB} = 100$ · $10\\text{ dB} = 10$ · $3\\text{ dB} \\approx 2$.'
    }
  },
  {
    id: 'q1_4', chapter: 1, tier: 4, formulaId: 'ch1_quant',
    prompt: '[Bẫy HUST] Tín hiệu tương tự có dải biên độ $x_{\\max} - x_{\\min}$ được lượng tử hóa đều bằng $n$ bit/mẫu. Sai số lượng tử tối đa là:',
    options: [
      { latex: '\\frac{x_{\\max} - x_{\\min}}{2^{n+1}}' },
      { latex: '\\frac{x_{\\max} - x_{\\min}}{2^n}' },
      { latex: '\\frac{x_{\\max} - x_{\\min}}{2^{n-1}}' },
      { latex: '\\frac{x_{\\max} - x_{\\min}}{n}' }
    ],
    correct: 0,
    hint: 'Bước lượng tử $\\Delta$ chia cho $2^n$, còn sai số làm tròn lớn nhất chỉ bằng một nửa bước lượng tử $\\dfrac{\\Delta}{2}$.',
    feedback: {
      why: 'Có $2^n$ mức nên bước lượng tử $\\Delta = \\dfrac{x_{\\max} - x_{\\min}}{2^n}$; làm tròn về mức gần nhất lệch tối đa $\\dfrac{\\Delta}{2} = \\dfrac{x_{\\max} - x_{\\min}}{2^{n+1}}$.',
      trap: 'Cực dễ chọn nhầm $\\Delta = \\dfrac{x_{\\max} - x_{\\min}}{2^n}$ khi đọc lướt đề!',
      hook: 'Bước lượng tử chia $2^n$ · Sai số cực đại chia $2^{n+1}$.'
    }
  },
  {
    id: 'q1_5', chapter: 1, tier: 4, formulaId: 'ch1_snr_db',
    prompt: '[Bẫy HUST] Kênh AWGN có băng thông $B = 10\\text{ MHz}$, công suất phát $P = 100\\text{ mW}$, mật độ phổ công suất nhiễu $N_0 = 10^{-9}\\text{ W/Hz}$. Tính $\\mathrm{SNR}$ tuyến tính:',
    options: [
      { latex: '\\mathrm{SNR} = 10' },
      { latex: '\\mathrm{SNR} = 10^8' },
      { latex: '\\mathrm{SNR} = 100' },
      { latex: '\\mathrm{SNR} = 10^4' }
    ],
    correct: 0,
    hint: 'Đổi $100\\text{ mW} = 0.1\\text{ W}$ và nhớ tổng công suất nhiễu là $N = B N_0$!',
    feedback: {
      why: '$P = 0.1\\text{ W}$, $N = B N_0 = 10^7 \\times 10^{-9} = 0.01\\text{ W} \\implies \\mathrm{SNR} = \\dfrac{0.1}{0.01} = 10$.',
      trap: 'Quên nhân $B$ vào $N_0$ sẽ ra $10^8$; quên đổi $\\text{mW}$ sang $\\text{W}$ sẽ lệch $1000$ lần!',
      hook: 'Thấy đơn vị $\\text{W/Hz}$ là phải nhân với $B\\;[\\text{Hz}]$ ngay lập tức!'
    }
  },

  // ================= CHƯƠNG 2 =================
  {
    id: 'q2_1', chapter: 2, tier: 4, formulaId: 'ch1_nyquist',
    prompt: '[Bẫy HUST] Tần số lấy mẫu tối thiểu (Nyquist) để khôi phục không méo tín hiệu $x(t) = \\cos(8\\pi t) + \\cos(14\\pi t) + \\cos^2(8\\pi t)$ là:',
    options: [
      { text: '$16\\text{ Hz}$' },
      { text: '$14\\text{ Hz}$' },
      { text: '$8\\text{ Hz}$' },
      { text: '$28\\text{ Hz}$' }
    ],
    correct: 0,
    hint: 'Cẩn thận số hạng $\\cos^2(8\\pi t)$ — hãy hạ bậc lượng giác để tìm $f_{\\max}$ thực sự!',
    feedback: {
      why: '$\\cos^2(8\\pi t) = \\dfrac{1 + \\cos(16\\pi t)}{2}$ có tần số $f = \\dfrac{16\\pi}{2\\pi} = 8\\text{ Hz} > 7\\text{ Hz}$. Vậy $f_{\\max} = 8\\text{ Hz} \\implies f_s \\ge 2\\cdot 8 = 16\\text{ Hz}$.',
      trap: 'Ai bỏ qua $\\cos^2(8\\pi t)$ sẽ tưởng $f_{\\max} = 7\\text{ Hz}$ và chọn bẫy $14\\text{ Hz}$!',
      hook: 'Thấy $\\sin^2$ hoặc $\\cos^2$ $\\to$ nhân đôi tần số bên trong ngay!'
    }
  },
  {
    id: 'q2_2', chapter: 2, tier: 1, formulaId: 'ch2_quick_ep',
    prompt: 'Công suất trung bình của tín hiệu tuần hoàn thực $g(t) = A\\cos(\\omega_0 t + \\theta)$ là:',
    displayLatex: 'P_g = \\boxed{?}',
    options: [
      { latex: '\\frac{A^2}{2}' },
      { latex: 'A^2' },
      { latex: '\\frac{A^2}{4}' },
      { latex: '0' }
    ],
    correct: 0,
    hint: 'Trung bình của $\\cos^2(x)$ trên một chu kỳ luôn bằng $\\dfrac{1}{2}$.',
    feedback: {
      why: '$P = \\dfrac{1}{T_0}\\int A^2\\cos^2(\\omega_0 t+\\theta)\\,dt = \\dfrac{A^2}{2}$, không phụ thuộc tần số $\\omega_0$ hay pha $\\theta$.',
      trap: 'Phân biệt với hàm phức $A e^{j(\\omega_0 t+\\theta)}$ có $|g(t)|^2 = A^2$ nên $P = A^2$ (không chia $2$)!',
      hook: '$\\cos/\\sin$ thực $\\to \\dfrac{A^2}{2}$ · $e^{j\\omega t}$ phức $\\to A^2$.'
    }
  },
  {
    id: 'q2_3', chapter: 2, tier: 4, formulaId: 'ch2_quick_ep',
    prompt: '[Đề thi HUST] Cho tín hiệu phức $x(t) = A e^{j(2\\pi f_0 t + \\varphi)}$. Phát biểu nào ĐÚNG?',
    options: [
      { text: 'Là tín hiệu công suất với $P = A^2$ và năng lượng $E = \\infty$' },
      { text: 'Là tín hiệu công suất với $P = \\dfrac{A^2}{2}$ và năng lượng $E = \\infty$' },
      { text: 'Là tín hiệu năng lượng với $E = A^2$ và công suất $P = 0$' },
      { text: 'Không phải tín hiệu năng lượng cũng không phải tín hiệu công suất' }
    ],
    correct: 0,
    hint: 'Mô-đun của số phức $e^{j\\theta}$ luôn bằng $1$ tại mọi thời điểm $t$!',
    feedback: {
      why: '$|x(t)|^2 = |A|^2 |e^{j(2\\pi f_0 t+\\varphi)}|^2 = A^2$ là hằng số trên toàn trục thời gian $\\implies P = A^2$ hữu hạn và $E = \\infty$.',
      trap: 'Nhiều bạn quen tay chọn $\\dfrac{A^2}{2}$ như hàm $\\cos$ thực, hoặc nhầm sang năng lượng $E = A^2$!',
      hook: '$e^{j\\theta}$ nằm trên vòng tròn đơn vị nên $|e^{j\\theta}| = 1 \\implies P = A^2$!'
    }
  },
  {
    id: 'q2_4', chapter: 2, tier: 3, formulaId: 'ch2_time_ops',
    prompt: 'Biết tín hiệu $x(t)$ có năng lượng bằng $E$. Năng lượng của tín hiệu $y(t) = x(2t - 3)$ bằng:',
    options: [
      { latex: '\\frac{E}{2}' },
      { latex: '2E' },
      { latex: 'E' },
      { latex: '\\frac{E}{4}' }
    ],
    correct: 0,
    hint: 'Dịch thời gian ($-3$) không đổi năng lượng; nén thời gian $2$ lần ($2t$) làm diện tích hẹp đi mấy lần?',
    feedback: {
      why: 'Đổi biến $u = 2t - 3 \\implies dt = \\dfrac{du}{2} \\implies E_y = \\int |x(u)|^2\\dfrac{du}{2} = \\dfrac{E}{2}$. Tổng quát: $E\\{x(at+b)\\} = \\dfrac{E}{|a|}$.',
      trap: 'Dễ nhầm nhân $2$ thành $2E$ hoặc chia cho $a^2 = 4$!',
      hook: 'Nén ngang $a$ lần $\\to$ năng lượng giảm $a$ lần: $\\dfrac{E}{|a|}$.'
    }
  },
  {
    id: 'q2_5', chapter: 2, tier: 4, formulaId: 'ch2_periodic',
    prompt: '[Bẫy HUST] Tín hiệu rời rạc $x[n] = 2\\cos(2n) - \\sin(2n)$ có tuần hoàn không?',
    options: [
      { text: 'KHÔNG tuần hoàn, vì $\\dfrac{\\Omega_0}{2\\pi} = \\dfrac{1}{\\pi} \\notin \\mathbb{Q}$' },
      { text: 'Có tuần hoàn, với chu kỳ $N = \\pi$' },
      { text: 'Có tuần hoàn, với chu kỳ $N = 2$' },
      { text: 'Có tuần hoàn, với chu kỳ $N = 2\\pi$' }
    ],
    correct: 0,
    hint: 'Chu kỳ $N$ của tín hiệu rời rạc bắt buộc phải là số nguyên dương ($N \\in \\mathbb{Z}^+$)!',
    feedback: {
      why: 'Để $\\cos(2(n+N)) = \\cos(2n)$ thì $2N = 2k\\pi \\implies N = k\\pi$, không tồn tại số nguyên dương $N, k$ nào thỏa mãn.',
      trap: 'Tín hiệu liên tục $\\cos(2t)$ tuần hoàn chu kỳ $\\pi$, nhưng rời rạc $\\cos(2n)$ thì KHÔNG tuần hoàn!',
      hook: 'Rời rạc $\\cos(\\Omega_0 n)$ muốn tuần hoàn thì $\\Omega_0$ phải dính $\\pi$ để triệt tiêu với $2\\pi$!'
    }
  },
  {
    id: 'q2_6', chapter: 2, tier: 4, formulaId: 'ch2_rect_spec',
    prompt: 'Phổ BIÊN ĐỘ $|X(f)|$ của xung chữ nhật $x(t) = \\operatorname{rect}(t)$ (bằng $1$ trên $[-\\frac{1}{2}, \\frac{1}{2}]$) là:',
    options: [
      { latex: '\\left|\\frac{\\sin(\\pi f)}{\\pi f}\\right|' },
      { latex: '\\frac{\\sin(\\pi f)}{\\pi f}' },
      { latex: '\\left(\\frac{\\sin(\\pi f)}{\\pi f}\\right)^2' },
      { latex: '\\left|\\frac{\\cos(\\pi f)}{\\pi f}\\right|' }
    ],
    correct: 0,
    hint: 'Để ý chữ "Phổ BIÊN ĐỘ" — biên độ không bao giờ âm!',
    feedback: {
      why: '$X(f) = \\operatorname{sinc}(f) = \\dfrac{\\sin(\\pi f)}{\\pi f}$ có thể âm ở các búp phụ, nên phổ biên độ $|X(f)|$ bắt buộc có dấu trị tuyệt đối.',
      trap: 'Rất nhiều bạn chọn phương án thiếu trị tuyệt đối hoặc nhầm sang phổ công suất $\\operatorname{sinc}^2$.',
      hook: 'Phổ biên độ $\\to$ có dấu $|\\cdot|$ · Phổ công suất PSD $\\to$ bình phương $\\operatorname{sinc}^2$.'
    }
  },

  // ================= CHƯƠNG 3 =================
  {
    id: 'q3_1', chapter: 3, tier: 4, formulaId: 'ch3_ideal_bits',
    prompt: '[Bẫy HUST] Với chuỗi bit ngẫu nhiên lý tưởng $u_T[i] \\in \\{0, 1\\}$ ($\\Pr(0)=\\Pr(1)=0.5$), giá trị kỳ vọng $\\mathbb{E}\\{u_T[i]^2\\}$ bằng:',
    options: [
      { latex: '\\frac{1}{2}' },
      { latex: '\\frac{1}{4}' },
      { latex: '1' },
      { latex: '0' }
    ],
    correct: 0,
    hint: 'Thử bình phương trực tiếp hai giá trị $0^2$ và $1^2$ rồi lấy trung bình!',
    feedback: {
      why: '$\\mathbb{E}\\{u^2\\} = 0^2\\cdot 0.5 + 1^2\\cdot 0.5 = \\dfrac{1}{2}$. Vì $u \\in \\{0, 1\\}$ nên $u^2 = u$.',
      trap: 'Cực dễ nhầm $\\mathbb{E}\\{u^2\\}$ với $(\\mathbb{E}\\{u\\})^2 = \\left(\\dfrac{1}{2}\\right)^2 = \\dfrac{1}{4}$!',
      hook: 'Bit nhị phân bình phương vẫn y nguyên $\\implies \\mathbb{E}\\{u^2\\} = \\mathbb{E}\\{u\\} = \\dfrac{1}{2}$.'
    }
  },
  {
    id: 'q3_2', chapter: 3, tier: 3, formulaId: 'ch3_hamming',
    prompt: 'Trong không gian Hamming $H_k$ (gồm $2^k$ vector nhị phân độ dài $k$), số cặp vector (không kể thứ tự) có khoảng cách Hamming bằng $1$ là:',
    options: [
      { latex: 'k\\cdot 2^{k-1}' },
      { latex: 'k\\cdot 2^k' },
      { latex: '2^{k-1}' },
      { latex: '\\frac{k(k-1)}{2}' }
    ],
    correct: 0,
    hint: 'Mỗi vector có $k$ láng giềng khác đúng $1$ bit, và mỗi cặp bị đếm $2$ lần!',
    feedback: {
      why: 'Tổng số đầu nối $= k\\cdot 2^k$; mỗi cặp $(\\mathbf{u}, \\mathbf{v})$ đếm $2$ lần nên số cặp $= \\dfrac{k\\cdot 2^k}{2} = k\\cdot 2^{k-1}$ (VD: $H_3$ có $3\\cdot 4 = 12$ cặp).',
      trap: 'Quên chia $2$ sẽ ra $k\\cdot 2^k$!',
      hook: 'Số cạnh hình lập phương $k$ chiều $= k\\cdot 2^{k-1}$. Thử $k=2$: $2\\cdot 2 = 4$ cạnh!'
    }
  },
  {
    id: 'q3_3', chapter: 3, tier: 4, formulaId: 'ch3_rates',
    prompt: '[Bẫy HUST] Trong điều chế $4$-ASK ($m = 4$ tín hiệu), mối quan hệ giữa tốc độ ký hiệu $R_s$ và tốc độ bit $R_b$ là:',
    options: [
      { text: '$R_s = \\dfrac{R_b}{2}$ (tốc độ ký hiệu bằng một nửa tốc độ bit)' },
      { text: '$R_s = 2 R_b$ (tốc độ ký hiệu gấp đôi tốc độ bit)' },
      { text: '$R_s = \\dfrac{R_b}{4}$ (tốc độ ký hiệu bằng $\\dfrac{1}{4}$ tốc độ bit)' },
      { text: '$R_s = R_b$' }
    ],
    correct: 0,
    hint: '$m = 4 \\implies$ mỗi ký hiệu chở $k = \\log_2 4 = 2$ bit. Gửi ít gói hơn hay nhiều gói hơn?',
    feedback: {
      why: '$k = \\log_2 4 = 2\\text{ bit/ký hiệu} \\implies T = 2T_b$ và $R_s = \\dfrac{R_b}{k} = \\dfrac{R_b}{2}$.',
      trap: 'Bẫy đề thi hay ghi "symbol rate gấp đôi bit rate" hoặc chia nhầm cho $m=4$ thay vì $k=2$!',
      hook: '$1$ xe chở $k$ người $\\to$ số chuyến xe ($R_s$) giảm $k$ lần: $R_s = \\dfrac{R_b}{k}$!'
    }
  },
  {
    id: 'q3_4', chapter: 3, tier: 2, formulaId: 'ch3_rates',
    prompt: 'Cách phân biệt nhanh chùm tín hiệu $4$-PAM và $4$-ASK từ biểu thức toán học:',
    options: [
      { text: '$4$-PAM chỉ dùng xung chữ nhật $P_T(t)$ (băng gốc); $4$-ASK nhân thêm sóng mang $\\cos(2\\pi f_0 t)$ hoặc $\\sin(2\\pi f_0 t)$ (thông dải)' },
      { text: '$4$-PAM thay đổi pha sóng mang; $4$-ASK thay đổi biên độ sóng mang' },
      { text: '$4$-PAM có $4$ chiều không gian; $4$-ASK có $1$ chiều không gian' },
      { text: '$4$-PAM và $4$-ASK có biểu thức giống hệt nhau' }
    ],
    correct: 0,
    hint: 'PAM là Pulse Amplitude Modulation (xung băng gốc), ASK là Amplitude Shift Keying (sóng mang).',
    feedback: {
      why: 'Cả hai đều là $1$ chiều ($d=1$) và thay đổi biên độ, nhưng ASK nhân thêm sóng mang $\\cos/\\sin$ để truyền thông dải.',
      trap: 'Nhầm PAM với PSK (dịch pha) hoặc tưởng $4$-PAM có $4$ chiều!',
      hook: 'Thấy $P_T(t)$ trần trụi $\\to$ PAM · Thấy nhân $\\cos(2\\pi f_0 t)$ $\\to$ ASK.'
    }
  },

  // ================= CHƯƠNG 4 =================
  {
    id: 'q4_1', chapter: 4, tier: 4, formulaId: 'ch4_orthonormal',
    prompt: '[Bẫy HUST] Chùm tín hiệu $4$-ASK gồm $4$ tín hiệu $\\{\\pm V P_T(t)\\cos(2\\pi f_0 t),\\; \\pm 3V P_T(t)\\cos(2\\pi f_0 t)\\}$. Số chiều $d$ của không gian tín hiệu là:',
    options: [
      { latex: 'd = 1' },
      { latex: 'd = 2' },
      { latex: 'd = 4' },
      { latex: 'd = 3' }
    ],
    correct: 0,
    hint: 'Cả $4$ tín hiệu đều chỉ là bội số ($\\pm V, \\pm 3V$) của cùng một hàm sóng!',
    feedback: {
      why: 'Mọi tín hiệu đều tỉ lệ với cơ sở duy nhất: $$b_1(t) = \\sqrt{\\frac{2}{T}}\\,P_T(t)\\cos(2\\pi f_0 t)$$ nên chỉ cần đúng $d = 1$ chiều.',
      trap: 'Cực dễ nhìn số $4$ trong "$4$-ASK" rồi khoanh nhầm $d = 4$!',
      hook: 'Luôn nhớ $d \\le m$: $m$-PAM và $m$-ASK luôn là $d = 1$; $m$-PSK ($m\\ge 4$) luôn là $d = 2$!'
    }
  },
  {
    id: 'q4_2', chapter: 4, tier: 4, formulaId: 'ch4_parseval',
    prompt: '[Bẫy HUST] Trên cơ sở trực chuẩn $\\{b_1(t), b_2(t)\\}$, tín hiệu $s(t) = b_1(t) + 2b_2(t)$ có năng lượng bằng:',
    options: [
      { latex: '5' },
      { latex: '\\sqrt{5}' },
      { latex: '3' },
      { latex: '9' }
    ],
    correct: 0,
    hint: 'Định lý Parseval: năng lượng bằng BÌNH PHƯƠNG chuẩn vector, KHÔNG lấy căn!',
    feedback: {
      why: '$s(t) \\leftrightarrow (1, 2) \\implies E_s = 1^2 + 2^2 = 5$ (vì $\\int b_1^2 = \\int b_2^2 = 1$ và $\\int b_1 b_2 = 0$).',
      trap: 'Nhiều bạn quen tính độ dài vector $\\sqrt{1^2+2^2} = \\sqrt{5}$ mà quên bình phương!',
      hook: 'Năng lượng $=$ Tổng bình phương tọa độ (tuyệt đối không lấy căn!).'
    }
  },
  {
    id: 'q4_3', chapter: 4, tier: 4, formulaId: 'ch4_parseval',
    prompt: '[Bẫy HUST] Một chùm tín hiệu có $m = 16$ tín hiệu với năng lượng trung bình mỗi ký hiệu là $E_s$. Năng lượng trung bình mỗi bit $E_b$ là:',
    options: [
      { latex: '\\frac{E_s}{4}' },
      { latex: '\\frac{E_s}{16}' },
      { latex: '4 E_s' },
      { latex: '\\frac{E_s}{2}' }
    ],
    correct: 0,
    hint: 'Chia $E_s$ cho số bit trên một ký hiệu $k = \\log_2 m$, không phải chia cho $m$!',
    feedback: {
      why: '$m = 16 \\implies k = \\log_2 16 = 4\\text{ bit/ký hiệu} \\implies E_b = \\dfrac{E_s}{k} = \\dfrac{E_s}{4}$.',
      trap: 'Rất hay chia nhầm cho $m = 16$!',
      hook: '$E_b = \\dfrac{E_s}{\\log_2 m}$ — luôn lấy $\\log_2 m$ trước khi chia!'
    }
  },
  {
    id: 'q4_4', chapter: 4, tier: 1, formulaId: 'ch4_common_basis',
    prompt: 'Vector cơ sở trực chuẩn hóa cho sóng mang $P_T(t)\\cos(2\\pi f_0 t)$ trên $[0, T]$ (với $2f_0 T \\in \\mathbb{Z}$) là:',
    displayLatex: 'b_1(t) = \\boxed{?}\\, P_T(t)\\cos(2\\pi f_0 t)',
    options: [
      { latex: '\\sqrt{\\frac{2}{T}}' },
      { latex: '\\frac{1}{\\sqrt{T}}' },
      { latex: '\\frac{2}{T}' },
      { latex: '\\frac{1}{\\sqrt{2T}}' }
    ],
    correct: 0,
    hint: 'Tính năng lượng $\\int_0^T \\cos^2(2\\pi f_0 t)\\,dt = \\dfrac{T}{2}$ rồi chia cho căn bậc hai của năng lượng đó.',
    feedback: {
      why: '$E\\{P_T(t)\\cos(2\\pi f_0 t)\\} = \\dfrac{T}{2} \\implies$ chia cho $\\sqrt{\\dfrac{T}{2}}$, tức nhân $\\sqrt{\\dfrac{2}{T}}$.',
      trap: 'Rất dễ nhầm với $\\dfrac{1}{\\sqrt{T}}$ của xung chữ nhật băng gốc!',
      hook: 'Xung vuông: $\\dfrac{1}{\\sqrt{T}}$ · Xung $\\cos/\\sin$: $\\sqrt{\\dfrac{2}{T}}$ (thêm số $2$ trên tử!).'
    }
  },
  {
    id: 'q4_5', chapter: 4, tier: 4, formulaId: 'ch4_orthonormal',
    prompt: '[Bẫy HUST] Cho $\\{\\phi_1, \\phi_2\\}$ là một cơ sở trực chuẩn. Tập nào sau đây KHÔNG phải là cơ sở trực chuẩn?',
    options: [
      { latex: '\\{\\phi_1 - \\phi_2,\\; \\phi_1 + \\phi_2\\}' },
      { latex: '\\{\\phi_2,\\; \\phi_1\\}' },
      { latex: '\\left\\{\\frac{\\phi_1 + 2\\phi_2}{\\sqrt{5}},\\; \\frac{2\\phi_1 - \\phi_2}{\\sqrt{5}}\\right\\}' },
      { latex: '\\{-\\phi_1,\\; \\phi_2\\}' }
    ],
    correct: 0,
    hint: 'Cơ sở trực chuẩn phải thỏa đồng thời $2$ điều kiện: trực giao ($=0$) VÀ năng lượng đơn vị ($=1$)!',
    feedback: {
      why: '$\\phi_1 - \\phi_2$ và $\\phi_1 + \\phi_2$ trực giao với nhau, nhưng có năng lượng $1^2 + 1^2 = 2 \\neq 1$ nên chưa chuẩn hóa!',
      trap: 'Thấy vuông góc là chọn ngay mà quên kiểm tra độ dài bằng $1$.',
      hook: 'Trực chuẩn $=$ Trực giao ($0$) $+$ Chuẩn hóa (năng lượng $= 1$)!'
    }
  },
  {
    id: 'q4_6', chapter: 4, tier: 2, formulaId: 'ch4_ergodic',
    prompt: '[Đề thi GK HUST] Nhiệt độ hoạt động của bộ thu nên cao hay thấp, và tại sao?',
    options: [
      { text: 'Thấp, vì mật độ phổ tạp âm nhiệt $N_0 = kT$ tỉ lệ thuận với nhiệt độ tuyệt đối $T$' },
      { text: 'Cao, để tăng tốc độ di chuyển của electron xử lý tín hiệu' },
      { text: 'Không ảnh hưởng vì kênh AWGN không phụ thuộc nhiệt độ' },
      { text: 'Cao, để tăng năng lượng $E_b$ của tín hiệu thu' }
    ],
    correct: 0,
    hint: 'Nhớ công thức $N_0 = kT$ với $k = 1.38 \\times 10^{-23}\\text{ J/K}$ là hằng số Boltzmann!',
    feedback: {
      why: 'Tạp âm nhiệt trắng Gaussian có PSD là $\\dfrac{N_0}{2}$ với $N_0 = kT$. Nhiệt độ $T$ càng thấp $\\to$ nhiễu càng nhỏ $\\to \\mathrm{SNR}$ càng cao.',
      trap: 'Câu lý thuyết rất hay ra trong đề giữa kỳ trắc nghiệm SoICT!',
      hook: 'Nóng thì ồn ($N_0 = kT$ tăng) $\\to$ Bộ thu phải MÁT!'
    }
  },

  // ================= CHƯƠNG 5 =================
  {
    id: 'q5_1', chapter: 5, tier: 4, formulaId: 'ch5_map_ml',
    prompt: '[Bẫy HUST] Phát biểu nào sau đây SAI khi nói về tiêu chuẩn MAP và ML?',
    options: [
      { text: 'Tiêu chuẩn ML chỉ sử dụng được khi biết chính xác phân phối tiên nghiệm $\\Pr(X = x)$' },
      { text: 'Tiêu chuẩn MAP luôn cho lời giải tối thiểu hóa xác suất lỗi quyết định' },
      { text: 'Khi các tín hiệu phát đồng xác suất $\\Pr(\\mathbf{s}_i) = \\dfrac{1}{m}$, tiêu chuẩn ML tương đương hoàn toàn với MAP' },
      { text: 'Trên kênh AWGN, tiêu chuẩn ML tương đương với tiêu chuẩn khoảng cách Euclid ngắn nhất' }
    ],
    correct: 0,
    hint: 'Trong $2$ tiêu chuẩn MAP và ML, cái nào KHÔNG cần biết xác suất tiên nghiệm?',
    feedback: {
      why: 'MAP mới cần biết xác suất tiên nghiệm $\\Pr(X=x)$; còn ML cực đại hóa $\\Pr(Y=y\\mid X=x)$ nên không cần biết phân phối tiên nghiệm.',
      trap: 'Đảo ngược vai trò của MAP và ML là bẫy kinh điển của Chương 5.',
      hook: 'MAP $=$ Hậu nghiệm (cần tiên nghiệm) · ML $=$ Khả năng (không cần tiên nghiệm).'
    }
  },
  {
    id: 'q5_2', chapter: 5, tier: 4, formulaId: 'ch5_voronoi',
    prompt: '[Bẫy HUST] Khi công suất nhiễu AWGN ($N_0$) trên kênh truyền tăng lên gấp đôi, đường biên vùng Voronoi của bộ thu ML sẽ:',
    options: [
      { text: 'Giữ nguyên không đổi, vì biên Voronoi chỉ phụ thuộc vị trí hình học của chùm tín hiệu $\\mathcal{M}$' },
      { text: 'Dịch chuyển ra xa gốc tọa độ để giảm xác suất lỗi' },
      { text: 'Mở rộng gấp đôi theo tỉ lệ của $N_0$' },
      { text: 'Thu hẹp lại một nửa' }
    ],
    correct: 0,
    hint: 'Nhìn định nghĩa $V(\\mathbf{s}_i)$: có xuất hiện $N_0$ trong bất đẳng thức $d_E^2(\\boldsymbol{\\rho}, \\mathbf{s}_i) \\le d_E^2(\\boldsymbol{\\rho}, \\mathbf{s})$ không?',
    feedback: {
      why: 'Đường biên Voronoi là các đường trung trực nối các điểm mẫu $\\mathbf{s}_i$ nên cố định. Nhiễu tăng chỉ làm vector $\\mathbf{r}$ dễ bị đẩy vượt biên hơn (tăng BER).',
      trap: 'Nhiều bạn tưởng nhiễu lớn hơn thì phải "vẽ lại ranh giới".',
      hook: 'Biên Voronoi $=$ Hàng rào cố định giữa các nhà; gió (nhiễu) to chỉ làm dễ bay qua rào thôi!'
    }
  },
  {
    id: 'q5_3', chapter: 5, tier: 1, formulaId: 'ch5_ml_awgn',
    prompt: 'Trong kênh AWGN $d$-chiều với nhiễu $n_j \\sim \\mathcal{N}\\!\\left(0, \\dfrac{N_0}{2}\\right)$, hàm mật độ xác suất đồng thời $f_{\\mathbf{r}}(\\boldsymbol{\\rho} \\mid \\mathbf{s}_T = \\mathbf{s}_i)$ là:',
    displayLatex: 'f_{\\mathbf{r}}(\\boldsymbol{\\rho}\\mid\\mathbf{s}_i) = \\frac{1}{(\\sqrt{\\pi N_0})^d}\\exp\\!\\left(\\boxed{?}\\right)',
    options: [
      { latex: '-\\frac{d_E^2(\\boldsymbol{\\rho}, \\mathbf{s}_i)}{N_0}' },
      { latex: '-\\frac{d_E^2(\\boldsymbol{\\rho}, \\mathbf{s}_i)}{2N_0}' },
      { latex: '+\\frac{d_E^2(\\boldsymbol{\\rho}, \\mathbf{s}_i)}{N_0}' },
      { latex: '-\\frac{d_E(\\boldsymbol{\\rho}, \\mathbf{s}_i)}{N_0}' }
    ],
    correct: 0,
    hint: 'Với phân phối chuẩn $\\mathcal{N}(\\mu, \\sigma^2)$, mẫu số trong $\\exp$ là $2\\sigma^2$. Thay $\\sigma^2 = \\dfrac{N_0}{2}$ vào!',
    feedback: {
      why: '$2\\sigma^2 = 2\\cdot\\dfrac{N_0}{2} = N_0$, và có dấu trừ nên $f_{\\mathbf{r}}$ nghịch biến theo bình phương khoảng cách Euclid $d_E^2$.',
      trap: 'Quên thay $2\\sigma^2 = N_0$ nên viết nhầm $2N_0$, hoặc quên dấu trừ!',
      hook: '$\\sigma^2 = \\dfrac{N_0}{2} \\implies 2\\sigma^2 = N_0$ (triệt tiêu số $2$ ngay!).'
    }
  },
  {
    id: 'q5_4', chapter: 5, tier: 4, formulaId: 'ch5_ml_awgn',
    prompt: '[Bẫy HUST] Xét kênh Rayleigh fading $r(t) = h\\cdot s(t) + n(t)$ với $h \\in (0, 1)$ đã biết tại bộ thu. Tiêu chuẩn ML tối ưu là:',
    options: [
      { latex: '\\arg\\min_{\\mathbf{s}_i \\in \\mathcal{M}} d_E^2(\\mathbf{r},\\; h\\mathbf{s}_i)' },
      { latex: '\\arg\\min_{\\mathbf{s}_i \\in \\mathcal{M}} d_E^2(\\mathbf{r},\\; \\mathbf{s}_i)' },
      { latex: '\\arg\\max_{\\mathbf{s}_i \\in \\mathcal{M}} d_E^2(\\mathbf{r},\\; h\\mathbf{s}_i)' },
      { latex: '\\arg\\min_{\\mathbf{s}_i \\in \\mathcal{M}} d_E^2(h\\mathbf{r},\\; \\mathbf{s}_i)' }
    ],
    correct: 0,
    hint: 'Khi phát $\\mathbf{s}_i$, tín hiệu đến bộ thu không còn là $\\mathbf{s}_i$ mà đã bị suy hao thành $h\\mathbf{s}_i$!',
    feedback: {
      why: 'Vector thu có kỳ vọng là $h\\mathbf{s}_i$ nên phải so khoảng cách từ $\\mathbf{r}$ tới điểm đã bị suy hao $h\\mathbf{s}_i$.',
      trap: 'Quên nhân $h$ vào $\\mathbf{s}_i$, hoặc tưởng kênh fading $h\\in(0,1)$ có SNR lớn hơn AWGN (năng lượng giảm $h^2$ lần nên SNR nhỏ hơn!).',
      hook: 'Tín hiệu bị co $h$ lần $\\to$ điểm mốc so sánh cũng co thành $h\\mathbf{s}_i$.'
    }
  },

  // ================= CHƯƠNG 6 =================
  {
    id: 'q6_1', chapter: 6, tier: 4, formulaId: 'ch6_mf',
    prompt: '[Bẫy HUST] Mục đích chính của Bộ lọc phối hợp (Matched Filter) trong kênh AWGN là gì?',
    options: [
      { text: 'Tối đa hóa tỉ số tín hiệu trên nhiễu ($\\mathrm{SNR}$) tại thời điểm lấy mẫu quyết định' },
      { text: 'Loại bỏ hoàn toàn nhiễu AWGN ra khỏi tín hiệu nhận được' },
      { text: 'Tăng tốc độ truyền bit $R_b$ lên gấp đôi' },
      { text: 'Giảm số lượng tín hiệu $m$ trong chùm sao' }
    ],
    correct: 0,
    hint: 'Nhiễu trắng phủ mọi tần số nên không bộ lọc tuyến tính nào loại bỏ $100\\%$ nhiễu được!',
    feedback: {
      why: 'Matched Filter $h(t) = b(T-t)$ là bộ lọc tuyến tính tối ưu cực đại hóa $\\mathrm{SNR}$ tại thời điểm lấy mẫu $t = (n+1)T$, đồng thời tính đúng phép chiếu $\\rho_j$.',
      trap: 'Câu bẫy kinh điển Chương 6: phương án "loại bỏ nhiễu" nghe rất xuôi tai nhưng SAI về bản chất!',
      hook: 'Matched Filter $=$ Max $\\mathrm{SNR}$ (KHÔNG phải diệt sạch nhiễu!).'
    }
  },
  {
    id: 'q6_2', chapter: 6, tier: 4, formulaId: 'ch6_mf',
    prompt: '[Bẫy HUST] Để thu được phép chiếu $\\rho_j[n]$ của chu kỳ ký hiệu thứ $n$ (nằm trên $[nT, (n+1)T]$) từ đầu ra bộ lọc phối hợp $h_j(t) = b_j(T-t)$, ta phải lấy mẫu tại thời điểm:',
    options: [
      { latex: 't = (n + 1)T' },
      { latex: 't = nT' },
      { latex: 't = \\left(n + \\frac{1}{2}\\right)T' },
      { latex: 't = (n - 1)T' }
    ],
    correct: 0,
    hint: 'Với chu kỳ đầu tiên $n = 0$ trên $[0, T]$, ta phải đợi chạy hết chu kỳ mới lấy mẫu tại $t = T$!',
    feedback: {
      why: 'Chu kỳ $n$ chạy từ $nT$ đến $(n+1)T$, tích phân tích lũy đủ năng lượng tại cuối chu kỳ $t = (n+1)T$.',
      trap: 'Rất hay chọn nhầm $t = nT$ (đầu chu kỳ)!',
      hook: 'Thử $n = 0$: chu kỳ $[0, T]$ lấy mẫu ở $t = T = (0+1)T \\implies$ tổng quát $(n+1)T$!'
    }
  },
  {
    id: 'q6_3', chapter: 6, tier: 4, formulaId: 'ch6_mf_snr',
    prompt: '[Đề thi GK HUST thật!] Cho tín hiệu $s(t) = e^{-|t|}$ đi qua bộ lọc phối hợp $h(t)$. Biết biến đổi Fourier $S(\\omega) = \\dfrac{2}{1 + \\omega^2}$, phổ biên độ đầu ra $|Y(\\omega)|$ bằng:',
    options: [
      { latex: '\\frac{4}{(1 + \\omega^2)^2}' },
      { latex: '\\frac{2}{1 + \\omega^2}' },
      { latex: '\\frac{2}{(1 + \\omega^2)^2}' },
      { latex: '\\frac{4}{1 + \\omega^2}' }
    ],
    correct: 0,
    hint: 'Với Matched Filter, $H(\\omega) = S^*(\\omega)e^{-j\\omega T} \\implies |Y(\\omega)| = |S(\\omega)H(\\omega)| = |S(\\omega)|^2$!',
    feedback: {
      why: '$|Y(\\omega)| = |S(\\omega)|\\cdot|S^*(\\omega)| = |S(\\omega)|^2 = \\left(\\dfrac{2}{1+\\omega^2}\\right)^2 = \\dfrac{4}{(1+\\omega^2)^2}$.',
      trap: 'Trong đề GK thật rất nhiều bạn chọn nhầm $\\dfrac{2}{1+\\omega^2}$ — quên bình phương phổ $S(\\omega)$!',
      hook: 'Đầu ra Matched Filter luôn có phổ biên độ bằng bình phương phổ đầu vào: $|Y(\\omega)| = |S(\\omega)|^2$.'
    }
  },
  {
    id: 'q6_4', chapter: 6, tier: 3, formulaId: 'ch6_mf_snr',
    prompt: '[Đề thi GK HUST thật!] Tín hiệu $s(t) = A$ trên $[0, 1] \\cup [2, 4]$ và bằng $0$ nơi khác đi qua kênh AWGN (PSD nhiễu $2$ phía $\\dfrac{N_0}{2}$) và bộ lọc phối hợp. $\\mathrm{SNR}_{\\max}$ tại đầu ra là:',
    options: [
      { latex: '\\frac{6 A^2}{N_0}' },
      { latex: '\\frac{3 A^2}{N_0}' },
      { latex: '\\frac{4 A^2}{N_0}' },
      { latex: '\\frac{8 A^2}{N_0}' }
    ],
    correct: 0,
    hint: 'Tính năng lượng $E = \\int s^2(t)\\,dt$ trên hai đoạn dài $1$ và $2$, rồi thay vào $\\mathrm{SNR}_{\\max} = \\dfrac{2E}{N_0}$!',
    feedback: {
      why: 'Tổng thời gian tồn tại $= (1-0) + (4-2) = 3 \\implies E = 3A^2 \\implies \\mathrm{SNR}_{\\max} = \\dfrac{2E}{N_0} = \\dfrac{6A^2}{N_0}$.',
      trap: 'Quên hệ số $2$ trong công thức $\\mathrm{SNR}_{\\max} = \\dfrac{2E}{N_0}$ sẽ chọn nhầm $\\dfrac{3A^2}{N_0}$!',
      hook: '$\\mathrm{SNR}_{\\max}$ của MF luôn có số $2$ ở tử số: $\\dfrac{2E}{N_0}$!'
    }
  },
  {
    id: 'q6_5', chapter: 6, tier: 1, formulaId: 'ch6_correlator',
    prompt: 'Điền phần còn thiếu trong tiêu chuẩn ML của Bộ thu tương quan (Correlation Receiver):',
    displayLatex: '\\mathbf{s}_R = \\arg\\max_{\\mathbf{s}_i \\in \\mathcal{M}} \\left(\\int_0^T \\rho(t)s_i(t)\\,dt \\;\\boxed{?}\\right)',
    options: [
      { latex: '- \\frac{1}{2} E_{\\mathbf{s}_i}' },
      { latex: '+ \\frac{1}{2} E_{\\mathbf{s}_i}' },
      { latex: '- E_{\\mathbf{s}_i}' },
      { latex: '- 2 E_{\\mathbf{s}_i}' }
    ],
    correct: 0,
    hint: 'Khai triển $\\|\\boldsymbol{\\rho} - \\mathbf{s}_i\\|^2 = \\|\\boldsymbol{\\rho}\\|^2 + E_{\\mathbf{s}_i} - 2\\langle\\boldsymbol{\\rho}, \\mathbf{s}_i\\rangle$ rồi chia $-2$ để đổi $\\min$ thành $\\max$!',
    feedback: {
      why: 'Cực tiểu hóa $E_{\\mathbf{s}_i} - 2\\langle\\boldsymbol{\\rho}, \\mathbf{s}_i\\rangle$ tương đương cực đại hóa $\\langle\\boldsymbol{\\rho}, \\mathbf{s}_i\\rangle - \\dfrac{1}{2}E_{\\mathbf{s}_i}$.',
      trap: 'Dễ nhầm dấu thành $+$ hoặc quên chia $2$! Ngoài ra bộ thu tương quan dùng $m$ nhánh (MF chỉ dùng $d$ nhánh).',
      hook: 'Tương quan trừ nửa năng lượng ($-\\dfrac{1}{2}E_{\\mathbf{s}_i}$) $\\to$ Chọn $\\max$.'
    }
  },
  {
    id: 'q6_6', chapter: 6, tier: 3, formulaId: 'ch6_mf_rect',
    prompt: 'Xung chữ nhật biên độ $A$ trên $[0, T]$ đi qua bộ lọc phối hợp $h(t) = s(T-t)$. Biểu thức đầu ra $y(t)$ trên khoảng $T < t \\le 2T$ là:',
    options: [
      { latex: 'A^2(2T - t)' },
      { latex: 'A^2(T - t)' },
      { latex: 'A^2(t - T)' },
      { latex: 'A^2 t' }
    ],
    correct: 0,
    hint: 'Thử thay $t = T$ phải ra đỉnh $A^2 T$, và thay $t = 2T$ phải giảm về đúng $0$!',
    feedback: {
      why: 'Đầu ra là xung tam giác trên $[0, 2T]$: nhánh lên $A^2 t$ ($0\\le t\\le T$), nhánh xuống $A^2(2T - t)$ ($T < t \\le 2T$).',
      trap: 'Nhầm nhánh xuống thành $A^2(T - t)$ (sẽ bị âm trên $(T, 2T)$!).',
      hook: 'Mẹo thử biên $2$ giây: thay $t = 2T$ vào đáp án nào bằng $0$ và $t = T$ bằng $A^2 T$ thì khoanh!'
    }
  },

  // ================= CHƯƠNG 7 =================
  {
    id: 'q7_1', chapter: 7, tier: 4, formulaId: 'ch3_ber_def',
    prompt: '[Bẫy HUST] Hệ thống dùng chùm $m = 4$ tín hiệu ($k = 2$ bit/ký hiệu). Chuỗi phát $\\mathbf{u}_T = (00\\; 01\\; 10\\; 11)$, chuỗi thu $\\mathbf{u}_R = (01\\; 01\\; 11\\; 10)$. Tỉ lệ lỗi ký hiệu $\\mathrm{SER}$ bằng:',
    options: [
      { latex: '\\frac{3}{4}' },
      { latex: '\\frac{3}{8}' },
      { latex: '\\frac{1}{2}' },
      { latex: '\\frac{1}{4}' }
    ],
    correct: 0,
    hint: 'Đề hỏi $\\mathrm{SER}$ (tỉ lệ lỗi KÝ HIỆU), không phải $\\mathrm{BER}$ (tỉ lệ lỗi bit)! Chia thành $4$ cặp $2$ bit để đếm.',
    feedback: {
      why: '$4$ ký hiệu phát: $00, 01, 10, 11$. Thu: $01$ (sai), $01$ (đúng), $11$ (sai), $10$ (sai) $\\implies$ sai $3/4$ ký hiệu $\\implies \\mathrm{SER} = \\dfrac{3}{4}$.',
      trap: 'Nếu đếm bit sai sẽ ra $\\dfrac{4}{8} = \\dfrac{1}{2}$ (hoặc nhầm $\\dfrac{3}{8}$) — bẫy đánh lừa giữa SER và BER!',
      hook: 'SER chia tổng số ký hiệu · BER chia tổng số bit.'
    }
  },
  {
    id: 'q7_2', chapter: 7, tier: 4, formulaId: 'ch7_erfc',
    prompt: '[SIÊU BẪY HUST] Chùm đối cực $s_{1,2}(t) = \\pm 5 P_T(t)$ truyền qua kênh AWGN có nhiễu chiếu $n \\sim \\mathcal{N}(0, N_0)$ (LƯU Ý: $\\sigma^2 = N_0$, KHÔNG phải $\\dfrac{N_0}{2}$!). Xác suất lỗi bit $\\mathrm{BER}$ là:',
    options: [
      { latex: '\\frac{1}{2}\\operatorname{erfc}\\!\\left(\\sqrt{\\frac{25T}{2N_0}}\\right)' },
      { latex: '\\frac{1}{2}\\operatorname{erfc}\\!\\left(\\sqrt{\\frac{25T}{N_0}}\\right)' },
      { latex: '\\frac{1}{2}\\operatorname{erfc}\\!\\left(\\sqrt{\\frac{5T}{2N_0}}\\right)' },
      { latex: '\\frac{1}{2}\\operatorname{erfc}\\!\\left(\\sqrt{\\frac{25}{2N_0}}\\right)' }
    ],
    correct: 0,
    hint: '$E_b = 5^2 T = 25T$. Vì $\\sigma^2 = N_0$ (gấp đôi chuẩn $\\dfrac{N_0}{2}$), mẫu số trong căn phải là $2\\sigma^2 = 2N_0$!',
    feedback: {
      why: '$\\Pr(n > \\sqrt{E_b}) = \\dfrac{1}{2}\\operatorname{erfc}\\!\\left(\\dfrac{\\sqrt{E_b}}{\\sqrt{2}\\,\\sigma}\\right) = \\dfrac{1}{2}\\operatorname{erfc}\\!\\left(\\sqrt{\\dfrac{E_b}{2\\sigma^2}}\\right)$. Thay $E_b = 25T$ và $\\sigma^2 = N_0$ ra $\\dfrac{1}{2}\\operatorname{erfc}\\!\\left(\\sqrt{\\dfrac{25T}{2N_0}}\\right)$.',
      trap: 'Nếu máy móc dùng $\\sqrt{\\dfrac{E_b}{N_0}}$ mà không nhìn kỹ đề cho $\\sigma^2 = N_0$ sẽ khoanh ngay đáp án sai!',
      hook: 'Đề đổi $\\sigma^2 \\neq \\dfrac{N_0}{2} \\implies$ tự động thay $N_0$ bằng $2\\sigma^2$!'
    }
  },
  {
    id: 'q7_3', chapter: 7, tier: 2, formulaId: 'ch7_antipodal_orth',
    prompt: 'So sánh tín hiệu nhị phân đối cực (BPSK) và nhị phân trực giao (BFSK) trên kênh AWGN chuẩn:',
    options: [
      { text: 'Đối cực tốt hơn trực giao $3\\text{ dB}$ (cần công suất chỉ bằng $\\dfrac{1}{2}$ để đạt cùng BER)' },
      { text: 'Trực giao tốt hơn đối cực $3\\text{ dB}$ vì $2$ trục vuông góc không nhiễu nhau' },
      { text: 'Hai loại có BER hoàn toàn bằng nhau ở mọi mức $\\dfrac{E_b}{N_0}$' },
      { text: 'Đối cực tốt hơn trực giao $6\\text{ dB}$ (công suất bằng $\\dfrac{1}{4}$)' }
    ],
    correct: 0,
    hint: 'So sánh $\\sqrt{\\dfrac{E_b}{N_0}}$ của đối cực và $\\sqrt{\\dfrac{E_b}{2N_0}}$ của trực giao.',
    feedback: {
      why: 'Để cùng đối số trong $\\operatorname{erfc}$, trực giao cần $\\dfrac{E_b}{N_0}$ gấp $2$ lần đối cực $\\implies 10\\log_{10}(2) \\approx 3\\text{ dB}$.',
      trap: 'Nhiều bạn tưởng "trực giao" nghe xịn hơn nên BER thấp hơn — thực tế đối cực có $d_{\\min}$ lớn gấp $\\sqrt{2}$ lần!',
      hook: 'Đối cực lợi hơn trực giao đúng $3\\text{ dB}$ ($2$ lần công suất, đi xa gấp $\\sqrt{2}$ lần).'
    }
  },
  {
    id: 'q7_4', chapter: 7, tier: 1, formulaId: 'ch7_mpam_ser',
    prompt: 'Chọn công thức SER chính xác của điều chế $m$-PAM với các mức $s_k = (2k - 1 - m)\\alpha$ trong kênh AWGN chuẩn ($\\sigma^2 = \\dfrac{N_0}{2}$):',
    displayLatex: '\\Pr_s(e) = \\boxed{?}\\,\\operatorname{erfc}\\!\\left(\\frac{\\alpha}{\\sqrt{N_0}}\\right)',
    options: [
      { latex: '\\frac{m-1}{m}' },
      { latex: '\\frac{1}{2}' },
      { latex: '\\frac{m-1}{mk}' },
      { latex: '\\frac{m}{m-1}' }
    ],
    correct: 0,
    hint: '$2$ điểm biên chỉ lỗi $1$ phía ($\\frac{1}{2}\\operatorname{erfc}$), $(m-2)$ điểm giữa lỗi $2$ phía ($1\\cdot\\operatorname{erfc}$) $\\to$ lấy trung bình cộng!',
    feedback: {
      why: 'Trung bình: $\\dfrac{1}{m}\\left[2\\cdot\\dfrac{1}{2} + (m-2)\\cdot 1\\right] = \\dfrac{m-1}{m}$. Còn $\\dfrac{m-1}{mk}$ là hệ số của BER (sau khi chia thêm $k$).',
      trap: 'Dễ nhầm hệ số SER $\\dfrac{m-1}{m}$ với hệ số BER $\\dfrac{m-1}{mk}$!',
      hook: 'SER: $\\dfrac{m-1}{m}$ · BER (Gray): chia thêm $k$ thành $\\dfrac{m-1}{mk}$.'
    }
  },

  // ================= CHƯƠNG 8 =================
  {
    id: 'q8_1', chapter: 8, tier: 4, formulaId: 'ch8_asymptotic',
    prompt: '[Bẫy HUST] Trong $4$-PSK ($d_{\\min} = 2A$), nếu tráo nhãn $2$ điểm làm hỏng mã Gray khiến mỗi điểm có $1$ hàng xóm $d_H = 1$ và $1$ hàng xóm $d_H = 2$, thì BER tiệm cận sẽ:',
    options: [
      { text: 'Tăng gấp $1.5$ lần ($w_{\\min}$ tăng từ $2$ lên $3$), còn SER không đổi' },
      { text: 'Giữ nguyên không đổi vì $d_{\\min}$ và $A_{\\min}$ không đổi' },
      { text: 'Tăng gấp $2$ lần và SER cũng tăng gấp $2$ lần' },
      { text: 'Giảm đi một nửa' }
    ],
    correct: 0,
    hint: 'Công thức BER tiệm cận tỉ lệ với $\\dfrac{w_{\\min}}{k}$; còn SER chỉ phụ thuộc $A_{\\min}$ và $d_{\\min}$!',
    feedback: {
      why: 'Mã Gray có $w_{\\min} = 1 + 1 = 2$; khi hỏng Gray có $w_{\\min} = 1 + 2 = 3 \\implies$ BER tăng $\\dfrac{3}{2} = 1.5$ lần, trong khi SER giữ nguyên.',
      trap: 'Tưởng đổi nhãn sẽ làm thay đổi cả SER, hoặc tưởng không ảnh hưởng đến BER!',
      hook: 'Đổi nhãn nhị phân KHÔNG đổi SER, chỉ đổi $w_{\\min} \\to$ đổi BER!'
    }
  },
  {
    id: 'q8_2', chapter: 8, tier: 4, formulaId: 'ch8_wiener',
    prompt: '[Bẫy HUST] Tích phân của Mật độ phổ công suất $G_s(f)$ từ $-\\infty$ đến $+\\infty$ cho ta đại lượng nào?',
    options: [
      { text: 'Công suất trung bình $P_s$ của tín hiệu' },
      { text: 'Tổng năng lượng $E_s$ của tín hiệu' },
      { text: 'Băng thông $B$ của tín hiệu' },
      { text: 'Tỉ số $\\mathrm{SNR}$ của tín hiệu' }
    ],
    correct: 0,
    hint: 'Tên của $G_s(f)$ là Mật độ phổ CÔNG SUẤT $[\\text{W/Hz}]$ — nhân với $df\\;[\\text{Hz}]$ ra đơn vị $[\\text{W}]$!',
    feedback: {
      why: '$P_s = \\int_{-\\infty}^{\\infty} G_s(f)\\,df\\;[\\text{W}]$. Các tín hiệu dừng trên $(-\\infty, \\infty)$ có năng lượng vô hạn nên không dùng PSD để tính năng lượng.',
      trap: 'Câu trắc nghiệm 8.4 gài bẫy "dùng PSD tính năng lượng" $\\to$ SAI!',
      hook: 'Đơn vị $[\\text{W/Hz}] \\times [\\text{Hz}] = [\\text{W}]$ (Công suất)!'
    }
  },
  {
    id: 'q8_3', chapter: 8, tier: 1, formulaId: 'ch8_lti_shift',
    prompt: 'Khi điều chế thông dải bằng cách nhân xung cơ sở với sóng mang $p\'(t) = p(t)\\cos(2\\pi f_0 t)$, mật độ phổ công suất mới $G_{s\'}(f)$ liên hệ với $G_s(f)$ theo công thức:',
    displayLatex: 'G_{s\'}(f) = \\boxed{?}\\,\\big[G_s(f-f_0) + G_s(f+f_0)\\big]',
    options: [
      { latex: '\\frac{1}{4}' },
      { latex: '\\frac{1}{2}' },
      { latex: '1' },
      { latex: '2' }
    ],
    correct: 0,
    hint: 'Biến đổi Fourier (biên độ) nhân hệ số $\\dfrac{1}{2}$, còn PSD là bình phương biên độ nên nhân $\\left(\\dfrac{1}{2}\\right)^2$!',
    feedback: {
      why: '$S\'(f) = \\dfrac{1}{2}[S(f-f_0)+S(f+f_0)] \\implies G_{s\'}(f)$ tỉ lệ với $|S\'(f)|^2$ nên có hệ số $\\left(\\dfrac{1}{2}\\right)^2 = \\dfrac{1}{4}$.',
      trap: 'Rất dễ nhầm hệ số $\\dfrac{1}{2}$ của phổ biên độ $S(f)$ sang phổ công suất $G_s(f)$!',
      hook: 'Phổ biên độ: $\\dfrac{1}{2}$ · Phổ công suất PSD: bình phương lên thành $\\dfrac{1}{4}$!'
    }
  },
  {
    id: 'q8_4', chapter: 8, tier: 2, formulaId: 'ch8_friis',
    prompt: 'Theo phương trình truyền sóng không gian tự do Friis, cùng công suất phát và cùng BER, tín hiệu đối cực truyền được khoảng cách xa gấp mấy lần tín hiệu trực giao?',
    options: [
      { latex: '\\sqrt{2}\\text{ lần}' },
      { latex: '2\\text{ lần}' },
      { latex: '4\\text{ lần}' },
      { text: 'Bằng nhau' }
    ],
    correct: 0,
    hint: '$P_R$ tỉ lệ nghịch với $d^2$. Công suất yêu cầu giảm $2$ lần thì $d^2$ tăng $2$ lần!',
    feedback: {
      why: '$P_R \\propto \\dfrac{1}{d^2}$. Đối cực chỉ cần công suất thu bằng $\\dfrac{1}{2}$ trực giao $\\implies d_{\\text{đối cực}}^2 = 2 d_{\\text{trực giao}}^2 \\implies d_{\\text{đối cực}} = \\sqrt{2}\\,d_{\\text{trực giao}}$.',
      trap: 'Quên lấy căn nên chọn nhầm gấp $2$ lần!',
      hook: 'Lợi $3\\text{ dB}$ ($2$ lần công suất) $\\to$ đi xa gấp $\\sqrt{2}$ lần ($\\approx 1.41$ lần).'
    }
  },

  // ================= CHƯƠNG 9 =================
  {
    id: 'q9_1', chapter: 9, tier: 4, formulaId: 'ch9_rrc',
    prompt: '[SIÊU BẪY HUST] Phát biểu nào sau đây SAI về bộ lọc Raised Cosine (RC) và Root Raised Cosine (RRC)?',
    options: [
      { text: 'Một bộ lọc RRC đứng độc lập thỏa mãn tiêu chuẩn Nyquist không ISI với mọi $\\alpha \\in [0, 1]$' },
      { text: 'Bộ lọc RC thỏa mãn tiêu chuẩn Nyquist không ISI với mọi $\\alpha \\in [0, 1]$' },
      { text: 'Ghép $1$ bộ lọc RRC ở máy phát và $1$ bộ lọc RRC ở máy thu tạo thành đáp ứng tổng RC không ISI' },
      { text: 'Đặt RRC ở cả máy phát và máy thu vừa triệt tiêu ISI vừa làm bộ lọc phối hợp tối đa hóa SNR' }
    ],
    correct: 0,
    hint: 'Phân biệt kỹ chữ RC (Raised Cosine) và RRC (Root Raised Cosine — chỉ là một nửa bộ lọc)!',
    feedback: {
      why: 'Chỉ bộ lọc RC mới thỏa tiêu chuẩn Nyquist không ISI. Một mình RRC không thỏa mãn — phải tích chập $\\text{RRC}(\\text{TX}) \\otimes \\text{RRC}(\\text{RX}) = \\text{RC}$!',
      trap: 'Đề trắc nghiệm Chương 9 (Câu 9.13A) gài đúng chữ "(RRC)" vào phát biểu của RC để đánh lừa!',
      hook: '$1$ RRC $=$ chưa đủ · $\\text{RRC (Phát)} + \\text{RRC (Thu)} = \\text{RC}$ (No-ISI + Max SNR)!'
    }
  },
  {
    id: 'q9_2', chapter: 9, tier: 4, formulaId: 'ch9_nyquist_isi',
    prompt: '[Bẫy HUST] Với tốc độ ký hiệu $R = \\dfrac{1}{T}$ (băng gốc), tần số cắt lớn nhất $f_{\\max}$ nào sau đây KHÔNG THỂ triệt tiêu được nhiễu liên ký hiệu (ISI)?',
    options: [
      { latex: 'f_{\\max} = \\frac{1}{3T}' },
      { latex: 'f_{\\max} = \\frac{1}{2T}' },
      { latex: 'f_{\\max} = \\frac{3}{4T}' },
      { latex: 'f_{\\max} = \\frac{1}{T}' }
    ],
    correct: 0,
    hint: 'Băng thông Nyquist tối thiểu băng gốc là $B_{\\min} = \\dfrac{1}{2T}$. Nhỏ hơn ngưỡng này sẽ có lỗ hổng phổ!',
    feedback: {
      why: 'Tiêu chuẩn Nyquist yêu cầu $f_{\\max} \\ge \\dfrac{1}{2T}$. Vì $\\dfrac{1}{3T} < \\dfrac{1}{2T}$ nên tổng các bản sao phổ dịch bước $\\dfrac{1}{T}$ luôn có khoảng trống bằng $0$.',
      trap: 'Dễ nhầm ngưỡng tối thiểu thành $\\dfrac{1}{T}$ rồi loại nhầm $\\dfrac{1}{2T}$!',
      hook: 'Băng gốc không ISI: tối thiểu $f_{\\max} = \\dfrac{1}{2T}$ (một nửa tốc độ ký hiệu).'
    }
  },
  {
    id: 'q9_3', chapter: 9, tier: 1, formulaId: 'ch9_rrc',
    prompt: 'Trong biểu thức đáp ứng xung $p(t)$ của bộ lọc Root Raised Cosine (RRC), hệ số nhân trước $\\dfrac{\\alpha t}{T}$ là:',
    displayLatex: 'p(t) = \\frac{1}{\\sqrt{T}}\\cdot\\frac{\\sin\\!\\left(\\frac{\\pi t}{T}(1-\\alpha)\\right) + \\boxed{?}\\frac{\\alpha t}{T}\\cos\\!\\left(\\frac{\\pi t}{T}(1+\\alpha)\\right)}{\\frac{\\pi t}{T}\\left[1 - \\left(\\boxed{?}\\frac{\\alpha t}{T}\\right)^2\\right]}',
    options: [
      { latex: '4' },
      { latex: '2' },
      { latex: '\\pi' },
      { latex: '1' }
    ],
    correct: 0,
    hint: 'RC dùng hệ số $\\dfrac{2\\alpha t}{T}$, còn RRC dùng hệ số gấp đôi!',
    feedback: {
      why: 'Công thức chuẩn của RRC có cụm $\\dfrac{4\\alpha t}{T}$ ở cả tử số (trước $\\cos$) và mẫu số (trong bình phương).',
      trap: 'Câu 9.3 trong bài giảng gài đáp án nhiễu dùng $\\dfrac{2\\alpha t}{T}$ (của RC) thay vì $\\dfrac{4\\alpha t}{T}$!',
      hook: 'RC $\\to \\dfrac{2\\alpha t}{T}$ · RRC $\\to \\dfrac{4\\alpha t}{T}$.'
    }
  },
  {
    id: 'q9_4', chapter: 9, tier: 3, formulaId: 'ch9_rc',
    prompt: 'Hệ thống truyền thông băng gốc có tốc độ ký hiệu $R = 2\\text{ Mbaud}$ dùng bộ lọc Raised Cosine với hệ số cuốn $\\alpha = 0.25$. Băng thông chiếm dụng $B$ bằng:',
    options: [
      { text: '$1.25\\text{ MHz}$' },
      { text: '$2.50\\text{ MHz}$' },
      { text: '$1.00\\text{ MHz}$' },
      { text: '$0.50\\text{ MHz}$' }
    ],
    correct: 0,
    hint: 'Băng thông băng gốc RC: $B = \\dfrac{(1 + \\alpha)R}{2}$ — đừng quên chia $2$!',
    feedback: {
      why: '$B = \\dfrac{1 + 0.25}{2} \\times 2\\text{ MHz} = 1.25\\text{ MHz}$.',
      trap: 'Quên chia $2$ sẽ khoanh nhầm $2.50\\text{ MHz}$ (đó là băng thông thông dải)!',
      hook: 'Băng gốc chia $2$: $B = \\dfrac{(1+\\alpha)R}{2}$ · Thông dải bỏ chia $2$: $B = (1+\\alpha)R$.'
    }
  },

  // ================= CHƯƠNG 10 =================
  {
    id: 'q10_1', chapter: 10, tier: 4, formulaId: 'ch10_mpam_bw',
    prompt: '[Bẫy HUST] Hiệu quả sử dụng phổ $\\eta$ của điều chế $4$-PAM (băng gốc) sử dụng bộ lọc RRC hệ số cuốn $\\alpha$ là:',
    options: [
      { latex: '\\frac{4}{1+\\alpha}\\;[\\text{bps/Hz}]' },
      { latex: '\\frac{2}{1+\\alpha}\\;[\\text{bps/Hz}]' },
      { latex: '\\frac{8}{1+\\alpha}\\;[\\text{bps/Hz}]' },
      { latex: '\\frac{1}{1+\\alpha}\\;[\\text{bps/Hz}]' }
    ],
    correct: 0,
    hint: '$4$-PAM có $k = \\log_2 4 = 2$, và là điều chế BĂNG GỐC nên $\\eta = \\dfrac{2k}{1 + \\alpha}$!',
    feedback: {
      why: 'Với $m$-PAM: $\\eta = \\dfrac{2k}{1+\\alpha}$. Thay $k = 2$ vào được $\\eta = \\dfrac{4}{1+\\alpha}\\;[\\text{bps/Hz}]$.',
      trap: 'Rất dễ nhầm với $4$-PSK (thông dải) là $\\dfrac{2}{1+\\alpha}$!',
      hook: 'PAM băng gốc nhân đôi $k$: $\\dfrac{2k}{1+\\alpha}$ · PSK/ASK thông dải giữ nguyên $k$: $\\dfrac{k}{1+\\alpha}$.'
    }
  },
  {
    id: 'q10_2', chapter: 10, tier: 4, formulaId: 'ch10_6lines',
    prompt: '[Bẫy HUST] Trên Biểu đồ mắt (Eye Diagram), đại lượng nào phản ánh trực tiếp SNR / khả năng chống nhiễu (Noise margin), và đại lượng nào phản ánh sai số định thời (Timing jitter)?',
    options: [
      { text: 'Độ mở đứng $\\leftrightarrow$ SNR (chống nhiễu) | Độ mở ngang $\\leftrightarrow$ Timing jitter (sai số định thời)' },
      { text: 'Độ mở ngang $\\leftrightarrow$ SNR (chống nhiễu) | Độ mở đứng $\\leftrightarrow$ Timing jitter (sai số định thời)' },
      { text: 'Cả hai đều chỉ phản ánh băng thông bộ lọc' },
      { text: 'Độ mở đứng phản ánh số bit/ký hiệu $k$' }
    ],
    correct: 0,
    hint: 'Trục tung (đứng) là BIÊN ĐỘ (bị nhiễu đẩy lên xuống), trục hoành (ngang) là THỜI GIAN (bị lệch nhịp trái phải)!',
    feedback: {
      why: 'Trục đứng là biên độ $\\to$ khoảng trống đứng là khoảng an toàn chống nhiễu. Trục ngang là thời gian $\\to$ khoảng trống ngang là dung sai lệch thời điểm lấy mẫu.',
      trap: 'Rất hay bị đảo ngược Đứng $\\leftrightarrow$ Ngang khi làm nhanh trắc nghiệm!',
      hook: 'Đứng $=$ Biên độ (Nhiễu/SNR) · Ngang $=$ Thời gian (Jitter/Đồng bộ).'
    }
  },
  {
    id: 'q10_3', chapter: 10, tier: 1, formulaId: 'ch10_mpam_ber',
    prompt: 'Điền hệ số trong căn của công thức BER xấp xỉ cho $m$-PAM (gán nhãn Gray):',
    displayLatex: '\\Pr_b(e) \\approx \\frac{m-1}{mk}\\operatorname{erfc}\\!\\left(\\sqrt{\\frac{\\boxed{?}}{m^2-1}\\frac{E_b}{N_0}}\\right)',
    options: [
      { latex: '3k' },
      { latex: '2k' },
      { latex: 'k' },
      { latex: '6k' }
    ],
    correct: 0,
    hint: 'Thử thay $m = 2, k = 1$ vào để phân số bằng đúng $1$ (khớp công thức $2$-PAM)!',
    feedback: {
      why: 'Do $E_s = \\dfrac{m^2-1}{3}\\alpha^2 = k E_b \\implies \\alpha^2 = \\dfrac{3k E_b}{m^2-1}$. Thay $m=2, k=1$: $\\dfrac{3(1)}{4-1} = 1$ (khớp hoàn hảo!).',
      trap: 'Dễ nhầm với $2k$ trong hiệu suất phổ $m$-PAM.',
      hook: 'Mẹo thử $m=2, k=1$: mẫu số là $2^2 - 1 = 3$ nên tử số bắt buộc là $3k$!'
    }
  },
  {
    id: 'q10_4', chapter: 10, tier: 2, formulaId: 'ch10_6lines',
    prompt: 'Trong $6$ mã đường truyền $2$-PAM, mã nào có phổ triệt tiêu hoàn toàn tại $f = 0$ (không thành phần DC) VÀ đạt cực đại phổ tại $f \\approx \\dfrac{0.74}{T}$?',
    options: [
      { text: 'Mã Manchester' },
      { text: 'Unipolar NRZ' },
      { text: 'Unipolar RZ' },
      { text: 'Bipolar NRZ' }
    ],
    correct: 0,
    hint: 'Mã này đảo mức điện áp ngay giữa mỗi chu kỳ bit: $p(t) = \\dfrac{1}{\\sqrt{T}}\\left[P_{T/2}(t) - P_{T/2}\\!\\left(t-\\dfrac{T}{2}\\right)\\right]$.',
    feedback: {
      why: 'Mã Manchester có PSD $G_s(f) = A^2 T\\dfrac{\\sin^4(\\pi fT/2)}{(\\pi fT/2)^2}$ nên bằng $0$ tại $f=0$ và đạt đỉnh tại $f \\approx \\dfrac{0.74}{T}$.',
      trap: 'Bipolar NRZ cũng không có xung Dirac DC nhưng PSD đạt đỉnh ngay tại $f = 0$ (dạng $\\operatorname{sinc}^2(fT)$).',
      hook: 'Manchester $=$ Đảo pha giữa bit $\\implies G_s(0) = 0$, đỉnh tại $\\dfrac{0.74}{T}$!'
    }
  },
  {
    id: 'q10_5', chapter: 10, tier: 4, formulaId: 'ch10_mask_bw',
    prompt: '[Bẫy HUST] Trong các phương pháp điều chế sau, phương pháp nào KHÔNG phải là điều chế tuyến tính?',
    options: [
      { text: 'FSK (Điều chế khóa dịch tần số)' },
      { text: 'PAM (Điều chế biên độ xung)' },
      { text: 'ASK (Điều chế khóa dịch biên độ)' },
      { text: 'PSK (Điều chế khóa dịch pha)' }
    ],
    correct: 0,
    hint: 'Điều chế tuyến tính có dạng $s(t) = \\sum a[n]p(t-nT)$ (hoặc cầu phương I/Q) — tần số sóng mang cố định!',
    feedback: {
      why: 'PAM, ASK, PSK và QAM đều là điều chế tuyến tính; FSK thay đổi tần số sóng mang bên trong hàm $\\cos$ nên là điều chế PHI TUYẾN.',
      trap: 'Nhiều bạn tưởng PSK thay đổi pha bên trong $\\cos$ cũng là phi tuyến, nhưng PSK phân tách tuyến tính được thành $\\alpha\\cos + \\beta\\sin$!',
      hook: 'Tuyến tính $= \\{\\text{PAM, ASK, PSK, QAM}\\}$ · Phi tuyến $= \\{\\text{FSK}\\}$.'
    }
  },

  // ================= CHƯƠNG 11 =================
  {
    id: 'q11_1', chapter: 11, tier: 4, formulaId: 'ch11_4psk_err',
    prompt: '[Bẫy HUST] Khi $\\dfrac{E_b}{N_0} \\to \\infty$, xác suất lỗi KÝ HIỆU ($\\mathrm{SER}$) của điều chế $4$-PSK (QPSK) xấp xỉ bằng:',
    options: [
      { latex: '\\operatorname{erfc}\\!\\left(\\sqrt{\\frac{E_b}{N_0}}\\right)' },
      { latex: '\\frac{1}{2}\\operatorname{erfc}\\!\\left(\\sqrt{\\frac{E_b}{N_0}}\\right)' },
      { latex: '2\\operatorname{erfc}\\!\\left(\\sqrt{\\frac{E_b}{N_0}}\\right)' },
      { latex: '\\frac{1}{4}\\operatorname{erfc}\\!\\left(\\sqrt{\\frac{E_b}{N_0}}\\right)' }
    ],
    correct: 0,
    hint: 'Đọc kỹ đề hỏi $\\mathrm{SER}$ hay $\\mathrm{BER}$! Với $4$-PSK, $\\mathrm{SER} \\approx 2\\,\\mathrm{BER}$ ở SNR cao!',
    feedback: {
      why: '$\\mathrm{SER} = \\operatorname{erfc}\\!\\left(\\sqrt{\\dfrac{E_b}{N_0}}\\right) - \\dfrac{1}{4}\\operatorname{erfc}^2\\!\\left(\\sqrt{\\dfrac{E_b}{N_0}}\\right)$. Khi $\\dfrac{E_b}{N_0} \\to \\infty$, số hạng bình phương rất nhỏ nên $\\mathrm{SER} \\approx \\operatorname{erfc}\\!\\left(\\sqrt{\\dfrac{E_b}{N_0}}\\right)$ (không có $\\dfrac{1}{2}$!).',
      trap: 'Câu 11.8 trong bài giảng cực nhiều sinh viên chọn nhầm $\\dfrac{1}{2}\\operatorname{erfc}$ (là BER của $4$-PSK)!',
      hook: '$4$-PSK: BER có $\\dfrac{1}{2}$ (bằng BPSK) · SER tiệm cận bỏ $\\dfrac{1}{2}$!'
    }
  },
  {
    id: 'q11_2', chapter: 11, tier: 2, formulaId: 'ch11_4psk_err',
    prompt: 'Vì sao điều chế $4$-PSK (gán nhãn Gray) có BER bằng ĐÚNG BER của $2$-PSK ở cùng $\\dfrac{E_b}{N_0}$, nhưng hiệu suất phổ lại gấp đôi?',
    options: [
      { text: 'Vì $4$-PSK là tích Đề-các của hai kênh $2$-PSK độc lập trên hai trục trực giao I ($\\cos$) và Q ($\\sin$)' },
      { text: 'Vì $4$-PSK dùng công suất phát lớn gấp đôi $2$-PSK cho mỗi bit' },
      { text: 'Vì $4$-PSK là điều chế băng gốc nên có hệ số $2$ ở hiệu suất phổ' },
      { text: 'Vì khoảng cách $d_{\\min}$ của $4$-PSK lớn gấp đôi $2$-PSK' }
    ],
    correct: 0,
    hint: '$\\cos(2\\pi f_0 t)$ và $\\sin(2\\pi f_0 t)$ trực giao nên hai luồng bit đi song song không hề ảnh hưởng nhau!',
    feedback: {
      why: 'Chia chuỗi bit vào $2$ nhánh I và Q độc lập, mỗi nhánh chạy BPSK với cùng năng lượng bit $E_b \\implies$ BER không đổi mà chở được $2$ bit trên cùng băng thông!',
      trap: 'Chú ý: chỉ $4$-PSK (QPSK) mới giữ được BER bằng $2$-PSK; từ $8$-PSK trở lên BER tăng mạnh!',
      hook: '$4$-PSK $= 2$ làn đường BPSK vuông góc nhau $\\to$ tốc độ $\\times 2$, lỗi không đổi!'
    }
  },
  {
    id: 'q11_3', chapter: 11, tier: 4, formulaId: 'ch11_mpsk_dmin',
    prompt: '[Bẫy HUST] Cho chùm $2$-PSK với $s_{1,2}(t) = \\pm 10 P_T(t)\\cos(2\\pi f_0 t)$ đi qua kênh AWGN có nhiễu chiếu $n \\sim \\mathcal{N}(0, 2N_0)$ (CHÚ Ý: $\\sigma^2 = 2N_0$!). Xác suất lỗi ký hiệu $P_s(e)$ bằng:',
    options: [
      { latex: '\\frac{1}{2}\\operatorname{erfc}\\!\\left(\\sqrt{\\frac{50T}{4N_0}}\\right)' },
      { latex: '\\frac{1}{2}\\operatorname{erfc}\\!\\left(\\sqrt{\\frac{50T}{2N_0}}\\right)' },
      { latex: '\\frac{1}{2}\\operatorname{erfc}\\!\\left(\\sqrt{\\frac{100T}{4N_0}}\\right)' },
      { latex: '\\frac{1}{2}\\operatorname{erfc}\\!\\left(\\sqrt{\\frac{50T}{N_0}}\\right)' }
    ],
    correct: 0,
    hint: 'Bẫy kép! (1) Năng lượng sóng $\\cos$ là $\\dfrac{A^2 T}{2} = 50T$; (2) Phương sai $\\sigma^2 = 2N_0$ nên mẫu số trong căn là $2\\sigma^2 = 4N_0$!',
    feedback: {
      why: '$E_s = \\dfrac{10^2 T}{2} = 50T$. Với $\\sigma^2 = 2N_0 \\implies P_s(e) = \\dfrac{1}{2}\\operatorname{erfc}\\!\\left(\\sqrt{\\dfrac{E_s}{2\\sigma^2}}\\right) = \\dfrac{1}{2}\\operatorname{erfc}\\!\\left(\\sqrt{\\dfrac{50T}{4N_0}}\\right)$.',
      trap: 'Câu 11.12D trong bài giảng gài bẫy $\\dfrac{50T}{2N_0}$ — trúng bẫy kép cực hiểm!',
      hook: 'Bẫy kép HUST: Nhớ chia $2$ cho năng lượng $\\cos$ ($50T$) VÀ thay $N_0 \\to 2\\sigma^2$ ($4N_0$)!'
    }
  },
  {
    id: 'q11_4', chapter: 11, tier: 1, formulaId: 'ch11_mpsk_ber',
    prompt: 'Điền công thức BER xấp xỉ của điều chế $m$-PSK ($m \\ge 4$, gán nhãn Gray, SNR cao):',
    displayLatex: '\\Pr_b(e) \\approx \\frac{1}{k}\\operatorname{erfc}\\!\\left(\\sqrt{\\frac{k E_b}{N_0}\\cdot\\boxed{?}}\\right)',
    options: [
      { latex: '\\sin^2\\!\\left(\\frac{\\pi}{m}\\right)' },
      { latex: '\\sin\\!\\left(\\frac{\\pi}{m}\\right)' },
      { latex: '\\cos^2\\!\\left(\\frac{\\pi}{m}\\right)' },
      { latex: '\\sin^2\\!\\left(\\frac{2\\pi}{m}\\right)' }
    ],
    correct: 0,
    hint: '$d_{\\min} = 2\\sqrt{k E_b}\\sin\\!\\left(\\dfrac{\\pi}{m}\\right)$, thay $\\dfrac{d_{\\min}^2}{4N_0}$ vào trong căn sẽ xuất hiện bình phương $\\sin$!',
    feedback: {
      why: '$\\dfrac{d_{\\min}^2}{4N_0} = \\dfrac{4k E_b \\sin^2(\\pi/m)}{4N_0} = \\dfrac{k E_b}{N_0}\\sin^2\\!\\left(\\dfrac{\\pi}{m}\\right)$. Thử $m=4, k=2$: $2\\sin^2\\!\\left(\\dfrac{\\pi}{4}\\right) = 1 \\to$ khớp $4$-PSK!',
      trap: 'Quên bình phương hàm $\\sin$ hoặc viết nhầm $\\dfrac{2\\pi}{m}$ thay vì $\\dfrac{\\pi}{m}$!',
      hook: 'Mẹo thử $m=4, k=2$: $2\\sin^2\\!\\left(\\dfrac{\\pi}{4}\\right) = 2\\cdot\\dfrac{1}{2} = 1 \\to$ ra đúng $4$-PSK!'
    }
  },
  {
    id: 'q11_5', chapter: 11, tier: 1, formulaId: 'ch11_iq',
    prompt: 'Trong điều chế cầu phương $s(t) = i(t)\\cos(2\\pi f_0 t) + q(t)\\sin(2\\pi f_0 t)$, biểu thức đường bao phức $\\tilde{s}(t)$ sao cho $s(t) = \\operatorname{Re}\\{\\tilde{s}(t)e^{j2\\pi f_0 t}\\}$ là:',
    displayLatex: '\\tilde{s}(t) = \\boxed{?}',
    options: [
      { latex: 'i(t) - j\\,q(t)' },
      { latex: 'i(t) + j\\,q(t)' },
      { latex: 'q(t) - j\\,i(t)' },
      { latex: 'i(t)\\cdot q(t)' }
    ],
    correct: 0,
    hint: 'Khai triển phần thực của $(i - jq)(\\cos + j\\sin)$: vì $(-j)(j) = +1$ nên ra đúng $i\\cos + q\\sin$!',
    feedback: {
      why: '$\\operatorname{Re}\\{(i - jq)(\\cos + j\\sin)\\} = i\\cos - j^2 q\\sin = i\\cos + q\\sin$ (vì $j^2 = -1$).',
      trap: 'Nếu viết $i + jq$ sẽ ra $i\\cos - q\\sin$ (bị ngược dấu nhánh Q)!',
      hook: 'Dấu cộng ở $s(t) = i\\cos + q\\sin \\implies$ Dấu TRỪ ở đường bao phức $i - jq$!'
    }
  },

  // ================= CHƯƠNG 12 =================
  {
    id: 'q12_1', chapter: 12, tier: 1, formulaId: 'ch12_montecarlo',
    prompt: 'Trong mô phỏng MATLAB Monte-Carlo cho kênh AWGN chuẩn (PSD hai phía $\\dfrac{N_0}{2}$), dòng lệnh sinh mẫu nhiễu $n$ có phương sai $\\dfrac{N_0}{2}$ là:',
    options: [
      { text: 'noise = sqrt(N0 / 2) * randn(1, L)' },
      { text: 'noise = (N0 / 2) * randn(1, L)' },
      { text: 'noise = sqrt(N0) * randn(1, L)' },
      { text: 'noise = (N0 / 2) * rand(1, L)' }
    ],
    correct: 0,
    hint: 'Hàm randn sinh phân phối chuẩn $\\mathcal{N}(0, 1)$; muốn phương sai $\\sigma^2$ phải nhân với độ lệch chuẩn $\\sigma$!',
    feedback: {
      why: '$\\operatorname{Var}(cX) = c^2\\operatorname{Var}(X)$. Để phương sai bằng $\\dfrac{N_0}{2}$ thì $c = \\sqrt{\\dfrac{N_0}{2}}$, và dùng randn (Gaussian) chứ không phải rand.',
      trap: 'Quên căn bậc hai sqrt() hoặc dùng nhầm rand() thay vì randn()!',
      hook: 'Gaussian $=$ randn · Muốn phương sai $\\dfrac{N_0}{2}$ thì nhân $\\sqrt{\\dfrac{N_0}{2}}$!'
    }
  },
  {
    id: 'q12_2', chapter: 12, tier: 3, formulaId: 'ch12_montecarlo',
    prompt: 'Khi mô phỏng $4$-PSK với năng lượng bit $E_b = 1$ và mức $(E_b/N_0)_{\\text{dB}} = 10\\text{ dB}$, giá trị $N_0$ cần dùng để sinh nhiễu AWGN là:',
    options: [
      { latex: 'N_0 = 0.1' },
      { latex: 'N_0 = 10' },
      { latex: 'N_0 = 0.01' },
      { latex: 'N_0 = 1' }
    ],
    correct: 0,
    hint: 'Đổi $10\\text{ dB}$ sang tuyến tính $\\gamma = 10^{10/10} = 10$, rồi tính $N_0 = \\dfrac{E_b}{\\gamma}$.',
    feedback: {
      why: '$\\gamma = 10^{10/10} = 10 \\implies N_0 = \\dfrac{E_b}{\\gamma} = \\dfrac{1}{10} = 0.1$.',
      trap: 'Nhân nhầm $E_b$ với $\\gamma$ thay vì chia!',
      hook: 'SNR càng cao ($\\text{dB}$ lớn) thì nhiễu $N_0$ càng nhỏ: $N_0 = \\dfrac{E_b}{10^{\\text{dB}/10}}$.'
    }
  }
];

// ================= BỘ SINH BÀI THẾ SỐ ĐỘNG (DYNAMIC MATH GENERATOR) =================
window.generateDynamicQuestions = function(count = 10) {
  const pick = arr => arr[Math.floor(Math.random() * arr.length)];
  const generators = [
    // 1. Shannon có đổi dB
    () => {
      const B = pick([5, 10, 20, 25, 40]);
      const snrDb = pick([10, 20, 30]);
      const snrLin = Math.pow(10, snrDb / 10);
      const ans = (B * Math.log2(1 + snrLin)).toFixed(2);
      const trapNoDb = (B * Math.log2(1 + snrDb)).toFixed(2);
      const trapLog10 = (B * Math.log10(1 + snrLin)).toFixed(2);
      const trapHalf = (B * Math.log2(1 + snrLin) / 2).toFixed(2);
      return {
        id: 'dyn_shannon_' + Math.random().toString(36).slice(2, 7),
        chapter: 1, tier: 3, formulaId: 'ch1_shannon', dynamic: true,
        prompt: `[Thế số động] Kênh truyền có băng thông $B = ${B}\\text{ MHz}$ và $\\mathrm{SNR} = ${snrDb}\\text{ dB}$. Dung lượng kênh Shannon $R$ xấp xỉ bằng:`,
        options: [
          { text: `$${ans}\\text{ Mbps}$` },
          { text: `$${trapNoDb}\\text{ Mbps}$` },
          { text: `$${trapLog10}\\text{ Mbps}$` },
          { text: `$${trapHalf}\\text{ Mbps}$` }
        ],
        correct: 0,
        hint: `Đổi $${snrDb}\\text{ dB} \\to 10^{${snrDb}/10} = ${snrLin}$, rồi tính $${B}\\log_2(1 + ${snrLin})$.`,
        feedback: {
          why: `$\\mathrm{SNR} = ${snrLin} \\implies R = ${B}\\log_2(${snrLin + 1}) \\approx ${ans}\\text{ Mbps}$.`,
          trap: `Đáp án $${trapNoDb}\\text{ Mbps}$ là bẫy quên đổi $\\text{dB}$; $${trapLog10}\\text{ Mbps}$ là bẫy dùng nhầm $\\log_{10}$!`,
          hook: '$10\\text{ dB} = 10$ · $20\\text{ dB} = 100$ · $30\\text{ dB} = 1000 \\implies R = B\\log_2(1 + \\mathrm{SNR})$.'
        }
      };
    },
    // 2. Lấy mẫu Nyquist có hạ bậc cos^2
    () => {
      const f1 = pick([3, 5, 6, 7]);
      const f2 = f1 + pick([1, 2, 3]);
      const fHalf = Math.ceil((f2 + 1) / 2);
      const fMax = Math.max(f2, 2 * fHalf);
      const fsMin = 2 * fMax;
      return {
        id: 'dyn_nyq_' + Math.random().toString(36).slice(2, 7),
        chapter: 2, tier: 4, formulaId: 'ch1_nyquist', dynamic: true,
        prompt: `[Thế số động] Tìm tần số lấy mẫu Nyquist tối thiểu cho tín hiệu $x(t) = \\cos(${2 * f1}\\pi t) + \\cos(${2 * f2}\\pi t) + \\cos^2(${2 * fHalf}\\pi t)$:`,
        options: [
          { text: `$${fsMin}\\text{ Hz}$` },
          { text: `$${2 * f2}\\text{ Hz}$` },
          { text: `$${fMax}\\text{ Hz}$` },
          { text: `$${fsMin * 2}\\text{ Hz}$` }
        ],
        correct: 0,
        hint: `Hạ bậc $\\cos^2(${2 * fHalf}\\pi t) = \\dfrac{1 + \\cos(${4 * fHalf}\\pi t)}{2}$ để tìm $f_{\\max}$ thực sự!`,
        feedback: {
          why: `Các tần số thành phần là $${f1}\\text{ Hz}$, $${f2}\\text{ Hz}$ và $${2 * fHalf}\\text{ Hz}$ (từ $\\cos^2$) $\\implies f_{\\max} = ${fMax}\\text{ Hz} \\implies f_s \\ge ${fsMin}\\text{ Hz}$.`,
          trap: `Nếu quên hạ bậc $\\cos^2$, bạn sẽ lấy nhầm $f_{\\max} = ${f2}\\text{ Hz} \\to$ chọn sai $${2 * f2}\\text{ Hz}$!`,
          hook: 'Gặp $\\cos^2(2\\pi f t)$ hoặc $\\sin^2(2\\pi f t) \\to$ tần số thực là $2f$!'
        }
      };
    },
    // 3. Năng lượng / Công suất nhanh
    () => {
      const A = pick([2, 4, 6, 8, 10]);
      const a = pick([1, 2, 4, 5]);
      const type = pick(['cos', 'complex', 'exp']);
      if (type === 'cos') {
        return {
          id: 'dyn_ep_' + Math.random().toString(36).slice(2, 7),
          chapter: 2, tier: 3, formulaId: 'ch2_quick_ep', dynamic: true,
          prompt: `[Thế số động] Công suất trung bình của tín hiệu $x(t) = ${A}\\cos\\!\\left(100\\pi t + \\dfrac{\\pi}{3}\\right)$ bằng:`,
          options: [
            { text: `$${(A * A) / 2}\\text{ W}$` },
            { text: `$${A * A}\\text{ W}$` },
            { text: `$${(A * A) / 4}\\text{ W}$` },
            { text: `$${A}\\text{ W}$` }
          ],
          correct: 0,
          hint: 'Dùng công thức $P = \\dfrac{A^2}{2}$ cho hàm $\\cos$ thực.',
          feedback: {
            why: `Với $A = ${A}$, $P = \\dfrac{A^2}{2} = \\dfrac{${A * A}}{2} = ${(A * A) / 2}\\text{ W}$ (không phụ thuộc tần số và pha).`,
            trap: `Chọn $${A * A}\\text{ W}$ là nhầm sang hàm phức $e^{j\\omega t}$!`,
            hook: 'Hàm $\\cos$ thực $\\to P = \\dfrac{A^2}{2}$.'
          }
        };
      } else if (type === 'complex') {
        return {
          id: 'dyn_ep_' + Math.random().toString(36).slice(2, 7),
          chapter: 2, tier: 4, formulaId: 'ch2_quick_ep', dynamic: true,
          prompt: `[Thế số động] Công suất trung bình của tín hiệu phức $x(t) = ${A}e^{j(50\\pi t + \\pi/4)}$ bằng:`,
          options: [
            { text: `$${A * A}\\text{ W}$` },
            { text: `$${(A * A) / 2}\\text{ W}$` },
            { text: `$${A}\\text{ W}$` },
            { text: `$0\\text{ W}$` }
          ],
          correct: 0,
          hint: 'Nhớ $|e^{j\\theta}| = 1$ luôn không đổi!',
          feedback: {
            why: `$|x(t)|^2 = ${A}^2 = ${A * A}$ là hằng số $\\implies P = ${A * A}\\text{ W}$ (KHÔNG chia $2$!).`,
            trap: `Rất nhiều bạn quen tay chia $2$ thành $${(A * A) / 2}\\text{ W}$!`,
            hook: 'Hàm mũ phức $A e^{j\\omega t} \\to P = A^2$.'
          }
        };
      }
      return {
        id: 'dyn_ep_' + Math.random().toString(36).slice(2, 7),
        chapter: 2, tier: 3, formulaId: 'ch2_quick_ep', dynamic: true,
        prompt: `[Thế số động] Năng lượng của tín hiệu $x(t) = ${A}e^{-${a}t}u(t)$ bằng:`,
        options: [
          { text: `$${(A * A) / (2 * a)}\\text{ J}$` },
          { text: `$${(A * A) / a}\\text{ J}$` },
          { text: `$${A / (2 * a)}\\text{ J}$` },
          { latex: '\\infty' }
        ],
        correct: 0,
        hint: 'Dùng công thức tính nhanh $E = \\dfrac{A^2}{2a}$.',
        feedback: {
          why: `$E = \\int_0^{\\infty} ${A}^2 e^{-${2 * a}t}\\,dt = \\dfrac{${A * A}}{2\\cdot ${a}} = ${(A * A) / (2 * a)}\\text{ J}$.`,
          trap: `Quên số $2$ ở mẫu số (do bình phương $e^{-at}$ thành $e^{-2at}$) sẽ ra $${(A * A) / a}$!`,
          hook: 'Mũ giảm $A e^{-at}u(t) \\to E = \\dfrac{A^2}{2a}$.'
        }
      };
    },
    // 4. Hiệu suất phổ m-PAM vs m-PSK với RRC
    () => {
      const k = pick([1, 2, 3, 4]);
      const m = Math.pow(2, k);
      const alpha = pick([0.25, 0.5, 1]);
      const isPam = Math.random() < 0.5;
      const eta = isPam ? (2 * k / (1 + alpha)) : (k / (1 + alpha));
      const wrongOther = isPam ? (k / (1 + alpha)) : (2 * k / (1 + alpha));
      const fmt = v => Number.isInteger(v) ? String(v) : v.toFixed(2);
      const modName = isPam ? `$${m}$-PAM (băng gốc)` : `$${m}$-PSK (thông dải)`;
      return {
        id: 'dyn_eta_' + Math.random().toString(36).slice(2, 7),
        chapter: isPam ? 10 : 11, tier: 4, formulaId: isPam ? 'ch10_mpam_bw' : 'ch11_mpsk_dmin', dynamic: true,
        prompt: `[Thế số động] Tính hiệu suất sử dụng phổ $\\eta$ của điều chế ${modName} sử dụng bộ lọc RRC có hệ số cuốn $\\alpha = ${alpha}$:`,
        options: [
          { text: `$${fmt(eta)}\\text{ bps/Hz}$` },
          { text: `$${fmt(wrongOther)}\\text{ bps/Hz}$` },
          { text: `$${fmt(m / (1 + alpha))}\\text{ bps/Hz}$` },
          { text: `$${fmt(eta * (1 + alpha))}\\text{ bps/Hz}$` }
        ],
        correct: 0,
        hint: `$k = \\log_2 ${m} = ${k}$. Chú ý ${isPam ? 'PAM băng gốc CÓ nhân $2$' : 'PSK thông dải KHÔNG nhân $2$'}!`,
        feedback: {
          why: `$k = ${k},\\; \\alpha = ${alpha} \\implies \\eta = \\dfrac{${isPam ? '2k' : 'k'}}{1+\\alpha} = ${fmt(eta)}\\text{ bps/Hz}$.`,
          trap: `Đáp án $${fmt(wrongOther)}\\text{ bps/Hz}$ là bẫy nhầm giữa PAM băng gốc và PSK thông dải!`,
          hook: 'PAM băng gốc: $\\dfrac{2k}{1+\\alpha}$ · PSK/ASK thông dải: $\\dfrac{k}{1+\\alpha}$.'
        }
      };
    },
    // 5. Bẫy phương sai nhiễu σ² biến đổi
    () => {
      const mult = pick([1, 2, 3]);
      const A = pick([3, 4, 5, 6]);
      const eb = A * A;
      const denom = 2 * mult;
      const sigStr = mult === 1 ? 'N_0' : `${mult}N_0`;
      return {
        id: 'dyn_sigma_' + Math.random().toString(36).slice(2, 7),
        chapter: 7, tier: 4, formulaId: 'ch7_erfc', dynamic: true,
        prompt: `[Thế số động · Bẫy HUST] Chùm $2$-PAM $\\pm ${A} P_T(t)$ qua kênh AWGN có nhiễu chiếu $n \\sim \\mathcal{N}(0, ${sigStr})$. $\\mathrm{BER}$ bằng:`,
        options: [
          { latex: `\\frac{1}{2}\\operatorname{erfc}\\!\\left(\\sqrt{\\frac{${eb}T}{${denom}N_0}}\\right)` },
          { latex: `\\frac{1}{2}\\operatorname{erfc}\\!\\left(\\sqrt{\\frac{${eb}T}{${sigStr}}}\\right)` },
          { latex: `\\frac{1}{2}\\operatorname{erfc}\\!\\left(\\sqrt{\\frac{${A}T}{${denom}N_0}}\\right)` },
          { latex: `\\operatorname{erfc}\\!\\left(\\sqrt{\\frac{${eb}T}{${denom}N_0}}\\right)` }
        ],
        correct: 0,
        hint: `$E_b = ${A}^2 T = ${eb}T$. Vì $\\sigma^2 = ${sigStr}$, mẫu số trong căn phải là $2\\sigma^2 = ${denom}N_0$!`,
        feedback: {
          why: `$\\mathrm{BER} = \\dfrac{1}{2}\\operatorname{erfc}\\!\\left(\\sqrt{\\dfrac{E_b}{2\\sigma^2}}\\right) = \\dfrac{1}{2}\\operatorname{erfc}\\!\\left(\\sqrt{\\dfrac{${eb}T}{${denom}N_0}}\\right)$.`,
          trap: `Quên nhân $2$ vào $\\sigma^2$ sẽ khoanh nhầm mẫu số $${sigStr}$!`,
          hook: 'Luôn dùng công thức gốc $\\sqrt{\\dfrac{E_b}{2\\sigma^2}}$ khi đề đổi phương sai nhiễu!'
        }
      };
    },
    // 6. Tốc độ ký hiệu & Chu kỳ ký hiệu
    () => {
      const k = pick([2, 3, 4]);
      const m = Math.pow(2, k);
      const rb = pick([12, 24, 36, 48]);
      const rs = rb / k;
      return {
        id: 'dyn_rate_' + Math.random().toString(36).slice(2, 7),
        chapter: 3, tier: 3, formulaId: 'ch3_rates', dynamic: true,
        prompt: `[Thế số động] Hệ thống $${m}$-PSK truyền với tốc độ bit $R_b = ${rb}\\text{ Mbps}$. Tốc độ ký hiệu $R_s$ bằng:`,
        options: [
          { text: `$${rs}\\text{ Mbaud}$` },
          { text: `$${rb * k}\\text{ Mbaud}$` },
          { text: `$${(rb / m).toFixed(2)}\\text{ Mbaud}$` },
          { text: `$${rb}\\text{ Mbaud}$` }
        ],
        correct: 0,
        hint: `$k = \\log_2 ${m} = ${k}$ bit/ký hiệu $\\implies R_s = \\dfrac{R_b}{k}$.`,
        feedback: {
          why: `Mỗi ký hiệu chở $k = ${k}$ bit nên $R_s = \\dfrac{${rb}}{${k}} = ${rs}\\text{ Mbaud}$.`,
          trap: `Coi chừng nhân nhầm thành $${rb * k}$ hoặc chia cho $m = ${m}$!`,
          hook: 'Tốc độ ký hiệu luôn nhỏ hơn hoặc bằng tốc độ bit: $R_s = \\dfrac{R_b}{\\log_2 m}$.'
        }
      };
    }
  ];

  const out = [];
  for (let i = 0; i < count; i++) {
    out.push(generators[i % generators.length]());
  }
  return out;
};
