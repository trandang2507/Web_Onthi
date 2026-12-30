/* ============================================================================
   xstk.js — Điều khiển Học phần Xác Suất Thống Kê UET (MAT1052)
   - Tab 1: 14 Bài giảng dễ hiểu (mỗi đơn vị lý thuyết 1 ví dụ) + 56 mini-checks
   - Tab 2: 150 Câu Trắc nghiệm (94 câu Đề cương ý d/e + 56 câu Bài giảng)
   - Tab 3: Phòng Thi Thử 90 Phút (6 đề cố định + trộn 7.776 tổ hợp + Bảng tra Φ/t)
   - Tab 4: 15 Đề mẫu tiêu biểu Không Máy Tính (Tuần 1 -> Tuần 15)
   - Tab 5: 4 Công cụ mô phỏng trực quan (Outlier, Bayes 10.000 người, Phân phối + SciPy, Logistic Threshold)
   - Tab 6: Sổ tay Công thức, Từ điển Python & 15 Bẫy diễn giải
   ============================================================================ */

(function () {
  "use strict";

  const XSTK_STORAGE_KEY = "uet_xstk_study_v1";
  let initialized = false;

  function loadXState() {
    try {
      const raw = localStorage.getItem(XSTK_STORAGE_KEY);
      if (raw) {
        const p = JSON.parse(raw);
        p.completedLessons = p.completedLessons || [];
        p.quizStats = p.quizStats || {}; // id -> { right: bool, attempts: n }
        p.quizStreak = p.quizStreak || 0;
        p.examBestScores = p.examBestScores || {};
        p.examRandomHistory = p.examRandomHistory || [];
        if (typeof p.birthD !== "number" || p.birthD < 0 || p.birthD > 9) p.birthD = 5;
        return p;
      }
    } catch (_) {}
    return {
      completedLessons: [],
      lastLessonId: (window.XSTK_LECTURES && window.XSTK_LECTURES[0] && window.XSTK_LECTURES[0].id) || "x-w1",
      quizStats: {},
      quizStreak: 0,
      examBestScores: {},
      examRandomHistory: [],
      birthD: 5
    };
  }

  let xState = loadXState();

  function saveXState() {
    try {
      localStorage.setItem(XSTK_STORAGE_KEY, JSON.stringify(xState));
    } catch (_) {}
  }

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function shuffleArray(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = a[i];
      a[i] = a[j];
      a[j] = tmp;
    }
    return a;
  }

  function foldVi(str) {
    return String(str || "")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/đ/g, "d")
      .replace(/Đ/g, "D")
      .toLowerCase();
  }

  // -------------------- Navigation inside XSTK --------------------
  function switchXView(viewId) {
    const mobileCur = document.getElementById("mobile-cur-view");
    document.querySelectorAll("#nav-tabs-xstk .xnav-tab").forEach((t) => {
      const active = t.dataset.xview === viewId;
      t.setAttribute("aria-selected", String(active));
      if (active && mobileCur) {
        mobileCur.textContent = "XSTK · " + t.textContent.trim();
      }
    });
    document.querySelectorAll("#subject-xstk .xview-panel").forEach((p) => {
      p.classList.toggle("active", p.id === viewId.replace(/^x-/, "xview-"));
    });
    if (window.UET_STUDY_SHELL && window.UET_STUDY_SHELL.closeMobileNav) {
      window.UET_STUDY_SHELL.closeMobileNav();
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // ==================== TAB 1: 14 XSTK LECTURES ====================
  function renderXLessonSidebar() {
    const nav = document.getElementById("x-lesson-nav");
    const lectures = window.XSTK_LECTURES || [];
    if (!nav || !lectures.length) return;

    const doneCount = xState.completedLessons.length;
    const pct = Math.round((doneCount / lectures.length) * 100);
    const progText = document.getElementById("x-progress-text");
    const progFill = document.getElementById("x-progress-fill");
    const progBar = document.getElementById("x-progress-bar");
    if (progText) progText.textContent = `${doneCount} / ${lectures.length} tuần`;
    if (progFill) progFill.style.width = `${pct}%`;
    if (progBar) progBar.setAttribute("aria-valuenow", String(doneCount));

    const groups = new Map();
    lectures.forEach((lec) => {
      if (!groups.has(lec.partLabel)) groups.set(lec.partLabel, []);
      groups.get(lec.partLabel).push(lec);
    });

    nav.innerHTML = "";
    groups.forEach((items, groupLabel) => {
      const wrap = document.createElement("div");
      wrap.className = "chapter-group";

      const lbl = document.createElement("div");
      lbl.className = "chapter-label";
      lbl.textContent = groupLabel;
      wrap.appendChild(lbl);

      const ul = document.createElement("ul");
      ul.className = "lesson-list";

      items.forEach((lec) => {
        const isDone = xState.completedLessons.includes(lec.id);
        const isActive = xState.lastLessonId === lec.id;
        const li = document.createElement("li");
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "lesson-btn" + (isActive ? " active" : "");
        btn.innerHTML = `<span class="lesson-status ${isDone ? "done" : ""}" aria-hidden="true">${isDone ? "✓" : ""}</span><span>${escapeHtml(lec.shortTitle)}</span>`;
        btn.addEventListener("click", () => {
          renderXLesson(lec.id);
          const sb = document.getElementById("x-lecture-sidebar");
          const tog = document.getElementById("btn-toggle-xlesson-nav");
          if (sb && sb.classList.contains("drawer-open")) {
            sb.classList.remove("drawer-open");
            if (tog) tog.setAttribute("aria-expanded", "false");
          }
          window.scrollTo({ top: 0, behavior: "smooth" });
        });
        li.appendChild(btn);
        ul.appendChild(li);
      });

      wrap.appendChild(ul);
      nav.appendChild(wrap);
    });
  }

  function renderXLesson(lessonId) {
    const lectures = window.XSTK_LECTURES || [];
    if (!lectures.length) return;
    const idx = Math.max(0, lectures.findIndex((l) => l.id === lessonId));
    const lec = lectures[idx];
    xState.lastLessonId = lec.id;
    saveXState();
    renderXLessonSidebar();

    const mobileCurLec = document.getElementById("mobile-cur-xlesson");
    if (mobileCurLec) mobileCurLec.textContent = lec.shortTitle.split(":")[0];

    const isDone = xState.completedLessons.includes(lec.id);
    const checks = lec.minichecks || [];
    const article = document.getElementById("x-lesson-content");
    if (!article) return;
    if (window.UET_STUDY_SHELL && window.UET_STUDY_SHELL.pulseSwap) {
      window.UET_STUDY_SHELL.pulseSwap(article);
    }

    const tagsHtml = lec.tags
      .map((t, i) => `<span class="pill ${i === 0 ? "pill-navy" : "pill-ok"}">${escapeHtml(t)}</span>`)
      .join("");

    article.innerHTML = `
      <div class="lesson-meta">
        ${tagsHtml}
        <span class="pill pill-warn">⏱ ${escapeHtml(lec.duration)}</span>
        <span class="pill pill-navy">📝 ${checks.length} câu ôn cuối bài</span>
      </div>
      <h2 class="lesson-title">${escapeHtml(lec.title)}</h2>
      <hr class="lesson-divider" />
      ${lec.html}
      <div class="minicheck" id="x-lesson-minicheck">
        <div class="mc-header-bar">
          <div>
            <h4>📝 Ôn tập từng đơn vị lý thuyết (${checks.length} câu)</h4>
            <p class="mc-sub">Mỗi câu kiểm tra đúng 1 mục trong bài — làm hết rồi sang tuần tiếp theo!</p>
          </div>
          <div class="mc-score-controls">
            <span class="pill pill-navy" id="xmc-score-pill">Đã làm: 0 / ${checks.length} · Đúng: 0</span>
            <button type="button" class="btn btn-secondary btn-sm" id="btn-xmc-reset">Làm lại</button>
          </div>
        </div>
        <div class="mc-picker-bar" id="xmc-picker-bar" role="tablist" aria-label="Chọn câu hỏi ôn tập XSTK"></div>
        <div id="xmc-stage"></div>
        <div class="mc-nav-footer">
          <button type="button" class="btn btn-secondary btn-sm" id="btn-xmc-prev">← Câu trước</button>
          <span class="mc-nav-pos" id="xmc-nav-pos">Câu 1 / ${checks.length}</span>
          <button type="button" class="btn btn-primary btn-sm" id="btn-xmc-next">Câu tiếp theo →</button>
        </div>
        <div class="mc-summary" id="xmc-summary" role="status"></div>
      </div>
      <div class="lesson-footer">
        <button type="button" class="btn btn-secondary" id="btn-xprev-lesson" ${idx <= 0 ? "disabled" : ""}>← Tuần trước</button>
        <button type="button" class="btn ${isDone ? "btn-secondary" : "btn-ok"}" id="btn-xtoggle-done">
          ${isDone ? "Bỏ đánh dấu đã hiểu" : "✓ Đã hiểu tuần này"}
        </button>
        ${
          idx < lectures.length - 1
            ? `<button type="button" class="btn btn-primary" id="btn-xnext-lesson">Tuần tiếp theo →</button>`
            : `<button type="button" class="btn btn-danger" id="btn-xgo-exam">Vào Phòng Thi Thử 90 Phút →</button>`
        }
      </div>
    `;

    // Wire mini-check selector
    const pickerBar = document.getElementById("xmc-picker-bar");
    const stageWrap = document.getElementById("xmc-stage");
    const scorePill = document.getElementById("xmc-score-pill");
    const summaryBox = document.getElementById("xmc-summary");
    const btnPrev = document.getElementById("btn-xmc-prev");
    const btnNext = document.getElementById("btn-xmc-next");
    const navPos = document.getElementById("xmc-nav-pos");
    const letters = ["A", "B", "C", "D"];
    const mcState = new Array(checks.length).fill(null);
    let activeIdx = 0;

    function updateSummary() {
      const answered = mcState.filter((x) => x !== null).length;
      const right = mcState.filter((x) => x && x.ok).length;
      scorePill.textContent = `Đã làm: ${answered} / ${checks.length} · Đúng: ${right}`;
      scorePill.className = "pill " + (answered === checks.length ? (right === checks.length ? "pill-ok" : "pill-warn") : "pill-navy");
      if (answered < checks.length) {
        summaryBox.classList.remove("show");
        return;
      }
      if (right === checks.length) {
        summaryBox.style.background = "var(--ok-bg)";
        summaryBox.style.borderColor = "var(--ok-border)";
        summaryBox.style.color = "var(--ok-text)";
        summaryBox.innerHTML = `<strong>🌟 Đúng tuyệt đối ${right}/${checks.length} câu!</strong> Bạn đã nắm chắc tuần này rồi — bấm <em>"✓ Đã hiểu tuần này"</em> để sang tuần tiếp theo nhé!`;
      } else {
        summaryBox.style.background = "var(--warn-bg)";
        summaryBox.style.borderColor = "var(--warn-border)";
        summaryBox.style.color = "var(--warn-text)";
        summaryBox.innerHTML = `<strong>📌 Đạt ${right}/${checks.length} câu.</strong> Xem lại các câu màu đỏ ở dãy nút phía trên rồi bấm <em>"Làm lại"</em> để củng cố chắc gốc nhé!`;
      }
      summaryBox.classList.add("show");
    }

    function renderPicker() {
      pickerBar.innerHTML = "";
      checks.forEach((_, qIdx) => {
        const st = mcState[qIdx];
        const b = document.createElement("button");
        b.type = "button";
        b.className = "mc-pick-btn" + (qIdx === activeIdx ? " active" : "") + (st ? (st.ok ? " ok" : " wrong") : "");
        b.textContent = `Câu ${qIdx + 1}` + (st ? (st.ok ? " ✓" : " ✗") : "");
        b.addEventListener("click", () => {
          activeIdx = qIdx;
          renderPicker();
          renderStage();
        });
        pickerBar.appendChild(b);
      });
    }

    function renderStage() {
      if (!checks.length) return;
      const mc = checks[activeIdx];
      const st = mcState[activeIdx];
      navPos.textContent = `Câu ${activeIdx + 1} / ${checks.length}`;
      btnPrev.disabled = activeIdx === 0;
      btnNext.disabled = activeIdx === checks.length - 1;

      const optsHtml = mc.options
        .map((opt, i) => {
          let cls = "mc-opt";
          if (st) {
            if (i === mc.answer) cls += " is-correct";
            else if (i === st.chosen && !st.ok) cls += " is-wrong";
          }
          return `<button type="button" class="${cls}" data-idx="${i}"><strong>${letters[i]}.</strong> ${escapeHtml(opt)}</button>`;
        })
        .join("");

      const fbHtml = st
        ? `<div class="mc-feedback show ${st.ok ? "ok" : "err"}">${st.ok ? "✓ Chính xác! " : `✗ Chưa đúng — Đáp án đúng là ${letters[mc.answer]}. `}${escapeHtml(mc.explain)}</div>`
        : `<div class="mc-feedback"></div>`;

      stageWrap.innerHTML = `
        <div class="mc-stage-card">
          <div class="mc-stage-head">
            <span class="pill pill-navy">Câu ${activeIdx + 1}/${checks.length}</span>
            <span class="mc-unit-tag">${escapeHtml(mc.unit)}</span>
          </div>
          <p class="mc-question">${escapeHtml(mc.question)}</p>
          <div class="mc-options">${optsHtml}</div>
          ${fbHtml}
        </div>
      `;

      stageWrap.querySelectorAll(".mc-opt").forEach((btn) => {
        btn.addEventListener("click", () => {
          const chosen = Number(btn.dataset.idx);
          mcState[activeIdx] = { chosen, ok: chosen === mc.answer };
          renderPicker();
          renderStage();
          updateSummary();
        });
      });
    }

    btnPrev.addEventListener("click", () => {
      if (activeIdx > 0) { activeIdx--; renderPicker(); renderStage(); }
    });
    btnNext.addEventListener("click", () => {
      if (activeIdx < checks.length - 1) { activeIdx++; renderPicker(); renderStage(); }
    });
    document.getElementById("btn-xmc-reset").addEventListener("click", () => {
      mcState.fill(null);
      activeIdx = 0;
      renderPicker();
      renderStage();
      updateSummary();
    });

    renderPicker();
    renderStage();
    updateSummary();

    document.getElementById("btn-xprev-lesson").addEventListener("click", () => {
      if (idx > 0) { renderXLesson(lectures[idx - 1].id); window.scrollTo({ top: 0, behavior: "smooth" }); }
    });
    document.getElementById("btn-xtoggle-done").addEventListener("click", () => {
      const pos = xState.completedLessons.indexOf(lec.id);
      if (pos >= 0) xState.completedLessons.splice(pos, 1);
      else xState.completedLessons.push(lec.id);
      saveXState();
      renderXLesson(lec.id);
    });
    const btnNextLec = document.getElementById("btn-xnext-lesson");
    if (btnNextLec) {
      btnNextLec.addEventListener("click", () => {
        renderXLesson(lectures[idx + 1].id);
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    }
    const btnGoExam = document.getElementById("btn-xgo-exam");
    if (btnGoExam) {
      btnGoExam.addEventListener("click", () => switchXView("x-exam"));
    }
  }

  // ==================== TAB 2: XSTK QUIZ ROOM (150 MCQs) ====================
  let xqPool = [];
  let xqSession = [];
  let xqIdx = 0;
  let xqSessionState = {};

  function buildXQuizPool() {
    const pool = [];
    (window.XSTK_OFFICIAL_QUIZ || []).forEach((q) => pool.push(q));
    (window.XSTK_LECTURES || []).forEach((lec) => {
      const m = lec.id.match(/w(\d+)/);
      const w = m ? Number(m[1]) : 1;
      (lec.minichecks || []).forEach((mc, i) => {
        pool.push({
          id: `xql-${lec.id}-${i}`,
          week: w,
          part: lec.part,
          cat: "lecture",
          sourceLabel: `${lec.shortTitle.split(":")[0]} · ${mc.unit}`,
          context: "",
          question: mc.question,
          code: "",
          options: mc.options,
          answer: mc.answer,
          explain: mc.explain
        });
      });
    });
    return pool;
  }

  function updateXQuizStatsBar() {
    const total = xqPool.length;
    const pyQs = xqPool.filter((q) => q.cat === "python");
    let attempted = 0, right = 0, wrong = 0, pyRight = 0;
    xqPool.forEach((q) => {
      const st = xState.quizStats[q.id];
      if (!st) return;
      attempted++;
      if (st.right) {
        right++;
        if (q.cat === "python") pyRight++;
      } else {
        wrong++;
      }
    });
    const elTot = document.getElementById("xq-stat-total");
    const elPy = document.getElementById("xq-stat-python");
    const elR = document.getElementById("xq-stat-right");
    const elW = document.getElementById("xq-stat-wrong");
    const elS = document.getElementById("xq-stat-streak");
    const btnWrong = document.getElementById("xq-btn-wrong-only");
    if (elTot) elTot.textContent = `${attempted} / ${total} câu đã làm`;
    if (elPy) elPy.textContent = `🐍 Python (ý e): ${pyRight} / ${pyQs.length}`;
    if (elR) elR.textContent = `Đúng: ${right}`;
    if (elW) elW.textContent = `Đang sai: ${wrong}`;
    if (elS) elS.textContent = `🔥 Chuỗi đúng: ${xState.quizStreak || 0}`;
    if (btnWrong) btnWrong.textContent = `🎯 Ôn câu làm sai (${wrong})`;
  }

  function getFilteredXQuiz() {
    const mode = document.getElementById("xq-filter-mode").value;
    const part = document.getElementById("xq-filter-part").value;
    const cat = document.getElementById("xq-filter-cat").value;
    const week = document.getElementById("xq-filter-week").value;
    return xqPool.filter((q) => {
      if (part !== "all" && q.part !== part) return false;
      if (cat !== "all" && q.cat !== cat) return false;
      if (week !== "all" && String(q.week) !== week) return false;
      if (mode === "wrong") {
        const st = xState.quizStats[q.id];
        return !!(st && !st.right);
      }
      return true;
    });
  }

  function updateXQuizPoolHint() {
    const matched = getFilteredXQuiz();
    const el = document.getElementById("xq-pool-hint");
    if (el) el.textContent = `Khớp ${matched.length} câu hỏi`;
  }

  function startXQuizSession(customList, preserveOrder) {
    const mode = document.getElementById("xq-filter-mode").value;
    let list = customList || getFilteredXQuiz();
    if (!preserveOrder && mode !== "all") list = shuffleArray(list);
    if (mode === "sprint10") list = list.slice(0, 10);
    else if (mode === "sprint20") list = list.slice(0, 20);
    else if (mode === "sprint30") list = list.slice(0, 30);

    xqSession = list;
    xqIdx = 0;
    xqSessionState = {};
    renderXQuizStage();
  }

  function renderXQuizStage() {
    const wrap = document.getElementById("xq-session-wrap");
    if (!wrap) return;
    if (!xqSession.length) {
      wrap.innerHTML = `<div class="card"><p style="margin:0;">Không có câu hỏi nào khớp bộ lọc hiện tại. Hãy đổi bộ lọc hoặc chọn "Tất cả" rồi bấm <strong>Bắt đầu</strong>.</p></div>`;
      return;
    }
    const q = xqSession[xqIdx];
    const st = xqSessionState[q.id] || null;
    const letters = ["A", "B", "C", "D"];
    const catLabel = q.cat === "python" ? "🐍 Đọc mã Python (ý e)" : q.cat === "interp" ? "📖 Diễn giải (ý d)" : "📝 Ôn bài giảng";
    const catCls = q.cat === "python" ? "pill-red" : q.cat === "interp" ? "pill-navy" : "pill-ok";

    const pickerHtml = xqSession
      .map((item, i) => {
        const ist = xqSessionState[item.id];
        const cls = "pm-pick-btn" + (i === xqIdx ? " active" : "") + (ist ? (ist.ok ? " ok" : " wrong") : "");
        return `<button type="button" class="${cls}" data-i="${i}">${i + 1}${ist ? (ist.ok ? " ✓" : " ✗") : ""}</button>`;
      })
      .join("");

    const answeredCnt = Object.keys(xqSessionState).length;
    const rightCnt = Object.values(xqSessionState).filter((s) => s.ok).length;

    const optsHtml = q.options
      .map((opt, i) => {
        let cls = "mc-opt";
        if (st) {
          if (i === q.answer) cls += " is-correct";
          else if (i === st.chosen && !st.ok) cls += " is-wrong";
        }
        return `<button type="button" class="${cls}" data-idx="${i}"><strong>${letters[i]}.</strong> ${escapeHtml(opt)}</button>`;
      })
      .join("");

    const ctxHtml = q.context
      ? `<div class="callout callout-analogy" style="margin:0.4rem 0 0.65rem;padding:0.65rem 0.9rem;font-size:0.88rem;"><strong>📋 Bối cảnh bài toán:</strong> ${escapeHtml(q.context)}</div>`
      : "";
    const codeHtml = q.code
      ? `<pre class="x-py-box"><span class="x-py-tag">Python</span>\n${escapeHtml(q.code)}</pre>`
      : "";
    const fbHtml = st
      ? `<div class="mc-feedback show ${st.ok ? "ok" : "err"}">${st.ok ? "✓ Chính xác! " : `✗ Chưa đúng — Đáp án đúng là ${letters[q.answer]}. `}${escapeHtml(q.explain)}</div>`
      : "";

    wrap.innerHTML = `
      <div class="card">
        <div class="pm-session-head">
          <strong>Phiên luyện hiện tại: Câu ${xqIdx + 1} / ${xqSession.length}</strong>
          <span class="pill pill-ok">Phiên này: ${rightCnt} / ${answeredCnt} đúng</span>
        </div>
        <div class="pm-picker-strip" id="xq-picker">${pickerHtml}</div>
        <hr class="lesson-divider" style="margin:0.8rem 0;" />
        <div class="x-sample-meta">
          <span class="pill ${catCls}">${catLabel}</span>
          <span class="pill pill-warn">Tuần ${q.week}</span>
          <span class="mc-unit-tag">${escapeHtml(q.sourceLabel)}</span>
        </div>
        ${ctxHtml}
        <p class="mc-question" style="font-size:1.02rem;">${escapeHtml(q.question)}</p>
        ${codeHtml}
        <div class="mc-options">${optsHtml}</div>
        ${fbHtml}
        <div class="mc-nav-footer" style="margin-top:0.9rem;">
          <button type="button" class="btn btn-secondary btn-sm" id="xq-prev" ${xqIdx === 0 ? "disabled" : ""}>← Câu trước</button>
          <span class="mc-nav-pos">Câu ${xqIdx + 1} / ${xqSession.length}</span>
          <button type="button" class="btn btn-primary btn-sm" id="xq-next" ${xqIdx === xqSession.length - 1 ? "disabled" : ""}>Câu tiếp theo →</button>
        </div>
      </div>
    `;

    wrap.querySelectorAll("#xq-picker .pm-pick-btn").forEach((b) => {
      b.addEventListener("click", () => { xqIdx = Number(b.dataset.i); renderXQuizStage(); });
    });
    wrap.querySelectorAll(".mc-opt").forEach((b) => {
      b.addEventListener("click", () => {
        const chosen = Number(b.dataset.idx);
        const ok = chosen === q.answer;
        xqSessionState[q.id] = { chosen, ok };
        const prev = xState.quizStats[q.id] || { right: false, attempts: 0 };
        xState.quizStats[q.id] = { right: ok, attempts: prev.attempts + 1 };
        xState.quizStreak = ok ? (xState.quizStreak || 0) + 1 : 0;
        saveXState();
        updateXQuizStatsBar();
        updateXQuizPoolHint();
        renderXQuizStage();
      });
    });
    document.getElementById("xq-prev").addEventListener("click", () => {
      if (xqIdx > 0) { xqIdx--; renderXQuizStage(); }
    });
    document.getElementById("xq-next").addEventListener("click", () => {
      if (xqIdx < xqSession.length - 1) { xqIdx++; renderXQuizStage(); }
    });
  }

  function initXQuizRoom() {
    xqPool = buildXQuizPool();
    const selWeek = document.getElementById("xq-filter-week");
    if (selWeek && selWeek.options.length <= 1) {
      for (let w = 1; w <= 15; w++) {
        const opt = document.createElement("option");
        opt.value = String(w);
        opt.textContent = `Tuần ${w}` + (w === 8 ? " (Ôn tích hợp 1–7)" : "");
        selWeek.appendChild(opt);
      }
    }
    ["xq-filter-mode", "xq-filter-part", "xq-filter-cat", "xq-filter-week"].forEach((id) => {
      const el = document.getElementById(id);
      if (el) el.addEventListener("change", updateXQuizPoolHint);
    });
    const btnStart = document.getElementById("xq-btn-start");
    if (btnStart) btnStart.addEventListener("click", () => startXQuizSession(null, false));
    const btnPy = document.getElementById("xq-btn-python-only");
    if (btnPy) {
      btnPy.addEventListener("click", () => {
        document.getElementById("xq-filter-mode").value = "all";
        document.getElementById("xq-filter-part").value = "all";
        document.getElementById("xq-filter-cat").value = "python";
        document.getElementById("xq-filter-week").value = "all";
        updateXQuizPoolHint();
        startXQuizSession(null, true);
      });
    }
    const btnWrong = document.getElementById("xq-btn-wrong-only");
    if (btnWrong) {
      btnWrong.addEventListener("click", () => {
        document.getElementById("xq-filter-mode").value = "wrong";
        document.getElementById("xq-filter-part").value = "all";
        document.getElementById("xq-filter-cat").value = "all";
        document.getElementById("xq-filter-week").value = "all";
        updateXQuizPoolHint();
        startXQuizSession(null, true);
      });
    }
    const btnReset = document.getElementById("xq-btn-reset");
    if (btnReset) {
      btnReset.addEventListener("click", () => {
        if (confirm("Xóa toàn bộ thống kê làm bài trắc nghiệm XSTK?")) {
          xState.quizStats = {};
          xState.quizStreak = 0;
          saveXState();
          updateXQuizStatsBar();
          updateXQuizPoolHint();
          startXQuizSession(null, true);
        }
      });
    }
    updateXQuizStatsBar();
    updateXQuizPoolHint();
    startXQuizSession(null, true);
  }

  // ==================== TAB 3: 90-MIN XSTK EXAM ROOM ====================
  const X_EXAM_DURATION = 90 * 60;
  const X_MATH_SYMS = ["Φ(", "√(", "±", "≤", "≥", "≠", "≈", "×", "²", "⁻", "λ", "μ", "σ", "χ²", "x̄", "p̂", "C(n,k)", "e^(-)"];
  const X_PAST_IDS = new Set(["xp-s1-3", "xp-s2-1", "xp-s2-2", "xp-s2-3", "xp-s2-6", "xp-s3-2", "xp-s3-3", "xp-s3-4", "xp-s4-1", "xp-s4-2"]);

  let xExamCurrent = null;     // { id, code, title, subtitle, problems: [...], birthD, isRandom }
  let xExamAnswers = {};       // key "pIdx-letter" -> number (mcq) | string (essay)
  let xExamFlags = {};         // key -> boolean
  let xExamRubricChecks = {};  // key "pIdx-letter-rIdx" -> boolean
  let xExamGraded = false;
  let xExamSeconds = X_EXAM_DURATION;
  let xExamPaused = false;
  let xExamTimerId = null;

  function getXProblemById(id) {
    return (window.XSTK_PROBLEM_BANK || []).find((p) => p.id === id) || null;
  }

  function formatMMSS(sec) {
    const s = Math.max(0, sec);
    const m = Math.floor(s / 60);
    const r = s % 60;
    return `${String(m).padStart(2, "0")}:${String(r).padStart(2, "0")}`;
  }

  function normalizeXText(str) {
    return foldVi(str || "")
      .replace(/[−–—]/g, "-")
      .replace(/,/g, ".")
      .replace(/\s+/g, " ")
      .trim();
  }

  function checkRubricMatch(studentText, matchAny) {
    const norm = normalizeXText(studentText);
    if (!norm || !Array.isArray(matchAny) || !matchAny.length) return false;
    const compact = norm.replace(/\s+/g, "");
    return matchAny.some((tok) => {
      const nt = normalizeXText(tok);
      if (!nt) return false;
      return norm.includes(nt) || compact.includes(nt.replace(/\s+/g, ""));
    });
  }

  function getDHelperInfo(probId, d) {
    if (probId === "xp-s2-4") {
      const aCnt = d + 1;
      const cCnt = 10 - d;
      const numPF = d + 24;
      const numA = 2 * (d + 1);
      return {
        liveHint: `🎂 Tham số ngày sinh đang chọn: <strong>d = ${d}</strong> ⇒ Số phiếu: Nguồn A = <strong>${aCnt}</strong>, Nguồn B = <strong>9</strong>, Nguồn C = <strong>${cCnt}</strong> (tổng 20 phiếu). <em>(Khi đi thi nhớ viết công thức theo d trước rồi mới thay d = ${d}!)</em>`,
        checkNote: `📌 Kiểm tra riêng cho ngày sinh d = ${d}: P(F) = ${numPF}/80 (${(numPF / 80).toFixed(4)}) · P(A | F) = ${numA}/${numPF} (${(numA / numPF).toFixed(4)}) · So sánh A vs C: ${d >= 3 ? "P(A|F) > P(C|F) ✓" : "P(A|F) < P(C|F)"}.`
      };
    }
    if (probId === "xp-s3-6") {
      const v1 = d + 1;
      const v2 = d + 3;
      const ex = d + 2;
      const zVal = (d - 4) / 2;
      return {
        liveHint: `🎂 Tham số ngày sinh đang chọn: <strong>d = ${d}</strong> ⇒ Thời gian X nhận hai giá trị <strong>{${v1} ms, ${v2} ms}</strong> với xác suất 1/2 mỗi giá trị.`,
        checkNote: `📌 Kiểm tra riêng cho ngày sinh d = ${d}: E(X) = E(Mₙ) = ${ex} ms · Var(X) = 1 · Ở ý c: z = (${d} − 4)/2 = ${zVal >= 0 ? "+" : ""}${zVal} ⇒ Φ(${zVal}) ${zVal > 0 ? "> 1/2" : zVal < 0 ? "< 1/2" : "= 1/2"}.`
      };
    }
    return null;
  }

  function stopXExamTimer() {
    if (xExamTimerId) {
      clearInterval(xExamTimerId);
      xExamTimerId = null;
    }
  }

  function updateXTimerUI() {
    const el = document.getElementById("xexam-timer");
    if (!el) return;
    el.textContent = formatMMSS(xExamSeconds);
    el.classList.toggle("warn", xExamSeconds <= 600 && !xExamGraded);
  }

  function startXExamTimer() {
    stopXExamTimer();
    updateXTimerUI();
    xExamTimerId = setInterval(() => {
      if (xExamPaused || xExamGraded) return;
      xExamSeconds--;
      updateXTimerUI();
      if (xExamSeconds <= 0) {
        stopXExamTimer();
        gradeXExam(true);
      }
    }, 1000);
  }

  function renderXExamLobby() {
    const cards = document.getElementById("xexam-cards");
    const exams = window.XSTK_EXAMS || [];
    const bank = window.XSTK_PROBLEM_BANK || [];
    const elCount = document.getElementById("xstat-exam-count");
    const elProb = document.getElementById("xstat-prob-count");
    if (elCount) elCount.textContent = `${exams.length} đề chuẩn 90 phút`;
    if (elProb) elProb.textContent = `${bank.length} bài lớn`;

    const selD = document.getElementById("xrand-d");
    if (selD) selD.value = String(xState.birthD);

    const histWrap = document.getElementById("xrand-history-wrap");
    if (histWrap) {
      const hist = xState.examRandomHistory || [];
      histWrap.innerHTML = hist.length
        ? `<span style="font-size:0.82rem;color:var(--text-secondary);">Đề trộn gần đây:</span>` +
          hist
            .slice(0, 4)
            .map((h) => `<span class="pill pill-navy">${escapeHtml(h.code)} (d=${h.d}): ${h.score.toFixed(2)}/10</span>`)
            .join("")
        : `<span style="font-size:0.82rem;color:var(--text-muted);">Chưa làm đề trộn nào — bấm nút đỏ để tạo ngay!</span>`;
    }

    if (!cards) return;
    cards.innerHTML = exams
      .map((ex) => {
        const best = xState.examBestScores[ex.id];
        const bestBadge =
          typeof best === "number"
            ? `<span class="pill ${best >= 8 ? "pill-ok" : best >= 5 ? "pill-warn" : "pill-red"}">Điểm cao nhất: ${best.toFixed(2)} / 10</span>`
            : `<span class="pill pill-navy">Chưa làm</span>`;
        const probs = ex.problemIds.map(getXProblemById).filter(Boolean);
        const topics = probs.map((p, i) => `<li><strong>Bài ${i + 1}:</strong> ${escapeHtml(p.title)}</li>`).join("");
        return `
          <div class="exam-card">
            <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:0.4rem;margin-bottom:0.45rem;">
              <span class="pill pill-red">${escapeHtml(ex.badge)}</span>
              ${bestBadge}
            </div>
            <h4 style="margin:0.15rem 0 0.25rem;color:var(--uet-navy);font-size:1.05rem;">${escapeHtml(ex.title)}</h4>
            <div style="font-size:0.83rem;color:var(--text-secondary);margin-bottom:0.5rem;">${escapeHtml(ex.subtitle)}</div>
            <p style="margin:0 0 0.55rem;font-size:0.88rem;color:var(--text-primary);">${escapeHtml(ex.description)}</p>
            <ul style="margin:0 0 0.85rem;padding-left:1.1rem;font-size:0.82rem;color:var(--text-secondary);line-height:1.45;">
              ${topics}
            </ul>
            <button type="button" class="btn btn-primary btn-sm btn-start-xexam" data-xexam-id="${escapeHtml(ex.id)}" style="width:100%;">
              Bắt đầu làm ${escapeHtml(ex.code)} (90 phút · Không máy tính)
            </button>
          </div>
        `;
      })
      .join("");

    cards.querySelectorAll(".btn-start-xexam").forEach((btn) => {
      btn.addEventListener("click", () => {
        const ex = exams.find((e) => e.id === btn.dataset.xexamId);
        if (!ex) return;
        const dVal = Number(document.getElementById("xrand-d").value) || 0;
        xState.birthD = dVal;
        saveXState();
        startXExam({
          id: ex.id,
          code: ex.code,
          title: ex.title,
          subtitle: ex.subtitle,
          problems: ex.problemIds.map(getXProblemById).filter(Boolean),
          birthD: dVal,
          isRandom: false
        });
      });
    });
  }

  function buildRandomXExam() {
    const dVal = Number(document.getElementById("xrand-d").value) || 0;
    const mode = document.getElementById("xrand-mode").value;
    xState.birthD = dVal;
    saveXState();

    const bank = window.XSTK_PROBLEM_BANK || [];
    const chosen = [];
    for (let slot = 1; slot <= 5; slot++) {
      let cands = bank.filter((p) => p.slot === slot);
      if (mode === "past") {
        const pastCands = cands.filter((p) => X_PAST_IDS.has(p.id));
        if (pastCands.length) cands = pastCands;
      } else if (mode === "withd" && (slot === 2 || slot === 3)) {
        const dCands = cands.filter((p) => p.usesD);
        if (dCands.length) cands = dCands;
      }
      const pick = cands[Math.floor(Math.random() * cands.length)];
      if (pick) chosen.push(pick);
    }

    const code = "Đề trộn #" + String(Math.floor(100 + Math.random() * 900));
    const modeLbl = mode === "past" ? "Ưu tiên đề thi thật UET" : mode === "withd" ? `Có tham số ngày sinh d = ${dVal}` : "Ngẫu nhiên cân bằng 5 mảng";
    startXExam({
      id: "xrand-" + Date.now(),
      code,
      title: `${code} — Đề Thi Thử XSTK 90 Phút (${modeLbl})`,
      subtitle: `90 phút · Không máy tính · 5 bài (25 ý a–e) · 10.0 điểm · d = ${dVal}`,
      problems: chosen,
      birthD: dVal,
      isRandom: true
    });
  }

  function isPartAnswered(key, kind) {
    const val = xExamAnswers[key];
    if (kind === "mcq") return typeof val === "number";
    return typeof val === "string" && val.trim().length > 0;
  }

  function updateXExamPalette() {
    if (!xExamCurrent) return;
    const grid = document.getElementById("xexam-palette-grid");
    const stats = document.getElementById("xexam-palette-stats");
    if (!grid) return;

    let totalParts = 0, answeredParts = 0, flaggedParts = 0;
    const btnsHtml = [];

    xExamCurrent.problems.forEach((prob, pIdx) => {
      prob.parts.forEach((pt) => {
        totalParts++;
        const key = `${pIdx}-${pt.letter}`;
        const ans = isPartAnswered(key, pt.kind);
        const flg = !!xExamFlags[key];
        if (ans) answeredParts++;
        if (flg) flaggedParts++;

        let cls = "pal-btn";
        if (xExamGraded) {
          if (pt.kind === "mcq") {
            cls += xExamAnswers[key] === pt.answer ? " graded-ok" : " graded-err";
          } else {
            const earned = getEssayPartEarned(pIdx, pt);
            cls += earned >= pt.pts - 0.001 ? " graded-ok" : earned > 0 ? " answered" : " graded-err";
          }
        } else {
          if (flg) cls += " flagged";
          else if (ans) cls += " answered";
        }
        btnsHtml.push(`<button type="button" class="${cls}" data-jump="xep-${key}">${pIdx + 1}${pt.letter}</button>`);
      });
    });

    grid.innerHTML = btnsHtml.join("");
    grid.querySelectorAll(".pal-btn").forEach((b) => {
      b.addEventListener("click", () => {
        const target = document.getElementById(b.dataset.jump);
        if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
        const pal = document.getElementById("xexam-palette");
        const tog = document.getElementById("btn-toggle-xexam-palette");
        if (pal && pal.classList.contains("mobile-open")) {
          pal.classList.remove("mobile-open");
          if (tog) tog.setAttribute("aria-expanded", "false");
        }
      });
    });

    if (stats) {
      stats.innerHTML = `Đã trả lời: <strong>${answeredParts} / ${totalParts} ý</strong><br/>Đánh dấu xem lại: <strong>${flaggedParts} ý</strong>`;
    }
  }

  function getEssayPartEarned(pIdx, pt) {
    let sum = 0;
    (pt.rubric || []).forEach((r, rIdx) => {
      if (xExamRubricChecks[`${pIdx}-${pt.letter}-${rIdx}`]) sum += r.pts;
    });
    return Math.round(sum * 100) / 100;
  }

  function insertSymbolAtCursor(textarea, sym) {
    const start = textarea.selectionStart || 0;
    const end = textarea.selectionEnd || 0;
    const val = textarea.value;
    textarea.value = val.slice(0, start) + sym + val.slice(end);
    const pos = start + sym.length;
    textarea.focus();
    textarea.setSelectionRange(pos, pos);
    textarea.dispatchEvent(new Event("input", { bubbles: true }));
  }

  function renderXExamQuestions() {
    const wrap = document.getElementById("xexam-questions-container");
    if (!wrap || !xExamCurrent) return;
    const letters = ["A", "B", "C", "D"];

    wrap.innerHTML = xExamCurrent.problems
      .map((prob, pIdx) => {
        const dInfo = prob.usesD ? getDHelperInfo(prob.id, xExamCurrent.birthD) : null;
        const dBannerHtml = dInfo ? `<div class="xexam-d-banner">${dInfo.liveHint}</div>` : "";

        const partsHtml = prob.parts
          .map((pt) => {
            const key = `${pIdx}-${pt.letter}`;
            const kindBadge =
              pt.kind === "essay"
                ? `<span class="pill pill-navy">Tính tay / Lập luận</span>`
                : pt.letter === "e"
                  ? `<span class="pill pill-ok">🐍 Trắc nghiệm Python</span>`
                  : `<span class="pill pill-warn">📖 Trắc nghiệm Diễn giải</span>`;

            let inputHtml = "";
            if (pt.kind === "mcq") {
              const codeHtml = pt.code ? `<pre class="x-py-box"><span class="x-py-tag">Python</span>\n${escapeHtml(pt.code)}</pre>` : "";
              const optsHtml = pt.options
                .map((opt, oIdx) => {
                  const checked = xExamAnswers[key] === oIdx ? "checked" : "";
                  return `
                    <label class="opt-label" data-opt-key="${key}" data-opt-idx="${oIdx}">
                      <input type="radio" name="xmcq-${key}" value="${oIdx}" ${checked} />
                      <span><strong>${letters[oIdx]}.</strong> ${escapeHtml(opt)}</span>
                    </label>
                  `;
                })
                .join("");
              inputHtml = `${codeHtml}<div class="opt-list">${optsHtml}</div>`;
            } else {
              const symBtns = X_MATH_SYMS.map((s) => `<button type="button" class="sym-btn" data-sym="${escapeHtml(s)}" data-target="xta-${key}">${escapeHtml(s)}</button>`).join("");
              const curVal = escapeHtml(xExamAnswers[key] || "");
              inputHtml = `
                <div class="symbol-bar" role="toolbar" aria-label="Chèn ký hiệu xác suất thống kê">${symBtns}</div>
                <textarea id="xta-${key}" class="essay-area xexam-essay-area" data-essay-key="${key}" placeholder="Trình bày lời giải bằng tay (có thể giữ phân số, tổ hợp C(n,k), √, Φ(z), exp, ln)...">${curVal}</textarea>
              `;
            }

            return `
              <div class="xexam-part" id="xep-${key}">
                <div class="xexam-part-head">
                  <div class="xexam-part-badge">
                    <span class="q-num">Ý ${pt.letter})</span>
                    ${kindBadge}
                    <span class="pill pill-red">${pt.pts.toFixed(1)} điểm</span>
                  </div>
                  <button type="button" class="btn btn-secondary btn-sm xexam-flag-btn" data-flag-key="${key}">
                    ${xExamFlags[key] ? "🚩 Đã đánh dấu" : "🏳️ Đánh dấu"}
                  </button>
                </div>
                <p class="q-prompt">${escapeHtml(pt.prompt)}</p>
                ${inputHtml}
                <div id="xgrade-${key}"></div>
              </div>
            `;
          })
          .join("");

        return `
          <div class="xexam-problem-card">
            <div class="xexam-prob-head">
              <span class="pill pill-navy">Bài ${pIdx + 1} / ${xExamCurrent.problems.length} · 2.0 điểm</span>
              <span class="mc-unit-tag">${escapeHtml(prob.weekTag)}</span>
            </div>
            <h3 class="xexam-prob-title">${escapeHtml(prob.title)}</h3>
            <div class="xexam-stem">
              ${prob.stemHtml}
              ${dBannerHtml}
            </div>
            ${partsHtml}
          </div>
        `;
      })
      .join("");

    // Wire inputs
    wrap.querySelectorAll('input[type="radio"]').forEach((inp) => {
      inp.addEventListener("change", () => {
        if (xExamGraded) return;
        const key = inp.name.replace(/^xmcq-/, "");
        xExamAnswers[key] = Number(inp.value);
        updateXExamPalette();
      });
    });

    wrap.querySelectorAll("textarea[data-essay-key]").forEach((ta) => {
      ta.addEventListener("input", () => {
        if (xExamGraded) return;
        xExamAnswers[ta.dataset.essayKey] = ta.value;
        updateXExamPalette();
      });
    });

    wrap.querySelectorAll(".sym-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (xExamGraded) return;
        const ta = document.getElementById(btn.dataset.target);
        if (ta) insertSymbolAtCursor(ta, btn.dataset.sym);
      });
    });

    wrap.querySelectorAll(".xexam-flag-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const key = btn.dataset.flagKey;
        xExamFlags[key] = !xExamFlags[key];
        btn.textContent = xExamFlags[key] ? "🚩 Đã đánh dấu" : "🏳️ Đánh dấu";
        updateXExamPalette();
      });
    });
  }

  function renderXExamScoreBanner() {
    const banner = document.getElementById("xexam-result-banner");
    if (!banner || !xExamCurrent) return;

    let mcqEarned = 0, mcqMax = 0, mcqRight = 0, mcqTotal = 0;
    let essayEarned = 0, essayMax = 0;

    xExamCurrent.problems.forEach((prob, pIdx) => {
      prob.parts.forEach((pt) => {
        const key = `${pIdx}-${pt.letter}`;
        if (pt.kind === "mcq") {
          mcqMax += pt.pts;
          mcqTotal++;
          if (xExamAnswers[key] === pt.answer) {
            mcqEarned += pt.pts;
            mcqRight++;
          }
        } else {
          essayMax += pt.pts;
          essayEarned += getEssayPartEarned(pIdx, pt);
        }
      });
    });

    const totalScore = Math.round((mcqEarned + essayEarned) * 100) / 100;
    const elapsedSec = X_EXAM_DURATION - xExamSeconds;
    let verdict = "Cần ôn thêm các dạng còn sai và làm lại đề này nhé!";
    if (totalScore >= 8.5) verdict = "Xuất sắc! Phong độ dư sức đạt A/A+ kỳ thi MAT1052 không máy tính!";
    else if (totalScore >= 7.0) verdict = "Rất ổn! Chỉnh lại vài bẫy diễn giải hoặc bước tính tay là chạm 8.5+ ngay.";
    else if (totalScore >= 5.0) verdict = "Đã qua mốc an toàn, hãy xem kỹ barem phần tự luận bị hụt để đẩy điểm lên cao hơn.";

    // Save best score / history
    if (!xExamCurrent.isRandom) {
      const prev = xState.examBestScores[xExamCurrent.id];
      if (typeof prev !== "number" || totalScore > prev) {
        xState.examBestScores[xExamCurrent.id] = totalScore;
        saveXState();
      }
    } else {
      const idx = (xState.examRandomHistory || []).findIndex((h) => h.id === xExamCurrent.id);
      const entry = { id: xExamCurrent.id, code: xExamCurrent.code, d: xExamCurrent.birthD, score: totalScore };
      if (idx >= 0) xState.examRandomHistory[idx] = entry;
      else xState.examRandomHistory.unshift(entry);
      xState.examRandomHistory = xState.examRandomHistory.slice(0, 8);
      saveXState();
    }

    banner.style.display = "block";
    banner.innerHTML = `
      <div class="score-summary-card">
        <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:0.5rem;">
          <h3 style="margin:0;color:var(--uet-navy);">📊 Kết Quả Bài Thi — ${escapeHtml(xExamCurrent.code)}</h3>
          <span class="pill ${totalScore >= 8 ? "pill-ok" : totalScore >= 5 ? "pill-warn" : "pill-red"}">${totalScore.toFixed(2)} / 10.0 điểm</span>
        </div>
        <p style="margin:0.4rem 0 0;color:var(--text-secondary);font-size:0.92rem;">${verdict} <em>(Tích/bỏ tích các ô barem tự luận bên dưới để cập nhật điểm chính xác theo cách giải tương đương của bạn!)</em></p>
        <div class="score-grid">
          <div class="score-tile">
            <div class="score-val" id="xexam-total-num" style="color:${totalScore >= 8 ? "var(--ok-text)" : totalScore >= 5 ? "var(--warn-text)" : "var(--uet-red)"};">${totalScore.toFixed(2)}</div>
            <div class="score-label">Tổng điểm (trên 10.0)</div>
          </div>
          <div class="score-tile">
            <div class="score-val">${mcqEarned.toFixed(2)} / ${mcqMax.toFixed(1)}</div>
            <div class="score-label">Trắc nghiệm ý d, e (${mcqRight}/${mcqTotal} câu đúng)</div>
          </div>
          <div class="score-tile">
            <div class="score-val">${essayEarned.toFixed(2)} / ${essayMax.toFixed(1)}</div>
            <div class="score-label">Tự luận tính tay (ý a–c)</div>
          </div>
          <div class="score-tile">
            <div class="score-val">${formatMMSS(elapsedSec)}</div>
            <div class="score-label">Thời gian làm bài / 90:00</div>
          </div>
        </div>
        <div style="display:flex;flex-wrap:wrap;gap:0.5rem;">
          <button type="button" class="btn btn-primary btn-sm" id="btn-xexam-retry">↺ Làm lại đề này</button>
          <button type="button" class="btn btn-secondary btn-sm" id="btn-xexam-back-lobby">← Về sảnh chọn đề khác</button>
        </div>
      </div>
    `;

    document.getElementById("btn-xexam-retry").addEventListener("click", () => {
      startXExam(Object.assign({}, xExamCurrent));
    });
    document.getElementById("btn-xexam-back-lobby").addEventListener("click", exitXExamToLobby);
  }

  function gradeXExam(autoTimeout) {
    if (!xExamCurrent || xExamGraded) return;
    if (!autoTimeout) {
      let unanswered = 0;
      xExamCurrent.problems.forEach((prob, pIdx) => {
        prob.parts.forEach((pt) => {
          if (!isPartAnswered(`${pIdx}-${pt.letter}`, pt.kind)) unanswered++;
        });
      });
      if (unanswered > 0 && !confirm(`Bạn còn ${unanswered} ý chưa điền. Vẫn nộp bài và chấm điểm ngay?`)) {
        return;
      }
    }

    xExamGraded = true;
    stopXExamTimer();
    const btnSub = document.getElementById("btn-xexam-submit");
    const btnPause = document.getElementById("btn-xexam-pause");
    if (btnSub) btnSub.disabled = true;
    if (btnPause) btnPause.disabled = true;

    const letters = ["A", "B", "C", "D"];
    const wrap = document.getElementById("xexam-questions-container");
    wrap.querySelectorAll('input[type="radio"], textarea').forEach((el) => { el.disabled = true; });

    xExamCurrent.problems.forEach((prob, pIdx) => {
      const dInfo = prob.usesD ? getDHelperInfo(prob.id, xExamCurrent.birthD) : null;
      prob.parts.forEach((pt, ptIdx) => {
        const key = `${pIdx}-${pt.letter}`;
        const slot = document.getElementById(`xgrade-${key}`);
        if (!slot) return;

        if (pt.kind === "mcq") {
          const chosen = xExamAnswers[key];
          const ok = chosen === pt.answer;
          wrap.querySelectorAll(`label[data-opt-key="${key}"]`).forEach((lbl) => {
            const idx = Number(lbl.dataset.optIdx);
            if (idx === pt.answer) lbl.classList.add("is-correct");
            else if (idx === chosen && !ok) lbl.classList.add("is-wrong");
          });
          slot.innerHTML = `
            <div class="explain-box" style="border-left-color:${ok ? "#059669" : "var(--uet-red)"};">
              <strong>${ok ? `✓ Chính xác (+${pt.pts.toFixed(1)}đ)!` : `✗ Chưa đúng (0đ) — Đáp án đúng là ${letters[pt.answer]}.`}</strong>
              <p style="margin:0.35rem 0 0;">${escapeHtml(pt.explain)}</p>
            </div>
          `;
        } else {
          const studentText = xExamAnswers[key] || "";
          let matchedCnt = 0;
          (pt.rubric || []).forEach((r, rIdx) => {
            const hit = checkRubricMatch(studentText, r.matchAny);
            xExamRubricChecks[`${key}-${rIdx}`] = hit;
            if (hit) matchedCnt++;
          });
          const earned = getEssayPartEarned(pIdx, pt);
          const rubricHtml = (pt.rubric || [])
            .map((r, rIdx) => {
              const rKey = `${key}-${rIdx}`;
              const checked = xExamRubricChecks[rKey] ? "checked" : "";
              return `
                <label class="rubric-item">
                  <input type="checkbox" class="xrubric-cb" data-rkey="${rKey}" data-part-key="${key}" ${checked} />
                  <span><strong>[+${r.pts.toFixed(2)}đ]</strong> ${escapeHtml(r.text)}</span>
                </label>
              `;
            })
            .join("");

          const extraDNote = dInfo && ptIdx === 0 ? `<div class="xexam-d-banner" style="margin-top:0.5rem;">${dInfo.checkNote}</div>` : "";
          slot.innerHTML = `
            <div class="explain-box">
              <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:0.4rem;">
                <strong>📝 Đáp án tính tay chuẩn (Không máy tính):</strong>
                <span class="pill ${earned >= pt.pts - 0.001 ? "pill-ok" : earned > 0 ? "pill-warn" : "pill-red"}" id="xpart-score-${key}">
                  Đạt ${earned.toFixed(2)} / ${pt.pts.toFixed(1)}đ (tự rà khớp ${matchedCnt}/${pt.rubric.length} ý)
                </span>
              </div>
              <div class="xexam-model-ans">${escapeHtml(pt.modelAnswer)}</div>
              ${extraDNote}
              <div class="rubric-box">
                <div style="font-size:0.84rem;font-weight:700;color:var(--uet-navy);margin-bottom:0.25rem;">
                  ✓ Barem chấm điểm (hệ thống đã tự tick ý khớp — bạn có thể chỉnh lại nếu viết phân số/biểu thức tương đương):
                </div>
                ${rubricHtml}
              </div>
            </div>
          `;
        }
      });
    });

    wrap.querySelectorAll(".xrubric-cb").forEach((cb) => {
      cb.addEventListener("change", () => {
        xExamRubricChecks[cb.dataset.rkey] = cb.checked;
        const [pIdxStr, letter] = cb.dataset.partKey.split("-");
        const pIdx = Number(pIdxStr);
        const pt = xExamCurrent.problems[pIdx].parts.find((x) => x.letter === letter);
        const earned = getEssayPartEarned(pIdx, pt);
        const pill = document.getElementById(`xpart-score-${cb.dataset.partKey}`);
        if (pill) {
          pill.textContent = `Đạt ${earned.toFixed(2)} / ${pt.pts.toFixed(1)}đ`;
          pill.className = "pill " + (earned >= pt.pts - 0.001 ? "pill-ok" : earned > 0 ? "pill-warn" : "pill-red");
        }
        renderXExamScoreBanner();
        updateXExamPalette();
      });
    });

    renderXExamScoreBanner();
    updateXExamPalette();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function startXExam(examObj) {
    xExamCurrent = examObj;
    xExamAnswers = {};
    xExamFlags = {};
    xExamRubricChecks = {};
    xExamGraded = false;
    xExamSeconds = X_EXAM_DURATION;
    xExamPaused = false;

    document.getElementById("xexam-lobby").style.display = "none";
    document.getElementById("xexam-active").style.display = "block";
    document.getElementById("xexam-result-banner").style.display = "none";
    document.getElementById("xexam-appendix-box").style.display = "none";
    document.getElementById("btn-xexam-appendix").setAttribute("aria-expanded", "false");
    document.getElementById("xexam-active-title").textContent = examObj.title;
    document.getElementById("xexam-active-subtitle").textContent = examObj.subtitle;

    const btnSub = document.getElementById("btn-xexam-submit");
    const btnPause = document.getElementById("btn-xexam-pause");
    if (btnSub) btnSub.disabled = false;
    if (btnPause) {
      btnPause.disabled = false;
      btnPause.textContent = "Tạm dừng";
    }

    renderXExamQuestions();
    updateXExamPalette();
    startXExamTimer();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function exitXExamToLobby() {
    if (!xExamGraded && xExamCurrent) {
      const anyAns = Object.keys(xExamAnswers).length > 0;
      if (anyAns && !confirm("Bạn đang làm dở bài thi — chắc chắn quay về sảnh đề?")) return;
    }
    stopXExamTimer();
    xExamCurrent = null;
    document.getElementById("xexam-active").style.display = "none";
    document.getElementById("xexam-lobby").style.display = "block";
    renderXExamLobby();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function initXExamRoom() {
    const appBody = document.getElementById("xexam-appendix-body");
    if (appBody && window.XSTK_APPENDIX_HTML) {
      appBody.innerHTML = window.XSTK_APPENDIX_HTML;
      appBody.querySelectorAll(".xapp-tab").forEach((btn) => {
        btn.addEventListener("click", () => {
          const target = btn.dataset.xapp;
          appBody.querySelectorAll(".xapp-tab").forEach((b) => {
            b.className = "btn btn-sm xapp-tab " + (b.dataset.xapp === target ? "btn-primary" : "btn-secondary");
          });
          appBody.querySelectorAll(".xapp-pane").forEach((pane) => {
            pane.style.display = pane.dataset.xappPane === target ? "block" : "none";
          });
        });
      });
    }

    const btnApp = document.getElementById("btn-xexam-appendix");
    const boxApp = document.getElementById("xexam-appendix-box");
    const btnAppClose = document.getElementById("btn-xexam-appendix-close");
    if (btnApp && boxApp) {
      btnApp.addEventListener("click", () => {
        const show = boxApp.style.display === "none";
        boxApp.style.display = show ? "block" : "none";
        btnApp.setAttribute("aria-expanded", String(show));
      });
    }
    if (btnAppClose && boxApp && btnApp) {
      btnAppClose.addEventListener("click", () => {
        boxApp.style.display = "none";
        btnApp.setAttribute("aria-expanded", "false");
      });
    }

    const btnPal = document.getElementById("btn-toggle-xexam-palette");
    const pal = document.getElementById("xexam-palette");
    if (btnPal && pal) {
      btnPal.addEventListener("click", () => {
        const open = pal.classList.toggle("mobile-open");
        btnPal.setAttribute("aria-expanded", String(open));
      });
    }

    const btnPause = document.getElementById("btn-xexam-pause");
    if (btnPause) {
      btnPause.addEventListener("click", () => {
        if (xExamGraded) return;
        xExamPaused = !xExamPaused;
        btnPause.textContent = xExamPaused ? "Tiếp tục" : "Tạm dừng";
      });
    }

    const btnSub = document.getElementById("btn-xexam-submit");
    if (btnSub) btnSub.addEventListener("click", () => gradeXExam(false));

    const btnExit = document.getElementById("btn-xexam-exit");
    if (btnExit) btnExit.addEventListener("click", exitXExamToLobby);

    const selD = document.getElementById("xrand-d");
    if (selD) {
      selD.addEventListener("change", () => {
        xState.birthD = Number(selD.value) || 0;
        saveXState();
      });
    }

    const btnRand = document.getElementById("btn-start-xrand-exam");
    if (btnRand) btnRand.addEventListener("click", buildRandomXExam);

    renderXExamLobby();
  }

  // ==================== TAB 3: WORKED NON-CALCULATOR SAMPLES ====================
  let xsPart = "all";
  let xsQuery = "";

  function renderXSamples() {
    const wrap = document.getElementById("xs-samples-container");
    if (!wrap) return;
    const q = foldVi(xsQuery.trim());
    const list = (window.XSTK_SAMPLES || []).filter((s) => {
      if (xsPart !== "all" && s.part !== xsPart) return false;
      if (!q) return true;
      return foldVi(s.tag + " " + s.title + " " + s.prompt + " " + s.solutionHtml).includes(q);
    });
    if (!list.length) {
      wrap.innerHTML = `<div class="card"><p style="margin:0;">Không tìm thấy đề mẫu nào khớp từ khóa "<strong>${escapeHtml(xsQuery)}</strong>".</p></div>`;
      return;
    }
    wrap.innerHTML = list
      .map(
        (s) => `
        <div class="past-q-card">
          <div class="x-sample-meta">
            <span class="pill pill-navy">${escapeHtml(s.tag)}</span>
            <span class="pill pill-ok">Tính tay không máy tính</span>
          </div>
          <h4 style="margin:0.2rem 0 0.4rem;color:var(--uet-navy);">${escapeHtml(s.title)}</h4>
          <p style="margin:0;color:var(--text-secondary);font-size:0.93rem;"><strong>Đề bài:</strong> ${escapeHtml(s.prompt)}</p>
          <details>
            <summary>Xem lời giải từng bước bằng tay (a–e)</summary>
            <div style="margin-top:0.55rem;">${s.solutionHtml}</div>
          </details>
        </div>`
      )
      .join("");
  }

  function initXSamples() {
    document.querySelectorAll(".xs-part-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        xsPart = btn.dataset.xspart;
        document.querySelectorAll(".xs-part-btn").forEach((b) => {
          b.className = "btn btn-sm xs-part-btn " + (b.dataset.xspart === xsPart ? "btn-primary" : "btn-secondary");
        });
        renderXSamples();
      });
    });
    const inp = document.getElementById("xs-search");
    if (inp) {
      inp.addEventListener("input", () => {
        xsQuery = inp.value;
        renderXSamples();
      });
    }
    renderXSamples();
  }

  // ==================== TAB 4: 4 INTERACTIVE VISUAL SIMULATORS ====================
  function medianSorted(arr) {
    const n = arr.length;
    if (!n) return 0;
    const mid = Math.floor(n / 2);
    return n % 2 === 1 ? arr[mid] : (arr[mid - 1] + arr[mid]) / 2;
  }

  function runStatsTool() {
    const raw = (document.getElementById("xlab-nums").value || "").trim();
    const out = document.getElementById("xlab-stats-out");
    const nums = raw
      .split(/[\s,;]+/)
      .map((s) => Number(s))
      .filter((v) => !Number.isNaN(v) && Number.isFinite(v));
    if (nums.length < 2) {
      out.innerHTML = `<span style="color:#FCA5A5;">Hãy nhập ít nhất 2 con số hợp lệ (cách nhau bằng dấu phẩy).</span>`;
      return;
    }
    const sorted = nums.slice().sort((a, b) => a - b);
    const n = sorted.length;
    const sum = sorted.reduce((a, b) => a + b, 0);
    const mean = sum / n;
    const med = medianSorted(sorted);
    const half = Math.floor(n / 2);
    const lower = sorted.slice(0, half);
    const upper = sorted.slice(n % 2 === 0 ? half : half + 1);
    const q1 = medianSorted(lower);
    const q3 = medianSorted(upper);
    const iqr = q3 - q1;
    const lowFence = q1 - 1.5 * iqr;
    const highFence = q3 + 1.5 * iqr;
    const outliers = sorted.filter((v) => v < lowFence || v > highFence);
    const ss = sorted.reduce((a, v) => a + (v - mean) * (v - mean), 0);
    const s2 = ss / (n - 1);
    const sd = Math.sqrt(s2);

    out.innerHTML =
      `Dãy đã sắp xếp (n = ${n}): [${sorted.join(", ")}]\n` +
      `• Tổng = ${sum.toFixed(2)}  ⇒  Trung bình (Mean) x̄ = ${mean.toFixed(3)}\n` +
      `• Trung vị (Median) Me = ${med.toFixed(3)}   |   Q1 = ${q1.toFixed(3)}, Q3 = ${q3.toFixed(3)}  ⇒  IQR = ${iqr.toFixed(3)}\n` +
      `• Σ(xᵢ − x̄)² = ${ss.toFixed(3)}  ⇒  Phương sai mẫu s² (chia n−1 = ${n - 1}) = ${s2.toFixed(3)}  ⇒  SD mẫu s = ${sd.toFixed(3)}\n` +
      `• Hàng rào ngoại lai [Q1 − 1.5·IQR ; Q3 + 1.5·IQR] = [${lowFence.toFixed(2)} ; ${highFence.toFixed(2)}]\n` +
      `• Ngoại lai phát hiện: ${outliers.length ? "⚠️ " + outliers.join(", ") : "Không có ngoại lai ✓"}\n` +
      `• Gợi ý chọn cặp đặc trưng: ${outliers.length ? "Có ngoại lai → ưu tiên Median & IQR (bền vững)!" : "Khá gọn → dùng Mean & SD hoặc Median & IQR đều ổn."}`;
  }

  function runBayesTool() {
    const pb = Math.min(0.999, Math.max(0.0001, Number(document.getElementById("xlab-pb").value) || 0.01));
    const sens = Math.min(1, Math.max(0, Number(document.getElementById("xlab-sens").value) || 0.95));
    const fpr = Math.min(1, Math.max(0, Number(document.getElementById("xlab-fpr").value) || 0.05));
    const N = 10000;
    const nB = N * pb;
    const nNotB = N * (1 - pb);
    const tp = nB * sens;
    const fn = nB * (1 - sens);
    const fp = nNotB * fpr;
    const tn = nNotB * (1 - fpr);
    const totPos = tp + fp;
    const post = totPos > 0 ? tp / totPos : 0;
    const postFalse = totPos > 0 ? fp / totPos : 0;

    document.getElementById("xlab-bayes-out").innerHTML = `
      <div class="ex-row">
        <div class="ex-card">
          <div class="ex-card-title">Bảng quy đổi trên 10.000 người thật</div>
          <table class="ex-tbl">
            <thead><tr><th>Tình trạng</th><th>Test (+)</th><th>Test (−)</th><th>Tổng</th></tr></thead>
            <tbody>
              <tr><td>Có tình trạng B (${(pb * 100).toFixed(2)}%)</td><td class="cell-hi"><strong>${tp.toFixed(1)}</strong></td><td>${fn.toFixed(1)}</td><td>${nB.toFixed(1)}</td></tr>
              <tr><td>Không có B (${((1 - pb) * 100).toFixed(2)}%)</td><td class="cell-dup"><strong>${fp.toFixed(1)}</strong></td><td>${tn.toFixed(1)}</td><td>${nNotB.toFixed(1)}</td></tr>
              <tr class="row-ok"><td><strong>Tổng</strong></td><td><strong>${totPos.toFixed(1)}</strong></td><td>${(fn + tn).toFixed(1)}</td><td>10.000</td></tr>
            </tbody>
          </table>
        </div>
        <div class="ex-card ex-ok">
          <div class="ex-card-title">Kết quả Xác suất Toàn phần &amp; Bayes</div>
          <p style="margin:0.2rem 0;font-size:0.88rem;">
            • <strong>Toàn phần P(+)</strong> = ${pb}×${sens} + ${(1 - pb).toFixed(4)}×${fpr} = <strong>${(totPos / N).toFixed(5)}</strong> (${(totPos / 100).toFixed(2)}%).<br/>
            • <strong>Bayes P(B | +)</strong> = ${tp.toFixed(1)} / ${totPos.toFixed(1)} = <strong>${(post * 100).toFixed(2)}%</strong>.<br/>
            • <strong>Báo động giả trong ca dương P(Bᶜ | +)</strong> = <strong>${(postFalse * 100).toFixed(2)}%</strong>.
          </p>
          <pre class="x-py-box" style="margin:0.35rem 0 0;">a = ${pb} * ${sens}; b = ${(1 - pb).toFixed(4)} * ${fpr}
P_B_given_pos = a / (a + b)   # = ${post.toFixed(4)}</pre>
        </div>
      </div>
    `;
  }

  // Math helpers for Tool 3
  function logFact(n) {
    let s = 0;
    for (let i = 2; i <= n; i++) s += Math.log(i);
    return s;
  }
  function logComb(n, k) {
    if (k < 0 || k > n) return -Infinity;
    return logFact(n) - logFact(k) - logFact(n - k);
  }
  function erfApprox(x) {
    const sign = x < 0 ? -1 : 1;
    const ax = Math.abs(x);
    const t = 1 / (1 + 0.3275911 * ax);
    const y = 1 - (((((1.061405429 * t - 1.453152027) * t) + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t * Math.exp(-ax * ax);
    return sign * y;
  }
  function normCdf(z) {
    return 0.5 * (1 + erfApprox(z / Math.SQRT2));
  }

  function updateDistLabels() {
    const d = document.getElementById("xlab-dist").value;
    const p1Lbl = document.getElementById("xlab-p1-lbl");
    const p2Lbl = document.getElementById("xlab-p2-lbl");
    const p3Wrap = document.getElementById("xlab-p3-wrap");
    const p1 = document.getElementById("xlab-p1");
    const p2 = document.getElementById("xlab-p2");
    const p3 = document.getElementById("xlab-p3");
    const kEl = document.getElementById("xlab-k");
    if (d === "binom") {
      p1Lbl.textContent = "n (số phép thử)"; p1.value = 10;
      p2Lbl.textContent = "p (xác suất thành công)"; p2.value = 0.3;
      p2.parentElement.style.display = "";
      p3Wrap.style.display = "none";
      kEl.value = 3;
    } else if (d === "poisson") {
      p1Lbl.textContent = "λ (trung bình sự kiện)"; p1.value = 3;
      p2.parentElement.style.display = "none";
      p3Wrap.style.display = "none";
      kEl.value = 2;
    } else if (d === "hypergeom") {
      p1Lbl.textContent = "N (cỡ lô tổng)"; p1.value = 20;
      p2Lbl.textContent = "K (số phần tử đặc biệt)"; p2.value = 6;
      p2.parentElement.style.display = "";
      p3Wrap.style.display = "";
      p3.value = 5;
      kEl.value = 2;
    } else {
      p1Lbl.textContent = "μ (trung bình)"; p1.value = 10;
      p2Lbl.textContent = "σ (độ lệch chuẩn > 0)"; p2.value = 2;
      p2.parentElement.style.display = "";
      p3Wrap.style.display = "none";
      kEl.value = 12;
    }
  }

  function runDistTool() {
    const d = document.getElementById("xlab-dist").value;
    const p1 = Number(document.getElementById("xlab-p1").value);
    const p2 = Number(document.getElementById("xlab-p2").value);
    const p3 = Number(document.getElementById("xlab-p3").value);
    const k = Number(document.getElementById("xlab-k").value);
    const out = document.getElementById("xlab-dist-out");

    if (d === "norm") {
      const mu = p1, sig = Math.max(0.0001, p2);
      const z = (k - mu) / sig;
      const cdf = normCdf(z);
      const sf = 1 - cdf;
      const pdf = Math.exp(-0.5 * z * z) / (sig * Math.sqrt(2 * Math.PI));
      const xs = [];
      for (let i = -3; i <= 3; i += 0.5) xs.push(mu + i * sig);
      const maxPdf = 1 / (sig * Math.sqrt(2 * Math.PI));
      const bars = xs
        .map((x) => {
          const h = Math.round((Math.exp(-0.5 * Math.pow((x - mu) / sig, 2)) / (sig * Math.sqrt(2 * Math.PI)) / maxPdf) * 100);
          const cls = x <= k ? "x-bar-col is-le" : "x-bar-col";
          return `<div class="${cls}"><span class="x-bar-val"></span><div class="x-bar-fill" style="height:${h}%"></div><span class="x-bar-lbl">${x.toFixed(1)}</span></div>`;
        })
        .join("");
      out.innerHTML = `
        <div class="x-dist-bars">${bars}</div>
        <p style="margin:0.55rem 0 0.35rem;font-size:0.9rem;">
          <strong>Chuẩn hóa Z = (${k} − ${mu}) / ${sig} = ${z.toFixed(3)}</strong> ·
          <strong>P(X ≤ ${k}) = Φ(${z.toFixed(2)}) = ${cdf.toFixed(4)}</strong> ·
          <strong>P(X &gt; ${k}) = ${sf.toFixed(4)}</strong> ·
          Mật độ f(${k}) = ${pdf.toFixed(4)} (nhớ: P(X = ${k}) = 0!).
        </p>
        <pre class="x-py-box"><span class="x-py-tag">Python · SciPy norm</span>
norm.cdf(${k}, loc=${mu}, scale=${sig})  # = ${cdf.toFixed(4)}  (P(X <= ${k}))
norm.sf(${k}, loc=${mu}, scale=${sig})   # = ${sf.toFixed(4)}  (P(X > ${k}))</pre>
      `;
      return;
    }

    let probs = [], mean = 0, variance = 0, pyCode = "";
    const ki = Math.round(k);
    if (d === "binom") {
      const n = Math.max(1, Math.min(40, Math.round(p1)));
      const p = Math.min(1, Math.max(0, p2));
      for (let i = 0; i <= n; i++) {
        const pr = (p === 0 ? (i === 0 ? 1 : 0) : p === 1 ? (i === n ? 1 : 0) : Math.exp(logComb(n, i) + i * Math.log(p) + (n - i) * Math.log(1 - p)));
        probs.push({ x: i, p: pr });
      }
      mean = n * p; variance = n * p * (1 - p);
      pyCode = `binom.pmf(${ki}, ${n}, ${p})   # P(X = ${ki})\nbinom.cdf(${ki}, ${n}, ${p})   # P(X <= ${ki})\nbinom.sf(${ki}, ${n}, ${p})    # P(X > ${ki}) = P(X >= ${ki + 1})`;
    } else if (d === "poisson") {
      const lam = Math.max(0.1, Math.min(20, p1));
      const maxX = Math.min(30, Math.ceil(lam + 4 * Math.sqrt(lam) + 3));
      for (let i = 0; i <= maxX; i++) probs.push({ x: i, p: Math.exp(-lam + i * Math.log(lam) - logFact(i)) });
      mean = lam; variance = lam;
      pyCode = `poisson.pmf(${ki}, ${lam})  # P(X = ${ki})\npoisson.cdf(${ki}, ${lam})  # P(X <= ${ki})\npoisson.sf(${ki}, ${lam})   # P(X > ${ki}) = P(X >= ${ki + 1})`;
    } else {
      const N = Math.max(2, Math.min(100, Math.round(p1)));
      const K = Math.max(0, Math.min(N, Math.round(p2)));
      const n = Math.max(1, Math.min(N, Math.round(p3)));
      const lo = Math.max(0, n - (N - K)), hi = Math.min(n, K);
      for (let i = lo; i <= hi; i++) probs.push({ x: i, p: Math.exp(logComb(K, i) + logComb(N - K, n - i) - logComb(N, n)) });
      mean = (n * K) / N;
      variance = mean * ((N - K) / N) * ((N - n) / Math.max(1, N - 1));
      pyCode = `hypergeom.pmf(${ki}, M=${N}, n=${K}, N=${n})  # P(X = ${ki})\nhypergeom.cdf(${ki}, M=${N}, n=${K}, N=${n})  # P(X <= ${ki})\nhypergeom.sf(${ki}, M=${N}, n=${K}, N=${n})   # P(X > ${ki})`;
    }

    const maxP = Math.max(...probs.map((r) => r.p), 0.001);
    const pmf = (probs.find((r) => r.x === ki) || { p: 0 }).p;
    const cdf = probs.filter((r) => r.x <= ki).reduce((s, r) => s + r.p, 0);
    const sf = Math.max(0, 1 - cdf);
    const ge = Math.min(1, pmf + sf);

    const bars = probs
      .slice(0, 22)
      .map((r) => {
        const h = Math.round((r.p / maxP) * 100);
        const cls = "x-bar-col" + (r.x === ki ? " is-eq" : r.x < ki ? " is-le" : "");
        return `<div class="${cls}"><span class="x-bar-val">${r.p >= 0.005 ? r.p.toFixed(2) : ""}</span><div class="x-bar-fill" style="height:${h}%"></div><span class="x-bar-lbl">${r.x}</span></div>`;
      })
      .join("");

    out.innerHTML = `
      <div class="x-dist-bars">${bars}</div>
      <p style="margin:0.5rem 0 0.35rem;font-size:0.88rem;">
        <span class="pill pill-navy">E[X] = ${mean.toFixed(3)}</span>
        <span class="pill pill-warn">Var(X) = ${variance.toFixed(3)} · SD = ${Math.sqrt(variance).toFixed(3)}</span><br/>
        <span style="display:inline-block;margin-top:0.35rem;">
          🔴 <strong>P(X = ${ki}) = ${pmf.toFixed(4)}</strong> ·
          🟢 <strong>P(X ≤ ${ki}) = ${cdf.toFixed(4)}</strong> ·
          <strong>P(X &gt; ${ki}) = ${sf.toFixed(4)}</strong> ·
          <strong>P(X ≥ ${ki}) = ${ge.toFixed(4)}</strong>
        </span>
      </p>
      <pre class="x-py-box"><span class="x-py-tag">Python · SciPy tương ứng</span>\n${pyCode}</pre>
    `;
  }

  // Tool 4: Logistic Threshold & Confusion Matrix (Sample 15.3)
  const CM_DATA = [
    { id: 1, p: 0.12, y: 0 },
    { id: 2, p: 0.33, y: 0 },
    { id: 3, p: 0.45, y: 1 },
    { id: 4, p: 0.52, y: 0 },
    { id: 5, p: 0.60, y: 1 },
    { id: 6, p: 0.71, y: 1 },
    { id: 7, p: 0.28, y: 1 },
    { id: 8, p: 0.88, y: 1 }
  ];

  function runCmTool() {
    const t = Number(document.getElementById("xlab-thresh").value);
    document.getElementById("xlab-thresh-val").textContent = t.toFixed(2);
    let tp = 0, fp = 0, tn = 0, fn = 0;
    const rowsHtml = CM_DATA.map((d) => {
      const pred = d.p >= t ? 1 : 0;
      let tag = "", cls = "";
      if (pred === 1 && d.y === 1) { tp++; tag = "TP ✓"; cls = "row-ok"; }
      else if (pred === 1 && d.y === 0) { fp++; tag = "FP (−2đ)"; cls = "row-warn"; }
      else if (pred === 0 && d.y === 1) { fn++; tag = "FN (−10đ)"; cls = "row-err"; }
      else { tn++; tag = "TN ✓"; }
      return `<tr class="${cls}"><td>#${d.id}</td><td>${d.p.toFixed(2)}</td><td>${d.y}</td><td><strong>${pred}</strong></td><td>${tag}</td></tr>`;
    }).join("");

    const acc = (tp + tn) / CM_DATA.length;
    const prec = tp + fp > 0 ? tp / (tp + fp) : 0;
    const rec = tp + fn > 0 ? tp / (tp + fn) : 0;
    const cost = 2 * fp + 10 * fn;

    document.getElementById("xlab-cm-out").innerHTML = `
      <div class="ex-row">
        <div class="ex-card">
          <div class="ex-card-title">8 giao dịch tại ngưỡng t = ${t.toFixed(2)}</div>
          <table class="ex-tbl">
            <thead><tr><th>GD</th><th>Xác suất p</th><th>Thật y</th><th>Dự đoán ŷ</th><th>Loại</th></tr></thead>
            <tbody>${rowsHtml}</tbody>
          </table>
        </div>
        <div class="ex-card ex-ok">
          <div class="ex-card-title">Ma trận nhầm lẫn &amp; Tổn thất</div>
          <table class="ex-tbl">
            <thead><tr><th>Thật \ Dự đoán</th><th>ŷ = 0</th><th>ŷ = 1</th></tr></thead>
            <tbody>
              <tr><td><strong>y = 0</strong></td><td>TN = ${tn}</td><td class="cell-dup">FP = ${fp}</td></tr>
              <tr><td><strong>y = 1</strong></td><td class="row-err">FN = ${fn}</td><td class="cell-hi">TP = ${tp}</td></tr>
            </tbody>
          </table>
          <p style="margin:0.5rem 0 0;font-size:0.88rem;">
            • Số ca báo lớp 1 (TP+FP): <strong>${tp + fp}</strong><br/>
            • Accuracy = <strong>${(acc * 100).toFixed(1)}%</strong> · Precision = <strong>${(prec * 100).toFixed(1)}%</strong> · Recall = <strong>${(rec * 100).toFixed(1)}%</strong><br/>
            • <strong>Tổng tổn thất (2·FP + 10·FN) = ${cost} đơn vị</strong> ${cost === 12 ? '<span class="pill pill-ok">Tối ưu nhất!</span>' : ""}
          </p>
        </div>
      </div>
    `;
  }

  function initXLab() {
    document.getElementById("xlab-btn-stats").addEventListener("click", runStatsTool);
    document.getElementById("xlab-btn-outlier").addEventListener("click", () => {
      const inp = document.getElementById("xlab-nums");
      inp.value = (inp.value.trim() ? inp.value.trim() + ", 100" : "100");
      runStatsTool();
    });
    document.getElementById("xlab-btn-reset-stats").addEventListener("click", () => {
      document.getElementById("xlab-nums").value = "4, 5, 6, 7, 8, 8, 9";
      runStatsTool();
    });
    runStatsTool();

    document.getElementById("xlab-btn-bayes").addEventListener("click", runBayesTool);
    document.querySelectorAll(".xlab-bayes-preset").forEach((b) => {
      b.addEventListener("click", () => {
        document.getElementById("xlab-pb").value = b.dataset.pb;
        document.getElementById("xlab-sens").value = b.dataset.sens;
        document.getElementById("xlab-fpr").value = b.dataset.fpr;
        runBayesTool();
      });
    });
    runBayesTool();

    document.getElementById("xlab-dist").addEventListener("change", () => { updateDistLabels(); runDistTool(); });
    document.getElementById("xlab-btn-dist").addEventListener("click", runDistTool);
    updateDistLabels();
    runDistTool();

    const slider = document.getElementById("xlab-thresh");
    slider.addEventListener("input", runCmTool);
    document.querySelectorAll(".xlab-th-btn").forEach((b) => {
      b.addEventListener("click", () => {
        slider.value = b.dataset.t;
        runCmTool();
      });
    });
    runCmTool();
  }

  // ==================== TAB 5: XSTK CHEATSHEET ====================
  let xcsMode = "formulas";
  let xcsQuery = "";

  function renderXCheatsheet() {
    const wrap = document.getElementById("xcs-content");
    const data = window.XSTK_CHEATSHEET;
    if (!wrap || !data) return;
    const q = foldVi(xcsQuery.trim());

    if (xcsMode === "formulas") {
      const items = data.formulas.filter((s) => !q || foldVi(s.tag + " " + s.title + " " + s.html).includes(q));
      if (!items.length) {
        wrap.innerHTML = `<div class="card"><p style="margin:0;">Không tìm thấy công thức khớp "<strong>${escapeHtml(xcsQuery)}</strong>".</p></div>`;
        return;
      }
      wrap.innerHTML = items
        .map((s) => `<div class="card"><span class="pill pill-navy">${escapeHtml(s.tag)}</span><h3 style="margin-top:0.45rem;">${escapeHtml(s.title)}</h3>${s.html}</div>`)
        .join("");
      return;
    }

    if (xcsMode === "python") {
      const items = data.python.filter((t) => !q || foldVi(t.num + " " + t.ops + " " + t.keyword + " " + t.template + " " + t.trap).includes(q));
      if (!items.length) {
        wrap.innerHTML = `<div class="card"><p style="margin:0;">Không tìm thấy mẫu Python khớp "<strong>${escapeHtml(xcsQuery)}</strong>".</p></div>`;
        return;
      }
      wrap.innerHTML = items
        .map(
          (t) => `
          <div class="tip-card sql-tip">
            <div class="tip-head">
              <span class="pill pill-ok">${escapeHtml(t.num)}</span>
              <span class="pill pill-warn">${escapeHtml(t.ops)}</span>
              <strong style="color:var(--uet-navy);">${escapeHtml(t.keyword)}</strong>
            </div>
            <pre class="x-py-box" style="margin:0.45rem 0;">${escapeHtml(t.template)}</pre>
            <div class="tip-trap"><strong>⚠️ Bẫy hay nhầm:</strong> ${escapeHtml(t.trap)}</div>
          </div>`
        )
        .join("");
      return;
    }

    const items = data.traps.filter((t) => !q || foldVi(t.num + " " + t.title + " " + t.body).includes(q));
    if (!items.length) {
      wrap.innerHTML = `<div class="card"><p style="margin:0;">Không tìm thấy bẫy nào khớp "<strong>${escapeHtml(xcsQuery)}</strong>".</p></div>`;
      return;
    }
    wrap.innerHTML = items
      .map(
        (t) => `
        <div class="callout callout-trap" style="margin:0 0 0.75rem;">
          <div class="callout-title"><span class="pill pill-red" style="margin-right:0.35rem;">${escapeHtml(t.num)}</span> ${escapeHtml(t.title)}</div>
          <p style="margin:0.25rem 0 0;">${escapeHtml(t.body)}</p>
        </div>`
      )
      .join("");
  }

  function initXCheatsheet() {
    document.querySelectorAll(".xcs-tab").forEach((btn) => {
      btn.addEventListener("click", () => {
        xcsMode = btn.dataset.xcs;
        document.querySelectorAll(".xcs-tab").forEach((b) => {
          b.className = "btn btn-sm xcs-tab " + (b.dataset.xcs === xcsMode ? "btn-primary" : "btn-secondary");
        });
        renderXCheatsheet();
      });
    });
    const inp = document.getElementById("xcs-search");
    if (inp) {
      inp.addEventListener("input", () => {
        xcsQuery = inp.value;
        renderXCheatsheet();
      });
    }
    renderXCheatsheet();
  }

  // ==================== BOOTSTRAP PUBLIC API ====================
  function ensureInit() {
    if (initialized) return;
    initialized = true;

    document.querySelectorAll("#nav-tabs-xstk .xnav-tab").forEach((tab) => {
      tab.addEventListener("click", () => switchXView(tab.dataset.xview));
    });

    const btnTog = document.getElementById("btn-toggle-xlesson-nav");
    const sb = document.getElementById("x-lecture-sidebar");
    if (btnTog && sb) {
      btnTog.addEventListener("click", () => {
        const open = sb.classList.toggle("drawer-open");
        btnTog.setAttribute("aria-expanded", String(open));
      });
    }

    renderXLesson(xState.lastLessonId);
    initXQuizRoom();
    initXExamRoom();
    initXSamples();
    initXLab();
    initXCheatsheet();
  }

  function resetAll() {
    stopXExamTimer();
    xExamCurrent = null;
    xState = {
      completedLessons: [],
      lastLessonId: (window.XSTK_LECTURES && window.XSTK_LECTURES[0] && window.XSTK_LECTURES[0].id) || "x-w1",
      quizStats: {},
      quizStreak: 0,
      examBestScores: {},
      examRandomHistory: [],
      birthD: 5
    };
    saveXState();
    if (initialized) {
      const act = document.getElementById("xexam-active");
      const lob = document.getElementById("xexam-lobby");
      if (act) act.style.display = "none";
      if (lob) lob.style.display = "block";
      renderXLesson(xState.lastLessonId);
      updateXQuizStatsBar();
      updateXQuizPoolHint();
      startXQuizSession(null, true);
      renderXExamLobby();
    }
  }

  window.XSTK_APP = { ensureInit, resetAll, switchXView };
})();
