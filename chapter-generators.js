// IT4593 LAB — Bộ sinh Quiz Xuôi/Ngược 100% công thức + 30+ mẫu Thế số đổi số liệu cho đủ 12 chương
// Mỗi lần gọi lại (Làm lại lượt này) sẽ sinh số liệu mới nhưng giữ nguyên công thức!

(() => {
  const pick = arr => arr[Math.floor(Math.random() * arr.length)];
  const shuffle = a => {
    const arr = [...a];
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  };
  const uid = prefix => prefix + '_' + Math.random().toString(36).slice(2, 8);
  const fmt = v => Number.isInteger(v) ? String(v) : Number(v.toFixed(2)).toString();

  // ================= 1. QUIZ XUÔI & NGƯỢC CHO 100% CÔNG THỨC =================
  window.generateBidirectionalFormulaQuizzes = function(chapterFilter = 'all', formulaIdFilter = null) {
    const FORMULAS = window.IT4593_FORMULAS || [];
    const targetFormulas = FORMULAS.filter(f => {
      if (formulaIdFilter) return f.id === formulaIdFilter;
      if (chapterFilter !== 'all' && String(f.chapter) !== String(chapterFilter)) return false;
      return true;
    });

    const pickDistractors = (f, count = 3) => {
      // Ưu tiên công thức cùng chương hoặc cùng tag để tạo nhiễu chất lượng cao
      const sameCh = FORMULAS.filter(x => x.id !== f.id && x.chapter === f.chapter);
      const sameTag = FORMULAS.filter(x => x.id !== f.id && x.chapter !== f.chapter && (x.tags || []).some(t => (f.tags || []).includes(t)));
      const others = FORMULAS.filter(x => x.id !== f.id && x.chapter !== f.chapter && !sameTag.includes(x));
      const pool = [...shuffle(sameCh), ...shuffle(sameTag), ...shuffle(others)];
      return pool.slice(0, count);
    };

    const out = [];
    for (const f of targetFormulas) {
      const dists = pickDistractors(f, 3);

      // (A) NHỚ XUÔI: Tên công thức -> Chọn đúng biểu thức KaTeX
      out.push({
        id: 'fwd_' + f.id,
        chapter: f.chapter,
        tier: 1,
        direction: 'forward',
        formulaId: f.id,
        prompt: `[Nhớ xuôi · Ch.${f.chapter}] Chọn công thức đúng cho: ${f.title}`,
        options: [
          { latex: f.latex },
          ...dists.map(d => ({ latex: d.latex }))
        ],
        correct: 0,
        hint: `Mẹo nhận diện: ${f.hook}`,
        feedback: {
          why: `${f.intuition} (${f.vars})`,
          trap: f.trap || 'Chú ý phân biệt với các công thức gần giống trong cùng chương.',
          hook: f.hook
        }
      });

      // (B) NHỚ NGƯỢC: Nhìn biểu thức KaTeX -> Nhận diện tên công thức
      out.push({
        id: 'rev_' + f.id,
        chapter: f.chapter,
        tier: 1,
        direction: 'reverse',
        formulaId: f.id,
        prompt: `[Nhớ ngược · Ch.${f.chapter}] Biểu thức dưới đây là công thức nào?`,
        displayLatex: f.latex,
        options: [
          { text: f.title },
          ...dists.map(d => ({ text: d.title }))
        ],
        correct: 0,
        hint: `Gợi ý biến số: ${f.vars}`,
        feedback: {
          why: `Đây là **${f.title}**. ${f.intuition}`,
          trap: f.trap || 'Nhìn kỹ các biến số đặc trưng để không nhầm sang công thức khác.',
          hook: f.hook
        }
      });
    }
    return out;
  };

  // ================= 2. 30+ MẪU THẾ SỐ ĐỘNG PHỦ ĐỦ 12 CHƯƠNG =================
  // Mỗi chương có 2–4 mẫu cố định công thức, chỉ thay đổi số liệu mỗi lượt!
  const CHAPTER_GENERATORS = {
    1: [
      // Ch1-A: Băng thông B = f_max - f_min
      () => {
        const fMin = pick([200, 300, 500, 800, 1200]);
        const bw = pick([1500, 2400, 3100, 3400, 4000]);
        const fMax = fMin + bw;
        return {
          id: uid('p_ch1_bw'), chapter: 1, tier: 3, formulaId: 'ch1_bw', dynamic: true,
          prompt: `[Đổi số · Ch.1] Kênh truyền hoạt động từ $f_{\\min} = ${fMin}\\text{ Hz}$ đến $f_{\\max} = ${fMax}\\text{ Hz}$. Băng thông $B$ bằng:`,
          options: [
            { text: `$${bw}\\text{ Hz}$` },
            { text: `$${fMax + fMin}\\text{ Hz}$` },
            { text: `$${fMax}\\text{ Hz}$` },
            { text: `$${bw / 2}\\text{ Hz}$` }
          ],
          correct: 0,
          hint: 'Áp dụng $B = f_{\\max} - f_{\\min}$.',
          feedback: {
            why: `$$B = f_{\\max} - f_{\\min} = ${fMax} - ${fMin} = ${bw}\\text{ Hz}$$`,
            trap: 'Đừng cộng hai tần số hay lấy nhầm $f_{\\max}$!',
            hook: 'Băng thông $=$ Tần cao trừ Tần thấp.'
          }
        };
      },
      // Ch1-B: Dung lượng Shannon (đổi dB)
      () => {
        const B = pick([4, 5, 10, 20, 25, 40]);
        const snrDb = pick([10, 20, 30]);
        const snrLin = Math.pow(10, snrDb / 10);
        const ans = (B * Math.log2(1 + snrLin)).toFixed(2);
        const trapNoDb = (B * Math.log2(1 + snrDb)).toFixed(2);
        const trapLog10 = (B * Math.log10(1 + snrLin)).toFixed(2);
        const trapDouble = (2 * B * Math.log2(1 + snrLin)).toFixed(2);
        return {
          id: uid('p_ch1_shannon'), chapter: 1, tier: 3, formulaId: 'ch1_shannon', dynamic: true,
          prompt: `[Đổi số · Ch.1] Kênh truyền có băng thông $B = ${B}\\text{ MHz}$ và $\\mathrm{SNR} = ${snrDb}\\text{ dB}$. Dung lượng kênh Shannon $R$ xấp xỉ:`,
          options: [
            { text: `$${ans}\\text{ Mbps}$` },
            { text: `$${trapNoDb}\\text{ Mbps}$` },
            { text: `$${trapLog10}\\text{ Mbps}$` },
            { text: `$${trapDouble}\\text{ Mbps}$` }
          ],
          correct: 0,
          hint: `Đổi $${snrDb}\\text{ dB} \\to 10^{${snrDb}/10} = ${snrLin}$ rồi tính $B\\log_2(1 + \\mathrm{SNR})$.`,
          feedback: {
            why: `$$\\mathrm{SNR} = 10^{${snrDb}/10} = ${snrLin} \\implies R = ${B}\\log_2(${snrLin + 1}) \\approx ${ans}\\text{ Mbps}$$`,
            trap: `Chọn $${trapNoDb}\\text{ Mbps}$ là quên đổi $\\text{dB}$; chọn $${trapLog10}\\text{ Mbps}$ là dùng nhầm $\\log_{10}$!`,
            hook: 'Luôn đổi $\\text{dB} \\to 10^{\\text{dB}/10}$ trước khi thế vào $B\\log_2(1+\\mathrm{SNR})$.'
          }
        };
      },
      // Ch1-C: SNR = P / (B * N0)
      () => {
        const B = pick([2, 5, 10, 20]); // MHz
        const snr = pick([5, 10, 20, 50]);
        const n0Exp = -9; // 10^-9 W/Hz
        // P = snr * B * 10^6 * 10^-9 = snr * B * 10^-3 W = snr * B mW
        const pMw = snr * B;
        return {
          id: uid('p_ch1_snr'), chapter: 1, tier: 4, formulaId: 'ch1_snr_db', dynamic: true,
          prompt: `[Đổi số · Ch.1] Kênh AWGN có $B = ${B}\\text{ MHz}$, công suất tín hiệu $P = ${pMw}\\text{ mW}$, mật độ nhiễu $N_0 = 10^{-9}\\text{ W/Hz}$. Tính $\\mathrm{SNR}$ tuyến tính:`,
          options: [
            { latex: `\\mathrm{SNR} = ${snr}` },
            { latex: `\\mathrm{SNR} = ${snr * B}` },
            { latex: `\\mathrm{SNR} = ${snr * 1000}` },
            { latex: `\\mathrm{SNR} = ${snr * 1000000}` }
          ],
          correct: 0,
          hint: `Đổi $P = ${pMw}\\text{ mW} = ${fmt(pMw / 1000)}\\text{ W}$ và $N = B N_0 = ${B}\\times 10^6 \\times 10^{-9}\\text{ W}$.`,
          feedback: {
            why: `$$\\mathrm{SNR} = \\frac{P}{B N_0} = \\frac{${pMw}\\times 10^{-3}}{(${B}\\times 10^6)\\times 10^{-9}} = ${snr}$$`,
            trap: 'Quên nhân $B$ với $N_0$ hoặc quên đổi $\\text{mW} \\to \\text{W}$ sẽ lệch hàng nghìn lần!',
            hook: 'Thấy $N_0\\;[\\text{W/Hz}]$ là phải nhân với $B\\;[\\text{Hz}]$ ngay!'
          }
        };
      },
      // Ch1-D: Sai số lượng tử tối đa
      () => {
        const span = pick([8, 16, 32, 64]);
        const n = pick([3, 4, 5]);
        const delta = span / Math.pow(2, n);
        const emax = delta / 2;
        return {
          id: uid('p_ch1_quant'), chapter: 1, tier: 4, formulaId: 'ch1_quant', dynamic: true,
          prompt: `[Đổi số · Ch.1] Tín hiệu có biên độ trong $[0, ${span}]\\text{ V}$ được lượng tử hóa đều bằng $n = ${n}$ bit/mẫu. Sai số lượng tử tối đa $e_{\\max}$ bằng:`,
          options: [
            { text: `$${fmt(emax)}\\text{ V}$` },
            { text: `$${fmt(delta)}\\text{ V}$` },
            { text: `$${fmt(delta * 2)}\\text{ V}$` },
            { text: `$${fmt(span / n)}\\text{ V}$` }
          ],
          correct: 0,
          hint: `Bước lượng tử $\\Delta = \\dfrac{${span}}{2^{${n}}}$, sai số cực đại là $\\dfrac{\\Delta}{2} = \\dfrac{${span}}{2^{${n + 1}}}$.`,
          feedback: {
            why: `$$e_{\\max} = \\frac{x_{\\max} - x_{\\min}}{2^{n+1}} = \\frac{${span}}{2^{${n + 1}}} = ${fmt(emax)}\\text{ V}$$`,
            trap: `Chọn $${fmt(delta)}\\text{ V}$ là nhầm sang bước lượng tử $\\Delta$!`,
            hook: 'Bước lượng tử chia $2^n$ · Sai số cực đại chia $2^{n+1}$.'
          }
        };
      }
    ],

    2: [
      // Ch2-A: Nyquist có hạ bậc cos^2
      () => {
        const f1 = pick([2, 3, 4, 5]);
        const f2 = f1 + pick([2, 3]);
        const fHalf = Math.ceil((f2 + 1) / 2);
        const fMax = Math.max(f2, 2 * fHalf);
        const fsMin = 2 * fMax;
        return {
          id: uid('p_ch2_nyq'), chapter: 2, tier: 4, formulaId: 'ch1_nyquist', dynamic: true,
          prompt: `[Đổi số · Ch.2] Tìm tần số lấy mẫu Nyquist tối thiểu cho $x(t) = \\cos(${2 * f1}\\pi t) + \\cos(${2 * f2}\\pi t) + \\cos^2(${2 * fHalf}\\pi t)$:`,
          options: [
            { text: `$${fsMin}\\text{ Hz}$` },
            { text: `$${2 * f2}\\text{ Hz}$` },
            { text: `$${fMax}\\text{ Hz}$` },
            { text: `$${fsMin * 2}\\text{ Hz}$` }
          ],
          correct: 0,
          hint: `Hạ bậc $\\cos^2(${2 * fHalf}\\pi t) = \\dfrac{1 + \\cos(${4 * fHalf}\\pi t)}{2}$ để thấy tần số thực là $${2 * fHalf}\\text{ Hz}$!`,
          feedback: {
            why: `Các tần số là $${f1}\\text{ Hz}, ${f2}\\text{ Hz}$ và $${2 * fHalf}\\text{ Hz} \\implies f_{\\max} = ${fMax}\\text{ Hz} \\implies f_s \\ge 2 f_{\\max} = ${fsMin}\\text{ Hz}$.`,
            trap: `Bỏ qua $\\cos^2$ sẽ chọn nhầm $${2 * f2}\\text{ Hz}$!`,
            hook: 'Thấy $\\cos^2(2\\pi f t)$ $\\to$ nhân đôi tần số lên $2f$ rồi mới lấy $f_{\\max}$!'
          }
        };
      },
      // Ch2-B: Năng lượng & Công suất nhanh
      () => {
        const A = pick([2, 4, 6, 8, 10]);
        const a = pick([1, 2, 4, 5]);
        const kind = pick(['cos', 'complex', 'exp']);
        if (kind === 'cos') {
          return {
            id: uid('p_ch2_ep'), chapter: 2, tier: 3, formulaId: 'ch2_quick_ep', dynamic: true,
            prompt: `[Đổi số · Ch.2] Công suất trung bình của $x(t) = ${A}\\cos\\!\\left(50\\pi t + \\frac{\\pi}{6}\\right)$ là:`,
            options: [
              { text: `$${(A * A) / 2}\\text{ W}$` },
              { text: `$${A * A}\\text{ W}$` },
              { text: `$${(A * A) / 4}\\text{ W}$` },
              { text: `$${A}\\text{ W}$` }
            ],
            correct: 0,
            hint: 'Dùng công thức $P = \\dfrac{A^2}{2}$ cho hàm $\\cos$ thực.',
            feedback: {
              why: `$$P = \\frac{A^2}{2} = \\frac{${A}^2}{2} = ${(A * A) / 2}\\text{ W}$$`,
              trap: `Chọn $${A * A}\\text{ W}$ là nhầm sang hàm phức $A e^{j\\omega t}$!`,
              hook: '$\\cos$ thực chia $2$ ($\\dfrac{A^2}{2}$) · $e^{j\\omega t}$ phức giữ nguyên ($A^2$).'
            }
          };
        }
        if (kind === 'complex') {
          return {
            id: uid('p_ch2_ep'), chapter: 2, tier: 4, formulaId: 'ch2_quick_ep', dynamic: true,
            prompt: `[Đổi số · Ch.2] Công suất trung bình của tín hiệu phức $x(t) = ${A}e^{j(40\\pi t + \\pi/3)}$ là:`,
            options: [
              { text: `$${A * A}\\text{ W}$` },
              { text: `$${(A * A) / 2}\\text{ W}$` },
              { text: `$${A}\\text{ W}$` },
              { text: `$0\\text{ W}$` }
            ],
            correct: 0,
            hint: 'Mô-đun $|e^{j\\theta}| = 1$ tại mọi thời điểm $t$!',
            feedback: {
              why: `$$P = |A|^2 = ${A}^2 = ${A * A}\\text{ W}$$`,
              trap: `Đừng chia $2$ như hàm $\\cos$ thực!`,
              hook: 'Hàm mũ phức $A e^{j\\omega t} \\implies P = A^2$.'
            }
          };
        }
        return {
          id: uid('p_ch2_ep'), chapter: 2, tier: 3, formulaId: 'ch2_quick_ep', dynamic: true,
          prompt: `[Đổi số · Ch.2] Năng lượng của tín hiệu $x(t) = ${A}e^{-${a}t}u(t)$ là:`,
          options: [
            { text: `$${fmt((A * A) / (2 * a))}\\text{ J}$` },
            { text: `$${fmt((A * A) / a)}\\text{ J}$` },
            { text: `$${fmt(A / (2 * a))}\\text{ J}$` },
            { latex: '\\infty' }
          ],
          correct: 0,
          hint: 'Dùng công thức tính nhanh $E = \\dfrac{A^2}{2a}$.',
          feedback: {
            why: `$$E = \\int_0^{\\infty} ${A}^2 e^{-${2 * a}t}\\,dt = \\frac{${A * A}}{2\\cdot ${a}} = ${fmt((A * A) / (2 * a))}\\text{ J}$$`,
            trap: `Quên số $2$ ở mẫu sẽ ra $${fmt((A * A) / a)}$!`,
            hook: 'Mũ giảm $A e^{-at}u(t) \\implies E = \\dfrac{A^2}{2a}$.'
          }
        };
      },
      // Ch2-C: Biến đổi trục thời gian E_y = E_x / |a|
      () => {
        const E = pick([12, 18, 24, 30, 36]);
        const a = pick([2, 3, 6]);
        const b = pick([1, 2, 4, 5]);
        return {
          id: uid('p_ch2_scale'), chapter: 2, tier: 3, formulaId: 'ch2_time_ops', dynamic: true,
          prompt: `[Đổi số · Ch.2] Biết $x(t)$ có năng lượng $E_x = ${E}\\text{ J}$. Năng lượng của $y(t) = x(${a}t - ${b})$ bằng:`,
          options: [
            { text: `$${E / a}\\text{ J}$` },
            { text: `$${E * a}\\text{ J}$` },
            { text: `$${E}\\text{ J}$` },
            { text: `$${fmt(E / (a * a))}\\text{ J}$` }
          ],
          correct: 0,
          hint: 'Dịch thời gian không đổi năng lượng; nén $a$ lần làm năng lượng giảm $|a|$ lần: $E_y = \\dfrac{E_x}{|a|}$.',
          feedback: {
            why: `$$E_y = \\frac{E_x}{|a|} = \\frac{${E}}{${a}} = ${E / a}\\text{ J}$$`,
            trap: `Dễ nhầm nhân $|a|$ hoặc chia cho $a^2$!`,
            hook: '$y(t) = x(at+b) \\implies E_y = \\dfrac{E_x}{|a|}$.'
          }
        };
      }
    ],

    3: [
      // Ch3-A: Tốc độ ký hiệu R_s = R_b / log2(m)
      () => {
        const k = pick([2, 3, 4]);
        const m = Math.pow(2, k);
        const rb = pick([12, 24, 36, 48]);
        const rs = rb / k;
        return {
          id: uid('p_ch3_rate'), chapter: 3, tier: 3, formulaId: 'ch3_rates', dynamic: true,
          prompt: `[Đổi số · Ch.3] Hệ thống dùng chùm $m = ${m}$ tín hiệu với tốc độ bit $R_b = ${rb}\\text{ Mbps}$. Tốc độ ký hiệu $R_s$ bằng:`,
          options: [
            { text: `$${rs}\\text{ Mbaud}$` },
            { text: `$${rb * k}\\text{ Mbaud}$` },
            { text: `$${fmt(rb / m)}\\text{ Mbaud}$` },
            { text: `$${rb}\\text{ Mbaud}$` }
          ],
          correct: 0,
          hint: `Tính $k = \\log_2 ${m} = ${k}$ rồi chia $R_s = \\dfrac{R_b}{k}$.`,
          feedback: {
            why: `$$k = \\log_2 ${m} = ${k} \\implies R_s = \\frac{R_b}{k} = \\frac{${rb}}{${k}} = ${rs}\\text{ Mbaud}$$`,
            trap: `Coi chừng nhân nhầm với $k$ hoặc chia cho $m = ${m}$ thay vì $k = ${k}$!`,
            hook: 'Chu kỳ nhân $k$ ($T = kT_b$) · Tốc độ chia $k$ ($R_s = \\dfrac{R_b}{k}$).'
          }
        };
      },
      // Ch3-B: Tốc độ bit PCM R_b = f_s * n_bit
      () => {
        const fs = pick([8, 16, 20, 40]); // kHz
        const nbit = pick([4, 6, 8, 10, 12]);
        const rb = fs * nbit;
        return {
          id: uid('p_ch3_pcm'), chapter: 3, tier: 3, formulaId: 'ch3_rates', dynamic: true,
          prompt: `[Đổi số · Ch.3] Tín hiệu được lấy mẫu ở tần số $f_s = ${fs}\\text{ kHz}$ và lượng tử hóa $n = ${nbit}$ bit/mẫu. Tốc độ bit $R_b$ sau số hóa là:`,
          options: [
            { text: `$${rb}\\text{ kbps}$` },
            { text: `$${fmt(fs / nbit)}\\text{ kbps}$` },
            { text: `$${rb * 2}\\text{ kbps}$` },
            { text: `$${fs + nbit}\\text{ kbps}$` }
          ],
          correct: 0,
          hint: 'Mỗi giây có $f_s$ mẫu, mỗi mẫu có $n$ bit $\\implies R_b = f_s \\cdot n$.',
          feedback: {
            why: `$$R_b = f_s \\cdot n_{\\text{bit}} = ${fs} \\times ${nbit} = ${rb}\\text{ kbps}$$`,
            trap: 'Đừng nhầm với tốc độ Nyquist $2f_{\\max}$ (ở đây đề đã cho sẵn $f_s$)!',
            hook: 'Tốc độ bit PCM $=$ Tần số lấy mẫu $\\times$ Số bit mỗi mẫu.'
          }
        };
      },
      // Ch3-C: Số cặp Hamming d_H = 1
      () => {
        const k = pick([2, 3, 4, 5]);
        const ans = k * Math.pow(2, k - 1);
        return {
          id: uid('p_ch3_ham'), chapter: 3, tier: 3, formulaId: 'ch3_hamming', dynamic: true,
          prompt: `[Đổi số · Ch.3] Trong không gian Hamming $H_${k}$, số cặp vector (không kể thứ tự) có khoảng cách Hamming $d_H = 1$ bằng:`,
          options: [
            { text: `$${ans}$` },
            { text: `$${ans * 2}$` },
            { text: `$${Math.pow(2, k)}$` },
            { text: `$${Math.pow(2, k - 1)}$` }
          ],
          correct: 0,
          hint: 'Áp dụng công thức $N_{d_H=1}(H_k) = k\\cdot 2^{k-1}$.',
          feedback: {
            why: `$$N_{d_H=1}(H_${k}) = ${k}\\cdot 2^{${k}-1} = ${k}\\cdot ${Math.pow(2, k - 1)} = ${ans}$$`,
            trap: `Quên chia $2$ (đếm lặp mỗi cặp $2$ lần) sẽ ra $${ans * 2}$!`,
            hook: 'Số cặp kề nhau trong $H_k$ luôn là $k\\cdot 2^{k-1}$.'
          }
        };
      }
    ],

    4: [
      // Ch4-A: Năng lượng vector Parseval E = s1^2 + s2^2
      () => {
        const a = pick([1, 2, 3, 4]);
        const b = pick([2, 3, 4, 5]);
        const es = a * a + b * b;
        return {
          id: uid('p_ch4_pars'), chapter: 4, tier: 4, formulaId: 'ch4_parseval', dynamic: true,
          prompt: `[Đổi số · Ch.4] Trên cơ sở trực chuẩn $\\{b_1(t), b_2(t)\\}$, tín hiệu $s(t) = ${a}b_1(t) + ${b}b_2(t)$ có năng lượng $E_s$ bằng:`,
          options: [
            { latex: `${es}` },
            { latex: `\\sqrt{${es}}` },
            { latex: `${a + b}` },
            { latex: `${(a + b) * (a + b)}` }
          ],
          correct: 0,
          hint: 'Định lý Parseval: $E_s = s_1^2 + s_2^2$ (tuyệt đối KHÔNG lấy căn!).',
          feedback: {
            why: `$$E_s = ${a}^2 + ${b}^2 = ${a * a} + ${b * b} = ${es}$$`,
            trap: `Cực dễ lấy nhầm căn $\\sqrt{${es}}$ (độ dài vector thay vì năng lượng)!`,
            hook: 'Năng lượng $=$ Tổng bình phương tọa độ (không lấy căn!).'
          }
        };
      },
      // Ch4-B: Năng lượng bit E_b = E_s / log2(m)
      () => {
        const k = pick([2, 3, 4, 5]);
        const m = Math.pow(2, k);
        const eb = pick([3, 4, 5, 6, 8]);
        const es = eb * k;
        return {
          id: uid('p_ch4_eb'), chapter: 4, tier: 4, formulaId: 'ch4_parseval', dynamic: true,
          prompt: `[Đổi số · Ch.4] Chùm tín hiệu có $m = ${m}$ ký hiệu với năng lượng trung bình $E_s = ${es}\\text{ J}$. Năng lượng trung bình mỗi bit $E_b$ là:`,
          options: [
            { text: `$${eb}\\text{ J}$` },
            { text: `$${fmt(es / m)}\\text{ J}$` },
            { text: `$${es * k}\\text{ J}$` },
            { text: `$${fmt(es / 2)}\\text{ J}$` }
          ],
          correct: 0,
          hint: `Chia $E_s$ cho $k = \\log_2 ${m} = ${k}$ (KHÔNG chia cho $m = ${m}$!).`,
          feedback: {
            why: `$$k = \\log_2 ${m} = ${k} \\implies E_b = \\frac{E_s}{k} = \\frac{${es}}{${k}} = ${eb}\\text{ J}$$`,
            trap: `Chia nhầm cho $m = ${m}$ sẽ ra $${fmt(es / m)}\\text{ J}$!`,
            hook: '$E_b = \\dfrac{E_s}{\\log_2 m}$ — luôn lấy $\\log_2 m$ trước!'
          }
        };
      }
    ],

    5: [
      // Ch5-A: Ra quyết định ML trong 1D/2D (tọa độ random)
      () => {
        const d = pick([2, 3, 4]);
        const rX = pick([-d - 1, -1, 1, d + 1]) + pick([-0.3, 0.3]);
        const rY = pick([-d - 1, -1, 1, d + 1]) + pick([-0.2, 0.2]);
        const pts = [
          { name: '$\\mathbf{s}_1 = (' + d + ', ' + d + ')$', x: d, y: d },
          { name: '$\\mathbf{s}_2 = (-' + d + ', ' + d + ')$', x: -d, y: d },
          { name: '$\\mathbf{s}_3 = (-' + d + ', -' + d + ')$', x: -d, y: -d },
          { name: '$\\mathbf{s}_4 = (' + d + ', -' + d + ')$', x: d, y: -d }
        ];
        let bestIdx = 0, bestD = Infinity;
        pts.forEach((p, idx) => {
          const dist = (rX - p.x) ** 2 + (rY - p.y) ** 2;
          if (dist < bestD) { bestD = dist; bestIdx = idx; }
        });
        const ordered = [pts[bestIdx], ...pts.filter((_, i) => i !== bestIdx)];
        return {
          id: uid('p_ch5_ml'), chapter: 5, tier: 3, formulaId: 'ch5_ml_awgn', dynamic: true,
          prompt: `[Đổi số · Ch.5] Chùm $4$-PSK có $4$ điểm $(\\pm ${d}, \\pm ${d})$. Nếu bộ thu nhận được vector $\\boldsymbol{\\rho} = (${fmt(rX)}, ${fmt(rY)})$, tiêu chuẩn ML trong kênh AWGN chọn:`,
          options: ordered.map(p => ({ text: p.name })),
          correct: 0,
          hint: 'Với $4$ điểm đối xứng ở $4$ góc phần tư, chỉ cần nhìn dấu $(+, -)$ của $\\rho_1$ và $\\rho_2$!',
          feedback: {
            why: `Điểm thu $\\boldsymbol{\\rho} = (${fmt(rX)}, ${fmt(rY)})$ nằm cùng góc phần tư (khoảng cách Euclid nhỏ nhất) với ${pts[bestIdx].name}.`,
            trap: 'Giá trị nhiễu $N_0$ không làm thay đổi quyết định ML trên kênh AWGN!',
            hook: 'ML trong AWGN $=$ Chọn điểm gần nhất (cùng góc phần tư với $4$-PSK vuông!).'
          }
        };
      },
      // Ch5-B: Ranh giới Voronoi 1D
      () => {
        const a = pick([-6, -4, -2, 0]);
        const step = pick([2, 4, 6]);
        const b = a + step;
        const mid = (a + b) / 2;
        return {
          id: uid('p_ch5_vor'), chapter: 5, tier: 3, formulaId: 'ch5_voronoi', dynamic: true,
          prompt: `[Đổi số · Ch.5] Trong không gian $1$ chiều, hai tín hiệu mẫu nằm tại $s_1 = ${a}$ và $s_2 = ${b}$ (đồng xác suất, AWGN). Ngưỡng ranh giới Voronoi giữa $V(s_1)$ và $V(s_2)$ nằm tại:`,
          options: [
            { latex: `\\rho = ${fmt(mid)}` },
            { latex: `\\rho = ${fmt(b - a)}` },
            { latex: `\\rho = ${fmt(a + b)}` },
            { latex: `\\rho = 0` }
          ],
          correct: 0,
          hint: 'Ranh giới Voronoi là trung điểm của đoạn thẳng nối $s_1$ và $s_2$: $\\dfrac{s_1 + s_2}{2}$.',
          feedback: {
            why: `$$\\rho_{\\text{biên}} = \\frac{s_1 + s_2}{2} = \\frac{${a} + ${b}}{2} = ${fmt(mid)}$$`,
            trap: 'Đừng nghĩ ranh giới lúc nào cũng bằng $0$ — chỉ bằng $0$ khi $s_1, s_2$ đối xứng qua gốc!',
            hook: 'Biên Voronoi $1$D $=$ Trung bình cộng $\\dfrac{s_1 + s_2}{2}$.'
          }
        };
      }
    ],

    6: [
      // Ch6-A: SNR_max = 2E_s / N0
      () => {
        const A = pick([2, 3, 4, 5]);
        const dur = pick([2, 3, 4, 5]);
        const E = A * A * dur;
        return {
          id: uid('p_ch6_snr'), chapter: 6, tier: 3, formulaId: 'ch6_mf_snr', dynamic: true,
          prompt: `[Đổi số · Ch.6] Xung chữ nhật biên độ $A = ${A}$ kéo dài $T = ${dur}\\text{ s}$ đi qua kênh AWGN (PSD $2$ phía $\\dfrac{N_0}{2}$) và bộ lọc phối hợp. $\\mathrm{SNR}_{\\max}$ tại đầu ra bằng:`,
          options: [
            { latex: `\\frac{${2 * E}}{N_0}` },
            { latex: `\\frac{${E}}{N_0}` },
            { latex: `\\frac{${2 * A * dur}}{N_0}` },
            { latex: `\\frac{${4 * E}}{N_0}` }
          ],
          correct: 0,
          hint: `Tính $E_s = A^2 T = ${A}^2\\cdot ${dur} = ${E}$, rồi thay vào $\\mathrm{SNR}_{\\max} = \\dfrac{2E_s}{N_0}$!`,
          feedback: {
            why: `$$E_s = A^2 T = ${E} \\implies \\mathrm{SNR}_{\\max} = \\frac{2 E_s}{N_0} = \\frac{${2 * E}}{N_0}$$`,
            trap: `Quên nhân số $2$ sẽ chọn nhầm $\\dfrac{${E}}{N_0}$!`,
            hook: 'Matched Filter luôn có số $2$: $\\mathrm{SNR}_{\\max} = \\dfrac{2E_s}{N_0}$.'
          }
        };
      },
      // Ch6-B: Bộ thu tương quan (chọn max của corr - 0.5*E)
      () => {
        const e1 = pick([2, 4]), e2 = pick([6, 8]);
        const c1 = pick([3, 4, 5]);
        const c2 = c1 + pick([1, 2]);
        const m1 = c1 - 0.5 * e1;
        const m2 = c2 - 0.5 * e2;
        const win1 = m1 >= m2;
        return {
          id: uid('p_ch6_corr'), chapter: 6, tier: 4, formulaId: 'ch6_correlator', dynamic: true,
          prompt: `[Đổi số · Ch.6] Bộ thu tương quan đo được $\\int \\rho s_1 = ${c1}$ (với $E_{s_1} = ${e1}$) và $\\int \\rho s_2 = ${c2}$ (với $E_{s_2} = ${e2}$). Bộ thu quyết định chọn ký hiệu nào và giá trị metric bằng bao nhiêu?`,
          options: [
            { text: `Chọn $${win1 ? 's_1' : 's_2'}$ với giá trị metric $= ${fmt(win1 ? m1 : m2)}$` },
            { text: `Chọn $${win1 ? 's_2' : 's_1'}$ với giá trị metric $= ${fmt(win1 ? m2 : m1)}$` },
            { text: `Chọn $s_2$ vì tương quan $${c2} > ${c1}$` },
            { text: `Chọn $s_1$ với giá trị metric $= ${fmt(c1 + 0.5 * e1)}$` }
          ],
          correct: 0,
          hint: 'Tính $M_i = \\int \\rho s_i - \\dfrac{1}{2}E_{s_i}$ cho cả hai rồi chọn số lớn hơn!',
          feedback: {
            why: `$$M_1 = ${c1} - \\frac{1}{2}(${e1}) = ${fmt(m1)}, \\qquad M_2 = ${c2} - \\frac{1}{2}(${e2}) = ${fmt(m2)}$$ Vậy chọn $${win1 ? 's_1' : 's_2'}$.`,
            trap: 'Nếu chỉ nhìn tương quan lớn hơn mà quên trừ $\\dfrac{1}{2}E_{s_i}$ sẽ chọn sai khi hai tín hiệu khác năng lượng!',
            hook: 'Tương quan TRỪ NỬA năng lượng ($-\\dfrac{1}{2}E_{s_i}$) $\\to$ Chọn MAX.'
          }
        };
      }
    ],

    7: [
      // Ch7-A: Quan hệ SNR = (Eb/N0) * eta
      () => {
        const rb = pick([10, 20, 40]); // Mbps
        const B = pick([5, 10]); // MHz
        const eta = rb / B;
        const ebN0 = pick([4, 5, 8, 10]);
        const snr = ebN0 * eta;
        return {
          id: uid('p_ch7_snr'), chapter: 7, tier: 3, formulaId: 'ch7_snr_eta', dynamic: true,
          prompt: `[Đổi số · Ch.7] Hệ thống có tốc độ bit $R_b = ${rb}\\text{ Mbps}$, băng thông $B = ${B}\\text{ MHz}$ và $\\dfrac{E_b}{N_0} = ${ebN0}$ (tuyến tính). Tỉ số $\\mathrm{SNR}$ bằng:`,
          options: [
            { text: `$${snr}$` },
            { text: `$${fmt(ebN0 / eta)}$` },
            { text: `$${ebN0}$` },
            { text: `$${eta}$` }
          ],
          correct: 0,
          hint: 'Tính hiệu suất phổ $\\eta = \\dfrac{R_b}{B}$ rồi nhân $\\mathrm{SNR} = \\dfrac{E_b}{N_0}\\cdot\\eta$.',
          feedback: {
            why: `$$\\eta = \\frac{${rb}}{${B}} = ${eta}\\text{ bps/Hz} \\implies \\mathrm{SNR} = ${ebN0} \\times ${eta} = ${snr}$$`,
            trap: 'Đừng nhầm $\\mathrm{SNR}$ với $\\dfrac{E_b}{N_0}$ khi $\\eta \\neq 1$!',
            hook: '$\\mathrm{SNR} = \\dfrac{E_b}{N_0}\\cdot\\dfrac{R_b}{B}$.'
          }
        };
      },
      // Ch7-B: Bẫy phương sai nhiễu σ² biến đổi
      () => {
        const mult = pick([1, 2, 3, 4]);
        const A = pick([3, 4, 5, 6]);
        const eb = A * A;
        const denom = 2 * mult;
        const sigStr = mult === 1 ? 'N_0' : `${mult}N_0`;
        return {
          id: uid('p_ch7_sigma'), chapter: 7, tier: 4, formulaId: 'ch7_erfc', dynamic: true,
          prompt: `[Đổi số · Ch.7 · Bẫy HUST] Chùm đối cực $\\pm ${A} P_T(t)$ qua kênh AWGN có nhiễu chiếu $n \\sim \\mathcal{N}(0, ${sigStr})$. Xác suất lỗi bit $\\mathrm{BER}$ bằng:`,
          options: [
            { latex: `\\frac{1}{2}\\operatorname{erfc}\\!\\left(\\sqrt{\\frac{${eb}T}{${denom}N_0}}\\right)` },
            { latex: `\\frac{1}{2}\\operatorname{erfc}\\!\\left(\\sqrt{\\frac{${eb}T}{${sigStr}}}\\right)` },
            { latex: `\\frac{1}{2}\\operatorname{erfc}\\!\\left(\\sqrt{\\frac{${A}T}{${denom}N_0}}\\right)` },
            { latex: `\\operatorname{erfc}\\!\\left(\\sqrt{\\frac{${eb}T}{${denom}N_0}}\\right)` }
          ],
          correct: 0,
          hint: `$E_b = ${A}^2 T = ${eb}T$, và mẫu số trong căn luôn là $2\\sigma^2 = ${denom}N_0$!`,
          feedback: {
            why: `$$\\mathrm{BER} = \\frac{1}{2}\\operatorname{erfc}\\!\\left(\\sqrt{\\frac{E_b}{2\\sigma^2}}\\right) = \\frac{1}{2}\\operatorname{erfc}\\!\\left(\\sqrt{\\frac{${eb}T}{${denom}N_0}}\\right)$$`,
            trap: `Quên nhân $2$ vào $\\sigma^2 = ${sigStr}$ sẽ chọn sai mẫu số!`,
            hook: 'Đổi $\\sigma^2 \\implies$ luôn dùng mẫu số $2\\sigma^2$ trong căn của $\\operatorname{erfc}$!'
          }
        };
      }
    ],

    8: [
      // Ch8-A: Độ rộng búp chính & búp phụ của xung vuông
      () => {
        const R = pick([1, 2, 4, 5, 10]); // MHz (1/T)
        return {
          id: uid('p_ch8_lobe'), chapter: 8, tier: 3, formulaId: 'ch8_psd_samples', dynamic: true,
          prompt: `[Đổi số · Ch.8] Tín hiệu xung vuông đối cực có tốc độ ký hiệu $\\dfrac{1}{T} = ${R}\\text{ MHz}$. Độ rộng búp chính (từ $-\\dfrac{1}{T}$ đến $+\\dfrac{1}{T}$) của phổ $G_s(f) = A^2 T\\operatorname{sinc}^2(fT)$ là:`,
          options: [
            { text: `$${2 * R}\\text{ MHz}$` },
            { text: `$${R}\\text{ MHz}$` },
            { text: `$${fmt(R / 2)}\\text{ MHz}$` },
            { text: `$${4 * R}\\text{ MHz}$` }
          ],
          correct: 0,
          hint: 'Búp chính chạy từ $-\\dfrac{1}{T}$ đến $+\\dfrac{1}{T}$, nên tổng độ rộng là $\\dfrac{2}{T}$!',
          feedback: {
            why: `$$\\Delta f_{\\text{búp chính}} = \\frac{2}{T} = 2\\cdot ${R} = ${2 * R}\\text{ MHz}$$ (mỗi búp phụ rộng $\\dfrac{1}{T} = ${R}\\text{ MHz}$).`,
            trap: 'Nhầm giữa băng thông null-to-null một phía ($\\dfrac{1}{T}$) với độ rộng toàn bộ búp chính ($\\dfrac{2}{T}$)!',
            hook: 'Búp chính rộng $\\dfrac{2}{T}$ · Búp phụ rộng $\\dfrac{1}{T}$.'
          }
        };
      },
      // Ch8-B: Friis - so sánh khoảng cách truyền
      () => {
        const dOrth = pick([100, 200, 500, 1000]);
        const dAnti = Math.round(dOrth * Math.SQRT2);
        return {
          id: uid('p_ch8_friis'), chapter: 8, tier: 3, formulaId: 'ch8_friis', dynamic: true,
          prompt: `[Đổi số · Ch.8] Cùng công suất phát và cùng BER, tín hiệu trực giao (BFSK) truyền xa được $${dOrth}\\text{ m}$. Theo phương trình Friis, tín hiệu đối cực (BPSK) truyền xa được xấp xỉ:`,
          options: [
            { text: `$${dAnti}\\text{ m}$` },
            { text: `$${dOrth * 2}\\text{ m}$` },
            { text: `$${Math.round(dOrth / Math.SQRT2)}\\text{ m}$` },
            { text: `$${dOrth}\\text{ m}$` }
          ],
          correct: 0,
          hint: 'Đối cực lợi $3\\text{ dB}$ ($2$ lần công suất) $\\implies$ truyền xa gấp $\\sqrt{2} \\approx 1.414$ lần!',
          feedback: {
            why: `$$d_{\\text{đối cực}} = \\sqrt{2}\\,d_{\\text{trực giao}} \\approx 1.414 \\times ${dOrth} \\approx ${dAnti}\\text{ m}$$`,
            trap: `Quên lấy căn sẽ chọn nhầm gấp đôi ($${dOrth * 2}\\text{ m}$)!`,
            hook: 'Lợi $3\\text{ dB}$ công suất $\\implies$ khoảng cách nhân $\\sqrt{2}$.'
          }
        };
      }
    ],

    9: [
      // Ch9-A: Tính băng thông băng gốc RC/RRC
      () => {
        const R = pick([2, 4, 6, 8, 10]); // Mbaud
        const alpha = pick([0.2, 0.25, 0.5, 0.75, 1]);
        const B = ((1 + alpha) * R) / 2;
        return {
          id: uid('p_ch9_rcbw'), chapter: 9, tier: 3, formulaId: 'ch9_rc', dynamic: true,
          prompt: `[Đổi số · Ch.9] Hệ thống băng gốc có tốc độ ký hiệu $R = ${R}\\text{ Mbaud}$ dùng bộ lọc Raised Cosine với $\\alpha = ${alpha}$. Băng thông chiếm dụng $B$ bằng:`,
          options: [
            { text: `$${fmt(B)}\\text{ MHz}$` },
            { text: `$${fmt(B * 2)}\\text{ MHz}$` },
            { text: `$${fmt(R / 2)}\\text{ MHz}$` },
            { text: `$${fmt(alpha * R)}\\text{ MHz}$` }
          ],
          correct: 0,
          hint: 'Dùng công thức băng gốc $B = \\dfrac{(1+\\alpha)R}{2}$ (nhớ chia $2$!).',
          feedback: {
            why: `$$B = \\frac{1 + ${alpha}}{2}\\cdot ${R} = ${fmt(B)}\\text{ MHz}$$`,
            trap: `Quên chia $2$ sẽ khoanh nhầm $${fmt(B * 2)}\\text{ MHz}$ (đó là băng thông thông dải)!`,
            hook: 'Băng gốc RC/RRC: $B = \\dfrac{1+\\alpha}{2}R$.'
          }
        };
      },
      // Ch9-B: Bài toán ngược tìm α_max từ băng thông B cho trước
      () => {
        const R = pick([2, 4, 8, 10]); // Mbaud
        const alpha = pick([0.2, 0.25, 0.5, 0.8]);
        const B = ((1 + alpha) * R) / 2;
        return {
          id: uid('p_ch9_alpha'), chapter: 9, tier: 3, formulaId: 'ch9_rc', dynamic: true,
          prompt: `[Đổi số · Ch.9] Kênh băng gốc có băng thông tối đa $B = ${fmt(B)}\\text{ MHz}$, cần truyền $R = ${R}\\text{ Mbaud}$ không ISI bằng bộ lọc RC. Hệ số cuốn $\\alpha_{\\max}$ lớn nhất có thể chọn là:`,
          options: [
            { latex: `\\alpha_{\\max} = ${alpha}` },
            { latex: `\\alpha_{\\max} = ${fmt(B / R)}` },
            { latex: `\\alpha_{\\max} = ${fmt(alpha / 2)}` },
            { latex: `\\alpha_{\\max} = 1` }
          ],
          correct: 0,
          hint: 'Từ $B = \\dfrac{1+\\alpha}{2}R$, rút ngược ra $\\alpha = \\dfrac{2B}{R} - 1$!',
          feedback: {
            why: `$$\\alpha_{\\max} = \\frac{2B}{R} - 1 = \\frac{2\\cdot ${fmt(B)}}{${R}} - 1 = ${alpha}$$`,
            trap: 'Quên nhân $2$ vào $B$ trước khi chia $R$!',
            hook: 'Băng gốc rút $\\alpha$: $\\alpha = \\dfrac{2B}{R} - 1$.'
          }
        };
      }
    ],

    10: [
      // Ch10-A: Năng lượng trung bình m-PAM E_s = (m^2 - 1)/3 * alpha^2
      () => {
        const m = pick([2, 4, 8]);
        const alpha = pick([1, 2, 3]);
        const es = ((m * m - 1) / 3) * alpha * alpha;
        const k = Math.log2(m);
        return {
          id: uid('p_ch10_es'), chapter: 10, tier: 3, formulaId: 'ch10_mpam_energy', dynamic: true,
          prompt: `[Đổi số · Ch.10] Điều chế $${m}$-PAM đối xứng có tham số biên độ $\\alpha = ${alpha}$ ($d_{\\min} = ${2 * alpha}$). Năng lượng trung bình mỗi ký hiệu $E_s$ bằng:`,
          options: [
            { text: `$${es}$` },
            { text: `$${fmt(es / k)}$` },
            { text: `$${m * alpha * alpha}$` },
            { text: `$${(m * m - 1) * alpha * alpha}$` }
          ],
          correct: 0,
          hint: 'Áp dụng $E_s = \\dfrac{m^2 - 1}{3}\\alpha^2$.',
          feedback: {
            why: `$$E_s = \\frac{${m}^2 - 1}{3}\\cdot ${alpha}^2 = \\frac{${m * m - 1}}{3}\\cdot ${alpha * alpha} = ${es}$$`,
            trap: 'Đừng quên chia $3$ hoặc nhầm sang $E_b = \\dfrac{E_s}{k}$!',
            hook: '$m$-PAM: $E_s = \\dfrac{m^2-1}{3}\\alpha^2$ (thử $m=4$ ra $5\\alpha^2$).'
          }
        };
      },
      // Ch10-B: Hiệu suất phổ & tốc độ bit tối đa m-PAM
      () => {
        const k = pick([1, 2, 3, 4]);
        const m = Math.pow(2, k);
        const alpha = pick([0.25, 0.5, 1]);
        const eta = (2 * k) / (1 + alpha);
        const wrongPsk = k / (1 + alpha);
        return {
          id: uid('p_ch10_eta'), chapter: 10, tier: 4, formulaId: 'ch10_mpam_bw', dynamic: true,
          prompt: `[Đổi số · Ch.10] Hiệu suất sử dụng phổ $\\eta$ của điều chế $${m}$-PAM (băng gốc) dùng bộ lọc RRC có $\\alpha = ${alpha}$ là:`,
          options: [
            { text: `$${fmt(eta)}\\text{ bps/Hz}$` },
            { text: `$${fmt(wrongPsk)}\\text{ bps/Hz}$` },
            { text: `$${fmt(m / (1 + alpha))}\\text{ bps/Hz}$` },
            { text: `$${2 * k}\\text{ bps/Hz}$` }
          ],
          correct: 0,
          hint: `$k = \\log_2 ${m} = ${k}$. Vì PAM là băng gốc nên $\\eta = \\dfrac{2k}{1+\\alpha}$!`,
          feedback: {
            why: `$$k = \\log_2 ${m} = ${k} \\implies \\eta = \\frac{2k}{1+\\alpha} = \\frac{${2 * k}}{${1 + alpha}} = ${fmt(eta)}\\text{ bps/Hz}$$`,
            trap: `Đáp án $${fmt(wrongPsk)}\\text{ bps/Hz}$ là bẫy quên hệ số $2$ của băng gốc!`,
            hook: 'PAM băng gốc có số $2$: $\\eta = \\dfrac{2k}{1+\\alpha}$.'
          }
        };
      }
    ],

    11: [
      // Ch11-A: Hiệu suất phổ & băng thông m-PSK
      () => {
        const k = pick([1, 2, 3, 4]);
        const m = Math.pow(2, k);
        const alpha = pick([0.25, 0.5, 1]);
        const eta = k / (1 + alpha);
        const wrongPam = (2 * k) / (1 + alpha);
        return {
          id: uid('p_ch11_eta'), chapter: 11, tier: 4, formulaId: 'ch11_mpsk_dmin', dynamic: true,
          prompt: `[Đổi số · Ch.11] Hiệu suất sử dụng phổ $\\eta$ của điều chế $${m}$-PSK (thông dải) dùng bộ lọc RRC có $\\alpha = ${alpha}$ là:`,
          options: [
            { text: `$${fmt(eta)}\\text{ bps/Hz}$` },
            { text: `$${fmt(wrongPam)}\\text{ bps/Hz}$` },
            { text: `$${fmt(m / (1 + alpha))}\\text{ bps/Hz}$` },
            { text: `$${k}\\text{ bps/Hz}$` }
          ],
          correct: 0,
          hint: `$k = \\log_2 ${m} = ${k}$. Vì PSK là thông dải nên $\\eta = \\dfrac{k}{1+\\alpha}$ (KHÔNG có số $2$)!`,
          feedback: {
            why: `$$k = \\log_2 ${m} = ${k} \\implies \\eta = \\frac{k}{1+\\alpha} = \\frac{${k}}{${1 + alpha}} = ${fmt(eta)}\\text{ bps/Hz}$$`,
            trap: `Đáp án $${fmt(wrongPam)}\\text{ bps/Hz}$ là bẫy nhầm sang công thức băng gốc $m$-PAM!`,
            hook: 'PSK/ASK thông dải BỎ số $2$: $\\eta = \\dfrac{k}{1+\\alpha}$.'
          }
        };
      },
      // Ch11-B: Bẫy kép 2-PSK sóng cos + đổi σ²
      () => {
        const A = pick([4, 6, 8, 10]);
        const mult = pick([1, 2, 3]); // σ² = mult * N0
        const es = (A * A) / 2;
        const denom = 2 * mult;
        const sigStr = mult === 1 ? 'N_0' : `${mult}N_0`;
        return {
          id: uid('p_ch11_trap'), chapter: 11, tier: 4, formulaId: 'ch11_mpsk_dmin', dynamic: true,
          prompt: `[Đổi số · Ch.11 · Bẫy kép HUST] Chùm $2$-PSK $s_{1,2}(t) = \\pm ${A} P_T(t)\\cos(2\\pi f_0 t)$ qua kênh AWGN có nhiễu $n \\sim \\mathcal{N}(0, ${sigStr})$. Xác suất lỗi $P_s(e)$ bằng:`,
          options: [
            { latex: `\\frac{1}{2}\\operatorname{erfc}\\!\\left(\\sqrt{\\frac{${es}T}{${denom}N_0}}\\right)` },
            { latex: `\\frac{1}{2}\\operatorname{erfc}\\!\\left(\\sqrt{\\frac{${es}T}{${sigStr}}}\\right)` },
            { latex: `\\frac{1}{2}\\operatorname{erfc}\\!\\left(\\sqrt{\\frac{${A * A}T}{${denom}N_0}}\\right)` },
            { latex: `\\frac{1}{2}\\operatorname{erfc}\\!\\left(\\sqrt{\\frac{${es}T}{N_0}}\\right)` }
          ],
          correct: 0,
          hint: `(1) Năng lượng sóng $\\cos$: $E_s = \\dfrac{${A}^2 T}{2} = ${es}T$; (2) Mẫu số trong căn là $2\\sigma^2 = ${denom}N_0$!`,
          feedback: {
            why: `$$E_s = \\frac{A^2 T}{2} = ${es}T \\implies P_s(e) = \\frac{1}{2}\\operatorname{erfc}\\!\\left(\\sqrt{\\frac{E_s}{2\\sigma^2}}\\right) = \\frac{1}{2}\\operatorname{erfc}\\!\\left(\\sqrt{\\frac{${es}T}{${denom}N_0}}\\right)$$`,
            trap: `Tránh bẫy kép: vừa chia $2$ năng lượng $\\cos$, vừa nhân $2$ phương sai $\\sigma^2$!`,
            hook: 'Sóng $\\cos \\to E_s = \\dfrac{A^2 T}{2}$ · Đổi $\\sigma^2 \\to$ mẫu số $2\\sigma^2$.'
          }
        };
      }
    ],

    12: [
      // Ch12-A: Tính N0 từ Eb và (Eb/N0)_dB
      () => {
        const eb = pick([1, 2, 4, 5, 10]);
        const db = pick([10, 20]);
        const gamma = Math.pow(10, db / 10);
        const n0 = eb / gamma;
        return {
          id: uid('p_ch12_n0'), chapter: 12, tier: 3, formulaId: 'ch12_montecarlo', dynamic: true,
          prompt: `[Đổi số · Ch.12] Mô phỏng Monte-Carlo với $E_b = ${eb}$ tại mức $\\left(\\dfrac{E_b}{N_0}\\right)_{\\text{dB}} = ${db}\\text{ dB}$. Giá trị $N_0$ cần dùng để sinh nhiễu AWGN là:`,
          options: [
            { latex: `N_0 = ${n0}` },
            { latex: `N_0 = ${eb * gamma}` },
            { latex: `N_0 = ${eb / db}` },
            { latex: `N_0 = ${n0 / 2}` }
          ],
          correct: 0,
          hint: `Đổi $${db}\\text{ dB} \\to \\gamma = 10^{${db}/10} = ${gamma}$, rồi tính $N_0 = \\dfrac{E_b}{\\gamma}$.`,
          feedback: {
            why: `$$\\gamma = 10^{${db}/10} = ${gamma} \\implies N_0 = \\frac{E_b}{\\gamma} = \\frac{${eb}}{${gamma}} = ${n0}$$`,
            trap: `Quên đổi $\\text{dB}$ hoặc nhân nhầm $E_b \\cdot \\gamma$!`,
            hook: '$N_0 = \\dfrac{E_b}{10^{\\text{dB}/10}}$ — rồi sinh nhiễu bằng $\\sqrt{\\dfrac{N_0}{2}}\\cdot\\mathrm{randn}$.'
          }
        };
      }
    ]
  };

  window.generateChapterParametricQuestions = function(chapterFilter = 'all', formulaIdFilter = null) {
    const out = [];
    const chIds = chapterFilter === 'all'
      ? Object.keys(CHAPTER_GENERATORS).map(Number)
      : [Number(chapterFilter)];

    for (const ch of chIds) {
      const gens = CHAPTER_GENERATORS[ch] || [];
      for (const fn of gens) {
        const q = fn();
        if (formulaIdFilter && q.formulaId !== formulaIdFilter) continue;
        out.push(q);
      }
    }
    return out;
  };

  // Nâng cấp luôn generateDynamicQuestions(count) để lấy đều từ cả 12 chương!
  window.generateDynamicQuestions = function(count = 12) {
    const allGens = Object.values(CHAPTER_GENERATORS).flat();
    const picked = shuffle(allGens);
    const out = [];
    for (let i = 0; i < count; i++) {
      out.push(picked[i % picked.length]());
    }
    return out;
  };

  // ================= 3. BỘ SINH 3 CÂU ĐIỀN ĐÁP ÁN CHO PHẦN 2 THI THỬ (10 PHÚT) =================
  window.generateExamFillInQuestions = function(count = 3) {
    const fillGenerators = [
      // Fill 1: Dung lượng Shannon (đổi dB -> tính Mbps, làm tròn 2 chữ số)
      () => {
        const B = pick([5, 10, 15, 20, 25, 40]);
        const snrDb = pick([10, 20, 30]);
        const snrLin = Math.pow(10, snrDb / 10);
        const ans = Number((B * Math.log2(1 + snrLin)).toFixed(2));
        return {
          id: uid('fill_shannon'), chapter: 1, tier: 3, formulaId: 'ch1_shannon',
          dynamic: true, fillIn: true, unit: 'Mbps', expected: ans, tolerance: 0.15,
          displayAnswer: `${ans} Mbps`,
          prompt: `[Phần 2 · Điền đáp án] Một kênh truyền AWGN có băng thông $B = ${B}\\text{ MHz}$ và $\\mathrm{SNR} = ${snrDb}\\text{ dB}$. Tính dung lượng kênh Shannon $R$ (làm tròn $2$ chữ số thập phân):`,
          feedback: {
            why: `$$\\mathrm{SNR} = 10^{${snrDb}/10} = ${snrLin} \\implies R = ${B}\\log_2(${snrLin + 1}) \\approx ${ans}\\text{ Mbps}$$`,
            trap: 'Quên đổi $\\text{dB}$ sang tuyến tính hoặc dùng nhầm $\\log_{10}$ thay vì $\\log_2$.',
            hook: '$R = B\\log_2(1 + 10^{\\text{dB}/10})$.'
          }
        };
      },
      // Fill 2: Tần số lấy mẫu Nyquist có hạ bậc cos^2
      () => {
        const f1 = pick([3, 4, 5, 6]);
        const f2 = f1 + pick([2, 3]);
        const fHalf = Math.ceil((f2 + 1) / 2);
        const fMax = Math.max(f2, 2 * fHalf);
        const fsMin = 2 * fMax;
        return {
          id: uid('fill_nyquist'), chapter: 2, tier: 4, formulaId: 'ch1_nyquist',
          dynamic: true, fillIn: true, unit: 'Hz', expected: fsMin, tolerance: 0.01,
          displayAnswer: `${fsMin} Hz`,
          prompt: `[Phần 2 · Điền đáp án] Tìm tần số lấy mẫu Nyquist tối thiểu $f_{s,\\min}$ cho tín hiệu $x(t) = \\cos(${2 * f1}\\pi t) + \\cos(${2 * f2}\\pi t) + \\cos^2(${2 * fHalf}\\pi t)$:`,
          feedback: {
            why: `Hạ bậc $\\cos^2(${2 * fHalf}\\pi t) = \\dfrac{1 + \\cos(${4 * fHalf}\\pi t)}{2}$ có tần số $${2 * fHalf}\\text{ Hz} \\implies f_{\\max} = ${fMax}\\text{ Hz} \\implies f_{s,\\min} = 2 f_{\\max} = ${fsMin}\\text{ Hz}$.`,
            trap: 'Bỏ quên số hạng $\\cos^2$ sẽ tìm sai $f_{\\max}$!',
            hook: 'Thấy $\\cos^2(2\\pi ft)$ $\\to$ nhân đôi tần số thành $2f$ rồi mới lấy $f_{\\max}$.'
          }
        };
      },
      // Fill 3: Băng thông RC/RRC băng gốc hoặc thông dải
      () => {
        const R = pick([2, 4, 6, 8, 10]);
        const alpha = pick([0.2, 0.25, 0.5, 0.75]);
        const B = Number((((1 + alpha) * R) / 2).toFixed(2));
        return {
          id: uid('fill_rcbw'), chapter: 9, tier: 3, formulaId: 'ch9_rc',
          dynamic: true, fillIn: true, unit: 'MHz', expected: B, tolerance: 0.02,
          displayAnswer: `${fmt(B)} MHz`,
          prompt: `[Phần 2 · Điền đáp án] Hệ thống truyền thông băng gốc có tốc độ ký hiệu $R = ${R}\\text{ Mbaud}$ dùng bộ lọc Raised Cosine với hệ số cuốn $\\alpha = ${alpha}$. Tính băng thông chiếm dụng $B$:`,
          feedback: {
            why: `$$B = \\frac{1 + \\alpha}{2}\\,R = \\frac{1 + ${alpha}}{2}\\cdot ${R} = ${fmt(B)}\\text{ MHz}$$`,
            trap: 'Quên chia $2$ cho hệ thống băng gốc!',
            hook: 'Băng gốc RC/RRC: $B = \\dfrac{1+\\alpha}{2}R$.'
          }
        };
      },
      // Fill 4: Hiệu suất phổ m-PAM / m-PSK dùng RRC
      () => {
        const k = pick([2, 3, 4]);
        const m = Math.pow(2, k);
        const alpha = pick([0.25, 0.5, 1]);
        const isPam = Math.random() < 0.5;
        const eta = Number(((isPam ? 2 * k : k) / (1 + alpha)).toFixed(2));
        const modName = isPam ? `$${m}$-PAM (băng gốc)` : `$${m}$-PSK (thông dải)`;
        return {
          id: uid('fill_eta'), chapter: isPam ? 10 : 11, tier: 4,
          formulaId: isPam ? 'ch10_mpam_bw' : 'ch11_mpsk_dmin',
          dynamic: true, fillIn: true, unit: 'bps/Hz', expected: eta, tolerance: 0.02,
          displayAnswer: `${fmt(eta)} bps/Hz`,
          prompt: `[Phần 2 · Điền đáp án] Tính hiệu suất sử dụng phổ $\\eta$ của điều chế ${modName} sử dụng bộ lọc RRC có hệ số cuốn $\\alpha = ${alpha}$ (làm tròn $2$ chữ số thập phân):`,
          feedback: {
            why: `$$k = \\log_2 ${m} = ${k} \\implies \\eta = \\frac{${isPam ? '2k' : 'k'}}{1 + \\alpha} = \\frac{${isPam ? 2 * k : k}}{${1 + alpha}} = ${fmt(eta)}\\text{ bps/Hz}$$`,
            trap: 'Nhầm hệ số $2$ giữa PAM (băng gốc) và PSK (thông dải)!',
            hook: 'PAM băng gốc: $\\dfrac{2k}{1+\\alpha}$ · PSK thông dải: $\\dfrac{k}{1+\\alpha}$.'
          }
        };
      },
      // Fill 5: Năng lượng trung bình m-PAM
      () => {
        const m = pick([4, 8]);
        const alpha = pick([1, 2, 3]);
        const es = ((m * m - 1) / 3) * alpha * alpha;
        return {
          id: uid('fill_mpam_es'), chapter: 10, tier: 3, formulaId: 'ch10_mpam_energy',
          dynamic: true, fillIn: true, unit: 'J', expected: es, tolerance: 0.01,
          displayAnswer: `${es} J`,
          prompt: `[Phần 2 · Điền đáp án] Điều chế $${m}$-PAM đối xứng có mức biên độ $\\alpha = ${alpha}$ ($d_{\\min} = ${2 * alpha}$). Tính năng lượng trung bình mỗi ký hiệu $E_s$:`,
          feedback: {
            why: `$$E_s = \\frac{m^2 - 1}{3}\\alpha^2 = \\frac{${m}^2 - 1}{3}\\cdot ${alpha}^2 = ${es}\\text{ J}$$`,
            trap: 'Quên chia $3$ hoặc chia nhầm cho $k$ (tính sang $E_b$).',
            hook: '$m$-PAM: $E_s = \\dfrac{m^2-1}{3}\\alpha^2$.'
          }
        };
      },
      // Fill 6: Tính SNR tuyến tính từ P (mW), B (MHz), N0 (W/Hz)
      () => {
        const B = pick([5, 10, 20]);
        const snr = pick([8, 10, 20, 25, 50]);
        const pMw = snr * B;
        return {
          id: uid('fill_snr'), chapter: 1, tier: 4, formulaId: 'ch1_snr_db',
          dynamic: true, fillIn: true, unit: '(tuyến tính)', expected: snr, tolerance: 0.01,
          displayAnswer: `${snr}`,
          prompt: `[Phần 2 · Điền đáp án] Kênh AWGN có băng thông $B = ${B}\\text{ MHz}$, công suất tín hiệu $P = ${pMw}\\text{ mW}$, mật độ phổ công suất nhiễu $N_0 = 10^{-9}\\text{ W/Hz}$. Tính tỉ số $\\mathrm{SNR}$ (giá trị tuyến tính):`,
          feedback: {
            why: `$$\\mathrm{SNR} = \\frac{P}{B N_0} = \\frac{${pMw}\\times 10^{-3}}{(${B}\\times 10^6)\\times 10^{-9}} = ${snr}$$`,
            trap: 'Quên nhân $B$ với $N_0$ hoặc quên đổi $\\text{mW} \\to \\text{W}$!',
            hook: '$\\mathrm{SNR} = \\dfrac{P}{B N_0}$.'
          }
        };
      }
    ];

    return shuffle(fillGenerators).slice(0, count).map(fn => fn());
  };
})();
