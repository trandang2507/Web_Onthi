/* ============================================================================
   data/dsa-cheatsheet.js — Sổ Tay Tổng Hợp CTDL&GT (Độ phức tạp, Bộ nhớ, Mẫu 4 bước & 15 Bẫy)
   ============================================================================ */

window.DSA_CHEATSHEET = {
  tables: [
    {
      tag: "Phần II · Sắp xếp",
      title: "1. Bảng Tổng Hợp 6 Thuật Toán Sắp Xếp (Chắc chắn tra lại trước khi thi!)",
      html: `
        <div class="table-wrap"><table class="ex-tbl">
          <thead><tr><th>Thuật toán</th><th>Best Case</th><th>Average Case</th><th>Worst Case</th><th>Bộ nhớ phụ (In-place?)</th><th>Ổn định (Stable)?</th><th>Đặc điểm / Dữ liệu phù hợp</th></tr></thead>
          <tbody>
            <tr><td><strong>Selection Sort</strong></td><td><code>~½ N²</code></td><td><code>~½ N²</code></td><td><code>~½ N²</code></td><td class="cell-hi"><code>O(1)</code> — Có</td><td class="cell-dup">Không</td><td>Luôn đổi chỗ <code>N</code> lần (ít ghi nhất!)</td></tr>
            <tr><td><strong>Insertion Sort</strong></td><td class="cell-hi"><code>Θ(N)</code></td><td><code>~¼ N²</code></td><td><code>~½ N²</code></td><td class="cell-hi"><code>O(1)</code> — Có</td><td class="cell-hi"><strong>Có</strong></td><td>Cực nhanh với mảng <strong>gần sắp xếp / đã sort</strong>!</td></tr>
            <tr><td><strong>Shellsort (3x+1)</strong></td><td><code>O(N log N)</code></td><td>?</td><td><code>O(N^(3/2))</code></td><td class="cell-hi"><code>O(1)</code> — Có</td><td class="cell-dup">Không</td><td>Code cực ngắn, nhanh cỡ vừa</td></tr>
            <tr><td><strong>Mergesort</strong></td><td><code>~½ N log₂ N</code></td><td><code>~N log₂ N</code></td><td class="cell-hi"><code>~N log₂ N</code></td><td class="cell-dup"><code>Θ(N)</code> — <strong>Không</strong></td><td class="cell-hi"><strong>Có</strong></td><td>Đảm bảo <code>O(N log N)</code> &amp; ổn định</td></tr>
            <tr><td><strong>Quicksort (có Shuffle)</strong></td><td><code>~N log₂ N</code></td><td class="cell-hi"><code>~1.39 N log₂ N</code></td><td class="cell-dup"><code>~½ N²</code></td><td class="cell-hi"><code>O(log N)</code> — Có</td><td class="cell-dup">Không</td><td>Nhanh nhất thực tế! (3-way đạt <code>Θ(N)</code> với ít khóa phân biệt)</td></tr>
            <tr><td><strong>Heapsort</strong></td><td><code>~N log₂ N</code></td><td><code>~2N log₂ N</code></td><td class="cell-hi"><code>~2N log₂ N</code></td><td class="cell-hi"><code>O(1)</code> — Có</td><td class="cell-dup">Không</td><td>Duy nhất vừa <code>O(N log N)</code> worst vừa <code>O(1)</code> RAM!</td></tr>
          </tbody>
        </table></div>
      `
    },
    {
      tag: "Phần I & III · CTDL",
      title: "2. Bảng Độ Phức Tạp Cấu Trúc Dữ Liệu (Stack, Queue, Heap, BST, Balanced, Hash)",
      html: `
        <div class="table-wrap"><table class="ex-tbl">
          <thead><tr><th>Cấu trúc dữ liệu</th><th>Search / Peek</th><th>Insert</th><th>Delete</th><th>Thao tác có thứ tự</th><th>Ghi chú quan trọng</th></tr></thead>
          <tbody>
            <tr><td><strong>Stack / Queue (DSLK đơn)</strong></td><td><code>O(1)</code> (đầu)</td><td class="cell-hi"><code>O(1)</code> worst</td><td class="cell-hi"><code>O(1)</code> worst</td><td>Không</td><td><code>~40N bytes</code> (64-bit)</td></tr>
            <tr><td><strong>Stack / Queue (Resizing Array)</strong></td><td><code>O(1)</code></td><td><code>O(1)</code> amort · <code>O(N)</code> worst</td><td><code>O(1)</code> amort · <code>O(N)</code> worst</td><td>Không</td><td>Nhân đôi khi đầy, giảm nửa khi ≤ 1/4</td></tr>
            <tr><td><strong>Binary Heap (Priority Queue)</strong></td><td><code>O(1)</code> (max/min)</td><td class="cell-hi"><code>O(log N)</code> worst</td><td class="cell-hi"><code>O(log N)</code> (delMax)</td><td>Chỉ max/min</td><td>Build bottom-up: <code>Θ(N)</code> (&lt;2N so sánh)</td></tr>
            <tr><td><strong>BST thông thường</strong></td><td><code>O(log N)</code> TB · <code>O(N)</code> worst</td><td><code>O(log N)</code> TB · <code>O(N)</code> worst</td><td><code>O(log N)</code> TB · <code>O(N)</code> worst</td><td class="cell-hi"><strong>Có</strong></td><td>Suy biến <code>O(N)</code> khi chèn dãy đã sort!</td></tr>
            <tr class="row-ok"><td><strong>AVL / 2-3 / Red-Black (LLRB)</strong></td><td class="cell-hi"><strong>O(log N) worst</strong></td><td class="cell-hi"><strong>O(log N) worst</strong></td><td class="cell-hi"><strong>O(log N) worst</strong></td><td class="cell-hi"><strong>Có</strong></td><td>Đảm bảo hiệu năng xấu nhất + <code>floor/rank/range</code></td></tr>
            <tr><td><strong>Hash Table (Chaining / Probing)</strong></td><td class="cell-hi"><strong>O(1) TB</strong> · <code>O(N)</code> worst</td><td class="cell-hi"><strong>O(1) TB</strong> · <code>O(N)</code> worst</td><td class="cell-hi"><strong>O(1) TB</strong> · <code>O(N)</code> worst</td><td class="cell-dup"><strong>Không!</strong></td><td>Chaining: <code>M ~ N/5</code>; Probing: <code>α = N/M ≤ ½</code></td></tr>
          </tbody>
        </table></div>
      `
    },
    {
      tag: "Phần IV · Đồ thị",
      title: "3. Bảng Thuật Toán Đồ Thị (3 Cách lưu, Duyệt, Topo, MST & Đường đi ngắn nhất)",
      html: `
        <div class="table-wrap"><table class="ex-tbl">
          <thead><tr><th>Thuật toán / Bài toán</th><th>Điều kiện áp dụng</th><th>Thời gian (Danh sách kề)</th><th>Bộ nhớ</th><th>CTDL cốt lõi</th></tr></thead>
          <tbody>
            <tr><td><strong>DFS / Thành phần liên thông / Chu trình</strong></td><td>Vô hướng &amp; Có hướng</td><td class="cell-hi"><code>O(V + E)</code></td><td><code>O(V)</code></td><td>Đệ quy / Stack (+ <code>onStack[]</code> cho có hướng)</td></tr>
            <tr><td><strong>BFS / Đường ngắn nhất không trọng số</strong></td><td>Không trọng số (hoặc mọi cạnh bằng nhau)</td><td class="cell-hi"><code>O(V + E)</code></td><td><code>O(V)</code></td><td><strong>Queue (FIFO)</strong></td></tr>
            <tr><td><strong>Topological Sort</strong></td><td><strong>DAG</strong> (Có hướng không chu trình)</td><td class="cell-hi"><code>O(V + E)</code></td><td><code>O(V)</code></td><td>DFS Reverse Postorder hoặc Kahn (Queue + <code>indegree</code>)</td></tr>
            <tr><td><strong>Kruskal MST</strong></td><td>Vô hướng, trọng số bất kỳ</td><td><code>O(E log E)</code></td><td><code>O(E + V)</code></td><td>Sort cạnh + <strong>Union-Find</strong></td></tr>
            <tr><td><strong>Prim MST</strong></td><td>Vô hướng liên thông, trọng số bất kỳ</td><td>Lazy <code>O(E log E)</code> · Eager <code>O(E log V)</code></td><td><code>O(E)</code> / <code>O(V)</code></td><td>MinPQ / IndexMinPQ</td></tr>
            <tr class="row-ok"><td><strong>Dijkstra SP</strong></td><td><strong>Trọng số không âm (w ≥ 0)</strong></td><td><code>O(E log V)</code></td><td><code>O(V)</code></td><td>MinPQ / IndexMinPQ</td></tr>
            <tr class="row-ok"><td><strong>Acyclic SP (Toposort SP)</strong></td><td><strong>DAG (cho phép cả cạnh âm!)</strong></td><td class="cell-hi"><strong>O(V + E)</strong></td><td><code>O(V)</code></td><td>Topological order + <code>relax(v)</code></td></tr>
            <tr><td><strong>Bellman–Ford SP</strong></td><td>Tổng quát có cạnh âm (phát hiện chu trình âm)</td><td><code>O(V · E)</code></td><td><code>O(V)</code></td><td>Lặp <code>V − 1</code> vòng dãn tất cả <code>E</code> cạnh</td></tr>
          </tbody>
        </table></div>
      `
    },
    {
      tag: "Phần I · Bộ nhớ 64-bit",
      title: "4. Công Thức Tính Nhanh Bộ Nhớ 64-bit (Java / COS226)",
      html: `
        <div class="table-wrap"><table class="ex-tbl">
          <thead><tr><th>Mục</th><th>Số bytes</th><th>Ghi nhớ</th></tr></thead>
          <tbody>
            <tr><td><code>boolean, byte</code> / <code>char, short</code> / <code>int, float</code> / <code>long, double</code></td><td><code>1 / 2 / 4 / 8 B</code></td><td>Kiểu nguyên thủy</td></tr>
            <tr><td>Tham chiếu (reference) / Object overhead / Inner class ref</td><td><code>8B / 16B / +8B</code></td><td>Mọi object làm tròn lên bội 8B</td></tr>
            <tr><td>Mảng 1 chiều kiểu T độ dài N</td><td><code>24 + N × size(T)</code></td><td><code>int[N] ~ 4N</code> · <code>double[N] ~ 8N</code> · <code>Object[N] ~ 8N</code></td></tr>
            <tr><td>1 nút <code>Node</code> của DSLK đơn (inner class: item + next)</td><td><code>16 + 8 + 8 + 8 = 40 B</code></td><td>DSLK n nút tốn <code>~ 40n bytes</code></td></tr>
          </tbody>
        </table></div>
      `
    }
  ],
  templates: [
    {
      num: "Mẫu 1",
      tag: "Đồ thị không trọng số / Lưới 2D",
      keyword: "Ít bước nhất, quân Mã bàn cờ, mê cung, chặng bay cùng thời gian",
      template: "1. Mô hình hóa: Mỗi ô / trạng thái là 1 đỉnh; mỗi bước đi hợp lệ là 1 cạnh vô hướng không trọng số. Lưu bằng Danh sách kề (hoặc sinh trực tiếp 4/8 hướng trên lưới).\n2. Ý tưởng: Chạy BFS từ đỉnh xuất phát s dùng Queue, lưu distTo[] và edgeTo[] để truy vết đường đi ít cạnh nhất.\n3. Độ phức tạp: Thời gian O(V + E) (lưới N×N là O(N²)), bộ nhớ O(V).",
      trap: "TUYỆT ĐỐI không dùng DFS để tìm đường đi ít bước nhất; nhớ đánh dấu marked[w] = true NGAY KHI đẩy vào Queue!"
    },
    {
      num: "Mẫu 2",
      tag: "Đường đi ngắn nhất có trọng số ≥ 0 & Đa nguồn",
      keyword: "Thời gian ngắn nhất, truyền tin cả mạng, nhiều trạm xuất phát M đảo lớn",
      template: "1. Mô hình hóa: Đồ thị có hướng (hoặc vô hướng) có trọng số dương, lưu bằng Danh sách kề.\n2. Ý tưởng:\n   - Đơn nguồn (truyền tin mạng): Chạy Dijkstra(G, k) → đáp án là max_{v} distTo[v] (nếu có đỉnh ∞ thì trả về -1).\n   - Đa nguồn (M đảo lớn): Tạo đỉnh ảo S_0 nối cạnh trọng số 0 tới cả M nguồn (hoặc đẩy sẵn M nguồn với dist=0 vào MinPQ) rồi chạy Dijkstra ĐÚNG 1 LẦN!\n3. Độ phức tạp: Thời gian O((V + E) log V), bộ nhớ O(V + E).",
      trap: "Không chạy lặp Dijkstra M lần (bị O(M·E log V) quá chậm!). Nhớ kiểm tra điều kiện trọng số không âm!"
    },
    {
      num: "Mẫu 3",
      tag: "Cây khung nhỏ nhất & Chia k cụm (k-Clustering)",
      keyword: "Nối liên thông tổng chi phí nhỏ nhất / Chia n điểm thành k cụm tách biệt nhất",
      template: "1. Mô hình hóa: Mỗi địa điểm là 1 đỉnh; mỗi cặp có cạnh vô hướng trọng số = chi phí / khoảng cách Euclid.\n2. Ý tưởng:\n   - Nối liên thông tổng min: Chạy Kruskal (hoặc Prim) tìm MST.\n   - Chia thành k cụm: Sắp xếp cạnh tăng dần, dùng Union-Find (ban đầu count = n), gộp cạnh không tạo chu trình và giảm count-- cho đến khi count == k thì dừng!\n3. Độ phức tạp: Thời gian O(E log E) (nếu đồ thị đầy đủ n điểm: E = O(n²) ⇒ O(n² log n)), bộ nhớ O(E).",
      trap: "Với bài toán chia k cụm, nhớ dừng khi count == k (tức sau đúng n − k lần union thành công), KHÔNG chạy hết tới n − 1!"
    },
    {
      num: "Mẫu 4",
      tag: "Phụ thuộc thứ tự / Đường dài nhất DAG",
      keyword: "Lịch học môn tiên quyết, thứ tự công việc, đường đi có cạnh âm không chu trình",
      template: "1. Mô hình hóa: Đồ thị có hướng (cạnh u → v nghĩa là u phải làm trước v), lưu bằng Danh sách kề.\n2. Ý tưởng:\n   - Kiểm tra khả thi & xếp lịch: Dùng Kahn (Queue + indegree[]) hoặc DFS Reverse Postorder; có chu trình ⇔ không xếp được.\n   - Đường đi ngắn nhất trên DAG (kể cả cạnh âm): Duyệt v theo thứ tự tô pô và gọi relax(v). Đường đi DÀI NHẤT: đảo dấu trọng số cạnh (w → −w) rồi chạy Acyclic SP!\n3. Độ phức tạp: Thời gian O(V + E), bộ nhớ O(V + E).",
      trap: "Không dùng BFS khoảng cách làm thứ tự tô pô; không dùng Dijkstra khi đảo dấu thành cạnh âm!"
    },
    {
      num: "Mẫu 5",
      tag: "Thiết kế CTDL kết hợp (UniStack, Tournament, Top-M, Running Median)",
      keyword: "Kết hợp 2 yêu cầu nhanh O(log N) worst-case hoặc O(1) trung bình",
      template: "• Tra cứu nhanh O(1) TB (không cần thứ tự): HashMap / HashSet.\n• Đảm bảo O(log N) WORST-CASE hoặc cần min/max/range: TreeMap / Red-Black Tree.\n• Cần rút liên tục min/max động (Top-M, Running Median, gộp bánh): MinPQ / MaxPQ (Binary Heap).\n• Cần xóa 1 phần tử ở giữa O(1) khi đã có vị trí (UniStack / LRU Cache): Danh sách liên kết đôi (DLL) + Map<Key, Node>!",
      trap: "Đọc kỹ đề có ghi 'trong trường hợp TỒI NHẤT O(log n)' không! Nếu có worst-case O(log n) thì PHẢI dùng Balanced BST (TreeMap), KHÔNG được dùng HashMap (worst-case O(n))!"
    }
  ],
  traps: [
    { num: "Bẫy 01", title: "Nhầm Big-O với Big-Theta trong đề thi lý thuyết", body: "f(n) = 2n² + 5n thuộc O(n²) VÀ cũng thuộc O(n³), Ω(n), Ω(log n), nhưng CHỈ thuộc duy nhất Θ(n²) và ~ 2n²!" },
    { num: "Bẫy 02", title: "Quên hệ số dẫn đầu ở ký hiệu xấp xỉ ~", body: "f(n) = 3n√n + n log n thì f(n) ~ 3n√n (KHÔNG phải ~ n√n!). Ký hiệu ~ giữ nguyên hệ số của số hạng bậc cao nhất." },
    { num: "Bẫy 03", title: "Tưởng N + N/2 + N/4 + ... + 1 là O(N log N)", body: "Tổng cấp số nhân công bội 1/2 bằng ~2N = Θ(N) tuyến tính! Chỉ khi vòng lặp trong luôn chạy N lần ở cả log N tầng mới là Θ(N log N)." },
    { num: "Bẫy 04", title: "Quên kiểm tra độ dài mảng là 2n hay 4n trong câu đếm so sánh", body: "COS226 rất hay cho mảng dài 2n hoặc 4n! Selection Sort trên mảng dài 2n tốn ½(2n)² = ~2n² (không phải ½n²!)." },
    { num: "Bẫy 05", title: "Nghĩ mọi nút tầng trên trong Max-Heap đều ≥ mọi nút tầng dưới", body: "SAI! Max-Heap chỉ đảm bảo cha ≥ con trên CÙNG một nhánh từ gốc xuống lá; hai nút khác nhánh không có ràng buộc thứ tự." },
    { num: "Bẫy 06", title: "Nhầm Heapsort là ổn định hoặc Mergesort là tại chỗ", body: "Ngược lại: Mergesort ỔN ĐỊNH nhưng KHÔNG tại chỗ (tốn aux[N]); Heapsort TẠI CHỖ O(1) nhưng KHÔNG ổn định!" },
    { num: "Bẫy 07", title: "Quên vai trò của Shuffle & dừng tại khóa bằng pivot trong Quicksort", body: "Không shuffle gặp mảng đã sort ⇒ Θ(N²). Không dừng con trỏ khi bằng pivot gặp mảng toàn khóa giống nhau ⇒ cũng Θ(N²)!" },
    { num: "Bẫy 08", title: "Kiểm tra BST hợp lệ bằng cách chỉ so sánh nút với 2 con trực tiếp", body: "Sai hoàn toàn! Phải truyền khoảng hợp lệ (min, max) xuống cây con hoặc kiểm tra Inorder tăng dần nghiêm ngặt." },
    { num: "Bẫy 09", title: "Nghĩ LLRB có thể xoay trái 2 lần liên tiếp khi chèn", body: "Không thể! Sau rotateLeft, liên kết đỏ nằm bên trái; muốn đẩy đỏ lên tầng cha bắt buộc phải đi qua flipColors. Ngược lại, sau rotateRight thì LUÔN có flipColors ngay sau đó!" },
    { num: "Bẫy 10", title: "Xóa khóa trong Linear Probing bằng cách chỉ gán ô đó thành null", body: "Gán null làm gãy chuỗi dò khiến tìm kiếm các khóa nằm sau ô đó trả về null sai! Bắt buộc phải rehash lại cả cụm phía sau." },
    { num: "Bẫy 11", title: "Dùng HashMap khi đề yêu cầu O(log N) TRƯỜNG HỢP TỒI NHẤT", body: "HashMap chỉ đạt O(1) trung bình, trường hợp xấu nhất là O(N)! Khi đề đòi worst-case O(log N) (UniStack, Tournament) bắt buộc dùng Red-Black Tree / AVL (TreeMap)." },
    { num: "Bẫy 12", title: "Dùng DFS tìm đường đi ngắn nhất hoặc dùng BFS tìm thứ tự Tô pô", body: "DFS không đảm bảo đường đi ít cạnh nhất (phải dùng BFS). BFS khoảng cách không đảm bảo thứ tự tô pô (phải dùng DFS Reverse Postorder hoặc Kahn)." },
    { num: "Bẫy 13", title: "Phát hiện chu trình đồ thị có hướng chỉ dùng mảng marked[]", body: "Gặp đỉnh đã marked ở đồ thị có hướng chưa chắc là chu trình (vd hình thoi 0→1→3, 0→2→3). Phải dùng thêm onStack[]!" },
    { num: "Bẫy 14", title: "Tưởng cộng hằng số dương +C vào mọi cạnh không đổi Đường đi ngắn nhất", body: "MST không đổi (mọi cây khung đều có đúng V−1 cạnh), nhưng Đường đi ngắn nhất CÓ THỂ ĐỔI vì hai đường đi có thể khác số cạnh!" },
    { num: "Bẫy 15", title: "Tưởng cạnh lớn nhất đồ thị KHÔNG BAO GIỜ thuộc MST", body: "Nếu cạnh lớn nhất là một CẦU (xóa đi làm đồ thị mất liên thông, không thuộc chu trình nào) thì nó BẮT BUỘC phải thuộc MST!" }
  ]
};
