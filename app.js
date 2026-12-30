/* ============================================================================
   app.js — Điều khiển Phòng Học & Ôn Thi CSDL UET (INT2211)
   - Lớp giảng chậm 10 bài + Mini-check + lưu tiến độ localStorage
   - Phòng mô phỏng từng bước: Bao đóng X⁺, Tìm tất cả khóa, Kiểm tra dạng chuẩn, JOIN
   - Phòng thi 60 phút 50:50: đếm ngược, phiếu trả lời, chèn ký hiệu ĐSQH/SQL,
     tự chấm trắc nghiệm (Chọn 1, Chọn nhiều, Đúng/Sai) + phiếu barem tự chấm tự luận
   - Khu chữa đề cũ UET & đề cuối kỳ BIKE STORE
   ============================================================================ */

(function () {
  "use strict";

  const STORAGE_KEY = "uet_csdl_study_room_v1";

  const RA_SYMBOLS = ["σ", "π", "ρ", "←", "⋈", "⟕", "⟖", "⟗", "×", "∪", "∩", "−", "÷", "ℱ", "∧", "∨", "¬", "≠", "≤", "≥"];
  const SQL_SNIPPETS = ["SELECT ", "DISTINCT ", "FROM ", "INNER JOIN ", "LEFT JOIN ", "ON ", "WHERE ", "IS NULL", "IS NOT NULL", "GROUP BY ", "HAVING ", "ORDER BY ", "DESC", "LIMIT ", "NOT EXISTS ()"];

  const LAB_PRESETS = {
    slide30: { attrs: "A,B,C,D,E,G,H", x: "ABC", fds: "A->D, E->H, AB->DE, CE->G" },
    bt2: { attrs: "A,B,C,D,E,G,H", x: "AC", fds: "A->B, BC->D, D->E, AE->G, G->H" },
    bt6: { attrs: "A,B,C,D,E,G", x: "CE", fds: "AB->C, C->D, D->B, BE->G, G->A" },
    bt13: { attrs: "A,B,C,D,E", x: "AE", fds: "AB->CDE, E->B" }
  };

  // Sample tables from Slide Thực hành 3 p.16
  const SIM_CUSTOMERS = [
    { customer_id: 1, first_name: "George", last_name: "Washington", city: "Mount Vernon" },
    { customer_id: 2, first_name: "John", last_name: "Adams", city: "Quincy" },
    { customer_id: 3, first_name: "Thomas", last_name: "Jefferson", city: "Charlottesville" },
    { customer_id: 4, first_name: "James", last_name: "Madison", city: "Orange" },
    { customer_id: 5, first_name: "James", last_name: "Monroe", city: "Charlottesville" }
  ];

  const SIM_ORDERS = [
    { order_id: 1, order_date: "1776-07-04", amount: 234.56, customer_id: 1 },
    { order_id: 2, order_date: "1760-03-14", amount: 78.50, customer_id: 3 },
    { order_id: 3, order_date: "1784-05-23", amount: 124.00, customer_id: 2 },
    { order_id: 4, order_date: "1790-09-03", amount: 65.50, customer_id: 3 },
    { order_id: 5, order_date: "1795-07-21", amount: 25.50, customer_id: 10 },
    { order_id: 6, order_date: "1787-11-27", amount: 14.40, customer_id: 9 }
  ];

  // -------------------- State & Storage --------------------
  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        parsed.completedLessons = parsed.completedLessons || [];
        parsed.bestScores = parsed.bestScores || {};
        parsed.randomHistory = parsed.randomHistory || [];
        return parsed;
      }
    } catch (_) {
      // ignore storage errors
    }
    return {
      completedLessons: [],
      lastLessonId: window.LECTURES_DATA[0].id,
      fontLarge: false,
      bestScores: {},
      randomHistory: []
    };
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (_) {
      // ignore
    }
  }

  const state = loadState();

  // Active exam runtime state
  const examRuntime = {
    exam: null,
    secondsLeft: 3600,
    paused: false,
    submitted: false,
    timerId: null,
    answers: {},     // qId -> number | number[] | boolean | string
    flags: new Set(),
    rubricChecked: {}, // essayId -> Set of rubric indices
    objScore: 0
  };

  // -------------------- Helpers --------------------
  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function formatInlineRich(str) {
    return escapeHtml(str).replace(/&lt;u&gt;(.*?)&lt;\/u&gt;/g, "<u>$1</u>");
  }

  function formatTime(sec) {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return String(m).padStart(2, "0") + ":" + String(s).padStart(2, "0");
  }

  function round2(n) {
    return Math.round(n * 100) / 100;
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

  // -------------------- Navigation & Preferences --------------------
  function setMobileNavOpen(open, returnFocus) {
    const isOpen = !!open;
    document.body.classList.toggle("nav-open", isOpen);
    const btnHamburger = document.getElementById("btn-hamburger");
    const backdrop = document.getElementById("nav-backdrop");
    if (btnHamburger) {
      btnHamburger.setAttribute("aria-expanded", String(isOpen));
      btnHamburger.setAttribute("aria-label", isOpen ? "Đóng menu điều hướng" : "Mở menu điều hướng");
    }
    if (backdrop) {
      backdrop.setAttribute("aria-hidden", String(!isOpen));
    }
    if (!isOpen && returnFocus && btnHamburger) {
      btnHamburger.focus();
    }
  }

  function positionSubjectSlider() {
    const switcher = document.getElementById("subject-switcher");
    const slider = document.getElementById("subj-slider");
    if (!switcher || !slider) return;
    const activeBtn = switcher.querySelector(".subj-btn.active");
    if (!activeBtn) return;
    const w = activeBtn.offsetWidth;
    const x = activeBtn.offsetLeft;
    if (w > 0) {
      slider.style.width = w + "px";
      slider.style.transform = `translateX(${x}px)`;
      switcher.classList.add("has-slider");
    }
  }

  function initThemeAndMotion() {
    const btnDesk = document.getElementById("btn-theme-toggle");
    const btnQuick = document.getElementById("btn-theme-toggle-quick");
    const btnMob = document.getElementById("btn-theme-toggle-mobile");
    const metaTheme = document.querySelector('meta[name="theme-color"]');

    function syncThemeUI() {
      const isDark = document.documentElement.getAttribute("data-theme") === "dark";
      if (btnDesk) {
        btnDesk.setAttribute("aria-pressed", String(isDark));
        const lbl = btnDesk.querySelector(".theme-label");
        if (lbl) lbl.textContent = isDark ? "Sáng" : "Tối";
      }
      if (btnQuick) btnQuick.setAttribute("aria-pressed", String(isDark));
      if (btnMob) {
        btnMob.setAttribute("aria-pressed", String(isDark));
        btnMob.textContent = isDark ? "☀️ Chế độ Sáng (Light Mode)" : "🌙 Chế độ Tối (Dark Mode)";
      }
      if (metaTheme) metaTheme.setAttribute("content", isDark ? "#0B1120" : "#142B52");
    }

    function applyTheme(next, triggerEl) {
      const commit = () => {
        document.documentElement.setAttribute("data-theme", next);
        try { localStorage.setItem("uet_theme_v1", next); } catch (_) {}
        syncThemeUI();
      };
      const reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (document.startViewTransition && !reduced && triggerEl) {
        const rect = triggerEl.getBoundingClientRect();
        const cx = Math.round(rect.left + rect.width / 2);
        const cy = Math.round(rect.top + rect.height / 2);
        const maxR = Math.hypot(Math.max(cx, window.innerWidth - cx), Math.max(cy, window.innerHeight - cy));
        const vt = document.startViewTransition(commit);
        vt.ready.then(() => {
          document.documentElement.animate(
            { clipPath: [`circle(0px at ${cx}px ${cy}px)`, `circle(${maxR}px at ${cx}px ${cy}px)`] },
            { duration: 420, easing: "cubic-bezier(0.22, 1, 0.36, 1)", pseudoElement: "::view-transition-new(root)" }
          );
        }).catch(() => {});
      } else {
        commit();
      }
    }

    function onToggle(ev) {
      const cur = document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";
      applyTheme(cur === "dark" ? "light" : "dark", ev.currentTarget);
    }

    syncThemeUI();
    [btnDesk, btnQuick, btnMob].forEach((b) => { if (b) b.addEventListener("click", onToggle); });

    // Scroll progress hairline + Back-to-Top pill (rAF throttled)
    const progressEl = document.getElementById("scroll-progress-bar");
    const topBtn = document.getElementById("btn-back-to-top");
    let ticking = false;
    function updateScrollFX() {
      ticking = false;
      const doc = document.documentElement;
      const maxScroll = Math.max(0, doc.scrollHeight - window.innerHeight);
      const y = window.scrollY || doc.scrollTop || 0;
      if (progressEl) {
        const ratio = maxScroll > 40 ? Math.min(1, Math.max(0, y / maxScroll)) : 0;
        progressEl.style.transform = `scaleX(${ratio.toFixed(4)})`;
      }
      if (topBtn) topBtn.classList.toggle("visible", y > 360);
    }
    window.addEventListener("scroll", () => {
      if (!ticking) { ticking = true; requestAnimationFrame(updateScrollFX); }
    }, { passive: true });
    window.addEventListener("resize", () => {
      requestAnimationFrame(positionSubjectSlider);
      updateScrollFX();
    }, { passive: true });
    const swEl = document.getElementById("subject-switcher");
    if (swEl && typeof ResizeObserver === "function") {
      new ResizeObserver(() => requestAnimationFrame(positionSubjectSlider)).observe(swEl);
    }
    if (topBtn) {
      topBtn.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
    }
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(positionSubjectSlider).catch(() => {});
    }
    updateScrollFX();
  }

  function animateNumber(el, target, decimals) {
    if (!el || typeof target !== "number" || isNaN(target)) return;
    const dec = typeof decimals === "number" ? decimals : 2;
    const reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced || target <= 0) {
      el.textContent = target.toFixed(dec);
      return;
    }
    const dur = 580;
    const start = performance.now();
    function frame(now) {
      const t = Math.min(1, (now - start) / dur);
      const eased = 1 - Math.pow(1 - t, 3);
      el.textContent = (target * eased).toFixed(dec);
      if (t < 1) requestAnimationFrame(frame);
      else el.textContent = target.toFixed(dec);
    }
    requestAnimationFrame(frame);
  }

  function pulseSwap(el) {
    if (!el) return;
    el.classList.remove("anim-swap");
    void el.offsetWidth;
    el.classList.add("anim-swap");
  }

  function initTopControls() {
    initThemeAndMotion();
    const btnFont = document.getElementById("btn-font-toggle");
    const btnReset = document.getElementById("btn-reset-progress");
    const btnFontMobile = document.getElementById("btn-font-toggle-mobile");
    const btnResetMobile = document.getElementById("btn-reset-progress-mobile");

    function applyFont() {
      document.documentElement.classList.toggle("font-large", !!state.fontLarge);
      const label = state.fontLarge ? "Cỡ chữ: Lớn" : "Cỡ chữ: Vừa";
      [btnFont, btnFontMobile].forEach((btn) => {
        if (!btn) return;
        btn.textContent = label;
        btn.setAttribute("aria-pressed", String(!!state.fontLarge));
      });
    }
    applyFont();

    function handleToggleFont() {
      state.fontLarge = !state.fontLarge;
      saveState();
      applyFont();
    }

    function handleResetProgress() {
      if (confirm("Bạn có chắc muốn xóa toàn bộ tiến độ bài đã học, phòng luyện và điểm thi thử đã lưu (CSDL, XSTK & CTDL&GT) không?")) {
        state.completedLessons = [];
        state.bestScores = {};
        state.randomHistory = [];
        saveState();
        renderLessonSidebar();
        renderLesson(state.lastLessonId);
        renderExamLobby();
        if (window.PRACTICE_ROOMS && window.PRACTICE_ROOMS.resetAll) {
          window.PRACTICE_ROOMS.resetAll();
        }
        if (window.XSTK_APP && window.XSTK_APP.resetAll) {
          window.XSTK_APP.resetAll();
        }
        if (window.DSA_APP && window.DSA_APP.resetAll) {
          window.DSA_APP.resetAll();
        }
        setMobileNavOpen(false, false);
      }
    }

    if (btnFont) btnFont.addEventListener("click", handleToggleFont);
    if (btnFontMobile) btnFontMobile.addEventListener("click", handleToggleFont);
    if (btnReset) btnReset.addEventListener("click", handleResetProgress);
    if (btnResetMobile) btnResetMobile.addEventListener("click", handleResetProgress);

    const tabs = Array.from(document.querySelectorAll("#nav-tabs-csdl .nav-tab"));
    tabs.forEach((tab) => {
      tab.addEventListener("click", () => switchView(tab.dataset.view));
    });

    // Multi-subject switcher (CSDL / XSTK)
    document.querySelectorAll(".subj-btn, .subj-btn-mobile").forEach((btn) => {
      btn.addEventListener("click", () => switchSubject(btn.dataset.subject));
    });

    // Mobile hamburger menu drawer
    const btnHamburger = document.getElementById("btn-hamburger");
    const btnCloseNav = document.getElementById("btn-close-nav");
    const backdrop = document.getElementById("nav-backdrop");

    if (btnHamburger) {
      btnHamburger.addEventListener("click", () => {
        const nextOpen = !document.body.classList.contains("nav-open");
        setMobileNavOpen(nextOpen, false);
      });
    }
    if (btnCloseNav) {
      btnCloseNav.addEventListener("click", () => setMobileNavOpen(false, true));
    }
    if (backdrop) {
      backdrop.addEventListener("click", () => setMobileNavOpen(false, false));
    }
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && document.body.classList.contains("nav-open")) {
        setMobileNavOpen(false, true);
      }
    });
    if (window.matchMedia) {
      const desktopMq = window.matchMedia("(min-width: 769px)");
      const onDesktopResize = (ev) => {
        if (ev.matches) setMobileNavOpen(false, false);
      };
      if (desktopMq.addEventListener) desktopMq.addEventListener("change", onDesktopResize);
      else if (desktopMq.addListener) desktopMq.addListener(onDesktopResize);
    }

    // Mobile drawer toggle for Lecture sidebar
    const btnToggleLessons = document.getElementById("btn-toggle-lesson-nav");
    const lecSidebar = document.getElementById("lecture-sidebar");
    if (btnToggleLessons && lecSidebar) {
      btnToggleLessons.addEventListener("click", () => {
        const open = lecSidebar.classList.toggle("drawer-open");
        btnToggleLessons.setAttribute("aria-expanded", String(open));
      });
    }
  }

  function switchSubject(subj) {
    const target = subj === "xstk" ? "xstk" : subj === "dsa" ? "dsa" : "csdl";
    document.documentElement.setAttribute("data-subject", target);
    try { localStorage.setItem("uet_active_subject_v1", target); } catch (_) {}

    const csdlMain = document.getElementById("subject-csdl");
    const xstkMain = document.getElementById("subject-xstk");
    const dsaMain = document.getElementById("subject-dsa");
    const csdlNav = document.getElementById("nav-tabs-csdl");
    const xstkNav = document.getElementById("nav-tabs-xstk");
    const dsaNav = document.getElementById("nav-tabs-dsa");
    const titleEl = document.getElementById("brand-title");
    const subEl = document.getElementById("brand-sub");
    const mobileCur = document.getElementById("mobile-cur-view");

    if (csdlMain) csdlMain.style.display = target === "csdl" ? "block" : "none";
    if (xstkMain) xstkMain.style.display = target === "xstk" ? "block" : "none";
    if (dsaMain) dsaMain.style.display = target === "dsa" ? "block" : "none";
    if (csdlNav) csdlNav.classList.toggle("nav-tabs-hidden", target !== "csdl");
    if (xstkNav) xstkNav.classList.toggle("nav-tabs-hidden", target !== "xstk");
    if (dsaNav) dsaNav.classList.toggle("nav-tabs-hidden", target !== "dsa");

    document.querySelectorAll(".subj-btn, .subj-btn-mobile").forEach((b) => {
      const active = b.dataset.subject === target;
      b.classList.toggle("active", active);
      b.setAttribute("aria-pressed", String(active));
    });

    if (target === "xstk") {
      document.title = "Phòng Ôn Thi XSTK UET (MAT1052) — 14 Tuần Dễ Hiểu & Thi Thử 90p";
      if (titleEl) titleEl.textContent = "Phòng Học & Ôn Thi Xác Suất Thống Kê (MAT1052)";
      if (subEl) subEl.textContent = "Học phần Xác suất thống kê (MAT1052) — Khoa CNTT, ĐH Công nghệ (ĐHQGHN) · 14 Tuần trọng tâm";
      if (window.XSTK_APP && window.XSTK_APP.ensureInit) window.XSTK_APP.ensureInit();
      const activeX = document.querySelector('#nav-tabs-xstk .xnav-tab[aria-selected="true"]');
      if (mobileCur && activeX) mobileCur.textContent = "XSTK · " + activeX.textContent.trim();
    } else if (target === "dsa") {
      document.title = "Phòng Ôn Thi CTDL&GT UET (INT2210 / CS1081) — 12 Bài Chi Tiết & Tự Chấm Chuẩn Xác";
      if (titleEl) titleEl.textContent = "Phòng Học & Ôn Thi Cấu Trúc Dữ Liệu & Giải Thuật (INT2210)";
      if (subEl) subEl.textContent = "Học phần Cấu trúc dữ liệu và Giải thuật (INT2210 / CS1081) — Khoa CNTT, ĐH Công nghệ (ĐHQGHN)";
      if (window.DSA_APP && window.DSA_APP.ensureInit) window.DSA_APP.ensureInit();
      const activeD = document.querySelector('#nav-tabs-dsa .dnav-tab[aria-selected="true"]');
      if (mobileCur && activeD) mobileCur.textContent = "CTDL · " + activeD.textContent.trim();
    } else {
      document.title = "Phòng Ôn Thi CSDL UET (INT2211) — Chương 3 & Chương 4";
      if (titleEl) titleEl.textContent = "Phòng Học & Ôn Thi Cơ Sở Dữ Liệu (INT2211)";
      if (subEl) subEl.textContent = "Học phần Cơ sở dữ liệu (INT2211) — Khoa CNTT, ĐH Công nghệ (ĐHQGHN) · Chương 3 & Chương 4";
      const activeC = document.querySelector('#nav-tabs-csdl .nav-tab[aria-selected="true"]');
      if (mobileCur && activeC) mobileCur.textContent = activeC.textContent.trim();
    }

    try {
      if (history.replaceState) history.replaceState(null, "", "#" + target);
    } catch (_) {}
    requestAnimationFrame(positionSubjectSlider);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  window.UET_STUDY_SHELL = {
    switchSubject,
    closeMobileNav: () => setMobileNavOpen(false, false),
    animateNumber,
    pulseSwap
  };

  function switchView(viewName) {
    const mobileCur = document.getElementById("mobile-cur-view");
    document.querySelectorAll("#nav-tabs-csdl .nav-tab").forEach((t) => {
      const active = t.dataset.view === viewName;
      t.setAttribute("aria-selected", String(active));
      if (active && mobileCur) {
        mobileCur.textContent = t.textContent.trim();
      }
    });
    document.querySelectorAll("#subject-csdl .view-panel").forEach((p) => {
      p.classList.toggle("active", p.id === "view-" + viewName);
    });
    setMobileNavOpen(false, false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // -------------------- VIEW 1: LECTURES --------------------
  function renderLessonSidebar() {
    const nav = document.getElementById("lesson-nav");
    const lectures = window.LECTURES_DATA;
    const doneCount = state.completedLessons.length;
    const pct = Math.round((doneCount / lectures.length) * 100);

    document.getElementById("progress-text").textContent = `${doneCount} / ${lectures.length} bài`;
    document.getElementById("progress-fill").style.width = `${pct}%`;
    document.getElementById("progress-bar").setAttribute("aria-valuenow", String(doneCount));

    const groups = new Map();
    lectures.forEach((lec) => {
      if (!groups.has(lec.chapter)) groups.set(lec.chapter, []);
      groups.get(lec.chapter).push(lec);
    });

    nav.innerHTML = "";
    groups.forEach((items, chapter) => {
      const wrap = document.createElement("div");
      wrap.className = "chapter-group";

      const label = document.createElement("div");
      label.className = "chapter-label";
      label.textContent = chapter;
      wrap.appendChild(label);

      const ul = document.createElement("ul");
      ul.className = "lesson-list";

      items.forEach((lec) => {
        const isDone = state.completedLessons.includes(lec.id);
        const isActive = state.lastLessonId === lec.id;
        const li = document.createElement("li");
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "lesson-btn" + (isActive ? " active" : "");
        btn.innerHTML = `<span class="lesson-status ${isDone ? "done" : ""}" aria-hidden="true">${isDone ? "✓" : ""}</span><span>${escapeHtml(lec.shortTitle)}</span>`;
        btn.addEventListener("click", () => {
          renderLesson(lec.id);
          const lecSidebar = document.getElementById("lecture-sidebar");
          const btnToggle = document.getElementById("btn-toggle-lesson-nav");
          if (lecSidebar && lecSidebar.classList.contains("drawer-open")) {
            lecSidebar.classList.remove("drawer-open");
            if (btnToggle) btnToggle.setAttribute("aria-expanded", "false");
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

  function renderLesson(lessonId) {
    const lectures = window.LECTURES_DATA;
    const idx = lectures.findIndex((l) => l.id === lessonId);
    const lec = idx >= 0 ? lectures[idx] : lectures[0];
    state.lastLessonId = lec.id;
    saveState();
    const mobileCur = document.getElementById("mobile-cur-lesson");
    if (mobileCur) mobileCur.textContent = lec.shortTitle.split(":")[0] || `Bài ${idx + 1}`;
    renderLessonSidebar();

    const isDone = state.completedLessons.includes(lec.id);
    const tagsHtml = lec.tags
      .map((t, i) => `<span class="pill ${i === 0 ? "pill-navy" : "pill-red"}">${escapeHtml(t)}</span>`)
      .join("");

    const checks = Array.isArray(lec.minichecks)
      ? lec.minichecks
      : lec.minicheck
      ? [lec.minicheck]
      : [];

    const article = document.getElementById("lesson-content");
    pulseSwap(article);
    article.innerHTML = `
      <div class="lesson-meta">
        ${tagsHtml}
        <span class="pill pill-warn">⏱ ${escapeHtml(lec.duration)}</span>
        <span class="pill pill-navy">📝 ${checks.length} câu ôn cuối bài</span>
        ${isDone ? `<span class="pill pill-ok">✓ Đã hiểu bài</span>` : ""}
      </div>
      <h2 class="lesson-title">${escapeHtml(lec.title)}</h2>
      <hr class="lesson-divider" />
      ${lec.html}
      <div class="minicheck" id="lesson-minicheck">
        <div class="mc-header-bar">
          <div>
            <h4>📝 Ôn tập theo từng đơn vị kiến thức (${checks.length} câu)</h4>
            <p class="mc-sub">Bấm chọn số câu bên dưới để ôn gọn từng mục — không bị dài trang!</p>
          </div>
          <div class="mc-score-controls">
            <span class="pill pill-navy" id="mc-score-pill">Đã làm: 0 / ${checks.length} · Đúng: 0</span>
            <button type="button" class="btn btn-secondary btn-sm" id="btn-mc-reset">Làm lại</button>
          </div>
        </div>
        <div class="mc-picker-bar" id="mc-picker-bar" role="tablist" aria-label="Chọn câu hỏi ôn tập"></div>
        <div id="mc-stage"></div>
        <div class="mc-nav-footer">
          <button type="button" class="btn btn-secondary btn-sm" id="btn-mc-prev">← Câu trước</button>
          <span class="mc-nav-pos" id="mc-nav-pos">Câu 1 / ${checks.length}</span>
          <button type="button" class="btn btn-primary btn-sm" id="btn-mc-next">Câu tiếp theo →</button>
        </div>
        <div class="mc-summary" id="mc-summary" role="status"></div>
      </div>
      <div class="lesson-footer">
        <button type="button" class="btn btn-secondary" id="btn-prev-lesson" ${idx <= 0 ? "disabled" : ""}>← Bài trước</button>
        <button type="button" class="btn ${isDone ? "btn-secondary" : "btn-ok"}" id="btn-toggle-done">
          ${isDone ? "Bỏ đánh dấu đã hiểu" : "✓ Đã hiểu bài này"}
        </button>
        ${
          idx < lectures.length - 1
            ? `<button type="button" class="btn btn-primary" id="btn-next-lesson">Bài tiếp theo →</button>`
            : `<button type="button" class="btn btn-danger" id="btn-go-exam">Vào Phòng Thi 60 Phút →</button>`
        }
      </div>
    `;

    // Wire compact single-question selector frame for per-unit mini-checks
    const pickerBar = document.getElementById("mc-picker-bar");
    const stageWrap = document.getElementById("mc-stage");
    const scorePill = document.getElementById("mc-score-pill");
    const summaryBox = document.getElementById("mc-summary");
    const btnMcPrev = document.getElementById("btn-mc-prev");
    const btnMcNext = document.getElementById("btn-mc-next");
    const navPos = document.getElementById("mc-nav-pos");
    const letters = ["A", "B", "C", "D"];
    const mcState = new Array(checks.length).fill(null); // null | { chosen, ok }
    let activeMcIdx = 0;

    function updateMcSummary() {
      const answered = mcState.filter((x) => x !== null).length;
      const right = mcState.filter((x) => x && x.ok).length;
      scorePill.textContent = `Đã làm: ${answered} / ${checks.length} · Đúng: ${right}`;
      scorePill.className = "pill " + (answered === checks.length ? (right === checks.length ? "pill-ok" : "pill-warn") : "pill-navy");

      if (answered < checks.length) {
        summaryBox.classList.remove("show");
        return;
      }
      const missedUnits = checks
        .filter((_, i) => !mcState[i].ok)
        .map((q) => q.unit || "Kiến thức bài học");
      const uniqueMissed = Array.from(new Set(missedUnits));
      const ratio = right / checks.length;
      if (ratio === 1) {
        summaryBox.style.background = "var(--ok-bg)";
        summaryBox.style.borderColor = "var(--ok-border)";
        summaryBox.style.color = "var(--ok-text)";
        summaryBox.innerHTML = `<strong>🌟 Tuyệt đối ${right}/${checks.length} câu!</strong> Bạn đã nắm trọn từng đơn vị kiến thức của bài này rồi. Bấm <em>"✓ Đã hiểu bài này"</em> hoặc sang bài tiếp theo luôn nhé!`;
      } else if (ratio >= 0.75) {
        summaryBox.style.background = "var(--info-bg)";
        summaryBox.style.borderColor = "var(--info-border)";
        summaryBox.style.color = "var(--info-text)";
        summaryBox.innerHTML = `<strong>👍 Rất tốt (${right}/${checks.length} câu đúng)!</strong> Chỉ cần liếc lại nhanh phần: <strong>${escapeHtml(uniqueMissed.join(" · "))}</strong> là vững 100% rồi.`;
      } else {
        summaryBox.style.background = "var(--warn-bg)";
        summaryBox.style.borderColor = "var(--warn-border)";
        summaryBox.style.color = "var(--warn-text)";
        summaryBox.innerHTML = `<strong>💛 Không sao đâu (${right}/${checks.length} câu đúng)!</strong> Học chậm để chắc gốc — kéo lên đọc lại các mục: <strong>${escapeHtml(uniqueMissed.join(" · "))}</strong>, rồi bấm nút <em>"Làm lại"</em> thử sức lần 2 nhé!`;
      }
      summaryBox.classList.add("show");
    }

    function renderMcPicker() {
      pickerBar.innerHTML = "";
      checks.forEach((mc, qIdx) => {
        const st = mcState[qIdx];
        const btn = document.createElement("button");
        btn.type = "button";
        btn.role = "tab";
        btn.setAttribute("aria-selected", String(qIdx === activeMcIdx));
        btn.className = "mc-pick-btn";
        if (qIdx === activeMcIdx) btn.classList.add("active");
        if (st) btn.classList.add(st.ok ? "is-ok" : "is-wrong");
        const mark = st ? (st.ok ? " ✓" : " ✗") : "";
        btn.textContent = `Câu ${qIdx + 1}${mark}`;
        btn.title = mc.unit || `Câu ${qIdx + 1}`;
        btn.addEventListener("click", () => {
          activeMcIdx = qIdx;
          renderMcActive();
        });
        pickerBar.appendChild(btn);
      });
    }

    function renderMcActive() {
      if (!checks.length) return;
      const mc = checks[activeMcIdx];
      const st = mcState[activeMcIdx];
      renderMcPicker();

      navPos.textContent = `Câu ${activeMcIdx + 1} / ${checks.length}`;
      btnMcPrev.disabled = activeMcIdx === 0;
      btnMcNext.disabled = activeMcIdx === checks.length - 1;

      const statusText = st ? (st.ok ? "✓ Đúng" : "✗ Xem lại") : "Chưa làm";
      const statusCls = st ? (st.ok ? "ok" : "wrong") : "";

      stageWrap.innerHTML = `
        <div class="mc-card">
          <div class="mc-card-head">
            <span class="pill pill-navy">Câu ${activeMcIdx + 1}/${checks.length}</span>
            ${mc.unit ? `<span class="mc-unit-tag">${escapeHtml(mc.unit)}</span>` : ""}
            <span class="mc-status-badge ${statusCls}" id="mc-st-active">${statusText}</span>
          </div>
          <p class="mc-q-text">${formatInlineRich(mc.question)}</p>
          <div class="mc-options" id="mc-opts-active"></div>
          <div class="mc-feedback" id="mc-fb-active" role="status"></div>
        </div>
      `;

      const optWrap = document.getElementById("mc-opts-active");
      const fb = document.getElementById("mc-fb-active");

      function applyFeedback(chosenIdx) {
        const isRight = chosenIdx === mc.answer;
        optWrap.querySelectorAll(".mc-opt").forEach((el, k) => {
          el.classList.remove("correct", "wrong");
          if (k === mc.answer) el.classList.add("correct");
          else if (k === chosenIdx && !isRight) el.classList.add("wrong");
        });
        if (isRight) {
          fb.style.background = "var(--ok-bg)";
          fb.style.border = "1px solid var(--ok-border)";
          fb.style.color = "var(--ok-text)";
          fb.innerHTML = `<strong>Giỏi lắm!</strong> ${formatInlineRich(mc.explain)}`;
        } else {
          fb.style.background = "var(--err-bg)";
          fb.style.border = "1px solid var(--err-border)";
          fb.style.color = "var(--err-text)";
          fb.innerHTML = `<strong>Chưa đúng rồi, đừng ngại nhé!</strong> ${formatInlineRich(mc.explain)}`;
        }
        fb.classList.add("show");
      }

      mc.options.forEach((optText, oIdx) => {
        const b = document.createElement("button");
        b.type = "button";
        b.className = "mc-opt";
        b.innerHTML = `<strong>${letters[oIdx]}.</strong> ${formatInlineRich(optText)}`;
        b.addEventListener("click", () => {
          const isRight = oIdx === mc.answer;
          mcState[activeMcIdx] = { chosen: oIdx, ok: isRight };
          const stBadge = document.getElementById("mc-st-active");
          stBadge.textContent = isRight ? "✓ Đúng" : "✗ Xem lại";
          stBadge.className = "mc-status-badge " + (isRight ? "ok" : "wrong");
          applyFeedback(oIdx);
          renderMcPicker();
          updateMcSummary();
        });
        optWrap.appendChild(b);
      });

      if (st) applyFeedback(st.chosen);
    }

    btnMcPrev.addEventListener("click", () => {
      if (activeMcIdx > 0) {
        activeMcIdx--;
        renderMcActive();
      }
    });

    btnMcNext.addEventListener("click", () => {
      if (activeMcIdx < checks.length - 1) {
        activeMcIdx++;
        renderMcActive();
      }
    });

    document.getElementById("btn-mc-reset").addEventListener("click", () => {
      mcState.fill(null);
      activeMcIdx = 0;
      updateMcSummary();
      renderMcActive();
    });

    updateMcSummary();
    renderMcActive();

    document.getElementById("btn-toggle-done").addEventListener("click", () => {
      if (state.completedLessons.includes(lec.id)) {
        state.completedLessons = state.completedLessons.filter((id) => id !== lec.id);
      } else {
        state.completedLessons.push(lec.id);
      }
      saveState();
      renderLesson(lec.id);
    });

    if (idx > 0) {
      document.getElementById("btn-prev-lesson").addEventListener("click", () => {
        renderLesson(lectures[idx - 1].id);
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    }
    const nextBtn = document.getElementById("btn-next-lesson");
    if (nextBtn) {
      nextBtn.addEventListener("click", () => {
        if (!state.completedLessons.includes(lec.id)) {
          state.completedLessons.push(lec.id);
          saveState();
        }
        renderLesson(lectures[idx + 1].id);
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    }
    const goExamBtn = document.getElementById("btn-go-exam");
    if (goExamBtn) {
      goExamBtn.addEventListener("click", () => switchView("exam"));
    }
  }

  // -------------------- VIEW 2: INTERACTIVE LAB --------------------
  function parseTokens(str) {
    const cleaned = str.toUpperCase().replace(/[^A-Z0-9,;\s]/g, "").trim();
    if (!cleaned) return [];
    if (cleaned.includes(",") || cleaned.includes(";")) {
      return Array.from(new Set(cleaned.split(/[,;\s]+/).filter(Boolean)));
    }
    return Array.from(new Set(cleaned.replace(/\s+/g, "").split("").filter(Boolean)));
  }

  function parseFDs(str, singleCharMode) {
    const parts = str.split(/[,;]+/).map((s) => s.trim()).filter(Boolean);
    const fds = [];
    for (const p of parts) {
      const m = p.split(/->|→/);
      if (m.length !== 2) continue;
      const lhsStr = m[0].toUpperCase().trim();
      const rhsStr = m[1].toUpperCase().trim();
      const lhs = singleCharMode
        ? Array.from(new Set(lhsStr.replace(/[^A-Z0-9]/g, "").split("").filter(Boolean)))
        : Array.from(new Set(lhsStr.split(/\s+/).filter(Boolean)));
      const rhs = singleCharMode
        ? Array.from(new Set(rhsStr.replace(/[^A-Z0-9]/g, "").split("").filter(Boolean)))
        : Array.from(new Set(rhsStr.split(/\s+/).filter(Boolean)));
      if (lhs.length && rhs.length) fds.push({ lhs, rhs });
    }
    return fds;
  }

  function computeClosure(seedArr, fds, recordTrace) {
    const set = new Set(seedArr);
    const trace = [];
    if (recordTrace) {
      trace.push(`<strong>Khởi tạo:</strong> X⁺ = { ${Array.from(set).sort().join(", ")} }`);
    }
    let changed = true;
    let round = 1;
    while (changed) {
      changed = false;
      const roundNotes = [];
      for (const fd of fds) {
        const allIn = fd.lhs.every((a) => set.has(a));
        if (allIn) {
          const added = fd.rhs.filter((a) => !set.has(a));
          if (added.length > 0) {
            added.forEach((a) => set.add(a));
            changed = true;
            if (recordTrace) {
              roundNotes.push(
                `Dùng <code class="inline-code">${fd.lhs.join("")} → ${fd.rhs.join("")}</code> (vì {${fd.lhs.join(",")}} ⊆ X⁺) ⇒ thêm <strong>${added.join(", ")}</strong> → X⁺ = { ${Array.from(set).sort().join(", ")} }`
              );
            }
          }
        }
      }
      if (recordTrace) {
        if (roundNotes.length) {
          trace.push(`<strong>Vòng lặp ${round}:</strong><br/>` + roundNotes.join("<br/>"));
        } else {
          trace.push(`<strong>Vòng lặp ${round}:</strong> Không thêm được thuộc tính mới nào ⇒ <strong>DỪNG!</strong>`);
        }
      }
      round++;
    }
    return { closure: set, trace };
  }

  function isSubset(subArr, supArr) {
    const s = new Set(supArr);
    return subArr.every((x) => s.has(x));
  }

  function findAllKeys(U, fds) {
    const rhsAll = new Set();
    const lhsAll = new Set();
    fds.forEach((fd) => {
      fd.lhs.forEach((a) => lhsAll.add(a));
      fd.rhs.forEach((a) => rhsAll.add(a));
    });

    const source = U.filter((a) => !rhsAll.has(a)); // must be in every key
    const middle = U.filter((a) => lhsAll.has(a) && rhsAll.has(a)); // optional
    const sink = U.filter((a) => !lhsAll.has(a) && rhsAll.has(a)); // never in key

    const keys = [];
    if (computeClosure(source, fds, false).closure.size === U.length) {
      keys.push(source.slice().sort());
      return { source, middle, sink, keys };
    }

    // BFS by subset size of middle
    const maxLen = middle.length;
    for (let k = 1; k <= maxLen; k++) {
      const combos = [];
      function build(start, cur) {
        if (cur.length === k) {
          combos.push(cur.slice());
          return;
        }
        for (let i = start; i < maxLen; i++) {
          cur.push(middle[i]);
          build(i + 1, cur);
          cur.pop();
        }
      }
      build(0, []);
      for (const c of combos) {
        const cand = source.concat(c).sort();
        if (keys.some((existing) => isSubset(existing, cand))) continue;
        if (computeClosure(cand, fds, false).closure.size === U.length) {
          keys.push(cand);
        }
      }
    }
    return { source, middle, sink, keys };
  }

  function initLab() {
    const inAttrs = document.getElementById("lab-attrs");
    const inX = document.getElementById("lab-x");
    const inFds = document.getElementById("lab-fds");
    const out = document.getElementById("lab-closure-output");

    document.querySelectorAll(".lab-preset").forEach((btn) => {
      btn.addEventListener("click", () => {
        const p = LAB_PRESETS[btn.dataset.preset];
        inAttrs.value = p.attrs;
        inX.value = p.x;
        inFds.value = p.fds;
        out.style.display = "none";
      });
    });

    document.getElementById("btn-run-closure").addEventListener("click", () => {
      const U = parseTokens(inAttrs.value);
      const singleMode = U.every((a) => a.length === 1);
      const X = singleMode ? parseTokens(inX.value.split("").join(",")) : parseTokens(inX.value);
      const fds = parseFDs(inFds.value, singleMode);
      if (!U.length || !X.length) {
        out.style.display = "block";
        out.innerHTML = `<div class="trace-step" style="border-left-color:var(--uet-red);">Em nhớ nhập tập thuộc tính U và tập X trước khi bấm nhé!</div>`;
        return;
      }
      const { closure, trace } = computeClosure(X, fds, true);
      const isSK = U.every((a) => closure.has(a));
      out.style.display = "block";
      out.innerHTML =
        trace.map((t) => `<div class="trace-step">${t}</div>`).join("") +
        `<div class="callout ${isSK ? "callout-tip" : "callout-def"}" style="margin:0.75rem 0 0;">
          <strong>Kết quả cuối cùng:</strong> {${X.sort().join("")}}⁺ = <strong>{ ${Array.from(closure).sort().join(", ")} }</strong>.<br/>
          ${isSK ? "✓ Vì bao đóng bằng toàn bộ U nên <strong>" + X.sort().join("") + " LÀ SIÊU KHÓA</strong> của R!" : "ℹ Vì bao đóng chưa chứa hết U (thiếu: " + U.filter((a) => !closure.has(a)).join(", ") + ") nên <strong>" + X.sort().join("") + " KHÔNG phải siêu khóa</strong>."}
        </div>`;
    });

    document.getElementById("btn-run-keys").addEventListener("click", () => {
      const U = parseTokens(inAttrs.value).sort();
      const singleMode = U.every((a) => a.length === 1);
      const fds = parseFDs(inFds.value, singleMode);
      if (!U.length) {
        out.style.display = "block";
        out.innerHTML = `<div class="trace-step">Em nhập tập thuộc tính U nhé!</div>`;
        return;
      }
      if (U.length > 10) {
        out.style.display = "block";
        out.innerHTML = `<div class="trace-step">Để chạy tức thì trên trình duyệt, em nhập tối đa 10 thuộc tính nhé (mọi bài thi UET thường chỉ 5–9 thuộc tính).</div>`;
        return;
      }
      const { source, middle, sink, keys } = findAllKeys(U, fds);
      const prime = Array.from(new Set(keys.flat())).sort();
      const nonPrime = U.filter((a) => !prime.includes(a));
      const primeSet = new Set(prime);

      // Canonical single-RHS non-trivial FDs
      const atomicFDs = [];
      fds.forEach((fd) => {
        fd.rhs.forEach((r) => {
          if (!fd.lhs.includes(r)) atomicFDs.push({ lhs: fd.lhs, rhs: r });
        });
      });

      const isSuperkey = (arr) => keys.some((k) => isSubset(k, arr));

      // Check 2NF (true partial dependencies via proper subsets of keys)
      const viol2NF = [];
      const seen2 = new Set();
      for (const k of keys) {
        if (k.length <= 1) continue;
        const total = (1 << k.length) - 1;
        for (let mask = 1; mask < total; mask++) {
          const sub = [];
          for (let i = 0; i < k.length; i++) if (mask & (1 << i)) sub.push(k[i]);
          const cl = computeClosure(sub, fds, false).closure;
          cl.forEach((a) => {
            if (!primeSet.has(a)) {
              const sig = `${sub.join("")}->${a}`;
              if (!seen2.has(sig)) {
                seen2.add(sig);
                viol2NF.push(`${sub.join("")} → ${a} (vì ${sub.join("")} là tập con thực sự của khóa ${k.join("")}, còn ${a} là thuộc tính không khóa)`);
              }
            }
          });
        }
      }

      // Check 3NF
      const viol3NF = [];
      atomicFDs.forEach((fd) => {
        if (!isSuperkey(fd.lhs) && !primeSet.has(fd.rhs)) {
          viol3NF.push(`${fd.lhs.join("")} → ${fd.rhs} (${fd.lhs.join("")} không là siêu khóa và ${fd.rhs} không là thuộc tính khóa)`);
        }
      });

      // Check BCNF
      const violBCNF = [];
      atomicFDs.forEach((fd) => {
        if (!isSuperkey(fd.lhs)) {
          violBCNF.push(`${fd.lhs.join("")} → ${fd.rhs} (${fd.lhs.join("")} không là siêu khóa)`);
        }
      });

      let highest = "BCNF";
      if (viol2NF.length) highest = "1NF (giả sử các thuộc tính đã nguyên tố)";
      else if (viol3NF.length) highest = "2NF";
      else if (violBCNF.length) highest = "3NF";

      out.style.display = "block";
      out.innerHTML = `
        <div class="trace-step"><strong>B1 — Tập Nguồn (không ở vế phải, BẮT BUỘC có trong mọi khóa):</strong> { ${source.join(", ") || "∅"} }</div>
        <div class="trace-step"><strong>B2 — Tập Trung gian (vừa trái vừa phải):</strong> { ${middle.join(", ") || "∅"} } &nbsp;|&nbsp; <strong>Chỉ ở vế phải (loại):</strong> { ${sink.join(", ") || "∅"} }</div>
        <div class="trace-step"><strong>B3 — TẤT CẢ các khóa dự tuyển:</strong> ${keys.map((k) => `<span class="pill pill-navy">${k.join("")}</span>`).join(" ")}</div>
        <div class="trace-step">
          <strong>Thuộc tính khóa:</strong> { ${prime.join(", ")} } &nbsp;|&nbsp;
          <strong>Thuộc tính không khóa:</strong> { ${nonPrime.join(", ") || "∅"} }
        </div>
        <div class="callout callout-tip" style="margin:0.75rem 0 0;">
          <strong>Dạng chuẩn CAO NHẤT của R: <span style="color:var(--uet-red);font-size:1.05em;">${highest}</span></strong>
          <ul style="margin:0.45rem 0 0;padding-left:1.2rem;">
            <li><strong>2NF:</strong> ${viol2NF.length ? "❌ Vi phạm — " + viol2NF.slice(0, 4).join("; ") + (viol2NF.length > 4 ? "..." : "") : "✓ Đạt"}</li>
            <li><strong>3NF:</strong> ${viol3NF.length ? "❌ Vi phạm — " + viol3NF.join("; ") : "✓ Đạt"}</li>
            <li><strong>BCNF:</strong> ${violBCNF.length ? "❌ Vi phạm — " + violBCNF.join("; ") : "✓ Đạt"}</li>
          </ul>
        </div>
      `;
    });

    // JOIN visualizer
    const joinBtns = Array.from(document.querySelectorAll(".join-btn"));
    joinBtns.forEach((b) => {
      b.addEventListener("click", () => {
        joinBtns.forEach((x) => {
          x.classList.toggle("btn-primary", x === b);
          x.classList.toggle("btn-secondary", x !== b);
        });
        renderJoinSim(b.dataset.join);
      });
    });
    renderJoinSim("inner");
  }

  function renderJoinSim(mode) {
    let rows = [];
    let sql = "";
    let desc = "";

    const matchedOrderIds = new Set();
    if (mode === "inner") {
      sql = "SELECT c.customer_id, c.first_name, c.last_name, o.order_id, o.amount, o.customer_id AS o_cid\nFROM customer c INNER JOIN orders o ON c.customer_id = o.customer_id;";
      desc = "Chỉ giữ 4 cặp khớp customer_id. Khách 4, 5 (chưa mua) và Đơn 5, 6 (customer_id = 10, 9 không có) bị loại sạch.";
      SIM_CUSTOMERS.forEach((c) => {
        SIM_ORDERS.forEach((o) => {
          if (c.customer_id === o.customer_id) rows.push({ c, o, hl: false });
        });
      });
    } else if (mode === "left" || mode === "leftnull") {
      sql =
        mode === "left"
          ? "SELECT c.customer_id, c.first_name, c.last_name, o.order_id, o.amount, o.customer_id AS o_cid\nFROM customer c LEFT JOIN orders o ON c.customer_id = o.customer_id;"
          : "SELECT c.customer_id, c.first_name, c.last_name, o.order_id, o.amount, o.customer_id AS o_cid\nFROM customer c LEFT JOIN orders o ON c.customer_id = o.customer_id\nWHERE o.order_id IS NULL;";
      desc =
        mode === "left"
          ? "Giữ TOÀN BỘ bảng customer bên trái! Madison (4) và Monroe (5) chưa có đơn nên các cột bên phải điền NULL."
          : "Từ kết quả LEFT JOIN, lọc thêm WHERE o.order_id IS NULL → chỉ còn đúng 2 khách hàng CHƯA TỪNG đặt đơn nào! Đây là mẫu SQL cực kỳ quan trọng.";
      SIM_CUSTOMERS.forEach((c) => {
        const matches = SIM_ORDERS.filter((o) => o.customer_id === c.customer_id);
        if (matches.length) {
          if (mode === "left") matches.forEach((o) => rows.push({ c, o, hl: false }));
        } else {
          rows.push({ c, o: null, hl: true });
        }
      });
    } else if (mode === "right") {
      sql = "SELECT c.customer_id, c.first_name, c.last_name, o.order_id, o.amount, o.customer_id AS o_cid\nFROM customer c RIGHT JOIN orders o ON c.customer_id = o.customer_id;";
      desc = "Giữ TOÀN BỘ bảng orders bên phải! Đơn 5 và 6 không có khách tương ứng nên các cột customer điền NULL.";
      SIM_ORDERS.forEach((o) => {
        const matches = SIM_CUSTOMERS.filter((c) => c.customer_id === o.customer_id);
        if (matches.length) matches.forEach((c) => rows.push({ c, o, hl: false }));
        else rows.push({ c: null, o, hl: true });
      });
    } else if (mode === "full") {
      sql = "-- MySQL không hỗ trợ FULL OUTER JOIN trực tiếp, phải dùng UNION:\nSELECT ... FROM customer c LEFT JOIN orders o ON c.customer_id = o.customer_id\nUNION\nSELECT ... FROM customer c RIGHT JOIN orders o ON c.customer_id = o.customer_id;";
      desc = "Giữ TẤT CẢ 2 bên (4 khớp + 2 khách lẻ + 2 đơn lẻ = 8 dòng). UNION tự động gộp 4 dòng khớp trùng nhau!";
      SIM_CUSTOMERS.forEach((c) => {
        const matches = SIM_ORDERS.filter((o) => o.customer_id === c.customer_id);
        if (matches.length) {
          matches.forEach((o) => {
            matchedOrderIds.add(o.order_id);
            rows.push({ c, o, hl: false });
          });
        } else rows.push({ c, o: null, hl: true });
      });
      SIM_ORDERS.forEach((o) => {
        if (!matchedOrderIds.has(o.order_id)) rows.push({ c: null, o, hl: true });
      });
    }

    const fmt = (val) => (val === null || val === undefined ? `<span style="color:var(--uet-red);font-weight:700;">NULL</span>` : escapeHtml(val));
    const trs = rows
      .map(
        ({ c, o, hl }) => `
        <tr style="${hl ? "background:#FEF2F2;" : ""}">
          <td>${fmt(c && c.customer_id)}</td>
          <td>${fmt(c && c.first_name)}</td>
          <td>${fmt(c && c.last_name)}</td>
          <td>${fmt(o && o.order_id)}</td>
          <td>${o ? o.amount.toFixed(2) : fmt(null)}</td>
          <td>${fmt(o && o.customer_id)}</td>
        </tr>`
      )
      .join("");

    document.getElementById("join-sim-output").innerHTML = `
      <pre class="code-block" style="margin-top:0;">${escapeHtml(sql)}</pre>
      <p style="margin:0.4rem 0 0.75rem;"><strong>Kết quả (${rows.length} dòng):</strong> ${escapeHtml(desc)}</p>
      <div class="table-wrap">
        <table class="uet-table">
          <thead>
            <tr>
              <th>c.customer_id</th><th>first_name</th><th>last_name</th>
              <th>o.order_id</th><th>amount</th><th>o.customer_id</th>
            </tr>
          </thead>
          <tbody>${trs}</tbody>
        </table>
      </div>
    `;
  }

  // -------------------- VIEW 3: 60-MIN EXAM ROOM --------------------
  const EXAM_SCHEMA_LABELS = {
    "de-1": { ra: "Đề 01 — CONGTY (Nhân viên – Phòng ban – Đề án)", sql: "Đề 01 — classicmodels cơ bản" },
    "de-2": { ra: "Đề 02 — SINHVIEN – LOP – MONHOC – DIEM", sql: "Đề 02 — BIKE STORE chuẩn cuối kỳ" },
    "de-3": { ra: "Đề 03 — QUẢN LÝ THƯ VIỆN (Sách – Bạn đọc – Mượn)", sql: "Đề 03 — classicmodels nâng cao (Công nợ, Đồng hạng)" },
    "de-4": { ra: "Đề 04 — CUNG CẤP THIẾT BỊ (NCC – TB – DA)", sql: "Đề 04 — BIKE STORE nâng cao (Self Join, Fan-out)" },
    "de-5": { ra: "Đề 05 — QUẢN LÝ ĐỘI TÀU & CẢNG", sql: "Đề 05 — classicmodels BT bổ sung (Tỉ lệ năm, Lợi nhuận)" },
    "de-6": { ra: "Đề 06 — QUẢN LÝ THI TUYỂN SINH", sql: "Đề 06 — QUẢN LÝ BỆNH VIỆN (Phép chia SQL, Top 3)" }
  };

  function shuffleArr(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = a[i];
      a[i] = a[j];
      a[j] = tmp;
    }
    return a;
  }

  function pickQuestionsByFocus(pool, count, focus) {
    if (focus === "all") {
      return shuffleArr(pool).slice(0, count);
    }
    const isCh4 = (q) => /chương\s*4/i.test(q.chapter || "");
    const preferred = shuffleArr(pool.filter((q) => (focus === "ch4" ? isCh4(q) : !isCh4(q))));
    const fallback = shuffleArr(pool.filter((q) => (focus === "ch4" ? !isCh4(q) : isCh4(q))));
    // Take up to count from preferred, top up from fallback if needed
    return preferred.concat(fallback).slice(0, count);
  }

  function buildRandomExam(focus, raPick, sqlPick) {
    const exams = window.EXAMS_DATA;
    const allSingle = [];
    const allMulti = [];
    const allTf = [];
    exams.forEach((ex) => {
      ex.objective.forEach((q) => {
        if (q.type === "single") allSingle.push(q);
        else if (q.type === "multi") allMulti.push(q);
        else if (q.type === "tf") allTf.push(q);
      });
    });

    const pickedSingles = pickQuestionsByFocus(allSingle, 8, focus);
    const pickedMultis = pickQuestionsByFocus(allMulti, 4, focus);
    const pickedTfs = pickQuestionsByFocus(allTf, 4, focus);

    const objective = [...pickedSingles, ...pickedMultis, ...pickedTfs].map((q, idx) => ({
      ...q,
      id: `rand-q${idx + 1}`,
      code: `Câu ${idx + 1}`
    }));

    const raExam =
      raPick && raPick !== "random"
        ? exams.find((e) => e.id === raPick) || exams[0]
        : exams[Math.floor(Math.random() * exams.length)];

    let sqlExam;
    if (sqlPick && sqlPick !== "random") {
      sqlExam = exams.find((e) => e.id === sqlPick) || exams[0];
    } else {
      const others = exams.filter((e) => e.id !== raExam.id);
      const pool = others.length ? others : exams;
      sqlExam = pool[Math.floor(Math.random() * pool.length)];
    }

    const raQuestions = raExam.essay
      .filter((q) => q.type === "ra")
      .map((q, idx) => ({ ...q, sourceId: q.id, id: `rand-ra${idx + 1}`, code: `ĐSQH ${idx + 1}` }));
    const sqlQuestions = sqlExam.essay
      .filter((q) => q.type === "sql")
      .map((q, idx) => ({ ...q, sourceId: q.id, id: `rand-sql${idx + 1}`, code: `SQL ${idx + 1}` }));

    const focusLabel =
      focus === "ch3" ? "Ưu tiên Chương 3 & MySQL" : focus === "ch4" ? "Ưu tiên Chương 4 & Chuẩn hóa" : "Cân bằng Chương 3 & 4";
    const raName = (EXAM_SCHEMA_LABELS[raExam.id] && EXAM_SCHEMA_LABELS[raExam.id].ra) || raExam.title;
    const sqlName = (EXAM_SCHEMA_LABELS[sqlExam.id] && EXAM_SCHEMA_LABELS[sqlExam.id].sql) || sqlExam.title;
    const stamp = Math.floor(1000 + Math.random() * 9000);

    return {
      id: `random-${Date.now()}`,
      isRandom: true,
      randomConfig: { focus, raPick, sqlPick },
      title: `Đề Trộn Ngẫu Nhiên #${stamp} — ${focusLabel}`,
      subtitle: `ĐSQH: ${raName} · SQL: ${sqlName}`,
      durationMinutes: 60,
      raSchemaHtml: raExam.raSchemaHtml,
      sqlSchemaHtml: sqlExam.sqlSchemaHtml,
      objective,
      essay: [...raQuestions, ...sqlQuestions]
    };
  }

  function initRandomExamBuilder() {
    const selRa = document.getElementById("rand-ra-schema");
    const selSql = document.getElementById("rand-sql-schema");
    const btn = document.getElementById("btn-start-random-exam");
    if (!selRa || !selSql || !btn) return;

    window.EXAMS_DATA.forEach((ex) => {
      const lbl = EXAM_SCHEMA_LABELS[ex.id] || { ra: ex.title, sql: ex.title };
      const opt1 = document.createElement("option");
      opt1.value = ex.id;
      opt1.textContent = lbl.ra;
      selRa.appendChild(opt1);

      const opt2 = document.createElement("option");
      opt2.value = ex.id;
      opt2.textContent = lbl.sql;
      selSql.appendChild(opt2);
    });

    btn.addEventListener("click", () => {
      const focus = document.getElementById("rand-focus").value;
      const raPick = selRa.value;
      const sqlPick = selSql.value;
      const randExam = buildRandomExam(focus, raPick, sqlPick);
      startExamObj(randExam);
    });
  }

  function renderExamLobby() {
    const exams = window.EXAMS_DATA;
    const totalObj = exams.reduce((s, e) => s + e.objective.length, 0);
    const totalEssay = exams.reduce((s, e) => s + e.essay.length, 0);
    const elEx = document.getElementById("stat-exam-count");
    const elObj = document.getElementById("stat-obj-count");
    const elEss = document.getElementById("stat-essay-count");
    if (elEx) elEx.textContent = `${exams.length} đề chuẩn`;
    if (elObj) elObj.textContent = `${totalObj} câu Trắc nghiệm`;
    if (elEss) elEss.textContent = `${totalEssay} câu Tự luận`;

    const histWrap = document.getElementById("random-history-wrap");
    if (histWrap) {
      const hist = state.randomHistory || [];
      if (!hist.length) {
        histWrap.innerHTML = `<span>Chưa làm đề trộn nào — bấm nút đỏ bên trái để tạo đề mới ngay!</span>`;
      } else {
        histWrap.innerHTML =
          `<span>Đề trộn gần nhất:</span>` +
          hist
            .slice(-4)
            .reverse()
            .map((h) => `<span class="history-chip">${escapeHtml(h.label)}: ${h.score.toFixed(2)}đ</span>`)
            .join("");
      }
    }

    const grid = document.getElementById("exam-cards");
    grid.innerHTML = "";
    exams.forEach((ex) => {
      const best = state.bestScores[ex.id];
      const card = document.createElement("div");
      card.className = "exam-card" + (ex.featured ? " featured" : "");
      card.innerHTML = `
        <div>
          <span class="pill ${ex.featured ? "pill-red" : "pill-navy"}">${escapeHtml(ex.badge)}</span>
          <h3 style="margin:0.65rem 0 0.3rem;color:var(--uet-navy);">${escapeHtml(ex.title)}</h3>
          <p style="margin:0 0 0.5rem;font-size:0.88rem;color:var(--text-secondary);">${escapeHtml(ex.subtitle)}</p>
          <p style="margin:0.4rem 0;font-size:0.94rem;">${escapeHtml(ex.description)}</p>
          <ul class="exam-spec-list">
            ${ex.specs.map((s) => `<li><span>•</span><span>${escapeHtml(s)}</span></li>`).join("")}
          </ul>
        </div>
        <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:0.5rem;padding-top:0.75rem;border-top:1px solid var(--border-light);">
          <span style="font-size:0.88rem;font-weight:700;color:${best !== undefined ? "var(--ok-text)" : "var(--text-muted)"};">
            ${best !== undefined ? `Điểm cao nhất: ${best.toFixed(2)} / 10` : "Chưa làm lần nào"}
          </span>
          <button type="button" class="btn btn-primary btn-start-exam" data-id="${ex.id}">Bắt đầu làm bài (60 phút)</button>
        </div>
      `;
      card.querySelector(".btn-start-exam").addEventListener("click", () => startExam(ex.id));
      grid.appendChild(card);
    });
  }

  function startExam(examId) {
    const ex = window.EXAMS_DATA.find((e) => e.id === examId);
    if (!ex) return;
    startExamObj(ex);
  }

  function startExamObj(ex) {
    if (!ex) return;

    stopTimer();
    examRuntime.exam = ex;
    examRuntime.secondsLeft = ex.durationMinutes * 60;
    examRuntime.paused = false;
    examRuntime.submitted = false;
    examRuntime.answers = {};
    examRuntime.flags = new Set();
    examRuntime.rubricChecked = {};
    examRuntime.objScore = 0;

    document.getElementById("exam-lobby").style.display = "none";
    document.getElementById("exam-active").style.display = "block";
    document.getElementById("exam-result-banner").style.display = "none";
    document.getElementById("active-exam-title").textContent = ex.title;
    document.getElementById("active-exam-subtitle").textContent = ex.subtitle;
    document.getElementById("btn-pause-timer").textContent = "Tạm dừng";
    document.getElementById("btn-pause-timer").disabled = false;
    document.getElementById("btn-submit-exam").disabled = false;

    renderExamQuestions();
    renderPalette();
    updateTimerDisplay();
    startTimer();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function startTimer() {
    stopTimer();
    examRuntime.timerId = setInterval(() => {
      if (examRuntime.paused || examRuntime.submitted) return;
      examRuntime.secondsLeft--;
      updateTimerDisplay();
      if (examRuntime.secondsLeft <= 0) {
        stopTimer();
        alert("Hết 60 phút rồi! Hệ thống sẽ tự động nộp bài và mở đáp án chi tiết ngay bây giờ.");
        submitExam();
      }
    }, 1000);
  }

  function stopTimer() {
    if (examRuntime.timerId) {
      clearInterval(examRuntime.timerId);
      examRuntime.timerId = null;
    }
  }

  function updateTimerDisplay() {
    const box = document.getElementById("exam-timer");
    box.textContent = formatTime(Math.max(0, examRuntime.secondsLeft));
    box.classList.remove("warning", "danger");
    if (examRuntime.secondsLeft <= 300) box.classList.add("danger");
    else if (examRuntime.secondsLeft <= 900) box.classList.add("warning");
  }

  function renderExamQuestions() {
    const ex = examRuntime.exam;
    const container = document.getElementById("exam-questions-container");
    const letters = ["A", "B", "C", "D", "E", "F"];
    let html = "";

    const singles = ex.objective.filter((q) => q.type === "single");
    const multis = ex.objective.filter((q) => q.type === "multi");
    const tfs = ex.objective.filter((q) => q.type === "tf");
    const ras = ex.essay.filter((q) => q.type === "ra");
    const sqls = ex.essay.filter((q) => q.type === "sql");

    const buildObjCard = (q) => {
      let inputHtml = "";
      if (q.type === "single") {
        inputHtml = `<div class="opt-list">` + q.options.map((opt, i) => `
          <label class="opt-label" data-qid="${q.id}" data-idx="${i}">
            <input type="radio" name="${q.id}" value="${i}" />
            <span><strong>${letters[i]}.</strong> ${escapeHtml(opt)}</span>
          </label>`).join("") + `</div>`;
      } else if (q.type === "multi") {
        inputHtml = `<p style="margin:-0.35rem 0 0.6rem;font-size:0.84rem;color:var(--uet-red);font-weight:600;">(Chọn TẤT CẢ đáp án đúng — lưu ý: có thể ĐÚNG HẾT cả ${q.options.length} đáp án hoặc KHÔNG CÓ đáp án nào đúng! Đúng và đủ được trọn ${q.points}đ)</p>` +
          `<div class="opt-list">` + q.options.map((opt, i) => `
          <label class="opt-label" data-qid="${q.id}" data-idx="${i}">
            <input type="checkbox" name="${q.id}" value="${i}" />
            <span><strong>${letters[i]}.</strong> ${escapeHtml(opt)}</span>
          </label>`).join("") + `
          <label class="opt-label opt-none-label" data-qid="${q.id}" data-none="true">
            <input type="checkbox" name="${q.id}" value="none" data-none="true" />
            <span><strong>∅ Không có đáp án nào đúng</strong> <em>(tất cả các phương án trên đều sai)</em></span>
          </label></div>`;
      } else {
        inputHtml = `<div class="tf-row">
          <label class="opt-label" data-qid="${q.id}" data-val="true"><input type="radio" name="${q.id}" value="true" /><span>✓ ĐÚNG</span></label>
          <label class="opt-label" data-qid="${q.id}" data-val="false"><input type="radio" name="${q.id}" value="false" /><span>✗ SAI</span></label>
        </div>`;
      }
      return `
        <div class="q-card" id="card-${q.id}">
          <div class="q-head">
            <div>
              <span class="q-num">${escapeHtml(q.code)}</span>
              <span class="pill pill-navy" style="margin-left:0.4rem;">${escapeHtml(q.chapter)}</span>
              <span class="pill pill-warn" style="margin-left:0.25rem;">${q.points} điểm</span>
            </div>
            <button type="button" class="btn btn-secondary btn-sm btn-flag" data-qid="${q.id}">⚑ Đánh dấu</button>
          </div>
          <p class="q-prompt">${q.prompt}</p>
          ${inputHtml}
          <div class="explain-box" id="exp-${q.id}" style="display:none;"></div>
        </div>`;
    };

    const buildEssayCard = (q) => {
      const barBtns = (q.type === "ra" ? RA_SYMBOLS : SQL_SNIPPETS)
        .map((sym) => `<button type="button" class="sym-btn" data-target="ta-${q.id}" data-insert="${escapeHtml(sym)}">${escapeHtml(sym.trim())}</button>`)
        .join("");
      const placeholder =
        q.type === "ra"
          ? "Em hãy tách từng bước B1, B2, B3... cho dễ kiểm soát nhé (bấm các nút σ, π, ⋈, ÷, ℱ ở trên để chèn nhanh)!"
          : "Viết câu lệnh MySQL của em vào đây (nhớ kiểm tra tên bảng, bí danh, GROUP BY / HAVING, IS NULL)...";
      return `
        <div class="q-card" id="card-${q.id}">
          <div class="q-head">
            <div>
              <span class="q-num">${escapeHtml(q.code)}</span>
              <span class="pill ${q.type === "ra" ? "pill-navy" : "pill-ok"}" style="margin-left:0.4rem;">${q.type === "ra" ? "Đại số quan hệ" : "Truy vấn SQL"}</span>
              <span class="pill pill-red" style="margin-left:0.25rem;">${q.points} điểm</span>
            </div>
            <button type="button" class="btn btn-secondary btn-sm btn-flag" data-qid="${q.id}">⚑ Đánh dấu</button>
          </div>
          <p class="q-prompt">${q.prompt}</p>
          <div class="symbol-bar" aria-label="Thanh chèn ký hiệu nhanh">${barBtns}</div>
          <textarea class="essay-area" id="ta-${q.id}" data-qid="${q.id}" placeholder="${placeholder}"></textarea>
          <div id="exp-${q.id}" style="display:none;"></div>
        </div>`;
    };

    html += `
      <div class="section-header-bar">
        <h3>PHẦN I: TRẮC NGHIỆM (5.0 ĐIỂM — 16 CÂU)</h3>
        <span>Khuyên làm trong ~22 phút</span>
      </div>
      <h4 style="color:var(--uet-navy);margin:1rem 0 0.5rem;">I.1. Dạng Chọn 1 đáp án đúng (${singles.length} câu × 0.25đ = 2.0đ)</h4>
      ${singles.map(buildObjCard).join("")}
      <h4 style="color:var(--uet-navy);margin:1.25rem 0 0.5rem;">I.2. Dạng Chọn nhiều đáp án đúng (${multis.length} câu × 0.50đ = 2.0đ — có thể đúng hết 4/4 hoặc 0/4 đáp án đúng!)</h4>
      ${multis.map(buildObjCard).join("")}
      <h4 style="color:var(--uet-navy);margin:1.25rem 0 0.5rem;">I.3. Dạng Đúng / Sai (${tfs.length} câu × 0.25đ = 1.0đ)</h4>
      ${tfs.map(buildObjCard).join("")}

      <div class="section-header-bar" style="background:var(--uet-red);">
        <h3>PHẦN II: TỰ LUẬN (5.0 ĐIỂM — 8 CÂU)</h3>
        <span>Khuyên làm trong ~33 phút</span>
      </div>
      <h4 style="color:var(--uet-navy);margin:1rem 0 0.5rem;">II.1. Viết biểu thức Đại số quan hệ (4 câu = 2.5đ)</h4>
      <details class="schema-drawer" open>
        <summary>📋 Bấm để ẩn/hiện Lược đồ CSDL cho phần Đại số quan hệ</summary>
        ${ex.raSchemaHtml}
      </details>
      ${ras.map(buildEssayCard).join("")}

      <h4 style="color:var(--uet-navy);margin:1.25rem 0 0.5rem;">II.2. Viết câu lệnh truy vấn SQL — MySQL (4 câu = 2.5đ)</h4>
      <details class="schema-drawer" open>
        <summary>📋 Bấm để ẩn/hiện Lược đồ CSDL cho phần SQL</summary>
        ${ex.sqlSchemaHtml}
      </details>
      ${sqls.map(buildEssayCard).join("")}
    `;

    container.innerHTML = html;

    // Bind objective inputs
    ex.objective.forEach((q) => {
      container.querySelectorAll(`input[name="${q.id}"]`).forEach((inp) => {
        inp.addEventListener("change", () => {
          if (q.type === "single") {
            examRuntime.answers[q.id] = Number(inp.value);
          } else if (q.type === "tf") {
            examRuntime.answers[q.id] = inp.value === "true";
          } else {
            const noneInp = container.querySelector(`input[name="${q.id}"][data-none="true"]`);
            const numInps = Array.from(container.querySelectorAll(`input[name="${q.id}"]:not([data-none="true"])`));
            if (inp.dataset.none === "true") {
              if (inp.checked) {
                numInps.forEach((x) => (x.checked = false));
                examRuntime.answers[q.id] = [];
              } else {
                delete examRuntime.answers[q.id];
              }
            } else {
              if (inp.checked && noneInp) noneInp.checked = false;
              const checked = numInps.filter((x) => x.checked).map((x) => Number(x.value));
              if (checked.length) examRuntime.answers[q.id] = checked.sort((a, b) => a - b);
              else if (noneInp && noneInp.checked) examRuntime.answers[q.id] = [];
              else delete examRuntime.answers[q.id];
            }
          }
          renderPalette();
        });
      });
    });

    // Bind essay textareas
    container.querySelectorAll(".essay-area").forEach((ta) => {
      ta.addEventListener("input", () => {
        const val = ta.value;
        if (val.trim()) examRuntime.answers[ta.dataset.qid] = val;
        else delete examRuntime.answers[ta.dataset.qid];
        renderPalette();
      });
    });

    // Bind symbol insert buttons
    container.querySelectorAll(".sym-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const ta = document.getElementById(btn.dataset.target);
        if (!ta || ta.disabled) return;
        insertAtCursor(ta, btn.dataset.insert);
      });
    });

    // Bind flag buttons
    container.querySelectorAll(".btn-flag").forEach((btn) => {
      btn.addEventListener("click", () => {
        const qid = btn.dataset.qid;
        if (examRuntime.flags.has(qid)) {
          examRuntime.flags.delete(qid);
          btn.textContent = "⚑ Đánh dấu";
          btn.classList.remove("btn-danger");
          btn.classList.add("btn-secondary");
        } else {
          examRuntime.flags.add(qid);
          btn.textContent = "⚑ Đã đánh dấu";
          btn.classList.remove("btn-secondary");
          btn.classList.add("btn-danger");
        }
        renderPalette();
      });
    });
  }

  function renderPalette() {
    const ex = examRuntime.exam;
    if (!ex) return;
    const grid = document.getElementById("palette-grid");
    const all = [
      ...ex.objective.map((q, i) => ({ id: q.id, label: String(i + 1), kind: "obj", q })),
      ...ex.essay.map((q) => ({ id: q.id, label: q.code.replace("ĐSQH ", "Đ").replace("SQL ", "S"), kind: "essay", q }))
    ];

    let answeredCount = 0;
    grid.innerHTML = "";
    all.forEach((item) => {
      const hasAns = examRuntime.answers[item.id] !== undefined;
      if (hasAns) answeredCount++;
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "pal-btn";
      btn.textContent = item.label;
      btn.title = item.q.code;

      if (examRuntime.submitted && item.kind === "obj") {
        btn.classList.add(isObjCorrect(item.q, examRuntime.answers[item.id]) ? "graded-ok" : "graded-err");
      } else if (examRuntime.submitted && item.kind === "essay") {
        const set = examRuntime.rubricChecked[item.id] || new Set();
        let sc = 0;
        set.forEach((idx) => (sc += item.q.rubric[idx].pts));
        sc = round2(sc);
        if (sc >= item.q.points) btn.classList.add("graded-ok");
        else if (sc > 0) btn.classList.add("graded-partial");
        else btn.classList.add("graded-err");
      } else if (examRuntime.flags.has(item.id)) {
        btn.classList.add("flagged");
      } else if (hasAns) {
        btn.classList.add("answered");
      }

      btn.addEventListener("click", () => {
        const pal = document.getElementById("exam-palette");
        const togglePal = document.getElementById("btn-toggle-exam-palette");
        if (pal && pal.classList.contains("mobile-open")) {
          pal.classList.remove("mobile-open");
          if (togglePal) togglePal.setAttribute("aria-expanded", "false");
        }
        const el = document.getElementById("card-" + item.id);
        if (el) el.scrollIntoView({ behavior: "smooth", block: "center" });
      });
      grid.appendChild(btn);
    });

    document.getElementById("palette-stats").innerHTML = `
      Đã trả lời: <strong>${answeredCount} / ${all.length}</strong> câu<br/>
      Đang đánh dấu: <strong>${examRuntime.flags.size}</strong> câu
    `;
  }

  function isObjCorrect(q, userAns) {
    if (userAns === undefined) return false;
    if (q.type === "single" || q.type === "tf") return userAns === q.answer;
    if (!Array.isArray(userAns)) return false;
    if (userAns.length !== q.answer.length) return false;
    return q.answer.every((v, i) => userAns[i] === v);
  }

  function submitExam() {
    if (examRuntime.submitted) return;
    const ex = examRuntime.exam;
    examRuntime.submitted = true;
    stopTimer();
    document.getElementById("btn-pause-timer").disabled = true;
    document.getElementById("btn-submit-exam").disabled = true;

    // Disable all inputs & textareas
    const container = document.getElementById("exam-questions-container");
    container.querySelectorAll("input, textarea").forEach((el) => (el.disabled = true));

    let objScore = 0;
    let objCorrectCount = 0;
    const letters = ["A", "B", "C", "D", "E", "F"];

    ex.objective.forEach((q) => {
      const userAns = examRuntime.answers[q.id];
      const ok = isObjCorrect(q, userAns);
      if (ok) {
        objScore += q.points;
        objCorrectCount++;
      }

      // Highlight options
      if (q.type === "single") {
        container.querySelectorAll(`.opt-label[data-qid="${q.id}"]`).forEach((lbl) => {
          const i = Number(lbl.dataset.idx);
          if (i === q.answer) lbl.classList.add("is-correct");
          else if (i === userAns) lbl.classList.add("is-wrong");
        });
      } else if (q.type === "multi") {
        const hasArr = Array.isArray(userAns);
        const uArr = hasArr ? userAns : [];
        const userChoseNone = hasArr && uArr.length === 0;
        const answerIsNone = q.answer.length === 0;
        container.querySelectorAll(`.opt-label[data-qid="${q.id}"]`).forEach((lbl) => {
          if (lbl.dataset.none === "true") {
            if (answerIsNone) lbl.classList.add("is-correct");
            else if (userChoseNone) lbl.classList.add("is-wrong");
          } else {
            const i = Number(lbl.dataset.idx);
            if (q.answer.includes(i)) lbl.classList.add("is-correct");
            else if (uArr.includes(i)) lbl.classList.add("is-wrong");
          }
        });
      } else {
        container.querySelectorAll(`.opt-label[data-qid="${q.id}"]`).forEach((lbl) => {
          const v = lbl.dataset.val === "true";
          if (v === q.answer) lbl.classList.add("is-correct");
          else if (v === userAns) lbl.classList.add("is-wrong");
        });
      }

      let rightLabel = "";
      if (q.type === "single") rightLabel = letters[q.answer];
      else if (q.type === "tf") rightLabel = q.answer ? "ĐÚNG" : "SAI";
      else if (q.answer.length === 0) rightLabel = "∅ KHÔNG CÓ ĐÁP ÁN NÀO ĐÚNG (0/4)";
      else if (q.answer.length === q.options.length) rightLabel = `${q.answer.map((i) => letters[i]).join(", ")} (Đúng hết cả ${q.options.length}/${q.options.length} đáp án!)`;
      else rightLabel = q.answer.map((i) => letters[i]).join(", ");

      const exp = document.getElementById("exp-" + q.id);
      exp.style.display = "block";
      exp.style.borderLeftColor = ok ? "#059669" : "var(--uet-red)";
      exp.innerHTML = `
        <strong style="color:${ok ? "var(--ok-text)" : "var(--err-text)"};">
          ${ok ? `✓ Chính xác (+${q.points}đ)` : `✗ Chưa đúng (0đ) — Đáp án đúng: ${rightLabel}`}
        </strong>
        <p style="margin:0.35rem 0 0;">${escapeHtml(q.explain)}</p>
      `;
    });

    examRuntime.objScore = round2(objScore);
    examRuntime.objCorrectCount = objCorrectCount;

    // Auto-grade each essay question & render verdict + re-grade + manual rubric override
    function renderEssayGrading(q) {
      const userRaw = examRuntime.answers[q.id] || "";
      const graded = window.ESSAY_GRADER
        ? window.ESSAY_GRADER.gradeEssay(q, userRaw)
        : {
            score: 0,
            maxScore: q.points,
            empty: !userRaw.trim(),
            checkedIndices: [],
            items: q.rubric.map((r) => ({ pts: r.pts, text: r.text, ok: false, reason: "Không có bộ chấm" })),
            traps: []
          };

      examRuntime.rubricChecked[q.id] = new Set(graded.checkedIndices);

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

      function renderMiniTable(title, tableObj, maxRows) {
        if (!tableObj) return "";
        const lim = maxRows || 6;
        const fmt = window.ESSAY_GRADER && window.ESSAY_GRADER.formatCell ? window.ESSAY_GRADER.formatCell : (v) => (v === null || v === undefined ? "NULL" : String(v));
        const headHtml = tableObj.cols.map((c) => `<th>${escapeHtml(c)}</th>`).join("");
        const bodyRows = tableObj.rows.slice(0, lim);
        const bodyHtml = bodyRows.length
          ? bodyRows
              .map((r) => `<tr>${r.map((v) => `<td>${escapeHtml(fmt(v))}</td>`).join("")}</tr>`)
              .join("")
          : `<tr><td colspan="${Math.max(1, tableObj.cols.length)}" style="text-align:center;color:var(--text-muted);font-style:italic;">(0 dòng — rỗng)</td></tr>`;
        const moreNote = tableObj.rows.length > lim ? `<div class="ag-more-note">... và còn ${tableObj.rows.length - lim} dòng nữa</div>` : "";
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

      let execHtml = "";
      if (graded.exec) {
        const exRes = graded.exec;
        const fmt = window.ESSAY_GRADER && window.ESSAY_GRADER.formatCell ? window.ESSAY_GRADER.formatCell : (v) => (v === null || v === undefined ? "NULL" : String(v));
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
              <summary>Xem bảng kết quả chạy thử (${exRes.actual.rows.length} dòng)</summary>
              <div class="ag-diff-grid single">${renderMiniTable("Kết quả bài em chạy ra", exRes.actual, 6)}</div>
            </details>`;
        } else if (exRes.status === "mismatch" && exRes.actual && exRes.expected) {
          detailsHtml = `
            <details class="ag-exec-details" open>
              <summary>So sánh chi tiết: Bài em chạy ra vs Đáp án chuẩn</summary>
              <div class="ag-diff-grid">
                ${renderMiniTable("Bài em chạy ra", exRes.actual, 6)}
                ${renderMiniTable("Đáp án chuẩn cần ra", exRes.expected, 6)}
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

      const rubricHtml = q.rubric
        .map((item, idx) => {
          const isChecked = examRuntime.rubricChecked[q.id].has(idx);
          return `
          <label class="rubric-item">
            <input type="checkbox" class="rubric-cb" data-qid="${q.id}" data-idx="${idx}" ${isChecked ? "checked" : ""} />
            <span><strong>[+${item.pts}đ]</strong> ${escapeHtml(item.text)}</span>
          </label>`;
        })
        .join("");

      const exp = document.getElementById("exp-" + q.id);
      exp.style.display = "block";
      exp.innerHTML = `
        <div class="autograde-card ${agCls}">
          <div class="ag-head">
            <div style="display:flex;align-items:center;gap:0.5rem;flex-wrap:wrap;">
              <strong style="color:var(--uet-navy);">🤖 Hệ thống tự động chấm (Chạy thử thật trên CSDL mẫu):</strong>
              <span class="pill ${agBadgeCls}" id="ag-score-${q.id}">${graded.score.toFixed(2)} / ${q.points}đ (${passedCount}/${q.rubric.length} ý đạt)</span>
            </div>
            <div class="ag-actions">
              <button type="button" class="btn btn-secondary btn-sm btn-edit-regrade" data-qid="${q.id}">✏️ Sửa &amp; Chấm lại</button>
            </div>
          </div>
          ${execHtml}
          <ul class="ag-list">${agItemsHtml}</ul>
          ${trapsHtml}
        </div>
        <div class="explain-box" style="border-left-color:#059669;">
          <strong>Đáp án chuẩn tham khảo:</strong>
          <pre class="code-block" style="margin:0.45rem 0;">${escapeHtml(q.modelAnswer)}</pre>
          <p style="margin:0.35rem 0 0;color:var(--warn-text);"><strong>⚠ Lưu ý chấm bài:</strong> ${escapeHtml(q.note)}</p>
        </div>
        <div class="rubric-box">
          <strong style="color:var(--info-text);">📋 Barem chi tiết (đã tự động tích — em có thể chỉnh tay nếu viết cách tương đương khác):</strong>
          <div style="margin-top:0.35rem;">${rubricHtml}</div>
        </div>
      `;

      exp.querySelectorAll(".rubric-cb").forEach((cb) => {
        cb.addEventListener("change", () => {
          const set = examRuntime.rubricChecked[q.id];
          const idx = Number(cb.dataset.idx);
          if (cb.checked) set.add(idx);
          else set.delete(idx);
          let curSc = 0;
          set.forEach((i) => (curSc += q.rubric[i].pts));
          curSc = round2(curSc);
          const badge = document.getElementById("ag-score-" + q.id);
          if (badge) {
            badge.textContent = `${curSc.toFixed(2)} / ${q.points}đ (${set.size}/${q.rubric.length} ý đạt)`;
            badge.className = "pill " + (curSc >= q.points ? "pill-ok" : curSc > 0 ? "pill-warn" : "pill-red");
          }
          updateScoreBanner(examRuntime.objCorrectCount);
          renderPalette();
        });
      });

      const editBtn = exp.querySelector(".btn-edit-regrade");
      if (editBtn) {
        editBtn.addEventListener("click", () => {
          const ta = document.getElementById("ta-" + q.id);
          if (!ta) return;
          if (ta.disabled) {
            ta.disabled = false;
            ta.focus();
            editBtn.textContent = "⚡ Chấm lại tự động";
            editBtn.classList.remove("btn-secondary");
            editBtn.classList.add("btn-ok");
          } else {
            examRuntime.answers[q.id] = ta.value;
            ta.disabled = true;
            renderEssayGrading(q);
            updateScoreBanner(examRuntime.objCorrectCount);
            renderPalette();
          }
        });
      }
    }

    ex.essay.forEach((q) => renderEssayGrading(q));

    updateScoreBanner(objCorrectCount);
    renderPalette();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function updateScoreBanner(objCorrectCount) {
    const ex = examRuntime.exam;
    let raScore = 0;
    let sqlScore = 0;
    ex.essay.forEach((q) => {
      const set = examRuntime.rubricChecked[q.id] || new Set();
      set.forEach((idx) => {
        if (q.type === "ra") raScore += q.rubric[idx].pts;
        else sqlScore += q.rubric[idx].pts;
      });
    });
    raScore = round2(raScore);
    sqlScore = round2(sqlScore);
    const total = round2(examRuntime.objScore + raScore + sqlScore);

    if (ex.isRandom) {
      state.randomHistory = state.randomHistory || [];
      const existingIdx = state.randomHistory.findIndex((h) => h.id === ex.id);
      const shortLabel = ex.title.split("—")[0].trim();
      const entry = { id: ex.id, label: shortLabel, score: total };
      if (existingIdx >= 0) state.randomHistory[existingIdx] = entry;
      else state.randomHistory.push(entry);
      if (state.randomHistory.length > 10) state.randomHistory = state.randomHistory.slice(-10);
      saveState();
      renderExamLobby();
    } else if (state.bestScores[ex.id] === undefined || total > state.bestScores[ex.id]) {
      state.bestScores[ex.id] = total;
      saveState();
      renderExamLobby();
    }

    let remark = "";
    if (total >= 8.5) remark = "Xuất sắc! Bạn đã nắm chắc cả Chương 3 lẫn Chương 4 rồi, cứ giữ bình tĩnh vào phòng thi là A/A+ trong tầm tay!";
    else if (total >= 7.0) remark = "Kết quả rất ổn! Chỉ cần xem kỹ lại những câu trắc nghiệm sai và mấy bẫy NULL/phép chia là vượt mốc 8.5 dễ dàng.";
    else if (total >= 5.0) remark = "Đã qua mức an toàn rồi, cố thêm một chút nữa! Xem lại phần tự luận bị mất điểm ở ý nào và ôn lại đúng bài giảng đó ở Tab 1 nhé.";
    else remark = "Không sao hết! Lần đầu làm đề tổng hợp hay bị quên là chuyện rất bình thường. Đọc kỹ lời giải từng câu sai rồi quay lại Tab 1 ôn chậm lại 20 phút, làm lại lần 2 chắc chắn tăng vọt!";

    const banner = document.getElementById("exam-result-banner");
    banner.style.display = "block";
    banner.innerHTML = `
      <div class="score-summary-card">
        <h3 style="margin:0;color:var(--uet-navy);">🎓 Phiếu Kết Quả — ${escapeHtml(ex.title)}</h3>
        <p style="margin:0.35rem 0 0;font-size:0.9rem;color:var(--text-secondary);">
          🤖 Hệ thống đã <strong>tự động chấm trọn bộ 10.0 điểm</strong> (cả Trắc nghiệm 5.0đ lẫn Tự luận ĐSQH &amp; SQL 5.0đ theo từng ý barem)! Em có thể bấm <strong>✏️ Sửa &amp; Chấm lại</strong> ngay trên từng câu tự luận để luyện sửa lỗi.
        </p>
        <div class="score-grid">
          <div class="score-tile">
            <div class="score-val" style="color:var(--uet-red);">${total.toFixed(2)} / 10</div>
            <div class="score-label">Tổng điểm hiện tại</div>
          </div>
          <div class="score-tile">
            <div class="score-val">${examRuntime.objScore.toFixed(2)} / 5.0</div>
            <div class="score-label">Trắc nghiệm (${objCorrectCount}/${ex.objective.length} câu đúng)</div>
          </div>
          <div class="score-tile">
            <div class="score-val">${raScore.toFixed(2)} / 2.5</div>
            <div class="score-label">Tự luận ĐSQH (tự động chấm)</div>
          </div>
          <div class="score-tile">
            <div class="score-val">${sqlScore.toFixed(2)} / 2.5</div>
            <div class="score-label">Tự luận SQL (tự động chấm)</div>
          </div>
        </div>
        <div class="callout callout-analogy" style="margin:0.5rem 0 0;">
          <strong>Nhận xét &amp; gợi ý ôn tiếp:</strong> ${escapeHtml(remark)}
        </div>
        <div style="margin-top:0.85rem;display:flex;flex-wrap:wrap;gap:0.6rem;">
          <button type="button" class="btn btn-danger btn-sm" id="btn-roll-next-random">🎲 Trộn ngay 1 đề mới khác (60 phút)</button>
        </div>
      </div>
    `;
    const btnNextRand = document.getElementById("btn-roll-next-random");
    if (btnNextRand) {
      btnNextRand.addEventListener("click", () => {
        const cfg = ex.randomConfig || { focus: "all", raPick: "random", sqlPick: "random" };
        startExamObj(buildRandomExam(cfg.focus, cfg.raPick, cfg.sqlPick));
      });
    }
  }

  function initExamControls() {
    const btnTogglePal = document.getElementById("btn-toggle-exam-palette");
    const palEl = document.getElementById("exam-palette");
    if (btnTogglePal && palEl) {
      btnTogglePal.addEventListener("click", () => {
        const open = palEl.classList.toggle("mobile-open");
        btnTogglePal.setAttribute("aria-expanded", String(open));
      });
    }

    document.getElementById("btn-pause-timer").addEventListener("click", (e) => {
      if (examRuntime.submitted) return;
      examRuntime.paused = !examRuntime.paused;
      e.target.textContent = examRuntime.paused ? "Tiếp tục" : "Tạm dừng";
    });

    document.getElementById("btn-submit-exam").addEventListener("click", () => {
      if (confirm("Em muốn nộp bài và mở đáp án chấm điểm ngay bây giờ chứ?")) {
        submitExam();
      }
    });

    document.getElementById("btn-exit-exam").addEventListener("click", () => {
      if (!examRuntime.submitted && !confirm("Bài đang làm chưa nộp sẽ không được lưu. Em vẫn muốn quay về sảnh đề?")) {
        return;
      }
      stopTimer();
      document.getElementById("exam-active").style.display = "none";
      document.getElementById("exam-lobby").style.display = "block";
      renderExamLobby();
    });
  }

  // -------------------- VIEW 4: PAST EXAMS --------------------
  function renderPastExams() {
    const wrap = document.getElementById("past-exams-container");
    wrap.innerHTML = "";
    window.PAST_EXAMS_DATA.forEach((sec) => {
      const h = document.createElement("div");
      h.className = "section-header-bar";
      h.innerHTML = `<h3>${escapeHtml(sec.group)}</h3><span>${sec.items.length} câu</span>`;
      wrap.appendChild(h);

      sec.items.forEach((item) => {
        const card = document.createElement("div");
        card.className = "past-q-card";
        card.innerHTML = `
          <h4 style="margin:0 0 0.35rem;color:var(--uet-navy);">${escapeHtml(item.title)}</h4>
          <p style="margin:0;color:var(--text-secondary);font-size:0.94rem;">${escapeHtml(item.body)}</p>
          <details>
            <summary>Xem đáp án &amp; giải thích chi tiết</summary>
            <div style="margin-top:0.5rem;">${item.answer}</div>
          </details>
        `;
        wrap.appendChild(card);
      });
    });
  }

  // -------------------- VIEW 5: HANDBOOK (FULL THEORY & ESSAY TIPS) --------------------
  const handbookState = { mode: "theory", query: "" };

  function initHandbook() {
    const btns = Array.from(document.querySelectorAll(".hb-tab"));
    const search = document.getElementById("hb-search");
    if (!btns.length || !window.CHEATSHEET_DATA) return;

    btns.forEach((b) => {
      b.addEventListener("click", () => {
        handbookState.mode = b.dataset.hb;
        btns.forEach((x) => {
          x.classList.toggle("btn-primary", x === b);
          x.classList.toggle("btn-secondary", x !== b);
        });
        renderHandbook();
      });
    });

    search.addEventListener("input", () => {
      handbookState.query = search.value.trim().toLowerCase();
      renderHandbook();
    });

    renderHandbook();
  }

  function renderHandbook() {
    const wrap = document.getElementById("handbook-content");
    const data = window.CHEATSHEET_DATA;
    const q = handbookState.query;

    if (handbookState.mode === "theory") {
      const matched = data.theorySections.filter((sec) => {
        if (!q) return true;
        const plain = (sec.tag + " " + sec.title + " " + sec.html).replace(/<[^>]+>/g, " ").toLowerCase();
        return plain.includes(q);
      });
      if (!matched.length) {
        wrap.innerHTML = `<div class="card"><p style="margin:0;">Không thấy mục lý thuyết nào khớp từ khóa "<strong>${escapeHtml(q)}</strong>". Thử đổi sang mục B (Mẹo ĐSQH) hoặc mục C (Mẹo SQL) nhé!</p></div>`;
        return;
      }
      wrap.innerHTML = matched
        .map(
          (sec) => `
          <div class="card">
            <span class="pill pill-navy">${escapeHtml(sec.tag)}</span>
            <h3 style="margin-top:0.5rem;">${escapeHtml(sec.title)}</h3>
            ${sec.html}
          </div>`
        )
        .join("");
      return;
    }

    const isSql = handbookState.mode === "sql";
    const list = isSql ? data.sqlTips : data.raTips;
    const matched = list.filter((item) => {
      if (!q) return true;
      return (item.num + " " + item.keyword + " " + item.ops + " " + item.template + " " + item.trap).toLowerCase().includes(q);
    });

    if (!matched.length) {
      wrap.innerHTML = `<div class="card"><p style="margin:0;">Không tìm thấy mẹo nào khớp từ khóa "<strong>${escapeHtml(q)}</strong>".</p></div>`;
      return;
    }

    const intro = isSql
      ? `<div class="callout callout-tip" style="margin-top:0;"><strong>Quy trình 4 bước viết mọi câu SQL khó trong phòng thi:</strong> (1) Xác định bảng trong <code>FROM / JOIN</code> → (2) Lọc dòng bằng <code>WHERE</code> → (3) Nếu có từ <em>"mỗi / từng / tổng / đếm / TB"</em> thì <code>GROUP BY</code> + <code>HAVING</code> → (4) Nếu có <em>"không / chưa / tất cả / lớn nhất / so với trung bình"</em> thì lắp đúng khuôn mẫu bên dưới!</div>`
      : `<div class="callout callout-analogy" style="margin-top:0;"><strong>Quy trình 3 bước viết mọi câu Đại số quan hệ không bao giờ rối ngoặc:</strong> (1) Đọc từ khóa để chọn phép toán chủ đạo (<code>σ, ⋈, ∪, ∩, −, ÷, ℱ, ⟕</code>) → (2) Tách thành từng bước nhỏ <code>B1 ← ...</code>, <code>B2 ← ...</code> → (3) Soát lại 2 thứ: <em>tính khả hợp</em> (trước <code>∪, ∩, −</code>) và <em>đã bỏ cột thừa chưa</em> (trước <code>÷</code>)!</div>`;

    wrap.innerHTML =
      intro +
      matched
        .map(
          (t) => `
          <div class="tip-card ${isSql ? "sql-tip" : ""}">
            <div class="tip-head">
              <span class="pill ${isSql ? "pill-ok" : "pill-navy"}">${escapeHtml(t.num)}</span>
              <span class="pill pill-warn">${escapeHtml(t.ops)}</span>
              <strong style="color:var(--uet-navy);">${escapeHtml(t.keyword)}</strong>
            </div>
            <pre class="code-block" style="margin:0.45rem 0;">${escapeHtml(t.template)}</pre>
            <div class="tip-trap"><strong>⚠️ Bẫy hay mất điểm:</strong> ${escapeHtml(t.trap)}</div>
          </div>`
        )
        .join("");
  }

  // -------------------- Boot --------------------
  document.addEventListener("DOMContentLoaded", () => {
    initTopControls();
    renderLesson(state.lastLessonId);
    initLab();
    renderExamLobby();
    initRandomExamBuilder();
    initExamControls();
    renderPastExams();
    initHandbook();
    if (window.PRACTICE_ROOMS && window.PRACTICE_ROOMS.init) {
      window.PRACTICE_ROOMS.init();
    }
    if (window.XSTK_APP && window.XSTK_APP.ensureInit) {
      window.XSTK_APP.ensureInit();
    }
    if (window.DSA_APP && window.DSA_APP.ensureInit) {
      window.DSA_APP.ensureInit();
    }
    // Restore subject from URL hash (#csdl / #xstk / #dsa) or localStorage
    let initSubj = "csdl";
    try {
      const h = (location.hash || "").replace("#", "").toLowerCase();
      if (h === "xstk" || h === "csdl" || h === "dsa") initSubj = h;
      else {
        const saved = localStorage.getItem("uet_active_subject_v1");
        if (saved === "xstk" || saved === "csdl" || saved === "dsa") initSubj = saved;
      }
    } catch (_) {}
    switchSubject(initSubj);
  });
})();
