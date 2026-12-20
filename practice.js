/* ============================================================================
   practice.js — 2 Phòng Luyện Riêng Biệt cho Phòng Ôn Thi CSDL UET (INT2211)
   1. Phòng Luyện ĐSQH & SQL (48 bài thực chiến — chạy thử & chấm thật trên CSDL mẫu)
   2. Phòng Luyện Trắc Nghiệm (158 câu — Chọn 1, Chọn nhiều 0/4..4/4, Đúng/Sai + Ôn câu sai)
   ============================================================================ */

(function () {
  "use strict";

  const PRACTICE_STORAGE_KEY = "uet_csdl_practice_v1";

  const RA_SYMBOLS = ["σ", "π", "ρ", "←", "⋈", "⟕", "⟖", "⟗", "×", "∪", "∩", "−", "÷", "ℱ", "∧", "∨", "¬", "≠", "≤", "≥"];
  const SQL_SNIPPETS = ["SELECT ", "DISTINCT ", "FROM ", "INNER JOIN ", "LEFT JOIN ", "ON ", "WHERE ", "IS NULL", "IS NOT NULL", "GROUP BY ", "HAVING ", "ORDER BY ", "DESC", "LIMIT ", "NOT EXISTS ()"];

  const DB_LABELS = {
    sl_ra_s38: "Slide 38 · NHANVIEN – NV_DEAN",
    sl_ra_s56: "Slide 56 · SV – GV – LOP",
    sl_ra_s67: "Slide 67 · PHONGBAN – DDIEM_PHG",
    sl_ra_s83: "Slide 83 · SINHVIEN – LOP",
    sl_ra_s90: "Slide 90 · Gom nhóm ℱ",
    sl_sql_classic: "Slide TH2–TH4 · classicmodels",
    ra_congty: "ĐSQH · Công ty (Đề 01 / Slide 99)",
    ra_daotao: "ĐSQH · Quản lý Đào tạo (Đề 02)",
    ra_thuvien: "ĐSQH · Quản lý Thư viện (Đề 03)",
    ra_cungcap: "ĐSQH · Cung cấp Thiết bị (Đề 04)",
    ra_doitau: "ĐSQH · Đội tàu & Cảng (Đề 05)",
    ra_tuyensinh: "ĐSQH · Thi Tuyển sinh (Đề 06)",
    sql_classicmodels: "SQL · classicmodels (Đề 01, 03, 05)",
    sql_bikestore: "SQL · BIKE STORE (Đề 02, 04)",
    sql_benhvien: "SQL · Quản lý Bệnh viện (Đề 06)"
  };

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function formatInlineRich(str) {
    return escapeHtml(str).replace(/&lt;u&gt;(.*?)&lt;\/u&gt;/g, "<u>$1</u>");
  }

  function foldVi(str) {
    return String(str || "")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/đ/g, "d")
      .replace(/Đ/g, "D")
      .toLowerCase();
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

  function insertAtCursor(textarea, text) {
    const start = textarea.selectionStart;
    const end = textarea.selectionEnd;
    const before = textarea.value.substring(0, start);
    const after = textarea.value.substring(end);
    textarea.value = before + text + after;
    const newPos = start + text.length;
    textarea.selectionStart = textarea.selectionEnd = newPos;
    textarea.focus();
    textarea.dispatchEvent(new Event("input", { bubbles: true }));
  }

  // -------------------- Persistence --------------------
  function loadPracticeState() {
    try {
      const raw = localStorage.getItem(PRACTICE_STORAGE_KEY);
      if (raw) {
        const p = JSON.parse(raw);
        return {
          codeDrafts: p.codeDrafts || {},
          codeResults: p.codeResults || {},   // id -> { passed, bestScore, maxScore }
          lastCodeId: p.lastCodeId || null,
          mcqHistory: p.mcqHistory || {},     // uid -> { attempts, right, lastOk }
          mcqStreak: Number(p.mcqStreak || 0)
        };
      }
    } catch (_) {
      // ignore storage errors
    }
    return {
      codeDrafts: {},
      codeResults: {},
      lastCodeId: null,
      mcqHistory: {},
      mcqStreak: 0
    };
  }

  let pState = loadPracticeState();

  function savePracticeState() {
    try {
      localStorage.setItem(PRACTICE_STORAGE_KEY, JSON.stringify(pState));
    } catch (_) {
      // ignore
    }
  }

  // ============================================================================
  // 1. PHÒNG LUYỆN ĐSQH & SQL (48 BÀI TỰ LUẬN THỰC CHIẾN)
  // ============================================================================
  let CODE_BANK = [];
  const pcRuntime = {
    sourceFilter: "all", // "all" | "slide" | "exam"
    filtered: [],
    activeId: null,
    lastGrade: {} // id -> latest gradeEssay result in current session
  };

  function buildCodeBank() {
    const slides = window.SLIDE_CODE_EXERCISES || [];
    const exams = window.EXAMS_DATA || [];
    const specs = window.ESSAY_QUESTION_SPECS || {};
    const list = [];

    // 1. 38 Slide Exercises FIRST so students can drill slide exercises right away!
    slides.forEach((ex) => {
      list.push({
        ...ex,
        source: "slide",
        examId: "slide",
        examLabel: ex.slideTag || "Bài tập Slide",
        dbLabel: ex.dbLabel || DB_LABELS[ex.dbKey] || ex.dbKey,
        searchBlob: foldVi(`${ex.id} ${ex.code} ${ex.slideTag || ""} ${ex.prompt} ${ex.note || ""} ${ex.dbLabel || ""} slide`)
      });
    });

    // 2. 48 Exam Essay Problems
    exams.forEach((ex, exIdx) => {
      const examLabel = `Đề ${String(exIdx + 1).padStart(2, "0")}`;
      (ex.essay || []).forEach((q) => {
        const spec = specs[q.id] || null;
        const dbKey = spec ? spec.db : (q.type === "ra" ? "ra_congty" : "sql_classicmodels");
        list.push({
          ...q,
          source: "exam",
          examId: ex.id,
          examLabel,
          dbKey,
          dbLabel: DB_LABELS[dbKey] || dbKey,
          schemaHtml: q.type === "ra" ? ex.raSchemaHtml : ex.sqlSchemaHtml,
          searchBlob: foldVi(`${q.id} ${q.code} ${q.prompt} ${q.note || ""} ${DB_LABELS[dbKey] || ""} ${examLabel}`)
        });
      });
    });

    CODE_BANK = list;
  }

  function renderMiniTableHtml(title, tableObj, maxRows) {
    if (!tableObj) return "";
    const lim = maxRows || 6;
    const fmt = window.ESSAY_GRADER && window.ESSAY_GRADER.formatCell
      ? window.ESSAY_GRADER.formatCell
      : (v) => (v === null || v === undefined ? "NULL" : String(v));
    const headHtml = tableObj.cols.map((c) => `<th>${escapeHtml(c)}</th>`).join("");
    const bodyRows = tableObj.rows.slice(0, lim);
    const bodyHtml = bodyRows.length
      ? bodyRows.map((r) => `<tr>${r.map((v) => `<td>${escapeHtml(fmt(v))}</td>`).join("")}</tr>`).join("")
      : `<tr><td colspan="${Math.max(1, tableObj.cols.length)}" style="text-align:center;color:var(--text-muted);font-style:italic;">(0 dòng — rỗng)</td></tr>`;
    const moreNote = tableObj.rows.length > lim
      ? `<div class="ag-more-note">... và còn ${tableObj.rows.length - lim} dòng nữa</div>`
      : "";
    return `
      <div class="ag-diff-col">
        <div class="ag-diff-title">${escapeHtml(title)} (${tableObj.rows.length} dòng)</div>
        <div class="table-wrap">
          <table class="ag-mini-table">
            <thead><tr>${headHtml}</tr></thead>
            <tbody>${bodyHtml}</tbody>
          </table>
        </div>
        ${moreNote}
      </div>`;
  }

  function renderSampleDbTablesHtml(dbKey) {
    const dbs = window.ESSAY_TEST_DBS || {};
    const db = dbs[dbKey];
    if (!db) return "";
    const fmt = window.ESSAY_GRADER && window.ESSAY_GRADER.formatCell
      ? window.ESSAY_GRADER.formatCell
      : (v) => (v === null || v === undefined ? "NULL" : String(v));
    const cards = Object.entries(db).map(([tblName, def]) => {
      const showRows = def.rows.slice(0, 6);
      const head = def.cols.map((c) => `<th>${escapeHtml(c)}</th>`).join("");
      const body = showRows
        .map((r) => `<tr>${r.map((v) => `<td class="${v === null || v === undefined ? "cell-null" : ""}">${escapeHtml(fmt(v))}</td>`).join("")}</tr>`)
        .join("");
      const more = def.rows.length > 6 ? `<p class="ex-note">... tổng cộng ${def.rows.length} dòng trong CSDL chấm thử.</p>` : "";
      return `
        <div class="ex-card">
          <div class="ex-card-title">${escapeHtml(tblName)} <span class="ex-meta">${def.rows.length} dòng</span></div>
          <div class="table-wrap">
            <table class="ex-tbl">
              <thead><tr>${head}</tr></thead>
              <tbody>${body}</tbody>
            </table>
          </div>
          ${more}
        </div>`;
    });
    return `<div class="ex-row">${cards.join("")}</div>`;
  }

  function updateCodeStats() {
    const doneEl = document.getElementById("pc-done-text");
    if (!doneEl) return;
    let totalPassed = 0, raPassed = 0, sqlPassed = 0, slidePassed = 0;
    const raTotal = CODE_BANK.filter((q) => q.type === "ra").length;
    const sqlTotal = CODE_BANK.filter((q) => q.type === "sql").length;
    const slideTotal = CODE_BANK.filter((q) => q.source === "slide").length;

    CODE_BANK.forEach((q) => {
      if (pState.codeResults[q.id] && pState.codeResults[q.id].passed) {
        totalPassed++;
        if (q.source === "slide") slidePassed++;
        if (q.type === "ra") raPassed++;
        else sqlPassed++;
      }
    });

    doneEl.textContent = `${totalPassed} / ${CODE_BANK.length} bài`;
    const slideEl = document.getElementById("pc-slide-stat");
    if (slideEl) slideEl.textContent = `📑 Slide: ${slidePassed} / ${slideTotal}`;
    document.getElementById("pc-ra-stat").textContent = `ĐSQH: ${raPassed} / ${raTotal}`;
    document.getElementById("pc-sql-stat").textContent = `SQL: ${sqlPassed} / ${sqlTotal}`;
  }

  function applyCodeFilters(preserveSelection) {
    const typeVal = document.getElementById("pc-filter-type").value;
    const dbVal = document.getElementById("pc-filter-db").value;
    const statusVal = document.getElementById("pc-filter-status").value;
    const kw = foldVi(document.getElementById("pc-filter-search").value.trim());

    pcRuntime.filtered = CODE_BANK.filter((q) => {
      if (pcRuntime.sourceFilter !== "all" && q.source !== pcRuntime.sourceFilter) return false;
      if (typeVal !== "all" && q.type !== typeVal) return false;
      if (dbVal !== "all" && q.dbKey !== dbVal) return false;
      const res = pState.codeResults[q.id];
      const passed = !!(res && res.passed);
      if (statusVal === "passed" && !passed) return false;
      if (statusVal === "todo" && passed) return false;
      if (kw && !q.searchBlob.includes(kw)) return false;
      return true;
    });

    if (!preserveSelection || !pcRuntime.filtered.some((q) => q.id === pcRuntime.activeId)) {
      if (pState.lastCodeId && pcRuntime.filtered.some((q) => q.id === pState.lastCodeId)) {
        pcRuntime.activeId = pState.lastCodeId;
      } else {
        pcRuntime.activeId = pcRuntime.filtered.length ? pcRuntime.filtered[0].id : null;
      }
    }

    renderCodeProblemList();
    renderCodeWorkspace();
  }

  function renderCodeProblemList() {
    const listWrap = document.getElementById("pc-problem-list");
    const countEl = document.getElementById("pc-list-count");
    const mobileLabel = document.getElementById("pc-mobile-label");
    if (!listWrap) return;

    countEl.textContent = `Hiển thị ${pcRuntime.filtered.length} / ${CODE_BANK.length} bài`;
    const activeQ = pcRuntime.filtered.find((q) => q.id === pcRuntime.activeId);
    if (mobileLabel) {
      mobileLabel.textContent = activeQ
        ? `${activeQ.examLabel} · ${activeQ.code} (${pcRuntime.filtered.length} bài)`
        : `${pcRuntime.filtered.length} bài`;
    }

    if (!pcRuntime.filtered.length) {
      listWrap.innerHTML = `<div class="pc-empty-list">Không có bài nào khớp bộ lọc hiện tại. Em thử đổi bộ lọc nhé!</div>`;
      return;
    }

    listWrap.innerHTML = pcRuntime.filtered
      .map((q) => {
        const res = pState.codeResults[q.id];
        const passed = !!(res && res.passed);
        const attempted = !!(res && !res.passed);
        const isActive = q.id === pcRuntime.activeId;
        const badgeCls = passed ? "done" : attempted ? "tried" : "";
        const badgeSym = passed ? "✓" : attempted ? "!" : "";
        const shortPrompt = q.prompt.length > 74 ? q.prompt.slice(0, 72) + "…" : q.prompt;
        return `
          <button type="button" class="pc-item-btn ${isActive ? "active" : ""}" data-pid="${q.id}">
            <span class="lesson-status ${badgeCls}" aria-hidden="true">${badgeSym}</span>
            <span class="pc-item-body">
              <span class="pc-item-top">
                ${q.source === "slide" ? `<span class="pc-tag pc-tag-slide">Slide</span>` : ""}
                <span class="pc-tag ${q.type === "ra" ? "pc-tag-ra" : "pc-tag-sql"}">${q.type === "ra" ? "ĐSQH" : "SQL"}</span>
                <strong>${q.source === "slide" ? escapeHtml(q.code) : `${escapeHtml(q.examLabel)} · ${escapeHtml(q.code)}`}</strong>
                <span class="pc-pts">${q.points}đ</span>
              </span>
              <span class="pc-item-preview">${escapeHtml(shortPrompt)}</span>
            </span>
          </button>`;
      })
      .join("");

    listWrap.querySelectorAll(".pc-item-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        pcRuntime.activeId = btn.dataset.pid;
        pState.lastCodeId = pcRuntime.activeId;
        savePracticeState();
        renderCodeProblemList();
        renderCodeWorkspace();
        // Auto-collapse mobile drawer after choosing a problem
        const sidebar = document.getElementById("pc-sidebar");
        const toggleBtn = document.getElementById("btn-toggle-pc-list");
        if (sidebar && sidebar.classList.contains("drawer-open")) {
          sidebar.classList.remove("drawer-open");
          if (toggleBtn) toggleBtn.setAttribute("aria-expanded", "false");
        }
      });
    });
  }

  function renderCodeGradeBoxHtml(q, graded) {
    if (!graded) return "";
    if (graded.empty) {
      return `
        <div class="autograde-card ag-zero">
          <div class="ag-head"><strong>⚠️ Em chưa nhập câu truy vấn nào!</strong></div>
          <p style="margin:0;font-size:0.9rem;">Hãy gõ lời giải vào ô phía trên (có thể bấm nút ký hiệu để chèn nhanh) rồi bấm <strong>⚡ Chạy thử &amp; Chấm ngay</strong> nhé.</p>
        </div>`;
    }

    const agCls = graded.score >= q.points ? "ag-full" : graded.score > 0 ? "ag-partial" : "ag-zero";
    const agBadgeCls = graded.score >= q.points ? "pill-ok" : graded.score > 0 ? "pill-warn" : "pill-red";
    const passedCount = graded.checkedIndices.length;

    const agItemsHtml = graded.items
      .map(
        (it) => `
        <li class="${it.ok ? "ag-ok" : "ag-miss"}">
          <span>${it.ok ? "✓" : "✗"}</span>
          <span><strong>[${it.ok ? `+${it.pts}đ` : "0đ"}]</strong> ${escapeHtml(it.reason)}</span>
        </li>`
      )
      .join("");

    const trapsHtml = graded.traps.length
      ? `<div class="ag-traps">${graded.traps.map((t) => `<div>${escapeHtml(t)}</div>`).join("")}</div>`
      : "";

    let execHtml = "";
    if (graded.exec) {
      const exRes = graded.exec;
      const fmt = window.ESSAY_GRADER && window.ESSAY_GRADER.formatCell
        ? window.ESSAY_GRADER.formatCell
        : (v) => (v === null || v === undefined ? "NULL" : String(v));
      const execCls = exRes.status === "match" ? "ag-exec-ok" : "ag-exec-err";
      const execIcon = exRes.status === "match" ? "✅" : "❌";

      let diffQuickHtml = "";
      if (exRes.status === "mismatch" && exRes.reason === "wrong_rows") {
        const parts = [];
        if (exRes.extraRows && exRes.extraRows.length) {
          const sampleExtra = exRes.extraRows.slice(0, 3).map((r) => `(${r.map(fmt).join(", ")})`).join(" ; ");
          parts.push(`<div><strong>➕ Dòng dư / sai:</strong> <code>${escapeHtml(sampleExtra)}</code>${exRes.extraRows.length > 3 ? ` (+${exRes.extraRows.length - 3} dòng)` : ""}</div>`);
        }
        if (exRes.missingRows && exRes.missingRows.length) {
          const sampleMiss = exRes.missingRows.slice(0, 3).map((r) => `(${r.map(fmt).join(", ")})`).join(" ; ");
          parts.push(`<div><strong>➖ Dòng đúng bị thiếu:</strong> <code>${escapeHtml(sampleMiss)}</code>${exRes.missingRows.length > 3 ? ` (+${exRes.missingRows.length - 3} dòng)` : ""}</div>`);
        }
        if (parts.length) diffQuickHtml = `<div class="ag-diff-quick">${parts.join("")}</div>`;
      }

      let detailsHtml = "";
      if (exRes.status === "match" && exRes.actual) {
        detailsHtml = `
          <details class="ag-exec-details">
            <summary>Xem bảng kết quả bài em chạy ra (${exRes.actual.rows.length} dòng)</summary>
            <div class="ag-diff-grid single">${renderMiniTableHtml("Kết quả bài em chạy ra", exRes.actual, 8)}</div>
          </details>`;
      } else if (exRes.status === "mismatch" && exRes.actual && exRes.expected) {
        detailsHtml = `
          <details class="ag-exec-details" open>
            <summary>So sánh chi tiết: Bài em chạy ra vs Đáp án chuẩn</summary>
            <div class="ag-diff-grid">
              ${renderMiniTableHtml("Bài em chạy ra", exRes.actual, 6)}
              ${renderMiniTableHtml("Đáp án chuẩn cần ra", exRes.expected, 6)}
            </div>
          </details>`;
      }

      execHtml = `
        <div class="ag-exec-box ${execCls}">
          <div class="ag-exec-head"><strong>🧪 ${execIcon} ${escapeHtml(exRes.status === "error" ? "Lỗi cú pháp / chạy thử: " + exRes.msg : exRes.msg)}</strong></div>
          ${diffQuickHtml}
          ${detailsHtml}
        </div>`;
    }

    return `
      <div class="autograde-card ${agCls}">
        <div class="ag-head">
          <div style="display:flex;align-items:center;gap:0.5rem;flex-wrap:wrap;">
            <strong style="color:var(--uet-navy);">🤖 Kết quả chạy thử &amp; chấm tự động:</strong>
            <span class="pill ${agBadgeCls}">${graded.score.toFixed(2)} / ${q.points}đ (${passedCount}/${q.rubric.length} ý đạt)</span>
          </div>
        </div>
        ${execHtml}
        <ul class="ag-list">${agItemsHtml}</ul>
        ${trapsHtml}
      </div>`;
  }

  function renderCodeWorkspace() {
    const stage = document.getElementById("pc-workspace");
    if (!stage) return;

    const idx = pcRuntime.filtered.findIndex((q) => q.id === pcRuntime.activeId);
    const q = idx >= 0 ? pcRuntime.filtered[idx] : null;
    if (!q) {
      stage.innerHTML = `<div class="card"><p style="margin:0;">Không tìm thấy bài tập nào khớp bộ lọc. Em hãy bấm đặt lại bộ lọc phía trên nhé!</p></div>`;
      return;
    }

    const res = pState.codeResults[q.id];
    const isPassed = !!(res && res.passed);
    const draft = pState.codeDrafts[q.id] || "";
    const toolbarItems = q.type === "ra" ? RA_SYMBOLS : SQL_SNIPPETS;
    const toolbarHtml = toolbarItems
      .map((s) => `<button type="button" class="sym-btn pc-sym-btn" data-insert="${escapeHtml(s)}">${escapeHtml(s.trim())}</button>`)
      .join("");
    const placeholder = q.type === "ra"
      ? "Ví dụ viết tách từng bước cho rõ:\nB1: ...\nB2: ...\nKQ ← π_(...)(...)"
      : "SELECT ...\nFROM ...\nWHERE ...;";

    const hintListHtml = q.rubric
      .map((r, i) => `<li><strong>Ý ${i + 1} (+${r.pts}đ):</strong> ${escapeHtml(r.text)}</li>`)
      .join("");

    const gradedHtml = renderCodeGradeBoxHtml(q, pcRuntime.lastGrade[q.id] || null);

    stage.innerHTML = `
      <div class="card pc-work-card">
        <div class="pc-work-head">
          <div class="pc-work-badges">
            ${q.source === "slide" ? `<span class="pill pill-red">📑 Bài tập trong Slide</span>` : ""}
            <span class="pill ${q.type === "ra" ? "pill-navy" : "pill-ok"}">${q.type === "ra" ? "Đại số quan hệ" : "Truy vấn SQL"}</span>
            <span class="pill pill-warn">${escapeHtml(q.examLabel)} · ${escapeHtml(q.code)} (${q.points}đ)</span>
            <span class="pill pill-navy">${escapeHtml(q.dbLabel)}</span>
            ${isPassed ? `<span class="pill pill-ok">✓ Đã chinh phục</span>` : ""}
          </div>
          <div class="pc-nav-pair">
            <button type="button" class="btn btn-secondary btn-sm" id="pc-prev-btn" ${idx <= 0 ? "disabled" : ""}>← Bài trước</button>
            <span class="pc-nav-pos">${idx + 1} / ${pcRuntime.filtered.length}</span>
            <button type="button" class="btn btn-secondary btn-sm" id="pc-next-btn" ${idx >= pcRuntime.filtered.length - 1 ? "disabled" : ""}>Bài tiếp →</button>
          </div>
        </div>

        <details class="schema-drawer pc-schema-box" open>
          <summary>🗂️ Lược đồ CSDL cho bài này (bấm để thu gọn)</summary>
          <div style="margin-top:0.55rem;">${q.schemaHtml}</div>
        </details>

        <details class="pc-sample-db-drawer">
          <summary>📊 Xem dữ liệu mẫu thật đang dùng để chấm bài này</summary>
          <div style="margin-top:0.5rem;">${renderSampleDbTablesHtml(q.dbKey)}</div>
        </details>

        <div class="pc-prompt-box">
          <div class="pc-prompt-label">Đề bài yêu cầu:</div>
          <p class="pc-prompt-text">${escapeHtml(q.prompt)}</p>
        </div>

        <div class="pc-editor-wrap">
          <div class="symbol-bar">${toolbarHtml}</div>
          <textarea id="pc-textarea" class="essay-area pc-textarea" rows="6" placeholder="${placeholder}">${escapeHtml(draft)}</textarea>
        </div>

        <div class="pc-action-bar">
          <button type="button" class="btn btn-primary" id="pc-btn-run">⚡ Chạy thử &amp; Chấm ngay</button>
          <button type="button" class="btn btn-secondary btn-sm" id="pc-btn-hint">💡 Gợi ý barem</button>
          <button type="button" class="btn btn-secondary btn-sm" id="pc-btn-solution">👁️ Xem đáp án chuẩn</button>
          <button type="button" class="btn btn-secondary btn-sm" id="pc-btn-clear">🗑️ Xóa nháp</button>
        </div>

        <div id="pc-grade-output">${gradedHtml}</div>

        <div id="pc-hint-box" class="callout callout-tip" style="display:none;margin-top:0.85rem;">
          <div class="callout-title">💡 Gợi ý các bước theo barem Cô Yến (đọc hướng làm trước khi xem đáp án!)</div>
          <ul style="margin:0.25rem 0 0;">${hintListHtml}</ul>
        </div>

        <div id="pc-solution-box" class="explain-box" style="display:none;border-left-color:#059669;margin-top:0.85rem;">
          <strong>Đáp án chuẩn của Cô Yến:</strong>
          <pre class="code-block" style="margin:0.45rem 0;">${escapeHtml(q.modelAnswer)}</pre>
          <p style="margin:0.35rem 0 0;color:var(--warn-text);"><strong>⚠ Lưu ý chấm bài:</strong> ${escapeHtml(q.note)}</p>
        </div>
      </div>`;

    const ta = document.getElementById("pc-textarea");
    ta.addEventListener("input", () => {
      pState.codeDrafts[q.id] = ta.value;
      savePracticeState();
    });

    stage.querySelectorAll(".pc-sym-btn").forEach((btn) => {
      btn.addEventListener("click", () => insertAtCursor(ta, btn.dataset.insert));
    });

    document.getElementById("pc-btn-run").addEventListener("click", () => {
      const code = ta.value;
      pState.codeDrafts[q.id] = code;
      const graded = window.ESSAY_GRADER
        ? window.ESSAY_GRADER.gradeEssay(q, code)
        : null;
      pcRuntime.lastGrade[q.id] = graded;

      if (graded && !graded.empty) {
        const passedNow = graded.score >= q.points && (!graded.exec || graded.exec.status === "match");
        const prev = pState.codeResults[q.id];
        pState.codeResults[q.id] = {
          passed: passedNow || !!(prev && prev.passed),
          bestScore: Math.max(graded.score, prev ? prev.bestScore : 0),
          maxScore: q.points
        };
      }
      savePracticeState();
      updateCodeStats();
      renderCodeProblemList();
      document.getElementById("pc-grade-output").innerHTML = renderCodeGradeBoxHtml(q, graded);
    });

    document.getElementById("pc-btn-hint").addEventListener("click", () => {
      const box = document.getElementById("pc-hint-box");
      box.style.display = box.style.display === "none" ? "block" : "none";
    });

    document.getElementById("pc-btn-solution").addEventListener("click", () => {
      const box = document.getElementById("pc-solution-box");
      box.style.display = box.style.display === "none" ? "block" : "none";
    });

    document.getElementById("pc-btn-clear").addEventListener("click", () => {
      ta.value = "";
      delete pState.codeDrafts[q.id];
      delete pcRuntime.lastGrade[q.id];
      savePracticeState();
      document.getElementById("pc-grade-output").innerHTML = "";
      ta.focus();
    });

    const prevBtn = document.getElementById("pc-prev-btn");
    const nextBtn = document.getElementById("pc-next-btn");
    if (prevBtn) {
      prevBtn.addEventListener("click", () => {
        if (idx > 0) {
          pcRuntime.activeId = pcRuntime.filtered[idx - 1].id;
          pState.lastCodeId = pcRuntime.activeId;
          savePracticeState();
          renderCodeProblemList();
          renderCodeWorkspace();
          window.scrollTo({ top: 0, behavior: "smooth" });
        }
      });
    }
    if (nextBtn) {
      nextBtn.addEventListener("click", () => {
        if (idx < pcRuntime.filtered.length - 1) {
          pcRuntime.activeId = pcRuntime.filtered[idx + 1].id;
          pState.lastCodeId = pcRuntime.activeId;
          savePracticeState();
          renderCodeProblemList();
          renderCodeWorkspace();
          window.scrollTo({ top: 0, behavior: "smooth" });
        }
      });
    }
  }

  function initPracticeCodeRoom() {
    if (!document.getElementById("view-practice-code")) return;
    buildCodeBank();

    // Populate DB filter dropdown
    const dbSel = document.getElementById("pc-filter-db");
    const seenDbs = new Set();
    CODE_BANK.forEach((q) => {
      if (!seenDbs.has(q.dbKey)) {
        seenDbs.add(q.dbKey);
        const opt = document.createElement("option");
        opt.value = q.dbKey;
        opt.textContent = q.dbLabel;
        dbSel.appendChild(opt);
      }
    });

    // Source quick-tabs (Tất cả / Bài tập trong Slide / 6 Đề thi)
    const srcTabs = Array.from(document.querySelectorAll(".pc-src-tab"));
    srcTabs.forEach((tab) => {
      tab.addEventListener("click", () => {
        pcRuntime.sourceFilter = tab.dataset.src || "all";
        srcTabs.forEach((t) => {
          const on = t === tab;
          t.classList.toggle("active", on);
          t.setAttribute("aria-selected", String(on));
        });
        // Reset DB dropdown to 'all' so user immediately sees all slide/exam problems!
        document.getElementById("pc-filter-db").value = "all";
        applyCodeFilters(false);
      });
    });

    ["pc-filter-type", "pc-filter-db", "pc-filter-status"].forEach((id) => {
      document.getElementById(id).addEventListener("change", () => applyCodeFilters(true));
    });
    document.getElementById("pc-filter-search").addEventListener("input", () => applyCodeFilters(true));

    document.getElementById("pc-btn-random").addEventListener("click", () => {
      const pool = pcRuntime.filtered.length ? pcRuntime.filtered : CODE_BANK;
      const unsolved = pool.filter((q) => !(pState.codeResults[q.id] && pState.codeResults[q.id].passed));
      const pickFrom = unsolved.length ? unsolved : pool;
      if (!pickFrom.length) return;
      const chosen = pickFrom[Math.floor(Math.random() * pickFrom.length)];
      pcRuntime.activeId = chosen.id;
      pState.lastCodeId = chosen.id;
      savePracticeState();
      renderCodeProblemList();
      renderCodeWorkspace();
    });

    // Mobile drawer toggle for problem list
    const toggleBtn = document.getElementById("btn-toggle-pc-list");
    const sidebar = document.getElementById("pc-sidebar");
    if (toggleBtn && sidebar) {
      toggleBtn.addEventListener("click", () => {
        const open = sidebar.classList.toggle("drawer-open");
        toggleBtn.setAttribute("aria-expanded", String(open));
      });
    }

    updateCodeStats();
    applyCodeFilters(false);
  }

  // ============================================================================
  // 2. PHÒNG LUYỆN TRẮC NGHIỆM (158 CÂU — CHỌN 1, CHỌN NHIỀU, ĐÚNG/SAI + ÔN SAI)
  // ============================================================================
  let MCQ_BANK = [];
  const pmRuntime = {
    queue: [],        // active session questions
    idx: 0,
    answers: {},      // sessionIndex -> { userAns, ok }
    mode: "all"
  };

  function classifyChapter(rawChapter, lecId) {
    if (lecId) {
      if (lecId === "c3-b5b" || lecId === "c3-b6") return "mysql";
      if (lecId.startsWith("c4-")) return "ch4";
      return "ch3";
    }
    const low = String(rawChapter || "").toLowerCase();
    if (low.includes("mysql") || low.includes("sql")) return "mysql";
    if (low.includes("chương 4") || low.includes("chuong 4")) return "ch4";
    return "ch3";
  }

  function buildMcqBank() {
    const list = [];

    // 0. 32 Slide Exercise MCQs (CSDL3-1, CSDL3-2 Tr.97, TH2–TH4 & BT 1..13 CSDL4-1)
    (window.SLIDE_MCQ_EXERCISES || []).forEach((sq) => {
      list.push({ ...sq, source: "slide" });
    });

    // 1. 96 Exam objective questions (single, multi 0/4..4/4, tf)
    (window.EXAMS_DATA || []).forEach((ex, exIdx) => {
      const exLabel = `Đề ${String(exIdx + 1).padStart(2, "0")}`;
      (ex.objective || []).forEach((q) => {
        list.push({
          uid: `exam:${q.id}`,
          source: "exam",
          sourceLabel: `${exLabel} · ${q.code}`,
          chapterGroup: classifyChapter(q.chapter, null),
          chapterLabel: q.chapter || "Chương 3–4",
          type: q.type, // "single" | "multi" | "tf"
          prompt: q.prompt,
          options: q.options || null,
          answer: q.answer,
          explain: q.explain
        });
      });
    });

    // 62 Lecture unit minicheck questions
    (window.LECTURES_DATA || []).forEach((lec, lIdx) => {
      const checks = Array.isArray(lec.minichecks) ? lec.minichecks : [];
      checks.forEach((mc, mIdx) => {
        list.push({
          uid: `lec:${lec.id}:${mIdx}`,
          source: "lecture",
          sourceLabel: `Bài ${lIdx + 1} · ${mc.unit || "Ôn tập"}`,
          chapterGroup: classifyChapter(lec.chapter, lec.id),
          chapterLabel: lec.id.startsWith("c4-") ? "Chương 4" : (lec.id === "c3-b5b" || lec.id === "c3-b6" ? "MySQL (TH)" : "Chương 3"),
          type: "single",
          prompt: mc.question,
          options: mc.options,
          answer: mc.answer,
          explain: mc.explain
        });
      });
    });

    MCQ_BANK = list;
  }

  function isMcqAnswerCorrect(q, userAns) {
    if (userAns === undefined) return false;
    if (q.type === "single" || q.type === "tf") return userAns === q.answer;
    if (!Array.isArray(userAns)) return false;
    if (userAns.length !== q.answer.length) return false;
    return q.answer.every((v, i) => userAns[i] === v);
  }

  function updateMcqStatsBar() {
    const totEl = document.getElementById("pm-stat-total");
    if (!totEl) return;
    let attempted = 0, rightNow = 0, wrongNow = 0, slideRight = 0;
    const slideTotal = MCQ_BANK.filter((q) => q.source === "slide").length;
    MCQ_BANK.forEach((q) => {
      const h = pState.mcqHistory[q.uid];
      if (h && h.attempts > 0) {
        attempted++;
        if (h.lastOk) {
          rightNow++;
          if (q.source === "slide") slideRight++;
        } else {
          wrongNow++;
        }
      }
    });
    totEl.textContent = `${attempted} / ${MCQ_BANK.length} câu đã làm`;
    const slideStat = document.getElementById("pm-stat-slide");
    if (slideStat) slideStat.textContent = `📑 Slide: ${slideRight} / ${slideTotal}`;
    document.getElementById("pm-stat-right").textContent = `Đúng: ${rightNow}`;
    document.getElementById("pm-stat-wrong").textContent = `Đang sai: ${wrongNow}`;
    document.getElementById("pm-stat-streak").textContent = `🔥 Chuỗi đúng: ${pState.mcqStreak}`;
    const btnWrong = document.getElementById("pm-btn-wrong-only");
    if (btnWrong) btnWrong.textContent = `🎯 Ôn câu làm sai (${wrongNow})`;
  }

  function getFilteredMcqPool() {
    const mode = document.getElementById("pm-filter-mode").value;
    const ch = document.getElementById("pm-filter-chapter").value;
    const tp = document.getElementById("pm-filter-type").value;
    const src = document.getElementById("pm-filter-source").value;

    return MCQ_BANK.filter((q) => {
      if (ch !== "all" && q.chapterGroup !== ch) return false;
      if (tp !== "all" && q.type !== tp) return false;
      if (src !== "all" && q.source !== src) return false;
      if (mode === "wrong") {
        const h = pState.mcqHistory[q.uid];
        if (!h || h.lastOk !== false) return false;
      }
      return true;
    });
  }

  function updateMcqPoolHint() {
    const hint = document.getElementById("pm-pool-hint");
    if (!hint) return;
    const pool = getFilteredMcqPool();
    hint.textContent = `Khớp ${pool.length} câu hỏi`;
  }

  function startMcqSession(customQueue, keepOrder) {
    const mode = document.getElementById("pm-filter-mode").value;
    pmRuntime.mode = mode;
    let pool = customQueue ? customQueue.slice() : getFilteredMcqPool();
    if (!keepOrder) pool = shuffleArray(pool);

    if (!customQueue) {
      if (mode === "sprint10") pool = pool.slice(0, 10);
      else if (mode === "sprint20") pool = pool.slice(0, 20);
      else if (mode === "sprint30") pool = pool.slice(0, 30);
    }

    pmRuntime.queue = pool;
    pmRuntime.idx = 0;
    pmRuntime.answers = {};
    updateMcqPoolHint();
    renderMcqSession();
  }

  function recordMcqResult(q, userAns) {
    const ok = isMcqAnswerCorrect(q, userAns);
    const prev = pState.mcqHistory[q.uid] || { attempts: 0, right: 0, lastOk: false };
    pState.mcqHistory[q.uid] = {
      attempts: prev.attempts + 1,
      right: prev.right + (ok ? 1 : 0),
      lastOk: ok
    };
    pState.mcqStreak = ok ? pState.mcqStreak + 1 : 0;
    savePracticeState();
    updateMcqStatsBar();
    updateMcqPoolHint();
    return ok;
  }

  function renderMcqSession() {
    const wrap = document.getElementById("pm-session-wrap");
    if (!wrap) return;

    const queue = pmRuntime.queue;
    if (!queue.length) {
      const mode = document.getElementById("pm-filter-mode").value;
      wrap.innerHTML = `
        <div class="card">
          <h3 style="margin-top:0;">${mode === "wrong" ? "🎉 Tuyệt vời — em không còn câu làm sai nào!" : "Không có câu nào khớp bộ lọc"}</h3>
          <p style="margin:0;color:var(--text-secondary);">
            ${mode === "wrong" ? "Tất cả các câu em đã luyện đều đang ở trạng thái đúng. Hãy chọn chế độ luyện mới để tiếp tục ôn nhé!" : "Em thử nới lỏng bộ lọc (chọn Tất cả chương hoặc Tất cả nguồn) rồi bấm Bắt đầu nhé."}
          </p>
        </div>`;
      return;
    }

    const total = queue.length;
    const idx = Math.min(pmRuntime.idx, total - 1);
    pmRuntime.idx = idx;
    const q = queue[idx];
    const rec = pmRuntime.answers[idx] || null;
    const answeredCount = Object.keys(pmRuntime.answers).length;
    const correctCount = Object.values(pmRuntime.answers).filter((a) => a.ok).length;
    const letters = ["A", "B", "C", "D", "E", "F"];

    const typeLabel =
      q.type === "single"
        ? "Chọn 1 đáp án"
        : q.type === "multi"
        ? "Chọn NHIỀU đáp án (có thể 0/4 hoặc 4/4)"
        : "Đúng / Sai";

    const pickerHtml = queue
      .map((_, i) => {
        const a = pmRuntime.answers[i];
        const cls = ["pm-pick-btn", i === idx ? "active" : "", a ? (a.ok ? "ok" : "wrong") : ""].filter(Boolean).join(" ");
        return `<button type="button" class="${cls}" data-i="${i}">${i + 1}${a ? (a.ok ? " ✓" : " ✗") : ""}</button>`;
      })
      .join("");

    // Render options depending on type
    let optionsHtml = "";
    if (q.type === "single") {
      optionsHtml = `<div class="mc-options">` + q.options
        .map((opt, oi) => {
          let cls = "mc-opt";
          if (rec) {
            if (oi === q.answer) cls += " correct";
            else if (oi === rec.userAns) cls += " wrong";
          }
          return `<button type="button" class="${cls}" data-oi="${oi}" ${rec ? "disabled" : ""}><strong>${letters[oi]}.</strong> ${formatInlineRich(opt)}</button>`;
        })
        .join("") + `</div>`;
    } else if (q.type === "tf") {
      const choices = [{ val: true, lbl: "ĐÚNG" }, { val: false, lbl: "SAI" }];
      optionsHtml = `<div class="pm-tf-grid">` + choices
        .map((c) => {
          let cls = "mc-opt pm-tf-btn";
          if (rec) {
            if (c.val === q.answer) cls += " correct";
            else if (c.val === rec.userAns) cls += " wrong";
          }
          return `<button type="button" class="${cls}" data-tf="${c.val}" ${rec ? "disabled" : ""}>${c.lbl}</button>`;
        })
        .join("") + `</div>`;
    } else {
      // Multi-select (supports 0/4 and 4/4!)
      const uArr = rec && Array.isArray(rec.userAns) ? rec.userAns : [];
      const answerIsNone = q.answer.length === 0;
      const userChoseNone = rec && Array.isArray(rec.userAns) && rec.userAns.length === 0;
      const rows = q.options
        .map((opt, oi) => {
          let cls = "opt-label";
          if (rec) {
            if (q.answer.includes(oi)) cls += " is-correct";
            else if (uArr.includes(oi)) cls += " is-wrong";
          }
          const checked = rec && uArr.includes(oi) ? "checked" : "";
          return `
            <label class="${cls}">
              <input type="checkbox" class="pm-multi-cb" value="${oi}" ${checked} ${rec ? "disabled" : ""} />
              <span><strong>${letters[oi]}.</strong> ${formatInlineRich(opt)}</span>
            </label>`;
        })
        .join("");

      let noneCls = "opt-label opt-none-label";
      if (rec) {
        if (answerIsNone) noneCls += " is-correct";
        else if (userChoseNone) noneCls += " is-wrong";
      }
      const noneChecked = userChoseNone ? "checked" : "";
      optionsHtml = `
        <div class="opt-list">
          ${rows}
          <label class="${noneCls}">
            <input type="checkbox" class="pm-multi-none" value="none" ${noneChecked} ${rec ? "disabled" : ""} />
            <span><strong>∅ Không có đáp án nào đúng</strong> <em>(chọn mục này nếu cả 4 phát biểu trên đều sai)</em></span>
          </label>
        </div>
        ${!rec ? `<div style="margin-top:0.75rem;"><button type="button" class="btn btn-primary btn-sm" id="pm-btn-check-multi">✓ Kiểm tra đáp án</button></div>` : ""}`;
    }

    // Feedback box if answered
    let feedbackHtml = "";
    if (rec) {
      let rightLabel = "";
      if (q.type === "single") rightLabel = letters[q.answer];
      else if (q.type === "tf") rightLabel = q.answer ? "ĐÚNG" : "SAI";
      else if (q.answer.length === 0) rightLabel = "∅ KHÔNG CÓ ĐÁP ÁN NÀO ĐÚNG (0/4)";
      else if (q.answer.length === q.options.length) rightLabel = `${q.answer.map((i) => letters[i]).join(", ")} (Đúng cả ${q.options.length}/${q.options.length} ý!)`;
      else rightLabel = q.answer.map((i) => letters[i]).join(", ");

      feedbackHtml = `
        <div class="mc-feedback show" style="background:${rec.ok ? "var(--ok-bg)" : "var(--err-bg)"};border:1px solid ${rec.ok ? "var(--ok-border)" : "var(--err-border)"};color:${rec.ok ? "var(--ok-text)" : "var(--err-text)"};">
          <strong>${rec.ok ? "✓ Chính xác!" : `✗ Chưa đúng — Đáp án đúng là ${rightLabel}.`}</strong><br/>
          ${formatInlineRich(q.explain)}
        </div>`;
    }

    // Completion banner if all questions in this session have been answered
    let summaryHtml = "";
    if (answeredCount === total) {
      const score10 = ((correctCount / total) * 10).toFixed(1);
      const wrongQs = queue.filter((_, i) => pmRuntime.answers[i] && !pmRuntime.answers[i].ok);
      summaryHtml = `
        <div class="pm-summary-card ${correctCount === total ? "ok" : "warn"}">
          <div>
            <strong>🎓 Hoàn thành phiên luyện: Đúng ${correctCount} / ${total} câu (tương đương ${score10} / 10 điểm)!</strong>
            <p style="margin:0.25rem 0 0;font-size:0.88rem;">
              ${wrongQs.length === 0 ? "Xuất sắc 100%! Em bấm Trộn bộ câu mới để thử sức tiếp nhé." : `Còn ${wrongQs.length} câu em chưa chắc — bấm nút bên cạnh để luyện lại đúng những câu đó ngay!`}
            </p>
          </div>
          <div style="display:flex;flex-wrap:wrap;gap:0.5rem;">
            ${wrongQs.length ? `<button type="button" class="btn btn-danger btn-sm" id="pm-btn-retry-wrong">🔁 Luyện lại ${wrongQs.length} câu vừa sai</button>` : ""}
            <button type="button" class="btn btn-primary btn-sm" id="pm-btn-new-session">🎲 Tạo phiên mới</button>
          </div>
        </div>`;
    }

    const hist = pState.mcqHistory[q.uid];
    const histBadge = hist && hist.attempts > 0
      ? (hist.lastOk ? `<span class="pill pill-ok">Đã từng đúng</span>` : `<span class="pill pill-red">Từng làm sai</span>`)
      : "";

    wrap.innerHTML = `
      <div class="card pm-stage-card">
        <div class="pm-session-head">
          <div style="display:flex;flex-wrap:wrap;align-items:center;gap:0.45rem;">
            <strong style="color:var(--uet-navy);">Phiên luyện hiện tại:</strong>
            <span class="pill pill-navy">Đã trả lời: ${answeredCount} / ${total} · Đúng: ${correctCount}</span>
          </div>
          <button type="button" class="btn btn-secondary btn-sm" id="pm-btn-restart-session">↺ Làm lại phiên này</button>
        </div>

        <div class="pm-picker-strip" id="pm-picker-strip">${pickerHtml}</div>

        ${summaryHtml}

        <div class="mc-question-card" style="margin-top:0.75rem;">
          <div class="mc-q-head">
            <div style="display:flex;flex-wrap:wrap;align-items:center;gap:0.4rem;">
              <span class="pill pill-navy">Câu ${idx + 1} / ${total}</span>
              <span class="pill ${q.type === "multi" ? "pill-red" : "pill-warn"}">${escapeHtml(typeLabel)}</span>
              <span class="pill pill-navy">${escapeHtml(q.chapterLabel)}</span>
              <span class="mc-unit-tag">${escapeHtml(q.sourceLabel)}</span>
              ${histBadge}
            </div>
          </div>
          <p class="mc-q-text" style="margin-top:0.5rem;">${formatInlineRich(q.prompt)}</p>
          ${optionsHtml}
          ${feedbackHtml}
        </div>

        <div class="mc-nav-footer">
          <button type="button" class="btn btn-secondary btn-sm" id="pm-btn-prev" ${idx <= 0 ? "disabled" : ""}>← Câu trước</button>
          <span class="mc-nav-pos">Câu ${idx + 1} / ${total}</span>
          <button type="button" class="btn btn-primary btn-sm" id="pm-btn-next" ${idx >= total - 1 ? "disabled" : ""}>Câu tiếp theo →</button>
        </div>
      </div>`;

    // Bind picker buttons
    wrap.querySelectorAll(".pm-pick-btn").forEach((b) => {
      b.addEventListener("click", () => {
        pmRuntime.idx = Number(b.dataset.i);
        renderMcqSession();
      });
    });

    // Keep active picker button scrolled into view on mobile
    const activePick = wrap.querySelector(".pm-pick-btn.active");
    if (activePick && activePick.scrollIntoView) {
      activePick.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "center" });
    }

    // Bind Single-choice clicks
    if (q.type === "single" && !rec) {
      wrap.querySelectorAll(".mc-opt[data-oi]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const chosen = Number(btn.dataset.oi);
          const ok = recordMcqResult(q, chosen);
          pmRuntime.answers[idx] = { userAns: chosen, ok };
          renderMcqSession();
        });
      });
    }

    // Bind True/False clicks
    if (q.type === "tf" && !rec) {
      wrap.querySelectorAll(".pm-tf-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          const chosen = btn.dataset.tf === "true";
          const ok = recordMcqResult(q, chosen);
          pmRuntime.answers[idx] = { userAns: chosen, ok };
          renderMcqSession();
        });
      });
    }

    // Bind Multi-select checkboxes (mutually exclusive ∅ None) + Check button
    if (q.type === "multi" && !rec) {
      const numCbs = Array.from(wrap.querySelectorAll(".pm-multi-cb"));
      const noneCb = wrap.querySelector(".pm-multi-none");
      numCbs.forEach((cb) => {
        cb.addEventListener("change", () => {
          if (cb.checked && noneCb) noneCb.checked = false;
        });
      });
      if (noneCb) {
        noneCb.addEventListener("change", () => {
          if (noneCb.checked) numCbs.forEach((c) => (c.checked = false));
        });
      }
      const checkBtn = document.getElementById("pm-btn-check-multi");
      if (checkBtn) {
        checkBtn.addEventListener("click", () => {
          const chosen = numCbs.filter((c) => c.checked).map((c) => Number(c.value)).sort((a, b) => a - b);
          const choseNone = noneCb && noneCb.checked;
          if (!chosen.length && !choseNone) {
            alert("Em hãy chọn ít nhất 1 đáp án (hoặc tích vào mục ∅ Không có đáp án nào đúng) trước khi kiểm tra nhé!");
            return;
          }
          const finalAns = choseNone ? [] : chosen;
          const ok = recordMcqResult(q, finalAns);
          pmRuntime.answers[idx] = { userAns: finalAns, ok };
          renderMcqSession();
        });
      }
    }

    // Bind nav & session controls
    document.getElementById("pm-btn-prev").addEventListener("click", () => {
      if (pmRuntime.idx > 0) {
        pmRuntime.idx--;
        renderMcqSession();
      }
    });
    document.getElementById("pm-btn-next").addEventListener("click", () => {
      if (pmRuntime.idx < pmRuntime.queue.length - 1) {
        pmRuntime.idx++;
        renderMcqSession();
      }
    });
    document.getElementById("pm-btn-restart-session").addEventListener("click", () => {
      pmRuntime.answers = {};
      pmRuntime.idx = 0;
      renderMcqSession();
    });

    const btnRetryWrong = document.getElementById("pm-btn-retry-wrong");
    if (btnRetryWrong) {
      btnRetryWrong.addEventListener("click", () => {
        const wrongQs = queue.filter((_, i) => pmRuntime.answers[i] && !pmRuntime.answers[i].ok);
        startMcqSession(wrongQs);
      });
    }
    const btnNew = document.getElementById("pm-btn-new-session");
    if (btnNew) {
      btnNew.addEventListener("click", () => startMcqSession());
    }
  }

  function initPracticeMcqRoom() {
    if (!document.getElementById("view-practice-mcq")) return;
    buildMcqBank();

    ["pm-filter-mode", "pm-filter-chapter", "pm-filter-type", "pm-filter-source"].forEach((id) => {
      document.getElementById(id).addEventListener("change", () => {
        updateMcqPoolHint();
        startMcqSession();
      });
    });

    document.getElementById("pm-btn-start").addEventListener("click", () => startMcqSession());

    const btnSlideOnly = document.getElementById("pm-btn-slide-only");
    if (btnSlideOnly) {
      btnSlideOnly.addEventListener("click", () => {
        document.getElementById("pm-filter-mode").value = "all";
        document.getElementById("pm-filter-chapter").value = "all";
        document.getElementById("pm-filter-type").value = "all";
        document.getElementById("pm-filter-source").value = "slide";
        startMcqSession(null, true);
      });
    }

    document.getElementById("pm-btn-wrong-only").addEventListener("click", () => {
      document.getElementById("pm-filter-mode").value = "wrong";
      document.getElementById("pm-filter-chapter").value = "all";
      document.getElementById("pm-filter-type").value = "all";
      document.getElementById("pm-filter-source").value = "all";
      startMcqSession();
    });

    document.getElementById("pm-btn-reset-stats").addEventListener("click", () => {
      if (confirm("Em muốn xóa toàn bộ thống kê Đúng/Sai của Phòng Luyện Trắc Nghiệm?")) {
        pState.mcqHistory = {};
        pState.mcqStreak = 0;
        savePracticeState();
        updateMcqStatsBar();
        startMcqSession();
      }
    });

    updateMcqStatsBar();
    startMcqSession();
  }

  function resetAllPracticeProgress() {
    pState = {
      codeDrafts: {},
      codeResults: {},
      lastCodeId: CODE_BANK.length ? CODE_BANK[0].id : null,
      mcqHistory: {},
      mcqStreak: 0
    };
    pcRuntime.lastGrade = {};
    savePracticeState();
    updateCodeStats();
    applyCodeFilters(false);
    updateMcqStatsBar();
    startMcqSession();
  }

  window.PRACTICE_ROOMS = {
    init() {
      initPracticeCodeRoom();
      initPracticeMcqRoom();
    },
    resetAll: resetAllPracticeProgress,
    getCounts() {
      return { codeTotal: CODE_BANK.length, mcqTotal: MCQ_BANK.length };
    }
  };
})();
