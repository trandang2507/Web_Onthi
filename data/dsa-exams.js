/* ============================================================================
   data/dsa-exams.js — Ngân hàng 36 Câu Thi Chuẩn Đề Cương CTDL&GT (DSA_On_Thi.pdf)
   & 6 Đề Thi Thử Cuối Kỳ (75 phút UET.CS / 90 phút INT · 10.0 điểm)
   Tỷ lệ chuẩn: (Nhớ + Hiểu) ~60% → Áp dụng ~30% → Phân tích & Thiết kế ~10–20%
   Mọi đề được TỰ CHẤM CHUẨN XÁC bằng bộ máy mô phỏng & kiểm chứng DSA_GRADER!
   ============================================================================ */

window.DSA_EXAM_BANK = [
  // ==========================================================================
  // SLOT 1 (6 CÂU · 1.5đ): ĐỘ PHỨC TẠP MÃ GIẢ & BỘ NHỚ 64-BIT (2 Ý × 0.75đ)
  // ==========================================================================
  {
    id: "de-s1-1",
    slot: 1,
    pts: 1.5,
    level: "Nhớ & Hiểu",
    topic: "Độ phức tạp mã giả & Bộ nhớ 64-bit",
    type: "mcq-pair",
    title: "Phân tích số phép toán vòng lặp & Bộ nhớ BST 64-bit",
    items: [
      {
        label: "1a", pts: 0.75,
        prompt: "Đoạn mã dưới đây (Đề CK1 UET 2025–2026) thực hiện phép nhân (i = i * 2) bao nhiêu lần theo N?",
        code: "int process_data(int N) {\n  int count = 0, i = 1;\n  while (i < N) {\n    count = count + 1;\n    i = i * 2;\n  }\n  return count;\n}",
        options: ["Θ(1)", "Θ(log N) (~ log₂ N)", "Θ(√N)", "Θ(N)"],
        answer: 1,
        explain: "Sau k bước nhân đôi, i = 2ᵏ. Vòng lặp dừng khi 2ᵏ ≥ N ⇔ k = ⌈log₂ N⌉ ⇒ độ phức tạp Θ(log N)."
      },
      {
        label: "1b", pts: 0.75,
        prompt: "Một đối tượng BST<Key, Value> cài theo Java 64-bit có inner class Node chứa 5 tham chiếu (key, val, parent, left, right) và 1 int count. Không tính đối tượng Key/Value của client, cây n nút tốn xấp xỉ bao nhiêu byte? (COS226)",
        options: ["~ 40n bytes", "~ 56n bytes", "~ 64n bytes", "~ 72n bytes"],
        answer: 3,
        explain: "Mỗi Node = 16B (overhead) + 8B (inner class) + 5×8B (5 refs) + 4B (int) + 4B (padding) = 72 bytes ⇒ ~ 72n bytes!"
      }
    ]
  },
  {
    id: "de-s1-2",
    slot: 1,
    pts: 1.5,
    level: "Nhớ & Hiểu",
    topic: "Độ phức tạp vòng lặp lồng nhau & Truy nhập mảng",
    type: "mcq-pair",
    title: "Đếm số lần gọi op() & Hàm Function2 (CK2 2025–2026)",
    items: [
      {
        label: "1a", pts: 0.75,
        prompt: "Đoạn mã dưới đây (COS226 Midterm f25) gọi hàm op() xấp xỉ bao nhiêu lần theo ký hiệu ~?",
        code: "for (int i = 0; i < n*n; i++)\n  for (int j = i + 1; j < n*n; j++)\n    for (int k = 1; k <= n*n; k = k * 2)\n      op();",
        options: ["~ ½ n² log₂ n", "~ ½ n⁴ log₂ n", "~ n⁴ log₂ n", "~ 2 n⁴ log₂ n"],
        answer: 2,
        explain: "2 vòng ngoài chạy (n²)(n²−1)/2 ~ ½ n⁴ lần; vòng k chạy log₂(n²) = 2 log₂ n lần ⇒ tích = ~ n⁴ log₂ n!"
      },
      {
        label: "1b", pts: 0.75,
        prompt: "Độ phức tạp Big-O của đoạn mã sau (Đề CK2 UET 2025–2026) là bao nhiêu?",
        code: "for (int i = 0; i < n; i++)\n  for (int j = 0; j < m; j++) {\n    int x = 0;\n    for (int k = 0; k < n; k++) x += k;\n    for (int k = 0; k < m; k++) x += k;\n  }",
        options: ["O(n · m)", "O(n² + m²)", "O(n · m · (n + m))", "O(n² · m²)"],
        answer: 2,
        explain: "2 vòng ngoài chạy n·m lượt, mỗi lượt thực hiện 2 vòng nối tiếp tốn (n + m) bước ⇒ O(n · m · (n + m))."
      }
    ]
  },
  {
    id: "de-s1-3",
    slot: 1,
    pts: 1.5,
    level: "Nhớ & Hiểu",
    topic: "Ký hiệu tiệm cận O, Ω, Θ & Hàm merge()",
    type: "mcq-pair",
    title: "Phân biệt O / Ω / Θ & Đếm truy nhập mảng hàm merge (CK1 2024–2025)",
    items: [
      {
        label: "1a", pts: 0.75,
        prompt: "Hàm merge(int a[], int aux[], int N) sao chép N phần tử sang aux rồi trộn 2 nửa đã sắp xếp về lại a[]. Số lần truy nhập mảng trong Best case và Worst case lần lượt là:",
        options: ["~ N và ~ 2N", "~ 4N và ~ 6N (đều tuyến tính Θ(N))", "~ ½ N log₂ N và ~ N log₂ N", "~ ¼ N² và ~ ½ N²"],
        answer: 1,
        explain: "Copy sang aux tốn 2N truy nhập; vòng trộn tốn 2N (best case: 1 nửa hết sớm) đến 4N (worst case: so sánh + gán mỗi bước) ⇒ ~4N đến ~6N."
      },
      {
        label: "1b", pts: 0.75,
        prompt: "Với hàm f(n) = 2n² + 2n + 6 log₂ n, tập hợp ký hiệu toán học nào dưới đây CHỈ CHỨA các mô tả ĐÚNG?",
        options: [
          "O(n), O(n²), Θ(n²)",
          "O(n²), O(n³), Ω(n), Ω(n²), Θ(n²)",
          "O(n²), Ω(n³), ~ n²",
          "O(log n), Ω(log n), Θ(n²)"
        ],
        answer: 1,
        explain: "2n²+2n+6 log₂ n có cận trên O(n²), O(n³); cận dưới Ω(log n), Ω(n), Ω(n²); cận chặt Θ(n²) và xấp xỉ ~ 2n²."
      }
    ]
  },
  {
    id: "de-s1-4",
    slot: 1,
    pts: 1.5,
    level: "Nhớ & Hiểu",
    topic: "Bộ nhớ 64-bit LinearProbing & Vòng lặp hình học",
    type: "mcq-pair",
    title: "Bộ nhớ LinearProbingHashST & Tổng chuỗi hình học",
    items: [
      {
        label: "1a", pts: 0.75,
        prompt: "LinearProbingHashST lưu int[] keys (4B/ô) và String[] vals (8B/ô), tăng ×2 khi đầy ≥ ½ và giảm ÷2 khi đầy ≤ ⅛. Không tính đối tượng String, bộ nhớ XẤU NHẤT cho n cặp key-val là: (COS226 f25)",
        options: ["~ 12n bytes", "~ 24n bytes", "~ 48n bytes", "~ 96n bytes"],
        answer: 3,
        explain: "Xấu nhất mảng chỉ đầy 1/8 ⇒ kích thước mảng M = 8n ⇒ (4B + 8B) × 8n = ~ 96n bytes!"
      },
      {
        label: "1b", pts: 0.75,
        prompt: "Tổng số lần thực hiện sum++ của đoạn code dưới đây là:",
        code: "int sum = 0;\nfor (int n = N; n > 0; n /= 2)\n  for (int i = 0; i < n; i++)\n    sum++;",
        options: ["~ log₂ N (Θ(log N))", "~ 2N (Θ(N))", "~ N log₂ N (Θ(N log N))", "~ ½ N² (Θ(N²))"],
        answer: 1,
        explain: "Tổng N + N/2 + N/4 + ... + 1 ~ 2N ⇒ tuyến tính Θ(N)!"
      }
    ]
  },
  {
    id: "de-s1-5",
    slot: 1,
    pts: 1.5,
    level: "Nhớ & Hiểu",
    topic: "Đếm phép so sánh mảng 2n & Bước nhảy n/100",
    type: "mcq-pair",
    title: "Vòng lặp bước n/100 & Mảng đan xen độ dài 2n (COS226)",
    items: [
      {
        label: "1a", pts: 0.75,
        prompt: "Giả sử n chia hết cho 100. Đoạn mã dưới đây in từ 'hello' xấp xỉ bao nhiêu lần?",
        code: "for (int i = 1; i <= n; i++)\n  for (int j = n; j >= i; j--)\n    for (int k = 1; k <= n; k = k + n/100)\n      print(\"hello\");",
        options: ["~ 50 n²", "~ 100 n²", "~ n³ / 100", "~ 200 n"],
        answer: 0,
        explain: "2 vòng ngoài chạy n(n+1)/2 ~ ½ n²; vòng k chạy cố định 100 lần ⇒ ~ 50 n²!"
      },
      {
        label: "1b", pts: 0.75,
        prompt: "Trên mảng độ dài 2n có dạng [1, n+1, 2, n+2, ..., n, 2n], số phép so sánh của Selection Sort và Insertion Sort lần lượt xấp xỉ là:",
        options: ["~ ½ n² và ~ ¼ n²", "~ 2n² và ~ ½ n²", "~ 2n² và ~ 2n²", "~ n² và ~ n"],
        answer: 1,
        explain: "Mảng dài M = 2n: Selection Sort luôn tốn ½(2n)² = ~2n²; tổng số nghịch thế = 1+2+...+(n−1) ~ ½n² nên Insertion Sort tốn ~ ½n²!"
      }
    ]
  },
  {
    id: "de-s1-6",
    slot: 1,
    pts: 1.5,
    level: "Nhớ & Hiểu",
    topic: "Mảng co giãn 64-bit & Doubling Test",
    type: "mcq-pair",
    title: "Bộ nhớ Resizable Array ×4 / ÷2 & Suy luận Doubling Ratio",
    items: [
      {
        label: "1a", pts: 0.75,
        prompt: "Mảng co giãn chứa n giá trị double (8B/ô), tăng ×4 khi đầy và giảm ÷2 khi còn ⅓ dung lượng. Trường hợp xấu nhất mảng chiếm xấp xỉ bao nhiêu byte? (COS226 s25)",
        options: ["~ 8n bytes", "~ 16n bytes", "~ 24n bytes", "~ 32n bytes"],
        answer: 2,
        explain: "Xấu nhất mảng vừa dưới ngưỡng giảm nên chứa ⅓ dung lượng (M = 3n) ⇒ 3n × 8B = ~ 24n bytes!"
      },
      {
        label: "1b", pts: 0.75,
        prompt: "Đo thời gian thực nghiệm: N = 2.000 mất 0.25s; N = 4.000 mất 1.00s; N = 8.000 mất 4.00s. Theo định luật lũy thừa, với N = 16.000 thời gian dự kiến và bậc tăng trưởng là:",
        options: ["8.00s — Θ(N log N)", "16.00s — Θ(N²)", "32.00s — Θ(N³)", "4.00s — Θ(log N)"],
        answer: 1,
        explain: "Mỗi lần N tăng gấp 2 thì T(N) tăng gấp 4 = 2² ⇒ Θ(N²), nên N = 16.000 mất 4.00 × 4 = 16.00s!"
      }
    ]
  },

  // ==========================================================================
  // SLOT 2 (6 CÂU · 1.5đ): CHÙM 5 PHÁT BIỂU ĐÚNG / SAI KIỂU COS226 (5 × 0.3đ)
  // ==========================================================================
  {
    id: "de-s2-1",
    slot: 2,
    pts: 1.5,
    level: "Nhớ & Hiểu",
    topic: "Đúng / Sai Tổng hợp COS226 (f25)",
    type: "tf-group",
    title: "Xác định Đúng hay Sai cho 5 phát biểu sau (COS226 Midterm f25)",
    statements: [
      {
        text: "Mergesort thực hiện ~ 2n log₂ n phép so sánh khi sắp xếp MỌI mảng gồm 2n phần tử (cả trường hợp tốt nhất và xấu nhất).",
        answer: false,
        explain: "SAI — Trường hợp tốt nhất trên mảng dài 2n chỉ tốn ~ ½(2n) log₂(2n) ~ n log₂ n phép so sánh!"
      },
      {
        text: "Để tìm một khóa trong mảng đã sắp xếp độ dài 3n, mọi thuật toán dựa trên so sánh đều phải thực hiện Ω(log n) phép so sánh trong trường hợp tồi nhất.",
        answer: true,
        explain: "ĐÚNG — Chiều cao cây quyết định tối thiểu là ⌈log₂(3n + 1)⌉ = Ω(log n)."
      },
      {
        text: "Trong một Max-Heap có ít nhất 16 phần tử phân biệt, gọi x là khóa ở độ sâu 2 và y là khóa ở độ sâu 4; khi đó chắc chắn x ≥ y.",
        answer: false,
        explain: "SAI — Max-Heap chỉ đảm bảo cha ≥ con trên CÙNG 1 nhánh từ gốc xuống lá, hai nhánh khác nhau không bị ràng buộc!"
      },
      {
        text: "Cho hai cây BST, mỗi cây chứa n khóa (tổng 2n khóa phân biệt). Có thể tạo một cây BST chứa đủ 2n khóa đó bằng không quá 2n phép so sánh.",
        answer: true,
        explain: "ĐÚNG — Inorder hai cây ra 2 mảng sắp xếp (0 so sánh) → trộn (≤ 2n − 1 so sánh) → dựng cây cân bằng từ mảng (0 so sánh)!"
      },
      {
        text: "Khi chèn một khóa mới vào cây BST Đỏ–Đen nghiêng trái (LLRB), có thể xảy ra chuỗi liên tiếp 2 bước xoay trái (rotateLeft) không có lật màu hay xoay phải xen giữa.",
        answer: false,
        explain: "SAI — Sau rotateLeft, liên kết đỏ nằm bên trái; muốn lan đỏ lên tầng cha bắt buộc phải có flipColors xen giữa!"
      }
    ]
  },
  {
    id: "de-s2-2",
    slot: 2,
    pts: 1.5,
    level: "Nhớ & Hiểu",
    topic: "Đúng / Sai Tổng hợp COS226 (s25) & Đồ thị",
    type: "tf-group",
    title: "Xác định Đúng hay Sai cho 5 phát biểu sau (COS226 Midterm s25 & Đồ thị)",
    statements: [
      {
        text: "Cho hai danh sách liên kết đơn, mỗi danh sách chứa n phần tử đã sắp xếp tăng dần; có thể hợp nhất thành 1 danh sách liên kết đơn 2n phần tử đã sắp xếp với thời gian Θ(n) và bộ nhớ phụ Θ(1).",
        answer: true,
        explain: "ĐÚNG — Chỉ nối lại con trỏ next của các nút sẵn có bằng 2 con trỏ duyệt song song!"
      },
      {
        text: "Cho một cây BST Đỏ–Đen với n khóa phân biệt, có thể tạo một Binary Max-Heap chứa đúng n khóa đó bằng O(n) phép so sánh.",
        answer: true,
        explain: "ĐÚNG — Duyệt Inorder ra mảng đã sắp xếp (0 so sánh) rồi đảo ngược (hoặc Bottom-up Heapify < 2n so sánh)!"
      },
      {
        text: "Khi chèn một khóa vào cây BST Đỏ–Đen nghiêng trái (LLRB), mỗi phép xoay phải (rotateRight) đều có một phép đổi màu (flipColors) thực hiện ngay sau đó.",
        answer: true,
        explain: "ĐÚNG — Xoay phải sửa 2 liên kết đỏ liên tiếp bên trái thành nút có 2 con đỏ, lập tức kích hoạt flipColors!"
      },
      {
        text: "Heapsort là thuật toán sắp xếp ổn định (stable) và tại chỗ (in-place).",
        answer: false,
        explain: "SAI — Heapsort tại chỗ O(1) nhưng KHÔNG ổn định vì đổi chỗ tầm xa giữa gốc và đáy!"
      },
      {
        text: "Cộng thêm hằng số dương C = 10 vào trọng số mọi cạnh trong đồ thị sẽ không làm thay đổi Cây bao trùm nhỏ nhất (MST) và cũng không làm thay đổi Cây đường đi ngắn nhất từ nguồn s.",
        answer: false,
        explain: "SAI — MST không đổi (mọi cây khung có đúng V−1 cạnh), nhưng Đường đi ngắn nhất CÓ THỂ ĐỔI vì hai đường đi có thể khác số cạnh!"
      }
    ]
  },
  {
    id: "de-s2-3",
    slot: 2,
    pts: 1.5,
    level: "Nhớ & Hiểu",
    topic: "Đúng / Sai Sắp xếp, Stack/Queue & Bảng băm",
    type: "tf-group",
    title: "Xác định Đúng hay Sai về Stack/Queue, Sắp xếp & Bảng băm",
    statements: [
      {
        text: "Hàm pop() của Stack cài đặt bằng danh sách liên kết đơn có độ phức tạp thời gian trường hợp tồi nhất là Θ(1).",
        answer: true,
        explain: "ĐÚNG — Chỉ đổi con trỏ first = first.next, không bao giờ phải duyệt hay cấp phát lại."
      },
      {
        text: "Mergesort chuẩn là thuật toán sắp xếp tại chỗ (in-place) vì chỉ dùng mảng phụ aux[] có độ dài bằng đúng mảng gốc.",
        answer: false,
        explain: "SAI — Dùng mảng phụ Θ(N) chính là lý do Mergesort KHÔNG phải thuật toán tại chỗ (in-place đòi O(1) hoặc O(log N) phụ trợ)!"
      },
      {
        text: "Một mảng bất kỳ đã được sắp xếp giảm dần nghiêm ngặt luôn là biểu diễn mảng hợp lệ của một Binary Max-Heap.",
        answer: true,
        explain: "ĐÚNG — Với mọi chỉ số k < 2k và k < 2k+1, mảng giảm dần luôn thỏa a[k] > a[2k] và a[k] > a[2k+1]."
      },
      {
        text: "Khi xóa một khóa khỏi bảng băm Linear Probing, ta chỉ cần gán ô chứa khóa đó về null là đủ.",
        answer: false,
        explain: "SAI — Gán null làm đứt mạch dò tuyến tính; bắt buộc phải băm chèn lại (rehash) các khóa nằm sau trong cùng cụm!"
      },
      {
        text: "Nếu lưu đồ thị thưa (E = O(V)) bằng Danh sách kề, duyệt toàn bộ đồ thị bằng DFS hoặc BFS tốn thời gian O(V + E).",
        answer: true,
        explain: "ĐÚNG — Mỗi đỉnh thăm 1 lần và mỗi cạnh được xét tối đa 2 lần (vô hướng) hoặc 1 lần (có hướng) ⇒ O(V + E)."
      }
    ]
  },
  {
    id: "de-s2-4",
    slot: 2,
    pts: 1.5,
    level: "Nhớ & Hiểu",
    topic: "Đúng / Sai Cây tìm kiếm, Đồ thị có hướng & MST",
    type: "tf-group",
    title: "Xác định Đúng hay Sai về Cây tìm kiếm, Tô pô & Đồ thị",
    statements: [
      {
        text: "Thứ tự chèn các khóa vào một cây 2-3 hoặc cây Đỏ–Đen không quan trọng; với cùng một tập khóa, mọi thứ tự chèn đều tạo ra đúng cùng một hình dạng cây.",
        answer: false,
        explain: "SAI — Thứ tự chèn khác nhau có thể tạo hình dạng cây 2-3 và Red-Black khác nhau (chỉ kết quả duyệt Inorder mới giống hệt nhau!)."
      },
      {
        text: "Trong một cây BST chứa N khóa phân biệt, hàm get() trên cây LLRB (đỏ–đen nghiêng trái) dùng đúng mã nguồn giống hệt cây BST thường (không cần kiểm tra màu sắc).",
        answer: true,
        explain: "ĐÚNG — LLRB là một BST hợp lệ, việc tô màu chỉ dùng lúc cân bằng khi chèn/xóa!"
      },
      {
        text: "Chạy BFS từ đỉnh nguồn s trên một DAG rồi sắp xếp các đỉnh theo khoảng cách distTo[] tăng dần luôn cho một thứ tự sắp xếp Tô pô hợp lệ.",
        answer: false,
        explain: "SAI — Hai đỉnh cùng khoảng cách từ s (như 1 và 2 trong {0→1, 1→2, 0→2}) vẫn có thể có cạnh 1 → 2!"
      },
      {
        text: "Trong một đồ thị liên thông có trọng số cạnh phân biệt, cạnh có trọng số LỚN NHẤT toàn đồ thị không bao giờ có thể thuộc Cây bao trùm nhỏ nhất (MST).",
        answer: false,
        explain: "SAI — Nếu cạnh lớn nhất đó là một CẦU (bridge — không nằm trong chu trình nào) thì nó BẮT BUỘC thuộc MST!"
      },
      {
        text: "Thuật toán Dijkstra vẫn tìm ra đường đi ngắn nhất chính xác khi đồ thị có cạnh trọng số âm, miễn là không có chu trình âm.",
        answer: false,
        explain: "SAI — Dijkstra có thể sai ngay khi có dù chỉ 1 cạnh trọng số âm (không có chu trình âm); khi có cạnh âm phải dùng Toposort SP (nếu DAG) hoặc Bellman–Ford!"
      }
    ]
  },
  {
    id: "de-s2-5",
    slot: 2,
    pts: 1.5,
    level: "Nhớ & Hiểu",
    topic: "Đúng / Sai Sắp xếp đặc biệt, Hash & SCC",
    type: "tf-group",
    title: "Xác định Đúng hay Sai về Dữ liệu đặc biệt, Hash & Đồ thị có hướng",
    statements: [
      {
        text: "Trên mảng N phần tử có TẤT CẢ các khóa đều bằng nhau, Insertion Sort chạy trong thời gian tuyến tính Θ(N).",
        answer: true,
        explain: "ĐÚNG — Chỉ thực hiện đúng N − 1 phép so sánh và 0 phép đổi chỗ!"
      },
      {
        text: "Trên mảng N phần tử mà các khóa chỉ lấy tối đa 4 giá trị phân biệt, có thể sắp xếp mảng bằng không quá 4N phép so sánh trong trường hợp xấu nhất.",
        answer: true,
        explain: "ĐÚNG — Phân mỗi phần tử vào 1 trong 4 nhóm chỉ cần ≤ 2 phép so sánh (tổng ≤ 2N < 4N)!"
      },
      {
        text: "Cài đặt public int hashCode() { return 42; } vi phạm hợp đồng Java (bất hợp lệ) đối với hàm băm.",
        answer: false,
        explain: "SAI — Nó VẪN HỢP LỆ theo quy tắc (a.equals(b) ⇒ hashCode bằng nhau), chỉ là cực kỳ TỆ vì làm bảng băm suy biến thành O(N)!"
      },
      {
        text: "Một đồ thị vô hướng là đồ thị hai phía (bipartite) khi và chỉ khi nó không chứa bất kỳ chu trình độ dài lẻ nào.",
        answer: true,
        explain: "ĐÚNG — Định lý cơ bản về đồ thị hai phía (kiểm tra bằng BFS/DFS tô 2 màu trong O(V + E))."
      },
      {
        text: "Trong một DAG gồm V đỉnh, số lượng Thành phần liên thông mạnh (SCC) luôn bằng đúng V.",
        answer: true,
        explain: "ĐÚNG — Không có chu trình nên không có 2 đỉnh phân biệt nào đi tới được nhau theo cả 2 chiều ⇒ mỗi đỉnh là 1 SCC kích thước 1!"
      }
    ]
  },
  {
    id: "de-s2-6",
    slot: 2,
    pts: 1.5,
    level: "Nhớ & Hiểu",
    topic: "Đúng / Sai Tổng hợp toàn chương trình",
    type: "tf-group",
    title: "Xác định Đúng hay Sai — 5 Bẫy Tổng Hợp Cuối Kỳ",
    statements: [
      {
        text: "Trong mảng đã sắp xếp ngược (giảm dần), Selection Sort chạy nhanh hơn Insertion Sort vì cả hai so sánh ~½N² nhưng Selection Sort chỉ đổi chỗ N lần.",
        answer: true,
        explain: "ĐÚNG — Insertion Sort phải đổi chỗ ~½N² lần trên mảng ngược, còn Selection Sort chỉ đổi chỗ đúng N lần!"
      },
      {
        text: "Khi thay hàng đợi Queue trong thuật toán BFS bằng ngăn xếp Stack, thuật toán vẫn đảm bảo tìm ra đường đi ngắn nhất theo số cạnh.",
        answer: false,
        explain: "SAI — Thay Queue bằng Stack biến BFS thành duyệt kiểu chiều sâu (DFS), mất tính chất loang theo tầng khoảng cách!"
      },
      {
        text: "Bảng băm (HashMap) hỗ trợ tìm phần tử nhỏ nhất min() và truy vấn theo khoảng [lo, hi] trong thời gian O(1).",
        answer: false,
        explain: "SAI — Bảng băm không duy trì thứ tự khóa nên tìm min() phải quét cả bảng O(M + N); cần thứ tự phải dùng Cây tìm kiếm cân bằng!"
      },
      {
        text: "Một DAG có thứ tự sắp xếp Tô pô duy nhất khi và chỉ khi tồn tại cạnh có hướng nối giữa mọi cặp đỉnh liên tiếp trong thứ tự tô pô đó.",
        answer: true,
        explain: "ĐÚNG — Nếu một cặp đỉnh liên tiếp không có cạnh nối thì ta đổi chỗ hai đỉnh đó sẽ ra thứ tự tô pô thứ hai!"
      },
      {
        text: "Để tìm đường đi DÀI NHẤT trong một DAG có trọng số dương, ta có thể đảo dấu trọng số mọi cạnh rồi chạy Acyclic SP (Toposort + relax) trong O(V + E).",
        answer: true,
        explain: "ĐÚNG — Acyclic SP xử lý hoàn hảo cả trọng số âm trong O(V + E), không bị lỗi như Dijkstra!"
      }
    ]
  },

  // ==========================================================================
  // SLOT 3 (6 CÂU · 1.5đ): HOÀN THIỆN MÃ THUẬT TOÁN ĐIỀN 5 Ô TRỐNG [1]..[5] (5 × 0.3đ)
  // ==========================================================================
  {
    id: "de-s3-1",
    slot: 3,
    pts: 1.5,
    level: "Hiểu & Áp dụng",
    topic: "Tìm kiếm nhị phân — Tìm số 1 đầu tiên (COS226 Midterm f25)",
    type: "fill-code",
    title: "Hoàn thiện thuật toán O(log n) tìm chỉ số giá trị 1 đầu tiên trong mảng [0..0, 1..1]",
    prompt: "Mảng a[] đã sắp xếp, chỉ chứa 0 và 1 (có ít nhất một số 0 và một số 1; ví dụ [0,0,0,1,1,1] trả về 3). Hãy chọn đúng mảnh mã cho 5 ô trống [1]..[5] để duy trì bất biến a[lo] == 0 và a[hi] == 1:",
    codeTemplate:
`public static int indexOfFirstOne(int[] a) {
    int lo = 0, hi = a.length - 1;
    // Bất biến: luôn giữ a[lo] == 0 và a[hi] == 1
    while ( [1] ) {
        int mid = lo + (hi - lo) / 2;
        if ( a[ [2] ] == [3] ) lo = [4] ;
        else                   hi = mid;
    }
    return [5] ;
}`,
    blanks: [
      { id: "1", options: ["hi >= lo", "hi > lo", "hi > lo + 1", "lo < a.length"], answer: 2, explain: "Dừng khi hi == lo + 1 (lúc đó lo là số 0 cuối cùng và hi là số 1 đầu tiên; nếu dùng hi > lo sẽ lặp vô hạn vì lo = mid!)." },
      { id: "2", options: ["lo", "hi", "mid", "mid + 1"], answer: 2, explain: "Kiểm tra phần tử chính giữa a[mid]." },
      { id: "3", options: ["0", "1", "-1", "mid"], answer: 0, explain: "Nếu a[mid] == 0 thì duy trì bất biến a[lo] == 0 bằng cách dịch lo lên mid!" },
      { id: "4", options: ["mid", "mid + 1", "mid - 1", "hi"], answer: 0, explain: "Giữ lo = mid để đảm bảo bất biến a[lo] == 0 không bao giờ bị phá!" },
      { id: "5", options: ["lo", "hi", "lo - 1", "mid"], answer: 1, explain: "Khi vòng while kết thúc: hi == lo + 1, a[lo] == 0 và a[hi] == 1 ⇒ vị trí số 1 đầu tiên chính là hi!" }
    ]
  },
  {
    id: "de-s3-2",
    slot: 3,
    pts: 1.5,
    level: "Hiểu & Áp dụng",
    topic: "Binary Max-Heap — Hoàn thiện sink(k) & delMax()",
    type: "fill-code",
    title: "Hoàn thiện hàm sink(k) cho Max-Heap mảng 1-indexed pq[1..N]",
    prompt: "Chọn đúng mảnh mã cho 5 ô trống [1]..[5] để hàm sink(int k) chìm phần tử k xuống đúng vị trí trong Max-Heap kích thước N:",
    codeTemplate:
`private void sink(int k) {
    while ( [1] <= N ) {
        int j = [2] ;
        if ( j < N && less( [3] , j + 1 ) ) j++;
        if ( !less( k, [4] ) ) break;
        exch(k, j);
        k = [5] ;
    }
}`,
    blanks: [
      { id: "1", options: ["k", "2 * k", "k / 2", "2 * k + 1"], answer: 1, explain: "Chừng nào nút k còn ít nhất con trái (chỉ số 2*k ≤ N)." },
      { id: "2", options: ["k + 1", "2 * k", "2 * k + 1", "k / 2"], answer: 1, explain: "Khởi tạo j là con trái 2*k." },
      { id: "3", options: ["k", "j", "j - 1", "N"], answer: 1, explain: "So sánh 2 con pq[j] và pq[j+1]: nếu con trái < con phải (less(j, j+1)) thì chuyển j sang con phải j++!" },
      { id: "4", options: ["j", "N", "1", "k / 2"], answer: 0, explain: "Nếu cha k KHÔNG nhỏ hơn đứa con lớn hơn j (!less(k, j)) thì tính chất Max-Heap đã thỏa mãn → dừng!" },
      { id: "5", options: ["j", "k + 1", "k / 2", "j + 1"], answer: 0, explain: "Tiếp tục chìm xuống từ vị trí con vừa đổi chỗ: k = j!" }
    ]
  },
  {
    id: "de-s3-3",
    slot: 3,
    pts: 1.5,
    level: "Hiểu & Áp dụng",
    topic: "Quicksort — Hoàn thiện hàm partition(a, lo, hi) kiểu Sedgewick",
    type: "fill-code",
    title: "Hoàn thiện hàm phân hoạch Quicksort (Hoare/Sedgewick Partition)",
    prompt: "Chọn chốt pivot = a[lo]. Điền 5 ô trống [1]..[5] để hoàn chỉnh hàm phân hoạch dừng tại khóa bằng pivot:",
    codeTemplate:
`private static int partition(Comparable[] a, int lo, int hi) {
    int i = lo, j = [1] ;
    while (true) {
        while ( less(a[++i], a[lo]) ) if (i == hi) break;
        while ( less( [2] , a[--j]) ) if (j == lo) break;
        if ( [3] ) break;
        exch(a, i, j);
    }
    exch(a, [4] , j);
    return [5] ;
}`,
    blanks: [
      { id: "1", options: ["hi", "hi + 1", "hi - 1", "lo + 1"], answer: 1, explain: "Vì vòng trong dùng --j (giảm trước khi đọc), nên j phải khởi tạo ở hi + 1!" },
      { id: "2", options: ["a[lo]", "a[hi]", "a[i]", "a[j]"], answer: 0, explain: "j lùi từ phải sang chừng nào pivot a[lo] < a[j] (dừng lại khi gặp phần tử ≤ pivot)!" },
      { id: "3", options: ["i < j", "i >= j", "i == hi", "j == lo"], answer: 1, explain: "Khi hai con trỏ gặp hoặc vượt qua nhau (i >= j) thì thoát vòng lặp." },
      { id: "4", options: ["lo", "i", "hi", "0"], answer: 0, explain: "Đưa chốt a[lo] vào đúng vị trí phân chia cuối cùng j: exch(a, lo, j)!" },
      { id: "5", options: ["lo", "i", "j", "hi"], answer: 2, explain: "Trả về chỉ số j nơi chốt đang đứng để chia mảng thành [lo..j-1] và [j+1..hi]." }
    ]
  },
  {
    id: "de-s3-4",
    slot: 3,
    pts: 1.5,
    level: "Hiểu & Áp dụng",
    topic: "Cây tìm kiếm nhị phân BST — Hoàn thiện hàm floor(x, key)",
    type: "fill-code",
    title: "Hoàn thiện hàm đệ quy floor(Node x, Key key) trên BST",
    prompt: "floor(key) trả về nút có khóa LỚN NHẤT ≤ key trong cây con gốc x (null nếu không có). Chọn đúng 5 ô trống [1]..[5]:",
    codeTemplate:
`private Node floor(Node x, Key key) {
    if (x == null) return [1] ;
    int cmp = key.compareTo(x.key);
    if (cmp == 0) return [2] ;
    if (cmp < 0)  return floor( [3] , key);
    Node t = floor( [4] , key);
    if (t != null) return [5] ;
    else           return x;
}`,
    blanks: [
      { id: "1", options: ["null", "x", "root", "key"], answer: 0, explain: "Cây rỗng không có khóa nào ≤ key ⇒ trả về null." },
      { id: "2", options: ["null", "x", "x.left", "x.right"], answer: 1, explain: "Nếu key == x.key thì chính x là khóa lớn nhất ≤ key!" },
      { id: "3", options: ["x.left", "x.right", "x", "null"], answer: 0, explain: "Nếu key < x.key thì floor(key) BẮT BUỘC phải nằm trong cây con trái x.left!" },
      { id: "4", options: ["x.left", "x.right", "root", "x"], answer: 1, explain: "Nếu key > x.key thì floor(key) có thể nằm trong cây con phải x.right (nếu có khóa ≤ key bên đó), nếu không thì chính là x!" },
      { id: "5", options: ["t", "x", "null", "x.right"], answer: 0, explain: "Nếu tìm thấy nút t bên cây con phải thì t > x và t ≤ key ⇒ t gần key hơn x nên trả về t!" }
    ]
  },
  {
    id: "de-s3-5",
    slot: 3,
    pts: 1.5,
    level: "Hiểu & Áp dụng",
    topic: "Đồ thị có hướng — Hoàn thiện Thuật toán Kahn (Topological Sort)",
    type: "fill-code",
    title: "Hoàn thiện thuật toán Kahn sắp xếp Tô pô dùng Queue + indegree[]",
    prompt: "Điền 5 ô trống [1]..[5] cho thuật toán Kahn trên đồ thị có hướng V đỉnh (bài tập 15 trong Bài tập tổng hợp):",
    codeTemplate:
`Queue<Integer> q = new Queue<>();
for (int v = 0; v < V; v++)
    if (indegree[v] == [1] ) q.enqueue(v);

List<Integer> order = new ArrayList<>();
while (!q.isEmpty()) {
    int u = q. [2] ();
    order.add(u);
    for (int w : adj[u]) {
        indegree[w] [3] ;
        if (indegree[w] == [4] ) q.enqueue(w);
    }
}
boolean hasCycle = (order.size() [5] V);`,
    blanks: [
      { id: "1", options: ["0", "1", "V", "-1"], answer: 0, explain: "Các đỉnh nguồn (không có điều kiện tiên quyết) có bậc vào indegree == 0." },
      { id: "2", options: ["enqueue", "dequeue", "pop", "peek"], answer: 1, explain: "Lấy đỉnh nguồn ra khỏi Queue bằng dequeue()." },
      { id: "3", options: ["++", "--", "= 0", "= 1"], answer: 1, explain: "Xóa bỏ phụ thuộc từ u tới w ⇒ giảm bậc vào indegree[w] đi 1 (--)." },
      { id: "4", options: ["0", "1", "-1", "V"], answer: 0, explain: "Khi indegree[w] vừa giảm xuống đúng 0 thì mọi đỉnh tiên quyết của w đã xong ⇒ đẩy w vào Queue!" },
      { id: "5", options: ["==", "<", ">", ">="], answer: 1, explain: "Nếu số đỉnh đưa ra được nhỏ hơn V (order.size() < V) thì đồ thị có chứa CHU TRÌNH!" }
    ]
  },
  {
    id: "de-s3-6",
    slot: 3,
    pts: 1.5,
    level: "Hiểu & Áp dụng",
    topic: "Đường đi ngắn nhất — Hoàn thiện Phép dãn cạnh Dijkstra (Lazy PQ)",
    type: "fill-code",
    title: "Hoàn thiện lõi thuật toán Dijkstra dùng MinPQ & mảng distTo[]",
    prompt: "Chọn đúng 5 ô trống [1]..[5] để hoàn thiện thuật toán Dijkstra tìm đường đi ngắn nhất từ đỉnh nguồn s (trọng số không âm):",
    codeTemplate:
`Arrays.fill(distTo, [1] );
distTo[s] = [2] ;
pq.insert(new Pair(0, s));
while (!pq.isEmpty()) {
    Pair cur = pq. [3] ();
    int u = cur.vertex;
    if (cur.dist > distTo[u]) continue;
    for (Edge e : adj[u]) {
        int v = e.to();
        if ( distTo[u] + e.weight() [4] distTo[v] ) {
            distTo[v] = distTo[u] + e.weight();
            edgeTo[v] = [5] ;
            pq.insert(new Pair(distTo[v], v));
        }
    }
}`,
    blanks: [
      { id: "1", options: ["0", "INFINITY", "-1", "V"], answer: 1, explain: "Khởi tạo khoảng cách ban đầu đến mọi đỉnh là +∞ (INFINITY)." },
      { id: "2", options: ["0", "1", "INFINITY", "-1"], answer: 0, explain: "Khoảng cách từ nguồn s tới chính nó bằng 0." },
      { id: "3", options: ["delMax", "delMin", "pop", "dequeue"], answer: 1, explain: "Dijkstra luôn tham lam chọn đỉnh có khoảng cách NHỎ NHẤT đang chờ ⇒ delMin()!" },
      { id: "4", options: ["<", ">", "==", ">="], answer: 0, explain: "Phép dãn cạnh (relax): cập nhật khi đường đi mới qua u NGẮN HƠN chặt (<) distTo[v] hiện tại." },
      { id: "5", options: ["u", "v", "s", "0"], answer: 0, explain: "Lưu đỉnh liền trước trên đường đi ngắn nhất tới v là u (hoặc cạnh e)." }
    ]
  },

  // ==========================================================================
  // SLOT 4 (6 CÂU · 1.5đ): CHẠY TAY CTDL & SẮP XẾP — TỰ CHẤM THẬT BẰNG DSA_GRADER!
  // ==========================================================================
  {
    id: "de-s4-1",
    slot: 4,
    pts: 1.5,
    level: "Áp dụng",
    topic: "Binary Max-Heap — Chạy tay Insert & DelMax (Đề CK1 2025–2026)",
    type: "trace",
    title: "Chạy tay thao tác Insert và DelMax trên Binary Max-Heap",
    stemHtml: `<p>Cho một <strong>Binary Max-Heap</strong> (mảng 1-indexed) có nội dung ban đầu là: <code class="inline-code">[ 7, 6, 5, 2, 4, 3 ]</code>.</p>`,
    tasks: [
      {
        label: "4a", pts: 0.75,
        prompt: "Thực hiện thao tác insert(8) vào Heap ban đầu [7, 6, 5, 2, 4, 3]. Nhập mảng Max-Heap kết quả (7 số, cách nhau bằng dấu phẩy hoặc khoảng trắng):",
        placeholder: "Nhập 7 số cách nhau dấu phẩy (vd: 12, 9, 8, ...)",
        grader: { kind: "heap", expected: [8, 6, 7, 2, 4, 3, 5], heapType: "max" },
        modelAnswer: "Bước 1: Đặt 8 ở cuối (vị trí 7): [7, 6, 5, 2, 4, 3, 8].\nBước 2: So với cha ở vị trí 3 (5 < 8) → đổi chỗ: [7, 6, 8, 2, 4, 3, 5].\nBước 3: So với cha ở vị trí 1 (7 < 8) → đổi chỗ: [8, 6, 7, 2, 4, 3, 5]."
      },
      {
        label: "4b", pts: 0.75,
        prompt: "Thực hiện thao tác delMax() trên Heap ban đầu [7, 6, 5, 2, 4, 3] (độc lập với ý a). Nhập mảng Max-Heap kết quả (5 số):",
        placeholder: "Nhập 5 số cách nhau dấu phẩy (vd: 9, 5, 4, ...)",
        grader: { kind: "heap", expected: [6, 4, 5, 2, 3], heapType: "max" },
        modelAnswer: "Bước 1: Đổi gốc 7 với cuối 3, bỏ 7: [3, 6, 5, 2, 4].\nBước 2: sink(1) — hai con của 3 là 6 và 5 → đổi với con lớn hơn (6): [6, 3, 5, 2, 4].\nBước 3: Hai con của 3 (ở vị trí 2) là 2 và 4 → đổi với con lớn hơn (4): [6, 4, 5, 2, 3]."
      }
    ]
  },
  {
    id: "de-s4-2",
    slot: 4,
    pts: 1.5,
    level: "Áp dụng",
    topic: "Quicksort Partition & Insertion Sort (Đề CK2 2025–2026)",
    type: "trace",
    title: "Chạy tay Phân hoạch Quicksort (Hoare/Sedgewick) & Insertion Sort",
    stemHtml: `<p>Thực hiện chạy tay từng bước theo đúng quy trình chuẩn Sedgewick (chốt <code>pivot = a[0]</code> cho Quicksort).</p>`,
    tasks: [
      {
        label: "4a", pts: 0.75,
        prompt: "Phân hoạch (partition) lần đầu tiên mảng A = [40, 20, 10, 80, 60, 50, 7, 30, 100] với pivot = 40 (chạy con trỏ i từ trái tìm ≥ 40, j từ phải tìm ≤ 40). Nhập trạng thái mảng 9 số sau khi kết thúc phân hoạch:",
        placeholder: "Nhập 9 số cách nhau dấu phẩy (vd: 10, 20, ..., 100)",
        grader: { kind: "sequence", mode: "num", expected: [7, 20, 10, 30, 40, 50, 60, 80, 100] },
        modelAnswer: "• i dừng ở 80 (idx 3), j dừng ở 30 (idx 7) → đổi 80↔30: [40, 20, 10, 30, 60, 50, 7, 80, 100].\n• i dừng ở 60 (idx 4), j dừng ở 7 (idx 6) → đổi 60↔7: [40, 20, 10, 30, 7, 50, 60, 80, 100].\n• i dừng ở 50 (idx 5), j dừng ở 7 (idx 4) → i ≥ j dừng! Đổi pivot 40 ↔ a[4]=7 ⇒ [7, 20, 10, 30, 40, 50, 60, 80, 100]."
      },
      {
        label: "4b", pts: 0.75,
        prompt: "Chạy Insertion Sort tăng dần trên mảng [7, 3, 5, 2, 4]. Nhập trạng thái mảng 5 số ngay sau khi hoàn tất bước i = 3 (chèn xong phần tử thứ 4 là số 2):",
        placeholder: "Nhập 5 số cách nhau dấu phẩy (vd: 1, 2, 3, ...)",
        grader: { kind: "sequence", mode: "num", expected: [2, 3, 5, 7, 4] },
        modelAnswer: "i=1 (chèn 3): [3, 7, 5, 2, 4] → i=2 (chèn 5): [3, 5, 7, 2, 4] → i=3 (chèn 2): [2, 3, 5, 7, 4]."
      }
    ]
  },
  {
    id: "de-s4-3",
    slot: 4,
    pts: 1.5,
    level: "Áp dụng",
    topic: "Cây Tìm Kiếm Nhị Phân BST — Insert & Hibbard Delete (Đề CK1 2025–2026)",
    type: "trace",
    title: "Dựng cây BST, Duyệt Preorder & Xóa nút theo Hibbard Deletion",
    stemHtml: `<p>Chèn lần lượt chuỗi 10 khóa sau vào một <strong>cây tìm kiếm nhị phân (BST)</strong> ban đầu rỗng: <code class="inline-code">80, 20, 40, 30, 10, 100, 70, 90, 60, 50</code>.</p>`,
    tasks: [
      {
        label: "4a", pts: 0.75,
        prompt: "Nhập dãy 10 khóa thu được khi duyệt cây BST kết quả theo thứ tự PREORDER (Gốc → Trái → Phải):",
        placeholder: "Nhập 10 khóa Preorder cách nhau dấu phẩy",
        grader: { kind: "bst", insertKeys: [80, 20, 40, 30, 10, 100, 70, 90, 60, 50], deleteKeys: [], order: "preorder" },
        modelAnswer: "Cấu trúc cây: Gốc 80 (trái 20, phải 100); 20 (trái 10, phải 40); 40 (trái 30, phải 70); 70 (trái 60); 60 (trái 50); 100 (trái 90).\n⇒ Preorder (Gốc–Trái–Phải): 80, 20, 10, 40, 30, 70, 60, 50, 100, 90."
      },
      {
        label: "4b", pts: 0.75,
        prompt: "Từ cây vừa dựng, thực hiện xóa khóa 20 bằng Hibbard Deletion (thay bằng nút nhỏ nhất cây con phải = min(x.right)). Nhập dãy 9 khóa duyệt theo TỪNG TẦNG (Level-order / BFS từ trên xuống, trái sang phải):",
        placeholder: "Nhập 9 khóa Level-order cách nhau dấu phẩy",
        grader: { kind: "bst", insertKeys: [80, 20, 40, 30, 10, 100, 70, 90, 60, 50], deleteKeys: [20], order: "level", allowPredecessor: false },
        modelAnswer: "Nút 20 có 2 con (10 và 40); min(cây con phải của 20) là 30 ⇒ 30 lên thay 20 (con trái vẫn là 10, con phải là 40 mất con trái 30).\n⇒ Level-order: Tầng 0 [80] → Tầng 1 [30, 100] → Tầng 2 [10, 40, 90] → Tầng 3 [70] → Tầng 4 [60] → Tầng 5 [50]."
      }
    ]
  },
  {
    id: "de-s4-4",
    slot: 4,
    pts: 1.5,
    level: "Áp dụng",
    topic: "Bảng băm Linear Probing & Hàng đợi Queue (Đề CK1 2024–2025)",
    type: "trace",
    title: "Chạy tay Bảng băm Linear Probing (M = 11) & Thao tác trên Queue",
    stemHtml: `<p>Kiểm tra kỹ kỹ năng tính chỉ số băm <code>h(x) = x mod 11</code> và theo dõi trạng thái hàng đợi FIFO.</p>`,
    tasks: [
      {
        label: "4a", pts: 0.75,
        prompt: "Chèn lần lượt 11 khóa [34, 45, 14, 11, 0, 28, 22, 78, 20, 5, 33] vào bảng băm kích thước M = 11 bằng Linear Probing với h(x) = x mod 11. Nhập đủ 11 khóa từ ô 0 đến ô 10 (hoặc dạng 0:11, 1:34...):",
        placeholder: "Nhập 11 ô theo thứ tự 0..10 (dùng _ cho ô trống) hoặc dạng 0:x, 1:y...",
        grader: { kind: "hash-linear", M: 11, keys: [34, 45, 14, 11, 0, 28, 22, 78, 20, 5, 33] },
        modelAnswer: "34→1; 45→1(trượt 2); 14→3; 11→0; 0→0(trượt 4); 28→6; 22→0(trượt 5); 78→1(trượt 7); 20→9; 5→5(trượt 8); 33→0(trượt 10).\n⇒ Ô 0..10: [11, 34, 45, 14, 0, 22, 28, 78, 5, 20, 33]."
      },
      {
        label: "4b", pts: 0.75,
        prompt: "Cho một Queue rỗng, quy ước đầu ra (front) ở BÊN TRÁI. Chạy chuỗi: enqueue(5), enqueue(9), dequeue(), enqueue(4), enqueue(7), dequeue(), enqueue(2). Nhập nội dung còn lại trong Queue từ đầu ra (trái) tới cuối hàng (phải):",
        placeholder: "Nhập 3 số còn lại từ đầu ra (trái) tới cuối hàng (phải)",
        grader: { kind: "sequence", mode: "num", expected: [4, 7, 2] },
        modelAnswer: "enqueue(5)→[5]; enqueue(9)→[5,9]; dequeue()→bỏ 5 còn [9]; enqueue(4)→[9,4]; enqueue(7)→[9,4,7]; dequeue()→bỏ 9 còn [4,7]; enqueue(2)→[4, 7, 2]."
      }
    ]
  },
  {
    id: "de-s4-5",
    slot: 4,
    pts: 1.5,
    level: "Áp dụng",
    topic: "Binary Max-Heap — Chạy tay Insert(10) & DelMax (Đề CK1 2024–2025)",
    type: "trace",
    title: "Chạy tay Binary Max-Heap (Đề CK1 UET 2024–2025)",
    stemHtml: `<p>Cho một <strong>Binary Max-Heap</strong> (mảng 1-indexed) có nội dung ban đầu là: <code class="inline-code">[ 9, 8, 7, 2, 4, 3 ]</code>.</p>`,
    tasks: [
      {
        label: "4a", pts: 0.75,
        prompt: "Thêm khóa 10 vào Heap ban đầu [9, 8, 7, 2, 4, 3]. Nhập mảng Max-Heap kết quả (7 số):",
        placeholder: "Nhập 7 số Max-Heap cách nhau dấu phẩy",
        grader: { kind: "heap", expected: [10, 8, 9, 2, 4, 3, 7], heapType: "max" },
        modelAnswer: "Gắn 10 vào idx 7 → đổi với cha idx 3 (7): [9, 8, 10, 2, 4, 3, 7] → đổi với cha idx 1 (9): [10, 8, 9, 2, 4, 3, 7]."
      },
      {
        label: "4b", pts: 0.75,
        prompt: "Xóa khóa lớn nhất delMax() khỏi Heap ban đầu [9, 8, 7, 2, 4, 3] (độc lập với ý a). Nhập mảng Max-Heap kết quả (5 số):",
        placeholder: "Nhập 5 số Max-Heap cách nhau dấu phẩy",
        grader: { kind: "heap", expected: [8, 4, 7, 2, 3], heapType: "max" },
        modelAnswer: "Đổi 9 ↔ 3, bỏ 9: [3, 8, 7, 2, 4] → sink(1) đổi 3 ↔ 8: [8, 3, 7, 2, 4] → đổi 3 ↔ 4 (con lớn hơn giữa 2 và 4): [8, 4, 7, 2, 3]."
      }
    ]
  },
  {
    id: "de-s4-6",
    slot: 4,
    pts: 1.5,
    level: "Áp dụng",
    topic: "Cây BST Insert & Delete nút 2 con (Đề CK2 2025–2026)",
    type: "trace",
    title: "Dựng BST & Xóa khóa 65 (hỗ trợ cả Successor lẫn Predecessor!)",
    stemHtml: `<p>Chèn lần lượt dãy 9 số nguyên sau vào một cây <strong>BST</strong> ban đầu rỗng: <code class="inline-code">34, 15, 65, 62, 69, 42, 40, 80, 50</code>.</p>`,
    tasks: [
      {
        label: "4a", pts: 0.75,
        prompt: "Nhập dãy 9 khóa duyệt theo PREORDER (Gốc → Trái → Phải) của cây BST sau khi chèn xong 9 khóa:",
        placeholder: "Nhập 9 khóa Preorder cách nhau dấu phẩy",
        grader: { kind: "bst", insertKeys: [34, 15, 65, 62, 69, 42, 40, 80, 50], deleteKeys: [], order: "preorder" },
        modelAnswer: "Gốc 34 (trái 15, phải 65); 65 (trái 62, phải 69); 62 (trái 42); 42 (trái 40, phải 50); 69 (phải 80).\n⇒ Preorder: 34, 15, 65, 62, 42, 40, 50, 69, 80."
      },
      {
        label: "4b", pts: 0.75,
        prompt: "Xóa khóa 65 khỏi cây trên (chấp nhận cả thay bằng min cây con phải = 69 HOẶC max cây con trái = 62). Nhập dãy 8 khóa duyệt theo PREORDER sau khi xóa:",
        placeholder: "Nhập 8 khóa Preorder cách nhau dấu phẩy",
        grader: { kind: "bst", insertKeys: [34, 15, 65, 62, 69, 42, 40, 80, 50], deleteKeys: [65], order: "preorder", allowPredecessor: true },
        modelAnswer: "• Nếu thay bằng min cây con phải (69): Preorder = 34, 15, 69, 62, 42, 40, 50, 80.\n• Nếu thay bằng max cây con trái (62): Preorder = 34, 15, 62, 42, 40, 50, 69, 80.\n(Bộ chấm tự động chấp nhận CẢ HAI cách chuẩn!)"
      }
    ]
  },

  // ==========================================================================
  // SLOT 5 (6 CÂU · 2.0đ): CHẠY TAY ĐỒ THỊ — TỰ CHẤM TOÁN HỌC BẰNG DSA_GRADER!
  // ==========================================================================
  {
    id: "de-s5-1",
    slot: 5,
    pts: 2.0,
    level: "Áp dụng",
    topic: "Thuật toán Dijkstra — Đường đi ngắn nhất (Đề CK2 2025–2026)",
    type: "trace",
    title: "Chạy tay Dijkstra tìm đường đi ngắn nhất từ đỉnh A (Đề CK2 UET 2025–2026)",
    stemHtml: `
      <p>Cho đồ thị vô hướng, liên thông có trọng số <code>G = (V, E)</code> với <code>V = {A, B, C, D, E, F}</code> và 9 cạnh:</p>
      <p><code class="inline-code">(A,B,4), (A,C,2), (B,C,1), (B,D,5), (C,D,8), (C,E,10), (D,E,2), (D,F,6), (E,F,3)</code></p>
    `,
    tasks: [
      {
        label: "5a", pts: 1.0,
        prompt: "Chạy Dijkstra từ đỉnh nguồn A. Nhập mảng khoảng cách ngắn nhất distTo[] cho cả 6 đỉnh (dạng A:0, B:3, ... hoặc 6 số theo thứ tự A B C D E F):",
        placeholder: "Nhập dạng A:0, B:?, C:?, D:?, E:?, F:? (hoặc 6 số theo thứ tự A..F)",
        grader: { kind: "dijkstra", vertices: ["A", "B", "C", "D", "E", "F"], expectedDist: { A: 0, B: 3, C: 2, D: 8, E: 10, F: 13 } },
        modelAnswer: "A(0) → chốt C(2), dãn B: 2+1=3 (<4), D: 10, E: 12 → chốt B(3), dãn D: 3+5=8 (<10) → chốt D(8), dãn E: 8+2=10 (<12), F: 14 → chốt E(10), dãn F: 10+3=13 (<14) → chốt F(13)!"
      },
      {
        label: "5b", pts: 1.0,
        prompt: "Liệt kê dãy các đỉnh trên đường đi ngắn nhất từ A đến F (vd: A -> C -> ...):",
        placeholder: "Nhập dãy đỉnh đường đi ngắn nhất (vd: A -> ... -> F)",
        grader: { kind: "sequence", mode: "word", expected: ["A", "C", "B", "D", "E", "F"] },
        modelAnswer: "Truy ngược edgeTo[] từ F: F ← E ← D ← B ← C ← A ⇒ Đường đi ngắn nhất là A → C → B → D → E → F (tổng trọng số = 2 + 1 + 5 + 2 + 3 = 13)."
      }
    ]
  },
  {
    id: "de-s5-2",
    slot: 5,
    pts: 2.0,
    level: "Áp dụng",
    topic: "Cây bao trùm nhỏ nhất (MST) & Sắp xếp Tô pô",
    type: "trace",
    title: "Tìm MST bằng Kruskal/Prim & Sắp xếp Tô pô trên DAG",
    stemHtml: `
      <p><strong>Đồ thị 1 (MST):</strong> Vô hướng <code>V = {A, B, C, D, E, F}</code>, các cạnh: <code class="inline-code">(A,B,4), (A,C,2), (B,C,1), (B,D,5), (C,D,8), (C,E,10), (D,E,2), (D,F,6), (E,F,3)</code>.</p>
      <p><strong>Đồ thị 2 (DAG Topo):</strong> Có hướng 6 đỉnh <code>{0, 1, 2, 3, 4, 5}</code> với các cạnh có hướng: <code class="inline-code">0→1, 0→2, 1→3, 2→3, 2→4, 3→5, 4→5</code>.</p>
    `,
    tasks: [
      {
        label: "5a", pts: 1.0,
        prompt: "Liệt kê ĐÚNG 5 cạnh tạo nên Cây bao trùm nhỏ nhất (MST) của Đồ thị 1 (dạng A-C, B-C, ... — bộ chấm Union-Find kiểm tra tính cây khung & tổng trọng số tối ưu!):",
        placeholder: "Nhập 5 cạnh dạng X-Y cách nhau dấu phẩy (vd: A-B, B-C, ...)",
        grader: {
          kind: "mst",
          vertices: ["A", "B", "C", "D", "E", "F"],
          edges: [["A","B",4],["A","C",2],["B","C",1],["B","D",5],["C","D",8],["C","E",10],["D","E",2],["D","F",6],["E","F",3]],
          expectedWeight: 13
        },
        modelAnswer: "Sắp xếp cạnh tăng dần theo Kruskal: B-C(1) ✓ → A-C(2) ✓ → D-E(2) ✓ → E-F(3) ✓ → A-B(4) bỏ (tạo chu trình A-B-C) → B-D(5) ✓ (đủ 5 cạnh!). Tổng trọng số MST = 1 + 2 + 2 + 3 + 5 = 13."
      },
      {
        label: "5b", pts: 1.0,
        prompt: "Viết MỘT thứ tự sắp xếp Tô pô hợp lệ cho 6 đỉnh {0, 1, 2, 3, 4, 5} của Đồ thị 2 (mọi thứ tự hợp lệ đều đạt điểm tối đa!):",
        placeholder: "Nhập 6 đỉnh cách nhau dấu phẩy (vd: 0, ...)",
        grader: {
          kind: "topo",
          vertices: ["0", "1", "2", "3", "4", "5"],
          edges: [["0","1"],["0","2"],["1","3"],["2","3"],["2","4"],["3","5"],["4","5"]]
        },
        modelAnswer: "Có nhiều thứ tự hợp lệ, ví dụ: 0 → 1 → 2 → 3 → 4 → 5 hoặc 0 → 2 → 4 → 1 → 3 → 5 (bộ chấm kiểm tra toán học tất cả 7 cạnh có hướng!)."
      }
    ]
  },
  {
    id: "de-s5-3",
    slot: 5,
    pts: 2.0,
    level: "Áp dụng",
    topic: "Duyệt đồ thị BFS & DFS (Chủ đề 4.1)",
    type: "trace",
    title: "Chạy tay thứ tự thăm đỉnh của BFS(0) và DFS(0)",
    stemHtml: `
      <p>Cho đồ thị vô hướng 6 đỉnh <code>{0, 1, 2, 3, 4, 5}</code> với <strong>Danh sách kề đã sắp theo thứ tự tăng dần</strong>:</p>
      <p><code class="inline-code">0: [1, 2] · 1: [0, 3, 4] · 2: [0, 4, 5] · 3: [1] · 4: [1, 2, 5] · 5: [2, 4]</code></p>
    `,
    tasks: [
      {
        label: "5a", pts: 1.0,
        prompt: "Nhập dãy 6 đỉnh theo đúng thứ tự được thăm (đánh dấu marked) khi chạy BFS(0) dùng Queue:",
        placeholder: "Nhập 6 đỉnh cách nhau dấu phẩy (vd: 0, ...)",
        grader: { kind: "sequence", mode: "num", expected: [0, 1, 2, 3, 4, 5] },
        modelAnswer: "Queue khởi đầu [0] → lấy 0 đẩy kề 1, 2 → lấy 1 đẩy kề 3, 4 → lấy 2 đẩy kề 5 (4 đã marked) → thứ tự thăm BFS: 0, 1, 2, 3, 4, 5."
      },
      {
        label: "5b", pts: 1.0,
        prompt: "Nhập dãy 6 đỉnh theo đúng thứ tự được thăm lần đầu khi chạy DFS(0) đệ quy (duyệt danh sách kề từ trái sang phải):",
        placeholder: "Nhập 6 đỉnh theo thứ tự DFS cách nhau dấu phẩy",
        grader: { kind: "sequence", mode: "num", expected: [0, 1, 3, 4, 2, 5] },
        modelAnswer: "dfs(0) → dfs(1) → dfs(3) (cụt, quay về 1) → dfs(4) → kề 4 nhỏ nhất chưa thăm là 2 → dfs(2) → dfs(5) ⇒ Thứ tự DFS: 0, 1, 3, 4, 2, 5."
      }
    ]
  },
  {
    id: "de-s5-4",
    slot: 5,
    pts: 2.0,
    level: "Áp dụng",
    topic: "Bài 1 Chủ đề 4.3 — Đồ thị 8 đỉnh A..H (MST & Dijkstra)",
    type: "trace",
    title: "Tìm MST (7 cạnh) & Đường đi ngắn nhất từ A trên đồ thị 8 đỉnh (Bài tập 4.3)",
    stemHtml: `
      <p>Cho đồ thị vô hướng 8 đỉnh <code>{A, B, C, D, E, F, G, H}</code> (Bài 1 Chủ đề 4.3) với 15 cạnh:</p>
      <p><code class="inline-code">A-B:7, A-C:6, A-D:9, B-C:2, B-E:5, B-F:10, C-D:12, C-G:1, D-G:14, D-H:20, E-F:4, E-H:13, F-G:3, F-H:8, G-H:16</code></p>
    `,
    tasks: [
      {
        label: "5a", pts: 1.0,
        prompt: "Liệt kê ĐÚNG 7 cạnh thuộc Cây bao trùm nhỏ nhất (MST) của đồ thị 8 đỉnh trên (dạng C-G, B-C, ...):",
        placeholder: "Nhập 7 cạnh dạng X-Y cách nhau dấu phẩy (vd: A-B, C-G, ...)",
        grader: {
          kind: "mst",
          vertices: ["A","B","C","D","E","F","G","H"],
          edges: [["A","B",7],["A","C",6],["A","D",9],["B","C",2],["B","E",5],["B","F",10],["C","D",12],["C","G",1],["D","G",14],["D","H",20],["E","F",4],["E","H",13],["F","G",3],["F","H",8],["G","H",16]],
          expectedWeight: 33
        },
        modelAnswer: "Kruskal chọn 7 cạnh: C-G(1), B-C(2), F-G(3), E-F(4), [B-E(5) tạo chu trình B-C-G-F-E → bỏ], A-C(6), [A-B(7) bỏ], F-H(8), A-D(9) ⇒ Tổng trọng số MST = 1+2+3+4+6+8+9 = 33!"
      },
      {
        label: "5b", pts: 1.0,
        prompt: "Chạy Dijkstra từ đỉnh A. Nhập bảng khoảng cách ngắn nhất distTo[] tới tất cả 8 đỉnh A..H (dạng A:0, B:7, ...):",
        placeholder: "Nhập dạng A:0, B:?, C:?, D:?, E:?, F:?, G:?, H:?",
        grader: { kind: "dijkstra", vertices: ["A","B","C","D","E","F","G","H"], expectedDist: { A: 0, B: 7, C: 6, D: 9, E: 12, F: 10, G: 7, H: 18 } },
        modelAnswer: "A(0) → C(6) → B(7) & G(7 via A-C-G) → D(9) → F(10 via G-F) → E(12 via B-E) → H(18 via F-H: 10+8=18)!"
      }
    ]
  },
  {
    id: "de-s5-5",
    slot: 5,
    pts: 2.0,
    level: "Áp dụng",
    topic: "Sắp xếp Tô pô Lịch học & Acyclic SP có cạnh âm",
    type: "trace",
    title: "Xếp lịch môn học (Topological Sort) & Đường đi ngắn nhất DAG có cạnh âm",
    stemHtml: `
      <p><strong>Phần a (Lịch học):</strong> 6 môn <code>{A, B, C, D, E, F}</code> với ràng buộc tiên quyết: <code class="inline-code">A→C, B→C, B→D, C→E, D→E, D→F, E→F</code>.</p>
      <p><strong>Phần b (DAG có cạnh âm):</strong> 5 đỉnh <code>{0, 1, 2, 3, 4}</code> với các cạnh có hướng &amp; trọng số: <code class="inline-code">0→1 (4), 0→2 (2), 2→1 (1), 1→3 (-3), 2→3 (5), 3→4 (2), 1→4 (6)</code>.</p>
    `,
    tasks: [
      {
        label: "5a", pts: 1.0,
        prompt: "Viết MỘT thứ tự học hợp lệ (Topological Order) cho cả 6 môn A..F:",
        placeholder: "Nhập 6 môn theo thứ tự học hợp lệ (vd: A -> ...)",
        grader: {
          kind: "topo",
          vertices: ["A","B","C","D","E","F"],
          edges: [["A","C"],["B","C"],["B","D"],["C","E"],["D","E"],["D","F"],["E","F"]]
        },
        modelAnswer: "Ví dụ các thứ tự hợp lệ: A → B → C → D → E → F, hoặc B → A → D → C → E → F (mọi cạnh tiên quyết đều đi từ trái sang phải!)."
      },
      {
        label: "5b", pts: 1.0,
        prompt: "Dùng Acyclic SP (duyệt theo thứ tự tô pô 0, 2, 1, 3, 4 rồi dãn cạnh) từ nguồn 0 cho DAG có cạnh âm ở Phần b. Nhập distTo[] cho cả 5 đỉnh 0..4:",
        placeholder: "Nhập dạng 0:0, 1:?, 2:?, 3:?, 4:? (hoặc 5 số theo thứ tự 0..4)",
        grader: { kind: "dijkstra", vertices: ["0","1","2","3","4"], expectedDist: { "0": 0, "1": 3, "2": 2, "3": 0, "4": 2 } },
        modelAnswer: "Thứ tự tô pô: 0 → 2 → 1 → 3 → 4.\n• Dãn từ 0: dist[1]=4, dist[2]=2.\n• Dãn từ 2: dist[1]=min(4, 2+1)=3, dist[3]=7.\n• Dãn từ 1: dist[3]=min(7, 3+(-3))=0, dist[4]=9.\n• Dãn từ 3: dist[4]=min(9, 0+2)=2.\n⇒ distTo = [0:0, 1:3, 2:2, 3:0, 4:2]!"
      }
    ]
  },
  {
    id: "de-s5-6",
    slot: 5,
    pts: 2.0,
    level: "Áp dụng",
    topic: "BFS Đảo trực thăng (CK1 2024–2025) & MST 5 đỉnh",
    type: "trace",
    title: "Tìm số chặng bay ngắn nhất bằng BFS (CK1 24-25) & MST 5 đỉnh",
    stemHtml: `
      <p><strong>Phần a (Đề CK1 2024–2025 Câu 7):</strong> Quần đảo gồm 6 đảo <code>{0, 1, 2, 3, 4, 5}</code>, đảo trung tâm là <code>0</code>, các chặng bay vô hướng (cùng thời gian = 1 chặng): <code class="inline-code">(0,3), (0,5), (1,2), (1,4), (1,5), (2,3), (2,4), (3,4), (3,5), (4,5)</code>.</p>
      <p><strong>Phần b (MST):</strong> Đồ thị 5 đỉnh <code>{A, B, C, D, E}</code> có các cạnh: <code class="inline-code">(A,B,2), (B,C,1), (A,C,4), (B,D,5), (C,D,3), (C,E,6), (D,E,2)</code>.</p>
    `,
    tasks: [
      {
        label: "5a", pts: 1.0,
        prompt: "Chạy BFS từ đảo trung tâm 0. Nhập số chặng bay ít nhất distTo[] tới tất cả 6 đảo 0..5 (vd: 0:0, 1:2, ...):",
        placeholder: "Nhập dạng 0:0, 1:?, 2:?, 3:?, 4:?, 5:? (hoặc 6 số theo thứ tự 0..5)",
        grader: { kind: "dijkstra", vertices: ["0","1","2","3","4","5"], expectedDist: { "0": 0, "1": 2, "2": 2, "3": 1, "4": 2, "5": 1 } },
        modelAnswer: "Tầng 0: {0 (dist=0)} → Tầng 1 (kề 0): {3, 5 (dist=1)} → Tầng 2 (kề 3 và 5): {1 via 5, 2 via 3, 4 via 3/5 (dist=2)} ⇒ distTo = [0:0, 1:2, 2:2, 3:1, 4:2, 5:1]!"
      },
      {
        label: "5b", pts: 1.0,
        prompt: "Liệt kê ĐÚNG 4 cạnh của Cây bao trùm nhỏ nhất (MST) của đồ thị 5 đỉnh A..E ở Phần b:",
        placeholder: "Nhập 4 cạnh dạng X-Y cách nhau dấu phẩy (vd: A-B, ...)",
        grader: {
          kind: "mst",
          vertices: ["A","B","C","D","E"],
          edges: [["A","B",2],["B","C",1],["A","C",4],["B","D",5],["C","D",3],["C","E",6],["D","E",2]],
          expectedWeight: 8
        },
        modelAnswer: "Kruskal chọn: B-C(1), A-B(2), D-E(2), C-D(3) ⇒ tổng trọng số = 8."
      }
    ]
  },

  // ==========================================================================
  // SLOT 6 (6 CÂU · 2.0đ): BÀI TOÁN THIẾT KẾ THUẬT TOÁN ỨNG DỤNG (CHUẨN 4 BƯỚC DSA_On_Thi.pdf)
  // ==========================================================================
  {
    id: "de-s6-1",
    slot: 6,
    pts: 2.0,
    level: "Phân tích & Thiết kế",
    topic: "Chia k cụm dân cư (Ví dụ chuẩn DSA_On_Thi.pdf trang 3–4)",
    type: "design",
    title: "Thiết kế thuật toán chia n nhà dân thành k cụm có khoảng cách liên cụm lớn nhất",
    stemHtml: `
      <p>Cho <strong>n nhà dân</strong> với tọa độ <code>(x, y)</code> và số nguyên dương <code>k &lt; n</code>. Hãy chia n nhà thành đúng <strong>k cụm dân cư</strong> sao cho khoảng cách giữa 2 nhà bất kỳ thuộc 2 cụm khác nhau là lớn nhất có thể (khoảng cách nội cụm nhỏ hơn khoảng cách liên cụm).</p>
      <p><strong>Ví dụ kiểm chứng nhỏ:</strong> 4 nhà dân <code>{A, B, C, D}</code> với các khoảng cách cặp: <code>A-B: 2, C-D: 3, B-C: 10, A-C: 12, A-D: 14, B-D: 11</code>, cần chia thành <strong>k = 2 cụm</strong>.</p>
    `,
    step1: {
      pts: 0.5,
      prompt: "Bước 1 (Mô hình hóa & Thuật toán tối ưu): Chọn cách mô hình hóa đồ thị và thuật toán chuẩn nhất:",
      options: [
        "Mỗi nhà là 1 đỉnh, cạnh nối mọi cặp có trọng số = khoảng cách Euclid → Chạy Kruskal + Union-Find và DỪNG khi số thành phần liên thông còn đúng k!",
        "Mỗi nhà là 1 đỉnh, không trọng số → Chạy BFS k lần",
        "Đưa tọa độ vào HashSet rồi chia đều theo chỉ số mảng",
        "Chạy Dijkstra từ nhà đầu tiên dừng ở bước k"
      ],
      answer: 0,
      explain: "Đúng chuẩn ví dụ trang 3–4 DSA_On_Thi.pdf: Kruskal gộp dần cặp gần nhất cho đến khi count == k thành phần liên thông!"
    },
    step2: {
      pts: 0.4,
      prompt: "Bước 2 (Độ phức tạp thời gian & bộ nhớ): Với đồ thị đầy đủ E = Θ(n²) cạnh nối mọi cặp nhà, độ phức tạp thời gian và bộ nhớ là:",
      options: [
        "Thời gian O(n), bộ nhớ O(1)",
        "Thời gian O(E log E) = O(n² log n), bộ nhớ O(n²)",
        "Thời gian O(n log n), bộ nhớ O(n)",
        "Thời gian O(n³), bộ nhớ O(n)"
      ],
      answer: 1,
      explain: "Sinh và sắp xếp E = n(n−1)/2 = Θ(n²) cạnh mất O(E log E) = O(n² log n) thời gian và O(n²) bộ nhớ lưu danh sách cạnh."
    },
    step3: {
      pts: 0.5,
      prompt: "Bước 3 (Kiểm chứng trên ví dụ nhỏ k = 2 cụm): Trong ví dụ 4 nhà ở trên, khoảng cách nhỏ nhất giữa 2 cụm thu được bằng bao nhiêu? (Nhập 1 con số):",
      placeholder: "Nhập 1 con số nguyên...",
      grader: { kind: "sequence", mode: "num", expected: [10] },
      explain: "Gộp A-B (2) → còn 3 cụm; gộp C-D (3) → còn ĐÚNG k = 2 cụm {A,B} và {C,D}! Cạnh nối giữa 2 cụm nhỏ nhất tiếp theo là B-C có độ dài = 10!"
    },
    step4: {
      pts: 0.6,
      prompt: "Bước 4 (Ý tưởng & Mã giả): Viết ngắn gọn ý tưởng và mã giả (được dùng UF, sort):",
      placeholder: "Viết ngắn gọn ý tưởng 1–2 dòng + mã giả chuẩn đề cương (được gọi trực tiếp UF, sort)...",
      pseudoSpec: {
        minLen: 35,
        mustGroups: [
          { label: "Khởi tạo Union-Find (UF) với n đỉnh & biến đếm số cụm", any: ["uf", "union-find", "unionfind", "disjoint", "count"] },
          { label: "Sắp xếp danh sách cạnh theo trọng số tăng dần", any: ["sort", "sap xep", "tang dan", "minpq", "heap"] },
          { label: "Kiểm tra không cùng thành phần (!connected) và gộp (union)", any: ["connected", "find(", "union", "gop", "chu trinh"] },
          { label: "Điều kiện dừng khi còn đúng k cụm (count == k hoặc n - k lần gộp)", any: ["count == k", "count > k", "con k", "dung k", "n - k", "n-k", "bang k", "du k"] }
        ]
      },
      modelPseudo:
`UF uf = new UF(n);
int count = n;
List<Edge> edges = sort(G.edges()); // tăng dần theo khoảng cách
for (Edge e : edges) {
    if (count == k) break;
    int u = e.either(), v = e.other(u);
    if (!uf.connected(u, v)) {
        uf.union(u, v);
        count--;
    }
}
// Kết quả: k thành phần liên thông trong uf là k cụm dân cư!`
    }
  },
  {
    id: "de-s6-2",
    slot: 6,
    pts: 2.0,
    level: "Phân tích & Thiết kế",
    topic: "Mạng truyền tin 1 chiều (Đề CK2 UET 2025–2026 Câu 6)",
    type: "design",
    title: "Tính thời gian nhỏ nhất để toàn bộ n máy tính nhận được tập tin từ máy k",
    stemHtml: `
      <p>Mạng gồm <strong>n máy tính</strong> (1..n) và <strong>m đường truyền 1 chiều</strong> <code>(u, v, t)</code> (thời gian <code>t &gt; 0</code>). Ngay khi nhận tập tin, mỗi máy lập tức truyền đồng thời ra mọi đường nối trực tiếp. Tại <code>t = 0</code>, máy <code>k</code> bắt đầu gửi tập tin.</p>
      <p><strong>Ví dụ kiểm chứng nhỏ:</strong> 4 máy <code>{1,2,3,4}</code>, nguồn <code>k = 1</code>, các đường truyền: <code>1→2 (3), 1→3 (10), 2→3 (2), 2→4 (7), 3→4 (4)</code>.</p>
    `,
    step1: {
      pts: 0.5,
      prompt: "Bước 1 (Mô hình hóa & Đại lượng đáp số): Thời gian để TẤT CẢ n máy đều nhận được tin tương đương đại lượng nào?",
      options: [
        "Tổng trọng số Cây bao trùm nhỏ nhất (MST) bằng Kruskal",
        "Đồ thị có hướng trọng số dương (lưu Danh sách kề) → Chạy Dijkstra từ nguồn k; đáp số là max_{v} distTo[v] (trả về -1 nếu có đỉnh dist = ∞)!",
        "Tổng tất cả distTo[v] từ nguồn k",
        "Chạy DFS từ k cộng tất cả trọng số cạnh đi qua"
      ],
      answer: 1,
      explain: "Vì các máy truyền đồng thời, máy v nhận tin sớm nhất tại thời điểm distTo[v] ⇒ cả mạng nhận xong khi máy chậm nhất nhận được = max(distTo[v])!"
    },
    step2: {
      pts: 0.4,
      prompt: "Bước 2 (Độ phức tạp tối ưu): Khi lưu đồ thị bằng Danh sách kề và dùng Binary Min-Heap cho Dijkstra, độ phức tạp theo n đỉnh và m cạnh là:",
      options: [
        "Thời gian O((n + m) log n), bộ nhớ O(n + m)",
        "Thời gian O(n · m), bộ nhớ O(n²)",
        "Thời gian O(n + m), bộ nhớ O(1)",
        "Thời gian O(n³), bộ nhớ O(n²)"
      ],
      answer: 0,
      explain: "Dijkstra dùng MinPQ trên Danh sách kề đạt O((n + m) log n) (hay O(m log n) khi liên thông), bộ nhớ O(n + m)."
    },
    step3: {
      pts: 0.5,
      prompt: "Bước 3 (Kiểm chứng ví dụ 4 máy nguồn k = 1): Thời gian để cả 4 máy đều nhận được tin bằng bao nhiêu? (Nhập 1 con số):",
      placeholder: "Nhập 1 con số nguyên...",
      grader: { kind: "sequence", mode: "num", expected: [9] },
      explain: "dist[1] = 0; dist[2] = 3; dist[3] = min(10, 3+2) = 5; dist[4] = min(3+7, 5+4) = 9 ⇒ max(0, 3, 5, 9) = 9!"
    },
    step4: {
      pts: 0.6,
      prompt: "Bước 4 (Ý tưởng & Mã giả): Viết ngắn gọn ý tưởng và mã giả giải bài toán:",
      placeholder: "Viết ngắn gọn ý tưởng 1–2 dòng + mã giả (mô hình hóa, thuật toán & cách lấy đáp số)...",
      pseudoSpec: {
        minLen: 35,
        mustGroups: [
          { label: "Dùng thuật toán Dijkstra từ đỉnh nguồn k", any: ["dijkstra"] },
          { label: "Lấy giá trị lớn nhất max(distTo[v]) trong các khoảng cách", any: ["max", "lon nhat", "cham nhat"] },
          { label: "Xử lý trường hợp có máy không tới được (∞ / -1)", any: ["inf", "vo cung", "-1", "khong", "unreachable", "∞"] }
        ]
      },
      modelPseudo:
`// 1. Dựng EdgeWeightedDigraph G (Danh sách kề) từ m cạnh (u, v, t)
// 2. Chạy Dijkstra từ máy nguồn k:
distTo = Dijkstra(G, k);
int ans = 0;
for (int v = 1; v <= n; v++) {
    if (distTo[v] == INFINITY) return -1; // Có máy không nhận được tin
    ans = max(ans, distTo[v]);
}
return ans;`
    }
  },
  {
    id: "de-s6-3",
    slot: 6,
    pts: 2.0,
    level: "Phân tích & Thiết kế",
    topic: "Quân Mã bàn cờ N×N ít bước nhất (Đề CK1 UET 2025–2026 Câu 7)",
    type: "design",
    title: "Đường đi ít bước nhất của Quân Mã trên bàn cờ N×N (có ô bị chặn & tính điểm)",
    stemHtml: `
      <p>Trên bàn cờ kích thước <code>N×N</code>, quân Mã đứng tại <code>(startX, startY)</code> cần đi tới <code>(endX, endY)</code> bằng <strong>số nước đi ít nhất</strong> (mỗi bước đi theo chữ L tới 1 trong 8 ô kề hợp lệ, không được đi vào ô có quân đen <code>B[x][y] = -1</code>).</p>
      <p><strong>Ví dụ kiểm chứng nhỏ:</strong> Bàn cờ trống <code>5×5</code> (chỉ số <code>0..4</code>), xuất phát từ <code>(0, 0)</code> đến đích <code>(4, 4)</code>.</p>
    `,
    step1: {
      pts: 0.5,
      prompt: "Bước 1 (Mô hình hóa & Thuật toán tối ưu): Cách mô hình hóa và thuật toán tối ưu nhất là:",
      options: [
        "Mỗi ô hợp lệ (x,y) là 1 đỉnh; cạnh vô hướng không trọng số nối tới 8 ô đi Mã hợp lệ → Chạy BFS dùng Queue (mở rộng ăn điểm max thì cập nhật thêm maxScore[x][y] theo từng tầng BFS!)",
        "Chạy DFS đệ quy từ (startX, startY) đến khi gặp đích",
        "Chạy Kruskal tìm cây bao trùm bàn cờ",
        "Chạy Bellman–Ford trên N² đỉnh"
      ],
      answer: 0,
      explain: "Mọi nước đi cùng trọng số = 1 ⇒ BFS tìm ĐÚNG số bước ít nhất trong O(N²)! Nếu cùng số bước muốn ăn nhiều điểm nhất, giữ mảng maxScore[x][y] cập nhật khi dist[nx][ny] == dist[x][y] + 1!"
    },
    step2: {
      pts: 0.4,
      prompt: "Bước 2 (Độ phức tạp): Trên bàn cờ N×N, có tối đa N² đỉnh và mỗi đỉnh có ≤ 8 cạnh ⇒ độ phức tạp thời gian & bộ nhớ của BFS là:",
      options: [
        "Thời gian O(N), bộ nhớ O(N)",
        "Thời gian O(N²), bộ nhớ O(N²)",
        "Thời gian O(N² log N), bộ nhớ O(N)",
        "Thời gian O(N⁴), bộ nhớ O(N²)"
      ],
      answer: 1,
      explain: "V = N², E ≤ 8N² ⇒ BFS chạy O(V + E) = O(N²) thời gian và O(N²) bộ nhớ (mảng dist/parent/queue)."
    },
    step3: {
      pts: 0.5,
      prompt: "Bước 3 (Kiểm chứng ví dụ bàn cờ trống 5×5): Số nước đi ÍT NHẤT để quân Mã đi từ góc (0, 0) tới góc đối diện (4, 4) bằng bao nhiêu? (Nhập 1 con số):",
      placeholder: "Nhập 1 con số nguyên...",
      grader: { kind: "sequence", mode: "num", expected: [4] },
      explain: "Tầng 0: (0,0) → Tầng 1: (1,2),(2,1) → Tầng 2: (3,3),(0,4),(4,0)... → Tầng 3: (2,3),(3,2)... → Tầng 4: (4,4) (ví dụ: (0,0)→(1,2)→(3,1)→(2,3)→(4,4) mất 4 bước; không thể đi 3 bước vì tính chẵn lẻ màu ô: (0+0)=0 chẵn, (4+4)=8 chẵn nên số bước bắt buộc là số CHẴN, mà 2 bước chỉ đi xa tối đa Δx+Δy ≤ 6 < 8 ⇒ ít nhất 4 bước!)."
    },
    step4: {
      pts: 0.6,
      prompt: "Bước 4 (Ý tưởng & Mã giả): Viết ngắn gọn mã giả BFS (có mảng 8 hướng dx/dy, Queue, dist & parent truy vết):",
      placeholder: "Viết ngắn gọn ý tưởng 1–2 dòng + mã giả duyệt đồ thị trên lưới & truy vết đường đi...",
      pseudoSpec: {
        minLen: 35,
        mustGroups: [
          { label: "Dùng BFS với hàng đợi Queue", any: ["bfs", "queue", "hang doi"] },
          { label: "Duyệt 8 nước đi hợp lệ của quân Mã (và tránh ô bị chặn -1)", any: ["8", "dx", "dy", "ke", "o hop le", "nuoc di"] },
          { label: "Đánh dấu đã thăm / cập nhật dist và lưu parent để truy vết đường đi", any: ["dist", "marked", "visited", "parent", "edgeto", "truy vet"] }
        ]
      },
      modelPseudo:
`dx = [-2,-2,-1,-1, 1, 1, 2, 2]; dy = [-1, 1,-2, 2,-2, 2,-1, 1];
Queue q; dist[startX][startY] = 0; q.enqueue((startX, startY));
while (!q.isEmpty()) {
    (x, y) = q.dequeue();
    if (x == endX && y == endY) break;
    for k in 0..7:
        nx = x + dx[k]; ny = y + dy[k];
        if (trong bàn cờ && B[nx][ny] != -1 && dist[nx][ny] == INF) {
            dist[nx][ny] = dist[x][y] + 1;
            parent[nx][ny] = (x, y);
            q.enqueue((nx, ny));
        }
}
// Truy ngược parent từ (endX, endY) về (startX, startY)!`
    }
  },
  {
    id: "de-s6-4",
    slot: 6,
    pts: 2.0,
    level: "Phân tích & Thiết kế",
    topic: "Đảo trực thăng đa nguồn (Đề CK1 UET 2024–2025 Câu 8)",
    type: "design",
    title: "Tìm tuyến bay nhanh nhất từ M đảo lớn tới toàn bộ N đảo (Multi-source Dijkstra)",
    stemHtml: `
      <p>Quần đảo gồm <strong>N đảo</strong> và <strong>E chặng bay</strong> vô hướng có thời gian bay dương <code>w &gt; 0</code>. Quân đội đóng sẵn tại <strong>M đảo lớn</strong> và cần đưa quân nhanh nhất từ bất kỳ đảo lớn nào tới mọi đảo còn lại.</p>
      <p><strong>Ví dụ kiểm chứng nhỏ:</strong> 5 đảo <code>{0,1,2,3,4}</code>, có <strong>M = 2 đảo lớn là {0, 4}</strong>. Các chặng bay: <code>(0,1,4), (1,2,3), (2,3,2), (3,4,5), (0,2,9), (1,3,6)</code>.</p>
    `,
    step1: {
      pts: 0.5,
      prompt: "Bước 1 (Mô hình hóa & Thuật toán tối ưu nhất): Giải bài toán đa nguồn sao cho CHỈ CẦN CHẠY DIJKSTRA ĐÚNG 1 LẦN bằng cách nào?",
      options: [
        "Chạy Dijkstra độc lập M lần từ từng đảo lớn rồi lấy min — O(M·E log N)",
        "Tạo 1 đỉnh ảo S nối cạnh trọng số 0 tới cả M đảo lớn (hoặc khởi tạo distTo[s] = 0 và đẩy sẵn cả M đảo lớn vào MinPQ) rồi chạy Dijkstra 1 lần!",
        "Chạy Kruskal tìm MST nối tất cả đảo",
        "Chạy BFS từ M đảo lớn (bỏ qua thời gian bay)"
      ],
      answer: 1,
      explain: "Đáp án chính thức Đề CK1 2024–2025 Câu 8: Multi-source Dijkstra (đỉnh ảo cạnh 0 hoặc đẩy sẵn M nguồn vào MinPQ) chỉ tốn đúng 1 lần chạy O((N + E) log N)!"
    },
    step2: {
      pts: 0.4,
      prompt: "Bước 2 (Độ phức tạp tối ưu): Với danh sách kề và Binary Min-Heap, thời gian chạy của Multi-source Dijkstra là:",
      options: [
        "O((N + E) log N)",
        "O(M · E log N)",
        "O(N · E)",
        "O(N + E)"
      ],
      answer: 0,
      explain: "Thêm 1 đỉnh ảo và M ≤ N cạnh trọng số 0 không làm đổi bậc kích thước đồ thị ⇒ vẫn là O((N + E) log N)!"
    },
    step3: {
      pts: 0.5,
      prompt: "Bước 3 (Kiểm chứng ví dụ 5 đảo, nguồn M = {0, 4}): Nhập thời gian bay ngắn nhất distTo[] tới từng đảo 0..4 (dạng 0:0, 1:4, ...):",
      placeholder: "Nhập dạng 0:?, 1:?, 2:?, 3:?, 4:? (hoặc 5 số theo thứ tự 0..4)",
      grader: { kind: "dijkstra", vertices: ["0","1","2","3","4"], expectedDist: { "0": 0, "1": 4, "2": 7, "3": 5, "4": 0 } },
      explain: "Nguồn 0 và 4 có dist = 0 → từ 0 tới 1 (4) → từ 4 tới 3 (5) → tới 2: qua 1 là 4+3 = 7, qua 3 là 5+2 = 7 ⇒ [0:0, 1:4, 2:7, 3:5, 4:0]!"
    },
    step4: {
      pts: 0.6,
      prompt: "Bước 4 (Ý tưởng & Mã giả): Viết ngắn gọn ý tưởng & mã giả Multi-source Dijkstra:",
      placeholder: "Viết ngắn gọn ý tưởng 1–2 dòng + mã giả xử lý đa nguồn & truy vết tuyến bay...",
      pseudoSpec: {
        minLen: 35,
        mustGroups: [
          { label: "Xử lý đa nguồn (thêm đỉnh ảo cạnh 0 HOẶC khởi tạo distTo=0 cho cả M nguồn vào PQ)", any: ["dinh ao", "canh 0", "trong so 0", "m dao", "da nguon", "tat ca nguon", "multi", "distto[s] = 0", "dist[s] = 0", "moi s"] },
          { label: "Dùng thuật toán Dijkstra (MinPQ + dãn cạnh)", any: ["dijkstra", "minpq", "priority"] },
          { label: "Lưu mảng edgeTo / distTo để truy vết tuyến đường", any: ["dist", "edgeto", "parent", "duong di", "tuyen duong"] }
        ]
      },
      modelPseudo:
`// Cách 1: Khởi tạo sẵn M đảo lớn vào MinPQ (tương đương đỉnh ảo cạnh 0)
Arrays.fill(distTo, INFINITY);
for (int s : M_large_islands) {
    distTo[s] = 0;
    pq.insert(new Pair(0, s));
}
// Chạy Dijkstra chuẩn 1 lần duy nhất trên Danh sách kề G:
// Khi kết thúc, distTo[v] là thời gian nhanh nhất tới đảo v, truy ngược edgeTo[v] ra tuyến đường!`
    }
  },
  {
    id: "de-s6-5",
    slot: 6,
    pts: 2.0,
    level: "Phân tích & Thiết kế",
    topic: "Thiết kế CTDL UniStack O(log n) worst-case (COS226 Midterm f25)",
    type: "design",
    title: "Thiết kế cấu trúc UniStack đảm bảo push() & pop() trong O(log n) trường hợp TỒI NHẤT",
    stemHtml: `
      <p>Thiết kế lớp <strong>UniStack</strong> lưu chuỗi <code>String</code> có <code>push(s)</code> và <code>pop()</code> giống Stack, nhưng <strong>nếu <code>s</code> đã tồn tại trong Stack thì xóa bản cũ ở giữa và đưa <code>s</code> lên đỉnh Stack</strong>. Yêu cầu bắt buộc: bộ nhớ <code>O(n)</code> và MỌI thao tác <code>push/pop</code> chạy trong <strong>O(log n) ở trường hợp TỒI NHẤT</strong>!</p>
      <p><strong>Ví dụ kiểm chứng nhỏ:</strong> Bắt đầu rỗng, gọi lần lượt: <code>push("A"), push("B"), push("C"), push("D"), push("B"), pop(), push("C")</code>.</p>
    `,
    step1: {
      pts: 0.5,
      prompt: "Bước 1 (Chọn tổ hợp Cấu trúc dữ liệu đạt chuẩn O(log n) WORST-CASE):",
      options: [
        "Danh sách liên kết đôi (lưu thứ tự Stack để gỡ nút ở giữa O(1)) + Cây Đỏ–Đen / TreeMap<String, Node> (tìm/thêm/xóa O(log n) worst-case!)",
        "Danh sách liên kết đơn + HashMap<String, Node>",
        "Chỉ dùng 1 mảng co giãn ResizingArray",
        "Binary Max-Heap + Queue"
      ],
      answer: 0,
      explain: "1) Phải dùng DSLK ĐÔI (không phải đơn) để khi có con trỏ Node ở giữa, tháo nó ra tốn O(1). 2) Phải dùng Cây cân bằng / TreeMap (không dùng HashMap) vì đề bắt buộc O(log n) WORST-CASE (HashMap worst-case là O(n)!)."
    },
    step2: {
      pts: 0.4,
      prompt: "Bước 2 (Phân tích hiệu năng): Với tổ hợp Danh sách liên kết đôi + TreeMap<String, Node>, thời gian push(), pop() và bộ nhớ lần lượt là:",
      options: [
        "push: O(log n) worst, pop: O(log n) worst, bộ nhớ O(n)",
        "push: O(1) worst, pop: O(1) worst, bộ nhớ O(n²)",
        "push: O(n) worst, pop: O(1) worst, bộ nhớ O(n)",
        "push: O(log n) worst, pop: O(n) worst, bộ nhớ O(1)"
      ],
      answer: 0,
      explain: "push/pop thao tác O(1) trên DSLK đôi và 1–2 lệnh get/put/delete trên TreeMap tốn O(log n) worst-case; mỗi chuỗi lưu đúng 1 Node + 1 entry TreeMap ⇒ bộ nhớ O(n)!"
    },
    step3: {
      pts: 0.5,
      prompt: "Bước 3 (Kiểm chứng ví dụ): Sau chuỗi push(A), push(B), push(C), push(D), push(B), pop(), push(C), nhập nội dung UniStack từ ĐỈNH (top) xuống ĐÁY (bottom):",
      placeholder: "Nhập các chữ cái từ ĐỈNH xuống ĐÁY (vd: X, Y, Z)",
      grader: { kind: "sequence", mode: "word", expected: ["C", "D", "A"] },
      explain: "A → BA → CBA → DCBA → push(B): BDCA → pop() bỏ B: DCA → push(C) kéo C lên đỉnh: [C, D, A]!"
    },
    step4: {
      pts: 0.6,
      prompt: "Bước 4 (Ý tưởng & Mã giả): Viết ngắn gọn mã giả hai hàm push(String s) và pop():",
      placeholder: "Viết ngắn gọn ý tưởng chọn tổ hợp CTDL + mã giả hai hàm push(s) và pop()...",
      pseudoSpec: {
        minLen: 35,
        mustGroups: [
          { label: "Dùng Danh sách liên kết đôi (Doubly Linked List / DLL) để tháo nút O(1)", any: ["doi", "doubly", "dll", "prev", "linked"] },
          { label: "Dùng Cây cân bằng (TreeMap / Red-Black / AVL) ánh xạ String → Node", any: ["treemap", "red-black", "do-den", "do den", "avl", "can bang", "bst"] },
          { label: "Trong push(s): kiểm tra trùng → tháo bản cũ → chèn lên đầu & cập nhật Map", any: ["contains", "trung", "remove", "xoa", "go", "dau", "top"] },
          { label: "Trong pop(): lấy & xóa nút đầu khỏi DLL đồng thời xóa khỏi Map", any: ["pop", "delete", "map.remove"] }
        ]
      },
      modelPseudo:
`// Cấu trúc: DoublyLinkedList dll (top ở đầu); TreeMap<String, Node> map;
void push(String s) {
    if (map.containsKey(s)) {
        Node old = map.get(s);
        dll.removeNode(old);       // O(1) nhờ con trỏ prev & next!
    }
    Node cur = dll.addFirst(s);    // O(1)
    map.put(s, cur);               // O(log n) worst-case
}
String pop() {
    Node top = dll.removeFirst();  // O(1)
    map.remove(top.val);           // O(log n) worst-case
    return top.val;
}`
    }
  },
  {
    id: "de-s6-6",
    slot: 6,
    pts: 2.0,
    level: "Phân tích & Thiết kế",
    topic: "Tìm điểm hạng k trong 1.000.000 thí sinh (Đề CK1 2024–2025 Câu 6)",
    type: "design",
    title: "Tìm điểm của thí sinh đứng hạng k trong 1 triệu thí sinh trong thời gian tuyến tính Θ(N)",
    stemHtml: `
      <p>Điểm thi tốt nghiệp của <strong>N = 1.000.000 thí sinh</strong> nằm trong khoảng <code>[0.0 .. 30.0]</code> làm tròn đến <code>0.1</code> (chỉ có <strong>301 mức điểm</strong> có thể), lưu trong mảng 1 chiều. Cần trả lời nhanh nhất câu hỏi: <em>"Thí sinh đứng hạng k (có k−1 người điểm cao hơn hoặc bằng) đạt bao nhiêu điểm?"</em></p>
      <p><strong>Ví dụ kiểm chứng nhỏ:</strong> 8 thí sinh có điểm: <code>[24.5, 28.0, 27.5, 28.0, 26.0, 29.0, 25.5, 27.5]</code>, cần tìm điểm của thí sinh đứng <strong>hạng k = 4</strong>.</p>
    `,
    step1: {
      pts: 0.5,
      prompt: "Bước 1 (Chọn giải pháp tối ưu nhất): Đâu là giải pháp đạt THỜI GIAN TUYẾN TÍNH Θ(N) (nhanh hơn mọi thuật toán sort O(N log N))?",
      options: [
        "Counting Sort (mảng đếm 301 ô cho mức điểm 0..300 rồi cộng dồn từ 300 xuống 0 tới khi tổng ≥ k) — Θ(N) WORST-CASE! (Hoặc Quickselect có shuffle — Θ(N) trung bình)",
        "Mergesort toàn bộ 1 triệu thí sinh rồi lấy phần tử thứ k — Θ(N log N)",
        "Selection Sort tìm max lặp lại k lần — O(k·N)",
        "Đưa tất cả vào BST thường rồi tìm — worst-case O(N²)"
      ],
      answer: 0,
      explain: "Đáp án chính thức Đề CK1 2024–2025 Câu 6: Counting Sort vào mảng 301 ô chạy Θ(N) cả trường hợp xấu nhất (hoặc Quickselect có shuffle đạt Θ(N) trung bình)!"
    },
    step2: {
      pts: 0.4,
      prompt: "Bước 2 (Độ phức tạp giải pháp Counting Sort trên 301 mức điểm):",
      options: [
        "Thời gian Θ(N), bộ nhớ phụ O(1) (cố định 301 ô đếm!)",
        "Thời gian Θ(N log N), bộ nhớ O(N)",
        "Thời gian Θ(N²), bộ nhớ O(1)",
        "Thời gian Θ(log N), bộ nhớ O(N)"
      ],
      answer: 0,
      explain: "Duyệt mảng N thí sinh 1 lần tăng count[round(score*10)]++ tốn Θ(N); duyệt ngược 301 ô tốn O(301) = O(1) ⇒ tổng Θ(N), bộ nhớ phụ O(1)!"
    },
    step3: {
      pts: 0.5,
      prompt: "Bước 3 (Kiểm chứng ví dụ 8 thí sinh): Điểm của thí sinh đứng hạng k = 4 là bao nhiêu? (Nhập 1 con số thập phân, vd: 27.5):",
      placeholder: "Nhập 1 con số thập phân (vd: 25.0)...",
      grader: { kind: "sequence", mode: "num", expected: [27.5] },
      explain: "Xếp giảm dần 8 điểm: #1: 29.0, #2: 28.0, #3: 28.0, #4: 27.5, #5: 27.5, #6: 26.0, #7: 25.5, #8: 24.5 ⇒ Hạng k = 4 là 27.5!"
    },
    step4: {
      pts: 0.6,
      prompt: "Bước 4 (Ý tưởng & Mã giả): Viết ngắn gọn mã giả Counting Sort (hoặc Quickselect có shuffle):",
      placeholder: "Viết ngắn gọn ý tưởng 1–2 dòng + mã giả đạt thời gian tuyến tính Θ(N)...",
      pseudoSpec: {
        minLen: 35,
        mustGroups: [
          { label: "Dùng mảng đếm Counting (301 ô) HOẶC phân hoạch Quickselect có shuffle", any: ["count", "dem", "301", "300", "quickselect", "partition", "shuffle"] },
          { label: "Quy đổi điểm (nhân 10) hoặc chọn nửa chứa k rồi trả kết quả đúng hạng k", any: ["* 10", "*10", "sum", "cong don", "hang k", ">= k", "return", "tra ve", "partition"] }
        ]
      },
      modelPseudo:
`// Cách tối ưu worst-case Θ(N) — Counting Sort (chỉ 301 mức điểm):
int[] count = new int[301]; // ứng với 0.0 -> 30.0 (nhân 10)
for (double score : A) {
    count[(int) Math.round(score * 10)]++;
}
int sum = 0;
for (int d = 300; d >= 0; d--) {
    sum += count[d];
    if (sum >= k) return d / 10.0;
}`
    }
  }
];

/* ============================================================================
   6 ĐỀ THI THỬ CUỐI KỲ CỐ ĐỊNH — CHUẨN ĐỀ CƯƠNG DSA_On_Thi.pdf (10.0 ĐIỂM)
   Hỗ trợ chọn đồng hồ 90 phút (hệ INT 4TC) hoặc 75 phút (hệ UET.CS 3TC)
   ============================================================================ */
window.DSA_EXAMS = [
  {
    id: "dde-1",
    code: "Đề 01",
    title: "Đề 01 — Chuẩn Khung Đề Cương 2026 & CK1 2025–2026",
    badge: "Đề chuẩn #1 · Khuyên làm đầu tiên",
    subtitle: "75p / 90p · 6 câu lớn (Nhớ–Hiểu 60% · Áp dụng 30% · Thiết kế 10%) · 10.0 điểm",
    description: "Phủ các bài chuẩn nhất từ Đề cương & CK1 2025–2026: process_data & bộ nhớ BST, 5 Đúng/Sai COS226 f25, hoàn thiện indexOfFirstOne, chạy tay Max-Heap, Dijkstra 6 đỉnh (CK2 25-26), thiết kế chia k cụm Kruskal.",
    questionIds: ["de-s1-1", "de-s2-1", "de-s3-1", "de-s4-1", "de-s5-1", "de-s6-1"]
  },
  {
    id: "dde-2",
    code: "Đề 02",
    title: "Đề 02 — Quicksort Partition, MST + Topo & Truyền Tin Mạng",
    badge: "Sát đề CK2 2025–2026",
    subtitle: "75p / 90p · Tự chấm thật MST Union-Find & DAG Topo · 10.0 điểm",
    description: "Kết hợp COS226 s25 và Đề CK2 2025–2026: đếm op() lồng nhau & Function2, 5 Đúng/Sai COS226 s25, hoàn thiện sink() Heap, chạy tay Quicksort Partition + Insertion Sort, MST & Topo Sort, thiết kế Mạng truyền tin.",
    questionIds: ["de-s1-2", "de-s2-2", "de-s3-2", "de-s4-2", "de-s5-2", "de-s6-2"]
  },
  {
    id: "dde-3",
    code: "Đề 03",
    title: "Đề 03 — Cây BST Hibbard Delete, BFS/DFS & Quân Mã Bàn Cờ",
    badge: "Trọng tâm Cây & Lưới BFS",
    subtitle: "75p / 90p · Tự chấm BST thực & duyệt đồ thị · 10.0 điểm",
    description: "Luyện sâu Cây & Đồ thị vô hướng: truy nhập mảng merge() & O/Ω/Θ, 5 Đúng/Sai Stack/Sort/Hash, hoàn thiện Quicksort partition(), dựng BST + xóa nút 2 con, chạy tay BFS/DFS 6 đỉnh, thiết kế Quân Mã N×N.",
    questionIds: ["de-s1-3", "de-s2-3", "de-s3-3", "de-s4-3", "de-s5-3", "de-s6-3"]
  },
  {
    id: "dde-4",
    code: "Đề 04",
    title: "Đề 04 — Bảng Băm Linear Probing, Đồ Thị 8 Đỉnh & Đảo Trực Thăng",
    badge: "Sát đề CK1 2024–2025",
    subtitle: "75p / 90p · Tự chấm Linear Probing 11 ô & Multi-source Dijkstra · 10.0 điểm",
    description: "Phủ trọn Bảng băm và Multi-source Dijkstra: bộ nhớ LinearProbing 64-bit, 5 Đúng/Sai Cây/Topo/MST, hoàn thiện BST floor(), chạy tay Linear Probing M=11 + Queue, MST & Dijkstra 8 đỉnh, thiết kế Đảo trực thăng đa nguồn.",
    questionIds: ["de-s1-4", "de-s2-4", "de-s3-4", "de-s4-4", "de-s5-4", "de-s6-4"]
  },
  {
    id: "dde-5",
    code: "Đề 05",
    title: "Đề 05 — Đồ Thị Có Hướng, Cạnh Âm DAG & Thiết Kế UniStack",
    badge: "Trọng tâm DAG & Thiết kế O(log n)",
    subtitle: "75p / 90p · Tự chấm Acyclic SP cạnh âm & UniStack · 10.0 điểm",
    description: "Thử thách mức phân tích COS226: mảng đan xen 2n phần tử, 5 Đúng/Sai dữ liệu đặc biệt, hoàn thiện Kahn Topo Sort, chạy tay Max-Heap CK1 24-25, Lịch học Topo + Acyclic SP cạnh âm, thiết kế UniStack O(log n) worst-case.",
    questionIds: ["de-s1-5", "de-s2-5", "de-s3-5", "de-s4-5", "de-s5-5", "de-s6-5"]
  },
  {
    id: "dde-6",
    code: "Đề 06",
    title: "Đề 06 — Tổng Ôn Toàn Diện (Resizable Array, BST CK2, BFS & Counting Sort)",
    badge: "Đề tổng hợp nâng cao",
    subtitle: "75p / 90p · Phủ sạch 12 chủ đề CTDL&GT · 10.0 điểm",
    description: "Đề tổng duyệt cuối cùng: bộ nhớ Resizable Array ×4/÷2 & Doubling Ratio, 5 bẫy tổng hợp cuối kỳ, hoàn thiện Dijkstra relax, BST Insert & Delete 65 (CK2 25-26), BFS 6 đảo + MST 5 đỉnh, tìm hạng k trong 1 triệu thí sinh Θ(N).",
    questionIds: ["de-s1-6", "de-s2-6", "de-s3-6", "de-s4-6", "de-s5-6", "de-s6-6"]
  }
];
