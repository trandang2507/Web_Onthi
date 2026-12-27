/* ============================================================================
   data/dsa-exams.js — Ngân hàng 60 Câu Thi Chuẩn 2026 (10 Mảng × 6 Câu)
   & 6 Đề Thi Cuối Kỳ Chuẩn 10 Câu (75p UET.CS / 90p INT · 10.0 điểm)
   Bám sát 100% cấu trúc Đề Giữa Kỳ 2026 (Midterm_2026_1) mở rộng cho Cuối Kỳ
   + Đề cương DSA_On_Thi.pdf (Nhớ+Hiểu 60% · Áp dụng 30% · Phân tích 10% · 2 bài ứng dụng)
   ============================================================================ */

window.DSA_EXAM_BANK = [
  // ==========================================================================
  // SLOT 1 (6 CÂU · 1.0đ): CHỌN TẤT CẢ BIỂU THỨC ĐÚNG (MULTI-SELECT — CÂU 1–2 GK 2026)
  // ==========================================================================
  {
    id: "de-s1-1",
    slot: 1,
    pts: 1.0,
    level: "Nhớ & Hiểu",
    topic: "Ký hiệu tiệm cận O, Ω, Θ, ~ (Đề Giữa Kỳ 2026 · Câu 1 & 2)",
    type: "multi-select",
    title: "Chọn TẤT CẢ các biểu thức mô tả đúng cho hai hàm số sau (Đề GK 2026)",
    items: [
      {
        label: "1a", pts: 0.5,
        prompt: "Chọn TẤT CẢ các biểu thức mô tả đúng về hàm f(n) = 2n² + 2n + 6 log₂ n:",
        options: ["O(log n)", "O(n)", "O(n²)", "O(n³)", "Ω(log n)", "Ω(n)", "Ω(n²)", "Ω(n³)"],
        answers: [2, 3, 4, 5, 6],
        explain: "f(n) có bậc chặt là Θ(n²). Do đó cận trên (O) gồm O(n²), O(n³); cận dưới (Ω) gồm Ω(log n), Ω(n), Ω(n²)!"
      },
      {
        label: "1b", pts: 0.5,
        prompt: "Chọn TẤT CẢ các biểu thức mô tả đúng về hàm g(n) = n log² n + 3n√n − 5n:",
        options: ["~ n√n", "Θ(n log² n)", "O(n³)", "O(n√n)", "O(n)", "Ω(log n)"],
        answers: [2, 3, 5],
        explain: "Số hạng trội là 3n√n (vì √n tăng nhanh hơn log² n). Do đó g(n) ~ 3n√n (nên '~ n√n' SAI vì thiếu hệ số 3!), Θ(n√n), O(n√n), O(n³) và Ω(log n)!"
      }
    ]
  },
  {
    id: "de-s1-2",
    slot: 1,
    pts: 1.0,
    level: "Nhớ & Hiểu",
    topic: "Ký hiệu tiệm cận O, Ω, Θ, ~ & Biểu thức đa thức–logarit",
    type: "multi-select",
    title: "Chọn TẤT CẢ biểu thức tiệm cận đúng cho hai hàm f(n) và g(n)",
    items: [
      {
        label: "1a", pts: 0.5,
        prompt: "Chọn TẤT CẢ các biểu thức mô tả đúng về hàm f(n) = 5n log₂ n + 20n + 100:",
        options: ["~ 5n log₂ n", "~ n log₂ n", "Θ(n log n)", "O(n)", "O(n²)", "Ω(n)"],
        answers: [0, 2, 4, 5],
        explain: "Bậc chặt là Θ(n log n) và xấp xỉ ~ 5n log₂ n (giữ hệ số 5). Cận trên có O(n²), cận dưới có Ω(n) (không thuộc O(n)!)."
      },
      {
        label: "1b", pts: 0.5,
        prompt: "Chọn TẤT CẢ các biểu thức mô tả đúng về hàm g(n) = (1/2)n³ − 10n² + n:",
        options: ["~ (1/2)n³", "O(n²)", "O(n³)", "O(2ⁿ)", "Ω(n²)", "Ω(n⁴)"],
        answers: [0, 2, 3, 4],
        explain: "g(n) ~ (1/2)n³ = Θ(n³) ⇒ đúng với O(n³), O(2ⁿ) và Ω(n²); sai với O(n²) và Ω(n⁴)."
      }
    ]
  },
  {
    id: "de-s1-3",
    slot: 1,
    pts: 1.0,
    level: "Nhớ & Hiểu",
    topic: "Ký hiệu tiệm cận & Xấp xỉ tổ hợp / chuỗi",
    type: "multi-select",
    title: "Chọn TẤT CẢ biểu thức đúng về tổng hình học và tổ hợp C(n, 2)",
    items: [
      {
        label: "1a", pts: 0.5,
        prompt: "Chọn TẤT CẢ biểu thức đúng về hàm f(n) = n + n/2 + n/4 + ... + 1 (n là lũy thừa của 2):",
        options: ["~ 2n", "Θ(n)", "Θ(n log n)", "O(n log n)", "Ω(n)", "O(log n)"],
        answers: [0, 1, 3, 4],
        explain: "Tổng = 2n − 1 ~ 2n = Θ(n) ⇒ đúng với ~ 2n, Θ(n), O(n log n) và Ω(n)!"
      },
      {
        label: "1b", pts: 0.5,
        prompt: "Chọn TẤT CẢ biểu thức đúng về số cặp C(n, 2) = n(n − 1) / 2:",
        options: ["~ ½ n²", "~ n²", "Θ(n²)", "O(n²)", "Ω(n log n)", "Ω(n³)"],
        answers: [0, 2, 3, 4],
        explain: "n(n−1)/2 = ½n² − ½n ~ ½n² = Θ(n²), do đó cũng là O(n²) và Ω(n log n)."
      }
    ]
  },
  {
    id: "de-s1-4",
    slot: 1,
    pts: 1.0,
    level: "Nhớ & Hiểu",
    topic: "Phân tích hàm lũy thừa & căn bậc hai",
    type: "multi-select",
    title: "Chọn TẤT CẢ biểu thức đúng cho hàm có √n và log n",
    items: [
      {
        label: "1a", pts: 0.5,
        prompt: "Chọn TẤT CẢ biểu thức đúng về hàm f(n) = 4√n + 100 log₂ n:",
        options: ["~ 4√n", "Θ(√n)", "O(n)", "O(log n)", "Ω(log n)", "Ω(n)"],
        answers: [0, 1, 2, 4],
        explain: "√n tăng nhanh hơn log₂ n nhưng chậm hơn n ⇒ f(n) ~ 4√n = Θ(√n), thuộc O(n) và Ω(log n)!"
      },
      {
        label: "1b", pts: 0.5,
        prompt: "Chọn TẤT CẢ biểu thức đúng về số phép so sánh trong trường hợp xấu nhất của Mergesort trên mảng độ dài 2n (C(2n) ≈ 2n log₂(2n)):",
        options: ["~ 2n log₂ n", "~ n log₂ n", "Θ(n log n)", "O(n²)", "Ω(n)", "O(n)"],
        answers: [0, 2, 3, 4],
        explain: "2n log₂(2n) = 2n(log₂ n + 1) = 2n log₂ n + 2n ~ 2n log₂ n = Θ(n log n)!"
      }
    ]
  },
  {
    id: "de-s1-5",
    slot: 1,
    pts: 1.0,
    level: "Nhớ & Hiểu",
    topic: "Phân tích ký hiệu tiệm cận & So sánh độ lớn hàm",
    type: "multi-select",
    title: "Chọn TẤT CẢ biểu thức mô tả đúng cho hàm chứa logarit và mũ",
    items: [
      {
        label: "1a", pts: 0.5,
        prompt: "Chọn TẤT CẢ biểu thức đúng về hàm f(n) = 10 log₂(n³) + 7:",
        options: ["~ 30 log₂ n", "Θ(log n)", "Θ(n)", "O(√n)", "Ω(1)", "Ω(n)"],
        answers: [0, 1, 3, 4],
        explain: "10 log₂(n³) = 30 log₂ n ⇒ f(n) ~ 30 log₂ n = Θ(log n), thuộc O(√n) và Ω(1)."
      },
      {
        label: "1b", pts: 0.5,
        prompt: "Chọn TẤT CẢ biểu thức đúng về hàm g(n) = n² log₂ n + 5n² − 3n:",
        options: ["~ n² log₂ n", "Θ(n²)", "Θ(n² log n)", "O(n³)", "Ω(n²)", "O(n²)"],
        answers: [0, 2, 3, 4],
        explain: "n² log₂ n lớn hơn 5n² khi n → ∞ ⇒ g(n) ~ n² log₂ n = Θ(n² log n), thuộc O(n³) và Ω(n²) (KHÔNG thuộc O(n²)!)."
      }
    ]
  },
  {
    id: "de-s1-6",
    slot: 1,
    pts: 1.0,
    level: "Nhớ & Hiểu",
    topic: "Tổng hợp ký hiệu tiệm cận cho 3-SUM & Bộ nhớ",
    type: "multi-select",
    title: "Chọn TẤT CẢ biểu thức đúng cho 3-SUM & Tổ hợp 3 phần tử",
    items: [
      {
        label: "1a", pts: 0.5,
        prompt: "Chọn TẤT CẢ biểu thức đúng về số bộ ba C(n, 3) = n(n − 1)(n − 2) / 6:",
        options: ["~ (1/6) n³", "~ n³", "Θ(n³)", "O(n³)", "Ω(n²)", "O(n² log n)"],
        answers: [0, 2, 3, 4],
        explain: "n(n−1)(n−2)/6 = (1/6)n³ − (1/2)n² + (1/3)n ~ (1/6)n³ = Θ(n³), đúng với O(n³) và Ω(n²)."
      },
      {
        label: "1b", pts: 0.5,
        prompt: "Chọn TẤT CẢ biểu thức đúng về thời gian chạy của thuật toán Dijkstra (Binary Heap) trên đồ thị dày có E = Θ(V²) (tính theo V):",
        options: ["O(V² log V)", "Θ(V² log V)", "O(V³)", "Θ(V log V)", "Ω(V²)", "O(V²)"],
        answers: [0, 1, 2, 4],
        explain: "Khi E = Θ(V²), O(E log V) trở thành Θ(V² log V), do đó thuộc O(V² log V), O(V³) và Ω(V²)."
      }
    ]
  },

  // ==========================================================================
  // SLOT 2 (6 CÂU · 1.0đ): LÝ THUYẾT CỐT LÕI, BỘ NHỚ 64-BIT & ĐẾM PHÉP TOÁN (2 × 0.5đ)
  // ==========================================================================
  {
    id: "de-s2-1",
    slot: 2,
    pts: 1.0,
    level: "Nhớ & Hiểu",
    topic: "Linked List đã sắp xếp & Queue Mảng vòng (Đề Giữa Kỳ 2026 · Câu 3 & 4)",
    type: "mcq-pair",
    title: "Tìm kiếm trên Danh sách liên kết tăng dần & Ưu điểm Queue Mảng vòng (GK 2026)",
    items: [
      {
        label: "2a", pts: 0.5,
        prompt: "Cho một danh sách liên kết độ dài n với các nút chứa key đã xếp tăng dần. Tốc độ tăng thời gian chạy trung bình của thao tác tìm một nút theo giá trị key là:",
        options: ["Hằng số Θ(1)", "Logarit Θ(log n)", "Tuyến tính Θ(n)", "Θ(n log n)"],
        answer: 2,
        explain: "Câu 3 Đề GK 2026: Dù các khóa đã sắp tăng dần, danh sách liên kết KHÔNG cho truy nhập trực tiếp a[mid] trong O(1) nên không Binary Search được ⇒ vẫn phải duyệt tuần tự Θ(n)!"
      },
      {
        label: "2b", pts: 0.5,
        prompt: "Nếu một Queue được triển khai bằng Mảng vòng (head và tail quay về đầu mảng khi chạm cuối), ưu điểm chính của nó so với Mảng tuyến tính là gì?",
        options: [
          "Loại bỏ hoàn toàn khả năng xảy ra lỗi tràn mảng khi Enqueue",
          "Kích thước tối đa của queue không bị giới hạn",
          "Tận dụng tối đa không gian mảng đã cấp phát do tái sử dụng các ô đã giải phóng sau Dequeue (tránh phải dịch mảng O(n))",
          "Tự động sắp xếp các phần tử tăng dần"
        ],
        answer: 2,
        explain: "Câu 4 Đề GK 2026: Mảng vòng tái sử dụng ngay vùng đầu mảng vừa Dequeue mà vẫn giữ cả Enqueue lẫn Dequeue ở O(1)!"
      }
    ]
  },
  {
    id: "de-s2-2",
    slot: 2,
    pts: 1.0,
    level: "Nhớ & Hiểu",
    topic: "Mảng sắp ngược & Độ sâu đệ quy Quicksort (Đề GK 2026 · Câu 6 & 7)",
    type: "mcq-pair",
    title: "Sắp xếp mảng ngược & Độ sâu gọi đệ quy Quicksort (GK 2026)",
    items: [
      {
        label: "2a", pts: 0.5,
        prompt: "Thuật toán sắp xếp nào chạy NHANH HƠN cho mảng đầu vào đang ở tình trạng sắp xếp ngược (giảm dần)?",
        options: [
          "Insertion Sort nhanh hơn",
          "Selection Sort nhanh hơn (cả hai so sánh ~½n², nhưng Selection chỉ đổi chỗ n lần còn Insertion đổi chỗ ~½n² lần!)",
          "Hai thuật toán nhanh như nhau",
          "Cả hai đều chạy tuyến tính Θ(n)"
        ],
        answer: 1,
        explain: "Câu 6 Đề GK 2026: Mảng sắp ngược là worst-case của Insertion Sort (~½n² đổi chỗ), trong khi Selection Sort chỉ đổi chỗ đúng n lần!"
      },
      {
        label: "2b", pts: 0.5,
        prompt: "Độ sâu gọi đệ quy của Quicksort chuẩn cho mảng kích thước n trong 3 trường hợp (Tốt nhất — Tồi nhất — Trung bình) lần lượt là:",
        options: [
          "O(1) — O(log n) — O(log n)",
          "O(log n) — O(n) — O(log n)",
          "O(log n) — O(n²) — O(n log n)",
          "O(n) — O(n) — O(log n)"
        ],
        answer: 1,
        explain: "Câu 7 Đề GK 2026: Khi chia cân bằng độ sâu là O(log n) (tốt nhất & trung bình); khi chia lệch 0 và n−1 liên tiếp độ sâu lên tới O(n)!"
      }
    ]
  },
  {
    id: "de-s2-3",
    slot: 2,
    pts: 1.0,
    level: "Nhớ & Hiểu",
    topic: "Đếm phép toán mã nguồn & Bộ nhớ BST 64-bit (CK1 25-26 & COS226)",
    type: "mcq-pair",
    title: "Phân tích hàm process_data() & Bộ nhớ 64-bit Cây BST",
    items: [
      {
        label: "2a", pts: 0.5,
        prompt: "Đoạn mã sau (Đề CK1 2025–2026) thực hiện phép nhân i = i * 2 bao nhiêu lần theo N?",
        code: "int count = 0, i = 1;\nwhile (i < N) { count++; i = i * 2; }",
        options: ["Θ(1)", "Θ(log N)", "Θ(√N)", "Θ(N)"],
        answer: 1,
        explain: "Sau k bước nhân đôi i = 2ᵏ ≥ N ⇒ k = ⌈log₂ N⌉ = Θ(log N)."
      },
      {
        label: "2b", pts: 0.5,
        prompt: "Trong Java 64-bit, một BST có inner class Node chứa 5 tham chiếu (key, val, parent, left, right) và 1 int count. Không tính đối tượng của client, cây n nút tốn xấp xỉ bao nhiêu byte? (COS226)",
        options: ["~ 40n bytes", "~ 56n bytes", "~ 64n bytes", "~ 72n bytes"],
        answer: 3,
        explain: "16B (overhead) + 8B (inner class) + 5×8B (refs) + 4B (int) + 4B (padding) = 72 bytes/nút ⇒ ~ 72n bytes!"
      }
    ]
  },
  {
    id: "de-s2-4",
    slot: 2,
    pts: 1.0,
    level: "Nhớ & Hiểu",
    topic: "Đếm phép toán 3 vòng lặp & Bộ nhớ LinearProbingHashST 64-bit",
    type: "mcq-pair",
    title: "Vòng lặp 3 tầng n² & Bộ nhớ LinearProbingHashST (COS226 f25)",
    items: [
      {
        label: "2a", pts: 0.5,
        prompt: "Đoạn mã sau gọi hàm op() xấp xỉ bao nhiêu lần (theo ký hiệu ~)?",
        code: "for (int i = 0; i < n*n; i++)\n  for (int j = i + 1; j < n*n; j++)\n    for (int k = 1; k <= n*n; k = k * 2)\n      op();",
        options: ["~ ½ n² log₂ n", "~ ½ n⁴ log₂ n", "~ n⁴ log₂ n", "~ 2 n⁴ log₂ n"],
        answer: 2,
        explain: "2 vòng ngoài ~ ½ n⁴, vòng k chạy log₂(n²) = 2 log₂ n ⇒ tích = ~ n⁴ log₂ n!"
      },
      {
        label: "2b", pts: 0.5,
        prompt: "LinearProbingHashST lưu int[] keys (4B/ô) và String[] vals (8B/ô), tăng ×2 khi đầy ≥ ½ và giảm ÷2 khi đầy ≤ ⅛. Không tính chuỗi String, bộ nhớ XẤU NHẤT cho n phần tử là:",
        options: ["~ 12n bytes", "~ 24n bytes", "~ 48n bytes", "~ 96n bytes"],
        answer: 3,
        explain: "Xấu nhất mảng chỉ đầy 1/8 ⇒ M = 8n ⇒ (4B + 8B) × 8n = ~ 96n bytes!"
      }
    ]
  },
  {
    id: "de-s2-5",
    slot: 2,
    pts: 1.0,
    level: "Nhớ & Hiểu",
    topic: "Truy nhập mảng merge() & 3 Cách lưu Đồ thị",
    type: "mcq-pair",
    title: "Đếm truy nhập mảng merge() & So sánh 3 cách biểu diễn Đồ thị",
    items: [
      {
        label: "2a", pts: 0.5,
        prompt: "Hàm merge(a, aux, N) sao chép N phần tử sang aux rồi trộn 2 nửa về a. Số lần truy nhập mảng trong Best case và Worst case nằm trong khoảng nào? (CK1 24-25)",
        options: ["~ N đến ~ 2N", "~ 4N đến ~ 6N (Θ(N))", "~ ½ N log₂ N đến ~ N log₂ N", "~ ¼ N² đến ~ ½ N²"],
        answer: 1,
        explain: "Copy sang aux tốn 2N truy nhập; trộn tốn 2N (best) đến 4N (worst) ⇒ ~ 4N đến ~ 6N."
      },
      {
        label: "2b", pts: 0.5,
        prompt: "Khi lưu đồ thị thưa (E = O(V)) có V = 100.000 đỉnh bằng 3 cách (Danh sách cạnh, Ma trận kề, Danh sách kề), nhận định nào ĐÚNG?",
        options: [
          "Ma trận kề tốn ít RAM nhất O(V + E)",
          "Danh sách kề tốn O(V + E) RAM và duyệt BFS/DFS trong O(V + E), còn Ma trận kề tốn O(V²) RAM và duyệt O(V²)",
          "Danh sách cạnh kiểm tra tồn tại cạnh (u,v) trong O(1)",
          "Cả 3 cách đều cho BFS chạy O(V + E)"
        ],
        answer: 1,
        explain: "Danh sách kề tối ưu nhất cho đồ thị thưa: RAM O(V+E), duyệt kề O(deg(v)) ⇒ BFS/DFS đạt O(V+E)!"
      }
    ]
  },
  {
    id: "de-s2-6",
    slot: 2,
    pts: 1.0,
    level: "Nhớ & Hiểu",
    topic: "Bộ nhớ Resizable Array & Hàm Function2 (CK2 25-26)",
    type: "mcq-pair",
    title: "Bộ nhớ Resizable Array ×4/÷2 & Độ phức tạp Function2(n, m)",
    items: [
      {
        label: "2a", pts: 0.5,
        prompt: "Mảng co giãn chứa n số double (8B), tăng ×4 khi đầy và giảm ÷2 khi còn ⅓ dung lượng. Kích thước bộ nhớ xấu nhất là: (COS226 s25)",
        options: ["~ 8n bytes", "~ 16n bytes", "~ 24n bytes", "~ 32n bytes"],
        answer: 2,
        explain: "Xấu nhất mảng đầy 1/3 ⇒ M = 3n ⇒ 3n × 8B = ~ 24n bytes!"
      },
      {
        label: "2b", pts: 0.5,
        prompt: "Độ phức tạp Big-O của Function2(n, m) dưới đây (CK2 2025–2026) là:",
        code: "for (int i = 0; i < n; i++)\n  for (int j = 0; j < m; j++) {\n    for (int k = 0; k < n; k++) x += k;\n    for (int k = 0; k < m; k++) x += k;\n  }",
        options: ["O(n · m)", "O(n² + m²)", "O(n · m · (n + m))", "O(n² · m²)"],
        answer: 2,
        explain: "Hai vòng ngoài n·m lần, bên trong 2 vòng k nối tiếp tốn (n + m) ⇒ O(n · m · (n + m))."
      }
    ]
  },

  // ==========================================================================
  // SLOT 3 (6 CÂU · 1.0đ): CHÙM 5 PHÁT BIỂU ĐÚNG / SAI KIỂU COS226 (5 × 0.2đ)
  // ==========================================================================
  {
    id: "de-s3-1",
    slot: 3,
    pts: 1.0,
    level: "Nhớ & Hiểu",
    topic: "5 Phát biểu Đúng / Sai COS226 (Midterm f25)",
    type: "tf-group",
    title: "Xác định Đúng hay Sai cho 5 phát biểu sau (COS226 f25)",
    statements: [
      { text: "Mergesort thực hiện ~ 2n log₂ n phép so sánh khi sắp xếp MỌI mảng gồm 2n phần tử (cả trường hợp tốt nhất và xấu nhất).", answer: false, explain: "SAI — Trường hợp tốt nhất trên mảng dài 2n chỉ tốn ~ n log₂ n phép so sánh!" },
      { text: "Để tìm một khóa trong mảng đã sắp xếp độ dài 3n, mọi thuật toán dựa trên so sánh đều phải thực hiện Ω(log n) phép so sánh trong trường hợp tồi nhất.", answer: true, explain: "ĐÚNG — Chiều cao cây quyết định tối thiểu là ⌈log₂(3n + 1)⌉ = Ω(log n)." },
      { text: "Trong một Max-Heap có ít nhất 16 phần tử phân biệt, gọi x là khóa ở độ sâu 2 và y là khóa ở độ sâu 4; khi đó chắc chắn x ≥ y.", answer: false, explain: "SAI — Hai nút khác nhánh không có ràng buộc thứ tự với nhau!" },
      { text: "Cho hai cây BST, mỗi cây chứa n khóa (tổng 2n khóa phân biệt). Có thể tạo một cây BST chứa đủ 2n khóa đó bằng không quá 2n phép so sánh.", answer: true, explain: "ĐÚNG — Inorder hai cây (0 so sánh) → trộn (≤ 2n − 1 so sánh) → dựng cây từ mảng (0 so sánh)!" },
      { text: "Khi chèn một khóa mới vào cây BST Đỏ–Đen nghiêng trái (LLRB), có thể xảy ra chuỗi liên tiếp 2 bước xoay trái (rotateLeft) không có lật màu hay xoay phải xen giữa.", answer: false, explain: "SAI — Muốn lan liên kết đỏ lên tầng trên bắt buộc phải qua flipColors!" }
    ]
  },
  {
    id: "de-s3-2",
    slot: 3,
    pts: 1.0,
    level: "Nhớ & Hiểu",
    topic: "5 Phát biểu Đúng / Sai COS226 (s25) & Đồ thị",
    type: "tf-group",
    title: "Xác định Đúng hay Sai cho 5 phát biểu sau (COS226 s25 & Đồ thị)",
    statements: [
      { text: "Cho hai danh sách liên kết đơn, mỗi danh sách chứa n phần tử đã sắp xếp tăng dần; có thể gộp thành 1 DSLK đơn 2n phần tử đã sắp xếp với thời gian Θ(n) và bộ nhớ phụ Θ(1).", answer: true, explain: "ĐÚNG — Chỉ nối lại con trỏ next bằng 2 con trỏ duyệt song song!" },
      { text: "Cho cây BST Đỏ–Đen với n khóa phân biệt, có thể tạo một Max-Heap chứa đúng n khóa đó bằng O(n) phép so sánh.", answer: true, explain: "ĐÚNG — Duyệt Inorder ra mảng tăng dần (0 so sánh) rồi đảo ngược (hoặc Heapify bottom-up < 2n so sánh)!" },
      { text: "Khi chèn khóa vào cây LLRB, mỗi phép xoay phải (rotateRight) đều có một phép đổi màu (flipColors) thực hiện ngay sau đó.", answer: true, explain: "ĐÚNG — Xoay phải tạo nút có cả 2 con đỏ, lập tức kích hoạt flipColors!" },
      { text: "Heapsort là thuật toán sắp xếp ổn định (stable) và tại chỗ (in-place).", answer: false, explain: "SAI — Heapsort tại chỗ O(1) nhưng KHÔNG ổn định!" },
      { text: "Cộng thêm hằng số dương +10 vào mọi cạnh của đồ thị không làm thay đổi MST và cũng không làm thay đổi Đường đi ngắn nhất.", answer: false, explain: "SAI — MST không đổi, nhưng Đường đi ngắn nhất CÓ THỂ ĐỔI vì hai đường đi có thể khác số cạnh!" }
    ]
  },
  {
    id: "de-s3-3",
    slot: 3,
    pts: 1.0,
    level: "Nhớ & Hiểu",
    topic: "5 Phát biểu Đúng / Sai Stack, Sort, Heap & Hash",
    type: "tf-group",
    title: "Xác định Đúng hay Sai về Stack, Sắp xếp, Heap & Bảng băm",
    statements: [
      { text: "Hàm pop() của Stack cài bằng danh sách liên kết đơn có thời gian tồi nhất Θ(1).", answer: true, explain: "ĐÚNG — Chỉ đổi con trỏ first = first.next." },
      { text: "Mergesort chuẩn là thuật toán sắp xếp tại chỗ (in-place).", answer: false, explain: "SAI — Cần mảng phụ aux[] kích thước Θ(N)!" },
      { text: "Một mảng đã sắp xếp giảm dần nghiêm ngặt luôn là một Binary Max-Heap hợp lệ.", answer: true, explain: "ĐÚNG — Mọi k < 2k, 2k+1 đều thỏa a[k] > a[2k] và a[k] > a[2k+1]." },
      { text: "Xóa khóa trong bảng băm Linear Probing chỉ cần gán ô chứa khóa đó về null là đủ.", answer: false, explain: "SAI — Phải rehash lại toàn bộ cụm phía sau tránh gãy mạch dò!" },
      { text: "Với đồ thị lưu bằng Danh sách kề, BFS và DFS đều chạy trong O(V + E).", answer: true, explain: "ĐÚNG — Mỗi đỉnh thăm 1 lần và mỗi cạnh xét tối đa 1–2 lần." }
    ]
  },
  {
    id: "de-s3-4",
    slot: 3,
    pts: 1.0,
    level: "Nhớ & Hiểu",
    topic: "5 Phát biểu Đúng / Sai Cây cân bằng, Topo, MST & Dijkstra",
    type: "tf-group",
    title: "Xác định Đúng hay Sai về Cây cân bằng, Tô pô, MST & Dijkstra",
    statements: [
      { text: "Với cùng một tập khóa, mọi thứ tự chèn vào cây 2-3 hoặc cây Đỏ–Đen đều tạo ra đúng cùng một hình dạng cây.", answer: false, explain: "SAI — Hình dạng có thể khác nhau, chỉ kết quả duyệt Inorder mới giống hệt!" },
      { text: "Hàm tìm kiếm get() trên cây Đỏ–Đen nghiêng trái (LLRB) dùng mã nguồn giống hệt cây BST thường.", answer: true, explain: "ĐÚNG — LLRB là một BST hợp lệ, không cần kiểm tra màu khi tìm kiếm!" },
      { text: "Chạy BFS từ nguồn s rồi sắp đỉnh theo distTo[] tăng dần luôn ra thứ tự sắp xếp Tô pô hợp lệ trên DAG.", answer: false, explain: "SAI — Hai đỉnh cùng khoảng cách BFS vẫn có thể có cạnh có hướng nối nhau!" },
      { text: "Trong đồ thị trọng số phân biệt, cạnh lớn nhất toàn đồ thị không bao giờ thuộc MST.", answer: false, explain: "SAI — Nếu cạnh lớn nhất là cầu (bridge), nó bắt buộc thuộc MST!" },
      { text: "Thuật toán Dijkstra vẫn đúng nếu đồ thị có cạnh trọng số âm, miễn là không có chu trình âm.", answer: false, explain: "SAI — Chỉ cần 1 cạnh âm cũng có thể làm Dijkstra chốt sai đỉnh!" }
    ]
  },
  {
    id: "de-s3-5",
    slot: 3,
    pts: 1.0,
    level: "Nhớ & Hiểu",
    topic: "5 Phát biểu Đúng / Sai Dữ liệu đặc biệt, Hash & SCC",
    type: "tf-group",
    title: "Xác định Đúng hay Sai về Dữ liệu đặc biệt, Hash & Đồ thị",
    statements: [
      { text: "Trên mảng N phần tử có TẤT CẢ các khóa bằng nhau, Insertion Sort chạy tuyến tính Θ(N).", answer: true, explain: "ĐÚNG — Chỉ tốn N−1 so sánh và 0 đổi chỗ!" },
      { text: "Có thể sắp xếp mảng n phần tử chỉ gồm 4 giá trị khóa phân biệt trong tối đa 4n phép so sánh ở trường hợp xấu nhất.", answer: true, explain: "ĐÚNG — Mỗi phần tử chỉ cần ≤ 2 phép so sánh để phân vào 1 trong 4 nhóm (≤ 2n < 4n)!" },
      { text: "Hàm public int hashCode() { return 17; } là bất hợp lệ theo hợp đồng Java.", answer: false, explain: "SAI — Vẫn hợp lệ (hai vật bằng nhau cho cùng 17), chỉ là cực tệ vì tạo O(N)!" },
      { text: "Đồ thị vô hướng là hai phía (bipartite) khi và chỉ khi không chứa chu trình độ dài lẻ.", answer: true, explain: "ĐÚNG — Định lý cơ bản của đồ thị hai phía." },
      { text: "Một DAG có V đỉnh luôn có đúng V thành phần liên thông mạnh (SCC).", answer: true, explain: "ĐÚNG — Không có chu trình nên mỗi đỉnh là 1 SCC riêng biệt!" }
    ]
  },
  {
    id: "de-s3-6",
    slot: 3,
    pts: 1.0,
    level: "Nhớ & Hiểu",
    topic: "5 Phát biểu Đúng / Sai Tổng hợp cuối kỳ",
    type: "tf-group",
    title: "Xác định Đúng hay Sai — 5 Bẫy Tổng Hợp Cuối Kỳ",
    statements: [
      { text: "Nếu bỏ qua merge() khi a[mid] <= a[mid+1], Top-down Mergesort chạy Θ(N) trên mảng đã sắp xếp.", answer: true, explain: "ĐÚNG — Mỗi nút nội chỉ tốn 1 phép so sánh, tổng N−1 nút ⇒ Θ(N)!" },
      { text: "Thay Queue bằng Stack trong BFS vẫn tìm được đường đi ít cạnh nhất.", answer: false, explain: "SAI — Biến thành duyệt sâu kiểu DFS, mất tính chất đường ngắn nhất!" },
      { text: "Bảng băm (HashMap) hỗ trợ truy vấn khoảng [lo, hi] và tìm min() trong O(1).", answer: false, explain: "SAI — HashMap không lưu thứ tự khóa!" },
      { text: "Một DAG có thứ tự tô pô duy nhất khi và chỉ khi tồn tại cạnh nối giữa mọi cặp đỉnh liên tiếp trong thứ tự tô pô.", answer: true, explain: "ĐÚNG — Tức DAG tồn tại một đường đi Hamilton!" },
      { text: "Để tìm đường đi DÀI NHẤT trong DAG có trọng số dương, đảo dấu mọi cạnh rồi chạy Acyclic SP (Toposort + relax) trong O(V + E).", answer: true, explain: "ĐÚNG — Acyclic SP xử lý hoàn hảo cạnh âm trong thời gian tuyến tính!" }
    ]
  },

  // ==========================================================================
  // SLOT 4 (6 CÂU · 1.0đ): BẢNG GHÉP 5 DÒNG TRUNG GIAN 5 THUẬT TOÁN SORT (CÂU 8 GK 2026!)
  // ==========================================================================
  {
    id: "de-s4-1",
    slot: 4,
    pts: 1.0,
    level: "Hiểu & Áp dụng",
    topic: "Nhận diện 5 dòng trung gian 5 thuật toán Sort (Đề Giữa Kỳ 2026 · Câu 8)",
    type: "sort-match",
    title: "Ghép 5 dòng trạng thái trung gian với đúng 5 thuật toán Sắp xếp (Đề GK 2026)",
    prompt: "Cho mảng ban đầu [6, 2, 8, 4, 1, 7, 3, 5] và kết quả tăng dần [1, 2, 3, 4, 5, 6, 7, 8]. Chọn đúng tên thuật toán cho từng dòng trung gian (1)–(5) (Quicksort chọn chốt đầu, không shuffle):",
    initial: [6, 2, 8, 4, 1, 7, 3, 5],
    sorted: [1, 2, 3, 4, 5, 6, 7, 8],
    algOptions: ["Insertion Sort", "Selection Sort", "Mergesort (top-down)", "Quicksort (2-way)", "Heapsort"],
    rows: [
      { id: "(1)", arr: [1, 2, 4, 6, 8, 7, 3, 5], answer: 0, explain: "5 phần tử đầu {6,2,8,4,1} đã sắp tăng tương đối thành [1,2,4,6,8], 3 số sau y nguyên ⇒ Insertion Sort!" },
      { id: "(2)", arr: [1, 2, 8, 4, 6, 7, 3, 5], answer: 1, explain: "2 số đầu [1,2] là 2 số nhỏ nhất toàn mảng đã đứng cố định (đổi 6↔1) ⇒ Selection Sort!" },
      { id: "(3)", arr: [2, 6, 4, 8, 1, 7, 3, 5], answer: 2, explain: "Nửa trái đã trộn xong 2 cặp [2,6] và [4,8]; nửa phải [1,7,3,5] chưa chạm tới ⇒ Top-down Mergesort!" },
      { id: "(4)", arr: [3, 2, 5, 4, 1, 6, 7, 8], answer: 3, explain: "Chốt đầu 6 đứng ở vị trí 5: toàn bộ bên trái < 6, toàn bộ bên phải > 6 ⇒ Quicksort!" },
      { id: "(5)", arr: [8, 5, 7, 4, 1, 6, 3, 2], answer: 4, explain: "Thỏa bất biến Max-Heap (8≥5,7; 5≥4,1; 7≥6,3; 4≥2) sau pha Heapify ⇒ Heapsort!" }
    ]
  },
  {
    id: "de-s4-2",
    slot: 4,
    pts: 1.0,
    level: "Hiểu & Áp dụng",
    topic: "Nhận diện 5 dòng trung gian 5 thuật toán Sort (Bộ dữ liệu #2)",
    type: "sort-match",
    title: "Ghép 5 dòng trạng thái trung gian với đúng 5 thuật toán Sắp xếp",
    prompt: "Cho mảng ban đầu [5, 8, 2, 7, 1, 6, 4, 3]. Chọn đúng thuật toán tương ứng với từng dòng (1)–(5):",
    initial: [5, 8, 2, 7, 1, 6, 4, 3],
    sorted: [1, 2, 3, 4, 5, 6, 7, 8],
    algOptions: ["Insertion Sort", "Selection Sort", "Mergesort (top-down)", "Quicksort (2-way)", "Heapsort"],
    rows: [
      { id: "(1)", arr: [8, 7, 6, 5, 1, 2, 4, 3], answer: 4, explain: "Mảng thỏa Max-Heap (8≥7,6; 7≥5,1; 6≥2,4; 5≥3) ⇒ Heapsort!" },
      { id: "(2)", arr: [2, 5, 7, 8, 1, 6, 4, 3], answer: 2, explain: "Nửa trái [2,5,7,8] đã sắp hoàn chỉnh, nửa phải [1,6,4,3] y nguyên ⇒ Top-down Mergesort!" },
      { id: "(3)", arr: [1, 3, 2, 4, 5, 6, 7, 8], answer: 3, explain: "Chốt đầu 5 đứng vị trí 4: bên trái {1,3,2,4} < 5, bên phải {6,7,8} > 5 ⇒ Quicksort!" },
      { id: "(4)", arr: [1, 2, 8, 7, 5, 6, 4, 3], answer: 1, explain: "2 số đầu [1,2] là 2 số nhỏ nhất toàn mảng đã chốt (đổi 5↔1, 8↔2) ⇒ Selection Sort!" },
      { id: "(5)", arr: [1, 2, 5, 7, 8, 6, 4, 3], answer: 0, explain: "5 số đầu [1,2,5,7,8] tăng tương đối (gồm cả 1), 3 số sau [6,4,3] y nguyên ⇒ Insertion Sort!" }
    ]
  },
  {
    id: "de-s4-3",
    slot: 4,
    pts: 1.0,
    level: "Hiểu & Áp dụng",
    topic: "Nhận diện 5 dòng trung gian 5 thuật toán Sort (Bộ dữ liệu #3)",
    type: "sort-match",
    title: "Ghép 5 dòng trạng thái trung gian với đúng 5 thuật toán Sắp xếp",
    prompt: "Cho mảng ban đầu [4, 7, 1, 8, 5, 2, 6, 3]. Chọn đúng thuật toán tương ứng với từng dòng (1)–(5):",
    initial: [4, 7, 1, 8, 5, 2, 6, 3],
    sorted: [1, 2, 3, 4, 5, 6, 7, 8],
    algOptions: ["Insertion Sort", "Selection Sort", "Mergesort (top-down)", "Quicksort (2-way)", "Heapsort"],
    rows: [
      { id: "(1)", arr: [2, 3, 1, 4, 5, 8, 6, 7], answer: 3, explain: "Chốt đầu 4 đứng tại vị trí 3: trái {2,3,1} < 4, phải {5,8,6,7} > 4 ⇒ Quicksort!" },
      { id: "(2)", arr: [1, 2, 4, 8, 5, 7, 6, 3], answer: 1, explain: "2 số đầu [1,2] đã chốt nhỏ nhất toàn mảng ⇒ Selection Sort!" },
      { id: "(3)", arr: [1, 4, 5, 7, 8, 2, 6, 3], answer: 0, explain: "5 phần tử đầu [1,4,5,7,8] đã sắp tương đối, 3 phần tử sau [2,6,3] chưa đụng tới ⇒ Insertion Sort!" },
      { id: "(4)", arr: [8, 7, 6, 4, 5, 2, 1, 3], answer: 4, explain: "Thỏa tính chất Max-Heap sau pha Heapify ⇒ Heapsort!" },
      { id: "(5)", arr: [1, 4, 7, 8, 5, 2, 6, 3], answer: 2, explain: "Nửa trái 4 số [1,4,7,8] xong hoàn toàn, nửa phải [5,2,6,3] nguyên vẹn ⇒ Top-down Mergesort!" }
    ]
  },
  {
    id: "de-s4-4",
    slot: 4,
    pts: 1.0,
    level: "Hiểu & Áp dụng",
    topic: "Nhận diện 5 dòng trung gian 5 thuật toán Sort (Bộ dữ liệu #4)",
    type: "sort-match",
    title: "Ghép 5 dòng trạng thái trung gian với đúng 5 thuật toán Sắp xếp",
    prompt: "Cho mảng ban đầu [6, 3, 8, 5, 2, 7, 1, 4]. Chọn đúng thuật toán tương ứng với từng dòng (1)–(5):",
    initial: [6, 3, 8, 5, 2, 7, 1, 4],
    sorted: [1, 2, 3, 4, 5, 6, 7, 8],
    algOptions: ["Insertion Sort", "Selection Sort", "Mergesort (top-down)", "Quicksort (2-way)", "Heapsort"],
    rows: [
      { id: "(1)", arr: [3, 5, 6, 8, 2, 7, 1, 4], answer: 2, explain: "Đúng 4 phần tử nửa trái [3,5,6,8] sắp xong, 4 số nửa phải [2,7,1,4] nguyên vẹn ⇒ Top-down Mergesort!" },
      { id: "(2)", arr: [1, 3, 4, 5, 2, 6, 7, 8], answer: 3, explain: "Chốt 6 đứng tại vị trí 5: trái {1,3,4,5,2} < 6, phải {7,8} > 6 ⇒ Quicksort!" },
      { id: "(3)", arr: [2, 3, 5, 6, 8, 7, 1, 4], answer: 0, explain: "5 phần tử đầu [2,3,5,6,8] sắp tương đối (còn số 1 phía sau!), 3 số cuối y nguyên ⇒ Insertion Sort!" },
      { id: "(4)", arr: [8, 5, 7, 4, 2, 6, 1, 3], answer: 4, explain: "Thỏa tính chất Max-Heap ⇒ Heapsort!" },
      { id: "(5)", arr: [1, 2, 8, 5, 3, 7, 6, 4], answer: 1, explain: "2 phần tử đầu [1,2] là 2 số nhỏ nhất toàn mảng đã đứng cố định ⇒ Selection Sort!" }
    ]
  },
  {
    id: "de-s4-5",
    slot: 4,
    pts: 1.0,
    level: "Hiểu & Áp dụng",
    topic: "Nhận diện 5 dòng trung gian 5 thuật toán Sort (Bộ dữ liệu #5)",
    type: "sort-match",
    title: "Ghép 5 dòng trạng thái trung gian với đúng 5 thuật toán Sắp xếp",
    prompt: "Cho mảng ban đầu [5, 2, 8, 7, 3, 1, 6, 4]. Chọn đúng thuật toán tương ứng với từng dòng (1)–(5):",
    initial: [5, 2, 8, 7, 3, 1, 6, 4],
    sorted: [1, 2, 3, 4, 5, 6, 7, 8],
    algOptions: ["Insertion Sort", "Selection Sort", "Mergesort (top-down)", "Quicksort (2-way)", "Heapsort"],
    rows: [
      { id: "(1)", arr: [1, 2, 8, 7, 3, 5, 6, 4], answer: 1, explain: "2 số nhỏ nhất [1,2] đã đứng cố định ở đầu mảng ⇒ Selection Sort!" },
      { id: "(2)", arr: [8, 7, 6, 4, 3, 1, 5, 2], answer: 4, explain: "Thỏa tính chất Max-Heap ⇒ Heapsort!" },
      { id: "(3)", arr: [2, 5, 7, 8, 3, 1, 6, 4], answer: 2, explain: "Nửa trái 4 số [2,5,7,8] đã sắp xong, nửa phải [3,1,6,4] nguyên vẹn ⇒ Top-down Mergesort!" },
      { id: "(4)", arr: [2, 3, 5, 7, 8, 1, 6, 4], answer: 0, explain: "5 phần tử đầu [2,3,5,7,8] tăng tương đối, 3 số sau [1,6,4] nguyên vẹn ⇒ Insertion Sort!" },
      { id: "(5)", arr: [3, 2, 4, 1, 5, 7, 6, 8], answer: 3, explain: "Chốt 5 đứng ở vị trí 4: trái {3,2,4,1} < 5, phải {7,6,8} > 5 ⇒ Quicksort!" }
    ]
  },
  {
    id: "de-s4-6",
    slot: 4,
    pts: 1.0,
    level: "Hiểu & Áp dụng",
    topic: "Nhận diện 5 dòng trung gian 5 thuật toán Sort (Bộ dữ liệu #6)",
    type: "sort-match",
    title: "Ghép 5 dòng trạng thái trung gian với đúng 5 thuật toán Sắp xếp",
    prompt: "Cho mảng ban đầu [6, 8, 4, 7, 2, 5, 1, 3]. Chọn đúng thuật toán tương ứng với từng dòng (1)–(5):",
    initial: [6, 8, 4, 7, 2, 5, 1, 3],
    sorted: [1, 2, 3, 4, 5, 6, 7, 8],
    algOptions: ["Insertion Sort", "Selection Sort", "Mergesort (top-down)", "Quicksort (2-way)", "Heapsort"],
    rows: [
      { id: "(1)", arr: [5, 3, 4, 1, 2, 6, 7, 8], answer: 3, explain: "Chốt 6 đứng tại vị trí 5: trái {5,3,4,1,2} < 6, phải {7,8} > 6 ⇒ Quicksort!" },
      { id: "(2)", arr: [2, 4, 6, 7, 8, 5, 1, 3], answer: 0, explain: "5 số đầu [2,4,6,7,8] tăng tương đối, 3 số sau [5,1,3] y nguyên ⇒ Insertion Sort!" },
      { id: "(3)", arr: [4, 6, 7, 8, 2, 5, 1, 3], answer: 2, explain: "Nửa trái 4 số [4,6,7,8] xong hoàn chỉnh, nửa phải [2,5,1,3] y nguyên ⇒ Top-down Mergesort!" },
      { id: "(4)", arr: [8, 7, 5, 6, 2, 4, 1, 3], answer: 4, explain: "Thỏa tính chất Max-Heap ⇒ Heapsort!" },
      { id: "(5)", arr: [1, 2, 4, 7, 8, 5, 6, 3], answer: 1, explain: "2 số nhỏ nhất toàn mảng [1,2] đã chốt ở đầu ⇒ Selection Sort!" }
    ]
  },

  // ==========================================================================
  // SLOT 5 (6 CÂU · 1.0đ): ĐIỀN 5 Ô TRỐNG HOÀN THIỆN MÃ GIẢ (CÂU 5 GK 2026 & COS226)
  // ==========================================================================
  {
    id: "de-s5-1",
    slot: 5,
    pts: 1.0,
    level: "Hiểu & Áp dụng",
    topic: "Stack — Hoàn thiện verifyParentheses() (Đề Giữa Kỳ 2026 · Câu 5)",
    type: "fill-code",
    title: "Hoàn thiện thuật toán kiểm tra tính hợp lệ của biểu thức ngoặc (), [], {} (Đề GK 2026)",
    prompt: "Xâu chỉ hợp lệ khi chứa đúng các cặp '()', '[]', '{}' lồng khớp nhau (vd: '()(()[])' → true; '(', '{()]', ')()', '(2)' → false). Chọn đúng 5 ô trống [1]..[5]:",
    codeTemplate:
`boolean verifyParentheses(char[] a) {
    Stack<Character> stack = new Stack<>();
    for (int i = 0; i < a.length; i++) {
        if (a[i] == '(' || a[i] == '[' || a[i] == '{') {
            stack. [1] (a[i]);
        } else {
            if ( [2] ) return false;
            char top = stack. [3] ();
            if (a[i] == ')' && top != '(') return false;
            else if (a[i] == ']' && top != '[') return false;
            else if (a[i] == '}' && top != '{') return false;
            else if ( [4] ) return false; // gặp ký tự lạ vd '2'
        }
    }
    return [5] ;
}`,
    blanks: [
      { id: "1", options: ["push", "pop", "enqueue", "peek"], answer: 0, explain: "Gặp ngoặc mở thì đẩy vào Stack bằng push(a[i])." },
      { id: "2", options: ["!stack.isEmpty()", "stack.isEmpty()", "i == 0", "a.length == 0"], answer: 1, explain: "Nếu gặp ngoặc đóng (hoặc ký tự lạ) khi Stack đang rỗng (như ')()') thì lập tức trả về false!" },
      { id: "3", options: ["push", "pop", "size", "enqueue"], answer: 1, explain: "Lấy ngoặc mở gần nhất ở đỉnh Stack ra để đối chiếu bằng pop()." },
      { id: "4", options: ["a[i] == '('", "a[i] != ')' && a[i] != ']' && a[i] != '}'", "stack.isEmpty()", "top == a[i]"], answer: 1, explain: "Loại bỏ các ký tự không thuộc tập ngoặc như '(2)' ⇒ nếu không phải ')', ']', '}' thì return false!" },
      { id: "5", options: ["true", "false", "stack.isEmpty()", "!stack.isEmpty()"], answer: 2, explain: "Sau khi duyệt hết mảng, xâu chỉ hợp lệ khi KHÔNG còn ngoặc mở nào chưa được đóng (stack.isEmpty() == true)!" }
    ]
  },
  {
    id: "de-s5-2",
    slot: 5,
    pts: 1.0,
    level: "Hiểu & Áp dụng",
    topic: "Tìm kiếm nhị phân — indexOfFirstOne() (COS226 Midterm f25)",
    type: "fill-code",
    title: "Hoàn thiện thuật toán O(log n) tìm chỉ số số 1 đầu tiên trong mảng [0..0, 1..1]",
    prompt: "Duy trì bất biến a[lo] == 0 và a[hi] == 1. Chọn đúng 5 ô trống [1]..[5]:",
    codeTemplate:
`public static int indexOfFirstOne(int[] a) {
    int lo = 0, hi = a.length - 1;
    while ( [1] ) {
        int mid = lo + (hi - lo) / 2;
        if ( a[ [2] ] == [3] ) lo = [4] ;
        else                   hi = mid;
    }
    return [5] ;
}`,
    blanks: [
      { id: "1", options: ["hi >= lo", "hi > lo", "hi > lo + 1", "lo < a.length"], answer: 2, explain: "Dừng khi hi == lo + 1 (tránh lặp vô hạn khi lo = mid)." },
      { id: "2", options: ["lo", "hi", "mid", "mid + 1"], answer: 2, explain: "Kiểm tra phần tử giữa a[mid]." },
      { id: "3", options: ["0", "1", "-1", "mid"], answer: 0, explain: "a[mid] == 0 thì giữ bất biến a[lo] == 0 bằng cách dịch lo = mid." },
      { id: "4", options: ["mid", "mid + 1", "mid - 1", "hi"], answer: 0, explain: "Giữ lo = mid để a[lo] chắc chắn vẫn bằng 0." },
      { id: "5", options: ["lo", "hi", "lo - 1", "mid"], answer: 1, explain: "Khi dừng: a[lo] == 0 và a[hi] == 1 ⇒ vị trí số 1 đầu tiên là hi!" }
    ]
  },
  {
    id: "de-s5-3",
    slot: 5,
    pts: 1.0,
    level: "Hiểu & Áp dụng",
    topic: "Binary Max-Heap — Hoàn thiện sink(k)",
    type: "fill-code",
    title: "Hoàn thiện hàm sink(k) cho Max-Heap mảng 1-indexed pq[1..N]",
    prompt: "Chọn đúng mảnh mã cho 5 ô trống [1]..[5]:",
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
      { id: "1", options: ["k", "2 * k", "k / 2", "2 * k + 1"], answer: 1, explain: "Chừng nào nút k còn con trái 2*k ≤ N." },
      { id: "2", options: ["k + 1", "2 * k", "2 * k + 1", "k / 2"], answer: 1, explain: "Khởi tạo j = 2*k (con trái)." },
      { id: "3", options: ["k", "j", "j - 1", "N"], answer: 1, explain: "Chọn đứa con lớn hơn: nếu pq[j] < pq[j+1] thì j++." },
      { id: "4", options: ["j", "N", "1", "k / 2"], answer: 0, explain: "Nếu cha k ≥ con lớn hơn j (!less(k, j)) thì dừng." },
      { id: "5", options: ["j", "k + 1", "k / 2", "j + 1"], answer: 0, explain: "Cập nhật vị trí nút vừa chìm xuống: k = j." }
    ]
  },
  {
    id: "de-s5-4",
    slot: 5,
    pts: 1.0,
    level: "Hiểu & Áp dụng",
    topic: "Quicksort — Hoàn thiện partition(a, lo, hi)",
    type: "fill-code",
    title: "Hoàn thiện hàm phân hoạch Quicksort (Hoare/Sedgewick Partition)",
    prompt: "Chọn pivot = a[lo]. Điền 5 ô trống [1]..[5]:",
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
      { id: "1", options: ["hi", "hi + 1", "hi - 1", "lo + 1"], answer: 1, explain: "Do dùng --j nên khởi tạo j = hi + 1." },
      { id: "2", options: ["a[lo]", "a[hi]", "a[i]", "a[j]"], answer: 0, explain: "So sánh pivot a[lo] < a[--j]." },
      { id: "3", options: ["i < j", "i >= j", "i == hi", "j == lo"], answer: 1, explain: "Dừng khi i >= j." },
      { id: "4", options: ["lo", "i", "hi", "0"], answer: 0, explain: "Đổi chốt a[lo] vào vị trí j." },
      { id: "5", options: ["lo", "i", "j", "hi"], answer: 2, explain: "Trả về chỉ số phân hoạch j." }
    ]
  },
  {
    id: "de-s5-5",
    slot: 5,
    pts: 1.0,
    level: "Hiểu & Áp dụng",
    topic: "BST — Hoàn thiện hàm floor(Node x, Key key)",
    type: "fill-code",
    title: "Hoàn thiện hàm đệ quy floor(x, key) trên Cây Tìm Kiếm Nhị Phân",
    prompt: "floor(key) trả về nút có khóa lớn nhất ≤ key. Điền 5 ô trống [1]..[5]:",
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
      { id: "1", options: ["null", "x", "root", "key"], answer: 0, explain: "Cây rỗng trả về null." },
      { id: "2", options: ["null", "x", "x.left", "x.right"], answer: 1, explain: "Tìm thấy đúng key ⇒ trả về x." },
      { id: "3", options: ["x.left", "x.right", "x", "null"], answer: 0, explain: "key < x.key ⇒ bắt buộc tìm bên trái x.left." },
      { id: "4", options: ["x.left", "x.right", "root", "x"], answer: 1, explain: "key > x.key ⇒ thử tìm thêm bên phải x.right." },
      { id: "5", options: ["t", "x", "null", "x.right"], answer: 0, explain: "Có nút t ≤ key bên phải thì t gần key hơn x ⇒ trả về t." }
    ]
  },
  {
    id: "de-s5-6",
    slot: 5,
    pts: 1.0,
    level: "Hiểu & Áp dụng",
    topic: "Đồ thị — Hoàn thiện Thuật toán Kahn (Topological Sort)",
    type: "fill-code",
    title: "Hoàn thiện thuật toán Kahn sắp xếp Tô pô dùng Queue + indegree[]",
    prompt: "Điền 5 ô trống [1]..[5] cho thuật toán Kahn phát hiện chu trình và xếp tô pô:",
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
      { id: "1", options: ["0", "1", "V", "-1"], answer: 0, explain: "Đỉnh nguồn ban đầu có indegree == 0." },
      { id: "2", options: ["enqueue", "dequeue", "pop", "peek"], answer: 1, explain: "Rút phần tử đầu hàng đợi bằng dequeue()." },
      { id: "3", options: ["++", "--", "= 0", "= 1"], answer: 1, explain: "Giảm bậc vào của w đi 1 (--)." },
      { id: "4", options: ["0", "1", "-1", "V"], answer: 0, explain: "Khi indegree[w] giảm về 0 thì đẩy vào Queue." },
      { id: "5", options: ["==", "<", ">", ">="], answer: 1, explain: "Nếu order.size() < V thì đồ thị có chứa chu trình!" }
    ]
  },

  // ==========================================================================
  // SLOT 6 (6 CÂU · 1.0đ): CHẠY TAY MAX-HEAP SWIM / SORT / QUEUE (CÂU 9 GK 2026)
  // ==========================================================================
  {
    id: "de-s6-1",
    slot: 6,
    pts: 1.0,
    level: "Áp dụng",
    topic: "Max-Heap insert(79) — Vết so sánh swim() & Mảng sau chèn (Đề GK 2026 · Câu 9)",
    type: "trace",
    title: "Chạy tay thao tác insert(79) trên Max-Heap 11 phần tử (Đề Giữa Kỳ 2026)",
    stemHtml: `
      <p>Cho cây nhị phân <strong>Max-Heap</strong> gồm 11 phần tử lưu theo mảng 1-indexed <code>pq[1..11]</code>:</p>
      <pre class="x-py-box">Chỉ số k :  1   2   3   4   5   6   7   8   9  10  11
pq[k]    : 80  75  70  50  40  10  15  20  10  25  25</pre>
      <p>Thực hiện thao tác <code>insert(79)</code> (đặt 79 vào <code>pq[12]</code> rồi gọi <code>swim(12)</code>).</p>
    `,
    tasks: [
      {
        label: "6a", pts: 0.5,
        prompt: "Liệt kê theo ĐÚNG THỨ TỰ giá trị các khóa (của các nút cha) được so sánh với 79 trong quá trình swim(12):",
        placeholder: "Nhập các khóa được so sánh theo thứ tự, cách nhau bởi dấu phẩy",
        grader: { kind: "sequence", mode: "num", expected: [10, 70, 80], partialCredit: true },
        modelAnswer:
`Đặt 79 vào vị trí k = 12:
• So sánh với cha k/2 = 6 có khóa 10 → 10 < 79 ⇒ đổi chỗ (79 lên k = 6, 10 xuống k = 12).
• So sánh với cha k/2 = 3 có khóa 70 → 70 < 79 ⇒ đổi chỗ (79 lên k = 3, 70 xuống k = 6).
• So sánh với cha k/2 = 1 có khóa 80 → 80 ≥ 79 ⇒ DỪNG (vẫn phải so sánh với 80 mới biết dừng!).
⇒ Thứ tự các khóa được so sánh với 79 là: 10, 70, 80.`
      },
      {
        label: "6b", pts: 0.5,
        prompt: "Ghi toàn bộ 12 phần tử của mảng Max-Heap pq[1..12] sau khi insert(79) kết thúc:",
        placeholder: "Nhập đủ 12 số của pq[1..12], cách nhau bởi dấu phẩy",
        grader: { kind: "heap", heapType: "max", expected: [80, 75, 79, 50, 40, 70, 15, 20, 10, 25, 25, 10] },
        modelAnswer: "Mảng 12 phần tử sau khi chèn 79: [80, 75, 79, 50, 40, 70, 15, 20, 10, 25, 25, 10]."
      }
    ]
  },
  {
    id: "de-s6-2",
    slot: 6,
    pts: 1.0,
    level: "Áp dụng",
    topic: "Max-Heap insert(68) — Vết so sánh swim() & Mảng 10 phần tử",
    type: "trace",
    title: "Chạy tay thao tác insert(68) trên Max-Heap 9 phần tử",
    stemHtml: `
      <p>Cho <strong>Max-Heap</strong> 9 phần tử lưu theo mảng 1-indexed <code>pq[1..9]</code>:</p>
      <pre class="x-py-box">Chỉ số k :  1   2   3   4   5   6   7   8   9
pq[k]    : 90  82  74  60  55  40  35  20  30</pre>
      <p>Thực hiện thao tác <code>insert(68)</code> (đặt 68 vào <code>pq[10]</code> rồi gọi <code>swim(10)</code>).</p>
    `,
    tasks: [
      {
        label: "6a", pts: 0.5,
        prompt: "Liệt kê theo ĐÚNG THỨ TỰ giá trị các khóa được so sánh với 68 trong quá trình swim(10):",
        placeholder: "Nhập các khóa được so sánh theo thứ tự, cách nhau bởi dấu phẩy",
        grader: { kind: "sequence", mode: "num", expected: [55, 82], partialCredit: true },
        modelAnswer:
`Đặt 68 vào k = 10:
• Cha k/2 = 5 là 55 < 68 ⇒ đổi chỗ (68 lên k = 5, 55 xuống k = 10).
• Cha k/2 = 2 là 82 ≥ 68 ⇒ DỪNG!
⇒ Dãy các khóa được so sánh với 68: 55, 82.`
      },
      {
        label: "6b", pts: 0.5,
        prompt: "Ghi mảng Max-Heap 10 phần tử pq[1..10] sau khi insert(68):",
        placeholder: "Nhập đủ 10 số của pq[1..10], cách nhau bởi dấu phẩy",
        grader: { kind: "heap", heapType: "max", expected: [90, 82, 74, 60, 68, 40, 35, 20, 30, 55] },
        modelAnswer: "Mảng sau chèn: [90, 82, 74, 60, 68, 40, 35, 20, 30, 55]."
      }
    ]
  },
  {
    id: "de-s6-3",
    slot: 6,
    pts: 1.0,
    level: "Áp dụng",
    topic: "Max-Heap insert(8) & delMax() (Đề CK1 2025–2026)",
    type: "trace",
    title: "Chạy tay hai thao tác độc lập insert(8) và delMax() trên Max-Heap",
    stemHtml: `
      <p>Cho <strong>Max-Heap</strong> ban đầu <code>H₀ = [7, 6, 5, 2, 4, 3]</code> (lưu 1-indexed tại vị trí 1..6).</p>
      <p><em>Lưu ý:</em> Hai ý 6a và 6b đều thực hiện <strong>độc lập</strong> trên cùng Heap ban đầu <code>H₀</code>.</p>
    `,
    tasks: [
      {
        label: "6a", pts: 0.5,
        prompt: "Ghi mảng 7 phần tử của H₀ sau khi thực hiện insert(8):",
        placeholder: "Nhập 7 số của mảng Heap sau khi chèn, cách nhau bởi dấu phẩy",
        grader: { kind: "heap", heapType: "max", expected: [8, 6, 7, 2, 4, 3, 5] },
        modelAnswer: "Chèn 8 vào k = 7 → đổi với cha k = 3 (5) → đổi với cha k = 1 (7) ⇒ [8, 6, 7, 2, 4, 3, 5]."
      },
      {
        label: "6b", pts: 0.5,
        prompt: "Ghi mảng 5 phần tử của H₀ ban đầu sau khi thực hiện delMax():",
        placeholder: "Nhập 5 số của mảng Heap sau khi xóa gốc, cách nhau bởi dấu phẩy",
        grader: { kind: "heap", heapType: "max", expected: [6, 4, 5, 2, 3] },
        modelAnswer: "Đưa 3 lên gốc, bỏ 7 ⇒ [3, 6, 5, 2, 4]. sink(1): đổi 3 với con lớn hơn là 6 ⇒ [6, 3, 5, 2, 4]; sink(2): đổi 3 với con lớn hơn là 4 ⇒ [6, 4, 5, 2, 3]."
      }
    ]
  },
  {
    id: "de-s6-4",
    slot: 6,
    pts: 1.0,
    level: "Áp dụng",
    topic: "Quicksort Partition (CK2 25-26) & Insertion Sort từng bước",
    type: "trace",
    title: "Chạy tay phân hoạch Quicksort (Sedgewick) và Insertion Sort",
    stemHtml: `
      <p>Thực hiện chạy tay hai thuật toán sắp xếp tăng dần theo đúng chuẩn Sedgewick &amp; Wayne:</p>
    `,
    tasks: [
      {
        label: "6a", pts: 0.5,
        prompt: "Cho mảng A = [40, 20, 10, 80, 60, 50, 7, 30, 100]. Ghi mảng sau ĐÚNG 1 lần gọi partition(A, 0, 8) với chốt pivot = A[0] = 40:",
        placeholder: "Nhập đủ 9 số sau bước phân hoạch đầu tiên, cách nhau bởi dấu phẩy",
        grader: { kind: "sequence", mode: "num", expected: [7, 20, 10, 30, 40, 50, 60, 80, 100], partialCredit: true },
        modelAnswer:
`Pivot = 40:
• i dừng tại 80 (idx 3), j dừng tại 30 (idx 7) → đổi chỗ: [40, 20, 10, 30, 60, 50, 7, 80, 100]
• i dừng tại 60 (idx 4), j dừng tại 7 (idx 6) → đổi chỗ: [40, 20, 10, 30, 7, 50, 60, 80, 100]
• i dừng tại 50 (idx 5), j dừng tại 7 (idx 4) → i ≥ j dừng!
• Đổi A[0]=40 với A[4]=7 ⇒ [7, 20, 10, 30, 40, 50, 60, 80, 100].`
      },
      {
        label: "6b", pts: 0.5,
        prompt: "Cho mảng B = [7, 3, 5, 2, 4]. Ghi trạng thái mảng B sau khi kết thúc vòng lặp ngoài i = 3 của Insertion Sort:",
        placeholder: "Nhập đủ 5 số của mảng B sau bước i = 3, cách nhau bởi dấu phẩy",
        grader: { kind: "sequence", mode: "num", expected: [2, 3, 5, 7, 4], partialCredit: true },
        modelAnswer: "i = 1: [3, 7, 5, 2, 4] → i = 2: [3, 5, 7, 2, 4] → i = 3 (chèn 2): [2, 3, 5, 7, 4]."
      }
    ]
  },
  {
    id: "de-s6-5",
    slot: 6,
    pts: 1.0,
    level: "Áp dụng",
    topic: "Max-Heap insert(95) — Vết swim() leo thẳng lên gốc",
    type: "trace",
    title: "Chạy tay insert(95) trên Max-Heap 10 phần tử",
    stemHtml: `
      <p>Cho <strong>Max-Heap</strong> 10 phần tử <code>pq[1..10]</code>:</p>
      <pre class="x-py-box">Chỉ số k :  1   2   3   4   5   6   7   8   9  10
pq[k]    : 92  80  85  65  70  50  60  30  40  25</pre>
      <p>Thực hiện thao tác <code>insert(95)</code> (đặt 95 vào <code>pq[11]</code> rồi gọi <code>swim(11)</code>).</p>
    `,
    tasks: [
      {
        label: "6a", pts: 0.5,
        prompt: "Liệt kê theo ĐÚNG THỨ TỰ các khóa được so sánh với 95 trong quá trình swim(11):",
        placeholder: "Nhập các khóa được so sánh theo thứ tự, cách nhau bởi dấu phẩy",
        grader: { kind: "sequence", mode: "num", expected: [70, 80, 92], partialCredit: true },
        modelAnswer:
`k = 11: so với cha k = 5 (70) → đổi chỗ;
k = 5: so với cha k = 2 (80) → đổi chỗ;
k = 2: so với cha k = 1 (92) → đổi chỗ; k = 1 dừng vòng lặp while (k > 1).
⇒ Dãy khóa so sánh: 70, 80, 92.`
      },
      {
        label: "6b", pts: 0.5,
        prompt: "Ghi toàn bộ 11 phần tử của mảng Max-Heap pq[1..11] sau khi insert(95):",
        placeholder: "Nhập đủ 11 số của pq[1..11], cách nhau bởi dấu phẩy",
        grader: { kind: "heap", heapType: "max", expected: [95, 92, 85, 65, 80, 50, 60, 30, 40, 25, 70] },
        modelAnswer: "Mảng 11 phần tử sau khi 95 leo lên gốc: [95, 92, 85, 65, 80, 50, 60, 30, 40, 25, 70]."
      }
    ]
  },
  {
    id: "de-s6-6",
    slot: 6,
    pts: 1.0,
    level: "Áp dụng",
    topic: "Max-Heap delMax() (CK1 24-25) & Vết Hàng đợi Queue",
    type: "trace",
    title: "Chạy tay delMax() trên Max-Heap & Chuỗi thao tác Hàng đợi (Queue)",
    stemHtml: `
      <p>Hoàn thành 2 bài chạy tay cơ bản về Priority Queue (Heap) và Hàng đợi FIFO (Queue):</p>
    `,
    tasks: [
      {
        label: "6a", pts: 0.5,
        prompt: "Cho Max-Heap [9, 8, 7, 2, 4, 3]. Ghi mảng 5 phần tử sau 1 lần gọi delMax():",
        placeholder: "Nhập 5 số của mảng Heap sau khi xóa phần tử lớn nhất",
        grader: { kind: "heap", heapType: "max", expected: [8, 4, 7, 2, 3] },
        modelAnswer: "Đưa 3 lên gốc ⇒ [3, 8, 7, 2, 4]. sink(1): đổi 3 với 8 ⇒ [8, 3, 7, 2, 4]; sink(2): đổi 3 với 4 ⇒ [8, 4, 7, 2, 3]."
      },
      {
        label: "6b", pts: 0.5,
        prompt: "Cho Queue rỗng. Thực hiện lần lượt: enqueue(5), enqueue(9), dequeue(), enqueue(4), enqueue(7), dequeue(), enqueue(2). Ghi các phần tử còn lại từ ĐẦU (front) đến CUỐI (rear):",
        placeholder: "Nhập các phần tử còn lại trong Queue từ front tới rear",
        grader: { kind: "sequence", mode: "num", expected: [4, 7, 2], partialCredit: true },
        modelAnswer: "[5] → [5,9] → dequeue 5 còn [9] → [9,4] → [9,4,7] → dequeue 9 còn [4,7] → enqueue 2 ⇒ [4, 7, 2]."
      }
    ]
  },

  // ==========================================================================
  // SLOT 7 (6 CÂU · 1.0đ): CHẠY TAY BST, CÂY CÂN BẰNG AVL & BẢNG BĂM (CHAINING / PROBING)
  // ==========================================================================
  {
    id: "de-s7-1",
    slot: 7,
    pts: 1.0,
    level: "Áp dụng",
    topic: "BST Insert & Hibbard Delete (Đề CK1 2025–2026)",
    type: "trace",
    title: "Chạy tay chèn 10 khóa vào BST và xóa nút 2 con (Đề CK1 2025–2026)",
    stemHtml: `
      <p>Chèn lần lượt 10 khóa sau vào một <strong>Cây Tìm Kiếm Nhị Phân (BST)</strong> ban đầu rỗng:</p>
      <pre class="x-py-box">80, 20, 40, 30, 10, 100, 70, 90, 60, 50</pre>
    `,
    tasks: [
      {
        label: "7a", pts: 0.5,
        prompt: "Ghi kết quả duyệt TIỀN THỨ TỰ (Preorder: Gốc → Trái → Phải) của cây BST thu được (10 số):",
        placeholder: "Nhập 10 khóa theo thứ tự Preorder, cách nhau bởi dấu phẩy",
        grader: { kind: "bst", insertKeys: [80, 20, 40, 30, 10, 100, 70, 90, 60, 50], order: "preorder" },
        modelAnswer: "Cấu trúc BST: gốc 80 (trái: 20(10, 40(30, 70(60(50,-),-))), phải: 100(90,-)). Preorder: 80, 20, 10, 40, 30, 70, 60, 50, 100, 90."
      },
      {
        label: "7b", pts: 0.5,
        prompt: "Sau đó xóa khóa 20 khỏi cây trên (theo Hibbard: thay bằng nút nhỏ nhất cây con phải hoặc lớn nhất cây con trái). Ghi kết quả duyệt THEO MỨC (Level-order, 9 số):",
        placeholder: "Nhập 9 khóa theo thứ tự Level-order từ gốc xuống từng tầng",
        grader: { kind: "bst", insertKeys: [80, 20, 40, 30, 10, 100, 70, 90, 60, 50], deleteKeys: [20], order: "level", allowPredecessor: true },
        modelAnswer:
`• Dùng nút kế vị nhỏ nhất bên phải (30 thay 20): Level-order = [80, 30, 100, 10, 40, 90, 70, 60, 50].
• (Hệ thống cũng chấp nhận cách dùng nút tiền vị bên trái là 10: [80, 10, 100, 40, 90, 30, 70, 60, 50]).`
      }
    ]
  },
  {
    id: "de-s7-2",
    slot: 7,
    pts: 1.0,
    level: "Áp dụng",
    topic: "Cây cân bằng AVL (Quay trái/phải) & Bảng băm Separate Chaining",
    type: "trace",
    title: "Chạy tay chèn vào Cây cân bằng AVL và Bảng băm Separate Chaining",
    stemHtml: `
      <p>Thực hiện chạy tay hai cấu trúc Bảng tra cứu (Symbol Table) trọng tâm trong đề cương 2026:</p>
    `,
    tasks: [
      {
        label: "7a", pts: 0.5,
        prompt: "Chèn lần lượt các khóa [10, 20, 30, 40, 50, 25] vào Cây cân bằng AVL ban đầu rỗng (tự quay cân bằng ngay khi |BF| = 2). Ghi kết quả duyệt Preorder (Gốc → Trái → Phải) của cây AVL cuối cùng:",
        placeholder: "Nhập 6 khóa theo thứ tự Preorder sau khi cân bằng AVL",
        grader: { kind: "avl", insertKeys: [10, 20, 30, 40, 50, 25], order: "preorder" },
        modelAnswer:
`• Chèn 10, 20, 30: lệch RR tại 10 → quay trái → gốc 20(10, 30).
• Chèn 40, 50: lệch RR tại 30 → quay trái → 20(10, 40(30, 50)).
• Chèn 25 (vào trái của 30): lệch RL tại gốc 20 (con phải 40 nghiêng trái) → quay phải tại 40 rồi quay trái tại 20 ⇒ gốc 30(20(10, 25), 40(-, 50)).
⇒ Preorder: 30, 20, 10, 25, 40, 50.`
      },
      {
        label: "7b", pts: 0.5,
        prompt: "Bảng băm Separate Chaining kích thước M = 7, hàm băm h(k) = k mod 7. Chèn lần lượt các khóa [7, 3, 11, 4, 8, 16, 21, 5]. Liệt kê các khóa nằm trong ô (bucket) #0:",
        placeholder: "Nhập các khóa nằm trong bucket #0, cách nhau bởi dấu phẩy",
        grader: { kind: "hash-chaining", M: 7, keys: [7, 3, 11, 4, 8, 16, 21, 5], bucketIndex: 0 },
        modelAnswer: "h(7) = 0, h(21) = 0; các khóa còn lại có số dư khác 0 ⇒ Bucket #0 chứa [7, 21] (chấp nhận cả thứ tự đảo [21, 7] nếu chèn đầu danh sách)."
      }
    ]
  },
  {
    id: "de-s7-3",
    slot: 7,
    pts: 1.0,
    level: "Áp dụng",
    topic: "Bảng băm Linear Probing & Separate Chaining (Đề CK1 2024–2025)",
    type: "trace",
    title: "Chạy tay hai cơ chế xử lý xung đột trên cùng dãy 11 khóa (M = 11)",
    stemHtml: `
      <p>Cho bảng băm kích thước <strong>M = 11</strong> (chỉ số <code>0..10</code>), hàm băm <code>h(k) = k mod 11</code> và dãy 11 khóa chèn lần lượt:</p>
      <pre class="x-py-box">34, 45, 14, 11, 0, 28, 22, 78, 20, 5, 33</pre>
    `,
    tasks: [
      {
        label: "7a", pts: 0.5,
        prompt: "Với cơ chế Dò tuyến tính (Linear Probing), ghi giá trị tại đủ 11 ô theo thứ tự chỉ số 0 → 10 (hoặc dạng 0:k0, 1:k1, ...):",
        placeholder: "Nhập đủ 11 số ứng với các ô 0 đến 10, cách nhau bởi dấu phẩy",
        grader: { kind: "hash-linear", M: 11, keys: [34, 45, 14, 11, 0, 28, 22, 78, 20, 5, 33] },
        modelAnswer:
`h(34)=1→ô1; h(45)=1→ô2; h(14)=3→ô3; h(11)=0→ô0; h(0)=0→ô4; h(28)=6→ô6; h(22)=0→ô5; h(78)=1→ô7; h(20)=9→ô9; h(5)=5→ô8; h(33)=0→ô10.
⇒ Ô 0..10: [11, 34, 45, 14, 0, 22, 28, 78, 5, 20, 33].`
      },
      {
        label: "7b", pts: 0.5,
        prompt: "Nếu dùng cơ chế Dây nối riêng (Separate Chaining) với cùng M = 11 và 11 khóa trên, liệt kê các khóa nằm trong ô (bucket) #0:",
        placeholder: "Nhập các khóa nằm trong bucket #0, cách nhau bởi dấu phẩy",
        grader: { kind: "hash-chaining", M: 11, keys: [34, 45, 14, 11, 0, 28, 22, 78, 20, 5, 33], bucketIndex: 0 },
        modelAnswer: "Các khóa chia hết cho 11 trong dãy là: 11, 0, 22, 33 ⇒ Bucket #0 = [11, 0, 22, 33]."
      }
    ]
  },
  {
    id: "de-s7-4",
    slot: 7,
    pts: 1.0,
    level: "Áp dụng",
    topic: "Cây cân bằng AVL (Phép quay LR) & Xóa nút 2 con BST (CK2 25-26)",
    type: "trace",
    title: "Chạy tay phép quay kép LR trên AVL & Hibbard Delete trên BST",
    stemHtml: `
      <p>Hoàn thành 2 thao tác chạy tay quan trọng trên cây AVL và cây BST:</p>
    `,
    tasks: [
      {
        label: "7a", pts: 0.5,
        prompt: "Chèn lần lượt [50, 20, 70, 10, 30, 25] vào Cây cân bằng AVL rỗng. Ghi kết quả duyệt Preorder (6 số) của cây sau cân bằng:",
        placeholder: "Nhập 6 khóa theo thứ tự Preorder, cách nhau bởi dấu phẩy",
        grader: { kind: "avl", insertKeys: [50, 20, 70, 10, 30, 25], order: "preorder" },
        modelAnswer:
`Sau 5 khóa đầu: 50(20(10,30), 70) cân bằng. Chèn 25 vào trái của 30 → mất cân bằng LR tại gốc 50 (BF = +2, con trái 20 có BF = -1).
Quay trái tại 20 rồi quay phải tại 50 ⇒ gốc mới 30(20(10, 25), 50(-, 70)).
⇒ Preorder: 30, 20, 10, 25, 50, 70.`
      },
      {
        label: "7b", pts: 0.5,
        prompt: "Chèn lần lượt [34, 15, 65, 62, 69, 42, 40, 80, 50] vào BST rồi XÓA khóa 65 (theo Hibbard). Ghi kết quả duyệt Preorder (8 số):",
        placeholder: "Nhập 8 khóa theo thứ tự Preorder sau khi xóa 65",
        grader: { kind: "bst", insertKeys: [34, 15, 65, 62, 69, 42, 40, 80, 50], deleteKeys: [65], order: "preorder", allowPredecessor: true },
        modelAnswer:
`• Dùng nút kế vị bên phải (69 thay 65): Preorder = [34, 15, 69, 62, 42, 40, 50, 80].
• (Chấp nhận cả cách dùng tiền vị bên trái là 62: [34, 15, 62, 42, 40, 50, 69, 80]).`
      }
    ]
  },
  {
    id: "de-s7-5",
    slot: 7,
    pts: 1.0,
    level: "Áp dụng",
    topic: "Cây AVL 7 khóa (LL + LR) & Separate Chaining Bucket #4",
    type: "trace",
    title: "Chạy tay cây AVL 7 khóa và Bảng băm Separate Chaining (M = 7)",
    stemHtml: `
      <p>Thực hành chạy tay cân bằng cây AVL nhiều lần quay và phân bổ khóa vào bucket của bảng băm:</p>
    `,
    tasks: [
      {
        label: "7a", pts: 0.5,
        prompt: "Chèn lần lượt [40, 20, 10, 25, 30, 22, 50] vào Cây AVL rỗng. Ghi thứ tự duyệt Preorder (7 số) của cây AVL cuối cùng:",
        placeholder: "Nhập 7 khóa theo thứ tự Preorder, cách nhau bởi dấu phẩy",
        grader: { kind: "avl", insertKeys: [40, 20, 10, 25, 30, 22, 50], order: "preorder" },
        modelAnswer:
`• 40, 20, 10 → quay phải tại 40 ⇒ 20(10, 40).
• Chèn 25, 30 → quay LR tại 40 ⇒ 20(10, 30(25, 40)).
• Chèn 22 (trái của 25) → quay RL tại 20 ⇒ gốc 25(20(10, 22), 30(-, 40)).
• Chèn 50 (phải 40) → quay trái tại 30 ⇒ 25(20(10, 22), 40(30, 50)).
⇒ Preorder: 25, 20, 10, 22, 40, 30, 50.`
      },
      {
        label: "7b", pts: 0.5,
        prompt: "Bảng băm Separate Chaining M = 7, h(k) = k mod 7, chèn [7, 3, 11, 4, 8, 16, 21, 5]. Liệt kê các khóa nằm trong ô (bucket) #4:",
        placeholder: "Nhập các khóa nằm trong bucket #4, cách nhau bởi dấu phẩy",
        grader: { kind: "hash-chaining", M: 7, keys: [7, 3, 11, 4, 8, 16, 21, 5], bucketIndex: 4 },
        modelAnswer: "11 mod 7 = 4 và 4 mod 7 = 4 ⇒ Bucket #4 chứa [11, 4] (hoặc [4, 11])."
      }
    ]
  },
  {
    id: "de-s7-6",
    slot: 7,
    pts: 1.0,
    level: "Áp dụng",
    topic: "BST Preorder (CK2 25-26) & Linear Probing (M = 7)",
    type: "trace",
    title: "Chạy tay dựng BST 9 khóa và Bảng băm Linear Probing kích thước M = 7",
    stemHtml: `
      <p>Thực hiện dựng cây BST và bảng băm Linear Probing với bảng 7 ô:</p>
    `,
    tasks: [
      {
        label: "7a", pts: 0.5,
        prompt: "Chèn lần lượt [34, 15, 65, 62, 69, 42, 40, 80, 50] vào BST rỗng. Ghi thứ tự duyệt Preorder (9 số):",
        placeholder: "Nhập 9 khóa theo thứ tự Preorder, cách nhau bởi dấu phẩy",
        grader: { kind: "bst", insertKeys: [34, 15, 65, 62, 69, 42, 40, 80, 50], order: "preorder" },
        modelAnswer: "Preorder (Gốc → Trái → Phải): 34, 15, 65, 62, 42, 40, 50, 69, 80."
      },
      {
        label: "7b", pts: 0.5,
        prompt: "Bảng băm Linear Probing M = 7 (ô 0..6), h(k) = k mod 7, chèn lần lượt [7, 3, 11, 4, 8, 16]. Ghi trạng thái 7 ô từ 0 → 6 (dùng _ cho ô trống):",
        placeholder: "Nhập 7 mục ứng với ô 0..6 (dùng _ cho ô trống)",
        grader: { kind: "hash-linear", M: 7, keys: [7, 3, 11, 4, 8, 16] },
        modelAnswer: "h(7)=0→ô0; h(3)=3→ô3; h(11)=4→ô4; h(4)=4(đầy)→ô5; h(8)=1→ô1; h(16)=2→ô2; ô6 trống ⇒ [7, 8, 16, 3, 11, 4, _]."
      }
    ]
  },

  // ==========================================================================
  // SLOT 8 (6 CÂU · 1.0đ): CHẠY TAY ĐỒ THỊ (DIJKSTRA, MST, TOPO, BFS/DFS, BELLMAN–FORD)
  // ==========================================================================
  {
    id: "de-s8-1",
    slot: 8,
    pts: 1.0,
    level: "Áp dụng",
    topic: "Dijkstra Đường đi ngắn nhất (Đề CK2 2025–2026)",
    type: "trace",
    title: "Chạy tay Thuật toán Dijkstra từ đỉnh A (Đề CK2 2025–2026)",
    stemHtml: `
      <p>Cho đồ thị vô hướng có trọng số dương gồm 6 đỉnh <code>{A, B, C, D, E, F}</code> với 9 cạnh:</p>
      <pre class="x-py-box">A–B: 4   |  A–C: 2   |  B–C: 1
B–D: 5   |  C–D: 8   |  C–E: 10
D–E: 2   |  D–F: 6   |  E–F: 3</pre>
    `,
    tasks: [
      {
        label: "8a", pts: 0.5,
        prompt: "Ghi khoảng cách ngắn nhất distTo[] từ A tới cả 6 đỉnh (dạng A:x, B:x, C:x, D:x, E:x, F:x):",
        placeholder: "Nhập dạng A:..., B:..., C:..., D:..., E:..., F:...",
        grader: { kind: "dijkstra", vertices: ["A", "B", "C", "D", "E", "F"], expectedDist: { A: 0, B: 3, C: 2, D: 8, E: 10, F: 13 } },
        modelAnswer: "Chốt lần lượt: A(0) → C(2) → B(3 qua A-C-B) → D(8 qua B-D) → E(10 qua D-E) → F(13 qua E-F)."
      },
      {
        label: "8b", pts: 0.5,
        prompt: "Ghi đường đi ngắn nhất từ A đến F (liệt kê các đỉnh theo đúng thứ tự):",
        placeholder: "Nhập dãy đỉnh từ A tới F (vd: X -> Y -> Z)",
        grader: { kind: "sequence", mode: "word", expected: ["A", "C", "B", "D", "E", "F"] },
        modelAnswer: "A → C → B → D → E → F (tổng 2 + 1 + 5 + 2 + 3 = 13, ngắn hơn A→C→B→D→F = 14)."
      }
    ]
  },
  {
    id: "de-s8-2",
    slot: 8,
    pts: 1.0,
    level: "Áp dụng",
    topic: "Cây bao trùm nhỏ nhất (MST) & Sắp xếp Tô pô trên DAG",
    type: "trace",
    title: "Chạy tay Kruskal/Prim tìm MST và Sắp xếp Tô pô (Kiểm chứng toán học mọi đáp án đúng!)",
    stemHtml: `
      <p><strong>Đồ thị G₁ (vô hướng, 6 đỉnh A..F):</strong> <code>A-B:4, A-C:2, B-C:1, B-D:5, C-D:8, C-E:10, D-E:2, D-F:6, E-F:3</code>.</p>
      <p><strong>Đồ thị DAG G₂ (có hướng, 6 đỉnh 0..5):</strong> <code>0→1, 0→2, 1→3, 2→3, 2→4, 3→5, 4→5</code>.</p>
    `,
    tasks: [
      {
        label: "8a", pts: 0.5,
        prompt: "Liệt kê đúng 5 cạnh tạo thành Cây bao trùm nhỏ nhất (MST) của G₁ (dạng X-Y, cách nhau bởi dấu phẩy):",
        placeholder: "Nhập 5 cạnh dạng X-Y, cách nhau bởi dấu phẩy",
        grader: {
          kind: "mst",
          vertices: ["A", "B", "C", "D", "E", "F"],
          edges: [["A","B",4],["A","C",2],["B","C",1],["B","D",5],["C","D",8],["C","E",10],["D","E",2],["D","F",6],["E","F",3]],
          expectedWeight: 13
        },
        modelAnswer: "Kruskal chọn theo trọng số tăng dần: B-C (1), A-C (2), D-E (2), E-F (3), B-D (5). Tổng trọng số MST = 13."
      },
      {
        label: "8b", pts: 0.5,
        prompt: "Ghi MỘT thứ tự Sắp xếp Tô pô hợp lệ bất kỳ của DAG G₂ (đủ 6 đỉnh 0..5):",
        placeholder: "Nhập đủ 6 đỉnh từ 0 đến 5 theo thứ tự tô pô hợp lệ",
        grader: {
          kind: "topo",
          vertices: ["0", "1", "2", "3", "4", "5"],
          edges: [["0","1"],["0","2"],["1","3"],["2","3"],["2","4"],["3","5"],["4","5"]]
        },
        modelAnswer: "Mọi thứ tự thỏa 0 trước 1,2; 1,2 trước 3; 2 trước 4; 3,4 trước 5 đều ĐÚNG 100% (ví dụ: 0, 1, 2, 3, 4, 5 hoặc 0, 2, 4, 1, 3, 5)."
      }
    ]
  },
  {
    id: "de-s8-3",
    slot: 8,
    pts: 1.0,
    level: "Áp dụng",
    topic: "Duyệt đồ thị BFS & DFS (ưu tiên đỉnh kề tăng dần)",
    type: "trace",
    title: "Chạy tay thứ tự thăm đỉnh của BFS(0) và DFS(0)",
    stemHtml: `
      <p>Cho đồ thị vô hướng 6 đỉnh <code>0..5</code> với danh sách kề (đã sắp tăng dần):</p>
      <pre class="x-py-box">0: [1, 2]    |  1: [0, 3, 4]  |  2: [0, 4]
3: [1, 5]    |  4: [1, 2, 5]  |  5: [3, 4]</pre>
    `,
    tasks: [
      {
        label: "8a", pts: 0.5,
        prompt: "Ghi thứ tự 6 đỉnh được thăm khi chạy BFS bắt đầu từ đỉnh 0 (duyệt đỉnh kề từ nhỏ đến lớn):",
        placeholder: "Nhập 6 đỉnh theo thứ tự BFS, cách nhau bởi dấu phẩy",
        grader: { kind: "sequence", mode: "num", expected: [0, 1, 2, 3, 4, 5] },
        modelAnswer: "Queue: [0] → thăm 0, đẩy 1,2 → thăm 1, đẩy 3,4 → thăm 2 (4 đã đánh dấu) → thăm 3, đẩy 5 → thăm 4 → thăm 5 ⇒ [0, 1, 2, 3, 4, 5]."
      },
      {
        label: "8b", pts: 0.5,
        prompt: "Ghi thứ tự 6 đỉnh được thăm lần đầu khi chạy DFS đệ quy từ đỉnh 0 (duyệt đỉnh kề từ nhỏ đến lớn):",
        placeholder: "Nhập 6 đỉnh theo thứ tự DFS đệ quy, cách nhau bởi dấu phẩy",
        grader: { kind: "sequence", mode: "num", expected: [0, 1, 3, 5, 4, 2] },
        modelAnswer: "0 → 1 → 3 → 5 → 4 → 2 (đi sâu nhánh nhỏ nhất trước rồi quay lui)."
      }
    ]
  },
  {
    id: "de-s8-4",
    slot: 8,
    pts: 1.0,
    level: "Áp dụng",
    topic: "MST & Dijkstra trên Đồ thị 8 đỉnh A..H",
    type: "trace",
    title: "Tìm MST (7 cạnh) và Bảng khoảng cách Dijkstra từ A trên đồ thị 8 đỉnh",
    stemHtml: `
      <p>Cho đồ thị vô hướng 8 đỉnh <code>{A, B, C, D, E, F, G, H}</code> với 12 cạnh:</p>
      <pre class="x-py-box">A–B: 4  |  A–C: 3  |  B–C: 2  |  B–D: 5
C–D: 7  |  C–E: 6  |  D–E: 1  |  D–F: 4
E–G: 3  |  F–G: 2  |  F–H: 5  |  G–H: 4</pre>
    `,
    tasks: [
      {
        label: "8a", pts: 0.5,
        prompt: "Liệt kê đúng 7 cạnh của Cây bao trùm nhỏ nhất (MST) của đồ thị trên (dạng X-Y):",
        placeholder: "Nhập 7 cạnh MST dạng X-Y, cách nhau bởi dấu phẩy",
        grader: {
          kind: "mst",
          vertices: ["A", "B", "C", "D", "E", "F", "G", "H"],
          edges: [["A","B",4],["A","C",3],["B","C",2],["B","D",5],["C","D",7],["C","E",6],["D","E",1],["D","F",4],["E","G",3],["F","G",2],["F","H",5],["G","H",4]],
          expectedWeight: 20
        },
        modelAnswer: "Kruskal chọn 7 cạnh tăng dần: D-E (1), B-C (2), F-G (2), A-C (3), E-G (3), G-H (4), B-D (5) — bỏ A-B (4) và D-F (4) vì tạo chu trình. Tổng trọng số MST = 1 + 2 + 2 + 3 + 3 + 4 + 5 = 20."
      },
      {
        label: "8b", pts: 0.5,
        prompt: "Ghi bảng khoảng cách ngắn nhất distTo[] từ đỉnh A tới cả 8 đỉnh A..H:",
        placeholder: "Nhập dạng A:..., B:..., C:..., D:..., E:..., F:..., G:..., H:...",
        grader: { kind: "dijkstra", vertices: ["A", "B", "C", "D", "E", "F", "G", "H"], expectedDist: { A: 0, B: 4, C: 3, D: 9, E: 9, F: 13, G: 12, H: 16 } },
        modelAnswer: "A:0, C:3, B:4 (A-B=4 < A-C-B=5), D:9 (A-B-D=9), E:9 (A-C-E=9), G:12 (E-G=9+3), F:13 (D-F=9+4), H:16 (G-H=12+4)."
      }
    ]
  },
  {
    id: "de-s8-5",
    slot: 8,
    pts: 1.0,
    level: "Áp dụng",
    topic: "Sắp xếp Tô pô môn học & Acyclic SP trên DAG có cạnh âm",
    type: "trace",
    title: "Chạy tay Sắp xếp Tô pô & Đường đi ngắn nhất trên DAG có trọng số âm",
    stemHtml: `
      <p><strong>Phần 8a (DAG môn học A..F):</strong> <code>A→B, A→C, B→D, C→D, C→E, D→F, E→F</code>.</p>
      <p><strong>Phần 8b (DAG có trọng số âm, 5 đỉnh 0..4):</strong> <code>0→1:3, 0→2:6, 1→2:-1, 1→3:4, 2→3:-2, 2→4:2, 3→4:2</code>.</p>
    `,
    tasks: [
      {
        label: "8a", pts: 0.5,
        prompt: "Ghi MỘT thứ tự học hợp lệ (Topological Order) của 6 môn A..F:",
        placeholder: "Nhập đủ 6 chữ cái A..F theo thứ tự tô pô hợp lệ",
        grader: {
          kind: "topo",
          vertices: ["A", "B", "C", "D", "E", "F"],
          edges: [["A","B"],["A","C"],["B","D"],["C","D"],["C","E"],["D","F"],["E","F"]]
        },
        modelAnswer: "Mọi thứ tự thỏa A đứng đầu, F đứng cuối, B & C trước D, C trước E đều ĐÚNG (vd: A, B, C, D, E, F hoặc A, C, E, B, D, F)."
      },
      {
        label: "8b", pts: 0.5,
        prompt: "Chạy Acyclic SP (relax theo thứ tự tô pô 0, 1, 2, 3, 4) từ đỉnh 0 trên DAG có cạnh âm ở trên. Ghi distTo[] của 5 đỉnh 0..4:",
        placeholder: "Nhập dạng 0:..., 1:..., 2:..., 3:..., 4:...",
        grader: { kind: "dijkstra", vertices: ["0", "1", "2", "3", "4"], expectedDist: { "0": 0, "1": 3, "2": 2, "3": 0, "4": 2 } },
        modelAnswer: "Relax 0 → d[1]=3, d[2]=6; Relax 1 → d[2]=min(6,3-1)=2, d[3]=7; Relax 2 → d[3]=min(7,2-2)=0, d[4]=4; Relax 3 → d[4]=min(4,0+2)=2 ⇒ {0:0, 1:3, 2:2, 3:0, 4:2}."
      }
    ]
  },
  {
    id: "de-s8-6",
    slot: 8,
    pts: 1.0,
    level: "Áp dụng",
    topic: "Thuật toán Bellman–Ford (Cạnh âm có chu trình dương) & BFS Đảo (CK1 24-25)",
    type: "trace",
    title: "Chạy tay Bellman–Ford có trọng số âm & BFS đếm số chặng bay trực thăng",
    stemHtml: `
      <p><strong>Phần 8a — Đồ thị có hướng cạnh âm (5 đỉnh S, A, B, C, D, không có chu trình âm):</strong></p>
      <pre class="x-py-box">S→A: 6  |  S→B: 7  |  A→B: 8   |  A→C: 5  |  A→D: -4
B→C: -3 |  B→D: 9  |  C→A: -2  |  D→C: 7</pre>
      <p><strong>Phần 8b — Mạng lưới 6 đảo (vô hướng, không trọng số):</strong> <code>0-3, 0-5, 3-1, 3-4, 5-2, 5-4, 1-2</code>.</p>
    `,
    tasks: [
      {
        label: "8a", pts: 0.5,
        prompt: "Chạy Bellman–Ford từ nguồn S (V − 1 = 4 lượt relax toàn bộ cạnh). Ghi bảng khoảng cách ngắn nhất cuối cùng distTo[] cho 5 đỉnh S, A, B, C, D:",
        placeholder: "Nhập dạng S:..., A:..., B:..., C:..., D:...",
        grader: { kind: "dijkstra", vertices: ["S", "A", "B", "C", "D"], expectedDist: { S: 0, A: 2, B: 7, C: 4, D: -2 } },
        modelAnswer:
`• Đường đi tối ưu từ S: S→B(7)→C(7-3=4)→A(4-2=2)→D(2-4=-2)!
• Kiểm tra không còn cạnh nào relax được nữa: S:0, A:2, B:7, C:4, D:-2.`
      },
      {
        label: "8b", pts: 0.5,
        prompt: "Chạy BFS từ đảo 0 để tìm số chặng bay ít nhất tới từng đảo 0..5 (dạng 0:x, 1:x, ..., 5:x):",
        placeholder: "Nhập dạng 0:..., 1:..., 2:..., 3:..., 4:..., 5:...",
        grader: { kind: "dijkstra", vertices: ["0", "1", "2", "3", "4", "5"], expectedDist: { "0": 0, "1": 2, "2": 2, "3": 1, "4": 2, "5": 1 } },
        modelAnswer: "Tầng 0: {0}. Tầng 1: {3, 5}. Tầng 2: {1, 4, 2} ⇒ 0:0, 1:2, 2:2, 3:1, 4:2, 5:1."
      }
    ]
  },

  // ==========================================================================
  // SLOT 9 (6 CÂU · 0.8đ): BÀI ỨNG DỤNG 1 — CHỌN GIẢI PHÁP & GIẢI THÍCH LÝ DO (CÂU 10 GK 2026)
  // ==========================================================================
  {
    id: "de-s9-1",
    slot: 9,
    pts: 0.8,
    level: "Áp dụng (Bài ứng dụng 1)",
    topic: "Bài ứng dụng 1 — Sắp xếp 1 triệu bản ghi giao dịch (Đề GK 2026 · Câu 10)",
    type: "mcq-pair",
    title: "Bài ứng dụng 1: Chọn tính chất & thuật toán sắp xếp 1 triệu giao dịch (Đề GK 2026)",
    items: [
      {
        label: "9a", pts: 0.4,
        prompt: "Cho mảng 1 triệu bản ghi khách hàng (ID, Time, Total) ĐÃ ĐƯỢC SẮP XẾP tăng dần theo Time. Nay cần sắp xếp lại giảm dần theo Total, sao cho những khách hàng có CÙNG Total vẫn giữ nguyên thứ tự thời gian Time như ban đầu. Cần dùng thuật toán sắp xếp có tính chất gì?",
        options: [
          "In-place (Tại chỗ — chỉ dùng O(1) bộ nhớ phụ)",
          "Linear (Thời gian tuyến tính O(n))",
          "Stable (Ổn định — giữ nguyên thứ tự tương đối của các phần tử bằng khóa)",
          "Recursive (Đệ quy chia để trị)"
        ],
        answer: 2,
        explain: "Tính ổn định (Stable) đảm bảo hai bản ghi có cùng Total giữ nguyên thứ tự tương đối theo Time đã sắp trước đó!"
      },
      {
        label: "9b", pts: 0.4,
        prompt: "Trong các thuật toán sắp xếp tiêu chuẩn đã học, thuật toán nào là giải pháp NHANH NHẤT (đảm bảo thời gian xấu nhất tốt nhất) đáp ứng đúng yêu cầu bài toán trên và giải thích đúng lý do?",
        options: [
          "Insertion Sort — vì ổn định và chạy O(n) trên mọi mảng 1 triệu phần tử",
          "Mergesort — vì vừa ổn định (Stable) vừa đảm bảo độ phức tạp Θ(n log n) trong mọi trường hợp",
          "Quicksort — vì nhanh nhất trung bình O(n log n) và ổn định",
          "Heapsort — vì vừa O(n log n) xấu nhất vừa ổn định"
        ],
        answer: 1,
        explain: "Quicksort và Heapsort đều KHÔNG ổn định; Insertion Sort ổn định nhưng chạy O(n²) với 1 triệu bản ghi Total lộn xộn ⇒ Mergesort (Stable + Θ(n log n) mọi trường hợp) là tối ưu nhất!"
      }
    ]
  },
  {
    id: "de-s9-2",
    slot: 9,
    pts: 0.8,
    level: "Áp dụng (Bài ứng dụng 1)",
    topic: "Bài ứng dụng 1 — Quản lý mã sản phẩm duy nhất (Đề CK1 2025–2026 · Câu 5)",
    type: "mcq-pair",
    title: "Bài ứng dụng 1: Chọn CTDL tra cứu mã sản phẩm & So sánh đánh đổi hiệu năng",
    items: [
      {
        label: "9a", pts: 0.4,
        prompt: "Hệ thống thương mại điện tử cần quản lý hàng triệu mã sản phẩm duy nhất với 3 thao tác chính: Thêm mã mới, Kiểm tra mã tồn tại, Xóa mã (KHÔNG cần duyệt theo thứ tự). Giải pháp có thời gian trung bình nhanh nhất là:",
        options: [
          "Mảng động chưa sắp xếp (ArrayList) — tìm kiếm O(n)",
          "Danh sách liên kết đơn — thêm O(1), tìm kiếm O(n)",
          "Bảng băm (HashSet / HashMap với tỷ lệ tải tốt) — trung bình O(1) cho cả 3 thao tác",
          "Binary Heap — tìm kiếm bất kỳ O(log n)"
        ],
        answer: 2,
        explain: "Không cần thứ tự và cần tra cứu/thêm/xóa nhanh nhất trung bình ⇒ HashSet / Hash Table đạt O(1) trung bình!"
      },
      {
        label: "9b", pts: 0.4,
        prompt: "Nếu đề bài đổi yêu cầu: BẮT BUỘC đảm bảo thời gian XẤU NHẤT (worst-case) không bao giờ thoái hóa thành O(n) khi có tấn công xung đột băm (hash collision), đồng thời hỗ trợ liệt kê mã theo thứ tự tăng dần, ta phải chọn:",
        options: [
          "BST thông thường không cân bằng",
          "Cây tìm kiếm nhị phân cân bằng (AVL hoặc Red-Black Tree / TreeSet) — đảm bảo O(log n) worst-case và duyệt Inorder tăng dần",
          "Bảng băm Linear Probing với M cố định",
          "Stack + Queue"
        ],
        answer: 1,
        explain: "Bảng băm có worst-case O(n) và không giữ thứ tự; BST thường có worst-case O(n) ⇒ Cây cân bằng (AVL / Red-Black) đảm bảo O(log n) mọi trường hợp + hỗ trợ đầy đủ thao tác có thứ tự!"
      }
    ]
  },
  {
    id: "de-s9-3",
    slot: 9,
    pts: 0.8,
    level: "Áp dụng (Bài ứng dụng 1)",
    topic: "Bài ứng dụng 1 — Dữ liệu gần sắp xếp 1 tỷ phần tử (CK1 25-26 · Câu 6)",
    type: "mcq-pair",
    title: "Bài ứng dụng 1: Sắp xếp mảng 1 tỷ phần tử có tối đa 10 phần tử sai vị trí",
    items: [
      {
        label: "9a", pts: 0.4,
        prompt: "Cho mảng N = 10⁹ bản ghi log hầu như đã sắp xếp tăng dần, chỉ có TỐI ĐA 10 phần tử đứng lệch sang vị trí khác (số cặp nghịch thế ≤ 10N hoặc chỉ 10 phần tử cách đích ≤ k hằng số). Với trường hợp mảng gần sắp xếp (số nghịch thế O(N)), thuật toán nào đạt Θ(N) tối ưu nhất?",
        options: [
          "Selection Sort",
          "Insertion Sort",
          "Heapsort",
          "Quicksort chuẩn"
        ],
        answer: 1,
        explain: "Insertion Sort chạy tỉ lệ với (N + số cặp nghịch thế) ⇒ đạt tuyến tính Θ(N) trên mảng gần sắp xếp (số nghịch thế O(N))!"
      },
      {
        label: "9b", pts: 0.4,
        prompt: "Tại sao Selection Sort KHÔNG thể chạy nhanh như Insertion Sort trên mảng đã sắp xếp hoặc gần sắp xếp?",
        options: [
          "Vì Selection Sort dùng đệ quy quá sâu",
          "Vì Selection Sort luôn quét hết toàn bộ phần còn lại để tìm min (~ ½ N² phép so sánh) bất kể mảng đầu vào đã có thứ tự hay chưa",
          "Vì Selection Sort cần mảng phụ kích thước N",
          "Vì Selection Sort phải xây Max-Heap trước"
        ],
        answer: 1,
        explain: "Selection Sort là thuật toán 'mù dữ liệu' (data-insensitive): luôn tốn đúng N(N−1)/2 ≈ ½ N² phép so sánh kể cả khi mảng đã sắp xếp hoàn hảo!"
      }
    ]
  },
  {
    id: "de-s9-4",
    slot: 9,
    pts: 0.8,
    level: "Áp dụng (Bài ứng dụng 1)",
    topic: "Bài ứng dụng 1 — Tìm Top-100 từ luồng 1 tỷ giao dịch (RAM giới hạn)",
    type: "mcq-pair",
    title: "Bài ứng dụng 1: Tìm Top-K phần tử lớn nhất trên luồng dữ liệu khổng lồ",
    items: [
      {
        label: "9a", pts: 0.4,
        prompt: "Một máy chủ nhận luồng N = 10⁹ giao dịch (không thể lưu hết vào RAM). Cần tìm K = 100 giao dịch có giá trị LỚN NHẤT với bộ nhớ phụ O(K). Cấu trúc dữ liệu tối ưu nhất là:",
        options: [
          "Mảng kích thước N rồi chạy Quicksort",
          "Min-Heap (Hàng đợi ưu tiên cực tiểu) có kích thước cố định K = 100",
          "Max-Heap có kích thước cố định K = 100",
          "Hash Table kích thước 100"
        ],
        answer: 1,
        explain: "Duy trì Min-Heap kích thước K = 100: phần tử nhỏ nhất trong Top-100 nằm ngay tại gốc (peek O(1)) để dễ dàng so sánh và loại bỏ!"
      },
      {
        label: "9b", pts: 0.4,
        prompt: "Vì sao phải dùng Min-Heap thay vì Max-Heap kích thước 100, và tổng thời gian xử lý N phần tử là bao nhiêu?",
        options: [
          "Vì Min-Heap loại được phần tử NHỎ NHẤT trong nhóm 100 ứng viên ngay tại gốc trong O(log K) mỗi khi gặp phần tử mới lớn hơn ⇒ tổng thời gian O(N log K), RAM O(K)",
          "Vì Max-Heap không hỗ trợ thao tác insert()",
          "Vì Min-Heap chạy O(1) cho mọi thao tác chèn và xóa",
          "Vì Max-Heap chỉ lưu được số âm"
        ],
        answer: 0,
        explain: "Nếu dùng Max-Heap cỡ 100, ta không biết ứng viên yếu nhất ở đâu (nằm ở tầng lá, tìm mất O(K)). Min-Heap giữ ứng viên yếu nhất ở gốc ⇒ chỉ tốn O(N log K) thời gian và O(K) RAM!"
      }
    ]
  },
  {
    id: "de-s9-5",
    slot: 9,
    pts: 0.8,
    level: "Áp dụng (Bài ứng dụng 1)",
    topic: "Bài ứng dụng 1 — Truy vấn khoảng điểm [8.0 .. 9.5] & Xếp hạng Rank",
    type: "mcq-pair",
    title: "Bài ứng dụng 1: Chọn cấu trúc Bảng tra cứu cho truy vấn khoảng & thứ hạng",
    items: [
      {
        label: "9a", pts: 0.4,
        prompt: "Hệ thống quản lý đào tạo lưu N sinh viên theo điểm GPA (động: liên tục thêm/sửa) và thường xuyên hỏi: 'Liệt kê mọi sinh viên có điểm trong đoạn [8.0, 9.5] theo thứ tự tăng dần' và 'Cho biết hạng rank(8.75)'. Chọn cấu trúc dữ liệu nào?",
        options: [
          "Bảng băm Separate Chaining (HashMap)",
          "Bảng băm Linear Probing",
          "Cây BST cân bằng (AVL / Red-Black Tree có lưu trường size ở mỗi nút)",
          "Binary Max-Heap"
        ],
        answer: 2,
        explain: "Cây BST cân bằng có trường size hỗ trợ cả thêm/xóa/rank/select trong O(log N) và liệt kê đoạn [lo, hi] theo thứ tự tăng dần trong O(log N + k)!"
      },
      {
        label: "9b", pts: 0.4,
        prompt: "Tại sao Bảng băm (HashMap) KHÔNG phù hợp cho bài toán trên dù tra cứu theo khóa chính xác rất nhanh O(1)?",
        options: [
          "Vì hàm băm phân tán ngẫu nhiên các khóa sang các bucket khác nhau, phá vỡ hoàn toàn thứ tự khóa ⇒ truy vấn khoảng [lo, hi] hoặc rank() buộc phải quét toàn bộ O(N)",
          "Vì Bảng băm không lưu được số thực double",
          "Vì Bảng băm tốn O(N²) bộ nhớ",
          "Vì Bảng băm không cho phép cập nhật giá trị"
        ],
        answer: 0,
        explain: "Mục tiêu của hàm băm là dàn đều ngẫu nhiên (uniform hashing) nên các khóa gần nhau nằm rải rác ⇒ không hỗ trợ min/max/floor/rank/range hiệu quả!"
      }
    ]
  },
  {
    id: "de-s9-6",
    slot: 9,
    pts: 0.8,
    level: "Áp dụng (Bài ứng dụng 1)",
    topic: "Bài ứng dụng 1 — Đường găng (Đường đi dài nhất) trên DAG công việc",
    type: "mcq-pair",
    title: "Bài ứng dụng 1: Chọn thuật toán tìm đường đi dài nhất trong lịch trình dự án (DAG)",
    items: [
      {
        label: "9a", pts: 0.4,
        prompt: "Một dự án phần mềm gồm V công việc phụ thuộc nhau không có chu trình (DAG), mỗi công việc có thời lượng dương. Để tìm tổng thời gian hoàn thành sớm nhất (tức ĐƯỜNG ĐI DÀI NHẤT từ điểm bắt đầu đến kết thúc), giải pháp chuẩn và nhanh nhất là:",
        options: [
          "Chạy Kruskal tìm cây khung lớn nhất — O(E log E)",
          "Đổi dấu toàn bộ trọng số cạnh (w → −w) rồi chạy Acyclic SP (relax theo thứ tự Tô pô) — O(V + E)",
          "Đổi dấu trọng số rồi chạy Dijkstra — O(E log V)",
          "Chạy BFS từ đỉnh bắt đầu — O(V + E)"
        ],
        answer: 1,
        explain: "Đổi dấu trọng số biến bài toán đường đi dài nhất thành đường đi ngắn nhất trên DAG có cạnh âm ⇒ Acyclic SP chạy đúng trong thời gian tuyến tính O(V + E)!"
      },
      {
        label: "9b", pts: 0.4,
        prompt: "Vì sao KHÔNG được dùng Dijkstra sau khi đổi dấu trọng số thành số âm (w → −w)?",
        options: [
          "Vì Dijkstra chỉ chạy trên đồ thị vô hướng",
          "Vì Dijkstra tham lam chốt vĩnh viễn đỉnh có distTo nhỏ nhất ngay khi rút khỏi PQ; cạnh âm về sau có thể làm ngắn thêm đường đi tới đỉnh đã chốt, khiến kết quả SAI",
          "Vì Dijkstra tốn O(V³) thời gian",
          "Vì Priority Queue không lưu được số âm"
        ],
        answer: 1,
        explain: "Giả thiết đúng đắn của Dijkstra là trọng số không âm (mọi đường đi mở rộng thêm chỉ dài ra hoặc bằng). Có cạnh âm làm phá vỡ giả thiết này!"
      }
    ]
  },

  // ==========================================================================
  // SLOT 10 (6 CÂU · 1.2đ): BÀI ỨNG DỤNG 2 — THIẾT KẾ THUẬT TOÁN ỨNG DỤNG 4 BƯỚC (DSA_On_Thi.pdf)
  // Trọng số chuẩn: 0.3 + 0.2 + 0.3 + 0.4 = 1.2đ (Tổng 10 câu = 10.0đ tròn!)
  // ==========================================================================
  {
    id: "de-s10-1",
    slot: 10,
    pts: 1.2,
    level: "Phân tích & Thiết kế (Bài ứng dụng 2)",
    topic: "Bài ứng dụng 2 — Chia n nhà dân thành k cụm tối ưu (Mẫu chuẩn DSA_On_Thi.pdf)",
    type: "design",
    title: "Bài ứng dụng 2: Phân chia n nhà dân thành k cụm tối ưu khoảng cách (Kruskal dừng sớm)",
    stemHtml: `
      <p>Cho <code>n</code> nhà dân với tọa độ <code>(xᵢ, yᵢ)</code> trên mặt phẳng và số nguyên <code>k</code> (<code>1 ≤ k ≤ n</code>). Hãy thiết kế thuật toán chia <code>n</code> nhà dân thành đúng <code>k</code> cụm sao cho <strong>khoảng cách nhỏ nhất giữa hai nhà thuộc hai cụm khác nhau (spacing) là LỚN NHẤT có thể</strong>.</p>
      <p><em>Trình bày đầy đủ 4 bước theo chuẩn đề cương ôn thi cuối kỳ (Mô hình hóa → Độ phức tạp → Kiểm chứng ví dụ → Ý tưởng &amp; Mã giả).</em></p>
    `,
    step1: {
      pts: 0.3,
      prompt: "Bước 1 — Mô hình hóa đồ thị và chọn thuật toán tối ưu:",
      options: [
        "Đồ thị đầy đủ G gồm n đỉnh (nhà dân), cạnh nối mọi cặp có trọng số khoảng cách Euclid; chạy Kruskal gộp dần các cạnh nhỏ nhất bằng Union-Find và DỪNG ngay khi số thành phần liên thông count == k",
        "Đồ thị vô hướng không trọng số; chạy BFS từ nhà đầu tiên đến độ sâu k",
        "Chạy Dijkstra từ nhà 1 rồi cắt các đỉnh xa nhất thành k cụm",
        "Sắp xếp nhà theo hoành độ x rồi cắt thành k đoạn đều nhau"
      ],
      answer: 0,
      explain: "Đúng ví dụ kinh điển trong đề cương: Kruskal gộp các cạnh ngắn nhất trước và dừng khi count == k ⇒ khoảng cách giữa hai cụm khác nhau chính là cạnh ngắn nhất chưa gộp (cực đại)!"
    },
    step2: {
      pts: 0.2,
      prompt: "Bước 2 — Đánh giá độ phức tạp Thời gian & Bộ nhớ theo n (đồ thị đầy đủ có E = Θ(n²) cạnh):",
      options: [
        "Thời gian O(n log n), Bộ nhớ O(n)",
        "Thời gian O(n² log n) do sắp xếp E = Θ(n²) cạnh, Bộ nhớ O(n²) lưu danh sách cạnh",
        "Thời gian O(n³), Bộ nhớ O(n)",
        "Thời gian O(n + k), Bộ nhớ O(k)"
      ],
      answer: 1,
      explain: "Có E = n(n−1)/2 = Θ(n²) cạnh ⇒ sắp xếp danh sách cạnh mất O(E log E) = O(n² log n), bộ nhớ lưu cạnh O(n²)."
    },
    step3: {
      pts: 0.3,
      prompt: "Bước 3 — Kiểm chứng ví dụ: Có 4 nhà (0,0), (1,0), (5,0), (6,0) và k = 2 cụm. Khoảng cách ngăn cách lớn nhất giữa 2 cụm (spacing) bằng bao nhiêu?",
      placeholder: "Nhập 1 số nguyên là khoảng cách giữa 2 cụm",
      grader: { kind: "sequence", mode: "num", expected: [4] },
      explain: "Gộp (0,0)-(1,0) (d=1, count=3) → gộp (5,0)-(6,0) (d=1, count=2 == k, DỪNG!). Khoảng cách ngắn nhất giữa 2 cụm {(0,0),(1,0)} và {(5,0),(6,0)} là 5 − 1 = 4!"
    },
    step4: {
      pts: 0.4,
      prompt: "Bước 4 — Viết Ý tưởng ngắn (1–2 dòng) và Mã giả hoặc Code Java (C++, Python) đầy đủ (được phép gọi trực tiếp UF và sort):",
      placeholder: "Chấp nhận cả Code Java (Arrays.sort/Collections.sort/PriorityQueue + UF) hoặc Mã giả: tạo đồ thị, sắp xếp cạnh tăng dần, khởi tạo UF(n), hợp nhất đến khi còn k cụm...",
      pseudoSpec: {
        minLen: 40,
        mustGroups: [
          {
            label: "Sắp xếp cạnh tăng dần theo khoảng cách (hoặc dùng MinPQ / PriorityQueue)",
            any: ["sort", "sap xep", "tang dan", "priorityqueue", "minpq", "heapq", "priority_queue"],
            patterns: [/\b(?:arrays|collections)\.sort\b/i, /\bdelmin\s*\(|\bpoll\s*\(/i]
          },
          {
            label: "Dùng Union-Find (UF / DSU / mảng parent) quản lý n thành phần",
            any: ["uf", "union", "dsu", "disjoint", "connected", "weightedquickunion"],
            patterns: [/\bfind\s*\(|\bparent\s*\[/i]
          },
          {
            label: "Điều kiện dừng khi số thành phần == k (hoặc đã gộp n − k cạnh)",
            any: ["count", "components", "cum", "tplt", "n - k", "n-k"],
            patterns: [/(?:==|<=|>|!=)\s*k\b/i, /\b(?:so\s*cum|so\s*thanh\s*phan)\b/i]
          },
          {
            label: "Hợp nhất 2 đỉnh chưa liên thông và cập nhật bộ đếm cụm/cạnh",
            any: ["union(", "hop nhat", "merge(", "count--", "count -=", "components--", "parent["],
            patterns: [/\b(?:union|unite|merge)\s*\(/i, /\b(?:count|comp\w*|cnt)\s*(?:--|-=\s*1|\+\+|\+=\s*1)/i]
          }
        ]
      },
      modelPseudo:
`// Ý tưởng: Dựng đồ thị đầy đủ G (đỉnh = nhà dân, trọng số cạnh = khoảng cách Euclid).
// Chạy Kruskal gộp cạnh ngắn nhất dần cho tới khi còn đúng k thành phần liên thông.

UF uf = new UF(n);
int count = n;
List<Edge> edges = sort(G.edges()); // tăng dần theo trọng số Euclid
for (Edge e : edges) {
    if (count == k) break;
    int u = e.either(), v = e.other(u);
    if (!uf.connected(u, v)) {
        uf.union(u, v);
        count--;
    }
}
// Đáp số: k thành phần liên thông còn lại bên trong uf.`
    }
  },
  {
    id: "de-s10-2",
    slot: 10,
    pts: 1.2,
    level: "Phân tích & Thiết kế (Bài ứng dụng 2)",
    topic: "Bài ứng dụng 2 — Thời gian truyền tin nhanh nhất tới toàn mạng (Network Delay)",
    type: "design",
    title: "Bài ứng dụng 2: Tìm thời gian ngắn nhất để tín hiệu từ máy chủ S phủ khắp toàn mạng",
    stemHtml: `
      <p>Cho mạng máy tính gồm <code>V</code> máy chủ (đánh số <code>0..V−1</code>) và <code>E</code> đường truyền <strong>một chiều</strong> <code>(u → v, w ≥ 0)</code> với <code>w</code> là độ trễ (ms). Máy chủ <code>S</code> phát một bản tin tại <code>t = 0</code>. Tính thời gian nhỏ nhất để <strong>tất cả V máy chủ đều nhận được tin</strong> (hoặc báo <code>-1</code> nếu có máy không nhận được).</p>
    `,
    step1: {
      pts: 0.3,
      prompt: "Bước 1 — Mô hình hóa & Ý tưởng giải tối ưu:",
      options: [
        "Đồ thị có hướng trọng số không âm (Danh sách kề); chạy Dijkstra từ S để tìm distTo[v] mọi đỉnh; đáp số là max(distTo[0..V−1]) (hoặc −1 nếu có đỉnh = ∞)",
        "Tìm Cây bao trùm nhỏ nhất (Kruskal) rồi cộng tổng trọng số các cạnh MST",
        "Chạy BFS từ S bỏ qua trọng số w",
        "Chạy DFS cộng dồn mọi cạnh trên đường đi"
      ],
      answer: 0,
      explain: "Tin truyền song song nên thời điểm cả mạng nhận xong là max của đường đi ngắn nhất từ S tới mọi đỉnh ⇒ Dijkstra + max(distTo[])!"
    },
    step2: {
      pts: 0.2,
      prompt: "Bước 2 — Độ phức tạp Thời gian & Bộ nhớ (dùng Danh sách kề + Binary Min-Heap):",
      options: [
        "Thời gian O(V + E), Bộ nhớ O(V)",
        "Thời gian O((V + E) log V) (hay O(E log V) với đồ thị liên thông), Bộ nhớ O(V + E)",
        "Thời gian O(V · E), Bộ nhớ O(V²)",
        "Thời gian O(V³), Bộ nhớ O(V²)"
      ],
      answer: 1,
      explain: "Dijkstra dùng Binary Heap + Danh sách kề chạy trong O((V + E) log V) và bộ nhớ O(V + E)."
    },
    step3: {
      pts: 0.3,
      prompt: "Bước 3 — Kiểm chứng ví dụ: 4 máy {0,1,2,3}, nguồn S = 0, cạnh có hướng 0→1:2, 0→2:5, 1→2:1, 1→3:6, 2→3:2. Thời gian để cả 4 máy nhận đủ tin là bao nhiêu ms?",
      placeholder: "Nhập 1 số nguyên là thời gian (ms)",
      grader: { kind: "sequence", mode: "num", expected: [5] },
      explain: "dist[0]=0, dist[1]=2, dist[2]=min(5, 2+1)=3, dist[3]=min(2+6, 3+2)=5 ⇒ max = 5 ms!"
    },
    step4: {
      pts: 0.4,
      prompt: "Bước 4 — Viết Ý tưởng ngắn và Mã giả hoặc Code Java (được phép gọi trực tiếp Dijkstra(G, S) hoặc tự cài với PriorityQueue):",
      placeholder: "Chấp nhận cả Code Java (PriorityQueue<int[]> / Dijkstra) hoặc Mã giả: tìm distTo[] từ S, kiểm tra đỉnh không tới được (INF / MAX_VALUE -> -1) và trả về max(distTo[])...",
      pseudoSpec: {
        minLen: 40,
        mustGroups: [
          {
            label: "Sử dụng Dijkstra từ nguồn S (gọi trực tiếp hoặc tự cài PriorityQueue / relax)",
            any: ["dijkstra", "relax", "priorityqueue", "priority_queue", "minpq", "indexminpq", "min-heap", "minheap", "heapq"],
            patterns: [/\bpq\b/i, /\b(?:dist|d|distto)\s*\[\s*\w+\s*\]\s*\+\s*[^<]+<\s*(?:dist|d|distto)\s*\[/i]
          },
          {
            label: "Kiểm tra đỉnh không tới được (INF / Integer.MAX_VALUE → trả về -1)",
            any: ["inf", "max_value", "1e9", "vo cung", "-1", "khong den", "khong toi", "unreach", "positive_infinity"]
          },
          {
            label: "Lấy thời gian lớn nhất max(distTo[]) làm đáp số",
            any: ["max(", "math.max", "lon nhat", "max_val"],
            patterns: [/\bmax\b/i, />\s*(?:ans|res|result|best|maxtime)\b/i]
          }
        ]
      },
      modelPseudo:
`// Ý tưởng: Lưu mạng bằng Danh sách kề có hướng, chạy Dijkstra từ S lấy mảng distTo[].
// Thời điểm cả mạng nhận tin là max(distTo[v]); nếu tồn tại distTo[v] == INF thì trả -1.

int[] dist = Dijkstra(G, S);
int ans = 0;
for (int v = 0; v < V; v++) {
    if (dist[v] == INF) return -1;
    ans = max(ans, dist[v]);
}
return ans;`
    }
  },
  {
    id: "de-s10-3",
    slot: 10,
    pts: 1.2,
    level: "Phân tích & Thiết kế (Bài ứng dụng 2)",
    topic: "Bài ứng dụng 2 — Quân Mã đi ít bước nhất trên bàn cờ N × N",
    type: "design",
    title: "Bài ứng dụng 2: Đường đi ngắn nhất của quân Mã (Knight) trên bàn cờ N × N có ô cấm",
    stemHtml: `
      <p>Cho bàn cờ kích thước <code>N × N</code> (có một số ô bị khóa không đi vào được). Quân Mã xuất phát tại ô <code>(sr, sc)</code> và cần tới đích <code>(tr, tc)</code> theo luật nhảy chữ L (8 hướng <code>(±2, ±1), (±1, ±2)</code>). Thiết kế thuật toán tìm <strong>số bước nhảy ít nhất</strong> (hoặc <code>-1</code> nếu không đi được).</p>
    `,
    step1: {
      pts: 0.3,
      prompt: "Bước 1 — Mô hình hóa đồ thị và chọn thuật toán tối ưu nhất:",
      options: [
        "Mỗi ô hợp lệ (r, c) là 1 đỉnh; cạnh nối 2 ô nhảy tới nhau trong 1 nước (không trọng số, sinh kề trực tiếp 8 hướng không cần ma trận kề); chạy BFS từ (sr, sc)",
        "Lưu ma trận kề cỡ N² × N² rồi chạy Bellman–Ford",
        "Chạy DFS đệ quy, gặp đích đầu tiên thì dừng và trả kết quả",
        "Dùng Kruskal tìm cây khung nhỏ nhất trên lưới ô vuông"
      ],
      answer: 0,
      explain: "Mọi bước nhảy có chi phí bằng 1 (đồ thị không trọng số) ⇒ BFS đảm bảo lần chạm đích đầu tiên là ngắn nhất trong O(N²), sinh 8 láng giềng trực tiếp không cần lưu danh sách cạnh!"
    },
    step2: {
      pts: 0.2,
      prompt: "Bước 2 — Độ phức tạp Thời gian & Bộ nhớ theo kích thước bàn cờ N:",
      options: [
        "Thời gian O(N), Bộ nhớ O(N)",
        "Thời gian O(N²), Bộ nhớ O(N²) (vì V = N² đỉnh và mỗi đỉnh có ≤ 8 cạnh ⇒ E ≤ 8N²)",
        "Thời gian O(N² log N), Bộ nhớ O(N⁴)",
        "Thời gian O(8^N), Bộ nhớ O(N²)"
      ],
      answer: 1,
      explain: "BFS chạy trong O(V + E) = O(N² + 8N²) = O(N²) thời gian và O(N²) bộ nhớ (mảng dist/visited N×N + Queue)!"
    },
    step3: {
      pts: 0.3,
      prompt: "Bước 3 — Kiểm chứng ví dụ: Trên bàn cờ 5 × 5 trống (tọa độ 0..4), quân Mã đi từ (0, 0) đến (4, 4) mất ít nhất bao nhiêu bước?",
      placeholder: "Nhập 1 số nguyên là số bước ít nhất",
      grader: { kind: "sequence", mode: "num", expected: [4] },
      explain: "Đường 4 bước: (0,0) → (2,1) → (4,2) → (2,3) → (4,4) (hoặc (0,0)→(1,2)→(3,3)→(2,1)...; mỗi nước |Δr|+|Δc|=3, tổng |4-0|+|4-0|=8 nên ≥ 3 nước và do chẵn/lẻ màu ô: (0,0) và (4,4) cùng màu ⇒ bắt buộc số bước chẵn ⇒ 4 bước!)."
    },
    step4: {
      pts: 0.4,
      prompt: "Bước 4 — Viết Ý tưởng ngắn và Mã giả hoặc Code Java cho BFS tìm số bước ngắn nhất:",
      placeholder: "Chấp nhận cả Code Java (Queue/ArrayDeque/LinkedList + mảng dist/visited + 8 hướng) hoặc Mã giả BFS...",
      pseudoSpec: {
        minLen: 40,
        mustGroups: [
          {
            label: "Dùng Hàng đợi Queue (ArrayDeque / LinkedList / BFS) xuất phát từ (sr, sc)",
            any: ["queue", "arraydeque", "linkedlist", "deque", "bfs", "hang doi", "enqueue", "offer(", "poll("]
          },
          {
            label: "Đánh dấu mảng visited / dist để không thăm lặp lại ô",
            any: ["visited", "marked", "dist", "seen", "da tham"]
          },
          {
            label: "Duyệt 8 hướng di chuyển chữ L hợp lệ (trong biên bàn cờ & không bị khóa)",
            any: ["dr", "dc", "dx", "dy", "dirs", "moves", "huong", "ke", "hop le", "blocked"],
            patterns: [/-2\s*,\s*-?1|\b8\b|inboard|inbounds|>=\s*0/i]
          },
          {
            label: "Trả về số bước khi gặp đích (tr, tc) hoặc trả về -1 khi không đi được",
            any: ["return", "tr", "tc", "target", "dich", "-1"]
          }
        ]
      },
      modelPseudo:
`// Ý tưởng: Coi mỗi ô hợp lệ là 1 đỉnh kề 8 hướng chữ L; chạy BFS từ (sr, sc).

Queue<Cell> q = new Queue<>();
int[][] dist = new int[N][N]; // khởi tạo -1
dist[sr][sc] = 0; q.enqueue((sr, sc));
int[] dr = {-2,-2,-1,-1, 1, 1, 2, 2};
int[] dc = {-1, 1,-2, 2,-2, 2,-1, 1};
while (!q.isEmpty()) {
    (r, c) = q.dequeue();
    if (r == tr && c == tc) return dist[r][c];
    for (int d = 0; d < 8; d++) {
        int nr = r + dr[d], nc = c + dc[d];
        if (inBoard(nr, nc) && !blocked[nr][nc] && dist[nr][nc] == -1) {
            dist[nr][nc] = dist[r][c] + 1;
            q.enqueue((nr, nc));
        }
    }
}
return -1;`
    }
  },
  {
    id: "de-s10-4",
    slot: 10,
    pts: 1.2,
    level: "Phân tích & Thiết kế (Bài ứng dụng 2)",
    topic: "Bài ứng dụng 2 — Trực thăng tiếp tế đa căn cứ (Multi-Source Dijkstra)",
    type: "design",
    title: "Bài ứng dụng 2: Tìm khoảng cách bay ngắn nhất từ TẬP CĂN CỨ tới mọi đảo",
    stemHtml: `
      <p>Quần đảo gồm <code>V</code> hòn đảo nối với nhau bởi <code>E</code> tuyến bay hai chiều có độ dài dương <code>w(u, v)</code>. Trong đó có một tập <code>K</code> hòn đảo đặt sân bay căn cứ <code>S = {s₁, s₂, ..., s_K}</code>. Với <strong>mỗi đảo v</strong>, hãy tính khoảng cách ngắn nhất từ v tới <strong>sân bay căn cứ gần nhất</strong> trong thời gian tương đương chỉ 1 lần chạy Dijkstra!</p>
    `,
    step1: {
      pts: 0.3,
      prompt: "Bước 1 — Kỹ thuật mô hình hóa thông minh (Multi-Source Dijkstra):",
      options: [
        "Khởi tạo đồng thời distTo[s] = 0 và đẩy TẤT CẢ K sân bay s ∈ S vào cùng 1 Min-Heap (tương đương nối thêm siêu nguồn ảo S₀ với cạnh trọng số 0 tới mọi s ∈ S), rồi chạy ĐÚNG 1 lần Dijkstra",
        "Chạy Dijkstra riêng K lần từ từng sân bay rồi lấy min — mất O(K · E log V)",
        "Tìm MST bằng Kruskal rồi đo khoảng cách trên cây MST",
        "Chạy BFS từ sân bay đầu tiên s₁"
      ],
      answer: 0,
      explain: "Kỹ thuật Multi-Source (hoặc Siêu nguồn ảo nối 0 tới mọi s ∈ S) rút gọn K lần chạy xuống ĐÚNG 1 lần Dijkstra O((V + E) log V)!"
    },
    step2: {
      pts: 0.2,
      prompt: "Bước 2 — Độ phức tạp Thời gian & Bộ nhớ của giải pháp Multi-Source Dijkstra:",
      options: [
        "Thời gian O(K · E log V), Bộ nhớ O(V²)",
        "Thời gian O((V + E) log V) — hoàn toàn KHÔNG phụ thuộc hệ số nhân K; Bộ nhớ O(V + E)",
        "Thời gian O(V + E), Bộ nhớ O(K)",
        "Thời gian O(V³), Bộ nhớ O(V)"
      ],
      answer: 1,
      explain: "Chỉ đẩy K đỉnh nguồn vào PQ với dist=0 và chạy đúng 1 lần Dijkstra ⇒ O((V + E) log V), RAM O(V + E)!"
    },
    step3: {
      pts: 0.3,
      prompt: "Bước 3 — Kiểm chứng ví dụ: 5 đảo 0..4, tập căn cứ S = {0, 4}, cạnh vô hướng: 0-1:3, 1-2:4, 2-3:2, 3-4:3, 1-3:10. Ghi distTo[] ngắn nhất tới căn cứ gần nhất cho 5 đảo 0..4:",
      placeholder: "Nhập dạng 0:..., 1:..., 2:..., 3:..., 4:...",
      grader: { kind: "dijkstra", vertices: ["0", "1", "2", "3", "4"], expectedDist: { "0": 0, "1": 3, "2": 5, "3": 3, "4": 0 } },
      explain: "0 & 4 là căn cứ (=0); 1 gần 0 nhất (0-1 = 3); 3 gần 4 nhất (4-3 = 3); 2 đi từ 4→3→2 = 5 ngắn hơn 0→1→2 = 7 ⇒ {0:0, 1:3, 2:5, 3:3, 4:0}."
    },
    step4: {
      pts: 0.4,
      prompt: "Bước 4 — Viết Ý tưởng ngắn và Mã giả hoặc Code Java cho Multi-Source Dijkstra:",
      placeholder: "Chấp nhận cả Code Java (PriorityQueue + khởi tạo dist[s]=0 cho mọi s ∈ S hoặc siêu nguồn ảo) hoặc Mã giả...",
      pseudoSpec: {
        minLen: 40,
        mustGroups: [
          {
            label: "Khởi tạo dist[s] = 0 và đưa đồng thời MỌI căn cứ s ∈ S vào hàng đợi (hoặc nối siêu nguồn 0)",
            any: ["sieu nguon", "super", "virtual", "moi s", "moi can cu", "moi san bay", "tat ca"],
            patterns: [
              /\b(?:dist|distto|d)\s*\[\s*\w+\s*\]\s*=\s*0\b/i,
              /for\s*\([^)]*(?::|in)\s*(?:s|sources?|bases?|starts?)\b/i
            ]
          },
          {
            label: "Dùng Min-Heap / PriorityQueue chạy đúng 1 lần Dijkstra",
            any: ["priorityqueue", "priority_queue", "minpq", "indexminpq", "heap", "dijkstra", "heapq"],
            patterns: [/\bpq\b/i]
          },
          {
            label: "Thao tác relax cập nhật dist[v] = dist[u] + w khi tìm được đường ngắn hơn",
            any: ["relax", "nho hon", "decreasekey", "cap nhat"],
            patterns: [
              /\+\s*(?:w|weight|e\.\w+|edge\.\w+|cost|len|\w+\[1\])\s*<\s*(?:dist|distto|d)\s*\[/i,
              /\b(?:dist|distto|d)\s*\[[^\]]+\]\s*\+\s*[^<)]+<\s*(?:dist|distto|d)\s*\[/i,
              /\b(?:nd|newdist|cand)\s*<\s*(?:dist|distto|d)\s*\[/i
            ]
          }
        ]
      },
      modelPseudo:
`// Ý tưởng: Khởi tạo distTo[s] = 0 cho mọi căn cứ s ∈ S vào chung 1 Min-Heap (tương đương siêu nguồn ảo)
// rồi chạy đúng 1 lần Dijkstra để lấy khoảng cách tới căn cứ gần nhất cho mọi đảo.

fill(distTo, INF);
MinPQ pq = new MinPQ();
for (int s : S) {
    distTo[s] = 0;
    pq.insert(s, 0);
}
while (!pq.isEmpty()) {
    int u = pq.delMin();
    for (Edge e : adj[u]) {
        int v = e.other(u);
        if (distTo[u] + e.weight < distTo[v]) {
            distTo[v] = distTo[u] + e.weight;
            pq.decreaseKeyOrInsert(v, distTo[v]);
        }
    }
}
return distTo;`
    }
  },
  {
    id: "de-s10-5",
    slot: 10,
    pts: 1.2,
    level: "Phân tích & Thiết kế (Bài ứng dụng 2)",
    topic: "Bài ứng dụng 2 — Thiết kế UniStack đảm bảo O(log n) worst-case (COS226)",
    type: "design",
    title: "Bài ứng dụng 2: Thiết kế Cấu trúc dữ liệu UniStack không lặp khóa trong O(log n) worst-case",
    stemHtml: `
      <p>Thiết kế cấu trúc dữ liệu <strong>UniStack</strong> hỗ trợ 2 thao tác: <code>push(x)</code> — chỉ đẩy <code>x</code> vào đỉnh ngăn xếp nếu <code>x</code> <strong>CHƯA TỪNG xuất hiện</strong> trong suốt lịch sử trước đó (kể cả đã từng bị <code>pop()</code> ra); và <code>pop()</code> — lấy và xóa phần tử đỉnh ngăn xếp. Yêu cầu: <strong>thời gian xấu nhất (worst-case)</strong> của mỗi thao tác không vượt quá <code>O(log n)</code> và bộ nhớ <code>O(n)</code>.</p>
    `,
    step1: {
      pts: 0.3,
      prompt: "Bước 1 — Kết hợp hai cấu trúc dữ liệu nào để đạt ĐÚNG O(log n) worst-case?",
      options: [
        "1 Stack (danh sách liên kết) + 1 Cây tìm kiếm nhị phân cân bằng (AVL / Red-Black TreeSet) lưu lịch sử mọi khóa đã từng push",
        "1 Stack + 1 HashSet (bảng băm) — vì bảng băm đảm bảo O(1) worst-case",
        "1 Stack + 1 BST thông thường không cân bằng",
        "1 Mảng động duy nhất, mỗi lần push quét tuyến tính kiểm tra trùng"
      ],
      answer: 0,
      explain: "HashSet có worst-case O(n) (xung đột băm); BST thường có worst-case O(n) ⇒ Phải kết hợp Stack (LinkedList: push/pop O(1) worst-case) + Balanced BST (AVL/Red-Black: contains/insert O(log n) worst-case)!"
    },
    step2: {
      pts: 0.2,
      prompt: "Bước 2 — Độ phức tạp Thời gian xấu nhất & Bộ nhớ của giải pháp trên:",
      options: [
        "push: O(log n) worst-case; pop: O(1) worst-case; Bộ nhớ: O(n)",
        "push: O(n) worst-case; pop: O(1); Bộ nhớ: O(n²)",
        "push: O(1) worst-case; pop: O(log n) worst-case; Bộ nhớ: O(1)",
        "push: O(n log n); pop: O(n); Bộ nhớ: O(n)"
      ],
      answer: 0,
      explain: "push kiểm tra & chèn vào Balanced BST mất O(log n) worst-case + đẩy Stack O(1); pop chỉ rút từ Stack O(1) (KHÔNG xóa khỏi tập lịch sử seen)! Bộ nhớ O(n)."
    },
    step3: {
      pts: 0.3,
      prompt: "Bước 3 — Kiểm chứng ví dụ: Chạy lần lượt push(3), push(5), pop(), push(5), push(7), push(3), push(9). Ghi các phần tử hiện có trong UniStack từ ĐÁY lên ĐỈNH:",
      placeholder: "Nhập các phần tử từ đáy lên đỉnh, cách nhau bởi dấu phẩy",
      grader: { kind: "sequence", mode: "num", expected: [3, 7, 9] },
      explain: "push(3)→[3]; push(5)→[3,5] (seen={3,5}); pop()→[3] (seen vẫn giữ 5!); push(5) BỊ BỎ QUA vì 5 ∈ seen; push(7)→[3,7]; push(3) bỏ qua; push(9)→[3, 7, 9]!"
    },
    step4: {
      pts: 0.4,
      prompt: "Bước 4 — Viết Ý tưởng ngắn và Mã giả hoặc Code Java lớp UniStack (push và pop đạt O(log n) worst-case):",
      placeholder: "Chấp nhận cả Code Java (Deque/LinkedList/Stack + TreeSet/TreeMap/AVL) hoặc Mã giả: push(x) kiểm tra chưa có trong seen rồi mới thêm; pop() không xóa khỏi seen...",
      pseudoSpec: {
        minLen: 40,
        mustGroups: [
          {
            label: "Dùng Stack / Deque (LinkedList / ArrayDeque) quản lý thứ tự LIFO",
            any: ["stack", "deque", "arraydeque", "linkedlist", "ngan xep", "linked", "lifo"]
          },
          {
            label: "Dùng Cây cân bằng (TreeSet / TreeMap / AVL / Red-Black) lưu tập lịch sử seen",
            any: ["treeset", "treemap", "avl", "red-black", "redblack", "rbt", "2-3", "can bang", "balanced", "std::set"]
          },
          {
            label: "Trong push(x): chỉ đẩy vào Stack khi x chưa từng xuất hiện trong seen",
            any: ["contains", "chua co", "chua tung", "khong co", ".add(", ".insert(", ".put("],
            patterns: [/if\s*\(\s*!|if\s*\(\s*\w+\.add\s*\(/i]
          },
          {
            label: "Trong pop(): chỉ lấy ra từ Stack và KHÔNG xóa khỏi tập lịch sử",
            any: ["pop(", "removefirst(", "polllast(", "remove(", "pop"],
            patterns: [/\bpop\s*\(/i]
          }
        ],
        forbid: [
          {
            patterns: [/\b(?:hashset|hashmap|unordered_set|unordered_map)\b/i],
            msg: "HashSet/HashMap chỉ đạt O(1) trung bình nhưng XẤU NHẤT là O(n), không đảm bảo O(log n) worst-case — hãy dùng TreeSet / AVL / Red-Black!"
          },
          {
            patterns: [/\bseen\.(?:remove|delete|erase)\s*\(/i],
            msg: "Không được gọi seen.remove()/delete() trong pop(), vì đề yêu cầu nhớ cả phần tử ĐÃ TỪNG bị pop()!"
          }
        ]
      },
      modelPseudo:
`// Ý tưởng: Kết hợp LinkedStack (LIFO O(1) worst-case) và Cây cân bằng TreeSet seen (O(log n) worst-case).
// Khi pop() tuyệt đối KHÔNG xóa khỏi seen để nhớ lịch sử đã từng xuất hiện.

class UniStack {
    LinkedStack stack = new LinkedStack();
    BalancedBST seen  = new BalancedBST(); // AVL hoặc Red-Black Tree

    void push(Key x) {
        if (!seen.contains(x)) {
            seen.insert(x);   // O(log n) worst-case
            stack.push(x);    // O(1) worst-case
        }
    }
    Key pop() {
        return stack.pop();   // O(1) worst-case, giữ nguyên seen!
    }
}`
    }
  },
  {
    id: "de-s10-6",
    slot: 10,
    pts: 1.2,
    level: "Phân tích & Thiết kế (Bài ứng dụng 2)",
    topic: "Bài ứng dụng 2 — Tìm điểm chuẩn Top-k trên 1 triệu thí sinh trong Θ(N)",
    type: "design",
    title: "Bài ứng dụng 2: Tìm điểm chuẩn lấy đúng k thí sinh cao nhất trong thời gian tuyến tính Θ(N)",
    stemHtml: `
      <p>Kỳ thi tuyển sinh có <code>N = 1.000.000</code> thí sinh. Điểm số của mỗi thí sinh nằm trong đoạn <code>[0.00, 10.00]</code> và luôn là bội của <code>0.05</code> (tức chỉ có đúng <strong>201 mức điểm rời rạc</strong>: <code>0.00, 0.05, ..., 10.00</code>). Cho chỉ tiêu <code>k</code> (<code>1 ≤ k ≤ N</code>). Thiết kế thuật toán nhanh nhất (<strong>tuyến tính Θ(N), không dùng O(N log N)</strong>) tìm mức điểm của thí sinh đứng hạng <code>k</code> từ cao xuống thấp.</p>
    `,
    step1: {
      pts: 0.3,
      prompt: "Bước 1 — Mô hình hóa & Ý tưởng thuật toán tuyến tính Θ(N):",
      options: [
        "Dùng mảng đếm tần suất count[0..200] (Counting Sort / Bucket đếm) ánh xạ điểm d sang chỉ số idx = round(d * 20), sau đó cộng dồn từ 200 giảm về 0 đến khi tổng ≥ k",
        "Chạy Mergesort trên mảng 1 triệu thí sinh rồi lấy phần tử thứ k — mất Θ(N log N)",
        "Xây Max-Heap 1 triệu phần tử rồi gọi k lần delMax() — mất O(N + k log N)",
        "Dùng Insertion Sort từ cao xuống thấp — mất O(N²)"
      ],
      answer: 0,
      explain: "Do miền giá trị khóa rất nhỏ cố định M = 201 mức điểm ⇒ Counting / mảng đếm đạt ĐÚNG Θ(N + 201) = Θ(N) thời gian và O(1) bộ nhớ phụ (201 số nguyên)!"
    },
    step2: {
      pts: 0.2,
      prompt: "Bước 2 — Độ phức tạp Thời gian & Bộ nhớ phụ (không tính mảng đầu vào):",
      options: [
        "Thời gian Θ(N log N), Bộ nhớ phụ Θ(N)",
        "Thời gian Θ(N) (chính xác N + 201 bước), Bộ nhớ phụ Θ(1) (mảng cố định 201 phần tử)",
        "Thời gian Θ(k log N), Bộ nhớ phụ Θ(k)",
        "Thời gian Θ(N²), Bộ nhớ phụ Θ(1)"
      ],
      answer: 1,
      explain: "Duyệt mảng N thí sinh đúng 1 lượt tăng count[] + duyệt tối đa 201 ô đếm ⇒ Thời gian Θ(N), Bộ nhớ phụ O(201) = Θ(1)!"
    },
    step3: {
      pts: 0.3,
      prompt: "Bước 3 — Kiểm chứng ví dụ: Có 6 thí sinh đạt điểm [8.5, 9.0, 7.5, 9.0, 8.0, 9.5], chỉ tiêu k = 3. Điểm của thí sinh hạng 3 từ cao xuống thấp là bao nhiêu?",
      placeholder: "Nhập số điểm hạng 3 (vd: 8.5)",
      grader: { kind: "sequence", mode: "num", expected: [9] },
      explain: "Đếm từ cao xuống: 9.5 (1 người, tổng=1) → 9.0 (2 người, tổng=3 ≥ k=3) ⇒ Điểm hạng 3 là 9.0!"
    },
    step4: {
      pts: 0.4,
      prompt: "Bước 4 — Viết Ý tưởng ngắn và Mã giả hoặc Code Java tìm điểm hạng k trong Θ(N):",
      placeholder: "Chấp nhận cả Code Java (int[] count = new int[201] + Math.round(s * 20) + duyệt ngược 200..0) hoặc Mã giả Counting...",
      pseudoSpec: {
        minLen: 40,
        mustGroups: [
          {
            label: "Dùng mảng đếm tần suất kích thước 201 (count / freq / bucket)",
            any: ["count", "freq", "cnt", "bucket", "dem", "201", "tan suat"]
          },
          {
            label: "Ánh xạ điểm số sang chỉ số nguyên 0..200 (× 20 hoặc ÷ 0.05)",
            any: ["* 20", "*20", "0.05", "round(", "idx"],
            patterns: [/\*\s*20\b|\/\s*0\.05|\*\s*100\s*\/\s*5/i]
          },
          {
            label: "Duyệt ngược từ mức điểm cao nhất (200 về 0) để cộng dồn",
            any: ["200", "i--", "--i", "-= 1", "nguoc", "giam dan", "cao xuong", "range(200"],
            patterns: [/for\s*\([^)]*200[^)]*(?:--|>=)/i]
          },
          {
            label: "Dừng và quy đổi về điểm thực (i / 20.0 hoặc i * 0.05) khi đủ k thí sinh",
            any: [">= k", "sum", "tong", "acc", "/ 20", "* 0.05", "*0.05"],
            patterns: [/(?:>=|==)\s*k\b|k\s*-=|k\s*<=\s*0/i]
          }
        ],
        forbid: [
          {
            patterns: [/\b(?:arrays\.sort|collections\.sort|mergesort|quicksort|timsort)\b/i],
            msg: "Sắp xếp so sánh (Arrays.sort / Mergesort / Quicksort) mất Θ(N log N), vi phạm yêu cầu tuyến tính Θ(N)!"
          }
        ]
      },
      modelPseudo:
`// Ý tưởng: Chỉ có 201 mức điểm (0.00..10.00 bước 0.05) ⇒ dùng mảng đếm count[0..200],
// duyệt ngược từ 200 về 0 cộng dồn tới khi đạt ≥ k trong Θ(N) thời gian, Θ(1) RAM phụ.

int[] count = new int[201];
for (double s : scores) {
    int idx = (int) Math.round(s * 20);
    count[idx]++;
}
int sum = 0;
for (int i = 200; i >= 0; i--) {
    sum += count[i];
    if (sum >= k) return i / 20.0;
}`
    }
  }
];

// ============================================================================
// 6 ĐỀ THI CUỐI KỲ CỐ ĐỊNH — CHUẨN 10 CÂU (TƯƠNG TỰ ĐỀ GK 2026 MỞ RỘNG + 2 BÀI ỨNG DỤNG)
// Mỗi đề chọn đúng 1 câu từ mỗi trong 10 mảng → Tổng = 10.00 điểm tròn!
// ============================================================================
window.DSA_EXAMS = [
  {
    id: "dde-1",
    code: "Đề 01",
    badge: "Đề 01 · Sát Đề Giữa Kỳ 2026 + Mở rộng Cuối Kỳ",
    title: "Đề Thi Thử CTDL&GT Số 01 (10 Câu · Chuẩn 2026)",
    subtitle: "Gồm trọn bộ dạng Đề GK 2026 (C1–C2, C3–C4, C5, C8, C9, C10) + BST, Dijkstra & Bài k-Clustering",
    description: "Đề khởi đầu sát nhất với Đề Giữa Kỳ 2026 mở rộng cho Cuối Kỳ: Chọn nhiều biểu thức O/Ω/Θ/~, 5 dòng Sort-Match, verifyParentheses, Max-Heap insert(79), BST, Dijkstra và 2 bài ứng dụng!",
    questionIds: ["de-s1-1", "de-s2-1", "de-s3-1", "de-s4-1", "de-s5-1", "de-s6-1", "de-s7-1", "de-s8-1", "de-s9-1", "de-s10-1"]
  },
  {
    id: "dde-2",
    code: "Đề 02",
    badge: "Đề 02 · AVL · Separate Chaining · MST · Topo",
    title: "Đề Thi Thử CTDL&GT Số 02 (10 Câu · Cây AVL & Đồ thị)",
    subtitle: "Tập trung sâu Cây cân bằng AVL, Bảng băm Separate Chaining, MST & Topo, 2 Bài ứng dụng Hash/Dijkstra",
    description: "Luyện chắc phần kiến thức nửa cuối học kỳ (AVL quay trái/phải + Separate Chaining + MST & Topo + Network Broadcast) bên cạnh trọn bộ dạng Đề GK 2026.",
    questionIds: ["de-s1-2", "de-s2-2", "de-s3-2", "de-s4-2", "de-s5-2", "de-s6-2", "de-s7-2", "de-s8-2", "de-s9-2", "de-s10-2"]
  },
  {
    id: "dde-3",
    code: "Đề 03",
    badge: "Đề 03 · Bộ nhớ 64-bit · Linear Probing · BFS/DFS",
    title: "Đề Thi Thử CTDL&GT Số 03 (10 Câu · Chuẩn CK1 & COS226)",
    subtitle: "Đếm lệnh process_data, Bộ nhớ BST 64-bit, Heap CK1, Hash M=11 hai cơ chế, BFS/DFS & Quân Mã",
    description: "Kết hợp câu đếm lệnh & bộ nhớ 64-bit chuẩn COS226 với cặp chạy tay Linear Probing vs Separate Chaining (M=11) và 2 bài ứng dụng Insertion Sort gần sắp xếp + Knight BFS.",
    questionIds: ["de-s1-3", "de-s2-3", "de-s3-3", "de-s4-3", "de-s5-3", "de-s6-3", "de-s7-3", "de-s8-3", "de-s9-3", "de-s10-3"]
  },
  {
    id: "dde-4",
    code: "Đề 04",
    badge: "Đề 04 · Quicksort · AVL LR · Đồ thị 8 đỉnh",
    title: "Đề Thi Thử CTDL&GT Số 04 (10 Câu · Sắp xếp & Đa nguồn)",
    subtitle: "Quicksort Partition CK2, Quay kép LR trên AVL + Xóa BST, MST & Dijkstra 8 đỉnh, Top-100 & Đa nguồn",
    description: "Phủ mạnh kỹ năng chạy tay Quicksort Partition, phép quay kép LR của AVL, đồ thị 8 đỉnh và 2 bài ứng dụng Min-Heap Top-K + Multi-source Dijkstra.",
    questionIds: ["de-s1-4", "de-s2-4", "de-s3-4", "de-s4-4", "de-s5-4", "de-s6-4", "de-s7-4", "de-s8-4", "de-s9-4", "de-s10-4"]
  },
  {
    id: "dde-5",
    code: "Đề 05",
    badge: "Đề 05 · DAG Cạnh Âm · Cây AVL 7 khóa · UniStack",
    title: "Đề Thi Thử CTDL&GT Số 05 (10 Câu · Acyclic SP & Thiết kế CTDL)",
    subtitle: "3 cách lưu Đồ thị, BST floor(), Max-Heap swim lên gốc, Acyclic SP cạnh âm, Truy vấn khoảng & UniStack",
    description: "Ôn kỹ phần phân loại bài toán đường đi ngắn nhất (Acyclic SP cạnh âm), truy vấn khoảng trên Balanced BST và thiết kế CTDL đạt O(log n) worst-case.",
    questionIds: ["de-s1-5", "de-s2-5", "de-s3-5", "de-s4-5", "de-s5-5", "de-s6-5", "de-s7-5", "de-s8-5", "de-s9-5", "de-s10-5"]
  },
  {
    id: "dde-6",
    code: "Đề 06",
    badge: "Đề 06 · Bellman–Ford · Kahn Topo · Counting Θ(N)",
    title: "Đề Thi Thử CTDL&GT Số 06 (10 Câu · Tổng duyệt toàn chương trình)",
    subtitle: "Resizable Array ×4/÷2, Kahn Topo, Linear Probing M=7, Bellman–Ford cạnh âm, Đường găng DAG & Top-k Θ(N)",
    description: "Đề tổng duyệt bao quát toàn bộ chủ đề nâng cao nhất của đề cương: Bellman–Ford có trọng số âm, phát hiện chu trình Kahn, đường đi dài nhất DAG và đếm tần suất tuyến tính Θ(N).",
    questionIds: ["de-s1-6", "de-s2-6", "de-s3-6", "de-s4-6", "de-s5-6", "de-s6-6", "de-s7-6", "de-s8-6", "de-s9-6", "de-s10-6"]
  }
];
