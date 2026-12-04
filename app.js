// IT4593 LAB — Core Application Logic (DENIA LABORATORY Design System)
(() => {
  const $ = s => document.querySelector(s);
  const $$ = s => [...document.querySelectorAll(s)];
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const shuffle = a => {
    const arr = [...a];
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  };

  const CHAPTERS = window.IT4593_CHAPTERS || [];
  const FORMULAS = window.IT4593_FORMULAS || [];
  const QUIZ_BANK = window.IT4593_QUIZ || [];
  const TIERS = window.IT4593_TIERS || {};

  // ================= AUDIO EFFECTS (Web Audio API) =================
  let audioCtx = null;
  let effectsOn = true;
  function playTone(ok) {
    if (!effectsOn) return;
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      if (!audioCtx) audioCtx = new AC();
      if (audioCtx.state === 'suspended') audioCtx.resume();
      const now = audioCtx.currentTime;
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      if (ok) {
        osc.type = 'sine';
        osc.frequency.setValueAtTime(587.33, now);
        osc.frequency.exponentialRampToValueAtTime(880, now + 0.11);
        gain.gain.setValueAtTime(0.08, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.24);
        osc.start(now);
        osc.stop(now + 0.25);
      } else {
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(240, now);
        osc.frequency.exponentialRampToValueAtTime(165, now + 0.16);
        gain.gain.setValueAtTime(0.09, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.26);
        osc.start(now);
        osc.stop(now + 0.27);
      }
    } catch {}
  }

  // Hook into music.js soundToggle effects toggle
  const soundBtn = $('#soundToggle');
  if (soundBtn) {
    soundBtn.setAttribute('aria-pressed', 'true');
    soundBtn.onclick = () => {
      effectsOn = !effectsOn;
      soundBtn.setAttribute('aria-pressed', String(effectsOn));
    };
  }

  // ================= KATEX RENDERER =================
  function renderMathHTML(latex, displayMode = true) {
    if (window.katex && typeof window.katex.renderToString === 'function') {
      try {
        return window.katex.renderToString(latex, {
          displayMode,
          throwOnError: false,
          strict: false
        });
      } catch {}
    }
    return `<code>${esc(latex)}</code>`;
  }

  // ================= LOCAL STORAGE & PROFILES =================
  const STORE = 'it4593-lab-v1:';
  const readLocal = (k, fb) => { try { return JSON.parse(localStorage.getItem(STORE + k)) ?? fb; } catch { return fb; } };
  const writeLocal = (k, v) => { try { localStorage.setItem(STORE + k, JSON.stringify(v)); } catch {} };

  const freshProfile = () => ({
    mistakes: [],       // question IDs answered wrong
    mastered: {},       // formulaId -> { n, c }
    qHistory: {},       // questionId -> { n, c }
    totalAnswered: 0,
    totalCorrect: 0,
    bestStreak: 0,
    updatedAt: Date.now()
  });

  let profiles = readLocal('profiles', [{ id: 'guest', name: 'Khách' }]);
  if (!Array.isArray(profiles) || !profiles.length) profiles = [{ id: 'guest', name: 'Khách' }];
  let activeProfileId = readLocal('activeProfile', profiles[0].id);
  let profile = { ...freshProfile(), ...readLocal('profile:' + activeProfileId, freshProfile()) };

  function saveProfile() {
    profile.updatedAt = Date.now();
    writeLocal('profile:' + activeProfileId, profile);
  }

  function updateAccountUI() {
    const p = profiles.find(x => x.id === activeProfileId) || profiles[0];
    $('#accountButton').innerHTML = `<span class="avatar">✦</span> Hồ sơ · ${esc(p.name)}`;
    const sel = $('#profileSelect');
    if (sel) {
      sel.innerHTML = profiles.map(x => `<option value="${esc(x.id)}">${esc(x.name)}</option>`).join('');
      sel.value = activeProfileId;
    }
  }

  // ================= THEME & SIDEBAR =================
  const root = document.documentElement;
  function applyTheme(t) {
    if (t === 'dark') {
      root.setAttribute('data-theme', 'dark');
      $('#themeToggle').textContent = '☀';
      $('meta[name="theme-color"]')?.setAttribute('content', '#15191f');
    } else {
      root.removeAttribute('data-theme');
      $('#themeToggle').textContent = '☾';
      $('meta[name="theme-color"]')?.setAttribute('content', '#f8f6f0');
    }
    writeLocal('theme', t);
  }
  applyTheme(readLocal('theme', 'light'));
  $('#themeToggle').onclick = () => applyTheme(root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark');

  const menuToggle = $('#menuToggle');
  const mainMenu = $('#mainMenu');
  const shell = $('.shell');
  function setMenuOpen(open) {
    mainMenu.hidden = !open;
    shell.classList.toggle('menuOpen', open);
    menuToggle.setAttribute('aria-expanded', String(open));
  }
  menuToggle.onclick = () => setMenuOpen(mainMenu.hidden);
  // Default open on wide desktop
  if (window.innerWidth > 1050) setMenuOpen(true);

  // ================= HERO CAROUSEL DECK =================
  const heroTrack = $('#heroTrack');
  const heroDots = $$('.heroDot');
  let heroIndex = 0;
  function goHeroSlide(idx) {
    heroIndex = (idx + 3) % 3;
    heroTrack.scrollTo({ left: heroTrack.clientWidth * heroIndex, behavior: 'smooth' });
    heroDots.forEach((d, i) => {
      d.classList.toggle('active', i === heroIndex);
      d.setAttribute('aria-selected', String(i === heroIndex));
    });
  }
  $('#heroPrev').onclick = () => goHeroSlide(heroIndex - 1);
  $('#heroNext').onclick = () => goHeroSlide(heroIndex + 1);
  heroDots.forEach(d => d.onclick = () => goHeroSlide(Number(d.dataset.heroSlide)));
  heroTrack.addEventListener('scroll', () => {
    if (!heroTrack.clientWidth) return;
    const i = Math.round(heroTrack.scrollLeft / heroTrack.clientWidth);
    if (i !== heroIndex && i >= 0 && i < 3) {
      heroIndex = i;
      heroDots.forEach((d, idx) => d.classList.toggle('active', idx === heroIndex));
    }
  }, { passive: true });

  // ================= APP STATE =================
  let mode = 'home';
  let filterTier = 'all';
  let filterChapter = 'all';
  let filterFormulaId = null;

  let queue = [];
  let pos = 0;
  let score = 0;
  let answered = 0;
  let streak = 0;
  let sessionMissed = [];
  let locked = false;
  let hintShown = false;
  let currentOptions = []; // shuffled options for current question

  // Exam timer state
  let examTimerId = null;
  let examSecondsLeft = 0;
  let examAnswers = []; // { q, chosenIdx, isCorrect }

  function clearExamTimer() {
    if (examTimerId) {
      clearInterval(examTimerId);
      examTimerId = null;
    }
  }

  const SECTION_META = {
    home:     ['IT4593 · HUST', 'Nhập môn Kỹ thuật Truyền thông', 'Làm trắc nghiệm trước, ngộ bản chất dần qua phản hồi 3 dòng.'],
    quiz:     ['QUIZ 4 TẦNG', 'Luyện Quiz Công thức', 'Nhớ mặt chữ → Hiểu biến số → Thế số nhanh → Săn bẫy HUST.'],
    traps:    ['BẪY THI HUST', 'Đấu trường Săn bẫy HUST', 'Trị dứt điểm các bẫy mất điểm kinh điển trong đề GK & CK.'],
    dynamic:  ['THẾ SỐ ĐỘNG', 'Thế số vô hạn (Chống học vẹt)', 'Mỗi lượt chơi sinh ngẫu nhiên bộ số mới cho Shannon, Nyquist, E/P, PAM/PSK, σ².'],
    exam:     ['PHÒNG THI THỬ', 'Thi thử GK / CK IT4593 (20 phút)', '20 câu trộn chuẩn cấu trúc đề thi thật · Chấm điểm & chẩn đoán chương yếu.'],
    review:   ['PHỤC HỒI TRÍ NHỚ', 'Ôn lại các câu đã sai', 'Luyện lại những câu bạn từng làm nhầm cho đến khi trả lời đúng hoàn toàn.'],
    chapters: ['12 CHƯƠNG IT4593', 'Bộ 12 Chương Học Tập', 'Chọn bất kỳ chương nào để luyện Quiz chuyên sâu cho chương đó.'],
    vault:    ['FORMULA VAULT', 'Kho 100% Công thức IT4593', 'Tra cứu công thức KaTeX kèm bản chất 1 câu, mẹo nhớ 5 giây và chế độ che Flashcard.'],
    progress: ['JOURNEY RECORDS', 'Bản đồ Tiến độ & Thành thạo', 'Theo dõi tỷ lệ thuộc công thức và bấm vào từng ô để luyện riêng.']
  };

  // ================= POPULATE DROPDOWNS =================
  function initSelects() {
    const chOpts = `<option value="all">Tất cả 12 chương</option>` +
      CHAPTERS.map(c => `<option value="${c.id}">${esc(c.title)}</option>`).join('');
    $('#quizChapterSelect').innerHTML = chOpts;
    $('#vaultChapter').innerHTML = chOpts;
    $('#headerCount').textContent = `${FORMULAS.length} công thức · ${QUIZ_BANK.length}+ quiz`;
  }

  // ================= NAVIGATION =================
  function setMode(nextMode, opts = {}) {
    clearExamTimer();
    mode = nextMode;
    if (opts.chapter !== undefined) filterChapter = String(opts.chapter);
    if (opts.tier !== undefined) filterTier = String(opts.tier);
    filterFormulaId = opts.formulaId || null;

    // Update active sidebar button
    $$('#mainMenu [data-mode]').forEach(b => b.classList.toggle('active', b.dataset.mode === mode));

    // Update intro heading
    const [code, title, sub] = SECTION_META[mode] || SECTION_META.home;
    $('#sectionCode').textContent = code;
    $('#sectionTitle').textContent = opts.customTitle || title;
    $('#sectionSubtitle').textContent = opts.customSub || sub;

    // Toggle panels
    const isStudy = ['quiz', 'traps', 'dynamic', 'exam', 'review'].includes(mode);
    $('#homePanel').classList.toggle('hidden', mode !== 'home');
    $('#roundStats').classList.toggle('hidden', !isStudy);
    $('#study').classList.toggle('hidden', !isStudy);
    $('#setList').classList.toggle('hidden', mode !== 'chapters');
    $('#vaultTools').classList.toggle('hidden', mode !== 'vault');
    $('#vaultList').classList.toggle('hidden', mode !== 'vault');
    $('#progressPanel').classList.toggle('hidden', mode !== 'progress');

    // Close menu on mobile after navigation
    if (window.innerWidth <= 760) setMenuOpen(false);

    if (mode === 'home') {
      renderHome();
    } else if (isStudy) {
      setupStudyMode();
    } else if (mode === 'chapters') {
      renderChapters();
    } else if (mode === 'vault') {
      renderVault();
    } else if (mode === 'progress') {
      renderProgress();
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  // ================= HOME RENDER =================
  function getMasteredCount() {
    return FORMULAS.filter(f => (profile.mastered[f.id]?.c || 0) > 0).length;
  }

  function renderHome() {
    const masteredCount = getMasteredCount();
    const pct = FORMULAS.length ? Math.round((masteredCount / FORMULAS.length) * 100) : 0;
    const acc = profile.totalAnswered ? Math.round((profile.totalCorrect / profile.totalAnswered) * 100) : 0;
    const missCount = profile.mistakes.length;

    $('#homeMetrics').innerHTML = `
      <div class="stat">
        <small>Công thức đã làm đúng</small>
        <strong>${masteredCount}/${FORMULAS.length}</strong>
        <div class="minibar"><i style="width:${pct}%"></i></div>
      </div>
      <div class="stat">
        <small>Tỷ lệ chính xác</small>
        <strong>${acc}%</strong>
        <div class="minibar"><i style="width:${acc}%"></i></div>
      </div>
      <div class="stat">
        <small>Câu cần ôn lại</small>
        <strong>${missCount}</strong>
        <div class="minibar"><i style="width:${Math.min(100, missCount * 10)}%"></i></div>
      </div>
    `;

    $('#heroProgressStats').innerHTML = `
      <div class="heroMiniCard">
        <div class="heroMiniTop"><small>Độ phủ công thức (12 chương)</small><strong>${pct}%</strong></div>
        <div class="minibar"><i style="width:${pct}%"></i></div>
      </div>
      <div class="heroMiniCard">
        <div class="heroMiniTop"><small>Tổng số câu đã luyện</small><strong>${profile.totalAnswered}</strong></div>
        <div class="minibar"><i style="width:${Math.min(100, profile.totalAnswered * 2)}%"></i></div>
      </div>
      <div class="heroMiniCard">
        <div class="heroMiniTop"><small>Chuỗi đúng dài nhất (Combo)</small><strong>${profile.bestStreak} 🔥</strong></div>
      </div>
    `;

    const trapTotal = QUIZ_BANK.filter(q => q.tier === 4).length;
    const trapDone = QUIZ_BANK.filter(q => q.tier === 4 && (profile.qHistory[q.id]?.c || 0) > 0).length;
    const trapPct = trapTotal ? Math.round((trapDone / trapTotal) * 100) : 0;

    $('#heroReviewStats').innerHTML = `
      <div class="heroMiniCard">
        <div class="heroMiniTop"><small>Bẫy HUST đã vượt qua</small><strong>${trapDone}/${trapTotal}</strong></div>
        <div class="minibar"><i style="width:${trapPct}%"></i></div>
      </div>
      <div class="heroMiniCard">
        <div class="heroMiniTop"><small>Câu sai đang chờ phục thù</small><strong>${missCount}</strong></div>
      </div>
    `;
  }

  // ================= STUDY / QUIZ ENGINE =================
  function setupStudyMode() {
    const showFilters = mode === 'quiz' && !filterFormulaId;
    $('#tierFilters').classList.toggle('hidden', !showFilters);
    $('#chapterFilterBox').classList.toggle('hidden', !showFilters);
    $('#hintBtn').classList.toggle('hidden', mode === 'exam');

    if (showFilters) {
      $$('#tierFilters .pill').forEach(p => p.classList.toggle('active', p.dataset.tier === filterTier));
      $('#quizChapterSelect').value = filterChapter;
    }

    if (mode === 'exam') {
      $('#asideDesc').innerHTML = 'Đề thi thử <b>20 câu trong 20 phút</b> (14 câu chuẩn + 6 câu thế số động). Hoàn thành toàn bộ để xem điểm và chẩn đoán chương yếu!';
      $('#thirdStatLabel').textContent = 'Thời gian còn lại';
      $('#reviewMissedBtn').disabled = true;
    } else {
      $('#asideDesc').innerHTML = 'Làm trắc nghiệm trước, đọc <b>Phản hồi 3 dòng</b> ngay sau mỗi câu để hiểu dần bản chất.';
      $('#thirdStatLabel').textContent = 'Câu cần ôn';
    }

    buildQueue();
  }

  function buildQueue() {
    clearExamTimer();
    let pool = [];
    if (mode === 'quiz') {
      pool = QUIZ_BANK.filter(q => {
        if (filterFormulaId) return q.formulaId === filterFormulaId;
        if (filterTier !== 'all' && String(q.tier) !== filterTier) return false;
        if (filterChapter !== 'all' && String(q.chapter) !== filterChapter) return false;
        return true;
      });
    } else if (mode === 'traps') {
      pool = QUIZ_BANK.filter(q => q.tier === 4);
    } else if (mode === 'dynamic') {
      pool = window.generateDynamicQuestions(12);
    } else if (mode === 'exam') {
      const staticPart = shuffle(QUIZ_BANK).slice(0, 14);
      const dynPart = window.generateDynamicQuestions(6);
      pool = shuffle([...staticPart, ...dynPart]);
      examSecondsLeft = 20 * 60;
      examAnswers = [];
      startExamTimer();
    } else if (mode === 'review') {
      pool = QUIZ_BANK.filter(q => profile.mistakes.includes(q.id));
    }

    queue = ($('#shuffle').checked && mode !== 'exam') ? shuffle(pool) : [...pool];
    pos = 0;
    score = 0;
    answered = 0;
    streak = 0;
    sessionMissed = [];
    locked = false;
    hintShown = false;
    renderQuestion();
  }

  function startExamTimer() {
    const updateClock = () => {
      const m = Math.floor(examSecondsLeft / 60);
      const s = examSecondsLeft % 60;
      $('#missed').innerHTML = `<span class="examTimer">${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}</span>`;
    };
    updateClock();
    examTimerId = setInterval(() => {
      examSecondsLeft--;
      if (examSecondsLeft <= 0) {
        clearExamTimer();
        pos = queue.length;
        renderEndScreen();
      } else {
        updateClock();
      }
    }, 1000);
  }

  function updateRoundStats() {
    $('#answered').textContent = `${answered}/${queue.length}`;
    $('#correct').textContent = streak >= 2 ? `${score} · ${streak}🔥` : String(score);
    if (mode !== 'exam') {
      $('#missed').textContent = String(sessionMissed.length);
      $('#reviewMissedBtn').disabled = sessionMissed.length === 0;
    }
    $('#counter').textContent = queue.length ? `CÂU ${Math.min(pos + 1, queue.length)} / ${queue.length}` : 'TRỐNG';
    $('#bar').style.width = `${queue.length ? (answered / queue.length) * 100 : 0}%`;
  }

  function renderQuestion() {
    updateRoundStats();
    $('#quickFormulaRef').classList.add('hidden');

    if (!queue.length) {
      $('#questionBadge').textContent = 'TRỐNG';
      $('#body').innerHTML = `
        <div class="end">
          <h2>${mode === 'review' ? '🎉 Không còn câu sai nào!' : 'Chưa có câu hỏi phù hợp bộ lọc'}</h2>
          <p class="caption">${mode === 'review' ? 'Bạn đã phục thù hết các câu sai. Hãy chuyển sang luyện Quiz hoặc Săn bẫy HUST!' : 'Hãy thử chọn "Tất cả" ở bộ lọc tầng hoặc chương bên phải.'}</p>
          <div class="actions" style="justify-content:center">
            <button class="primary" id="emptyGoQuiz">Luyện Quiz toàn bộ</button>
            <button class="secondary" id="emptyGoDyn">Thế số vô hạn</button>
          </div>
        </div>
      `;
      $('#emptyGoQuiz').onclick = () => { filterTier = 'all'; filterChapter = 'all'; setMode('quiz'); };
      $('#emptyGoDyn').onclick = () => setMode('dynamic');
      return;
    }

    if (pos >= queue.length) {
      renderEndScreen();
      return;
    }

    const q = queue[pos];
    locked = false;
    hintShown = false;

    const tierInfo = TIERS[q.tier] || { badge: 'QUIZ' };
    const badgeEl = $('#questionBadge');
    badgeEl.textContent = q.dynamic ? `CH.${q.chapter} · ĐỘNG` : `CH.${q.chapter} · ${tierInfo.badge}`;
    badgeEl.className = 'tierTag' + (q.dynamic ? ' dynamic' : q.tier === 4 ? ' tier4' : '');

    // Prepare options (shuffle if enabled)
    const indexed = q.options.map((opt, idx) => ({ ...opt, isCorrect: idx === q.correct }));
    currentOptions = $('#shuffle').checked ? shuffle(indexed) : indexed;
    const letters = ['A', 'B', 'C', 'D'];

    const mathStage = q.displayLatex ? `<div class="formulaStage">${renderMathHTML(q.displayLatex, true)}</div>` : '';

    $('#body').innerHTML = `
      <div class="questionBox">
        <h2>${esc(q.prompt)}</h2>
        ${mathStage}
      </div>
      <div id="hintSlot"></div>
      <div class="opts" id="optGrid">
        ${currentOptions.map((opt, i) => `
          <button type="button" class="option" data-idx="${i}">
            <span class="answerLetter">${letters[i]}</span>
            <span class="optBody">${opt.latex ? renderMathHTML(opt.latex, false) : esc(opt.text)}</span>
          </button>
        `).join('')}
      </div>
      <div id="feedbackSlot"></div>
      <div class="actions" id="nextRow" style="display:none">
        <button type="button" class="primary" id="nextBtn">${pos + 1 < queue.length ? 'Câu tiếp theo (Enter) ›' : 'Xem kết quả ›'}</button>
      </div>
    `;

    $$('#optGrid .option').forEach(btn => {
      btn.onclick = () => handleAnswer(Number(btn.dataset.idx));
    });
  }

  function showHint() {
    if (locked || hintShown || !queue[pos] || mode === 'exam') return;
    hintShown = true;
    const h = queue[pos].hint || 'Hãy để ý đơn vị và hệ số đặc trưng của công thức!';
    $('#hintSlot').innerHTML = `<div class="hintBanner"><b>💡 Gợi ý:</b> ${esc(h)}</div>`;
  }

  function handleAnswer(chosenIdx) {
    if (locked || pos >= queue.length) return;
    locked = true;

    const q = queue[pos];
    const chosen = currentOptions[chosenIdx];
    const isCorrect = !!chosen?.isCorrect;

    answered++;
    profile.totalAnswered++;
    if (isCorrect) {
      score++;
      streak++;
      profile.totalCorrect++;
      if (streak > profile.bestStreak) profile.bestStreak = streak;
      if (!q.dynamic) {
        profile.mistakes = profile.mistakes.filter(id => id !== q.id);
      }
    } else {
      streak = 0;
      sessionMissed.push(q);
      if (!q.dynamic && !profile.mistakes.includes(q.id)) {
        profile.mistakes.push(q.id);
      }
    }

    // Track formula & question mastery
    if (q.formulaId) {
      const m = profile.mastered[q.formulaId] || { n: 0, c: 0 };
      m.n++; if (isCorrect) m.c++;
      profile.mastered[q.formulaId] = m;
    }
    if (!q.dynamic) {
      const h = profile.qHistory[q.id] || { n: 0, c: 0 };
      h.n++; if (isCorrect) h.c++;
      profile.qHistory[q.id] = h;
    }
    saveProfile();
    updateRoundStats();

    if (mode === 'exam') {
      examAnswers.push({ q, chosen, isCorrect });
      pos++;
      renderQuestion();
      return;
    }

    playTone(isCorrect);

    // Highlight options
    $$('#optGrid .option').forEach((btn, i) => {
      btn.disabled = true;
      if (currentOptions[i].isCorrect) btn.classList.add('correct');
      else if (i === chosenIdx) btn.classList.add('wrong');
    });

    // Render 3-Line Micro-Explanation Feedback
    const fb = q.feedback || {};
    $('#feedbackSlot').innerHTML = `
      <div class="feedback3 ${isCorrect ? '' : 'bad'}">
        <div class="fbHead">${isCorrect ? '✓ Chính xác!' : '✕ Chưa đúng — Đọc 3 dòng này để nhớ luôn:'}</div>
        <div class="fbRow"><b>1. Vì sao đúng:</b> ${esc(fb.why || '')}</div>
        <div class="fbRow"><b>2. Bẫy cần né:</b> ${esc(fb.trap || '')}</div>
        <div class="fbRow"><b>3. Mẹo nhớ 5 giây:</b> ${esc(fb.hook || '')}</div>
      </div>
    `;

    // Show linked original formula in sidebar
    const linked = FORMULAS.find(f => f.id === q.formulaId);
    if (linked) {
      const ref = $('#quickFormulaRef');
      ref.classList.remove('hidden');
      ref.innerHTML = `
        <b>Công thức gốc · Ch.${linked.chapter}</b>
        <div style="color:var(--muted);margin-top:2px">${esc(linked.title)}</div>
        <div class="refMath">${renderMathHTML(linked.latex, true)}</div>
      `;
    }

    $('#nextRow').style.display = 'flex';
    $('#nextBtn').onclick = () => { pos++; renderQuestion(); };
  }

  function renderEndScreen() {
    clearExamTimer();
    const total = queue.length;
    const pct = total ? Math.round((score / total) * 100) : 0;

    let extraHtml = '';
    if (mode === 'exam') {
      // Diagnose weakest chapters
      const byCh = {};
      examAnswers.forEach(a => {
        const ch = a.q.chapter;
        byCh[ch] = byCh[ch] || { n: 0, c: 0 };
        byCh[ch].n++;
        if (a.isCorrect) byCh[ch].c++;
      });
      const weak = Object.entries(byCh)
        .filter(([, v]) => v.c < v.n)
        .sort((a, b) => (a[1].c / a[1].n) - (b[1].c / b[1].n));

      extraHtml = `
        <div style="text-align:left;margin-top:20px">
          <h3>Chẩn đoán kết quả thi thử</h3>
          ${weak.length
            ? `<p class="caption">Các chương bạn để mất điểm nhiều nhất:</p>` +
              weak.map(([ch, v]) => `<div class="sectionrow"><strong>Chương ${ch}</strong><span>Đúng ${v.c}/${v.n} câu</span></div>`).join('')
            : '<p class="success"><b>Xuất sắc! Bạn không sai chương nào trong đề thi thử này!</b></p>'}
          ${examAnswers.filter(a => !a.isCorrect).length ? `
            <h3 style="margin-top:18px">Xem lại nhanh các câu sai</h3>
            ${examAnswers.filter(a => !a.isCorrect).map(a => `
              <div class="feedback3 bad" style="margin-top:10px">
                <div class="fbHead">Ch.${a.q.chapter} · ${esc(a.q.prompt)}</div>
                <div class="fbRow"><b>Vì sao đúng:</b> ${esc(a.q.feedback?.why || '')}</div>
                <div class="fbRow"><b>Mẹo nhớ:</b> ${esc(a.q.feedback?.hook || '')}</div>
              </div>
            `).join('')}
          ` : ''}
        </div>
      `;
    }

    $('#body').innerHTML = `
      <div class="end">
        <h2>${pct >= 80 ? '🏆 Quá đỉnh!' : pct >= 50 ? '✨ Đang lên tay!' : '🔥 Cố thêm lượt nữa!'}</h2>
        <p style="font-size:20px;font-weight:750;margin:8px 0">Đúng ${score} / ${total} câu (${pct}%)</p>
        <p class="caption">${sessionMissed.length ? `Có ${sessionMissed.length} câu làm sai trong lượt này — bấm ôn lại ngay để khắc sâu!` : 'Không sai câu nào trong lượt này!'}</p>
        <div class="actions" style="justify-content:center;margin-top:16px">
          ${sessionMissed.length ? `<button class="primary" id="endRetryMissed">⟳ Ôn lại ${sessionMissed.length} câu vừa sai</button>` : ''}
          <button class="${sessionMissed.length ? 'secondary' : 'primary'}" id="endRestart">Làm lượt mới</button>
          <button class="secondary" id="endHome">Về Trang chủ</button>
        </div>
        ${extraHtml}
      </div>
    `;

    if ($('#endRetryMissed')) {
      $('#endRetryMissed').onclick = () => {
        if (mode === 'exam') mode = 'quiz';
        queue = shuffle(sessionMissed);
        pos = score = answered = streak = 0;
        sessionMissed = [];
        renderQuestion();
      };
    }
    $('#endRestart').onclick = buildQueue;
    $('#endHome').onclick = () => setMode('home');
  }

  // Review missed in current session
  $('#reviewMissedBtn').onclick = () => {
    if (!sessionMissed.length || mode === 'exam') return;
    queue = shuffle(sessionMissed);
    pos = score = answered = streak = 0;
    sessionMissed = [];
    renderQuestion();
  };

  // Quiz sidebar controls
  $$('#tierFilters .pill').forEach(p => {
    p.onclick = () => {
      filterTier = p.dataset.tier;
      $$('#tierFilters .pill').forEach(x => x.classList.toggle('active', x === p));
      buildQueue();
    };
  });
  $('#quizChapterSelect').onchange = e => {
    filterChapter = e.target.value;
    buildQueue();
  };
  $('#hintBtn').onclick = showHint;
  $('#restart').onclick = buildQueue;

  // Keyboard shortcuts: 1-4, Enter, H
  document.addEventListener('keydown', e => {
    if (!$('#study') || $('#study').classList.contains('hidden')) return;
    if (['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement?.tagName)) return;
    if (e.key >= '1' && e.key <= '4' && !locked) {
      const idx = Number(e.key) - 1;
      if (idx < currentOptions.length) handleAnswer(idx);
    } else if (e.key === 'Enter' && locked && mode !== 'exam') {
      const next = $('#nextBtn');
      if (next) next.click();
    } else if ((e.key === 'h' || e.key === 'H') && !locked) {
      showHint();
    }
  });

  // ================= 12 CHAPTERS STUDY DECK =================
  function renderChapters() {
    $('#setList').innerHTML = CHAPTERS.map(ch => {
      const chFormulas = FORMULAS.filter(f => f.chapter === ch.id);
      const chDone = chFormulas.filter(f => (profile.mastered[f.id]?.c || 0) > 0).length;
      const chQuizzes = QUIZ_BANK.filter(q => q.chapter === ch.id).length;
      return `
        <button type="button" class="studyDeck" data-open-ch="${ch.id}">
          <span class="studyDeckFace">
            <span class="studyDeckCover mathCover">${esc(ch.code)}</span>
            <strong>${esc(ch.short)}</strong>
            <small>${chFormulas.length} công thức · ${chQuizzes} quiz</small>
            <span class="tilebadge">${chDone}/${chFormulas.length} đã nhớ</span>
          </span>
        </button>
      `;
    }).join('');

    $$('#setList [data-open-ch]').forEach(btn => {
      btn.onclick = () => {
        const chId = Number(btn.dataset.openCh);
        const ch = CHAPTERS.find(c => c.id === chId);
        setMode('quiz', {
          chapter: chId,
          tier: 'all',
          customTitle: ch ? ch.title : `Chương ${chId}`,
          customSub: ch ? ch.desc : ''
        });
      };
    });
  }

  // ================= FORMULA VAULT (KHO CÔNG THỨC) =================
  let blindMode = false;

  function renderVault() {
    const q = ($('#vaultSearch').value || '').trim().toLowerCase();
    const ch = $('#vaultChapter').value;
    const tag = $('#vaultTag').value;

    const list = FORMULAS.filter(f => {
      if (ch !== 'all' && String(f.chapter) !== ch) return false;
      if (tag !== 'all' && !(f.tags || []).includes(tag)) return false;
      if (q) {
        const hay = `${f.title} ${f.code} ${f.latex} ${f.vars} ${f.intuition} ${f.hook} ${f.trap}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    $('#vaultCount').textContent = `Hiển thị ${list.length}/${FORMULAS.length} nhóm công thức`;

    if (!list.length) {
      $('#vaultList').innerHTML = `<div class="card empty"><p class="caption">Không tìm thấy công thức nào khớp với bộ lọc.</p></div>`;
      return;
    }

    $('#vaultList').innerHTML = list.map(f => {
      const m = profile.mastered[f.id];
      const statusBadge = m?.c > 0
        ? `<span class="tilebadge" style="background:color-mix(in srgb,var(--green) 16%,transparent);color:var(--green)">✓ Đã nhớ (${m.c}/${m.n})</span>`
        : `<span class="tilebadge">Chưa luyện</span>`;
      const hasQuiz = QUIZ_BANK.some(x => x.formulaId === f.id);
      return `
        <article class="formulaCard">
          <div class="fcTop">
            <span class="fcCh">Chương ${f.chapter}</span>
            ${statusBadge}
          </div>
          <h3 class="fcTitle">${esc(f.title)}</h3>
          <div class="fcMath ${blindMode ? 'blind' : ''}" data-reveal-math title="Bấm để xem/che công thức">
            ${renderMathHTML(f.latex, true)}
          </div>
          <div class="fcMeta"><b>Biến &amp; Đơn vị:</b> ${esc(f.vars)}</div>
          <div class="fcMeta"><b>Bản chất 1 câu:</b> ${esc(f.intuition)}</div>
          <div class="fcMeta"><b>Mẹo nhớ 5 giây:</b> ${esc(f.hook)}</div>
          ${f.trap ? `<div class="fcTrap"><b>⚡ Bẫy HUST:</b> ${esc(f.trap)}</div>` : ''}
          <div class="fcFoot">
            <small class="caption">${(f.tags || []).map(t => '#' + t).join(' ')}</small>
            ${hasQuiz ? `<button type="button" class="secondary" data-practice-formula="${esc(f.id)}">Luyện Quiz ›</button>` : ''}
          </div>
        </article>
      `;
    }).join('');

    $$('#vaultList [data-reveal-math]').forEach(box => {
      box.onclick = () => {
        if (box.classList.contains('blind')) box.classList.toggle('revealed');
      };
    });
    $$('#vaultList [data-practice-formula]').forEach(btn => {
      btn.onclick = () => {
        const fid = btn.dataset.practiceFormula;
        const f = FORMULAS.find(x => x.id === fid);
        setMode('quiz', {
          formulaId: fid,
          customTitle: f ? `Ôn riêng · ${f.title}` : 'Ôn công thức',
          customSub: 'Luyện tập trung các câu trắc nghiệm xoay quanh công thức này.'
        });
      };
    });
  }

  $('#vaultSearch').oninput = renderVault;
  $('#vaultChapter').onchange = renderVault;
  $('#vaultTag').onchange = renderVault;
  $('#blindToggle').onclick = () => {
    blindMode = !blindMode;
    $('#blindToggle').setAttribute('aria-pressed', String(blindMode));
    $('#blindToggle').textContent = blindMode ? '👁 Đang che công thức' : '🙈 Che công thức';
    $('#blindToggle').className = blindMode ? 'primary' : 'secondary';
    renderVault();
  };

  // ================= PROGRESS PANEL (JOURNEY RAIL) =================
  function renderProgress() {
    const masteredCount = getMasteredCount();
    const acc = profile.totalAnswered ? Math.round((profile.totalCorrect / profile.totalAnswered) * 100) : 0;

    $('#progressPanel').innerHTML = `
      <h2>Tiến độ học tập IT4593</h2>
      <div class="progressgrid">
        <div class="stat"><small>Công thức đã trả lời đúng</small><strong>${masteredCount}/${FORMULAS.length}</strong></div>
        <div class="stat"><small>Tổng lượt trả lời</small><strong>${profile.totalAnswered}</strong></div>
        <div class="stat"><small>Tỷ lệ chính xác</small><strong>${acc}%</strong></div>
      </div>

      <h3>Bản đồ Công thức (Journey Rail)</h3>
      <p class="caption">Mỗi ô màu xanh lá là một công thức bạn đã trả lời đúng ít nhất một lần. Bấm vào ô bất kỳ để xem hoặc luyện công thức đó.</p>
      <div class="journeyrail">
        ${FORMULAS.map(f => {
          const done = (profile.mastered[f.id]?.c || 0) > 0;
          return `<button type="button" class="journeypoint mathPoint ${done ? 'done' : ''}" data-jp="${esc(f.id)}" title="Ch.${f.chapter}: ${esc(f.title)}">${esc(f.code)}</button>`;
        }).join('')}
      </div>

      <h3>Tiến độ chi tiết từng chương</h3>
      ${CHAPTERS.map(ch => {
        const list = FORMULAS.filter(f => f.chapter === ch.id);
        const done = list.filter(f => (profile.mastered[f.id]?.c || 0) > 0).length;
        return `<div class="sectionrow"><strong>${esc(ch.title)}</strong><span>Đã nhớ ${done}/${list.length} công thức</span></div>`;
      }).join('')}
    `;

    $$('#progressPanel [data-jp]').forEach(btn => {
      btn.onclick = () => {
        const fid = btn.dataset.jp;
        const hasQuiz = QUIZ_BANK.some(q => q.formulaId === fid);
        if (hasQuiz) {
          const f = FORMULAS.find(x => x.id === fid);
          setMode('quiz', { formulaId: fid, customTitle: `Ôn riêng · ${f.title}` });
        } else {
          $('#vaultSearch').value = FORMULAS.find(x => x.id === fid)?.title || '';
          setMode('vault');
        }
      };
    });
  }

  // ================= ACCOUNT DIALOG =================
  const accDialog = $('#accountDialog');
  $('#accountButton').onclick = () => { updateAccountUI(); accDialog.showModal(); };
  $('#closeAccount').onclick = () => accDialog.close();
  $('#profileSelect').onchange = e => {
    activeProfileId = e.target.value;
    writeLocal('activeProfile', activeProfileId);
    profile = { ...freshProfile(), ...readLocal('profile:' + activeProfileId, freshProfile()) };
    updateAccountUI();
    setMode(mode);
  };
  $('#localForm').onsubmit = e => {
    e.preventDefault();
    const name = $('#profileName').value.trim();
    if (!name) return;
    const id = 'p_' + Date.now().toString(36);
    profiles.push({ id, name });
    writeLocal('profiles', profiles);
    activeProfileId = id;
    writeLocal('activeProfile', id);
    profile = freshProfile();
    saveProfile();
    $('#profileName').value = '';
    updateAccountUI();
    setMode(mode);
  };
  $('#exportDataBtn').onclick = () => {
    const blob = new Blob([JSON.stringify({ profiles, activeProfileId, profile }, null, 2)], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `it4593-lab-backup-${activeProfileId}.json`;
    a.click();
    URL.revokeObjectURL(a.href);
  };
  $('#resetProgressBtn').onclick = () => {
    if (!confirm('Xóa toàn bộ tiến độ của hồ sơ hiện tại?')) return;
    profile = freshProfile();
    saveProfile();
    accDialog.close();
    setMode(mode);
  };

  // ================= WIRE GLOBAL BUTTONS =================
  $$('[data-go]').forEach(btn => {
    btn.onclick = () => setMode(btn.dataset.go);
  });
  $$('#mainMenu [data-mode]').forEach(btn => {
    btn.onclick = () => setMode(btn.dataset.mode);
  });

  // ================= BOOT =================
  initSelects();
  updateAccountUI();
  setMode('home');

  // Re-render once KaTeX finishes loading if deferred script arrived later
  window.addEventListener('load', () => {
    if (mode === 'vault') renderVault();
    else if (['quiz', 'traps', 'dynamic', 'exam', 'review'].includes(mode) && !locked) renderQuestion();
  });
})();
