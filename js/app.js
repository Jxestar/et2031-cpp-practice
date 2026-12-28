// ET2031 C/C++ Practice Web App
(function () {
  const META = window.ET2031_META;
  const QUESTIONS = window.ET2031_QUESTIONS;
  const SLIDE_HINTS = window.ET2031_SLIDE_HINTS;
  const ROADMAP = window.ET2031_ROADMAP;
  const EXPLAIN = window.ET2031_EXPLAIN;
  const Q_MAP = new Map(QUESTIONS.map((q) => [q.id, q]));
  const STORAGE_KEY = "et2031_hust_state_v1";

  // Persistent state
  let store = loadStore();

  // Ephemeral UI state
  let currentView = "dashboard"; // dashboard | roadmap | workspace | bank | slides | analytics
  let activeSlideId = "C4";
  let roadmapHideDone = false;
  let expStepState = {}; // { [qId]: { step: 0, showAll: false } }

  function getExpState(qId, totalSteps) {
    if (!expStepState[qId]) expStepState[qId] = { step: 0, showAll: true };
    const st = expStepState[qId];
    if (st.step >= totalSteps) st.step = Math.max(0, totalSteps - 1);
    if (st.step < 0) st.step = 0;
    return st;
  }
  let bankState = {
    search: "",
    part: "all",
    diff: "all",
    status: "all",
    showAllExp: false,
    expandedIds: new Set(),
    hintIds: new Set()
  };

  // Active Practice / Exam session
  let session = null;
  let timerHandle = null;

  function defaultStore() {
    return {
      theme: "light",
      // Per-question best/last attempt in practice: { [qId]: { chosen, correct, attempts } }
      records: {},
      bookmarks: [],
      roadmapDone: [],
      roadmapConfig: {
        mode: "standard14", // sprint7 | standard14 | deep35 | custom
        examDate: ROADMAP ? ROADMAP.getDefaultExamDateISO() : "",
        goal: "good", // pass | good | master
        checkedModules: []
      },
      examHistory: [] // { title, score, total, durationSec, date }
    };
  }

  function loadStore() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaultStore();
      const parsed = JSON.parse(raw);
      const def = defaultStore();
      const merged = Object.assign(def, parsed);
      merged.roadmapConfig = Object.assign({}, def.roadmapConfig, parsed.roadmapConfig || {});
      if (!Array.isArray(merged.roadmapConfig.checkedModules)) merged.roadmapConfig.checkedModules = [];
      return merged;
    } catch {
      return defaultStore();
    }
  }

  function saveStore() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(store));
    } catch {
      // ignore quota errors
    }
  }

  function esc(str) {
    return window.CppHighlight.esc(String(str ?? ""));
  }

  function showToast(msg) {
    const el = document.getElementById("toast");
    el.textContent = msg;
    el.classList.remove("hidden");
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => el.classList.add("hidden"), 2300);
  }

  function applyTheme() {
    document.documentElement.setAttribute("data-theme", store.theme);
    const icon = document.getElementById("themeIcon");
    if (icon) icon.textContent = store.theme === "dark" ? "☀️" : "🌙";
  }

  function toggleTheme() {
    store.theme = store.theme === "dark" ? "light" : "dark";
    saveStore();
    applyTheme();
  }

  function isBookmarked(qId) {
    return store.bookmarks.includes(qId);
  }

  function toggleBookmark(qId) {
    const idx = store.bookmarks.indexOf(qId);
    if (idx === -1) {
      store.bookmarks.push(qId);
      showToast("Đã đánh dấu câu hỏi");
    } else {
      store.bookmarks.splice(idx, 1);
      showToast("Đã bỏ đánh dấu");
    }
    saveStore();
  }

  function getStats() {
    const records = store.records;
    const total = QUESTIONS.length;
    let answered = 0;
    let correct = 0;
    let wrong = 0;
    let hardSolved = 0;
    const hardTotal = QUESTIONS.filter((q) => q.hard).length;

    for (const q of QUESTIONS) {
      const r = records[q.id];
      if (r) {
        answered++;
        if (r.correct) {
          correct++;
          if (q.hard) hardSolved++;
        } else {
          wrong++;
        }
      }
    }
    return { total, answered, correct, wrong, hardSolved, hardTotal };
  }

  function getPartStats(partId) {
    const pqs = QUESTIONS.filter((q) => q.part === partId);
    let answered = 0, correct = 0;
    for (const q of pqs) {
      const r = store.records[q.id];
      if (r) {
        answered++;
        if (r.correct) correct++;
      }
    }
    return { total: pqs.length, answered, correct };
  }

  function getSlideById(id) {
    return META.slides.find((s) => s.id === id) || META.slides[0];
  }

  function guessSlideId(q) {
    const ref = (q.explanation && q.explanation.slideRef) || "";
    const m = ref.match(/\b(C[012457])\b/);
    if (m) return m[1];
    const partMeta = META.parts.find((p) => p.id === q.part);
    return (partMeta && partMeta.slideIds[0]) || "C4";
  }

  // Session Management
  function stopTimer() {
    if (timerHandle) {
      clearInterval(timerHandle);
      timerHandle = null;
    }
  }

  function startSession({ title, mode, questions, durationMin = 75 }) {
    stopTimer();
    if (!questions || questions.length === 0) {
      showToast("Không có câu hỏi nào phù hợp!");
      return;
    }
    session = {
      title,
      mode, // 'practice' | 'exam'
      questions,
      index: 0,
      answers: {}, // { [qId]: 'A'|'B'|'C'|'D' }
      revealed: {}, // for practice manual reveal
      hints: {}, // { [qId]: 0 | 1 | 2 | 3 } progressive slide hint level
      submitted: false,
      reviewOnlyWrong: false,
      startedAt: Date.now(),
      durationSec: durationMin * 60,
      remainingSec: durationMin * 60
    };

    if (mode === "exam") {
      timerHandle = setInterval(() => {
        if (!session || session.submitted) {
          stopTimer();
          return;
        }
        session.remainingSec--;
        const badge = document.getElementById("examTimer");
        if (badge) {
          badge.textContent = "⏱ " + formatTime(session.remainingSec);
          if (session.remainingSec <= 600) badge.classList.add("urgent");
        }
        if (session.remainingSec <= 0) {
          submitExam(true);
        }
      }, 1000);
    }

    switchView("workspace");
  }

  function startHustMockExam() {
    // Draw 40 weighted questions following real HUST ET2031 exam distribution
    const picked = [];
    for (const part of META.parts) {
      const pool = QUESTIONS.filter((q) => q.part === part.id).slice();
      shuffle(pool);
      picked.push(...pool.slice(0, part.examWeight));
    }
    shuffle(picked);
    startSession({
      title: "Đề thi thử tổng hợp HUST ET2031 (40 câu theo tỉ lệ đề thật)",
      mode: "exam",
      questions: picked,
      durationMin: 75
    });
  }

  function shuffle(arr) {
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }

  function formatTime(sec) {
    const s = Math.max(0, sec);
    const m = Math.floor(s / 60);
    const r = s % 60;
    return `${String(m).padStart(2, "0")}:${String(r).padStart(2, "0")}`;
  }

  function recordAnswer(q, letter) {
    const isCorrect = letter === q.answer;
    const prev = store.records[q.id];
    store.records[q.id] = {
      chosen: letter,
      correct: isCorrect,
      attempts: (prev ? prev.attempts : 0) + 1
    };
    saveStore();
  }

  function submitExam(auto = false) {
    if (!session || session.submitted) return;
    const unanswered = session.questions.filter((q) => !session.answers[q.id]).length;
    if (!auto && unanswered > 0) {
      const ok = confirm(`Bạn còn ${unanswered} câu chưa chọn đáp án. Bạn có chắc muốn nộp bài ngay?`);
      if (!ok) return;
    }
    stopTimer();
    session.submitted = true;
    session.elapsedSec = Math.round((Date.now() - session.startedAt) / 1000);

    let score = 0;
    for (const q of session.questions) {
      const chosen = session.answers[q.id];
      if (chosen) {
        recordAnswer(q, chosen);
        if (chosen === q.answer) score++;
      }
    }

    store.examHistory.unshift({
      title: session.title,
      score,
      total: session.questions.length,
      durationSec: session.elapsedSec,
      date: new Date().toLocaleString("vi-VN")
    });
    if (store.examHistory.length > 20) store.examHistory.length = 20;
    saveStore();

    if (auto) showToast("Hết giờ làm bài! Đã tự động chấm điểm.");
    render();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function switchView(view) {
    currentView = view;
    document.querySelectorAll(".nav-btn").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.view === view);
    });
    render();
    window.scrollTo({ top: 0, behavior: "instant" });
  }

  // ==================== RENDERERS ====================

  function render() {
    const root = document.getElementById("appRoot");
    if (currentView === "dashboard") root.innerHTML = renderDashboard();
    else if (currentView === "roadmap") root.innerHTML = renderRoadmap();
    else if (currentView === "workspace") root.innerHTML = renderWorkspace();
    else if (currentView === "bank") root.innerHTML = renderBank();
    else if (currentView === "slides") root.innerHTML = renderSlides();
    else if (currentView === "analytics") root.innerHTML = renderAnalytics();
  }

  function renderDashboard() {
    const st = getStats();
    const acc = st.answered ? Math.round((st.correct / st.answered) * 100) : 0;
    const wrongCount = st.wrong;
    const bmCount = store.bookmarks.length;

    const partsHtml = META.parts.map((part) => {
      const ps = getPartStats(part.id);
      const pct = Math.round((ps.correct / ps.total) * 100);
      const slideBadges = part.slideIds
        .map((sid) => `<button type="button" class="pill pill-slide" data-open-slide="${sid}" title="Xem tóm tắt Slide ${sid}">📘 Slide ${sid}</button>`)
        .join("");

      return `
        <article class="card part-card">
          <div class="part-card-head">
            <div>
              <span class="part-roman">Phần ${part.roman} · 40 câu</span>
              <h3 class="part-title">${esc(part.title)}</h3>
            </div>
            <span class="pill ${pct >= 80 ? "pill-success" : ""}">${ps.correct}/${ps.total} đúng</span>
          </div>
          <p class="part-focus">${esc(part.focus)}</p>
          <div class="part-meta-badges">
            <span class="pill pill-hard">★ 11 câu khó</span>
            <span class="pill">Tỉ trọng đề thật: ${part.realFreq.pct}</span>
            ${slideBadges}
          </div>
          <div class="progress-row">
            <div class="progress-track"><div class="progress-fill" style="width:${pct}%"></div></div>
            <span>${pct}% thành thạo</span>
          </div>
          <div class="part-actions">
            <button type="button" class="btn btn-primary btn-sm" data-practice-part="${part.id}">▶ Ôn tập (Giải thích ngay)</button>
            <button type="button" class="btn btn-sm" data-exam-part="${part.id}">⏱ Thi thử 75 phút</button>
            <button type="button" class="btn btn-sm" data-bank-part="${part.id}">🔍 Xem danh sách</button>
          </div>
        </article>
      `;
    }).join("");

    const historyHtml = store.examHistory.length
      ? `
        <div class="card info-card" style="margin-top:1rem;">
          <h3>🏆 Lịch sử thi thử gần đây</h3>
          <table class="data-table">
            <thead>
              <tr><th>Đề thi</th><th>Điểm</th><th>Thời gian</th><th>Ngày làm</th></tr>
            </thead>
            <tbody>
              ${store.examHistory.slice(0, 5).map((h) => `
                <tr>
                  <td>${esc(h.title)}</td>
                  <td><strong>${h.score}/${h.total}</strong> (${((h.score / h.total) * 10).toFixed(1)}/10)</td>
                  <td>${formatTime(h.durationSec)}</td>
                  <td>${esc(h.date)}</td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
      `
      : "";

    return `
      <section class="hero">
        <div>
          <span class="hero-kicker">ĐẠI HỌC BÁCH KHOA HÀ NỘI · TRƯỜNG ĐIỆN – ĐIỆN TỬ</span>
          <h1>Ôn luyện Kỹ thuật lập trình C/C++ (ET2031)</h1>
          <p>Trọn bộ <strong>320 câu trắc nghiệm</strong> (8 phần × 40 câu) kèm đáp án chuẩn kiểm chứng bằng g++ 13 &amp; clang 18, <strong>gợi ý câu trả lời 3 mức trích dẫn trực tiếp Slide <code>llethi</code></strong>, hướng tư duy từng bước và cảnh báo bẫy.</p>
          <div class="hero-actions">
            <button type="button" class="hero-btn-main" id="btnStartMock">⚡ Làm đề thi thử HUST (40 câu / 75p)</button>
            <button type="button" class="hero-btn-ghost" data-goto-view="roadmap">🗺️ Lộ trình học cá nhân</button>
            <button type="button" class="hero-btn-ghost" data-goto-view="slides">📘 Slide llethi</button>
            <button type="button" class="hero-btn-ghost" data-goto-view="bank">🔍 Tra cứu 320 câu</button>
          </div>
        </div>
        <div class="hero-stats">
          <div class="stat-tile">
            <div class="stat-tile-val">${st.answered}<span style="font-size:0.9rem;font-weight:500;opacity:0.75"> / ${st.total}</span></div>
            <div class="stat-tile-lbl">Câu đã luyện</div>
          </div>
          <div class="stat-tile">
            <div class="stat-tile-val">${acc}%</div>
            <div class="stat-tile-lbl">Độ chính xác (${st.correct} đúng)</div>
          </div>
          <div class="stat-tile">
            <div class="stat-tile-val">${st.hardSolved}<span style="font-size:0.9rem;font-weight:500;opacity:0.75"> / ${st.hardTotal}</span></div>
            <div class="stat-tile-lbl">Câu khó ★ đã vượt qua</div>
          </div>
          <div class="stat-tile">
            <div class="stat-tile-val">${wrongCount}</div>
            <div class="stat-tile-lbl">Câu làm sai cần ôn lại</div>
          </div>
        </div>
      </section>

      <section class="quick-strip">
        <div class="quick-card" id="quickMock">
          <div class="quick-card-top"><span class="quick-icon">🎯</span><span class="quick-count">40 câu · 75p</span></div>
          <h3>Đề thi thử chuẩn HUST</h3>
          <p>Bốc ngẫu nhiên 40 câu đúng tỉ trọng 8 chuyên đề trong đề thật.</p>
        </div>
        <div class="quick-card" id="quickHard">
          <div class="quick-card-top"><span class="quick-icon">⭐</span><span class="quick-count">${st.hardTotal} câu</span></div>
          <h3>Chinh phục câu khó ★</h3>
          <p>Luyện chuyên sâu 88 câu khó hơn đề thật (27.5% mỗi phần).</p>
        </div>
        <div class="quick-card" id="quickWrong">
          <div class="quick-card-top"><span class="quick-icon">🔁</span><span class="quick-count">${wrongCount} câu</span></div>
          <h3>Ôn lại câu làm sai</h3>
          <p>Tập trung xử lý dứt điểm những câu bạn từng chọn nhầm.</p>
        </div>
        <div class="quick-card" id="quickBookmark">
          <div class="quick-card-top"><span class="quick-icon">🔖</span><span class="quick-count">${bmCount} câu</span></div>
          <h3>Câu đã đánh dấu</h3>
          <p>Xem lại nhanh các câu hay, câu bẫy bạn đã lưu bằng phím F.</p>
        </div>
      </section>

      <div class="sec-head">
        <div>
          <h2>8 Phần Luyện Tập Chính Thức (Mã đề LT-2031)</h2>
          <p>Mục tiêu mỗi phần đạt ≥ 32/40 câu đúng. Chọn <strong>Ôn tập</strong> để xem lời giải ngay từng câu hoặc <strong>Thi thử 75 phút</strong> để bấm giờ như thi thật.</p>
        </div>
        ${st.answered > 0 ? `<button type="button" class="btn btn-sm" id="btnResetProgress">↺ Đặt lại tiến độ</button>` : ""}
      </div>

      <section class="parts-grid">${partsHtml}</section>

      <section class="info-grid">
        <div class="card info-card">
          <h3>📐 Quy ước chung (áp dụng cho toàn bộ 320 câu)</h3>
          <ul class="info-list">
            ${META.conventions.map((c) => `<li>${esc(c)}</li>`).join("")}
          </ul>
        </div>
        <div class="card info-card">
          <h3>📄 Tài liệu PDF gốc trong thư mục học tập</h3>
          <div class="pdf-links">
            <a class="pdf-link" href="pdfs/De_luyen_tap_ET2031-1.pdf" target="_blank"><span>📝 Đề luyện tập ET2031 (62 trang)</span><span>Mở ↗</span></a>
            <a class="pdf-link" href="pdfs/Dap_an_chi_tiet_ET2031-1.pdf" target="_blank"><span>✅ Đáp án chi tiết ET2031 (94 trang)</span><span>Mở ↗</span></a>
            ${META.slides.map((s) => `
              <a class="pdf-link" href="${s.file}" target="_blank"><span>📘 Slide ${s.code} – ${esc(s.title)}</span><span>${s.pages} tr ↗</span></a>
            `).join("")}
          </div>
        </div>
      </section>

      ${historyHtml}
    `;
  }

  function renderInlineCode(text) {
    // Safely render inline `code` spans while escaping HTML
    const safe = esc(text);
    return safe.replace(/`([^`]+)`/g, "<code>$1</code>");
  }

  function renderSlideCitationCards(q, { compact = false } = {}) {
    if (!SLIDE_HINTS) return "";
    const { citations, extensionNote } = SLIDE_HINTS.resolveSlideCitations(q);
    if (!citations || citations.length === 0) return "";

    return `
      <div class="slide-cit-list">
        ${citations.map((cit) => {
          const pdfUrl = SLIDE_HINTS.getSlideFileUrl(cit.slideId, cit.pdfPage);
          const pageBadge = cit.pdfPage ? `Slide ${cit.slideId} · tr. ${cit.pdfPage}` : cit.pageLabel;
          return `
            <div class="slide-cit-card">
              <div class="slide-cit-head">
                <span class="slide-cit-topic">📘 ${esc(cit.title)}</span>
                <span class="slide-cit-actions">
                  <button type="button" class="pill pill-slide" data-open-slide="${cit.slideId}" data-cit-id="${cit.id}" data-pdf-page="${cit.pdfPage || ""}" title="Xem tóm tắt trích dẫn từ ${esc(pageBadge)}">
                    ${esc(pageBadge)}
                  </button>
                  <a class="slide-cit-pdf" href="${pdfUrl}" target="_blank" rel="noopener" title="Mở file PDF Slide ${cit.slideId} tại trang ${cit.pdfPage}">
                    📄 Trang ${cit.pdfPage} PDF ↗
                  </a>
                </span>
              </div>
              <blockquote class="slide-cit-quote">“${esc(cit.quote)}” — <span>Slide ${cit.slideId} (llethi), tr. ${cit.pdfPage}</span></blockquote>
              <div class="slide-cit-rule"><strong>🎯 Áp dụng:</strong> ${renderInlineCode(cit.rule)}</div>
              ${!compact && cit.code ? `<pre class="slide-cit-code">${esc(cit.code)}</pre>` : ""}
            </div>
          `;
        }).join("")}
        ${extensionNote ? `
          <div class="slide-ext-note">
            <strong>🧩 Liên hệ kiến thức mở rộng:</strong> ${renderInlineCode(extensionNote)}
          </div>
        ` : ""}
      </div>
    `;
  }

  function renderHintBox(q, level) {
    if (!SLIDE_HINTS || !level) return "";
    const thinking = SLIDE_HINTS.getThinkingHint(q);
    const eliminated = level >= 3 ? SLIDE_HINTS.getEliminatedOptions(q) : [];
    const remaining = ["A", "B", "C", "D"].filter((k) => !eliminated.includes(k));

    const steps = [
      { n: 1, label: "1. Trích dẫn Slide" },
      { n: 2, label: "2. Tư duy & Bẫy" },
      { n: 3, label: "3. Loại trừ 50/50" }
    ];

    return `
      <div class="hint-box" role="region" aria-label="Gợi ý câu trả lời từ Slide">
        <div class="hint-header">
          <div class="hint-title-wrap">
            <span class="hint-title">💡 Gợi ý câu trả lời từ Slide llethi</span>
            <div class="hint-step-pills" role="group" aria-label="Mức độ gợi ý">
              ${steps.map((st) => {
                const cls = st.n === level ? "active" : (st.n < level ? "unlocked" : "");
                return `<button type="button" class="hint-step-pill ${cls}" data-hint-level="${st.n}">${st.label}</button>`;
              }).join("")}
            </div>
          </div>
          <button type="button" class="icon-btn" id="btnHintClose" style="width:28px;height:28px;font-size:0.82rem;" title="Ẩn gợi ý">✕</button>
        </div>

        <div class="hint-body">
          <div>
            <div class="exp-section-title">📚 Trích dẫn kiến thức liên quan từ Slide trên lớp</div>
            ${renderSlideCitationCards(q, { compact: false })}
          </div>

          ${thinking.term ? `
            <div class="exp-term">
              <strong>📖 Thuật ngữ – ${esc(thinking.term.name)}:</strong> ${esc(thinking.term.desc)}
            </div>
          ` : ""}

          ${level >= 2 ? `
            <div>
              <div class="exp-section-title">🧭 Hướng tư duy (chưa lộ đáp án)</div>
              <div>${esc(thinking.summary)}</div>
            </div>
            ${thinking.trap ? `
              <div class="exp-trap">
                <strong>⚠️ Bẫy cần tránh:</strong> ${esc(thinking.trap)}
              </div>
            ` : ""}
          ` : ""}

          ${level >= 3 ? `
            <div class="hint-elim-banner">
              <strong>✂️ Gợi ý loại trừ 50/50:</strong> Đã gạch mờ 2 phương án nhiễu (<strong>${eliminated.join(", ")}</strong>) ở phía trên.
              Hãy đối chiếu quy tắc trích dẫn từ Slide để chọn giữa <strong>${remaining.join(" và ")}</strong>!
            </div>
          ` : ""}
        </div>

        <div class="hint-footer">
          <div style="display:flex;gap:0.5rem;flex-wrap:wrap;">
            ${level < 3 ? `
              <button type="button" class="btn btn-sm btn-indigo" id="btnHintNext">
                ${level === 1 ? "Mở mức 2: Hướng tư duy & Bẫy →" : "Mở mức 3: Loại trừ 50/50 →"} (H)
              </button>
            ` : `<span style="font-size:0.8rem;color:var(--text-muted);font-weight:600;">✓ Đã mở đủ 3 mức gợi ý — hãy tự chọn đáp án phía trên!</span>`}
          </div>
          <button type="button" class="btn btn-sm" id="btnRevealExpFromHint">👁 Xem đáp án &amp; lời giải (E)</button>
        </div>
      </div>
    `;
  }

  function renderExplanationBox(q, chosen, showBanner = true) {
    const exp = q.explanation;
    const isCorrect = chosen && chosen === q.answer;
    const slideId = guessSlideId(q);
    const resolved = SLIDE_HINTS ? SLIDE_HINTS.resolveSlideCitations(q) : { citations: [] };
    const firstCit = resolved.citations[0];
    const fmt = (t) => (EXPLAIN ? EXPLAIN.formatRichText(t) : esc(t));

    let bannerClass = "is-neutral";
    let bannerText = `Đáp án đúng: ${q.answer}. ${esc(q.options[q.answer])}`;
    if (chosen) {
      if (isCorrect) {
        bannerClass = "is-correct";
        bannerText = `✅ Chính xác! Đáp án ${q.answer}: ${esc(q.options[q.answer])}`;
      } else {
        bannerClass = "is-wrong";
        bannerText = `❌ Bạn chọn ${chosen} · Đáp án đúng là ${q.answer}: ${esc(q.options[q.answer])}`;
      }
    }

    const steps = exp.steps || [];
    const st = getExpState(q.id, steps.length);
    const useStepper = steps.length > 1 && !st.showAll;
    const curStepIdx = st.step;
    const curStepText = steps[curStepIdx] || "";
    const curClauses = EXPLAIN ? EXPLAIN.splitStepClauses(curStepText) : [{ role: "action", text: curStepText }];
    const curChips = EXPLAIN ? EXPLAIN.extractStepChips(curStepText) : [];
    const curLines = (EXPLAIN && q.code) ? EXPLAIN.matchStepCodeLines(q.code, curStepText, curStepIdx, steps.length) : [];

    const concepts = EXPLAIN ? EXPLAIN.getPlainConcepts(q) : [];
    const wrongNote = (EXPLAIN && chosen && !isCorrect) ? EXPLAIN.getWrongChoiceFeedback(q, chosen) : null;

    const stepperHtml = steps.length === 0 ? "" : `
      <div class="trace-box">
        <div class="trace-head">
          <div class="exp-section-title" style="margin:0;">
            🔍 Chạy từng bước trực quan (${steps.length} bước)
          </div>
          ${steps.length > 1 ? `
            <div class="trace-mode-switch" role="group" aria-label="Chế độ xem từng bước">
              <button type="button" class="trace-mode-btn ${!st.showAll ? "active" : ""}" data-trace-mode="step" data-trace-qid="${q.id}">▶ Từng bước</button>
              <button type="button" class="trace-mode-btn ${st.showAll ? "active" : ""}" data-trace-mode="all" data-trace-qid="${q.id}">☰ Xem tất cả</button>
            </div>
          ` : ""}
        </div>

        ${useStepper ? `
          <div class="trace-pills">
            ${steps.map((_, idx) => {
              const cls = idx === curStepIdx ? "active" : (idx < curStepIdx ? "done" : "");
              return `<button type="button" class="trace-pill ${cls}" data-trace-step="${idx}" data-trace-qid="${q.id}">${idx < curStepIdx ? "✓ " : ""}Bước ${idx + 1}</button>`;
            }).join("")}
          </div>

          <div class="trace-stage">
            <div class="trace-stage-kicker">
              <span>⚡ Đang xem: Bước ${curStepIdx + 1} / ${steps.length}</span>
              ${curLines.length > 0 ? `<span class="trace-line-hint">📍 Dòng ${curLines.join(", ")} trong đoạn code phía trên</span>` : ""}
            </div>

            <div class="trace-clauses">
              ${curClauses.map((cl, idx) => `
                <div class="trace-clause ${cl.role === "result" && curClauses.length > 1 ? "is-result" : ""}">
                  ${curClauses.length > 1 ? `<span style="font-size:0.75rem;font-weight:800;text-transform:uppercase;color:${cl.role === "result" ? "var(--success)" : "var(--text-muted)"};margin-right:0.4rem;">${idx === 0 ? "Xét:" : (cl.role === "result" ? "⇒ Kết quả:" : "⇒ Tiếp:")}</span>` : ""}
                  ${fmt(cl.text)}
                </div>
              `).join("")}
            </div>

            ${curChips.length > 0 ? `
              <div class="trace-chips">
                <span style="font-size:0.75rem;font-weight:700;color:var(--text-muted);">Giá trị ở bước này:</span>
                ${curChips.map((c) => `
                  <span class="trace-chip ${c.kind === "out" ? "is-out" : ""}">
                    <span class="trace-chip-lbl">${esc(c.label)}:</span>
                    <span>${esc(c.val)}</span>
                  </span>
                `).join("")}
              </div>
            ` : ""}
          </div>

          ${curStepIdx > 0 ? `
            <div class="trace-trail">
              <div style="font-weight:700;font-size:0.74rem;color:var(--text-secondary);">Các bước đã đi qua:</div>
              ${steps.slice(0, curStepIdx).map((prevTxt, pIdx) => `
                <div class="trace-trail-row">
                  <span class="trace-trail-num">✓ B${pIdx + 1}:</span>
                  <span>${fmt(prevTxt)}</span>
                </div>
              `).join("")}
            </div>
          ` : ""}

          <div class="trace-nav">
            <button type="button" class="btn btn-sm" data-trace-delta="-1" data-trace-qid="${q.id}" ${curStepIdx === 0 ? "disabled" : ""}>← Bước trước</button>
            <span style="font-size:0.78rem;color:var(--text-muted);font-weight:600;">
              ${curStepIdx === steps.length - 1
                ? `✅ Đã tới kết luận cuối → Đáp án <strong>${q.answer}</strong>`
                : `Bấm <strong>Bước tiếp</strong> (hoặc phím <kbd>]</kbd>) để lần vết tiếp`}
            </span>
            <button type="button" class="btn btn-sm ${curStepIdx < steps.length - 1 ? "btn-indigo" : ""}" data-trace-delta="1" data-trace-qid="${q.id}" ${curStepIdx >= steps.length - 1 ? "disabled" : ""}>Bước tiếp →</button>
          </div>
        ` : `
          <div class="trace-all-list">
            ${steps.map((s, idx) => `
              <div class="trace-all-item">
                <span class="trace-all-num">${idx + 1}</span>
                <div style="flex:1;">${fmt(s)}</div>
              </div>
            `).join("")}
          </div>
        `}
      </div>
    `;

    return `
      <div class="exp-box">
        ${showBanner ? `
          <div class="exp-banner ${bannerClass}">
            <span>${bannerText}</span>
            <button type="button" class="pill pill-slide" data-open-slide="${firstCit ? firstCit.slideId : slideId}" ${firstCit ? `data-cit-id="${firstCit.id}" data-pdf-page="${firstCit.pdfPage || ""}"` : ""}>
              📘 ${firstCit ? `Slide ${firstCit.slideId} (tr. ${firstCit.pdfPage})` : `Slide ${slideId}`}
            </button>
          </div>
        ` : ""}
        <div class="exp-content">
          ${wrongNote ? `
            <div class="exp-wrong-note">
              <strong>🤔 Vì sao đáp án bạn chọn chưa đúng?</strong> ${fmt(wrongNote)}
            </div>
          ` : ""}

          <div class="exp-core-card">
            <div class="exp-section-title" style="margin:0;">💡 Nói dễ hiểu (Logic cốt lõi)</div>
            <div class="exp-core-summary">${fmt(exp.summary)}</div>
            ${(concepts.length > 0 || exp.term) ? `
              <div class="exp-glossary-list">
                ${exp.term ? `
                  <div class="exp-glossary-item">
                    <strong>📖 ${esc(exp.term.name)}:</strong> ${fmt(exp.term.desc)}
                  </div>
                ` : ""}
                ${concepts.filter((c) => !exp.term || !exp.term.name.toLowerCase().includes(c.term.toLowerCase().slice(0, 6))).slice(0, exp.term ? 1 : 2).map((c) => `
                  <div class="exp-glossary-item">
                    <strong>🧩 Hiểu nhanh – ${esc(c.term)}:</strong> ${fmt(c.simple)}
                  </div>
                `).join("")}
              </div>
            ` : ""}
          </div>

          ${stepperHtml}

          ${(exp.trace && exp.trace.headers && exp.trace.rows && exp.trace.rows.length) ? `
            <div class="exp-trace-wrap">
              <div class="exp-section-title" style="margin:0 0 0.3rem;">📋 ${esc(exp.trace.title || "Bảng diễn biến từng bước")}</div>
              <table class="exp-trace-table">
                <thead>
                  <tr>${exp.trace.headers.map((h) => `<th>${fmt(h)}</th>`).join("")}</tr>
                </thead>
                <tbody>
                  ${exp.trace.rows.map((row) => `<tr>${row.map((cell) => `<td>${fmt(cell)}</td>`).join("")}</tr>`).join("")}
                </tbody>
              </table>
            </div>
          ` : ""}

          ${(() => {
            const wrongLetters = ["A", "B", "C", "D"].filter((k) => k !== q.answer && exp.distractors && exp.distractors[k]);
            if (!wrongLetters.length) return "";
            return `
              <div class="exp-distractors">
                <div class="exp-section-title" style="color:var(--danger);margin:0 0 0.35rem;">❌ Vì sao các đáp án bẫy còn lại sai?</div>
                <ul class="exp-distractors-list">
                  ${wrongLetters.map((k) => `
                    <li>
                      <span class="dist-key">${k}</span>
                      <div><strong><code>${esc(q.options[k])}</code>:</strong> ${fmt(exp.distractors[k])}</div>
                    </li>
                  `).join("")}
                </ul>
              </div>
            `;
          })()}

          ${exp.note ? `
            <div class="exp-note">
              <strong>📝 Lưu ý thêm:</strong> ${fmt(exp.note)}
            </div>
          ` : ""}

          ${exp.trap ? `
            <details class="exp-fold" open>
              <summary>⚠️ Bẫy thường gặp cần tránh</summary>
              <div class="exp-fold-body">
                <div class="exp-trap" style="margin:0;">${fmt(exp.trap)}</div>
              </div>
            </details>
          ` : ""}

          ${resolved.citations.length > 0 ? `
            <details class="exp-fold">
              <summary>📚 Trích dẫn Slide bài giảng llethi (${resolved.citations.length} trích dẫn · mở PDF đúng trang)</summary>
              <div class="exp-fold-body">
                ${renderSlideCitationCards(q, { compact: true })}
              </div>
            </details>
          ` : ""}

          <div class="exp-footer">
            <span>${exp.source ? `📌 Nguồn: ${esc(exp.source)}` : `📌 Bộ đề luyện ET2031 – Phần ${META.parts[q.part - 1].roman}`}</span>
            <span>🎓 Tham chiếu: <button type="button" class="pill pill-slide" data-open-slide="${firstCit ? firstCit.slideId : slideId}" ${firstCit ? `data-cit-id="${firstCit.id}" data-pdf-page="${firstCit.pdfPage || ""}"` : ""}>${esc(exp.slideRef || ("Slide " + slideId))}</button></span>
          </div>
        </div>
      </div>
    `;
  }

  function renderWorkspace() {
    if (!session) {
      return `
        <div class="card empty-state">
          <h3>Chưa có phiên luyện tập nào đang mở</h3>
          <p>Hãy chọn một phần ôn tập hoặc bắt đầu ngay đề thi thử 40 câu theo tỉ lệ đề thật HUST.</p>
          <div style="display:flex;gap:0.65rem;justify-content:center;flex-wrap:wrap;margin-top:1rem;">
            <button type="button" class="btn btn-primary" data-practice-part="1">▶ Ôn Phần I: Con trỏ</button>
            <button type="button" class="btn btn-indigo" id="btnStartMockEmpty">⚡ Đề thi thử 40 câu / 75p</button>
            <button type="button" class="btn" data-goto-view="dashboard">← Về Tổng quan</button>
          </div>
        </div>
      `;
    }

    const activeQuestions = session.submitted && session.reviewOnlyWrong
      ? session.questions.filter((q) => session.answers[q.id] !== q.answer)
      : session.questions;

    if (session.index >= activeQuestions.length) session.index = Math.max(0, activeQuestions.length - 1);
    const q = activeQuestions[session.index];
    const partMeta = META.parts[q.part - 1];
    const chosen = session.answers[q.id];
    const showResult = session.mode === "practice" ? (Boolean(chosen) || Boolean(session.revealed[q.id])) : session.submitted;
    const hintLevel = (session.mode === "practice" && !showResult) ? (session.hints[q.id] || 0) : 0;
    const eliminatedOpts = (hintLevel >= 3 && SLIDE_HINTS) ? SLIDE_HINTS.getEliminatedOptions(q) : [];
    const bookmarked = isBookmarked(q.id);

    // Check if options are long prose -> single column
    const maxOptLen = Math.max(...["A", "B", "C", "D"].map((k) => q.options[k].length));
    const singleCol = maxOptLen > 34;

    // Session score stats
    const answeredCount = session.questions.filter((item) => session.answers[item.id]).length;
    const correctCount = session.questions.filter((item) => session.answers[item.id] === item.answer).length;

    let examResultHtml = "";
    if (session.mode === "exam" && session.submitted) {
      const total = session.questions.length;
      const passed = correctCount >= Math.round(total * 0.8);
      const hardQs = session.questions.filter((x) => x.hard);
      const hardRight = hardQs.filter((x) => session.answers[x.id] === x.answer).length;
      const wrongQs = session.questions.filter((x) => session.answers[x.id] !== x.answer);

      examResultHtml = `
        <div class="card exam-result-card">
          <div class="score-ring ${passed ? "pass" : ""}">
            <div class="score-ring-big">${correctCount}/${total}</div>
            <div class="score-ring-sub">${((correctCount / total) * 10).toFixed(2)} điểm</div>
          </div>
          <div>
            <h2 style="margin:0 0 0.35rem;">${passed ? "🎉 Xuất sắc! Bạn đạt mục tiêu ≥ 80%" : "📊 Đã hoàn thành bài thi thử"}</h2>
            <p style="margin:0 0 0.85rem;color:var(--text-secondary);font-size:0.9rem;">
              Thời gian làm bài: <strong>${formatTime(session.elapsedSec)}</strong> ·
              Đúng câu khó ★: <strong>${hardRight}/${hardQs.length}</strong> ·
              Sai/Bỏ trống: <strong>${wrongQs.length} câu</strong>.
              Kéo xuống để xem lời giải chi tiết từng câu.
            </p>
            <div style="display:flex;gap:0.55rem;flex-wrap:wrap;">
              <button type="button" class="btn btn-sm ${session.reviewOnlyWrong ? "btn-primary" : ""}" id="btnToggleWrongOnly">
                ${session.reviewOnlyWrong ? `Đang lọc ${wrongQs.length} câu sai (Xem tất cả)` : `🔎 Chỉ xem ${wrongQs.length} câu sai/bỏ trống`}
              </button>
              <button type="button" class="btn btn-sm" id="btnRetrySession">↺ Làm lại đề này</button>
              <button type="button" class="btn btn-sm" data-goto-view="dashboard">← Về Tổng quan</button>
            </div>
          </div>
        </div>
      `;
    }

    const optionsHtml = ["A", "B", "C", "D"].map((letter) => {
      let cls = "opt-btn";
      const isElim = !showResult && eliminatedOpts.includes(letter);
      if (showResult) {
        if (letter === q.answer) cls += " correct";
        else if (letter === chosen) cls += " wrong";
      } else if (letter === chosen) {
        cls += " selected";
      } else if (isElim) {
        cls += " eliminated";
      }
      const isProse = q.options[letter].length > 26 || /[àáảãạăằắẳẵặâầấẩẫậèéẻẽẹêềếểễệìíỉĩịòóỏõọôồốổỗộơờớởỡợùúủũụưừứửữựỳýỷỹỵđ]/i.test(q.options[letter]);
      return `
        <button type="button" class="${cls}" data-choose="${letter}" ${session.mode === "exam" && session.submitted ? "disabled" : ""}>
          <span class="opt-key">${letter}</span>
          <span class="opt-text ${isProse ? "prose" : ""}">${esc(q.options[letter])}</span>
          ${isElim ? `<span class="opt-elim-tag">Loại trừ</span>` : ""}
        </button>
      `;
    }).join("");

    const gridHtml = activeQuestions.map((item, idx) => {
      const ans = session.answers[item.id];
      let cls = "q-dot";
      if (idx === session.index) cls += " current";
      if (item.hard) cls += " hard";
      if (isBookmarked(item.id)) cls += " flagged";
      if (ans) {
        if (session.mode === "practice" || session.submitted) {
          cls += ans === item.answer ? " correct" : " wrong";
        } else {
          cls += " answered";
        }
      }
      return `<button type="button" class="${cls}" data-jump="${idx}" title="Câu ${idx + 1} (${item.id})">${idx + 1}</button>`;
    }).join("");

    return `
      <div class="card ws-bar">
        <div class="ws-bar-left">
          <button type="button" class="btn btn-sm" data-goto-view="dashboard">← Thoát</button>
          <span class="ws-title">${esc(session.title)}</span>
          <span class="pill">${session.mode === "exam" ? "Chế độ Thi thử" : "Chế độ Ôn tập"}</span>
        </div>
        <div class="ws-bar-left">
          ${session.mode === "exam" && !session.submitted
            ? `<span id="examTimer" class="timer-badge ${session.remainingSec <= 600 ? "urgent" : ""}">⏱ ${formatTime(session.remainingSec)}</span>`
            : `<span class="pill pill-success">Đúng: ${correctCount}/${answeredCount}</span>`}
          <span class="pill">Đã chọn: ${answeredCount}/${session.questions.length}</span>
          ${session.mode === "exam" && !session.submitted
            ? `<button type="button" class="btn btn-primary btn-sm" id="btnSubmitExam">✓ Nộp bài &amp; Chấm điểm</button>`
            : ""}
        </div>
      </div>

      ${examResultHtml}

      ${activeQuestions.length === 0 ? `
        <div class="card empty-state">
          <h3>🎉 Tuyệt vời! Không có câu sai nào trong bài thi này.</h3>
          <button type="button" class="btn btn-primary" id="btnToggleWrongOnly">Xem lại tất cả câu hỏi</button>
        </div>
      ` : `
        <div class="ws-layout">
          <section class="card q-card">
            <div class="q-header">
              <div class="q-badges">
                <span class="part-roman" style="margin:0;">Câu ${session.index + 1} / ${activeQuestions.length}</span>
                <span class="pill">Phần ${partMeta.roman} · Câu ${q.num}</span>
                ${q.hard ? `<span class="pill pill-hard">★ Câu khó</span>` : ""}
              </div>
              <div class="q-badges">
                ${session.mode === "practice" && !showResult ? `
                  <button type="button" class="btn btn-sm btn-hint" id="btnHintSlide" title="Mở gợi ý trích dẫn kiến thức từ Slide llethi (Phím H)">
                    ${hintLevel === 0 ? "💡 Gợi ý từ Slide (H)" : (hintLevel < 3 ? `💡 Gợi ý thêm (${hintLevel}/3)` : "💡 Đang xem gợi ý (3/3)")}
                  </button>
                ` : ""}
                ${session.mode === "practice" && !chosen ? `
                  <button type="button" class="btn btn-sm" id="btnRevealExp">${session.revealed[q.id] ? "Ẩn lời giải" : "👁 Xem lời giải (E)"}</button>
                ` : ""}
                <button type="button" class="btn btn-sm ${bookmarked ? "btn-soft-primary" : ""}" data-bookmark="${q.id}">
                  ${bookmarked ? "🔖 Đã đánh dấu" : "🔖 Đánh dấu (F)"}
                </button>
              </div>
            </div>

            <p class="q-prompt">${esc(q.prompt)}</p>

            ${(() => {
              if (!q.code) return "";
              let hlOpts = {};
              if (showResult && EXPLAIN && q.explanation && q.explanation.steps && q.explanation.steps.length > 1) {
                const est = getExpState(q.id, q.explanation.steps.length);
                if (!est.showAll) {
                  const lines = EXPLAIN.matchStepCodeLines(q.code, q.explanation.steps[est.step], est.step, q.explanation.steps.length);
                  if (lines.length > 0) hlOpts = { highlightLines: lines, stepLabel: `Bước ${est.step + 1}` };
                }
              }
              return window.CppHighlight.renderCodeBlock(q.code, "C / C++ · g++ 17 / C11", hlOpts);
            })()}

            <div class="options-list ${singleCol ? "single-col" : ""}">
              ${optionsHtml}
            </div>

            ${!showResult && hintLevel > 0 ? renderHintBox(q, hintLevel) : ""}

            ${showResult ? renderExplanationBox(q, chosen, true) : ""}

            <div class="q-nav-footer">
              <button type="button" class="btn" id="btnPrevQ" ${session.index === 0 ? "disabled" : ""}>← Câu trước</button>
              <div class="kbd-hint">
                <span>Phím tắt:</span>
                <span><kbd>A</kbd>-<kbd>D</kbd> Chọn</span>
                <span><kbd>←</kbd><kbd>→</kbd> Chuyển câu</span>
                <span><kbd>F</kbd> Đánh dấu</span>
                ${session.mode === "practice" ? `<span><kbd>H</kbd> Gợi ý Slide</span><span><kbd>E</kbd> Giải thích</span>` : ""}
              </div>
              <button type="button" class="btn btn-primary" id="btnNextQ" ${session.index >= activeQuestions.length - 1 ? "disabled" : ""}>Câu tiếp →</button>
            </div>
          </section>

          <aside class="card nav-panel">
            <h4>Danh sách câu hỏi (${activeQuestions.length})</h4>
            <div class="q-grid">${gridHtml}</div>
            <div class="legend">
              <span class="legend-item"><span class="swatch" style="background:var(--success)"></span>Đúng</span>
              <span class="legend-item"><span class="swatch" style="background:var(--danger)"></span>Sai</span>
              <span class="legend-item"><span class="swatch" style="background:var(--indigo)"></span>Đã chọn</span>
              <span class="legend-item">★ Câu khó</span>
              <span class="legend-item"><span class="swatch" style="background:var(--primary);height:4px;"></span>Đánh dấu</span>
            </div>
          </aside>
        </div>
      `}
    `;
  }

  function getFilteredBankQuestions() {
    const kw = bankState.search.trim().toLowerCase();
    return QUESTIONS.filter((q) => {
      if (bankState.part !== "all" && q.part !== Number(bankState.part)) return false;
      if (bankState.diff === "hard" && !q.hard) return false;
      if (bankState.diff === "normal" && q.hard) return false;

      const rec = store.records[q.id];
      if (bankState.status === "unanswered" && rec) return false;
      if (bankState.status === "correct" && (!rec || !rec.correct)) return false;
      if (bankState.status === "wrong" && (!rec || rec.correct)) return false;
      if (bankState.status === "bookmarked" && !isBookmarked(q.id)) return false;

      if (kw) {
        const hay = [
          q.id,
          q.prompt,
          q.code || "",
          q.options.A, q.options.B, q.options.C, q.options.D,
          q.explanation.summary,
          q.explanation.steps.join(" "),
          q.explanation.trap || "",
          q.explanation.term ? q.explanation.term.name + " " + q.explanation.term.desc : "",
          q.explanation.source || "",
          q.explanation.slideRef || ""
        ].join(" ").toLowerCase();
        if (!hay.includes(kw)) return false;
      }
      return true;
    });
  }

  function renderBank() {
    const filtered = getFilteredBankQuestions();
    const displayList = filtered.slice(0, 60); // render up to 60 at once for snappy DOM; show load info if more

    return `
      <div class="sec-head">
        <div>
          <h2>Ngân hàng 320 câu trắc nghiệm ET2031</h2>
          <p>Tìm kiếm tức thì theo từ khóa C/C++ (ví dụ: <code>sizeof</code>, <code>virtual</code>, <code>little-endian</code>, <code>malloc</code>, <code>switch</code>, <code>static</code>...)</p>
        </div>
        <button type="button" class="btn btn-primary btn-sm" id="btnPracticeFiltered" ${filtered.length === 0 ? "disabled" : ""}>
          ▶ Luyện ${filtered.length} câu đang lọc
        </button>
      </div>

      <div class="card filter-bar">
        <input id="bankSearch" class="input" type="search" placeholder="Tìm theo đề bài, đoạn code, giải thích, bẫy..." value="${esc(bankState.search)}" />
        <select id="bankPart" class="select">
          <option value="all" ${bankState.part === "all" ? "selected" : ""}>Tất cả 8 phần (320)</option>
          ${META.parts.map((p) => `<option value="${p.id}" ${String(bankState.part) === String(p.id) ? "selected" : ""}>Phần ${p.roman}: ${esc(p.shortTitle)}</option>`).join("")}
        </select>
        <select id="bankDiff" class="select">
          <option value="all" ${bankState.diff === "all" ? "selected" : ""}>Mọi độ khó</option>
          <option value="hard" ${bankState.diff === "hard" ? "selected" : ""}>Chỉ câu khó ★ (88)</option>
          <option value="normal" ${bankState.diff === "normal" ? "selected" : ""}>Câu mức chuẩn (232)</option>
        </select>
        <select id="bankStatus" class="select">
          <option value="all" ${bankState.status === "all" ? "selected" : ""}>Mọi trạng thái</option>
          <option value="unanswered" ${bankState.status === "unanswered" ? "selected" : ""}>Chưa làm</option>
          <option value="correct" ${bankState.status === "correct" ? "selected" : ""}>Đã làm đúng</option>
          <option value="wrong" ${bankState.status === "wrong" ? "selected" : ""}>Làm sai</option>
          <option value="bookmarked" ${bankState.status === "bookmarked" ? "selected" : ""}>Đã đánh dấu 🔖</option>
        </select>
        <button type="button" class="btn btn-sm ${bankState.showAllExp ? "btn-soft-indigo" : ""}" id="btnToggleAllExp">
          ${bankState.showAllExp ? "👁 Đang hiện mọi lời giải" : "👁 Hiện tất cả lời giải"}
        </button>
      </div>

      <p style="font-size:0.84rem;color:var(--text-muted);margin:0 0 0.85rem;">
        Tìm thấy <strong>${filtered.length}</strong> câu hỏi${filtered.length > displayList.length ? ` (đang hiển thị ${displayList.length} câu đầu — hãy lọc theo phần hoặc gõ từ khóa để thu hẹp)` : ""}.
      </p>

      ${filtered.length === 0 ? `
        <div class="card empty-state">Không tìm thấy câu hỏi nào khớp với bộ lọc hiện tại.</div>
      ` : `
        <div class="bank-list">
          ${displayList.map((q) => {
            const p = META.parts[q.part - 1];
            const rec = store.records[q.id];
            const isOpen = bankState.showAllExp || bankState.expandedIds.has(q.id);
            const isHintOpen = !isOpen && bankState.hintIds.has(q.id);
            const bm = isBookmarked(q.id);
            return `
              <article class="card bank-card">
                <div class="q-header" style="margin-bottom:0.65rem;padding-bottom:0.55rem;">
                  <div class="q-badges">
                    <span class="part-roman" style="margin:0;">Phần ${p.roman} · Câu ${q.num}</span>
                    ${q.hard ? `<span class="pill pill-hard">★ Câu khó</span>` : ""}
                    ${rec ? (rec.correct ? `<span class="pill pill-success">✓ Đã đúng</span>` : `<span class="pill pill-danger">✗ Từng sai</span>`) : ""}
                  </div>
                  <div class="q-badges">
                    ${!isOpen ? `<button type="button" class="btn btn-sm btn-hint" data-toggle-bank-hint="${q.id}">${isHintOpen ? "Ẩn gợi ý Slide" : "💡 Gợi ý từ Slide"}</button>` : ""}
                    <button type="button" class="btn btn-sm" data-toggle-bank-exp="${q.id}">${isOpen ? "Ẩn lời giải" : "Xem đáp án & giải thích"}</button>
                    <button type="button" class="btn btn-sm ${bm ? "btn-soft-primary" : ""}" data-bookmark="${q.id}">${bm ? "🔖" : "☆"}</button>
                  </div>
                </div>
                <p class="q-prompt" style="font-size:0.96rem;margin-bottom:0.75rem;">${esc(q.prompt)}</p>
                ${(() => {
                  if (!q.code) return "";
                  let hlOpts = {};
                  if (isOpen && EXPLAIN && q.explanation && q.explanation.steps && q.explanation.steps.length > 1) {
                    const est = getExpState(q.id, q.explanation.steps.length);
                    if (!est.showAll) {
                      const lines = EXPLAIN.matchStepCodeLines(q.code, q.explanation.steps[est.step], est.step, q.explanation.steps.length);
                      if (lines.length > 0) hlOpts = { highlightLines: lines, stepLabel: `Bước ${est.step + 1}` };
                    }
                  }
                  return window.CppHighlight.renderCodeBlock(q.code, "C / C++", hlOpts);
                })()}
                <div class="options-list" style="margin-bottom:0.5rem;">
                  ${["A", "B", "C", "D"].map((k) => {
                    const cls = isOpen && k === q.answer ? "opt-btn correct" : "opt-btn";
                    return `<div class="${cls}" style="cursor:default;"><span class="opt-key">${k}</span><span class="opt-text prose">${esc(q.options[k])}</span></div>`;
                  }).join("")}
                </div>
                ${isHintOpen ? `
                  <div class="hint-box" style="margin-top:0.75rem;">
                    <div class="hint-header">
                      <span class="hint-title">💡 Gợi ý trích dẫn từ Slide llethi (chưa lộ đáp án)</span>
                    </div>
                    <div class="hint-body">
                      ${renderSlideCitationCards(q, { compact: false })}
                      <div>
                        <div class="exp-section-title">🧭 Hướng tư duy</div>
                        <div>${esc(SLIDE_HINTS ? SLIDE_HINTS.getThinkingHint(q).summary : q.explanation.summary)}</div>
                      </div>
                    </div>
                  </div>
                ` : ""}
                ${isOpen ? renderExplanationBox(q, null, true) : ""}
              </article>
            `;
          }).join("")}
        </div>
      `}
    `;
  }

  function renderSlideContent(slide) {
    return `
      <div style="display:flex;align-items:flex-start;justify-content:space-between;gap:1rem;flex-wrap:wrap;margin-bottom:0.85rem;">
        <div>
          <span class="part-roman" style="margin-bottom:0.35rem;">SLIDE CHÍNH TRÊN LỚP · ${slide.code} (${slide.pages} trang)</span>
          <h2 style="margin:0 0 0.3rem;font-size:1.3rem;">${esc(slide.title)}</h2>
          <p style="margin:0;color:var(--text-secondary);font-size:0.9rem;">${esc(slide.summary)}</p>
        </div>
        <div style="display:flex;gap:0.5rem;flex-wrap:wrap;">
          <a class="btn btn-indigo btn-sm" href="${slide.file}" target="_blank">📄 Mở file PDF gốc ↗</a>
        </div>
      </div>

      <div style="display:flex;align-items:center;gap:0.45rem;flex-wrap:wrap;padding:0.7rem 0.9rem;border-radius:10px;background:var(--bg-muted);border:1px solid var(--border);margin-bottom:1rem;">
        <span style="font-size:0.82rem;font-weight:700;color:var(--text-secondary);">Luyện ngay phần bài tập liên quan:</span>
        ${slide.relatedParts.map((pid) => {
          const p = META.parts[pid - 1];
          return `<button type="button" class="btn btn-sm btn-soft-primary" data-practice-part="${pid}">Phần ${p.roman}: ${esc(p.shortTitle)}</button>`;
        }).join("")}
      </div>

      ${slide.sections.map((sec) => `
        <div class="slide-section">
          <h4>${esc(sec.heading)}</h4>
          ${sec.bullets ? `<ul class="info-list">${sec.bullets.map((b) => `<li>${esc(b)}</li>`).join("")}</ul>` : ""}
          ${sec.table ? `
            <table class="data-table">
              <thead><tr>${sec.table.headers.map((h) => `<th>${esc(h)}</th>`).join("")}</tr></thead>
              <tbody>
                ${sec.table.rows.map((r) => `<tr>${r.map((cell) => `<td>${esc(cell)}</td>`).join("")}</tr>`).join("")}
              </tbody>
            </table>
          ` : ""}
          ${sec.code ? window.CppHighlight.renderCodeBlock(sec.code, "Ví dụ trong Slide " + slide.code) : ""}
        </div>
      `).join("")}
    `;
  }

  function renderSlides() {
    const active = getSlideById(activeSlideId);
    return `
      <div class="sec-head">
        <div>
          <h2>Slide bài giảng chính trên lớp (<code>llethi</code> – PGS.TS. Lê Thị Lan)</h2>
          <p>Tóm tắt có hệ thống toàn bộ 6 bộ slide giảng dạy ET2031, gắn liền trực tiếp với các dạng câu hỏi trong bộ đề luyện.</p>
        </div>
      </div>

      <div class="slide-tabs">
        ${META.slides.map((s) => `
          <button type="button" class="slide-tab ${s.id === active.id ? "active" : ""}" data-select-slide="${s.id}">
            <span>${s.code}</span>
            <span>${esc(s.title)}</span>
          </button>
        `).join("")}
      </div>

      <section class="card slide-detail">
        ${renderSlideContent(active)}
      </section>
    `;
  }

  function renderRoadmap() {
    if (!ROADMAP) return `<div class="card empty-state">Không tải được dữ liệu lộ trình học.</div>`;

    const cfg = store.roadmapConfig;
    const goal = ROADMAP.getGoal(cfg.goal);
    const schedule = ROADMAP.buildSchedule(cfg.mode, cfg.examDate);
    const st = getStats();

    // Compute progress for all 18 modules
    const progMap = new Map();
    let doneCount = 0;
    let nextMod = null;
    for (const mod of ROADMAP.MODULES) {
      const p = ROADMAP.getModuleProgress(mod, QUESTIONS, META, store, cfg.goal);
      progMap.set(mod.id, p);
      if (p.done) doneCount++;
      else if (!nextMod) nextMod = mod;
    }

    const totalMods = ROADMAP.MODULES.length;
    const overallPct = Math.round((doneCount / totalMods) * 100);
    const remainingQs = Math.max(0, st.total - st.correct);
    const dailyRec = Math.max(1, Math.ceil(remainingQs / Math.max(1, schedule.daysLeft)));
    const bestExam = store.examHistory.reduce((best, h) => {
      const ratio = h.total ? h.score / h.total : 0;
      return ratio > best.ratio ? { ratio, score: h.score, total: h.total } : best;
    }, { ratio: 0, score: 0, total: 40 });

    // Detect weak parts (accuracy < 65% with at least 3 answered questions)
    const weakParts = META.parts
      .map((part) => {
        const ps = getPartStats(part.id);
        const acc = ps.answered >= 3 ? Math.round((ps.correct / ps.answered) * 100) : null;
        return { part, ps, acc };
      })
      .filter((x) => x.acc !== null && x.acc < 65)
      .sort((a, b) => a.acc - b.acc);

    const nextModProg = nextMod ? progMap.get(nextMod.id) : null;

    const nextCardHtml = nextMod ? `
      <section class="card rm-next-card">
        <div style="flex:1;min-width:260px;">
          <span class="rm-next-kicker">🎯 CHẶNG TIẾP THEO GỢI Ý CHO BẠN · ${nextMod.id}</span>
          <h3>${esc(nextMod.title)}</h3>
          <p>${esc(nextMod.checklist)}</p>
          <div class="rm-mod-meta">
            <span class="pill">⏱ ~${nextMod.estMin} phút</span>
            ${nextMod.type === "slice" ? `<span class="pill">Phần ${META.parts[nextMod.part - 1].roman} · Câu ${nextMod.range[0]}–${nextMod.range[1]} (${nextModProg.correct}/${nextModProg.total} đúng)</span>` : ""}
            ${nextMod.slides.map((sl) => `
              <button type="button" class="pill pill-slide" data-open-slide="${sl.id}" data-pdf-page="${sl.pdfPage || ""}">
                📘 ${esc(sl.label)}
              </button>
            `).join("")}
          </div>
        </div>
        <div class="rm-next-actions">
          ${nextMod.type === "mock_exam" ? `
            <button type="button" class="btn btn-primary" data-rm-mock="1">⚡ Làm đề thi thử 40 câu / 75p</button>
            <button type="button" class="btn btn-sm" data-rm-practice="${nextMod.id}">⭐ Luyện 88 câu khó (★)</button>
          ` : `
            <button type="button" class="btn btn-primary" data-rm-practice="${nextMod.id}" data-rm-only-todo="${nextModProg.correct > 0 && nextModProg.remaining > 0 ? "1" : "0"}">
              ${nextModProg.correct > 0 && nextModProg.remaining > 0
                ? `▶ Học tiếp (${nextModProg.remaining} câu còn lại)`
                : `▶ Bắt đầu học chặng ${nextMod.id}`}
            </button>
            ${nextModProg.correct > 0 ? `
              <button type="button" class="btn btn-sm" data-rm-practice="${nextMod.id}" data-rm-only-todo="0">↺ Làm lại đủ chặng này</button>
            ` : ""}
          `}
        </div>
      </section>
    ` : `
      <section class="card rm-next-card" style="border-color:var(--success-border);background:var(--success-soft);">
        <div>
          <span class="rm-next-kicker" style="color:var(--success);">🏆 CHÚC MỪNG! BẠN ĐÃ HOÀN THÀNH TOÀN BỘ 18/18 CHẶNG LỘ TRÌNH</span>
          <h3>Bạn đã sẵn sàng chinh phục điểm cao môn ET2031!</h3>
          <p>Hãy giữ phong độ bằng cách làm thêm 1–2 đề thi thử tổng hợp 40 câu / 75 phút để quen áp lực thời gian thi thật.</p>
        </div>
        <div class="rm-next-actions">
          <button type="button" class="btn btn-primary" data-rm-mock="1">⚡ Thi thử tổng hợp 40 câu / 75p</button>
        </div>
      </section>
    `;

    const weakHtml = weakParts.length > 0 ? `
      <div class="rm-weak-banner">
        <div>
          <strong>⚠️ Chuyên đề cần ưu tiên vá lỗ hổng:</strong>
          ${weakParts.slice(0, 3).map((w) => `Phần ${w.part.roman} (${esc(w.part.shortTitle)}: ${w.acc}%)`).join(" · ")}
        </div>
        <button type="button" class="btn btn-sm btn-soft-primary" data-practice-part="${weakParts[0].part.id}">
          🔧 Ôn ngay Phần ${weakParts[0].part.roman}
        </button>
      </div>
    ` : "";

    const timelineHtml = schedule.buckets.map((bucket) => {
      const visibleMods = roadmapHideDone
        ? bucket.modules.filter((m) => !progMap.get(m.id).done)
        : bucket.modules;
      if (visibleMods.length === 0) return "";

      const bucketDoneCount = bucket.modules.filter((m) => progMap.get(m.id).done).length;
      const bucketAllDone = bucketDoneCount === bucket.modules.length;

      return `
        <section class="rm-bucket ${bucket.isToday ? "is-today" : ""} ${bucketAllDone ? "is-done" : ""}">
          <div class="rm-bucket-head">
            <div class="rm-bucket-title">
              <h3>${esc(bucket.label)}</h3>
              <span class="rm-bucket-sub">${esc(bucket.sub)}</span>
            </div>
            <span class="pill ${bucketAllDone ? "pill-success" : ""}">${bucketDoneCount}/${bucket.modules.length} chặng xong</span>
          </div>

          <div class="rm-module-list">
            ${visibleMods.map((mod) => {
              const p = progMap.get(mod.id);
              const isNext = nextMod && nextMod.id === mod.id;
              const phase = ROADMAP.PHASES.find((ph) => ph.id === mod.phase);

              let progressLabel = "";
              if (mod.type === "slice") {
                progressLabel = `${p.correct}/${p.total} câu đúng (${p.pct}%)`;
              } else if (mod.type === "review_patterns") {
                progressLabel = `Dạng tủ: ${p.correct}/${p.total} đúng · Câu sai hiện tại: ${p.wrong}`;
              } else {
                progressLabel = p.examCount > 0
                  ? `Đã thi ${p.examCount} đề · Cao nhất: ${p.correct}/40 (${p.pct}%)`
                  : `Câu khó ★: ${p.hardCorrect}/${p.hardTotal} · Chưa thi thử`;
              }

              return `
                <article class="card rm-mod-card ${p.done ? "is-done" : ""} ${isNext ? "is-next" : ""}">
                  <div class="rm-mod-top">
                    <div class="rm-mod-left">
                      <input type="checkbox" class="roadmap-check" data-rm-check="${mod.id}" ${p.done ? "checked" : ""} title="Đánh dấu hoàn thành chặng ${mod.id}" />
                      <div style="flex:1;">
                        <div class="rm-mod-meta">
                          <span class="part-roman" style="margin:0;">${mod.id}</span>
                          ${mod.type === "slice" ? `<span class="pill">Phần ${META.parts[mod.part - 1].roman} · Câu ${mod.range[0]}–${mod.range[1]}</span>` : `<span class="pill">${esc(phase ? phase.weight : "Tổng ôn")}</span>`}
                          <span class="pill">⏱ ~${mod.estMin}p</span>
                          ${isNext ? `<span class="pill" style="background:var(--indigo);color:#fff;border-color:var(--indigo);">★ Tiếp theo</span>` : ""}
                          ${p.done ? `<span class="pill pill-success">${p.autoDone ? "✓ Tự động đạt chuẩn" : "✓ Đã đánh dấu xong"}</span>` : ""}
                        </div>
                        <h4 class="rm-mod-title">${esc(mod.title)}</h4>
                        <p class="rm-mod-desc">${esc(mod.checklist)}</p>
                      </div>
                    </div>
                  </div>

                  <div class="rm-mod-meta">
                    <span style="font-size:0.76rem;font-weight:700;color:var(--text-muted);">Đọc trước:</span>
                    ${mod.slides.map((sl) => `
                      <button type="button" class="pill pill-slide" data-open-slide="${sl.id}" data-pdf-page="${sl.pdfPage || ""}">
                        📘 ${esc(sl.label)}
                      </button>
                    `).join("")}
                  </div>

                  <div class="rm-mod-bottom">
                    <div class="rm-mod-progress">
                      <div class="progress-track"><div class="progress-fill" style="width:${Math.min(100, p.pct)}%;${p.done ? "background:var(--success);" : ""}"></div></div>
                      <span>${progressLabel}</span>
                    </div>
                    <div class="rm-mod-actions">
                      ${mod.type === "slice" ? `
                        <button type="button" class="btn btn-sm btn-primary" data-rm-practice="${mod.id}" data-rm-only-todo="0">
                          ▶ Luyện ${p.total} câu
                        </button>
                        ${p.correct > 0 && p.remaining > 0 ? `
                          <button type="button" class="btn btn-sm btn-soft-indigo" data-rm-practice="${mod.id}" data-rm-only-todo="1">
                            🎯 Chỉ làm ${p.remaining} câu chưa đúng
                          </button>
                        ` : ""}
                      ` : mod.type === "review_patterns" ? `
                        <button type="button" class="btn btn-sm btn-primary" data-rm-practice="${mod.id}" data-rm-only-todo="0">
                          🔥 Luyện 7 dạng tủ &amp; câu sai
                        </button>
                        <button type="button" class="btn btn-sm" data-rm-wrong="1">
                          🔁 Chỉ ôn ${st.wrong} câu sai
                        </button>
                      ` : `
                        <button type="button" class="btn btn-sm btn-primary" data-rm-mock="1">
                          ⚡ Thi thử HUST (40 câu / 75p)
                        </button>
                        <button type="button" class="btn btn-sm btn-soft-indigo" data-rm-practice="${mod.id}" data-rm-only-todo="0">
                          ⭐ Luyện 88 câu khó (★)
                        </button>
                      `}
                    </div>
                  </div>
                </article>
              `;
            }).join("")}
          </div>
        </section>
      `;
    }).join("");

    return `
      <div class="sec-head">
        <div>
          <h2>🗺️ Lộ trình học ET2031 tương tác (18 chặng · Trọn bộ 320 câu)</h2>
          <p>Chia nhỏ 320 câu thành từng buổi học ngắn kèm Slide <code>llethi</code> đọc trước — tự động cập nhật tiến độ ngay khi bạn luyện tập.</p>
        </div>
        <button type="button" class="btn btn-sm ${roadmapHideDone ? "btn-soft-indigo" : ""}" id="rmToggleHideDone">
          ${roadmapHideDone ? "👁 Đang ẩn chặng đã xong (Hiện tất cả)" : "🔎 Chỉ hiện chặng chưa xong"}
        </button>
      </div>

      <section class="card rm-config-card">
        <div class="rm-mode-grid">
          ${ROADMAP.MODES.map((m) => `
            <button type="button" class="rm-mode-btn ${cfg.mode === m.id ? "active" : ""}" data-rm-mode="${m.id}">
              <span class="rm-mode-title">${esc(m.label)}</span>
              <span class="rm-mode-pace">${esc(m.pace)}</span>
            </button>
          `).join("")}
        </div>

        <div class="rm-subcontrols">
          <div class="rm-goal-group">
            <span style="font-size:0.82rem;font-weight:700;color:var(--text-secondary);">Mục tiêu đạt chuẩn mỗi chặng:</span>
            ${ROADMAP.GOALS.map((g) => `
              <button type="button" class="rm-goal-btn ${cfg.goal === g.id ? "active" : ""}" data-rm-goal="${g.id}" title="${esc(g.desc)}">
                ${esc(g.label)}
              </button>
            `).join("")}
          </div>

          ${cfg.mode === "custom" ? `
            <label class="rm-date-picker">
              <span>📅 Ngày thi của bạn:</span>
              <input type="date" id="rmExamDate" class="input" style="min-width:160px;padding:0.35rem 0.65rem;" value="${esc(cfg.examDate || ROADMAP.getDefaultExamDateISO())}" />
            </label>
          ` : `<span style="font-size:0.82rem;color:var(--text-muted);">${esc(schedule.mode.desc)}</span>`}
        </div>
      </section>

      <section class="rm-kpi-grid">
        <div class="card rm-kpi">
          <span class="rm-kpi-val">${doneCount}/${totalMods} <span style="font-size:0.9rem;color:var(--primary)">(${overallPct}%)</span></span>
          <span class="rm-kpi-lbl">Chặng lộ trình hoàn thành (mục tiêu ${goal.scoreTarget})</span>
        </div>
        <div class="card rm-kpi">
          <span class="rm-kpi-val">${st.correct}/${st.total}</span>
          <span class="rm-kpi-lbl">Câu đã làm đúng · còn ${remainingQs} câu cần chinh phục</span>
        </div>
        <div class="card rm-kpi">
          <span class="rm-kpi-val">${dailyRec} câu/ngày</span>
          <span class="rm-kpi-lbl">Nhịp độ khuyến nghị (${cfg.mode === "custom" ? `còn ${schedule.daysLeft} ngày tới ${schedule.examDateLabel}` : `khung ${schedule.daysLeft} ngày`})</span>
        </div>
        <div class="card rm-kpi">
          <span class="rm-kpi-val">${store.examHistory.length ? `${bestExam.score}/${bestExam.total}` : "Chưa thi"}</span>
          <span class="rm-kpi-lbl">Điểm thi thử cao nhất (${store.examHistory.length} lượt thi)</span>
        </div>
      </section>

      ${nextCardHtml}
      ${weakHtml}

      <div class="rm-timeline">
        ${timelineHtml || `<div class="card empty-state">🎉 Tất cả các chặng đã hoàn thành! Bấm "Hiện tất cả" để xem lại toàn bộ lộ trình.</div>`}
      </div>
    `;
  }

  function renderAnalytics() {
    const totalReal = META.parts.reduce((acc, p) => acc + p.realFreq.total, 0);

    return `
      <div class="sec-head">
        <div>
          <h2>Phân tích tần suất đề thi thật ET2031 &amp; Lộ trình ôn 5 tuần</h2>
          <p>Tổng hợp từ 91 câu thực tế (đề 2022.1, 2023.1, 2023.2, 2024.1 và bài tập trên lớp) trong tài liệu đáp án chi tiết.</p>
        </div>
      </div>

      <section class="card info-card" style="margin-bottom:1.4rem;">
        <h3>📊 1. Phân bố chủ đề trong đề thi thật HUST</h3>
        <table class="data-table">
          <thead>
            <tr>
              <th>Phần</th>
              <th>Chủ đề</th>
              <th>2022.1</th>
              <th>2023.1</th>
              <th>2023.2*</th>
              <th>2024.1</th>
              <th>Trên lớp</th>
              <th>Tổng</th>
              <th>Tỉ trọng</th>
              <th>Hành động</th>
            </tr>
          </thead>
          <tbody>
            ${META.parts.map((p) => {
              const f = p.realFreq;
              const pctNum = parseInt(f.pct, 10);
              return `
                <tr>
                  <td><strong>Phần ${p.roman}</strong></td>
                  <td>${esc(p.title)}</td>
                  <td>${f.y221}</td>
                  <td>${f.y231}</td>
                  <td>${f.y232}</td>
                  <td>${f.y241}</td>
                  <td>${f.cls}</td>
                  <td><strong>${f.total}</strong></td>
                  <td>
                    <div class="freq-bar-wrap">
                      <div class="freq-bar"><span style="width:${pctNum * 3.5}%"></span></div>
                      <strong>${f.pct}</strong>
                    </div>
                  </td>
                  <td><button type="button" class="btn btn-sm btn-soft-primary" data-practice-part="${p.id}">Ôn ngay</button></td>
                </tr>
              `;
            }).join("")}
            <tr style="font-weight:700;background:var(--bg-muted);">
              <td colspan="2">TỔNG CỘNG</td>
              <td>20</td><td>10</td><td>11</td><td>40</td><td>10</td><td>${totalReal}</td><td>100%</td><td></td>
            </tr>
          </tbody>
        </table>
        <p style="font-size:0.8rem;color:var(--text-muted);margin:0.4rem 0 0;">
          * Kiểu câu hỏi chủ đạo: "Cho biết kết quả in ra / giá trị biến" chiếm ~78% (35/40 câu đề 2024.1). Đề thi chuyển sang 40 câu / 75 phút (trung bình &lt; 2 phút/câu).
        </p>
      </section>

      <div class="sec-head">
        <div>
          <h2>🔥 2. 7 Dạng câu LẶP LẠI nhiều năm (Bắt buộc phải thuộc)</h2>
          <p>Bấm "Luyện nhóm này" để làm ngay các câu mẫu tương ứng trong ngân hàng 320 câu.</p>
        </div>
      </div>

      <section class="pattern-grid">
        ${META.repeatingPatterns.map((pat, idx) => `
          <article class="card pattern-card">
            <span class="pattern-years">${esc(pat.years)}</span>
            <h4>${esc(pat.title)}</h4>
            <p>${esc(pat.desc)}</p>
            <div style="margin-top:auto;padding-top:0.35rem;">
              <button type="button" class="btn btn-sm btn-soft-indigo" data-practice-pattern="${idx}">▶ Luyện ${pat.questions.length} câu trọng tâm</button>
            </div>
          </article>
        `).join("")}
      </section>

      <div class="sec-head">
        <div>
          <h2>🗓️ 3. Tóm tắt khung ôn tập 5 tuần</h2>
          <p>Muốn chia lịch theo ngày (7 ngày · 14 ngày · 5 tuần · theo ngày thi) và tự động tính tiến độ 320 câu? Mở tab <strong>Lộ trình học</strong>.</p>
        </div>
        <button type="button" class="btn btn-primary btn-sm" data-goto-view="roadmap">🗺️ Mở Lộ trình học tương tác →</button>
      </div>

      <section class="roadmap-list" style="margin-bottom:1.6rem;">
        ${META.roadmap.map((r) => {
          const done = store.roadmapDone.includes(r.week);
          return `
            <div class="card roadmap-item ${done ? "done" : ""}">
              <input type="checkbox" class="roadmap-check" data-roadmap-week="${r.week}" ${done ? "checked" : ""} />
              <div style="flex:1;">
                <div style="font-weight:700;margin-bottom:0.2rem;">${esc(r.title)}</div>
                <div style="font-size:0.86rem;color:var(--text-secondary);margin-bottom:0.5rem;">${esc(r.detail)}</div>
                <div style="display:flex;gap:0.4rem;flex-wrap:wrap;">
                  ${r.parts.map((pid) => {
                    const p = META.parts[pid - 1];
                    return `<button type="button" class="btn btn-sm" data-practice-part="${pid}">Phần ${p.roman}</button>`;
                  }).join("")}
                </div>
              </div>
            </div>
          `;
        }).join("")}
      </section>

      <section class="card info-card">
        <h3>🔗 4. Tài liệu tra cứu cppreference.com theo từng phần</h3>
        <div class="parts-grid" style="margin-bottom:0;">
          ${META.parts.map((p) => `
            <div>
              <strong style="font-size:0.9rem;color:var(--primary);">Phần ${p.roman}. ${esc(p.title)}</strong>
              <ul class="info-list" style="margin-top:0.35rem;">
                ${p.refs.map((ref) => `<li><a href="${ref.url}" target="_blank" rel="noopener">${esc(ref.label)} ↗</a></li>`).join("")}
              </ul>
            </div>
          `).join("")}
        </div>
      </section>
    `;
  }

  // ==================== MODAL ====================

  function openSlideModal(slideId, citId = "", pdfPage = "") {
    const slide = getSlideById(slideId);
    const cit = citId && SLIDE_HINTS ? SLIDE_HINTS.getCitationById(citId) : null;
    const pageNum = Number(pdfPage) || (cit && cit.pdfPage) || "";
    const pageUrl = pageNum ? `${slide.file}#page=${pageNum}` : slide.file;

    const citBannerHtml = cit ? `
      <div class="modal-cit-banner">
        <div class="modal-cit-banner-head">
          <span class="modal-cit-kicker">📌 Đang trích dẫn · Slide ${slide.code}${pageNum ? ` · Trang ${pageNum}` : ""}</span>
          <a class="btn btn-indigo btn-sm" href="${pageUrl}" target="_blank" rel="noopener">📄 Mở PDF đúng trang ${pageNum || 1} ↗</a>
        </div>
        <strong style="font-size:0.95rem;">${esc(cit.title)}</strong>
        <blockquote class="slide-cit-quote" style="background:var(--bg-elev);">“${esc(cit.quote)}”</blockquote>
        <div class="slide-cit-rule"><strong>🎯 Quy tắc áp dụng:</strong> ${renderInlineCode(cit.rule)}</div>
        ${cit.code ? `<pre class="slide-cit-code">${esc(cit.code)}</pre>` : ""}
      </div>
    ` : (pageNum ? `
      <div class="modal-cit-banner" style="padding:0.7rem 1rem;">
        <div class="modal-cit-banner-head">
          <span class="modal-cit-kicker">📘 Điểm đọc trọng tâm · Slide ${slide.code} · Trang ${pageNum}</span>
          <a class="btn btn-indigo btn-sm" href="${pageUrl}" target="_blank" rel="noopener">📄 Mở PDF đúng trang ${pageNum} ↗</a>
        </div>
      </div>
    ` : "");

    document.getElementById("slideModalKicker").textContent = `SLIDE CHÍNH TRÊN LỚP · LLETHI · ${slide.code}${pageNum ? ` · TRANG ${pageNum}` : ""}`;
    document.getElementById("slideModalTitle").textContent = slide.title;
    document.getElementById("slideModalBody").innerHTML = citBannerHtml + renderSlideContent(slide);
    document.getElementById("slideModal").classList.remove("hidden");
  }

  function closeSlideModal() {
    document.getElementById("slideModal").classList.add("hidden");
  }

  // ==================== EVENT HANDLERS ====================

  document.addEventListener("click", (e) => {
    const target = e.target;

    // Copy code button
    const copyBtn = target.closest("[data-copy]");
    if (copyBtn) {
      const code = decodeURIComponent(copyBtn.dataset.copy);
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(code).then(() => showToast("Đã sao chép đoạn code C/C++"));
      } else {
        const ta = document.createElement("textarea");
        ta.value = code;
        document.body.appendChild(ta);
        ta.select();
        document.execCommand("copy");
        ta.remove();
        showToast("Đã sao chép đoạn code C/C++");
      }
      return;
    }

    // Open slide modal
    const openSlideBtn = target.closest("[data-open-slide]");
    if (openSlideBtn) {
      openSlideModal(
        openSlideBtn.dataset.openSlide,
        openSlideBtn.dataset.citId || "",
        openSlideBtn.dataset.pdfPage || ""
      );
      return;
    }

    // Select slide tab
    const selSlideBtn = target.closest("[data-select-slide]");
    if (selSlideBtn) {
      activeSlideId = selSlideBtn.dataset.selectSlide;
      render();
      return;
    }

    // Nav button or goto-view
    const navBtn = target.closest(".nav-btn, [data-goto-view]");
    if (navBtn) {
      const v = navBtn.dataset.view || navBtn.dataset.gotoView;
      closeSlideModal();
      switchView(v);
      return;
    }

    // Practice specific part
    const pracPartBtn = target.closest("[data-practice-part]");
    if (pracPartBtn) {
      const pid = Number(pracPartBtn.dataset.practicePart);
      const p = META.parts[pid - 1];
      closeSlideModal();
      startSession({
        title: `Phần ${p.roman}: ${p.title}`,
        mode: "practice",
        questions: QUESTIONS.filter((q) => q.part === pid)
      });
      return;
    }

    // Timed exam specific part
    const examPartBtn = target.closest("[data-exam-part]");
    if (examPartBtn) {
      const pid = Number(examPartBtn.dataset.examPart);
      const p = META.parts[pid - 1];
      startSession({
        title: `Thi thử Phần ${p.roman}: ${p.title}`,
        mode: "exam",
        questions: QUESTIONS.filter((q) => q.part === pid),
        durationMin: 75
      });
      return;
    }

    // Bank filtered by part
    const bankPartBtn = target.closest("[data-bank-part]");
    if (bankPartBtn) {
      bankState.part = bankPartBtn.dataset.bankPart;
      bankState.search = "";
      bankState.diff = "all";
      bankState.status = "all";
      switchView("bank");
      return;
    }

    // Roadmap interactions
    const rmModeBtn = target.closest("[data-rm-mode]");
    if (rmModeBtn) {
      store.roadmapConfig.mode = rmModeBtn.dataset.rmMode;
      if (store.roadmapConfig.mode === "custom" && !store.roadmapConfig.examDate && ROADMAP) {
        store.roadmapConfig.examDate = ROADMAP.getDefaultExamDateISO();
      }
      saveStore();
      render();
      return;
    }

    const rmGoalBtn = target.closest("[data-rm-goal]");
    if (rmGoalBtn) {
      store.roadmapConfig.goal = rmGoalBtn.dataset.rmGoal;
      saveStore();
      render();
      return;
    }

    if (target.closest("#rmToggleHideDone")) {
      roadmapHideDone = !roadmapHideDone;
      render();
      return;
    }

    const rmPracBtn = target.closest("[data-rm-practice]");
    if (rmPracBtn && ROADMAP) {
      const mod = ROADMAP.getModuleById(rmPracBtn.dataset.rmPractice);
      if (mod) {
        let qs = ROADMAP.getModuleQuestions(mod, QUESTIONS, META, store.records);
        const onlyTodo = rmPracBtn.dataset.rmOnlyTodo === "1";
        if (onlyTodo) {
          const todo = qs.filter((q) => !store.records[q.id] || !store.records[q.id].correct);
          if (todo.length > 0) qs = todo;
        }
        startSession({
          title: `Lộ trình ${mod.id}: ${mod.title}`,
          mode: "practice",
          questions: qs
        });
      }
      return;
    }

    if (target.closest("[data-rm-mock]")) {
      startHustMockExam();
      return;
    }

    if (target.closest("[data-rm-wrong]")) {
      const wrongQs = QUESTIONS.filter((q) => store.records[q.id] && !store.records[q.id].correct);
      if (wrongQs.length === 0) {
        showToast("Bạn chưa có câu làm sai nào! Tuyệt vời!");
        return;
      }
      startSession({
        title: `Ôn lại ${wrongQs.length} câu từng làm sai`,
        mode: "practice",
        questions: wrongQs
      });
      return;
    }

    // Practice repeating pattern
    const patBtn = target.closest("[data-practice-pattern]");
    if (patBtn) {
      const pat = META.repeatingPatterns[Number(patBtn.dataset.practicePattern)];
      const qs = pat.questions.map((id) => Q_MAP.get(id)).filter(Boolean);
      startSession({
        title: `Dạng hay gặp: ${pat.title}`,
        mode: "practice",
        questions: qs
      });
      return;
    }

    // Dashboard quick cards & buttons
    if (target.closest("#btnStartMock, #quickMock, #btnStartMockEmpty")) {
      startHustMockExam();
      return;
    }
    if (target.closest("#quickHard")) {
      startSession({
        title: "Chuyên đề 88 câu khó (★)",
        mode: "practice",
        questions: QUESTIONS.filter((q) => q.hard)
      });
      return;
    }
    if (target.closest("#quickWrong")) {
      const wrongQs = QUESTIONS.filter((q) => store.records[q.id] && !store.records[q.id].correct);
      if (wrongQs.length === 0) {
        showToast("Bạn chưa có câu làm sai nào!");
        return;
      }
      startSession({
        title: `Ôn lại ${wrongQs.length} câu từng làm sai`,
        mode: "practice",
        questions: wrongQs
      });
      return;
    }
    if (target.closest("#quickBookmark")) {
      const bmQs = store.bookmarks.map((id) => Q_MAP.get(id)).filter(Boolean);
      if (bmQs.length === 0) {
        showToast("Bạn chưa đánh dấu câu hỏi nào! (Dùng nút 🔖 hoặc phím F)");
        return;
      }
      startSession({
        title: `Các câu đã đánh dấu (${bmQs.length} câu)`,
        mode: "practice",
        questions: bmQs
      });
      return;
    }
    if (target.closest("#btnResetProgress")) {
      if (confirm("Xóa toàn bộ lịch sử làm bài, điểm thi thử và danh sách đánh dấu?")) {
        const theme = store.theme;
        store = defaultStore();
        store.theme = theme;
        saveStore();
        session = null;
        stopTimer();
        showToast("Đã đặt lại toàn bộ tiến độ");
        render();
      }
      return;
    }

    // Workspace interactions
    const optBtn = target.closest("[data-choose]");
    if (optBtn && session) {
      const activeList = session.submitted && session.reviewOnlyWrong
        ? session.questions.filter((q) => session.answers[q.id] !== q.answer)
        : session.questions;
      const q = activeList[session.index];
      if (!q) return;
      if (session.mode === "exam" && session.submitted) return;
      const letter = optBtn.dataset.choose;
      session.answers[q.id] = letter;
      if (session.mode === "practice") {
        recordAnswer(q, letter);
      }
      render();
      return;
    }

    const jumpBtn = target.closest("[data-jump]");
    if (jumpBtn && session) {
      session.index = Number(jumpBtn.dataset.jump);
      render();
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    if (target.closest("#btnPrevQ") && session && session.index > 0) {
      session.index--;
      render();
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    if (target.closest("#btnNextQ") && session) {
      const activeList = session.submitted && session.reviewOnlyWrong
        ? session.questions.filter((q) => session.answers[q.id] !== q.answer)
        : session.questions;
      if (session.index < activeList.length - 1) {
        session.index++;
        render();
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
      return;
    }

    if (target.closest("#btnRevealExp, #btnRevealExpFromHint") && session) {
      const q = session.questions[session.index];
      session.revealed[q.id] = !session.revealed[q.id];
      render();
      return;
    }

    // Explanation step-by-step trace controls (works in both Workspace & Bank!)
    const traceStepBtn = target.closest("[data-trace-step]");
    if (traceStepBtn) {
      const qId = traceStepBtn.dataset.traceQid;
      const q = Q_MAP.get(qId);
      const total = (q && q.explanation && q.explanation.steps) ? q.explanation.steps.length : 1;
      const st = getExpState(qId, total);
      st.step = Number(traceStepBtn.dataset.traceStep);
      st.showAll = false;
      render();
      return;
    }

    const traceDeltaBtn = target.closest("[data-trace-delta]");
    if (traceDeltaBtn) {
      const qId = traceDeltaBtn.dataset.traceQid;
      const q = Q_MAP.get(qId);
      const total = (q && q.explanation && q.explanation.steps) ? q.explanation.steps.length : 1;
      const st = getExpState(qId, total);
      st.step = Math.max(0, Math.min(total - 1, st.step + Number(traceDeltaBtn.dataset.traceDelta)));
      st.showAll = false;
      render();
      return;
    }

    const traceModeBtn = target.closest("[data-trace-mode]");
    if (traceModeBtn) {
      const qId = traceModeBtn.dataset.traceQid;
      const q = Q_MAP.get(qId);
      const total = (q && q.explanation && q.explanation.steps) ? q.explanation.steps.length : 1;
      const st = getExpState(qId, total);
      st.showAll = traceModeBtn.dataset.traceMode === "all";
      render();
      return;
    }

    // Progressive Slide Hint controls in Practice Workspace
    if (target.closest("#btnHintSlide, #btnHintNext") && session && session.mode === "practice") {
      const q = session.questions[session.index];
      const cur = session.hints[q.id] || 0;
      if (cur < 3) {
        session.hints[q.id] = cur + 1;
        render();
      } else {
        showToast("Đã mở đủ 3 mức gợi ý từ Slide — hãy chọn đáp án hoặc bấm E xem lời giải");
      }
      return;
    }

    const hintLvlBtn = target.closest("[data-hint-level]");
    if (hintLvlBtn && session && session.mode === "practice") {
      const q = session.questions[session.index];
      session.hints[q.id] = Number(hintLvlBtn.dataset.hintLevel);
      render();
      return;
    }

    if (target.closest("#btnHintClose") && session) {
      const q = session.questions[session.index];
      session.hints[q.id] = 0;
      render();
      return;
    }

    if (target.closest("#btnSubmitExam")) {
      submitExam(false);
      return;
    }

    if (target.closest("#btnToggleWrongOnly") && session) {
      session.reviewOnlyWrong = !session.reviewOnlyWrong;
      session.index = 0;
      render();
      return;
    }

    if (target.closest("#btnRetrySession") && session) {
      startSession({
        title: session.title,
        mode: session.mode,
        questions: session.questions,
        durationMin: Math.round(session.durationSec / 60)
      });
      return;
    }

    // Bookmark toggle
    const bmBtn = target.closest("[data-bookmark]");
    if (bmBtn) {
      toggleBookmark(bmBtn.dataset.bookmark);
      render();
      return;
    }

    // Bank interactions
    const toggleBankHintBtn = target.closest("[data-toggle-bank-hint]");
    if (toggleBankHintBtn) {
      const qId = toggleBankHintBtn.dataset.toggleBankHint;
      if (bankState.hintIds.has(qId)) bankState.hintIds.delete(qId);
      else bankState.hintIds.add(qId);
      render();
      return;
    }

    const toggleExpBtn = target.closest("[data-toggle-bank-exp]");
    if (toggleExpBtn) {
      const qId = toggleExpBtn.dataset.toggleBankExp;
      if (bankState.expandedIds.has(qId)) bankState.expandedIds.delete(qId);
      else bankState.expandedIds.add(qId);
      render();
      return;
    }

    if (target.closest("#btnToggleAllExp")) {
      bankState.showAllExp = !bankState.showAllExp;
      render();
      return;
    }

    if (target.closest("#btnPracticeFiltered")) {
      const list = getFilteredBankQuestions();
      startSession({
        title: `Luyện theo bộ lọc (${list.length} câu)`,
        mode: "practice",
        questions: list
      });
      return;
    }

    // Close modal on backdrop click
    if (target.id === "slideModal") {
      closeSlideModal();
    }
  });

  // Inputs & selects
  document.addEventListener("input", (e) => {
    if (e.target.id === "bankSearch") {
      bankState.search = e.target.value;
      const caret = e.target.selectionStart;
      render();
      const inp = document.getElementById("bankSearch");
      if (inp) {
        inp.focus();
        inp.setSelectionRange(caret, caret);
      }
    }
  });

  document.addEventListener("change", (e) => {
    if (e.target.id === "bankPart") { bankState.part = e.target.value; render(); }
    else if (e.target.id === "bankDiff") { bankState.diff = e.target.value; render(); }
    else if (e.target.id === "bankStatus") { bankState.status = e.target.value; render(); }
    else if (e.target.id === "rmExamDate") {
      store.roadmapConfig.examDate = e.target.value;
      saveStore();
      render();
    }
    else if (e.target.dataset.rmCheck) {
      const modId = e.target.dataset.rmCheck;
      const list = store.roadmapConfig.checkedModules;
      if (e.target.checked) {
        if (!list.includes(modId)) list.push(modId);
      } else {
        store.roadmapConfig.checkedModules = list.filter((id) => id !== modId);
      }
      saveStore();
      render();
    }
    else if (e.target.dataset.roadmapWeek) {
      const wk = Number(e.target.dataset.roadmapWeek);
      if (e.target.checked) {
        if (!store.roadmapDone.includes(wk)) store.roadmapDone.push(wk);
      } else {
        store.roadmapDone = store.roadmapDone.filter((w) => w !== wk);
      }
      saveStore();
      render();
    }
  });

  // Keyboard shortcuts in workspace
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeSlideModal();
      return;
    }
    if (currentView !== "workspace" || !session) return;
    if (["INPUT", "TEXTAREA", "SELECT"].includes(document.activeElement.tagName)) return;

    const activeList = session.submitted && session.reviewOnlyWrong
      ? session.questions.filter((q) => session.answers[q.id] !== q.answer)
      : session.questions;
    const q = activeList[session.index];
    if (!q) return;

    const k = e.key.toLowerCase();
    if (k === "arrowright" && session.index < activeList.length - 1) {
      session.index++;
      render();
    } else if (k === "arrowleft" && session.index > 0) {
      session.index--;
      render();
    } else if (k === "f") {
      toggleBookmark(q.id);
      render();
    } else if ((k === "[" || k === "]") && q.explanation && q.explanation.steps && q.explanation.steps.length > 1) {
      const showRes = session.mode === "practice" ? (Boolean(session.answers[q.id]) || Boolean(session.revealed[q.id])) : session.submitted;
      if (showRes) {
        const total = q.explanation.steps.length;
        const st = getExpState(q.id, total);
        st.showAll = false;
        st.step = Math.max(0, Math.min(total - 1, st.step + (k === "]" ? 1 : -1)));
        render();
      }
    } else if (k === "h" && session.mode === "practice") {
      if (!session.answers[q.id] && !session.revealed[q.id]) {
        const cur = session.hints[q.id] || 0;
        if (cur < 3) {
          session.hints[q.id] = cur + 1;
          render();
        } else {
          showToast("Đã mở đủ 3 mức gợi ý từ Slide (bấm E để xem lời giải đầy đủ)");
        }
      }
    } else if (k === "e" && session.mode === "practice") {
      session.revealed[q.id] = !session.revealed[q.id];
      render();
    } else if (["a", "b", "c", "d", "1", "2", "3", "4"].includes(k)) {
      if (session.mode === "exam" && session.submitted) return;
      const map = { a: "A", b: "B", c: "C", d: "D", "1": "A", "2": "B", "3": "C", "4": "D" };
      const letter = map[k];
      session.answers[q.id] = letter;
      if (session.mode === "practice") recordAnswer(q, letter);
      render();
    }
  });

  // Static header hooks
  document.getElementById("themeToggle").addEventListener("click", toggleTheme);
  document.getElementById("closeSlideModal").addEventListener("click", closeSlideModal);
  document.getElementById("brandHome").addEventListener("click", () => switchView("dashboard"));
  document.getElementById("brandHome").addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") switchView("dashboard");
  });

  // Init
  applyTheme();
  render();
})();
