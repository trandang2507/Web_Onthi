/* ============================================================================
   dsa.js — Điều khiển Học phần Cấu Trúc Dữ Liệu & Giải Thuật UET (INT2210 / CS1081)
   - Tab 1: 12 Bài giảng chi tiết (1 đơn vị = 1 ví dụ trực quan) + 58 mini-checks
   - Tab 2: 120 Câu Trắc nghiệm (62 câu COS226/UET + 58 câu bài giảng)
   - Tab 3: Phòng Thi Thử 75p (UET.CS) / 90p (INT) — 6 đề cố định + Trộn 46.656 đề
            TỰ CHẤM CHUẨN XÁC bằng DSA_GRADER (Heap, BST, Hash, Topo, MST, Dijkstra, Code, Design)
   - Tab 4: 4 Công cụ mô phỏng trực quan (Sort, Heap/BST, Hash Table, Graph BFS/DFS/MST/Dijkstra)
   - Tab 5: Sổ tay Độ phức tạp, Mẫu 4 bước Ứng dụng & 15 Bẫy COS226/UET
   ============================================================================ */

(function () {
  "use strict";

  const DSA_STORAGE_KEY = "uet_dsa_study_v1";
  let initialized = false;

  function loadDState() {
    try {
      const raw = localStorage.getItem(DSA_STORAGE_KEY);
      if (raw) {
        const p = JSON.parse(raw);
        p.completedLessons = p.completedLessons || [];
        p.quizStats = p.quizStats || {};
        p.quizStreak = p.quizStreak || 0;
        p.examBestScores = p.examBestScores || {};
        p.examRandomHistory = p.examRandomHistory || [];
        if (p.examMinutes !== 75 && p.examMinutes !== 90) p.examMinutes = 90;
        return p;
      }
    } catch (_) {}
    return {
      completedLessons: [],
      lastLessonId: (window.DSA_LECTURES && window.DSA_LECTURES[0] && window.DSA_LECTURES[0].id) || "d-b1",
      quizStats: {},
      quizStreak: 0,
      examBestScores: {},
      examRandomHistory: [],
      examMinutes: 90
    };
  }

  let dState = loadDState();

  function saveDState() {
    try {
      localStorage.setItem(DSA_STORAGE_KEY, JSON.stringify(dState));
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

  function formatMMSS(sec) {
    const s = Math.max(0, sec);
    return `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;
  }

  // -------------------- Navigation inside DSA --------------------
  function switchDView(viewId) {
    const mobileCur = document.getElementById("mobile-cur-view");
    document.querySelectorAll("#nav-tabs-dsa .dnav-tab").forEach((t) => {
      const active = t.dataset.dview === viewId;
      t.setAttribute("aria-selected", String(active));
      if (active && mobileCur) {
        mobileCur.textContent = "CTDL · " + t.textContent.trim();
      }
    });
    document.querySelectorAll("#subject-dsa .dview-panel").forEach((p) => {
      p.classList.toggle("active", p.id === viewId.replace(/^d-/, "dview-"));
    });
    if (window.UET_STUDY_SHELL && window.UET_STUDY_SHELL.closeMobileNav) {
      window.UET_STUDY_SHELL.closeMobileNav();
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // ==================== TAB 1: 12 DETAILED DSA LECTURES ====================
  function renderDLessonSidebar() {
    const nav = document.getElementById("d-lesson-nav");
    const lectures = window.DSA_LECTURES || [];
    if (!nav || !lectures.length) return;

    const doneCount = dState.completedLessons.length;
    const pct = Math.round((doneCount / lectures.length) * 100);
    const progText = document.getElementById("d-progress-text");
    const progFill = document.getElementById("d-progress-fill");
    const progBar = document.getElementById("d-progress-bar");
    if (progText) progText.textContent = `${doneCount} / ${lectures.length} bài`;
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
        const isDone = dState.completedLessons.includes(lec.id);
        const isActive = dState.lastLessonId === lec.id;
        const li = document.createElement("li");
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "lesson-btn" + (isActive ? " active" : "");
        btn.innerHTML = `<span class="lesson-status ${isDone ? "done" : ""}" aria-hidden="true">${isDone ? "✓" : ""}</span><span>${escapeHtml(lec.shortTitle)}</span>`;
        btn.addEventListener("click", () => {
          renderDLesson(lec.id);
          const sb = document.getElementById("d-lecture-sidebar");
          const tog = document.getElementById("btn-toggle-dlesson-nav");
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

  function renderDLesson(lessonId) {
    const lectures = window.DSA_LECTURES || [];
    if (!lectures.length) return;
    const idx = Math.max(0, lectures.findIndex((l) => l.id === lessonId));
    const lec = lectures[idx];
    dState.lastLessonId = lec.id;
    saveDState();
    renderDLessonSidebar();

    const mobileCurLec = document.getElementById("mobile-cur-dlesson");
    if (mobileCurLec) mobileCurLec.textContent = lec.shortTitle.split(":")[0];

    const isDone = dState.completedLessons.includes(lec.id);
    const checks = lec.minichecks || [];
    const article = document.getElementById("d-lesson-content");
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
      <div class="minicheck" id="d-lesson-minicheck">
        <div class="mc-header-bar">
          <div>
            <h4>📝 Ôn tập từng đơn vị kiến thức (${checks.length} câu)</h4>
            <p class="mc-sub">Làm hết các câu chốt ý trước khi chuyển sang bài tiếp theo!</p>
          </div>
          <div class="mc-score-controls">
            <span class="pill pill-navy" id="dmc-score-pill">Đã làm: 0 / ${checks.length} · Đúng: 0</span>
            <button type="button" class="btn btn-secondary btn-sm" id="btn-dmc-reset">Làm lại</button>
          </div>
        </div>
        <div class="mc-picker-bar" id="dmc-picker-bar" role="tablist" aria-label="Chọn câu hỏi ôn tập CTDL"></div>
        <div id="dmc-stage"></div>
        <div class="mc-nav-footer">
          <button type="button" class="btn btn-secondary btn-sm" id="btn-dmc-prev">← Câu trước</button>
          <span class="mc-nav-pos" id="dmc-nav-pos">Câu 1 / ${checks.length}</span>
          <button type="button" class="btn btn-primary btn-sm" id="btn-dmc-next">Câu tiếp theo →</button>
        </div>
        <div class="mc-summary" id="dmc-summary" role="status"></div>
      </div>
      <div class="lesson-footer">
        <button type="button" class="btn btn-secondary" id="btn-dprev-lesson" ${idx <= 0 ? "disabled" : ""}>← Bài trước</button>
        <button type="button" class="btn ${isDone ? "btn-secondary" : "btn-ok"}" id="btn-dtoggle-done">
          ${isDone ? "Bỏ đánh dấu đã hiểu" : "✓ Đã hiểu bài này"}
        </button>
        ${
          idx < lectures.length - 1
            ? `<button type="button" class="btn btn-primary" id="btn-dnext-lesson">Bài tiếp theo →</button>`
            : `<button type="button" class="btn btn-danger" id="btn-dgo-exam">Vào Phòng Thi Thử 75p / 90p →</button>`
        }
      </div>
    `;

    const pickerBar = document.getElementById("dmc-picker-bar");
    const stageWrap = document.getElementById("dmc-stage");
    const scorePill = document.getElementById("dmc-score-pill");
    const summaryBox = document.getElementById("dmc-summary");
    const btnPrev = document.getElementById("btn-dmc-prev");
    const btnNext = document.getElementById("btn-dmc-next");
    const navPos = document.getElementById("dmc-nav-pos");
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
        summaryBox.innerHTML = `<strong>🌟 Đúng tuyệt đối ${right}/${checks.length} câu!</strong> Bạn đã nắm chắc bài này rồi — bấm <em>"✓ Đã hiểu bài này"</em> để đi tiếp nhé!`;
      } else {
        summaryBox.style.background = "var(--warn-bg)";
        summaryBox.style.borderColor = "var(--warn-border)";
        summaryBox.style.color = "var(--warn-text)";
        summaryBox.innerHTML = `<strong>📌 Đạt ${right}/${checks.length} câu.</strong> Xem lại các câu màu đỏ phía trên rồi bấm <em>"Làm lại"</em> cho chắc gốc nhé!`;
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
        b.addEventListener("click", () => { activeIdx = qIdx; renderPicker(); renderStage(); });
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

    btnPrev.addEventListener("click", () => { if (activeIdx > 0) { activeIdx--; renderPicker(); renderStage(); } });
    btnNext.addEventListener("click", () => { if (activeIdx < checks.length - 1) { activeIdx++; renderPicker(); renderStage(); } });
    document.getElementById("btn-dmc-reset").addEventListener("click", () => {
      mcState.fill(null); activeIdx = 0; renderPicker(); renderStage(); updateSummary();
    });

    renderPicker();
    renderStage();
    updateSummary();

    document.getElementById("btn-dprev-lesson").addEventListener("click", () => {
      if (idx > 0) { renderDLesson(lectures[idx - 1].id); window.scrollTo({ top: 0, behavior: "smooth" }); }
    });
    document.getElementById("btn-dtoggle-done").addEventListener("click", () => {
      const pos = dState.completedLessons.indexOf(lec.id);
      if (pos >= 0) dState.completedLessons.splice(pos, 1);
      else dState.completedLessons.push(lec.id);
      saveDState();
      renderDLesson(lec.id);
    });
    const btnNextLec = document.getElementById("btn-dnext-lesson");
    if (btnNextLec) btnNextLec.addEventListener("click", () => { renderDLesson(lectures[idx + 1].id); window.scrollTo({ top: 0, behavior: "smooth" }); });
    const btnGoExam = document.getElementById("btn-dgo-exam");
    if (btnGoExam) btnGoExam.addEventListener("click", () => switchDView("d-exam"));
  }

  // ==================== TAB 2: DSA QUIZ ROOM (120 QUESTIONS) ====================
  let dqPool = [];
  let dqSession = [];
  let dqIdx = 0;
  let dqSessionState = {};

  function buildDQuizPool() {
    const pool = [];
    (window.DSA_QUIZ_BANK || []).forEach((q) => pool.push(q));
    (window.DSA_LECTURES || []).forEach((lec) => {
      (lec.minichecks || []).forEach((mc, i) => {
        pool.push({
          id: `dql-${lec.id}-${i}`,
          part: lec.part,
          cat: "lecture",
          sourceLabel: `${lec.shortTitle.split(":")[0]} · ${mc.unit}`,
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

  function updateDQuizStatsBar() {
    const total = dqPool.length;
    const cosQs = dqPool.filter((q) => q.cat !== "lecture");
    let attempted = 0, right = 0, wrong = 0, cosRight = 0;
    dqPool.forEach((q) => {
      const st = dState.quizStats[q.id];
      if (!st) return;
      attempted++;
      if (st.right) { right++; if (q.cat !== "lecture") cosRight++; }
      else wrong++;
    });
    const elTot = document.getElementById("dq-stat-total");
    const elCos = document.getElementById("dq-stat-cos");
    const elR = document.getElementById("dq-stat-right");
    const elW = document.getElementById("dq-stat-wrong");
    const elS = document.getElementById("dq-stat-streak");
    const btnWrong = document.getElementById("dq-btn-wrong-only");
    if (elTot) elTot.textContent = `${attempted} / ${total} câu đã làm`;
    if (elCos) elCos.textContent = `🎓 COS226/UET: ${cosRight} / ${cosQs.length}`;
    if (elR) elR.textContent = `Đúng: ${right}`;
    if (elW) elW.textContent = `Đang sai: ${wrong}`;
    if (elS) elS.textContent = `🔥 Chuỗi đúng: ${dState.quizStreak || 0}`;
    if (btnWrong) btnWrong.textContent = `🎯 Ôn câu làm sai (${wrong})`;
  }

  function getFilteredDQuiz() {
    const mode = document.getElementById("dq-filter-mode").value;
    const part = document.getElementById("dq-filter-part").value;
    const cat = document.getElementById("dq-filter-cat").value;
    return dqPool.filter((q) => {
      if (part !== "all" && q.part !== part) return false;
      if (cat !== "all" && q.cat !== cat) return false;
      if (mode === "wrong") {
        const st = dState.quizStats[q.id];
        return st && !st.right;
      }
      return true;
    });
  }

  function updateDQuizPoolHint() {
    const list = getFilteredDQuiz();
    const el = document.getElementById("dq-pool-hint");
    if (el) el.textContent = `Khớp ${list.length} câu hỏi`;
  }

  function startDQuizSession(keepOrder) {
    const mode = document.getElementById("dq-filter-mode").value;
    let list = getFilteredDQuiz();
    if (!keepOrder || mode.startsWith("sprint")) list = shuffleArray(list);
    if (mode === "sprint10") list = list.slice(0, 10);
    else if (mode === "sprint20") list = list.slice(0, 20);
    else if (mode === "sprint30") list = list.slice(0, 30);
    dqSession = list;
    dqIdx = 0;
    dqSessionState = {};
    renderDQuizStage();
  }

  function renderDQuizStage() {
    const wrap = document.getElementById("dq-session-wrap");
    if (!wrap) return;
    if (!dqSession.length) {
      wrap.innerHTML = `<div class="card"><p style="margin:0;">Không có câu hỏi nào khớp bộ lọc hiện tại (hoặc bạn chưa có câu làm sai nào!).</p></div>`;
      return;
    }

    const q = dqSession[dqIdx];
    const st = dqSessionState[q.id];
    const letters = ["A", "B", "C", "D"];
    const catMap = {
      theory: ["📖 Lý thuyết & Đúng/Sai", "pill-navy"],
      complexity: ["⏱ Độ phức tạp & Bộ nhớ", "pill-red"],
      apply: ["⚙️ Áp dụng & Chọn CTDL", "pill-ok"],
      lecture: ["📝 Ôn bài giảng", "pill-warn"]
    };
    const [catLbl, catCls] = catMap[q.cat] || ["Câu hỏi", "pill-navy"];

    const answeredCnt = Object.keys(dqSessionState).length;
    const rightCnt = Object.values(dqSessionState).filter((x) => x.ok).length;

    const pickerHtml = dqSession
      .map((item, i) => {
        const ist = dqSessionState[item.id];
        let cls = "pm-pick-btn";
        if (i === dqIdx) cls += " active";
        if (ist) cls += ist.ok ? " ok" : " wrong";
        return `<button type="button" class="${cls}" data-i="${i}">${i + 1}</button>`;
      })
      .join("");

    const codeHtml = q.code ? `<pre class="x-py-box"><span class="x-py-tag">Mã giả / Java</span>\n${escapeHtml(q.code)}</pre>` : "";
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

    const fbHtml = st
      ? `<div class="mc-feedback show ${st.ok ? "ok" : "err"}">${st.ok ? "✓ Chính xác! " : `✗ Chưa đúng — Đáp án đúng là ${letters[q.answer]}. `}${escapeHtml(q.explain)}</div>`
      : `<div class="mc-feedback"></div>`;

    wrap.innerHTML = `
      <div class="card">
        <div class="mc-header-bar" style="margin-bottom:0.55rem;">
          <strong>Phiên luyện tập (${dqSession.length} câu)</strong>
          <span class="pill pill-ok">Phiên này: ${rightCnt} / ${answeredCnt} đúng</span>
        </div>
        <div class="pm-picker-strip" id="dq-picker">${pickerHtml}</div>
        <hr class="lesson-divider" style="margin:0.8rem 0;" />
        <div class="x-sample-meta">
          <span class="pill ${catCls}">${catLbl}</span>
          <span class="mc-unit-tag">${escapeHtml(q.sourceLabel)}</span>
        </div>
        <p class="mc-question" style="font-size:1.02rem;">${escapeHtml(q.question)}</p>
        ${codeHtml}
        <div class="mc-options">${optsHtml}</div>
        ${fbHtml}
        <div class="mc-nav-footer" style="margin-top:0.9rem;">
          <button type="button" class="btn btn-secondary btn-sm" id="dq-prev" ${dqIdx === 0 ? "disabled" : ""}>← Câu trước</button>
          <span class="mc-nav-pos">Câu ${dqIdx + 1} / ${dqSession.length}</span>
          <button type="button" class="btn btn-primary btn-sm" id="dq-next" ${dqIdx === dqSession.length - 1 ? "disabled" : ""}>Câu tiếp theo →</button>
        </div>
      </div>
    `;

    wrap.querySelectorAll("#dq-picker .pm-pick-btn").forEach((b) => {
      b.addEventListener("click", () => { dqIdx = Number(b.dataset.i); renderDQuizStage(); });
    });
    wrap.querySelectorAll(".mc-opt").forEach((b) => {
      b.addEventListener("click", () => {
        const chosen = Number(b.dataset.idx);
        const ok = chosen === q.answer;
        dqSessionState[q.id] = { chosen, ok };
        const prev = dState.quizStats[q.id] || { right: false, attempts: 0 };
        dState.quizStats[q.id] = { right: ok, attempts: prev.attempts + 1 };
        dState.quizStreak = ok ? (dState.quizStreak || 0) + 1 : 0;
        saveDState();
        updateDQuizStatsBar();
        updateDQuizPoolHint();
        renderDQuizStage();
      });
    });
    document.getElementById("dq-prev").addEventListener("click", () => { if (dqIdx > 0) { dqIdx--; renderDQuizStage(); } });
    document.getElementById("dq-next").addEventListener("click", () => { if (dqIdx < dqSession.length - 1) { dqIdx++; renderDQuizStage(); } });
  }

  function initDQuizRoom() {
    dqPool = buildDQuizPool();
    ["dq-filter-mode", "dq-filter-part", "dq-filter-cat"].forEach((id) => {
      const el = document.getElementById(id);
      if (el) el.addEventListener("change", updateDQuizPoolHint);
    });
    const btnStart = document.getElementById("dq-btn-start");
    if (btnStart) btnStart.addEventListener("click", () => startDQuizSession(false));
    const btnComp = document.getElementById("dq-btn-comp-only");
    if (btnComp) {
      btnComp.addEventListener("click", () => {
        document.getElementById("dq-filter-mode").value = "all";
        document.getElementById("dq-filter-part").value = "all";
        document.getElementById("dq-filter-cat").value = "complexity";
        updateDQuizPoolHint();
        startDQuizSession(true);
      });
    }
    const btnWrong = document.getElementById("dq-btn-wrong-only");
    if (btnWrong) {
      btnWrong.addEventListener("click", () => {
        document.getElementById("dq-filter-mode").value = "wrong";
        document.getElementById("dq-filter-part").value = "all";
        document.getElementById("dq-filter-cat").value = "all";
        updateDQuizPoolHint();
        startDQuizSession(true);
      });
    }
    const btnReset = document.getElementById("dq-btn-reset");
    if (btnReset) {
      btnReset.addEventListener("click", () => {
        if (confirm("Xóa toàn bộ thống kê làm bài trắc nghiệm CTDL&GT?")) {
          dState.quizStats = {};
          dState.quizStreak = 0;
          saveDState();
          updateDQuizStatsBar();
          updateDQuizPoolHint();
          startDQuizSession(true);
        }
      });
    }
    updateDQuizStatsBar();
    updateDQuizPoolHint();
    startDQuizSession(true);
  }

  // ==================== TAB 3: DSA EXAM ROOM (75p / 90p · DETERMINISTIC GRADING) ====================
  let dExamCurrent = null;   // { id, code, title, subtitle, questions: [...], minutes, isRandom }
  let dExamAnswers = {};     // keyed by question index & field
  let dExamFlags = {};       // qIdx -> boolean
  let dExamGraded = false;
  let dExamSeconds = 90 * 60;
  let dExamPaused = false;
  let dExamTimerId = null;

  function getDQuestionById(id) {
    return (window.DSA_EXAM_BANK || []).find((q) => q.id === id) || null;
  }

  function stopDExamTimer() {
    if (dExamTimerId) { clearInterval(dExamTimerId); dExamTimerId = null; }
  }

  function updateDTimerUI() {
    const el = document.getElementById("dexam-timer");
    if (!el) return;
    el.textContent = formatMMSS(dExamSeconds);
    el.classList.toggle("warn", dExamSeconds <= 600 && !dExamGraded);
  }

  function startDExamTimer() {
    stopDExamTimer();
    updateDTimerUI();
    dExamTimerId = setInterval(() => {
      if (dExamPaused || dExamGraded) return;
      dExamSeconds--;
      updateDTimerUI();
      if (dExamSeconds <= 0) {
        stopDExamTimer();
        gradeDExam(true);
      }
    }, 1000);
  }

  function runTraceGrader(raw, g) {
    const G = window.DSA_GRADER;
    if (g.kind === "heap") return G.gradeHeap(raw, g.expected, g.heapType);
    if (g.kind === "sequence") return G.gradeSequence(raw, g.expected, { mode: g.mode, partialCredit: !!g.partialCredit });
    if (g.kind === "bst") return G.gradeBST(raw, g);
    if (g.kind === "avl") return G.gradeAVL(raw, g);
    if (g.kind === "hash-linear") return G.gradeHashLinear(raw, g);
    if (g.kind === "hash-chaining") return G.gradeHashChaining(raw, g);
    if (g.kind === "topo") return G.gradeTopoOrder(raw, g);
    if (g.kind === "mst") return G.gradeMST(raw, g);
    if (g.kind === "dijkstra") return G.gradeDijkstraDist(raw, g);
    return { ok: false, ratio: 0, msg: "Không rõ loại bộ chấm." };
  }

  function renderDExamLobby() {
    const cards = document.getElementById("dexam-cards");
    const exams = window.DSA_EXAMS || [];
    const bank = window.DSA_EXAM_BANK || [];
    const selMin = document.getElementById("drand-minutes");
    if (selMin) selMin.value = String(dState.examMinutes || 90);

    const elCnt = document.getElementById("dstat-exam-count");
    const elQ = document.getElementById("dstat-q-count");
    if (elCnt) elCnt.textContent = `${exams.length} đề thật chuẩn UET`;
    if (elQ) elQ.textContent = `${bank.length} câu (12 mảng chuẩn UET)`;

    const histWrap = document.getElementById("drand-history-wrap");
    if (histWrap) {
      const hist = dState.examRandomHistory || [];
      histWrap.innerHTML = hist.length
        ? `<span style="font-size:0.82rem;color:var(--text-secondary);">Đề trộn gần đây:</span>` +
          hist.slice(0, 4).map((h) => `<span class="pill pill-navy">${escapeHtml(h.code)} (${h.min}p): ${h.score.toFixed(2)}/10</span>`).join("")
        : `<span style="font-size:0.82rem;color:var(--text-muted);">Chưa làm đề trộn nào — bấm nút đỏ để bốc ngay 1 trong 2,17 tỷ tổ hợp đề 12 câu!</span>`;
    }

    if (!cards) return;
    cards.innerHTML = exams
      .map((ex) => {
        const best = dState.examBestScores[ex.id];
        const bestBadge =
          typeof best === "number"
            ? `<span class="pill ${best >= 8 ? "pill-ok" : best >= 5 ? "pill-warn" : "pill-red"}">Điểm cao nhất: ${best.toFixed(2)} / 10</span>`
            : `<span class="pill pill-navy">Chưa làm</span>`;
        const qs = ex.questionIds.map(getDQuestionById).filter(Boolean);
        const p1 = qs.slice(0, 6);
        const p2 = qs.slice(6, 10);
        const p3 = qs.slice(10, 12);
        const summaryList = `
          <li><strong>Phần I (C1–C6 · 4.8đ):</strong> ${escapeHtml(p1[1]?.topic || "")} · ${escapeHtml(p1[5]?.topic || "")}</li>
          <li><strong>Phần II — Chạy tay (C7–C10 · 3.0đ):</strong> ${p2.map((q) => escapeHtml(q.topic.split("(")[0].trim())).join(" · ")}</li>
          <li><strong>Phần III — 2 Bài Ứng Dụng (C11–C12 · 2.2đ):</strong> ${p3.map((q) => escapeHtml(q.topic.split("(")[0].trim())).join(" ✦ ")}</li>
        `;
        return `
          <div class="exam-card">
            <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:0.4rem;margin-bottom:0.45rem;">
              <span class="pill pill-red">${escapeHtml(ex.badge)}</span>
              ${bestBadge}
            </div>
            <h4 style="margin:0.15rem 0 0.25rem;color:var(--uet-navy);font-size:1.05rem;">${escapeHtml(ex.title)}</h4>
            <div style="font-size:0.83rem;color:var(--text-secondary);margin-bottom:0.5rem;">${escapeHtml(ex.subtitle)}</div>
            <p style="margin:0 0 0.55rem;font-size:0.88rem;color:var(--text-primary);">${escapeHtml(ex.description)}</p>
            <ul style="margin:0 0 0.85rem;padding-left:1.1rem;font-size:0.82rem;color:var(--text-secondary);line-height:1.5;">
              ${summaryList}
            </ul>
            <button type="button" class="btn btn-primary btn-sm btn-start-dexam" data-dexam-id="${escapeHtml(ex.id)}" style="width:100%;">
              Bắt đầu làm ${escapeHtml(ex.code)} (${dState.examMinutes} phút · 12 câu · Tự chấm thật)
            </button>
          </div>
        `;
      })
      .join("");

    cards.querySelectorAll(".btn-start-dexam").forEach((btn) => {
      btn.addEventListener("click", () => {
        const ex = exams.find((e) => e.id === btn.dataset.dexamId);
        if (!ex) return;
        const mins = Number(document.getElementById("drand-minutes").value) || 90;
        dState.examMinutes = mins;
        saveDState();
        startDExam({
          id: ex.id,
          code: ex.code,
          title: ex.title,
          subtitle: `${mins} phút (${mins === 75 ? "hệ UET.CS 3TC" : "hệ INT 4TC"}) · 12 câu chuẩn UET (gồm 2 bài thiết kế ứng dụng) · 10.0 điểm`,
          questions: ex.questionIds.map(getDQuestionById).filter(Boolean),
          minutes: mins,
          isRandom: false
        });
      });
    });
  }

  function buildRandomDExam() {
    const mins = Number(document.getElementById("drand-minutes").value) || 90;
    dState.examMinutes = mins;
    saveDState();

    const bank = window.DSA_EXAM_BANK || [];
    const chosen = [];
    for (let slot = 1; slot <= 12; slot++) {
      const cands = bank.filter((q) => q.slot === slot);
      if (cands.length) chosen.push(cands[Math.floor(Math.random() * cands.length)]);
    }
    const code = "Đề trộn #" + String(Math.floor(100 + Math.random() * 900));
    startDExam({
      id: "drand-" + Date.now(),
      code,
      title: `${code} — Đề Thi Thử CTDL&GT (${mins} phút · 12 câu)`,
      subtitle: `${mins} phút (${mins === 75 ? "hệ UET.CS 3TC" : "hệ INT 4TC"}) · 12 câu chuẩn UET (2 bài thiết kế ứng dụng) · 10.0 điểm`,
      questions: chosen,
      minutes: mins,
      isRandom: true
    });
  }

  function isDQuestionAnswered(qIdx, q) {
    const a = dExamAnswers[qIdx] || {};
    if (q.type === "multi-select") return q.items.every((_, i) => Array.isArray(a[i]) && a[i].length > 0);
    if (q.type === "short-fill") return q.fields.every((_, i) => (a[i] || "").trim().length > 0);
    if (q.type === "mcq-pair") return q.items.every((_, i) => typeof a[i] === "number");
    if (q.type === "tf-group") return q.statements.every((_, i) => typeof a[i] === "boolean");
    if (q.type === "sort-match") return q.rows.every((_, i) => typeof a[i] === "number");
    if (q.type === "fill-code") return q.blanks.every((_, i) => typeof a[i] === "number");
    if (q.type === "code-short") return (a.code || "").trim().length > 0;
    if (q.type === "trace") return q.tasks.every((_, i) => (a[i] || "").trim().length > 0);
    if (q.type === "design-compact") return typeof a.s1 === "number" && (a.s2 || "").trim().length > 0 && (a.s3 || "").trim().length > 0;
    if (q.type === "design") return typeof a.s1 === "number" && typeof a.s2 === "number" && (a.s3 || "").trim().length > 0 && (a.s4 || "").trim().length > 0;
    return false;
  }

  function updateDExamPalette(gradedResults) {
    if (!dExamCurrent) return;
    const grid = document.getElementById("dexam-palette-grid");
    const stats = document.getElementById("dexam-palette-stats");
    if (!grid) return;

    let doneCnt = 0, flagCnt = 0;
    grid.innerHTML = dExamCurrent.questions
      .map((q, qIdx) => {
        const done = isDQuestionAnswered(qIdx, q);
        const flg = !!dExamFlags[qIdx];
        if (done) doneCnt++;
        if (flg) flagCnt++;
        let cls = "pal-btn";
        if (dExamGraded && gradedResults) {
          const r = gradedResults[qIdx];
          cls += r.earned >= q.pts - 0.01 ? " graded-ok" : r.earned > 0 ? " answered" : " graded-err";
        } else {
          if (flg) cls += " flagged";
          else if (done) cls += " answered";
        }
        return `<button type="button" class="${cls}" data-jump="dqcard-${qIdx}">Câu ${qIdx + 1}</button>`;
      })
      .join("");

    grid.querySelectorAll(".pal-btn").forEach((b) => {
      b.addEventListener("click", () => {
        const el = document.getElementById(b.dataset.jump);
        if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
        const pal = document.getElementById("dexam-palette");
        const tog = document.getElementById("btn-toggle-dexam-palette");
        if (pal && pal.classList.contains("mobile-open")) {
          pal.classList.remove("mobile-open");
          if (tog) tog.setAttribute("aria-expanded", "false");
        }
      });
    });

    if (stats) {
      stats.innerHTML = `Hoàn tất đủ ý: <strong>${doneCnt} / ${dExamCurrent.questions.length} câu</strong><br/>Đánh dấu xem lại: <strong>${flagCnt} câu</strong>`;
    }
  }

  function renderDExamQuestions() {
    const wrap = document.getElementById("dexam-questions-container");
    if (!wrap || !dExamCurrent) return;
    const letters = ["A", "B", "C", "D"];

    wrap.innerHTML = dExamCurrent.questions
      .map((q, qIdx) => {
        let bodyHtml = "";

        if (q.type === "multi-select") {
          bodyHtml = q.items
            .map((it, i) => {
              const opts = it.options
                .map((opt, oIdx) => `
                  <label class="opt-label dmulti-opt" data-dmulti="${qIdx}-${i}" data-oidx="${oIdx}">
                    <input type="checkbox" name="dmulti-${qIdx}-${i}" value="${oIdx}" />
                    <span><code>${escapeHtml(opt)}</code></span>
                  </label>`)
                .join("");
              return `
                <div class="xexam-part">
                  <div class="xexam-part-head">
                    <span class="q-num">Ý ${escapeHtml(it.label)})</span>
                    <span class="pill pill-red">Chọn nhiều đáp án · ${it.pts.toFixed(2)} điểm</span>
                  </div>
                  <p class="q-prompt">${escapeHtml(it.prompt)}</p>
                  <div class="dmulti-grid">${opts}</div>
                  <div id="dgrade-${qIdx}-${i}"></div>
                </div>`;
            })
            .join("");
        } else if (q.type === "mcq-pair") {
          bodyHtml = q.items
            .map((it, i) => {
              const codeHtml = it.code ? `<pre class="x-py-box"><span class="x-py-tag">Mã nguồn</span>\n${escapeHtml(it.code)}</pre>` : "";
              const opts = it.options
                .map((opt, oIdx) => `
                  <label class="opt-label" data-dmcq="${qIdx}-${i}" data-oidx="${oIdx}">
                    <input type="radio" name="dmcq-${qIdx}-${i}" value="${oIdx}" />
                    <span><strong>${letters[oIdx]}.</strong> ${escapeHtml(opt)}</span>
                  </label>`)
                .join("");
              return `
                <div class="xexam-part">
                  <div class="xexam-part-head">
                    <span class="q-num">Ý ${escapeHtml(it.label)})</span>
                    <span class="pill pill-red">${it.pts.toFixed(2)} điểm</span>
                  </div>
                  <p class="q-prompt">${escapeHtml(it.prompt)}</p>
                  ${codeHtml}
                  <div class="opt-list">${opts}</div>
                  <div id="dgrade-${qIdx}-${i}"></div>
                </div>`;
            })
            .join("");
        } else if (q.type === "tf-group") {
          const eachPt = (q.pts / q.statements.length).toFixed(2);
          bodyHtml = q.statements
            .map((st, i) => `
              <div class="xexam-part">
                <div class="xexam-part-head">
                  <span class="q-num">Mệnh đề ${String.fromCharCode(65 + i)})</span>
                  <span class="pill pill-navy">${eachPt} điểm</span>
                </div>
                <p class="q-prompt">${escapeHtml(st.text)}</p>
                <div class="tf-row">
                  <label class="opt-label" data-dtf="${qIdx}-${i}" data-val="true">
                    <input type="radio" name="dtf-${qIdx}-${i}" value="true" /> <span>✓ ĐÚNG</span>
                  </label>
                  <label class="opt-label" data-dtf="${qIdx}-${i}" data-val="false">
                    <input type="radio" name="dtf-${qIdx}-${i}" value="false" /> <span>✗ SAI</span>
                  </label>
                </div>
                <div id="dgrade-${qIdx}-${i}"></div>
              </div>`)
            .join("");
        } else if (q.type === "sort-match") {
          const rowHtml = q.rows
            .map((r, i) => `
              <tr id="dsort-row-${qIdx}-${i}">
                <td><strong>${escapeHtml(r.id)}</strong></td>
                <td><code class="dsort-arr">${r.arr.join(" &nbsp; ")}</code></td>
                <td>
                  <select class="select-input dsort-sel" data-qidx="${qIdx}" data-ridx="${i}">
                    <option value="">-- Chọn thuật toán --</option>
                    ${q.algOptions.map((alg, aIdx) => `<option value="${aIdx}">${escapeHtml(alg)}</option>`).join("")}
                  </select>
                </td>
              </tr>`)
            .join("");
          bodyHtml = `
            <p class="q-prompt">${escapeHtml(q.prompt)}</p>
            <div class="table-wrap">
              <table class="ex-tbl dsort-match-tbl">
                <thead>
                  <tr><th>Dòng</th><th>Trạng thái mảng trung gian</th><th>Thuật toán tương ứng (0.20đ / dòng)</th></tr>
                </thead>
                <tbody>
                  <tr class="dsort-fixed-row"><td><strong>Ban đầu</strong></td><td><code class="dsort-arr">${q.initial.join(" &nbsp; ")}</code></td><td><em>Mảng đầu vào</em></td></tr>
                  ${rowHtml}
                  <tr class="dsort-fixed-row"><td><strong>Kết quả</strong></td><td><code class="dsort-arr">${q.sorted.join(" &nbsp; ")}</code></td><td><em>Sau khi sắp xếp xong</em></td></tr>
                </tbody>
              </table>
            </div>
            <div id="dgrade-${qIdx}-all"></div>
          `;
        } else if (q.type === "fill-code") {
          const blanksHtml = q.blanks
            .map((b, i) => `
              <div class="dfill-row" id="dfill-row-${qIdx}-${i}">
                <label for="dfill-${qIdx}-${i}"><strong>Ô trống [${escapeHtml(b.id)}]:</strong></label>
                <select id="dfill-${qIdx}-${i}" class="select-input dfill-sel" data-qidx="${qIdx}" data-bidx="${i}">
                  <option value="">-- Chọn mảnh mã cho [${escapeHtml(b.id)}] --</option>
                  ${b.options.map((opt, oIdx) => `<option value="${oIdx}">${letters[oIdx]}. ${escapeHtml(opt)}</option>`).join("")}
                </select>
                <div id="dgrade-${qIdx}-${i}" class="dfill-fb"></div>
              </div>`)
            .join("");
          bodyHtml = `
            <p class="q-prompt">${escapeHtml(q.prompt)}</p>
            <pre class="x-py-box"><span class="x-py-tag">Hoàn thiện mã giả [1]..[5]</span>\n${escapeHtml(q.codeTemplate)}</pre>
            <div class="dfill-grid">${blanksHtml}</div>
          `;
        } else if (q.type === "short-fill") {
          const fHtml = q.fields
            .map((f, i) => `
              <div class="dshort-item">
                <div class="xexam-part-head" style="margin-bottom:0.35rem;">
                  <label for="dshort-${qIdx}-${i}"><strong>${escapeHtml(f.label)}</strong></label>
                  <span class="pill pill-ok">${f.pts.toFixed(2)}đ</span>
                </div>
                <input type="text" id="dshort-${qIdx}-${i}" class="text-input dshort-inp" data-qidx="${qIdx}" data-fidx="${i}" placeholder="${escapeHtml(f.placeholder)}" autocomplete="off" />
                <div id="dgrade-${qIdx}-${i}"></div>
              </div>`)
            .join("");
          bodyHtml = `
            <div class="xexam-stem">${q.stemHtml}</div>
            <div class="dshort-grid">${fHtml}</div>
          `;
        } else if (q.type === "code-short") {
          bodyHtml = `
            <div class="xexam-stem">${q.stemHtml}</div>
            <div class="xexam-part">
              <div class="xexam-part-head">
                <span class="q-num">Viết Code Java (C++, Python) hoặc Mã giả</span>
                <span class="pill pill-navy">🤖 Chấm cả Code Java &amp; Mã giả · ${q.pts.toFixed(2)}đ</span>
              </div>
              <textarea class="essay-area ddes-code-area dcode-short-inp" data-qidx="${qIdx}" spellcheck="false" placeholder="${escapeHtml(q.placeholder)}"></textarea>
              <div id="dgrade-${qIdx}-code"></div>
            </div>
          `;
        } else if (q.type === "trace") {
          bodyHtml =
            `<div class="xexam-stem">${q.stemHtml}</div>` +
            q.tasks
              .map((t, i) => `
                <div class="xexam-part">
                  <div class="xexam-part-head">
                    <span class="q-num">Ý ${escapeHtml(t.label)})</span>
                    <span class="pill pill-ok">🤖 Tự chấm thuật toán thật · ${t.pts.toFixed(2)}đ</span>
                  </div>
                  <p class="q-prompt">${escapeHtml(t.prompt)}</p>
                  <input type="text" class="text-input dtrace-inp" data-qidx="${qIdx}" data-tidx="${i}" placeholder="${escapeHtml(t.placeholder)}" autocomplete="off" />
                  <div id="dgrade-${qIdx}-${i}"></div>
                </div>`)
              .join("");
        } else if (q.type === "design-compact") {
          const s1Opts = q.step1.options
            .map((opt, oIdx) => `
              <label class="opt-label" data-dd1c="${qIdx}" data-oidx="${oIdx}">
                <input type="radio" name="dd1c-${qIdx}" value="${oIdx}" />
                <span><strong>${letters[oIdx]}.</strong> ${escapeHtml(opt)}</span>
              </label>`)
            .join("");
          bodyHtml = `
            <div class="xexam-stem">${q.stemHtml}</div>
            <div class="xexam-part">
              <div class="xexam-part-head"><span class="q-num">Bước 1 · Chọn CTDL &amp; Thuật toán tối ưu</span><span class="pill pill-red">${q.step1.pts.toFixed(2)}đ</span></div>
              <p class="q-prompt">${escapeHtml(q.step1.prompt)}</p>
              <div class="opt-list">${s1Opts}</div>
              <div id="dgrade-${qIdx}-s1"></div>
            </div>
            <div class="xexam-part">
              <div class="xexam-part-head"><span class="q-num">Bước 2 · Kiểm chứng trên ví dụ cụ thể</span><span class="pill pill-ok">🤖 Tự chấm chính xác · ${q.step2.pts.toFixed(2)}đ</span></div>
              <p class="q-prompt">${escapeHtml(q.step2.prompt)}</p>
              <input type="text" class="text-input ddesc-s2" data-qidx="${qIdx}" placeholder="${escapeHtml(q.step2.placeholder)}" autocomplete="off" />
              <div id="dgrade-${qIdx}-s2"></div>
            </div>
            <div class="xexam-part">
              <div class="xexam-part-head"><span class="q-num">Bước 3 · Ý tưởng &amp; Mã giả / Code Java (C++, Python)</span><span class="pill pill-navy">🤖 Chấm cả Code Java &amp; Mã giả · ${q.step3.pts.toFixed(2)}đ</span></div>
              <p class="q-prompt">${escapeHtml(q.step3.prompt)}</p>
              <textarea class="essay-area ddes-code-area ddesc-s3" data-qidx="${qIdx}" spellcheck="false" placeholder="${escapeHtml(q.step3.placeholder)}"></textarea>
              <div id="dgrade-${qIdx}-s3"></div>
            </div>
          `;
        } else if (q.type === "design") {
          const s1Opts = q.step1.options
            .map((opt, oIdx) => `
              <label class="opt-label" data-dd1="${qIdx}" data-oidx="${oIdx}">
                <input type="radio" name="dd1-${qIdx}" value="${oIdx}" />
                <span><strong>${letters[oIdx]}.</strong> ${escapeHtml(opt)}</span>
              </label>`)
            .join("");
          const s2Opts = q.step2.options
            .map((opt, oIdx) => `
              <label class="opt-label" data-dd2="${qIdx}" data-oidx="${oIdx}">
                <input type="radio" name="dd2-${qIdx}" value="${oIdx}" />
                <span><strong>${letters[oIdx]}.</strong> ${escapeHtml(opt)}</span>
              </label>`)
            .join("");
          bodyHtml = `
            <div class="xexam-stem">${q.stemHtml}</div>
            <div class="xexam-part">
              <div class="xexam-part-head"><span class="q-num">Bước 1 · Mô hình hóa &amp; Thuật toán</span><span class="pill pill-red">${q.step1.pts.toFixed(2)}đ</span></div>
              <p class="q-prompt">${escapeHtml(q.step1.prompt)}</p>
              <div class="opt-list">${s1Opts}</div>
              <div id="dgrade-${qIdx}-s1"></div>
            </div>
            <div class="xexam-part">
              <div class="xexam-part-head"><span class="q-num">Bước 2 · Độ phức tạp Thời gian &amp; Bộ nhớ</span><span class="pill pill-red">${q.step2.pts.toFixed(2)}đ</span></div>
              <p class="q-prompt">${escapeHtml(q.step2.prompt)}</p>
              <div class="opt-list">${s2Opts}</div>
              <div id="dgrade-${qIdx}-s2"></div>
            </div>
            <div class="xexam-part">
              <div class="xexam-part-head"><span class="q-num">Bước 3 · Kiểm chứng trên ví dụ cụ thể</span><span class="pill pill-ok">🤖 Tự chấm chính xác · ${q.step3.pts.toFixed(2)}đ</span></div>
              <p class="q-prompt">${escapeHtml(q.step3.prompt)}</p>
              <input type="text" class="text-input ddes-s3" data-qidx="${qIdx}" placeholder="${escapeHtml(q.step3.placeholder)}" autocomplete="off" />
              <div id="dgrade-${qIdx}-s3"></div>
            </div>
            <div class="xexam-part">
              <div class="xexam-part-head"><span class="q-num">Bước 4 · Ý tưởng &amp; Mã giả / Code Java (C++, Python)</span><span class="pill pill-navy">🤖 Chấm cả Code Java &amp; Mã giả · ${q.step4.pts.toFixed(2)}đ</span></div>
              <p class="q-prompt">${escapeHtml(q.step4.prompt)}</p>
              <textarea class="essay-area ddes-code-area ddes-s4" data-qidx="${qIdx}" spellcheck="false" placeholder="${escapeHtml(q.step4.placeholder)}"></textarea>
              <div id="dgrade-${qIdx}-s4"></div>
            </div>
          `;
        }

        let partDivider = "";
        if (qIdx === 0) partDivider = `<div class="dexam-part-divider">PHẦN I — NHỚ, HIỂU, NHẬN DIỆN SORT &amp; VIẾT HÀM NGẮN (Câu 1–6 · 4.8 điểm)</div>`;
        else if (qIdx === 6) partDivider = `<div class="dexam-part-divider">PHẦN II — CHẠY TAY TRỰC QUAN CTDL &amp; ĐỒ THỊ (Câu 7–10 · 3.0 điểm)</div>`;
        else if (qIdx === 10) partDivider = `<div class="dexam-part-divider dexam-part-app">PHẦN III — 2 BÀI THIẾT KẾ THUẬT TOÁN ỨNG DỤNG (Câu 11–12 · 2.2 điểm)</div>`;

        return `${partDivider}
          <div class="xexam-problem-card" id="dqcard-${qIdx}">
            <div class="xexam-prob-head">
              <div class="xexam-part-badge">
                <span class="pill pill-navy">Câu ${qIdx + 1} / ${dExamCurrent.questions.length} · ${q.pts.toFixed(1)} điểm</span>
                <span class="pill pill-warn">${escapeHtml(q.level)}</span>
                <span class="mc-unit-tag">${escapeHtml(q.topic)}</span>
              </div>
              <button type="button" class="btn btn-secondary btn-sm dexam-flag-btn" data-qidx="${qIdx}">
                ${dExamFlags[qIdx] ? "🚩 Đã đánh dấu" : "🏳️ Đánh dấu"}
              </button>
            </div>
            <h3 class="xexam-prob-title">${escapeHtml(q.title)}</h3>
            ${bodyHtml}
          </div>
        `;
      })
      .join("");

    // Wire all inputs cleanly
    wrap.querySelectorAll(".dshort-inp").forEach((inp) => {
      inp.addEventListener("input", () => {
        if (dExamGraded) return;
        const qIdx = Number(inp.dataset.qidx), fIdx = Number(inp.dataset.fidx);
        dExamAnswers[qIdx] = dExamAnswers[qIdx] || {};
        dExamAnswers[qIdx][fIdx] = inp.value;
        updateDExamPalette();
      });
    });
    wrap.querySelectorAll(".dcode-short-inp").forEach((ta) => {
      ta.addEventListener("input", () => {
        if (dExamGraded) return;
        const qIdx = Number(ta.dataset.qidx);
        dExamAnswers[qIdx] = dExamAnswers[qIdx] || {};
        dExamAnswers[qIdx].code = ta.value;
        updateDExamPalette();
      });
    });
    wrap.querySelectorAll('input[name^="dd1c-"]').forEach((r) => {
      r.addEventListener("change", () => {
        if (dExamGraded) return;
        const qIdx = Number(r.name.replace("dd1c-", ""));
        dExamAnswers[qIdx] = dExamAnswers[qIdx] || {};
        dExamAnswers[qIdx].s1 = Number(r.value);
        updateDExamPalette();
      });
    });
    wrap.querySelectorAll(".ddesc-s2").forEach((inp) => {
      inp.addEventListener("input", () => {
        if (dExamGraded) return;
        const qIdx = Number(inp.dataset.qidx);
        dExamAnswers[qIdx] = dExamAnswers[qIdx] || {};
        dExamAnswers[qIdx].s2 = inp.value;
        updateDExamPalette();
      });
    });
    wrap.querySelectorAll(".ddesc-s3").forEach((ta) => {
      ta.addEventListener("input", () => {
        if (dExamGraded) return;
        const qIdx = Number(ta.dataset.qidx);
        dExamAnswers[qIdx] = dExamAnswers[qIdx] || {};
        dExamAnswers[qIdx].s3 = ta.value;
        updateDExamPalette();
      });
    });
    wrap.querySelectorAll('input[name^="dmulti-"]').forEach((cb) => {
      cb.addEventListener("change", () => {
        if (dExamGraded) return;
        const [, qIdx, i] = cb.name.split("-").map(Number);
        dExamAnswers[qIdx] = dExamAnswers[qIdx] || {};
        const checked = Array.from(wrap.querySelectorAll(`input[name="dmulti-${qIdx}-${i}"]:checked`)).map((el) => Number(el.value));
        dExamAnswers[qIdx][i] = checked;
        updateDExamPalette();
      });
    });
    wrap.querySelectorAll(".dsort-sel").forEach((sel) => {
      sel.addEventListener("change", () => {
        if (dExamGraded) return;
        const qIdx = Number(sel.dataset.qidx), rIdx = Number(sel.dataset.ridx);
        dExamAnswers[qIdx] = dExamAnswers[qIdx] || {};
        dExamAnswers[qIdx][rIdx] = sel.value === "" ? undefined : Number(sel.value);
        updateDExamPalette();
      });
    });
    wrap.querySelectorAll('input[name^="dmcq-"]').forEach((r) => {
      r.addEventListener("change", () => {
        if (dExamGraded) return;
        const [, qIdx, i] = r.name.split("-").map(Number);
        dExamAnswers[qIdx] = dExamAnswers[qIdx] || {};
        dExamAnswers[qIdx][i] = Number(r.value);
        updateDExamPalette();
      });
    });
    wrap.querySelectorAll('input[name^="dtf-"]').forEach((r) => {
      r.addEventListener("change", () => {
        if (dExamGraded) return;
        const [, qIdx, i] = r.name.split("-").map(Number);
        dExamAnswers[qIdx] = dExamAnswers[qIdx] || {};
        dExamAnswers[qIdx][i] = r.value === "true";
        updateDExamPalette();
      });
    });
    wrap.querySelectorAll(".dfill-sel").forEach((sel) => {
      sel.addEventListener("change", () => {
        if (dExamGraded) return;
        const qIdx = Number(sel.dataset.qidx), bIdx = Number(sel.dataset.bidx);
        dExamAnswers[qIdx] = dExamAnswers[qIdx] || {};
        dExamAnswers[qIdx][bIdx] = sel.value === "" ? undefined : Number(sel.value);
        updateDExamPalette();
      });
    });
    wrap.querySelectorAll(".dtrace-inp").forEach((inp) => {
      inp.addEventListener("input", () => {
        if (dExamGraded) return;
        const qIdx = Number(inp.dataset.qidx), tIdx = Number(inp.dataset.tidx);
        dExamAnswers[qIdx] = dExamAnswers[qIdx] || {};
        dExamAnswers[qIdx][tIdx] = inp.value;
        updateDExamPalette();
      });
    });
    wrap.querySelectorAll('input[name^="dd1-"]').forEach((r) => {
      r.addEventListener("change", () => {
        if (dExamGraded) return;
        const qIdx = Number(r.name.replace("dd1-", ""));
        dExamAnswers[qIdx] = dExamAnswers[qIdx] || {};
        dExamAnswers[qIdx].s1 = Number(r.value);
        updateDExamPalette();
      });
    });
    wrap.querySelectorAll('input[name^="dd2-"]').forEach((r) => {
      r.addEventListener("change", () => {
        if (dExamGraded) return;
        const qIdx = Number(r.name.replace("dd2-", ""));
        dExamAnswers[qIdx] = dExamAnswers[qIdx] || {};
        dExamAnswers[qIdx].s2 = Number(r.value);
        updateDExamPalette();
      });
    });
    wrap.querySelectorAll(".ddes-s3").forEach((inp) => {
      inp.addEventListener("input", () => {
        if (dExamGraded) return;
        const qIdx = Number(inp.dataset.qidx);
        dExamAnswers[qIdx] = dExamAnswers[qIdx] || {};
        dExamAnswers[qIdx].s3 = inp.value;
        updateDExamPalette();
      });
    });
    wrap.querySelectorAll(".ddes-s4").forEach((ta) => {
      ta.addEventListener("input", () => {
        if (dExamGraded) return;
        const qIdx = Number(ta.dataset.qidx);
        dExamAnswers[qIdx] = dExamAnswers[qIdx] || {};
        dExamAnswers[qIdx].s4 = ta.value;
        updateDExamPalette();
      });
    });
    wrap.querySelectorAll(".dexam-flag-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const qIdx = Number(btn.dataset.qidx);
        dExamFlags[qIdx] = !dExamFlags[qIdx];
        btn.textContent = dExamFlags[qIdx] ? "🚩 Đã đánh dấu" : "🏳️ Đánh dấu";
        updateDExamPalette();
      });
    });
  }

  function gradeDExam(autoTimeout) {
    if (!dExamCurrent || dExamGraded) return;
    if (!autoTimeout) {
      const incomplete = dExamCurrent.questions.filter((q, i) => !isDQuestionAnswered(i, q)).length;
      if (incomplete > 0 && !confirm(`Bạn còn ${incomplete} câu chưa hoàn tất đầy đủ. Vẫn nộp bài và tự chấm ngay?`)) return;
    }

    dExamGraded = true;
    stopDExamTimer();
    document.getElementById("btn-dexam-submit").disabled = true;
    document.getElementById("btn-dexam-pause").disabled = true;

    const wrap = document.getElementById("dexam-questions-container");
    wrap.querySelectorAll("input, select, textarea").forEach((el) => { el.disabled = true; });

    const letters = ["A", "B", "C", "D"];
    const results = [];
    let theoryEarned = 0, theoryMax = 0;
    let traceEarned = 0, traceMax = 0;
    let designEarned = 0, designMax = 0;

    function renderPseudoGradeCard(res, earned, maxPts, modelPseudo) {
      const listItems = []
        .concat(res.matched.map((m) => `<li class="ag-ok">✓ ${escapeHtml(m)}</li>`))
        .concat(res.missed.map((m) => `<li class="ag-miss">✗ Thiếu: ${escapeHtml(m)}</li>`))
        .concat((res.traps || []).map((t) => `<li class="ag-miss">⚠️ ${escapeHtml(t)}</li>`))
        .concat((res.syntaxNotes || []).map((n) => `<li style="color:var(--warn-text);">ℹ️ Lưu ý cú pháp: ${escapeHtml(n)}</li>`))
        .join("");
      const fmtPill = res.format ? `<span class="pill pill-navy">${escapeHtml(res.format.label)}</span>` : "";
      const pathPill = res.pathName ? `<span class="pill ${res.ok ? "pill-ok" : "pill-warn"}">${escapeHtml(res.pathName)}</span>` : "";
      const cls = res.ok ? "ag-full" : earned > 0 ? "ag-partial" : "ag-zero";
      return `
        <div class="autograde-card ${cls}">
          <div class="ag-head">
            <strong>🤖 Tự chấm Code Java / Mã giả: ${earned.toFixed(2)} / ${maxPts.toFixed(2)}đ</strong>
            <div style="display:flex;gap:0.35rem;flex-wrap:wrap;">${fmtPill}${pathPill}</div>
          </div>
          <p style="margin:0 0 0.35rem;font-size:0.89rem;">${escapeHtml(res.msg)}</p>
          <ul class="ag-list">${listItems}</ul>
          <pre class="x-py-box" style="margin-top:0.55rem;"><span class="x-py-tag">Lời giải mẫu (Mã giả / Code Java chuẩn UET)</span>\n${escapeHtml(modelPseudo)}</pre>
        </div>`;
    }

    dExamCurrent.questions.forEach((q, qIdx) => {
      const a = dExamAnswers[qIdx] || {};
      let qEarned = 0;

      if (q.type === "multi-select") {
        theoryMax += q.pts;
        q.items.forEach((it, i) => {
          const picked = Array.isArray(a[i]) ? a[i] : [];
          const res = window.DSA_GRADER.gradeMultiSelect(picked, it.answers);
          const earned = Math.round(it.pts * res.ratio * 100) / 100;
          qEarned += earned;
          const corSet = new Set(it.answers);
          const pickSet = new Set(picked);
          wrap.querySelectorAll(`label[data-dmulti="${qIdx}-${i}"]`).forEach((lbl) => {
            const o = Number(lbl.dataset.oidx);
            if (corSet.has(o)) lbl.classList.add("is-correct");
            else if (pickSet.has(o)) lbl.classList.add("is-wrong");
          });
          const ansText = it.answers.map((idx) => it.options[idx]).join(" , ");
          const slot = document.getElementById(`dgrade-${qIdx}-${i}`);
          if (slot) {
            slot.innerHTML = `<div class="explain-box" style="border-left-color:${res.ok ? "#059669" : earned > 0 ? "#D97706" : "var(--uet-red)"};"><strong>${res.ok ? `✓ Chính xác tuyệt đối (+${earned.toFixed(2)}đ)` : `${earned > 0 ? `◐ Đúng một phần (+${earned.toFixed(2)} / ${it.pts.toFixed(2)}đ)` : `✗ Chưa đúng (0đ)`}`}</strong> · ${escapeHtml(res.msg)}<br/><span><strong>Tập đáp án đúng:</strong> <code>${escapeHtml(ansText)}</code></span><p style="margin:0.3rem 0 0;">${escapeHtml(it.explain)}</p></div>`;
          }
        });
        theoryEarned += qEarned;
      } else if (q.type === "short-fill") {
        theoryMax += q.pts;
        q.fields.forEach((f, i) => {
          const res = window.DSA_GRADER.gradeComplexityText(a[i] || "", f.grader);
          const pts = res.ok ? f.pts : 0;
          qEarned += pts;
          const slot = document.getElementById(`dgrade-${qIdx}-${i}`);
          if (slot) {
            slot.innerHTML = `<div class="explain-box" style="margin-top:0.4rem;padding:0.55rem 0.75rem;border-left-color:${res.ok ? "#059669" : "var(--uet-red)"};"><strong>${res.ok ? `✓ Chính xác (+${pts.toFixed(2)}đ)` : `✗ Chưa đúng (0đ) — Đáp án: ${escapeHtml(f.grader.displayAnswer)}`}</strong><p style="margin:0.2rem 0 0;">${escapeHtml(f.explain)}</p></div>`;
          }
        });
        theoryEarned += qEarned;
      } else if (q.type === "code-short") {
        theoryMax += q.pts;
        const rc = window.DSA_GRADER.gradeDesignPseudo(a.code || "", q.pseudoSpec);
        const pc = Math.round(q.pts * rc.ratio * 100) / 100;
        qEarned += pc;
        const slot = document.getElementById(`dgrade-${qIdx}-code`);
        if (slot) slot.innerHTML = renderPseudoGradeCard(rc, pc, q.pts, q.modelPseudo);
        theoryEarned += qEarned;
      } else if (q.type === "mcq-pair") {
        const isApplied = q.slot >= 11;
        if (isApplied) designMax += q.pts;
        else theoryMax += q.pts;
        q.items.forEach((it, i) => {
          const ok = a[i] === it.answer;
          if (ok) qEarned += it.pts;
          wrap.querySelectorAll(`label[data-dmcq="${qIdx}-${i}"]`).forEach((lbl) => {
            const o = Number(lbl.dataset.oidx);
            if (o === it.answer) lbl.classList.add("is-correct");
            else if (o === a[i] && !ok) lbl.classList.add("is-wrong");
          });
          const slot = document.getElementById(`dgrade-${qIdx}-${i}`);
          if (slot) {
            slot.innerHTML = `<div class="explain-box" style="border-left-color:${ok ? "#059669" : "var(--uet-red)"};"><strong>${ok ? `✓ Chính xác (+${it.pts.toFixed(2)}đ)` : `✗ Sai (0đ) — Đáp án đúng: ${letters[it.answer]}`}</strong><p style="margin:0.3rem 0 0;">${escapeHtml(it.explain)}</p></div>`;
          }
        });
        if (isApplied) designEarned += qEarned;
        else theoryEarned += qEarned;
      } else if (q.type === "tf-group") {
        theoryMax += q.pts;
        const each = q.pts / q.statements.length;
        q.statements.forEach((st, i) => {
          const ok = a[i] === st.answer;
          if (ok) qEarned += each;
          wrap.querySelectorAll(`label[data-dtf="${qIdx}-${i}"]`).forEach((lbl) => {
            const v = lbl.dataset.val === "true";
            if (v === st.answer) lbl.classList.add("is-correct");
            else if (v === a[i] && !ok) lbl.classList.add("is-wrong");
          });
          const slot = document.getElementById(`dgrade-${qIdx}-${i}`);
          if (slot) {
            slot.innerHTML = `<div class="explain-box" style="border-left-color:${ok ? "#059669" : "var(--uet-red)"};"><strong>${ok ? `✓ Chính xác (+${each.toFixed(2)}đ)` : `✗ Sai (0đ) — Đáp án đúng: ${st.answer ? "ĐÚNG" : "SAI"}`}</strong><p style="margin:0.25rem 0 0;">${escapeHtml(st.explain)}</p></div>`;
          }
        });
        theoryEarned += qEarned;
      } else if (q.type === "sort-match") {
        theoryMax += q.pts;
        const each = q.pts / q.rows.length;
        const fbRows = [];
        q.rows.forEach((r, i) => {
          const ok = a[i] === r.answer;
          if (ok) qEarned += each;
          const tr = document.getElementById(`dsort-row-${qIdx}-${i}`);
          if (tr) tr.classList.add(ok ? "row-ok" : "row-bad");
          fbRows.push(`<li class="${ok ? "ag-ok" : "ag-miss"}">${ok ? "✓" : "✗"} <strong>Dòng ${escapeHtml(r.id)} (${escapeHtml(q.algOptions[r.answer])}):</strong> ${escapeHtml(r.explain)}</li>`);
        });
        const slot = document.getElementById(`dgrade-${qIdx}-all`);
        if (slot) {
          const full = qEarned >= q.pts - 0.01;
          slot.innerHTML = `
            <div class="autograde-card ${full ? "ag-full" : qEarned > 0 ? "ag-partial" : "ag-zero"}">
              <div class="ag-head"><strong>🤖 Chấm bảng nhận diện Sort: ${qEarned.toFixed(2)} / ${q.pts.toFixed(2)}đ</strong></div>
              <ul class="ag-list">${fbRows.join("")}</ul>
            </div>`;
        }
        theoryEarned += qEarned;
      } else if (q.type === "fill-code") {
        theoryMax += q.pts;
        const each = q.pts / q.blanks.length;
        q.blanks.forEach((b, i) => {
          const ok = a[i] === b.answer;
          if (ok) qEarned += each;
          const slot = document.getElementById(`dgrade-${qIdx}-${i}`);
          if (slot) {
            slot.innerHTML = `<div class="explain-box" style="margin-top:0.35rem;padding:0.55rem 0.75rem;border-left-color:${ok ? "#059669" : "var(--uet-red)"};"><strong>${ok ? `✓ Đúng (+${each.toFixed(2)}đ)` : `✗ Sai (0đ) — Đúng là: ${letters[b.answer]}. ${escapeHtml(b.options[b.answer])}`}</strong> · ${escapeHtml(b.explain)}</div>`;
          }
        });
        theoryEarned += qEarned;
      } else if (q.type === "trace") {
        traceMax += q.pts;
        q.tasks.forEach((t, i) => {
          const res = runTraceGrader(a[i] || "", t.grader);
          const pts = Math.round(t.pts * res.ratio * 100) / 100;
          qEarned += pts;
          const slot = document.getElementById(`dgrade-${qIdx}-${i}`);
          if (slot) {
            const cls = res.ok ? "ag-full" : pts > 0 ? "ag-partial" : "ag-zero";
            slot.innerHTML = `
              <div class="autograde-card ${cls}">
                <div class="ag-head">
                  <strong>🤖 Bộ chấm tự động: ${pts.toFixed(2)} / ${t.pts.toFixed(2)}đ</strong>
                  <span class="pill ${res.ok ? "pill-ok" : pts > 0 ? "pill-warn" : "pill-red"}">${res.ok ? "Đạt 100% ✓" : pts > 0 ? "Đạt một phần" : "Chưa đúng ✗"}</span>
                </div>
                <p style="margin:0 0 0.45rem;font-size:0.9rem;">${escapeHtml(res.msg)}</p>
                <div class="xexam-model-ans"><strong>Lời giải từng bước:</strong>\n${escapeHtml(t.modelAnswer)}</div>
              </div>`;
          }
        });
        traceEarned += qEarned;
      } else if (q.type === "design-compact") {
        designMax += q.pts;
        const ok1 = a.s1 === q.step1.answer;
        if (ok1) qEarned += q.step1.pts;
        wrap.querySelectorAll(`label[data-dd1c="${qIdx}"]`).forEach((lbl) => {
          const o = Number(lbl.dataset.oidx);
          if (o === q.step1.answer) lbl.classList.add("is-correct");
          else if (o === a.s1 && !ok1) lbl.classList.add("is-wrong");
        });
        document.getElementById(`dgrade-${qIdx}-s1`).innerHTML = `<div class="explain-box" style="border-left-color:${ok1 ? "#059669" : "var(--uet-red)"};"><strong>${ok1 ? `✓ Đúng (+${q.step1.pts.toFixed(2)}đ)` : `✗ Sai (0đ) — Đáp án đúng: ${letters[q.step1.answer]}`}</strong><p style="margin:0.25rem 0 0;">${escapeHtml(q.step1.explain)}</p></div>`;

        const r2 = runTraceGrader(a.s2 || "", q.step2.grader);
        const p2 = Math.round(q.step2.pts * r2.ratio * 100) / 100;
        qEarned += p2;
        document.getElementById(`dgrade-${qIdx}-s2`).innerHTML = `
          <div class="autograde-card ${r2.ok ? "ag-full" : p2 > 0 ? "ag-partial" : "ag-zero"}">
            <div class="ag-head"><strong>🤖 Tự chấm ví dụ: ${p2.toFixed(2)} / ${q.step2.pts.toFixed(2)}đ</strong></div>
            <p style="margin:0 0 0.35rem;font-size:0.89rem;">${escapeHtml(r2.msg)}</p>
            <p style="margin:0;font-size:0.86rem;color:var(--text-secondary);"><strong>Giải thích:</strong> ${escapeHtml(q.step2.explain)}</p>
          </div>`;

        const r3 = window.DSA_GRADER.gradeDesignPseudo(a.s3 || "", q.step3.pseudoSpec);
        const p3 = Math.round(q.step3.pts * r3.ratio * 100) / 100;
        qEarned += p3;
        document.getElementById(`dgrade-${qIdx}-s3`).innerHTML = renderPseudoGradeCard(r3, p3, q.step3.pts, q.step3.modelPseudo);
        designEarned += qEarned;
      } else if (q.type === "design") {
        designMax += q.pts;
        // Step 1
        const ok1 = a.s1 === q.step1.answer;
        if (ok1) qEarned += q.step1.pts;
        wrap.querySelectorAll(`label[data-dd1="${qIdx}"]`).forEach((lbl) => {
          const o = Number(lbl.dataset.oidx);
          if (o === q.step1.answer) lbl.classList.add("is-correct");
          else if (o === a.s1 && !ok1) lbl.classList.add("is-wrong");
        });
        document.getElementById(`dgrade-${qIdx}-s1`).innerHTML = `<div class="explain-box" style="border-left-color:${ok1 ? "#059669" : "var(--uet-red)"};"><strong>${ok1 ? `✓ Đúng (+${q.step1.pts.toFixed(2)}đ)` : `✗ Sai (0đ) — Đáp án đúng: ${letters[q.step1.answer]}`}</strong><p style="margin:0.25rem 0 0;">${escapeHtml(q.step1.explain)}</p></div>`;

        // Step 2
        const ok2 = a.s2 === q.step2.answer;
        if (ok2) qEarned += q.step2.pts;
        wrap.querySelectorAll(`label[data-dd2="${qIdx}"]`).forEach((lbl) => {
          const o = Number(lbl.dataset.oidx);
          if (o === q.step2.answer) lbl.classList.add("is-correct");
          else if (o === a.s2 && !ok2) lbl.classList.add("is-wrong");
        });
        document.getElementById(`dgrade-${qIdx}-s2`).innerHTML = `<div class="explain-box" style="border-left-color:${ok2 ? "#059669" : "var(--uet-red)"};"><strong>${ok2 ? `✓ Đúng (+${q.step2.pts.toFixed(2)}đ)` : `✗ Sai (0đ) — Đáp án đúng: ${letters[q.step2.answer]}`}</strong><p style="margin:0.25rem 0 0;">${escapeHtml(q.step2.explain)}</p></div>`;

        // Step 3 (deterministic example check)
        const r3 = runTraceGrader(a.s3 || "", q.step3.grader);
        const p3 = Math.round(q.step3.pts * r3.ratio * 100) / 100;
        qEarned += p3;
        document.getElementById(`dgrade-${qIdx}-s3`).innerHTML = `
          <div class="autograde-card ${r3.ok ? "ag-full" : p3 > 0 ? "ag-partial" : "ag-zero"}">
            <div class="ag-head"><strong>🤖 Tự chấm ví dụ: ${p3.toFixed(2)} / ${q.step3.pts.toFixed(2)}đ</strong></div>
            <p style="margin:0 0 0.35rem;font-size:0.89rem;">${escapeHtml(r3.msg)}</p>
            <p style="margin:0;font-size:0.86rem;color:var(--text-secondary);"><strong>Giải thích:</strong> ${escapeHtml(q.step3.explain)}</p>
          </div>`;

        // Step 4 (strict multi-group Java / C++ / Python / Pseudocode check)
        const r4 = window.DSA_GRADER.gradeDesignPseudo(a.s4 || "", q.step4.pseudoSpec);
        const p4 = Math.round(q.step4.pts * r4.ratio * 100) / 100;
        qEarned += p4;
        document.getElementById(`dgrade-${qIdx}-s4`).innerHTML = renderPseudoGradeCard(r4, p4, q.step4.pts, q.step4.modelPseudo);
        designEarned += qEarned;
      }

      results.push({ earned: Math.round(qEarned * 100) / 100, max: q.pts });
    });

    const total = Math.round((theoryEarned + traceEarned + designEarned) * 100) / 100;
    const elapsed = dExamCurrent.minutes * 60 - dExamSeconds;

    if (!dExamCurrent.isRandom) {
      const prev = dState.examBestScores[dExamCurrent.id];
      if (typeof prev !== "number" || total > prev) {
        dState.examBestScores[dExamCurrent.id] = total;
        saveDState();
      }
    } else {
      dState.examRandomHistory.unshift({ code: dExamCurrent.code, min: dExamCurrent.minutes, score: total });
      dState.examRandomHistory = dState.examRandomHistory.slice(0, 8);
      saveDState();
    }

    let verdict = "Cần xem kỹ phần sai (đặc biệt các câu chạy tay & Đúng/Sai) rồi làm lại đề này nhé!";
    if (total >= 8.5) verdict = "Xuất sắc! Đủ chắc tay đạt A/A+ kỳ thi CTDL&amp;GT UET!";
    else if (total >= 7.0) verdict = "Khá chắc! Vá nốt vài bẫy lý thuyết hoặc bước chạy tay là lên 8.5+ ngay.";
    else if (total >= 5.0) verdict = "Qua mốc an toàn, hãy luyện thêm ở Phòng Mô Phỏng & Luyện Trắc Nghiệm để tăng tốc.";

    const banner = document.getElementById("dexam-result-banner");
    banner.style.display = "block";
    banner.innerHTML = `
      <div class="score-summary-card">
        <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:0.5rem;">
          <h3 style="margin:0;color:var(--uet-navy);">📊 Kết Quả Tự Chấm Chuẩn Xác — ${escapeHtml(dExamCurrent.code)}</h3>
          <span class="pill ${total >= 8 ? "pill-ok" : total >= 5 ? "pill-warn" : "pill-red"}">${total.toFixed(2)} / 10.0 điểm</span>
        </div>
        <p style="margin:0.4rem 0 0;color:var(--text-secondary);font-size:0.92rem;">${verdict}</p>
        <div class="score-grid">
          <div class="score-tile">
            <div class="score-val" id="dexam-total-num" style="color:${total >= 8 ? "var(--ok-text)" : total >= 5 ? "var(--warn-text)" : "var(--uet-red)"};">${total.toFixed(2)}</div>
            <div class="score-label">Tổng điểm / 10.0</div>
          </div>
          <div class="score-tile">
            <div class="score-val">${theoryEarned.toFixed(2)} / ${theoryMax.toFixed(1)}</div>
            <div class="score-label">Phần I: Nhớ, Hiểu &amp; Mã ngắn (C1–C6)</div>
          </div>
          <div class="score-tile">
            <div class="score-val">${traceEarned.toFixed(2)} / ${traceMax.toFixed(1)}</div>
            <div class="score-label">Phần II: Chạy tay CTDL &amp; Đồ thị (C7–C10)</div>
          </div>
          <div class="score-tile">
            <div class="score-val">${designEarned.toFixed(2)} / ${designMax.toFixed(1)}</div>
            <div class="score-label">Phần III: 2 Bài Ứng dụng (C11–C12) · ${formatMMSS(elapsed)}</div>
          </div>
        </div>
        <div style="display:flex;flex-wrap:wrap;gap:0.5rem;">
          <button type="button" class="btn btn-primary btn-sm" id="btn-dexam-retry">↺ Làm lại đề này</button>
          <button type="button" class="btn btn-secondary btn-sm" id="btn-dexam-back">← Về sảnh chọn đề khác</button>
        </div>
      </div>
    `;
    document.getElementById("btn-dexam-retry").addEventListener("click", () => startDExam(Object.assign({}, dExamCurrent)));
    document.getElementById("btn-dexam-back").addEventListener("click", exitDExamToLobby);
    if (window.UET_STUDY_SHELL && window.UET_STUDY_SHELL.animateNumber) {
      window.UET_STUDY_SHELL.animateNumber(document.getElementById("dexam-total-num"), total, 2);
    }

    updateDExamPalette(results);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function startDExam(examObj) {
    dExamCurrent = examObj;
    dExamAnswers = {};
    dExamFlags = {};
    dExamGraded = false;
    dExamSeconds = examObj.minutes * 60;
    dExamPaused = false;

    document.getElementById("dexam-lobby").style.display = "none";
    document.getElementById("dexam-active").style.display = "block";
    document.getElementById("dexam-result-banner").style.display = "none";
    document.getElementById("dexam-active-title").textContent = examObj.title;
    document.getElementById("dexam-active-subtitle").textContent = examObj.subtitle;
    document.getElementById("btn-dexam-submit").disabled = false;
    const btnP = document.getElementById("btn-dexam-pause");
    btnP.disabled = false;
    btnP.textContent = "Tạm dừng";

    renderDExamQuestions();
    updateDExamPalette();
    startDExamTimer();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function exitDExamToLobby() {
    if (!dExamGraded && dExamCurrent && Object.keys(dExamAnswers).length > 0) {
      if (!confirm("Bạn đang làm dở bài thi — chắc chắn quay về sảnh đề?")) return;
    }
    stopDExamTimer();
    dExamCurrent = null;
    document.getElementById("dexam-active").style.display = "none";
    document.getElementById("dexam-lobby").style.display = "block";
    renderDExamLobby();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function initDExamRoom() {
    const selMin = document.getElementById("drand-minutes");
    if (selMin) {
      selMin.addEventListener("change", () => {
        dState.examMinutes = Number(selMin.value) || 90;
        saveDState();
        renderDExamLobby();
      });
    }
    const btnRand = document.getElementById("btn-start-drand-exam");
    if (btnRand) btnRand.addEventListener("click", buildRandomDExam);

    const btnPal = document.getElementById("btn-toggle-dexam-palette");
    const pal = document.getElementById("dexam-palette");
    if (btnPal && pal) {
      btnPal.addEventListener("click", () => {
        const open = pal.classList.toggle("mobile-open");
        btnPal.setAttribute("aria-expanded", String(open));
      });
    }
    document.getElementById("btn-dexam-pause").addEventListener("click", () => {
      if (dExamGraded) return;
      dExamPaused = !dExamPaused;
      document.getElementById("btn-dexam-pause").textContent = dExamPaused ? "Tiếp tục" : "Tạm dừng";
    });
    document.getElementById("btn-dexam-submit").addEventListener("click", () => gradeDExam(false));
    document.getElementById("btn-dexam-exit").addEventListener("click", exitDExamToLobby);

    renderDExamLobby();
  }

  // ==================== TAB 4: 4 INTERACTIVE DSA VISUALIZERS ====================
  function runDSortLab() {
    const alg = document.getElementById("dlab-sort-alg").value;
    const raw = document.getElementById("dlab-sort-arr").value;
    const out = document.getElementById("dlab-sort-out");
    const nums = (raw.match(/-?\d+/g) || []).map(Number).slice(0, 16);
    if (nums.length < 2) {
      out.innerHTML = `<p style="color:var(--uet-red);margin:0;">Nhập ít nhất 2 số nguyên (cách nhau bằng dấu phẩy).</p>`;
      return;
    }

    const a = nums.slice();
    const steps = [];
    let cmps = 0, swaps = 0;

    if (alg === "selection") {
      for (let i = 0; i < a.length; i++) {
        let minIdx = i;
        for (let j = i + 1; j < a.length; j++) {
          cmps++;
          if (a[j] < a[minIdx]) minIdx = j;
        }
        const swapped = `${a[i]} ↔ ${a[minIdx]}`;
        const tmp = a[i]; a[i] = a[minIdx]; a[minIdx] = tmp; swaps++;
        steps.push({ step: `i = ${i}`, action: `min = ${a[i]} (đổi ${swapped})`, arr: a.slice() });
      }
    } else if (alg === "insertion") {
      for (let i = 1; i < a.length; i++) {
        const val = a[i];
        let moved = 0;
        for (let j = i; j > 0; j--) {
          cmps++;
          if (a[j] < a[j - 1]) {
            const tmp = a[j]; a[j] = a[j - 1]; a[j - 1] = tmp;
            swaps++; moved++;
          } else break;
        }
        steps.push({ step: `i = ${i}`, action: `Chèn ${val} (trượt trái ${moved} lần)`, arr: a.slice() });
      }
    } else if (alg === "quick-partition") {
      const pivot = a[0];
      let i = 0, j = a.length;
      let iter = 1;
      while (true) {
        while (++i < a.length) { cmps++; if (!(a[i] < pivot)) break; }
        while (--j > 0) { cmps++; if (!(pivot < a[j])) break; }
        if (i >= j) break;
        const msg = `i=${i} (${a[i]}) ↔ j=${j} (${a[j]})`;
        const tmp = a[i]; a[i] = a[j]; a[j] = tmp; swaps++;
        steps.push({ step: `Lần ${iter++}`, action: `Đổi chỗ ${msg}`, arr: a.slice() });
      }
      const finMsg = `i≥j → Đổi chốt a[0]=${a[0]} ↔ a[${j}]=${a[j]}`;
      const tmp = a[0]; a[0] = a[j]; a[j] = tmp; swaps++;
      steps.push({ step: `Kết thúc`, action: finMsg + ` (chốt chốt vị trí #${j})`, arr: a.slice() });
    } else {
      // Heapsort (1-indexed simulation)
      const pq = [null].concat(a);
      let N = a.length;
      function sink(k, n) {
        while (2 * k <= n) {
          let j = 2 * k;
          if (j < n) { cmps++; if (pq[j] < pq[j + 1]) j++; }
          cmps++;
          if (!(pq[k] < pq[j])) break;
          const t = pq[k]; pq[k] = pq[j]; pq[j] = t; swaps++;
          k = j;
        }
      }
      for (let k = Math.floor(N / 2); k >= 1; k--) sink(k, N);
      steps.push({ step: "Pha 1 (Heapify)", action: "Xây Max-Heap bottom-up O(N)", arr: pq.slice(1) });
      let n = N;
      while (n > 1) {
        const mx = pq[1];
        const t = pq[1]; pq[1] = pq[n]; pq[n] = t; swaps++;
        n--;
        sink(1, n);
        steps.push({ step: `Đẩy max=${mx}`, action: `Chốt vị trí #${n} · sink(1) trên ${n} phần tử`, arr: pq.slice(1) });
      }
    }

    const rows = steps
      .map((s) => `<tr><td><strong>${escapeHtml(s.step)}</strong></td><td>${escapeHtml(s.action)}</td><td><code>[${s.arr.join(", ")}]</code></td></tr>`)
      .join("");
    out.innerHTML = `
      <div style="margin-bottom:0.5rem;display:flex;flex-wrap:wrap;gap:0.45rem;">
        <span class="pill pill-navy">Số phần tử N = ${nums.length}</span>
        <span class="pill pill-warn">So sánh: ${cmps}</span>
        <span class="pill pill-ok">Đổi chỗ: ${swaps}</span>
      </div>
      <div class="table-wrap"><table class="ex-tbl">
        <thead><tr><th>Bước</th><th>Thao tác</th><th>Trạng thái mảng</th></tr></thead>
        <tbody>${rows}</tbody>
      </table></div>
    `;
  }

  let labHeap = [7, 6, 5, 2, 4, 3];

  function renderDHeapBSTLab(msg) {
    const out = document.getElementById("dlab-hb-out");
    const keys = (document.getElementById("dlab-bst-keys").value.match(/-?\d+/g) || []).map(Number).slice(0, 20);
    const delVal = document.getElementById("dlab-bst-del").value.trim();
    const delKeys = /^-?\d+$/.test(delVal) ? [Number(delVal)] : [];

    const G = window.DSA_GRADER;
    const root = G.buildBST(keys, delKeys, false);
    const pre = G.bstTraverse(root, "preorder");
    const ino = G.bstTraverse(root, "inorder");
    const post = G.bstTraverse(root, "postorder");
    const lvl = G.bstTraverse(root, "level");

    // Heap parent-children visual table
    const heapRows = labHeap
      .map((v, i) => {
        const k = i + 1;
        const p = k > 1 ? labHeap[Math.floor(k / 2) - 1] : "— (Gốc)";
        const l = 2 * k <= labHeap.length ? labHeap[2 * k - 1] : "—";
        const r = 2 * k + 1 <= labHeap.length ? labHeap[2 * k] : "—";
        return `<tr><td><strong>#${k}</strong></td><td class="cell-hi"><strong>${v}</strong></td><td>${p}</td><td>${l}</td><td>${r}</td></tr>`;
      })
      .join("");

    out.innerHTML = `
      <div class="ex-row">
        <div class="ex-card ex-ok" style="flex:1 1 300px;">
          <div class="ex-card-title">Binary Max-Heap (1-indexed · N = ${labHeap.length})</div>
          ${msg ? `<p class="ex-note" style="margin:0 0 0.45rem;color:var(--ok-text);font-weight:600;">${escapeHtml(msg)}</p>` : ""}
          <p style="margin:0 0 0.45rem;">Mảng: <code class="inline-code">[ ${labHeap.join(", ")} ]</code></p>
          <div class="table-wrap"><table class="ex-tbl">
            <thead><tr><th>Idx k</th><th>Giá trị</th><th>Cha (k/2)</th><th>Trái (2k)</th><th>Phải (2k+1)</th></tr></thead>
            <tbody>${heapRows}</tbody>
          </table></div>
        </div>
        <div class="ex-card" style="flex:1 1 300px;">
          <div class="ex-card-title">Cây Tìm Kiếm Nhị Phân (BST${delKeys.length ? ` · đã xóa ${delKeys[0]}` : ""})</div>
          <p style="margin:0.2rem 0;font-size:0.86rem;">
            • <strong>Preorder (Gốc–Trái–Phải):</strong> <code>${pre.join(", ") || "rỗng"}</code><br/>
            • <strong>Inorder (Tăng dần):</strong> <code>${ino.join(", ") || "rỗng"}</code><br/>
            • <strong>Postorder (Trái–Phải–Gốc):</strong> <code>${post.join(", ") || "rỗng"}</code><br/>
            • <strong>Level-order (Từng tầng):</strong> <code>${lvl.join(", ") || "rỗng"}</code>
          </p>
        </div>
      </div>
    `;
  }

  function runDHashLab() {
    const M = Math.max(3, Math.min(23, Number(document.getElementById("dlab-hash-m").value) || 11));
    const keys = (document.getElementById("dlab-hash-keys").value.match(/-?\d+/g) || []).map(Number).slice(0, 25);
    const out = document.getElementById("dlab-hash-out");
    if (!keys.length) { out.innerHTML = `<p style="color:var(--uet-red);">Nhập ít nhất 1 khóa nguyên.</p>`; return; }

    const buckets = Array.from({ length: M }, () => []);
    keys.forEach((k) => buckets[((k % M) + M) % M].push(k));
    const maxChain = Math.max(...buckets.map((b) => b.length));

    const lp = new Array(M).fill(null);
    const shifts = new Array(M).fill(0);
    let overflow = 0;
    keys.forEach((k) => {
      let i = ((k % M) + M) % M, step = 0;
      while (lp[i] !== null && step < M) { i = (i + 1) % M; step++; }
      if (step < M) { lp[i] = k; shifts[i] = step; }
      else overflow++;
    });

    const alpha = (keys.length / M).toFixed(2);
    const rows = Array.from({ length: M }, (_, i) => {
      const ch = buckets[i].length ? buckets[i].join(" → ") : "∅";
      const lpCell = lp[i] !== null ? `<strong>${lp[i]}</strong>${shifts[i] > 0 ? ` <span style="color:var(--uet-red);font-size:0.78rem;">(+${shifts[i]})</span>` : ""}` : "∅";
      return `<tr><td><strong>Ô ${i}</strong></td><td><code>${ch}</code></td><td>${lpCell}</td></tr>`;
    }).join("");

    out.innerHTML = `
      <div style="margin-bottom:0.5rem;display:flex;flex-wrap:wrap;gap:0.45rem;">
        <span class="pill pill-navy">N = ${keys.length} khóa · M = ${M}</span>
        <span class="pill ${Number(alpha) <= 0.5 ? "pill-ok" : "pill-red"}">Hệ số tải α = N/M = ${alpha} ${Number(alpha) > 0.5 ? "(Linear Probing nên resize!)" : "(Lý tưởng ≤ 0.5 ✓)"}</span>
        <span class="pill pill-warn">Chuỗi dài nhất (Chaining): ${maxChain}</span>
        ${overflow ? `<span class="pill pill-red">Linear Probing đầy tràn ${overflow} khóa!</span>` : ""}
      </div>
      <div class="table-wrap"><table class="ex-tbl">
        <thead><tr><th>Chỉ số h(k)=k mod ${M}</th><th>Separate Chaining (Chuỗi tách biệt)</th><th>Linear Probing (+số bước trượt)</th></tr></thead>
        <tbody>${rows}</tbody>
      </table></div>
    `;
  }

  const GRAPH_PRESETS = {
    ck2: {
      src: "A",
      edges: "A B 4\nA C 2\nB C 1\nB D 5\nC D 8\nC E 10\nD E 2\nD F 6\nE F 3"
    },
    bai43: {
      src: "A",
      edges: "A B 7\nA C 6\nA D 9\nB C 2\nB E 5\nB F 10\nC D 12\nC G 1\nD G 14\nD H 20\nE F 4\nE H 13\nF G 3\nF H 8\nG H 16"
    },
    heli: {
      src: "0",
      edges: "0 3 1\n0 5 1\n1 2 1\n1 4 1\n1 5 1\n2 3 1\n2 4 1\n3 4 1\n3 5 1\n4 5 1"
    }
  };

  function runDGraphLab() {
    const rawEdges = document.getElementById("dlab-g-edges").value.trim().split(/\n+/);
    const src = (document.getElementById("dlab-g-src").value || "").trim().toUpperCase();
    const out = document.getElementById("dlab-g-out");

    const vSet = new Set();
    const edges = [];
    rawEdges.forEach((line) => {
      const parts = line.trim().split(/[\s,;]+/);
      if (parts.length >= 2) {
        const u = parts[0].toUpperCase(), v = parts[1].toUpperCase();
        const w = parts.length >= 3 && !Number.isNaN(Number(parts[2])) ? Number(parts[2]) : 1;
        vSet.add(u); vSet.add(v);
        edges.push([u, v, w]);
      }
    });
    const verts = Array.from(vSet).sort();
    if (!verts.length) { out.innerHTML = `<p style="color:var(--uet-red);">Nhập ít nhất 1 cạnh (dạng: u v w).</p>`; return; }
    const start = vSet.has(src) ? src : verts[0];

    const adj = Object.fromEntries(verts.map((v) => [v, []]));
    edges.forEach(([u, v, w]) => { adj[u].push([v, w]); adj[v].push([u, w]); });
    verts.forEach((v) => adj[v].sort((a, b) => (a[0] < b[0] ? -1 : 1)));

    // BFS
    const bfsOrder = [], bfsVis = new Set([start]), q = [start];
    while (q.length) {
      const u = q.shift(); bfsOrder.push(u);
      adj[u].forEach(([to]) => { if (!bfsVis.has(to)) { bfsVis.add(to); q.push(to); } });
    }
    // DFS
    const dfsOrder = [], dfsVis = new Set();
    (function dfs(u) {
      dfsVis.add(u); dfsOrder.push(u);
      adj[u].forEach(([to]) => { if (!dfsVis.has(to)) dfs(to); });
    })(start);

    // Kruskal MST
    const idx = Object.fromEntries(verts.map((v, i) => [v, i]));
    const par = verts.map((_, i) => i);
    const find = (x) => (par[x] === x ? x : (par[x] = find(par[x])));
    const mstEdges = [];
    let mstTot = 0;
    edges.slice().sort((a, b) => a[2] - b[2]).forEach(([u, v, w]) => {
      const ru = find(idx[u]), rv = find(idx[v]);
      if (ru !== rv) { par[ru] = rv; mstEdges.push(`${u}–${v} (${w})`); mstTot += w; }
    });

    // Dijkstra
    const dist = Object.fromEntries(verts.map((v) => [v, Infinity]));
    const prev = {};
    dist[start] = 0;
    const settled = new Set();
    while (settled.size < verts.length) {
      let best = null;
      verts.forEach((v) => { if (!settled.has(v) && (best === null || dist[v] < dist[best])) best = v; });
      if (best === null || dist[best] === Infinity) break;
      settled.add(best);
      adj[best].forEach(([to, w]) => {
        if (w >= 0 && dist[best] + w < dist[to]) { dist[to] = dist[best] + w; prev[to] = best; }
      });
    }

    const dRows = verts
      .map((v) => {
        let path = "—";
        if (dist[v] < Infinity) {
          const p = [v]; let cur = v;
          while (prev[cur]) { cur = prev[cur]; p.push(cur); }
          path = p.reverse().join(" → ");
        }
        return `<tr><td><strong>${v}</strong></td><td class="cell-hi"><strong>${dist[v] === Infinity ? "∞" : dist[v]}</strong></td><td><code>${path}</code></td></tr>`;
      })
      .join("");

    out.innerHTML = `
      <div class="ex-row">
        <div class="ex-card" style="flex:1 1 280px;">
          <div class="ex-card-title">Duyệt BFS/DFS &amp; Kruskal MST (${verts.length} đỉnh, ${edges.length} cạnh)</div>
          <p style="margin:0.2rem 0;font-size:0.87rem;">
            • <strong>BFS(${start}):</strong> <code>${bfsOrder.join(" → ")}</code><br/>
            • <strong>DFS(${start}):</strong> <code>${dfsOrder.join(" → ")}</code><br/>
            • <strong>Kruskal MST (${mstEdges.length} cạnh · tổng = ${mstTot}):</strong><br/>
              <code>${mstEdges.join(", ")}</code>
          </p>
        </div>
        <div class="ex-card ex-ok" style="flex:1 1 320px;">
          <div class="ex-card-title">Dijkstra đường đi ngắn nhất từ ${start}</div>
          <div class="table-wrap"><table class="ex-tbl">
            <thead><tr><th>Đỉnh</th><th>distTo[]</th><th>Đường đi ngắn nhất</th></tr></thead>
            <tbody>${dRows}</tbody>
          </table></div>
        </div>
      </div>
    `;
  }

  function initDLab() {
    document.getElementById("dlab-btn-sort").addEventListener("click", runDSortLab);
    document.getElementById("dlab-sort-alg").addEventListener("change", runDSortLab);
    runDSortLab();

    document.getElementById("dlab-btn-h-ins").addEventListener("click", () => {
      const v = Number(document.getElementById("dlab-heap-val").value);
      if (Number.isNaN(v)) return;
      labHeap.push(v);
      let k = labHeap.length;
      while (k > 1 && labHeap[Math.floor(k / 2) - 1] < labHeap[k - 1]) {
        const p = Math.floor(k / 2);
        const tmp = labHeap[p - 1]; labHeap[p - 1] = labHeap[k - 1]; labHeap[k - 1] = tmp;
        k = p;
      }
      renderDHeapBSTLab(`Đã insert(${v}) và swim() thành công!`);
    });
    document.getElementById("dlab-btn-h-del").addEventListener("click", () => {
      if (!labHeap.length) return;
      const mx = labHeap[0];
      const last = labHeap.pop();
      if (labHeap.length) {
        labHeap[0] = last;
        let k = 1, N = labHeap.length;
        while (2 * k <= N) {
          let j = 2 * k;
          if (j < N && labHeap[j - 1] < labHeap[j]) j++;
          if (!(labHeap[k - 1] < labHeap[j - 1])) break;
          const tmp = labHeap[k - 1]; labHeap[k - 1] = labHeap[j - 1]; labHeap[j - 1] = tmp;
          k = j;
        }
      }
      renderDHeapBSTLab(`Đã delMax() lấy ra ${mx} và sink(1) thành công!`);
    });
    document.getElementById("dlab-btn-h-reset").addEventListener("click", () => {
      labHeap = [7, 6, 5, 2, 4, 3];
      renderDHeapBSTLab("Đã đặt lại Heap mẫu [7, 6, 5, 2, 4, 3].");
    });
    document.getElementById("dlab-btn-bst").addEventListener("click", () => renderDHeapBSTLab(""));
    renderDHeapBSTLab("");

    document.getElementById("dlab-btn-hash").addEventListener("click", runDHashLab);
    runDHashLab();

    document.getElementById("dlab-btn-graph").addEventListener("click", runDGraphLab);
    document.querySelectorAll(".dlab-g-preset").forEach((b) => {
      b.addEventListener("click", () => {
        const pr = GRAPH_PRESETS[b.dataset.preset];
        if (!pr) return;
        document.getElementById("dlab-g-edges").value = pr.edges;
        document.getElementById("dlab-g-src").value = pr.src;
        runDGraphLab();
      });
    });
    runDGraphLab();
  }

  // ==================== TAB 5: DSA CHEATSHEET ====================
  let dcsMode = "tables";
  let dcsQuery = "";

  function renderDCheatsheet() {
    const wrap = document.getElementById("dcs-content");
    const data = window.DSA_CHEATSHEET;
    if (!wrap || !data) return;
    const q = foldVi(dcsQuery.trim());

    if (dcsMode === "tables") {
      const items = data.tables.filter((s) => !q || foldVi(s.tag + " " + s.title + " " + s.html).includes(q));
      wrap.innerHTML = items.length
        ? items.map((s) => `<div class="card"><span class="pill pill-navy">${escapeHtml(s.tag)}</span><h3 style="margin-top:0.45rem;">${escapeHtml(s.title)}</h3>${s.html}</div>`).join("")
        : `<div class="card"><p style="margin:0;">Không tìm thấy bảng nào khớp "${escapeHtml(dcsQuery)}".</p></div>`;
      return;
    }

    if (dcsMode === "templates") {
      const items = data.templates.filter((t) => !q || foldVi(t.num + " " + t.tag + " " + t.keyword + " " + t.template + " " + t.trap).includes(q));
      wrap.innerHTML = items.length
        ? items
            .map((t) => `
              <div class="tip-card sql-tip">
                <div class="tip-head">
                  <span class="pill pill-ok">${escapeHtml(t.num)}</span>
                  <span class="pill pill-warn">${escapeHtml(t.tag)}</span>
                  <strong style="color:var(--uet-navy);">${escapeHtml(t.keyword)}</strong>
                </div>
                <pre class="x-py-box" style="margin:0.45rem 0;">${escapeHtml(t.template)}</pre>
                <div class="tip-trap"><strong>⚠️ Bẫy hay mất điểm:</strong> ${escapeHtml(t.trap)}</div>
              </div>`)
            .join("")
        : `<div class="card"><p style="margin:0;">Không tìm thấy mẫu ứng dụng khớp "${escapeHtml(dcsQuery)}".</p></div>`;
      return;
    }

    const items = data.traps.filter((t) => !q || foldVi(t.num + " " + t.title + " " + t.body).includes(q));
    wrap.innerHTML = items.length
      ? items
          .map((t) => `
            <div class="callout callout-trap" style="margin:0 0 0.75rem;">
              <div class="callout-title"><span class="pill pill-red" style="margin-right:0.35rem;">${escapeHtml(t.num)}</span> ${escapeHtml(t.title)}</div>
              <p style="margin:0.25rem 0 0;">${escapeHtml(t.body)}</p>
            </div>`)
          .join("")
      : `<div class="card"><p style="margin:0;">Không tìm thấy bẫy nào khớp "${escapeHtml(dcsQuery)}".</p></div>`;
  }

  function initDCheatsheet() {
    document.querySelectorAll(".dcs-tab").forEach((btn) => {
      btn.addEventListener("click", () => {
        dcsMode = btn.dataset.dcs;
        document.querySelectorAll(".dcs-tab").forEach((b) => {
          b.className = "btn btn-sm dcs-tab " + (b.dataset.dcs === dcsMode ? "btn-primary" : "btn-secondary");
        });
        renderDCheatsheet();
      });
    });
    const inp = document.getElementById("dcs-search");
    if (inp) inp.addEventListener("input", () => { dcsQuery = inp.value; renderDCheatsheet(); });
    renderDCheatsheet();
  }

  // ==================== BOOTSTRAP PUBLIC API ====================
  function ensureInit() {
    if (initialized) return;
    initialized = true;

    document.querySelectorAll("#nav-tabs-dsa .dnav-tab").forEach((tab) => {
      tab.addEventListener("click", () => switchDView(tab.dataset.dview));
    });
    const btnTog = document.getElementById("btn-toggle-dlesson-nav");
    const sb = document.getElementById("d-lecture-sidebar");
    if (btnTog && sb) {
      btnTog.addEventListener("click", () => {
        const open = sb.classList.toggle("drawer-open");
        btnTog.setAttribute("aria-expanded", String(open));
      });
    }

    renderDLesson(dState.lastLessonId);
    initDQuizRoom();
    initDExamRoom();
    initDLab();
    initDCheatsheet();
  }

  function resetAll() {
    stopDExamTimer();
    dExamCurrent = null;
    dState = {
      completedLessons: [],
      lastLessonId: (window.DSA_LECTURES && window.DSA_LECTURES[0] && window.DSA_LECTURES[0].id) || "d-b1",
      quizStats: {},
      quizStreak: 0,
      examBestScores: {},
      examRandomHistory: [],
      examMinutes: 90
    };
    saveDState();
    if (initialized) {
      const act = document.getElementById("dexam-active");
      const lob = document.getElementById("dexam-lobby");
      if (act) act.style.display = "none";
      if (lob) lob.style.display = "block";
      renderDLesson(dState.lastLessonId);
      updateDQuizStatsBar();
      updateDQuizPoolHint();
      startDQuizSession(true);
      renderDExamLobby();
    }
  }

  window.DSA_APP = { ensureInit, resetAll, switchDView };
})();
