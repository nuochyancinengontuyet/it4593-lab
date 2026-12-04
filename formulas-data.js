// IT4593 - Nhập môn Kỹ thuật Truyền thông (HUST)
// Trọn bộ 12 chương & 100% công thức cốt lõi (chuẩn KaTeX)

window.IT4593_CHAPTERS = [
  { id: 1, code: 'C=B·log₂', title: 'Chương 1 · Giới thiệu & Shannon', short: 'Ch.1 · Shannon', desc: 'Số hóa 3 bước, sơ đồ khối, 1G–5G, WiFi/BT/Vệ tinh, băng thông & dung lượng Shannon.' },
  { id: 2, code: 'E / P', title: 'Chương 2 · Tín hiệu', short: 'Ch.2 · Tín hiệu', desc: '5 cặp phân loại, lấy mẫu Nyquist, năng lượng, công suất trung bình & biến đổi thời gian.' },
  { id: 3, code: 'd_H', title: 'Chương 3 · Hệ thống số & Hamming', short: 'Ch.3 · Hamming', desc: 'Bit-rate, symbol-rate, không gian Hamming, gán nhãn song ánh, mã đường truyền & sóng mang.' },
  { id: 4, code: 'G-S', title: 'Chương 4 · Không gian tín hiệu', short: 'Ch.4 · Không gian', desc: 'Ergodic, kênh AWGN, cơ sở trực chuẩn, thuật toán Gram-Schmidt, Parseval & năng lượng E_s, E_b.' },
  { id: 5, code: 'MAP/ML', title: 'Chương 5 · Lý thuyết ra quyết định', short: 'Ch.5 · MAP / ML', desc: 'Thống kê đầy đủ, tiêu chuẩn MAP, ML, khoảng cách Euclid min & vùng Voronoi.' },
  { id: 6, code: 'h(T-t)', title: 'Chương 6 · Kiến trúc bộ thu', short: 'Ch.6 · Bộ thu', desc: 'Bộ thu tích phân, bộ lọc phối hợp (Matched Filter), SNR cực đại & bộ thu tương quan.' },
  { id: 7, code: 'erfc', title: 'Chương 7 · Hiệu năng bộ thu', short: 'Ch.7 · Hiệu năng', desc: 'SER, BER, hiệu suất phổ η, hàm erfc/Q, lỗi đối cực vs trực giao & bẫy phương sai σ².' },
  { id: 8, code: 'G_s(f)', title: 'Chương 8 · Mật độ phổ công suất', short: 'Ch.8 · PSD & Gray', desc: 'Friis, SER/BER tiệm cận (d_min, A_min, w_min), mã Gray, Wiener–Khinchin & dịch phổ.' },
  { id: 9, code: 'No-ISI', title: 'Chương 9 · Nhiễu liên ký hiệu (ISI)', short: 'Ch.9 · Nyquist ISI', desc: 'Phân tách ISI, tiêu chuẩn Nyquist thời gian & tần số, bộ lọc Raised Cosine (RC) & RRC.' },
  { id: 10, code: 'm-PAM', title: 'Chương 10 · PAM, Mã đường & ASK', short: 'Ch.10 · m-PAM', desc: '6 định nghĩa băng thông, Biểu đồ mắt, 6 mã đường truyền 2-PAM, m-PAM & m-ASK.' },
  { id: 11, code: 'm-PSK', title: 'Chương 11 · Khóa dịch pha & I/Q', short: 'Ch.11 · m-PSK', desc: '2-PSK, điều chế cầu phương I/Q, đường bao phức, 4-PSK (QPSK) & m-PSK.' },
  { id: 12, code: 'Sim', title: 'Chương 12 · Mô phỏng Monte-Carlo', short: 'Ch.12 · Mô phỏng', desc: 'Thống kê thực nghiệm, sinh nhiễu AWGN từ Eb/N0 (dB) và tính BER mô phỏng.' }
];

window.IT4593_FORMULAS = [
  // ================= CHƯƠNG 1 =================
  {
    id: 'ch1_bw', chapter: 1, code: 'B', title: 'Băng thông kênh truyền',
    latex: 'B = f_{\\max} - f_{\\min} \\quad [\\text{Hz}]',
    vars: 'f_max, f_min [Hz]: tần số lớn nhất và nhỏ nhất của dải tần sử dụng.',
    intuition: 'Băng thông giống như "độ rộng mặt đường" cho sóng điện từ đi qua — đường càng rộng thì truyền càng nhanh.',
    hook: 'Băng thông = Tần cao trừ Tần thấp.',
    trap: 'Đừng nhầm với băng thông dải gốc của xung sinc (1/(2T)) hay độ rộng 2 phía.',
    tags: ['băng thông']
  },
  {
    id: 'ch1_nyquist', chapter: 1, code: 'f_s', title: 'Định lý lấy mẫu Nyquist–Shannon',
    latex: 'f_s \\ge 2 f_{\\max}',
    vars: 'f_s [Hz]: tần số lấy mẫu; f_max [Hz]: tần số lớn nhất trong phổ tín hiệu.',
    intuition: 'Muốn chụp ảnh một con lắc mà không bị ảo giác quay ngược (aliasing), phải chụp ít nhất 2 lần mỗi chu kỳ nhanh nhất của nó.',
    hook: 'Lấy mẫu >= 2 lần tần số lớn nhất (f_s >= 2 f_max).',
    trap: 'Bẫy HUST: Nếu tín hiệu có cos²(8πt), phải hạ bậc thành (1+cos(16πt))/2 để thấy f_max = 8 Hz chứ không phải 4 Hz!',
    tags: ['lấy mẫu', 'bẫy HUST']
  },
  {
    id: 'ch1_awgn', chapter: 1, code: 'AWGN', title: 'Mô hình kênh AWGN cơ bản',
    latex: 'y = \\sqrt{P}\\,s + n',
    vars: 'P [W]: công suất phát; s: tín hiệu chuẩn hóa; n: nhiễu trắng cộng Gaussian; y: tín hiệu thu.',
    intuition: 'Tín hiệu thu được đơn giản là tín hiệu phát được khuếch đại biên độ theo √P rồi bị cộng thêm nhiễu nhiệt ngẫu nhiên.',
    hook: 'Công suất P thì biên độ là √P, cộng thẳng nhiễu n.',
    trap: 'Công suất tỉ lệ với bình phương biên độ nên hệ số nhân trước s là √P chứ không phải P.',
    tags: ['AWGN']
  },
  {
    id: 'ch1_snr_db', chapter: 1, code: 'SNR', title: 'Tỉ số SNR & Chuyển đổi dB',
    latex: '\\mathrm{SNR} = \\frac{P}{N} = \\frac{P}{B N_0}, \\qquad \\mathrm{SNR}_{\\text{dB}} = 10\\log_{10}(\\mathrm{SNR}) \\iff \\mathrm{SNR} = 10^{\\mathrm{SNR}_{\\text{dB}}/10}',
    vars: 'P [W]: công suất tín hiệu; N [W]: tổng công suất nhiễu; N_0 [W/Hz]: mật độ phổ công suất nhiễu; B [Hz]: băng thông.',
    intuition: 'SNR đo độ "to rõ" của tiếng nói so với tiếng ồn nền; dB chỉ là thước đo logarit để nén các con số hàng triệu về vài chục.',
    hook: 'Thấy N_0 [W/Hz] phải nhân thêm B; thấy dB phải đổi 10^(dB/10) trước khi tính!',
    trap: 'Top 1 bẫy HUST: Thay thẳng 30 dB vào công thức Shannon thay vì 10^(30/10) = 1000, hoặc quên nhân B với N_0!',
    tags: ['SNR', 'bẫy HUST']
  },
  {
    id: 'ch1_shannon', chapter: 1, code: 'R', title: 'Dung lượng kênh Shannon',
    latex: 'R = B\\log_2(1 + \\mathrm{SNR}) = B\\log_2\\!\\left(1 + \\frac{S}{B N_0}\\right) \\quad [\\text{bps}]',
    vars: 'R [bps]: tốc độ truyền tối đa không lỗi; B [Hz]: băng thông; SNR tuyến tính; S [W]: công suất tín hiệu.',
    intuition: 'Trần tốc độ lý thuyết của mọi hệ thống truyền thông: tăng băng thông giúp tăng tuyến tính, tăng công suất chỉ tăng theo logarit.',
    hook: 'B · log₂(1 + SNR). Muốn tìm B_min thì lấy R chia cho log₂(1 + SNR).',
    trap: 'Nhớ đổi mW → W, MHz → Hz, và log₂(x) = log₁₀(x) / 0.30103.',
    tags: ['Shannon', 'băng thông', 'bẫy HUST']
  },
  {
    id: 'ch1_shannon_inf', chapter: 1, code: 'R_∞', title: 'Giới hạn Shannon khi B → ∞',
    latex: '\\lim_{B \\to \\infty} R = \\frac{S}{N_0}\\log_2 e \\approx 1.4427\\,\\frac{S}{N_0} \\quad [\\text{bps}]',
    vars: 'S [W]: công suất tín hiệu; N_0 [W/Hz]: PSD nhiễu.',
    intuition: 'Dù cho băng thông vô hạn, tốc độ truyền vẫn bị chặn trên vì mở rộng băng thông cũng kéo theo tổng công suất nhiễu BN₀ tăng theo.',
    hook: 'B → ∞ thì R dừng ở 1.44 · (S / N₀).',
    trap: 'Tăng B vô hạn KHÔNG làm tốc độ R tiến ra vô cùng!',
    tags: ['Shannon']
  },
  {
    id: 'ch1_quant', chapter: 1, code: 'e_q', title: 'Bước lượng tử & Sai số lượng tử tối đa',
    latex: '\\Delta = \\frac{x_{\\max}-x_{\\min}}{2^n}, \\qquad e_{\\max} = \\frac{\\Delta}{2} = \\frac{x_{\\max}-x_{\\min}}{2^{n+1}}',
    vars: 'n: số bit/mẫu (L = 2^n mức); Δ: bước lượng tử; e_max: sai số làm tròn lớn nhất.',
    intuition: 'Khi làm tròn về mức gần nhất trong các bậc thang cao Δ, bạn lệch tối đa chỉ bằng một nửa bậc thang (Δ/2).',
    hook: 'Bước lượng tử chia 2^n, sai số cực đại chia 2^(n+1).',
    trap: 'Rất dễ chọn nhầm (x_max - x_min)/2^n khi đề hỏi sai số lượng tử tối đa!',
    tags: ['lấy mẫu', 'bẫy HUST']
  },

  // ================= CHƯƠNG 2 =================
  {
    id: 'ch2_sampling', chapter: 2, code: 'δ_T', title: 'Lấy mẫu bằng chuỗi xung Dirac',
    latex: '\\delta_T(t) = \\sum_{n=-\\infty}^{\\infty}\\delta(t-nT), \\qquad s_{\\text{samp}}(t) = s(t)\\delta_T(t) = \\sum_{n=-\\infty}^{\\infty} s(nT)\\delta(t-nT)',
    vars: 'T = 1/f_s [s]: chu kỳ lấy mẫu; s[n] = s(nT): dãy mẫu rời rạc.',
    intuition: 'Nhân tín hiệu liên tục với chiếc lược răng đều nhau cách nhau T giây để trích xuất các giá trị rời rạc.',
    hook: 'Lấy mẫu miền thời gian = nhân với lược Dirac δ_T(t).',
    trap: 'Thời gian rời rạc (discrete-time) khác với tín hiệu số (digital — cả thời gian lẫn biên độ đều rời rạc).',
    tags: ['lấy mẫu']
  },
  {
    id: 'ch2_periodic', chapter: 2, code: 'T_0', title: 'Điều kiện tín hiệu tuần hoàn & Công thức Euler',
    latex: 'g(t) = g(t+T_0), \\quad x[n] = x[n+N], \\quad e^{j\\omega_0 t} = \\cos(\\omega_0 t) + j\\sin(\\omega_0 t)',
    vars: 'T_0 > 0: chu kỳ liên tục; N ∈ Z⁺: chu kỳ rời rạc; ω_0 = 2π/T_0 = 2πf_0.',
    intuition: 'Tín hiệu lặp lại y hệt chính nó sau mỗi chu kỳ cố định.',
    hook: 'Rời rạc cos(Ω₀n) chỉ tuần hoàn khi Ω₀/(2π) là số hữu tỉ!',
    trap: 'Bẫy HUST: x[n] = cos(2n) KHÔNG tuần hoàn vì 2/(2π) = 1/π là số vô tỉ!',
    tags: ['tín hiệu', 'bẫy HUST']
  },
  {
    id: 'ch2_energy', chapter: 2, code: 'E_g', title: 'Năng lượng tín hiệu (Liên tục & Rời rạc)',
    latex: 'E_g = \\int_{-\\infty}^{\\infty} |g(t)|^2\\,dt, \\qquad E_x = \\sum_{n=-\\infty}^{\\infty} |x[n]|^2',
    vars: 'E_g [J]: tổng năng lượng; tín hiệu năng lượng thỏa 0 < E_g < ∞ (suy ra P_g = 0).',
    intuition: 'Tín hiệu sống hữu hạn hoặc tắt dần về 0 sẽ có tổng năng lượng hữu hạn, nhưng chia cho thời gian vô cùng thì công suất bằng 0.',
    hook: 'Năng lượng = Tích phân bình phương mô-đun trên toàn trục thời gian.',
    trap: 'Một tín hiệu KHÔNG THỂ vừa là tín hiệu năng lượng vừa là tín hiệu công suất.',
    tags: ['năng lượng']
  },
  {
    id: 'ch2_power', chapter: 2, code: 'P_g', title: 'Công suất trung bình tín hiệu',
    latex: 'P_g = \\lim_{T\\to\\infty}\\frac{1}{T}\\int_{-T/2}^{T/2} |g(t)|^2\\,dt \\xlongequal{\\text{tuần hoàn}} \\frac{1}{T_0}\\int_{-T_0/2}^{T_0/2} |g(t)|^2\\,dt',
    vars: 'P_g [W]: công suất trung bình; rời rạc: lim (1/(2N+1)) Σ|x[n]|².',
    intuition: 'Sóng tuần hoàn chạy mãi không tắt nên tổng năng lượng là vô cùng, ta đo năng lượng trung bình trong 1 giây.',
    hook: 'Tuần hoàn khác 0 → luôn là tín hiệu công suất (nhưng ngược lại chưa chắc!).',
    trap: 'Tín hiệu công suất CHƯA CHẮC tuần hoàn (ví dụ nhiễu dừng ngẫu nhiên).',
    tags: ['năng lượng', 'bẫy HUST']
  },
  {
    id: 'ch2_quick_ep', chapter: 2, code: 'A²/2', title: 'Bảng tính nhanh Năng lượng & Công suất',
    latex: '\\begin{aligned} &A\\cos(\\omega_0 t+\\theta) \\Rightarrow P = \\frac{A^2}{2},\\quad A e^{j(\\omega_0 t+\\varphi)} \\Rightarrow P = A^2 \\\\ &A e^{-at}u(t) \\Rightarrow E = \\frac{A^2}{2a},\\quad V P_T(t) \\Rightarrow E = V^2 T,\\quad A\\cos(2\\pi f_0 t)P_{T_0}(t) \\Rightarrow E = \\frac{A^2 T_0}{2} \\end{aligned}',
    vars: 'A, V: biên độ; a > 0: hệ số suy giảm; T, T_0: độ rộng xung / chu kỳ.',
    intuition: 'Sóng cos thực dao động nên trung bình bình phương là 1/2; sóng phức e^(jωt) có mô-đun luôn bằng 1 nên giữ nguyên A².',
    hook: 'cos thực chia 2 (A²/2) · e^(jωt) giữ nguyên (A²) · mũ giảm chia 2a (A²/2a).',
    trap: 'Bẫy HUST hay gặp nhất: Quên chia 2 khi tính năng lượng sóng mang A·cos(2πf₀t) trên [0,T], hoặc chia 2 nhầm cho hàm phức Ae^(jωt)!',
    tags: ['năng lượng', 'bẫy HUST']
  },
  {
    id: 'ch2_time_ops', chapter: 2, code: 'x(at+b)', title: 'Biến đổi trục thời gian & Hệ quả năng lượng',
    latex: 'y(t) = x(at + b) \\implies E_y = \\frac{E_x}{|a|}',
    vars: 'x(t-T): dịch phải (trễ); x(t+T): dịch trái (sớm); x(kt): nén nếu k>1; x(-t): đảo ngược.',
    intuition: 'Dịch trái/phải hay lật ngược không làm thay đổi diện tích dưới đồ thị, chỉ có nén ngang |a| lần mới làm năng lượng giảm |a| lần.',
    hook: 'Dịch thời gian không đổi E; co giãn a lần thì chia E cho |a|.',
    trap: 'x(-t+1) = x(-(t-1)): lật ngược rồi dịch PHẢI 1 đơn vị (rất dễ dịch nhầm sang trái!).',
    tags: ['tín hiệu', 'năng lượng']
  },
  {
    id: 'ch2_rect_spec', chapter: 2, code: '|sinc|', title: 'Phổ biên độ xung chữ nhật rect(t)',
    latex: 'x(t) = \\operatorname{rect}(t) \\implies |X(f)| = \\left|\\frac{\\sin(\\pi f)}{\\pi f}\\right| = |\\operatorname{sinc}(f)|',
    vars: 'rect(t) = 1 trên [-1/2, 1/2]; phổ biên độ luôn không âm.',
    intuition: 'Biến đổi Fourier của hộp chữ nhật là sóng sinc tắt dần; đã là "phổ biên độ" thì không bao giờ được âm.',
    hook: 'Phổ BIÊN ĐỘ bắt buộc có dấu trị tuyệt đối |sin(πf)/(πf)|.',
    trap: 'Bẫy trắc nghiệm Chương 2: Chọn nhầm sin(πf)/(πf) thiếu dấu trị tuyệt đối!',
    tags: ['PSD', 'bẫy HUST']
  },

  // ================= CHƯƠNG 3 =================
  {
    id: 'ch3_rates', chapter: 3, code: 'R_b, R_s', title: 'Quan hệ Tốc độ bit, Chu kỳ ký hiệu & PCM',
    latex: 'T_b = \\frac{1}{R_b}, \\quad m = 2^k \\iff k = \\log_2 m, \\quad T = k T_b, \\quad R = R_s = \\frac{1}{T} = \\frac{R_b}{k}, \\quad R_{b,\\text{PCM}} = f_s \\cdot n_{\\text{bit}}',
    vars: 'R_b [bps]: tốc độ bit; R_s [Baud]: tốc độ ký hiệu; k: số bit/ký hiệu; m: số tín hiệu trong chùm.',
    intuition: 'Gom k bit thành 1 gói (ký hiệu) để gửi một lần → thời gian mỗi gói dài gấp k lần (T = kT_b), số gói gửi mỗi giây giảm k lần (R = R_b/k).',
    hook: 'Chu kỳ ký hiệu NHÂN k (T = kT_b), tốc độ ký hiệu CHIA k (R = R_b/k).',
    trap: 'Bẫy HUST: Nói tốc độ ký hiệu của 4-ASK gấp đôi tốc độ bit → SAI! Phải bằng MỘT NỬA (R = R_b/2).',
    tags: ['tốc độ', 'bẫy HUST']
  },
  {
    id: 'ch3_ideal_bits', chapter: 3, code: 'E{u²}', title: 'Kỳ vọng chuỗi bit ngẫu nhiên lý tưởng',
    latex: '\\Pr(0)=\\Pr(1)=0.5 \\implies \\mathbb{E}\\{u_T[i]\\} = \\frac{1}{2}, \\qquad \\mathbb{E}\\{u_T[i]^2\\} = \\frac{1}{2}',
    vars: 'u_T[i] ∈ {0, 1}: các bit độc lập thống kê và đồng xác suất.',
    intuition: 'Vì bit chỉ nhận giá trị 0 hoặc 1, mà 0² = 0 và 1² = 1 nên bình phương của nó vẫn y hệt chính nó!',
    hook: 'Bit 0/1 bình phương vẫn là chính nó → E{u²} = 1/2 (KHÔNG phải 1/4!).',
    trap: 'Cực dễ nhầm E{u²} với (E{u})² = (1/2)² = 1/4!',
    tags: ['Hamming', 'bẫy HUST']
  },
  {
    id: 'ch3_hamming', chapter: 3, code: 'd_H', title: 'Khoảng cách Hamming & Số cặp kề nhau',
    latex: 'd_H(\\mathbf{x}, \\mathbf{y}) = \\sum_{i=1}^{k} |x_i - y_i|, \\qquad N_{d_H=1}(H_k) = k\\cdot 2^{k-1}',
    vars: 'H_k: không gian 2^k vector nhị phân độ dài k; d_H: số vị trí bit khác nhau.',
    intuition: 'Đếm xem hai chuỗi nhị phân khác nhau ở bao nhiêu cột; mỗi đỉnh của khối lập phương k chiều nối với k đỉnh kề, chia 2 vì đếm lặp.',
    hook: 'd_H = số bit khác nhau; số cạnh kề trong H_k là k · 2^(k-1).',
    trap: 'd_H(u, 0) bằng số bit 1 trong u (trọng số Hamming), KHÔNG phải luôn bằng 0.',
    tags: ['Hamming']
  },
  {
    id: 'ch3_ber_def', chapter: 3, code: 'BER', title: 'Tỉ lệ lỗi bit (BER) & Gán nhãn song ánh',
    latex: 'P_b = \\Pr(u_R[i] \\neq u_T[i]), \\qquad \\mathrm{BER} = \\frac{\\text{Số bit sai}}{\\text{Tổng số bit truyền}}, \\qquad e: H_k \\leftrightarrow \\mathcal{M}',
    vars: 'e: ánh xạ 1-1 (song ánh) từ vector k-bit sang tín hiệu trong chùm M.',
    intuition: 'BER là tỉ lệ bit giải mã bị lệch so với bit gửi đi; muốn ánh xạ ngược không bị lẫn thì gán nhãn phải là 1-1.',
    hook: 'Khi k = 1 (m = 2) thì SER = BER.',
    trap: 'Bẫy Chương 7: Đề cho chuỗi 8 bit chia 4 ký hiệu (k=2), hỏi SER lại đi chia cho 8 (tính nhầm sang BER)!',
    tags: ['BER/SER']
  },
  {
    id: 'ch3_hamming74', chapter: 3, code: 'H(7,4)', title: 'Mã sửa lỗi Hamming (7,4)',
    latex: '\\begin{cases} p_1 = m_1 \\oplus m_2 \\oplus m_3 \\\\ p_2 = m_0 \\oplus m_2 \\oplus m_3 \\\\ p_3 = m_0 \\oplus m_1 \\oplus m_2 \\end{cases}, \\quad \\mathbf{c} = (m_0,m_1,m_2,m_3,p_1,p_2,p_3)',
    vars: 'm_0..m_3: 4 bit thông điệp; p_1..p_3: 3 bit kiểm tra chẵn lẻ (cộng mod 2).',
    intuition: 'Thêm 3 bit kiểm tra vào 4 bit dữ liệu để nếu 1 bit bị nhiễu lật trên đường truyền, phía thu vẫn dò ra đúng vị trí và sửa lại.',
    hook: 'p1 bỏ m0 · p2 bỏ m1 · p3 bỏ m3 (cộng XOR 3 bit còn lại).',
    trap: 'Cẩn thận cộng mod 2 (XOR): 1 + 1 = 0.',
    tags: ['Hamming']
  },

  // ================= CHƯƠNG 4 =================
  {
    id: 'ch4_ergodic', chapter: 4, code: 'Ergodic', title: 'Điều kiện quá trình Ergodic & Phổ AWGN',
    latex: '\\bar{X}_n = \\lim_{T\\to\\infty}\\frac{1}{T}\\int_0^T x_n(t)\\,dt = \\bar{X}, \\qquad G_n(f) = \\frac{N_0}{2}, \\quad N_0 = kT',
    vars: 'k = 1.38×10⁻²³ J/K (Boltzmann); T [K]: nhiệt độ tuyệt đối; G_n(f): PSD nhiễu trắng 2 phía.',
    intuition: 'Ergodic nghĩa là chỉ cần đo 1 đường tín hiệu đủ lâu là biết hết tính chất thống kê của cả tập hợp. Nhiệt độ càng thấp, nhiễu nhiệt N₀ càng nhỏ.',
    hook: 'AWGN = Cộng (Additive) + Phổ phẳng (White N₀/2) + Phân phối chuẩn (Gaussian) + Ergodic.',
    trap: 'Đề thi hay hỏi: Nhiệt độ hoạt động bộ thu nên cao hay thấp? → THẤP để giảm tạp âm nhiệt N₀ = kT!',
    tags: ['AWGN']
  },
  {
    id: 'ch4_orthonormal', chapter: 4, code: 'B', title: 'Điều kiện Cơ sở trực chuẩn B',
    latex: '\\int_0^T b_j(t)b_i(t)\\,dt = \\begin{cases} 1, & j = i \\\\ 0, & j \\neq i \\end{cases}, \\qquad d \\le m',
    vars: 'B = {b_1(t), ..., b_d(t)}: tập d hàm cơ sở trực giao và có năng lượng đơn vị.',
    intuition: 'Giống như trục Ox, Oy vuông góc nhau và có độ dài chuẩn bằng 1 để biến mọi dạng sóng phức tạp thành tọa độ điểm đơn giản.',
    hook: 'Trực chuẩn = Vuông góc (tích phân = 0) + Năng lượng bằng 1. Luôn có d ≤ m.',
    trap: 'Bẫy HUST: Hai vector vuông góc nhưng năng lượng bằng 2 (chưa chia √2) KHÔNG phải cơ sở trực chuẩn! Cơ sở B KHÔNG duy nhất.',
    tags: ['không gian', 'bẫy HUST']
  },
  {
    id: 'ch4_gram_schmidt', chapter: 4, code: 'G-S', title: 'Thuật toán trực chuẩn hóa Gram-Schmidt',
    latex: 's_{ij} = \\int_0^T s_i(t)b_j(t)\\,dt, \\quad b_i^*(t) = s_i(t) - \\sum_{j=1}^{i-1} s_{ij}b_j(t), \\quad b_i(t) = \\frac{b_i^*(t)}{\\sqrt{E\\{b_i^*(t)\\}}}',
    vars: 'b_i*(t): phần thông tin mới trực giao với các cơ sở trước; nếu b_i*(t) ≡ 0 thì bỏ qua.',
    intuition: 'Lấy tín hiệu tiếp theo, trừ đi những phần đã nằm trong các trục cũ, phần thừa ra chính là trục vuông góc mới — rồi chia cho √E để dài đúng bằng 1.',
    hook: 'Chiếu → Trừ hình chiếu → Chia √E. Ra 0 thì bỏ qua!',
    trap: 'Nếu s_1(t) = 0 (như NRZ đơn cực) thì bỏ qua s_1, lấy s_2 làm cơ sở đầu tiên. Đổi thứ tự s_i sẽ ra cơ sở B khác!',
    tags: ['không gian']
  },
  {
    id: 'ch4_common_basis', chapter: 4, code: 'b₁, b₂', title: 'Cơ sở trực chuẩn mẫu (Baseband & Passband)',
    latex: 'b_{\\text{BB}}(t) = \\frac{1}{\\sqrt{T}}P_T(t), \\qquad b_1(t) = \\sqrt{\\frac{2}{T}}P_T(t)\\cos(2\\pi f_0 t), \\qquad b_2(t) = \\sqrt{\\frac{2}{T}}P_T(t)\\sin(2\\pi f_0 t)',
    vars: 'Điều kiện trực giao cos và sin trên [0,T]: 2f_0 T ∈ Z.',
    intuition: 'Xung chữ nhật có năng lượng T nên chia √T; sóng cos/sin có năng lượng T/2 nên chia √(T/2) = nhân √(2/T).',
    hook: 'Xung vuông: 1/√T · Sóng mang cos/sin: √(2/T).',
    trap: 'Quên số 2 trong căn √(2/T) cho sóng mang cos/sin!',
    tags: ['không gian', 'bẫy HUST']
  },
  {
    id: 'ch4_parseval', chapter: 4, code: 'E_s, E_b', title: 'Định lý Parseval & Năng lượng trung bình E_s, E_b',
    latex: 'E_{\\mathbf{s}_i} = \\int_0^T s_i^2(t)\\,dt = \\sum_{j=1}^{d} s_{ij}^2 = \\|\\mathbf{s}_i\\|^2, \\qquad E_s = \\frac{1}{m}\\sum_{i=1}^{m} E_{\\mathbf{s}_i}, \\qquad E_b = \\frac{E_s}{\\log_2 m}',
    vars: 'E_{s_i}: năng lượng 1 ký hiệu; E_s: năng lượng TB/ký hiệu (khi đồng XS); E_b: năng lượng/bit.',
    intuition: 'Chuyển từ dạng sóng sang vector tọa độ không làm mất một giọt năng lượng nào; năng lượng vector chính là bình phương khoảng cách từ gốc O.',
    hook: 'Năng lượng = BÌNH PHƯƠNG tọa độ (không lấy căn!). E_b = E_s chia k = log₂(m).',
    trap: 'Bẫy HUST: (1) Lấy căn √(1²+2²) thay vì 1²+2²=5; (2) Chia E_s cho m=16 thay vì k=log₂(16)=4!',
    tags: ['năng lượng', 'không gian', 'bẫy HUST']
  },

  // ================= CHƯƠNG 5 =================
  {
    id: 'ch5_noise_proj', chapter: 5, code: 'n_j', title: 'Chiếu nhiễu AWGN lên cơ sở trực chuẩn',
    latex: 'n_j = \\int_0^T n(t)b_j(t)\\,dt \\sim \\mathcal{N}\\!\\left(0, \\frac{N_0}{2}\\right), \\qquad \\mathbf{r} = \\mathbf{s}_T + \\mathbf{n}',
    vars: 'r_j | s_i ~ N(s_{ij}, N_0/2); các thành phần n_j độc lập thống kê đôi một.',
    intuition: 'Chiếu nhiễu trắng lên các trục vuông góc sẽ tách ra các biến nhiễu Gaussian độc lập có phương sai đúng bằng N₀/2; phần nhiễu ngoài không gian tín hiệu vô hại nên bỏ đi.',
    hook: 'Mỗi trục tọa độ chỉ dính 1 biến nhiễu độc lập N(0, N₀/2).',
    trap: 'r_S(t) là thống kê đầy đủ tối giản; thành phần e(t) ngoài không gian tín hiệu độc lập với cả s(t) và n_S(t).',
    tags: ['AWGN', 'quyết định']
  },
  {
    id: 'ch5_map_ml', chapter: 5, code: 'MAP/ML', title: 'Tiêu chuẩn ra quyết định MAP & ML',
    latex: '\\text{MAP: } d(y) = \\arg\\max_x \\Pr(X=x \\mid Y=y), \\qquad \\text{ML: } d(y) = \\arg\\max_x \\Pr(Y=y \\mid X=x)',
    vars: 'Định lý Bayes: Pr(X|Y) = Pr(Y|X)Pr(X)/Pr(Y). MAP = ML khi Pr(X=x) = 1/m (đồng xác suất).',
    intuition: 'MAP hỏi "thấy kết quả y, khả năng cao nhất là gửi x nào?" (cần biết xác suất gửi trước). Nếu mọi tín hiệu gửi đều nhau, ML chính là MAP.',
    hook: 'MAP tối ưu tuyệt đối (cần biết tiên nghiệm) · ML không cần tiên nghiệm (bằng MAP khi đồng xác suất).',
    trap: 'Bẫy HUST: Nói "ML chỉ dùng khi biết chính xác phân phối tiên nghiệm" → SAI! Đó là MAP.',
    tags: ['quyết định', 'bẫy HUST']
  },
  {
    id: 'ch5_ml_awgn', chapter: 5, code: 'd_E min', title: 'PDF Gaussian d-chiều & Tiêu chuẩn khoảng cách ngắn nhất',
    latex: 'f_{\\mathbf{r}}(\\boldsymbol{\\rho}\\mid\\mathbf{s}_i) = \\frac{1}{(\\sqrt{\\pi N_0})^d}\\exp\\!\\left(-\\frac{d_E^2(\\boldsymbol{\\rho},\\mathbf{s}_i)}{N_0}\\right) \\implies \\mathbf{s}_R = \\arg\\min_{\\mathbf{s}_i \\in \\mathcal{M}} d_E^2(\\boldsymbol{\\rho}, \\mathbf{s}_i)',
    vars: 'd_E²(ρ, s_i) = Σ (ρ_j - s_{ij})²: bình phương khoảng cách Euclid trong R^d.',
    intuition: 'Do dấu trừ trong hàm mũ e^(-d²/N₀), điểm mẫu nào càng gần điểm thu thì xác suất phát ra nó càng cao → cứ chọn điểm gần nhất!',
    hook: 'ML trong AWGN = Chọn điểm chòm sao GẦN NHẤT (min d_E²).',
    trap: 'Bẫy: PDF là hàm NGHỊCH BIẾN theo d_E² (không phải tỉ lệ thuận). Trên kênh Rayleigh fading r = hs + n (biết h), phải cực tiểu d_E²(ρ, h·s_i).',
    tags: ['quyết định', 'bẫy HUST']
  },
  {
    id: 'ch5_voronoi', chapter: 5, code: 'V(s_i)', title: 'Định nghĩa Vùng Voronoi',
    latex: 'V(\\mathbf{s}_i) = \\left\\{\\boldsymbol{\\rho} \\in \\mathbb{R}^d \\;\\middle|\\; d_E^2(\\boldsymbol{\\rho}, \\mathbf{s}_i) \\le d_E^2(\\boldsymbol{\\rho}, \\mathbf{s}),\\; \\forall \\mathbf{s}\\in\\mathcal{M}\\right\\}',
    vars: 'V(s_i): miền lãnh thổ quyết định chọn s_i; ranh giới là các đường trung trực.',
    intuition: 'Chia bản đồ không gian tín hiệu thành từng "lãnh thổ" bằng các đường trung trực; điểm thu rơi vào lãnh thổ ai thì quyết định là người đó.',
    hook: 'Biên Voronoi = đường trung trực, CỐ ĐỊNH theo chòm sao, không phụ thuộc nhiễu N₀!',
    trap: 'Bẫy HUST: Tưởng nhiễu tăng làm đường biên Voronoi dịch chuyển hoặc mở rộng → SAI! Biên luôn cố định.',
    tags: ['quyết định', 'bẫy HUST']
  },

  // ================= CHƯƠNG 6 =================
  {
    id: 'ch6_mf', chapter: 6, code: 'h(T-t)', title: 'Bộ lọc phối hợp (Matched Filter)',
    latex: 'h_j(t) = b_j(T - t), \\qquad y_j(t) = \\rho(t) \\otimes h_j(t) \\implies y_j\\big((n+1)T\\big) = \\rho_j[n]',
    vars: 'Đảo ngược thời gian và dịch phải T (với tín hiệu phức: h(t) = s*(T-t)).',
    intuition: 'Lật ngược dạng xung mẫu thành chiếc khuôn bộ lọc; khi tín hiệu thu trượt vừa khít vào khuôn tại cuối chu kỳ (n+1)T, đầu ra vọt lên đỉnh cực đại!',
    hook: 'Lật ngược + Dịch T: h(t) = b(T-t). Lấy mẫu ở CUỐI chu kỳ: t = (n+1)T!',
    trap: 'Top bẫy HUST: (1) Lấy mẫu nhầm ở t = nT thay vì (n+1)T; (2) Tưởng MF dùng để "loại bỏ nhiễu" → SAI, MF để TỐI ĐA HÓA SNR!',
    tags: ['bộ thu', 'bẫy HUST']
  },
  {
    id: 'ch6_mf_snr', chapter: 6, code: 'SNR_max', title: 'SNR cực đại & Phổ biên độ đầu ra Matched Filter',
    latex: '\\mathrm{SNR}_{\\max} = \\frac{2 E_s}{N_0}, \\qquad H(\\omega) = S^*(\\omega)e^{-j\\omega T} \\implies |Y(\\omega)| = |S(\\omega)|^2',
    vars: 'E_s: năng lượng tín hiệu; N_0/2: PSD nhiễu 2 phía; Y(ω) = S(ω)H(ω).',
    intuition: 'Tỉ số SNR cực đại ở đầu ra MF chỉ phụ thuộc tổng năng lượng tín hiệu E_s và mật độ nhiễu N₀, không phụ thuộc hình dạng xung!',
    hook: 'SNR_max = 2E_s / N₀ (nhớ số 2!) · Phổ đầu ra |Y(ω)| = |S(ω)|² (bình phương phổ!).',
    trap: 'Đề thi GK HUST thật: Cho s(t)=e^(-|t|) có S(ω)=2/(1+ω²), hỏi |Y(ω)| đầu ra MF → phải là 4/(1+ω²)², rất nhiều bạn quên bình phương!',
    tags: ['bộ thu', 'SNR', 'bẫy HUST']
  },
  {
    id: 'ch6_mf_rect', chapter: 6, code: 'Δ(t)', title: 'Đầu ra MF với xung chữ nhật A·P_T(t)',
    latex: 'y(t) = \\begin{cases} A^2 t, & 0 \\le t \\le T \\\\ A^2(2T-t), & T < t \\le 2T \\\\ 0, & \\text{khác} \\end{cases}',
    vars: 'Đạt đỉnh tam giác y(T) = A²T = E_s tại t = T.',
    intuition: 'Tích chập hai hình chữ nhật giống nhau luôn tạo ra một hình tam giác cân có đỉnh nhọn ngay tại t = T.',
    hook: 'Nhánh lên A²t (0..T) · Nhánh xuống A²(2T-t) (T..2T) · Đỉnh A²T tại t=T.',
    trap: 'Dễ nhầm nhánh xuống thành A²(T-t) thay vì A²(2T-t)!',
    tags: ['bộ thu']
  },
  {
    id: 'ch6_correlator', chapter: 6, code: 'Corr', title: 'Tiêu chuẩn ML của Bộ thu tương quan (Correlator)',
    latex: '\\mathbf{s}_R = \\arg\\max_{\\mathbf{s}_i \\in \\mathcal{M}} \\left(\\int_0^T \\rho(t)s_i(t)\\,dt - \\frac{1}{2} E_{\\mathbf{s}_i}\\right)',
    vars: 'Gồm m nhánh (m ≥ d) tương quan với từng s_i(t) rồi trừ 1/2 năng lượng của s_i.',
    intuition: 'Nhân tín hiệu thu với từng mẫu s_i để đo độ giống nhau, nhưng phải trừ bớt 1/2 năng lượng để các tín hiệu "to xác" hơn không ăn gian.',
    hook: 'Tích phân ρ(t)·s_i(t) TRỪ 1/2 · E_{s_i} → Chọn MAX. Dùng m nhánh (MF chỉ cần d nhánh).',
    trap: 'Bẫy HUST: Đổi dấu thành +E_{s_i}, quên hệ số 1/2, hoặc nói bộ thu tương quan dùng d nhánh!',
    tags: ['bộ thu', 'bẫy HUST']
  },

  // ================= CHƯƠNG 7 =================
  {
    id: 'ch7_snr_eta', chapter: 7, code: 'η', title: 'Hiệu suất sử dụng phổ & Quan hệ SNR – Eb/N0',
    latex: '\\eta = \\frac{R_b}{B} \\; [\\text{bps/Hz}], \\qquad \\mathrm{SNR} = \\frac{S}{N} = \\frac{E_b}{N_0}\\cdot\\frac{R_b}{B} = \\frac{E_b}{N_0}\\,\\eta',
    vars: 'S = E_b R_b = E_s R [W]; N = N_0 B [W]; η [bps/Hz]: hiệu suất phổ.',
    intuition: 'Hiệu suất phổ η cho biết bạn nhồi được bao nhiêu bit/giây vào mỗi 1 Hz băng thông; SNR chỉ là Eb/N₀ nhân với η.',
    hook: 'SNR = (Eb/N0) · η, với η = R_b / B.',
    trap: 'Phân biệt SNR (phụ thuộc băng thông B) với Eb/N₀ (chuẩn hóa theo 1 bit để so sánh công bằng các điều chế).',
    tags: ['băng thông', 'SNR']
  },
  {
    id: 'ch7_ser_ber', chapter: 7, code: 'SER→BER', title: 'Liên hệ tổng quát SER và BER qua Voronoi & Hamming',
    latex: '\\Pr_s(e) = \\frac{1}{m}\\sum_{i=1}^m \\sum_{j\\neq i}\\Pr(\\boldsymbol{\\rho}\\in V(\\mathbf{s}_j)\\mid\\mathbf{s}_i), \\qquad \\Pr_b(e) = \\frac{1}{m}\\sum_{i=1}^m \\sum_{j\\neq i}\\frac{d_H(\\mathbf{v}_j,\\mathbf{v}_i)}{k}\\Pr(\\boldsymbol{\\rho}\\in V(\\mathbf{s}_j)\\mid\\mathbf{s}_i)',
    vars: 'd_H(v_j, v_i)/k: tỉ lệ bit bị sai khi gửi s_i nhưng nhận nhầm thành s_j.',
    intuition: 'Mỗi lần nhận nhầm 1 ký hiệu, ta bị sai trung bình d_H/k bit; vì vậy nếu 2 ký hiệu cạnh nhau chỉ khác 1 bit (mã Gray) thì BER nhỏ nhất.',
    hook: 'BER = tổng xác suất nhầm ký hiệu nhân với (d_H / k).',
    trap: 'Đổi nhãn nhị phân làm thay đổi BER nhưng KHÔNG làm thay đổi SER!',
    tags: ['BER/SER']
  },
  {
    id: 'ch7_erfc', chapter: 7, code: 'erfc(x)', title: 'Hàm erfc(x) & Đuôi phân phối Gaussian (Tổng quát)',
    latex: '\\operatorname{erfc}(x) = \\frac{2}{\\sqrt{\\pi}}\\int_x^{\\infty} e^{-t^2}\\,dt, \\qquad n\\sim\\mathcal{N}(\\mu,\\sigma^2) \\implies \\Pr(n>x) = \\frac{1}{2}\\operatorname{erfc}\\!\\left(\\frac{x-\\mu}{\\sqrt{2}\\,\\sigma}\\right)',
    vars: 'Đơn điệu giảm trên [0,∞); erfc(0)=1; Q(x) = (1/2)erfc(x/√2). Khi σ² = N_0/2 thì √2·σ = √N_0.',
    intuition: 'Hàm erfc đo phần "đuôi" xác suất nhiễu vượt quá ngưỡng biên gây lỗi; đối số bên trong càng lớn thì xác suất lỗi càng giảm siêu nhanh.',
    hook: 'Mẫu số trong erfc luôn là √2·σ = √(2σ²)! Với AWGN chuẩn σ²=N₀/2 mới ra √N₀.',
    trap: 'SIÊU BẪY ĐỀ THI HUST: Đề cố tình cho n ~ N(0, N₀) hoặc N(0, 2N₀) → phải thay N₀ bằng 2σ² trong mọi công thức erfc!',
    tags: ['BER/SER', 'bẫy HUST']
  },
  {
    id: 'ch7_antipodal_orth', chapter: 7, code: '3 dB', title: 'BER Tín hiệu đối cực vs Trực giao nhị phân',
    latex: '\\Pr_b(e)\\big|_{\\text{đối cực}} = \\frac{1}{2}\\operatorname{erfc}\\!\\left(\\sqrt{\\frac{E_b}{N_0}}\\right), \\qquad \\Pr_b(e)\\big|_{\\text{trực giao}} = \\frac{1}{2}\\operatorname{erfc}\\!\\left(\\sqrt{\\frac{E_b}{2N_0}}\\right)',
    vars: 'Đối cực (BPSK/2-PAM): {+√Eb, -√Eb}; Trực giao (BFSK): (√Eb, 0) & (0, √Eb).',
    intuition: 'Hai điểm đối xứng qua O cách nhau 2√Eb, còn hai điểm vuông góc chỉ cách nhau √2·√Eb → bình phương khoảng cách nhỏ hơn 1 nửa (tốn gấp đôi công suất = 3 dB).',
    hook: 'Đối cực: √(Eb/N0) · Trực giao: √(Eb/2N0) → Đối cực lợi 3 dB (gấp đôi công suất)!',
    trap: 'Vì erfc nghịch biến, bên trong càng nhỏ thì lỗi càng LỚN → trực giao cần Eb/N0 gấp 2 lần đối cực để đạt cùng BER.',
    tags: ['BER/SER', 'bẫy HUST']
  },
  {
    id: 'ch7_mpam_ser', chapter: 7, code: '(m-1)/m', title: 'SER chính xác của m-PAM theo α',
    latex: 's_k = (2k-1-m)\\alpha \\implies \\Pr_s(e) = \\frac{m-1}{m}\\operatorname{erfc}\\!\\left(\\frac{\\alpha}{\\sqrt{N_0}}\\right)',
    vars: 'd_min = 2α; m=4 → (3/4)erfc(α/√N_0); m=16 → (15/16)erfc(√(4Eb/(85N_0))).',
    intuition: 'Trong m điểm thẳng hàng, có 2 điểm ngoài cùng chỉ bị lỗi 1 phía (1/2 erfc), còn (m-2) điểm ở giữa bị lỗi cả 2 phía (1 erfc) → trung bình là (m-1)/m.',
    hook: 'Hệ số m-PAM luôn là (m-1)/m (SER) và (m-1)/(mk) (BER Gray)!',
    trap: 'Quên hệ số (m-1)/m hoặc viết nhầm 2α thay vì α trên tử số của erfc!',
    tags: ['BER/SER', 'bẫy HUST']
  },

  // ================= CHƯƠNG 8 =================
  {
    id: 'ch8_friis', chapter: 8, code: 'Friis', title: 'Phương trình truyền sóng không gian tự do Friis',
    latex: 'P_R = P_T G_T G_R \\left(\\frac{\\lambda}{4\\pi d}\\right)^2 \\implies d_{\\text{đối cực}} = \\sqrt{2}\\,d_{\\text{trực giao}}',
    vars: 'P_R, P_T [W]: công suất thu/phát; G_T, G_R: độ lợi ăng-ten; λ [m]: bước sóng; d [m]: khoảng cách.',
    intuition: 'Sóng lan tỏa theo mặt cầu diện tích 4πd² nên công suất thu giảm tỉ lệ nghịch với d². Đối cực cần ít công suất hơn 1 nửa nên đi xa hơn √2 lần.',
    hook: 'Công suất thu tỉ lệ 1/d² → lợi 2 lần công suất = đi xa gấp √2 lần.',
    trap: 'Giáo trình gốc (8.5) bị in ngược phân số thành (4πd/λ)², công thức đúng là (λ/(4πd))²!',
    tags: ['AWGN']
  },
  {
    id: 'ch8_asymptotic', chapter: 8, code: 'd_min', title: 'SER & BER tiệm cận khi Eb/N0 → ∞',
    latex: '\\Pr_s(e) \\approx \\frac{1}{2}A_{\\min}\\operatorname{erfc}\\!\\left(\\sqrt{\\frac{d_{\\min}^2}{4N_0}}\\right), \\qquad \\Pr_b(e) \\approx \\frac{1}{2}\\frac{w_{\\min}}{k}\\operatorname{erfc}\\!\\left(\\sqrt{\\frac{d_{\\min}^2}{4N_0}}\\right)',
    vars: 'd_min: khoảng cách Euclid nhỏ nhất; A_min: số láng giềng TB ở d_min; w_min: tổng d_H TB tới láng giềng d_min (Gray: w_min = A_min).',
    intuition: 'Khi tín hiệu rất mạnh so với nhiễu, lỗi hầu như chỉ xảy ra khi điểm bị đẩy sang nhà hàng xóm GẦN NHẤT (cách d_min).',
    hook: 'SER: (1/2)A_min · erfc(√(d_min² / 4N₀)) · Đổi σ² tổng quát: thay 4N₀ → 8σ²!',
    trap: 'Tráo nhãn phá vỡ mã Gray (VD 4-PSK) làm w_min tăng từ 2 lên 3 → BER tăng 1.5 lần dù SER giữ nguyên!',
    tags: ['BER/SER', 'bẫy HUST']
  },
  {
    id: 'ch8_wiener', chapter: 8, code: 'G_s(f)', title: 'Định lý Wiener–Khinchin & Công suất từ PSD',
    latex: 'G_s(f) = \\mathcal{F}\\{R_s(\\tau)\\} = \\int_{-\\infty}^{\\infty} R_s(\\tau)e^{-j2\\pi f\\tau}\\,d\\tau, \\qquad P_s = \\int_{-\\infty}^{\\infty} G_s(f)\\,df',
    vars: 'G_s(f) [W/Hz]: mật độ phổ công suất; R_s(τ) = E{s(t)s(t+τ)}: hàm tự tương quan.',
    intuition: 'PSD cho biết công suất tín hiệu phân bổ ở từng tần số như thế nào; cộng hết các tần số lại ra tổng công suất trung bình.',
    hook: 'Tích phân PSD ra CÔNG SUẤT P_s (KHÔNG phải năng lượng!).',
    trap: 'Bẫy Chương 8: Chọn nhầm "PSD dùng để tính năng lượng tín hiệu" → SAI!',
    tags: ['PSD', 'bẫy HUST']
  },
  {
    id: 'ch8_psd_linear', chapter: 8, code: '|P(f)|²', title: 'Định lý 8.1: PSD tín hiệu điều chế tuyến tính',
    latex: 'G_s(f) = \\frac{S_a(f)|P(f)|^2}{T} \\xlongequal{\\text{độc lập, }\\mu_a=0} \\frac{\\sigma_a^2 |P(f)|^2}{T}',
    vars: 'S_a(f) = Σ M_a(i)e^(-j2πfiT); P(f) = F{p(t)}; σ_a²: phương sai chuỗi biên độ a[n].',
    intuition: 'Khi các ký hiệu độc lập và đối xứng (trung bình 0), hình dạng phổ tín hiệu phụ thuộc HOÀN TOÀN vào bình phương phổ xung định hình |P(f)|².',
    hook: 'μ_a = 0 → G_s(f) = (σ_a² / T) · |P(f)|².',
    trap: 'Chỉ bỏ được thành phần xung Dirac khi μ_a = 0; nếu μ_a ≠ 0 (như Unipolar NRZ) sẽ xuất hiện thêm vạch phổ DC!',
    tags: ['PSD']
  },
  {
    id: 'ch8_lti_shift', chapter: 8, code: '1/4', title: 'PSD qua hệ LTI & Quy tắc dịch phổ thông dải',
    latex: 'G_r(f) = |H(f)|^2 G_s(f), \\qquad p\'(t)=p(t)\\cos(2\\pi f_0 t) \\implies G_{s\'}(f) = \\frac{1}{4}\\big[G_s(f-f_0) + G_s(f+f_0)\\big]',
    vars: 'H(f): đáp ứng tần số hệ LTI; f_0: tần số sóng mang.',
    intuition: 'Nhân tín hiệu với cos(2πf₀t) sẽ chẻ đôi phổ gốc rồi đẩy sang hai bên ±f₀; vì biên độ chia 2 nên công suất (bình phương) chia 4.',
    hook: 'Dịch biên độ nhân 1/2 → Dịch phổ công suất PSD nhân 1/4!',
    trap: 'Cặp Fourier hay ra thi: F{e^(-|t|)} = 2 / (1 + 4π²f²) = 2 / (1 + ω²).',
    tags: ['PSD']
  },
  {
    id: 'ch8_psd_samples', chapter: 8, code: 'sinc²', title: '3 Phổ công suất mẫu kinh điển',
    latex: '\\begin{aligned} &\\text{Xung vuông } \\pm A P_T(t):\\; G_s(f) = A^2 T\\operatorname{sinc}^2(fT) \\\\ &\\text{Thông dải } \\pm A P_T(t)\\cos(2\\pi f_0 t):\\; G_s(f) = \\frac{A^2 T}{4}\\big[\\operatorname{sinc}^2((f-f_0)T)+\\operatorname{sinc}^2((f+f_0)T)\\big] \\\\ &\\text{Xung sinc } \\pm A\\operatorname{sinc}(t/T):\\; G_s(f) = A^2 T\\operatorname{rect}_{1/T}(f) \\end{aligned}',
    vars: 'Xung vuông: búp chính rộng 2/T, búp phụ rộng 1/T; xung sinc: phổ chữ nhật hữu hạn trên [-1/(2T), 1/(2T)].',
    intuition: 'Hữu hạn thời gian (vuông) ↔ Vô hạn tần số (sinc²), và ngược lại Vô hạn thời gian (sinc) ↔ Hữu hạn tần số (vuông).',
    hook: 'Vuông thời gian ra sinc² tần số · sinc thời gian ra vuông tần số!',
    trap: 'Phổ thông dải của cos có hệ số A²T/4 chứ không phải A²T/2.',
    tags: ['PSD']
  },

  // ================= CHƯƠNG 9 =================
  {
    id: 'ch9_isi_decomp', chapter: 9, code: 'ISI', title: 'Phân tách đầu ra & Nhiễu liên ký hiệu (ISI)',
    latex: 'x(t) = p(t)\\otimes q(t), \\qquad \\rho[n] = \\underbrace{x[0]a[n]}_{\\text{Mong muốn}} + \\underbrace{\\sum_{i=1}^{\\infty}x[i]a[n-i]}_{\\text{ISI trước}} + \\underbrace{\\sum_{i=-\\infty}^{-1}x[i]a[n-i]}_{\\text{ISI sau}}',
    vars: 'x[i] = x(t_0 + iT); t_0 = T + D (D: độ trễ).',
    intuition: 'Khi xung bị kênh giới hạn băng thông làm bè ra, đuôi của ký hiệu trước và sau sẽ đè lên thời điểm lấy mẫu của ký hiệu hiện tại gây ISI.',
    hook: 'Muốn hết ISI: tại thời điểm lấy mẫu, chỉ x[0] = 1, mọi x[i ≠ 0] = 0.',
    trap: 'Nếu xung p(t) hữu hạn trong [0,T] + bộ lọc phối hợp q(t)=p(T-t) thì TỰ ĐỘNG không có ISI (còn xung rộng 2T sẽ gây ISI!).',
    tags: ['ISI']
  },
  {
    id: 'ch9_nyquist_isi', chapter: 9, code: 'Nyquist', title: 'Tiêu chuẩn Nyquist không ISI (Thời gian & Tần số)',
    latex: 'x(t_0 + iT) = \\begin{cases} 1, & i=0 \\\\ 0, & i\\neq 0 \\end{cases} \\iff \\sum_{n=-\\infty}^{+\\infty} X\\!\\left(f - \\frac{n}{T}\\right) = T, \\quad \\forall f',
    vars: 'X(f) = F{x(t)} = P(f)Q(f); Băng thông tối thiểu băng gốc B_min = 1/(2T).',
    intuition: 'Xếp các bản sao phổ cách nhau 1/T cộng lại phải phẳng lì bằng T; nếu phổ hẹp hơn 1/(2T) sẽ bị hổng lỗ → KHÔNG BAO GIỜ hết ISI.',
    hook: 'Băng gốc không ISI đòi hỏi f_max ≥ 1/(2T). Nhỏ hơn 1/(2T) là vô nghiệm!',
    trap: 'Bẫy HUST: Nhầm băng thông tối thiểu băng gốc 1/(2T) thành 1/T!',
    tags: ['ISI', 'băng thông', 'bẫy HUST']
  },
  {
    id: 'ch9_rc', chapter: 9, code: 'RC', title: 'Bộ lọc Cosine nâng (Raised Cosine - RC)',
    latex: 'x(t) = \\frac{\\sin(\\pi t/T)}{\\pi t/T}\\cdot\\frac{\\cos(\\alpha\\pi t/T)}{1 - (2\\alpha t/T)^2}, \\qquad B = \\frac{1+\\alpha}{2T} = \\frac{1+\\alpha}{2}R',
    vars: '0 ≤ α ≤ 1: hệ số cuốn (roll-off); α = 0 là lọc lý tưởng sinc (B = 1/(2T)); α = 1 có B = 1/T.',
    intuition: 'Chấp nhận tốn thêm α phần băng thông để làm đuôi xung tắt cực nhanh, nhờ đó giảm mạnh rủi ro ISI khi lấy mẫu hơi lệch nhịp.',
    hook: 'RC: mẫu số 1 - (2αt/T)² · Băng thông băng gốc B = (1+α)/(2T).',
    trap: 'Giáo trình (9.29) in nhầm nhánh đầu X(f) là 1 thay vì T; và (12.4) in nhầm mẫu số thành 1-(απt/T)².',
    tags: ['ISI', 'băng thông']
  },
  {
    id: 'ch9_rrc', chapter: 9, code: 'RRC', title: 'Bộ lọc Căn Cosine nâng (Root Raised Cosine - RRC)',
    latex: 'P(f) = Q(f) = \\sqrt{X(f)}, \\qquad p(t) = \\frac{1}{\\sqrt{T}}\\cdot\\frac{\\sin\\!\\left(\\frac{\\pi t}{T}(1-\\alpha)\\right) + \\frac{4\\alpha t}{T}\\cos\\!\\left(\\frac{\\pi t}{T}(1+\\alpha)\\right)}{\\frac{\\pi t}{T}\\left[1 - \\left(\\frac{4\\alpha t}{T}\\right)^2\\right]}',
    vars: 'Đặt RRC ở cả bên phát (TX) và bên thu (RX); băng thông mỗi bên B = (1+α)/(2T).',
    intuition: 'Chẻ đôi bộ lọc RC cho cả phát và thu (√X · √X = X) để vừa thỏa mãn Nyquist không ISI, vừa làm bộ lọc phối hợp tối đa hóa SNR!',
    hook: 'RRC có hệ số 4αt/T (RC là 2αt/T). Ghép 2 RRC = 1 RC!',
    trap: 'SIÊU BẪY HUST: Bản thân 1 bộ lọc RRC đứng riêng KHÔNG thỏa mãn Nyquist không ISI! Chỉ khi ghép cặp RRC(TX) + RRC(RX) mới thành RC không ISI.',
    tags: ['ISI', 'bẫy HUST']
  },

  // ================= CHƯƠNG 10 =================
  {
    id: 'ch10_line_gen', chapter: 10, code: 'Line PSD', title: 'PSD tổng quát của Mã đường truyền (μ_a ≠ 0)',
    latex: 'G_s(f) = \\frac{\\sigma_a^2 |P(f)|^2}{T} + \\frac{\\mu_a^2}{T^2}\\sum_{n=-\\infty}^{\\infty}\\left|P\\!\\left(\\frac{n}{T}\\right)\\right|^2\\delta\\!\\left(f - \\frac{n}{T}\\right)',
    vars: 'μ_a = E{a[n]}; σ_a² = E{a²[n]} - μ_a²; δ(·): xung Dirac (vạch phổ rời rạc).',
    intuition: 'Nếu tín hiệu bị lệch trung bình (μ_a ≠ 0, như đơn cực chỉ có +A và 0), nó sinh ra dòng điện một chiều (DC) tạo thành các gai xung Dirac trên phổ.',
    hook: 'Lưỡng cực (μ_a=0) → phổ mượt không gai · Đơn cực (μ_a≠0) → có gai δ(f) ở DC!',
    trap: 'Unipolar NRZ có 1 gai ở f=0; Unipolar RZ có gai ở f=0 và các bội lẻ 1/T.',
    tags: ['PSD']
  },
  {
    id: 'ch10_6lines', chapter: 10, code: '6 Codes', title: 'Phổ PSD của 6 Mã đường truyền 2-PAM',
    latex: '\\begin{aligned} &\\text{Bipolar NRZ: } A^2 T\\operatorname{sinc}^2(fT) \\quad|\\quad \\text{Bipolar RZ: } \\frac{A^2 T}{4}\\operatorname{sinc}^2\\!\\left(\\frac{fT}{2}\\right) \\\\ &\\text{Triangular: } \\frac{A^2 T}{4}\\operatorname{sinc}^4\\!\\left(\\frac{fT}{2}\\right) \\quad|\\quad \\text{Manchester: } A^2 T\\frac{\\sin^4(\\pi fT/2)}{(\\pi fT/2)^2} \\\\ &\\text{Unipolar NRZ: } \\frac{A^2 T}{4}\\operatorname{sinc}^2(fT) + \\frac{A^2}{4}\\delta(f) \\end{aligned}',
    vars: 'Manchester không có DC và đạt đỉnh tại f ≈ 0.74/T; Triangular có cơ sở b_1 = √(3/T)Δ_T(t).',
    intuition: 'Xung càng hẹp (RZ) phổ càng rộng; xung càng trơn (Tam giác) phổ càng tắt nhanh (sinc⁴); Manchester đảo pha giữa bit nên triệt tiêu hẳn DC.',
    hook: 'NRZ: sinc²(fT) · RZ: sinc²(fT/2) · Tam giác: sinc⁴ · Manchester: sin⁴/(πfT/2)² (0 DC!).',
    trap: 'Unipolar RZ có thêm thành phần tổng các gai δ(f - (2i+1)/T) dùng để trích xung đồng hồ.',
    tags: ['PSD']
  },
  {
    id: 'ch10_mpam_energy', chapter: 10, code: 'm-PAM', title: 'Chùm sao, Khoảng cách & Năng lượng m-PAM',
    latex: 's_i = (2i-1-m)\\alpha,\\quad d_{\\min} = 2\\alpha,\\quad E_s = \\frac{m^2-1}{3}\\alpha^2 = k E_b \\implies \\alpha = \\sqrt{\\frac{3k E_b}{m^2-1}}',
    vars: 'd = 1 chiều (bất kể m!); k = log₂m; 4-PAM: {±α, ±3α} → E_s = 5α², E_b = (5/2)α².',
    intuition: 'm mức biên độ xếp đều trên 1 đường thẳng đối xứng qua 0; m càng lớn, năng lượng trung bình tăng theo m² nên khoảng cách giữa các mức bị nén rất chặt.',
    hook: 'E_s = (m²-1)/3 · α². Thử m=4 → (16-1)/3 = 5α²!',
    trap: 'Bẫy HUST: Tưởng 4-PAM hay 16-PAM có số chiều d = 4 hay 16 → SAI! m-PAM luôn là 1 chiều (d = 1).',
    tags: ['năng lượng', 'PAM', 'bẫy HUST']
  },
  {
    id: 'ch10_mpam_bw', chapter: 10, code: 'η_PAM', title: 'Băng thông & Hiệu suất phổ m-PAM (Băng gốc)',
    latex: 'B_{\\text{id}} = \\frac{R_b}{2k},\\quad \\eta_{\\text{id}} = 2k; \\qquad B_{\\text{RRC}} = \\frac{R_b}{2k}(1+\\alpha),\\quad \\eta_{\\text{RRC}} = \\frac{2k}{1+\\alpha} \\;[\\text{bps/Hz}]',
    vars: 'k = log₂m; α ∈ [0,1]: hệ số cuốn RRC; R_b = η·B.',
    intuition: 'Vì m-PAM truyền ở băng tần cơ sở (chỉ tính phía tần số dương 0..B), hiệu suất phổ luôn có hệ số 2 ở tử số.',
    hook: 'PAM băng gốc có SỐ 2: η = 2k / (1 + α).',
    trap: 'Top bẫy HUST: Nhầm hệ số 2 giữa m-PAM (băng gốc: 2k/(1+α)) và m-PSK / m-ASK (thông dải: k/(1+α))!',
    tags: ['băng thông', 'PAM', 'bẫy HUST']
  },
  {
    id: 'ch10_mpam_ber', chapter: 10, code: 'BER_PAM', title: 'BER xấp xỉ của m-PAM (Gán nhãn Gray)',
    latex: '\\Pr_b(e) \\approx \\frac{m-1}{mk}\\operatorname{erfc}\\!\\left(\\sqrt{\\frac{3k}{m^2-1}\\frac{E_b}{N_0}}\\right)',
    vars: '2-PAM: (1/2)erfc(√(Eb/N0)); 4-PAM: (3/8)erfc(√((2/5)Eb/N0)) — kém 2-PAM khoảng 4 dB.',
    intuition: 'Thay α = √(3kEb/(m²-1)) vào công thức SER (m-1)/m·erfc(α/√N₀) rồi chia k (nhờ mã Gray) là ra ngay công thức này!',
    hook: 'Ngoài: (m-1)/(mk) · Trong căn: 3k/(m²-1). Kiểm tra nhanh bằng m=2, k=1 ra đúng BPSK!',
    trap: '4-PAM kém 2-PAM khoảng 10log₁₀(5/2) ≈ 4 dB công suất.',
    tags: ['BER/SER', 'PAM']
  },
  {
    id: 'ch10_mask_bw', chapter: 10, code: 'η_ASK', title: 'Băng thông & Hiệu suất phổ m-ASK (Thông dải)',
    latex: 'B_{\\text{id}} = R = \\frac{R_b}{k},\\quad \\eta_{\\text{id}} = k; \\qquad B_{\\text{RRC}} = \\frac{R_b}{k}(1+\\alpha),\\quad \\eta_{\\text{RRC}} = \\frac{k}{1+\\alpha} \\;[\\text{bps/Hz}]',
    vars: 'p\'(t) = p(t)cos(2πf_0 t); d = 1 chiều; 2-ASK đối cực chính là 2-PSK.',
    intuition: 'Đưa m-PAM lên sóng mang cos(2πf₀t) tạo ra phổ hai biên đối xứng quanh f₀ → tốn gấp đôi băng thông nên hiệu suất phổ giảm 1 nửa, nhưng BER giữ nguyên nếu đồng bộ tốt.',
    hook: 'ASK thông dải BỎ số 2: η = k / (1 + α). BER không đổi so với PAM!',
    trap: 'PAM, ASK, PSK, QAM đều là điều chế TUYẾN TÍNH; FSK là phi tuyến!',
    tags: ['băng thông', 'PAM']
  },

  // ================= CHƯƠNG 11 =================
  {
    id: 'ch11_iq', chapter: 11, code: 'I / Q', title: 'Điều chế cầu phương (Quadrature I/Q) & Đường bao phức',
    latex: 's(t) = i(t)\\cos(2\\pi f_0 t) + q(t)\\sin(2\\pi f_0 t) = \\operatorname{Re}\\{\\tilde{s}(t)e^{j2\\pi f_0 t}\\}, \\qquad \\tilde{s}(t) = i(t) - j q(t)',
    vars: 'd = 2 chiều; i(t): nhánh đồng pha (I); q(t): nhánh vuông pha (Q); γ[n] = α[n] - jβ[n].',
    intuition: 'Vì cos và sin vuông góc nhau, ta có thể "cưỡi" 2 luồng dữ liệu độc lập lên cùng 1 sóng mang mà không dính vào nhau → tăng gấp đôi hiệu suất phổ!',
    hook: 's(t) = i·cos + q·sin = Re{(i - jq)·e^(j2πf₀t)}. Nhớ dấu TRỪ trong đường bao phức i - jq!',
    trap: 'Mật độ phổ công suất cầu phương: G_s(f) = ((σ_α² + σ_β²)/(4T))·[|P(f-f₀)|² + |P(f+f₀)|²].',
    tags: ['PSK']
  },
  {
    id: 'ch11_4psk_err', chapter: 11, code: 'QPSK', title: 'BER & SER chính xác của 4-PSK / QPSK (Gray)',
    latex: '\\Pr_b(e) = \\frac{1}{2}\\operatorname{erfc}\\!\\left(\\sqrt{\\frac{E_b}{N_0}}\\right), \\qquad \\Pr_s(e) = 1 - \\big(1 - \\Pr_b(e)\\big)^2 = \\operatorname{erfc}\\!\\left(\\sqrt{\\frac{E_b}{N_0}}\\right) - \\frac{1}{4}\\operatorname{erfc}^2\\!\\left(\\sqrt{\\frac{E_b}{N_0}}\\right)',
    vars: 'E_s = 2E_b; 1 ≤ SER/BER ≤ 2; khi Eb/N0 → ∞ thì SER ≈ erfc(√(Eb/N0)).',
    intuition: 'QPSK thực chất là 2 kênh BPSK chạy song song trên trục I và Q độc lập nhau → BER y hệt BPSK nhưng tốc độ gấp đôi! Ký hiệu đúng khi cả I và Q cùng đúng.',
    hook: 'BER(4-PSK) = BER(2-PSK) · SER(4-PSK) tiệm cận ≈ erfc(√(Eb/N0)) (KHÔNG có 1/2!).',
    trap: 'Bẫy HUST cực hay dính: Đề hỏi SER của 4-PSK khi Eb/N0 → ∞ lại chọn nhầm (1/2)erfc(√(Eb/N0)) của BER!',
    tags: ['BER/SER', 'PSK', 'bẫy HUST']
  },
  {
    id: 'ch11_4psk_rect', chapter: 11, code: 'Rect 4P', title: 'SER chính xác 4-PSK hình chữ nhật (±α₁, ±β₁)',
    latex: 'P_s(e) = 1 - \\left[1 - \\frac{1}{2}\\operatorname{erfc}\\!\\left(\\frac{\\alpha_1}{\\sqrt{N_0}}\\right)\\right]\\left[1 - \\frac{1}{2}\\operatorname{erfc}\\!\\left(\\frac{\\beta_1}{\\sqrt{N_0}}\\right)\\right]',
    vars: 'E_s = α₁² + β₁², E_b = (α₁² + β₁²)/2; nhiễu 2 nhánh độc lập N(0, N_0/2).',
    intuition: 'Nhận đúng ký hiệu 2D khi đồng thời không lỗi trục ngang (xác suất 1 - P_I) VÀ không lỗi trục dọc (xác suất 1 - P_Q).',
    hook: 'P_s = 1 - (1 - P_I)(1 - P_Q) = P_I + P_Q - P_I·P_Q.',
    trap: 'Đừng quên số hạng trừ tích - (1/4)erfc(α₁/√N₀)·erfc(β₁/√N₀)!',
    tags: ['BER/SER', 'PSK']
  },
  {
    id: 'ch11_mpsk_dmin', chapter: 11, code: 'd_PSK', title: 'Chùm sao, Khoảng cách d_min & Hiệu suất phổ m-PSK',
    latex: 'd_{\\min} = 2\\sqrt{E_s}\\sin\\!\\left(\\frac{\\pi}{m}\\right) = 2\\sqrt{k E_b}\\sin\\!\\left(\\frac{\\pi}{m}\\right), \\qquad B_{\\text{RRC}} = \\frac{R_b}{k}(1+\\alpha), \\quad \\eta_{\\text{RRC}} = \\frac{k}{1+\\alpha}',
    vars: 'd = 2 chiều (m ≥ 4), mọi điểm cùng năng lượng E_s = kE_b trên vòng tròn bán kính √E_s.',
    intuition: 'm điểm chia đều vòng tròn 2π nên dây cung nối 2 điểm kề nhau dài đúng 2R·sin(π/m).',
    hook: 'd_min = 2√(kEb)·sin(π/m) · Hiệu suất phổ thông dải: η = k / (1+α).',
    trap: '4-PSK lý tưởng có η = 2 bps/Hz (không phải 4 bps/Hz!). 2-PSK có d=1, còn m-PSK (m≥4) luôn có d=2.',
    tags: ['PSK', 'băng thông', 'bẫy HUST']
  },
  {
    id: 'ch11_mpsk_ber', chapter: 11, code: 'BER_PSK', title: 'BER xấp xỉ của m-PSK (m ≥ 4, Gray, SNR cao)',
    latex: '\\Pr_b(e) \\approx \\frac{1}{k}\\operatorname{erfc}\\!\\left(\\sqrt{\\frac{k E_b}{N_0}\\sin^2\\!\\left(\\frac{\\pi}{m}\\right)}\\right)',
    vars: '8-PSK (k=3): (1/3)erfc(√(0.439 Eb/N0)); 16-PSK (k=4): (1/4)erfc(√(0.152 Eb/N0)).',
    intuition: 'Mỗi điểm trên vòng tròn có đúng A_min = 2 hàng xóm gần nhất → hệ số (1/2)·(2/k) rút gọn cực đẹp còn đúng 1/k!',
    hook: 'Ngoài: 1/k · Trong căn: k·sin²(π/m)·(Eb/N0). Nhớ 8-PSK là 0.439, 16-PSK là 0.152!',
    trap: 'Công thức này áp dụng cho m ≥ 4 (với 2-PSK chỉ có 1 hàng xóm nên là 1/2 erfc, không phải 1/1 erfc).',
    tags: ['BER/SER', 'PSK']
  },

  // ================= CHƯƠNG 12 =================
  {
    id: 'ch12_montecarlo', chapter: 12, code: 'AWGN Sim', title: 'Sinh nhiễu AWGN từ (Eb/N0)_dB trong mô phỏng Monte-Carlo',
    latex: '\\gamma = 10^{(E_b/N_0)_{\\text{dB}}/10}, \\qquad N_0 = \\frac{E_b}{\\gamma}, \\qquad n[m] = \\sqrt{\\frac{N_0}{2}}\\cdot\\mathrm{randn}',
    vars: 'E_b = (1/k)∫ s²(t)dt; BER_sim = (số bit sai) / (tổng số bit mô phỏng).',
    intuition: 'Hàm randn() sinh nhiễu chuẩn phương sai 1; muốn có phương sai N₀/2 thì chỉ việc nhân với độ lệch chuẩn √(N₀/2).',
    hook: 'Đổi dB → tính N₀ = Eb/γ → nhân randn với √(N₀/2).',
    trap: 'Quên lấy căn bậc hai √(N₀/2) khi nhân với randn() sẽ làm sai phương sai nhiễu!',
    tags: ['AWGN']
  }
];
