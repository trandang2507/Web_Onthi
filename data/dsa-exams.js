/* ============================================================================
   data/dsa-exams.js — Ngân hàng 72 Câu Thi Cuối Kỳ Chuẩn UET (12 Mảng × 6 Câu)
   & 6 Đề Thi Cuối Kỳ Thật (12 Câu · 75p UET.CS / 90p INT · 10.00 điểm)
   Tổng hợp tinh hoa từ: Đề Giữa Kỳ 2026 (Midterm_2026_1) + Đề Cuối Kỳ INT UET
   (2019–2026) + Đề cương DSA_On_Thi.pdf + Bài tập tổng hợp COS226
   ============================================================================ */

(function () {
  "use strict";

  // -------------------- SƠ ĐỒ SVG TRỰC QUAN NHƯ TỜ ĐỀ THI THẬT UET --------------------
  const SVG_HEAP_GK26 = `
    <div class="dsvg-box">
      <svg viewBox="0 0 460 220" class="dsvg-fig" role="img" aria-label="Sơ đồ cây Max-Heap 11 nút Đề GK 2026">
        <g stroke="#475569" stroke-width="2">
          <line x1="230" y1="26" x2="125" y2="76"/><line x1="230" y1="26" x2="335" y2="76"/>
          <line x1="125" y1="76" x2="72" y2="132"/><line x1="125" y1="76" x2="178" y2="132"/>
          <line x1="335" y1="76" x2="282" y2="132"/><line x1="335" y1="76" x2="388" y2="132"/>
          <line x1="72" y1="132" x2="42" y2="188"/><line x1="72" y1="132" x2="102" y2="188"/>
          <line x1="178" y1="132" x2="148" y2="188"/><line x1="178" y1="132" x2="208" y2="188"/>
          <line x1="282" y1="132" x2="252" y2="188" stroke="#DC2626" stroke-dasharray="5,4"/>
        </g>
        <g font-family="system-ui,sans-serif" font-size="13" font-weight="700" text-anchor="middle" dominant-baseline="central">
          <circle cx="230" cy="26" r="18" fill="#EFF6FF" stroke="#1E3A8A" stroke-width="2"/><text x="230" y="26" fill="#0F172A">80</text>
          <circle cx="125" cy="76" r="18" fill="#EFF6FF" stroke="#1E3A8A" stroke-width="2"/><text x="125" y="76" fill="#0F172A">75</text>
          <circle cx="335" cy="76" r="18" fill="#EFF6FF" stroke="#1E3A8A" stroke-width="2"/><text x="335" y="76" fill="#0F172A">70</text>
          <circle cx="72" cy="132" r="18" fill="#EFF6FF" stroke="#1E3A8A" stroke-width="2"/><text x="72" y="132" fill="#0F172A">50</text>
          <circle cx="178" cy="132" r="18" fill="#EFF6FF" stroke="#1E3A8A" stroke-width="2"/><text x="178" y="132" fill="#0F172A">40</text>
          <circle cx="282" cy="132" r="18" fill="#EFF6FF" stroke="#1E3A8A" stroke-width="2"/><text x="282" y="132" fill="#0F172A">10</text>
          <circle cx="388" cy="132" r="18" fill="#EFF6FF" stroke="#1E3A8A" stroke-width="2"/><text x="388" y="132" fill="#0F172A">15</text>
          <circle cx="42" cy="188" r="18" fill="#EFF6FF" stroke="#1E3A8A" stroke-width="2"/><text x="42" y="188" fill="#0F172A">20</text>
          <circle cx="102" cy="188" r="18" fill="#EFF6FF" stroke="#1E3A8A" stroke-width="2"/><text x="102" y="188" fill="#0F172A">10</text>
          <circle cx="148" cy="188" r="18" fill="#EFF6FF" stroke="#1E3A8A" stroke-width="2"/><text x="148" y="188" fill="#0F172A">25</text>
          <circle cx="208" cy="188" r="18" fill="#EFF6FF" stroke="#1E3A8A" stroke-width="2"/><text x="208" y="188" fill="#0F172A">25</text>
          <circle cx="252" cy="188" r="18" fill="#FEF2F2" stroke="#DC2626" stroke-width="2" stroke-dasharray="4,3"/><text x="252" y="188" fill="#DC2626">79?</text>
        </g>
      </svg>
      <div class="dsvg-cap">Biểu diễn cây Max-Heap 11 phần tử (vị trí mới chèn k = 12 vẽ nét đứt đỏ)</div>
    </div>`;

  const SVG_TREE_BFS_2223 = `
    <div class="dsvg-box">
      <svg viewBox="0 0 460 225" class="dsvg-fig" role="img" aria-label="Đồ thị cây 15 đỉnh từ G (Đề CK 2022–2023)">
        <g stroke="#475569" stroke-width="2">
          <line x1="210" y1="26" x2="80" y2="80"/><line x1="210" y1="26" x2="210" y2="80"/><line x1="210" y1="26" x2="340" y2="80"/>
          <line x1="80" y1="80" x2="42" y2="138"/><line x1="80" y1="80" x2="115" y2="138"/>
          <line x1="210" y1="80" x2="178" y2="138"/><line x1="210" y1="80" x2="245" y2="138"/>
          <line x1="340" y1="80" x2="305" y2="138"/><line x1="340" y1="80" x2="385" y2="138"/>
          <line x1="178" y1="138" x2="152" y2="196"/><line x1="178" y1="138" x2="206" y2="196"/>
          <line x1="385" y1="138" x2="338" y2="196"/><line x1="385" y1="138" x2="385" y2="196"/><line x1="385" y1="138" x2="432" y2="196"/>
        </g>
        <g font-family="system-ui,sans-serif" font-size="13" font-weight="700" text-anchor="middle" dominant-baseline="central">
          <circle cx="210" cy="26" r="16" fill="#DBEAFE" stroke="#1E3A8A" stroke-width="2.2"/><text x="210" y="26" fill="#1E3A8A">G</text>
          <circle cx="80" cy="80" r="16" fill="#F8FAFC" stroke="#334155" stroke-width="2"/><text x="80" y="80">B</text>
          <circle cx="210" cy="80" r="16" fill="#F8FAFC" stroke="#334155" stroke-width="2"/><text x="210" y="80">F</text>
          <circle cx="340" cy="80" r="16" fill="#F8FAFC" stroke="#334155" stroke-width="2"/><text x="340" y="80">K</text>
          <circle cx="42" cy="138" r="16" fill="#F8FAFC" stroke="#334155" stroke-width="2"/><text x="42" y="138">A</text>
          <circle cx="115" cy="138" r="16" fill="#F8FAFC" stroke="#334155" stroke-width="2"/><text x="115" y="138">C</text>
          <circle cx="178" cy="138" r="16" fill="#F8FAFC" stroke="#334155" stroke-width="2"/><text x="178" y="138">E</text>
          <circle cx="245" cy="138" r="16" fill="#FEF3C7" stroke="#D97706" stroke-width="2.2"/><text x="245" y="138" fill="#92400E">I</text>
          <circle cx="305" cy="138" r="16" fill="#F8FAFC" stroke="#334155" stroke-width="2"/><text x="305" y="138">J</text>
          <circle cx="385" cy="138" r="16" fill="#F8FAFC" stroke="#334155" stroke-width="2"/><text x="385" y="138">N</text>
          <circle cx="152" cy="196" r="16" fill="#F8FAFC" stroke="#334155" stroke-width="2"/><text x="152" y="196">D</text>
          <circle cx="206" cy="196" r="16" fill="#F8FAFC" stroke="#334155" stroke-width="2"/><text x="206" y="196">H</text>
          <circle cx="338" cy="196" r="16" fill="#F8FAFC" stroke="#334155" stroke-width="2"/><text x="338" y="196">L</text>
          <circle cx="385" cy="196" r="16" fill="#F8FAFC" stroke="#334155" stroke-width="2"/><text x="385" y="196">M</text>
          <circle cx="432" cy="196" r="16" fill="#F8FAFC" stroke="#334155" stroke-width="2"/><text x="432" y="196">O</text>
        </g>
      </svg>
      <div class="dsvg-cap">Đồ thị vô hướng không trọng số gồm 15 đỉnh (xuất phát BFS từ đỉnh G — Đề CK 2022–2023)</div>
    </div>`;

  const SVG_GRAPH_PRIM_2021 = `
    <div class="dsvg-box">
      <svg viewBox="0 0 430 215" class="dsvg-fig" role="img" aria-label="Đồ thị vô hướng 6 đỉnh 0..5 tìm MST (Đề CK 2020–2021)">
        <g stroke="#475569" stroke-width="2">
          <line x1="65" y1="36" x2="255" y2="36"/><line x1="65" y1="36" x2="65" y2="178"/>
          <line x1="65" y1="36" x2="168" y2="112"/><line x1="65" y1="178" x2="168" y2="112"/>
          <line x1="65" y1="178" x2="255" y2="178"/><line x1="168" y1="112" x2="255" y2="36"/>
          <line x1="168" y1="112" x2="255" y2="178"/><line x1="255" y1="36" x2="255" y2="178"/>
          <line x1="255" y1="36" x2="365" y2="112"/><line x1="255" y1="178" x2="365" y2="112"/>
        </g>
        <g font-family="system-ui,sans-serif" font-size="12" font-weight="800" fill="#B91C1C" text-anchor="middle">
          <rect x="148" y="21" width="22" height="18" rx="4" fill="#FFF"/><text x="159" y="34">4</text>
          <rect x="44" y="96" width="20" height="18" rx="4" fill="#FFF"/><text x="54" y="109">7</text>
          <rect x="108" y="64" width="20" height="18" rx="4" fill="#FFF"/><text x="118" y="77">3</text>
          <rect x="108" y="138" width="20" height="18" rx="4" fill="#FFF"/><text x="118" y="151">8</text>
          <rect x="148" y="182" width="22" height="18" rx="4" fill="#FFF"/><text x="159" y="195">2</text>
          <rect x="203" y="63" width="20" height="18" rx="4" fill="#FFF"/><text x="213" y="76">1</text>
          <rect x="203" y="138" width="20" height="18" rx="4" fill="#FFF"/><text x="213" y="151">8</text>
          <rect x="259" y="96" width="20" height="18" rx="4" fill="#FFF"/><text x="269" y="109">6</text>
          <rect x="306" y="62" width="20" height="18" rx="4" fill="#FFF"/><text x="316" y="75">9</text>
          <rect x="306" y="138" width="20" height="18" rx="4" fill="#FFF"/><text x="316" y="151">5</text>
        </g>
        <g font-family="system-ui,sans-serif" font-size="13" font-weight="800" text-anchor="middle" dominant-baseline="central">
          <circle cx="65" cy="36" r="17" fill="#DBEAFE" stroke="#1E3A8A" stroke-width="2"/><text x="65" y="36" fill="#1E3A8A">0</text>
          <circle cx="65" cy="178" r="17" fill="#F8FAFC" stroke="#334155" stroke-width="2"/><text x="65" y="178">1</text>
          <circle cx="255" cy="178" r="17" fill="#F8FAFC" stroke="#334155" stroke-width="2"/><text x="255" y="178">2</text>
          <circle cx="168" cy="112" r="17" fill="#F8FAFC" stroke="#334155" stroke-width="2"/><text x="168" y="112">3</text>
          <circle cx="255" cy="36" r="17" fill="#F8FAFC" stroke="#334155" stroke-width="2"/><text x="255" y="36">4</text>
          <circle cx="365" cy="112" r="17" fill="#F8FAFC" stroke="#334155" stroke-width="2"/><text x="365" y="112">5</text>
        </g>
      </svg>
      <div class="dsvg-cap">Đồ thị vô hướng 6 đỉnh 0..5, 10 cạnh (Đề CK 2020–2021 — Câu 5)</div>
    </div>`;

  const SVG_GRAPH_DIJK_2526 = `
    <div class="dsvg-box">
      <svg viewBox="0 0 460 195" class="dsvg-fig" role="img" aria-label="Đồ thị vô hướng 6 đỉnh A..F (Đề CK2 2025–2026)">
        <g stroke="#475569" stroke-width="2">
          <line x1="45" y1="98" x2="145" y2="38"/><line x1="45" y1="98" x2="145" y2="158"/>
          <line x1="145" y1="38" x2="145" y2="158"/><line x1="145" y1="38" x2="295" y2="38"/>
          <line x1="145" y1="158" x2="295" y2="38"/><line x1="145" y1="158" x2="295" y2="158"/>
          <line x1="295" y1="38" x2="295" y2="158"/><line x1="295" y1="38" x2="410" y2="98"/>
          <line x1="295" y1="158" x2="410" y2="98"/>
        </g>
        <g font-family="system-ui,sans-serif" font-size="12" font-weight="800" fill="#B91C1C" text-anchor="middle">
          <rect x="82" y="54" width="20" height="17" rx="4" fill="#FFF"/><text x="92" y="67">4</text>
          <rect x="82" y="124" width="20" height="17" rx="4" fill="#FFF"/><text x="92" y="137">2</text>
          <rect x="135" y="88" width="20" height="17" rx="4" fill="#FFF"/><text x="145" y="101">1</text>
          <rect x="210" y="21" width="20" height="17" rx="4" fill="#FFF"/><text x="220" y="34">5</text>
          <rect x="210" y="88" width="20" height="17" rx="4" fill="#FFF"/><text x="220" y="101">8</text>
          <rect x="206" y="159" width="26" height="17" rx="4" fill="#FFF"/><text x="219" y="172">10</text>
          <rect x="299" y="88" width="20" height="17" rx="4" fill="#FFF"/><text x="309" y="101">2</text>
          <rect x="348" y="54" width="20" height="17" rx="4" fill="#FFF"/><text x="358" y="67">6</text>
          <rect x="348" y="124" width="20" height="17" rx="4" fill="#FFF"/><text x="358" y="137">3</text>
        </g>
        <g font-family="system-ui,sans-serif" font-size="13" font-weight="800" text-anchor="middle" dominant-baseline="central">
          <circle cx="45" cy="98" r="17" fill="#DBEAFE" stroke="#1E3A8A" stroke-width="2.2"/><text x="45" y="98" fill="#1E3A8A">A</text>
          <circle cx="145" cy="38" r="17" fill="#F8FAFC" stroke="#334155" stroke-width="2"/><text x="145" y="38">B</text>
          <circle cx="145" cy="158" r="17" fill="#F8FAFC" stroke="#334155" stroke-width="2"/><text x="145" y="158">C</text>
          <circle cx="295" cy="38" r="17" fill="#F8FAFC" stroke="#334155" stroke-width="2"/><text x="295" y="38">D</text>
          <circle cx="295" cy="158" r="17" fill="#F8FAFC" stroke="#334155" stroke-width="2"/><text x="295" y="158">E</text>
          <circle cx="410" cy="98" r="17" fill="#DCFCE7" stroke="#047857" stroke-width="2.2"/><text x="410" y="98" fill="#047857">F</text>
        </g>
      </svg>
      <div class="dsvg-cap">Đồ thị vô hướng 6 đỉnh A..F, 9 cạnh (Đề CK2 2025–2026 — Câu 4)</div>
    </div>`;

  const SVG_CHESS_KNIGHT = `
    <div class="dsvg-box">
      <svg viewBox="0 0 185 185" class="dsvg-fig" style="max-width:175px;" role="img" aria-label="8 nước đi chữ L của quân Mã (Đề CK1 2025–2026)">
        <g stroke="#94A3B8" stroke-width="1">
          <rect x="10" y="10" width="33" height="33" fill="#FFF"/><rect x="43" y="10" width="33" height="33" fill="#E2E8F0"/><rect x="76" y="10" width="33" height="33" fill="#FFF"/><rect x="109" y="10" width="33" height="33" fill="#E2E8F0"/><rect x="142" y="10" width="33" height="33" fill="#FFF"/>
          <rect x="10" y="43" width="33" height="33" fill="#E2E8F0"/><rect x="43" y="43" width="33" height="33" fill="#FFF"/><rect x="76" y="43" width="33" height="33" fill="#E2E8F0"/><rect x="109" y="43" width="33" height="33" fill="#FFF"/><rect x="142" y="43" width="33" height="33" fill="#E2E8F0"/>
          <rect x="10" y="76" width="33" height="33" fill="#FFF"/><rect x="43" y="76" width="33" height="33" fill="#E2E8F0"/><rect x="76" y="76" width="33" height="33" fill="#DBEAFE"/><rect x="109" y="76" width="33" height="33" fill="#E2E8F0"/><rect x="142" y="76" width="33" height="33" fill="#FFF"/>
          <rect x="10" y="109" width="33" height="33" fill="#E2E8F0"/><rect x="43" y="109" width="33" height="33" fill="#FFF"/><rect x="76" y="109" width="33" height="33" fill="#E2E8F0"/><rect x="109" y="109" width="33" height="33" fill="#FFF"/><rect x="142" y="109" width="33" height="33" fill="#E2E8F0"/>
          <rect x="10" y="142" width="33" height="33" fill="#FFF"/><rect x="43" y="142" width="33" height="33" fill="#E2E8F0"/><rect x="76" y="142" width="33" height="33" fill="#FFF"/><rect x="109" y="142" width="33" height="33" fill="#E2E8F0"/><rect x="142" y="142" width="33" height="33" fill="#FFF"/>
        </g>
        <g font-family="system-ui,sans-serif" font-size="15" font-weight="800" text-anchor="middle" dominant-baseline="central" fill="#1E3A8A">
          <text x="59.5" y="26.5">X</text><text x="125.5" y="26.5">X</text>
          <text x="26.5" y="59.5">X</text><text x="158.5" y="59.5">X</text>
          <text x="92.5" y="92.5" font-size="22" fill="#0F172A">♞</text>
          <text x="26.5" y="125.5">X</text><text x="158.5" y="125.5">X</text>
          <text x="59.5" y="158.5">X</text><text x="125.5" y="158.5">X</text>
        </g>
      </svg>
      <div class="dsvg-cap">8 ô đích (X) hợp lệ của quân Mã trong 1 bước (Đề CK1 2025–2026)</div>
    </div>`;

  window.DSA_EXAM_BANK = [
    // ========================================================================
    // SLOT 1 (6 CÂU · 0.8đ): CHỌN TẤT CẢ BIỂU THỨC O, Ω, Θ, ~ (CÂU 1–2 GK 2026)
    // ========================================================================
    {
      id: "de-s1-1", slot: 1, pts: 0.8,
      level: "Nhớ & Hiểu",
      topic: "Ký hiệu tiệm cận O, Ω, Θ, ~ (Đề Giữa Kỳ 2026 · Câu 1 & 2)",
      type: "multi-select",
      title: "Gạch dưới (chọn) TẤT CẢ các biểu thức mô tả đúng cho hai hàm số sau (Đề GK 2026)",
      items: [
        {
          label: "1a", pts: 0.4,
          prompt: "Chọn TẤT CẢ các biểu thức mô tả đúng về hàm f(n) = 2n² + 2n + 6 log₂ n:",
          options: ["O(log n)", "O(n)", "O(n²)", "O(n³)", "Ω(log n)", "Ω(n)", "Ω(n²)", "Ω(n³)"],
          answers: [2, 3, 4, 5, 6],
          explain: "f(n) có bậc chặt Θ(n²). Do đó cận trên (O) gồm O(n²), O(n³); cận dưới (Ω) gồm Ω(log n), Ω(n), Ω(n²)!"
        },
        {
          label: "1b", pts: 0.4,
          prompt: "Chọn TẤT CẢ các biểu thức mô tả đúng về hàm g(n) = n log² n + 3n√n − 5n:",
          options: ["~ n√n", "Θ(n log² n)", "O(n³)", "O(n√n)", "O(n)", "Ω(log n)"],
          answers: [2, 3, 5],
          explain: "Số hạng trội là 3n√n (vì √n tăng nhanh hơn log² n). Do đó g(n) ~ 3n√n (nên '~ n√n' SAI do thiếu hệ số 3!), O(n√n), O(n³) và Ω(log n)!"
        }
      ]
    },
    {
      id: "de-s1-2", slot: 1, pts: 0.8,
      level: "Nhớ & Hiểu",
      topic: "Ký hiệu tiệm cận đa thức, logarit & xấp xỉ dấu ngã (~)",
      type: "multi-select",
      title: "Chọn TẤT CẢ các biểu thức tiệm cận đúng cho f(n) và g(n)",
      items: [
        {
          label: "1a", pts: 0.4,
          prompt: "Chọn TẤT CẢ các biểu thức mô tả đúng về hàm f(n) = 5n log₂ n + 20n + 100:",
          options: ["~ 5n log₂ n", "~ n log₂ n", "Θ(n log n)", "O(n)", "O(n²)", "Ω(n)"],
          answers: [0, 2, 4, 5],
          explain: "f(n) ~ 5n log₂ n (dấu ~ bắt buộc giữ hằng số đầu 5) và f(n) = Θ(n log n) ⇒ thuộc O(n²) và Ω(n)."
        },
        {
          label: "1b", pts: 0.4,
          prompt: "Chọn TẤT CẢ các biểu thức mô tả đúng về hàm g(n) = (1/2)n³ − 10n² + n:",
          options: ["~ (1/2)n³", "O(n²)", "O(n³)", "O(2ⁿ)", "Ω(n²)", "Ω(n⁴)"],
          answers: [0, 2, 3, 4],
          explain: "g(n) ~ (1/2)n³ = Θ(n³) ⇒ thuộc O(n³), O(2ⁿ), Ω(n²); sai với O(n²) và Ω(n⁴)."
        }
      ]
    },
    {
      id: "de-s1-3", slot: 1, pts: 0.8,
      level: "Nhớ & Hiểu",
      topic: "Tổng hình học, Tổ hợp C(n, 2) & Ký hiệu O, Ω, Θ, ~",
      type: "multi-select",
      title: "Chọn TẤT CẢ biểu thức đúng về tổng hình học và tổ hợp cặp",
      items: [
        {
          label: "1a", pts: 0.4,
          prompt: "Chọn TẤT CẢ biểu thức đúng về tổng f(n) = n + n/2 + n/4 + ... + 1 (n = 2ᵏ):",
          options: ["~ 2n", "Θ(n)", "Θ(n log n)", "O(n log n)", "Ω(n)", "O(log n)"],
          answers: [0, 1, 3, 4],
          explain: "Tổng = 2n − 1 ~ 2n = Θ(n) (đây chính là số lần lặp của vòng lặp n /= 2 trong đề CK 2021–2022!) ⇒ ~ 2n, Θ(n), O(n log n), Ω(n)."
        },
        {
          label: "1b", pts: 0.4,
          prompt: "Chọn TẤT CẢ biểu thức đúng về số cặp C(n, 2) = n(n − 1) / 2:",
          options: ["~ ½ n²", "~ n²", "Θ(n²)", "O(n²)", "Ω(n log n)", "Ω(n³)"],
          answers: [0, 2, 3, 4],
          explain: "n(n−1)/2 = ½n² − ½n ~ ½n² = Θ(n²) ⇒ đúng với ~ ½n², Θ(n²), O(n²), Ω(n log n)."
        }
      ]
    },
    {
      id: "de-s1-4", slot: 1, pts: 0.8,
      level: "Nhớ & Hiểu",
      topic: "So sánh tốc độ tăng √n, log n và Mergesort 2n phần tử",
      type: "multi-select",
      title: "Chọn TẤT CẢ biểu thức tiệm cận đúng cho hàm √n và C(2n) của Mergesort",
      items: [
        {
          label: "1a", pts: 0.4,
          prompt: "Chọn TẤT CẢ biểu thức đúng về hàm f(n) = 4√n + 100 log₂ n:",
          options: ["~ 4√n", "Θ(√n)", "O(n)", "O(log n)", "Ω(log n)", "Ω(n)"],
          answers: [0, 1, 2, 4],
          explain: "√n trội hơn log₂ n nhưng nhỏ hơn n ⇒ f(n) ~ 4√n = Θ(√n), thuộc O(n) và Ω(log n)."
        },
        {
          label: "1b", pts: 0.4,
          prompt: "Số phép so sánh xấu nhất của Mergesort trên mảng 2n phần tử là C(2n) ≈ 2n log₂(2n). Chọn TẤT CẢ biểu thức đúng:",
          options: ["~ 2n log₂ n", "~ n log₂ n", "Θ(n log n)", "O(n²)", "Ω(n)", "O(n)"],
          answers: [0, 2, 3, 4],
          explain: "2n log₂(2n) = 2n log₂ n + 2n ~ 2n log₂ n = Θ(n log n) ⇒ thuộc O(n²) và Ω(n)."
        }
      ]
    },
    {
      id: "de-s1-5", slot: 1, pts: 0.8,
      level: "Nhớ & Hiểu",
      topic: "Ký hiệu tiệm cận với hàm mũ, giai thừa & log(n!)",
      type: "multi-select",
      title: "Chọn TẤT CẢ biểu thức đúng cho hàm log(n!) và hàm mũ 2ⁿ",
      items: [
        {
          label: "1a", pts: 0.4,
          prompt: "Theo công thức Stirling (cận dưới sắp xếp so sánh), log₂(n!) ~ n log₂ n − 1.44n. Chọn TẤT CẢ biểu thức đúng về log₂(n!):",
          options: ["~ n log₂ n", "Θ(n log n)", "O(n)", "O(n²)", "Ω(n log n)", "Ω(n²)"],
          answers: [0, 1, 3, 4],
          explain: "log₂(n!) ~ n log₂ n = Θ(n log n) ⇒ là cận dưới Ω(n log n) và cận trên O(n²)."
        },
        {
          label: "1b", pts: 0.4,
          prompt: "Chọn TẤT CẢ biểu thức đúng về hàm g(n) = 2ⁿ + 100n⁵:",
          options: ["~ 2ⁿ", "Θ(2ⁿ)", "O(n⁵)", "O(3ⁿ)", "Ω(n⁵)", "Θ(n⁵)"],
          answers: [0, 1, 3, 4],
          explain: "Hàm mũ 2ⁿ tăng nhanh vượt trội mọi đa thức n⁵ và chậm hơn 3ⁿ ⇒ ~ 2ⁿ, Θ(2ⁿ), O(3ⁿ), Ω(n⁵)."
        }
      ]
    },
    {
      id: "de-s1-6", slot: 1, pts: 0.8,
      level: "Nhớ & Hiểu",
      topic: "Phân tích hàm tổng điều hòa Hₙ & đệ quy T(n) = 2T(n/2) + n",
      type: "multi-select",
      title: "Chọn TẤT CẢ biểu thức đúng cho Tổng điều hòa Hₙ và Nghiệm chia để trị",
      items: [
        {
          label: "1a", pts: 0.4,
          prompt: "Tổng điều hòa Hₙ = 1 + 1/2 + 1/3 + ... + 1/n ≈ ln n + 0.577. Chọn TẤT CẢ biểu thức đúng về n · Hₙ:",
          options: ["~ n ln n", "Θ(n log n)", "O(n)", "O(n²)", "Ω(n)", "Ω(n²)"],
          answers: [0, 1, 3, 4],
          explain: "n·Hₙ ~ n ln n = Θ(n log n) ⇒ thuộc O(n²) và Ω(n)."
        },
        {
          label: "1b", pts: 0.4,
          prompt: "Hàm f(n) = 3n² + 12n log₂ n + 50. Chọn TẤT CẢ biểu thức đúng:",
          options: ["~ 3n²", "~ n²", "Θ(n²)", "O(n²)", "Ω(n log n)", "O(n log n)"],
          answers: [0, 2, 3, 4],
          explain: "f(n) ~ 3n² = Θ(n²) ⇒ đúng với ~ 3n², Θ(n²), O(n²) và Ω(n log n)."
        }
      ]
    },

    // ========================================================================
    // SLOT 2 (6 CÂU · 0.6đ): ĐIỀN NHANH 3 Ô ĐỘ PHỨC TẠP & ĐẾM PHÉP TOÁN (CÂU 7 GK 2026 & CÂU 1 CÁC ĐỀ CK!)
    // ========================================================================
    {
      id: "de-s2-1", slot: 2, pts: 0.6,
      level: "Nhớ & Hiểu",
      topic: "Độ sâu gọi đệ quy Quicksort (Đề GK 2026 · Câu 7) — Tự điền 3 ô",
      type: "short-fill",
      title: "Điền độ sâu gọi đệ quy của Quicksort (không dùng mảng phụ, kích thước n) (Đề GK 2026)",
      stemHtml: `<p>Cho biết <strong>độ sâu gọi đệ quy</strong> (tức chiều cao ngăn xếp lời gọi hàm) của thuật toán <strong>Quicksort</strong> chuẩn với mảng đầu vào kích thước <code>n</code> trong 3 trường hợp sau (viết dạng Big-O như <code>O(log n)</code>, <code>O(n)</code>...):</p>`,
      fields: [
        {
          label: "Tốt nhất (Best case)", pts: 0.2,
          placeholder: "vd: O(...)",
          grader: { acceptCompact: ["logn", "log(n)", "log2n", "log2(n)", "logarit"], displayAnswer: "O(log n)" },
          explain: "Mỗi lần phân hoạch chia mảng gần đều đôi ⇒ độ sâu ngăn xếp đệ quy là O(log n)."
        },
        {
          label: "Tồi nhất (Worst case)", pts: 0.2,
          placeholder: "vd: O(...)",
          grader: { acceptCompact: ["n", "tuyentinh"], displayAnswer: "O(n)" },
          explain: "Mảng đã sắp xếp / chốt luôn là cực trị ⇒ mỗi bước chỉ tách ra 1 phần tử ⇒ sâu O(n) (gây StackOverflow nếu không xử lý!)."
        },
        {
          label: "Trung bình (Average case)", pts: 0.2,
          placeholder: "vd: O(...)",
          grader: { acceptCompact: ["logn", "log(n)", "log2n", "log2(n)", "logarit"], displayAnswer: "O(log n)" },
          explain: "Với mảng ngẫu nhiên (hoặc đã shuffle), độ sâu đệ quy kỳ vọng là O(log n)."
        }
      ]
    },
    {
      id: "de-s2-2", slot: 2, pts: 0.6,
      level: "Nhớ & Hiểu",
      topic: "Phân tích process_data(N) & Worst-case (Đề CK1 2025–2026 · Câu 1 & 2)",
      type: "short-fill",
      title: "Tính độ phức tạp hàm process_data(N) & hai thao tác cơ bản (Đề CK1 2025–2026)",
      stemHtml: `
        <pre class="x-py-box"><span class="x-py-tag">Đề CK1 2025–2026 · Câu 1</span>
int process_data(int N) {
    int count = 0;
    int i = 1;
    while (i &lt; N) {
        count = count + 1;
        i = i * 2;
    }
    return count;
}</pre>
      `,
      fields: [
        {
          label: "2a) Độ phức tạp của process_data(N) theo số phép nhân i = i * 2", pts: 0.2,
          placeholder: "Nhập bậc tăng theo N",
          grader: { acceptCompact: ["logn", "log(n)", "log2n", "log2(n)", "logarit"], displayAnswer: "O(log N) / Θ(log₂ N)" },
          explain: "i tăng theo lũy thừa 1, 2, 4, ..., 2ᵏ ≥ N ⇒ đúng ⌈log₂ N⌉ phép nhân = Θ(log N)!"
        },
        {
          label: "2b) Thời gian TỒI NHẤT (worst-case) của Quicksort", pts: 0.2,
          placeholder: "Nhập bậc tăng theo n",
          grader: { acceptCompact: ["n^2", "n2", "bachai", "n*n"], displayAnswer: "O(n²)" },
          explain: "Khi mảng đã sắp tăng/giảm (không shuffle) hoặc toàn bộ phần tử trùng nhau (với 2-way partition kém), Quicksort chạy Θ(n²)."
        },
        {
          label: "2c) Thời gian TỒI NHẤT của Stack.pop() cài bằng danh sách liên kết đơn", pts: 0.2,
          placeholder: "Nhập bậc tăng",
          grader: { acceptCompact: ["1", "hangso"], displayAnswer: "O(1)" },
          explain: "pop() chỉ cập nhật con trỏ first = first.next ngay tại đầu danh sách ⇒ luôn tốn hằng số O(1)!"
        }
      ]
    },
    {
      id: "de-s2-3", slot: 2, pts: 0.6,
      level: "Nhớ & Hiểu",
      topic: "Phân tích Big-O của Function1 & Function2 (Đề CK2 2025–2026 · Câu 1)",
      type: "short-fill",
      title: "Tính độ phức tạp Big-O cho 2 hàm Function1, Function2 (Đề CK2 2025–2026)",
      stemHtml: `
        <pre class="x-py-box"><span class="x-py-tag">Đề CK2 2025–2026 · Câu 1</span>
// 1. Ma trận A kích thước R hàng × C cột (num_rows = R, num_cols = C)
for (int r = 0; r &lt; R; r++)
  for (int c = 0; c &lt; C; c++)
    product = (sum * A[r][c]) % 1000;

// 2. Function2(int n, int m)
for (int i = 0; i &lt; n; i++)
  for (int j = 0; j &lt; m; j++) {
    int x = 0;
    for (int k = 0; k &lt; n; k++) x += k;
    for (int k = 0; k &lt; m; k++) x += k;
  }</pre>
      `,
      fields: [
        {
          label: "2a) Big-O của Function1 theo R và C", pts: 0.2,
          placeholder: "vd: O(R * C)",
          grader: {
            acceptCompact: ["rc", "cr", "num_rowsnum_cols", "nm", "mn"],
            patterns: [/r\s*\*?\s*c|c\s*\*?\s*r|row.*col/i],
            displayAnswer: "O(R · C)"
          },
          explain: "Hai vòng lặp lồng nhau duyệt từng ô ma trận R × C ⇒ O(R · C)."
        },
        {
          label: "2b) Big-O của Function2 theo n và m", pts: 0.2,
          placeholder: "vd: O(...)",
          grader: {
            acceptCompact: ["nm(n+m)", "mn(n+m)", "nm(m+n)", "mn(m+n)", "n^2m+nm^2", "mn^2+m^2n", "n^2m+m^2n"],
            patterns: [/n\s*\*?\s*m\s*\*?\s*\(\s*(?:n\s*\+\s*m|m\s*\+\s*n)\s*\)|n\^?2\s*\*?\s*m\s*\+\s*n\s*\*?\s*m\^?2/i],
            displayAnswer: "O(n · m · (n + m))"
          },
          explain: "Hai vòng ngoài lặp n·m lần; bên trong có 2 vòng nối tiếp (n + m) bước ⇒ O(n · m · (n + m)) = O(n²m + nm²)."
        },
        {
          label: "2c) Thời gian TỐT NHẤT của Insertion Sort (mảng đã sắp sẵn)", pts: 0.2,
          placeholder: "Nhập bậc tăng theo n",
          grader: { acceptCompact: ["n", "tuyentinh"], displayAnswer: "O(n) / Θ(n)" },
          explain: "Trên mảng đã sắp xếp tăng dần, mỗi phần tử chỉ so sánh đúng 1 lần rồi dừng ⇒ đúng n − 1 phép so sánh = Θ(n)!"
        }
      ]
    },
    {
      id: "de-s2-4", slot: 2, pts: 0.6,
      level: "Nhớ & Hiểu",
      topic: "Đếm truy nhập mảng hàm merge() (Đề CK1 2024–2025 · Câu 1) & Cây tìm kiếm",
      type: "short-fill",
      title: "Phân tích số lần truy nhập mảng của merge() (Đề CK1 2024–2025) & BST vs AVL",
      stemHtml: `
        <pre class="x-py-box"><span class="x-py-tag">Đề CK1 2024–2025 · Câu 1</span>
void f(int a[], int aux[], int N) {
    int lo = 0, mid = N/2, hi = N-1;
    for (int k = lo; k &lt;= hi; k++) aux[k] = a[k];
    int i = lo, j = mid + 1;
    for (int k = lo; k &lt;= hi; k++) {
        if      (i &gt; mid)          a[k] = aux[j++];
        else if (j &gt; hi)           a[k] = aux[i++];
        else if (aux[j] &lt; aux[i])  a[k] = aux[j++];
        else                       a[k] = aux[i++];
    }
}</pre>
      `,
      fields: [
        {
          label: "2a) Bậc độ phức tạp của f(a, aux, N) theo số lần truy nhập mảng (cả Best & Worst)", pts: 0.2,
          placeholder: "Nhập bậc tăng theo N",
          grader: { acceptCompact: ["n", "tuyentinh", "4n..6n", "4n-6n", "6n", "4n"], displayAnswer: "Θ(N) (chính xác ~4N đến ~6N)" },
          explain: "Copy sang aux tốn 2N truy nhập; vòng trộn tốn 2N (best) đến 4N (worst) ⇒ tổng ~4N đến ~6N = Θ(N)!"
        },
        {
          label: "2b) Thời gian tìm kiếm TỒI NHẤT trên BST thông thường (n nút)", pts: 0.2,
          placeholder: "Nhập bậc tăng theo n",
          grader: { acceptCompact: ["n", "tuyentinh"], displayAnswer: "O(n)" },
          explain: "Khi chèn khóa theo thứ tự tăng/giảm dần, BST suy biến thành danh sách liên kết chiều cao n ⇒ tìm kiếm O(n)."
        },
        {
          label: "2c) Thời gian tìm kiếm & chèn TỒI NHẤT trên Cây cân bằng (AVL / Red-Black)", pts: 0.2,
          placeholder: "Nhập bậc tăng theo n",
          grader: { acceptCompact: ["logn", "log(n)", "log2n", "log2(n)", "logarit"], displayAnswer: "O(log n)" },
          explain: "Cây cân bằng luôn giữ chiều cao h = O(log n) ⇒ mọi thao tác tìm/chèn/xóa đảm bảo O(log n) worst-case!"
        }
      ]
    },
    {
      id: "de-s2-5", slot: 2, pts: 0.6,
      level: "Nhớ & Hiểu",
      topic: "Bẫy vòng lặp n /= 2 (Đề CK 2021–2022 · Câu 1) & Độ phức tạp Dijkstra",
      type: "short-fill",
      title: "Tính độ phức tạp 2 đoạn mã (Đề CK 2021–2022) & Dijkstra dùng Binary Heap",
      stemHtml: `
        <pre class="x-py-box"><span class="x-py-tag">Đề CK 2021–2022 · Câu 1</span>
// Đoạn a:                              // Đoạn b (bẫy hay sai thành N log N!):
int count = 0;                          int count = 0;
for (int i = 0; i &lt; N; i++)             for (int n = N; n &gt; 0; n /= 2)
  for (int j = 0; j &lt; N; j++)             for (int i = 0; i &lt; n; i++)
    count++;                                count++;</pre>
      `,
      fields: [
        {
          label: "2a) Độ phức tạp đoạn a theo N", pts: 0.2,
          placeholder: "Nhập bậc tăng theo N",
          grader: { acceptCompact: ["n^2", "n2", "bachai", "n*n"], displayAnswer: "Θ(N²)" },
          explain: "Hai vòng độc lập 0..N−1 ⇒ đúng N² lần tăng count = Θ(N²)."
        },
        {
          label: "2b) Độ phức tạp đoạn b theo N (chú ý tổng N + N/2 + N/4 + ...)", pts: 0.2,
          placeholder: "Nhập bậc tăng theo N",
          grader: { acceptCompact: ["n", "2n", "tuyentinh"], displayAnswer: "Θ(N) (tổng ≈ 2N, KHÔNG phải N log N!)" },
          explain: "Tổng số lần lặp = N + N/2 + N/4 + ... + 1 ≈ 2N = Θ(N)! Rất nhiều thí sinh nhầm thành O(N log N)!"
        },
        {
          label: "2c) Độ phức tạp thời gian của Dijkstra (Danh sách kề + Binary Heap) trên đồ thị liên thông (V, E)", pts: 0.2,
          placeholder: "Nhập theo V và E",
          grader: {
            acceptCompact: ["elogv", "elog(v)", "(v+e)logv", "(e+v)logv", "eloge"],
            patterns: [/(?:e|\(v\s*\+\s*e\)|\(e\s*\+\s*v\))\s*\*?\s*log\s*\(?v\)?/i],
            displayAnswer: "O(E log V) hoặc O((V + E) log V)"
          },
          explain: "Mỗi đỉnh rút khỏi Heap 1 lần, mỗi cạnh relax tối đa 1 lần (O(log V)) ⇒ O((V + E) log V) = O(E log V)."
        }
      ]
    },
    {
      id: "de-s2-6", slot: 2, pts: 0.6,
      level: "Nhớ & Hiểu",
      topic: "Độ phức tạp Bộ nhớ của BST, Ma trận kề & Danh sách kề",
      type: "short-fill",
      title: "Tính độ phức tạp Bộ nhớ cho 3 cấu trúc dữ liệu trọng tâm theo đề cương",
      stemHtml: `<p>Điền độ phức tạp <strong>về bộ nhớ</strong> (Memory complexity) của 3 cấu trúc dữ liệu sau (có thể ghi dạng <code>O(...)</code> hoặc bằng chữ như <em>tuyến tính, bậc hai</em>):</p>`,
      fields: [
        {
          label: "2a) Cây BST lưu N cặp (Key, Value) (trên JVM 64-bit tốn ~64N bytes)", pts: 0.2,
          placeholder: "vd: O(N) hoặc tuyến tính",
          grader: { acceptCompact: ["n", "64n", "tuyentinh"], displayAnswer: "Θ(N) (tuyến tính, ~64N bytes)" },
          explain: "Mỗi nút BST gồm Object overhead (16B) + 4 tham chiếu (32B) + int size (4B) + padding (4B) + overhead = ~64 bytes ⇒ Θ(N)."
        },
        {
          label: "2b) Ma trận kề (Adjacency Matrix) cho đồ thị có V đỉnh, E cạnh", pts: 0.2,
          placeholder: "vd: O(V^2)",
          grader: { acceptCompact: ["v^2", "v2", "bachai", "n^2", "n2"], displayAnswer: "Θ(V²) (bậc hai theo số đỉnh)" },
          explain: "Ma trận V × V luôn tốn Θ(V²) ô bất kể đồ thị thưa hay dày!"
        },
        {
          label: "2c) Danh sách kề (Adjacency List) cho đồ thị có V đỉnh, E cạnh", pts: 0.2,
          placeholder: "vd: O(V + E)",
          grader: { acceptCompact: ["v+e", "e+v", "tuyentinh"], displayAnswer: "Θ(V + E)" },
          explain: "Mảng V đầu danh sách + 2E nút cạnh (vô hướng) hoặc E nút (có hướng) ⇒ Θ(V + E)."
        }
      ]
    },

    // ========================================================================
    // SLOT 3 (6 CÂU · 0.8đ): LÝ THUYẾT CTDL & CHỌN GIẢI PHÁP KÈM LÝ DO (GK 2026 C3, 4, 6, 10 & CK 24–26)
    // ========================================================================
    {
      id: "de-s3-1", slot: 3, pts: 0.8,
      level: "Nhớ & Hiểu",
      topic: "Linked List đã sắp xếp & Queue Mảng vòng (Đề GK 2026 · Câu 3 & 4)",
      type: "mcq-pair",
      title: "Tìm kiếm trên Linked List đã sắp xếp & Ưu điểm Mảng vòng cho Queue (Đề GK 2026)",
      items: [
        {
          label: "3a", pts: 0.4,
          prompt: "Cho một danh sách liên kết đơn độ dài n với các nút chứa key ĐÃ XẾP TĂNG DẦN. Tốc độ tăng của thời gian chạy tính theo n ở trường hợp trung bình của thao tác tìm một nút theo giá trị key là:",
          options: ["Hằng số — Θ(1)", "Logarit — Θ(log n)", "Tuyến tính — Θ(n)", "Bậc hai — Θ(n²)"],
          answer: 2,
          explain: "Danh sách liên kết KHÔNG hỗ trợ truy cập ngẫu nhiên theo chỉ số a[mid] trong O(1), nên không thể tìm kiếm nhị phân mà vẫn phải duyệt tuần tự từ head ⇒ tuyến tính Θ(n)!"
        },
        {
          label: "3b", pts: 0.4,
          prompt: "Nếu một Queue được triển khai bằng Mảng vòng (hai chỉ số head và tail quay về đầu mảng khi chạm cuối), ưu điểm chính của nó so với Mảng tuyến tính (chốt đầu hoặc cuối queue tại một đầu mảng) là gì?",
          options: [
            "Loại bỏ hoàn toàn khả năng xảy ra lỗi tràn mảng khi Enqueue",
            "Giảm độ phức tạp thời gian của Dequeue từ O(n) xuống O(1) nhưng vẫn bỏ phí các ô trống phía trước",
            "Kích thước tối đa của queue không bị giới hạn",
            "Tận dụng tối đa không gian mảng đã cấp phát do tái sử dụng các ô đã giải phóng do Dequeue (và cả Enqueue/Dequeue đều O(1))"
          ],
          answer: 3,
          explain: "Mảng vòng dùng phép chia dư (tail + 1) % M để tái sử dụng các ô đã giải phóng sau Dequeue mà không cần dịch cả mảng O(n), nhưng vẫn có thể tràn khi mảng đầy hết M ô!"
        }
      ]
    },
    {
      id: "de-s3-2", slot: 3, pts: 0.8,
      level: "Nhớ & Hiểu",
      topic: "Mảng sắp xếp ngược & Sắp xếp 1 triệu giao dịch (Đề GK 2026 · Câu 6 & 10)",
      type: "mcq-pair",
      title: "So sánh Sort trên mảng ngược & Chọn thuật toán cho 1 triệu bản ghi (Đề GK 2026)",
      items: [
        {
          label: "3a", pts: 0.4,
          prompt: "Thuật toán sắp xếp nào chạy nhanh hơn cho mảng đầu vào ở tình trạng SẮP XẾP NGƯỢC (giảm dần, cần sắp tăng dần)? (Câu 6 GK 2026)",
          options: [
            "Insertion Sort — vì chỉ đổi chỗ O(n) lần",
            "Selection Sort — vì cùng ~½n² so sánh nhưng Selection Sort chỉ đổi chỗ đúng n lần, còn Insertion Sort phải đổi chỗ/dịch ~½n² lần",
            "Chạy nhanh như nhau hoàn toàn",
            "Cả hai đều chạy tuyến tính O(n)"
          ],
          answer: 1,
          explain: "Với mảng sắp ngược: cả hai cùng so sánh ~½n² lần, nhưng Selection Sort chỉ swap ~n lần còn Insertion Sort swap/dịch tới ~½n² lần ⇒ Selection Sort nhanh hơn rõ rệt!"
        },
        {
          label: "3b", pts: 0.4,
          prompt: "Cho 1 triệu bản ghi (Mã_KH, Tổng_Tiền) đã sắp theo thời gian tăng dần. Nay cần sắp giảm dần theo Tổng_Tiền nhưng giữ nguyên thứ tự thời gian với các khách bằng tiền, đồng thời ưu tiên thời gian chạy nhanh nhất. Cần tính chất gì và chọn thuật toán chuẩn nào? (Câu 10 GK 2026)",
          options: [
            "In-place → Quicksort",
            "Stable → Insertion Sort",
            "Stable → Mergesort (vừa ổn định giữ nguyên thứ tự thời gian, vừa đảm bảo Θ(n log n))",
            "In-place VÀ Stable → Heapsort"
          ],
          answer: 2,
          explain: "Giữ thứ tự cũ khi bằng khóa bắt buộc phải Stable; Quicksort/Heapsort không ổn định; Insertion Sort O(n²) quá chậm cho 1 triệu dòng ⇒ Stable + Mergesort!"
        }
      ]
    },
    {
      id: "de-s3-3", slot: 3, pts: 0.8,
      level: "Nhớ & Hiểu",
      topic: "Tính ổn định/Tại chỗ & Tham lam/PQ (Đề CK1 2025–2026 · Câu 2c–e)",
      type: "mcq-pair",
      title: "Kiểm tra bản chất Heapsort, Mergesort, Tham lam & Hàng đợi ưu tiên",
      items: [
        {
          label: "3a", pts: 0.4,
          prompt: "Nhận định nào ĐÚNG về hai thuật toán Heapsort và Mergesort cài đặt chuẩn? (Đề CK1 2025–2026)",
          options: [
            "Heapsort ổn định (stable) còn Mergesort tại chỗ (in-place)",
            "Heapsort KHÔNG ổn định (do phép đổi chỗ xa giữa gốc và lá cuối khi delMax/sink), còn Mergesort chuẩn KHÔNG tại chỗ (do cần mảng phụ aux kích thước N)",
            "Cả Heapsort và Mergesort đều vừa ổn định vừa tại chỗ",
            "Mergesort không ổn định vì phép trộn ưu tiên nửa phải"
          ],
          answer: 1,
          explain: "Heapsort tại chỗ O(1) nhưng không ổn định; Mergesort ổn định nhưng cần O(N) mảng phụ aux."
        },
        {
          label: "3b", pts: 0.4,
          prompt: "Cặp ví dụ nào đúng với yêu cầu: (1) Thuật toán chiến lược Tham lam (Greedy) và (2) Thuật toán dùng Hàng đợi ưu tiên (Priority Queue)?",
          options: [
            "(1) Mergesort ; (2) BFS",
            "(1) Kruskal / Prim / Dijkstra ; (2) Heapsort / Prim / Dijkstra / Top-K",
            "(1) DFS ; (2) Insertion Sort",
            "(1) Binary Search ; (2) Stack"
          ],
          answer: 1,
          explain: "Kruskal, Prim và Dijkstra đều là thuật toán Tham lam kinh điển; Prim, Dijkstra và Heapsort đều vận hành dựa trên Priority Queue (Binary Heap)!"
        }
      ]
    },
    {
      id: "de-s3-4", slot: 3, pts: 0.8,
      level: "Nhớ & Hiểu",
      topic: "So sánh Separate Chaining vs Linear Probing (CK1 24-25 C5c & CK 20-21 C6b)",
      type: "mcq-pair",
      title: "Tỷ lệ tải α = N/M & So sánh hiệu năng 2 cơ chế Bảng băm",
      items: [
        {
          label: "3a", pts: 0.4,
          prompt: "Chèn ĐÚNG 11 khóa vào bảng băm kích thước M = 11 (tỷ lệ tải α = N/M = 1, như Câu 5c Đề CK1 2024–2025). Giữa Separate Chaining và Linear Probing, phương pháp nào có hiệu năng trung bình TỐT HƠN và tại sao?",
          options: [
            "Linear Probing tốt hơn vì không tốn con trỏ danh sách liên kết",
            "Separate Chaining tốt hơn rõ rệt — vì khi bảng đầy 100% (α = 1), Linear Probing bị dồn cụm nặng (tìm khóa không tồn tại phải quét hết cả 11 ô O(M), chèn mới bị tràn), còn Separate Chaining mỗi xích trung bình chỉ dài N/M = 1 nút",
            "Cả hai đều đạt đúng 1 phép so sánh mỗi khóa",
            "Linear Probing luôn nhanh hơn Separate Chaining với mọi α"
          ],
          answer: 1,
          explain: "Linear Probing CHỈ hiệu quả khi α ≤ 1/2 (M ≥ 2N). Khi N = M = 11 (α = 1), bảng đầy cứng nên Linear Probing suy thoái cực nặng, còn Separate Chaining vẫn hoạt động mượt (trung bình ~1 nút/bucket)!"
        },
        {
          label: "3b", pts: 0.4,
          prompt: "Nếu chỉ lưu N = 8 khóa nhưng tăng kích thước bảng từ M = 11 lên M = 23 (tỷ lệ α ≈ 0.35 < 0.5, như Câu 6b Đề CK 2020–2021), nhận định nào hợp lý nhất?",
          options: [
            "Linear Probing phát huy ưu thế: ít xung đột (α ≈ 0.35), không tốn bộ nhớ con trỏ Node và tận dụng cache cục bộ rất tốt",
            "Bảng băm bị lỗi chia 0 vì 23 là số nguyên tố",
            "Separate Chaining giảm bộ nhớ xuống O(1)",
            "Cả hai đều tăng số xung đột lên gấp đôi"
          ],
          answer: 0,
          explain: "Khi M ≥ 2N (α < 0.5), Linear Probing tránh được cụm dài, tốn ít RAM hơn Separate Chaining (không có con trỏ Node) và cực thân thiện với CPU cache!"
        }
      ]
    },
    {
      id: "de-s3-5", slot: 3, pts: 0.8,
      level: "Nhớ & Hiểu",
      topic: "3 Cách lưu Đồ thị & Phân loại Đường đi ngắn nhất (Đề cương DSA_On_Thi.pdf)",
      type: "mcq-pair",
      title: "So sánh 3 cách cài đặt Đồ thị & Chọn thuật toán Đường đi ngắn nhất",
      items: [
        {
          label: "3a", pts: 0.4,
          prompt: "Xét đồ thị thưa (E = O(V), V = 100.000) cần chạy BFS/DFS và duyệt các đỉnh kề của v. So sánh 3 cách lưu (Danh sách cạnh, Ma trận kề, Danh sách kề), kết luận nào ĐÚNG?",
          options: [
            "Ma trận kề tối ưu nhất vì chỉ tốn O(V) bộ nhớ",
            "Danh sách cạnh duyệt mọi đỉnh kề của v trong O(deg(v))",
            "Danh sách kề tối ưu nhất: RAM O(V + E) và duyệt đỉnh kề O(deg(v)) ⇒ BFS/DFS đạt O(V + E); Ma trận kề tốn O(V²) RAM (10¹⁰ ô, tràn RAM!), còn Danh sách cạnh mỗi lần tìm kề phải quét hết O(E)",
            "Cả 3 cách đều cho tốc độ BFS như nhau O(V + E)"
          ],
          answer: 2,
          explain: "Bảng so sánh bắt buộc trong đề cương: Danh sách kề vượt trội hoàn toàn cho đồ thị thưa và các thuật toán duyệt kề (BFS, DFS, Dijkstra, Prim)."
        },
        {
          label: "3b", pts: 0.4,
          prompt: "Phân loại bài toán Đường đi ngắn nhất từ 1 nguồn s: ghép ĐÚNG ngữ cảnh với thuật toán tối ưu nhất:",
          options: [
            "Không trọng số → Bellman–Ford; Trọng số dương → BFS; DAG có cạnh âm → Dijkstra",
            "Không trọng số → BFS O(V+E); Trọng số không âm → Dijkstra O(E log V); DAG (kể cả cạnh âm) → Acyclic SP / Toposort O(V+E); Có cạnh âm & chu trình → Bellman–Ford O(V·E)",
            "Mọi đồ thị có cạnh âm đều giải được bằng Dijkstra sau khi cộng hằng số C vào mọi cạnh",
            "Đồ thị có chu trình âm tìm được đường đi ngắn nhất hữu hạn bằng Acyclic SP"
          ],
          answer: 1,
          explain: "Cộng hằng số C vào mọi cạnh LÀM SAI đường đi ngắn nhất vì đường nhiều cạnh bị cộng nhiều lần C! Phân loại chuẩn gồm 4 nhánh: BFS → Dijkstra → Acyclic SP (Topo) → Bellman–Ford."
        }
      ]
    },
    {
      id: "de-s3-6", slot: 3, pts: 0.8,
      level: "Nhớ & Hiểu",
      topic: "Bảng tra cứu (BST / Balanced BST / Hash) & Điều kiện nhiều MST",
      type: "mcq-pair",
      title: "Chọn Bảng tra cứu cho truy vấn thứ tự & Điều kiện tồn tại nhiều MST (CK 20-21 C5b)",
      items: [
        {
          label: "3a", pts: 0.4,
          prompt: "Ứng dụng cần liên tục thêm/xóa điểm số sinh viên VÀ truy vấn: rank(x), select(k), liệt kê các khóa trong đoạn [8.0, 9.5] theo thứ tự tăng dần với đảm bảo O(log N) worst-case. Nên chọn CTDL nào và tại sao KHÔNG dùng HashMap?",
          options: [
            "HashMap — vì HashMap tự sắp xếp khóa tăng dần trong O(1)",
            "Cây tìm kiếm nhị phân cân bằng (AVL / Red-Black Tree có lưu trường size) — hỗ trợ đủ thao tác có thứ tự trong O(log N); còn HashMap băm phân tán ngẫu nhiên nên phá vỡ thứ tự khóa",
            "Binary Max-Heap — hỗ trợ truy vấn đoạn [8.0, 9.5] trong O(log N)",
            "BST thông thường không cân bằng — luôn đảm bảo O(log N) worst-case"
          ],
          answer: 1,
          explain: "HashMap không bảo toàn thứ tự nên range/rank mất O(N); BST thường có worst-case O(N); Balanced BST (AVL / Red-Black) giải quyết trọn vẹn mọi thao tác có thứ tự trong O(log N)!"
        },
        {
          label: "3b", pts: 0.4,
          prompt: "Khi nào một đồ thị vô hướng liên thông có trọng số G có thể tồn tại NHIỀU hơn một Cây bao trùm nhỏ nhất (MST) khác nhau? (Câu 5b Đề CK 2020–2021)",
          options: [
            "Mọi đồ thị vô hướng liên thông đều chỉ có DUY NHẤT 1 MST",
            "Chỉ khi đồ thị có cạnh trọng số âm",
            "Khi đồ thị có ít nhất hai cạnh có CÙNG trọng số (trùng nhau) nằm trong cùng một chu trình và cùng đạt mức trọng số nhỏ nhất cần chọn cho lát cắt đó",
            "Khi số cạnh E > 2V"
          ],
          answer: 2,
          explain: "Định lý tính duy nhất MST: nếu mọi cạnh có trọng số đôi một phân biệt thì MST là duy nhất. Muốn có nhiều MST, bắt buộc phải có các cạnh bằng trọng số nhau có thể hoán đổi cho nhau!"
        }
      ]
    },

    // ========================================================================
    // SLOT 4 (6 CÂU · 0.8đ): 4 MỆNH ĐỀ ĐÚNG / SAI KINH ĐIỂN (COS226 & UET 2019–2025)
    // ========================================================================
    {
      id: "de-s4-1", slot: 4, pts: 0.8,
      level: "Nhớ & Hiểu",
      topic: "4 Mệnh đề Đúng/Sai chuẩn COS226 (Midterm f25 — bài tập tổng hợp)",
      type: "tf-group",
      title: "Xác định ĐÚNG / SAI cho 4 phát biểu kinh điển (COS226 f25)",
      statements: [
        {
          text: "Để tìm một khóa trong mảng ĐÃ SẮP XẾP độ dài 3n, mọi thuật toán dựa trên phép so sánh đều phải thực hiện Ω(log n) phép so sánh trong trường hợp tồi nhất.",
          answer: true,
          explain: "ĐÚNG — Cây quyết định nhị phân có ≥ 3n lá nên chiều cao ≥ log₂(3n) = Ω(log n)!"
        },
        {
          text: "Xét bài toán sắp xếp mảng n phần tử mà các khóa chỉ gồm đúng 4 giá trị phân biệt. Có thể thiết kế thuật toán sử dụng KHÔNG QUÁ 4n phép so sánh trong trường hợp xấu nhất.",
          answer: true,
          explain: "ĐÚNG — Chỉ cần 3 lượt phân hoạch (hoặc 4-way partition / đếm với tối đa 3 phép so sánh mỗi phần tử ⇒ ≤ 3n ≤ 4n phép so sánh)!"
        },
        {
          text: "Trong một Max-Heap có ít nhất 8 phần tử, gọi x là khóa ở độ sâu 2 và y là khóa ở độ sâu 4 (gốc ở độ sâu 0). Khi đó CHẮC CHẮN x ≥ y.",
          answer: false,
          explain: "SAI — Max-Heap chỉ đảm bảo cha ≥ con trên CÙNG nhánh tổ tiên–hậu duệ, không so sánh chéo giữa 2 nhánh khác nhau!"
        },
        {
          text: "Trong quá trình chèn một khóa vào cây Red-Black BST nghiêng trái (LLRB), có thể xảy ra chuỗi 2 phép xoay trái liên tiếp mà không có phép lật màu hay xoay phải nào xen giữa.",
          answer: false,
          explain: "SAI — Sau 1 phép xoay trái, liên kết đỏ nằm nghiêng trái ở con trái; nếu tiếp tục vi phạm thì hoặc là 2 liên kết đỏ trái liên tiếp (xoay PHẢI) hoặc 2 con cùng đỏ (lật màu), KHÔNG BAO GIỜ có 2 xoay trái liên tiếp!"
        }
      ]
    },
    {
      id: "de-s4-2", slot: 4, pts: 0.8,
      level: "Nhớ & Hiểu",
      topic: "4 Mệnh đề Đúng/Sai chuẩn COS226 (Midterm s25 — bài tập tổng hợp)",
      type: "tf-group",
      title: "Xác định ĐÚNG / SAI cho 4 phát biểu về CTDL & Cây đỏ đen (COS226 s25)",
      statements: [
        {
          text: "Cho 2 danh sách liên kết đơn, mỗi danh sách chứa n phần tử đã sắp tăng dần. Có thể trộn chúng thành 1 danh sách liên kết đơn 2n phần tử đã sắp xếp trong thời gian Θ(n) và bộ nhớ phụ Θ(1).",
          answer: true,
          explain: "ĐÚNG — Nối lại trực tiếp con trỏ next của các nút sẵn có bằng 2 con trỏ chạy song song ⇒ thời gian Θ(n), RAM phụ Θ(1)!"
        },
        {
          text: "Một mảng co giãn (resizable array) chứa n số double (8B), tăng ×4 khi đầy và giảm ÷2 khi còn 1/3 dung lượng. Bộ nhớ xấu nhất của mảng này là ~24n bytes.",
          answer: true,
          explain: "ĐÚNG — Ngay trước lúc thu nhỏ, mảng đầy 1/3 ⇒ dung lượng M = 3n ⇒ 3n × 8 bytes = ~24n bytes!"
        },
        {
          text: "Cho một cây BST Đỏ–Đen gồm n khóa phân biệt, có thể dựng một Binary Heap chứa n khóa đó với chỉ O(n) phép so sánh.",
          answer: true,
          explain: "ĐÚNG — Duyệt Inorder ra mảng đã sắp xếp trong O(n) (0 so sánh) — mảng tăng dần đã là Min-Heap, đảo ngược là Max-Heap (hoặc dùng Floyd heapify O(n))!"
        },
        {
          text: "Trong cây LLRB, khi chèn một khóa mới, MỌI phép xoay phải (rotateRight) đều phải có một phép đổi màu (flipColors) thực hiện ngay sau đó.",
          answer: true,
          explain: "ĐÚNG — Xoay phải chỉ xảy ra khi có 2 liên kết đỏ nghiêng trái liên tiếp (4-node tạm); ngay sau xoay phải luôn tạo nút có 2 con đỏ nên lập tức gọi flipColors!"
        }
      ]
    },
    {
      id: "de-s4-3", slot: 4, pts: 0.8,
      level: "Nhớ & Hiểu",
      topic: "4 Mệnh đề Đúng/Sai (Đề CK 2022–2023 · Câu 1)",
      type: "tf-group",
      title: "Xác định ĐÚNG / SAI cho 4 phát biểu về Sort & Stack/List (Đề CK 2022–2023)",
      statements: [
        {
          text: "Thuật toán Sắp xếp nhanh (Quicksort) có độ phức tạp thời gian trong trường hợp xấu nhất là O(N²).",
          answer: true,
          explain: "ĐÚNG — Khi mỗi lần phân hoạch luôn tách mảng thành (0, N−1) phần tử ⇒ N + (N−1) + ... + 1 = Θ(N²)."
        },
        {
          text: "Khi thêm lần lượt các phần tử vào một ngăn xếp (Stack) rỗng, rồi lần lượt lấy hết các phần tử đó ra, trật tự các phần tử thu được bị ĐẢO NGƯỢC so với ban đầu.",
          answer: true,
          explain: "ĐÚNG — Do đặc tính LIFO (vào sau ra trước), Stack tự nhiên đảo ngược thứ tự chuỗi phần tử."
        },
        {
          text: "Với danh sách (List) được cài đặt bằng mảng (Array), thời gian trung bình để thêm và xóa phần tử tại ĐẦU danh sách là O(1).",
          answer: false,
          explain: "SAI — Thêm/xóa ở đầu mảng (chỉ số 0) buộc phải dịch toàn bộ n phần tử còn lại sang phải/trái ⇒ mất Θ(n)!"
        },
        {
          text: "Thuật toán Heapsort (sắp xếp vun đống) là một thuật toán sắp xếp ổn định (stable sort).",
          answer: false,
          explain: "SAI — Các phép đổi chỗ tầm xa giữa gốc và phần tử cuối mảng trong Heapsort làm đảo thứ tự các phần tử bằng khóa."
        }
      ]
    },
    {
      id: "de-s4-4", slot: 4, pts: 0.8,
      level: "Nhớ & Hiểu",
      topic: "4 Mệnh đề Đúng/Sai (Đề CK 2020–2021 · Câu 1)",
      type: "tf-group",
      title: "Xác định ĐÚNG / SAI cho 4 phát biểu về Sort, Linked List & Heap/AVL (Đề CK 2020–2021)",
      statements: [
        {
          text: "Khi sắp xếp mảng rất nhỏ gồm 7 số nguyên, thuật toán Insertion Sort thường chạy nhanh hơn thuật toán Mergesort.",
          answer: true,
          explain: "ĐÚNG — Với N nhỏ (≤ 7..15), chi phí hằng số nhỏ của Insertion Sort thắng chi phí đệ quy + cấp phát/copy mảng phụ của Mergesort (chính là lý do Mergesort thực tế cắt nhánh cutoff sang Insertion Sort!)."
        },
        {
          text: "Lưu danh sách N số nguyên đã sắp tăng dần vào danh sách liên kết đơn (singly-linked list), thời gian tìm kiếm trung bình một số là O(log₂ N).",
          answer: false,
          explain: "SAI — Danh sách liên kết đơn không nhảy tới phần tử giữa trong O(1) được ⇒ vẫn phải duyệt tuần tự Θ(N)!"
        },
        {
          text: "Bộ nhớ cần dùng để lưu N số thực bằng mảng (array) ít hơn so với lưu bằng danh sách liên kết đơn.",
          answer: true,
          explain: "ĐÚNG — Mảng chỉ lưu trực tiếp N giá trị liên tiếp (~8N bytes cho double), còn danh sách liên kết tốn thêm object overhead + con trỏ next cho mỗi nút (~32–40N bytes)."
        },
        {
          text: "Thời gian tồi nhất để tìm phần tử NHỎ NHẤT của một tập hợp khi lưu trong Min-Heap hoặc trong Cây cân bằng (AVL / Red-Black) đều là O(log₂ N).",
          answer: true,
          explain: "ĐÚNG — Min-Heap tìm min tại gốc trong O(1) = O(log N) (nhưng cẩn thận: nếu là MAX-Heap thì tìm min tốn Θ(N)!); Cây cân bằng đi hết nhánh trái tốn O(log N). Lưu ý kỹ câu chữ đề thi: nếu đề chỉ ghi 'heap' chung chung mà là Max-Heap thì tìm min là O(N) — còn với Min-Heap/AVL thì đều ≤ O(log N)!"
        }
      ]
    },
    {
      id: "de-s4-5", slot: 4, pts: 0.8,
      level: "Nhớ & Hiểu",
      topic: "4 Mệnh đề Đúng/Sai về Đồ thị (Đề CK 2019–2020 · Câu 2)",
      type: "tf-group",
      title: "Xác định ĐÚNG / SAI cho 4 phát biểu về Lý thuyết Đồ thị (Đề CK 2019–2020)",
      statements: [
        {
          text: "Trong đồ thị có hướng với trọng số của TẤT CẢ các cạnh đều bằng 1, duyệt BFS từ một đỉnh s giúp tìm đường đi ngắn nhất từ s đến mọi đỉnh tới được.",
          answer: true,
          explain: "ĐÚNG — Khi mọi cạnh cùng trọng số 1, BFS thăm các đỉnh theo đúng số cạnh tăng dần nên lần thăm đầu tiên luôn là ngắn nhất!"
        },
        {
          text: "Một cây (tree) là một đồ thị vô hướng liên thông và không chứa chu trình.",
          answer: true,
          explain: "ĐÚNG — Định nghĩa chuẩn của cây: liên thông, không chu trình (tương đương đúng V − 1 cạnh và liên thông)."
        },
        {
          text: "Thời gian tìm đường đi ngắn nhất từ 1 đỉnh bằng thuật toán Dijkstra (cài đặt chuẩn với Binary Heap & danh sách kề) là O(|V| · |E|).",
          answer: false,
          explain: "SAI — O(|V|·|E|) là độ phức tạp của Bellman–Ford! Dijkstra chuẩn dùng Binary Heap chạy trong O((|V| + |E|) log |V|) (hoặc O(|V|²) nếu dùng mảng)."
        },
        {
          text: "Duyệt đồ thị theo chiều sâu (DFS) hay theo chiều rộng (BFS) đều giúp tìm được các thành phần liên thông của một đồ thị vô hướng.",
          answer: true,
          explain: "ĐÚNG — Xuất phát từ mỗi đỉnh chưa thăm, cả DFS lẫn BFS đều quét trọn vẹn đúng thành phần liên thông chứa đỉnh đó trong O(V + E)."
        }
      ]
    },
    {
      id: "de-s4-6", slot: 4, pts: 0.8,
      level: "Nhớ & Hiểu",
      topic: "4 Mệnh đề Đúng/Sai nâng cao về DAG, Topo, MST & Shortest Paths",
      type: "tf-group",
      title: "Xác định ĐÚNG / SAI cho 4 bẫy nâng cao về Đồ thị có hướng & MST",
      statements: [
        {
          text: "Chạy BFS từ một đỉnh nguồn có bậc vào bằng 0 rồi đánh số các đỉnh theo khoảng cách tăng dần luôn đảm bảo cho ra một thứ tự Sắp xếp Tô pô hợp lệ trên DAG.",
          answer: false,
          explain: "SAI (Bài 8 Samsung Graph!) — Ví dụ cạnh 0→1, 0→2, 1→3, 2→1: BFS cho dist[1]=1, dist[2]=1 có thể xếp 1 trước 2, vi phạm cạnh 2→1!"
        },
        {
          text: "Một đồ thị có hướng phi chu trình (DAG) có thứ tự Sắp xếp Tô pô DUY NHẤT khi và chỉ khi tồn tại cạnh có hướng nối giữa mọi cặp đỉnh liên tiếp trong thứ tự tô pô đó (tức có đường đi Hamilton).",
          answer: true,
          explain: "ĐÚNG (Bài 12 Samsung Graph!) — Nếu có cặp kề nhau (u, v) không có cạnh u→v thì ta đổi chỗ được u và v để tạo thứ tự tô pô thứ hai!"
        },
        {
          text: "Thuật toán xóa ngược (Reverse-Delete): sắp xếp cạnh theo trọng số GIẢM DẦN, xóa cạnh nào không làm đồ thị mất liên thông — luôn tạo ra một Cây bao trùm nhỏ nhất (MST).",
          answer: true,
          explain: "ĐÚNG (Bài 18 Samsung Graph!) — Cạnh nặng nhất bị xóa luôn là cạnh nặng nhất của một chu trình (Cycle Property), nên chắc chắn không nằm trong MST!"
        },
        {
          text: "Thuật toán Bellman–Ford sau V − 1 lượt relax toàn bộ cạnh vẫn có thể phát hiện chu trình âm nếu ở lượt thứ V vẫn còn ít nhất một cạnh có thể relax được.",
          answer: true,
          explain: "ĐÚNG — Đường đi đơn có tối đa V − 1 cạnh; nếu lượt thứ V vẫn giảm được distTo[] thì chắc chắn tồn tại chu trình âm tới được từ nguồn!"
        }
      ]
    },

    // ========================================================================
    // SLOT 5 (6 CÂU · 1.0đ): BẢNG 5 DÒNG NHẬN DIỆN VẾT CHẠY SORT (CÂU 8 GK 2026)
    // ========================================================================
    {
      id: "de-s5-1", slot: 5, pts: 1.0,
      level: "Hiểu & Áp dụng",
      topic: "Nhận diện 5 dòng vết chạy 5 thuật toán Sort (Đề Giữa Kỳ 2026 · Câu 8)",
      type: "sort-match",
      title: "Xác định từng dòng (1)–(5) là bước trung gian của thuật toán Sort nào (Đề GK 2026)",
      prompt: "Cho mảng ban đầu [6, 2, 8, 4, 1, 7, 3, 5] và mảng kết quả [1, 2, 3, 4, 5, 6, 7, 8]. Chọn đúng 1 trong 5 thuật toán (Insertion, Selection, Mergesort top-down, Quicksort 2-way pivot đầu, Heapsort) cho mỗi dòng (1)–(5):",
      initial: [6, 2, 8, 4, 1, 7, 3, 5],
      sorted: [1, 2, 3, 4, 5, 6, 7, 8],
      algOptions: ["Insertion Sort", "Selection Sort", "Mergesort (top-down)", "Quicksort (2-way)", "Heapsort"],
      rows: [
        { id: "(1)", arr: [1, 2, 4, 6, 8, 7, 3, 5], answer: 0, explain: "5 phần tử đầu [1,2,4,6,8] đã sắp tương đối (còn số 3, 5 phía sau chưa đụng!), 3 số cuối [7,3,5] giữ nguyên vị trí gốc ⇒ Insertion Sort!" },
        { id: "(2)", arr: [1, 2, 8, 4, 6, 7, 3, 5], answer: 1, explain: "2 phần tử đầu [1,2] là 2 số nhỏ nhất toàn mảng đã chốt cố định ở vị trí cuối cùng ⇒ Selection Sort!" },
        { id: "(3)", arr: [2, 6, 4, 8, 1, 7, 3, 5], answer: 2, explain: "Cặp [6,2]→[2,6] và [8,4]→[4,8] đã sắp trong nửa trái, nửa phải [1,7,3,5] nguyên vẹn ⇒ Mergesort (top-down)!" },
        { id: "(4)", arr: [3, 2, 5, 4, 1, 6, 7, 8], answer: 3, explain: "Chốt 6 đứng đúng vị trí đích (idx 5): toàn bộ trái {3,2,5,4,1} < 6, toàn bộ phải {7,8} > 6 ⇒ Quicksort (2-way)!" },
        { id: "(5)", arr: [8, 5, 7, 4, 1, 6, 3, 2], answer: 4, explain: "Kiểm tra tính chất cha ≥ con (8≥5,7; 5≥4,1; 7≥6,3; 4≥2) ⇒ pha Build Max-Heap của Heapsort!" }
      ]
    },
    {
      id: "de-s5-2", slot: 5, pts: 1.0,
      level: "Hiểu & Áp dụng",
      topic: "Nhận diện 5 dòng trung gian 5 thuật toán Sort (Bộ dữ liệu #2)",
      type: "sort-match",
      title: "Ghép 5 dòng trạng thái trung gian với đúng 5 thuật toán Sắp xếp",
      prompt: "Cho mảng ban đầu [5, 7, 2, 8, 4, 1, 6, 3]. Chọn đúng thuật toán cho từng dòng (1)–(5):",
      initial: [5, 7, 2, 8, 4, 1, 6, 3],
      sorted: [1, 2, 3, 4, 5, 6, 7, 8],
      algOptions: ["Insertion Sort", "Selection Sort", "Mergesort (top-down)", "Quicksort (2-way)", "Heapsort"],
      rows: [
        { id: "(1)", arr: [1, 2, 7, 8, 4, 5, 6, 3], answer: 1, explain: "2 phần tử đầu [1,2] là 2 giá trị nhỏ nhất toàn mảng đã chốt cố định ⇒ Selection Sort!" },
        { id: "(2)", arr: [2, 5, 7, 8, 4, 1, 6, 3], answer: 2, explain: "Đúng 4 phần tử nửa trái [2,5,7,8] đã trộn xong, nửa phải [4,1,6,3] nguyên vẹn ⇒ Mergesort (top-down)!" },
        { id: "(3)", arr: [8, 7, 6, 5, 4, 1, 2, 3], answer: 4, explain: "Thỏa toàn bộ bất biến Max-Heap (8≥7,6; 7≥5,4; 6≥1,2; 5≥3) ⇒ Heapsort!" },
        { id: "(4)", arr: [2, 4, 5, 7, 8, 1, 6, 3], answer: 0, explain: "5 số đầu [2,4,5,7,8] sắp tương đối (số 1 vẫn nằm ở cuối), 3 số sau [1,6,3] nguyên vẹn ⇒ Insertion Sort!" },
        { id: "(5)", arr: [4, 3, 2, 1, 5, 8, 6, 7], answer: 3, explain: "Chốt 5 đứng đúng vị trí 4: trái {4,3,2,1} < 5, phải {8,6,7} > 5 ⇒ Quicksort!" }
      ]
    },
    {
      id: "de-s5-3", slot: 5, pts: 1.0,
      level: "Hiểu & Áp dụng",
      topic: "Nhận diện 5 dòng trung gian 5 thuật toán Sort (Bộ dữ liệu #3)",
      type: "sort-match",
      title: "Ghép 5 dòng trạng thái trung gian với đúng 5 thuật toán Sắp xếp",
      prompt: "Cho mảng ban đầu [4, 8, 1, 7, 5, 2, 6, 3]. Chọn đúng thuật toán cho từng dòng (1)–(5):",
      initial: [4, 8, 1, 7, 5, 2, 6, 3],
      sorted: [1, 2, 3, 4, 5, 6, 7, 8],
      algOptions: ["Insertion Sort", "Selection Sort", "Mergesort (top-down)", "Quicksort (2-way)", "Heapsort"],
      rows: [
        { id: "(1)", arr: [8, 7, 6, 4, 5, 2, 1, 3], answer: 4, explain: "Thỏa bất biến Max-Heap (8≥7,6; 7≥4,5; 6≥2,1; 4≥3) ⇒ Heapsort!" },
        { id: "(2)", arr: [2, 3, 1, 4, 5, 7, 6, 8], answer: 3, explain: "Chốt 4 đứng vị trí 3: trái {2,3,1} < 4, phải {5,7,6,8} > 4 ⇒ Quicksort!" },
        { id: "(3)", arr: [1, 4, 5, 7, 8, 2, 6, 3], answer: 0, explain: "5 số đầu [1,4,5,7,8] tăng dần tương đối, 3 số sau [2,6,3] nguyên vẹn ⇒ Insertion Sort!" },
        { id: "(4)", arr: [1, 2, 4, 7, 5, 8, 6, 3], answer: 1, explain: "2 số nhỏ nhất [1,2] đã cố định tại đầu mảng ⇒ Selection Sort!" },
        { id: "(5)", arr: [1, 4, 7, 8, 5, 2, 6, 3], answer: 2, explain: "Nửa trái 4 số [1,4,7,8] xong hoàn toàn, nửa phải [5,2,6,3] nguyên vẹn ⇒ Mergesort (top-down)!" }
      ]
    },
    {
      id: "de-s5-4", slot: 5, pts: 1.0,
      level: "Hiểu & Áp dụng",
      topic: "Nhận diện 5 dòng trung gian 5 thuật toán Sort (Bộ dữ liệu #4)",
      type: "sort-match",
      title: "Ghép 5 dòng trạng thái trung gian với đúng 5 thuật toán Sắp xếp",
      prompt: "Cho mảng ban đầu [6, 3, 8, 5, 2, 7, 1, 4]. Chọn đúng thuật toán cho từng dòng (1)–(5):",
      initial: [6, 3, 8, 5, 2, 7, 1, 4],
      sorted: [1, 2, 3, 4, 5, 6, 7, 8],
      algOptions: ["Insertion Sort", "Selection Sort", "Mergesort (top-down)", "Quicksort (2-way)", "Heapsort"],
      rows: [
        { id: "(1)", arr: [3, 5, 6, 8, 2, 7, 1, 4], answer: 2, explain: "Đúng 4 số nửa trái [3,5,6,8] xong, 4 số nửa phải [2,7,1,4] nguyên vẹn ⇒ Mergesort (top-down)!" },
        { id: "(2)", arr: [1, 3, 4, 5, 2, 6, 7, 8], answer: 3, explain: "Chốt 6 đứng vị trí 5: trái {1,3,4,5,2} < 6, phải {7,8} > 6 ⇒ Quicksort!" },
        { id: "(3)", arr: [2, 3, 5, 6, 8, 7, 1, 4], answer: 0, explain: "5 phần tử đầu [2,3,5,6,8] sắp tương đối, 3 số cuối [7,1,4] nguyên vẹn ⇒ Insertion Sort!" },
        { id: "(4)", arr: [8, 5, 7, 4, 2, 6, 1, 3], answer: 4, explain: "Thỏa tính chất Max-Heap ⇒ Heapsort!" },
        { id: "(5)", arr: [1, 2, 8, 5, 3, 7, 6, 4], answer: 1, explain: "2 phần tử đầu [1,2] là 2 số nhỏ nhất toàn mảng đã chốt ⇒ Selection Sort!" }
      ]
    },
    {
      id: "de-s5-5", slot: 5, pts: 1.0,
      level: "Hiểu & Áp dụng",
      topic: "Nhận diện 5 dòng trung gian 5 thuật toán Sort (Bộ dữ liệu #5)",
      type: "sort-match",
      title: "Ghép 5 dòng trạng thái trung gian với đúng 5 thuật toán Sắp xếp",
      prompt: "Cho mảng ban đầu [5, 2, 8, 7, 3, 1, 6, 4]. Chọn đúng thuật toán cho từng dòng (1)–(5):",
      initial: [5, 2, 8, 7, 3, 1, 6, 4],
      sorted: [1, 2, 3, 4, 5, 6, 7, 8],
      algOptions: ["Insertion Sort", "Selection Sort", "Mergesort (top-down)", "Quicksort (2-way)", "Heapsort"],
      rows: [
        { id: "(1)", arr: [1, 2, 8, 7, 3, 5, 6, 4], answer: 1, explain: "2 số nhỏ nhất [1,2] đã đứng cố định ở đầu mảng ⇒ Selection Sort!" },
        { id: "(2)", arr: [8, 7, 6, 4, 3, 1, 5, 2], answer: 4, explain: "Thỏa tính chất Max-Heap ⇒ Heapsort!" },
        { id: "(3)", arr: [2, 5, 7, 8, 3, 1, 6, 4], answer: 2, explain: "Nửa trái 4 số [2,5,7,8] đã sắp xong, nửa phải [3,1,6,4] nguyên vẹn ⇒ Mergesort (top-down)!" },
        { id: "(4)", arr: [2, 3, 5, 7, 8, 1, 6, 4], answer: 0, explain: "5 phần tử đầu [2,3,5,7,8] tăng tương đối, 3 số sau [1,6,4] nguyên vẹn ⇒ Insertion Sort!" },
        { id: "(5)", arr: [3, 2, 4, 1, 5, 7, 6, 8], answer: 3, explain: "Chốt 5 đứng vị trí 4: trái {3,2,4,1} < 5, phải {7,6,8} > 5 ⇒ Quicksort!" }
      ]
    },
    {
      id: "de-s5-6", slot: 5, pts: 1.0,
      level: "Hiểu & Áp dụng",
      topic: "Nhận diện 5 dòng trung gian 5 thuật toán Sort (Bộ dữ liệu #6)",
      type: "sort-match",
      title: "Ghép 5 dòng trạng thái trung gian với đúng 5 thuật toán Sắp xếp",
      prompt: "Cho mảng ban đầu [6, 8, 4, 7, 2, 5, 1, 3]. Chọn đúng thuật toán cho từng dòng (1)–(5):",
      initial: [6, 8, 4, 7, 2, 5, 1, 3],
      sorted: [1, 2, 3, 4, 5, 6, 7, 8],
      algOptions: ["Insertion Sort", "Selection Sort", "Mergesort (top-down)", "Quicksort (2-way)", "Heapsort"],
      rows: [
        { id: "(1)", arr: [5, 3, 4, 1, 2, 6, 7, 8], answer: 3, explain: "Chốt 6 đứng tại vị trí 5: trái {5,3,4,1,2} < 6, phải {7,8} > 6 ⇒ Quicksort!" },
        { id: "(2)", arr: [2, 4, 6, 7, 8, 5, 1, 3], answer: 0, explain: "5 số đầu [2,4,6,7,8] tăng tương đối, 3 số sau [5,1,3] nguyên vẹn ⇒ Insertion Sort!" },
        { id: "(3)", arr: [4, 6, 7, 8, 2, 5, 1, 3], answer: 2, explain: "Nửa trái 4 số [4,6,7,8] xong hoàn chỉnh, nửa phải [2,5,1,3] y nguyên ⇒ Mergesort (top-down)!" },
        { id: "(4)", arr: [8, 7, 5, 6, 2, 4, 1, 3], answer: 4, explain: "Thỏa tính chất Max-Heap ⇒ Heapsort!" },
        { id: "(5)", arr: [1, 2, 4, 7, 8, 5, 6, 3], answer: 1, explain: "2 số nhỏ nhất toàn mảng [1,2] đã chốt ở đầu ⇒ Selection Sort!" }
      ]
    },

    // ========================================================================
    // SLOT 6 (6 CÂU · 0.8đ): VIẾT / HOÀN THIỆN HÀM NGẮN (CHẤP NHẬN CẢ CODE JAVA & MÃ GIẢ!)
    // Lấy thẳng từ: GK 2026 C5, CK1 24-25 C2b, CK1 25-26 C4b, CK 21-22 C3, CK 20-21 C3, COS226 f24 Bài 6a
    // ========================================================================
    {
      id: "de-s6-1", slot: 6, pts: 0.8,
      level: "Hiểu & Áp dụng",
      topic: "Hoàn thiện hàm verifyParentheses(char[] a) (Đề Giữa Kỳ 2026 · Câu 5)",
      type: "code-short",
      title: "Hoàn thiện hàm kiểm tra tính đúng đắn của biểu thức ngoặc (), [], {} (Đề GK 2026)",
      stemHtml: `
        <p>Biểu thức hợp lệ chỉ gồm các cặp ngoặc khớp nhau: <code>'()(()[])'</code>, <code>''</code>, <code>'{(((())))}'</code> → <code>true</code>; còn <code>'('</code>, <code>'{()]'</code>, <code>')()'</code>, <code>'(2)'</code> → <code>false</code>.</p>
        <pre class="x-py-box"><span class="x-py-tag">Khung gốc Đề Giữa Kỳ 2026 · Câu 5</span>
boolean verifyParentheses(char[] a) {
    Stack&lt;Character&gt; stack = new Stack&lt;&gt;();
    for (int i = 0; i &lt; a.length; i++) {
        if (a[i] == '(')      : ...
        else if (a[i] == '[') : ...
        else if (a[i] == '{') : ...
        else if ( ... )       return false;
    }
    return stack.isEmpty();
}</pre>
        <p><strong>Yêu cầu:</strong> Viết đầy đủ thân hàm <code>verifyParentheses</code> (bằng <strong>Code Java / C++ / Python hoặc Mã giả</strong> — nhớ xử lý cả trường hợp gặp ngoặc đóng khi stack rỗng như <code>')()'</code> và ký tự lạ như <code>'(2)'</code>!).</p>
      `,
      placeholder: "Viết đầy đủ hàm verifyParentheses bằng Code Java (push/pop/isEmpty) hoặc Mã giả...",
      pseudoSpec: {
        minLen: 55,
        mustGroups: [
          {
            label: "Đẩy ngoặc mở (hoặc ngoặc đóng kỳ vọng) vào Stack bằng push()",
            any: ["push(", "day vao", "them vao"],
            patterns: [/\bpush\s*\(/i]
          },
          {
            label: "Kiểm tra stack.isEmpty() trước khi pop() để bắt lỗi như ')()'",
            any: ["isempty", "empty()", "rong", "size() == 0", "size == 0"]
          },
          {
            label: "Lấy đỉnh Stack bằng pop() và đối chiếu khớp cặp (), [], {} (loại ký tự lạ)",
            any: ["pop(", "lay dinh"],
            patterns: [/\bpop\s*\(/i, /return\s+false|tra\s*ve\s*false/i]
          },
          {
            label: "Cuối vòng lặp trả về stack.isEmpty() (bắt lỗi dư ngoặc mở như '(')",
            any: ["return stack.isempty", "stack.empty", "return isempty", "rong thi true", "con ngoac mo"],
            patterns: [/return\s+\w*\.?is?empty\s*\(\)|stack\s*rong/i]
          }
        ]
      },
      modelPseudo:
`// Mẹo hay chuẩn Đề GK 2026: gặp ngoặc mở thì push() NGOẶC ĐÓNG TƯƠNG ỨNG vào Stack!
boolean verifyParentheses(char[] a) {
    Stack<Character> stack = new Stack<>();
    for (int i = 0; i < a.length; i++) {
        if      (a[i] == '(') stack.push(')');
        else if (a[i] == '[') stack.push(']');
        else if (a[i] == '{') stack.push('}');
        else if (stack.isEmpty() || stack.pop() != a[i]) return false;
        // Bắt được CẢ 3 bẫy: stack rỗng (')()'), sai cặp ('{()]'), và ký tự lạ ('(2)')!
    }
    return stack.isEmpty();
}`
    },
    {
      id: "de-s6-2", slot: 6, pts: 0.8,
      level: "Hiểu & Áp dụng",
      topic: "Đảo ngược Queue bằng đúng 1 Stack (Đề CK1 2024–2025 · Câu 2b)",
      type: "code-short",
      title: "Viết chuỗi lệnh đảo ngược hoàn toàn Queue q chỉ dùng 1 Stack s (Đề CK1 2024–2025)",
      stemHtml: `
        <p>Cho một <code>Queue q</code> đang chứa một số phần tử kiểu <code>double</code>. Bạn <strong>chỉ được phép dùng</strong> <code>01 Stack s</code> cùng các thao tác <code>enqueue(), dequeue(), isEmpty()</code> của queue và <code>push(), pop(), isEmpty()</code> của stack (tối đa 1 biến phụ kiểu <code>double</code>).</p>
        <p><strong>Yêu cầu:</strong> Viết chuỗi lệnh (Code Java / C++ / Python hoặc Mã giả) để sau khi chạy xong, <code>q</code> vẫn chứa đúng các phần tử cũ nhưng thứ tự bị <strong>lộn ngược</strong> hoàn toàn so với ban đầu.</p>
      `,
      placeholder: "Viết 2 vòng lặp chuyển từ Queue q sang Stack s rồi đổ ngược lại từ Stack s vào Queue q...",
      pseudoSpec: {
        minLen: 35,
        mustGroups: [
          {
            label: "Vòng lặp 1: Chừng nào Queue q chưa rỗng, dequeue() khỏi q rồi push() vào Stack s",
            any: ["dequeue", "poll", "lay khoi q"],
            patterns: [/while\s*\([^)]*q[^)]*\)|chuyen.*queue.*stack|while.*!.*empty/i]
          },
          {
            label: "Đẩy từng phần tử lấy từ q vào Stack s (s.push(...))",
            any: ["push(", "day vao s", "them vao stack"],
            patterns: [/\bpush\s*\(/i]
          },
          {
            label: "Vòng lặp 2: Chừng nào Stack s chưa rỗng, pop() khỏi s rồi enqueue() lại vào Queue q",
            any: ["pop(", "enqueue(", "offer(", "add(", "do nguoc", "dua lai vao q"],
            patterns: [/\bpop\s*\(/i, /\b(?:enqueue|offer|add)\s*\(/i]
          }
        ]
      },
      modelPseudo:
`// Đáp án chính thức Đề CK1 2024–2025 (4 dòng chuẩn mực!):
while (!q.isEmpty()) {
    s.push(q.dequeue());
}
while (!s.isEmpty()) {
    q.enqueue(s.pop());
}`
    },
    {
      id: "de-s6-3", slot: 6, pts: 0.8,
      level: "Hiểu & Áp dụng",
      topic: "In các khóa trên BST theo thứ tự GIẢM DẦN (Đề CK1 2025–2026 C4b & CK 21-22 C4)",
      type: "code-short",
      title: "Viết hàm in ra tất cả các khóa trong cây BST theo thứ tự GIẢM DẦN",
      stemHtml: `
        <p>Cho cây Tìm kiếm Nhị phân (BST) với cấu trúc nút <code>Node { Key key; Node left, right; }</code>.</p>
        <p><strong>Yêu cầu:</strong> Viết hàm (Code Java / C++ / Python hoặc Mã giả) in ra toàn bộ các khóa trên cây theo thứ tự <strong>giảm dần</strong> (từ lớn nhất xuống nhỏ nhất) trong thời gian <code>Θ(n)</code>.</p>
      `,
      placeholder: "Viết hàm đệ quy duyệt ngược Inorder (Phải → Gốc → Trái) bằng Java hoặc Mã giả...",
      pseudoSpec: {
        minLen: 35,
        mustGroups: [
          {
            label: "Điều kiện dừng khi nút hiện tại là null (cây rỗng)",
            any: ["== null", "== none", "is none", "rong", "!root", "!node", "if (x == null", "if (node == null"]
          },
          {
            label: "Gọi đệ quy thăm cây con PHẢI trước (x.right)",
            any: [".right", "->right", "con phai", "nhanh phai", "phai truoc"]
          },
          {
            label: "In giá trị khóa tại nút hiện tại ở giữa (print / System.out.println)",
            any: ["print", "cout", "in ", "x.key", "node.key", "root.val", "root.key", "->key", "->val"]
          },
          {
            label: "Cuối cùng gọi đệ quy thăm cây con TRÁI (x.left)",
            any: [".left", "->left", "con trai", "nhanh trai", "trai sau"]
          }
        ]
      },
      modelPseudo:
`// Ý tưởng: Duyệt Trung thứ tự ĐẢO (Reverse Inorder: Phải → Gốc → Trái) mất Θ(n)!
void printDescending(Node x) {
    if (x == null) return;
    printDescending(x.right);   // 1. In toàn bộ khóa lớn hơn trước
    System.out.println(x.key);  // 2. In khóa tại nút hiện tại
    printDescending(x.left);    // 3. In toàn bộ khóa nhỏ hơn sau
}`
    },
    {
      id: "de-s6-4", slot: 6, pts: 0.8,
      level: "Áp dụng",
      topic: "Phát hiện chu trình Linked List với O(1) RAM (Đề CK 2021–2022 · Câu 3)",
      type: "code-short",
      title: "Viết hàm hasCycle(Node head) phát hiện vòng tròn trong danh sách liên kết",
      stemHtml: `
        <p>Cho tham chiếu <code>Node head</code> tới nút đầu một danh sách liên kết đơn. Viết hàm trả về <code>true</code> nếu danh sách có đoạn nối thành <strong>chu trình (vòng tròn)</strong>, trả về <code>false</code> nếu không.</p>
        <p><em>Ghi chú đúng theo Đề CK 2021–2022:</em> Được dùng mọi CTDL có sẵn hoặc không dùng đến. <strong>Điểm tối đa (100%) dành cho giải pháp bộ nhớ hằng số O(1)</strong>; dùng <code>HashSet</code> (bộ nhớ <code>O(n)</code>) đạt 75% số điểm!</p>
      `,
      placeholder: "Viết thuật toán Floyd 2 con trỏ slow/fast (O(1) RAM → 100% điểm) hoặc dùng HashSet (O(n) RAM → 75%) bằng Java hoặc Mã giả...",
      pseudoSpec: {
        minLen: 45,
        solutionPaths: [
          {
            name: "Floyd Rùa–Thỏ (2 con trỏ, O(1) RAM — Tối ưu 100%)",
            maxRatio: 1.0,
            mustGroups: [
              {
                label: "Khởi tạo 2 con trỏ chậm (slow) và nhanh (fast) từ head",
                any: ["slow", "fast", "rua", "tho", "p1", "p2", "hai con tro", "2 con tro"]
              },
              {
                label: "Vòng lặp: slow đi 1 bước (.next), fast đi 2 bước (.next.next)",
                any: [".next.next", "->next->next", "2 buoc", "hai buoc"],
                patterns: [/fast\s*=\s*fast(?:\.|->)next(?:\.|->)next/i]
              },
              {
                label: "Kiểm tra nếu slow == fast thì trả về true (gặp nhau ⇒ có chu trình)",
                any: ["slow == fast", "fast == slow", "gap nhau", "trung nhau"],
                patterns: [/if\s*\(\s*(?:slow\s*==\s*fast|fast\s*==\s*slow|p1\s*==\s*p2)\s*\)/i]
              },
              {
                label: "Khi fast hoặc fast.next chạm null thì dừng và trả về false",
                any: ["return false", "tra ve false", "!= null", "!= none", "cham null"]
              }
            ]
          },
          {
            name: "Dùng HashSet / Set đánh dấu nút đã thăm (O(n) RAM — Bán phần 75%)",
            maxRatio: 0.75,
            note: "đạt 75% số điểm vì tốn O(n) bộ nhớ phụ; dùng 2 con trỏ Floyd (slow/fast) để đạt O(1) bộ nhớ và trọn 100% điểm!",
            mustGroups: [
              { label: "Dùng HashSet / Set lưu các nút đã đi qua", any: ["hashset", "set", "seen", "visited", "unordered_set"] },
              { label: "Nếu nút hiện tại đã có trong Set thì trả về true", any: ["contains", ".add(", "da co", "return true"] },
              { label: "Duyệt hết chạm null thì trả về false", any: ["return false", ".next", "->next"] }
            ]
          }
        ]
      },
      modelPseudo:
`// Giải pháp tối ưu O(n) thời gian, O(1) bộ nhớ (Thuật toán Floyd Rùa & Thỏ):
boolean hasCycle(Node head) {
    Node slow = head, fast = head;
    while (fast != null && fast.next != null) {
        slow = slow.next;           // đi 1 bước
        fast = fast.next.next;      // đi 2 bước
        if (slow == fast) return true; // gặp nhau ⇒ có chu trình!
    }
    return false;
}`
    },
    {
      id: "de-s6-5", slot: 6, pts: 0.8,
      level: "Hiểu & Áp dụng",
      topic: "Tính số nút của MỌI cây con trong cây nhị phân (Đề CK 2020–2021 · Câu 3)",
      type: "code-short",
      title: "Viết hàm đệ quy tính số nút (size) của từng cây con trong cây nhị phân",
      stemHtml: `
        <p>Trong một cây nhị phân, mỗi nút là gốc của một cây nhị phân con. Hãy viết hàm (Code Java / C++ / Python hoặc Mã giả) tính và lưu/in ra <strong>số nút của từng cây con</strong> tại mọi nút của cây trong thời gian <code>Θ(n)</code>.</p>
      `,
      placeholder: "Viết hàm đệ quy hậu thứ tự: size(x) = 1 + size(x.left) + size(x.right) bằng Java hoặc Mã giả...",
      pseudoSpec: {
        minLen: 40,
        mustGroups: [
          { label: "Trường hợp cơ sở: nút null có kích thước bằng 0", any: ["== null", "== none", "return 0", "bang 0", "rong"] },
          { label: "Tính đệ quy kích thước cây con trái và cây con phải", any: [".left", "->left", "trai"], patterns: [/\.right|->right|phai/i] },
          { label: "Công thức tổng hợp: size(x) = 1 + leftSize + rightSize và lưu/trả về", any: ["1 +", "+ 1", "size"], patterns: [/1\s*\+|\+\s*1/i] }
        ]
      },
      modelPseudo:
`// Ý tưởng: Duyệt hậu thứ tự (Post-order), mỗi nút thăm đúng 1 lần ⇒ Θ(n)!
int computeSubtreeSize(Node x) {
    if (x == null) return 0;
    int leftSize  = computeSubtreeSize(x.left);
    int rightSize = computeSubtreeSize(x.right);
    x.size = 1 + leftSize + rightSize; // lưu số nút cây con gốc x
    return x.size;
}`
    },
    {
      id: "de-s6-6", slot: 6, pts: 0.8,
      level: "Áp dụng",
      topic: "Sắp xếp Mảng dạng núi 2n phần tử trong O(n) (COS226 f24 · bài tập tổng hợp)",
      type: "code-short",
      title: "Thiết kế hàm O(n) sắp xếp mảng dạng núi (nửa đầu tăng, nửa sau giảm)",
      stemHtml: `
        <p>Mảng dạng núi <code>a[0..2n−1]</code> có <code>n</code> phần tử đầu sắp <strong>tăng dần</strong> và <code>n</code> phần tử cuối sắp <strong>giảm dần</strong> (vd: <code>4 7 8 11 18 20 | 31 7 7 4 2 1</code>).</p>
        <p><strong>Yêu cầu:</strong> Viết thuật toán (Code Java / C++ / Python hoặc Mã giả) sắp xếp tăng dần mảng trên trong <strong>đúng thời gian xấu nhất O(n)</strong>!</p>
      `,
      placeholder: "Gợi ý: dùng 2 con trỏ i = 0 (đi tăng) và j = 2n - 1 (đi lùi từ cuối!) để trộn 2 nửa tăng dần vào mảng aux[]...",
      pseudoSpec: {
        minLen: 45,
        mustGroups: [
          {
            label: "Dùng 2 con trỏ (i từ 0 sang phải, j từ cuối 2n−1 sang trái, hoặc đảo nửa sau rồi merge)",
            any: ["2n - 1", "length - 1", "dao nguoc", "reverse", "j--", "hai con tro", "2 con tro"],
            patterns: [/j\s*=\s*(?:a\.length|2\s*\*?\s*n|len)\s*-\s*1|reverse|dao/i]
          },
          {
            label: "So sánh a[i] với a[j] để trộn phần tử nhỏ hơn vào mảng phụ/kết quả",
            any: ["aux", "res", "result", "merge", "tron"],
            patterns: [/a\s*\[\s*i\s*\]\s*<=?\s*a\s*\[\s*j\s*\]|a\s*\[\s*j\s*\]\s*<=?\s*a\s*\[\s*i\s*\]/i]
          },
          {
            label: "Duyệt qua toàn bộ 2n phần tử đúng 1 lượt (O(n))",
            any: ["while", "for", "k++", "i++", "j--"]
          }
        ],
        forbid: [
          {
            patterns: [/\b(?:arrays\.sort|collections\.sort|quicksort|mergesort|heapsort)\b/i],
            msg: "Gọi thuật toán sắp xếp tổng quát mất O(n log n), vi phạm yêu cầu O(n) worst-case!"
          }
        ]
      },
      modelPseudo:
`// Ý tưởng: Nửa đầu tăng từ 0 → n-1, nửa sau cũng TĂNG nếu đọc ngược từ 2n-1 → n!
// Trộn 2 dãy tăng bằng 2 con trỏ i = 0, j = 2n-1 vào mảng aux[] trong đúng Θ(n)!
int[] sortMountain(int[] a) {
    int m = a.length, n = m / 2;
    int[] aux = new int[m];
    int i = 0, j = m - 1, k = 0;
    while (i < n && j >= n) {
        if (a[i] <= a[j]) aux[k++] = a[i++];
        else              aux[k++] = a[j--];
    }
    while (i < n)  aux[k++] = a[i++];
    while (j >= n) aux[k++] = a[j--];
    return aux;
}`
    },

    // ========================================================================
    // SLOT 7 (6 CÂU · 0.8đ): CHẠY TAY HEAP / PARTITION / POSTFIX (CÓ SƠ ĐỒ SVG!)
    // ========================================================================
    {
      id: "de-s7-1", slot: 7, pts: 0.8,
      level: "Áp dụng",
      topic: "Max-Heap insert(79) kèm sơ đồ cây (Đề Giữa Kỳ 2026 · Câu 9)",
      type: "trace",
      title: "Chạy tay thao tác insert(79) trên cây Max-Heap 11 phần tử (Đề GK 2026)",
      stemHtml: SVG_HEAP_GK26 + `<p>Cho cây nhị phân <strong>Max-Heap</strong> gồm 11 phần tử như hình vẽ trên (mảng 1-indexed <code>pq[1..11] = [80, 75, 70, 50, 40, 10, 15, 20, 10, 25, 25]</code>). Thực hiện thao tác <code>insert(79)</code>.</p>`,
      tasks: [
        {
          label: "7a", pts: 0.4,
          prompt: "Giá trị 79 sẽ được lần lượt SO SÁNH với các key nào? Liệt kê theo ĐÚNG THỨ TỰ:",
          placeholder: "Nhập các khóa được so sánh theo thứ tự, cách nhau bởi dấu phẩy",
          grader: { kind: "sequence", mode: "num", expected: [10, 70, 80], partialCredit: true },
          modelAnswer: "Đặt 79 vào vị trí k = 12 (con trái của 10): so sánh với 10 (đổi chỗ) → so sánh với 70 (đổi chỗ) → so sánh với gốc 80 (80 ≥ 79, dừng!). Thứ tự so sánh: 10, 70, 80."
        },
        {
          label: "7b", pts: 0.4,
          prompt: "Ghi mảng biểu diễn Max-Heap (đủ 12 phần tử pq[1..12]) sau khi hoàn thành insert(79):",
          placeholder: "Nhập đủ 12 số của mảng Heap sau khi chèn, cách nhau bởi dấu phẩy",
          grader: { kind: "heap", heapType: "max", expected: [80, 75, 79, 50, 40, 70, 15, 20, 10, 25, 25, 10] },
          modelAnswer: "Mảng 12 phần tử sau khi chèn 79: [80, 75, 79, 50, 40, 70, 15, 20, 10, 25, 25, 10]."
        }
      ]
    },
    {
      id: "de-s7-2", slot: 7, pts: 0.8,
      level: "Áp dụng",
      topic: "Max-Heap insert(8) & delMax() (Đề CK1 2025–2026 · Câu 3)",
      type: "trace",
      title: "Chạy tay hai thao tác độc lập insert(8) và delMax() (Đề CK1 2025–2026)",
      stemHtml: `<p>Cho <strong>Max-Heap</strong> ban đầu lưu theo mảng <code>H₀ = [7, 6, 5, 2, 4, 3]</code>. Thực hiện hai yêu cầu <strong>độc lập</strong> trên cùng mảng <code>H₀</code>:</p>`,
      tasks: [
        {
          label: "7a", pts: 0.4,
          prompt: "Ghi mảng 7 phần tử sau khi thêm khóa 8 (insert(8)) vào H₀:",
          placeholder: "Nhập 7 số của mảng Heap sau khi chèn",
          grader: { kind: "heap", heapType: "max", expected: [8, 6, 7, 2, 4, 3, 5] },
          modelAnswer: "Đặt 8 vào k = 7 → đổi với cha k = 3 (5) → đổi với cha k = 1 (7) ⇒ [8, 6, 7, 2, 4, 3, 5]."
        },
        {
          label: "7b", pts: 0.4,
          prompt: "Ghi mảng 5 phần tử sau khi xóa khóa lớn nhất (delMax()) khỏi H₀ ban đầu:",
          placeholder: "Nhập 5 số của mảng Heap sau khi xóa gốc",
          grader: { kind: "heap", heapType: "max", expected: [6, 4, 5, 2, 3] },
          modelAnswer: "Đưa 3 lên gốc bỏ 7 ⇒ [3, 6, 5, 2, 4]. sink(1): đổi 3 với 6 ⇒ [6, 3, 5, 2, 4]; sink(2): đổi 3 với 4 ⇒ [6, 4, 5, 2, 3]."
        }
      ]
    },
    {
      id: "de-s7-3", slot: 7, pts: 0.8,
      level: "Áp dụng",
      topic: "Quicksort Partition (Đề CK2 2025–2026 · Câu 5) & Insertion Sort",
      type: "trace",
      title: "Chạy tay Quicksort Partition lần 1 (Đề CK2 2025–2026) & Insertion Sort",
      stemHtml: `<p>Chạy tay theo đúng thuật toán chuẩn trong giáo trình (phân hoạch 2 con trỏ Sedgewick/Hoare với chốt là phần tử đầu tiên <code>A[0]</code>):</p>`,
      tasks: [
        {
          label: "7a", pts: 0.4,
          prompt: "Cho mảng A = [40, 20, 10, 80, 60, 50, 7, 30, 100]. Ghi mảng sau khi kết thúc ĐÚNG bước phân hoạch đầu tiên với pivot = 40:",
          placeholder: "Nhập đủ 9 số của mảng A sau bước phân hoạch đầu tiên",
          grader: { kind: "sequence", mode: "num", expected: [7, 20, 10, 30, 40, 50, 60, 80, 100], partialCredit: true },
          modelAnswer: "i=3(80) đổi j=7(30) → [40,20,10,30,60,50,7,80,100]; i=4(60) đổi j=6(7) → [40,20,10,30,7,50,60,80,100]; i=5 ≥ j=4 dừng → đổi A[0]=40 với A[4]=7 ⇒ [7, 20, 10, 30, 40, 50, 60, 80, 100]."
        },
        {
          label: "7b", pts: 0.4,
          prompt: "Cho Max-Heap [9, 8, 7, 2, 4, 3] (Đề CK1 2024–2025 Câu 3). Ghi mảng 7 phần tử sau khi thực hiện insert(10):",
          placeholder: "Nhập 7 số của mảng Max-Heap sau khi chèn 10",
          grader: { kind: "heap", heapType: "max", expected: [10, 8, 9, 2, 4, 3, 7] },
          modelAnswer: "Đặt 10 vào k = 7 → đổi với cha k = 3 (7) → đổi với gốc k = 1 (9) ⇒ [10, 8, 9, 2, 4, 3, 7]."
        }
      ]
    },
    {
      id: "de-s7-4", slot: 7, pts: 0.8,
      level: "Áp dụng",
      topic: "Min-Heap insert liên tiếp (Đề CK2 2021–2022 CLC · Câu 3) & Queue (CK1 24-25)",
      type: "trace",
      title: "Chạy tay thao tác trên Min-Heap & Chuỗi lệnh Hàng đợi Queue",
      stemHtml: `<p>Thực hiện chạy tay hai cấu trúc dữ liệu cơ bản theo đề thi thật UET:</p>`,
      tasks: [
        {
          label: "7a", pts: 0.4,
          prompt: "Cho Min-Heap [1, 2, 12, 5, 3, 18, 25, 50, 10, 20, 4, 30, 20]. Chèn lần lượt 35, 40, rồi 10 vào cuối và swim lên. Ghi mảng Min-Heap 16 phần tử cuối cùng:",
          placeholder: "Nhập đủ 16 số của mảng Min-Heap sau khi chèn 35, 40, 10",
          grader: { kind: "heap", heapType: "min", expected: [1, 2, 12, 5, 3, 18, 25, 10, 10, 20, 4, 30, 20, 35, 40, 50] },
          modelAnswer: "Chèn 35 (idx 14, cha 25≤35 giữ nguyên); chèn 40 (idx 15, cha 25≤40 giữ nguyên); chèn 10 (idx 16, cha idx 8 là 50 > 10 → đổi chỗ, cha mới idx 4 là 5 ≤ 10 dừng!) ⇒ [1, 2, 12, 5, 3, 18, 25, 10, 10, 20, 4, 30, 20, 35, 40, 50]."
        },
        {
          label: "7b", pts: 0.4,
          prompt: "Cho Queue rỗng. Thực hiện: enqueue(3), dequeue(), enqueue(2), enqueue(1), dequeue(), enqueue(7), enqueue(4). Ghi các phần tử còn lại từ ĐẦU RA (front) đến ĐẦU VÀO (rear):",
          placeholder: "Nhập các số còn lại từ front đến rear",
          grader: { kind: "sequence", mode: "num", expected: [1, 7, 4], partialCredit: true },
          modelAnswer: "[3] → [] → [2] → [2,1] → dequeue 2 còn [1] → [1,7] → [1, 7, 4]."
        }
      ]
    },
    {
      id: "de-s7-5", slot: 7, pts: 0.8,
      level: "Áp dụng",
      topic: "Trung tố → Hậu tố Ba Lan & Max-Heap chữ cái (Đề CK 2021–2022 · Câu 2 & 5)",
      type: "trace",
      title: "Chuyển biểu thức Trung tố sang Hậu tố Ba Lan & Max-Heap chữ cái (Đề CK 2021–2022)",
      stemHtml: `<p>Hai bài chạy tay kinh điển trong Đề thi Cuối kỳ I năm 2021–2022 (14 câu):</p>`,
      tasks: [
        {
          label: "7a", pts: 0.4,
          prompt: "Dùng ngăn xếp (Stack) chuyển biểu thức trung tố E = (5 - 3) + 2 * (20 + 3) - 7 sang dạng Hậu tố Ba Lan (Postfix). Ghi các toán hạng & toán tử cách nhau bởi dấu cách:",
          placeholder: "Nhập biểu thức hậu tố, mỗi số và phép toán cách nhau bởi dấu cách",
          grader: { kind: "sequence", mode: "word", expected: ["5", "3", "-", "2", "20", "3", "+", "*", "+", "7", "-"] },
          modelAnswer: "(5 - 3) → 5 3 - ; 2 * (20 + 3) → 2 20 3 + * ; cộng hai vế → 5 3 - 2 20 3 + * + ; trừ 7 → 5 3 - 2 20 3 + * + 7 - (giá trị = 41)."
        },
        {
          label: "7b", pts: 0.4,
          prompt: "Thêm lần lượt các khóa chữ cái C, A, E, H, D, I, B vào Max-Heap rỗng, sau đó gọi ĐÚNG 1 lệnh delMax(). Ghi mảng 6 chữ cái còn lại của Max-Heap:",
          placeholder: "Nhập 6 chữ cái của mảng Max-Heap sau delMax(), cách nhau bởi dấu phẩy",
          grader: { kind: "sequence", mode: "word", expected: ["H", "E", "C", "A", "D", "B"] },
          modelAnswer: "Sau khi chèn C,A,E,H,D,I,B được [I, E, H, A, D, C, B]. Gọi delMax(): đưa B lên gốc → [B, E, H, A, D, C] → sink(1): đổi B với H → [H, E, B, A, D, C] → sink(3): đổi B với C ⇒ [H, E, C, A, D, B]."
        }
      ]
    },
    {
      id: "de-s7-6", slot: 7, pts: 0.8,
      level: "Áp dụng",
      topic: "Max-Heap insert(95) vết swim() & delMax() (Đề CK1 2024–2025 · Câu 3b)",
      type: "trace",
      title: "Chạy tay vết so sánh swim() trên Max-Heap & thao tác delMax()",
      stemHtml: `<p>Thực hiện chạy tay hai bài toán Priority Queue (Max-Heap 1-indexed):</p>`,
      tasks: [
        {
          label: "7a", pts: 0.4,
          prompt: "Cho Max-Heap 10 phần tử [92, 80, 85, 65, 70, 50, 60, 30, 40, 25]. Khi thực hiện insert(95), liệt kê theo ĐÚNG THỨ TỰ các khóa được so sánh với 95 trong quá trình swim(11):",
          placeholder: "Nhập các khóa được so sánh theo thứ tự, cách nhau bởi dấu phẩy",
          grader: { kind: "sequence", mode: "num", expected: [70, 80, 92], partialCredit: true },
          modelAnswer: "95 đặt ở k=11 → so sánh cha k=5 (70) đổi chỗ → so sánh cha k=2 (80) đổi chỗ → so sánh gốc k=1 (92) đổi chỗ ⇒ Thứ tự so sánh: 70, 80, 92."
        },
        {
          label: "7b", pts: 0.4,
          prompt: "Cho Max-Heap [9, 8, 7, 2, 4, 3] (Đề CK1 2024–2025 Câu 3b). Ghi mảng 5 phần tử sau 1 lần gọi delMax():",
          placeholder: "Nhập 5 số của mảng Max-Heap sau khi xóa gốc",
          grader: { kind: "heap", heapType: "max", expected: [8, 4, 7, 2, 3] },
          modelAnswer: "Đưa 3 lên gốc bỏ 9 ⇒ [3, 8, 7, 2, 4] → sink đổi 3 với 8 ⇒ [8, 3, 7, 2, 4] → đổi 3 với 4 ⇒ [8, 4, 7, 2, 3]."
        }
      ]
    },

    // ========================================================================
    // SLOT 8 (6 CÂU · 0.8đ): CHẠY TAY BST & CÂY CÂN BẰNG AVL (CK 2024–2026 & 2021–2023)
    // ========================================================================
    {
      id: "de-s8-1", slot: 8, pts: 0.8,
      level: "Áp dụng",
      topic: "BST thường vs Cây cân bằng AVL trên cùng dãy 9 khóa (Đề CK1 2024–2025 · Câu 4)",
      type: "trace",
      title: "So sánh trực tiếp cây BST thường và cây cân bằng AVL (Đề CK1 2024–2025)",
      stemHtml: `
        <p>Chèn lần lượt 9 khóa sau vào một cây ban đầu rỗng (đúng dữ liệu Câu 4 Đề CK1 2024–2025):</p>
        <pre class="x-py-box">80, 20, 40, 30, 10, 100, 70, 90, 50</pre>
      `,
      tasks: [
        {
          label: "8a", pts: 0.4,
          prompt: "Với cây BST thông thường (KHÔNG cân bằng), ghi kết quả duyệt Preorder (Gốc → Trái → Phải, 9 số):",
          placeholder: "Nhập 9 khóa theo thứ tự Preorder của BST thường",
          grader: { kind: "bst", insertKeys: [80, 20, 40, 30, 10, 100, 70, 90, 50], order: "preorder" },
          modelAnswer: "Gốc 80; trái 20(10, 40(30, 70(50,-))); phải 100(90,-) ⇒ Preorder: 80, 20, 10, 40, 30, 70, 50, 100, 90."
        },
        {
          label: "8b", pts: 0.4,
          prompt: "Làm lại với Cây tìm kiếm cân bằng AVL (tự xoay cân bằng ngay khi |BF| = 2). Ghi kết quả duyệt Preorder (9 số) của cây AVL cuối cùng:",
          placeholder: "Nhập 9 khóa theo thứ tự Preorder của cây AVL cuối cùng",
          grader: { kind: "avl", insertKeys: [80, 20, 40, 30, 10, 100, 70, 90, 50], order: "preorder" },
          modelAnswer:
`• 80, 20, 40 → lệch LR tại 80 → quay kép LR ⇒ gốc 40(20, 80).
• Chèn 30, 10, 100, 70, 90, 50: mọi nút giữ |BF| ≤ 1!
• Cây cuối: 40 (trái: 20(10, 30); phải: 80(70(50,-), 100(90,-))).
⇒ Preorder AVL: 40, 20, 10, 30, 80, 70, 50, 100, 90.`
        }
      ]
    },
    {
      id: "de-s8-2", slot: 8, pts: 0.8,
      level: "Áp dụng",
      topic: "BST 10 khóa & Xóa nút 2 con Hibbard (Đề CK1 2025–2026 · Câu 4a)",
      type: "trace",
      title: "Chèn 10 khóa vào BST & Xóa nút 2 con (Đề CK1 2025–2026)",
      stemHtml: `
        <p>Chèn lần lượt 10 khóa sau vào một <strong>BST rỗng</strong>:</p>
        <pre class="x-py-box">80, 20, 40, 30, 10, 100, 70, 90, 60, 50</pre>
      `,
      tasks: [
        {
          label: "8a", pts: 0.4,
          prompt: "Ghi kết quả duyệt Preorder (Gốc → Trái → Phải, 10 số) của cây BST thu được:",
          placeholder: "Nhập 10 khóa theo thứ tự Preorder",
          grader: { kind: "bst", insertKeys: [80, 20, 40, 30, 10, 100, 70, 90, 60, 50], order: "preorder" },
          modelAnswer: "Preorder: 80, 20, 10, 40, 30, 70, 60, 50, 100, 90."
        },
        {
          label: "8b", pts: 0.4,
          prompt: "Từ cây trên, XÓA khóa 20 (theo Hibbard: chấp nhận thay bằng nút nhỏ nhất nhánh phải HOẶC lớn nhất nhánh trái). Ghi thứ tự duyệt Theo mức (Level-order, 9 số):",
          placeholder: "Nhập 9 khóa theo thứ tự Level-order sau khi xóa 20",
          grader: { kind: "bst", insertKeys: [80, 20, 40, 30, 10, 100, 70, 90, 60, 50], deleteKeys: [20], order: "level", allowPredecessor: true },
          modelAnswer: "Thay bằng kế vị 30: Level-order = [80, 30, 100, 10, 40, 90, 70, 60, 50] (hoặc tiền vị 10: [80, 10, 100, 40, 90, 30, 70, 60, 50])."
        }
      ]
    },
    {
      id: "de-s8-3", slot: 8, pts: 0.8,
      level: "Áp dụng",
      topic: "BST 9 khóa & Xóa nút 65 (Đề CK2 2025–2026 · Câu 2)",
      type: "trace",
      title: "Dựng BST & Xóa nút 2 con 65 (Đề CK2 2025–2026)",
      stemHtml: `
        <p>Cho dãy 9 khóa (tiền tố chuẩn Câu 2 Đề CK2 2025–2026): <code>34, 15, 65, 62, 69, 42, 40, 80, 50</code>.</p>
      `,
      tasks: [
        {
          label: "8a", pts: 0.4,
          prompt: "Ghi kết quả duyệt Preorder (9 số) của cây BST thu được:",
          placeholder: "Nhập 9 khóa theo thứ tự Preorder",
          grader: { kind: "bst", insertKeys: [34, 15, 65, 62, 69, 42, 40, 80, 50], order: "preorder" },
          modelAnswer: "Preorder: 34, 15, 65, 62, 42, 40, 50, 69, 80."
        },
        {
          label: "8b", pts: 0.4,
          prompt: "Xóa khóa 65 khỏi cây vừa tạo (chấp nhận cả kế vị nhỏ nhất bên phải là 69 lẫn tiền vị lớn nhất bên trái là 62). Ghi Preorder (8 số):",
          placeholder: "Nhập 8 khóa theo thứ tự Preorder sau khi xóa 65",
          grader: { kind: "bst", insertKeys: [34, 15, 65, 62, 69, 42, 40, 80, 50], deleteKeys: [65], order: "preorder", allowPredecessor: true },
          modelAnswer: "Thay bằng kế vị 69: [34, 15, 69, 62, 42, 40, 50, 80] (hoặc tiền vị 62: [34, 15, 62, 42, 40, 50, 69, 80])."
        }
      ]
    },
    {
      id: "de-s8-4", slot: 8, pts: 0.8,
      level: "Áp dụng",
      topic: "BST 12 khóa (Đề CK 2022–2023 · Câu 3) & Cây cân bằng AVL quay kép LR",
      type: "trace",
      title: "Dựng BST 12 khóa (Đề CK 2022–2023) & Quay kép LR trên Cây AVL",
      stemHtml: `<p>Chạy tay dựng cây BST theo đề CK 2022–2023 và cân bằng cây AVL:</p>`,
      tasks: [
        {
          label: "8a", pts: 0.4,
          prompt: "Chèn lần lượt 12 khóa [10, 3, 8, 1, 18, 9, 5, 12, 2, 6, 7, 15] vào BST rỗng (Đề CK 2022–2023 Câu 3). Ghi thứ tự duyệt Preorder (12 số):",
          placeholder: "Nhập đủ 12 số theo thứ tự Preorder",
          grader: { kind: "bst", insertKeys: [10, 3, 8, 1, 18, 9, 5, 12, 2, 6, 7, 15], order: "preorder" },
          modelAnswer: "Gốc 10; trái 3(1(-,2), 8(5(-,6(-,7)), 9)); phải 18(12(-,15), -) ⇒ Preorder: 10, 3, 1, 2, 8, 5, 6, 7, 9, 18, 12, 15."
        },
        {
          label: "8b", pts: 0.4,
          prompt: "Chèn lần lượt [50, 20, 70, 10, 30, 25] vào Cây AVL rỗng. Ghi thứ tự duyệt Preorder (6 số) sau cân bằng:",
          placeholder: "Nhập 6 số theo thứ tự Preorder của cây AVL",
          grader: { kind: "avl", insertKeys: [50, 20, 70, 10, 30, 25], order: "preorder" },
          modelAnswer: "Chèn 25 làm lệch LR tại gốc 50 → quay trái tại 20 rồi quay phải tại 50 ⇒ gốc 30(20(10,25), 50(-,70)). Preorder: 30, 20, 10, 25, 50, 70."
        }
      ]
    },
    {
      id: "de-s8-5", slot: 8, pts: 0.8,
      level: "Áp dụng",
      topic: "BST chữ cái C B A F G H D E, Xóa C & Cân bằng AVL (Đề CK 2021–2022 · Câu 8)",
      type: "trace",
      title: "BST chữ cái, Xóa gốc C & Dựng Cây AVL (Đề CK 2021–2022)",
      stemHtml: `
        <p>Chèn lần lượt chuỗi 8 khóa chữ cái (theo thứ tự bảng chữ cái) vào cây rỗng (Câu 8 Đề CK 2021–2022):</p>
        <pre class="x-py-box">C, B, A, F, G, H, D, E</pre>
      `,
      tasks: [
        {
          label: "8a", pts: 0.4,
          prompt: "Sau khi dựng cây BST thường rồi XÓA khóa gốc C (theo Hibbard: kế vị D hoặc tiền vị B), ghi kết quả duyệt Preorder (7 chữ cái):",
          placeholder: "Nhập 7 chữ cái theo thứ tự Preorder sau khi xóa C",
          grader: { kind: "bst", insertKeys: ["C", "B", "A", "F", "G", "H", "D", "E"], deleteKeys: ["C"], order: "preorder", allowPredecessor: true },
          modelAnswer: "Cây gốc C(B(A,-), F(D(-,E), G(-,H))). Xóa C dùng kế vị D ⇒ [D, B, A, F, E, G, H] (hoặc tiền vị B ⇒ [B, A, F, D, E, G, H])."
        },
        {
          label: "8b", pts: 0.4,
          prompt: "Chèn lại 8 khóa C, B, A, F, G, H, D, E vào Cây cân bằng AVL rỗng. Ghi kết quả duyệt Preorder (8 chữ cái) của cây AVL cuối cùng:",
          placeholder: "Nhập 8 chữ cái theo thứ tự Preorder của cây AVL",
          grader: { kind: "avl", insertKeys: ["C", "B", "A", "F", "G", "H", "D", "E"], order: "preorder" },
          modelAnswer:
`• C, B, A → quay phải tại C ⇒ B(A, C).
• F, G → quay trái tại C ⇒ B(A, F(C, G)).
• Chèn H → lệch RR tại gốc B → quay trái tại B ⇒ F(B(A, C), G(-, H)).
• Chèn D, E (vào phải C) → lệch RR tại C → quay trái tại C ⇒ gốc F(B(A, D(C, E)), G(-, H)).
⇒ Preorder AVL: F, B, A, D, C, E, G, H.`
        }
      ]
    },
    {
      id: "de-s8-6", slot: 8, pts: 0.8,
      level: "Áp dụng",
      topic: "Cây AVL quay liên hoàn RR + RL & LL + LR",
      type: "trace",
      title: "Thực hành quay cân bằng liên hoàn trên Cây AVL (2 bộ khóa kinh điển)",
      stemHtml: `<p>Chạy tay tự cân bằng cây AVL (quay ngay tại nút tổ tiên thấp nhất bị mất cân bằng |BF| = 2):</p>`,
      tasks: [
        {
          label: "8a", pts: 0.4,
          prompt: "Chèn lần lượt [10, 20, 30, 40, 50, 25] vào Cây AVL rỗng. Ghi Preorder (6 số):",
          placeholder: "Nhập 6 số theo thứ tự Preorder",
          grader: { kind: "avl", insertKeys: [10, 20, 30, 40, 50, 25], order: "preorder" },
          modelAnswer: "RR tại 10 → 20(10,30); RR tại 30 → 20(10,40(30,50)); chèn 25 gây RL tại 20 → 30(20(10,25), 40(-,50)). Preorder: 30, 20, 10, 25, 40, 50."
        },
        {
          label: "8b", pts: 0.4,
          prompt: "Chèn lần lượt [40, 20, 10, 25, 30, 22, 50] vào Cây AVL rỗng. Ghi Preorder (7 số):",
          placeholder: "Nhập 7 số theo thứ tự Preorder",
          grader: { kind: "avl", insertKeys: [40, 20, 10, 25, 30, 22, 50], order: "preorder" },
          modelAnswer: "Preorder cuối cùng sau các phép quay LL, LR, RL, RR: 25, 20, 10, 22, 40, 30, 50."
        }
      ]
    },

    // ========================================================================
    // SLOT 9 (6 CÂU · 0.6đ): CHẠY TAY BẢNG BĂM — SEPARATE CHAINING & LINEAR PROBING (CK 2020–2026)
    // ========================================================================
    {
      id: "de-s9-1", slot: 9, pts: 0.6,
      level: "Áp dụng",
      topic: "Bảng băm M = 11: Separate Chaining & Linear Probing (Đề CK1 2024–2025 · Câu 5)",
      type: "trace",
      title: "Chèn 11 khóa vào bảng băm M = 11 theo cả 2 cơ chế (Đề CK1 2024–2025)",
      stemHtml: `
        <p>Cho bảng băm kích thước <strong>M = 11</strong> (ô <code>0..10</code>), hàm băm <code>h(x) = x mod 11</code> và chuỗi 11 khóa chèn lần lượt:</p>
        <pre class="x-py-box">34, 45, 14, 11, 0, 28, 22, 78, 20, 5, 33</pre>
      `,
      tasks: [
        {
          label: "9a", pts: 0.3,
          prompt: "Với Separate Chaining, liệt kê các khóa nằm trong ô (bucket) #0:",
          placeholder: "Nhập các khóa nằm trong bucket #0, cách nhau bởi dấu phẩy",
          grader: { kind: "hash-chaining", M: 11, keys: [34, 45, 14, 11, 0, 28, 22, 78, 20, 5, 33], bucketIndex: 0 },
          modelAnswer: "Các khóa chia hết cho 11: 11, 0, 22, 33 ⇒ Bucket #0 = [11, 0, 22, 33]."
        },
        {
          label: "9b", pts: 0.3,
          prompt: "Với Linear Probing, ghi giá trị tại đủ 11 ô theo thứ tự chỉ số 0 → 10:",
          placeholder: "Nhập đủ 11 số ứng với các ô 0..10, cách nhau bởi dấu phẩy",
          grader: { kind: "hash-linear", M: 11, keys: [34, 45, 14, 11, 0, 28, 22, 78, 20, 5, 33] },
          modelAnswer: "Ô 0..10: [11, 34, 45, 14, 0, 22, 28, 78, 5, 20, 33]."
        }
      ]
    },
    {
      id: "de-s9-2", slot: 9, pts: 0.6,
      level: "Áp dụng",
      topic: "Separate Chaining M = 7 (Đề CK2 2025–2026 · Câu 3)",
      type: "trace",
      title: "Lưu danh sách sinh viên vào Bảng băm Separate Chaining M = 7 (Đề CK2 2025–2026)",
      stemHtml: `
        <p>Cho danh sách 8 sinh viên <code>(id, name)</code>: <code>(7,A), (3,B), (11,C), (4,D), (8,G), (16,E), (21,B), (5,G)</code> với <strong>Separate Chaining</strong> và <code>h(id) = id mod 7</code>.</p>
      `,
      tasks: [
        {
          label: "9a", pts: 0.3,
          prompt: "Liệt kê các mã id nằm trong bucket #0:",
          placeholder: "Nhập các mã id trong bucket #0",
          grader: { kind: "hash-chaining", M: 7, keys: [7, 3, 11, 4, 8, 16, 21, 5], bucketIndex: 0 },
          modelAnswer: "7 mod 7 = 0, 21 mod 7 = 0 ⇒ Bucket #0 chứa [7, 21]."
        },
        {
          label: "9b", pts: 0.3,
          prompt: "Liệt kê các mã id nằm trong bucket #4:",
          placeholder: "Nhập các mã id trong bucket #4",
          grader: { kind: "hash-chaining", M: 7, keys: [7, 3, 11, 4, 8, 16, 21, 5], bucketIndex: 4 },
          modelAnswer: "11 mod 7 = 4, 4 mod 7 = 4 ⇒ Bucket #4 chứa [11, 4]."
        }
      ]
    },
    {
      id: "de-s9-3", slot: 9, pts: 0.6,
      level: "Áp dụng",
      topic: "Linear Probing M = 7 & Separate Chaining",
      type: "trace",
      title: "Chạy tay Linear Probing M = 7 & Bucket xung đột Separate Chaining",
      stemHtml: `<p>Cho bảng băm <strong>M = 7</strong> (ô <code>0..6</code>), <code>h(k) = k mod 7</code> và chuỗi 6 khóa chèn lần lượt: <code>7, 3, 11, 4, 8, 16</code>.</p>`,
      tasks: [
        {
          label: "9a", pts: 0.3,
          prompt: "Với Linear Probing, ghi trạng thái đủ 7 ô từ 0 → 6 (dùng dấu _ cho ô trống):",
          placeholder: "Nhập 7 mục ứng với ô 0..6 (dùng _ cho ô trống)",
          grader: { kind: "hash-linear", M: 7, keys: [7, 3, 11, 4, 8, 16] },
          modelAnswer: "7→0, 3→3, 11→4, 4→4(đầy)→5, 8→1, 16→2, ô 6 trống ⇒ [7, 8, 16, 3, 11, 4, _]."
        },
        {
          label: "9b", pts: 0.3,
          prompt: "Nếu dùng bảng M = 11 với chuỗi CK1 24-25 [34, 45, 14, 11, 0, 28, 22, 78, 20, 5, 33] theo Separate Chaining, liệt kê các khóa trong bucket #1:",
          placeholder: "Nhập các khóa nằm trong bucket #1",
          grader: { kind: "hash-chaining", M: 11, keys: [34, 45, 14, 11, 0, 28, 22, 78, 20, 5, 33], bucketIndex: 1 },
          modelAnswer: "34 mod 11 = 1, 45 mod 11 = 1, 78 mod 11 = 1 ⇒ Bucket #1 = [34, 45, 78]."
        }
      ]
    },
    {
      id: "de-s9-4", slot: 9, pts: 0.6,
      level: "Áp dụng",
      topic: "Hàm băm h(i) = (2i + 5) mod 11 (Đề CK2 2021–2022 CLC · Câu 4)",
      type: "trace",
      title: "Chạy tay Separate Chaining với hàm băm tuyến tính h(k) = (2k + 5) mod 11",
      stemHtml: `
        <p>Cho bảng băm <strong>M = 11</strong>, hàm băm <code>h(k) = (2k + 5) mod 11</code> và dãy 8 khóa chèn lần lượt (Câu 4 Đề CK2 2021–2022 CLC):</p>
        <pre class="x-py-box">23, 22, 25, 11, 94, 34, 0, 6, 33</pre>
      `,
      tasks: [
        {
          label: "9a", pts: 0.3,
          prompt: "Liệt kê các khóa rơi vào bucket #5 (theo h(k) = (2k + 5) mod 11):",
          placeholder: "Nhập các khóa rơi vào bucket #5",
          grader: { kind: "hash-chaining", M: 11, keys: [23, 22, 25, 11, 94, 34, 0, 6, 33], bucketIndex: 5, hashFn: (k) => (2 * k + 5) % 11 },
          modelAnswer: "h(22)=49%11=5; h(11)=27%11=5; h(0)=5; h(33)=71%11=5 ⇒ Bucket #5 = [22, 11, 0, 33]."
        },
        {
          label: "9b", pts: 0.3,
          prompt: "Liệt kê các khóa rơi vào bucket #7 (theo h(k) = (2k + 5) mod 11):",
          placeholder: "Nhập các khóa rơi vào bucket #7",
          grader: { kind: "hash-chaining", M: 11, keys: [23, 22, 25, 11, 94, 34, 0, 6, 33], bucketIndex: 7, hashFn: (k) => (2 * k + 5) % 11 },
          modelAnswer: "h(23)=51%11=7; h(34)=73%11=7 ⇒ Bucket #7 = [23, 34]."
        }
      ]
    },
    {
      id: "de-s9-5", slot: 9, pts: 0.6,
      level: "Áp dụng",
      topic: "Bảng băm 11 khóa (Đề CK 2021–2022 · Câu 7)",
      type: "trace",
      title: "Chạy tay Separate Chaining & Linear Probing (Đề CK 2021–2022 · M = 11)",
      stemHtml: `
        <p>Cho bảng băm <strong>M = 11</strong>, <code>h(x) = x mod 11</code> và chuỗi 11 khóa (Câu 7 Đề CK 2021–2022):</p>
        <pre class="x-py-box">12, 56, 4, 77, 122, 83, 44, 23, 20, 38, 55</pre>
      `,
      tasks: [
        {
          label: "9a", pts: 0.3,
          prompt: "Với Separate Chaining (phương pháp phù hợp hơn khi N = M = 11!), liệt kê các khóa nằm trong bucket #1:",
          placeholder: "Nhập các khóa nằm trong bucket #1",
          grader: { kind: "hash-chaining", M: 11, keys: [12, 56, 4, 77, 122, 83, 44, 23, 20, 38, 55], bucketIndex: 1 },
          modelAnswer: "12, 56, 122, 23 đều chia 11 dư 1 ⇒ Bucket #1 = [12, 56, 122, 23]."
        },
        {
          label: "9b", pts: 0.3,
          prompt: "Nếu thử cài bằng Linear Probing, ghi đủ 11 ô theo thứ tự chỉ số 0 → 10:",
          placeholder: "Nhập đủ 11 số ứng với các ô 0..10",
          grader: { kind: "hash-linear", M: 11, keys: [12, 56, 4, 77, 122, 83, 44, 23, 20, 38, 55] },
          modelAnswer: "Ô 0..10: [77, 12, 56, 122, 4, 44, 83, 23, 38, 20, 55]."
        }
      ]
    },
    {
      id: "de-s9-6", slot: 9, pts: 0.6,
      level: "Áp dụng",
      topic: "Bảng băm M = 11 (Đề CK 2020–2021 · Câu 6 & CK 2019–2020 · Câu 3)",
      type: "trace",
      title: "Chạy tay Separate Chaining & Linear Probing cho 8 khóa (Đề CK 2020–2021)",
      stemHtml: `
        <p>Cho dãy 8 khóa <code>A = [17, 28, 45, 56, 34, 92, 76, 15]</code> với <code>h(x) = x mod 11</code> và kích thước bảng <strong>M = 11</strong>:</p>
      `,
      tasks: [
        {
          label: "9a", pts: 0.3,
          prompt: "Với Separate Chaining, liệt kê các khóa nằm trong bucket #1:",
          placeholder: "Nhập các khóa nằm trong bucket #1",
          grader: { kind: "hash-chaining", M: 11, keys: [17, 28, 45, 56, 34, 92, 76, 15], bucketIndex: 1 },
          modelAnswer: "45, 56, 34 đều chia 11 dư 1 ⇒ Bucket #1 = [45, 56, 34]."
        },
        {
          label: "9b", pts: 0.3,
          prompt: "Với Linear Probing, ghi trạng thái đủ 11 ô từ 0 → 10 (dùng _ cho ô trống):",
          placeholder: "Nhập đủ 11 mục ứng với ô 0..10 (dùng _ cho ô trống)",
          grader: { kind: "hash-linear", M: 11, keys: [17, 28, 45, 56, 34, 92, 76, 15] },
          modelAnswer: "17→6, 28→6→7, 45→1, 56→1→2, 34→1→3, 92→4, 76→10, 15→4→5 ⇒ [_, 45, 56, 34, 92, 15, 17, 28, _, _, 76]."
        }
      ]
    },

    // ========================================================================
    // SLOT 10 (6 CÂU · 0.8đ): CHẠY TAY ĐỒ THỊ TRỰC QUAN KÈM SVG (CK 2020–2026!)
    // ========================================================================
    {
      id: "de-s10-1", slot: 10, pts: 0.8,
      level: "Áp dụng",
      topic: "BFS trên quần đảo 6 đỉnh (Đề CK1 2024–2025 C7) & Topo Sort DAG",
      type: "trace",
      title: "Chạy tay BFS trên quần đảo 6 đảo (Đề CK1 2024–2025) & Sắp xếp Tô pô",
      stemHtml: `
        <p><strong>Phần 10a (Đề CK1 2024–2025 · Câu 7):</strong> Quần đảo gồm 6 đảo <code>0..5</code>, đảo trung tâm là <code>0</code>, các chặng bay hai chiều an toàn là: <code>(0,3), (0,5), (1,2), (1,4), (1,5), (2,3), (2,4), (3,4), (3,5), (4,5)</code>.</p>
        <p><strong>Phần 10b (DAG 6 đỉnh 0..5):</strong> Cạnh có hướng <code>0→1, 0→2, 1→3, 2→3, 2→4, 3→5, 4→5</code>.</p>
      `,
      tasks: [
        {
          label: "10a", pts: 0.4,
          prompt: "Chạy BFS từ đảo trung tâm 0 để tìm số chặng bay ÍT NHẤT tới từng đảo 0..5 (nhập dạng 0:x, 1:x, ..., 5:x):",
          placeholder: "Nhập dạng 0:..., 1:..., 2:..., 3:..., 4:..., 5:...",
          grader: { kind: "dijkstra", vertices: ["0", "1", "2", "3", "4", "5"], expectedDist: { "0": 0, "1": 2, "2": 2, "3": 1, "4": 2, "5": 1 } },
          modelAnswer: "Tầng 0: {0}. Tầng 1 (kề 0): {3, 5}. Tầng 2 (kề 3 và 5): {2, 4, 1} ⇒ 0:0, 1:2, 2:2, 3:1, 4:2, 5:1."
        },
        {
          label: "10b", pts: 0.4,
          prompt: "Ghi MỘT thứ tự Sắp xếp Tô pô hợp lệ bất kỳ của DAG 6 đỉnh 0..5 ở trên:",
          placeholder: "Nhập đủ 6 đỉnh từ 0 đến 5 theo thứ tự tô pô hợp lệ",
          grader: { kind: "topo", vertices: ["0", "1", "2", "3", "4", "5"], edges: [["0","1"],["0","2"],["1","3"],["2","3"],["2","4"],["3","5"],["4","5"]] },
          modelAnswer: "Hệ thống tự kiểm chứng toán học MỌI thứ tự hợp lệ (vd: 0, 1, 2, 3, 4, 5 hoặc 0, 2, 4, 1, 3, 5)."
        }
      ]
    },
    {
      id: "de-s10-2", slot: 10, pts: 0.8,
      level: "Áp dụng",
      topic: "Bellman–Ford cạnh âm & Acyclic SP trên DAG có trọng số âm",
      type: "trace",
      title: "Chạy tay Bellman–Ford (cạnh âm có chu trình dương) & Acyclic SP trên DAG",
      stemHtml: `
        <p><strong>10a — Đồ thị có hướng có cạnh âm (5 đỉnh S, A, B, C, D, không chu trình âm):</strong><br/><code>S→A:6, S→B:7, A→B:8, A→C:5, A→D:-4, B→C:-3, B→D:9, C→A:-2, D→C:7</code>.</p>
        <p><strong>10b — DAG có cạnh âm (5 đỉnh 0..4):</strong><br/><code>0→1:3, 0→2:6, 1→2:-1, 1→3:4, 2→3:-2, 2→4:2, 3→4:2</code>.</p>
      `,
      tasks: [
        {
          label: "10a", pts: 0.4,
          prompt: "Chạy Bellman–Ford từ nguồn S. Ghi bảng khoảng cách ngắn nhất cuối cùng distTo[] cho 5 đỉnh S, A, B, C, D:",
          placeholder: "Nhập dạng S:..., A:..., B:..., C:..., D:...",
          grader: { kind: "dijkstra", vertices: ["S", "A", "B", "C", "D"], expectedDist: { S: 0, A: 2, B: 7, C: 4, D: -2 } },
          modelAnswer: "Đường tối ưu: S→B(7)→C(4)→A(2)→D(-2) ⇒ S:0, A:2, B:7, C:4, D:-2."
        },
        {
          label: "10b", pts: 0.4,
          prompt: "Chạy Acyclic SP (relax theo thứ tự tô pô 0, 1, 2, 3, 4) từ đỉnh 0. Ghi distTo[] cho 5 đỉnh 0..4:",
          placeholder: "Nhập dạng 0:..., 1:..., 2:..., 3:..., 4:...",
          grader: { kind: "dijkstra", vertices: ["0", "1", "2", "3", "4"], expectedDist: { "0": 0, "1": 3, "2": 2, "3": 0, "4": 2 } },
          modelAnswer: "0→1(3), 1→2(2), 2→3(0), 3→4(2) ⇒ 0:0, 1:3, 2:2, 3:0, 4:2."
        }
      ]
    },
    {
      id: "de-s10-3", slot: 10, pts: 0.8,
      level: "Áp dụng",
      topic: "Dijkstra có sơ đồ đồ thị 6 đỉnh A..F (Đề CK2 2025–2026 · Câu 4)",
      type: "trace",
      title: "Chạy tay Thuật toán Dijkstra từ đỉnh A (Đề CK2 2025–2026)",
      stemHtml: SVG_GRAPH_DIJK_2526 + `<p>Áp dụng thuật toán <strong>Dijkstra</strong> trên đồ thị vô hướng 6 đỉnh <code>A..F</code> ở hình trên, xuất phát từ đỉnh nguồn <strong>A</strong>.</p>`,
      tasks: [
        {
          label: "10a", pts: 0.4,
          prompt: "Ghi khoảng cách ngắn nhất distTo[] từ A tới cả 6 đỉnh (dạng A:x, B:x, ..., F:x):",
          placeholder: "Nhập dạng A:..., B:..., C:..., D:..., E:..., F:...",
          grader: { kind: "dijkstra", vertices: ["A", "B", "C", "D", "E", "F"], expectedDist: { A: 0, B: 3, C: 2, D: 8, E: 10, F: 13 } },
          modelAnswer: "A(0) → C(2) → B(3 qua A-C-B) → D(8 qua B-D) → E(10 qua D-E) → F(13 qua E-F)."
        },
        {
          label: "10b", pts: 0.4,
          prompt: "Ghi đường đi ngắn nhất từ A tới F (liệt kê các đỉnh theo thứ tự):",
          placeholder: "Nhập dãy đỉnh từ A đến F",
          grader: { kind: "sequence", mode: "word", expected: ["A", "C", "B", "D", "E", "F"] },
          modelAnswer: "A → C → B → D → E → F (tổng chi phí = 2 + 1 + 5 + 2 + 3 = 13)."
        }
      ]
    },
    {
      id: "de-s10-4", slot: 10, pts: 0.8,
      level: "Áp dụng",
      topic: "BFS 15 đỉnh G..O (có SVG!) & Dijkstra 1..6 (Đề CK 2022–2023 · Câu 2 & 4)",
      type: "trace",
      title: "Trạng thái Hàng đợi BFS 15 đỉnh & Dijkstra 6 đỉnh (Đề CK 2022–2023)",
      stemHtml: SVG_TREE_BFS_2223 + `<p><strong>10b — Đồ thị vô hướng 6 đỉnh 1..6 (Câu 2 CK 2022–2023):</strong> <code>1-2:3, 1-3:6, 2-3:2, 2-4:5, 3-4:3, 3-5:2, 4-5:6, 4-6:9, 5-6:5</code>.</p>`,
      tasks: [
        {
          label: "10a", pts: 0.4,
          prompt: "Trên hình cây 15 đỉnh ở trên, chạy BFS từ đỉnh G (ưu tiên đỉnh kề theo THỨ TỰ BẢNG CHỮ CÁI A→Z). Ghi trạng thái các đỉnh đang nằm trong Hàng đợi Q (từ đầu ra tới cuối) NGAY TRƯỚC KHI lấy đỉnh I ra khỏi Q:",
          placeholder: "Nhập các chữ cái trong hàng đợi Q từ đầu đến cuối, cách nhau bởi dấu phẩy",
          grader: { kind: "sequence", mode: "word", expected: ["I", "J", "N", "D", "H"] },
          modelAnswer: "G→[B,F,K] → rút B thêm A,C:[F,K,A,C] → rút F thêm E,I:[K,A,C,E,I] → rút K thêm J,N:[A,C,E,I,J,N] → rút A,C:[E,I,J,N] → rút E thêm D,H ⇒ Trước khi lấy I, Q = [I, J, N, D, H]!"
        },
        {
          label: "10b", pts: 0.4,
          prompt: "Chạy Dijkstra từ đỉnh 1 trên đồ thị 6 đỉnh 1..6 ở trên. Ghi bảng distTo[] (dạng 1:x, 2:x, ..., 6:x):",
          placeholder: "Nhập dạng 1:..., 2:..., 3:..., 4:..., 5:..., 6:...",
          grader: { kind: "dijkstra", vertices: ["1", "2", "3", "4", "5", "6"], expectedDist: { "1": 0, "2": 3, "3": 5, "4": 8, "5": 7, "6": 12 } },
          modelAnswer: "1(0) → 2(3) → 3(3+2=5) → 5(5+2=7) → 4(min(3+5, 5+3)=8) → 6(7+5=12) ⇒ 1:0, 2:3, 3:5, 4:8, 5:7, 6:12."
        }
      ]
    },
    {
      id: "de-s10-5", slot: 10, pts: 0.8,
      level: "Áp dụng",
      topic: "Kruskal MST 8 đỉnh (16 cạnh) & Dijkstra có hướng (Đề CK 2021–2022 · Câu 10 & 11)",
      type: "trace",
      title: "Tìm MST (Kruskal) & Dijkstra có hướng trên đồ thị 8 đỉnh (Đề CK 2021–2022)",
      stemHtml: `
        <p><strong>10a — Đồ thị vô hướng 8 đỉnh 0..7 (16 cạnh, Câu 10 CK 21-22):</strong><br/><code>0-1:0.28, 0-4:0.32, 0-6:0.35, 1-3:0.16, 1-4:0.19, 1-5:0.34, 1-6:0.37, 2-3:0.58, 2-5:0.40, 2-6:0.93, 2-7:0.52, 3-5:0.26, 3-6:0.38, 4-5:0.36, 4-7:0.29, 5-7:0.17</code>.</p>
        <p><strong>10b — Đồ thị có hướng 8 đỉnh 0..7 (Câu 11 CK 21-22):</strong><br/><code>0→2:2.4, 0→5:3.0, 0→7:0.8, 1→0:1.0, 1→4:1.8, 1→7:1.6, 2→5:0.6, 2→6:2.2, 3→2:0.2, 3→6:2.6, 4→3:0.8, 4→6:4.0, 4→7:1.0, 5→6:1.8, 7→3:1.2, 7→2:1.4</code>.</p>
      `,
      tasks: [
        {
          label: "10a", pts: 0.4,
          prompt: "Liệt kê đúng 7 cạnh của Cây bao trùm nhỏ nhất (MST) cho đồ thị 10a (dạng u-v, cách nhau bởi dấu phẩy):",
          placeholder: "Nhập 7 cạnh MST dạng u-v, cách nhau bởi dấu phẩy",
          grader: {
            kind: "mst",
            vertices: ["0", "1", "2", "3", "4", "5", "6", "7"],
            edges: [
              ["0","1",0.28],["0","4",0.32],["0","6",0.35],["1","3",0.16],["1","4",0.19],["1","5",0.34],["1","6",0.37],
              ["2","3",0.58],["2","5",0.40],["2","6",0.93],["2","7",0.52],["3","5",0.26],["3","6",0.38],["4","5",0.36],
              ["4","7",0.29],["5","7",0.17]
            ],
            expectedWeight: 1.81
          },
          modelAnswer: "Kruskal chọn 7 cạnh: 1-3 (0.16), 5-7 (0.17), 1-4 (0.19), 3-5 (0.26), 0-1 (0.28), 0-6 (0.35), 2-5 (0.40). Tổng = 1.81."
        },
        {
          label: "10b", pts: 0.4,
          prompt: "Chạy Dijkstra từ đỉnh 1 trên đồ thị có hướng 10b. Ghi bảng distTo[] cho 8 đỉnh 0..7:",
          placeholder: "Nhập dạng 0:..., 1:..., ..., 7:...",
          grader: { kind: "dijkstra", vertices: ["0", "1", "2", "3", "4", "5", "6", "7"], expectedDist: { "0": 1, "1": 0, "2": 2.8, "3": 2.6, "4": 1.8, "5": 3.4, "6": 5, "7": 1.6 } },
          modelAnswer: "1:0, 0:1.0, 7:1.6 (1→7), 4:1.8 (1→4), 3:2.6 (1→4→3), 2:2.8 (1→4→3→2), 5:3.4 (2→5), 6:5.0 (2→6)."
        }
      ]
    },
    {
      id: "de-s10-6", slot: 10, pts: 0.8,
      level: "Áp dụng",
      topic: "Prim MST có sơ đồ 6 đỉnh 0..5 (Đề CK 2020–2021 · Câu 5) & Topo môn học",
      type: "trace",
      title: "Tìm Cây bao trùm nhỏ nhất (Đề CK 2020–2021) & Sắp xếp Tô pô",
      stemHtml: SVG_GRAPH_PRIM_2021 + `<p><strong>10b — DAG môn học 6 đỉnh A..F:</strong> <code>A→B, A→C, B→D, C→D, C→E, D→F, E→F</code>.</p>`,
      tasks: [
        {
          label: "10a", pts: 0.4,
          prompt: "Liệt kê đúng 5 cạnh của Cây bao trùm nhỏ nhất (MST) của đồ thị 6 đỉnh 0..5 trong hình vẽ trên (dạng u-v):",
          placeholder: "Nhập 5 cạnh MST dạng u-v, cách nhau bởi dấu phẩy",
          grader: {
            kind: "mst",
            vertices: ["0", "1", "2", "3", "4", "5"],
            edges: [["0","1",7],["0","3",3],["0","4",4],["1","2",2],["1","3",8],["2","3",8],["2","4",6],["2","5",5],["3","4",1],["4","5",9]],
            expectedWeight: 17
          },
          modelAnswer: "Prim từ 0 (hoặc Kruskal): 0-3 (3), 3-4 (1), 2-4 (6), 1-2 (2), 2-5 (5). Tổng trọng số MST = 17!"
        },
        {
          label: "10b", pts: 0.4,
          prompt: "Ghi MỘT thứ tự Sắp xếp Tô pô hợp lệ cho 6 môn A..F ở phần 10b:",
          placeholder: "Nhập đủ 6 chữ cái A..F theo thứ tự tô pô hợp lệ",
          grader: { kind: "topo", vertices: ["A", "B", "C", "D", "E", "F"], edges: [["A","B"],["A","C"],["B","D"],["C","D"],["C","E"],["D","F"],["E","F"]] },
          modelAnswer: "Mọi thứ tự thỏa A đầu, F cuối, B&C trước D, C trước E đều đúng (vd: A, B, C, D, E, F)."
        }
      ]
    },

    // ========================================================================
    // SLOT 11 (6 CÂU · 1.0đ): BÀI ỨNG DỤNG 1 — ÁP DỤNG CTDL / THUẬT TOÁN TỐI ƯU (3 BƯỚC: 0.25 + 0.25 + 0.50)
    // ========================================================================
    {
      id: "de-s11-1", slot: 11, pts: 1.0,
      level: "Áp dụng (Bài ứng dụng 1)",
      topic: "Điểm thi tốt nghiệp 1 triệu thí sinh hạng k (Đề CK1 2024–2025 · Câu 6)",
      type: "design-compact",
      title: "Bài ứng dụng 1: Tìm điểm của thí sinh đứng hạng k trong 1.000.000 thí sinh (Đề CK1 2024–2025)",
      stemHtml: `
        <p>Điểm thi tốt nghiệp của <code>N = 1.000.000</code> thí sinh lưu trong mảng 1 chiều <code>scores[]</code>. Biết điểm nằm trong đoạn <code>[0.0, 30.0]</code> và làm tròn đến <code>0.1</code> (tức chỉ có đúng <strong>301 mức điểm</strong>). Cần trả lời 01 câu hỏi: <em>thí sinh đứng hạng k (từ cao xuống thấp) có điểm là bao nhiêu?</em></p>
        <p><em>Đúng theo Đáp án chính thức Đề CK1 2024–2025:</em> Cả <strong>Counting Sort (301 ô)</strong> lẫn <strong>Quickselect (có shuffle)</strong> đều đạt tuyến tính <code>Θ(N)</code> (100% điểm); dùng <code>Mergesort/Quicksort</code> tốn <code>Θ(N log N)</code> chỉ đạt bán phần!</p>
      `,
      step1: {
        pts: 0.25,
        prompt: "Ý 11a — Thuật toán nào đạt thời gian TUYẾN TÍNH Θ(N) tối ưu nhất cho bài toán trên?",
        options: [
          "Counting Sort trên mảng đếm 301 mức điểm (0 phép so sánh giữa hai điểm!) HOẶC Quickselect có shuffle (Θ(N) trung bình)",
          "Chạy Insertion Sort giảm dần rồi lấy phần tử thứ k − 1",
          "Xây bảng băm HashMap lưu 1 triệu thí sinh rồi tìm hạng k",
          "Dùng BFS duyệt mảng"
        ],
        answer: 0,
        explain: "Đáp án chính thức CK1 2024–2025: Counting Sort (301 ô, 0 phép so sánh giữa điểm!) và Quickselect (kèm shuffle) đều đạt tuyến tính Θ(N)!"
      },
      step2: {
        pts: 0.25,
        prompt: "Ý 11b — Kiểm chứng ví dụ: Cho 6 thí sinh đạt điểm [24.5, 27.0, 22.0, 27.0, 25.5, 28.5], tìm điểm của thí sinh đứng hạng k = 3 từ cao xuống thấp:",
        placeholder: "Nhập điểm của thí sinh hạng 3 (vd: 26.5)",
        grader: { kind: "sequence", mode: "num", expected: [27] },
        explain: "Xếp từ cao xuống: #1: 28.5, #2: 27.0, #3: 27.0 ⇒ Điểm hạng 3 là 27.0!"
      },
      step3: {
        pts: 0.50,
        prompt: "Ý 11c — Trình bày Ý tưởng ngắn & Mã giả hoặc Code Java (chấp nhận CẢ Counting Sort 301 ô LẪN Quickselect — nêu rõ độ phức tạp):",
        placeholder: "Viết Counting Sort (int[] count = new int[301], idx = round(s*10), duyệt ngược 300..0) HOẶC Quickselect (shuffle + partition)...",
        pseudoSpec: {
          minLen: 40,
          solutionPaths: [
            {
              name: "Counting Sort 301 ô — Θ(N), 0 phép so sánh (Tối ưu 100%)",
              maxRatio: 1.0,
              mustGroups: [
                { label: "Dùng mảng đếm 301 ô (0..300) lưu tần suất từng mức điểm", any: ["301", "count", "freq", "dem", "tan suat", "300"] },
                { label: "Ánh xạ điểm sang chỉ số nguyên (× 10 hoặc ÷ 0.1)", any: ["* 10", "*10", "0.1", "round(", "idx"] },
                { label: "Duyệt ngược từ 300 về 0 cộng dồn và trả về khi đạt ≥ k", any: ["300", "i--", "--i", "nguoc", "giam dan", ">= k", "k -=", "k <=", "/ 10", "* 0.1"] }
              ]
            },
            {
              name: "Quickselect (kèm shuffle + partition) — Θ(N) trung bình (Tối ưu 100%)",
              maxRatio: 1.0,
              mustGroups: [
                { label: "Tráo ngẫu nhiên (shuffle) để tránh trường hợp xấu nhất O(N²)", any: ["shuffle", "trao", "ngau nhien", "random"] },
                { label: "Gọi partition() chia mảng quanh chốt pivot", any: ["partition", "phan hoach", "pivot", "chot"] },
                { label: "Chỉ đi tiếp vào ĐÚNG 1 nhánh chứa vị trí hạng k (lo/hi thu hẹp)", any: ["quickselect", "select", "lo =", "hi =", "k - 1", "n - k", "nhanh"] }
              ]
            },
            {
              name: "Sort toàn bộ bằng Mergesort / Quicksort — Θ(N log N) (Bán phần 60%)",
              maxRatio: 0.6,
              note: "đạt 60% điểm vì tốn Θ(N log N); đề yêu cầu tối ưu nhất Θ(N) bằng Counting Sort 301 ô hoặc Quickselect!",
              mustGroups: [
                { label: "Sắp xếp mảng bằng Mergesort / Quicksort / Arrays.sort", any: ["sort", "sap xep", "mergesort", "quicksort"] },
                { label: "Lấy phần tử ở vị trí hạng k", any: ["k - 1", "n - k", "length - k", "hang k"] }
              ]
            }
          ]
        },
        modelPseudo:
`// Cách 1 (Tối ưu nhất — Counting Sort, Θ(N), 0 phép so sánh giữa các điểm!):
double rankKScore(double[] scores, int k) {
    int[] count = new int[301]; // 0.0 -> 30.0 (bước 0.1)
    for (double s : scores) count[(int) Math.round(s * 10)]++;
    int sum = 0;
    for (int i = 300; i >= 0; i--) {
        sum += count[i];
        if (sum >= k) return i / 10.0;
    }
    return 0.0;
}
// Cách 2 (Quickselect kèm shuffle — Θ(N) trung bình): shuffle(a) rồi lặp partition() thu hẹp về chỉ số N - k.`
      }
    },
    {
      id: "de-s11-2", slot: 11, pts: 1.0,
      level: "Áp dụng (Bài ứng dụng 1)",
      topic: "Quản lý mã sản phẩm TMĐT & Luồng 1 tỷ phần tử lệch ≤ 10 vị trí (Đề CK1 2025–2026 · C5 & C6)",
      type: "design-compact",
      title: "Bài ứng dụng 1: Mã sản phẩm duy nhất & Luồng 1 tỷ phần tử gần sắp xếp (Đề CK1 2025–2026)",
      stemHtml: `
        <p><strong>Tình huống A (Câu 5 CK1 25-26):</strong> Sàn TMĐT liên tục sinh số nguyên ngẫu nhiên làm mã sản phẩm mới, cần kiểm tra mã đã tồn tại chưa; nếu chưa thì lưu thêm vào hệ thống.</p>
        <p><strong>Tình huống B (Câu 6 CK1 25-26):</strong> Nhận mảng <code>A</code> kích thước <code>N = 10⁹</code> vốn đã sắp tăng dần nhưng do nhiễu đường truyền có <strong>không quá 10 phần tử</strong> bị lệch chỗ (khoảng cách lệch nhỏ / số nghịch thế <code>O(N)</code>). Cần sắp lại càng nhanh càng tốt.</p>
      `,
      step1: {
        pts: 0.25,
        prompt: "Ý 11a — Chọn cặp giải pháp nhanh nhất cho Tình huống A và Tình huống B:",
        options: [
          "A: HashSet (O(1) trung bình, hoặc TreeSet nếu cần O(log N) worst-case) ; B: Insertion Sort (Θ(N) trên mảng gần sắp xếp, hoặc tách ≤ 10 phần tử sai rồi merge trong Θ(N)!)",
          "A: ArrayList quét tuyến tính O(N) ; B: Selection Sort Θ(N²)",
          "A: Stack ; B: Heapsort Θ(N log N)",
          "A: Binary Heap ; B: Quicksort không shuffle"
        ],
        answer: 0,
        explain: "HashSet kiểm tra/thêm O(1) trung bình; mảng 1 tỷ phần tử chỉ có ≤10 phần tử lệch chỗ có thể giải trong Θ(N) bằng Insertion Sort (khi số nghịch thế O(N)) hoặc quét 1 lượt tách tối đa 10 phần tử sai vị trí ra sort riêng rồi merge 2 dãy đã sắp trong đúng Θ(N)!"
      },
      step2: {
        pts: 0.25,
        prompt: "Ý 11b — Kiểm chứng trên mảng nhỏ gần sắp xếp [1, 2, 3, 5, 4, 6, 7, 8]: Insertion Sort chỉ cần thực hiện ĐÚNG bao nhiêu phép ĐỔI CHỖ (swap)?",
        placeholder: "Nhập 1 số nguyên là số phép đổi chỗ",
        grader: { kind: "sequence", mode: "num", expected: [1] },
        explain: "Mảng chỉ có đúng 1 cặp nghịch thế là (5, 4) ⇒ Insertion Sort chỉ swap đúng 1 lần duy nhất!"
      },
      step3: {
        pts: 0.50,
        prompt: "Ý 11c — Viết Mã giả / Code Java giải Tình huống A (hàm generateUniqueId dùng HashSet/TreeSet) VÀ trình bày thuật toán Θ(N) cho Tình huống B:",
        placeholder: "Viết hàm dùng HashSet/TreeSet kiểm tra !set.contains(id) rồi add(id), cùng thuật toán Insertion Sort hoặc tách phần tử sai + merge O(N) cho B...",
        pseudoSpec: {
          minLen: 45,
          mustGroups: [
            { label: "Dùng HashSet / TreeSet / HashMap lưu tập mã sản phẩm đã dùng", any: ["hashset", "treeset", "hashmap", "set", "bang bam", "cay can bang"] },
            { label: "Vòng lặp sinh mã mới cho tới khi chưa tồn tại (!contains) rồi thêm vào tập", any: ["contains", ".add(", ".insert(", "chua co", "chua dung", "while"] },
            { label: "Giải pháp Θ(N) cho B: Insertion Sort HOẶC tách ≤ 10 phần tử lệch rồi merge với dãy tăng", any: ["insertion", "sap xep chen", "tach", "merge", "tron", "o(n)", "tuyen tinh"] }
          ]
        },
        modelPseudo:
`// A. Quản lý mã sản phẩm (O(1) trung bình bằng HashSet; hoặc TreeSet O(log N) worst-case):
HashSet<Integer> usedIds = new HashSet<>();
int addNewProduct() {
    int id;
    do { id = randomInt(); } while (usedIds.contains(id));
    usedIds.add(id);
    return id;
}
// B. Mảng 1 tỷ phần tử có ≤ 10 phần tử lệch chỗ (đảm bảo Θ(N) kể cả lệch xa!):
// Bước 1: Duyệt 1 lượt O(N) tách các phần tử phá vỡ thứ tự tăng (≤ 10 phần tử) vào mảng bad[],
//         phần còn lại là mảng good[] đã sắp tăng sẵn.
// Bước 2: Sort mảng bad[] (≤ 10 phần tử → O(1)), rồi merge(good, bad) trong đúng Θ(N)!
// (Nếu ≤ 10 phần tử chỉ lệch cục bộ, Insertion Sort cũng đạt Θ(N)).`
      }
    },
    {
      id: "de-s11-3", slot: 11, pts: 1.0,
      level: "Áp dụng (Bài ứng dụng 1)",
      topic: "Mạng nội bộ n máy truyền tin một chiều (Đề CK2 2025–2026 · Câu 6)",
      type: "design-compact",
      title: "Bài ứng dụng 1: Thời gian phủ tin toàn mạng nội bộ từ máy k (Đề CK2 2025–2026)",
      stemHtml: `
        <p>Mạng nội bộ có <code>n</code> máy tính (<code>1..n</code>) và <code>m</code> đường truyền <strong>một chiều</strong> <code>(u, v, t)</code> mất thời gian <code>t ≥ 0</code>. Khi một máy nhận được tập tin, nó lập tức truyền đồng thời sang mọi máy nối trực tiếp với nó. Tại <code>t = 0</code>, máy <code>k</code> phát tập tin. Tính thời gian nhỏ nhất để <strong>tất cả n máy đều nhận được tin</strong> (hoặc <code>-1</code> nếu có máy không nhận được).</p>
      `,
      step1: {
        pts: 0.25,
        prompt: "Ý 11a — Mô hình hóa đồ thị và đại lượng cần tìm tương ứng:",
        options: [
          "Đồ thị có hướng trọng số không âm (Danh sách kề): đỉnh = máy tính, cạnh có hướng u→v trọng số t; chạy Dijkstra từ k; đáp số là max(distTo[1..n]) (trả −1 nếu có đỉnh = ∞) — O((n+m) log n)",
          "Đồ thị vô hướng tìm cây bao trùm nhỏ nhất Kruskal — đáp số là tổng trọng số MST",
          "Đồ thị không trọng số chạy BFS từ k — đáp số là độ sâu cây BFS",
          "Sắp xếp tô pô toàn mạng rồi cộng tất cả trọng số cạnh"
        ],
        answer: 0,
        explain: "Truyền tin song song nên thời điểm hoàn tất là đỉnh nhận tin muộn nhất: max của đường đi ngắn nhất từ k ⇒ Dijkstra + max(distTo[])!"
      },
      step2: {
        pts: 0.25,
        prompt: "Ý 11b — Kiểm chứng ví dụ: 4 máy {1,2,3,4}, phát từ k = 1, cạnh có hướng 1→2:2, 1→3:5, 2→3:1, 2→4:6, 3→4:2. Cả 4 máy nhận xong sau bao nhiêu giây?",
        placeholder: "Nhập 1 số nguyên là thời gian",
        grader: { kind: "sequence", mode: "num", expected: [5] },
        explain: "dist[1]=0, dist[2]=2, dist[3]=min(5,2+1)=3, dist[4]=min(2+6,3+2)=5 ⇒ max = 5."
      },
      step3: {
        pts: 0.50,
        prompt: "Ý 11c — Viết Ý tưởng ngắn & Mã giả hoặc Code Java (được gọi trực tiếp Dijkstra(G, k) hoặc tự viết với PriorityQueue):",
        placeholder: "Viết bằng Code Java (PriorityQueue / Dijkstra) hoặc Mã giả: lấy distTo[], nếu có INF trả -1, ngược lại trả max(distTo[])...",
        pseudoSpec: {
          minLen: 40,
          mustGroups: [
            {
              label: "Chạy Dijkstra từ nguồn k (gọi trực tiếp hoặc tự cài PriorityQueue / relax)",
              any: ["dijkstra", "relax", "priorityqueue", "priority_queue", "minpq", "min-heap", "heapq"],
              patterns: [/\bpq\b/i, /\b(?:dist|d|distto)\s*\[\s*\w+\s*\]\s*\+\s*[^<]+<\s*(?:dist|d|distto)\s*\[/i]
            },
            { label: "Kiểm tra có máy không nhận được tin (INF / MAX_VALUE → trả -1)", any: ["inf", "max_value", "1e9", "vo cung", "-1", "khong nhan", "khong toi"] },
            { label: "Lấy giá trị lớn nhất max(distTo[]) làm đáp số", any: ["max(", "math.max", "lon nhat"], patterns: [/\bmax\b/i, />\s*(?:ans|res)\b/i] }
          ]
        },
        modelPseudo:
`// Mô hình hóa: Đồ thị có hướng trọng số không âm (Danh sách kề), chạy Dijkstra từ k — O((n + m) log n).
int networkDelay(Graph G, int n, int k) {
    int[] dist = Dijkstra(G, k);
    int ans = 0;
    for (int v = 1; v <= n; v++) {
        if (dist[v] == INF) return -1;
        ans = Math.max(ans, dist[v]);
    }
    return ans;
}`
      }
    },
    {
      id: "de-s11-4", slot: 11, pts: 1.0,
      level: "Áp dụng (Bài ứng dụng 1)",
      topic: "Hệ thống Môn học tiên quyết UET (Đề CK 2022–2023 · Câu 5)",
      type: "design-compact",
      title: "Bài ứng dụng 1: Tìm mọi môn tiên quyết & Thứ tự học hợp lệ cho môn A (Đề CK 2022–2023)",
      stemHtml: `
        <p>Cho bảng 6 môn học và các môn điều kiện tiên quyết (y hệt Câu 5 Đề CK 2022–2023):</p>
        <div class="table-wrap"><table class="ex-tbl">
          <thead><tr><th>#</th><th>Môn học</th><th>Các môn học điều kiện tiên quyết</th></tr></thead>
          <tbody>
            <tr><td><strong>1</strong></td><td>Cấu trúc dữ liệu &amp; GT (CTDLGT)</td><td>6 (LTNC)</td></tr>
            <tr><td><strong>2</strong></td><td>Lý thuyết tính toán (LTTT)</td><td>1 (CTDLGT)</td></tr>
            <tr><td><strong>3</strong></td><td>Trí tuệ nhân tạo (TTNT)</td><td>1 (CTDLGT), 4 (NMTH)</td></tr>
            <tr><td><strong>4</strong></td><td>Nhập môn tin học (NMTH)</td><td><em>(không có)</em></td></tr>
            <tr><td><strong>5</strong></td><td>Mật mã &amp; An toàn DL (MMH)</td><td>2 (LTTT), 4 (NMTH), 6 (LTNC)</td></tr>
            <tr><td><strong>6</strong></td><td>Lập trình nâng cao (LTNC)</td><td>4 (NMTH)</td></tr>
          </tbody>
        </table></div>
        <p>Cần thiết kế thuật toán nhận vào một môn học <code>A</code>: (1) tìm TẤT CẢ các môn cần học trước <code>A</code> và (2) sắp xếp thứ tự học hợp lệ cho các môn đó.</p>
      `,
      step1: {
        pts: 0.25,
        prompt: "Ý 11a — Cách mô hình hóa đồ thị và thuật toán ngắn gọn, chuẩn xác nhất (O(V + E)):",
        options: [
          "Đồ thị có hướng (DAG): đỉnh = môn học; dựng cạnh ngược 'Môn X → Môn tiên quyết Y' rồi chạy DFS từ A: tập đỉnh thăm được (trừ A) là mọi môn phải học trước, và ĐÚNG thứ tự Hậu thứ tự (Post-order) của DFS đó là một thứ tự học hợp lệ!",
          "Đồ thị vô hướng chạy Kruskal tìm cây khung nhỏ nhất",
          "Đồ thị có hướng chạy Dijkstra từ môn 4 đến môn A",
          "Dùng Binary Heap sắp xếp theo mã số môn học 1..6"
        ],
        answer: 0,
        explain: "Nếu nối cạnh X → tiên quyết Y, chạy DFS(A) thăm toàn bộ tổ tiên của A; khi DFS hoàn tất mọi môn tiên quyết Y rồi mới in X (Post-order), ta thu được NGAY thứ tự học hợp lệ từ nền tảng lên A trong đúng O(V + E)!"
      },
      step2: {
        pts: 0.25,
        prompt: "Ý 11b — Áp dụng vào bảng trên cho môn 3 (TTNT): ghi MỘT thứ tự học hợp lệ cho 3 môn cần học TRƯỚC môn 3 (chỉ ghi mã số 1, 4, 6):",
        placeholder: "Nhập đúng 3 mã số môn cần học trước môn 3 theo thứ tự học hợp lệ",
        grader: { kind: "topo", vertices: ["4", "6", "1"], edges: [["4", "6"], ["6", "1"]] },
        explain: "Môn 3 cần {1, 4}; 1 cần 6; 6 cần 4 ⇒ Thứ tự duy nhất phải học trước môn 3 là: 4 (NMTH) → 6 (LTNC) → 1 (CTDLGT)!"
      },
      step3: {
        pts: 0.50,
        prompt: "Ý 11c — Viết Mã giả hoặc Code Java tìm tất cả môn học trước A và in ra thứ tự học hợp lệ (DFS Post-order hoặc DFS + Topological Sort):",
        placeholder: "Viết DFS từ A trên đồ thị tiên quyết (X -> prereq) rồi thêm vào danh sách theo hậu thứ tự (post-order), hoặc tìm tập tiên quyết rồi gọi TopologicalSort...",
        pseudoSpec: {
          minLen: 45,
          mustGroups: [
            { label: "Dùng DFS / BFS từ môn A để tìm toàn bộ các môn tiên quyết liên quan", any: ["dfs", "bfs", "de quy", "visited", "marked"] },
            { label: "Duyệt qua danh sách môn tiên quyết (prereq / adj[u])", any: ["prereq", "adj", "tien quyet", "for ("] },
            { label: "Sắp xếp thứ tự học bằng Post-order DFS (thêm u sau khi duyệt hết tiên quyết) HOẶC Topological Sort", any: ["order", "post", "topo", "result", "list", "add(u)", "push", "in "] }
          ]
        },
        modelPseudo:
`// Đồ thị có hướng: cạnh u -> p nghĩa là 'muốn học u phải học p trước' (Danh sách kề prereq[]).
// Chạy DFS(A) theo hậu thứ tự (Post-order): thời gian O(V + E), bộ nhớ O(V).
List<Integer> studyOrder = new ArrayList<>();
boolean[] visited = new boolean[V + 1];

void dfs(int u) {
    visited[u] = true;
    for (int p : prereq[u]) {
        if (!visited[p]) dfs(p);
    }
    studyOrder.add(u); // mọi môn tiên quyết của u đã vào danh sách trước u!
}
// Gọi dfs(A), rồi bỏ phần tử cuối (chính là A) ⇒ thu được mọi môn học trước A theo đúng thứ tự học!`
      }
    },
    {
      id: "de-s11-5", slot: 11, pts: 1.0,
      level: "Áp dụng (Bài ứng dụng 1)",
      topic: "Tìm số gần nhất bên phải nhỏ hơn a[i] — 1 triệu phần tử (Đề CK 2021–2022 · Câu 12)",
      type: "design-compact",
      title: "Bài ứng dụng 1: Next Smaller Element bên phải trên mảng 1 triệu phần tử (Đề CK 2021–2022)",
      stemHtml: `
        <p><strong>Input:</strong> Mảng số nguyên <code>a[0..N−1]</code> độ dài tối đa <code>1.000.000</code>.<br/>
        <strong>Output:</strong> Mảng <code>b[0..N−1]</code> trong đó <code>b[i]</code> là số đứng <strong>gần nhất bên phải <code>a[i]</code> mà nhỏ hơn <code>a[i]</code></strong>, hoặc <code>-1</code> nếu không có số nào bên phải nhỏ hơn.</p>
        <p><em>Ví dụ gốc CK 2021–2022:</em> Input <code>7 4 6 1 9 6 3</code> → Output <code>4 1 1 -1 6 3 -1</code>.</p>
      `,
      step1: {
        pts: 0.25,
        prompt: "Ý 11a — Cấu trúc dữ liệu và thuật toán tối ưu O(N) xử lý 1 triệu phần tử:",
        options: [
          "Ngăn xếp đơn điệu (Monotonic Stack): duyệt ngược i từ N−1 về 0 (hoặc duyệt xuôi lưu chỉ số), pop bỏ các phần tử ≥ a[i] khỏi Stack; đỉnh Stack còn lại chính là b[i] (rỗng thì −1), rồi push a[i] — Thời gian Θ(N), RAM O(N)",
          "Hai vòng lặp lồng nhau quét sang phải cho từng i — Θ(N²)",
          "Sắp xếp mảng bằng Mergesort rồi tìm kiếm nhị phân",
          "Dùng BFS duyệt mảng từ trái sang phải"
        ],
        answer: 0,
        explain: "Mỗi phần tử được push vào Stack đúng 1 lần và pop tối đa 1 lần ⇒ tổng số thao tác ≤ 2N = Θ(N)! Hai vòng lặp O(N²) sẽ bị TLE với 1 triệu phần tử."
      },
      step2: {
        pts: 0.25,
        prompt: "Ý 11b — Kiểm chứng ví dụ: Cho Input = [8, 5, 6, 2, 7, 4]. Ghi đủ 6 số của mảng Output b[0..5]:",
        placeholder: "Nhập đủ 6 số của mảng kết quả b[], cách nhau bởi dấu phẩy",
        grader: { kind: "sequence", mode: "num", expected: [5, 2, 2, -1, 4, -1] },
        explain: "8→5, 5→2, 6→2, 2→-1, 7→4, 4→-1 ⇒ [5, 2, 2, -1, 4, -1]."
      },
      step3: {
        pts: 0.50,
        prompt: "Ý 11c — Viết Mã giả hoặc Code Java thuật toán Monotonic Stack O(N):",
        placeholder: "Dùng Stack<Integer> st; duyệt ngược i từ n-1 về 0 (hoặc xuôi lưu index): while (!st.isEmpty() && st.peek() >= a[i]) st.pop(); ...",
        pseudoSpec: {
          minLen: 45,
          mustGroups: [
            { label: "Dùng Stack (hoặc Deque) làm ngăn xếp đơn điệu", any: ["stack", "deque", "arraydeque", "ngan xep"] },
            { label: "Vòng lặp while pop bỏ các phần tử ≥ a[i] (hoặc pop chỉ số khi a[i] < a[top])", any: ["while", "pop("] },
            { label: "Gán b[i] bằng đỉnh Stack (peek) hoặc -1 nếu rỗng, rồi push phần tử/chỉ số hiện tại", any: ["push(", "-1", "peek", "top"] }
          ]
        },
        modelPseudo:
`// Ý tưởng: Duyệt ngược từ phải sang trái bằng Monotonic Stack tăng dần.
// Mỗi phần tử vào/ra Stack tối đa 1 lần ⇒ Thời gian Θ(N), Bộ nhớ O(N).
int[] nextSmallerRight(int[] a) {
    int n = a.length;
    int[] b = new int[n];
    Deque<Integer> st = new ArrayDeque<>();
    for (int i = n - 1; i >= 0; i--) {
        while (!st.isEmpty() && st.peek() >= a[i]) st.pop();
        b[i] = st.isEmpty() ? -1 : st.peek();
        st.push(a[i]);
    }
    return b;
}`
      }
    },
    {
      id: "de-s11-6", slot: 11, pts: 1.0,
      level: "Áp dụng (Bài ứng dụng 1)",
      topic: "Thiết kế cấu trúc Tournament O(log n) worst-case (COS226 f24 · bài tập tổng hợp)",
      type: "design-compact",
      title: "Bài ứng dụng 1: Thiết kế lớp Tournament hỗ trợ insert, getScore, getLead trong O(log n) worst-case",
      stemHtml: `
        <p>Thiết kế lớp <code>Tournament</code> lưu cặp <code>(String name, int score)</code> (tên đấu thủ không trùng nhau) với 3 phương thức:</p>
        <ul>
          <li><code>void insert(String name, int score)</code>: thêm đấu thủ và điểm.</li>
          <li><code>int getScore(String name)</code>: trả về điểm của đấu thủ.</li>
          <li><code>String getLead()</code>: trả về tên đấu thủ có điểm cao nhất hiện tại.</li>
        </ul>
        <p><strong>Yêu cầu bắt buộc:</strong> Hàm tạo <code>O(1)</code>; cả 3 phương thức chạy trong <strong>O(log n) worst-case</strong>; bộ nhớ <code>O(n)</code>.</p>
      `,
      step1: {
        pts: 0.25,
        prompt: "Ý 11a — Kiến trúc CTDL đơn giản nhất đạt ĐÚNG O(log n) worst-case cho cả 3 hàm:",
        options: [
          "1 Cây cân bằng TreeMap<String, Integer> (AVL / Red-Black) ánh xạ name → score (insert/getScore đều O(log n) worst-case) + 2 biến thành viên String leader & int maxScore (cập nhật ngay khi insert ⇒ getLead() chạy O(1) ≤ O(log n)!)",
          "1 HashMap<String, Integer> + 2 biến leader/maxScore (vì HashMap luôn O(1) worst-case)",
          "1 Mảng chưa sắp xếp + tìm tuyến tính",
          "1 Max-Heap theo score duy nhất (vì Max-Heap tìm theo name trong O(log n))"
        ],
        answer: 0,
        explain: "HashMap có worst-case O(n) nên không đạt yêu cầu O(log n) worst-case! TreeMap (Red-Black/AVL) đảm bảo O(log n) worst-case cho insert & getScore; do KHÔNG có thao tác xóa/giảm điểm nên chỉ cần 2 biến maxScore & leader để getLead() chạy O(1) (hoặc thêm Max-Heap O(log n))!"
      },
      step2: {
        pts: 0.25,
        prompt: "Ý 11b — Kiểm chứng chuỗi lệnh: insert('Roger', 219), insert('John', 38), insert('Freddie', 467), insert('Brian', 189). Ghi tên đấu thủ do getLead() trả về:",
        placeholder: "Nhập tên đấu thủ dẫn đầu",
        grader: { kind: "sequence", mode: "word", expected: ["FREDDIE"] },
        explain: "467 là điểm cao nhất ⇒ getLead() trả về Freddie."
      },
      step3: {
        pts: 0.50,
        prompt: "Ý 11c — Viết lớp Tournament bằng Code Java hoặc Mã giả (insert, getScore, getLead):",
        placeholder: "Dùng TreeMap<String, Integer> (hoặc BalancedBST) + biến leader/maxScore (hoặc MaxPQ)...",
        pseudoSpec: {
          minLen: 45,
          mustGroups: [
            { label: "Dùng Cây cân bằng (TreeMap / AVL / Red-Black) lưu cặp name → score", any: ["treemap", "avl", "red-black", "redblack", "can bang", "balanced", "std::map"] },
            { label: "insert(): đưa vào cây cân bằng và cập nhật người dẫn đầu (biến max/leader hoặc MaxHeap)", any: ["put(", "insert(", "max", "leader", "lead", "heap", "pq"] },
            { label: "getScore(name): tra cứu trên cây cân bằng trong O(log n)", any: ["getscore", ".get(", "search("] },
            { label: "getLead(): trả về tên người điểm cao nhất trong O(1) hoặc O(log n)", any: ["getlead", "leader", "delmax", "peek", "max"] }
          ],
          forbid: [
            {
              patterns: [/\b(?:hashmap|hashtable|unordered_map)\b/i],
              msg: "HashMap có worst-case O(n) khi xung đột băm, không đáp ứng yêu cầu O(log n) trong trường hợp TỒI NHẤT — hãy dùng TreeMap / AVL / Red-Black!"
            }
          ]
        },
        modelPseudo:
`// Thời gian worst-case: Constructor O(1), insert O(log n), getScore O(log n), getLead O(1); RAM O(n).
public class Tournament {
    private TreeMap<String, Integer> scores = new TreeMap<>(); // Red-Black BST
    private String leader = null;
    private int maxScore = Integer.MIN_VALUE;

    public void insert(String name, int score) {
        scores.put(name, score);       // O(log n) worst-case
        if (leader == null || score > maxScore) {
            maxScore = score;
            leader = name;
        }
    }
    public int getScore(String name) { return scores.get(name); } // O(log n) worst-case
    public String getLead()          { return leader; }           // O(1) worst-case
}`
      }
    },

    // ========================================================================
    // SLOT 12 (6 CÂU · 1.2đ): BÀI ỨNG DỤNG 2 — PHÂN TÍCH & THIẾT KẾ NÂNG CAO (4 BƯỚC: 0.3 + 0.2 + 0.3 + 0.4)
    // ========================================================================
    {
      id: "de-s12-1", slot: 12, pts: 1.2,
      level: "Phân tích & Thiết kế (Bài ứng dụng 2)",
      topic: "Quần đảo trực thăng đa căn cứ & Tích trữ thùng xăng (Đề CK1 2024–2025 · Câu 8)",
      type: "design",
      title: "Bài ứng dụng 2: Tuyến bay nhanh nhất từ M đảo căn cứ & Số thùng xăng tối thiểu mỗi đảo (Đề CK1 2024–2025)",
      stemHtml: `
        <p>Quần đảo gồm <code>N</code> đảo nối bởi <code>E</code> chặng bay hai chiều kèm <strong>thời gian bay <code>w(u, v) > 0</code></strong>. Quân đội đóng sẵn ở <code>M</code> đảo lớn <code>S = {s₁, ..., s_M}</code>. Cần điều đúng 1 trực thăng bay tới từng đảo trong <code>N − M</code> đảo còn lại rồi <strong>quay ngược lại đúng đường cũ về đảo căn cứ xuất phát</strong> (mỗi chặng bay 1 trực thăng tốn 1 thùng xăng; mỗi đảo chỉ cần tích đủ xăng cho các chuyến bay cất cánh từ đảo đó).</p>
        <p><strong>Yêu cầu (Câu 8 Đề CK1 2024–2025):</strong> (a) Tìm tuyến bay nhanh nhất tới mọi đảo trong 1 lần chạy Dijkstra; (b) Tính <strong>số thùng xăng tối thiểu</strong> cần tích trữ tại mỗi đảo!</p>
      `,
      step1: {
        pts: 0.3,
        prompt: "Bước 1 — Mô hình hóa đồ thị & Cách tính số thùng xăng tại mỗi đảo:",
        options: [
          "Đồ thị vô hướng có trọng số (Danh sách kề). Tạo siêu nguồn ảo nối cạnh 0 tới mọi s ∈ S (hoặc đẩy cả M đảo lớn vào PQ với dist = 0) chạy ĐÚNG 1 lần Dijkstra để dựng Rừng đường đi ngắn nhất (edgeTo[]). Với mỗi đảo v ∉ S, lần ngược cây đường đi từ v về căn cứ s: mỗi cạnh (u–x) trên đường đi cộng +1 thùng xăng cho cả u (lượt đi) và x (lượt về) — hoặc dùng DFS tính kích thước cây con sub[v] trong O(N)!",
          "Chạy Dijkstra riêng M lần và chia đều số thùng xăng cho N đảo",
          "Tìm Cây bao trùm nhỏ nhất (Kruskal) rồi đặt 1 thùng xăng ở mỗi đảo",
          "Chạy BFS bỏ qua thời gian bay w(u, v)"
        ],
        answer: 0,
        explain: "Đáp án chuẩn CK1 2024–2025: Multi-source Dijkstra dựng rừng cây đường đi ngắn nhất; trên cây này, mỗi đỉnh v ≠ nguồn đều cần 1 chuyến đi qua nó đến mọi nút con trong cây con gốc v (và quay về!) ⇒ tổng số thùng xăng tích tại mỗi đảo chính là tổng số chuyến cất cánh khỏi đảo đó trên cây đường đi!"
      },
      step2: {
        pts: 0.2,
        prompt: "Bước 2 — Độ phức tạp Thời gian & Bộ nhớ của giải pháp Multi-source Dijkstra + Cộng dồn xăng trên cây:",
        options: [
          "Thời gian O(M · E log N), Bộ nhớ O(N²)",
          "Thời gian O((N + E) log N) cho 1 lần Dijkstra (+ O(N) nếu cộng dồn bằng DFS trên cây, hoặc O(N²) nếu lần từng đường), Bộ nhớ O(N + E)",
          "Thời gian O(N + E), Bộ nhớ O(M)",
          "Thời gian O(N³), Bộ nhớ O(N)"
        ],
        answer: 1,
        explain: "Multi-source Dijkstra chỉ chạy đúng 1 lần mất O((N + E) log N) và dùng Danh sách kề tốn O(N + E) bộ nhớ!"
      },
      step3: {
        pts: 0.3,
        prompt: "Bước 3 — Kiểm chứng ví dụ (phần a): 5 đảo 0..4, tập căn cứ S = {0, 4}, cạnh 0-1:3, 1-2:4, 2-3:2, 3-4:3, 1-3:10. Ghi distTo[] nhanh nhất từ căn cứ gần nhất tới từng đảo 0..4:",
        placeholder: "Nhập dạng 0:..., 1:..., 2:..., 3:..., 4:...",
        grader: { kind: "dijkstra", vertices: ["0", "1", "2", "3", "4"], expectedDist: { "0": 0, "1": 3, "2": 5, "3": 3, "4": 0 } },
        explain: "0 & 4 là căn cứ (=0); 1 gần 0 (0-1=3); 3 gần 4 (4-3=3); 2 đi qua 4→3→2=5 ngắn hơn 0→1→2=7 ⇒ 0:0, 1:3, 2:5, 3:3, 4:0."
      },
      step4: {
        pts: 0.4,
        prompt: "Bước 4 — Viết Ý tưởng ngắn và Mã giả / Code Java cho cả phần (a) Multi-source Dijkstra và phần (b) cộng dồn thùng xăng fuel[]:",
        placeholder: "Khởi tạo dist[s]=0 cho mọi s ∈ S (hoặc siêu nguồn), chạy 1 lần Dijkstra lưu parent/edgeTo[], rồi lần ngược từ mỗi đảo v ∉ S cộng dồn fuel[]...",
        pseudoSpec: {
          minLen: 50,
          mustGroups: [
            {
              label: "Khởi tạo đa nguồn (dist[s] = 0 cho mọi s ∈ S hoặc siêu nguồn ảo cạnh 0)",
              any: ["sieu nguon", "super", "virtual", "moi s", "moi dao", "tat ca"],
              patterns: [/\b(?:dist|distto|d)\s*\[\s*\w+\s*\]\s*=\s*0\b/i, /for\s*\([^)]*(?::|in)\s*(?:s|sources?|bases?|big)\b/i]
            },
            {
              label: "Chạy 1 lần Dijkstra (PriorityQueue / MinPQ) và lưu cây đường đi parent[] / edgeTo[]",
              any: ["dijkstra", "priorityqueue", "minpq", "heap", "pq", "parent", "edgeto", "prev"]
            },
            {
              label: "Cộng dồn số thùng xăng fuel[] tại mỗi đảo dọc theo các tuyến đường đi & về",
              any: ["fuel", "xang", "thung", "sub", "subtree", "cong don", "fuel[", "++"]
            }
          ]
        },
        modelPseudo:
`// Ý tưởng: Khởi tạo đồng thời mọi căn cứ s ∈ S vào 1 Min-Heap (dist[s]=0) chạy 1 lần Dijkstra lưu parent[].
// Với mỗi đảo v ∉ S, lần ngược theo parent[] về căn cứ: mỗi chặng (p <-> u) cộng +1 thùng xăng cho p (lượt đi) và +1 cho u (lượt về).

fill(dist, INF); fill(parent, -1);
PriorityQueue<int[]> pq = new PriorityQueue<>(Comparator.comparingInt(a -> a[1]));
for (int s : S) { dist[s] = 0; pq.offer(new int[]{s, 0}); }
while (!pq.isEmpty()) {
    int[] cur = pq.poll(); int u = cur[0];
    if (cur[1] > dist[u]) continue;
    for (Edge e : adj[u]) {
        if (dist[u] + e.w < dist[e.to]) {
            dist[e.to] = dist[u] + e.w;
            parent[e.to] = u;
            pq.offer(new int[]{e.to, dist[e.to]});
        }
    }
}
int[] fuel = new int[N];
for (int v = 0; v < N; v++) {
    if (dist[v] == 0 || dist[v] == INF) continue; // bỏ qua căn cứ / đảo cô lập
    for (int u = v; parent[u] != -1; u = parent[u]) {
        fuel[parent[u]]++; // 1 thùng cất cánh lượt đi từ parent[u] -> u
        fuel[u]++;         // 1 thùng cất cánh lượt về từ u -> parent[u]
    }
}`
      }
    },
    {
      id: "de-s12-2", slot: 12, pts: 1.2,
      level: "Phân tích & Thiết kế (Bài ứng dụng 2)",
      topic: "Quân Mã đen ăn quân trắng tối đa điểm trên đường ngắn nhất (Đề CK1 2025–2026 · Câu 7)",
      type: "design",
      title: "Bài ứng dụng 2: Quân Mã đi ít bước nhất VÀ ăn được NHIỀU ĐIỂM NHẤT (Đề CK1 2025–2026)",
      stemHtml: SVG_CHESS_KNIGHT + `
        <p>Cho bàn cờ <code>N × N</code> và ma trận <code>B[x][y] ∈ {-1, 0, 1, 3, 5, 9, 20}</code>: giá trị <code>-1</code> là ô có quân đen (<strong>cấm đi vào</strong>), <code>0</code> là ô trống, giá trị dương là điểm ăn quân trắng (tốt=1, mã/tượng=3, xe=5, hậu=9, vua=20).</p>
        <p><strong>Yêu cầu (Câu 7c Đề CK1 2025–2026):</strong> Tìm đường đi của quân Mã đen từ <code>(sx, sy)</code> tới <code>(ex, ey)</code> sao cho: (1) <strong>số bước nhảy ít nhất</strong>, và (2) trong các đường cùng số bước ít nhất đó, <strong>tổng điểm ăn quân là LỚN NHẤT</strong>!</p>
      `,
      step1: {
        pts: 0.3,
        prompt: "Bước 1 — Mô hình hóa đồ thị & Kỹ thuật mở rộng BFS để tối ưu đồng thời (min steps, max score):",
        options: [
          "Mỗi ô hợp lệ (B[x][y] ≥ 0) là 1 đỉnh nối 8 hướng chữ L; chạy BFS theo tầng với 2 mảng dist[x][y] (số bước min) và score[x][y] (tổng điểm max đạt được tại đúng khoảng cách dist[x][y]): khi xét ô kề (nx, ny), nếu chưa thăm thì cập nhật cả dist & score và đẩy vào Queue; nếu ĐÃ THĂM nhưng dist[nx][ny] == dist[x][y] + 1 thì cập nhật score[nx][ny] = max(score[nx][ny], score[x][y] + B[nx][ny]) (KHÔNG đẩy trùng vào Queue!)",
          "Chạy BFS thường và dừng ngay lập tức khi vừa chạm ô đích đầu tiên mà không cần xét điểm",
          "Chạy DFS thử mọi đường đi đơn trên bàn cờ N × N",
          "Dùng Kruskal nối các ô có quân trắng điểm cao nhất"
        ],
        answer: 0,
        explain: "Bí kíp ăn trọn điểm Câu 7c CK1 2025–2026: BFS đảm bảo duyệt từng tầng dist tăng dần 0, 1, 2,... nên khi mở rộng tầng d sang tầng d+1, mọi đường ngắn nhất độ dài d+1 tới ô (nx, ny) đều đi từ một ô tầng d! Cập nhật max score[nx][ny] ngay trên DAG các cạnh ngắn nhất ⇒ vẫn giữ nguyên độ phức tạp O(N²)!"
      },
      step2: {
        pts: 0.2,
        prompt: "Bước 2 — Độ phức tạp Thời gian & Bộ nhớ của thuật toán BFS + Quy hoạch động theo tầng trên bàn cờ N × N:",
        options: [
          "Thời gian O(8^N), Bộ nhớ O(N²)",
          "Thời gian O(N²), Bộ nhớ O(N²) (vì mỗi ô chỉ vào Queue TỐI ĐA 1 lần và có tối đa 8 láng giềng!)",
          "Thời gian O(N⁴), Bộ nhớ O(N⁴)",
          "Thời gian O(N log N), Bộ nhớ O(N)"
        ],
        answer: 1,
        explain: "Mỗi ô chỉ enqueue đúng 1 lần khi thăm lần đầu (dist == -1), còn lần gặp sau ở cùng tầng dist+1 chỉ cập nhật score = max(...) trong O(1) ⇒ tổng cộng O(V + E) = O(N² + 8N²) = O(N²)!"
      },
      step3: {
        pts: 0.3,
        prompt: "Bước 3 — Kiểm chứng ví dụ: Bàn cờ 5 × 5, xuất phát (0, 0) đích (3, 3) (ngắn nhất = 2 bước). Có hai ô trung gian hợp lệ: (1, 2) chứa Tốt (B = 1) và (2, 1) chứa Hậu (B = 9); ô đích (3, 3) là Xe (B = 5). Tổng điểm ăn quân lớn nhất trên đường đi 2 bước là bao nhiêu?",
        placeholder: "Nhập 1 số nguyên là tổng điểm tối đa",
        grader: { kind: "sequence", mode: "num", expected: [14] },
        explain: "Đường (0,0)→(1,2)→(3,3) ăn 1 + 5 = 6 điểm; đường (0,0)→(2,1)→(3,3) ăn 9 + 5 = 14 điểm ⇒ Tối đa = 14!"
      },
      step4: {
        pts: 0.4,
        prompt: "Bước 4 — Viết Ý tưởng ngắn và Mã giả / Code Java cho BFS tìm (min steps, max score):",
        placeholder: "Dùng Queue BFS + 2 mảng dist[][] và score[][], duyệt 8 hướng, bỏ qua B[nx][ny] == -1; xử lý 2 nhánh: (1) dist[nx][ny] == -1 và (2) dist[nx][ny] == dist[x][y] + 1 cập nhật max score...",
        pseudoSpec: {
          minLen: 55,
          mustGroups: [
            { label: "Dùng Hàng đợi Queue (BFS) và duyệt 8 hướng nhảy hợp lệ (bỏ ô quân đen B < 0)", any: ["queue", "arraydeque", "linkedlist", "bfs", "8", "dr", "dc", "dx", "dy", "moves", "dirs"] },
            { label: "Duy trì mảng khoảng cách dist[][] (bước ít nhất) và mảng điểm score[][]", any: ["score", "diem", "point", "pts", "dp"], patterns: [/\bdist\b/i] },
            { label: "Trường hợp gặp ô chưa thăm (dist == -1): gán dist+1, score + B[nx][ny] và đẩy vào Queue", any: ["== -1", "chua tham", "offer(", "enqueue(", "add("] },
            { label: "Trường hợp gặp lại ô ở ĐÚNG CÙNG TẦNG ngắn nhất (dist[nx][ny] == dist[x][y] + 1): cập nhật score = max(...)", any: ["+ 1", "max", "lon hon", "cung tang", "cung buoc"], patterns: [/==\s*dist\[.*\]\s*\+\s*1|score.*max|>\s*score/i] }
          ]
        },
        modelPseudo:
`// Ý tưởng: BFS mở rộng từng tầng dist; duy trì thêm score[x][y] là tổng điểm max đạt được tại đúng dist[x][y].
// Mỗi ô chỉ đẩy vào Queue tối đa 1 lần ⇒ Thời gian O(N²), Bộ nhớ O(N²).

Queue<int[]> q = new ArrayDeque<>();
int[][] dist = new int[N][N], score = new int[N][N];
for (int[] row : dist) Arrays.fill(row, -1);
dist[sx][sy] = 0; score[sx][sy] = 0;
q.offer(new int[]{sx, sy});

while (!q.isEmpty()) {
    int[] cur = q.poll(); int x = cur[0], y = cur[1];
    for (int d = 0; d < 8; d++) {
        int nx = x + dx[d], ny = y + dy[d];
        if (!inBoard(nx, ny) || B[nx][ny] < 0) continue; // bỏ biên & quân đen (-1)
        int candScore = score[x][y] + B[nx][ny];
        if (dist[nx][ny] == -1) {
            dist[nx][ny] = dist[x][y] + 1;
            score[nx][ny] = candScore;
            q.offer(new int[]{nx, ny});
        } else if (dist[nx][ny] == dist[x][y] + 1 && candScore > score[nx][ny]) {
            score[nx][ny] = candScore; // cùng số bước ngắn nhất nhưng ăn nhiều điểm hơn!
        }
    }
}
// Kết quả tại đích: số bước = dist[ex][ey], điểm tối đa = score[ex][ey].`
      }
    },
    {
      id: "de-s12-3", slot: 12, pts: 1.2,
      level: "Phân tích & Thiết kế (Bài ứng dụng 2)",
      topic: "Chia n nhà dân thành k cụm tối ưu khoảng cách (Ví dụ gốc DSA_On_Thi.pdf)",
      type: "design",
      title: "Bài ứng dụng 2: Phân chia n nhà dân thành k cụm tối ưu spacing (DSA_On_Thi.pdf)",
      stemHtml: `
        <p>Cho <code>n</code> nhà dân với tọa độ <code>(xᵢ, yᵢ)</code> và số nguyên <code>k</code> (<code>1 ≤ k ≤ n</code>). Hãy thiết kế thuật toán chia <code>n</code> nhà dân thành đúng <code>k</code> cụm sao cho <strong>khoảng cách nhỏ nhất giữa hai nhà thuộc hai cụm khác nhau luôn lớn hơn khoảng cách kết nối bên trong từng cụm (cực đại hóa spacing)</strong>.</p>
      `,
      step1: {
        pts: 0.3,
        prompt: "Bước 1 — Mô hình hóa & Thuật toán cải tiến từ Kruskal:",
        options: [
          "Đồ thị đầy đủ G gồm n đỉnh (nhà dân), trọng số cạnh = khoảng cách Euclid; sắp xếp cạnh tăng dần và chạy Kruskal bằng Union-Find (UF), DỪNG ngay khi số thành phần liên thông count == k",
          "Chạy BFS từ nhà đầu tiên đến độ sâu k",
          "Chạy Dijkstra từ nhà 1 rồi cắt các đỉnh xa nhất thành k cụm",
          "Sắp xếp theo hoành độ x rồi cắt thành k đoạn đều nhau"
        ],
        answer: 0,
        explain: "Ví dụ chuẩn mực trong đề cương: Kruskal gộp các cặp gần nhau trước và dừng khi còn đúng k thành phần liên thông!"
      },
      step2: {
        pts: 0.2,
        prompt: "Bước 2 — Đánh giá độ phức tạp Thời gian & Bộ nhớ theo n (với E = Θ(n²) cạnh):",
        options: [
          "Thời gian O(n log n), Bộ nhớ O(n)",
          "Thời gian O(n² log n) do sắp xếp E = n(n−1)/2 cạnh, Bộ nhớ O(n²) lưu danh sách cạnh",
          "Thời gian O(n³), Bộ nhớ O(n)",
          "Thời gian O(n + k), Bộ nhớ O(k)"
        ],
        answer: 1,
        explain: "Sắp xếp E = Θ(n²) cạnh mất O(E log E) = O(n² log n), bộ nhớ danh sách cạnh O(n²)."
      },
      step3: {
        pts: 0.3,
        prompt: "Bước 3 — Kiểm chứng ví dụ: Có 4 nhà (0,0), (1,0), (5,0), (6,0) và k = 2 cụm. Khoảng cách ngăn cách lớn nhất giữa 2 cụm (spacing) bằng bao nhiêu?",
        placeholder: "Nhập 1 số nguyên là khoảng cách giữa 2 cụm",
        grader: { kind: "sequence", mode: "num", expected: [4] },
        explain: "Gộp (0,0)-(1,0) (d=1, count=3), gộp (5,0)-(6,0) (d=1, count=2 == k, dừng!). Spacing giữa 2 cụm = 5 − 1 = 4!"
      },
      step4: {
        pts: 0.4,
        prompt: "Bước 4 — Viết Ý tưởng ngắn và Mã giả / Code Java (được phép gọi trực tiếp UF và sort):",
        placeholder: "Chấp nhận Code Java (Collections.sort / PriorityQueue + UF) hoặc Mã giả Kruskal dừng khi count == k...",
        pseudoSpec: {
          minLen: 40,
          mustGroups: [
            {
              label: "Sắp xếp cạnh tăng dần theo khoảng cách (hoặc dùng MinPQ / PriorityQueue)",
              any: ["sort", "sap xep", "tang dan", "priorityqueue", "minpq", "heapq", "priority_queue"],
              patterns: [/\b(?:arrays|collections)\.sort\b/i, /\bdelmin\s*\(|\bpoll\s*\(/i]
            },
            {
              label: "Dùng Union-Find (UF / DSU / parent) quản lý n thành phần",
              any: ["uf", "union", "dsu", "disjoint", "connected", "weightedquickunion"],
              patterns: [/\bfind\s*\(|\bparent\s*\[/i]
            },
            {
              label: "Điều kiện dừng khi số thành phần == k (hoặc đã gộp n − k cạnh)",
              any: ["count", "components", "cum", "tplt", "n - k", "n-k"],
              patterns: [/(?:==|<=|>|!=)\s*k\b/i, /\b(?:so\s*cum|so\s*thanh\s*phan)\b/i]
            },
            {
              label: "Hợp nhất 2 đỉnh chưa liên thông và cập nhật bộ đếm",
              any: ["union(", "hop nhat", "merge(", "count--", "count -=", "components--", "parent["],
              patterns: [/\b(?:union|unite|merge)\s*\(/i, /\b(?:count|comp\w*|cnt)\s*(?:--|-=\s*1|\+\+|\+=\s*1)/i]
            }
          ]
        },
        modelPseudo:
`// Ý tưởng: Dựng đồ thị đầy đủ G (đỉnh = nhà dân, trọng số = khoảng cách Euclid).
// Chạy Kruskal bằng UF và dừng ngay khi số thành phần liên thông == k.
UF uf = new UF(n);
int count = n;
List<Edge> edges = sort(G.edges());
for (Edge e : edges) {
    if (count == k) break;
    int u = e.either(), v = e.other(u);
    if (!uf.connected(u, v)) {
        uf.union(u, v);
        count--;
    }
}
// Đáp số: k thành phần liên thông trong uf.`
      }
    },
    {
      id: "de-s12-4", slot: 12, pts: 1.2,
      level: "Phân tích & Thiết kế (Bài ứng dụng 2)",
      topic: "Thiết kế UniStack bản gốc COS226 f25 (Kéo trùng lên đỉnh trong O(log n) worst-case)",
      type: "design",
      title: "Bài ứng dụng 2: Thiết kế UniStack — push trùng kéo bản cũ lên ĐỈNH trong O(log n) worst-case (COS226 f25)",
      stemHtml: `
        <p>Thiết kế cấu trúc dữ liệu <strong>UniStack</strong> (Bài 4 <em>bài tập tổng hợp.pdf</em> — COS226 f25) chứa <code>String</code> với <code>push(s)</code> và <code>pop()</code>: nếu chuỗi <code>s</code> đang được push <strong>TRÙNG với một chuỗi đã có sẵn trong stack</strong>, thì <strong>bản cũ bị rút khỏi vị trí cũ và đưa lên ĐỈNH stack</strong>!</p>
        <pre class="x-py-box">push("A")→[A] ; push("B")→[B A] ; push("C")→[C B A] ; push("D")→[D C B A]
push("B") → [B D C A]  (size = 4, KHÔNG phải 5! Bản "B" cũ bị gỡ ra và đưa lên đỉnh!)</pre>
        <p><strong>Yêu cầu bắt buộc:</strong> Bộ nhớ <code>O(n)</code>; cả <code>push()</code> và <code>pop()</code> đều <strong>O(log n) trong trường hợp TỒI NHẤT</strong>!</p>
      `,
      step1: {
        pts: 0.3,
        prompt: "Bước 1 — Kết hợp hai CTDL nào để vừa tìm bản cũ trong O(log n) worst-case, vừa XÓA bản cũ giữa ngăn xếp trong O(1)?",
        options: [
          "1 Danh sách liên kết ĐÔI (Doubly-Linked List: có prev & next để gỡ 1 nút bất kỳ giữa danh sách trong O(1)!) + 1 Cây cân bằng TreeMap<String, Node> (Red-Black/AVL) ánh xạ chuỗi s → tham chiếu trực tiếp tới Node của nó trong danh sách!",
          "1 Danh sách liên kết ĐƠN + 1 HashSet<String> (vì HashSet luôn O(1) worst-case)",
          "1 Mảng động ArrayList + tìm kiếm nhị phân",
          "1 Binary Max-Heap + 1 Queue"
        ],
        answer: 0,
        explain: "Tuyệt tác thiết kế CTDL (giống LRU Cache nhưng dùng TreeMap thay HashMap để đảm bảo O(log n) WORST-CASE!): TreeMap tìm tham chiếu Node của s trong O(log n), Doubly-Linked List gỡ Node đó khỏi giữa danh sách trong O(1) và chèn lên đầu (top) trong O(1)!"
      },
      step2: {
        pts: 0.2,
        prompt: "Bước 2 — Độ phức tạp Thời gian xấu nhất & Bộ nhớ của Doubly-Linked List + TreeMap<String, Node>:",
        options: [
          "push: O(n), pop: O(1), RAM: O(n)",
          "push: O(log n) worst-case (tra cứu/cập nhật TreeMap + gỡ/chèn O(1) trên Doubly-Linked List); pop: O(log n) worst-case (gỡ đỉnh O(1) + xóa khỏi TreeMap O(log n)); Bộ nhớ: O(n)",
          "push: O(1) worst-case, pop: O(1) worst-case, RAM: O(n²)",
          "push: O(n log n), pop: O(log n), RAM: O(n)"
        ],
        answer: 1,
        explain: "Cả push lẫn pop đều thực hiện O(1) thao tác con trỏ Doubly-Linked List + tối đa 1–2 thao tác O(log n) worst-case trên TreeMap; tổng bộ nhớ O(n)!"
      },
      step3: {
        pts: 0.3,
        prompt: "Bước 3 — Kiểm chứng ví dụ: Chạy push(A), push(B), push(C), push(A), pop(), push(B), pop(). Ghi các phần tử còn lại từ ĐỈNH xuống ĐÁY (hoặc ghi 1 chuỗi chữ cái):",
        placeholder: "Nhập các chữ cái còn lại từ ĐỈNH xuống ĐÁY",
        grader: { kind: "sequence", mode: "word", expected: ["C"] },
        explain: "[A]→[B,A]→[C,B,A]→push(A):[A,C,B]→pop() trả A còn [C,B]→push(B):[B,C]→pop() trả B còn duy nhất [C]!"
      },
      step4: {
        pts: 0.4,
        prompt: "Bước 4 — Viết Ý tưởng ngắn và Mã giả / Code Java lớp UniStack (Doubly-Linked List + TreeMap/BalancedBST):",
        placeholder: "Khai báo Node { String val; Node prev, next; } (Doubly-Linked List) + TreeMap<String, Node> map; viết push(s) gỡ node cũ đưa lên đỉnh và pop() xóa khỏi cả list lẫn map...",
        pseudoSpec: {
          minLen: 55,
          mustGroups: [
            { label: "Dùng Danh sách liên kết đôi (Doubly-Linked List: prev & next) để gỡ nút giữa O(1)", any: ["doubly", "lien ket doi", "prev", "removeNode", "unlink", "doi"] },
            { label: "Dùng Cây cân bằng (TreeMap / AVL / Red-Black) ánh xạ String → Node", any: ["treemap", "avl", "red-black", "redblack", "can bang", "balanced", "std::map"] },
            { label: "Trong push(s): nếu s đã có trong map thì gỡ nút cũ khỏi vị trí hiện tại rồi đưa lên đỉnh (top/head)", any: ["contains", ".get(", "remove", "unlink", "dinh", "top", "head", "put("] },
            { label: "Trong pop(): lấy nút đỉnh, gỡ khỏi danh sách VÀ xóa khóa khỏi TreeMap", any: ["pop", "delete", "remove(", "erase"] }
          ],
          forbid: [
            {
              patterns: [/\b(?:hashmap|hashset|hashtable|unordered_map)\b/i],
              msg: "HashMap có worst-case O(n), không thỏa yêu cầu O(log n) trong trường hợp TỒI NHẤT — hãy dùng TreeMap / AVL / Red-Black!"
            }
          ]
        },
        modelPseudo:
`// Ý tưởng: Doubly-Linked List (gỡ/chèn đầu O(1)) + TreeMap<String, Node> (tìm/xóa O(log n) worst-case).
class UniStack {
    class Node { String val; Node prev, next; }
    private Node top = null;
    private TreeMap<String, Node> map = new TreeMap<>(); // Red-Black BST

    void push(String s) {
        if (map.containsKey(s)) {
            Node old = map.get(s);   // O(log n) worst-case
            unlink(old);             // gỡ khỏi giữa danh sách đôi O(1)
            addFirst(old);           // đưa lên đỉnh top O(1)
        } else {
            Node x = new Node(s);
            addFirst(x);             // O(1)
            map.put(s, x);           // O(log n) worst-case
        }
    }
    String pop() {
        Node x = top;
        unlink(x);                   // O(1)
        map.remove(x.val);           // O(log n) worst-case
        return x.val;
    }
}`
      }
    },
    {
      id: "de-s12-5", slot: 12, pts: 1.2,
      level: "Phân tích & Thiết kế (Bài ứng dụng 2)",
      topic: "Mạng điệp viên Spy maxDelay / Đường kính cây nhị phân (Đề CK 21-22 C13 & CK 19-20 C5)",
      type: "design",
      title: "Bài ứng dụng 2: Thời gian truyền tin tối đa maxDelay(Spy head) — Đường kính cây (Đề CK 2021–2022)",
      stemHtml: `
        <p>Mạng lưới tình báo tổ chức dạng <strong>cây nhị phân</strong>: mỗi điệp viên <code>class Spy { Spy boss, firstStaff, secondStaff; }</code> chỉ biết 1 cấp trên (<code>boss</code>) và tối đa 2 thuộc cấp. Khi phát tin từ 1 điệp viên bất kỳ, tin lan truyền sang <code>boss</code> và các thuộc cấp mất <strong>1 phút mỗi bước</strong>.</p>
        <p><strong>Yêu cầu (Câu 13 Đề CK 2021–2022 &amp; Câu 5 Đề CK 2019–2020):</strong> Viết hàm <code>long maxDelay(Spy head)</code> trả về <strong>số phút tối đa</strong> để một mẩu tin từ một điệp viên bất kỳ phủ khắp toàn bộ mạng lưới!</p>
      `,
      step1: {
        pts: 0.3,
        prompt: "Bước 1 — Bản chất toán học của maxDelay(head) và thuật toán tối ưu O(N):",
        options: [
          "Mạng lưới là một cây không chu trình ⇒ số phút truyền tin tối đa giữa 2 điệp viên bất kỳ chính là ĐƯỜNG KÍNH CỦA CÂY (số cạnh trên đường đi đơn dài nhất)! Giải trong O(N) bằng 1 lượt DFS hậu thứ tự tính height(u) đồng thời cập nhật diameter = max(diameter, leftH + rightH) — HOẶC chạy 2 lần BFS (từ head tìm đỉnh xa nhất u, rồi từ u tìm đỉnh xa nhất v)!",
          "Chỉ cần trả về chiều cao height(head) từ gốc xuống lá sâu nhất",
          "Chạy Dijkstra từ mọi điệp viên tới mọi điệp viên khác — O(N² log N)",
          "Đếm tổng số điệp viên N − 1"
        ],
        answer: 0,
        explain: "Chiều cao height(head) CHỈ đúng khi đường đi dài nhất đi qua gốc head (sai nếu đường dài nhất nằm hẳn trong 1 cây con!). Đường kính cây có 2 cách chuẩn đều O(N): (1) 1 lượt DFS hậu thứ tự cập nhật ans = max(ans, leftH + rightH), hoặc (2) 2 lần BFS tìm 2 đầu mút xa nhất!"
      },
      step2: {
        pts: 0.2,
        prompt: "Bước 2 — Độ phức tạp Thời gian & Bộ nhớ của thuật toán tìm đường kính cây (DFS 1 lượt hoặc BFS 2 lượt):",
        options: [
          "Thời gian O(N²), Bộ nhớ O(N)",
          "Thời gian Θ(N) (mỗi điệp viên thăm đúng 1–2 lần), Bộ nhớ O(h) = O(N) cho ngăn xếp đệ quy / hàng đợi",
          "Thời gian O(N log N), Bộ nhớ O(1)",
          "Thời gian O(2^N), Bộ nhớ O(N)"
        ],
        answer: 1,
        explain: "Cả DFS 1 lượt lẫn BFS 2 lượt đều thăm mỗi nút số lần hằng số ⇒ Θ(N) thời gian và O(N) bộ nhớ!"
      },
      step3: {
        pts: 0.3,
        prompt: "Bước 3 — Kiểm chứng ví dụ: Gốc head có 2 nhánh: nhánh trái là chuỗi thẳng 3 cạnh (sâu 3), nhánh phải là chuỗi thẳng 2 cạnh (sâu 2). Số phút tối đa maxDelay(head) bằng bao nhiêu?",
        placeholder: "Nhập 1 số nguyên là số phút tối đa",
        grader: { kind: "sequence", mode: "num", expected: [5] },
        explain: "Đường dài nhất đi từ lá sâu nhất nhánh trái lên head (3 bước) rồi xuống lá sâu nhất nhánh phải (2 bước) ⇒ 3 + 2 = 5 phút!"
      },
      step4: {
        pts: 0.4,
        prompt: "Bước 4 — Viết Ý tưởng ngắn và Mã giả / Code Java hàm maxDelay(Spy head) (chấp nhận CẢ DFS tính đường kính LẪN 2 lần BFS):",
        placeholder: "Cách 1 (DFS hậu thứ tự): tính leftH, rightH, cập nhật diameter = max(diameter, leftH + rightH), trả 1 + max(leftH, rightH). Cách 2: BFS 2 lần...",
        pseudoSpec: {
          minLen: 45,
          solutionPaths: [
            {
              name: "DFS 1 lượt tính chiều cao & đường kính cây — Θ(N) (Tối ưu 100%)",
              maxRatio: 1.0,
              mustGroups: [
                { label: "Duyệt đệ quy hậu thứ tự lấy chiều cao 2 nhánh con (firstStaff & secondStaff / left & right)", any: ["firststaff", "secondstaff", "left", "right", "height", "chieu cao", "dfs"] },
                { label: "Cập nhật đường kính tối đa bằng tổng chiều cao hai nhánh con (leftH + rightH)", any: ["max(", "math.max", "diameter", "duong kinh", "ans", "res"], patterns: [/\+|left\w*\s*\+\s*right\w*|h1\s*\+\s*h2/i] },
                { label: "Trả về chiều cao cây con hiện tại = 1 + max(leftH, rightH) cho nút cha", any: ["1 +", "+ 1", "return"] }
              ]
            },
            {
              name: "2 lần BFS tìm hai đỉnh xa nhất — Θ(N) (Tối ưu 100%)",
              maxRatio: 1.0,
              mustGroups: [
                { label: "Chạy BFS lần 1 từ head (qua cả boss, firstStaff, secondStaff) tìm đỉnh u xa nhất", any: ["bfs", "queue", "xa nhat", "farthest"] },
                { label: "Chạy BFS lần 2 từ u tìm khoảng cách xa nhất tới đỉnh v ⇒ đáp số là dist(u, v)", any: ["lan 2", "bfs(", "dist", "khoang cach"] }
              ]
            }
          ]
        },
        modelPseudo:
`// Ý tưởng: maxDelay(head) chính là Đường kính của cây nhị phân (số cạnh trên đường đi dài nhất).
// Dùng 1 lượt DFS hậu thứ tự: Thời gian Θ(N), Bộ nhớ O(h) = O(N).
long ans = 0;
long height(Spy u) {
    if (u == null) return 0;
    long h1 = height(u.firstStaff);
    long h2 = height(u.secondStaff);
    ans = Math.max(ans, h1 + h2);   // đường đi dài nhất đi qua đỉnh u
    return 1 + Math.max(h1, h2);
}
long maxDelay(Spy head) {
    ans = 0;
    height(head);
    return ans;
}`
      }
    },
    {
      id: "de-s12-6", slot: 12, pts: 1.2,
      level: "Phân tích & Thiết kế (Bài ứng dụng 2)",
      topic: "Sliding Window Minimum — Tìm min mọi đoạn liên tiếp dài M (Đề CK 2020–2021 · Câu 8)",
      type: "design",
      title: "Bài ứng dụng 2: Tìm giá trị nhỏ nhất của mọi đoạn con liên tiếp dài M (Đề CK 2020–2021)",
      stemHtml: `
        <p>Cho dãy <code>N</code> số nguyên <code>{a₁, ..., a_N}</code> và số nguyên <code>M ≤ N</code>. Có tất cả <code>N − M + 1</code> đoạn con liên tiếp dài <code>M</code>: <code>{a₁..a_M}, {a₂..a_{M+1}}, ..., {a_{N-M+1}..a_N}</code>.</p>
        <p><strong>Yêu cầu (Câu 8 Đề CK 2020–2021):</strong> Thiết kế thuật toán tìm <strong>giá trị nhỏ nhất của từng đoạn con</strong> trên (Ví dụ gốc: <code>N=5, a=[1, 4, 3, 2, 1], M=3</code> → Kết quả <code>1, 2, 1</code>).</p>
      `,
      step1: {
        pts: 0.3,
        prompt: "Bước 1 — Cấu trúc dữ liệu & Thuật toán đạt thời gian TUYẾN TÍNH O(N) tối ưu nhất:",
        options: [
          "Hàng đợi hai đầu đơn điệu (Monotonic Deque) lưu CHỈ SỐ các phần tử tăng dần theo giá trị: thêm chỉ số i ở cuối sau khi loại các chỉ số có a[back] ≥ a[i]; loại chỉ số đầu nếu đã trượt khỏi cửa sổ (front ≤ i − M); min của cửa sổ hiện tại nằm ngay tại a[deque.peekFirst()] — Θ(N)!",
          "Với mỗi cửa sổ quét lại M phần tử tìm min — Θ(N · M)",
          "Sắp xếp toàn bộ mảng bằng Quicksort — Θ(N log N)",
          "Dùng Stack duy nhất lưu các phần tử"
        ],
        answer: 0,
        explain: "Mỗi chỉ số vào và ra khỏi Deque tối đa 1 lần ⇒ đạt đúng Θ(N)! (Dùng Min-Heap / TreeMap cũng chạy tốt trong O(N log M), nhanh hơn nhiều so với O(N·M))."
      },
      step2: {
        pts: 0.2,
        prompt: "Bước 2 — Độ phức tạp Thời gian & Bộ nhớ của giải pháp Monotonic Deque:",
        options: [
          "Thời gian O(N · M), Bộ nhớ O(1)",
          "Thời gian Θ(N), Bộ nhớ O(M) (Deque chứa tối đa M chỉ số trong cửa sổ hiện tại)",
          "Thời gian O(N log N), Bộ nhớ O(N)",
          "Thời gian O(N²), Bộ nhớ O(M)"
        ],
        answer: 1,
        explain: "Mỗi phần tử được thêm cuối tối đa 1 lần và bỏ đầu/cuối tối đa 1 lần ⇒ Θ(N) thời gian và O(M) bộ nhớ phụ!"
      },
      step3: {
        pts: 0.3,
        prompt: "Bước 3 — Kiểm chứng ví dụ: Cho N = 6, mảng a = [5, 2, 6, 1, 4, 3] và M = 3. Ghi đủ 4 giá trị nhỏ nhất của 4 cửa sổ liên tiếp:",
        placeholder: "Nhập 4 số là min của từng cửa sổ dài 3",
        grader: { kind: "sequence", mode: "num", expected: [2, 1, 1, 1] },
        explain: "[5,2,6]→2; [2,6,1]→1; [6,1,4]→1; [1,4,3]→1 ⇒ [2, 1, 1, 1]."
      },
      step4: {
        pts: 0.4,
        prompt: "Bước 4 — Viết Ý tưởng ngắn và Mã giả / Code Java (Monotonic Deque O(N) đạt 100%; Min-Heap / TreeMap O(N log M) đạt 80%):",
        placeholder: "Dùng Deque<Integer> dq lưu chỉ số: loại chỉ số quá hạn (<= i - M) ở đầu, loại a[dq.peekLast()] >= a[i] ở cuối, thêm i, từ i >= M-1 ghi a[dq.peekFirst()]...",
        pseudoSpec: {
          minLen: 45,
          solutionPaths: [
            {
              name: "Monotonic Deque — Θ(N) (Tối ưu 100%)",
              maxRatio: 1.0,
              mustGroups: [
                { label: "Dùng Deque (ArrayDeque / Hàng đợi hai đầu) lưu chỉ số", any: ["deque", "arraydeque", "hai dau", "dq"] },
                { label: "Loại bỏ chỉ số ở đầu khi đã trượt ra khỏi cửa sổ (≤ i − M)", any: ["i - m", "pollfirst", "removefirst", "popleft", "qua han", "truot"] },
                { label: "Loại bỏ các phần tử ở cuối Deque có giá trị ≥ a[i]", any: ["polllast", "removelast", "pop()", "peeklast", "while"] },
                { label: "Đẩy chỉ số i vào cuối và lấy a[dq.peekFirst()] làm min khi i ≥ M − 1", any: ["peekfirst", "getfirst", "front", "m - 1", "offerlast", "addlast", "push_back"] }
              ]
            },
            {
              name: "PriorityQueue / Min-Heap / TreeMap — O(N log M) (Khá tốt — 80%)",
              maxRatio: 0.8,
              note: "đạt 80% điểm (O(N log M), tốt hơn O(NM)); dùng Monotonic Deque để đạt tối ưu tuyệt đối Θ(N) (100% điểm)!",
              mustGroups: [
                { label: "Dùng PriorityQueue (Min-Heap) hoặc TreeMap quản lý phần tử trong cửa sổ M", any: ["priorityqueue", "heap", "treemap", "minpq", "multiset"] },
                { label: "Loại phần tử hết hạn ra khỏi cửa sổ và lấy phần tử nhỏ nhất hiện tại", any: ["i - m", "poll", "remove", "firstkey", "peek", "min"] }
              ]
            }
          ]
        },
        modelPseudo:
`// Ý tưởng: Dùng Monotonic Deque (ArrayDeque) lưu chỉ số các phần tử tăng dần theo giá trị.
// Thời gian Θ(N), Bộ nhớ phụ O(M).
int[] slidingWindowMin(int[] a, int M) {
    int N = a.length;
    int[] res = new int[N - M + 1];
    Deque<Integer> dq = new ArrayDeque<>();
    for (int i = 0; i < N; i++) {
        while (!dq.isEmpty() && dq.peekFirst() <= i - M) dq.pollFirst();
        while (!dq.isEmpty() && a[dq.peekLast()] >= a[i]) dq.pollLast();
        dq.offerLast(i);
        if (i >= M - 1) res[i - M + 1] = a[dq.peekFirst()];
    }
    return res;
}`
      }
    }
  ];

  // ==========================================================================
  // 6 ĐỀ THI CUỐI KỲ CHUẨN UET (12 CÂU · 10.00 ĐIỂM · MỖI ĐỀ MANG LINH HỒN 1 KỲ THI THẬT!)
  // ==========================================================================
  window.DSA_EXAMS = [
    {
      id: "dde-1",
      code: "Đề 01",
      badge: "Đề 01 · Sát Đề GK 2026 + Đề Cuối Kỳ INT 2024–2025",
      title: "Đề Thi Thử Số 01 — Chuẩn GK 2026 Mở Rộng & Đề INT 2024 (12 Câu)",
      subtitle: "Gồm trọn bộ câu kinh điển GK 2026 (C1–2, 3–4, 5, 7, 8, 9 có SVG) + BST/AVL, Hash M=11 & 2 Bài Ứng Dụng Đề 2024",
      description: "Đề chuẩn nhất để luyện tổng duyệt: kết hợp toàn bộ cấu trúc Đề Giữa Kỳ 2026 với phần BST+AVL, Bảng băm M=11, BFS Quần đảo, 1 triệu thí sinh hạng k và Trực thăng đa căn cứ + thùng xăng (Đề CK1 2024–2025).",
      questionIds: ["de-s1-1", "de-s2-1", "de-s3-1", "de-s4-1", "de-s5-1", "de-s6-1", "de-s7-1", "de-s8-1", "de-s9-1", "de-s10-1", "de-s11-1", "de-s12-1"]
    },
    {
      id: "dde-2",
      code: "Đề 02",
      badge: "Đề 02 · Sát Đề Cuối Kỳ I 2025–2026 (INT 2210)",
      title: "Đề Thi Thử Số 02 — Chuẩn Đề Cuối Kỳ I 2025–2026 (12 Câu)",
      subtitle: "process_data(N), Đảo ngược Queue 1 Stack, Heap [7,6,5,2,4,3], BST 10 khóa, Bellman–Ford & Quân Mã đen ăn quân trắng!",
      description: "Luyện trọn tinh hoa Đề CK1 2025–2026 kết hợp câu Sort mảng ngược / 1 triệu bản ghi GK 2026, Bellman–Ford cạnh âm và bài thiết kế đỉnh cao: Quân Mã đen đi ít bước nhất ăn nhiều điểm nhất (có hình bàn cờ SVG).",
      questionIds: ["de-s1-2", "de-s2-2", "de-s3-2", "de-s4-2", "de-s5-2", "de-s6-2", "de-s7-2", "de-s8-2", "de-s9-2", "de-s10-2", "de-s11-2", "de-s12-2"]
    },
    {
      id: "dde-3",
      code: "Đề 03",
      badge: "Đề 03 · Sát Đề Cuối Kỳ II 2025–2026 + DSA_On_Thi.pdf",
      title: "Đề Thi Thử Số 03 — Chuẩn Đề CK II 2025–2026 & Đề Cương (12 Câu)",
      subtitle: "Function1/2, In BST giảm dần, Partition [40..100], BST xóa 65, Dijkstra A..F (SVG), Network Delay & k-Clustering!",
      description: "Phủ trọn Đề CK2 2025–2026 (Function1/2, Quicksort Partition, BST xóa nút 2 con 65, Dijkstra có sơ đồ đồ thị A..F, Network Delay) cùng bài phân k cụm dân cư kinh điển trong đề cương.",
      questionIds: ["de-s1-3", "de-s2-3", "de-s3-3", "de-s4-3", "de-s5-3", "de-s6-3", "de-s7-3", "de-s8-3", "de-s9-3", "de-s10-3", "de-s11-3", "de-s12-3"]
    },
    {
      id: "dde-4",
      code: "Đề 04",
      badge: "Đề 04 · Sát Đề CK 2022–2023 + UniStack COS226 f25",
      title: "Đề Thi Thử Số 04 — Chuẩn Đề CK 2022–2023 & COS226 (12 Câu)",
      subtitle: "merge(), Floyd phát hiện chu trình O(1), BFS 15 đỉnh G..O (SVG) + Queue Q, Môn tiên quyết UET & UniStack bản gốc!",
      description: "Nổi bật với sơ đồ cây BFS 15 đỉnh G..O hỏi trạng thái hàng đợi Q, bảng 6 môn tiên quyết thật của UET (CTDLGT, TTNT, MMH...) và bài thiết kế UniStack bản gốc COS226 f25 (Doubly-Linked List + TreeMap).",
      questionIds: ["de-s1-4", "de-s2-4", "de-s3-4", "de-s4-4", "de-s5-4", "de-s6-4", "de-s7-4", "de-s8-4", "de-s9-4", "de-s10-4", "de-s11-4", "de-s12-4"]
    },
    {
      id: "dde-5",
      code: "Đề 05",
      badge: "Đề 05 · Sát Đề CK 2021–2022 (Đề dài 14 câu INT)",
      title: "Đề Thi Thử Số 05 — Chuẩn Đề Dài CK 2021–2022 (12 Câu)",
      subtitle: "Bẫy n/=2, Infix→Postfix Ba Lan, BST chữ cái C..E + AVL, Kruskal 16 cạnh, Next Smaller Stack & Điệp viên Spy maxDelay!",
      description: "Chắt lọc tinh túy từ đề thi 4 trang 14 câu nổi tiếng năm 2021–2022: bẫy vòng lặp n/=2, chuyển trung tố sang hậu tố Ba Lan, Kruskal 16 cạnh thập phân, Monotonic Stack 1 triệu phần tử và Đường kính cây mạng điệp viên.",
      questionIds: ["de-s1-5", "de-s2-5", "de-s3-5", "de-s4-5", "de-s5-5", "de-s6-5", "de-s7-5", "de-s8-5", "de-s9-5", "de-s10-5", "de-s11-5", "de-s12-5"]
    },
    {
      id: "dde-6",
      code: "Đề 06",
      badge: "Đề 06 · Tổng Duyệt CK 2020–2021 + COS226 & Samsung Graph",
      title: "Đề Thi Thử Số 06 — Tổng Duyệt Nâng Cao Toàn Chương Trình (12 Câu)",
      subtitle: "Bộ nhớ 64-bit, Mảng dạng núi O(n), Prim 6 đỉnh (SVG), Hash M=11→23, Tournament O(log n) & Sliding Window Min O(N)!",
      description: "Đề tổng duyệt săn điểm A+: kết hợp Đề CK 2020–2021 (Prim có hình 6 đỉnh, điều kiện nhiều MST, Sliding Window Minimum O(N)) với các bài thiết kế kinh điển của COS226 (Mảng dạng núi, Tournament) & Samsung Graph.",
      questionIds: ["de-s1-6", "de-s2-6", "de-s3-6", "de-s4-6", "de-s5-6", "de-s6-6", "de-s7-6", "de-s8-6", "de-s9-6", "de-s10-6", "de-s11-6", "de-s12-6"]
    }
  ];
})();
