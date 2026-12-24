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
  const THEORY_PARTS = window.IT4593_THEORY_PARTS || [];
  const THEORY_BANK = window.IT4593_THEORY || [];
  const STATIC_Q_MAP = new Map([...QUIZ_BANK, ...THEORY_BANK].map(q => [q.id, q]));

  function serializeQuestion(q) {
    if (q && !q.dynamic && !q.fillIn && !q.direction && STATIC_Q_MAP.has(q.id)) {
      return q.id;
    }
    return q;
  }

  function serializeQuestionList(arr) {
    if (!Array.isArray(arr)) return [];
    return arr.map(serializeQuestion);
  }

  function hydrateQuestion(item) {
    if (typeof item === 'string') return STATIC_Q_MAP.get(item) || null;
    if (item && typeof item === 'object') {
      if (!item.dynamic && !item.fillIn && !item.direction && STATIC_Q_MAP.has(item.id)) {
        return STATIC_Q_MAP.get(item.id);
      }
      return item;
    }
    return null;
  }

  function hydrateQuestionList(arr) {
    if (!Array.isArray(arr)) return [];
    return arr.map(hydrateQuestion).filter(Boolean);
  }

  function compactChapterRounds(rounds) {
    const out = {};
    if (!rounds || typeof rounds !== 'object') return out;
    for (const [k, r] of Object.entries(rounds)) {
      if (!r || typeof r !== 'object' || !Array.isArray(r.queue) || !r.queue.length) continue;
      const compactedQueue = serializeQuestionList(r.queue).filter(item => {
        if (typeof item === 'string') return STATIC_Q_MAP.has(item);
        return item && typeof item === 'object';
      });
      if (!compactedQueue.length) continue;
      const posNum = Math.max(0, Number(r.pos) || 0);
      if (posNum >= compactedQueue.length) continue;
      out[k] = {
        queue: compactedQueue,
        pos: posNum,
        score: Number(r.score) || 0,
        answered: Number(r.answered) || 0,
        streak: Number(r.streak) || 0,
        sessionMissed: serializeQuestionList(r.sessionMissed).filter(item => {
          if (typeof item === 'string') return STATIC_Q_MAP.has(item);
          return item && typeof item === 'object';
        }),
        updatedAt: Number(r.updatedAt) || 0
      };
    }
    return out;
  }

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

  // Render prose with inline LaTeX ($...$) and display LaTeX ($$...$$)
  function renderRichText(text) {
    const raw = String(text ?? '');
    if (!raw.includes('$')) return esc(raw);
    const parts = raw.split(/(\$\$[\s\S]+?\$\$|\$[^$\n]+?\$)/g);
    return parts.map(part => {
      if (part.startsWith('$$') && part.endsWith('$$') && part.length > 4) {
        return renderMathHTML(part.slice(2, -2), true);
      }
      if (part.startsWith('$') && part.endsWith('$') && part.length > 2) {
        return renderMathHTML(part.slice(1, -1), false);
      }
      return esc(part);
    }).join('');
  }

  // ================= LOCAL STORAGE, PROFILES & FIREBASE SYNC =================
  const STORE = 'it4593-lab-v1:';
  const DEFAULT_FIREBASE_CONFIG = {
    apiKey: "AIzaSyA5f87dViHuyIEqikIY7h4nwJEABcGl5zM",
    authDomain: "kanji-lab0707.firebaseapp.com",
    projectId: "kanji-lab0707",
    storageBucket: "kanji-lab0707.firebasestorage.app",
    messagingSenderId: "1010200816928",
    appId: "1:1010200816928:web:1fd4443afebdae19eafb45",
    measurementId: "G-19WSGWEB4R"
  };

  const readLocal = (k, fb) => { try { return JSON.parse(localStorage.getItem(STORE + k)) ?? fb; } catch { return fb; } };
  const writeLocal = (k, v) => { try { localStorage.setItem(STORE + k, JSON.stringify(v)); return true; } catch { return false; } };

  const freshProfile = () => ({
    mistakes: [],       // question IDs answered wrong
    mastered: {},       // formulaId -> { n, c }
    qHistory: {},       // questionId -> { n, c }
    chapterRounds: {},  // universal saved rounds (static questions compacted to IDs)
    activeExam: null,   // saved in-progress exam state { phase, queue, pos, score, answered, examAnswers, examFillAnswers, examMcqTotal, examFillTotal, secondsLeft, updatedAt }
    lastTheoryPart: 'all',
    theoryPrefs: { part: 'all', status: 'all', blind: false },
    totalAnswered: 0,
    totalCorrect: 0,
    bestStreak: 0,
    updatedAt: 0
  });

  let profiles = readLocal('profiles', [{ id: 'guest', name: 'Khách' }]);
  if (!Array.isArray(profiles) || !profiles.length) profiles = [{ id: 'guest', name: 'Khách' }];
  let activeProfileId = readLocal('activeProfile', profiles[0].id);
  let activeKey = 'profile:' + activeProfileId;
  let profile = null;

  // Firebase cloud state
  let cloud = null;
  let cloudPromise = null;
  let cloudUser = null;
  let cloudReady = false;
  let cloudBusy = false;
  let cloudStatus = '';
  let cloudStorageMode = 'subcol'; // 'subcol' (users/{uid}/it4593/progress) | 'merged' (users/{uid}.it4593State)
  let loginPending = false;
  let pendingFacebook = null;
  let saveTimer = null;

  function linkNotice(msg) {
    const el = $('#linkNotice');
    if (!el) return;
    el.textContent = msg;
    el.hidden = !msg;
  }

  function canLinkFacebook(user) {
    return !!user?.providerData?.some(p => p.providerId === 'google.com')
      && !user.providerData.some(p => p.providerId === 'facebook.com');
  }

  function sanitizeProfile(p) {
    const base = freshProfile();
    if (!p || typeof p !== 'object') return base;
    const rawPrefs = p.theoryPrefs && typeof p.theoryPrefs === 'object' ? p.theoryPrefs : {};
    const validStatus = ['all', 'new', 'done', 'missed'];
    const validParts = ['all', ...THEORY_PARTS.map(pt => String(pt.id))];
    const lastPart = validParts.includes(String(p.lastTheoryPart ?? 'all')) ? String(p.lastTheoryPart ?? 'all') : 'all';
    return {
      mistakes: Array.isArray(p.mistakes) ? [...new Set(p.mistakes.filter(x => typeof x === 'string'))] : [],
      mastered: p.mastered && typeof p.mastered === 'object' ? p.mastered : {},
      qHistory: p.qHistory && typeof p.qHistory === 'object' ? p.qHistory : {},
      chapterRounds: compactChapterRounds(p.chapterRounds),
      activeExam: p.activeExam && typeof p.activeExam === 'object' ? p.activeExam : null,
      lastTheoryPart: lastPart,
      theoryPrefs: {
        part: validParts.includes(String(rawPrefs.part ?? 'all')) ? String(rawPrefs.part ?? 'all') : 'all',
        status: validStatus.includes(String(rawPrefs.status ?? 'all')) ? String(rawPrefs.status ?? 'all') : 'all',
        blind: !!rawPrefs.blind
      },
      totalAnswered: Number(p.totalAnswered) || 0,
      totalCorrect: Number(p.totalCorrect) || 0,
      bestStreak: Number(p.bestStreak) || 0,
      updatedAt: Number(p.updatedAt) || 0
    };
  }
  profile = sanitizeProfile(readLocal(activeKey, freshProfile()));

  function mergeProfiles(base, incoming) {
    const a = sanitizeProfile(base);
    const b = sanitizeProfile(incoming);
    const mergeStatsMap = (m1, m2) => {
      const out = { ...m1 };
      for (const [k, v] of Object.entries(m2)) {
        if (!v || typeof v !== 'object') continue;
        const prev = out[k];
        if (!prev || typeof prev !== 'object') {
          out[k] = { n: Number(v.n) || 0, c: Number(v.c) || 0 };
        } else {
          out[k] = {
            n: Math.max(Number(prev.n) || 0, Number(v.n) || 0),
            c: Math.max(Number(prev.c) || 0, Number(v.c) || 0)
          };
        }
      }
      return out;
    };
    const mergedRounds = { ...a.chapterRounds };
    for (const [rk, rv] of Object.entries(b.chapterRounds)) {
      if (!mergedRounds[rk] || (Number(rv.updatedAt) || 0) >= (Number(mergedRounds[rk].updatedAt) || 0)) {
        mergedRounds[rk] = rv;
      }
    }
    const newer = b.updatedAt >= a.updatedAt ? b : a;
    const mergedMistakes = new Set([...a.mistakes, ...b.mistakes]);
    for (const [qid, bv] of Object.entries(b.qHistory)) {
      const av = a.qHistory[qid];
      if (b.updatedAt >= a.updatedAt && (bv?.c || 0) > (av?.c || 0)) {
        mergedMistakes.delete(qid);
      }
    }
    return {
      mistakes: [...mergedMistakes],
      mastered: mergeStatsMap(a.mastered, b.mastered),
      qHistory: mergeStatsMap(a.qHistory, b.qHistory),
      chapterRounds: mergedRounds,
      activeExam: newer.activeExam || a.activeExam || b.activeExam,
      lastTheoryPart: newer.lastTheoryPart || 'all',
      theoryPrefs: newer.theoryPrefs || { part: 'all', status: 'all', blind: false },
      totalAnswered: Math.max(a.totalAnswered, b.totalAnswered),
      totalCorrect: Math.max(a.totalCorrect, b.totalCorrect),
      bestStreak: Math.max(a.bestStreak, b.bestStreak),
      updatedAt: Math.max(a.updatedAt, b.updatedAt, Date.now())
    };
  }

  function saveProfile() {
    profile.updatedAt = Date.now();
    if (!writeLocal(activeKey, profile)) {
      cloudStatus = 'Không thể lưu vào bộ nhớ trình duyệt.';
      updateAccountUI();
    }
    if (cloudUser && cloudReady && activeKey === 'cloud:' + cloudUser.uid) {
      clearTimeout(saveTimer);
      saveTimer = setTimeout(pushCloud, 500);
    }
  }

  function flushPendingSave() {
    writeLocal(activeKey, profile);
    if (saveTimer && cloudUser && cloudReady && activeKey === 'cloud:' + cloudUser.uid) {
      clearTimeout(saveTimer);
      saveTimer = null;
      pushCloud();
    }
  }
  window.addEventListener('pagehide', flushPendingSave);
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'hidden') flushPendingSave();
  });

  async function pushCloud() {
    if (!cloudUser || !cloudReady || !cloud) return;
    const u = cloudUser;
    const state = JSON.parse(JSON.stringify(profile));
    const subRef = cloud.db.doc(cloud.firestore, 'users', u.uid, 'it4593', 'progress');
    const rootRef = cloud.db.doc(cloud.firestore, 'users', u.uid);
    try {
      if (cloudStorageMode === 'subcol') {
        try {
          await cloud.db.setDoc(subRef, { state });
        } catch (subErr) {
          if (subErr?.code === 'permission-denied') {
            cloudStorageMode = 'merged';
            await cloud.db.setDoc(rootRef, { it4593State: state }, { merge: true });
          } else {
            throw subErr;
          }
        }
      } else {
        await cloud.db.setDoc(rootRef, { it4593State: state }, { merge: true });
      }
      if (cloudUser?.uid === u.uid) {
        cloudStatus = 'Đã đồng bộ lên Cloud lúc ' + new Date().toLocaleTimeString('vi-VN');
        updateAccountUI();
      }
    } catch (e) {
      console.error('Lỗi đồng bộ Firebase IT4593:', e);
      if (cloudUser?.uid === u.uid) {
        cloudStatus = e.code === 'permission-denied'
          ? 'Firestore từ chối quyền ghi (permission-denied). Kiểm tra Firestore Rules.'
          : 'Lỗi đồng bộ: ' + (e.message || e.code);
        updateAccountUI();
      }
    }
  }

  async function connectFirebase(cfg) {
    if (cloud) return cloud;
    if (cloudPromise) return cloudPromise;
    cloudPromise = (async () => {
      const [appMod, authMod, dbMod] = await Promise.all([
        import('https://www.gstatic.com/firebasejs/11.10.0/firebase-app.js'),
        import('https://www.gstatic.com/firebasejs/11.10.0/firebase-auth.js'),
        import('https://www.gstatic.com/firebasejs/11.10.0/firebase-firestore.js')
      ]);
      const fbApp = appMod.getApps().length ? appMod.getApp() : appMod.initializeApp(cfg);
      cloud = {
        auth: authMod,
        db: dbMod,
        instance: authMod.getAuth(fbApp),
        firestore: dbMod.getFirestore(fbApp)
      };
      // Catch redirect login result if fallback redirect was used
      authMod.getRedirectResult(cloud.instance).catch(err => {
        if (err && err.code) {
          console.error('Firebase redirect error:', err);
          cloudStatus = 'Lỗi đăng nhập (' + err.code + ').';
          updateAccountUI();
        }
      });
      authMod.onAuthStateChanged(cloud.instance, async u => {
        clearTimeout(saveTimer);
        cloudUser = u;
        cloudReady = false;
        cloudBusy = !!u;
        if (!u) {
          cloudBusy = false;
          cloudStatus = 'Đang dùng hồ sơ trên thiết bị.';
          activeKey = 'profile:' + activeProfileId;
          profile = sanitizeProfile(readLocal(activeKey, freshProfile()));
          updateAccountUI();
          setMode(mode, { keepFilters: true, updateUrl: false });
          return;
        }
        const key = 'cloud:' + u.uid;
        cloudStatus = 'Đang tải tiến độ IT4593 từ Cloud…';
        updateAccountUI();
        try {
          let remote = null;
          const subRef = dbMod.doc(cloud.firestore, 'users', u.uid, 'it4593', 'progress');
          const rootRef = dbMod.doc(cloud.firestore, 'users', u.uid);
          try {
            const snap = await dbMod.getDoc(subRef);
            cloudStorageMode = 'subcol';
            if (snap.exists() && snap.data()?.state) remote = sanitizeProfile(snap.data().state);
          } catch (subErr) {
            if (subErr?.code === 'permission-denied') {
              cloudStorageMode = 'merged';
              const rootSnap = await dbMod.getDoc(rootRef);
              if (rootSnap.exists() && rootSnap.data()?.it4593State) {
                remote = sanitizeProfile(rootSnap.data().it4593State);
              }
            } else {
              throw subErr;
            }
          }
          if (cloudUser?.uid !== u.uid) return;
          const local = sanitizeProfile(readLocal(key, freshProfile()));
          const guestLocal = sanitizeProfile(readLocal('profile:' + activeProfileId, freshProfile()));

          // Chọn bản mới nhất giữa Cloud, cache Cloud cục bộ, hoặc tiến độ khách vừa học
          let chosen = local;
          if (remote && remote.updatedAt >= chosen.updatedAt) chosen = remote;
          if (!remote && guestLocal.totalAnswered > chosen.totalAnswered) {
            chosen = guestLocal;
          } else if (guestLocal.updatedAt > chosen.updatedAt) {
            chosen = mergeProfiles(chosen, guestLocal);
          }

          activeKey = key;
          profile = chosen;
          cloudReady = true;
          cloudBusy = false;
          cloudStatus = 'Đã đăng nhập · Tự động đồng bộ tiến độ.';
          writeLocal(activeKey, profile);
          if (!remote || profile.updatedAt > remote.updatedAt) {
            pushCloud();
          }
          updateAccountUI();
          setMode(mode, { keepFilters: true, updateUrl: false });
        } catch (e) {
          if (cloudUser?.uid !== u.uid) return;
          activeKey = key;
          cloudBusy = false;
          cloudReady = true;
          profile = sanitizeProfile(readLocal(key, freshProfile()));
          cloudStatus = e.code === 'permission-denied'
            ? 'Đã đăng nhập nhưng Firestore chặn quyền đọc/ghi. Hãy kiểm tra Firestore Rules.'
            : 'Không tải được dữ liệu Cloud (' + (e.code || 'offline') + '). Đang dùng bản lưu cục bộ.';
          updateAccountUI();
          setMode(mode, { keepFilters: true, updateUrl: false });
        }
      });
      return cloud;
    })().catch(err => {
      cloudPromise = null;
      throw err;
    });
    return cloudPromise;
  }

  async function loginWith(name) {
    if (loginPending || cloudUser || cloudBusy) return;
    if (location.protocol === 'file:') {
      cloudStatus = 'Không thể đăng nhập Google/Facebook khi mở trực tiếp file (file://). Hãy mở qua GitHub Pages hoặc http://localhost.';
      updateAccountUI();
      return;
    }
    const cfg = readLocal('firebase-config', null) || DEFAULT_FIREBASE_CONFIG;
    if (!cfg) {
      cloudStatus = 'Hãy cấu hình Firebase trước khi đăng nhập.';
      updateAccountUI();
      return;
    }
    const pending = name === 'Google' && pendingFacebook?.expires > Date.now() ? pendingFacebook : null;
    pendingFacebook = null;
    linkNotice('');
    loginPending = true;
    cloudStatus = 'Đang mở cửa sổ đăng nhập ' + name + '…';
    updateAccountUI();
    try {
      const c = cloud || await connectFirebase(cfg);
      const provider = name === 'Facebook'
        ? new c.auth.FacebookAuthProvider()
        : new c.auth.GoogleAuthProvider();
      if (pending) provider.setCustomParameters({ login_hint: pending.email, prompt: 'select_account' });
      try {
        const { user } = await c.auth.signInWithPopup(c.instance, provider);
        if (pending) {
          if (user.email?.trim().toLowerCase() !== pending.email.toLowerCase()) {
            linkNotice('Bạn đã vào hồ sơ Google khác. Facebook chưa được liên kết.');
            return;
          }
          try {
            await c.auth.linkWithCredential(user, pending.credential);
            linkNotice('Đã liên kết Facebook với hồ sơ Google này.');
          } catch {
            linkNotice('Đã đăng nhập Google. Bấm “Liên kết Facebook” để thử lại.');
          }
        }
      } catch (popupErr) {
        if (popupErr.code === 'auth/popup-blocked' || popupErr.code === 'auth/cancelled-popup-request') {
          cloudStatus = 'Popup bị chặn — đang chuyển hướng sang trang đăng nhập ' + name + '…';
          updateAccountUI();
          await c.auth.signInWithRedirect(c.instance, provider);
          return;
        }
        throw popupErr;
      }
    } catch (error) {
      console.error('Firebase login error:', error);
      if (name === 'Facebook' && error.code === 'auth/account-exists-with-different-credential') {
        const credential = cloud.auth.FacebookAuthProvider.credentialFromError(error);
        const email = error.customData?.email?.trim();
        if (credential && email) pendingFacebook = { credential, email, expires: Date.now() + 300000 };
        linkNotice('Email này đã đăng ký bằng Google. Hãy bấm “Đăng nhập với Google” để liên kết.');
        cloudStatus = 'Email này đã có hồ sơ học tập.';
        return;
      }
      const messages = {
        'auth/operation-not-allowed': 'Chưa bật đăng nhập ' + name + ' trong Firebase Console.',
        'auth/operation-not-supported-in-this-environment': 'Môi trường hiện tại không hỗ trợ đăng nhập (cần chạy qua http:// hoặc https://).',
        'auth/popup-blocked': 'Trình duyệt đã chặn cửa sổ bật lên. Hãy cho phép popup rồi thử lại.',
        'auth/popup-closed-by-user': 'Bạn đã đóng cửa sổ đăng nhập.',
        'auth/unauthorized-domain': 'Tên miền ' + location.hostname + ' chưa được thêm vào Authorized domains trong Firebase Authentication!',
        'auth/account-exists-with-different-credential': 'Email này đã dùng phương thức đăng nhập khác.'
      };
      cloudStatus = messages[error.code] || ('Chưa đăng nhập được bằng ' + name + ' (' + (error.code || error.message || 'lỗi mạng') + ').');
    } finally {
      loginPending = false;
      updateAccountUI();
    }
  }

  async function linkFacebookToProfile() {
    const user = cloud?.instance?.currentUser;
    if (!canLinkFacebook(user) || loginPending || cloudBusy) return;
    loginPending = true;
    updateAccountUI();
    try {
      await cloud.auth.linkWithPopup(user, new cloud.auth.FacebookAuthProvider());
      linkNotice('Đã liên kết Facebook với hồ sơ này.');
    } catch (error) {
      linkNotice(error.code === 'auth/credential-already-in-use'
        ? 'Facebook này đã liên kết với hồ sơ khác.'
        : 'Chưa liên kết được Facebook. Hãy thử lại.');
    } finally {
      loginPending = false;
      updateAccountUI();
    }
  }

  async function logoutAccount() {
    if (!cloud || loginPending) return;
    pendingFacebook = null;
    linkNotice('');
    clearTimeout(saveTimer);
    if (cloudReady) await pushCloud();
    await cloud.auth.signOut(cloud.instance);
  }

  function saveFirebaseConfig() {
    try {
      const cfg = JSON.parse($('#firebaseJson').value);
      if (!cfg || typeof cfg !== 'object' || !cfg.apiKey || !cfg.authDomain || !cfg.projectId || !cfg.appId) throw Error();
      if (cfg.private_key || cfg.client_email || cfg.type === 'service_account') throw Error();
      writeLocal('firebase-config', cfg);
      cloudStatus = cloud
        ? 'Đã lưu cấu hình mới. Tải lại trang để áp dụng.'
        : 'Đã lưu cấu hình Firebase. Bấm Đăng nhập với Google để bắt đầu.';
      updateAccountUI();
    } catch {
      cloudStatus = 'Cấu hình JSON không hợp lệ (cần apiKey, authDomain, projectId, appId).';
      updateAccountUI();
    }
  }

  function updateAccountUI() {
    const label = cloudUser
      ? (cloudUser.displayName || cloudUser.email || 'Tài khoản')
      : (profiles.find(x => x.id === activeProfileId)?.name || 'Khách');
    $('#accountButton').innerHTML = `<span class="avatar">✦</span> Hồ sơ · ${esc(label)}`;
    $('#accountStatus').textContent = cloudStatus || (cloudUser ? 'Đã đăng nhập · Đồng bộ Cloud.' : 'Đang dùng hồ sơ trên thiết bị.');
    $('#localAccount')?.classList.toggle('hidden', !!cloudUser || cloudBusy);
    $('#googleLogin')?.classList.toggle('hidden', !!cloudUser);
    $('#facebookLogin')?.classList.toggle('hidden', !!cloudUser);
    $('#googleLogout')?.classList.toggle('hidden', !cloudUser);
    if ($('#googleLogin')) $('#googleLogin').disabled = cloudBusy || loginPending;
    if ($('#facebookLogin')) $('#facebookLogin').disabled = cloudBusy || loginPending;
    $('#linkFacebook')?.classList.toggle('hidden', !canLinkFacebook(cloudUser));
    if ($('#linkFacebook')) $('#linkFacebook').disabled = cloudBusy || loginPending;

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
  let filterTheoryPart = 'all';
  let filterTheoryId = null;

  let queue = [];
  let pos = 0;
  let score = 0;
  let answered = 0;
  let streak = 0;
  let sessionMissed = [];
  let locked = false;
  let hintShown = false;
  let isRetryingMissed = false;
  let currentOptions = []; // shuffled options for current question

  // Exam 2-part state: Part 1 = 45 MCQ (50 min), Part 2 = 3 Fill-in (10 min)
  let examTimerId = null;
  let examSecondsLeft = 0;
  let examPhase = 1; // 1 = MCQ (45 câu / 50p), 2 = Fill-in (3 câu / 10p)
  let examAnswers = []; // Part 1: { q, chosen, isCorrect }
  let examFillAnswers = []; // Part 2: { q, userInput, isCorrect }
  let examMcqTotal = 45;
  let examFillTotal = 3;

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
    exam:     ['PHÒNG THI THỬ', 'Thi thử GK / CK IT4593 (45 câu / 50p + 3 điền đáp án / 10p)', 'Phần 1: 45 câu trắc nghiệm (50 phút) · Phần 2: 3 câu điền đáp án (10 phút).'],
    review:   ['PHỤC HỒI TRÍ NHỚ', 'Ôn lại các câu đã sai', 'Luyện lại những câu bạn từng làm nhầm cho đến khi trả lời đúng hoàn toàn.'],
    chapters: ['12 CHƯƠNG IT4593', 'Bộ 12 Chương Học Tập', 'Chọn bất kỳ chương nào để luyện Quiz chuyên sâu cho chương đó.'],
    vault:    ['FORMULA VAULT', 'Kho 100% Công thức IT4593', 'Tra cứu công thức KaTeX kèm bản chất 1 câu, mẹo nhớ 5 giây và chế độ che Flashcard.'],
    theory:      ['100 CÂU LÝ THUYẾT', 'Luyện Trắc nghiệm Lý thuyết (100 câu)', 'Trọn bộ 100 câu lý thuyết 5 phần (Ch.1, 2, 3, 4, 11) · Tự động lưu tiến độ theo từng phần.'],
    theoryVault: ['THEORY VAULT', 'Kho Lý thuyết (100 câu SoICT)', 'Tra cứu, tìm kiếm, lọc theo phần/trạng thái và bật chế độ Che đáp án như Flashcard.'],
    progress: ['JOURNEY RECORDS', 'Bản đồ Tiến độ & Thành thạo', 'Theo dõi tỷ lệ thuộc công thức, 100 câu lý thuyết và bấm vào từng ô để luyện riêng.']
  };

  // ================= POPULATE DROPDOWNS =================
  function initSelects() {
    const chOpts = `<option value="all">Tất cả 12 chương</option>` +
      CHAPTERS.map(c => `<option value="${c.id}">${esc(c.title)}</option>`).join('');
    $('#quizChapterSelect').innerHTML = chOpts;
    $('#vaultChapter').innerHTML = chOpts;
    const partOpts = `<option value="all">Tất cả 5 phần (100 câu)</option>` +
      THEORY_PARTS.map(p => `<option value="${p.id}">${esc(p.title)}</option>`).join('');
    if ($('#theoryPartSelect')) $('#theoryPartSelect').innerHTML = partOpts;
    if ($('#theoryPartFilter')) $('#theoryPartFilter').innerHTML = partOpts;
    $('#headerCount').textContent = `${FORMULAS.length} công thức · ${THEORY_BANK.length} lý thuyết`;
  }

  // ================= NAVIGATION & HASH ROUTING =================
  let returnTarget = 'home';

  function pageHash(m, ch, tier, fid) {
    const params = new URLSearchParams();
    if (m === 'quiz') {
      if (fid) params.set('formula', fid);
      else {
        if (ch && ch !== 'all') params.set('ch', ch);
        if (tier && tier !== 'all') params.set('tier', tier);
      }
    } else if (m === 'theory') {
      if (filterTheoryId) params.set('q', filterTheoryId);
      else if (filterTheoryPart && filterTheoryPart !== 'all') params.set('part', filterTheoryPart);
    }
    const q = params.toString();
    return '#/' + m + (q ? '?' + q : '');
  }

  function updateBackBar() {
    const bar = $('#backBar');
    const btn = $('#backBtn');
    if (!bar || !btn) return;
    if (mode === 'home') {
      bar.classList.add('hidden');
      return;
    }
    bar.classList.remove('hidden');
    const labels = {
      home: '← Về Trang chủ',
      chapters: '← Về Bộ 12 Chương',
      vault: '← Về Kho Công thức',
      theoryVault: '← Về Kho Lý thuyết',
      progress: '← Về Tiến độ'
    };
    const dest = (mode === 'quiz' && (filterChapter !== 'all' || filterFormulaId))
      ? (returnTarget || 'chapters')
      : (mode === 'theory' && (filterTheoryId || returnTarget === 'theoryVault' || returnTarget === 'progress'))
        ? (returnTarget || 'theoryVault')
        : 'home';
    btn.textContent = labels[dest] || '← Quay lại';
    btn.onclick = () => setMode(dest);
  }

  function setMode(nextMode, opts = {}) {
    clearExamTimer();
    const prevMode = mode;
    mode = nextMode;
    if (opts.chapter !== undefined) filterChapter = String(opts.chapter);
    else if (nextMode === 'quiz' && opts.keepFilters !== true) filterChapter = 'all';
    if (opts.tier !== undefined) filterTier = String(opts.tier);
    else if (nextMode === 'quiz' && opts.keepFilters !== true) filterTier = 'all';
    filterFormulaId = opts.formulaId || null;

    if (opts.theoryPart !== undefined) {
      filterTheoryPart = String(opts.theoryPart);
      if (nextMode === 'theory' && profile.lastTheoryPart !== filterTheoryPart) {
        profile.lastTheoryPart = filterTheoryPart;
        saveProfile();
      }
    } else if (nextMode === 'theory' && opts.keepFilters !== true && !opts.theoryId) {
      filterTheoryPart = pickDefaultTheoryPart();
    }
    filterTheoryId = opts.theoryId || null;

    if (opts.from) returnTarget = opts.from;
    else if (['chapters', 'vault', 'theoryVault', 'progress', 'home'].includes(prevMode) && prevMode !== nextMode) {
      returnTarget = prevMode;
    }

    if (opts.updateUrl !== false) {
      const h = pageHash(mode, filterChapter, filterTier, filterFormulaId);
      if (location.hash !== h) {
        try { history.pushState(null, '', h); } catch { location.hash = h; }
      }
    }

    // Update active sidebar button
    $$('#mainMenu [data-mode]').forEach(b => b.classList.toggle('active', b.dataset.mode === mode));

    // Update intro heading
    const [code, title, sub] = SECTION_META[mode] || SECTION_META.home;
    $('#sectionCode').textContent = code;
    $('#sectionTitle').innerHTML = renderRichText(opts.customTitle || title);
    $('#sectionSubtitle').innerHTML = renderRichText(opts.customSub || sub);

    // Toggle panels
    const isStudy = ['quiz', 'theory', 'traps', 'dynamic', 'exam', 'review'].includes(mode);
    $('#homePanel').classList.toggle('hidden', mode !== 'home');
    $('#roundStats').classList.toggle('hidden', !isStudy);
    $('#study').classList.toggle('hidden', !isStudy);
    $('#setList').classList.toggle('hidden', mode !== 'chapters');
    $('#vaultTools').classList.toggle('hidden', mode !== 'vault');
    $('#vaultList').classList.toggle('hidden', mode !== 'vault');
    $('#theoryTools')?.classList.toggle('hidden', mode !== 'theoryVault');
    $('#theoryVaultProgress')?.classList.toggle('hidden', mode !== 'theoryVault');
    $('#theoryList')?.classList.toggle('hidden', mode !== 'theoryVault');
    $('#progressPanel').classList.toggle('hidden', mode !== 'progress');
    $('#resumeBadge')?.classList.add('hidden');
    updateBackBar();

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
    } else if (mode === 'theoryVault') {
      syncTheoryVaultPrefsUI();
      renderTheoryVault();
    } else if (mode === 'progress') {
      renderProgress();
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function restoreFromHash() {
    const raw = location.hash.replace(/^#\/?/, '');
    if (!raw) { setMode('home', { updateUrl: false }); return; }
    const [slug, qs] = raw.split('?');
    const valid = ['home', 'quiz', 'theory', 'traps', 'dynamic', 'exam', 'review', 'chapters', 'vault', 'theoryVault', 'progress'];
    const target = valid.includes(slug) ? slug : 'home';
    const params = new URLSearchParams(qs || '');
    const opts = { updateUrl: false };
    if (target === 'quiz') {
      const fid = params.get('formula');
      const ch = params.get('ch');
      const tier = params.get('tier');
      if (fid) {
        const f = FORMULAS.find(x => x.id === fid);
        opts.formulaId = fid;
        if (f) { opts.customTitle = `Ôn riêng · ${f.title}`; opts.customSub = 'Đầy đủ Xuôi & Ngược + Thế số đổi số liệu cho công thức này.'; }
      } else {
        opts.chapter = ch || 'all';
        opts.tier = tier || 'all';
        if (ch && ch !== 'all') {
          const c = CHAPTERS.find(x => String(x.id) === ch);
          if (c) { opts.customTitle = c.title; opts.customSub = c.desc; }
        }
      }
    } else if (target === 'theory') {
      const qid = params.get('q');
      const part = params.get('part');
      if (qid) opts.theoryId = qid;
      else opts.theoryPart = part || 'all';
    }
    setMode(target, opts);
  }
  window.addEventListener('hashchange', restoreFromHash);

  // ================= THEORY PROGRESS HELPERS =================
  function isTheoryDone(id) {
    return (profile.qHistory[id]?.c || 0) > 0 && !profile.mistakes.includes(id);
  }

  function getTheoryStats(partVal = 'all') {
    const items = partVal === 'all'
      ? THEORY_BANK
      : THEORY_BANK.filter(q => String(q.part) === String(partVal));
    let done = 0, missed = 0, fresh = 0;
    for (const q of items) {
      const isMissed = profile.mistakes.includes(q.id);
      if (isMissed) missed++;
      else if ((profile.qHistory[q.id]?.c || 0) > 0) done++;
      else fresh++;
    }
    const total = items.length;
    const pct = total ? Math.round((done / total) * 100) : 0;
    return { total, done, missed, fresh, pct };
  }

  function getBestInProgressTheoryRound() {
    const rounds = profile.chapterRounds || {};
    let best = null;
    for (const [k, r] of Object.entries(rounds)) {
      if (!k.startsWith('theory:') || k.startsWith('theory:q:')) continue;
      if (!r || !Array.isArray(r.queue) || !r.queue.length) continue;
      const p = Number(r.pos) || 0;
      if (p <= 0 || p >= r.queue.length) continue;
      if (!best || (Number(r.updatedAt) || 0) > (Number(best.round.updatedAt) || 0)) {
        best = { key: k, part: k.slice('theory:'.length), round: r };
      }
    }
    return best;
  }

  function pickDefaultTheoryPart() {
    const validParts = ['all', ...THEORY_PARTS.map(p => String(p.id))];
    const last = validParts.includes(String(profile.lastTheoryPart || 'all'))
      ? String(profile.lastTheoryPart || 'all')
      : 'all';
    const lastRound = profile.chapterRounds?.[`theory:${last}`];
    if (lastRound && Array.isArray(lastRound.queue) && lastRound.pos > 0 && lastRound.pos < lastRound.queue.length) {
      return last;
    }
    const best = getBestInProgressTheoryRound();
    if (best && validParts.includes(best.part)) return best.part;
    return last;
  }

  function refreshTheoryPartOptions() {
    const sel = $('#theoryPartSelect');
    if (!sel) return;
    const allStats = getTheoryStats('all');
    const allRound = profile.chapterRounds?.['theory:all'];
    const allProgTxt = (allRound && Array.isArray(allRound.queue) && allRound.pos > 0 && allRound.pos < allRound.queue.length)
      ? ` · đang dở ${allRound.pos + 1}/${allRound.queue.length}`
      : '';
    sel.innerHTML =
      `<option value="all">Tất cả 5 phần (${allStats.done}/${allStats.total} đã nhớ${allProgTxt})</option>` +
      THEORY_PARTS.map(p => {
        const st = getTheoryStats(p.id);
        const r = profile.chapterRounds?.[`theory:${p.id}`];
        const rTxt = (r && Array.isArray(r.queue) && r.pos > 0 && r.pos < r.queue.length)
          ? ` · đang dở ${r.pos + 1}/${r.queue.length}`
          : '';
        return `<option value="${p.id}">${esc(p.short)} (${st.done}/${st.total} đã nhớ${rTxt})</option>`;
      }).join('');
    sel.value = filterTheoryPart;
  }

  function updateTheoryAsideSummary() {
    const box = $('#theoryProgressBox');
    if (!box) return;
    if (mode !== 'theory') {
      box.classList.add('hidden');
      return;
    }
    const totalSt = getTheoryStats('all');
    const partVal = filterTheoryId ? 'all' : filterTheoryPart;
    const partObj = THEORY_PARTS.find(p => String(p.id) === String(partVal));
    const partSt = getTheoryStats(partVal);
    box.classList.remove('hidden');
    box.innerHTML = `
      <b>Tiến độ Lý thuyết</b>
      <div class="caption" style="margin-top:4px">Tổng: <strong>${totalSt.done}/${totalSt.total}</strong> đã nhớ (${totalSt.pct}%) · ${totalSt.missed} cần ôn</div>
      <div class="theoryAsideBar"><i style="width:${totalSt.pct}%"></i></div>
      ${partObj ? `
        <div class="caption" style="margin-top:8px">${esc(partObj.short)}: <strong>${partSt.done}/${partSt.total}</strong> đã nhớ (${partSt.pct}%)</div>
        <div class="theoryAsideBar"><i style="width:${partSt.pct}%"></i></div>
      ` : ''}
      <div class="caption" style="margin-top:6px;color:var(--green);font-weight:650">✓ Tự động lưu cục bộ &amp; Cloud</div>
    `;
  }

  // ================= HOME RENDER =================
  function getMasteredCount() {
    return FORMULAS.filter(f => (profile.mastered[f.id]?.c || 0) > 0).length;
  }

  function renderHome() {
    const masteredCount = getMasteredCount();
    const pct = FORMULAS.length ? Math.round((masteredCount / FORMULAS.length) * 100) : 0;
    const theorySt = getTheoryStats('all');
    const acc = profile.totalAnswered ? Math.round((profile.totalCorrect / profile.totalAnswered) * 100) : 0;
    const missCount = profile.mistakes.length;

    $('#homeMetrics').innerHTML = `
      <div class="stat">
        <small>Công thức đã làm đúng</small>
        <strong>${masteredCount}/${FORMULAS.length}</strong>
        <div class="minibar"><i style="width:${pct}%"></i></div>
      </div>
      <div class="stat">
        <small>Lý thuyết đã nhớ</small>
        <strong>${theorySt.done}/${theorySt.total}</strong>
        <div class="minibar"><i style="width:${theorySt.pct}%"></i></div>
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
        <div class="heroMiniTop"><small>Lý thuyết SoICT (${theorySt.done}/${theorySt.total})</small><strong>${theorySt.pct}%</strong></div>
        <div class="minibar"><i style="width:${theorySt.pct}%"></i></div>
      </div>
      <div class="heroMiniCard">
        <div class="heroMiniTop"><small>Tổng số câu đã luyện</small><strong>${profile.totalAnswered}</strong></div>
        <div class="minibar"><i style="width:${Math.min(100, profile.totalAnswered * 2)}%"></i></div>
      </div>
      <div class="heroMiniCard">
        <div class="heroMiniTop"><small>Chuỗi đúng dài nhất (Combo)</small><strong>${profile.bestStreak} 🔥</strong></div>
      </div>
    `;

    const bestTheory = getBestInProgressTheoryRound();
    const updateModuleBadge = (goKey, text, isResuming) => {
      const card = $(`#homePanel .module[data-go="${goKey}"]`);
      if (!card) return;
      let badge = card.querySelector('.moduleProgress');
      if (!badge) {
        badge = document.createElement('div');
        badge.className = 'moduleProgress';
        const anchor = card.querySelector('span:last-of-type');
        card.insertBefore(badge, anchor || null);
      }
      badge.className = 'moduleProgress' + (isResuming ? ' resuming' : '');
      badge.textContent = text;
    };
    const theoryBadgeText = bestTheory
      ? `${theorySt.done}/${theorySt.total} đã nhớ · ▶ Đang dở câu ${bestTheory.round.pos + 1}/${bestTheory.round.queue.length}`
      : `${theorySt.done}/${theorySt.total} đã nhớ (${theorySt.pct}%)`;
    updateModuleBadge('theory', theoryBadgeText, !!bestTheory);
    updateModuleBadge('theoryVault', `${theorySt.done}/${theorySt.total} đã nhớ · ${theorySt.missed} cần ôn`, theorySt.done > 0);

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
    const showTheoryFilter = mode === 'theory' && !filterTheoryId;
    $('#tierFilters').classList.toggle('hidden', !showFilters);
    $('#chapterFilterBox').classList.toggle('hidden', !showFilters);
    $('#theoryFilterBox')?.classList.toggle('hidden', !showTheoryFilter);
    $('#theoryProgressBox')?.classList.toggle('hidden', mode !== 'theory');
    $('#hintBtn').classList.toggle('hidden', mode === 'exam');

    if (showFilters) {
      $$('#tierFilters .pill').forEach(p => p.classList.toggle('active', p.dataset.tier === filterTier));
      $('#quizChapterSelect').value = filterChapter;
    }
    if (showTheoryFilter && $('#theoryPartSelect')) {
      refreshTheoryPartOptions();
    }
    if (mode === 'theory') {
      updateTheoryAsideSummary();
    }

    if (mode === 'exam') {
      $('#asideDesc').innerHTML = 'Đề thi thử <b>2 phần chuẩn HUST</b>:<br>• <b>Phần 1:</b> 45 câu trắc nghiệm (50 phút)<br>• <b>Phần 2:</b> 3 câu điền đáp án số (10 phút)';
      $('#thirdStatLabel').textContent = 'Thời gian còn lại';
      $('#reviewMissedBtn').disabled = true;
    } else if (mode === 'theory') {
      $('#asideDesc').innerHTML = 'Trọn bộ <b>100 câu lý thuyết SoICT</b> chia 5 phần. Mỗi câu có <b>giải thích chi tiết + phân tích bẫy + mẹo nhớ</b> ngay sau khi chọn đáp án và tự động lưu tiến độ.';
      $('#thirdStatLabel').textContent = 'Câu cần ôn';
    } else {
      $('#asideDesc').innerHTML = 'Làm trắc nghiệm trước, đọc <b>Phản hồi 3 dòng</b> ngay sau mỗi câu để hiểu dần bản chất.';
      $('#thirdStatLabel').textContent = 'Câu cần ôn';
    }

    buildQueue();
  }

  // ================= UNIVERSAL ROUND & EXAM PERSISTENCE =================
  function getRoundKey() {
    if (mode === 'quiz') {
      if (filterFormulaId) return `formula:${filterFormulaId}`;
      if (filterChapter !== 'all') return `${filterChapter}:${filterTier}`;
      return `quiz:all:${filterTier}`;
    }
    if (mode === 'theory') {
      if (filterTheoryId) return `theory:q:${filterTheoryId}`;
      return `theory:${filterTheoryPart}`;
    }
    if (['traps', 'dynamic', 'review'].includes(mode)) return `mode:${mode}`;
    return null;
  }

  function saveCurrentRound(nextPos = pos) {
    if (mode === 'exam') {
      saveActiveExam(nextPos);
      return;
    }
    if (isRetryingMissed) return;
    const rk = getRoundKey();
    if (!rk || !queue.length) return;
    profile.chapterRounds = profile.chapterRounds || {};
    if (nextPos >= queue.length) {
      delete profile.chapterRounds[rk];
    } else {
      profile.chapterRounds[rk] = {
        queue: serializeQuestionList(queue),
        pos: nextPos,
        score,
        answered,
        streak,
        sessionMissed: serializeQuestionList(sessionMissed),
        updatedAt: Date.now()
      };
    }
    saveProfile();
  }

  function clearCurrentRound() {
    if (mode === 'exam') {
      profile.activeExam = null;
      saveProfile();
      return;
    }
    const rk = getRoundKey();
    if (!rk || !profile.chapterRounds?.[rk]) return;
    delete profile.chapterRounds[rk];
    saveProfile();
  }

  function saveActiveExam(nextPos = pos, syncCloud = true) {
    if (mode !== 'exam' || !queue.length) return;
    profile.activeExam = {
      phase: examPhase,
      queue,
      pos: nextPos,
      score,
      answered,
      examAnswers,
      examFillAnswers,
      examMcqTotal,
      examFillTotal,
      secondsLeft: examSecondsLeft,
      updatedAt: Date.now()
    };
    if (syncCloud) {
      saveProfile();
    } else {
      profile.updatedAt = Date.now();
      writeLocal(activeKey, profile);
    }
  }

  function renderExamLobby() {
    clearExamTimer();
    const saved = profile.activeExam;
    const hasSaved = saved && Array.isArray(saved.queue) && saved.queue.length && saved.secondsLeft > 0;
    $('#counter').textContent = 'PHÒNG THI THỬ';
    $('#questionBadge').textContent = 'XÁC NHẬN';
    $('#questionBadge').className = 'tierTag tier4';
    $('#bar').style.width = '0%';
    $('#answered').textContent = hasSaved ? `${saved.answered}/${saved.queue.length}` : '0/45';
    $('#correct').textContent = hasSaved ? String(saved.score || 0) : '0';
    const showSecs = hasSaved ? saved.secondsLeft : 50 * 60;
    const mm = Math.floor(showSecs / 60), ss = showSecs % 60;
    $('#missed').innerHTML = `<span class="examTimer">${String(mm).padStart(2, '0')}:${String(ss).padStart(2, '0')}</span>`;

    $('#body').innerHTML = `
      <div class="end" style="text-align:left;padding:12px 4px">
        <h2 style="text-align:center;margin-bottom:10px">${hasSaved ? '⏱ Tiếp tục bài thi đang làm dở?' : '⏱ Sẵn sàng vào Phòng Thi thử?'}</h2>
        <div class="questionBox" style="margin:12px 0">
          <p style="margin:0 0 8px"><b>Cấu trúc đề thi chuẩn IT4593 (2 phần · Tổng 60 phút):</b></p>
          <ul style="margin:0;padding-left:20px;line-height:1.7">
            <li><b>Phần 1:</b> 45 câu Trắc nghiệm tổng hợp 12 chương — <b>50 phút</b></li>
            <li><b>Phần 2:</b> 3 câu Điền đáp án số liệu mới — <b>10 phút</b></li>
          </ul>
          <p class="caption" style="margin:10px 0 0">Tiến độ bài làm và đồng hồ đếm ngược sẽ được <b>tự động lưu liên tục</b> trong suốt thời gian thi.</p>
        </div>
        ${hasSaved ? `
          <div class="hintBanner">
            <b>📌 Bài thi đang dở:</b> Phần ${saved.phase} · Câu ${Math.min((saved.pos || 0) + 1, saved.queue.length)}/${saved.queue.length} · Thời gian còn lại <b>${String(mm).padStart(2, '0')}:${String(ss).padStart(2, '0')}</b>.
          </div>
          <div class="actions" style="justify-content:center;margin-top:16px">
            <button type="button" class="primary" id="examResumeBtn">▶ Tiếp tục làm bài (Đếm giờ tiếp)</button>
            <button type="button" class="secondary" id="examNewBtn">↺ Hủy bài cũ &amp; Thi đề mới</button>
          </div>
        ` : `
          <div class="actions" style="justify-content:center;margin-top:16px">
            <button type="button" class="primary" id="examStartBtn">▶ Xác nhận &amp; Bắt đầu đếm giờ</button>
            <button type="button" class="secondary" id="examCancelBtn">← Quay lại</button>
          </div>
        `}
      </div>
    `;

    if (hasSaved) {
      $('#examResumeBtn').onclick = () => {
        examPhase = saved.phase || 1;
        queue = saved.queue;
        pos = saved.pos || 0;
        score = saved.score || 0;
        answered = saved.answered || 0;
        examAnswers = Array.isArray(saved.examAnswers) ? saved.examAnswers : [];
        examFillAnswers = Array.isArray(saved.examFillAnswers) ? saved.examFillAnswers : [];
        examMcqTotal = saved.examMcqTotal || 45;
        examFillTotal = saved.examFillTotal || 3;
        examSecondsLeft = saved.secondsLeft || 60;
        locked = false;
        hintShown = false;
        startExamTimer();
        renderQuestion();
      };
      $('#examNewBtn').onclick = () => {
        if (!confirm('Hủy tiến độ bài thi cũ và tạo đề thi mới?')) return;
        profile.activeExam = null;
        saveProfile();
        startFreshExam();
      };
    } else {
      $('#examStartBtn').onclick = startFreshExam;
      $('#examCancelBtn').onclick = () => setMode('home');
    }
  }

  function startFreshExam() {
    clearExamTimer();
    const genBidir = window.generateBidirectionalFormulaQuizzes || (() => []);
    examPhase = 1;
    examAnswers = [];
    examFillAnswers = [];
    const staticPart = shuffle(QUIZ_BANK).slice(0, 18);
    const dynPart = window.generateDynamicQuestions(15);
    const bidirPart = shuffle(genBidir('all', null)).slice(0, 12);
    queue = shuffle([...staticPart, ...dynPart, ...bidirPart]).slice(0, 45);
    examMcqTotal = queue.length;
    examFillTotal = 3;
    pos = 0;
    score = 0;
    answered = 0;
    streak = 0;
    sessionMissed = [];
    locked = false;
    hintShown = false;
    examSecondsLeft = 50 * 60;
    saveActiveExam(0, true);
    startExamTimer();
    renderQuestion();
  }

  function buildQueue(forceNew = false) {
    clearExamTimer();
    isRetryingMissed = false;
    const badge = $('#resumeBadge');
    badge?.classList.add('hidden');

    // Chế độ Thi thử: luôn hiện màn hình Xác nhận trước khi bắt đầu đếm giờ!
    if (mode === 'exam') {
      if (forceNew) {
        profile.activeExam = null;
        saveProfile();
      }
      renderExamLobby();
      return;
    }

    // Tự động tiếp tục tiến độ dở dang ở TẤT CẢ các chế độ (Quiz 4 tầng, chương, bẫy, đổi số, ôn sai)!
    const rk = getRoundKey();
    if (!forceNew && rk && profile.chapterRounds?.[rk]) {
      const saved = profile.chapterRounds[rk];
      const hydratedQueue = hydrateQuestionList(saved.queue);
      const savedPos = Math.max(0, Number(saved.pos) || 0);
      if (hydratedQueue.length && savedPos < hydratedQueue.length) {
        queue = hydratedQueue;
        pos = savedPos;
        score = Number(saved.score) || 0;
        answered = Number(saved.answered) || 0;
        streak = Number(saved.streak) || 0;
        sessionMissed = hydrateQuestionList(saved.sessionMissed);
        locked = false;
        hintShown = false;
        if (badge && pos > 0) {
          badge.textContent = `✓ Đang tiếp tục từ câu ${pos + 1}/${queue.length}`;
          badge.classList.remove('hidden');
        }
        renderQuestion();
        return;
      }
    }

    let pool = [];
    const genBidir = window.generateBidirectionalFormulaQuizzes || (() => []);
    const genParam = window.generateChapterParametricQuestions || (() => []);

    if (mode === 'quiz') {
      const staticPool = QUIZ_BANK.filter(q => {
        if (filterFormulaId) return q.formulaId === filterFormulaId;
        if (filterChapter !== 'all' && String(q.chapter) !== filterChapter) return false;
        return true;
      });
      // Mỗi lần gọi buildQueue (kể cả Làm lại lượt này) đều tái tạo số liệu mới!
      const bidirPool = genBidir(filterChapter, filterFormulaId);
      const paramPool = genParam(filterChapter, filterFormulaId);

      if (filterFormulaId) {
        // Ôn riêng 1 công thức: đầy đủ Xuôi + Ngược + Đổi số liệu + câu tĩnh của công thức đó
        pool = [...bidirPool, ...paramPool, ...staticPool];
      } else if (filterTier === 'bidir') {
        pool = bidirPool;
      } else if (filterTier === '3') {
        // Ưu tiên toàn bộ câu thế số động (đổi số mỗi lượt) + câu tier 3 tĩnh chưa trùng công thức
        const paramFids = new Set(paramPool.map(q => q.formulaId));
        const extraStaticT3 = staticPool.filter(q => q.tier === 3 && !paramFids.has(q.formulaId));
        pool = [...paramPool, ...extraStaticT3];
      } else if (filterTier === '4') {
        const paramTraps = paramPool.filter(q => q.tier === 4);
        const staticTraps = staticPool.filter(q => q.tier === 4);
        pool = [...staticTraps, ...paramTraps];
      } else if (filterTier === '2') {
        pool = staticPool.filter(q => q.tier === 2);
      } else if (filterTier === '1') {
        pool = [...bidirPool, ...staticPool.filter(q => q.tier === 1)];
      } else {
        // filterTier === 'all'
        if (filterChapter !== 'all') {
          // Chọn 1 chương cụ thể: đầy đủ 100% Xuôi + Ngược + Đổi số liệu mới + câu bản chất/bẫy của chương!
          const paramFids = new Set(paramPool.map(q => q.formulaId));
          const nonDupStatic = staticPool.filter(q => !(q.tier === 3 && paramFids.has(q.formulaId)));
          pool = [...bidirPool, ...paramPool, ...nonDupStatic];
        } else {
          // Toàn bộ 12 chương: kết hợp câu đổi số động 12 chương + câu tĩnh + 20 câu xuôi/ngược ngẫu nhiên
          pool = [...paramPool, ...staticPool, ...shuffle(bidirPool).slice(0, 20)];
        }
      }
    } else if (mode === 'theory') {
      pool = THEORY_BANK.filter(q => {
        if (filterTheoryId) return q.id === filterTheoryId;
        if (filterTheoryPart !== 'all' && String(q.part) !== filterTheoryPart) return false;
        return true;
      });
    } else if (mode === 'traps') {
      const paramTraps = genParam('all', null).filter(q => q.tier === 4);
      pool = [...QUIZ_BANK.filter(q => q.tier === 4), ...paramTraps];
    } else if (mode === 'dynamic') {
      pool = window.generateDynamicQuestions(16);
    } else if (mode === 'review') {
      const allBidir = genBidir('all', null);
      const allKnown = [...QUIZ_BANK, ...THEORY_BANK, ...allBidir];
      pool = allKnown.filter(q => profile.mistakes.includes(q.id));
    }

    queue = ($('#shuffle').checked && mode !== 'exam') ? shuffle(pool) : [...pool];
    pos = 0;
    score = 0;
    answered = 0;
    streak = 0;
    sessionMissed = [];
    locked = false;
    hintShown = false;
    if (getRoundKey() && queue.length) saveCurrentRound(0);
    renderQuestion();
  }

  function startExamPart2() {
    clearExamTimer();
    examPhase = 2;
    const genFill = window.generateExamFillInQuestions || (() => []);
    queue = genFill(3);
    examFillTotal = queue.length;
    pos = 0;
    answered = 0;
    locked = false;
    examSecondsLeft = 10 * 60;
    saveActiveExam(0, true);
    startExamTimer();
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
        if (examPhase === 1) {
          startExamPart2();
        } else {
          pos = queue.length;
          renderEndScreen();
        }
      } else {
        updateClock();
        // Lưu đồng hồ liên tục vào localStorage mỗi giây, và đồng bộ Cloud mỗi 15 giây
        saveActiveExam(pos, examSecondsLeft % 15 === 0);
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
      if (mode === 'exam' && examPhase === 1) {
        startExamPart2();
        return;
      }
      renderEndScreen();
      return;
    }

    const q = queue[pos];
    locked = false;
    hintShown = false;

    const tierInfo = TIERS[q.tier] || { badge: 'QUIZ' };
    const badgeEl = $('#questionBadge');
    const dirTag = q.direction === 'forward' ? 'NHỚ XUÔI' : q.direction === 'reverse' ? 'NHỚ NGƯỢC' : null;
    badgeEl.textContent = q.fillIn
      ? `PHẦN 2 · ĐIỀN ĐÁP ÁN`
      : q.isTheory
        ? `CH.${q.chapter} · LÝ THUYẾT`
        : q.dynamic
          ? `CH.${q.chapter} · ĐỔI SỐ`
          : dirTag
            ? `CH.${q.chapter} · ${dirTag}`
            : `CH.${q.chapter} · ${tierInfo.badge}`;
    badgeEl.className = 'tierTag' + (q.fillIn || q.dynamic ? ' dynamic' : q.tier === 4 ? ' tier4' : '');

    const mathStage = q.displayLatex ? `<div class="formulaStage">${renderMathHTML(q.displayLatex, true)}</div>` : '';

    const examBanner = mode === 'exam'
      ? (examPhase === 1
        ? `<div class="examPhaseBanner"><span>📝 PHẦN 1: TRẮC NGHIỆM (45 CÂU · 50 PHÚT)</span><button type="button" class="secondary" id="skipToPart2Btn" style="padding:6px 12px;font-size:12.5px">Nộp Phần 1 → Sang Phần 2</button></div>`
        : `<div class="examPhaseBanner"><span>✍️ PHẦN 2: ĐIỀN ĐÁP ÁN (3 CÂU · 10 PHÚT)</span><button type="button" class="secondary" id="finishExamBtn" style="padding:6px 12px;font-size:12.5px">Nộp bài ngay</button></div>`)
      : '';

    // Phần 2 Thi thử: Giao diện điền đáp án số
    if (q.fillIn) {
      currentOptions = [];
      $('#body').innerHTML = `
        ${examBanner}
        <div class="questionBox">
          <h2>${renderRichText(q.prompt)}</h2>
          ${mathStage}
        </div>
        <form class="fillForm" id="fillForm">
          <div class="fillRow">
            <input type="text" inputmode="decimal" autocomplete="off" class="fillInput" id="fillInput" placeholder="Nhập đáp án số (vd: 199.34)..." required>
            <span class="fillUnit">${esc(q.unit || '')}</span>
          </div>
          <div class="actions">
            <button type="submit" class="primary">${pos + 1 < queue.length ? 'Lưu & Câu điền tiếp theo ›' : 'Nộp bài thi thử ›'}</button>
          </div>
          <p class="caption">Chấp nhận cả dấu chấm (.) hoặc dấu phẩy (,) thập phân. Sai số làm tròn được tự động chấm linh hoạt.</p>
        </form>
      `;
      $('#fillInput')?.focus();
      $('#fillForm').onsubmit = e => {
        e.preventDefault();
        handleFillAnswer($('#fillInput').value);
      };
      if ($('#finishExamBtn')) {
        $('#finishExamBtn').onclick = () => {
          if (confirm('Nộp bài thi thử ngay bây giờ?')) { pos = queue.length; renderEndScreen(); }
        };
      }
      return;
    }

    // Prepare options (shuffle if enabled)
    const indexed = q.options.map((opt, idx) => ({ ...opt, isCorrect: idx === q.correct }));
    currentOptions = $('#shuffle').checked ? shuffle(indexed) : indexed;
    const letters = ['A', 'B', 'C', 'D'];

    $('#body').innerHTML = `
      ${examBanner}
      <div class="questionBox">
        <h2>${renderRichText(q.prompt)}</h2>
        ${mathStage}
      </div>
      <div id="hintSlot"></div>
      <div class="opts" id="optGrid">
        ${currentOptions.map((opt, i) => `
          <button type="button" class="option" data-idx="${i}">
            <span class="answerLetter">${letters[i]}</span>
            <span class="optBody">${opt.latex ? renderMathHTML(opt.latex, false) : renderRichText(opt.text)}</span>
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
    if ($('#skipToPart2Btn')) {
      $('#skipToPart2Btn').onclick = () => {
        if (confirm('Chuyển sang Phần 2 (3 câu điền đáp án · 10 phút) ngay?')) startExamPart2();
      };
    }
  }

  function handleFillAnswer(rawText) {
    if (locked || pos >= queue.length) return;
    locked = true;
    const q = queue[pos];
    const cleaned = String(rawText ?? '').trim().replace(',', '.').replace(/[^0-9.\-eE+]/g, '');
    const num = Number(cleaned);
    const tol = q.tolerance ?? 0.02;
    const isCorrect = cleaned !== '' && Number.isFinite(num) && Math.abs(num - q.expected) <= tol;

    answered++;
    profile.totalAnswered++;
    if (isCorrect) {
      score++;
      profile.totalCorrect++;
    } else {
      sessionMissed.push(q);
    }
    if (q.formulaId) {
      const m = profile.mastered[q.formulaId] || { n: 0, c: 0 };
      m.n++; if (isCorrect) m.c++;
      profile.mastered[q.formulaId] = m;
    }
    saveProfile();
    examFillAnswers.push({ q, userInput: String(rawText ?? '').trim() || '(bỏ trống)', isCorrect });
    pos++;
    saveActiveExam(pos, true);
    renderQuestion();
  }

  function showHint() {
    if (locked || hintShown || !queue[pos] || mode === 'exam') return;
    hintShown = true;
    const h = queue[pos].hint || 'Hãy để ý đơn vị và hệ số đặc trưng của công thức!';
    $('#hintSlot').innerHTML = `<div class="hintBanner"><b>💡 Gợi ý:</b> ${renderRichText(h)}</div>`;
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
    if (mode === 'exam') {
      examAnswers.push({ q, chosen, isCorrect });
      pos++;
      saveActiveExam(pos, true);
      updateRoundStats();
      renderQuestion();
      return;
    }
    saveCurrentRound(pos + 1);
    if (!isRetryingMissed && getRoundKey()) {
      const badge = $('#resumeBadge');
      if (badge) {
        badge.textContent = `✓ Đã lưu tiến độ (${Math.min(pos + 1, queue.length)}/${queue.length})`;
        badge.classList.remove('hidden');
      }
    }
    if (mode === 'theory') {
      refreshTheoryPartOptions();
      updateTheoryAsideSummary();
    }
    updateRoundStats();

    playTone(isCorrect);

    // Highlight options
    $$('#optGrid .option').forEach((btn, i) => {
      btn.disabled = true;
      if (currentOptions[i].isCorrect) btn.classList.add('correct');
      else if (i === chosenIdx) btn.classList.add('wrong');
    });

    // Render Detailed Explanation Feedback
    const fb = q.feedback || {};
    const correctIdxInView = currentOptions.findIndex(o => o.isCorrect);
    const correctLetter = ['A', 'B', 'C', 'D'][correctIdxInView] || '';
    if (q.isTheory) {
      const correctAnsText = correctIdxInView >= 0 ? (currentOptions[correctIdxInView]?.text || '') : '';
      $('#feedbackSlot').innerHTML = `
        <div class="feedback3 theoryExplain ${isCorrect ? '' : 'bad'}">
          <div class="fbHead">${isCorrect ? `✓ Chính xác! (Đáp án ${correctLetter})` : `✕ Chưa đúng — Đáp án đúng là ${correctLetter}`}</div>
          ${!isCorrect ? `<div class="fbAnsLine"><b>Đáp án đúng (${correctLetter}):</b> ${renderRichText(correctAnsText)}</div>` : ''}
          <div class="fbRow"><b>📖 Giải thích chi tiết:</b> ${renderRichText(fb.why || '')}</div>
          <div class="fbRow"><b>⚠️ Phân tích bẫy &amp; phương án nhiễu:</b> ${renderRichText(fb.trap || '')}</div>
          <div class="fbRow"><b>💡 Chốt kiến thức nhớ nhanh:</b> ${renderRichText(fb.hook || '')}</div>
        </div>
      `;
    } else {
      $('#feedbackSlot').innerHTML = `
        <div class="feedback3 ${isCorrect ? '' : 'bad'}">
          <div class="fbHead">${isCorrect ? '✓ Chính xác!' : '✕ Chưa đúng — Đọc 3 dòng này để nhớ luôn:'}</div>
          <div class="fbRow"><b>1. Vì sao đúng:</b> ${renderRichText(fb.why || '')}</div>
          <div class="fbRow"><b>2. Bẫy cần né:</b> ${renderRichText(fb.trap || '')}</div>
          <div class="fbRow"><b>3. Mẹo nhớ 5 giây:</b> ${renderRichText(fb.hook || '')}</div>
        </div>
      `;
    }

    // Show linked original formula in sidebar
    const linked = FORMULAS.find(f => f.id === q.formulaId);
    if (linked) {
      const ref = $('#quickFormulaRef');
      ref.classList.remove('hidden');
      ref.innerHTML = `
        <b>Công thức gốc · Ch.${linked.chapter}</b>
        <div style="color:var(--muted);margin-top:2px">${renderRichText(linked.title)}</div>
        <div class="refMath">${renderMathHTML(linked.latex, true)}</div>
      `;
    }

    $('#nextRow').style.display = 'flex';
    $('#nextBtn').onclick = () => { pos++; renderQuestion(); };
  }

  function renderEndScreen() {
    clearExamTimer();
    const isExam = mode === 'exam';
    if (isExam && profile.activeExam) {
      profile.activeExam = null;
      saveProfile();
    } else if (!isExam) {
      clearCurrentRound();
    }
    const mcqCorrect = examAnswers.filter(a => a.isCorrect).length;
    const fillCorrect = examFillAnswers.filter(a => a.isCorrect).length;
    const total = isExam ? (examMcqTotal + examFillTotal) : queue.length;
    const displayScore = isExam ? (mcqCorrect + fillCorrect) : score;
    const pct = total ? Math.round((displayScore / total) * 100) : 0;

    let extraHtml = '';
    if (isExam) {
      const allExam = [...examAnswers, ...examFillAnswers];
      const byCh = {};
      allExam.forEach(a => {
        const ch = a.q.chapter;
        byCh[ch] = byCh[ch] || { n: 0, c: 0 };
        byCh[ch].n++;
        if (a.isCorrect) byCh[ch].c++;
      });
      const weak = Object.entries(byCh)
        .filter(([, v]) => v.c < v.n)
        .sort((a, b) => (a[1].c / a[1].n) - (b[1].c / b[1].n));

      extraHtml = `
        <div class="progressgrid" style="margin:18px 0;text-align:left">
          <div class="stat"><small>Phần 1 · Trắc nghiệm (50p)</small><strong>${mcqCorrect}/${examMcqTotal}</strong></div>
          <div class="stat"><small>Phần 2 · Điền đáp án (10p)</small><strong>${fillCorrect}/${examFillTotal}</strong></div>
          <div class="stat"><small>Tổng chính xác</small><strong>${pct}%</strong></div>
        </div>
        <div style="text-align:left;margin-top:16px">
          <h3>Chẩn đoán kết quả thi thử</h3>
          ${weak.length
            ? `<p class="caption">Các chương bạn để mất điểm nhiều nhất:</p>` +
              weak.map(([ch, v]) => `<div class="sectionrow"><strong>Chương ${ch}</strong><span>Đúng ${v.c}/${v.n} câu</span></div>`).join('')
            : '<p class="success"><b>Xuất sắc! Bạn không sai chương nào trong đề thi thử này!</b></p>'}
          ${examFillAnswers.length ? `
            <h3 style="margin-top:18px">Chi tiết 3 câu Điền đáp án (Phần 2)</h3>
            ${examFillAnswers.map((a, idx) => `
              <div class="feedback3 ${a.isCorrect ? '' : 'bad'}" style="margin-top:10px">
                <div class="fbHead">${a.isCorrect ? '✓' : '✕'} Câu điền ${idx + 1} (Ch.${a.q.chapter}) · ${renderRichText(a.q.prompt)}</div>
                <div class="fbRow"><b>Bạn điền:</b> ${esc(a.userInput)} · <b>Đáp án chuẩn:</b> ${esc(a.q.displayAnswer)}</div>
                <div class="fbRow"><b>Lời giải:</b> ${renderRichText(a.q.feedback?.why || '')}</div>
              </div>
            `).join('')}
          ` : ''}
          ${examAnswers.filter(a => !a.isCorrect).length ? `
            <h3 style="margin-top:18px">Xem lại các câu Trắc nghiệm sai (Phần 1)</h3>
            ${examAnswers.filter(a => !a.isCorrect).map(a => `
              <div class="feedback3 bad" style="margin-top:10px">
                <div class="fbHead">Ch.${a.q.chapter} · ${renderRichText(a.q.prompt)}</div>
                <div class="fbRow"><b>Vì sao đúng:</b> ${renderRichText(a.q.feedback?.why || '')}</div>
                <div class="fbRow"><b>Mẹo nhớ:</b> ${renderRichText(a.q.feedback?.hook || '')}</div>
              </div>
            `).join('')}
          ` : ''}
        </div>
      `;
    }

    $('#body').innerHTML = `
      <div class="end">
        <h2>${pct >= 80 ? '🏆 Quá đỉnh!' : pct >= 50 ? '✨ Đang lên tay!' : '🔥 Cố thêm lượt nữa!'}</h2>
        <p style="font-size:20px;font-weight:750;margin:8px 0">Đúng ${displayScore} / ${total} câu (${pct}%)</p>
        <p class="caption">${sessionMissed.length ? `Có ${sessionMissed.length} câu làm sai trong lượt này — bấm ôn lại ngay để khắc sâu!` : 'Không sai câu nào trong lượt này!'}</p>
        <div class="actions" style="justify-content:center;margin-top:16px">
          ${(!isExam && sessionMissed.length) ? `<button class="primary" id="endRetryMissed">⟳ Ôn lại ${sessionMissed.length} câu vừa sai</button>` : ''}
          <button class="${(!isExam && sessionMissed.length) ? 'secondary' : 'primary'}" id="endRestart">Làm đề thi / lượt mới</button>
          <button class="secondary" id="endHome">Về Trang chủ</button>
        </div>
        ${extraHtml}
      </div>
    `;

    if ($('#endRetryMissed')) {
      $('#endRetryMissed').onclick = () => {
        if (mode === 'exam') mode = 'quiz';
        isRetryingMissed = true;
        queue = shuffle(sessionMissed);
        pos = score = answered = streak = 0;
        sessionMissed = [];
        renderQuestion();
      };
    }
    $('#endRestart').onclick = () => { clearCurrentRound(); buildQueue(true); };
    $('#endHome').onclick = () => setMode('home');
  }

  // Review missed in current session
  $('#reviewMissedBtn').onclick = () => {
    if (!sessionMissed.length || mode === 'exam') return;
    isRetryingMissed = true;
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
      const h = pageHash(mode, filterChapter, filterTier, filterFormulaId);
      if (location.hash !== h) try { history.replaceState(null, '', h); } catch {}
      buildQueue(false);
    };
  });
  $('#quizChapterSelect').onchange = e => {
    filterChapter = e.target.value;
    const h = pageHash(mode, filterChapter, filterTier, filterFormulaId);
    if (location.hash !== h) try { history.replaceState(null, '', h); } catch {}
    buildQueue(false);
  };
  if ($('#theoryPartSelect')) {
    $('#theoryPartSelect').onchange = e => {
      filterTheoryPart = e.target.value;
      profile.lastTheoryPart = filterTheoryPart;
      saveProfile();
      const h = pageHash(mode, filterChapter, filterTier, filterFormulaId);
      if (location.hash !== h) try { history.replaceState(null, '', h); } catch {}
      buildQueue(false);
      refreshTheoryPartOptions();
      updateTheoryAsideSummary();
    };
  }
  $('#hintBtn').onclick = showHint;
  $('#restart').onclick = () => { clearCurrentRound(); buildQueue(true); };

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
      const chParamCount = (window.generateChapterParametricQuestions ? window.generateChapterParametricQuestions(ch.id).length : 0);
      const chTotalQ = chFormulas.length * 2 + chParamCount + QUIZ_BANK.filter(q => q.chapter === ch.id && q.tier !== 3).length;
      const savedRound = profile.chapterRounds?.[`${ch.id}:all`];
      const inProg = savedRound && savedRound.pos > 0 && savedRound.pos < savedRound.queue.length;
      return `
        <button type="button" class="studyDeck" data-open-ch="${ch.id}">
          <span class="studyDeckFace">
            <span class="studyDeckCover mathCover">${renderRichText(ch.code)}</span>
            <strong>${esc(ch.short)}</strong>
            <small>${chFormulas.length} công thức · ${chTotalQ} quiz</small>
            <span class="tilebadge">${chDone}/${chFormulas.length} đã nhớ</span>
            ${inProg ? `<span class="deckResume">▶ Đang làm dở ${savedRound.pos}/${savedRound.queue.length}</span>` : ''}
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
      return `
        <article class="formulaCard">
          <div class="fcTop">
            <span class="fcCh">Chương ${f.chapter}</span>
            ${statusBadge}
          </div>
          <h3 class="fcTitle">${renderRichText(f.title)}</h3>
          <div class="fcMath ${blindMode ? 'blind' : ''}" data-reveal-math title="Bấm để xem/che công thức">
            ${renderMathHTML(f.latex, true)}
          </div>
          <div class="fcMeta"><b>Biến &amp; Đơn vị:</b> ${renderRichText(f.vars)}</div>
          <div class="fcMeta"><b>Bản chất 1 câu:</b> ${renderRichText(f.intuition)}</div>
          <div class="fcMeta"><b>Mẹo nhớ 5 giây:</b> ${renderRichText(f.hook)}</div>
          ${f.trap ? `<div class="fcTrap"><b>⚡ Bẫy HUST:</b> ${renderRichText(f.trap)}</div>` : ''}
          <div class="fcFoot">
            <small class="caption">${(f.tags || []).map(t => '#' + t).join(' ')}</small>
            <button type="button" class="secondary" data-practice-formula="${esc(f.id)}">⇄ Luyện Quiz ›</button>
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

  // ================= THEORY VAULT (KHO LÝ THUYẾT 100 CÂU) =================
  let theoryBlindMode = !!profile.theoryPrefs?.blind;

  function syncTheoryVaultPrefsUI() {
    const prefs = profile.theoryPrefs || { part: 'all', status: 'all', blind: false };
    theoryBlindMode = !!prefs.blind;
    if ($('#theoryPartFilter')) $('#theoryPartFilter').value = prefs.part || 'all';
    if ($('#theoryStatusFilter')) $('#theoryStatusFilter').value = prefs.status || 'all';
    if ($('#theoryBlindToggle')) {
      $('#theoryBlindToggle').setAttribute('aria-pressed', String(theoryBlindMode));
      $('#theoryBlindToggle').textContent = theoryBlindMode ? '👁 Đang che đáp án' : '🙈 Che đáp án';
      $('#theoryBlindToggle').className = theoryBlindMode ? 'primary' : 'secondary';
    }
  }

  function saveTheoryVaultPrefs() {
    profile.theoryPrefs = {
      part: $('#theoryPartFilter')?.value || 'all',
      status: $('#theoryStatusFilter')?.value || 'all',
      blind: !!theoryBlindMode
    };
    saveProfile();
  }

  function renderTheoryVault() {
    if (!$('#theoryList')) return;
    const q = ($('#theorySearch')?.value || '').trim().toLowerCase();
    const partVal = $('#theoryPartFilter')?.value || 'all';
    const statusVal = $('#theoryStatusFilter')?.value || 'all';
    const letters = ['A', 'B', 'C', 'D'];

    const strip = $('#theoryVaultProgress');
    if (strip) {
      const stAll = getTheoryStats('all');
      const best = getBestInProgressTheoryRound();
      strip.innerHTML = `
        <div class="theoryProgTop">
          <div class="theoryProgMeta">
            <span>Đã nhớ: <strong>${stAll.done}/${stAll.total}</strong> (${stAll.pct}%)</span>
            <span>Cần ôn: <strong style="color:var(--red)">${stAll.missed}</strong></span>
            <span>Chưa luyện: <strong>${stAll.fresh}</strong></span>
          </div>
          <button type="button" class="primary" id="theoryResumeFromVaultBtn" style="padding:8px 14px;font-size:13px">
            ${best ? `▶ Tiếp tục Luyện Lý thuyết (câu ${best.round.pos + 1}/${best.round.queue.length})` : '▶ Luyện Lý thuyết ngay'}
          </button>
        </div>
        <div class="minibar"><i style="width:${stAll.pct}%"></i></div>
      `;
      $('#theoryResumeFromVaultBtn').onclick = () => {
        const targetPart = best ? best.part : (partVal !== 'all' ? partVal : pickDefaultTheoryPart());
        const partObj = THEORY_PARTS.find(p => String(p.id) === String(targetPart));
        setMode('theory', {
          theoryPart: targetPart,
          from: 'theoryVault',
          customTitle: partObj ? `Luyện Lý thuyết · ${partObj.short}` : 'Luyện Lý thuyết (100 câu)',
          customSub: partObj ? partObj.title : 'Toàn bộ 100 câu trắc nghiệm lý thuyết 5 phần.'
        });
      };
    }

    const list = THEORY_BANK.filter(item => {
      if (partVal !== 'all' && String(item.part) !== partVal) return false;
      const h = profile.qHistory[item.id];
      const isMissed = profile.mistakes.includes(item.id);
      const isDone = (h?.c || 0) > 0 && !isMissed;
      if (statusVal === 'new' && (isDone || isMissed || (h?.n || 0) > 0)) return false;
      if (statusVal === 'done' && !isDone) return false;
      if (statusVal === 'missed' && !isMissed) return false;
      if (q) {
        const hay = `${item.prompt} ${item.options.map(o => o.text).join(' ')} chương ${item.chapter}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    if ($('#theoryCount')) {
      $('#theoryCount').textContent = `Hiển thị ${list.length}/${THEORY_BANK.length} câu lý thuyết`;
    }

    if (!list.length) {
      $('#theoryList').innerHTML = `<div class="card empty"><p class="caption">Không tìm thấy câu lý thuyết nào khớp với bộ lọc.</p></div>`;
      return;
    }

    $('#theoryList').innerHTML = list.map(item => {
      const partObj = THEORY_PARTS.find(p => p.id === item.part);
      const h = profile.qHistory[item.id];
      const isMissed = profile.mistakes.includes(item.id);
      const isDone = (h?.c || 0) > 0 && !isMissed;
      const statusBadge = isMissed
        ? `<span class="tilebadge" style="background:color-mix(in srgb,var(--red) 16%,transparent);color:var(--red)">✕ Cần ôn</span>`
        : isDone
          ? `<span class="tilebadge" style="background:color-mix(in srgb,var(--green) 16%,transparent);color:var(--green)">✓ Đã nhớ (${h.c}/${h.n})</span>`
          : `<span class="tilebadge">Chưa luyện</span>`;
      const correctOpt = item.options[item.correct];
      return `
        <article class="formulaCard">
          <div class="fcTop">
            <span class="fcCh">${esc(partObj ? partObj.short : 'Ch.' + item.chapter)}</span>
            ${statusBadge}
          </div>
          <h3 class="fcTitle">${renderRichText(item.prompt)}</h3>
          <div class="theoryAnsBox ${theoryBlindMode ? 'blind' : ''}" data-reveal-ans title="Bấm để xem/che đáp án">
            <span class="theoryAnsText"><b>Đáp án ${letters[item.correct]}:</b> ${renderRichText(correctOpt ? correctOpt.text : '')}</span>
          </div>
          <details>
            <summary class="caption" style="cursor:pointer;user-select:none">Xem 4 lựa chọn A / B / C / D &amp; giải thích chi tiết</summary>
            <div class="theoryChoicesMini">
              ${item.options.map((o, idx) => `
                <div class="tcItem ${idx === item.correct ? 'isAns' : ''}">
                  <b>${letters[idx]}.</b> ${renderRichText(o.text)}
                </div>
              `).join('')}
            </div>
            ${item.feedback ? `
              <div class="theoryVaultExplain">
                <div><b>📖 Giải thích chi tiết:</b> ${renderRichText(item.feedback.why || '')}</div>
                <div><b>⚠️ Bẫy &amp; phương án nhiễu:</b> ${renderRichText(item.feedback.trap || '')}</div>
                <div><b>💡 Chốt nhớ nhanh:</b> ${renderRichText(item.feedback.hook || '')}</div>
              </div>
            ` : ''}
          </details>
          <div class="theoryCardActions">
            <button type="button" class="theoryMarkBtn ${isDone ? 'isDone' : ''}" data-mark-theory="done" data-tid="${esc(item.id)}">✓ Đã nhớ</button>
            <button type="button" class="theoryMarkBtn ${isMissed ? 'isMissed' : ''}" data-mark-theory="missed" data-tid="${esc(item.id)}">✕ Cần ôn</button>
          </div>
          <div class="fcFoot">
            <small class="caption">Chương ${item.chapter} · Câu ${item.num}/100</small>
            <button type="button" class="secondary" data-practice-theory="${esc(item.id)}">Luyện câu này ›</button>
          </div>
        </article>
      `;
    }).join('');

    $$('#theoryList [data-reveal-ans]').forEach(box => {
      box.onclick = () => {
        if (box.classList.contains('blind')) box.classList.toggle('revealed');
      };
    });
    $$('#theoryList [data-mark-theory]').forEach(btn => {
      btn.onclick = () => {
        const tid = btn.dataset.tid;
        const kind = btn.dataset.markTheory;
        const savedScroll = window.scrollY;
        const prev = profile.qHistory[tid] || { n: 0, c: 0 };
        const currentlyMissed = profile.mistakes.includes(tid);
        const currentlyDone = (prev.c || 0) > 0 && !currentlyMissed;

        if (kind === 'done') {
          if (currentlyDone) {
            delete profile.qHistory[tid];
          } else {
            profile.qHistory[tid] = {
              n: Math.max(1, prev.n || 0, prev.c || 0),
              c: Math.max(1, prev.c || 0)
            };
            profile.mistakes = profile.mistakes.filter(id => id !== tid);
          }
        } else if (kind === 'missed') {
          if (currentlyMissed) {
            profile.mistakes = profile.mistakes.filter(id => id !== tid);
          } else {
            if (!profile.mistakes.includes(tid)) profile.mistakes.push(tid);
            if (!profile.qHistory[tid] || (profile.qHistory[tid].n || 0) < 1) {
              profile.qHistory[tid] = { n: 1, c: prev.c || 0 };
            }
          }
        }
        saveProfile();
        renderTheoryVault();
        window.scrollTo({ top: savedScroll });
      };
    });
    $$('#theoryList [data-practice-theory]').forEach(btn => {
      btn.onclick = () => {
        const tid = btn.dataset.practiceTheory;
        const item = THEORY_BANK.find(x => x.id === tid);
        setMode('theory', {
          theoryId: tid,
          from: 'theoryVault',
          customTitle: item ? `Ôn lý thuyết · Câu ${item.num}` : 'Ôn lý thuyết',
          customSub: 'Kiểm tra lại câu lý thuyết này và ghi nhận vào tiến độ.'
        });
      };
    });
  }

  if ($('#theorySearch')) $('#theorySearch').oninput = renderTheoryVault;
  if ($('#theoryPartFilter')) {
    $('#theoryPartFilter').onchange = () => { saveTheoryVaultPrefs(); renderTheoryVault(); };
  }
  if ($('#theoryStatusFilter')) {
    $('#theoryStatusFilter').onchange = () => { saveTheoryVaultPrefs(); renderTheoryVault(); };
  }
  if ($('#theoryBlindToggle')) {
    $('#theoryBlindToggle').onclick = () => {
      theoryBlindMode = !theoryBlindMode;
      $('#theoryBlindToggle').setAttribute('aria-pressed', String(theoryBlindMode));
      $('#theoryBlindToggle').textContent = theoryBlindMode ? '👁 Đang che đáp án' : '🙈 Che đáp án';
      $('#theoryBlindToggle').className = theoryBlindMode ? 'primary' : 'secondary';
      saveTheoryVaultPrefs();
      renderTheoryVault();
    };
  }
  if ($('#theoryStartFilteredBtn')) {
    $('#theoryStartFilteredBtn').onclick = () => {
      const partVal = $('#theoryPartFilter')?.value || 'all';
      const partObj = THEORY_PARTS.find(p => String(p.id) === partVal);
      setMode('theory', {
        theoryPart: partVal,
        from: 'theoryVault',
        customTitle: partObj ? `Luyện Lý thuyết · ${partObj.short}` : 'Luyện Lý thuyết (100 câu)',
        customSub: partObj ? partObj.title : 'Toàn bộ 100 câu trắc nghiệm lý thuyết 5 phần.'
      });
    };
  }

  // ================= PROGRESS PANEL (JOURNEY RAIL) =================
  function renderProgress() {
    const masteredCount = getMasteredCount();
    const theoryDone = getTheoryStats('all').done;
    const acc = profile.totalAnswered ? Math.round((profile.totalCorrect / profile.totalAnswered) * 100) : 0;

    $('#progressPanel').innerHTML = `
      <h2>Tiến độ học tập IT4593</h2>
      <div class="progressgrid">
        <div class="stat"><small>Công thức đã trả lời đúng</small><strong>${masteredCount}/${FORMULAS.length}</strong></div>
        <div class="stat"><small>Câu lý thuyết đã nhớ</small><strong>${theoryDone}/${THEORY_BANK.length}</strong></div>
        <div class="stat"><small>Tổng lượt trả lời</small><strong>${profile.totalAnswered}</strong></div>
        <div class="stat"><small>Tỷ lệ chính xác</small><strong>${acc}%</strong></div>
      </div>

      <h3>Tiến độ Kho Lý thuyết (${THEORY_BANK.length} câu · 5 phần)</h3>
      <p class="caption">Mỗi ô xanh lá là câu lý thuyết bạn đã trả lời đúng. Bấm vào phần hoặc số câu bất kỳ để luyện ngay.</p>
      <div class="progChapters" style="margin-bottom:14px">
        ${THEORY_PARTS.map(p => {
          const st = getTheoryStats(p.id);
          const r = profile.chapterRounds?.[`theory:${p.id}`];
          const rLen = r && Array.isArray(r.queue) ? r.queue.length : 0;
          const inProg = r && r.pos > 0 && r.pos < rLen;
          return `
            <div class="sectionrow" style="cursor:pointer" data-practice-tpart="${p.id}">
              <div>
                <strong>${esc(p.title)}</strong>
                ${inProg ? `<div class="deckResume">▶ Đang làm dở ${r.pos}/${rLen}</div>` : ''}
              </div>
              <span class="tilebadge">${st.done}/${st.total} đã nhớ ›</span>
            </div>
          `;
        }).join('')}
      </div>
      <div class="journeyrail" style="margin-bottom:22px">
        ${THEORY_BANK.map(q => {
          const done = isTheoryDone(q.id);
          return `<button type="button" class="journeypoint ${done ? 'done' : ''}" data-tp="${esc(q.id)}" title="Câu ${q.num} (Ch.${q.chapter})">${q.num}</button>`;
        }).join('')}
      </div>

      <h3>Bản đồ Công thức (Journey Rail)</h3>
      <p class="caption">Mỗi ô màu xanh lá là một công thức bạn đã trả lời đúng ít nhất một lần. Bấm vào ô bất kỳ để xem hoặc luyện công thức đó.</p>
      <div class="journeyrail">
        ${FORMULAS.map(f => {
          const done = (profile.mastered[f.id]?.c || 0) > 0;
          return `<button type="button" class="journeypoint mathPoint ${done ? 'done' : ''}" data-jp="${esc(f.id)}" title="Ch.${f.chapter}: ${esc(f.title.replace(/\$/g, ''))}">${renderRichText(f.code)}</button>`;
        }).join('')}
      </div>

      <h3>Tất cả ${FORMULAS.length} công thức cần nhớ (theo 12 chương)</h3>
      <p class="caption">Mở từng chương để xem trọn bộ công thức cần thuộc, theo dõi số lần làm đúng và bấm luyện ngay.</p>
      <div class="progChapters">
        ${CHAPTERS.map(ch => {
          const list = FORMULAS.filter(f => f.chapter === ch.id);
          const done = list.filter(f => (profile.mastered[f.id]?.c || 0) > 0).length;
          return `
            <details class="progChapter" open>
              <summary class="progChapterHead">
                <strong>${esc(ch.title)}</strong>
                <span class="tilebadge">${done}/${list.length} đã nhớ</span>
              </summary>
              <div class="progFormulaList">
                ${list.map(f => {
                  const m = profile.mastered[f.id];
                  const isDone = (m?.c || 0) > 0;
                  return `
                    <div class="progFormulaRow ${isDone ? 'done' : ''}">
                      <div class="progFormulaInfo">
                        <div class="progFormulaTitle">
                          <span class="progDot">${isDone ? '✓' : '○'}</span>
                          <strong>${renderRichText(f.title)}</strong>
                          <small class="caption">${m ? `(${m.c}/${m.n} đúng)` : '(Chưa luyện)'}</small>
                        </div>
                        <div class="progFormulaMath">${renderMathHTML(f.latex, false)}</div>
                      </div>
                      <button type="button" class="secondary progPracticeBtn" data-jp="${esc(f.id)}">Ôn ngay ›</button>
                    </div>
                  `;
                }).join('')}
              </div>
            </details>
          `;
        }).join('')}
      </div>
    `;

    $$('#progressPanel [data-jp]').forEach(btn => {
      btn.onclick = () => {
        const fid = btn.dataset.jp;
        const f = FORMULAS.find(x => x.id === fid);
        setMode('quiz', {
          formulaId: fid,
          customTitle: f ? `Ôn riêng · ${f.title}` : 'Ôn công thức',
          customSub: 'Đầy đủ Xuôi & Ngược + Thế số đổi số liệu cho công thức này.'
        });
      };
    });
    $$('#progressPanel [data-tp]').forEach(btn => {
      btn.onclick = () => {
        const tid = btn.dataset.tp;
        const item = THEORY_BANK.find(x => x.id === tid);
        setMode('theory', {
          theoryId: tid,
          from: 'progress',
          customTitle: item ? `Ôn lý thuyết · Câu ${item.num}` : 'Ôn lý thuyết',
          customSub: 'Kiểm tra lại câu lý thuyết này và ghi nhận vào tiến độ.'
        });
      };
    });
    $$('#progressPanel [data-practice-tpart]').forEach(row => {
      row.onclick = () => {
        const pid = row.dataset.practiceTpart;
        const p = THEORY_PARTS.find(x => String(x.id) === pid);
        setMode('theory', {
          theoryPart: pid,
          from: 'progress',
          customTitle: p ? `Luyện Lý thuyết · ${p.short}` : 'Luyện Lý thuyết',
          customSub: p ? p.title : ''
        });
      };
    });
  }

  // ================= ACCOUNT DIALOG =================
  const accDialog = $('#accountDialog');
  $('#accountButton').onclick = () => { updateAccountUI(); accDialog.showModal(); };
  $('#closeAccount').onclick = () => accDialog.close();
  accDialog.addEventListener('close', () => { pendingFacebook = null; linkNotice(''); });

  $('#googleLogin').onclick = () => loginWith('Google');
  $('#facebookLogin').onclick = () => loginWith('Facebook');
  $('#googleLogout').onclick = logoutAccount;
  $('#linkFacebook').onclick = linkFacebookToProfile;
  $('#saveConfig').onclick = saveFirebaseConfig;

  $('#profileSelect').onchange = e => {
    if (cloudUser || cloudBusy) return;
    activeProfileId = e.target.value;
    writeLocal('activeProfile', activeProfileId);
    activeKey = 'profile:' + activeProfileId;
    profile = sanitizeProfile(readLocal(activeKey, freshProfile()));
    updateAccountUI();
    setMode(mode, { keepFilters: true, updateUrl: false });
  };
  $('#localForm').onsubmit = e => {
    e.preventDefault();
    if (cloudUser || cloudBusy) return;
    const name = $('#profileName').value.trim();
    if (!name) return;
    const id = 'p_' + Date.now().toString(36);
    profiles.push({ id, name });
    writeLocal('profiles', profiles);
    activeProfileId = id;
    writeLocal('activeProfile', id);
    activeKey = 'profile:' + id;
    profile = freshProfile();
    saveProfile();
    $('#profileName').value = '';
    updateAccountUI();
    setMode(mode, { keepFilters: true, updateUrl: false });
  };
  $('#exportDataBtn').onclick = () => {
    const blob = new Blob([JSON.stringify({ profiles, activeProfileId, profile }, null, 2)], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `it4593-lab-backup-${cloudUser ? 'cloud' : activeProfileId}.json`;
    a.click();
    URL.revokeObjectURL(a.href);
  };
  $('#importDataBtn').onclick = () => $('#importFileInput').click();
  $('#importFileInput').onchange = async e => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    try {
      const parsed = JSON.parse(await file.text());
      const incoming = sanitizeProfile(parsed.profile || parsed);
      profile = incoming;
      saveProfile();
      cloudStatus = 'Đã nhập tiến độ từ file JSON thành công!';
      updateAccountUI();
      setMode(mode, { keepFilters: true, updateUrl: false });
    } catch {
      cloudStatus = 'File JSON không hợp lệ.';
      updateAccountUI();
    }
  };
  $('#resetProgressBtn').onclick = () => {
    if (!confirm('Xóa toàn bộ tiến độ của hồ sơ hiện tại?')) return;
    profile = freshProfile();
    saveProfile();
    accDialog.close();
    setMode(mode, { keepFilters: true, updateUrl: false });
  };

  // ================= WIRE GLOBAL BUTTONS =================
  $$('[data-go]').forEach(btn => {
    btn.onclick = () => setMode(btn.dataset.go);
  });
  $$('#mainMenu [data-mode]').forEach(btn => {
    btn.onclick = () => setMode(btn.dataset.mode);
  });

  // ================= BOOT =================
  if ($('#shuffle')) {
    $('#shuffle').checked = !!readLocal('shuffle', true);
    $('#shuffle').addEventListener('change', () => {
      writeLocal('shuffle', $('#shuffle').checked);
    });
  }
  initSelects();
  updateAccountUI();
  restoreFromHash();

  // Auto-connect Firebase to restore existing signed-in session
  const fbCfg = readLocal('firebase-config', null) || DEFAULT_FIREBASE_CONFIG;
  if (fbCfg) {
    $('#firebaseJson').value = JSON.stringify(fbCfg, null, 2);
    connectFirebase(fbCfg).catch(() => {
      cloudStatus = 'Không kết nối được Firebase (đang học offline).';
      updateAccountUI();
    });
  }

  // Re-render once KaTeX finishes loading if deferred script arrived later
  window.addEventListener('load', () => {
    if (mode === 'vault') renderVault();
    else if (mode === 'theoryVault') renderTheoryVault();
    else if (mode === 'progress') renderProgress();
    else if (['quiz', 'theory', 'traps', 'dynamic', 'exam', 'review'].includes(mode) && !locked) renderQuestion();
  });
})();
