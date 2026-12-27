/* ============================================================================
   data/dsa-lectures-1.js — 6 Bài Giảng Chi Tiết CTDL&GT UET (Phần I & Phần II)
   Quy tắc tuyệt đối: ĐẦY ĐỦ MỌI ĐƠN VỊ KIẾN THỨC · MỖI ĐƠN VỊ CÓ 1 VÍ DỤ TRỰC QUAN
   Bám sát 100% Đề cương ôn thi cuối kỳ (DSA_On_Thi.pdf) & Algorithms 4th (Sedgewick)
   ============================================================================ */

window.DSA_LECTURES = [
  // ==========================================================================
  // BÀI 1: PHÂN TÍCH ĐỘ PHỨC TẠP THUẬT TOÁN (THỜI GIAN & BỘ NHỚ 64-BIT)
  // ==========================================================================
  {
    id: "d-b1",
    part: "p1",
    partLabel: "Phần I · Nền tảng & Cấu trúc tuyến tính",
    shortTitle: "Bài 1: Phân tích Độ phức tạp & Bộ nhớ",
    title: "Bài 1: Phân tích Độ phức tạp Thời gian ( ~, O, Ω, Θ ) & Mô hình Bộ nhớ 64-bit",
    tags: ["Chủ đề 1.4", "Chắc chắn ra thi (Câu 1)"],
    duration: "25 phút đọc kỹ",
    html: `
      <h3>1. Mô hình chi phí (Cost Model) &amp; Ký hiệu xấp xỉ Tilde (~)</h3>
      <p>
        Để đánh giá một thuật toán chạy nhanh hay chậm mà <strong>không phụ thuộc vào tốc độ máy tính</strong>, ta chọn một
        <strong>phép toán cơ bản (basic operation)</strong> tốn thời gian nhất (ví dụ: <em>số phép so sánh</em>, <em>số lần truy nhập mảng</em>, <em>số phép nhân</em>, hoặc <em>số lần gọi hàm</em>) rồi đếm số lần nó chạy theo kích thước đầu vào <code class="inline-code">N</code>.
      </p>
      <p>
        <strong>Ký hiệu xấp xỉ <code class="inline-code">~</code> (Tilde notation):</strong> Ta viết <code class="inline-code">f(N) ~ g(N)</code> khi tỉ số <code class="inline-code">f(N) / g(N) → 1</code> khi <code class="inline-code">N → ∞</code>. Nghĩa là <strong>giữ nguyên hệ số bậc cao nhất</strong> và bỏ các số hạng bậc thấp hơn!
      </p>
      <div class="callout callout-tip">
        <div class="callout-title">💡 Ví dụ trực quan 1.1: Rút gọn bằng ký hiệu ~ và đếm truy nhập mảng (Đề CK1 2024–2025)</div>
        <pre class="x-py-box"><span class="x-py-tag">Java / C++ · Hàm merge 2 nửa mảng độ dài N</span>
for (int k = 0; k &lt; N; k++) aux[k] = a[k];       // 2N truy nhập mảng (1 đọc a[k] + 1 ghi aux[k])
int i = 0, j = N/2;
for (int k = 0; k &lt; N; k++) {
    if (i &gt;= N/2)                a[k] = aux[j++]; // 2 truy nhập mảng / vòng
    else if (j &gt;= N)             a[k] = aux[i++]; // 2 truy nhập mảng / vòng
    else if (aux[j] &lt; aux[i])    a[k] = aux[j++]; // 4 truy nhập mảng (2 so sánh + 2 gán)
    else                         a[k] = aux[i++]; // 4 truy nhập mảng
}</pre>
        <div class="table-wrap"><table class="ex-tbl">
          <thead><tr><th>Biểu thức gốc f(N)</th><th>Xấp xỉ ~ (giữ hệ số bậc cao)</th><th>Bậc tăng trưởng (Order of Growth)</th></tr></thead>
          <tbody>
            <tr><td><code>(1/6)N³ − (1/2)N² + (1/3)N</code> (3-SUM)</td><td class="cell-hi"><code>~ (1/6) N³</code></td><td><code>N³</code> (Lập phương)</td></tr>
            <tr><td><code>N(N − 1) / 2</code> (2 vòng lồng tam giác)</td><td class="cell-hi"><code>~ (1/2) N²</code></td><td><code>N²</code> (Bậc hai)</td></tr>
            <tr><td>Hàm <code>merge</code> ở trên: Best case (hết 1 nửa sớm)</td><td><code>2N + 2N = 4N</code> (hoặc <code>~4N</code>)</td><td><code>Θ(N)</code> (Tuyến tính)</td></tr>
            <tr><td>Hàm <code>merge</code> ở trên: Worst case (luôn vào <code>else if</code>)</td><td><code>2N + 4N = 6N</code> (<code>~6N</code>)</td><td><code>Θ(N)</code> (Tuyến tính)</td></tr>
          </tbody>
        </table></div>
      </div>

      <h3>2. Phân biệt chính xác toán học: Big-O (O), Big-Omega (Ω) &amp; Big-Theta (Θ)</h3>
      <p>
        Đề cương môn học nhấn mạnh: <strong>trong bài thi phải hiểu đúng định nghĩa toán học</strong>, không dùng lẫn <code class="inline-code">O</code> thay cho <code class="inline-code">Θ</code>!
      </p>
      <ul>
        <li><strong>Big-Theta <code class="inline-code">Θ(g(N))</code> (Cận chặt — Chính xác bậc tăng trưởng):</strong> <code class="inline-code">f(N)</code> tăng <em>cùng tốc độ</em> với <code class="inline-code">g(N)</code> (bị kẹp cả trên lẫn dưới: <code class="inline-code">c₁·g(N) ≤ f(N) ≤ c₂·g(N)</code> với <code class="inline-code">N ≥ N₀</code>). Dùng để phân loại <strong>bậc tăng trưởng của thuật toán</strong>.</li>
        <li><strong>Big-Oh <code class="inline-code">O(g(N))</code> (Cận trên — "Không lớn hơn"):</strong> <code class="inline-code">f(N) ≤ c·g(N)</code> với <code class="inline-code">N ≥ N₀</code>. Chú ý: <code class="inline-code">2N² + 5N</code> thuộc <code class="inline-code">O(N²)</code> VÀ cũng thuộc <code class="inline-code">O(N³)</code>, <code class="inline-code">O(2ᴺ)</code>!</li>
        <li><strong>Big-Omega <code class="inline-code">Ω(g(N))</code> (Cận dưới — "Không nhỏ hơn"):</strong> <code class="inline-code">f(N) ≥ c·g(N)</code> với <code class="inline-code">N ≥ N₀</code>. Dùng để chứng minh <strong>độ khó tối thiểu của bài toán</strong> (ví dụ: sắp xếp dựa trên so sánh cần ít nhất <code class="inline-code">Ω(N log N)</code>).</li>
      </ul>
      <div class="callout callout-tip">
        <div class="callout-title">💡 Ví dụ trực quan 1.2: Kiểm tra mọi phát biểu đúng cho f(n) = 2n² + 2n + 6 log₂ n (COS226)</div>
        <div class="table-wrap"><table class="ex-tbl">
          <thead><tr><th>Ký hiệu</th><th>Đúng hay Sai?</th><th>Lý do toán học</th></tr></thead>
          <tbody>
            <tr class="row-err"><td><code>O(n)</code>, <code>O(log n)</code></td><td><strong>SAI</strong></td><td><code>2n²</code> lớn hơn hẳn <code>c·n</code> khi <code>n → ∞</code></td></tr>
            <tr class="row-ok"><td><code>O(n²)</code> và <code>O(n³)</code></td><td><strong>ĐÚNG</strong></td><td>Cả <code>n²</code> và <code>n³</code> đều chặn trên được <code>2n² + 2n + 6 log₂ n</code>!</td></tr>
            <tr class="row-ok"><td><code>Ω(log n)</code>, <code>Ω(n)</code>, <code>Ω(n²)</code></td><td><strong>ĐÚNG</strong></td><td>Cả 3 hàm đều nhỏ hơn hoặc bằng <code>c·f(n)</code> (chặn dưới hợp lệ)</td></tr>
            <tr class="row-err"><td><code>Ω(n³)</code></td><td><strong>SAI</strong></td><td><code>2n²</code> không thể lớn hơn <code>c·n³</code> khi <code>n</code> lớn</td></tr>
            <tr class="row-ok"><td><code>Θ(n²)</code> và <code>~ 2n²</code></td><td><strong>ĐÚNG</strong></td><td>Vừa là <code>O(n²)</code> vừa là <code>Ω(n²)</code> — cận chặt duy nhất!</td></tr>
          </tbody>
        </table></div>
      </div>

      <h3>3. 7 Lớp tăng trưởng chuẩn &amp; Công thức đếm vòng lặp hay thi nhất</h3>
      <p>Thứ tự tăng dần tốc độ từ nhanh nhất đến chậm nhất: <code class="inline-code">1 &lt; log N &lt; √N &lt; N &lt; N log N &lt; N² &lt; N³ &lt; 2ᴺ</code>.</p>
      <div class="callout callout-tip">
        <div class="callout-title">💡 Ví dụ trực quan 1.3: 5 mẫu vòng lặp kinh điển (gồm đề CK1 2025–2026 &amp; COS226)</div>
        <div class="table-wrap"><table class="ex-tbl">
          <thead><tr><th>Đoạn mã giả</th><th>Cách tính tay tổng số lần chạy</th><th>Kết quả ~ và Θ</th></tr></thead>
          <tbody>
            <tr>
              <td><code>for (i=1; i&lt;N; i*=2) op();</code> (CK1 25-26)</td>
              <td><code>i = 1, 2, 4, ..., 2^(k-1) &lt; N</code> ⇒ <code>k = ⌈log₂ N⌉</code></td>
              <td class="cell-hi"><code>~ log₂ N</code> · <code>Θ(log N)</code></td>
            </tr>
            <tr>
              <td><code>for (n=N; n&gt;0; n/=2) for (i=0; i&lt;n; i++) sum++;</code></td>
              <td>Tổng chuỗi hình học: <code>N + N/2 + N/4 + ... + 1</code></td>
              <td class="cell-hi"><code>~ 2N</code> · <code>Θ(N)</code> (KHÔNG phải N log N!)</td>
            </tr>
            <tr>
              <td><code>for (i=1; i&lt;N; i*=2) for (j=0; j&lt;N; j++) sum++;</code></td>
              <td>Vòng ngoài <code>log₂ N</code> lần, mỗi lần vòng trong chạy đủ <code>N</code> bước</td>
              <td class="cell-hi"><code>~ N log₂ N</code> · <code>Θ(N log N)</code></td>
            </tr>
            <tr>
              <td><code>for (i=0; i&lt;n*n; i++) for (j=i+1; j&lt;n*n; j++) for (k=1; k&lt;=n*n; k*=2) op();</code></td>
              <td>2 vòng đầu: <code>(n²)(n²−1)/2 ~ ½n⁴</code>; vòng <code>k</code>: <code>log₂(n²) = 2 log₂ n</code>. Nhân lại: <code>½n⁴ · 2 log₂ n</code></td>
              <td class="cell-hi"><code>~ n⁴ log₂ n</code> · <code>Θ(n⁴ log n)</code></td>
            </tr>
            <tr>
              <td><code>for (i=1; i&lt;=n; i++) for (j=n; j&gt;=i; j--) for (k=1; k&lt;=n; k+=n/100) print();</code></td>
              <td>2 vòng đầu: <code>~ ½n²</code>; vòng <code>k</code> bước nhảy <code>n/100</code> chạy đúng <code>100</code> lần!</td>
              <td class="cell-hi"><code>~ 50 n²</code> · <code>Θ(n²)</code></td>
            </tr>
          </tbody>
        </table></div>
      </div>

      <h3>4. Trường hợp Tốt nhất (Best), Trung bình (Average), Tồi nhất (Worst) &amp; Định luật Lũy thừa</h3>
      <p>
        Cùng một thuật toán có thể chạy cực nhanh với dữ liệu này nhưng lại cực chậm với dữ liệu khác. Khi kiểm nghiệm thực tế bằng <strong>Doubling Ratio</strong> (tăng gấp đôi <code class="inline-code">N → 2N</code>), nếu giả thiết <code class="inline-code">T(N) ~ a·Nᵇ</code> thì tỉ số <code class="inline-code">T(2N) / T(N) → 2ᵇ</code> ⇒ suy ra số mũ <code class="inline-code">b = log₂(tỉ số)</code>!
      </p>
      <div class="callout callout-tip">
        <div class="callout-title">💡 Ví dụ trực quan 1.4: Suy ra bậc tăng trưởng từ bảng thời gian chạy thực nghiệm</div>
        <div class="table-wrap"><table class="ex-tbl">
          <thead><tr><th>Kích thước N</th><th>Thời gian T(N) (giây)</th><th>Tỉ số T(N) / T(N/2)</th><th>Suy luận b = log₂(tỉ số)</th></tr></thead>
          <tbody>
            <tr><td>1.000</td><td>0.10 s</td><td>—</td><td>—</td></tr>
            <tr><td>2.000</td><td>0.40 s</td><td><code>4.0</code></td><td><code>log₂(4) = 2</code> ⇒ <code>Θ(N²)</code></td></tr>
            <tr><td>4.000</td><td>1.60 s</td><td><code>4.0</code></td><td>Dự đoán <code>N = 8.000</code> mất <code>1.60 × 4 = 6.40 s</code>!</td></tr>
          </tbody>
        </table></div>
        <p class="ex-note">Nhớ nhanh tỉ số khi gấp đôi N: <strong>×1 → O(1) hoặc O(log N)</strong> · <strong>×2 → O(N) hoặc O(N log N)</strong> · <strong>×4 → O(N²)</strong> · <strong>×8 → O(N³)</strong>.</p>
      </div>

      <h3>5. Phân tích Bộ nhớ — Mô hình 64-bit (Java / Sedgewick) &amp; Bẫy Resizable Array</h3>
      <p>
        Trong đề thi theo chuẩn COS226/Sedgewick, có 2 mức câu hỏi bộ nhớ: (1) Phân loại bậc bộ nhớ (<code>O(1), O(N), O(N²)</code>), và (2) Tính số <strong>byte</strong> xấp xỉ theo mô hình máy 64-bit:
      </p>
      <div class="callout callout-tip">
        <div class="callout-title">💡 Ví dụ trực quan 1.5: Bảng kích thước chuẩn 64-bit &amp; Ví dụ tính bộ nhớ Cây BST + Mảng co giãn</div>
        <div class="ex-row">
          <div class="ex-card">
            <div class="ex-card-title">Quy ước chuẩn 64-bit (Algorithms 4th)</div>
            <table class="ex-tbl">
              <thead><tr><th>Thành phần</th><th>Kích thước</th></tr></thead>
              <tbody>
                <tr><td><code>boolean, byte</code></td><td>1 byte</td></tr>
                <tr><td><code>char, short</code></td><td>2 bytes</td></tr>
                <tr><td><code>int, float</code></td><td>4 bytes</td></tr>
                <tr><td><code>long, double</code></td><td>8 bytes</td></tr>
                <tr><td>Tham chiếu (reference/pointer)</td><td><strong>8 bytes</strong></td></tr>
                <tr><td>Object overhead (đầu đối tượng)</td><td><strong>16 bytes</strong></td></tr>
                <tr><td>Inner class (non-static) extra ref</td><td><strong>+8 bytes</strong></td></tr>
                <tr><td>Array overhead (mảng 1 chiều)</td><td><strong>24 bytes</strong> + kích thước phần tử</td></tr>
                <tr><td>Padding (căn lề bộ nhớ)</td><td>Làm tròn lên <strong>bội của 8 bytes</strong></td></tr>
              </tbody>
            </table>
          </div>
          <div class="ex-card ex-ok">
            <div class="ex-card-title">Áp dụng 2 bài COS226 thật trong tài liệu</div>
            <p style="margin:0.2rem 0;font-size:0.86rem;">
              <strong>1) Một nút <code>Node</code> của BST (inner class)</strong> chứa: <code>key</code> (8B), <code>val</code> (8B), <code>parent</code> (8B), <code>left</code> (8B), <code>right</code> (8B), <code>count</code> (int 4B).<br/>
              ⇒ Tổng 1 Node = 16 (overhead) + 8 (inner class) + 5×8 (5 refs) + 4 (int) + 4 (padding) = <strong>72 bytes</strong> ⇒ Cây n nút dùng <strong>~ 72n bytes</strong> (bậc tuyến tính <code>Θ(n)</code>).<br/><br/>
              <strong>2) Mảng co giãn <code>double[]</code></strong> tăng ×4 khi đầy, giảm ÷2 khi còn <code>1/3</code> dung lượng ⇒ trường hợp xấu nhất mảng chỉ đầy <code>1/3</code> ⇒ dung lượng mảng <code>M = 3n</code> ⇒ <code>3n × 8 bytes = ~24n bytes</code>!
            </p>
          </div>
        </div>
      </div>

      <div class="callout callout-trap">
        <div class="callout-title">⚠️ Bẫy hay gặp ở Bài 1</div>
        <ul style="margin:0.25rem 0 0;padding-left:1.2rem;">
          <li><strong>Quên bỏ qua cấp phát của client:</strong> Khi tính bộ nhớ cấu trúc dữ liệu (như <code>LinearProbingHashST</code>), chỉ tính tham chiếu <code>String</code> (8B mỗi ô mảng), KHÔNG tính nội dung chuỗi <code>String</code> do người dùng truyền vào!</li>
          <li><strong>Nhầm <code>N + N/2 + N/4 + ...</code> thành <code>N log N</code>:</strong> Tổng cấp số nhân công bội <code>1/2</code> hội tụ về <code>~2N = Θ(N)</code>! Chỉ khi vòng trong cố định kích thước <code>N</code> ở mọi tầng thì mới ra <code>N log N</code>.</li>
        </ul>
      </div>
    `,
    minichecks: [
      {
        unit: "Mục 1 · Ký hiệu ~",
        question: "Hàm f(N) = 3N² − 50N + 1200 log₂ N có biểu diễn xấp xỉ tilde (~) nào đúng?",
        options: ["~ N²", "~ 3N²", "~ 3N² − 50N", "~ 1200 log₂ N"],
        answer: 1,
        explain: "Ký hiệu ~ giữ nguyên hệ số bậc cao nhất (3) và bỏ các số hạng bậc thấp hơn ⇒ f(N) ~ 3N²."
      },
      {
        unit: "Mục 2 · O, Ω, Θ",
        question: "Theo định nghĩa toán học chuẩn, với f(n) = 2n² + 5n, phát biểu nào SAI?",
        options: ["f(n) = O(n²)", "f(n) = O(n³)", "f(n) = Ω(n)", "f(n) = Ω(n³)"],
        answer: 3,
        explain: "Ω là cận dưới (f(n) ≥ c·g(n)). Vì 2n² + 5n nhỏ hơn n³ khi n lớn nên không thể thuộc Ω(n³)."
      },
      {
        unit: "Mục 3 · Đếm vòng lặp",
        question: "Đoạn code: for (int n = N; n > 0; n /= 2) for (int i = 0; i < n; i++) sum++; có số lần thực hiện sum++ là:",
        options: ["~ log₂ N", "~ 2N (tuyến tính Θ(N))", "~ N log₂ N", "~ ½ N²"],
        answer: 1,
        explain: "Số lần chạy là N + N/2 + N/4 + ... + 1 ≈ 2N ⇒ bậc tuyến tính Θ(N)."
      },
      {
        unit: "Mục 3 · Vòng lặp nhân đôi",
        question: "Hàm: int i = 1; while (i < N) { count++; i = i * 2; } thực hiện phép nhân bao nhiêu lần?",
        options: ["Θ(1)", "Θ(log N)", "Θ(√N)", "Θ(N)"],
        answer: 1,
        explain: "Sau k bước, i = 2ᵏ ≥ N ⇒ k = ⌈log₂ N⌉ ⇒ Θ(log N) (đề CK1 UET 2025–2026)."
      },
      {
        unit: "Mục 4 · Doubling Ratio",
        question: "Một chương trình chạy với N = 1000 mất 0.2s, với N = 2000 mất 1.6s, với N = 4000 mất 12.8s. Bậc tăng trưởng phù hợp nhất là:",
        options: ["Θ(N)", "Θ(N log N)", "Θ(N²)", "Θ(N³)"],
        answer: 3,
        explain: "Mỗi lần N tăng gấp 2 thì thời gian tăng gấp 8 = 2³ ⇒ bậc lập phương Θ(N³)."
      },
      {
        unit: "Mục 5 · Mô hình bộ nhớ 64-bit",
        question: "Một đối tượng mảng int[] có độ dài N trong Java 64-bit tiêu tốn xấp xỉ bao nhiêu byte?",
        options: ["~ N bytes", "~ 4N bytes", "~ 8N bytes", "~ 16N bytes"],
        answer: 1,
        explain: "Mảng int[] gồm 24 bytes overhead + 4N bytes dữ liệu ⇒ ~4N bytes (mỗi int chiếm 4 bytes)."
      }
    ]
  },

  // ==========================================================================
  // BÀI 2: DANH SÁCH LIÊN KẾT, NGĂN XẾP (STACK) & HÀNG ĐỢI (QUEUE)
  // ==========================================================================
  {
    id: "d-b2",
    part: "p1",
    partLabel: "Phần I · Nền tảng & Cấu trúc tuyến tính",
    shortTitle: "Bài 2: Linked List, Stack & Queue",
    title: "Bài 2: Danh sách liên kết, Ngăn xếp (Stack) & Hàng đợi (Queue)",
    tags: ["Chủ đề 1.3", "Rất hay ra chạy tay & cài đặt"],
    duration: "24 phút đọc kỹ",
    html: `
      <h3>1. Danh sách liên kết đơn (Singly Linked List) — Tư duy con trỏ động</h3>
      <p>
        Khác với mảng nằm liền kề nhau trên RAM, <strong>Danh sách liên kết đơn</strong> gồm các nút <code class="inline-code">Node { Item item; Node next; }</code> nối nhau qua tham chiếu <code class="inline-code">next</code>. Ta chỉ cần giữ tham chiếu <code class="inline-code">first</code> (và có thể thêm <code class="inline-code">last</code> để chèn cuối nhanh <code class="inline-code">O(1)</code>).
      </p>
      <div class="callout callout-tip">
        <div class="callout-title">💡 Ví dụ trực quan 2.1: Thao tác thêm đầu, thêm cuối &amp; xóa nút trên Linked List</div>
        <div class="table-wrap"><table class="ex-tbl">
          <thead><tr><th>Thao tác</th><th>Trạng thái con trỏ (chỉ có <code>first</code>)</th><th>Độ phức tạp</th><th>Lưu ý bắt buộc</th></tr></thead>
          <tbody>
            <tr><td><code>addFirst("X")</code></td><td><code>[X] → [A] → [B] → null</code></td><td class="cell-hi"><code>O(1)</code></td><td>Tạo nút mới, trỏ <code>new.next = first</code> rồi mới gán <code>first = new</code>!</td></tr>
            <tr><td><code>removeFirst()</code></td><td><code>first = first.next</code></td><td class="cell-hi"><code>O(1)</code></td><td>Kiểm tra rỗng; trong Java nên gán phần tử cũ về <code>null</code> tránh loitering</td></tr>
            <tr><td><code>append("Z")</code> (không có <code>last</code>)</td><td>Duyệt <code>cur</code> từ <code>first</code> tới nút có <code>cur.next == null</code></td><td class="cell-dup"><code>O(N)</code></td><td>Nếu duy trì thêm con trỏ <code>last</code> thì <code>append</code> giảm xuống <strong>O(1)</strong>!</td></tr>
            <tr><td><code>deleteLast()</code> (DSLK đơn)</td><td>Duyệt tìm nút đứng <em>trước</em> <code>last</code></td><td class="cell-dup"><code>O(N)</code></td><td>Dù có <code>last</code> vẫn tốn <code>O(N)</code> vì không đi ngược được (muốn <code>O(1)</code> phải dùng DSLK đôi!)</td></tr>
          </tbody>
        </table></div>
      </div>

      <h3>2. Ngăn xếp (Stack — LIFO) &amp; Hàng đợi (Queue — FIFO): API và Quy ước trình bày</h3>
      <ul>
        <li><strong>Stack (LIFO — Vào sau ra trước):</strong> API gồm <code class="inline-code">push(item)</code>, <code class="inline-code">pop()</code>, <code class="inline-code">peek()</code>, <code class="inline-code">isEmpty()</code>, <code class="inline-code">size()</code>. Ví dụ: nút Back trình duyệt, Undo, lời gọi hàm đệ quy.</li>
        <li><strong>Queue (FIFO — Vào trước ra trước):</strong> API gồm <code class="inline-code">enqueue(item)</code> (thêm vào cuối), <code class="inline-code">dequeue()</code> (lấy ở đầu), <code class="inline-code">isEmpty()</code>, <code class="inline-code">size()</code>. Ví dụ: hàng đợi in, duyệt đồ thị BFS.</li>
      </ul>
      <div class="callout callout-tip">
        <div class="callout-title">💡 Ví dụ trực quan 2.2: Chạy tay Queue theo đúng quy ước đề thi UET (CK1 2024–2025)</div>
        <p style="margin:0 0 0.45rem;"><em>Đề bài:</em> Quy ước <strong>bên phải là đầu ra</strong> của Queue. Chạy chuỗi: <code>enqueue(3), dequeue(), isEmpty(), enqueue(2), enqueue(1), dequeue()</code>.</p>
        <div class="table-wrap"><table class="ex-tbl">
          <thead><tr><th>Bước</th><th>Thao tác</th><th>Nội dung Queue (Trái = Vào → Phải = Ra)</th><th>Giá trị trả về</th></tr></thead>
          <tbody>
            <tr><td>1</td><td><code>enqueue(3)</code></td><td><code>[ 3 ]</code></td><td>—</td></tr>
            <tr><td>2</td><td><code>dequeue()</code></td><td><code>[ ]</code></td><td class="cell-hi"><code>3</code></td></tr>
            <tr><td>3</td><td><code>isEmpty()</code></td><td><code>[ ]</code></td><td class="cell-hi"><code>true</code></td></tr>
            <tr><td>4</td><td><code>enqueue(2)</code></td><td><code>[ 2 ]</code></td><td>—</td></tr>
            <tr><td>5</td><td><code>enqueue(1)</code></td><td><code>[ 1, 2 ]</code> (1 vào bên trái, 2 ở đầu ra bên phải!)</td><td>—</td></tr>
            <tr><td>6</td><td><code>dequeue()</code></td><td><code>[ 1 ]</code></td><td class="cell-hi"><code>2</code></td></tr>
          </tbody>
        </table></div>
      </div>

      <h3>3. Cài đặt bằng Mảng co giãn (Resizing Array) — Tại sao nhân đôi &amp; giảm nửa tại 1/4?</h3>
      <p>
        Khi cài Stack/Queue bằng mảng không cố định kích thước:
      </p>
      <ul>
        <li><strong>Nếu chỉ cộng thêm 1 ô mỗi lần đầy:</strong> <code class="inline-code">N</code> lần push phải copy <code class="inline-code">1 + 2 + ... + N ~ ½N²</code> ⇒ cực chậm <code class="inline-code">Θ(N²)</code>!</li>
        <li><strong>Repeated Doubling (Nhân đôi khi đầy):</strong> <code class="inline-code">N</code> lần push chỉ copy tổng <code class="inline-code">1 + 2 + 4 + ... + N &lt; 2N</code> ⇒ chi phí trung bình (<strong>amortized</strong>) mỗi thao tác là <strong>O(1)</strong>, dù <strong>worst-case</strong> 1 bước đơn lẻ có thể tốn <strong>O(N)</strong>!</li>
        <li><strong>Thu nhỏ mảng khi nào?</strong> Nếu giảm nửa ngay khi đầy <code>1/2</code> ⇒ gặp hiện tượng <strong>thrashing</strong> (push-pop liên tiếp ở ranh giới gây resize <code>O(N)</code> mọi bước!). Giải pháp chuẩn: <strong>giảm nửa khi chỉ còn <code>1/4</code> dung lượng</strong> ⇒ mảng luôn đầy từ <code>25%</code> đến <code>100%</code>!</li>
      </ul>
      <div class="callout callout-tip">
        <div class="callout-title">💡 Ví dụ trực quan 2.3: Bảng so sánh cài đặt Stack &amp; Queue (Mảng co giãn vs DSLK đơn)</div>
        <div class="table-wrap"><table class="ex-tbl">
          <thead><tr><th>Tiêu chí</th><th>Danh sách liên kết đơn</th><th>Mảng co giãn (Resizing Array)</th></tr></thead>
          <tbody>
            <tr><td><code>push/pop</code> hoặc <code>enqueue/dequeue</code> (Worst-case)</td><td class="cell-hi"><strong>O(1) đảm bảo tuyệt đối</strong></td><td class="cell-dup"><strong>O(N)</strong> (lúc cấp phát &amp; copy mảng mới)</td></tr>
            <tr><td>Thời gian trung bình (Amortized)</td><td class="cell-hi"><strong>O(1)</strong></td><td class="cell-hi"><strong>O(1)</strong> (thực tế thường nhanh hơn vì cache)</td></tr>
            <tr><td>Bộ nhớ phụ cho <code>N</code> phần tử (64-bit)</td><td><code>~ 40N bytes</code> (mỗi Node tốn 40B, luôn tỷ lệ chặt <code>N</code>)</td><td><code>8N → 32N bytes</code> (tùy độ đầy 25%–100%)</td></tr>
            <tr><td>Cài <strong>Queue</strong> bằng mảng cần chú ý gì?</td><td>Dùng <code>first</code> (xóa đầu) &amp; <code>last</code> (thêm cuối)</td><td>Phải dùng <strong>mảng vòng (circular array)</strong>: <code>tail = (tail + 1) % cap</code>!</td></tr>
          </tbody>
        </table></div>
      </div>

      <h3>4. Ứng dụng kinh điển của Stack &amp; Queue (Rất hay ra thiết kế!)</h3>
      <div class="callout callout-tip">
        <div class="callout-title">💡 Ví dụ trực quan 2.4: Ba bài toán kinh điển — Đảo Queue, Ngoặc hợp lệ &amp; UniStack (COS226)</div>
        <div class="ex-row">
          <div class="ex-card">
            <div class="ex-card-title">1. Đảo ngược Queue q bằng 1 Stack s (CK1 24-25)</div>
            <pre class="x-py-box">while (!q.isEmpty()) s.push(q.dequeue());
while (!s.isEmpty()) q.enqueue(s.pop());</pre>
            <p class="ex-note">Vào Queue <code>[3,2,1]</code> → đổ sang Stack <code>top=3,2,1</code> → đổ lại Queue <code>[1,2,3]</code>! Thời gian <code>Θ(N)</code>, bộ nhớ phụ <code>Θ(N)</code>.</p>
          </div>
          <div class="ex-card ex-ok">
            <div class="ex-card-title">2. Thiết kế UniStack O(log N) (COS226 f25)</div>
            <p style="margin:0.2rem 0;font-size:0.86rem;">
              Yêu cầu: <code>push(s)</code> nếu <code>s</code> đã có trong Stack thì xóa bản cũ rồi đẩy lên đỉnh; <code>push/pop</code> đều <strong>O(log N) worst-case</strong>, bộ nhớ <code>O(N)</code>.<br/>
              <strong>Lời giải tối ưu:</strong> Dùng <strong>Danh sách liên kết đôi (DLL)</strong> làm Stack (để xóa 1 nút bất kỳ khi biết con trỏ tốn <code>O(1)</code>) KẾT HỢP với <strong>Cây đỏ-đen (TreeMap&lt;String, Node&gt;)</strong> ánh xạ chuỗi → con trỏ nút trên DLL (tra cứu/chèn/xóa <code>O(log N)</code> worst-case)!
            </p>
          </div>
        </div>
      </div>

      <div class="callout callout-trap">
        <div class="callout-title">⚠️ 3 Bẫy thực tế từ Đề Giữa Kỳ 2026 về Linked List, Mảng vòng &amp; Kiểm tra ngoặc</div>
        <ul style="margin:0.25rem 0 0;padding-left:1.2rem;">
          <li><strong>Tìm kiếm trên Danh sách liên kết ĐÃ SẮP XẾP TĂNG DẦN (Câu 3 GK 2026):</strong> Tốc độ tăng trung bình vẫn là <strong>tuyến tính Θ(n)</strong> (KHÔNG phải <code>log n</code>!) vì DSLK không hỗ trợ truy nhập ngẫu nhiên <code>a[mid]</code> trong <code>O(1)</code> nên không chạy Binary Search được!</li>
          <li><strong>Queue bằng Mảng vòng vs Mảng tuyến tính (Câu 4 GK 2026):</strong> Mảng vòng (<code>head/tail</code> quay về đầu mảng khi chạm cuối) giúp <strong>tận dụng tối đa không gian mảng đã cấp phát do tái sử dụng các ô đã giải phóng sau Dequeue</strong> mà không phải dịch cả mảng tốn <code>O(N)</code>!</li>
          <li><strong>Kiểm tra biểu thức ngoặc <code>(), [], {}</code> (Câu 5 GK 2026):</strong> Gặp ngoặc mở thì <code>push</code>; gặp ngoặc đóng thì nếu <code>stack.isEmpty()</code> HOẶC đỉnh stack không khớp cặp (hoặc gặp ký tự lạ như <code>'2'</code>) lập tức <code>return false</code>; cuối vòng lặp trả về <code>stack.isEmpty()</code>!</li>
        </ul>
      </div>
    `,
    minichecks: [
      {
        unit: "Mục 1 · DSLK đơn",
        question: "Trong danh sách liên kết đơn có cả hai con trỏ first và last, thao tác nào vẫn tốn thời gian O(N) trong trường hợp xấu nhất?",
        options: ["Thêm vào đầu (addFirst)", "Thêm vào cuối (addLast)", "Xóa ở đầu (removeFirst)", "Xóa ở cuối (removeLast)"],
        answer: 3,
        explain: "Xóa ở cuối cần cập nhật con trỏ next của nút ĐỨNG TRƯỚC last về null, mà DSLK đơn không đi ngược được nên phải duyệt từ đầu mất O(N)."
      },
      {
        unit: "Mục 2 · Stack vs Queue",
        question: "Độ phức tạp thời gian trong trường hợp tồi nhất (worst case) của hàm pop() trên Stack cài bằng danh sách liên kết đơn là bao nhiêu?",
        options: ["Θ(1)", "Θ(log N)", "Θ(N)", "Θ(N log N)"],
        answer: 0,
        explain: "Chỉ cần đọc first.item rồi cập nhật first = first.next — không có vòng lặp hay resize ⇒ Θ(1) tuyệt đối (Đề CK1 2025–2026)."
      },
      {
        unit: "Mục 3 · Resizing Array",
        question: "Vì sao mảng co giãn (Resizing Array) giảm một nửa kích thước khi đầy ≤ 1/4 thay vì ≤ 1/2?",
        options: [
          "Vì ngôn ngữ Java cấm chia đôi ở mức 1/2",
          "Để tránh hiện tượng thrashing: push/pop xen kẽ tại ranh giới gây copy O(N) liên tục",
          "Để giảm bộ nhớ tối đa xuống 0 byte",
          "Để làm worst-case của push() thành O(1)"
        ],
        answer: 1,
        explain: "Nếu thu nhỏ ngay ở 1/2, một chuỗi push-pop-push-pop ở ngưỡng đầy sẽ ép cấp phát lại mảng O(N) ở MỌI bước!"
      },
      {
        unit: "Mục 3 · Queue mảng",
        question: "Khi cài Queue bằng mảng co giãn mà KHÔNG dùng chỉ số vòng (circular array), nhược điểm nghiêm trọng nhất là gì?",
        options: [
          "Không thể lưu được số nguyên âm",
          "Phần đầu mảng sau nhiều lần dequeue bị bỏ trống lãng phí hoặc phải dịch toàn bộ mảng O(N)",
          "Thao tác isEmpty() tốn O(N)",
          "Queue bị biến thành Stack"
        ],
        answer: 1,
        explain: "Dùng mảng vòng (head = (head+1)%cap, tail = (tail+1)%cap) giúp tái sử dụng vùng đầu mảng với chi phí O(1) mà không cần dịch phần tử."
      },
      {
        unit: "Mục 4 · Ứng dụng Stack/Queue",
        question: "Thuật toán 2-Stack của Dijkstra để tính giá trị biểu thức số học có đủ ngoặc, như ((1 + (2 * 3))), lưu gì trong hai ngăn xếp?",
        options: [
          "1 Stack lưu số chẵn, 1 Stack lưu số lẻ",
          "1 Stack lưu toán hạng (giá trị số), 1 Stack lưu toán tử (+, −, *, /)",
          "Cả 2 Stack đều lưu dấu ngoặc",
          "1 Stack lưu kết quả trung bình, 1 Stack lưu giá trị lớn nhất"
        ],
        answer: 1,
        explain: "Gặp số đẩy vào Value Stack, gặp toán tử đẩy vào Operator Stack, gặp dấu ')' thì pop 1 toán tử và 2 toán hạng để tính rồi đẩy kết quả lại vào Value Stack."
      }
    ]
  },

  // ==========================================================================
  // BÀI 3: UNION-FIND (DISJOINT SETS — BỔ TRỢ QUAN TRỌNG CHO KRUSKAL & ỨNG DỤNG)
  // ==========================================================================
  {
    id: "d-b3",
    part: "p1",
    partLabel: "Phần I · Nền tảng & Cấu trúc tuyến tính",
    shortTitle: "Bài 3: Union-Find (Tập hợp rời nhau)",
    title: "Bài 3: Cấu trúc Union-Find (Disjoint Sets) — Trợ thủ đắc lực cho Kruskal & Ứng dụng",
    tags: ["Chủ đề 1.1", "Được dùng tự do trong bài thi ứng dụng"],
    duration: "15 phút đọc kỹ",
    html: `
      <div class="callout callout-info">
        <div class="callout-title">📌 Ghi chú từ Đề cương ôn thi (DSA_On_Thi.pdf)</div>
        <p style="margin:0;">Union-Find (<code>UF</code>) <strong>không bắt buộc kiểm tra cài đặt chi tiết</strong> khi thi cuối kỳ, NHƯNG bạn <strong>được phép gọi trực tiếp thư viện <code>UF</code></strong> trong các bài toán ứng dụng (như thuật toán Kruskal, chia k cụm dân cư, kiểm tra liên thông động) để ăn trọn điểm tối ưu!</p>
      </div>

      <h3>1. Bài toán Liên thông động (Dynamic Connectivity) &amp; API của Union-Find</h3>
      <p>Cho <code class="inline-code">N</code> đối tượng đánh số <code class="inline-code">0 .. N−1</code>, hỗ trợ hai thao tác cực nhanh:</p>
      <ul>
        <li><code class="inline-code">union(p, q)</code>: Gộp tập hợp chứa <code class="inline-code">p</code> và tập hợp chứa <code class="inline-code">q</code> thành một thành phần liên thông.</li>
        <li><code class="inline-code">connected(p, q)</code> (hay <code class="inline-code">find(p) == find(q)</code>): Kiểm tra <code class="inline-code">p</code> và <code class="inline-code">q</code> có cùng tập hợp không.</li>
      </ul>
      <div class="callout callout-tip">
        <div class="callout-title">💡 Ví dụ trực quan 3.1: Phân biệt 4 phiên bản Union-Find trên cùng 1 bảng</div>
        <div class="table-wrap"><table class="ex-tbl">
          <thead><tr><th>Phiên bản</th><th>Ý tưởng cài đặt</th><th>Khởi tạo</th><th>union(p,q)</th><th>connected(p,q)</th></tr></thead>
          <tbody>
            <tr><td><strong>Quick-Find</strong></td><td>Mảng <code>id[]</code>: cùng tập ⇔ cùng <code>id[i]</code>. Khi <code>union</code> phải quét cả mảng đổi id!</td><td><code>O(N)</code></td><td class="cell-dup"><code>O(N)</code> (tốn <code>O(N²)</code> cho N lệnh!)</td><td class="cell-hi"><code>O(1)</code></td></tr>
            <tr><td><strong>Quick-Union</strong></td><td><code>id[i]</code> trỏ tới <strong>cha</strong> (cây); <code>union</code> gắn gốc cây này vào gốc cây kia.</td><td><code>O(N)</code></td><td><code>O(N)</code> (cây có thể suy biến thẳng!)</td><td><code>O(N)</code></td></tr>
            <tr class="row-ok"><td><strong>Weighted Quick-Union</strong></td><td>Lưu kích thước <code>sz[]</code>; luôn gắn <strong>cây nhỏ hơn</strong> vào dưới gốc <strong>cây lớn hơn</strong> ⇒ chiều cao <code>≤ log₂ N</code>!</td><td><code>O(N)</code></td><td class="cell-hi"><code>O(log N)</code></td><td class="cell-hi"><code>O(log N)</code></td></tr>
            <tr class="row-ok"><td><strong>Weighted QU + Path Compression</strong></td><td>Khi tìm gốc <code>root(i)</code>, kéo mọi nút đi qua trỏ thẳng lên gốc (hoặc ông nội).</td><td><code>O(N)</code></td><td class="cell-hi"><code>O(α(N)) ≈ O(1)</code></td><td class="cell-hi"><code>O(α(N)) ≈ O(1)</code></td></tr>
          </tbody>
        </table></div>
      </div>

      <h3>2. Chạy tay Weighted Quick-Union &amp; Bẫy Quick-Union không trọng số</h3>
      <div class="callout callout-tip">
        <div class="callout-title">💡 Ví dụ trực quan 3.2: Chuỗi union(0,1), union(0,2), ..., union(0,4) — So sánh cây!</div>
        <div class="ex-row">
          <div class="ex-card ex-err">
            <div class="ex-card-title">Quick-Union thường (gắn gốc p vào gốc q)</div>
            <p style="margin:0.2rem 0;font-size:0.86rem;">
              <code>union(0,1)</code>: 0 → 1.<br/>
              <code>union(0,2)</code>: gốc(0)=1 → 2 (chuỗi <code>0→1→2</code>).<br/>
              <code>union(0,3)</code>: <code>0→1→2→3</code>.<br/>
              <code>union(0,4)</code>: <code>0→1→2→3→4</code> (cây cao <strong>4 = N−1</strong>!).<br/>
              ⇒ Gọi <code>find(0)</code> phải leo <code>Θ(N)</code> bước!
            </p>
          </div>
          <div class="ex-card ex-ok">
            <div class="ex-card-title">Weighted Quick-Union (gắn cây nhỏ vào lớn)</div>
            <p style="margin:0.2rem 0;font-size:0.86rem;">
              <code>union(0,1)</code>: 1 → 0 (sz[0]=2).<br/>
              <code>union(0,2)</code>: cây {2} nhỏ hơn {0,1} ⇒ 2 → 0 (sz[0]=3).<br/>
              <code>union(0,3)</code>: 3 → 0 (sz[0]=4).<br/>
              <code>union(0,4)</code>: 4 → 0 (sz[0]=5, chiều cao chỉ bằng <strong>1</strong>!).<br/>
              ⇒ Gọi <code>find(x)</code> luôn chỉ tốn <strong>≤ log₂ N</strong> bước!
            </p>
          </div>
        </div>
      </div>

      <h3>3. Cách dùng Union-Find trong bài thi ứng dụng (Ví dụ chia k cụm trong DSA_On_Thi.pdf)</h3>
      <div class="callout callout-tip">
        <div class="callout-title">💡 Ví dụ trực quan 3.3: Chia N nhà dân thành k cụm có khoảng cách liên cụm lớn nhất</div>
        <pre class="x-py-box"><span class="x-py-tag">Mã giả chuẩn DSA_On_Thi.pdf</span>
UF uf = new UF(N);
int count = N;                        // Ban đầu mỗi nhà là 1 cụm riêng
List edges = sort(G.edges());         // Sắp xếp cạnh theo khoảng cách tăng dần
for (Edge e : edges) {
    if (count == k) break;            // Đủ đúng k thành phần liên thông thì dừng!
    int u = e.either(), v = e.other(u);
    if (!uf.connected(u, v)) {
        uf.union(u, v);
        count--;
    }
}</pre>
      </div>
    `,
    minichecks: [
      {
        unit: "Mục 1 · Quick-Find vs Weighted QU",
        question: "Thực hiện N phép union() bằng Quick-Find trên N phần tử tốn thời gian tồi nhất là bao nhiêu?",
        options: ["Θ(N)", "Θ(N log N)", "Θ(N²)", "Θ(log N)"],
        answer: 2,
        explain: "Mỗi lệnh union() của Quick-Find quét toàn bộ mảng mất Θ(N) ⇒ N lệnh mất Θ(N²)."
      },
      {
        unit: "Mục 2 · Chiều cao Weighted QU",
        question: "Chiều cao tối đa của một cây trong Weighted Quick-Union chứa N phần tử là bao nhiêu?",
        options: ["1", "⌊log₂ N⌋", "√N", "N − 1"],
        answer: 1,
        explain: "Độ sâu của một nút chỉ tăng thêm 1 khi cây chứa nó bị gộp vào cây lớn hơn hoặc bằng nó ⇒ kích thước cây ít nhất nhân đôi ⇒ tối đa ⌊log₂ N⌋ lần."
      },
      {
        unit: "Mục 3 · Ứng dụng k-clustering",
        question: "Dùng Kruskal + Union-Find để chia N điểm thành k cụm (k < N), ta cần thực hiện bao nhiêu lần uf.union() thành công?",
        options: ["k lần", "k − 1 lần", "N − k lần", "N − 1 lần"],
        answer: 2,
        explain: "Ban đầu có N thành phần liên thông; mỗi lần union 2 thành phần khác nhau làm giảm đi 1 ⇒ để còn đúng k cụm cần N − k lần gộp!"
      }
    ]
  },

  // ==========================================================================
  // BÀI 4: CÁC THUẬT TOÁN SẮP XẾP SƠ CẤP & TRÁO NGẪU NHIÊN
  // ==========================================================================
  {
    id: "d-b4",
    part: "p2",
    partLabel: "Phần II · Sắp xếp & Hàng đợi ưu tiên",
    shortTitle: "Bài 4: Selection, Insertion, Shell & Shuffle",
    title: "Bài 4: Sắp xếp Sơ cấp (Selection, Insertion, Shellsort), Tiêu chí Stable/In-place & Knuth Shuffle",
    tags: ["Chủ đề 2.1", "Chạy tay & chọn thuật toán theo dữ liệu"],
    duration: "25 phút đọc kỹ",
    html: `
      <h3>1. Hai tiêu chí vàng: Sắp xếp tại chỗ (In-place) &amp; Ổn định (Stable)</h3>
      <ul>
        <li><strong>Tại chỗ (In-place):</strong> Chỉ dùng bộ nhớ phụ hằng số <code class="inline-code">O(1)</code> (hoặc <code>O(log N)</code> cho ngăn xếp đệ quy nếu xét rộng; theo Sedgewick chuẩn in-place là <code>O(1)</code> phụ trợ, trừ Quicksort dùng <code>O(log N)</code> stack vẫn được xếp vào in-place, còn <strong>Mergesort KHÔNG in-place</strong> vì cần mảng phụ <code>aux[N]</code>!).</li>
        <li><strong>Ổn định (Stable):</strong> Nếu hai phần tử có <strong>khóa bằng nhau</strong>, thứ tự xuất hiện tương đối ban đầu của chúng được <strong>giữ nguyên</strong> sau khi sắp xếp. <em>Mẹo nhớ cực nhanh:</em> Thuật toán nào chỉ đổi chỗ phần tử <strong>kề nhau</strong> (hoặc chép từ trái qua phải giữ thứ tự) như Insertion Sort, Mergesort thì <strong>STABLE</strong>; thuật toán nào <strong>nhảy cóc đổi chỗ tầm xa</strong> (long-distance swap) như Selection Sort, Shellsort, Quicksort, Heapsort thì <strong>KHÔNG STABLE</strong>!</li>
      </ul>
      <div class="callout callout-tip">
        <div class="callout-title">💡 Ví dụ trực quan 4.1: Phản ví dụ chứng minh Selection Sort KHÔNG ổn định</div>
        <p style="margin:0 0 0.4rem;">Cho mảng có hai khóa <code>B</code> phân biệt theo thứ tự xuất hiện: <code>[ B₁, B₂, A ]</code>:</p>
        <div class="table-wrap"><table class="ex-tbl">
          <thead><tr><th>Bước</th><th>Trạng thái mảng</th><th>Giải thích</th></tr></thead>
          <tbody>
            <tr><td>Ban đầu</td><td><code>[ B₁, B₂, A ]</code></td><td><code>B₁</code> đứng trước <code>B₂</code></td></tr>
            <tr class="row-err"><td>i = 0: tìm min = A, đổi chỗ <code>a[0] ↔ a[2]</code></td><td><code>[ A, B₂, B₁ ]</code></td><td><strong>B₁ đã bị đẩy ra sau B₂!</strong> ⇒ Selection Sort KHÔNG ổn định!</td></tr>
          </tbody>
        </table></div>
      </div>

      <h3>2. Selection Sort (Sắp xếp chọn) — Vết chạy, Bất biến &amp; Độ phức tạp</h3>
      <p>
        Ở bước <code class="inline-code">i = 0 .. N−1</code>, tìm chỉ số <code class="inline-code">min</code> của phần tử nhỏ nhất trong đoạn <code class="inline-code">a[i .. N−1]</code>, rồi đổi chỗ <code class="inline-code">a[i]</code> với <code class="inline-code">a[min]</code>.
      </p>
      <ul>
        <li><strong>Bất biến (Invariant):</strong> Đoạn bên trái <code class="inline-code">a[0 .. i−1]</code> đã <strong>đứng đúng vị trí cuối cùng</strong> và mọi phần tử bên phải đều <code class="inline-code">≥</code> nó!</li>
        <li><strong>Chi phí:</strong> <strong>LUÔN</strong> thực hiện đúng <code class="inline-code">N(N−1)/2 ~ ½N²</code> phép so sánh (bất kể mảng đã sắp xếp hay chưa!) và chỉ tốn tối đa <strong>N phép đổi chỗ (tuyến tính!)</strong> — cực ít ghi dữ liệu!</li>
      </ul>
      <div class="callout callout-tip">
        <div class="callout-title">💡 Ví dụ trực quan 4.2: Vết chạy Selection Sort trên [ 7, 3, 5, 2, 4 ]</div>
        <div class="table-wrap"><table class="ex-tbl">
          <thead><tr><th>Bước i</th><th>Đoạn tìm min</th><th>min tìm được</th><th>Đổi chỗ</th><th>Mảng sau bước i</th></tr></thead>
          <tbody>
            <tr><td>i = 0</td><td><code>[7, 3, 5, 2, 4]</code></td><td><code>2</code> (idx 3)</td><td><code>7 ↔ 2</code></td><td><code>[ <strong>2</strong> | 3, 5, 7, 4 ]</code></td></tr>
            <tr><td>i = 1</td><td><code>[3, 5, 7, 4]</code></td><td><code>3</code> (idx 1)</td><td><code>3 ↔ 3</code></td><td><code>[ <strong>2, 3</strong> | 5, 7, 4 ]</code></td></tr>
            <tr><td>i = 2</td><td><code>[5, 7, 4]</code></td><td><code>4</code> (idx 4)</td><td><code>5 ↔ 4</code></td><td><code>[ <strong>2, 3, 4</strong> | 7, 5 ]</code></td></tr>
            <tr><td>i = 3</td><td><code>[7, 5]</code></td><td><code>5</code> (idx 4)</td><td><code>7 ↔ 5</code></td><td><code>[ <strong>2, 3, 4, 5</strong> | 7 ]</code></td></tr>
          </tbody>
        </table></div>
      </div>

      <h3>3. Insertion Sort (Sắp xếp chèn) — Ngôi sao của mảng gần sắp xếp!</h3>
      <p>
        Ở bước <code class="inline-code">i = 1 .. N−1</code>, lấy <code class="inline-code">a[i]</code> và liên tục đổi chỗ sang trái chừng nào phần tử bên trái lớn hơn nó (<code class="inline-code">a[j] &lt; a[j−1]</code>).
      </p>
      <ul>
        <li><strong>Bất biến:</strong> Đoạn <code class="inline-code">a[0 .. i]</code> đã <strong>sắp xếp tương đối</strong> với nhau (nhưng CHƯA chắc là vị trí cuối cùng vì bên phải vẫn có thể có phần tử nhỏ hơn!).</li>
        <li><strong>Liên hệ với Số nghịch thế (Inversions):</strong> Một cặp <code class="inline-code">(i, j)</code> với <code class="inline-code">i &lt; j</code> nhưng <code class="inline-code">a[i] &gt; a[j]</code> gọi là 1 nghịch thế. Số lần đổi chỗ của Insertion Sort bằng <strong>ĐÚNG số nghịch thế</strong>!</li>
        <li><strong>Best case (đã sắp xếp hoặc tất cả phần tử bằng nhau):</strong> <code class="inline-code">N − 1</code> so sánh, <strong>0 đổi chỗ ⇒ Θ(N)</strong>!</li>
        <li><strong>Average case (ngẫu nhiên):</strong> <code class="inline-code">~ ¼N²</code> so sánh &amp; <code class="inline-code">~ ¼N²</code> đổi chỗ.</li>
        <li><strong>Worst case (sắp ngược):</strong> <code class="inline-code">~ ½N²</code> so sánh &amp; <code class="inline-code">~ ½N²</code> đổi chỗ (chậm hơn Selection Sort vì đổi chỗ tới <code>½N²</code> lần!).</li>
        <li><strong>Mảng gần sắp xếp (partially sorted — số nghịch thế ≤ c·N):</strong> chạy trong <strong>thời gian tuyến tính Θ(N)</strong>!</li>
      </ul>
      <div class="callout callout-tip">
        <div class="callout-title">💡 Ví dụ trực quan 4.3: Vết chạy Insertion Sort trên [ 7, 3, 5, 2, 4 ] &amp; Bài toán mảng lệch ≤ 10 phần tử (CK1 2025–2026)</div>
        <div class="table-wrap"><table class="ex-tbl">
          <thead><tr><th>Bước i</th><th>Chèn a[i]</th><th>Đổi chỗ kề nhau</th><th>Mảng sau bước i</th></tr></thead>
          <tbody>
            <tr><td>i = 1</td><td><code>3</code></td><td><code>3 ↔ 7</code> (1 lần)</td><td><code>[ <strong>3, 7</strong> | 5, 2, 4 ]</code></td></tr>
            <tr><td>i = 2</td><td><code>5</code></td><td><code>5 ↔ 7</code> (1 lần)</td><td><code>[ <strong>3, 5, 7</strong> | 2, 4 ]</code></td></tr>
            <tr><td>i = 3</td><td><code>2</code></td><td><code>2↔7, 2↔5, 2↔3</code> (3 lần)</td><td><code>[ <strong>2, 3, 5, 7</strong> | 4 ]</code></td></tr>
            <tr><td>i = 4</td><td><code>4</code></td><td><code>4↔7, 4↔5</code> (2 lần)</td><td><code>[ <strong>2, 3, 4, 5, 7</strong> ]</code></td></tr>
          </tbody>
        </table></div>
        <p class="ex-note"><strong>Ứng dụng đề CK1 2025–2026 (Câu 6):</strong> Mảng kích thước N tỷ phần tử đã tăng dần nhưng có <strong>≤ 10 phần tử đặt sai chỗ</strong> ⇒ Số nghịch thế tối đa chỉ <code>≤ 10N</code> ⇒ hoặc dùng <strong>Insertion Sort</strong> (chạy <code>O(N)</code> với hằng số nhỏ vì chỉ tối đa 10 phần tử phải trượt!) hoặc tách 10 phần tử lệch ra sort rồi <code>merge</code> trong <code>O(N)</code>!</p>
      </div>

      <h3>4. Shellsort (Sắp xếp bước nhảy h) &amp; Knuth Shuffle (Tráo bài ngẫu nhiên O(N))</h3>
      <ul>
        <li><strong>Shellsort:</strong> Chạy Insertion Sort với các bước nhảy <code class="inline-code">h</code> giảm dần theo dãy <code class="inline-code">3x + 1</code> (<code>..., 40, 13, 4, 1</code>). Khi <code class="inline-code">h = 1</code>, mảng đã rất gần sắp xếp nên Insertion Sort quét cực nhanh! Worst-case với dãy <code>3x+1</code> là <code class="inline-code">O(N^(3/2))</code>, <strong>in-place</strong>, <strong>KHÔNG stable</strong>.</li>
        <li><strong>Knuth Shuffle (Fisher–Yates):</strong> Duyệt <code class="inline-code">i = 0 .. N−1</code>, chọn số nguyên ngẫu nhiên <code class="inline-code">r</code> đều trong đoạn <code class="inline-code">[0, i]</code> (hoặc <code class="inline-code">[i, N−1]</code>), rồi đổi chỗ <code class="inline-code">a[i] ↔ a[r]</code>. Thời gian <strong>Θ(N)</strong>, bộ nhớ <strong>O(1)</strong>, đảm bảo mọi hoán vị trong <code class="inline-code">N!</code> đều có xác suất đúng <code class="inline-code">1/N!</code>!</li>
      </ul>
      <div class="callout callout-tip">
        <div class="callout-title">💡 Ví dụ trực quan 4.4: Tại sao chọn r trong [0, N−1] ở Knuth Shuffle lại SAI?</div>
        <p style="margin:0;font-size:0.88rem;">
          Nếu mỗi bước chọn <code>r</code> trong cả <code>[0, N−1]</code> thì có <code>Nᴺ</code> nhánh xác suất bằng nhau. Với <code>N = 3</code>: có <code>3³ = 27</code> nhánh chia cho <code>3! = 6</code> hoán vị ⇒ <code>27</code> không chia hết cho <code>6</code> nên xác suất các hoán vị <strong>KHÔNG đều</strong>! Chọn <code>r ∈ [0, i]</code> tạo đúng <code>1 × 2 × ... × N = N!</code> nhánh đều nhau tuyệt đối!
        </p>
      </div>
    `,
    minichecks: [
      {
        unit: "Mục 1 · Tính ổn định (Stable)",
        question: "Thuật toán nào sau đây KHÔNG ổn định (unstable)?",
        options: ["Insertion Sort", "Selection Sort", "Mergesort", "Bubble Sort (đổi chỗ khi a[j] > a[j+1])"],
        answer: 1,
        explain: "Selection Sort đổi chỗ tầm xa giữa a[i] và a[min], có thể làm đảo thứ tự hai khóa bằng nhau (ví dụ [B₁, B₂, A] → [A, B₂, B₁])."
      },
      {
        unit: "Mục 2 · Selection Sort",
        question: "Với một mảng N phần tử ĐÃ ĐƯỢC SẮP XẾP TĂNG DẦN, Selection Sort thực hiện bao nhiêu phép so sánh?",
        options: ["0", "N − 1", "~ ¼ N²", "~ ½ N²"],
        answer: 3,
        explain: "Selection Sort không dừng sớm; nó luôn quét hết phần còn lại để tìm min nên luôn tốn N(N−1)/2 ~ ½N² so sánh ở mọi trường hợp!"
      },
      {
        unit: "Mục 3 · Insertion Sort",
        question: "Với mảng N phần tử ĐÃ SẮP XẾP NGƯỢC (giảm dần), giữa Selection Sort và Insertion Sort thuật toán nào chạy nhanh hơn?",
        options: [
          "Insertion Sort nhanh hơn vì chỉ cần N−1 so sánh",
          "Selection Sort nhanh hơn vì cả hai cùng so sánh ~½N² nhưng Selection chỉ đổi chỗ N lần còn Insertion đổi chỗ ~½N² lần",
          "Hai thuật toán tốn đúng bằng nhau cả so sánh lẫn đổi chỗ",
          "Insertion Sort chạy trong O(N log N)"
        ],
        answer: 1,
        explain: "Đề bài tập 2.1.7 Sedgewick: mảng ngược là worst-case của Insertion Sort (~½N² so sánh + ~½N² đổi chỗ), còn Selection Sort chỉ đổi chỗ đúng N lần!"
      },
      {
        unit: "Mục 3 · Mảng bằng nhau",
        question: "Với mảng N phần tử có TẤT CẢ CÁC KHÓA BẰNG NHAU, Insertion Sort chạy trong thời gian nào?",
        options: ["Θ(1)", "Θ(N) (tuyến tính)", "Θ(N log N)", "Θ(N²)"],
        answer: 1,
        explain: "Ở mỗi bước i, kiểm tra a[i] < a[i−1] ra false ngay lập tức ⇒ chỉ tốn N − 1 phép so sánh và 0 phép đổi chỗ ⇒ Θ(N)!"
      },
      {
        unit: "Mục 4 · Knuth Shuffle",
        question: "Độ phức tạp thời gian và bộ nhớ phụ của thuật toán Knuth Shuffle trên mảng N phần tử là:",
        options: ["Thời gian Θ(N log N), bộ nhớ O(N)", "Thời gian Θ(N), bộ nhớ O(1)", "Thời gian Θ(N²), bộ nhớ O(1)", "Thời gian Θ(N), bộ nhớ O(N)"],
        answer: 1,
        explain: "Knuth Shuffle duyệt 1 vòng từ 0 đến N−1, mỗi bước sinh 1 số ngẫu nhiên r ∈ [0, i] và đổi chỗ tại chỗ ⇒ Θ(N) thời gian, O(1) bộ nhớ phụ."
      }
    ]
  },

  // ==========================================================================
  // BÀI 5: MERGESORT, QUICKSORT, 3-WAY QUICKSORT & CẬN DƯỚI Ω(N log N)
  // ==========================================================================
  {
    id: "d-b5",
    part: "p2",
    partLabel: "Phần II · Sắp xếp & Hàng đợi ưu tiên",
    shortTitle: "Bài 5: Mergesort & Quicksort",
    title: "Bài 5: Mergesort, Quicksort, 3-Way Quicksort, Quickselect & Bảng chọn Thuật toán",
    tags: ["Chủ đề 2.2–2.3", "Trọng tâm nhận diện vết chạy & thi viết"],
    duration: "28 phút đọc kỹ",
    html: `
      <h3>1. Mergesort (Sắp xếp trộn) — Top-down &amp; Bottom-up</h3>
      <p>
        Ý tưởng Chia để trị: chia đôi mảng, sắp xếp đệ quy từng nửa, rồi <strong>trộn (merge)</strong> hai nửa đã sắp xếp vào mảng phụ <code class="inline-code">aux[]</code>.
      </p>
      <ul>
        <li><strong>Số phép so sánh:</strong> Từ <code class="inline-code">½ N log₂ N</code> (tốt nhất — 1 nửa hết trước) đến <code class="inline-code">N log₂ N</code> (xấu nhất) ⇒ <strong>LUÔN đảm bảo Θ(N log N)</strong> ở mọi trường hợp!</li>
        <li><strong>Bộ nhớ phụ:</strong> <strong>Θ(N)</strong> (mảng phụ <code class="inline-code">aux[]</code>) ⇒ <strong>KHÔNG tại chỗ (not in-place)</strong>!</li>
        <li><strong>Tính ổn định:</strong> <strong>CÓ ổn định (Stable)</strong> — nhờ điều kiện khi hai khóa bằng nhau luôn ưu tiên lấy phần tử ở nửa trái (<code class="inline-code">if (aux[j] &lt; aux[i]) lấy j; else lấy i</code>).</li>
        <li><strong>Hai cải tiến thực tế quan trọng:</strong> (1) <em>Cutoff sang Insertion Sort</em> cho mảng con nhỏ (<code>≤ 7..10</code> phần tử); (2) <em>Bỏ qua <code>merge()</code> nếu <code>a[mid] ≤ a[mid+1]</code></em> ⇒ giúp mảng đã sắp xếp chạy chỉ tốn <strong>Θ(N)</strong>!</li>
        <li><strong>Bottom-up Mergesort:</strong> Không dùng đệ quy! Trộn dần các mảng con kích thước <code>sz = 1, 2, 4, 8, ...</code> từ trái sang phải.</li>
      </ul>
      <div class="callout callout-tip">
        <div class="callout-title">💡 Ví dụ trực quan 5.1: Nhận diện vết chạy Top-down vs Bottom-up Mergesort trên 8 phần tử</div>
        <div class="table-wrap"><table class="ex-tbl">
          <thead><tr><th>Thuật toán</th><th>Dấu hiệu nhận diện mảng ở bước trung gian (rất hay ra COS226!)</th></tr></thead>
          <tbody>
            <tr><td><strong>Top-down Mergesort</strong></td><td>Nửa trái <code>a[0..N/2−1]</code> <strong>đã sắp xếp hoàn chỉnh</strong>, trong khi nửa phải <code>a[N/2..N−1]</code> vẫn <strong>chưa đụng tới (y nguyên mảng gốc)</strong>!</td></tr>
            <tr><td><strong>Bottom-up Mergesort</strong></td><td>Cả mảng được chia thành nhiều khối nhỏ bằng nhau (kích thước 2, 4 hoặc 8) và <strong>từng khối đều đã tăng dần cục bộ</strong> từ đầu đến cuối mảng!</td></tr>
          </tbody>
        </table></div>
      </div>

      <h3>2. Quicksort — Phân hoạch Hoare/Sedgewick &amp; Vai trò sống còn của Shuffle</h3>
      <p>
        Chọn phần tử chốt <code class="inline-code">pivot = a[lo]</code>. Con trỏ <code class="inline-code">i</code> chạy từ trái sang tìm phần tử <code class="inline-code">≥ pivot</code>; con trỏ <code class="inline-code">j</code> chạy từ phải sang tìm phần tử <code class="inline-code">≤ pivot</code>. Nếu <code class="inline-code">i &lt; j</code> thì đổi chỗ <code class="inline-code">a[i] ↔ a[j]</code>; khi <code class="inline-code">i ≥ j</code> thì dừng và đổi chỗ chốt <code class="inline-code">a[lo] ↔ a[j]</code>!
      </p>
      <div class="callout callout-tip">
        <div class="callout-title">💡 Ví dụ trực quan 5.2: Chạy tay Phân hoạch Quicksort (Đề CK2 2025–2026)</div>
        <p style="margin:0 0 0.4rem;">Mảng <code>A = [40, 20, 10, 80, 60, 50, 7, 30, 100]</code>, chọn <strong>pivot = A[0] = 40</strong>:</p>
        <div class="table-wrap"><table class="ex-tbl">
          <thead><tr><th>Lần lặp</th><th>Con trỏ i dừng (≥ 40)</th><th>Con trỏ j dừng (≤ 40)</th><th>Hành động</th><th>Trạng thái mảng</th></tr></thead>
          <tbody>
            <tr><td>1</td><td><code>i = 3</code> (<code>80</code>)</td><td><code>j = 7</code> (<code>30</code>)</td><td><code>i &lt; j</code> ⇒ Đổi <code>80 ↔ 30</code></td><td><code>[40, 20, 10, <strong>30</strong>, 60, 50, 7, <strong>80</strong>, 100]</code></td></tr>
            <tr><td>2</td><td><code>i = 4</code> (<code>60</code>)</td><td><code>j = 6</code> (<code>7</code>)</td><td><code>i &lt; j</code> ⇒ Đổi <code>60 ↔ 7</code></td><td><code>[40, 20, 10, 30, <strong>7</strong>, 50, <strong>60</strong>, 80, 100]</code></td></tr>
            <tr><td>3</td><td><code>i = 5</code> (<code>50</code>)</td><td><code>j = 4</code> (<code>7</code>)</td><td><code>i ≥ j</code> ⇒ Dừng! Đổi chốt <code>40 ↔ a[4]=7</code></td><td class="cell-hi"><code>[7, 20, 10, 30, <strong>40</strong>, 50, 60, 80, 100]</code></td></tr>
          </tbody>
        </table></div>
        <p class="ex-note">Kết thúc phân hoạch: chốt <code>40</code> đứng ĐÚNG vị trí cuối cùng (index 4); mọi phần tử bên trái <code>≤ 40</code>, mọi phần tử bên phải <code>≥ 40</code>!</p>
      </div>
      <ul>
        <li><strong>Tại sao PHẢI tráo ngẫu nhiên (Shuffle) trước khi Quicksort?</strong> Nếu không tráo, khi gặp <strong>mảng đã sắp xếp tăng dần hoặc giảm dần</strong>, chốt <code>a[lo]</code> luôn là min/max ⇒ chia lệch <code>0</code> và <code>N−1</code> ⇒ tốn <strong>~ ½N² (Θ(N²))</strong> thời gian và <strong>O(N)</strong> ngăn xếp đệ quy!</li>
        <li><strong>Trung bình (sau khi Shuffle):</strong> <code class="inline-code">~ 2N ln N ≈ 1.39 N log₂ N</code> phép so sánh; thực tế thường <strong>nhanh hơn Mergesort</strong> vì vòng lặp trong cực gọn và không tốn copy mảng phụ!</li>
        <li><strong>Tại sao dừng lại khi gặp khóa BẰNG pivot?</strong> Để tránh rơi vào <code>Θ(N²)</code> khi mảng chứa toàn khóa trùng nhau! (Nếu bỏ qua khóa bằng pivot, tất cả dồn về 1 phía ⇒ chia lệch <code>O(N²)</code>!).</li>
        <li><strong>Thuộc tính:</strong> <strong>In-place</strong> (chỉ dùng <code>O(log N)</code> stack đệ quy trung bình), <strong>KHÔNG ổn định (Unstable)</strong>.</li>
      </ul>

      <h3>3. 3-Way Quicksort (Dijkstra) &amp; Quickselect (Tìm phần tử hạng k trong Θ(N))</h3>
      <ul>
        <li><strong>3-Way Quicksort:</strong> Chia mảng thành 3 vùng: <code class="inline-code">[lo .. lt−1] &lt; v</code>, <code class="inline-code">[lt .. gt] == v</code>, <code class="inline-code">[gt+1 .. hi] &gt; v</code>. Khi mảng có <strong>rất ít khóa phân biệt</strong> (hằng số khóa), chỉ mất <strong>Θ(N) tuyến tính</strong> thay vì <code>N log N</code>!</li>
        <li><strong>Quickselect:</strong> Để tìm phần tử nhỏ/lớn thứ <code class="inline-code">k</code> (ví dụ <em>điểm thi của thí sinh đứng hạng k trong 1 triệu thí sinh — Đề CK1 2024–2025</em>), sau khi phân hoạch tại <code>j</code>, ta <strong>chỉ đệ quy vào ĐÚNG 1 nửa</strong> chứa <code>k</code>! Số phép so sánh trung bình: <code>N + N/2 + N/4 + ... ~ 2N</code> ⇒ <strong>Θ(N) trung bình</strong>! (Chú ý: nếu điểm chỉ nằm trong <code>[0.0 .. 30.0]</code> làm tròn <code>0.1</code> tức chỉ có 301 giá trị, <strong>Counting Sort</strong> chạy <code>Θ(N)</code> cả trường hợp xấu nhất!).</li>
      </ul>
      <div class="callout callout-tip">
        <div class="callout-title">💡 Ví dụ trực quan 5.3: Cận dưới Ω(N log N) &amp; Bảng chọn Thuật toán Sắp xếp theo 5 loại dữ liệu</div>
        <p style="margin:0 0 0.45rem;"><strong>Định lý cận dưới:</strong> Bất kỳ thuật toán sắp xếp nào <em>chỉ dựa vào so sánh cặp khóa</em> đều phải tạo cây quyết định có ít nhất <code>N!</code> lá ⇒ chiều cao tối thiểu <code>log₂(N!) ~ N log₂ N</code> ⇒ cần ít nhất <strong>Ω(N log N)</strong> so sánh ở trường hợp xấu nhất! (Trừ khi không dùng so sánh như Counting Sort, hoặc có giới hạn số khóa phân biệt <code>k</code> hằng số ⇒ chỉ cần <code>O(N log k) = O(N)</code>!)</p>
        <div class="table-wrap"><table class="ex-tbl">
          <thead><tr><th>Đặc điểm dữ liệu đầu vào</th><th>Nên chọn thuật toán nào?</th><th>Lý do ngắn gọn ghi vào bài thi</th></tr></thead>
          <tbody>
            <tr><td>Mảng <strong>đã sắp xếp</strong> hoặc <strong>gần sắp xếp</strong></td><td class="cell-hi"><strong>Insertion Sort</strong></td><td>Chạy tuyến tính <code>Θ(N)</code> (số nghịch thế nhỏ), ổn định, tại chỗ</td></tr>
            <tr><td>Cần <strong>ổn định (Stable)</strong> &amp; đảm bảo <code>O(N log N)</code></td><td class="cell-hi"><strong>Mergesort</strong></td><td>Đảm bảo <code>O(N log N)</code> mọi trường hợp &amp; ổn định (tốn <code>O(N)</code> RAM)</td></tr>
            <tr><td>Dữ liệu ngẫu nhiên lớn, cần <strong>nhanh nhất + ít RAM</strong></td><td class="cell-hi"><strong>Quicksort (có shuffle)</strong></td><td>Nhanh nhất thực tế (<code>~1.39 N log₂ N</code>), tại chỗ (nhưng không ổn định)</td></tr>
            <tr><td>Mảng có <strong>rất ít giá trị khóa phân biệt</strong></td><td class="cell-hi"><strong>3-Way Quicksort</strong> (hoặc Counting Sort)</td><td>Đạt <code>Θ(N)</code> tuyến tính nhờ gom toàn bộ khóa bằng pivot vào giữa</td></tr>
            <tr><td>Cần đảm bảo <code>O(N log N)</code> <strong>worst-case VÀ bộ nhớ O(1)</strong></td><td class="cell-hi"><strong>Heapsort</strong></td><td>Thuật toán duy nhất vừa <code>O(N log N)</code> worst-case vừa <code>O(1)</code> bộ nhớ phụ!</td></tr>
          </tbody>
        </table></div>
      </div>

      <h3>4. Kỹ năng Nhận diện 5 dòng trạng thái trung gian của 5 thuật toán Sắp xếp (Đặc sản đề 2026!)</h3>
      <p>
        Đây là dạng câu hỏi kinh điển xuất hiện trong đề giữa kỳ 2026 &amp; COS226: cho mảng ban đầu và 5 dòng trạng thái ở một bước trung gian, yêu cầu ghép đúng tên 5 thuật toán!
      </p>
      <div class="callout callout-tip">
        <div class="callout-title">💡 Ví dụ trực quan 5.4: Giải mẫu bảng 5 thuật toán Sort trên [6, 2, 8, 4, 1, 7, 3, 5] (Câu 8 Đề GK 2026)</div>
        <div class="table-wrap"><table class="ex-tbl">
          <thead><tr><th>Dòng trung gian</th><th>Mảng 8 số</th><th>Dấu hiệu nhận diện trong 3 giây!</th><th>Thuật toán</th></tr></thead>
          <tbody>
            <tr><td>Ban đầu</td><td><code>6, 2, 8, 4, 1, 7, 3, 5</code></td><td>—</td><td>Gốc</td></tr>
            <tr><td>(1)</td><td><code><strong>1, 2, 4, 6, 8</strong> | 7, 3, 5</code></td><td>5 phần tử đầu sắp tăng <em>tương đối</em> ({6,2,8,4,1} → {1,2,4,6,8}), 3 số cuối y nguyên nhưng có <code>3</code> nhỏ hơn <code>4,6,8</code>!</td><td class="cell-hi"><strong>Insertion Sort</strong></td></tr>
            <tr><td>(2)</td><td><code><strong>1, 2</strong> | 8, 4, 6, 7, 3, 5</code></td><td>2 số đầu là <strong>2 số nhỏ nhất toàn mảng</strong> đã đứng đúng vị trí cuối (đổi <code>6↔1</code>)</td><td class="cell-hi"><strong>Selection Sort</strong></td></tr>
            <tr><td>(3)</td><td><code><strong>2, 6, 4, 8</strong> | 1, 7, 3, 5</code></td><td>Nửa trái đang trộn từng cặp <code>[2,6]</code> &amp; <code>[4,8]</code>, toàn bộ nửa phải <code>1,7,3,5</code> chưa đụng tới!</td><td class="cell-hi"><strong>Mergesort (top-down)</strong></td></tr>
            <tr><td>(4)</td><td><code>3, 2, 5, 4, 1 | <strong>6</strong> | 7, 8</code></td><td>Chốt đầu <code>6</code> đứng đúng vị trí chia đôi: bên trái toàn <code>&lt; 6</code>, bên phải toàn <code>&gt; 6</code>!</td><td class="cell-hi"><strong>Quicksort</strong></td></tr>
            <tr><td>(5)</td><td><code><strong>8</strong>, 5, 7, 4, 1, 6, 3, 2</code></td><td>Thỏa tính chất <strong>Max-Heap</strong>: <code>8 ≥ 5,7</code>; <code>5 ≥ 4,1</code>; <code>7 ≥ 6,3</code>; <code>4 ≥ 2</code>!</td><td class="cell-hi"><strong>Heapsort</strong></td></tr>
          </tbody>
        </table></div>
      </div>
    `,
    minichecks: [
      {
        unit: "Mục 1 · Mergesort",
        question: "Mergesort có phải thuật toán sắp xếp tại chỗ (in-place) không? Lý do?",
        options: [
          "Có, vì chỉ dùng 2 biến chỉ số i và j",
          "Không, vì hàm merge() cần cấp phát mảng phụ aux[] kích thước Θ(N)",
          "Có, nếu dùng phiên bản Bottom-up",
          "Không, vì độ sâu đệ quy là N"
        ],
        answer: 1,
        explain: "Đề CK1 2025–2026 Câu 2d: Mergesort chuẩn KHÔNG phải in-place vì cần mảng phụ kích thước N để trộn hai nửa."
      },
      {
        unit: "Mục 1 · Nhận diện vết chạy",
        question: "Ở bước trung gian của một thuật toán sắp xếp mảng 24 phần tử, ta thấy 12 phần tử đầu đã sắp xếp tăng dần hoàn chỉnh, còn 12 phần tử sau vẫn giữ y nguyên thứ tự ban đầu. Đó là thuật toán nào?",
        options: ["Selection Sort", "Insertion Sort", "Top-down Mergesort", "Heapsort"],
        answer: 2,
        explain: "Top-down Mergesort xử lý xong trọn vẹn nửa trái a[0..mid] trước khi chạm vào nửa phải a[mid+1..hi]!"
      },
      {
        unit: "Mục 2 · Quicksort Worst Case",
        question: "Trường hợp tồi nhất của Quicksort chuẩn (không tráo ngẫu nhiên, chọn pivot = a[lo]) có độ phức tạp bao nhiêu và xảy ra khi nào?",
        options: [
          "Θ(N log N), xảy ra khi mảng ngẫu nhiên",
          "Θ(N²), xảy ra khi mảng đã sắp xếp tăng dần hoặc giảm dần (chia lệch 0 và N−1)",
          "Θ(N²), xảy ra khi mảng có độ dài là số lẻ",
          "Θ(N), xảy ra khi mảng đã sắp xếp"
        ],
        answer: 1,
        explain: "Đề CK1 2025–2026 Câu 2a: Khi mảng đã tăng/giảm sẵn, pivot a[lo] luôn là min/max khiến kích thước bài toán chỉ giảm 1 mỗi bước ⇒ ~½N²."
      },
      {
        unit: "Mục 3 · 3-Way Quicksort & Cận dưới",
        question: "Xét bài toán sắp xếp mảng N phần tử mà các khóa chỉ gồm đúng 4 giá trị phân biệt. Có thể thiết kế thuật toán so sánh chạy không quá 4N phép so sánh trong trường hợp xấu nhất không?",
        options: [
          "Không, vì cận dưới sắp xếp luôn là Ω(N log N)",
          "Có! Vì mỗi phần tử chỉ cần tối đa 2–3 phép so sánh để phân vào đúng 1 trong 4 nhóm (như 3-way partition lặp)",
          "Không, vì tối thiểu phải mất N²/4 phép so sánh",
          "Chỉ làm được nếu N là lũy thừa của 2"
        ],
        answer: 1,
        explain: "Câu Đúng/Sai COS226 f25: Cận dưới Ω(N log N) chỉ đúng khi N khóa phân biệt! Khi chỉ có 4 giá trị, mỗi phần tử chỉ cần ≤ 2 so sánh (cây nhị phân 4 lá) để phân nhóm ⇒ ≤ 2N < 4N!"
      },
      {
        unit: "Mục 3 · Quickselect",
        question: "Để tìm phần tử đứng hạng k trong 1.000.000 số thực (đều phân biệt), thuật toán dựa trên so sánh nào có thời gian chạy trung bình nhanh nhất?",
        options: ["Mergesort rồi lấy a[k−1] — Θ(N log N)", "Insertion Sort — Θ(N²)", "Quickselect (có shuffle) — Θ(N) trung bình", "Binary Search trực tiếp — Θ(log N)"],
        answer: 2,
        explain: "Mảng chưa sắp xếp nên không Binary Search được; Quickselect chỉ đệ quy vào 1 phía chứa k ⇒ ~2N phép so sánh trung bình (Θ(N))."
      }
    ]
  },

  // ==========================================================================
  // BÀI 6: HÀNG ĐỢI ƯU TIÊN (PRIORITY QUEUE), BINARY HEAP & HEAPSORT
  // ==========================================================================
  {
    id: "d-b6",
    part: "p2",
    partLabel: "Phần II · Sắp xếp & Hàng đợi ưu tiên",
    shortTitle: "Bài 6: Priority Queue, Heap & Heapsort",
    title: "Bài 6: Hàng đợi Ưu tiên (Priority Queue), Binary Heap & Thuật toán Heapsort",
    tags: ["Chủ đề 2.4", "Chắc chắn ra chạy tay Insert & DelMax!"],
    duration: "24 phút đọc kỹ",
    html: `
      <h3>1. Hàng đợi ưu tiên (Priority Queue) &amp; Biểu diễn Binary Heap trên mảng</h3>
      <p>
        <strong>Priority Queue (MaxPQ / MinPQ):</strong> Hỗ trợ <code class="inline-code">insert(v)</code> (thêm khóa), <code class="inline-code">delMax()</code> / <code class="inline-code">delMin()</code> (lấy &amp; xóa phần tử lớn/nhỏ nhất), <code class="inline-code">max()</code> / <code class="inline-code">min()</code>.
      </p>
      <p>
        <strong>Binary Max-Heap</strong> là một <strong>cây nhị phân hoàn chỉnh</strong> (lấp đầy từ trên xuống, tầng đáy lấp từ trái sang phải) thỏa mãn tính chất đống: <strong>mọi nút cha đều ≥ cả hai nút con</strong>. Lưu gọn trên mảng 1 chiều <em>không cần con trỏ</em>!
      </p>
      <div class="callout callout-tip">
        <div class="callout-title">💡 Ví dụ trực quan 6.1: Công thức chỉ số mảng (1-indexed chuẩn Sedgewick vs 0-indexed)</div>
        <div class="table-wrap"><table class="ex-tbl">
          <thead><tr><th>Quy ước chỉ số</th><th>Gốc (Max/Min)</th><th>Cha của nút k</th><th>Con trái của k</th><th>Con phải của k</th></tr></thead>
          <tbody>
            <tr class="row-ok"><td><strong>1-indexed</strong> (chuẩn đề UET &amp; Sedgewick: <code>pq[1..N]</code>)</td><td><code>pq[1]</code></td><td class="cell-hi"><code>⌊k / 2⌋</code></td><td class="cell-hi"><code>2k</code></td><td class="cell-hi"><code>2k + 1</code></td></tr>
            <tr><td><strong>0-indexed</strong> (<code>pq[0..N−1]</code>)</td><td><code>pq[0]</code></td><td><code>⌊(k − 1) / 2⌋</code></td><td><code>2k + 1</code></td><td><code>2k + 2</code></td></tr>
          </tbody>
        </table></div>
        <p class="ex-note">Ví dụ mảng 1-indexed <code>[ -, 7, 6, 5, 2, 4, 3 ]</code>: gốc <code>pq[1]=7</code> có con trái <code>pq[2]=6</code> và con phải <code>pq[3]=5</code>; nút <code>pq[2]=6</code> có con <code>pq[4]=2</code> và <code>pq[5]=4</code>; nút <code>pq[3]=5</code> có con trái <code>pq[6]=3</code>.</p>
      </div>

      <h3>2. Hai thao tác cốt lõi: swim(k) khi Insert &amp; sink(k) khi DelMax</h3>
      <ul>
        <li><strong><code class="inline-code">insert(x)</code> + <code class="inline-code">swim(N)</code> (Bơi lên — O(log N)):</strong> Đặt <code>x</code> vào cuối mảng <code>pq[++N] = x</code>. Chừng nào <code>k &gt; 1</code> và <code>pq[k/2] &lt; pq[k]</code> thì đổi chỗ cha với con rồi gán <code>k = k/2</code>. Tối đa <code>1 + ⌊log₂ N⌋</code> phép so sánh!</li>
        <li><strong><code class="inline-code">delMax()</code> + <code class="inline-code">sink(1)</code> (Chìm xuống — O(log N)):</strong> Lấy <code>max = pq[1]</code>; đổi chỗ gốc với phần tử cuối <code>pq[1] ↔ pq[N--]</code>; gọi <code>sink(1)</code>: ở mỗi tầng chọn <strong>đứa con LỚN HƠN</strong> giữa <code>2k</code> và <code>2k+1</code>; nếu cha nhỏ hơn đứa con lớn hơn đó thì đổi chỗ và tụt xuống! Tối đa <code>2 log₂ N</code> phép so sánh!</li>
      </ul>
      <div class="callout callout-tip">
        <div class="callout-title">💡 Ví dụ trực quan 6.2: Chạy tay Insert(8) và DelMax() trên Max-Heap [ 7, 6, 5, 2, 4, 3 ] (Đề CK1 2025–2026)</div>
        <div class="ex-row">
          <div class="ex-card ex-ok">
            <div class="ex-card-title">a) Thêm key 8 vào [ 7, 6, 5, 2, 4, 3 ]</div>
            <table class="ex-tbl">
              <thead><tr><th>Bước</th><th>Thao tác swim()</th><th>Mảng 1-indexed</th></tr></thead>
              <tbody>
                <tr><td>B1</td><td>Gắn <code>8</code> vào cuối (idx 7)</td><td><code>[7, 6, 5, 2, 4, 3, <strong>8</strong>]</code></td></tr>
                <tr><td>B2</td><td>So cha idx 3 (<code>5 &lt; 8</code>) → đổi</td><td><code>[7, 6, <strong>8</strong>, 2, 4, 3, 5]</code></td></tr>
                <tr class="row-ok"><td>B3</td><td>So cha idx 1 (<code>7 &lt; 8</code>) → đổi → Dừng!</td><td><code>[<strong>8</strong>, 6, 7, 2, 4, 3, 5]</code></td></tr>
              </tbody>
            </table>
          </div>
          <div class="ex-card ex-warn">
            <div class="ex-card-title">b) Xóa Max khỏi [ 7, 6, 5, 2, 4, 3 ]</div>
            <table class="ex-tbl">
              <thead><tr><th>Bước</th><th>Thao tác sink()</th><th>Mảng 1-indexed</th></tr></thead>
              <tbody>
                <tr><td>B1</td><td>Đổi gốc <code>7 ↔ 3</code>, bỏ <code>7</code> (còn N=5)</td><td><code>[<strong>3</strong>, 6, 5, 2, 4]</code></td></tr>
                <tr><td>B2</td><td>2 con của <code>3</code> là <code>6</code> và <code>5</code> → chọn lớn hơn <code>6</code> → đổi <code>3 ↔ 6</code></td><td><code>[6, <strong>3</strong>, 5, 2, 4]</code></td></tr>
                <tr class="row-ok"><td>B3</td><td>2 con của <code>3</code> là <code>2</code> và <code>4</code> → chọn lớn hơn <code>4</code> → đổi <code>3 ↔ 4</code> → Dừng!</td><td><code>[6, 4, 5, 2, <strong>3</strong>]</code></td></tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <h3>3. So sánh các cách cài Priority Queue &amp; Xây dựng Heap Bottom-up O(N)</h3>
      <div class="callout callout-tip">
        <div class="callout-title">💡 Ví dụ trực quan 6.3: So sánh Unordered Array vs Ordered Array vs Binary Heap</div>
        <div class="table-wrap"><table class="ex-tbl">
          <thead><tr><th>Cách cài đặt PQ</th><th>insert</th><th>delMax</th><th>max (peek)</th><th>Khi nào nên dùng?</th></tr></thead>
          <tbody>
            <tr><td>Mảng không sắp xếp</td><td class="cell-hi"><code>O(1)</code></td><td class="cell-dup"><code>O(N)</code></td><td><code>O(N)</code></td><td>Rất nhiều <code>insert</code>, cực ít <code>delMax</code>!</td></tr>
            <tr><td>Mảng đã sắp xếp tăng dần</td><td class="cell-dup"><code>O(N)</code></td><td class="cell-hi"><code>O(1)</code></td><td class="cell-hi"><code>O(1)</code></td><td>Rất nhiều <code>max/delMax</code>, cực ít <code>insert</code>!</td></tr>
            <tr class="row-ok"><td><strong>Binary Heap (mảng)</strong></td><td class="cell-hi"><strong>O(log N)</strong></td><td class="cell-hi"><strong>O(log N)</strong></td><td class="cell-hi"><strong>O(1)</strong></td><td>Cân bằng tổng quát (chuẩn mặc định!)</td></tr>
          </tbody>
        </table></div>
      </div>
      <p>
        <strong>Xây dựng Heap từ mảng N phần tử (Bottom-up Heapify):</strong> Gọi <code class="inline-code">sink(k)</code> ngược từ nút trong cuối cùng <code class="inline-code">k = ⌊N/2⌋</code> về <code class="inline-code">1</code>. Vì phần lớn các nút nằm gần đáy (chiều cao nhỏ), tổng chi phí chỉ là <strong>≤ 2N phép so sánh và ≤ N phép đổi chỗ ⇒ Θ(N) tuyến tính</strong> (nhanh hơn nhiều so với gọi <code>insert()</code> N lần tốn <code>Θ(N log N)</code>)!
      </p>

      <h3>4. Thuật toán Heapsort &amp; Ứng dụng Top-M / Running Median</h3>
      <p>
        <strong>Heapsort (2 pha, sắp xếp tăng dần):</strong>
      </p>
      <ol>
        <li><strong>Pha 1 (Heap Construction — O(N)):</strong> Dùng <code>sink(k)</code> từ <code>⌊N/2⌋</code> về <code>1</code> biến mảng thành <strong>Max-Heap</strong>.</li>
        <li><strong>Pha 2 (Sortdown — O(N log N)):</strong> Lặp <code>k = N</code> xuống <code>2</code>: đổi chỗ gốc lớn nhất <code>pq[1] ↔ pq[k]</code> (đẩy max về cuối mảng!), giảm kích thước heap xuống <code>k−1</code> và gọi <code>sink(1)</code>!</li>
      </ol>
      <div class="callout callout-tip">
        <div class="callout-title">💡 Ví dụ trực quan 6.4: Tính chất Heapsort &amp; Bài toán Tìm Top-M / Running Median</div>
        <div class="ex-row">
          <div class="ex-card">
            <div class="ex-card-title">Bản hồ sơ Heapsort (Đề CK1 2025–2026)</div>
            <ul style="margin:0.2rem 0;padding-left:1.1rem;font-size:0.86rem;">
              <li>Thời gian: <strong>Đảm bảo O(N log N) worst-case</strong> (<code>≤ 2N log₂ N</code> so sánh).</li>
              <li>Bộ nhớ phụ: <strong>O(1) — Tại chỗ (In-place)</strong>!</li>
              <li>Ổn định (Stable): <strong>KHÔNG ổn định!</strong> (đổi chỗ gốc với đáy là nhảy tầm xa).</li>
              <li>Nhược điểm thực tế: kém thân thiện cache CPU (nhảy <code>k → 2k</code>) nên thực tế chậm hơn Quicksort.</li>
            </ul>
          </div>
          <div class="ex-card ex-ok">
            <div class="ex-card-title">2 Ứng dụng vàng của Priority Queue</div>
            <p style="margin:0.2rem 0;font-size:0.86rem;">
              <strong>1) Tìm M số LỚN nhất trong luồng N tỷ số:</strong> Dùng <strong>Min-Heap kích thước M</strong>! Đọc từng số: đẩy vào Min-Heap; nếu kích thước <code>&gt; M</code> thì gọi <code>delMin()</code> loại số nhỏ nhất ⇒ thời gian <strong>O(N log M)</strong>, bộ nhớ chỉ <strong>O(M)</strong>!<br/><br/>
              <strong>2) Find the Running Median:</strong> Dùng <strong>2 Heap</strong>: 1 Max-Heap giữ nửa nhỏ, 1 Min-Heap giữ nửa lớn (chênh tối đa 1 phần tử) ⇒ tìm trung vị mỗi bước chỉ tốn <strong>O(1)</strong>, chèn tốn <strong>O(log N)</strong>!
            </p>
          </div>
        </div>
      </div>

      <div class="callout callout-trap">
        <div class="callout-title">⚠️ Bẫy kinh điển COS226 &amp; Đề GK 2026 về Binary Heap!</div>
        <ul style="margin:0.25rem 0 0;padding-left:1.2rem;">
          <li><strong>Bẫy độ sâu:</strong> Trong Max-Heap, nếu <code>x</code> ở độ sâu 2 và <code>y</code> ở độ sâu 4, có CHẮC CHẮN <code>x ≥ y</code> không? <strong>KHÔNG!</strong> Tính chất heap chỉ ràng buộc <strong>cha ≥ con</strong> trên CÙNG một nhánh; hai nhánh khác nhau không ràng buộc thứ tự!</li>
          <li><strong>Bẫy đếm chuỗi các key được SO SÁNH khi <code>swim()</code> (Câu 9 Đề GK 2026):</strong> Cho Max-Heap 11 nút <code>[80, 75, 70, 50, 40, 10, 15, 20, 10, 25, 25]</code>, chèn <code>79</code> vào vị trí <code>#12</code> (con trái của <code>#6 = 10</code>):
            <code>79</code> so sánh <code>#6 (10)</code> → đổi; so sánh <code>#3 (70)</code> → đổi; <strong>và PHẢI so sánh thêm <code>#1 (80)</code> thấy <code>80 ≥ 79</code> rồi mới dừng!</strong>
            ⇒ Thứ tự các key được so sánh là <strong><code>10, 70, 80</code></strong> (rất nhiều bạn quên ghi số dừng <code>80</code>!), mảng kết quả 12 ô: <code>[80, 75, 79, 50, 40, 70, 15, 20, 10, 25, 25, 10]</code>!</li>
        </ul>
      </div>
    `,
    minichecks: [
      {
        unit: "Mục 1 · Chỉ số mảng Heap",
        question: "Trong Binary Heap lưu trên mảng 1-indexed (gốc ở vị trí 1), nút ở chỉ số 6 có nút cha và hai nút con nằm tại các chỉ số nào?",
        options: [
          "Cha = 3; Con = 12 và 13",
          "Cha = 2; Con = 11 và 12",
          "Cha = 3; Con = 11 và 12",
          "Cha = 5; Con = 7 và 8"
        ],
        answer: 0,
        explain: "Với mảng 1-indexed: cha của k là ⌊k/2⌋ = 3; hai con là 2k = 12 và 2k + 1 = 13."
      },
      {
        unit: "Mục 2 · Chạy tay Insert",
        question: "Chèn khóa 10 vào Max-Heap 1-indexed [9, 8, 7, 2, 4, 3]. Mảng thu được sau khi swim() là gì?",
        options: [
          "[10, 9, 8, 7, 2, 4, 3]",
          "[10, 8, 9, 2, 4, 3, 7]",
          "[10, 9, 7, 2, 4, 3, 8]",
          "[9, 8, 10, 2, 4, 3, 7]"
        ],
        answer: 1,
        explain: "Đặt 10 ở idx 7 (con phải của 7 ở idx 3) → đổi 10↔7 ([9,8,10,2,4,3,7]) → đổi 10↔9 ở idx 1 → [10, 8, 9, 2, 4, 3, 7] (Đề CK1 2024–2025)!"
      },
      {
        unit: "Mục 3 · Bottom-up Heapify",
        question: "Xây dựng một Binary Heap từ mảng N phần tử có sẵn bằng vòng lặp sink() từ ⌊N/2⌋ xuống 1 tốn bao nhiêu thời gian?",
        options: ["Θ(log N)", "Θ(N)", "Θ(N log N)", "Θ(N²)"],
        answer: 1,
        explain: "Xây dựng heap theo kiểu bottom-up tốn chưa tới 2N phép so sánh và N phép đổi chỗ ⇒ tuyến tính Θ(N)!"
      },
      {
        unit: "Mục 4 · Heapsort",
        question: "Nhận định nào sau đây ĐÚNG về Heapsort?",
        options: [
          "Ổn định (stable) và tại chỗ (in-place)",
          "KHÔNG ổn định (unstable), tại chỗ O(1) và đảm bảo O(N log N) ở trường hợp xấu nhất",
          "Worst-case là Θ(N²) giống Quicksort",
          "Tốn mảng phụ Θ(N) giống Mergesort"
        ],
        answer: 1,
        explain: "Heapsort là thuật toán duy nhất đảm bảo O(N log N) worst-case lẫn bộ nhớ phụ O(1), nhưng KHÔNG ổn định vì các phép đổi chỗ tầm xa."
      },
      {
        unit: "Mục 4 · Bẫy độ sâu Max-Heap",
        question: "Trong một Max-Heap hợp lệ có ít nhất 16 phần tử phân biệt, gọi x là khóa ở độ sâu 2 và y là khóa ở độ sâu 4. Khẳng định 'chắc chắn x ≥ y' đúng hay sai?",
        options: [
          "Đúng, vì tầng trên luôn lớn hơn mọi phần tử ở tầng dưới",
          "Sai, vì hai nút nằm ở hai nhánh khác nhau không bị ràng buộc thứ tự với nhau",
          "Đúng nếu mảng đã sắp xếp giảm dần",
          "Chỉ sai khi y là phần tử lớn nhất"
        ],
        answer: 1,
        explain: "Câu COS226 f25 kinh điển! Max-Heap chỉ đảm bảo cha ≥ con trên cùng 1 đường từ gốc xuống lá, KHÔNG đảm bảo toàn bộ tầng 2 ≥ tầng 4."
      },
      {
        unit: "Mục 4 · Ứng dụng Top-M",
        question: "Để tìm 100 giao dịch có giá trị LỚN NHẤT từ luồng 1 tỷ giao dịch chỉ với bộ nhớ O(100), ta nên dùng cấu trúc nào?",
        options: [
          "Max-Heap kích thước 100",
          "Min-Heap kích thước 100 (đẩy vào, nếu >100 thì delMin)",
          "Mergesort toàn bộ 1 tỷ giao dịch",
          "Stack kích thước 100"
        ],
        answer: 1,
        explain: "Giữ 100 số lớn nhất cần loại bỏ số NHỎ NHẤT mỗi khi dư ⇒ dùng Min-Heap kích thước M = 100, thời gian O(N log M), bộ nhớ O(M)!"
      }
    ]
  }
];
