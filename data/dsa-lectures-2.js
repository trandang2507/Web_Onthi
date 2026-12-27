/* ============================================================================
   data/dsa-lectures-2.js — 6 Bài Giảng Chi Tiết CTDL&GT UET (Phần III & Phần IV)
   Bài 7: BST · Bài 8: AVL & 2-3/Red-Black · Bài 9: Hash Table
   Bài 10: Đồ thị & DFS/BFS · Bài 11: Digraph & Topological Sort
   Bài 12: MST (Kruskal/Prim), Shortest Paths (Dijkstra/DAG/Bellman-Ford) & Khung 4 bước Ứng dụng
   ============================================================================ */

window.DSA_LECTURES = (window.DSA_LECTURES || []).concat([
  // ==========================================================================
  // BÀI 7: BẢNG TRA CỨU (SYMBOL TABLE) & CÂY TÌM KIẾM NHỊ PHÂN (BST)
  // ==========================================================================
  {
    id: "d-b7",
    part: "p3",
    partLabel: "Phần III · Bảng tra cứu (Cây & Bảng băm)",
    shortTitle: "Bài 7: Bảng tra cứu & Cây BST",
    title: "Bài 7: Bảng tra cứu (Map/Set) & Cây tìm kiếm nhị phân (Binary Search Tree)",
    tags: ["Chủ đề 3.1–3.2", "Chắc chắn ra vẽ cây Insert & Delete!"],
    duration: "26 phút đọc kỹ",
    html: `
      <h3>1. Bảng tra cứu (Symbol Table / Map / Set) &amp; Tính chất Bất biến của BST</h3>
      <p>
        <strong>Symbol Table (Map)</strong> lưu tập các cặp <code class="inline-code">(key, value)</code> với khóa duy nhất (<strong>Set</strong> chỉ lưu <code>key</code>). API cơ bản: <code class="inline-code">put(k, v)</code>, <code class="inline-code">get(k)</code>, <code class="inline-code">delete(k)</code>, <code class="inline-code">contains(k)</code>, <code class="inline-code">size()</code>.
      </p>
      <p>
        <strong>Tính chất bất biến của BST (Symmetric Order):</strong> Với <strong>MỌI</strong> nút <code>x</code>:
        tất cả các khóa trong <strong>toàn bộ cây con trái</strong> đều <strong>&lt; x.key</strong>, và tất cả các khóa trong <strong>toàn bộ cây con phải</strong> đều <strong>&gt; x.key</strong>!
      </p>
      <div class="callout callout-tip">
        <div class="callout-title">💡 Ví dụ trực quan 7.1: Bẫy kiểm tra cây BST hợp lệ (COS226 f24)</div>
        <div class="ex-row">
          <div class="ex-card ex-err">
            <div class="ex-card-title">Cây BẪY — KHÔNG phải BST!</div>
            <pre class="x-py-box">       10
      /  \
     5    15
      \
       12   &lt;-- SAI! 12 &gt; 5 nhưng 12 &gt; 10 (nằm bên trái gốc 10!)</pre>
            <p class="ex-note">Chỉ kiểm tra <code>x.left &lt; x &lt; x.right</code> là <strong>SAI</strong>! Phải truyền cận <code>(min, max)</code> xuống đệ quy hoặc kiểm tra <strong>duyệt Inorder ra dãy tăng dần nghiêm ngặt</strong>!</p>
          </div>
          <div class="ex-card ex-ok">
            <div class="ex-card-title">4 kiểu duyệt cây BST chuẩn</div>
            <ul style="margin:0.2rem 0;padding-left:1.1rem;font-size:0.86rem;">
              <li><strong>Preorder (Gốc → Trái → Phải):</strong> Sao chép / tái tạo đúng hình dạng cây.</li>
              <li><strong>Inorder (Trái → Gốc → Phải):</strong> Cho ra dãy khóa <strong>TĂNG DẦN</strong>! (Muốn in <strong>GIẢM DẦN</strong> như Đề CK1 25-26: duyệt <strong>Phải → Gốc → Trái</strong>!)</li>
              <li><strong>Postorder (Trái → Phải → Gốc):</strong> Xóa cây / tính chiều cao.</li>
              <li><strong>Level-order (theo từng tầng):</strong> Dùng <strong>Queue</strong> (BFS).</li>
            </ul>
          </div>
        </div>
      </div>

      <h3>2. Chạy tay Insert (Chèn) &amp; Search (Tìm kiếm) trên BST</h3>
      <p>
        So sánh khóa <code class="inline-code">k</code> với <code class="inline-code">x.key</code>: nhỏ hơn đi sang trái, lớn hơn đi sang phải, bằng nhau thì cập nhật giá trị; khi gặp <code class="inline-code">null</code> thì tạo nút lá mới tại đúng vị trí đó!
      </p>
      <div class="callout callout-tip">
        <div class="callout-title">💡 Ví dụ trực quan 7.2: Dựng BST từ chuỗi đề thi CK1 UET 2025–2026: [80, 20, 40, 30, 10, 100, 70, 90, 60, 50]</div>
        <pre class="x-py-box">             80
           /    \
         20      100
        /  \     /
      10    40  90
           /  \
         30    70
              /
            60
           /
         50</pre>
        <p class="ex-note">
          • <strong>Inorder (tăng dần):</strong> <code>10, 20, 30, 40, 50, 60, 70, 80, 90, 100</code>.<br/>
          • <strong>Preorder (Gốc–Trái–Phải):</strong> <code>80, 20, 10, 40, 30, 70, 60, 50, 100, 90</code>.<br/>
          • <strong>In giảm dần (Đề CK1 25-26 Câu 4b):</strong> <code>printDesc(x): printDesc(x.right); print(x.key); printDesc(x.left);</code> ⇒ <code>100, 90, 80, ..., 10</code>!
        </p>
      </div>

      <h3>3. Xóa nút trên BST — Hibbard Deletion (3 trường hợp)</h3>
      <p>Khi xóa nút <code class="inline-code">x</code> có khóa <code class="inline-code">k</code>:</p>
      <ul>
        <li><strong>Trường hợp 0 con (nút lá):</strong> Xóa thẳng (trả về <code>null</code>).</li>
        <li><strong>Trường hợp 1 con:</strong> Nối cha của <code>x</code> thẳng tới đứa con duy nhất của <code>x</code>.</li>
        <li><strong>Trường hợp 2 con (Hibbard Deletion):</strong> Tìm <strong>nút kế tiếp (successor)</strong> = <strong>nút trái nhất của cây con phải</strong> (<code>t = min(x.right)</code>) — HOẶC nút phải nhất của cây con trái (<code>max(x.left)</code>). Đưa <code>t</code> lên thế chỗ <code>x</code> và xóa <code>t</code> khỏi cây con phải (vì <code>t</code> không có con trái nên xóa <code>t</code> cực dễ!).</li>
      </ul>
      <div class="callout callout-tip">
        <div class="callout-title">💡 Ví dụ trực quan 7.3: Xóa nút 2 con (khóa 65) — Đề thi CK2 UET 2025–2026</div>
        <p style="margin:0 0 0.4rem;">Giả sử cây con tại <code>65</code> có con trái <code>62</code> (con trái <code>42</code>) và con phải <code>69</code> (con phải <code>80</code>):</p>
        <div class="ex-row">
          <div class="ex-card">
            <div class="ex-card-title">Trước khi xóa 65</div>
            <pre class="x-py-box">      65
     /  \
   62    69
   /       \
  42        80</pre>
          </div>
          <div class="ex-arrow">→</div>
          <div class="ex-card ex-ok">
            <div class="ex-card-title">Sau khi xóa 65 (thay bằng min cây con phải = 69)</div>
            <pre class="x-py-box">      69
     /  \
   62    80
   /</pre>
            <p class="ex-note">Nút trái nhất cây con phải của 65 là <code>69</code> (không có con trái) ⇒ đưa <code>69</code> lên thế <code>65</code>, nối con phải <code>80</code> của <code>69</code> lên!</p>
          </div>
        </div>
      </div>

      <h3>4. Các thao tác có thứ tự trên BST: min, max, floor, ceiling, size, height, rank, select</h3>
      <p>Mỗi nút lưu thêm trường <code class="inline-code">count</code> = số nút trong cây con gốc tại nó ⇒ hỗ trợ mọi truy vấn thứ tự trong <strong>O(h)</strong> (chiều cao cây):</p>
      <div class="callout callout-tip">
        <div class="callout-title">💡 Ví dụ trực quan 7.4: Bảng ý nghĩa &amp; Ví dụ trên cây ở Ví dụ 7.2 ({10,20,30,40,50,60,70,80,90,100})</div>
        <div class="table-wrap"><table class="ex-tbl">
          <thead><tr><th>Thao tác</th><th>Định nghĩa chính xác</th><th>Ví dụ chạy trên tập {10,20,...,100}</th></tr></thead>
          <tbody>
            <tr><td><code>min() / max()</code></td><td>Đi mãi sang trái / đi mãi sang phải</td><td><code>min() = 10</code> · <code>max() = 100</code></td></tr>
            <tr><td><code>floor(k)</code></td><td>Khóa <strong>lớn nhất ≤ k</strong> trong cây</td><td><code>floor(65) = 60</code> · <code>floor(40) = 40</code></td></tr>
            <tr><td><code>ceiling(k)</code></td><td>Khóa <strong>nhỏ nhất ≥ k</strong> trong cây</td><td><code>ceiling(65) = 70</code> · <code>ceiling(40) = 40</code></td></tr>
            <tr><td><code>rank(k)</code></td><td><strong>Số lượng khóa &lt; k</strong> trong cây (0-indexed!)</td><td><code>rank(40) = 3</code> (gồm 10, 20, 30)</td></tr>
            <tr><td><code>select(r)</code></td><td>Khóa có đúng <code>r</code> khóa nhỏ hơn nó (khóa thứ <code>r</code>)</td><td><code>select(3) = 40</code> (ngược lại của <code>rank</code>!)</td></tr>
            <tr><td><code>height()</code></td><td>Độ dài đường dài nhất từ gốc tới lá (<code>-1</code> nếu rỗng, <code>0</code> nếu 1 nút; hoặc đếm số nút tùy quy ước)</td><td>Đường <code>80→20→40→70→60→50</code> có 5 cạnh (6 nút)</td></tr>
          </tbody>
        </table></div>
      </div>

      <h3>5. Điểm yếu chết người của BST thường: Suy biến thành Danh sách liên kết!</h3>
      <p>
        Nếu chèn khóa theo thứ tự <strong>ngẫu nhiên</strong>: chiều cao trung bình <code>~ 1.39 log₂ N</code> ⇒ mọi thao tác <strong>O(log N)</strong>.
        Nhưng nếu chèn khóa theo thứ tự <strong>tăng dần hoặc giảm dần</strong> (vd: <code>10, 20, 30, 40, 50</code>): cây biến thành <strong>cây lệch hoàn toàn (skewed tree)</strong> có chiều cao <code>N − 1</code> ⇒ mọi thao tác tụt xuống <strong>Θ(N) worst-case</strong>! Đó là lý do cần <strong>Cây cân bằng (Bài 8)</strong>.
      </p>
    `,
    minichecks: [
      {
        unit: "Mục 1 · Duyệt BST",
        question: "Để in ra tất cả các khóa của một cây BST theo thứ tự GIẢM DẦN, ta dùng thứ tự duyệt đệ quy nào?",
        options: ["Trái → Gốc → Phải (Inorder)", "Phải → Gốc → Trái (Reverse Inorder)", "Gốc → Trái → Phải (Preorder)", "Trái → Phải → Gốc (Postorder)"],
        answer: 1,
        explain: "Inorder (Trái–Gốc–Phải) cho thứ tự tăng dần; đảo lại Phải–Gốc–Trái cho thứ tự giảm dần trong Θ(N)!"
      },
      {
        unit: "Mục 2 · Đường tìm kiếm hợp lệ",
        question: "Trong một cây BST chứa các số nguyên 1..10, khi tìm kiếm khóa 5, chuỗi khóa nào KHÔNG THỂ là đường đi tìm kiếm hợp lệ? (Sedgewick 3.2.4)",
        options: ["10, 9, 8, 7, 6, 5", "1, 10, 2, 9, 3, 8, 4, 7, 6, 5", "2, 7, 3, 8, 4, 5", "1, 2, 10, 4, 8, 5"],
        answer: 2,
        explain: "Ở chuỗi 2, 7, 3, 8, 4, 5: tại nút 7 ta rẽ TRÁI xuống 3 (mọi nút phía sau PHẢI < 7), nhưng sau đó lại gặp 8 > 7 ⇒ Vô lý!"
      },
      {
        unit: "Mục 3 · Hibbard Deletion",
        question: "Khi xóa một nút x có ĐỦ HAI CON trong cây BST theo Hibbard deletion, nút nào được chọn thay thế vị trí của x?",
        options: [
          "Nút gốc của toàn bộ cây",
          "Nút trái nhất của cây con phải của x (hoặc nút phải nhất của cây con trái)",
          "Nút con trái trực tiếp của x luôn luôn",
          "Nút lá bất kỳ ở tầng sâu nhất"
        ],
        answer: 1,
        explain: "Nút trái nhất của cây con phải là khóa nhỏ nhất lớn hơn x (successor) và chắc chắn không có con trái nên giữ nguyên tính chất BST khi thế chỗ."
      },
      {
        unit: "Mục 4 · rank & select",
        question: "Trên cây BST chứa các khóa {5, 10, 15, 20, 25}, giá trị của rank(18) và floor(18) lần lượt là:",
        options: ["rank = 3, floor = 15", "rank = 2, floor = 15", "rank = 3, floor = 20", "rank = 4, floor = 20"],
        answer: 0,
        explain: "Có 3 khóa nhỏ hơn 18 là {5, 10, 15} nên rank(18) = 3; khóa lớn nhất ≤ 18 là floor(18) = 15."
      },
      {
        unit: "Mục 5 · Worst-case BST",
        question: "Độ phức tạp thời gian trường hợp xấu nhất của thao tác search() trên cây BST thông thường (không tự cân bằng) có N nút là:",
        options: ["Θ(1)", "Θ(log N)", "Θ(N)", "Θ(N log N)"],
        answer: 2,
        explain: "Khi chèn các khóa theo thứ tự tăng/giảm dần, cây suy biến thành đường thẳng cao N ⇒ tìm kiếm mất Θ(N)."
      }
    ]
  },

  // ==========================================================================
  // BÀI 8: CÂY TÌM KIẾM CÂN BẰNG — AVL TREE & 2-3 / LEFT-LEANING RED-BLACK TREE
  // ==========================================================================
  {
    id: "d-b8",
    part: "p3",
    partLabel: "Phần III · Bảng tra cứu (Cây & Bảng băm)",
    shortTitle: "Bài 8: Cây cân bằng (AVL & 2-3 / Red-Black)",
    title: "Bài 8: Cây Tìm Kiếm Cân Bằng — AVL Tree & Cây 2-3 / Red-Black Nghiêng Trái (LLRB)",
    tags: ["Chủ đề 3.3", "Thi viết tự chọn AVL hoặc 2-3/LLRB"],
    duration: "28 phút đọc kỹ",
    html: `
      <div class="callout callout-info">
        <div class="callout-title">📌 Quy định Đề cương ôn thi (DSA_On_Thi.pdf)</div>
        <p style="margin:0;">Khi đề yêu cầu dựng cây cân bằng bằng tay, sinh viên được <strong>tự chọn AVL hoặc 2-3 / Red-Black</strong> (nhớ ghi rõ tên loại cây và vẽ các bước xoay/tách!). Tuy nhiên câu hỏi Đúng/Sai kiểu COS226 hay hỏi cả tính chất <strong>LLRB (đỏ-đen nghiêng trái)</strong> — nên bài này hướng dẫn kỹ CẢ HAI!</p>
      </div>

      <h3>1. Cây AVL — Hệ số cân bằng &amp; 4 Phép xoay (LL, RR, LR, RL)</h3>
      <p>
        <strong>Định nghĩa AVL:</strong> Là BST mà tại MỌI nút <code>x</code>, hiệu chiều cao hai cây con thỏa <code class="inline-code">|BF(x)| = |h(x.left) − h(x.right)| ≤ 1</code>. Chiều cao luôn <code>&lt; 1.44 log₂ N</code> ⇒ mọi thao tác <strong>đảm bảo O(log N) worst-case</strong>!
      </p>
      <div class="callout callout-tip">
        <div class="callout-title">💡 Ví dụ trực quan 8.1: Bảng 4 trường hợp mất cân bằng AVL &amp; Chạy tay trên [30, 10, 20] (LR)</div>
        <div class="table-wrap"><table class="ex-tbl">
          <thead><tr><th>Trường hợp lệch</th><th>Dấu hiệu nút mất cân bằng <code>z</code></th><th>Cách xoay xử lý</th><th>Ví dụ 3 số chèn lần lượt</th></tr></thead>
          <tbody>
            <tr><td><strong>LL</strong> (Trái–Trái)</td><td><code>BF(z) = +2</code>, chèn vào trái của con trái</td><td class="cell-hi"><strong>1 lần Xoay Phải</strong> tại <code>z</code></td><td><code>30, 20, 10</code> → gốc thành <code>20</code></td></tr>
            <tr><td><strong>RR</strong> (Phải–Phải)</td><td><code>BF(z) = −2</code>, chèn vào phải của con phải</td><td class="cell-hi"><strong>1 lần Xoay Trái</strong> tại <code>z</code></td><td><code>10, 20, 30</code> → gốc thành <code>20</code></td></tr>
            <tr><td><strong>LR</strong> (Trái–Phải)</td><td><code>BF(z) = +2</code>, chèn vào <em>phải</em> của con trái <code>y</code></td><td class="cell-dup"><strong>Xoay Trái</strong> tại <code>y</code>, rồi <strong>Xoay Phải</strong> tại <code>z</code></td><td><code>30, 10, 20</code> → xoay trái 10 → <code>30-20-10</code> → xoay phải 30 → gốc <code>20</code>!</td></tr>
            <tr><td><strong>RL</strong> (Phải–Trái)</td><td><code>BF(z) = −2</code>, chèn vào <em>trái</em> của con phải <code>y</code></td><td class="cell-dup"><strong>Xoay Phải</strong> tại <code>y</code>, rồi <strong>Xoay Trái</strong> tại <code>z</code></td><td><code>10, 30, 20</code> → xoay phải 30 → <code>10-20-30</code> → xoay trái 10 → gốc <code>20</code>!</td></tr>
          </tbody>
        </table></div>
      </div>

      <h3>2. Cây 2-3 (2-3 Search Tree) — Dễ vẽ tay nhất khi thi!</h3>
      <p>
        Cho phép mỗi nút chứa <strong>1 khóa (2-node, 2 nhánh con)</strong> hoặc <strong>2 khóa (3-node, 3 nhánh con)</strong>, và <strong>MỌI đường từ gốc tới lá null có độ dài BẰNG NHAU TUYỆT ĐỐI</strong> (cân bằng hoàn hảo!).
      </p>
      <ul>
        <li><strong>Quy tắc chèn:</strong> Tìm xuống nút lá; nếu nút lá là 2-node thì ghép thêm thành 3-node (xong!). Nếu nút lá đã là 3-node thì tạm thành <strong>4-node (3 khóa)</strong> ⇒ <strong>tách đôi 4-node thành hai 2-node và đẩy khóa ở giữa lên nút cha</strong> (lặp lại lên trên nếu cha lại thành 4-node; nếu gốc bị tách thì chiều cao cây tăng thêm 1!).</li>
        <li><strong>Chiều cao cây 2-3:</strong> Từ <code>⌊log₃ N⌋ ≈ 0.63 log₂ N</code> (toàn 3-node) đến <code>⌊log₂ N⌋</code> (toàn 2-node)!</li>
      </ul>
      <div class="callout callout-tip">
        <div class="callout-title">💡 Ví dụ trực quan 8.2: Chạy tay chèn [10, 20, 30, 40, 50] vào Cây 2-3</div>
        <div class="table-wrap"><table class="ex-tbl">
          <thead><tr><th>Chèn khóa</th><th>Trạng thái trung gian</th><th>Kết quả Cây 2-3 cân bằng hoàn hảo</th></tr></thead>
          <tbody>
            <tr><td><code>10</code>, <code>20</code></td><td>Ghép vào 2-node</td><td><code>[10 | 20]</code> (cao 0)</td></tr>
            <tr><td><code>30</code></td><td>Tạo 4-node <code>[10|20|30]</code> → đẩy <code>20</code> lên!</td><td>Gốc <code>[20]</code>, trái <code>[10]</code>, phải <code>[30]</code> (cao 1)</td></tr>
            <tr><td><code>40</code></td><td>Ghép vào lá phải <code>[30]</code></td><td>Gốc <code>[20]</code>, trái <code>[10]</code>, phải <code>[30 | 40]</code></td></tr>
            <tr class="row-ok"><td><code>50</code></td><td>Lá phải thành <code>[30|40|50]</code> → đẩy <code>40</code> lên gốc!</td><td>Gốc <code>[20 | 40]</code>, 3 lá: <code>[10]</code>, <code>[30]</code>, <code>[50]</code> (vẫn cao 1!)</td></tr>
          </tbody>
        </table></div>
      </div>

      <h3>3. Cây Đỏ–Đen nghiêng trái (Left-Leaning Red-Black BST — LLRB)</h3>
      <p>
        Là cách cài <strong>tương đương 1-1 với Cây 2-3</strong> bằng cây nhị phân: một <strong>3-node</strong> <code class="inline-code">[a | b]</code> được biểu diễn bằng nút <code>b</code> nối sang con trái <code>a</code> bằng một <strong>liên kết ĐỎ nghiêng trái</strong>!
      </p>
      <ul>
        <li><strong>3 Bất biến bắt buộc của LLRB:</strong> (1) Mọi liên kết đỏ đều <strong>nghiêng trái</strong> (không có liên kết đỏ sang phải); (2) Không nút nào nối với <strong>2 liên kết đỏ cùng lúc</strong>; (3) <strong>Cân bằng đen hoàn hảo (perfect black balance):</strong> mọi đường từ gốc tới <code>null</code> đi qua <strong>cùng số lượng liên kết ĐEN</strong>!</li>
        <li><strong>Chiều cao LLRB:</strong> Tối đa <strong>2 log₂ N</strong> (trung bình <code>~1.00 log₂ N</code>) ⇒ mọi thao tác <strong>O(log N) worst-case</strong>!</li>
      </ul>
      <div class="callout callout-tip">
        <div class="callout-title">💡 Ví dụ trực quan 8.3: Đúng 3 dòng code cân bằng LLRB sau khi chèn (và bẫy COS226!)</div>
        <pre class="x-py-box"><span class="x-py-tag">3 bước cố định (theo ĐÚNG thứ tự!) sau khi chèn nút mới (màu ĐỎ)</span>
if (isRed(h.right) &amp;&amp; !isRed(h.left))     h = rotateLeft(h);   // 1. Sửa liên kết đỏ nghiêng phải
if (isRed(h.left)  &amp;&amp;  isRed(h.left.left)) h = rotateRight(h);  // 2. Sửa 2 liên kết đỏ liên tiếp bên trái
if (isRed(h.left)  &amp;&amp;  isRed(h.right))     flipColors(h);       // 3. Tách 4-node (2 con đỏ → đổi đen, đẩy đỏ lên cha!)</pre>
        <div class="callout callout-trap" style="margin:0.55rem 0 0;">
          <div class="callout-title">⚠️ 2 Câu Đúng/Sai COS226 cực hay gài bẫy về LLRB (trong bài tập tổng hợp!)</div>
          <ul style="margin:0.2rem 0 0;padding-left:1.15rem;">
            <li><em>"Khi chèn vào LLRB, mỗi phép xoay phải (<code>rotateRight</code>) đều có một phép đổi màu (<code>flipColors</code>) thực hiện NGAY SAU ĐÓ?"</em> → <strong>ĐÚNG!</strong> Nhìn 3 dòng code trên: sau khi <code>rotateRight</code> sửa 2 đỏ liên tiếp bên trái, nút đó lập tức có <strong>cả con trái lẫn con phải đều đỏ</strong> ⇒ dòng 3 <code>flipColors(h)</code> LUÔN chạy ngay sau đó!</li>
            <li><em>"Khi chèn vào LLRB, có thể có chuỗi liên tiếp 2 phép xoay trái (<code>rotateLeft</code>) không có đổi màu hay xoay phải xen giữa?"</em> → <strong>SAI!</strong> Nút mới màu đỏ chỉ tạo liên kết đỏ sang phải ở tầng hiện tại → sau <code>rotateLeft</code>, liên kết đỏ nằm ở bên TRÁI, cha phía trên không thể tự dưng có liên kết đỏ sang phải mới được! (Muốn lan đỏ lên tầng trên PHẢI đi qua <code>flipColors</code> trước!)</li>
          </ul>
        </div>
      </div>
    `,
    minichecks: [
      {
        unit: "Mục 1 · Xoay cây AVL",
        question: "Chèn lần lượt các khóa 30, 10, 20 vào cây AVL rỗng. Cần thực hiện phép xoay nào để cân bằng lại cây?",
        options: [
          "Chỉ 1 lần xoay phải tại 30",
          "Chỉ 1 lần xoay trái tại 30",
          "Xoay kép LR: xoay trái tại 10, sau đó xoay phải tại 30 (gốc mới là 20)",
          "Xoay kép RL: xoay phải tại 10, sau đó xoay trái tại 30"
        ],
        answer: 2,
        explain: "20 là con PHẢI của 10 (con TRÁI của 30) → dạng lệch LR → xoay trái tại 10 để duỗi thẳng, rồi xoay phải tại 30!"
      },
      {
        unit: "Mục 2 · Cây 2-3",
        question: "Một cây 2-3 chứa N = 100.000 khóa có chiều cao tối đa (trường hợp toàn nút 2-node) vào khoảng bao nhiêu?",
        options: ["~ 16 (log₂ 100.000 ≈ 16.6)", "~ 100.000", "~ 316 (√N)", "~ 50.000"],
        answer: 0,
        explain: "Cây 2-3 cân bằng hoàn hảo: chiều cao nằm giữa ⌊log₃ N⌋ (≈ 10) và ⌊log₂ N⌋ (≈ 16)!"
      },
      {
        unit: "Mục 3 · LLRB Red-Black",
        question: "Trong quá trình chèn một khóa vào cây BST Đỏ–Đen nghiêng trái (LLRB), phát biểu nào ĐÚNG? (COS226)",
        options: [
          "Mỗi phép xoay phải (rotateRight) đều có một phép đổi màu (flipColors) thực hiện ngay sau đó",
          "Thứ tự chèn khóa không ảnh hưởng đến hình dạng cuối cùng của cây LLRB",
          "Chiều cao xấu nhất của LLRB có thể lên tới N/2",
          "Mỗi cây 2-3 tương ứng với nhiều cây LLRB khác nhau"
        ],
        answer: 0,
        explain: "rotateRight biến 2 liên kết đỏ liên tiếp bên trái thành 1 nút có cả 2 con đỏ, kích hoạt ngay flipColors! Và cây 2-3 tương ứng 1-1 duy nhất với LLRB."
      },
      {
        unit: "Mục 3 · Tìm kiếm LLRB",
        question: "Hàm tìm kiếm get(key) trên cây Đỏ–Đen nghiêng trái (LLRB) khác gì so với hàm get(key) của cây BST thường?",
        options: [
          "Phải kiểm tra màu của mọi nút trước khi rẽ trái hay phải",
          "Code GIỐNG HỆT BST thường (bỏ qua hoàn toàn màu sắc), nhưng chạy nhanh hơn vì cây luôn cân bằng O(log N)!",
          "Phải xoay cây mỗi khi tìm kiếm",
          "Tốn thời gian O(N) khi khóa không tồn tại"
        ],
        answer: 1,
        explain: "LLRB vẫn là một BST hợp lệ nên thao tác get(), min(), max(), floor(), rank() dùng nguyên code BST mà vẫn đạt O(log N) worst-case!"
      }
    ]
  },

  // ==========================================================================
  // BÀI 9: BẢNG BĂM (HASH TABLE) & SO SÁNH CHIẾN LƯỢC MAP / SET
  // ==========================================================================
  {
    id: "d-b9",
    part: "p3",
    partLabel: "Phần III · Bảng tra cứu (Cây & Bảng băm)",
    shortTitle: "Bài 9: Bảng băm (Hash Table) & Chọn Map/Set",
    title: "Bài 9: Bảng băm (Separate Chaining & Linear Probing) & Chọn cấu trúc Bảng tra cứu",
    tags: ["Chủ đề 3.4", "Chắc chắn ra vẽ bảng băm & so sánh!"],
    duration: "24 phút đọc kỹ",
    html: `
      <h3>1. Hàm băm (Hash Function) — Biến khóa thành chỉ số mảng [0 .. M−1]</h3>
      <p>
        Ý tưởng: nếu dùng khóa làm chỉ số mảng trực tiếp thì tra cứu tốn <strong>O(1)</strong>! Với khóa bất kỳ, dùng <strong>hàm băm</strong> ánh xạ <code>key → [0 .. M−1]</code>:
      </p>
      <ul>
        <li><strong>Số nguyên (Modular Hashing):</strong> <code class="inline-code">h(k) = k mod M</code> với <strong>M là số nguyên tố</strong> (tránh bị dồn vào cùng chỉ số khi khóa chia hết cho ước chung của M).</li>
        <li><strong>Chuỗi (Horner's Method):</strong> <code class="inline-code">hash = (31 * hash + s.charAt(i)) % M</code> (Java dùng <code>R = 31</code>; nếu dùng <code>R = 256, M = 255</code> thì <code>256 ≡ 1 (mod 255)</code> khiến mọi hoán vị chữ cái băm ra CÙNG 1 giá trị — cực tệ!).</li>
        <li><strong>Yêu cầu bắt buộc của <code>hashCode()</code>:</strong> Nếu <code>a.equals(b)</code> thì <strong>BẮT BUỘC</strong> <code>a.hashCode() == b.hashCode()</code> (hàm <code>return 17;</code> vẫn <em>hợp lệ</em> về mặt quy tắc nhưng làm mọi khóa đụng độ về 1 ô khiến bảng băm suy biến thành <strong>O(N)</strong>!).</li>
      </ul>
      <div class="callout callout-tip">
        <div class="callout-title">💡 Ví dụ trực quan 9.1: Tính chỉ số băm h(k) = k mod 11 cho dãy khóa Đề CK1 2024–2025</div>
        <div class="table-wrap"><table class="ex-tbl">
          <thead><tr><th>Khóa k</th><th>34</th><th>45</th><th>14</th><th>11</th><th>0</th><th>28</th><th>22</th><th>78</th><th>20</th><th>5</th><th>33</th></tr></thead>
          <tbody>
            <tr><td><strong>h(k) = k mod 11</strong></td><td class="cell-dup"><strong>1</strong></td><td class="cell-dup"><strong>1</strong></td><td>3</td><td class="cell-dup"><strong>0</strong></td><td class="cell-dup"><strong>0</strong></td><td>6</td><td class="cell-dup"><strong>0</strong></td><td class="cell-dup"><strong>1</strong></td><td>9</td><td>5</td><td class="cell-dup"><strong>0</strong></td></tr>
          </tbody>
        </table></div>
        <p class="ex-note">Nhìn ngay thấy đụng độ (collision) dày đặc ở ô <code>0</code> (11, 0, 22, 33) và ô <code>1</code> (34, 45, 78)!</p>
      </div>

      <h3>2. Xử lý xung đột 1: Separate Chaining (Chuỗi tách biệt)</h3>
      <p>
        Mỗi ô trong mảng kích thước <code class="inline-code">M</code> chứa một <strong>danh sách liên kết</strong> lưu tất cả các khóa băm về cùng chỉ số đó.
      </p>
      <ul>
        <li><strong>Tỷ lệ tải <code class="inline-code">α = N / M</code>:</strong> Số phần tử trung bình trên mỗi chuỗi. Thực tế chọn <strong>M ~ N / 5</strong> (tức <code>α ≈ 3..5</code>) ⇒ thời gian trung bình <code>search / insert / delete</code> là <strong>O(1)</strong> (xác suất số phép dò ~ <code>α</code>)!</li>
        <li><strong>Ưu điểm:</strong> Không bao giờ "đầy cứng" (chứa được kể cả <code>N &gt; M</code>), xóa phần tử cực dễ (chỉ xóa nút trong danh sách liên kết), ít suy giảm khi <code>α</code> tăng vừa phải.</li>
      </ul>
      <div class="callout callout-tip">
        <div class="callout-title">💡 Ví dụ trực quan 9.2: Chèn 11 khóa trên vào bảng Separate Chaining M = 11</div>
        <div class="table-wrap"><table class="ex-tbl">
          <thead><tr><th>Ô (bucket)</th><th>0</th><th>1</th><th>2</th><th>3</th><th>4</th><th>5</th><th>6</th><th>7</th><th>8</th><th>9</th><th>10</th></tr></thead>
          <tbody>
            <tr><td><strong>Danh sách</strong></td><td class="cell-dup"><code>11→0→22→33</code></td><td class="cell-dup"><code>34→45→78</code></td><td>∅</td><td><code>14</code></td><td>∅</td><td><code>5</code></td><td><code>28</code></td><td>∅</td><td>∅</td><td><code>20</code></td><td>∅</td></tr>
          </tbody>
        </table></div>
      </div>

      <h3>3. Xử lý xung đột 2: Linear Probing (Địa chỉ mở — Dò tuyến tính)</h3>
      <p>
        Không dùng danh sách liên kết — lưu toàn bộ khóa ngay trên mảng <code>keys[M]</code>! Khi <code>h(k)</code> đã có khóa khác, ta <strong>dò tiếp sang phải từng ô một</strong>: <code>(h(k) + 1) % M, (h(k) + 2) % M, ...</code> cho đến khi gặp ô trống (<code>null</code>) để chèn (hoặc dừng báo "không tìm thấy" khi <code>search</code>)!
      </p>
      <ul>
        <li><strong>Tỷ lệ tải bắt buộc <code class="inline-code">α = N / M ≤ 1/2</code> (tức M ≥ 2N):</strong> Nếu để mảng gần đầy (<code>α → 1</code>), các khóa dính thành mảng lớn (<strong>Primary Clustering</strong>) khiến thời gian tìm kiếm tăng vọt lên <strong>O(N)</strong>! Với <code>α ≤ 1/2</code>, số phép dò trung bình chỉ là <code>~1.5</code> (tìm thấy) và <code>~2.5</code> (không thấy) ⇒ <strong>O(1)</strong>!</li>
        <li><strong>Chú ý khi XÓA trong Linear Probing:</strong> <strong>KHÔNG ĐƯỢC</strong> chỉ gán ô bị xóa về <code>null</code> (sẽ làm đứt chuỗi dò khiến tìm kiếm các khóa phía sau sai!). Phải <strong>xóa và băm chèn lại (rehash)</strong> tất cả các khóa nằm liền kề phía sau nó trong cùng cụm!</li>
      </ul>
      <div class="callout callout-tip">
        <div class="callout-title">💡 Ví dụ trực quan 9.3: Chèn cùng 11 khóa [34,45,14,11,0,28,22,78,20,5,33] bằng Linear Probing (M = 11)</div>
        <div class="table-wrap"><table class="ex-tbl">
          <thead><tr><th>Chỉ số mảng</th><th>0</th><th>1</th><th>2</th><th>3</th><th>4</th><th>5</th><th>6</th><th>7</th><th>8</th><th>9</th><th>10</th></tr></thead>
          <tbody>
            <tr><td><strong>Khóa lưu</strong></td><td><code>11</code></td><td><code>34</code></td><td><code>45</code></td><td><code>14</code></td><td><code>0</code></td><td><code>22</code></td><td><code>28</code></td><td><code>78</code></td><td><code>5</code></td><td><code>20</code></td><td><code>33</code></td></tr>
            <tr><td><strong>Số bước trượt</strong></td><td>0</td><td>0</td><td>+1</td><td>0</td><td>+4</td><td>+5</td><td>0</td><td>+6</td><td>+3</td><td>0</td><td>+10!</td></tr>
          </tbody>
        </table></div>
        <p class="ex-note"><strong>So sánh Đề CK1 2024–2025 Câu 5c:</strong> Với <code>N = 11, M = 11 (α = 100%)</code>, Linear Probing bị dồn cụm nặng nề (khóa <code>33</code> phải trượt tới 10 ô, tìm kiếm không thấy phải quét cả 11 ô!), trong khi Separate Chaining chuỗi dài nhất chỉ 4 nút ⇒ <strong>Separate Chaining có hiệu năng trung bình tốt hơn hẳn khi α = 1</strong>!</p>
      </div>

      <h3>4. So sánh Bảng băm vs Cây tìm kiếm cân bằng (Chọn cấu trúc cho bài toán thi!)</h3>
      <div class="callout callout-tip">
        <div class="callout-title">💡 Ví dụ trực quan 9.4: Bảng quyết định chọn Map/Set (câu ăn điểm chắc chắn!)</div>
        <div class="table-wrap"><table class="ex-tbl">
          <thead><tr><th>Tiêu chí</th><th>Hash Table (HashMap / HashSet)</th><th>Balanced BST (Red-Black / AVL / TreeMap)</th></tr></thead>
          <tbody>
            <tr><td><code>search / insert / delete</code> (Trung bình)</td><td class="cell-hi"><strong>O(1)</strong> (nhanh nhất!)</td><td><code>O(log N)</code></td></tr>
            <tr><td><code>search / insert / delete</code> (Xấu nhất)</td><td class="cell-dup"><strong>O(N)</strong> (khi bị tấn công đụng độ / resize)</td><td class="cell-hi"><strong>O(log N) đảm bảo tuyệt đối!</strong></td></tr>
            <tr><td>Thao tác có thứ tự (<code>min, max, floor, range, in tăng dần</code>)</td><td class="cell-dup"><strong>KHÔNG hỗ trợ!</strong> (phải sort lại <code>O(N log N)</code>)</td><td class="cell-hi"><strong>Hỗ trợ tự nhiên O(log N)</strong></td></tr>
            <tr><td>Yêu cầu đối với kiểu khóa <code>Key</code></td><td>Cần <code>equals()</code> + <code>hashCode()</code> tốt</td><td>Chỉ cần so sánh được (<code>Comparable</code>)</td></tr>
            <tr><td>Khi nào chọn?</td><td>Kiểm tra trùng mã sản phẩm (CK1 25-26), đếm tần suất, 2-Sum / Pairs</td><td>Cần đảm bảo worst-case <code>O(log N)</code> (UniStack, Tournament) hoặc truy vấn theo khoảng/thứ tự!</td></tr>
          </tbody>
        </table></div>
      </div>
    `,
    minichecks: [
      {
        unit: "Mục 1 · Hàm băm",
        question: "Cài đặt public int hashCode() { return 17; } có hợp lệ theo hợp đồng Java không và gây ra hậu quả gì?",
        options: [
          "Không hợp lệ, trình biên dịch báo lỗi",
          "Hợp lệ (hai đối tượng bằng nhau vẫn có cùng hashCode), nhưng mọi khóa đều đụng độ vào 1 ô làm bảng băm suy biến thành O(N)",
          "Hợp lệ và giúp bảng băm chạy O(1)",
          "Không hợp lệ vì 17 là số lẻ"
        ],
        answer: 1,
        explain: "Sedgewick 3.4.5: return 17 thỏa mãn a.equals(b) ⇒ hashCode bằng nhau, nhưng phá vỡ phân bố đều khiến toàn bộ N khóa dồn về 1 bucket ⇒ O(N)!"
      },
      {
        unit: "Mục 2 · Separate Chaining",
        question: "Trong bảng băm Separate Chaining kích thước M chứa N khóa (giả sử hàm băm phân bố đều), độ dài trung bình mỗi chuỗi là bao nhiêu và tỷ lệ M so với N thường chọn là gì?",
        options: [
          "Độ dài trung bình N/M; thường giữ M ~ N/5 (α ≈ 3..5)",
          "Độ dài trung bình M/N; bắt buộc M ≥ 10N",
          "Độ dài trung bình log N; M = 2",
          "Độ dài trung bình luôn bằng 1"
        ],
        answer: 0,
        explain: "Trung bình mỗi ô có N/M khóa; chọn M ~ N/5 giữ độ dài chuỗi quanh 5 nút (O(1)) mà tiết kiệm bộ nhớ hơn Linear Probing."
      },
      {
        unit: "Mục 3 · Linear Probing",
        question: "Trong bảng băm Linear Probing, vì sao luôn phải duy trì hệ số tải α = N/M ≤ 1/2 (tăng gấp đôi M khi mảng đầy ≥ 1/2)?",
        options: [
          "Vì mảng không lưu được quá N/2 phần tử",
          "Để tránh hiện tượng dồn cụm (clustering) làm chi phí dò tìm tăng vọt lên O(N) khi α → 1",
          "Để tiết kiệm bộ nhớ hơn Separate Chaining",
          "Để các khóa tự động sắp xếp tăng dần"
        ],
        answer: 1,
        explain: "Khi α ≤ 1/2, số bước dò trung bình chỉ khoảng 1.5–2.5 (O(1)); khi α tiến tới 1, số bước dò nổ tung lên O(N)!"
      },
      {
        unit: "Mục 3 · Bộ nhớ 64-bit LinearProbingHashST",
        question: "LinearProbingHashST lưu int[] keys (4B/ô) và String[] vals (8B/ô), resize ×2 khi đầy ≥ 1/2 và ÷2 khi đầy ≤ 1/8. Trong trường hợp xấu nhất, bộ nhớ cho n phần tử (không tính đối tượng String) là khoảng bao nhiêu? (COS226 f25)",
        options: ["~ 12n bytes", "~ 24n bytes", "~ 48n bytes", "~ 96n bytes"],
        answer: 3,
        explain: "Xấu nhất mảng chỉ đầy 1/8 ⇒ kích thước mảng M = 8n! Mỗi ô tốn 4B (int) + 8B (ref String) = 12B ⇒ 8n × 12B = ~96n bytes!"
      },
      {
        unit: "Mục 4 · Hash Table vs Balanced BST",
        question: "Một sàn thương mại điện tử cần sinh mã sản phẩm ngẫu nhiên, kiểm tra mã đã tồn tại chưa và lưu mã mới với tốc độ trung bình nhanh nhất có thể (không cần in theo thứ tự). Nên dùng cấu trúc nào? (Đề CK1 2025–2026)",
        options: ["Danh sách liên kết đơn — O(N)", "Mảng sắp xếp — insert O(N)", "HashSet (Bảng băm) — O(1) trung bình", "Binary Max-Heap — tìm kiếm bất kỳ O(N)"],
        answer: 2,
        explain: "Chỉ cần contains() + add() nhanh nhất và không cần thứ tự ⇒ HashSet cho O(1) trung bình (nếu đề bắt buộc đảm bảo worst-case O(log N) thì chọn TreeSet / Red-Black Tree!)."
      }
    ]
  },

  // ==========================================================================
  // BÀI 10: ĐỒ THỊ VÔ HƯỚNG, 3 CÁCH CÀI ĐẶT & DUYỆT DFS / BFS
  // ==========================================================================
  {
    id: "d-b10",
    part: "p4",
    partLabel: "Phần IV · Đồ thị & Thiết kế Thuật toán",
    shortTitle: "Bài 10: Đồ thị, 3 Cách lưu & DFS / BFS",
    title: "Bài 10: Đồ thị Vô hướng, 3 Cách biểu diễn, Chạy tay DFS / BFS & Thành phần liên thông",
    tags: ["Chủ đề 4.1", "Chắc chắn ra mô hình hóa đồ thị & BFS/DFS!"],
    duration: "26 phút đọc kỹ",
    html: `
      <h3>1. So sánh 3 cách cài đặt Đồ thị (V đỉnh, E cạnh) — Câu hỏi bắt buộc của Đề cương!</h3>
      <p>Đề cương yêu cầu <strong>so sánh rõ hay/dở</strong> của cả 3 cách cài đặt đồ thị để chọn đúng cho bài toán ứng dụng:</p>
      <div class="callout callout-tip">
        <div class="callout-title">💡 Ví dụ trực quan 10.1: Bảng so sánh 3 cách biểu diễn Đồ thị (V đỉnh, E cạnh)</div>
        <div class="table-wrap"><table class="ex-tbl">
          <thead><tr><th>Cách biểu diễn</th><th>Bộ nhớ</th><th>Thêm cạnh (v,w)</th><th>Kiểm tra có cạnh (v,w)?</th><th>Duyệt tất cả đỉnh kề v</th><th>Ưu / Nhược &amp; Khi nào dùng?</th></tr></thead>
          <tbody>
            <tr>
              <td><strong>1. Danh sách cạnh</strong> (Edge List)</td>
              <td><code>O(E)</code></td>
              <td class="cell-hi"><code>O(1)</code></td>
              <td class="cell-dup"><code>O(E)</code></td>
              <td class="cell-dup"><code>O(E)</code></td>
              <td>Đơn giản, rất tiện cho <strong>Kruskal</strong> (sort danh sách cạnh), nhưng duyệt kề chậm!</td>
            </tr>
            <tr>
              <td><strong>2. Ma trận kề</strong> (Adjacency Matrix <code>V×V</code>)</td>
              <td class="cell-dup"><strong>O(V²)</strong></td>
              <td class="cell-hi"><code>O(1)</code></td>
              <td class="cell-hi"><strong>O(1)</strong></td>
              <td class="cell-dup"><code>O(V)</code></td>
              <td>Kiểm tra kề cực nhanh <code>O(1)</code>; hợp <strong>đồ thị dày</strong> (<code>E ≈ V²</code>), nhưng tốn RAM <code>O(V²)</code> với đồ thị thưa &amp; không lưu được cạnh song song!</td>
            </tr>
            <tr class="row-ok">
              <td><strong>3. Danh sách kề</strong> (Adjacency Lists <code>adj[V]</code>)</td>
              <td class="cell-hi"><strong>O(V + E)</strong></td>
              <td class="cell-hi"><code>O(1)</code></td>
              <td><code>O(deg(v))</code></td>
              <td class="cell-hi"><strong>O(deg(v))</strong></td>
              <td><strong>Chuẩn mặc định tốt nhất!</strong> Tiết kiệm RAM cho đồ thị thưa ngoài đời thực, giúp DFS/BFS chạy <strong>O(V + E)</strong>!</td>
            </tr>
          </tbody>
        </table></div>
      </div>

      <h3>2. Duyệt theo chiều sâu (DFS) vs Duyệt theo chiều rộng (BFS)</h3>
      <ul>
        <li><strong>DFS (Depth-First Search):</strong> Dùng <strong>Đệ quy (hoặc Stack)</strong> — đi sâu hết một nhánh rồi mới quay lui (backtrack). Lưu <code>marked[v]</code> và <code>edgeTo[v]</code>. Thời gian <strong>O(V + E)</strong>, bộ nhớ <strong>O(V)</strong>. <em>Lưu ý:</em> DFS tìm được đường đi giữa <code>s</code> và <code>v</code> nhưng <strong>KHÔNG đảm bảo ngắn nhất</strong>!</li>
        <li><strong>BFS (Breadth-First Search):</strong> Dùng <strong>Queue (Hàng đợi FIFO)</strong> — loang từng vòng đồng tâm theo khoảng cách <code>0, 1, 2, ...</code> cạnh! Đánh dấu <code>marked[w] = true</code> <strong>NGAY LÚC đẩy vào Queue</strong> (để tránh đẩy trùng 1 đỉnh nhiều lần!). Thời gian <strong>O(V + E)</strong>, bộ nhớ <strong>O(V)</strong>. <strong>Đảm bảo tìm ĐƯỜNG ĐI NGẮN NHẤT (ít cạnh nhất) trên đồ thị KHÔNG TRỌNG SỐ (hoặc mọi cạnh cùng trọng số)!</strong></li>
      </ul>
      <div class="callout callout-tip">
        <div class="callout-title">💡 Ví dụ trực quan 10.2: Chạy tay DFS(0) vs BFS(0) trên cùng một đồ thị 6 đỉnh</div>
        <p style="margin:0 0 0.4rem;">Cho danh sách kề (đã sắp tăng dần): <code>0:[1,2]</code>, <code>1:[0,3,4]</code>, <code>2:[0,4,5]</code>, <code>3:[1]</code>, <code>4:[1,2,5]</code>, <code>5:[2,4]</code>:</p>
        <div class="ex-row">
          <div class="ex-card">
            <div class="ex-card-title">DFS(0) — Đi sâu hết nhánh!</div>
            <p style="margin:0.2rem 0;font-size:0.86rem;">
              Thăm <code>0</code> → sang <code>1</code> → sang <code>3</code> (cụt, quay lui <code>1</code>) → sang <code>4</code> → sang <code>2</code> → sang <code>5</code>!<br/>
              <strong>Thứ tự thăm:</strong> <code>0, 1, 3, 4, 2, 5</code>.<br/>
              Đường từ <code>0 → 5</code> theo cây DFS là <code>0→1→4→2→5</code> (dài 4 cạnh — KHÔNG ngắn nhất!).
            </p>
          </div>
          <div class="ex-card ex-ok">
            <div class="ex-card-title">BFS(0) — Loang từng lớp bằng Queue!</div>
            <p style="margin:0.2rem 0;font-size:0.86rem;">
              Tầng 0: <code>0</code> (dist=0).<br/>
              Tầng 1 (kề 0): <code>1, 2</code> (dist=1).<br/>
              Tầng 2 (kề 1 rồi kề 2): <code>3, 4, 5</code> (dist=2).<br/>
              <strong>Thứ tự thăm:</strong> <code>0, 1, 2, 3, 4, 5</code>.<br/>
              Đường từ <code>0 → 5</code> theo cây BFS là <code>0→2→5</code> (dài <strong>2 cạnh — NGẮN NHẤT!</strong>).
            </p>
          </div>
        </div>
      </div>

      <h3>3. Các ứng dụng kinh điển của DFS &amp; BFS (Đều đã xuất hiện trong đề thi UET!)</h3>
      <div class="callout callout-tip">
        <div class="callout-title">💡 Ví dụ trực quan 10.3: 4 ứng dụng vàng cần nhớ cách mô hình hóa</div>
        <div class="table-wrap"><table class="ex-tbl">
          <thead><tr><th>Bài toán</th><th>Thuật toán</th><th>Cách mô hình hóa &amp; Ý tưởng chính</th></tr></thead>
          <tbody>
            <tr><td><strong>Thành phần liên thông (CC)</strong> &amp; Vùng lưới 1 liền kề (<em>Connected Cells</em>)</td><td>DFS hoặc BFS — <code>O(V+E)</code></td><td>Duyệt mọi đỉnh <code>v</code>: nếu chưa <code>marked[v]</code> thì tăng <code>count++</code> và gọi <code>dfs(v)</code> gán chung <code>id[w] = count</code>!</td></tr>
            <tr><td><strong>Kiểm tra đồ thị 2 phía (Bipartite)</strong></td><td>DFS / BFS tô 2 màu — <code>O(V+E)</code></td><td>Tô màu đỉnh kề ngược màu đỉnh hiện tại; nếu gặp cạnh nối 2 đỉnh CÙNG màu ⇒ không phải 2 phía (có chu trình lẻ!).</td></tr>
            <tr><td><strong>Phát hiện chu trình vô hướng</strong></td><td>DFS truyền tham số cha <code>(v, parent)</code></td><td>Khi duyệt đỉnh kề <code>w</code> của <code>v</code>: nếu <code>marked[w]</code> và <code>w != parent</code> ⇒ <strong>CÓ CHU TRÌNH!</strong></td></tr>
            <tr class="row-ok"><td><strong>Quân Mã bàn cờ N×N ít bước nhất (CK1 25-26)</strong> / <strong>Đảo trực thăng (CK1 24-25)</strong></td><td><strong>BFS</strong> — <code>O(N²)</code> / <code>O(V+E)</code></td><td>Mỗi ô <code>(x,y)</code> là 1 đỉnh; mỗi bước đi hợp lệ là 1 cạnh không trọng số ⇒ BFS từ điểm xuất phát cho đúng số bước ít nhất! <em>(Mở rộng ăn điểm tối đa cùng số bước ít nhất: chạy BFS theo tầng kèm mảng <code>maxScore[x][y]</code> cộng dồn từ các ô tầng <code>d−1</code> đi tới!)</em></td></tr>
          </tbody>
        </table></div>
      </div>
    `,
    minichecks: [
      {
        unit: "Mục 1 · 3 cách lưu đồ thị",
        question: "Một đồ thị thưa có V = 100.000 đỉnh và E = 200.000 cạnh. Biểu diễn nào tối ưu nhất để chạy BFS/DFS và tốn bao nhiêu bộ nhớ?",
        options: [
          "Ma trận kề — tốn O(V²) ≈ 10¹⁰ ô nhớ",
          "Danh sách kề — tốn O(V + E) ≈ 300.000 phần tử",
          "Danh sách cạnh — duyệt đỉnh kề tốn O(E) mỗi bước",
          "Cả 3 cách đều tốn bộ nhớ O(V + E)"
        ],
        answer: 1,
        explain: "Với đồ thị thưa lớn, Ma trận kề bị tràn RAM (O(V²)), Danh sách cạnh duyệt đỉnh kề quá chậm ⇒ Danh sách kề tốn O(V + E) là tối ưu nhất."
      },
      {
        unit: "Mục 2 · DFS vs BFS",
        question: "Nếu trong thuật toán BFS ta thay hàng đợi Queue bằng ngăn xếp Stack, thuật toán có còn đảm bảo tìm ra đường đi ít cạnh nhất không? (Sedgewick 4.1.14)",
        options: [
          "Có, vì số cạnh duyệt vẫn là O(V + E)",
          "Không! Thay Queue bằng Stack biến BFS thành duyệt theo chiều sâu (kiểu DFS) nên không còn duyệt theo từng tầng khoảng cách nữa",
          "Chỉ đúng nếu đồ thị không có chu trình",
          "Chỉ đúng với đồ thị đầy đủ"
        ],
        answer: 1,
        explain: "Tính chất đường đi ngắn nhất của BFS phụ thuộc hoàn toàn vào FIFO của Queue (xử lý hết tầng d trước khi sang tầng d+1)."
      },
      {
        unit: "Mục 2 · Độ phức tạp BFS/DFS",
        question: "Khi lưu đồ thị bằng Danh sách kề, độ phức tạp thời gian của thuật toán BFS và DFS trên đồ thị V đỉnh, E cạnh là:",
        options: ["O(V)", "O(E)", "O(V + E)", "O(V²)"],
        answer: 2,
        explain: "Mỗi đỉnh được thăm tối đa 1 lần (O(V)) và mỗi danh sách kề được quét 1 lần (tổng độ dài 2E với vô hướng, E với có hướng) ⇒ O(V + E)."
      },
      {
        unit: "Mục 3 · Ứng dụng bàn cờ Quân Mã",
        question: "Bài toán tìm số nước đi ÍT NHẤT của quân Mã từ (startX, startY) đến (endX, endY) trên bàn cờ N×N (có ô bị chặn). Nên mô hình hóa và dùng thuật toán nào? (Đề CK1 2025–2026)",
        options: [
          "Mỗi ô là 1 đỉnh, 8 nước đi Mã là cạnh có trọng số → dùng Kruskal",
          "Mỗi ô hợp lệ là 1 đỉnh, mỗi nước đi Mã hợp lệ là 1 cạnh không trọng số → dùng BFS, độ phức tạp O(N²)",
          "Dùng DFS để đảm bảo ít bước nhất",
          "Dùng Bellman-Ford với O(N⁶)"
        ],
        answer: 1,
        explain: "Số đỉnh V ≤ N², mỗi đỉnh có tối đa 8 cạnh nên E ≤ 8N² ⇒ BFS tìm đúng số bước ít nhất trong thời gian O(V + E) = O(N²)!"
      }
    ]
  },

  // ==========================================================================
  // BÀI 11: ĐỒ THỊ CÓ HƯỚNG (DIGRAPH) & SẮP XẾP TÔ PÔ (TOPOLOGICAL SORT)
  // ==========================================================================
  {
    id: "d-b11",
    part: "p4",
    partLabel: "Phần IV · Đồ thị & Thiết kế Thuật toán",
    shortTitle: "Bài 11: Đồ thị có hướng & Sắp xếp Tô pô",
    title: "Bài 11: Đồ thị Có hướng (Digraph), Phát hiện Chu trình & Sắp xếp Tô pô (Topological Sort)",
    tags: ["Chủ đề 4.2", "Hay ra chạy tay Topo & Course Schedule"],
    duration: "22 phút đọc kỹ",
    html: `
      <h3>1. Đồ thị có hướng (Digraph) &amp; Phát hiện Chu trình có hướng</h3>
      <p>
        Trong đồ thị có hướng, cạnh <code class="inline-code">v → w</code> chỉ đi một chiều từ <code>v</code> sang <code>w</code>. Mỗi đỉnh có <strong>bậc vào (indegree)</strong> và <strong>bậc ra (outdegree)</strong>. Đồ thị có hướng <strong>không có chu trình</strong> gọi là <strong>DAG (Directed Acyclic Graph)</strong>.
      </p>
      <div class="callout callout-tip">
        <div class="callout-title">💡 Ví dụ trực quan 11.1: Tại sao phát hiện chu trình có hướng KHÔNG chỉ dùng <code>marked[]</code>?</div>
        <div class="ex-row">
          <div class="ex-card ex-err">
            <div class="ex-card-title">Đồ thị hình thoi (DAG — KHÔNG có chu trình!)</div>
            <pre class="x-py-box">  0 → 1 → 3
  0 → 2 → 3</pre>
            <p class="ex-note">DFS đi <code>0→1→3</code> đánh dấu <code>marked[3]=true</code>, quay lui sang <code>2→3</code> thấy <code>marked[3]</code> đã true nhưng <strong>KHÔNG phải chu trình</strong> vì <code>3</code> đã thoát khỏi ngăn xếp đệ quy!</p>
          </div>
          <div class="ex-card ex-ok">
            <div class="ex-card-title">Cách đúng: Dùng thêm mảng <code>onStack[v]</code>!</div>
            <p style="margin:0.2rem 0;font-size:0.86rem;">
              Khi vào <code>dfs(v)</code>: gán <code>marked[v] = true; onStack[v] = true;</code>.<br/>
              Nếu gặp đỉnh kề <code>w</code> mà <strong><code>onStack[w] == true</code></strong> (đang nằm trên đường gọi hiện tại!) ⇒ <strong>CHẮC CHẮN CÓ CHU TRÌNH!</strong><br/>
              Khi thoát <code>dfs(v)</code>: nhớ gán lại <code>onStack[v] = false;</code>!
            </p>
          </div>
        </div>
      </div>

      <h3>2. Sắp xếp Tô pô (Topological Sort) — Điều kiện tồn tại &amp; 2 Thuật toán chuẩn</h3>
      <p>
        <strong>Định nghĩa:</strong> Sắp xếp các đỉnh của đồ thị có hướng thành một hàng ngang sao cho với <strong>MỌI cạnh có hướng <code>u → v</code></strong>, đỉnh <code>u</code> luôn đứng <strong>trước</strong> đỉnh <code>v</code>.
        <strong>Định lý:</strong> Một đồ thị có hướng có thứ tự tô pô <strong>khi và chỉ khi nó là một DAG</strong> (không có chu trình có hướng)!
      </p>
      <div class="callout callout-tip">
        <div class="callout-title">💡 Ví dụ trực quan 11.2: 2 Cách tìm Thứ tự Tô pô trên DAG {0→1, 0→2, 1→3, 2→3, 3→4} — đều chạy O(V + E)!</div>
        <div class="ex-row">
          <div class="ex-card ex-ok">
            <div class="ex-card-title">Cách 1: DFS Reverse Postorder (Sedgewick)</div>
            <p style="margin:0.2rem 0;font-size:0.86rem;">
              Chạy DFS: khi <strong>duyệt xong hết các con của <code>v</code></strong>, đẩy <code>v</code> vào <code>postStack</code>.<br/>
              Thứ tự hoàn thành (Postorder): <code>4, 3, 1, 2, 0</code>.<br/>
              <strong>Đảo ngược lại (Reverse Postorder):</strong> <code>0, 2, 1, 3, 4</code> ✓!<br/>
              <em>(Kiểm tra mọi cạnh: 0&lt;1, 0&lt;2, 1&lt;3, 2&lt;3, 3&lt;4 — đều thỏa mãn!)</em>
            </p>
          </div>
          <div class="ex-card">
            <div class="ex-card-title">Cách 2: Thuật toán Kahn (Queue + indegree[])</div>
            <p style="margin:0.2rem 0;font-size:0.86rem;">
              B1: Tính <code>indegree = [0:0, 1:1, 2:1, 3:2, 4:1]</code>. Đẩy các đỉnh <code>indegree==0</code> vào Queue: <code>Q=[0]</code>.<br/>
              B2: Pop <code>0</code> (in <code>0</code>) → giảm indegree của <code>1, 2</code> về 0 → đẩy vào <code>Q=[1, 2]</code>.<br/>
              B3: Pop <code>1</code> (in <code>1</code>, indegree[3]=1), Pop <code>2</code> (in <code>2</code>, indegree[3]=0 → đẩy <code>3</code>).<br/>
              B4: Pop <code>3</code> → đẩy <code>4</code> → Pop <code>4</code>.<br/>
              <strong>Kết quả:</strong> <code>0, 1, 2, 3, 4</code> ✓! (Nếu cuối cùng in ra <code>&lt; V</code> đỉnh ⇒ <strong>Đồ thị CÓ CHU TRÌNH!</strong>)
            </p>
          </div>
        </div>
      </div>

      <h3>3. Hai câu hỏi Phân tích kinh điển về Topological Sort (Bài tập tổng hợp!)</h3>
      <div class="callout callout-tip">
        <div class="callout-title">💡 Ví dụ trực quan 11.3: Tại sao BFS khoảng cách KHÔNG cho thứ tự tô pô? &amp; Thứ tự tô pô duy nhất!</div>
        <div class="ex-row">
          <div class="ex-card ex-err">
            <div class="ex-card-title">Phản ví dụ: BFS khoảng cách KHÔNG phải Topo!</div>
            <pre class="x-py-box">  0 → 1 → 2
  0 → 2</pre>
            <p class="ex-note">BFS từ <code>0</code> cho khoảng cách: <code>dist[0]=0, dist[1]=1, dist[2]=1</code>. Nếu sắp tăng dần theo khoảng cách có thể xếp <code>0, 2, 1</code> — <strong>VI PHẠM cạnh <code>1 → 2</code>!</strong></p>
          </div>
          <div class="ex-card ex-ok">
            <div class="ex-card-title">Khi nào DAG có thứ tự tô pô DUY NHẤT?</div>
            <p style="margin:0.2rem 0;font-size:0.86rem;">
              Khi và chỉ khi giữa <strong>mọi cặp đỉnh liên tiếp</strong> trong thứ tự tô pô đều có cạnh nối có hướng (tức DAG tồn tại một <strong>đường đi Hamilton</strong> đi qua tất cả V đỉnh)! Kiểm tra trong <strong>O(V + E)</strong>!
            </p>
          </div>
        </div>
      </div>

      <h3>4. Thành phần liên thông mạnh (SCC — Strongly Connected Components)</h3>
      <p>
        Hai đỉnh <code>u, v</code> liên thông mạnh nếu vừa đi được từ <code>u → v</code> vừa đi ngược được <code>v → u</code>. Thuật toán <strong>Kosaraju–Sharir</strong> tìm mọi SCC trong <strong>O(V + E)</strong> gồm đúng 2 lượt DFS:
        (1) Chạy DFS lấy <em>Reverse Postorder</em> trên đồ thị <strong>đảo chiều cạnh <code>Gᴿ</code></strong>;
        (2) Chạy DFS trên đồ thị gốc <code>G</code> theo đúng thứ tự đỉnh ở bước 1! <em>(Lưu ý: Trong một DAG, mỗi đỉnh tự tạo thành 1 SCC kích thước 1!)</em>
      </p>
    `,
    minichecks: [
      {
        unit: "Mục 1 · Chu trình có hướng",
        question: "Để phát hiện chu trình trong đồ thị CÓ HƯỚNG bằng DFS, ngoài mảng marked[] ta cần thêm thông tin gì?",
        options: [
          "Chỉ cần kiểm tra w != parent giống đồ thị vô hướng",
          "Mảng onStack[] đánh dấu các đỉnh đang nằm trên ngăn xếp gọi đệ quy hiện hành",
          "Một bảng băm lưu bậc ra",
          "Không thể phát hiện chu trình có hướng bằng DFS"
        ],
        answer: 1,
        explain: "Trong đồ thị có hướng, gặp lại đỉnh đã marked nhưng không còn trên stack (cạnh chéo/cạnh xuôi) không phải chu trình — chỉ khi onStack[w] == true mới là cạnh ngược tạo chu trình!"
      },
      {
        unit: "Mục 2 · Topological Sort",
        question: "Một đồ thị có hướng G có thể sắp xếp tô pô được khi và chỉ khi:",
        options: [
          "G liên thông yếu",
          "G là đồ thị có hướng không có chu trình (DAG)",
          "Mọi đỉnh của G có bậc vào bằng bậc ra",
          "G có trọng số không âm"
        ],
        answer: 1,
        explain: "Nếu có chu trình u → ... → v → u thì không tồn tại cách xếp nào vừa cho u đứng trước v vừa cho v đứng trước u!"
      },
      {
        unit: "Mục 2 · Kahn's Algorithm",
        question: "Trong thuật toán Kahn sắp xếp tô pô bằng Queue và mảng indegree[], làm sao biết đồ thị có hướng có chứa chu trình?",
        options: [
          "Queue không bao giờ rỗng",
          "Khi Queue rỗng, tổng số đỉnh đã được lấy ra nhỏ hơn V",
          "Có ít nhất một đỉnh có indegree == 0 lúc đầu",
          "Có một cạnh đi từ đỉnh nhỏ tới đỉnh lớn"
        ],
        answer: 1,
        explain: "Các đỉnh thuộc chu trình luôn có indegree ≥ 1 nên không bao giờ được đẩy vào Queue ⇒ số đỉnh xử lý được sẽ < V!"
      },
      {
        unit: "Mục 3 · Topo duy nhất",
        question: "Một DAG có thứ tự sắp xếp tô pô DUY NHẤT khi và chỉ khi điều kiện nào sau đây đúng?",
        options: [
          "Mỗi đỉnh chỉ có tối đa 1 cạnh ra",
          "Có cạnh nối trực tiếp giữa mọi cặp đỉnh liên tiếp trong thứ tự tô pô (có đường đi Hamilton)",
          "Đồ thị là một cây nhị phân",
          "Số cạnh E = V"
        ],
        answer: 1,
        explain: "Nếu hai đỉnh liên tiếp u, v trong thứ tự tô pô không có cạnh u → v thì ta có thể đổi chỗ u và v để tạo ra một thứ tự tô pô hợp lệ thứ hai!"
      }
    ]
  },

  // ==========================================================================
  // BÀI 12: CÂY BAO TRÙM MIN (MST), ĐƯỜNG ĐI NGẮN NHẤT (SP) & KHUNG 4 BƯỚC ỨNG DỤNG
  // ==========================================================================
  {
    id: "d-b12",
    part: "p4",
    partLabel: "Phần IV · Đồ thị & Thiết kế Thuật toán",
    shortTitle: "Bài 12: MST, Shortest Paths & Thiết kế Thuật toán",
    title: "Bài 12: Cây Bao Trùm Min (Kruskal/Prim), Đường Đi Ngắn Nhất (Dijkstra/DAG/Bellman-Ford) & Khung 4 Bước Giải Bài Ứng Dụng",
    tags: ["Chủ đề 4.3–4.4", "Chắc chắn ra chạy tay & thiết kế 2–3 điểm!"],
    duration: "30 phút đọc kỹ",
    html: `
      <h3>1. Cây bao trùm nhỏ nhất (MST) — Định lý Lát cắt, Kruskal &amp; Prim</h3>
      <p>
        Cho đồ thị vô hướng liên thông có trọng số <code>G = (V, E)</code>. <strong>Cây bao trùm nhỏ nhất (MST)</strong> là một tập gồm đúng <strong>V − 1 cạnh</strong> nối liên thông toàn bộ <code>V</code> đỉnh (không có chu trình) với <strong>tổng trọng số nhỏ nhất</strong>.
      </p>
      <ul>
        <li><strong>Tính chất Lát cắt (Cut Property):</strong> Chia tập đỉnh thành 2 nhóm bất kỳ <code>S</code> và <code>V \ S</code>. Cạnh <strong>nhỏ nhất</strong> bắc ngang giữa 2 nhóm CHẮC CHẮN thuộc MST! (Nếu mọi trọng số phân biệt thì MST là <strong>duy nhất</strong>!)</li>
        <li><strong>Tính chất Chu trình (Cycle Property):</strong> Trong mọi chu trình, cạnh có trọng số <strong>lớn nhất</strong> CHẮC CHẮN <em>không</em> thuộc MST!</li>
        <li><strong>Thuật toán Kruskal (Tham lam theo cạnh — O(E log E)):</strong> Sắp xếp toàn bộ cạnh theo trọng số tăng dần; duyệt từng cạnh <code>(u, v)</code>: nếu <code>!uf.connected(u, v)</code> (không tạo chu trình) thì kết nạp cạnh vào MST và gọi <code>uf.union(u, v)</code>; dừng khi đủ <code>V − 1</code> cạnh!</li>
        <li><strong>Thuật toán Prim (Mở rộng 1 cây từ đỉnh nguồn — O(E log V) với Eager / O(E log E) với Lazy):</strong> Bắt đầu từ 1 đỉnh (vd <code>A</code>). Mỗi bước chọn <strong>cạnh nhỏ nhất nối một đỉnh ĐÃ thuộc cây với một đỉnh CHƯA thuộc cây</strong> rồi kết nạp đỉnh mới vào cây (dùng <code>MinPQ</code> hoặc <code>IndexMinPQ</code>).</li>
      </ul>
      <div class="callout callout-tip">
        <div class="callout-title">💡 Ví dụ trực quan 12.1: Chạy tay Kruskal vs Prim trên đồ thị 5 đỉnh (A,B,C,D,E)</div>
        <p style="margin:0 0 0.4rem;">Các cạnh: <code>(A,B,2), (B,C,1), (A,C,4), (B,D,5), (C,D,3), (C,E,6), (D,E,2)</code> (<code>V = 5</code> ⇒ cần 4 cạnh):</p>
        <div class="ex-row">
          <div class="ex-card ex-ok">
            <div class="ex-card-title">Kruskal (xét cạnh tăng dần)</div>
            <p style="margin:0.2rem 0;font-size:0.86rem;">
              1. <code>(B,C,1)</code> → <strong>Chọn!</strong><br/>
              2. <code>(A,B,2)</code> → <strong>Chọn!</strong><br/>
              3. <code>(D,E,2)</code> → <strong>Chọn!</strong><br/>
              4. <code>(C,D,3)</code> → <strong>Chọn!</strong> (đủ 4 cạnh → Dừng!)<br/>
              <em>(Nếu xét tiếp <code>(A,C,4)</code> sẽ tạo chu trình A-B-C → bỏ!)</em><br/>
              <strong>Tổng trọng số MST = 1 + 2 + 2 + 3 = 8</strong>.
            </p>
          </div>
          <div class="ex-card">
            <div class="ex-card-title">Prim bắt đầu từ A (mở rộng cây)</div>
            <p style="margin:0.2rem 0;font-size:0.86rem;">
              Tập cây = <code>{A}</code>: kề nhỏ nhất là <code>(A,B,2)</code> → thêm <code>B</code>.<br/>
              Tập cây = <code>{A,B}</code>: nhỏ nhất bắc ra ngoài là <code>(B,C,1)</code> → thêm <code>C</code>.<br/>
              Tập cây = <code>{A,B,C}</code>: nhỏ nhất là <code>(C,D,3)</code> → thêm <code>D</code>.<br/>
              Tập cây = <code>{A,B,C,D}</code>: nhỏ nhất là <code>(D,E,2)</code> → thêm <code>E</code>.<br/>
              <strong>Tổng trọng số MST = 2 + 1 + 3 + 2 = 8</strong>!
            </p>
          </div>
        </div>
      </div>

      <h3>2. Phép Dãn Cạnh (Edge Relaxation) &amp; Phân loại 3 Thuật toán Đường đi ngắn nhất (SP)</h3>
      <p>
        Duy trì <code>distTo[v]</code> (khởi tạo <code>distTo[s] = 0</code>, còn lại <code>+∞</code>) và <code>edgeTo[v]</code> (đỉnh/cạnh liền trước). <strong>Phép dãn cạnh <code>relax(u → v, w)</code>:</strong>
        <code class="inline-code">if (distTo[u] + w &lt; distTo[v]) { distTo[v] = distTo[u] + w; edgeTo[v] = u; }</code>
      </p>
      <div class="callout callout-tip">
        <div class="callout-title">💡 Ví dụ trực quan 12.2: Bảng phân loại toàn bộ bài toán Đường đi ngắn nhất (Đề cương 4.4!)</div>
        <div class="table-wrap"><table class="ex-tbl">
          <thead><tr><th>Đặc điểm đồ thị</th><th>Thuật toán tối ưu</th><th>Độ phức tạp thời gian</th><th>Ghi chú &amp; Mẹo ứng dụng</th></tr></thead>
          <tbody>
            <tr><td><strong>Không trọng số</strong> (hoặc mọi cạnh bằng nhau)</td><td class="cell-hi"><strong>BFS</strong> (dùng Queue)</td><td><code>O(V + E)</code></td><td>Nhanh hơn Dijkstra, không cần Heap!</td></tr>
            <tr class="row-ok"><td><strong>Trọng số KHÔNG ÂM</strong> (<code>w ≥ 0</code>, có thể có chu trình)</td><td class="cell-hi"><strong>Dijkstra</strong> (MinPQ)</td><td><code>O(E log V)</code> (Heap) · <code>O(V²)</code> (mảng)</td><td><strong>SAI nếu có cạnh âm!</strong> Đa nguồn: thêm <strong>đỉnh ảo nối tới mọi nguồn với trọng số 0</strong> (hoặc đẩy sẵn mọi nguồn vào PQ với dist=0)!</td></tr>
            <tr class="row-ok"><td><strong>DAG</strong> (Có hướng không chu trình — <strong>CHO PHÉP CẠNH ÂM!</strong>)</td><td class="cell-hi"><strong>Topological Sort + Relax</strong></td><td><strong>O(V + E)</strong> (tuyến tính!)</td><td>Duyệt đỉnh đúng thứ tự tô pô và dãn mọi cạnh ra! <strong>Đảo dấu trọng số</strong> ⇒ tìm <strong>Đường đi DÀI NHẤT</strong> trong DAG!</td></tr>
            <tr><td><strong>Tổng quát có CẠNH ÂM</strong> (có thể có chu trình)</td><td class="cell-hi"><strong>Bellman–Ford</strong></td><td><code>O(V · E)</code></td><td>Lặp <code>V − 1</code> vòng dãn toàn bộ <code>E</code> cạnh; nếu vòng thứ <code>V</code> vẫn giảm được <code>distTo</code> ⇒ <strong>Phát hiện CHU TRÌNH ÂM!</strong></td></tr>
          </tbody>
        </table></div>
      </div>

      <h3>3. Chạy tay thuật toán Dijkstra (Đề thi CK2 UET 2025–2026)</h3>
      <div class="callout callout-tip">
        <div class="callout-title">💡 Ví dụ trực quan 12.3: Bảng vết chạy Dijkstra từ A đến tất cả đỉnh (Đề CK2 2025–2026!)</div>
        <p style="margin:0 0 0.4rem;">Đồ thị vô hướng 6 đỉnh <code>{A,B,C,D,E,F}</code> với các cạnh: <code>(A,B,4), (A,C,2), (B,C,1), (B,D,5), (C,D,8), (C,E,10), (D,E,2), (D,F,6), (E,F,3)</code>:</p>
        <div class="table-wrap"><table class="ex-tbl">
          <thead><tr><th>Bước (Chọn đỉnh min chưa chốt)</th><th>dist[A]</th><th>dist[B]</th><th>dist[C]</th><th>dist[D]</th><th>dist[E]</th><th>dist[F]</th><th>Cạnh vừa dãn giúp giảm dist</th></tr></thead>
          <tbody>
            <tr><td>Khởi tạo</td><td><strong>0</strong></td><td>∞</td><td>∞</td><td>∞</td><td>∞</td><td>∞</td><td>—</td></tr>
            <tr><td>1. Chốt <strong>A (0)</strong></td><td>0*</td><td>4 (A)</td><td class="cell-hi"><strong>2 (A)</strong></td><td>∞</td><td>∞</td><td>∞</td><td>A–B: 4; A–C: 2</td></tr>
            <tr><td>2. Chốt <strong>C (2)</strong></td><td>0*</td><td class="cell-hi"><strong>3 (C)</strong></td><td>2*</td><td>10 (C)</td><td>12 (C)</td><td>∞</td><td>C–B: 2+1=<strong>3 &lt; 4</strong>!; C–D: 10; C–E: 12</td></tr>
            <tr><td>3. Chốt <strong>B (3)</strong></td><td>0*</td><td>3*</td><td>2*</td><td class="cell-hi"><strong>8 (B)</strong></td><td>12 (C)</td><td>∞</td><td>B–D: 3+5=<strong>8 &lt; 10</strong>!</td></tr>
            <tr><td>4. Chốt <strong>D (8)</strong></td><td>0*</td><td>3*</td><td>2*</td><td>8*</td><td class="cell-hi"><strong>10 (D)</strong></td><td>14 (D)</td><td>D–E: 8+2=<strong>10 &lt; 12</strong>!; D–F: 14</td></tr>
            <tr><td>5. Chốt <strong>E (10)</strong></td><td>0*</td><td>3*</td><td>2*</td><td>8*</td><td>10*</td><td class="cell-hi"><strong>13 (E)</strong></td><td>E–F: 10+3=<strong>13 &lt; 14</strong>!</td></tr>
            <tr class="row-ok"><td>6. Chốt <strong>F (13)</strong></td><td>0*</td><td>3*</td><td>2*</td><td>8*</td><td>10*</td><td>13*</td><td><strong>Đường ngắn nhất A → F: A → C → B → D → E → F (tổng = 13)!</strong></td></tr>
          </tbody>
        </table></div>
      </div>

      <h3>4. Khung 4 bước giải Bài toán Thiết kế Thuật toán Ứng dụng (Chuẩn Đề cương DSA_On_Thi.pdf!)</h3>
      <div class="callout callout-tip">
        <div class="callout-title">💡 Ví dụ trực quan 12.4: Công thức trình bày ăn điểm tuyệt đối câu Ứng dụng cuối đề</div>
        <ol style="margin:0.25rem 0 0;padding-left:1.25rem;font-size:0.9rem;">
          <li><strong>Bước 1 — Mô hình hóa bài toán:</strong> Chỉ rõ <em>Đỉnh là gì? Cạnh là gì (vô hướng/có hướng)? Trọng số là gì? Chọn cấu trúc dữ liệu nào để lưu (vd: Danh sách kề, HashSet, MinPQ...)?</em></li>
          <li><strong>Bước 2 — Ý tưởng thuật toán (1–2 dòng ngắn gọn!):</strong> Quy về thuật toán đã học (vd: <em>"Tìm cây đường đi ngắn nhất từ máy k bằng Dijkstra; thời gian cả mạng nhận được tin chính là <code>max(distTo[v])</code> trên mọi máy v!"</em> — Câu 6 Đề CK2 25-26!).</li>
          <li><strong>Bước 3 — Viết mã giả rõ nghĩa:</strong> Được gọi thẳng hàm/cấu trúc đã học (<code>Dijkstra(G, s)</code>, <code>Kruskal(G)</code>, <code>Topological(G)</code>, <code>UF</code>, <code>MinPQ</code>, <code>HashSet</code>) nếu đề không yêu cầu viết tường minh thuật toán đó!</li>
          <li><strong>Bước 4 — Đánh giá độ phức tạp Thời gian &amp; Bộ nhớ:</strong> Ghi rõ theo <code>N, M</code> hoặc <code>V, E</code> (ví dụ: thời gian <code>O((V + E) log V)</code>, bộ nhớ <code>O(V + E)</code>).</li>
        </ol>
      </div>

      <div class="callout callout-trap">
        <div class="callout-title">⚠️ Bẫy kinh điển: Cộng thêm hằng số dương +C vào mọi cạnh!</div>
        <ul style="margin:0.2rem 0 0;padding-left:1.15rem;">
          <li><strong>Với MST:</strong> Mọi cây khung đều có ĐÚNG <code>V − 1</code> cạnh nên tổng trọng số cây nào cũng tăng đúng <code>(V−1)·C</code> ⇒ <strong>MST KHÔNG THAY ĐỔI!</strong></li>
          <li><strong>Với Đường đi ngắn nhất (SP):</strong> Hai đường đi có thể có <em>số cạnh khác nhau</em>! Ví dụ đường <code>A→B→C</code> (trọng số <code>1+1=2</code>) ngắn hơn <code>A→C</code> (trọng số <code>3</code>), nhưng cộng <code>+10</code> vào mỗi cạnh thì <code>A→B→C</code> thành <code>22</code> lại DÀI hơn <code>A→C</code> (<code>13</code>) ⇒ <strong>Đường đi ngắn nhất CÓ THỂ THAY ĐỔI!</strong></li>
        </ul>
      </div>
    `,
    minichecks: [
      {
        unit: "Mục 1 · Cut Property & MST",
        question: "Cộng thêm một hằng số dương C = 100 vào trọng số của TẤT CẢ các cạnh trong đồ thị có làm thay đổi Cây bao trùm nhỏ nhất (MST) và Đường đi ngắn nhất (SP) không?",
        options: [
          "Cả MST và SP đều không thay đổi",
          "MST KHÔNG thay đổi, còn Đường đi ngắn nhất CÓ THỂ thay đổi",
          "MST thay đổi, còn Đường đi ngắn nhất không đổi",
          "Cả MST và SP đều luôn thay đổi"
        ],
        answer: 1,
        explain: "Mọi cây khung đều có đúng V−1 cạnh (cùng tăng (V−1)C) nên MST bất biến; còn các đường đi từ s→t có số cạnh khác nhau nên SP có thể đổi!"
      },
      {
        unit: "Mục 1 · Kruskal vs Prim",
        question: "Độ phức tạp thời gian của thuật toán Kruskal (dùng Union-Find) và thuật toán Prim bản Eager (dùng IndexMinPQ) lần lượt là:",
        options: [
          "Kruskal: O(E log E) ; Prim (Eager): O(E log V)",
          "Kruskal: O(V²) ; Prim: O(V + E)",
          "Kruskal: O(V log V) ; Prim: O(E²)",
          "Cả hai đều là O(V + E)"
        ],
        answer: 0,
        explain: "Kruskal bị chi phối bởi bước sắp xếp E cạnh O(E log E); Prim Eager thực hiện tối đa E lần giảm khóa trên IndexMinPQ kích thước V ⇒ O(E log V)."
      },
      {
        unit: "Mục 2 · Phân loại Đường đi ngắn nhất",
        question: "Cho một đồ thị CÓ HƯỚNG KHÔNG CÓ CHU TRÌNH (DAG) chứa cả CẠNH TRỌNG SỐ ÂM. Thuật toán tìm đường đi ngắn nhất nhanh nhất là:",
        options: [
          "Dijkstra — O(E log V)",
          "Sắp xếp Tô pô rồi dãn cạnh theo thứ tự tô pô — O(V + E)",
          "Bellman–Ford — O(V·E)",
          "BFS — O(V + E)"
        ],
        answer: 1,
        explain: "Dijkstra sai khi có cạnh âm; Bellman-Ford đúng nhưng chậm O(VE); Acyclic SP (Toposort + relax) xử lý được cả cạnh âm chỉ trong O(V + E)!"
      },
      {
        unit: "Mục 2 · Dijkstra đa nguồn",
        question: "Bài toán quân đội đóng sẵn ở M đảo lớn, cần tìm tuyến bay ngắn nhất (có trọng số thời gian dương) tới mọi đảo còn lại (Đề CK1 2024–2025). Cách tối ưu nhất là:",
        options: [
          "Chạy lại Dijkstra độc lập M lần rồi lấy min — O(M·E log V)",
          "Thêm 1 đỉnh ảo nối cạnh trọng số 0 tới cả M đảo lớn (hoặc đẩy sẵn M đảo lớn với dist=0 vào MinPQ) rồi chạy Dijkstra ĐÚNG 1 LẦN — O(E log V)!",
          "Dùng thuật toán Kruskal",
          "Dùng DFS từ từng đảo lớn"
        ],
        answer: 1,
        explain: "Multi-source Dijkstra chỉ cần 1 lần chạy O(E log V) bằng cách khởi tạo distTo[s] = 0 cho mọi nguồn s ∈ S hoặc nối đỉnh ảo cạnh trọng số 0!"
      },
      {
        unit: "Mục 3 · Ứng dụng Truyền tin mạng",
        question: "Mạng n máy tính và m đường truyền 1 chiều (u, v, t). Tại t=0 máy k gửi tin đi đồng thời trên mọi đường ra. Thời gian để TẤT CẢ n máy đều nhận được tin tương đương đại lượng nào? (Đề CK2 2025–2026)",
        options: [
          "Tổng trọng số của Cây bao trùm nhỏ nhất (MST)",
          "Giá trị lớn nhất max_{v} distTo[v] từ nguồn k bằng Dijkstra (nếu có máy dist = ∞ thì không truyền hết được)",
          "Tổng tất cả distTo[v] từ nguồn k",
          "Cạnh có trọng số lớn nhất trong đồ thị"
        ],
        answer: 1,
        explain: "Mỗi máy v nhận được tin sớm nhất tại thời điểm distTo[v] (đường ngắn nhất từ k tới v). Vì các máy truyền song song, cả mạng xong hết khi máy chậm nhất nhận được tin = max(distTo[v])!"
      },
      {
        unit: "Mục 2 · Bellman-Ford",
        question: "Thuật toán Bellman–Ford làm cách nào để phát hiện đồ thị có chứa chu trình âm (từ đỉnh nguồn s)?",
        options: [
          "Kiểm tra xem có cạnh nào có trọng số < 0 không",
          "Sau V − 1 vòng lặp dãn toàn bộ E cạnh, chạy thêm 1 vòng kiểm tra: nếu vẫn có cạnh dãn làm giảm được distTo[v] thì có chu trình âm!",
          "Chạy BFS kiểm tra chu trình lẻ",
          "Kiểm tra xem tổng trọng số đồ thị có âm không"
        ],
        answer: 1,
        explain: "Đường đi đơn ngắn nhất có tối đa V − 1 cạnh; nếu sau V − 1 lượt dãn cạnh mà khoảng cách vẫn còn giảm được nữa thì chắc chắn tồn tại chu trình âm!"
      }
    ]
  }
]);
