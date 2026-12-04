// IT4593 - Ngân hàng Quiz 4 Tầng + Bộ sinh bài thế số động (Dynamic Math Generator)
// Tier 1: Nhớ mặt chữ & Vá lỗ hổng | Tier 2: Hiểu biến & Bản chất
// Tier 3: Thế số siêu tốc          | Tier 4: Săn bẫy HUST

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
    hint: 'Đơn vị là bit/s (bps) nên dùng log cơ số 2, và bên trong phải có "1 + SNR".',
    feedback: {
      why: 'Dung lượng Shannon R = B·log₂(1 + SNR) [bps] đo số bit tối đa truyền qua băng thông B trong 1 giây.',
      trap: 'Dễ nhầm sang log₁₀ hoặc nhân thêm hệ số 2 như định lý Nyquist.',
      hook: 'Cứ nhớ "B · log₂(1 + SNR)" — không có số 2 phía trước!'
    }
  },
  {
    id: 'q1_2', chapter: 1, tier: 2, formulaId: 'ch1_shannon_inf',
    prompt: 'Khi tăng băng thông B tiến tới vô cùng (B → ∞) với công suất phát S và mật độ nhiễu N₀ cố định, dung lượng kênh Shannon R sẽ:',
    options: [
      { text: 'Tiến tới giới hạn hữu hạn (S/N₀)·log₂(e) ≈ 1.44·(S/N₀)' },
      { text: 'Tiến ra vô cùng (+∞) vì R tỉ lệ thuận với B' },
      { text: 'Giảm dần về 0 vì nhiễu BN₀ tăng ra vô cùng' },
      { text: 'Không đổi và luôn bằng S/N₀' }
    ],
    correct: 0,
    hint: 'Mở rộng băng thông B cũng làm tổng công suất nhiễu N = B·N₀ tăng theo!',
    feedback: {
      why: 'Đặt x = S/(BN₀) → 0, ta có log₂(1+x) ≈ x·log₂(e), nên B bị triệt tiêu còn (S/N₀)·log₂(e).',
      trap: 'Nhiều bạn nhìn B phía trước tưởng B → ∞ thì R → ∞, quên mất B cũng nằm ở mẫu số của SNR = S/(BN₀)!',
      hook: 'B → ∞ không cho tốc độ vô hạn, bị chặn trần ở 1.44·(S/N₀).'
    }
  },
  {
    id: 'q1_3', chapter: 1, tier: 3, formulaId: 'ch1_snr_db',
    prompt: 'Một kênh truyền có băng thông B = 20 MHz và SNR = 30 dB. Dung lượng kênh Shannon R xấp xỉ bằng:',
    options: [
      { text: '199.34 Mbps' },
      { text: '99.08 Mbps' },
      { text: '600 Mbps' },
      { text: '19.93 Mbps' }
    ],
    correct: 0,
    hint: 'Bắt buộc đổi 30 dB sang giá trị tuyến tính 10^(30/10) = 1000 trước khi thay vào log₂!',
    feedback: {
      why: 'SNR = 10^(30/10) = 1000 ⇒ R = 20 × log₂(1001) ≈ 20 × 9.967 = 199.34 Mbps.',
      trap: 'Đáp án 99.08 Mbps là bẫy cho ai thay thẳng số 30 vào 20·log₂(1+30) mà quên đổi dB!',
      hook: '30 dB = 1000 (3 số 0) · 20 dB = 100 · 10 dB = 10 · 3 dB ≈ 2.'
    }
  },
  {
    id: 'q1_4', chapter: 1, tier: 4, formulaId: 'ch1_quant',
    prompt: '[Bẫy HUST] Tín hiệu tương tự có dải biên độ B_amp = x_max − x_min được lượng tử hóa đều bằng n bit/mẫu. Sai số lượng tử tối đa là:',
    options: [
      { latex: '\\frac{x_{\\max} - x_{\\min}}{2^{n+1}}' },
      { latex: '\\frac{x_{\\max} - x_{\\min}}{2^n}' },
      { latex: '\\frac{x_{\\max} - x_{\\min}}{2^{n-1}}' },
      { latex: '\\frac{x_{\\max} - x_{\\min}}{n}' }
    ],
    correct: 0,
    hint: 'Bước lượng tử Δ chia cho 2^n, còn sai số làm tròn lớn nhất chỉ bằng MỘT NỬA bước lượng tử (Δ/2).',
    feedback: {
      why: 'Có 2^n mức nên bước lượng tử Δ = (x_max - x_min)/2^n; làm tròn về mức gần nhất lệch tối đa Δ/2 = (x_max - x_min)/2^(n+1).',
      trap: 'Cực dễ chọn nhầm Δ = (x_max - x_min)/2^n khi đọc lướt đề!',
      hook: 'Bước lượng tử: 2^n · Sai số cực đại: 2^(n+1).'
    }
  },
  {
    id: 'q1_5', chapter: 1, tier: 4, formulaId: 'ch1_snr_db',
    prompt: '[Bẫy HUST] Kênh AWGN có băng thông B = 10 MHz, công suất phát P = 100 mW, mật độ phổ công suất nhiễu N₀ = 10⁻⁹ W/Hz. Tính SNR tuyến tính:',
    options: [
      { text: 'SNR = 10' },
      { text: 'SNR = 10⁸' },
      { text: 'SNR = 100' },
      { text: 'SNR = 10.000' }
    ],
    correct: 0,
    hint: 'Đổi 100 mW = 0.1 W và nhớ tổng công suất nhiễu là N = B · N₀!',
    feedback: {
      why: 'P = 0.1 W, N = B·N₀ = 10⁷ × 10⁻⁹ = 0.01 W ⇒ SNR = 0.1 / 0.01 = 10.',
      trap: 'Quên nhân B vào N₀ sẽ ra 10⁸; quên đổi mW sang W sẽ lệch 1000 lần!',
      hook: 'Thấy đơn vị [W/Hz] là phải NHÂN với B [Hz] ngay lập tức!'
    }
  },

  // ================= CHƯƠNG 2 =================
  {
    id: 'q2_1', chapter: 2, tier: 4, formulaId: 'ch1_nyquist',
    prompt: '[Bẫy HUST] Tần số lấy mẫu tối thiểu (Nyquist) để khôi phục không méo tín hiệu x(t) = cos(8πt) + cos(14πt) + cos²(8πt) là:',
    options: [
      { text: '16 Hz' },
      { text: '14 Hz' },
      { text: '8 Hz' },
      { text: '28 Hz' }
    ],
    correct: 0,
    hint: 'Cẩn thận số hạng cos²(8πt) — hãy hạ bậc lượng giác để tìm tần số thực sự lớn nhất!',
    feedback: {
      why: 'cos²(8πt) = (1 + cos(16πt))/2 có tần số f = 16π/(2π) = 8 Hz > 7 Hz (của cos(14πt)). Vậy f_max = 8 Hz ⇒ f_s ≥ 2·8 = 16 Hz.',
      trap: 'Ai bỏ qua cos²(8πt) sẽ tưởng f_max = 7 Hz và chọn bẫy 14 Hz!',
      hook: 'Thấy sin² hoặc cos² → nhân đôi tần số bên trong ngay!'
    }
  },
  {
    id: 'q2_2', chapter: 2, tier: 1, formulaId: 'ch2_quick_ep',
    prompt: 'Công suất trung bình của tín hiệu tuần hoàn thực g(t) = A·cos(ω₀t + θ) là:',
    displayLatex: 'P_g = \\boxed{?}',
    options: [
      { latex: '\\frac{A^2}{2}' },
      { latex: 'A^2' },
      { latex: '\\frac{A^2}{4}' },
      { latex: '0' }
    ],
    correct: 0,
    hint: 'Trung bình của cos²(x) trên một chu kỳ luôn bằng 1/2.',
    feedback: {
      why: 'P = (1/T₀)∫ A²cos²(ω₀t+θ)dt = A²/2, không phụ thuộc vào tần số ω₀ hay pha θ.',
      trap: 'Phân biệt với hàm phức A·e^(j(ω₀t+θ)) có |g(t)|² = A² nên P = A² (không chia 2)!',
      hook: 'cos/sin thực → chia đôi (A²/2) · e^(jωt) phức → giữ nguyên (A²).'
    }
  },
  {
    id: 'q2_3', chapter: 2, tier: 4, formulaId: 'ch2_quick_ep',
    prompt: '[Đề thi HUST] Cho tín hiệu phức x(t) = A·e^(j(2πf₀t + φ)). Phát biểu nào ĐÚNG?',
    options: [
      { text: 'Là tín hiệu công suất với P = A² và năng lượng E = ∞' },
      { text: 'Là tín hiệu công suất với P = A²/2 và năng lượng E = ∞' },
      { text: 'Là tín hiệu năng lượng với E = A² và công suất P = 0' },
      { text: 'Không phải tín hiệu năng lượng cũng không phải tín hiệu công suất' }
    ],
    correct: 0,
    hint: 'Mô-đun của số phức e^(jθ) luôn bằng 1 tại mọi thời điểm t!',
    feedback: {
      why: '|x(t)|² = |A|²·|e^(j...)|² = A² là hằng số trên toàn trục thời gian ⇒ P = A² hữu hạn và E = ∞.',
      trap: 'Nhiều bạn quen tay chọn A²/2 như hàm cos thực, hoặc nhầm sang năng lượng E = A²!',
      hook: 'e^(jθ) nằm trên vòng tròn đơn vị nên |e^(jθ)| = 1 → P = A²!'
    }
  },
  {
    id: 'q2_4', chapter: 2, tier: 3, formulaId: 'ch2_time_ops',
    prompt: 'Biết tín hiệu x(t) có năng lượng bằng E. Năng lượng của tín hiệu y(t) = x(2t − 3) bằng:',
    options: [
      { latex: '\\frac{E}{2}' },
      { latex: '2E' },
      { latex: 'E' },
      { latex: '\\frac{E}{4}' }
    ],
    correct: 0,
    hint: 'Dịch thời gian (−3) không đổi năng lượng; nén thời gian 2 lần (2t) làm diện tích hẹp đi mấy lần?',
    feedback: {
      why: 'Đổi biến u = 2t - 3 ⇒ dt = du/2 ⇒ E_y = ∫|x(u)|²(du/2) = E/2. Tổng quát: E{x(at+b)} = E/|a|.',
      trap: 'Dễ nhầm nhân 2 thành 2E hoặc chia cho a² = 4!',
      hook: 'Nén ngang a lần → năng lượng giảm a lần (E/|a|).'
    }
  },
  {
    id: 'q2_5', chapter: 2, tier: 4, formulaId: 'ch2_periodic',
    prompt: '[Bẫy HUST] Tín hiệu rời rạc x[n] = 2cos(2n) − sin(2n) có tuần hoàn không?',
    options: [
      { text: 'KHÔNG tuần hoàn, vì Ω₀/(2π) = 1/π không phải số hữu tỉ' },
      { text: 'Có tuần hoàn, với chu kỳ N = π' },
      { text: 'Có tuần hoàn, với chu kỳ N = 2' },
      { text: 'Có tuần hoàn, với chu kỳ N = 2π' }
    ],
    correct: 0,
    hint: 'Chu kỳ N của tín hiệu rời rạc bắt buộc phải là SỐ NGUYÊN DƯƠNG!',
    feedback: {
      why: 'Để cos(2(n+N)) = cos(2n) thì 2N = 2kπ ⇒ N = kπ, không tồn tại số nguyên dương N, k nào thỏa mãn.',
      trap: 'Tín hiệu liên tục cos(2t) tuần hoàn chu kỳ π, nhưng rời rạc cos(2n) thì KHÔNG tuần hoàn!',
      hook: 'Rời rạc cos(Ω₀n) muốn tuần hoàn thì Ω₀ phải có dính π để triệt tiêu với 2π!'
    }
  },
  {
    id: 'q2_6', chapter: 2, tier: 4, formulaId: 'ch2_rect_spec',
    prompt: 'Phổ BIÊN ĐỘ |X(f)| của xung chữ nhật x(t) = rect(t) (bằng 1 trên [-1/2, 1/2]) là:',
    options: [
      { latex: '\\left|\\frac{\\sin(\\pi f)}{\\pi f}\\right|' },
      { latex: '\\frac{\\sin(\\pi f)}{\\pi f}' },
      { latex: '\\left(\\frac{\\sin(\\pi f)}{\\pi f}\\right)^2' },
      { latex: '\\left|\\frac{\\cos(\\pi f)}{\\pi f}\\right|' }
    ],
    correct: 0,
    hint: 'Để ý chữ "Phổ BIÊN ĐỘ" — biên độ không bao giờ âm!',
    feedback: {
      why: 'X(f) = sinc(f) = sin(πf)/(πf) có thể âm ở các búp phụ, nên phổ biên độ |X(f)| phải lấy trị tuyệt đối.',
      trap: 'Rất nhiều bạn chọn B (thiếu trị tuyệt đối) hoặc C (nhầm sang mật độ phổ công suất sinc²).',
      hook: 'Phổ biên độ → có dấu |·| · Phổ công suất PSD → bình phương sinc².'
    }
  },

  // ================= CHƯƠNG 3 =================
  {
    id: 'q3_1', chapter: 3, tier: 4, formulaId: 'ch3_ideal_bits',
    prompt: '[Bẫy HUST] Với chuỗi bit ngẫu nhiên lý tưởng u_T[i] ∈ {0, 1} (Pr(0)=Pr(1)=0.5), giá trị kỳ vọng E{u_T[i]²} bằng:',
    options: [
      { latex: '\\frac{1}{2}' },
      { latex: '\\frac{1}{4}' },
      { latex: '1' },
      { latex: '0' }
    ],
    correct: 0,
    hint: 'Thử bình phương trực tiếp hai giá trị 0² và 1² rồi lấy trung bình!',
    feedback: {
      why: 'E{u²} = 0²·(0.5) + 1²·(0.5) = 0.5. Vì u ∈ {0, 1} nên u² = u.',
      trap: 'Cực dễ nhầm E{u²} với (E{u})² = (1/2)² = 1/4!',
      hook: 'Bit nhị phân bình phương vẫn y nguyên → E{u²} = E{u} = 1/2.'
    }
  },
  {
    id: 'q3_2', chapter: 3, tier: 3, formulaId: 'ch3_hamming',
    prompt: 'Trong không gian Hamming H_k (gồm 2^k vector nhị phân độ dài k), số cặp vector (không kể thứ tự) có khoảng cách Hamming bằng 1 là:',
    options: [
      { latex: 'k\\cdot 2^{k-1}' },
      { latex: 'k\\cdot 2^k' },
      { latex: '2^{k-1}' },
      { latex: '\\frac{k(k-1)}{2}' }
    ],
    correct: 0,
    hint: 'Mỗi vector có k láng giềng khác đúng 1 bit, và mỗi cặp bị đếm 2 lần!',
    feedback: {
      why: 'Tổng số đầu nối = 2^k × k; mỗi cặp (u, v) đếm 2 lần nên số cặp = (k·2^k)/2 = k·2^(k-1). (VD H₃ có 3·4 = 12 cặp).',
      trap: 'Quên chia 2 ra k·2^k!',
      hook: 'Số cạnh hình lập phương k chiều = k · 2^(k-1). Thử k=2 (hình vuông): 2·2 = 4 cạnh!'
    }
  },
  {
    id: 'q3_3', chapter: 3, tier: 4, formulaId: 'ch3_rates',
    prompt: '[Bẫy HUST] Trong điều chế 4-ASK (4 tín hiệu), mối quan hệ giữa tốc độ ký hiệu R_s và tốc độ bit R_b là:',
    options: [
      { text: 'R_s = R_b / 2 (tốc độ ký hiệu bằng một nửa tốc độ bit)' },
      { text: 'R_s = 2·R_b (tốc độ ký hiệu gấp đôi tốc độ bit)' },
      { text: 'R_s = R_b / 4 (tốc độ ký hiệu bằng 1/4 tốc độ bit)' },
      { text: 'R_s = R_b' }
    ],
    correct: 0,
    hint: 'm = 4 → mỗi ký hiệu chở k = log₂(4) = 2 bit. Gửi ít gói hơn hay nhiều gói hơn?',
    feedback: {
      why: 'k = log₂(4) = 2 bit/ký hiệu ⇒ T = 2T_b và R_s = R_b / k = R_b / 2.',
      trap: 'Bẫy đề thi hay ghi "symbol rate gấp đôi bit rate" hoặc chia nhầm cho m=4 thay vì k=2!',
      hook: '1 xe chở k người → số chuyến xe (R_s) GIẢM k lần (R_b / k)!'
    }
  },
  {
    id: 'q3_4', chapter: 3, tier: 2, formulaId: 'ch3_rates',
    prompt: 'Cách phân biệt nhanh chùm tín hiệu 4-PAM và 4-ASK từ biểu thức toán học:',
    options: [
      { text: '4-PAM chỉ dùng xung chữ nhật P_T(t) (băng gốc); 4-ASK nhân thêm sóng mang cos(2πf₀t) hoặc sin(2πf₀t) (thông dải)' },
      { text: '4-PAM thay đổi pha sóng mang; 4-ASK thay đổi biên độ sóng mang' },
      { text: '4-PAM có 4 chiều không gian; 4-ASK có 1 chiều không gian' },
      { text: '4-PAM và 4-ASK có biểu thức giống hệt nhau' }
    ],
    correct: 0,
    hint: 'PAM là Pulse Amplitude Modulation (xung băng gốc), ASK là Amplitude Shift Keying (sóng mang).',
    feedback: {
      why: 'Cả hai đều là 1 chiều (d=1) và thay đổi biên độ, nhưng ASK nhân thêm sóng mang cos/sin để truyền thông dải.',
      trap: 'Nhầm PAM với PSK (dịch pha) hoặc tưởng 4-PAM có 4 chiều!',
      hook: 'Thấy P_T(t) trần trụi → PAM · Thấy nhân cos/sin(2πf₀t) → ASK.'
    }
  },

  // ================= CHƯƠNG 4 =================
  {
    id: 'q4_1', chapter: 4, tier: 4, formulaId: 'ch4_orthonormal',
    prompt: '[Bẫy HUST] Chùm tín hiệu 4-ASK gồm 4 tín hiệu {±V·P_T(t)cos(2πf₀t), ±3V·P_T(t)cos(2πf₀t)}. Số chiều d của không gian tín hiệu là:',
    options: [
      { text: 'd = 1' },
      { text: 'd = 2' },
      { text: 'd = 4' },
      { text: 'd = 3' }
    ],
    correct: 0,
    hint: 'Cả 4 tín hiệu đều chỉ là bội số (±V, ±3V) của CÙNG MỘT hàm sóng!',
    feedback: {
      why: 'Mọi tín hiệu đều tỉ lệ với b₁(t) = √(2/T)·P_T(t)cos(2πf₀t) nên chỉ cần đúng d = 1 cơ sở trực chuẩn.',
      trap: 'Cực dễ nhìn số 4 trong "4-ASK" rồi khoanh nhầm d = 4!',
      hook: 'Luôn nhớ d ≤ m: m-PAM và m-ASK luôn là d = 1; m-PSK (m≥4) luôn là d = 2!'
    }
  },
  {
    id: 'q4_2', chapter: 4, tier: 4, formulaId: 'ch4_parseval',
    prompt: '[Bẫy HUST] Trên cơ sở trực chuẩn {b₁(t), b₂(t)}, tín hiệu s(t) = b₁(t) + 2b₂(t) có năng lượng bằng:',
    options: [
      { text: '5' },
      { text: '√5' },
      { text: '3' },
      { text: '9' }
    ],
    correct: 0,
    hint: 'Định lý Parseval: năng lượng bằng BÌNH PHƯƠNG chuẩn vector, KHÔNG lấy căn!',
    feedback: {
      why: 's ↔ (1, 2) ⇒ E_s = 1² + 2² = 5 (vì ∫b₁² = ∫b₂² = 1 và ∫b₁b₂ = 0).',
      trap: 'Nhiều bạn quen tính độ dài vector √(1²+2²) = √5 mà quên bình phương!',
      hook: 'Năng lượng = Tổng BÌNH PHƯƠNG tọa độ (tuyệt đối không lấy căn!).'
    }
  },
  {
    id: 'q4_3', chapter: 4, tier: 4, formulaId: 'ch4_parseval',
    prompt: '[Bẫy HUST] Một chùm tín hiệu có m = 16 tín hiệu với năng lượng trung bình mỗi ký hiệu là E_s. Năng lượng trung bình mỗi bit E_b là:',
    options: [
      { latex: '\\frac{E_s}{4}' },
      { latex: '\\frac{E_s}{16}' },
      { latex: '4 E_s' },
      { latex: '\\frac{E_s}{2}' }
    ],
    correct: 0,
    hint: 'Chia E_s cho số BIT trên một ký hiệu k = log₂(m), không phải chia cho m!',
    feedback: {
      why: 'm = 16 ⇒ k = log₂(16) = 4 bit/ký hiệu ⇒ E_b = E_s / k = E_s / 4.',
      trap: 'Rất hay chia nhầm cho m = 16!',
      hook: 'E_b = E_s / log₂(m) — luôn lấy log₂ của m trước khi chia!'
    }
  },
  {
    id: 'q4_4', chapter: 4, tier: 1, formulaId: 'ch4_common_basis',
    prompt: 'Vector cơ sở trực chuẩn hóa cho sóng mang P_T(t)·cos(2πf₀t) trên [0, T] (với 2f₀T ∈ Z) là:',
    displayLatex: 'b_1(t) = \\boxed{?}\\, P_T(t)\\cos(2\\pi f_0 t)',
    options: [
      { latex: '\\sqrt{\\frac{2}{T}}' },
      { latex: '\\frac{1}{\\sqrt{T}}' },
      { latex: '\\frac{2}{T}' },
      { latex: '\\frac{1}{\\sqrt{2T}}' }
    ],
    correct: 0,
    hint: 'Tính năng lượng ∫₀ᵀ cos²(2πf₀t)dt = T/2 rồi lấy 1 chia căn bậc hai của năng lượng đó.',
    feedback: {
      why: 'E{P_T(t)cos(2πf₀t)} = T/2 ⇒ chuẩn hóa bằng cách chia cho √(T/2), tức nhân √(2/T).',
      trap: 'Rất dễ nhầm với 1/√T của xung chữ nhật băng gốc!',
      hook: 'Xung vuông: 1/√T · Xung cos/sin: √(2/T) (thêm số 2 trên tử!).'
    }
  },
  {
    id: 'q4_5', chapter: 4, tier: 4, formulaId: 'ch4_orthonormal',
    prompt: '[Bẫy HUST] Cho {φ₁, φ₂} là một cơ sở trực chuẩn. Tập nào sau đây KHÔNG phải là cơ sở trực chuẩn?',
    options: [
      { latex: '\\{\\phi_1 - \\phi_2,\\; \\phi_1 + \\phi_2\\}' },
      { latex: '\\{\\phi_2,\\; \\phi_1\\}' },
      { latex: '\\left\\{\\frac{\\phi_1 + 2\\phi_2}{\\sqrt{5}},\\; \\frac{2\\phi_1 - \\phi_2}{\\sqrt{5}}\\right\\}' },
      { latex: '\\{-\\phi_1,\\; \\phi_2\\}' }
    ],
    correct: 0,
    hint: 'Cơ sở trực chuẩn phải thỏa ĐỒNG THỜI 2 điều kiện: trực giao VÀ năng lượng bằng 1!',
    feedback: {
      why: 'φ₁ - φ₂ và φ₁ + φ₂ có tích vô hướng = 0 (trực giao), nhưng năng lượng = 1² + 1² = 2 ≠ 1 nên chưa chuẩn hóa!',
      trap: 'Thấy vuông góc là chọn ngay mà quên kiểm tra độ dài bằng 1.',
      hook: 'Trực chuẩn = Trực giao (0) + Chuẩn hóa (năng lượng = 1)!'
    }
  },
  {
    id: 'q4_6', chapter: 4, tier: 2, formulaId: 'ch4_ergodic',
    prompt: '[Đề thi GK HUST] Nhiệt độ hoạt động của bộ thu nên cao hay thấp, và tại sao?',
    options: [
      { text: 'Thấp, vì mật độ phổ tạp âm nhiệt N₀ = kT tỉ lệ thuận với nhiệt độ tuyệt đối T' },
      { text: 'Cao, để tăng tốc độ di chuyển của electron xử lý tín hiệu' },
      { text: 'Không ảnh hưởng vì kênh AWGN không phụ thuộc nhiệt độ' },
      { text: 'Cao, để tăng năng lượng E_b của tín hiệu thu' }
    ],
    correct: 0,
    hint: 'Nhớ công thức N₀ = k·T với k là hằng số Boltzmann!',
    feedback: {
      why: 'Tạp âm nhiệt trắng Gaussian có PSD là N₀/2 với N₀ = kT. Nhiệt độ T càng thấp → nhiễu càng nhỏ → SNR càng cao.',
      trap: 'Câu lý thuyết rất hay ra trong đề giữa kỳ trắc nghiệm SoICT!',
      hook: 'Nóng thì ồn (N₀ = kT tăng) → Bộ thu phải MÁT!'
    }
  },

  // ================= CHƯƠNG 5 =================
  {
    id: 'q5_1', chapter: 5, tier: 4, formulaId: 'ch5_map_ml',
    prompt: '[Bẫy HUST] Phát biểu nào sau đây SAI khi nói về tiêu chuẩn MAP và ML?',
    options: [
      { text: 'Tiêu chuẩn ML chỉ sử dụng được khi biết chính xác phân phối tiên nghiệm Pr(X = x)' },
      { text: 'Tiêu chuẩn MAP luôn cho lời giải tối thiểu hóa xác suất lỗi quyết định' },
      { text: 'Khi các tín hiệu phát đồng xác suất Pr(s_i) = 1/m, tiêu chuẩn ML tương đương hoàn toàn với MAP' },
      { text: 'Trên kênh AWGN, tiêu chuẩn ML tương đương với tiêu chuẩn khoảng cách Euclid ngắn nhất' }
    ],
    correct: 0,
    hint: 'Trong 2 tiêu chuẩn MAP và ML, cái nào KHÔNG cần biết xác suất tiên nghiệm?',
    feedback: {
      why: 'MAP mới cần biết xác suất tiên nghiệm Pr(X=x); còn ML cực đại hóa Pr(Y=y|X=x) nên KHÔNG cần biết phân phối tiên nghiệm.',
      trap: 'Đảo ngược vai trò của MAP và ML là bẫy kinh điển của Chương 5.',
      hook: 'MAP = Hậu nghiệm (cần biết tiên nghiệm) · ML = Khả năng (coi như đều nhau, không cần tiên nghiệm).'
    }
  },
  {
    id: 'q5_2', chapter: 5, tier: 4, formulaId: 'ch5_voronoi',
    prompt: '[Bẫy HUST] Khi công suất nhiễu AWGN (N₀) trên kênh truyền tăng lên gấp đôi, đường biên vùng Voronoi của bộ thu ML sẽ:',
    options: [
      { text: 'Giữ nguyên không đổi, vì biên Voronoi chỉ phụ thuộc vị trí hình học của chùm tín hiệu M' },
      { text: 'Dịch chuyển ra xa gốc tọa độ để giảm xác suất lỗi' },
      { text: 'Mở rộng gấp đôi theo tỉ lệ của N₀' },
      { text: 'Thu hẹp lại một nửa' }
    ],
    correct: 0,
    hint: 'Nhìn định nghĩa V(s_i): có xuất hiện N₀ trong bất đẳng thức d_E²(ρ, s_i) ≤ d_E²(ρ, s) không?',
    feedback: {
      why: 'Đường biên Voronoi là các đường trung trực nối các điểm mẫu s_i nên cố định. Nhiễu tăng chỉ làm vector r dễ bị đẩy vượt qua biên hơn (tăng BER).',
      trap: 'Nhiều bạn tưởng nhiễu lớn hơn thì phải "vẽ lại ranh giới".',
      hook: 'Biên Voronoi = Hàng rào cố định giữa các nhà; gió (nhiễu) to chỉ làm dễ bay qua hàng rào thôi!'
    }
  },
  {
    id: 'q5_3', chapter: 5, tier: 1, formulaId: 'ch5_ml_awgn',
    prompt: 'Trong kênh AWGN d-chiều với nhiễu n_j ~ N(0, N₀/2), hàm mật độ xác suất đồng thời f_r(ρ | s_T = s_i) là:',
    displayLatex: 'f_{\\mathbf{r}}(\\boldsymbol{\\rho}\\mid\\mathbf{s}_i) = \\frac{1}{(\\sqrt{\\pi N_0})^d}\\exp\\!\\left(\\boxed{?}\\right)',
    options: [
      { latex: '-\\frac{d_E^2(\\boldsymbol{\\rho}, \\mathbf{s}_i)}{N_0}' },
      { latex: '-\\frac{d_E^2(\\boldsymbol{\\rho}, \\mathbf{s}_i)}{2N_0}' },
      { latex: '+\\frac{d_E^2(\\boldsymbol{\\rho}, \\mathbf{s}_i)}{N_0}' },
      { latex: '-\\frac{d_E(\\boldsymbol{\\rho}, \\mathbf{s}_i)}{N_0}' }
    ],
    correct: 0,
    hint: 'Với phân phối chuẩn N(μ, σ²), mẫu số trong exp là 2σ². Thay σ² = N₀/2 vào xem 2σ² bằng bao nhiêu!',
    feedback: {
      why: '2σ² = 2·(N₀/2) = N₀, và có dấu trừ nên f_r nghịch biến theo bình phương khoảng cách Euclid d_E².',
      trap: 'Quên thay 2σ² = N₀ nên viết nhầm 2N₀, hoặc quên dấu trừ!',
      hook: 'σ² = N₀/2 ⇒ 2σ² = N₀ (mất số 2 ngay!).'
    }
  },
  {
    id: 'q5_4', chapter: 5, tier: 4, formulaId: 'ch5_ml_awgn',
    prompt: '[Bẫy HUST] Xét kênh Rayleigh fading r(t) = h·s(t) + n(t) với h ∈ (0, 1) đã biết tại bộ thu. Tiêu chuẩn ML tối ưu là:',
    options: [
      { latex: '\\arg\\min_{\\mathbf{s}_i \\in \\mathcal{M}} d_E^2(\\mathbf{r},\\; h\\mathbf{s}_i)' },
      { latex: '\\arg\\min_{\\mathbf{s}_i \\in \\mathcal{M}} d_E^2(\\mathbf{r},\\; \\mathbf{s}_i)' },
      { latex: '\\arg\\max_{\\mathbf{s}_i \\in \\mathcal{M}} d_E^2(\\mathbf{r},\\; h\\mathbf{s}_i)' },
      { latex: '\\arg\\min_{\\mathbf{s}_i \\in \\mathcal{M}} d_E^2(h\\mathbf{r},\\; \\mathbf{s}_i)' }
    ],
    correct: 0,
    hint: 'Khi phát s_i, tín hiệu đến bộ thu không còn là s_i mà đã bị co lại thành h·s_i!',
    feedback: {
      why: 'Vector thu có kỳ vọng là h·s_i nên phải so khoảng cách từ r tới điểm đã bị suy hao h·s_i.',
      trap: 'Quên nhân h vào s_i, hoặc tưởng kênh fading h ∈ (0,1) có SNR lớn hơn kênh AWGN (thực tế năng lượng giảm h² lần nên SNR nhỏ hơn!).',
      hook: 'Tín hiệu bị co h lần → điểm mốc so sánh cũng co thành h·s_i.'
    }
  },

  // ================= CHƯƠNG 6 =================
  {
    id: 'q6_1', chapter: 6, tier: 4, formulaId: 'ch6_mf',
    prompt: '[Bẫy HUST] Mục đích chính của Bộ lọc phối hợp (Matched Filter) trong kênh AWGN là gì?',
    options: [
      { text: 'Tối đa hóa tỉ số tín hiệu trên nhiễu (SNR) tại thời điểm lấy mẫu quyết định' },
      { text: 'Loại bỏ hoàn toàn nhiễu AWGN ra khỏi tín hiệu nhận được' },
      { text: 'Tăng tốc độ truyền bit R_b lên gấp đôi' },
      { text: 'Giảm số lượng tín hiệu m trong chùm sao' }
    ],
    correct: 0,
    hint: 'Nhiễu trắng phủ mọi tần số nên không bộ lọc tuyến tính nào loại bỏ 100% nhiễu được!',
    feedback: {
      why: 'Matched Filter h(t) = b(T-t) là bộ lọc tuyến tính tối ưu cực đại hóa SNR tại thời điểm lấy mẫu t = (n+1)T, đồng thời tính đúng phép chiếu ρ_j.',
      trap: 'Câu bẫy kinh điển Chương 6: phương án "loại bỏ nhiễu" nhìn rất xuôi tai nhưng SAI về bản chất!',
      hook: 'Matched Filter = Max SNR (KHÔNG phải diệt sạch nhiễu!).'
    }
  },
  {
    id: 'q6_2', chapter: 6, tier: 4, formulaId: 'ch6_mf',
    prompt: '[Bẫy HUST] Để thu được phép chiếu ρ_j[n] của chu kỳ ký hiệu thứ n (nằm trên đoạn [nT, (n+1)T]) từ đầu ra bộ lọc phối hợp h_j(t) = b_j(T−t), ta phải lấy mẫu tại thời điểm:',
    options: [
      { latex: 't = (n + 1)T' },
      { latex: 't = nT' },
      { latex: 't = \\left(n + \\frac{1}{2}\\right)T' },
      { latex: 't = (n - 1)T' }
    ],
    correct: 0,
    hint: 'Với chu kỳ đầu tiên n = 0 trên [0, T], ta phải đợi chạy HẾT chu kỳ mới lấy mẫu tại t = T!',
    feedback: {
      why: 'Chu kỳ n chạy từ nT đến (n+1)T, tích phân tích lũy đủ năng lượng tại cuối chu kỳ t = (n+1)T.',
      trap: 'Rất hay chọn nhầm t = nT (đầu chu kỳ)!',
      hook: 'Thử n = 0: chu kỳ [0, T] lấy mẫu ở t = T = (0+1)T ⇒ tổng quát (n+1)T!'
    }
  },
  {
    id: 'q6_3', chapter: 6, tier: 4, formulaId: 'ch6_mf_snr',
    prompt: '[Đề thi GK HUST thật!] Cho tín hiệu s(t) = e^(-|t|) đi qua bộ lọc phối hợp h(t). Biết biến đổi Fourier S(ω) = 2/(1 + ω²), phổ biên độ đầu ra |Y(ω)| bằng:',
    options: [
      { latex: '\\frac{4}{(1 + \\omega^2)^2}' },
      { latex: '\\frac{2}{1 + \\omega^2}' },
      { latex: '\\frac{2}{(1 + \\omega^2)^2}' },
      { latex: '\\frac{4}{1 + \\omega^2}' }
    ],
    correct: 0,
    hint: 'Với Matched Filter, H(ω) = S*(ω)·e^(-jωT) ⇒ |Y(ω)| = |S(ω)·H(ω)| = |S(ω)|²!',
    feedback: {
      why: '|Y(ω)| = |S(ω)|·|S*(ω)| = |S(ω)|² = [2/(1+ω²)]² = 4/(1+ω²)².',
      trap: 'Trong file đề GK sinh viên tick nhầm 2/(1+ω²) — quên bình phương phổ S(ω)!',
      hook: 'Đầu ra Matched Filter luôn có phổ biên độ bằng BÌNH PHƯƠNG phổ đầu vào: |Y(ω)| = |S(ω)|².'
    }
  },
  {
    id: 'q6_4', chapter: 6, tier: 3, formulaId: 'ch6_mf_snr',
    prompt: '[Đề thi GK HUST thật!] Tín hiệu s(t) bằng A trên hai đoạn [0, 1] ∪ [2, 4] và bằng 0 ở nơi khác đi qua kênh AWGN (PSD nhiễu 2 phía N₀/2) và bộ lọc phối hợp. SNR cực đại tại đầu ra là:',
    options: [
      { latex: '\\frac{6 A^2}{N_0}' },
      { latex: '\\frac{3 A^2}{N_0}' },
      { latex: '\\frac{4 A^2}{N_0}' },
      { latex: '\\frac{8 A^2}{N_0}' }
    ],
    correct: 0,
    hint: 'Tính năng lượng E = ∫ s²(t)dt trên hai đoạn dài 1 và 2, rồi thay vào SNR_max = 2E / N₀!',
    feedback: {
      why: 'Tổng thời gian tồn tại = (1-0) + (4-2) = 3 ⇒ E = 3A² ⇒ SNR_max = 2E/N₀ = 6A²/N₀.',
      trap: 'Quên hệ số 2 trong công thức SNR_max = 2E/N₀ sẽ chọn nhầm 3A²/N₀!',
      hook: 'SNR_max của MF luôn có SỐ 2 ở tử số: 2E / N₀!'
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
    hint: 'Khai triển ||ρ - s_i||² = ||ρ||² + E_{s_i} - 2⟨ρ, s_i⟩ rồi chia -2 để đổi min thành max!',
    feedback: {
      why: 'Cực tiểu hóa E_{s_i} - 2⟨ρ, s_i⟩ tương đương cực đại hóa ⟨ρ, s_i⟩ - (1/2)E_{s_i}.',
      trap: 'Dễ nhầm dấu thành + hoặc quên chia 2! Ngoài ra bộ thu tương quan dùng m nhánh (MF chỉ dùng d nhánh).',
      hook: 'Tương quan TRỪ NỬA năng lượng (- 1/2 E_si) → Chọn MAX.'
    }
  },
  {
    id: 'q6_6', chapter: 6, tier: 3, formulaId: 'ch6_mf_rect',
    prompt: 'Xung chữ nhật biên độ A trên [0, T] đi qua bộ lọc phối hợp h(t) = s(T−t). Biểu thức đầu ra y(t) trên khoảng T < t ≤ 2T là:',
    options: [
      { latex: 'A^2(2T - t)' },
      { latex: 'A^2(T - t)' },
      { latex: 'A^2(t - T)' },
      { latex: 'A^2 t' }
    ],
    correct: 0,
    hint: 'Thử thay t = T phải ra đỉnh A²T, và thay t = 2T phải giảm về đúng 0!',
    feedback: {
      why: 'Đầu ra là xung tam giác trên [0, 2T]: nhánh lên A²t (0..T), nhánh xuống A²(2T - t) (T..2T).',
      trap: 'Nhầm nhánh xuống thành A²(T - t) (sẽ bị âm trên (T, 2T)!).',
      hook: 'Mẹo thử biên 2 giây: thay t = 2T vào đáp án nào bằng 0 và t = T bằng A²T thì khoanh!'
    }
  },

  // ================= CHƯƠNG 7 =================
  {
    id: 'q7_1', chapter: 7, tier: 4, formulaId: 'ch3_ber_def',
    prompt: '[Bẫy HUST] Hệ thống dùng chùm m = 4 tín hiệu (k = 2 bit/ký hiệu). Chuỗi phát u_T = (00 01 10 11), chuỗi thu u_R = (01 01 11 10). Tỉ lệ lỗi ký hiệu SER bằng:',
    options: [
      { latex: '\\frac{3}{4}' },
      { latex: '\\frac{3}{8}' },
      { latex: '\\frac{1}{2}' },
      { latex: '\\frac{1}{4}' }
    ],
    correct: 0,
    hint: 'Đề hỏi SER (tỉ lệ lỗi KÝ HIỆU), không phải BER (tỉ lệ lỗi bit)! Chia thành 4 cặp 2 bit để đếm.',
    feedback: {
      why: '4 ký hiệu phát: 00, 01, 10, 11. Thu: 01(sai), 01(đúng), 11(sai), 10(sai) ⇒ sai 3/4 ký hiệu ⇒ SER = 3/4.',
      trap: 'Nếu đếm bit sai sẽ ra 4/8 = 1/2 (hoặc nhầm 3/8) — bẫy đánh lừa giữa SER và BER!',
      hook: 'SER chia tổng SỐ KÝ HIỆU · BER chia tổng SỐ BIT.'
    }
  },
  {
    id: 'q7_2', chapter: 7, tier: 4, formulaId: 'ch7_erfc',
    prompt: '[SIÊU BẪY HUST] Chùm đối cực s₁,₂(t) = ±5·P_T(t) truyền qua kênh AWGN có nhiễu chiếu n ~ N(0, N₀) (LƯU Ý: phương sai là N₀, KHÔNG phải N₀/2!). Xác suất lỗi bit BER là:',
    options: [
      { latex: '\\frac{1}{2}\\operatorname{erfc}\\!\\left(\\sqrt{\\frac{25T}{2N_0}}\\right)' },
      { latex: '\\frac{1}{2}\\operatorname{erfc}\\!\\left(\\sqrt{\\frac{25T}{N_0}}\\right)' },
      { latex: '\\frac{1}{2}\\operatorname{erfc}\\!\\left(\\sqrt{\\frac{5T}{2N_0}}\\right)' },
      { latex: '\\frac{1}{2}\\operatorname{erfc}\\!\\left(\\sqrt{\\frac{25}{2N_0}}\\right)' }
    ],
    correct: 0,
    hint: 'E_b = 5²·T = 25T. Vì σ² = N₀ (gấp đôi chuẩn N₀/2), mẫu số trong căn phải là 2σ² = 2N₀!',
    feedback: {
      why: 'Pr(n > √Eb) = (1/2)erfc(√Eb / (√2·σ)) = (1/2)erfc(√(Eb / (2σ²))). Thay Eb = 25T và σ² = N₀ ra √(25T / (2N₀)).',
      trap: 'Nếu máy móc dùng √(Eb/N₀) mà không nhìn kỹ đề cho σ² = N₀ sẽ khoanh ngay bẫy B!',
      hook: 'Đề đổi σ² khác N₀/2 → AUTO thay N₀ trong công thức chuẩn bằng 2σ²!'
    }
  },
  {
    id: 'q7_3', chapter: 7, tier: 2, formulaId: 'ch7_antipodal_orth',
    prompt: 'So sánh tín hiệu nhị phân đối cực (BPSK) và nhị phân trực giao (BFSK) trên kênh AWGN chuẩn:',
    options: [
      { text: 'Đối cực tốt hơn trực giao 3 dB (cần công suất chỉ bằng 1/2 để đạt cùng BER)' },
      { text: 'Trực giao tốt hơn đối cực 3 dB vì 2 trục vuông góc không nhiễu nhau' },
      { text: 'Hai loại có BER hoàn toàn bằng nhau ở mọi mức Eb/N₀' },
      { text: 'Đối cực tốt hơn trực giao 6 dB (công suất bằng 1/4)' }
    ],
    correct: 0,
    hint: 'So sánh √(Eb/N₀) của đối cực và √(Eb/(2N₀)) của trực giao.',
    feedback: {
      why: 'Để cùng đối số trong erfc, trực giao cần Eb/N₀ gấp 2 lần đối cực ⇒ 10·log₁₀(2) ≈ 3 dB.',
      trap: 'Nhiều bạn tưởng "trực giao" nghe xịn hơn nên BER thấp hơn — thực tế đối cực có d_min lớn gấp √2 lần!',
      hook: 'Đối cực lợi hơn trực giao đúng 3 dB (2 lần công suất, đi xa gấp √2 lần).'
    }
  },
  {
    id: 'q7_4', chapter: 7, tier: 1, formulaId: 'ch7_mpam_ser',
    prompt: 'Chọn công thức SER chính xác của điều chế m-PAM với các mức s_k = (2k − 1 − m)α trong kênh AWGN chuẩn (σ² = N₀/2):',
    displayLatex: '\\Pr_s(e) = \\boxed{?}\\,\\operatorname{erfc}\\!\\left(\\frac{\\alpha}{\\sqrt{N_0}}\\right)',
    options: [
      { latex: '\\frac{m-1}{m}' },
      { latex: '\\frac{1}{2}' },
      { latex: '\\frac{m-1}{mk}' },
      { latex: '\\frac{m}{m-1}' }
    ],
    correct: 0,
    hint: '2 điểm biên chỉ lỗi 1 phía (1/2 erfc), (m-2) điểm giữa lỗi 2 phía (1 erfc) → tính trung bình cộng!',
    feedback: {
      why: 'Trung bình: (1/m)·[2·(1/2) + (m-2)·1] = (m-1)/m. Còn (m-1)/(mk) là hệ số của BER (sau khi chia thêm k).',
      trap: 'Dễ nhầm hệ số SER (m-1)/m với hệ số BER (m-1)/(mk)!',
      hook: 'SER: (m-1)/m · BER (Gray): chia thêm k thành (m-1)/(mk).'
    }
  },

  // ================= CHƯƠNG 8 =================
  {
    id: 'q8_1', chapter: 8, tier: 4, formulaId: 'ch8_asymptotic',
    prompt: '[Bẫy HUST] Trong 4-PSK (4 điểm trên vòng tròn, d_min = 2A), nếu ta tráo nhãn 2 điểm làm hỏng mã Gray khiến mỗi điểm có 1 hàng xóm d_H = 1 và 1 hàng xóm d_H = 2, thì BER tiệm cận sẽ:',
    options: [
      { text: 'Tăng gấp 1.5 lần (w_min tăng từ 2 lên 3), còn SER không đổi' },
      { text: 'Giữ nguyên không đổi vì d_min và A_min không đổi' },
      { text: 'Tăng gấp 2 lần và SER cũng tăng gấp 2 lần' },
      { text: 'Giảm đi một nửa' }
    ],
    correct: 0,
    hint: 'Công thức BER tiệm cận tỉ lệ với w_min / k; còn SER chỉ phụ thuộc A_min và d_min!',
    feedback: {
      why: 'Mã Gray có w_min = 1+1 = 2; khi hỏng Gray có w_min = 1+2 = 3 ⇒ BER tăng 3/2 = 1.5 lần, trong khi SER giữ nguyên.',
      trap: 'Tưởng đổi nhãn sẽ làm thay đổi cả SER, hoặc tưởng không ảnh hưởng đến BER!',
      hook: 'Đổi nhãn nhị phân KHÔNG đổi SER, chỉ đổi w_min → đổi BER!'
    }
  },
  {
    id: 'q8_2', chapter: 8, tier: 4, formulaId: 'ch8_wiener',
    prompt: '[Bẫy HUST] Tích phân của Mật độ phổ công suất G_s(f) từ −∞ đến +∞ cho ta đại lượng nào?',
    options: [
      { text: 'Công suất trung bình P_s của tín hiệu' },
      { text: 'Tổng năng lượng E_s của tín hiệu' },
      { text: 'Băng thông B của tín hiệu' },
      { text: 'Tỉ số SNR của tín hiệu' }
    ],
    correct: 0,
    hint: 'Tên của G_s(f) là Mật độ phổ CÔNG SUẤT [W/Hz] — nhân với df [Hz] ra đơn vị [W]!',
    feedback: {
      why: 'P_s = ∫ G_s(f)df [W]. Các tín hiệu dừng trên (-∞, ∞) có năng lượng vô hạn nên không thể dùng PSD để tính năng lượng.',
      trap: 'Câu trắc nghiệm 8.4 gài bẫy "dùng PSD tính năng lượng" → SAI!',
      hook: 'Đơn vị [W/Hz] × [Hz] = [W] (Công suất)!'
    }
  },
  {
    id: 'q8_3', chapter: 8, tier: 1, formulaId: 'ch8_lti_shift',
    prompt: 'Khi điều chế thông dải bằng cách nhân xung cơ sở với sóng mang p\'(t) = p(t)cos(2πf₀t), mật độ phổ công suất mới G_s\'(f) liên hệ với G_s(f) theo công thức:',
    displayLatex: 'G_{s\'}(f) = \\boxed{?}\\,\\big[G_s(f-f_0) + G_s(f+f_0)\\big]',
    options: [
      { latex: '\\frac{1}{4}' },
      { latex: '\\frac{1}{2}' },
      { latex: '1' },
      { latex: '2' }
    ],
    correct: 0,
    hint: 'Biến đổi Fourier (biên độ) nhân hệ số 1/2, còn PSD là bình phương biên độ nên nhân (1/2)²!',
    feedback: {
      why: 'S\'(f) = (1/2)[S(f-f₀)+S(f+f₀)] ⇒ G_s\'(f) tỉ lệ với |S\'(f)|² nên có hệ số (1/2)² = 1/4.',
      trap: 'Rất dễ nhầm hệ số 1/2 của phổ biên độ S(f) sang phổ công suất G_s(f)!',
      hook: 'Phổ biên độ: 1/2 · Phổ công suất PSD: bình phương lên thành 1/4!'
    }
  },
  {
    id: 'q8_4', chapter: 8, tier: 2, formulaId: 'ch8_friis',
    prompt: 'Theo phương trình truyền sóng không gian tự do Friis, cùng công suất phát và cùng BER, tín hiệu đối cực truyền được khoảng cách xa gấp mấy lần tín hiệu trực giao?',
    options: [
      { latex: '\\sqrt{2}\\text{ lần}' },
      { latex: '2\\text{ lần}' },
      { latex: '4\\text{ lần}' },
      { latex: '\\text{Bằng nhau}' }
    ],
    correct: 0,
    hint: 'P_R tỉ lệ nghịch với d². Công suất yêu cầu giảm 2 lần thì d² tăng 2 lần!',
    feedback: {
      why: 'P_R ∝ 1/d². Đối cực chỉ cần công suất thu bằng 1/2 trực giao ⇒ d_đối_cực² = 2·d_trực_giao² ⇒ d_đối_cực = √2·d_trực_giao.',
      trap: 'Quên lấy căn nên chọn nhầm gấp 2 lần!',
      hook: 'Lợi 3 dB (2 lần công suất) → đi xa gấp √2 lần (~1.41 lần).'
    }
  },

  // ================= CHƯƠNG 9 =================
  {
    id: 'q9_1', chapter: 9, tier: 4, formulaId: 'ch9_rrc',
    prompt: '[SIÊU BẪY HUST] Phát biểu nào sau đây SAI về bộ lọc Raised Cosine (RC) và Root Raised Cosine (RRC)?',
    options: [
      { text: 'Một bộ lọc RRC đứng độc lập thỏa mãn tiêu chuẩn Nyquist không ISI với mọi α ∈ [0, 1]' },
      { text: 'Bộ lọc RC thỏa mãn tiêu chuẩn Nyquist không ISI với mọi α ∈ [0, 1]' },
      { text: 'Ghép 1 bộ lọc RRC ở máy phát và 1 bộ lọc RRC ở máy thu tạo thành đáp ứng tổng RC không ISI' },
      { text: 'Đặt RRC ở cả máy phát và máy thu vừa triệt tiêu ISI vừa làm bộ lọc phối hợp tối đa hóa SNR' }
    ],
    correct: 0,
    hint: 'Phân biệt kỹ chữ RC (Raised Cosine) và RRC (Root Raised Cosine — chỉ là MỘT NỬA bộ lọc)!',
    feedback: {
      why: 'Chỉ bộ lọc RC mới thỏa tiêu chuẩn Nyquist không ISI. Một mình RRC không thỏa mãn — phải tích chập RRC(TX) ⊗ RRC(RX) = RC!',
      trap: 'Đề trắc nghiệm Chương 9 (Câu 9.13A) gài đúng chữ "(RRC)" vào phát biểu của RC để đánh lừa!',
      hook: '1 RRC = chưa đủ · RRC (Phát) + RRC (Thu) = RC (No-ISI + Max SNR)!'
    }
  },
  {
    id: 'q9_2', chapter: 9, tier: 4, formulaId: 'ch9_nyquist_isi',
    prompt: '[Bẫy HUST] Với tốc độ ký hiệu R = 1/T (băng gốc), tần số cắt lớn nhất f_max nào sau đây KHÔNG THỂ triệt tiêu được nhiễu liên ký hiệu (ISI)?',
    options: [
      { latex: 'f_{\\max} = \\frac{1}{3T}' },
      { latex: 'f_{\\max} = \\frac{1}{2T}' },
      { latex: 'f_{\\max} = \\frac{3}{4T}' },
      { latex: 'f_{\\max} = \\frac{1}{T}' }
    ],
    correct: 0,
    hint: 'Băng thông Nyquist tối thiểu băng gốc là B_min = 1/(2T). Nhỏ hơn ngưỡng này sẽ có lỗ hổng phổ!',
    feedback: {
      why: 'Tiêu chuẩn Nyquist yêu cầu f_max ≥ 1/(2T). Vì 1/(3T) < 1/(2T) nên tổng các bản sao phổ dịch bước 1/T luôn có khoảng trống bằng 0.',
      trap: 'Dễ nhầm ngưỡng tối thiểu thành 1/T rồi loại nhầm 1/(2T)!',
      hook: 'Băng gốc không ISI: tối thiểu f_max = 1/(2T) (một nửa tốc độ ký hiệu).'
    }
  },
  {
    id: 'q9_3', chapter: 9, tier: 1, formulaId: 'ch9_rrc',
    prompt: 'Trong biểu thức đáp ứng xung p(t) của bộ lọc Root Raised Cosine (RRC), hệ số nhân trước (αt/T) ở mẫu số [1 − (?·αt/T)²] là:',
    displayLatex: 'p(t) = \\frac{1}{\\sqrt{T}}\\cdot\\frac{\\sin\\!\\left(\\frac{\\pi t}{T}(1-\\alpha)\\right) + \\boxed{?}\\frac{\\alpha t}{T}\\cos\\!\\left(\\frac{\\pi t}{T}(1+\\alpha)\\right)}{\\frac{\\pi t}{T}\\left[1 - \\left(\\boxed{?}\\frac{\\alpha t}{T}\\right)^2\\right]}',
    options: [
      { text: '4' },
      { text: '2' },
      { text: 'π' },
      { text: '1' }
    ],
    correct: 0,
    hint: 'RC dùng hệ số 2αt/T, còn RRC dùng hệ số gấp đôi!',
    feedback: {
      why: 'Công thức chuẩn của RRC có cụm 4αt/T ở cả tử số (trước cos) và mẫu số (trong bình phương).',
      trap: 'Câu 9.3 trong bài giảng gài đáp án nhiễu dùng 2αt/T (của RC) thay vì 4αt/T!',
      hook: 'RC → 2αt/T · RRC → 4αt/T.'
    }
  },
  {
    id: 'q9_4', chapter: 9, tier: 3, formulaId: 'ch9_rc',
    prompt: 'Hệ thống truyền thông băng gốc có tốc độ ký hiệu R = 2 Mbaud dùng bộ lọc Raised Cosine với hệ số cuốn α = 0.25. Băng thông chiếm dụng B bằng:',
    options: [
      { text: '1.25 MHz' },
      { text: '2.50 MHz' },
      { text: '1.00 MHz' },
      { text: '0.50 MHz' }
    ],
    correct: 0,
    hint: 'Băng thông băng gốc RC: B = (1 + α)·R / 2 — đừng quên chia 2!',
    feedback: {
      why: 'B = ((1 + 0.25) / 2) × 2 MHz = 1.25 MHz.',
      trap: 'Quên chia 2 sẽ khoanh nhầm 2.50 MHz (đó là băng thông thông dải)!',
      hook: 'Băng gốc chia 2: B = (1+α)R/2 · Thông dải bỏ chia 2: B = (1+α)R.'
    }
  },

  // ================= CHƯƠNG 10 =================
  {
    id: 'q10_1', chapter: 10, tier: 4, formulaId: 'ch10_mpam_bw',
    prompt: '[Bẫy HUST] Hiệu quả sử dụng phổ η của điều chế 4-PAM (băng gốc) sử dụng bộ lọc RRC hệ số cuốn α là:',
    options: [
      { latex: '\\frac{4}{1+\\alpha}\\;[\\text{bps/Hz}]' },
      { latex: '\\frac{2}{1+\\alpha}\\;[\\text{bps/Hz}]' },
      { latex: '\\frac{8}{1+\\alpha}\\;[\\text{bps/Hz}]' },
      { latex: '\\frac{1}{1+\\alpha}\\;[\\text{bps/Hz}]' }
    ],
    correct: 0,
    hint: '4-PAM có k = log₂(4) = 2, và là điều chế BĂNG GỐC nên η = 2k / (1 + α)!',
    feedback: {
      why: 'Với m-PAM: η = 2k/(1+α). Thay k = 2 vào được η = 4/(1+α) bps/Hz.',
      trap: 'Rất dễ nhầm với 4-PSK (thông dải) là 2/(1+α)!',
      hook: 'PAM băng gốc nhân ĐÔI k (2k/(1+α)) · PSK/ASK thông dải giữ nguyên k (k/(1+α)).'
    }
  },
  {
    id: 'q10_2', chapter: 10, tier: 4, formulaId: 'ch10_6lines',
    prompt: '[Bẫy HUST] Trên Biểu đồ mắt (Eye Diagram), đại lượng nào phản ánh trực tiếp SNR / khả năng chống nhiễu (Noise margin), và đại lượng nào phản ánh sai số định thời (Timing jitter)?',
    options: [
      { text: 'Độ mở đứng ↔ SNR (chống nhiễu) | Độ mở ngang ↔ Timing jitter (sai số định thời)' },
      { text: 'Độ mở ngang ↔ SNR (chống nhiễu) | Độ mở đứng ↔ Timing jitter (sai số định thời)' },
      { text: 'Cả hai đều chỉ phản ánh băng thông bộ lọc' },
      { text: 'Độ mở đứng phản ánh số bit/ký hiệu k' }
    ],
    correct: 0,
    hint: 'Trục tung (đứng) là BIÊN ĐỘ (bị nhiễu đẩy lên xuống), trục hoành (ngang) là THỜI GIAN (bị lệch nhịp trái phải)!',
    feedback: {
      why: 'Trục đứng là biên độ → khoảng trống đứng chính là khoảng an toàn chống nhiễu. Trục ngang là thời gian → khoảng trống ngang là dung sai lệch thời điểm lấy mẫu.',
      trap: 'Rất hay bị đảo ngược Đứng ↔ Ngang khi làm nhanh trắc nghiệm!',
      hook: 'Đứng = Biên độ (Nhiễu/SNR) · Ngang = Thời gian (Jitter/Đồng bộ).'
    }
  },
  {
    id: 'q10_3', chapter: 10, tier: 1, formulaId: 'ch10_mpam_ber',
    prompt: 'Điền hệ số trong căn của công thức BER xấp xỉ cho m-PAM (gán nhãn Gray):',
    displayLatex: '\\Pr_b(e) \\approx \\frac{m-1}{mk}\\operatorname{erfc}\\!\\left(\\sqrt{\\frac{\\boxed{?}}{m^2-1}\\frac{E_b}{N_0}}\\right)',
    options: [
      { latex: '3k' },
      { latex: '2k' },
      { latex: 'k' },
      { latex: '6k' }
    ],
    correct: 0,
    hint: 'Thử thay m = 2, k = 1 vào để phân số bằng đúng 1 (khớp công thức 2-PAM)!',
    feedback: {
      why: 'Do E_s = ((m²-1)/3)α² = kE_b ⇒ α² = 3kE_b/(m²-1). Thay m=2, k=1: 3(1)/(4-1) = 1 (khớp hoàn hảo!).',
      trap: 'Dễ nhầm với 2k trong hiệu suất phổ m-PAM.',
      hook: 'Mẹo thử m=2, k=1: mẫu số là 2²-1 = 3 nên tử số BẮT BUỘC là 3k!'
    }
  },
  {
    id: 'q10_4', chapter: 10, tier: 2, formulaId: 'ch10_6lines',
    prompt: 'Trong 6 mã đường truyền 2-PAM, mã nào có phổ triệt tiêu hoàn toàn tại f = 0 (không thành phần DC) VÀ có cực đại phổ tại f ≈ 0.74/T?',
    options: [
      { text: 'Mã Manchester' },
      { text: 'Unipolar NRZ' },
      { text: 'Unipolar RZ' },
      { text: 'Bipolar NRZ' }
    ],
    correct: 0,
    hint: 'Mã này đảo mức điện áp ngay giữa mỗi chu kỳ bit: p(t) = [P_{T/2}(t) - P_{T/2}(t-T/2)]/√T.',
    feedback: {
      why: 'Mã Manchester có PSD G_s(f) = A²T·sin⁴(πfT/2)/(πfT/2)² nên bằng 0 tại f=0 và đạt đỉnh tại f ≈ 0.74/T.',
      trap: 'Bipolar NRZ cũng không có xung Dirac DC nhưng PSD đạt đỉnh ngay tại f = 0 (dạng sinc²(fT)).',
      hook: 'Manchester = Đảo pha giữa bit → G_s(0) = 0, đỉnh tại 0.74/T!'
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
    hint: 'Điều chế tuyến tính có dạng s(t) = Σ a[n]·p(t-nT) (hoặc cầu phương I/Q) — tần số sóng mang cố định!',
    feedback: {
      why: 'PAM, ASK, PSK và QAM đều là điều chế tuyến tính; FSK thay đổi tần số sóng mang bên trong hàm cos nên là điều chế PHI TUYẾN.',
      trap: 'Nhiều bạn tưởng PSK thay đổi pha bên trong cos cũng là phi tuyến, nhưng PSK phân tách tuyến tính được thành α·cos + β·sin!',
      hook: 'Tuyến tính = {PAM, ASK, PSK, QAM} · Phi tuyến = {FSK}.'
    }
  },

  // ================= CHƯƠNG 11 =================
  {
    id: 'q11_1', chapter: 11, tier: 4, formulaId: 'ch11_4psk_err',
    prompt: '[Bẫy HUST] Khi Eb/N₀ → ∞, xác suất lỗi KÝ HIỆU (SER) của điều chế 4-PSK (QPSK) xấp xỉ bằng:',
    options: [
      { latex: '\\operatorname{erfc}\\!\\left(\\sqrt{\\frac{E_b}{N_0}}\\right)' },
      { latex: '\\frac{1}{2}\\operatorname{erfc}\\!\\left(\\sqrt{\\frac{E_b}{N_0}}\\right)' },
      { latex: '2\\operatorname{erfc}\\!\\left(\\sqrt{\\frac{E_b}{N_0}}\\right)' },
      { latex: '\\frac{1}{4}\\operatorname{erfc}\\!\\left(\\sqrt{\\frac{E_b}{N_0}}\\right)' }
    ],
    correct: 0,
    hint: 'Đọc kỹ đề hỏi SER hay BER! Với 4-PSK, SER ≈ 2·BER ở SNR cao!',
    feedback: {
      why: 'SER = erfc(√(Eb/N₀)) - (1/4)erfc²(√(Eb/N₀)). Khi Eb/N₀ → ∞, số hạng bình phương rất nhỏ nên SER ≈ erfc(√(Eb/N₀)) (không có 1/2!).',
      trap: 'Câu 11.8 trong bài giảng cực nhiều sinh viên chọn nhầm (1/2)erfc (là BER của 4-PSK)!',
      hook: '4-PSK: BER có 1/2 (bằng BPSK) · SER tiệm cận BỎ 1/2!'
    }
  },
  {
    id: 'q11_2', chapter: 11, tier: 2, formulaId: 'ch11_4psk_err',
    prompt: 'Vì sao điều chế 4-PSK (gán nhãn Gray) có BER bằng ĐÚNG BER của 2-PSK ở cùng Eb/N₀, nhưng hiệu suất phổ lại gấp đôi?',
    options: [
      { text: 'Vì 4-PSK là tích Đề-các của hai kênh 2-PSK độc lập trên hai trục trực giao I (cos) và Q (sin)' },
      { text: 'Vì 4-PSK dùng công suất phát lớn gấp đôi 2-PSK cho mỗi bit' },
      { text: 'Vì 4-PSK là điều chế băng gốc nên có hệ số 2 ở hiệu suất phổ' },
      { text: 'Vì khoảng cách d_min của 4-PSK lớn gấp đôi 2-PSK' }
    ],
    correct: 0,
    hint: 'cos(2πf₀t) và sin(2πf₀t) trực giao nên hai luồng bit đi song song không hề ảnh hưởng nhau!',
    feedback: {
      why: 'Chia chuỗi bit vào 2 nhánh I và Q độc lập, mỗi nhánh chạy BPSK với cùng năng lượng bit Eb ⇒ BER không đổi mà chở được 2 bit trên cùng băng thông!',
      trap: 'Chú ý: chỉ 4-PSK (QPSK) mới giữ được BER bằng 2-PSK; từ 8-PSK trở lên BER tăng mạnh!',
      hook: '4-PSK = 2 làn đường BPSK vuông góc nhau → tốc độ x2, lỗi không đổi!'
    }
  },
  {
    id: 'q11_3', chapter: 11, tier: 4, formulaId: 'ch11_mpsk_dmin',
    prompt: '[Bẫy HUST] Cho chùm 2-PSK với s₁,₂(t) = ±10·P_T(t)cos(2πf₀t) đi qua kênh AWGN có nhiễu chiếu n ~ N(0, 2N₀) (CHÚ Ý: σ² = 2N₀!). Xác suất lỗi ký hiệu P_s(e) bằng:',
    options: [
      { latex: '\\frac{1}{2}\\operatorname{erfc}\\!\\left(\\sqrt{\\frac{50T}{4N_0}}\\right)' },
      { latex: '\\frac{1}{2}\\operatorname{erfc}\\!\\left(\\sqrt{\\frac{50T}{2N_0}}\\right)' },
      { latex: '\\frac{1}{2}\\operatorname{erfc}\\!\\left(\\sqrt{\\frac{100T}{4N_0}}\\right)' },
      { latex: '\\frac{1}{2}\\operatorname{erfc}\\!\\left(\\sqrt{\\frac{50T}{N_0}}\\right)' }
    ],
    correct: 0,
    hint: 'Bẫy kép! (1) Năng lượng sóng cos là A²T/2 = 50T; (2) Phương sai σ² = 2N₀ nên mẫu số trong căn là 2σ² = 4N₀!',
    feedback: {
      why: 'E_s = (10²·T)/2 = 50T. Với σ² = 2N₀ ⇒ P_s(e) = (1/2)erfc(√(E_s / (2σ²))) = (1/2)erfc(√(50T / (4N₀))).',
      trap: 'Câu 11.12D trong bài giảng gài bẫy 50T/(2N₀) — trúng bẫy kép cực hiểm!',
      hook: 'Bẫy kép HUST: Nhớ chia 2 cho năng lượng cos (50T) VÀ thay N₀ → 2σ² (4N₀)!'
    }
  },
  {
    id: 'q11_4', chapter: 11, tier: 1, formulaId: 'ch11_mpsk_ber',
    prompt: 'Điền công thức BER xấp xỉ của điều chế m-PSK (m ≥ 4, gán nhãn Gray, SNR cao):',
    displayLatex: '\\Pr_b(e) \\approx \\frac{1}{k}\\operatorname{erfc}\\!\\left(\\sqrt{\\frac{k E_b}{N_0}\\cdot\\boxed{?}}\\right)',
    options: [
      { latex: '\\sin^2\\!\\left(\\frac{\\pi}{m}\\right)' },
      { latex: '\\sin\\!\\left(\\frac{\\pi}{m}\\right)' },
      { latex: '\\cos^2\\!\\left(\\frac{\\pi}{m}\\right)' },
      { latex: '\\sin^2\\!\\left(\\frac{2\\pi}{m}\\right)' }
    ],
    correct: 0,
    hint: 'd_min = 2√(kEb)·sin(π/m), thay d_min²/(4N₀) vào trong căn sẽ xuất hiện bình phương sin!',
    feedback: {
      why: 'd_min²/(4N₀) = [4kEb·sin²(π/m)]/(4N₀) = (kEb/N₀)·sin²(π/m). Thử m=4, k=2: 2·sin²(π/4) = 1 → khớp 4-PSK!',
      trap: 'Quên bình phương hàm sin hoặc viết nhầm 2π/m thay vì π/m!',
      hook: 'Mẹo thử m=4, k=2: 2·sin²(π/4) = 2·(1/2) = 1 → ra đúng 4-PSK!'
    }
  },
  {
    id: 'q11_5', chapter: 11, tier: 1, formulaId: 'ch11_iq',
    prompt: 'Trong điều chế cầu phương s(t) = i(t)cos(2πf₀t) + q(t)sin(2πf₀t), biểu thức đường bao phức s̃(t) sao cho s(t) = Re{s̃(t)e^(j2πf₀t)} là:',
    displayLatex: '\\tilde{s}(t) = \\boxed{?}',
    options: [
      { latex: 'i(t) - j\\,q(t)' },
      { latex: 'i(t) + j\\,q(t)' },
      { latex: 'q(t) - j\\,i(t)' },
      { latex: 'i(t)\\cdot q(t)' }
    ],
    correct: 0,
    hint: 'Khai triển phần thực của (i - jq)(cos + j·sin): vì (-j)(j) = +1 nên ra đúng i·cos + q·sin!',
    feedback: {
      why: 'Re{(i - jq)(cos + j·sin)} = i·cos - j²·q·sin = i·cos + q·sin (vì j² = -1).',
      trap: 'Nếu viết i + jq sẽ ra i·cos - q·sin (bị ngược dấu nhánh Q)!',
      hook: 'Dấu cộng ở s(t) = i·cos + q·sin ⇒ Dấu TRỪ ở đường bao phức i - jq!'
    }
  },

  // ================= CHƯƠNG 12 =================
  {
    id: 'q12_1', chapter: 12, tier: 1, formulaId: 'ch12_montecarlo',
    prompt: 'Trong mô phỏng MATLAB Monte-Carlo cho kênh AWGN chuẩn (PSD hai phía N₀/2), dòng lệnh sinh mẫu nhiễu n có phương sai N₀/2 là:',
    options: [
      { text: 'noise = sqrt(N0 / 2) * randn(1, L)' },
      { text: 'noise = (N0 / 2) * randn(1, L)' },
      { text: 'noise = sqrt(N0) * randn(1, L)' },
      { text: 'noise = (N0 / 2) * rand(1, L)' }
    ],
    correct: 0,
    hint: 'Hàm randn sinh phân phối chuẩn N(0, 1); muốn phương sai σ² phải nhân với ĐỘ LỆCH CHUẨN σ!',
    feedback: {
      why: 'Var(c·X) = c²·Var(X). Để phương sai bằng N₀/2 thì c = √(N₀/2), và dùng randn (Gaussian) chứ không phải rand (phân phối đều).',
      trap: 'Quên căn bậc hai sqrt() hoặc dùng nhầm rand() thay vì randn()!',
      hook: 'Gaussian = randn · Muốn phương sai N₀/2 thì nhân √(N₀/2)!'
    }
  },
  {
    id: 'q12_2', chapter: 12, tier: 3, formulaId: 'ch12_montecarlo',
    prompt: 'Khi mô phỏng 4-PSK với năng lượng bit E_b = 1 và mức (Eb/N₀)_dB = 10 dB, giá trị N₀ cần dùng để sinh nhiễu AWGN là:',
    options: [
      { text: 'N₀ = 0.1' },
      { text: 'N₀ = 10' },
      { text: 'N₀ = 0.01' },
      { text: 'N₀ = 1' }
    ],
    correct: 0,
    hint: 'Đổi 10 dB sang tuyến tính γ = 10^(10/10) = 10, rồi tính N₀ = E_b / γ.',
    feedback: {
      why: 'γ = 10^(10/10) = 10 ⇒ N₀ = E_b / γ = 1 / 10 = 0.1.',
      trap: 'Nhân nhầm E_b với γ thay vì chia!',
      hook: 'SNR càng cao (dB lớn) thì nhiễu N₀ càng NHỎ: N₀ = E_b / 10^(dB/10).'
    }
  }
];

// ================= BỘ SINH BÀI THẾ SỐ ĐỘNG (DYNAMIC MATH GENERATOR) =================
window.generateDynamicQuestions = function(count = 10) {
  const pick = arr => arr[Math.floor(Math.random() * arr.length)];
  const generators = [
    // 1. Shannon có đổi dB
    () => {
      const B = pick([5, 10, 20, 25, 40]); // MHz
      const snrDb = pick([10, 20, 30]);
      const snrLin = Math.pow(10, snrDb / 10);
      const ans = (B * Math.log2(1 + snrLin)).toFixed(2);
      const trapNoDb = (B * Math.log2(1 + snrDb)).toFixed(2);
      const trapLog10 = (B * Math.log10(1 + snrLin)).toFixed(2);
      const trapHalf = (B * Math.log2(1 + snrLin) / 2).toFixed(2);
      return {
        id: 'dyn_shannon_' + Math.random().toString(36).slice(2, 7),
        chapter: 1, tier: 3, formulaId: 'ch1_shannon', dynamic: true,
        prompt: `[Thế số động] Kênh truyền có băng thông B = ${B} MHz và SNR = ${snrDb} dB. Dung lượng kênh Shannon R xấp xỉ bằng:`,
        options: [
          { text: `${ans} Mbps` },
          { text: `${trapNoDb} Mbps` },
          { text: `${trapLog10} Mbps` },
          { text: `${trapHalf} Mbps` }
        ],
        correct: 0,
        hint: `Đổi ${snrDb} dB → 10^(${snrDb}/10) = ${snrLin}, rồi tính ${B} · log₂(1 + ${snrLin}).`,
        feedback: {
          why: `SNR tuyến tính = ${snrLin} ⇒ R = ${B} · log₂(${snrLin + 1}) ≈ ${ans} Mbps.`,
          trap: `Đáp án ${trapNoDb} Mbps là bẫy cho ai quên đổi dB; ${trapLog10} Mbps là bẫy dùng nhầm log₁₀!`,
          hook: '10 dB = 10 · 20 dB = 100 · 30 dB = 1000 → R = B·log₂(1 + SNR).'
        }
      };
    },
    // 2. Lấy mẫu Nyquist có hạ bậc cos^2
    () => {
      const f1 = pick([3, 5, 6, 7]);
      const f2 = f1 + pick([1, 2, 3]); // cos^2(2π·f_half·t) -> f_max = 2*f_half
      const fHalf = Math.ceil((f2 + 1) / 2);
      const fMax = Math.max(f2, 2 * fHalf);
      const fsMin = 2 * fMax;
      return {
        id: 'dyn_nyq_' + Math.random().toString(36).slice(2, 7),
        chapter: 2, tier: 4, formulaId: 'ch1_nyquist', dynamic: true,
        prompt: `[Thế số động] Tìm tần số lấy mẫu Nyquist tối thiểu cho tín hiệu x(t) = cos(${2 * f1}πt) + cos(${2 * f2}πt) + cos²(${2 * fHalf}πt):`,
        options: [
          { text: `${fsMin} Hz` },
          { text: `${2 * f2} Hz` },
          { text: `${fMax} Hz` },
          { text: `${fsMin * 2} Hz` }
        ],
        correct: 0,
        hint: `Hạ bậc cos²(${2 * fHalf}πt) = (1 + cos(${4 * fHalf}πt))/2 để tìm f_max thực sự!`,
        feedback: {
          why: `Các tần số thành phần là ${f1} Hz, ${f2} Hz và ${2 * fHalf} Hz (từ cos²) ⇒ f_max = ${fMax} Hz ⇒ f_s ≥ ${fsMin} Hz.`,
          trap: `Nếu quên hạ bậc cos², bạn sẽ lấy nhầm f_max = ${f2} Hz → chọn sai ${2 * f2} Hz!`,
          hook: 'Gặp cos²(2πft) hoặc sin²(2πft) → tần số thực là 2f!'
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
          prompt: `[Thế số động] Công suất trung bình của tín hiệu x(t) = ${A}cos(100πt + π/3) bằng:`,
          options: [
            { text: `${(A * A) / 2} W` },
            { text: `${A * A} W` },
            { text: `${(A * A) / 4} W` },
            { text: `${A} W` }
          ],
          correct: 0,
          hint: 'Dùng công thức P = A² / 2 cho hàm cos thực.',
          feedback: {
            why: `Với A = ${A}, P = A²/2 = ${A * A}/2 = ${(A * A) / 2} W (không phụ thuộc tần số và pha).`,
            trap: `Chọn ${A * A} W là nhầm sang hàm phức e^(jωt)!`,
            hook: 'Hàm cos thực → A² / 2.'
          }
        };
      } else if (type === 'complex') {
        return {
          id: 'dyn_ep_' + Math.random().toString(36).slice(2, 7),
          chapter: 2, tier: 4, formulaId: 'ch2_quick_ep', dynamic: true,
          prompt: `[Thế số động] Công suất trung bình của tín hiệu phức x(t) = ${A}e^(j(50πt + π/4)) bằng:`,
          options: [
            { text: `${A * A} W` },
            { text: `${(A * A) / 2} W` },
            { text: `${A} W` },
            { text: `0 W` }
          ],
          correct: 0,
          hint: 'Nhớ |e^(jθ)| = 1 luôn không đổi!',
          feedback: {
            why: `|x(t)|² = ${A}² = ${A * A} là hằng số ⇒ P = ${A * A} W (KHÔNG chia 2!).`,
            trap: `Rất nhiều bạn quen tay chia 2 thành ${(A * A) / 2} W!`,
            hook: 'Hàm mũ phức Ae^(jωt) → P = A².'
          }
        };
      }
      return {
        id: 'dyn_ep_' + Math.random().toString(36).slice(2, 7),
        chapter: 2, tier: 3, formulaId: 'ch2_quick_ep', dynamic: true,
        prompt: `[Thế số động] Năng lượng của tín hiệu x(t) = ${A}e^(-${a}t)u(t) bằng:`,
        options: [
          { text: `${(A * A) / (2 * a)} J` },
          { text: `${(A * A) / a} J` },
          { text: `${A / (2 * a)} J` },
          { text: `∞` }
        ],
        correct: 0,
        hint: 'Dùng công thức tính nhanh E = A² / (2a).',
        feedback: {
          why: `E = ∫₀^∞ ${A}²·e^(-${2 * a}t)dt = ${A * A} / (2·${a}) = ${(A * A) / (2 * a)} J.`,
          trap: `Quên số 2 ở mẫu số (do bình phương e^(-at) thành e^(-2at)) sẽ ra ${(A * A) / a}!`,
          hook: 'Mũ giảm Ae^(-at)u(t) → E = A² / (2a).'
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
      const modName = isPam ? `${m}-PAM (băng gốc)` : `${m}-PSK (thông dải)`;
      return {
        id: 'dyn_eta_' + Math.random().toString(36).slice(2, 7),
        chapter: isPam ? 10 : 11, tier: 4, formulaId: isPam ? 'ch10_mpam_bw' : 'ch11_mpsk_dmin', dynamic: true,
        prompt: `[Thế số động] Tính hiệu suất sử dụng phổ η của điều chế ${modName} sử dụng bộ lọc RRC có hệ số cuốn α = ${alpha}:`,
        options: [
          { text: `${fmt(eta)} bps/Hz` },
          { text: `${fmt(wrongOther)} bps/Hz` },
          { text: `${fmt(m / (1 + alpha))} bps/Hz` },
          { text: `${fmt(eta * (1 + alpha))} bps/Hz` }
        ],
        correct: 0,
        hint: `k = log₂(${m}) = ${k}. Chú ý ${isPam ? 'PAM băng gốc CÓ nhân 2' : 'PSK thông dải KHÔNG nhân 2'}!`,
        feedback: {
          why: `k = ${k}, α = ${alpha} ⇒ η = ${isPam ? '2k' : 'k'}/(1+α) = ${fmt(eta)} bps/Hz.`,
          trap: `Đáp án ${fmt(wrongOther)} bps/Hz là bẫy nhầm giữa PAM băng gốc và PSK thông dải!`,
          hook: 'PAM băng gốc: 2k/(1+α) · PSK/ASK thông dải: k/(1+α).'
        }
      };
    },
    // 5. Bẫy phương sai nhiễu σ² biến đổi
    () => {
      const mult = pick([1, 2, 3]); // σ² = mult * N0 (thay vì N0/2)
      const A = pick([3, 4, 5, 6]);
      const eb = A * A;
      const denom = 2 * mult;
      return {
        id: 'dyn_sigma_' + Math.random().toString(36).slice(2, 7),
        chapter: 7, tier: 4, formulaId: 'ch7_erfc', dynamic: true,
        prompt: `[Thế số động · Bẫy HUST] Chùm 2-PAM ±${A}·P_T(t) qua kênh AWGN có nhiễu chiếu n ~ N(0, ${mult === 1 ? '' : mult}N₀). BER bằng:`,
        options: [
          { latex: `\\frac{1}{2}\\operatorname{erfc}\\!\\left(\\sqrt{\\frac{${eb}T}{${denom}N_0}}\\right)` },
          { latex: `\\frac{1}{2}\\operatorname{erfc}\\!\\left(\\sqrt{\\frac{${eb}T}{${mult === 1 ? '' : mult}N_0}}\\right)` },
          { latex: `\\frac{1}{2}\\operatorname{erfc}\\!\\left(\\sqrt{\\frac{${A}T}{${denom}N_0}}\\right)` },
          { latex: `\\operatorname{erfc}\\!\\left(\\sqrt{\\frac{${eb}T}{${denom}N_0}}\\right)` }
        ],
        correct: 0,
        hint: `E_b = ${A}²T = ${eb}T. Vì σ² = ${mult}N₀, mẫu số trong căn phải là 2σ² = ${denom}N₀!`,
        feedback: {
          why: `BER = (1/2)erfc(√(E_b / (2σ²))) = (1/2)erfc(√(${eb}T / (${denom}N₀))).`,
          trap: `Quên nhân 2 vào σ² sẽ khoanh nhầm mẫu số ${mult}N₀!`,
          hook: 'Luôn dùng công thức gốc √(E_b / (2σ²)) khi đề đổi phương sai nhiễu!'
        }
      };
    },
    // 6. Tốc độ ký hiệu & Chu kỳ ký hiệu
    () => {
      const k = pick([2, 3, 4]);
      const m = Math.pow(2, k);
      const rb = pick([12, 24, 36, 48]); // Mbps
      const rs = rb / k;
      return {
        id: 'dyn_rate_' + Math.random().toString(36).slice(2, 7),
        chapter: 3, tier: 3, formulaId: 'ch3_rates', dynamic: true,
        prompt: `[Thế số động] Hệ thống ${m}-PSK truyền với tốc độ bit R_b = ${rb} Mbps. Tốc độ ký hiệu R_s bằng:`,
        options: [
          { text: `${rs} Mbaud` },
          { text: `${rb * k} Mbaud` },
          { text: `${(rb / m).toFixed(2)} Mbaud` },
          { text: `${rb} Mbaud` }
        ],
        correct: 0,
        hint: `k = log₂(${m}) = ${k} bit/ký hiệu ⇒ R_s = R_b / k.`,
        feedback: {
          why: `Mỗi ký hiệu chở k = ${k} bit nên R_s = ${rb} / ${k} = ${rs} Mbaud.`,
          trap: `Coi chừng nhân nhầm thành ${rb * k} hoặc chia cho m = ${m}!`,
          hook: 'Tốc độ ký hiệu luôn nhỏ hơn hoặc bằng tốc độ bit: R_s = R_b / log₂(m).'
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
