/* ============================================================================
   data/dsa-quiz.js — 62 Câu Trắc Nghiệm Chuyên Sâu CTDL&GT (COS226 & UET)
   Kết hợp 58 câu ôn cuối 12 bài giảng => Tổng 120 câu trong Phòng Luyện Trắc Nghiệm
   Phân loại: "theory" (Lý thuyết & Bẫy COS226), "complexity" (Độ phức tạp & Bộ nhớ),
              "apply" (Áp dụng & Chọn CTDL / Thuật toán)
   ============================================================================ */

window.DSA_QUIZ_BANK = [
  // ==================== PHẦN 1: ĐỘ PHỨC TẠP, BỘ NHỚ, STACK/QUEUE, UF (16 CÂU) ====================
  {
    id: "dq-p1-1", part: "p1", cat: "complexity",
    sourceLabel: "COS226 Midterm f25 · Đếm phép toán",
    question: "Đoạn mã dưới đây gọi hàm op() xấp xỉ bao nhiêu lần (theo ký hiệu ~)?",
    code: "for (int i = 0; i < n*n; i++)\n  for (int j = i+1; j < n*n; j++)\n    for (int k = 1; k <= n*n; k = k*2)\n      op();",
    options: ["~ ½ n² log₂ n", "~ ½ n⁴ log₂ n", "~ n⁴ log₂ n", "~ 2 n⁴ log₂ n"],
    answer: 2,
    explain: "Hai vòng ngoài (i, j) chọn cặp từ n² phần tử nên chạy (n²)(n²−1)/2 ~ ½ n⁴ lần. Vòng k nhân đôi tới n² chạy log₂(n²) = 2 log₂ n lần. Tích = (½ n⁴)(2 log₂ n) ~ n⁴ log₂ n!"
  },
  {
    id: "dq-p1-2", part: "p1", cat: "complexity",
    sourceLabel: "COS226 Midterm f24 · Vòng lặp bước nhảy",
    question: "Giả sử n chia hết cho 100. Đoạn mã sau in ra từ 'hello' xấp xỉ bao nhiêu lần?",
    code: "for (int i = 1; i <= n; i++)\n  for (int j = n; j >= i; j--)\n    for (int k = 1; k <= n; k = k + n/100)\n      System.out.println(\"hello\");",
    options: ["~ 50 n²", "~ 100 n²", "~ n³ / 100", "~ ½ n² log₁₀₀ n"],
    answer: 0,
    explain: "Hai vòng (i, j) chạy n(n+1)/2 ~ ½ n² lần. Vòng k tăng bước n/100 nên chạy đúng 100 lần độc lập với n ⇒ (½ n²) × 100 ~ 50 n²!"
  },
  {
    id: "dq-p1-3", part: "p1", cat: "complexity",
    sourceLabel: "Đề CK2 UET 2025–2026 · Câu 1",
    question: "Độ phức tạp thời gian theo Big-O của hàm Function2(n, m) dưới đây là bao nhiêu?",
    code: "for (int i = 0; i < n; i++)\n  for (int j = 0; j < m; j++) {\n    int x = 0;\n    for (int k = 0; k < n; k++) x += k;\n    for (int k = 0; k < m; k++) x += k;\n  }",
    options: ["O(n + m)", "O(n · m)", "O(n · m · (n + m))", "O(n² · m²)"],
    answer: 2,
    explain: "Hai vòng ngoài lặp n·m lần; bên trong có 2 vòng for nối tiếp nhau tốn (n + m) bước ⇒ tổng O(n · m · (n + m))!"
  },
  {
    id: "dq-p1-4", part: "p1", cat: "complexity",
    sourceLabel: "COS226 Midterm f24 · Ký hiệu tiệm cận",
    question: "Xét hàm f(n) = n log₂ n + 3 n√n − 5n. Khẳng định nào sau đây SAI?",
    options: ["f(n) = Θ(n√n)", "f(n) = O(n³)", "f(n) = Ω(log n)", "f(n) ~ n√n"],
    answer: 3,
    explain: "Số hạng bậc cao nhất là 3n√n nên f(n) ~ 3n√n (ký hiệu ~ PHẢI giữ hệ số dẫn đầu 3, không được viết ~ n√n!). Ba phát biểu còn lại đều đúng."
  },
  {
    id: "dq-p1-5", part: "p1", cat: "complexity",
    sourceLabel: "COS226 Midterm s25 · Bộ nhớ 64-bit",
    question: "Mảng co giãn (resizable array) lưu n giá trị kiểu double (8B), tăng kích thước ×4 khi đầy và giảm ÷2 khi chỉ chứa 1/3 dung lượng. Bộ nhớ xấu nhất của mảng là:",
    options: ["~ 8n bytes", "~ 16n bytes", "~ 24n bytes", "~ 32n bytes"],
    answer: 2,
    explain: "Xấu nhất mảng chỉ đầy 1/3 dung lượng ⇒ dung lượng M = 3n phần tử double ⇒ 3n × 8 bytes = ~ 24n bytes!"
  },
  {
    id: "dq-p1-6", part: "p1", cat: "complexity",
    sourceLabel: "COS226 Midterm s25 · Bộ nhớ BST",
    question: "Trong Java 64-bit, mỗi nút inner class Node của BST có 5 tham chiếu (key, val, parent, left, right) và 1 trường int count. Mỗi Node chiếm bao nhiêu byte?",
    options: ["48 bytes", "64 bytes", "72 bytes", "80 bytes"],
    answer: 2,
    explain: "16B (object overhead) + 8B (inner class ref) + 5×8B (5 refs) + 4B (int) + 4B (padding cho chia hết 8) = 72 bytes!"
  },
  {
    id: "dq-p1-7", part: "p1", cat: "complexity",
    sourceLabel: "Đề CK1 UET 2024–2025 · Câu 1",
    question: "Trong hàm merge(a, aux, N) sao chép N phần tử sang aux rồi trộn lại vào a, số lần truy nhập mảng trong trường hợp tốt nhất và xấu nhất nằm trong khoảng nào?",
    options: ["Từ ~N đến ~2N", "Từ ~4N đến ~6N (cả hai đều tuyến tính Θ(N))", "Từ ~N log N đến ~2N log N", "Từ ~½N² đến ~N²"],
    answer: 1,
    explain: "Copy sang aux tốn 2N truy nhập; vòng trộn tốn 2N (khi 1 nửa hết sớm) đến 4N (luôn so sánh 2 ô rồi gán 2 ô) ⇒ tổng ~4N đến ~6N (Θ(N))."
  },
  {
    id: "dq-p1-8", part: "p1", cat: "theory",
    sourceLabel: "COS226 Midterm f25 · Tìm kiếm nhị phân",
    question: "Đúng hay Sai: Để tìm một khóa trong mảng đã sắp xếp độ dài 3n, mọi thuật toán dựa trên so sánh đều phải thực hiện Ω(log n) phép so sánh trong trường hợp tồi nhất.",
    options: ["Đúng", "Sai"],
    answer: 0,
    explain: "ĐÚNG! Cây quyết định tìm kiếm phải phân biệt ít nhất 3n + 1 kết quả (tìm thấy ở 1 trong 3n vị trí hoặc không thấy) ⇒ chiều cao ≥ ⌈log₂(3n + 1)⌉ = Ω(log n)."
  },
  {
    id: "dq-p1-9", part: "p1", cat: "theory",
    sourceLabel: "COS226 Midterm s25 · Hợp nhất DSLK",
    question: "Đúng hay Sai: Cho hai danh sách liên kết đơn, mỗi danh sách chứa n phần tử đã sắp xếp tăng dần. Có thể gộp thành 1 danh sách liên kết đơn 2n phần tử đã sắp xếp với thời gian Θ(n) và bộ nhớ bổ sung Θ(1).",
    options: ["Đúng", "Sai"],
    answer: 0,
    explain: "ĐÚNG! Chỉ cần 2 con trỏ duyệt song song và nối lại con trỏ next của các nút có sẵn mà không cần cấp phát nút mới ⇒ thời gian Θ(n), bộ nhớ phụ Θ(1)!"
  },
  {
    id: "dq-p1-10", part: "p1", cat: "complexity",
    sourceLabel: "COS226 Midterm f24 · Self-printing Queue",
    question: "Một Queue cài bằng DSLK cứ sau mỗi 3 thao tác (enqueue/dequeue) lại tự in toàn bộ n phần tử hiện có trong Queue. Thời gian trường hợp xấu nhất của 1 lần enqueue là bao nhiêu?",
    options: ["Θ(1)", "Θ(log n)", "Θ(n)", "Θ(n²)"],
    answer: 2,
    explain: "Ở các bước bội của 3, lệnh enqueue phải duyệt in toàn bộ n phần tử trong Queue nên trường hợp xấu nhất của 1 lần gọi là Θ(n)!"
  },
  {
    id: "dq-p1-11", part: "p1", cat: "theory",
    sourceLabel: "COS226 Midterm s25 · Tráo mảng bằng RandomizedQueue",
    question: "Đúng hay Sai: Có thể tráo ngẫu nhiên một mảng trong thời gian Θ(n) ở trường hợp XẤU NHẤT bằng cách đẩy n phần tử vào RandomizedQueue (dùng mảng co giãn) rồi gọi dequeue() n lần.",
    options: ["Đúng", "Sai"],
    answer: 0,
    explain: "ĐÚNG! Dù một phép resize riêng lẻ có thể mất O(n), TỔNG chi phí của chuỗi n lần enqueue và n lần dequeue bằng mảng co giãn (nhân đôi / giảm nửa tại 1/4) luôn là Θ(n) ở trường hợp xấu nhất!"
  },
  {
    id: "dq-p1-12", part: "p1", cat: "apply",
    sourceLabel: "COS226 Midterm f25 · Thiết kế UniStack",
    question: "Để cài đặt UniStack (nếu push chuỗi đã có trong stack thì rút bản cũ lên đỉnh) sao cho MỌI lệnh push/pop đạt O(log n) WORST-CASE và bộ nhớ O(n), tổ hợp CTDL nào đạt chuẩn?",
    options: [
      "Chỉ dùng 1 mảng co giãn",
      "Danh sách liên kết đôi (làm Stack) + Cây đỏ–đen / TreeMap ánh xạ String → Node",
      "Chỉ dùng 1 HashSet",
      "Danh sách liên kết đơn + Binary Max-Heap"
    ],
    answer: 1,
    explain: "TreeMap cho tìm/xóa/thêm O(log n) worst-case (HashMap chỉ là O(1) trung bình, worst-case O(n)!); danh sách liên kết đôi cho phép gỡ nút cũ ở giữa trong O(1) khi đã có con trỏ Node!"
  },
  {
    id: "dq-p1-13", part: "p1", cat: "apply",
    sourceLabel: "COS226 Midterm s25 · Tìm điểm chuyển màu Cam→Đen",
    question: "Mảng a[] độ dài n tô màu Cam hoặc Đen, biết a[0] Cam và a[n−1] Đen. Muốn tìm một chỉ số i sao cho a[i] Cam và a[i+1] Đen trong O(log n) worst-case, ý tưởng đúng là gì?",
    options: [
      "Duyệt tuyến tính từ 0 đến n−2",
      "Tìm kiếm nhị phân giữ bất biến a[lo] Cam và a[hi] Đen: nếu a[mid] Cam thì lo = mid, ngược lại hi = mid, dừng khi hi == lo + 1!",
      "Sắp xếp lại mảng rồi tìm",
      "Không thể làm trong O(log n) vì mảng không sắp xếp"
    ],
    answer: 1,
    explain: "Dù mảng có nhiều đoạn Cam/Đen xen kẽ, bất biến a[lo]=Cam & a[hi]=Đen luôn đảm bảo tồn tại ít nhất 1 ranh giới Cam→Đen trong [lo, hi] ⇒ chia đôi chỉ tốn O(log n)!"
  },
  {
    id: "dq-p1-14", part: "p1", cat: "complexity",
    sourceLabel: "Chủ đề 1.1 · Union-Find",
    question: "Thực hiện chuỗi union(0,1), union(0,2), ..., union(0,n−1) trên Quick-Find (quy ước giữ nguyên leader[q]). Tổng số lần cập nhật mảng leader[] xấp xỉ bao nhiêu?",
    options: ["~ n", "~ n log₂ n", "~ ½ n²", "~ 2n"],
    answer: 2,
    explain: "Ở bước k (gộp 0 với k), đã có k phần tử mang chung nhãn với 0 cần đổi sang nhãn của k ⇒ tổng 1 + 2 + ... + (n−1) = n(n−1)/2 ~ ½ n²!"
  },
  {
    id: "dq-p1-15", part: "p1", cat: "theory",
    sourceLabel: "Chủ đề 1.3 · Stack & Queue",
    question: "Khi cài đặt Stack bằng Danh sách liên kết đơn trong Java, ta nên đặt đỉnh Stack (top) ở đầu nào của danh sách?",
    options: [
      "Ở đầu danh sách (first) vì cả push và pop đều tốn O(1)",
      "Ở cuối danh sách (last) vì pop nhanh hơn",
      "Ở giữa danh sách",
      "Đầu nào cũng đều tốn O(1) như nhau"
    ],
    answer: 0,
    explain: "Ở cuối danh sách đơn, pop() phải duyệt từ đầu tìm nút đứng trước last mất O(N)! Đặt top ở first giúp cả push() lẫn pop() đều đạt O(1) worst-case."
  },
  {
    id: "dq-p1-16", part: "p1", cat: "apply",
    sourceLabel: "COS226 Midterm f24 · Mảng dạng núi",
    question: "Mảng dạng núi độ dài 2n có n phần tử đầu tăng dần và n phần tử sau giảm dần. Để sắp xếp tăng dần toàn bộ mảng trong Θ(n) worst-case, ta làm cách nào?",
    options: [
      "Chạy Insertion Sort trực tiếp",
      "Dùng 2 con trỏ trộn (merge) từ đầu mảng (i = 0 tăng) và từ cuối mảng (j = 2n−1 giảm) vào mảng phụ!",
      "Chạy Quicksort không shuffle",
      "Không thể sắp xếp dưới Ω(n log n)"
    ],
    answer: 1,
    explain: "Nửa sau giảm dần tức là đọc ngược từ cuối về giữa sẽ tăng dần ⇒ trộn hai dãy đã tăng dần bằng 2 con trỏ chỉ mất đúng Θ(n)!"
  },

  // ==================== PHẦN 2: SẮP XẾP & HÀNG ĐỢI ƯU TIÊN (16 CÂU) ====================
  {
    id: "dq-p2-1", part: "p2", cat: "theory",
    sourceLabel: "COS226 Midterm f25 · Mergesort",
    question: "Đúng hay Sai: Mergesort thực hiện ~ 2n log₂ n phép so sánh khi sắp xếp mảng bất kỳ gồm 2n phần tử (cả trường hợp tốt nhất và xấu nhất).",
    options: ["Đúng", "Sai"],
    answer: 1,
    explain: "SAI! Trường hợp tốt nhất của Mergesort trên mảng độ dài M = 2n chỉ dùng ~ ½ M log₂ M = ~ n log₂ n phép so sánh (không phải 2n log₂ n)!"
  },
  {
    id: "dq-p2-2", part: "p2", cat: "complexity",
    sourceLabel: "COS226 Midterm s25 · Mảng đan xen 2n phần tử",
    question: "Xét mảng độ dài 2n có dạng: [1, n+1, 2, n+2, 3, n+3, ..., n, 2n]. Số phép so sánh mà Selection Sort và Insertion Sort thực hiện lần lượt xấp xỉ là:",
    options: [
      "Selection: ~ 2n² ; Insertion: ~ ½ n²",
      "Selection: ~ ½ n² ; Insertion: ~ ¼ n²",
      "Selection: ~ 2n² ; Insertion: ~ 2n²",
      "Selection: ~ n² ; Insertion: ~ n"
    ],
    answer: 0,
    explain: "Mảng dài M = 2n! Selection Sort luôn tốn ~ ½ M² = ½(2n)² = ~ 2n². Số nghịch thế: phần tử 2 đứng sau 1 số lớn hơn (n+1), phần tử 3 sau 2 số, ..., phần tử n sau n−1 số ⇒ tổng nghịch thế = 1+2+...+(n−1) ~ ½ n² ⇒ Insertion Sort tốn ~ ½ n²!"
  },
  {
    id: "dq-p2-3", part: "p2", cat: "theory",
    sourceLabel: "COS226 Midterm f25 · Bất biến Bubble/mysterySort",
    question: "Trong Bubble Sort chuẩn (vòng ngoài i = 0..n−1, vòng trong j = 0..n−i−2 đổi a[j] và a[j+1] nếu a[j+1] < a[j]), phát biểu nào đúng về i phần tử CUỐI CÙNG trước mỗi lần lặp i?",
    options: [
      "i phần tử cuối cùng đã được sắp xếp đúng thứ tự VÀ là i phần tử lớn nhất của mảng",
      "i phần tử đầu tiên là i phần tử nhỏ nhất của mảng",
      "Thuật toán không ổn định vì đổi chỗ kề nhau",
      "Thuật toán cần mảng phụ Θ(n)"
    ],
    answer: 0,
    explain: "Mỗi lượt vòng trong nổi bọt đẩy phần tử lớn nhất của đoạn còn lại về đúng cuối mảng ⇒ sau i lượt, i phần tử cuối vừa đã sắp xếp vừa là i phần tử lớn nhất!"
  },
  {
    id: "dq-p2-4", part: "p2", cat: "apply",
    sourceLabel: "COS226 · Nhận diện vết chạy Sắp xếp",
    question: "Quan sát mảng ở một bước trung gian: 8 phần tử đầu là [2, 5, 7, 11, 14, 19, 23, 30] tăng dần, nhưng 8 phần tử cuối vẫn có số 3 và số 1 (chưa đứng cuối). Đây là vết chạy của thuật toán nào?",
    options: ["Selection Sort", "Insertion Sort", "Heapsort", "Quicksort"],
    answer: 1,
    explain: "Ở Selection Sort, 8 phần tử đầu PHẢI là 8 số nhỏ nhất toàn mảng (1 và 3 không thể nằm phía sau!). Còn ở Insertion Sort, 8 phần tử đầu chỉ sắp xếp tương đối với nhau!"
  },
  {
    id: "dq-p2-5", part: "p2", cat: "apply",
    sourceLabel: "COS226 · Nhận diện vết chạy Sắp xếp",
    question: "Quan sát mảng 16 phần tử ở bước trung gian: 5 phần tử CUỐI CÙNG đã là 5 số lớn nhất của cả mảng và sắp tăng dần, còn 11 phần tử đầu thỏa mãn a[k] ≥ a[2k] và a[k] ≥ a[2k+1]. Đó là thuật toán nào?",
    options: ["Selection Sort", "Bottom-up Mergesort", "Heapsort (pha sortdown)", "3-Way Quicksort"],
    answer: 2,
    explain: "Pha sortdown của Heapsort liên tục đưa max ở gốc về cuối mảng nên phần đuôi là các số lớn nhất đã xếp xong, còn phần đầu vẫn duy trì cấu trúc Max-Heap!"
  },
  {
    id: "dq-p2-6", part: "p2", cat: "theory",
    sourceLabel: "Chủ đề 2.2 · Cải tiến Mergesort",
    question: "Nếu sửa Top-down Mergesort để bỏ qua lời gọi merge() mỗi khi a[mid] <= a[mid+1], thời gian chạy trên mảng ĐÃ SẮP XẾP TĂNG DẦN sẽ giảm xuống còn:",
    options: ["Θ(1)", "Θ(log N)", "Θ(N) (tuyến tính!)", "Vẫn là Θ(N log N)"],
    answer: 2,
    explain: "Bài tập 2.2.8 Sedgewick: mỗi nút trong cây đệ quy chỉ làm đúng 1 phép so sánh a[mid] <= a[mid+1] rồi bỏ qua merge ⇒ tổng số nút nội = N − 1 ⇒ Θ(N)!"
  },
  {
    id: "dq-p2-7", part: "p2", cat: "theory",
    sourceLabel: "Chủ đề 2.3 · Bẫy Quicksort khóa trùng nhau",
    question: "Nếu trong hàm partition() của Quicksort, ta bỏ qua các phần tử BẰNG pivot (thay vì dừng con trỏ i, j lại khi bằng pivot), điều gì xảy ra với mảng gồm N khóa BẰNG NHAU?",
    options: [
      "Quicksort chạy nhanh hơn xuống Θ(N)",
      "Mọi phần tử dồn hết về một bên khiến Quicksort suy biến thành Θ(N²)!",
      "Quicksort trở nên ổn định (stable)",
      "Không có thay đổi gì về độ phức tạp"
    ],
    answer: 1,
    explain: "Sedgewick 2.3.11: Nếu không dừng tại khóa bằng pivot, con trỏ chạy tuốt tới biên làm chia lệch 0 và N−1 ở mọi tầng ⇒ Θ(N²)! Dừng lại khi bằng pivot giữ Quicksort ở Θ(N log N) (và 3-way Quicksort đạt Θ(N))."
  },
  {
    id: "dq-p2-8", part: "p2", cat: "complexity",
    sourceLabel: "Chủ đề 2.3 · Độ sâu đệ quy Quicksort",
    question: "Độ sâu ngăn xếp gọi đệ quy (recursion depth) của Quicksort chuẩn trong trường hợp trung bình và trường hợp xấu nhất lần lượt là:",
    options: ["Trung bình O(log N), Xấu nhất O(N)", "Cả hai đều O(log N)", "Cả hai đều O(1)", "Trung bình O(N), Xấu nhất O(N²)"],
    answer: 0,
    explain: "Khi chia lệch cực đoan (không shuffle + mảng đã sort), độ sâu đệ quy lên tới O(N) (có thể khắc phục bằng luôn đệ quy nửa nhỏ hơn trước!)."
  },
  {
    id: "dq-p2-9", part: "p2", cat: "theory",
    sourceLabel: "Chủ đề 2.4 · Mảng giảm dần & Max-Heap",
    question: "Một mảng bất kỳ đã được sắp xếp GIẢM DẦN nghiêm ngặt có luôn là một biểu diễn hợp lệ của Binary Max-Heap không?",
    options: [
      "Có! Vì với mọi k < 2k, ta luôn có a[k] > a[2k] và a[k] > a[2k+1]",
      "Không, chỉ đúng khi độ dài mảng là lũy thừa của 2",
      "Không, mảng tăng dần mới là Max-Heap",
      "Chỉ đúng nếu mọi phần tử dương"
    ],
    answer: 0,
    explain: "Sedgewick 2.4.4: Trong mảng giảm dần, mọi chỉ số nhỏ hơn đều có giá trị lớn hơn chỉ số lớn hơn, mà chỉ số cha k luôn nhỏ hơn 2k và 2k+1 ⇒ LUÔN thỏa Max-Heap!"
  },
  {
    id: "dq-p2-10", part: "p2", cat: "complexity",
    sourceLabel: "COS226 Midterm f25 · MinPQ Sort",
    question: "Đẩy n phần tử vào MinPQ (cài bằng Binary Heap mảng co giãn), sau đó gọi delMin() n lần. Thời gian chạy tồi nhất của đoạn mã này là:",
    options: ["Θ(n)", "Θ(n log n)", "Θ(n²)", "Θ(n² log n)"],
    answer: 1,
    explain: "n lần insert tốn O(n log n) (cộng tổng chi phí resize mảng co giãn chỉ O(n)), n lần delMin tốn O(n log n) ⇒ tổng Θ(n log n)!"
  },
  {
    id: "dq-p2-11", part: "p2", cat: "theory",
    sourceLabel: "Chủ đề 2.4 · Vị trí khóa trong Max-Heap",
    question: "Trong một Max-Heap 1-indexed kích thước 31 chứa các khóa phân biệt, phần tử LỚN NHÌ có thể nằm ở những vị trí nào?",
    options: ["Chỉ vị trí 2", "Vị trí 2 hoặc vị trí 3", "Bất kỳ vị trí nào từ 2 đến 7", "Bất kỳ vị trí nào từ 16 đến 31"],
    answer: 1,
    explain: "Phần tử lớn nhì chỉ nhỏ hơn duy nhất phần tử lớn nhất ở gốc (vị trí 1) nên cha của nó BẮT BUỘC phải là gốc ⇒ chỉ có thể ở vị trí 2 hoặc 3!"
  },
  {
    id: "dq-p2-12", part: "p2", cat: "theory",
    sourceLabel: "Chủ đề 2.4 · Vị trí phần tử nhỏ nhất trong Max-Heap",
    question: "Trong một Max-Heap kích thước 31 chứa các khóa phân biệt, phần tử NHỎ NHẤT chắc chắn phải nằm ở đâu?",
    options: [
      "Luôn nằm ở vị trí cuối cùng (31)",
      "Luôn là một nút LÁ (từ chỉ số 16 đến 31)",
      "Có thể nằm ở vị trí 2 hoặc 3",
      "Luôn nằm ở chỉ số 16"
    ],
    answer: 1,
    explain: "Phần tử nhỏ nhất không thể có bất kỳ nút con nào (nếu có con thì cha ≥ con vô lý!) ⇒ bắt buộc phải là nút lá (từ ⌊N/2⌋ + 1 = 16 đến 31)."
  },
  {
    id: "dq-p2-13", part: "p2", cat: "theory",
    sourceLabel: "COS226 Midterm s25 · Tạo Heap từ cây Đỏ–Đen",
    question: "Đúng hay Sai: Cho một cây BST Đỏ–Đen chứa n khóa phân biệt, ta có thể tạo một Binary Max-Heap chứa đúng n khóa đó bằng O(n) phép so sánh.",
    options: ["Đúng", "Sai"],
    answer: 0,
    explain: "ĐÚNG! Duyệt Inorder cây Đỏ–Đen ra mảng tăng dần (0 phép so sánh, Θ(n) thời gian), đảo ngược mảng thành giảm dần (hoặc chạy Bottom-up Heapify < 2n so sánh) ⇒ O(n)!"
  },
  {
    id: "dq-p2-14", part: "p2", cat: "apply",
    sourceLabel: "Chủ đề 2.4 · Bài tập 2.4.11",
    question: "Một ứng dụng gọi insert() hàng triệu lần nhưng chỉ gọi delMax() đúng 5 lần trong cả chương trình. Cách cài đặt Priority Queue nào nhanh nhất?",
    options: [
      "Mảng KHÔNG sắp xếp (insert O(1), delMax O(N))",
      "Mảng ĐÃ sắp xếp (insert O(N), delMax O(1))",
      "Binary Heap (insert O(log N), delMax O(log N))",
      "Cây BST cân bằng"
    ],
    answer: 0,
    explain: "N lần insert tốn O(N) + 5 lần delMax tốn 5·O(N) = tổng O(N) — nhanh hơn Binary Heap (N log N)!"
  },
  {
    id: "dq-p2-15", part: "p2", cat: "apply",
    sourceLabel: "Đề CK1 UET 2024–2025 · Câu 6",
    question: "Có 1.000.000 thí sinh với điểm thi trong [0.0 .. 30.0] làm tròn 0.1 (chỉ 301 mức điểm). Tìm điểm của thí sinh đứng hạng k nhanh nhất ở TRƯỜNG HỢP XẤU NHẤT bằng cách nào?",
    options: [
      "Counting Sort (đếm tần suất vào mảng 301 ô rồi cộng dồn) — Θ(N) worst-case!",
      "Quicksort không shuffle — Θ(N²)",
      "Selection Sort — Θ(N²)",
      "Binary Search trực tiếp trên mảng chưa sắp xếp"
    ],
    answer: 0,
    explain: "Vì miền giá trị điểm chỉ có 301 mức cố định (0..300 khi nhân 10), Counting Sort chạy tuyến tính Θ(N) ngay cả trong trường hợp xấu nhất (còn Quickselect là Θ(N) trung bình)!"
  },
  {
    id: "dq-p2-16", part: "p2", cat: "apply",
    sourceLabel: "Chủ đề 2.4 · Running Median & Jesse Cookies",
    question: "Trong bài toán Jesse and Cookies (liên tục rút 2 bánh có độ ngọt NHỎ NHẤT m₁, m₂ rồi gộp thành m₁ + 2m₂ đẩy lại vào tập cho đến khi mọi bánh ≥ K), cấu trúc dữ liệu tối ưu là:",
    options: ["Stack", "Queue thường", "Min-Heap (Min Priority Queue) — O(N log N)", "Hash Table"],
    answer: 2,
    explain: "Mỗi bước cần rút 2 phần tử nhỏ nhất (2 × delMin) và chèn 1 phần tử mới (insert) ⇒ Min-Heap thực hiện mỗi bước trong O(log N)!"
  },

  // ==================== PHẦN 3: BST, CÂY CÂN BẰNG & BẢNG BĂM (15 CÂU) ====================
  {
    id: "dq-p3-1", part: "p3", cat: "theory",
    sourceLabel: "COS226 Midterm f25 · Hợp nhất 2 cây BST",
    question: "Đúng hay Sai: Cho hai cây BST, mỗi cây chứa n khóa (tổng 2n khóa phân biệt). Có thể tạo một cây BST cân bằng chứa toàn bộ 2n khóa đó bằng không quá 2n phép so sánh.",
    options: ["Đúng", "Sai"],
    answer: 0,
    explain: "ĐÚNG! Duyệt Inorder 2 cây ra 2 mảng đã sắp xếp (0 so sánh) → trộn 2 mảng (≤ 2n − 1 so sánh) → dựng cây BST cân bằng từ mảng đã sắp xếp bằng chia đôi trung vị (0 so sánh) ⇒ ≤ 2n phép so sánh!"
  },
  {
    id: "dq-p3-2", part: "p3", cat: "theory",
    sourceLabel: "Chủ đề 3.2 · Bất biến BST",
    question: "Để kiểm tra một cây nhị phân bất kỳ có phải là cây BST hợp lệ (các khóa phân biệt) hay không, cách kiểm tra nào CHÍNH XÁC tuyệt đối?",
    options: [
      "Kiểm tra mọi nút x đều có x.left.key < x.key < x.right.key",
      "Duyệt Inorder kiểm tra dãy thu được có tăng dần nghiêm ngặt (hoặc đệ quy truyền cận dưới min và cận trên max)",
      "Chỉ cần kiểm tra nút gốc lớn hơn con trái và nhỏ hơn con phải",
      "Đếm xem cây có phải cây nhị phân hoàn chỉnh không"
    ],
    answer: 1,
    explain: "Kiểm tra cục bộ x.left < x < x.right bỏ sót trường hợp cháu phải của cây con trái lớn hơn gốc! Duyệt Inorder tăng dần nghiêm ngặt hoặc truyền (min, max) mới chính xác."
  },
  {
    id: "dq-p3-3", part: "p3", cat: "theory",
    sourceLabel: "Chủ đề 3.2 · Xóa nút trên BST",
    question: "Phép xóa Hibbard delete() trên cây BST có tính giao hoán không (xóa x trước rồi xóa y có luôn ra ĐÚNG CÙNG MỘT HÌNH DẠNG CÂY với xóa y trước rồi xóa x)?",
    options: ["Có, luôn giống hệt nhau", "Không! Thứ tự xóa khác nhau có thể tạo ra hình dạng cây BST khác nhau"],
    answer: 1,
    explain: "Sedgewick 3.2.23: Ví dụ cây gốc 2 (trái 1, phải 3): xóa 2 rồi xóa 3 ra cây gốc 1; nhưng xóa 3 trước (còn 2 trái 1) rồi xóa 2 vẫn ra 1 — hãy thử cây có 4 nút {2, 1, 4, 3} xóa 2 và 3: xóa 2 trước (3 lên gốc, 4 phải) rồi xóa 3 → gốc 4 (trái 1); xóa 3 trước rồi xóa 2 → gốc 4 (trái 1); nhưng với {3, 1, 5, 4, 6} xóa 3 và 5 thì hình dạng khác hẳn!"
  },
  {
    id: "dq-p3-4", part: "p3", cat: "theory",
    sourceLabel: "Chủ đề 3.2 · Đếm thứ tự worst-case BST",
    question: "Chèn 3 khóa phân biệt {1, 2, 3} vào cây BST rỗng. Có bao nhiêu trong 6 hoán vị tạo ra cây có chiều cao lớn nhất (suy biến dạng đường thẳng 3 nút)?",
    options: ["2 hoán vị", "4 hoán vị (1-2-3, 1-3-2, 3-2-1, 3-1-2)", "6 hoán vị", "1 hoán vị"],
    answer: 1,
    explain: "Miễn là nút đầu tiên KHÔNG phải 2 (tức bắt đầu bằng 1 hoặc 3), cây luôn suy biến thẳng cao 2 cạnh! Có 2^(N−1) = 4 hoán vị như vậy (chỉ 2-1-3 và 2-3-1 cân bằng)."
  },
  {
    id: "dq-p3-5", part: "p3", cat: "theory",
    sourceLabel: "Chủ đề 3.2 · Inorder trên mọi cây tìm kiếm",
    question: "Nếu ta lưu CÙNG một tập khóa phân biệt vào BST thường, cây AVL, cây 2-3 và cây Đỏ–Đen, rồi duyệt Inorder cả 4 cây, kết quả thu được sẽ như thế nào?",
    options: [
      "Giống hệt nhau (đều là dãy khóa sắp xếp tăng dần!)",
      "Khác nhau tùy thuộc vào các phép xoay",
      "Chỉ AVL và BST giống nhau",
      "Cây Đỏ–Đen in nút đỏ trước rồi mới in nút đen"
    ],
    answer: 0,
    explain: "Mọi phép xoay và tách nút đều bảo toàn bất biến thứ tự đối xứng (BST invariant), nên Inorder của cả 4 cây luôn là dãy khóa tăng dần y hệt nhau!"
  },
  {
    id: "dq-p3-6", part: "p3", cat: "theory",
    sourceLabel: "Chủ đề 3.3 · Cây Đỏ–Đen (Goodrich)",
    question: "Phát biểu nào sau đây ĐÚNG về cây Đỏ–Đen nghiêng trái (LLRB)?",
    options: [
      "Thứ tự chèn khóa không ảnh hưởng đến hình dạng cây LLRB",
      "Có tương ứng 1-1 duy nhất giữa mỗi cây 2-3 và một cây LLRB",
      "Chiều cao xấu nhất của LLRB chứa N nút là N/2",
      "Nút gốc của LLRB luôn phải có màu đỏ"
    ],
    answer: 1,
    explain: "Mỗi 3-node [a|b] trong cây 2-3 ánh xạ duy nhất thành 1 liên kết đỏ nghiêng trái b→a trong LLRB; gốc luôn có màu ĐEN và chiều cao tối đa là 2 log₂ N."
  },
  {
    id: "dq-p3-7", part: "p3", cat: "theory",
    sourceLabel: "COS226 Midterm f25 · Xoay cây LLRB",
    question: "Đúng hay Sai: Khi chèn một khóa mới vào cây BST Đỏ–Đen nghiêng trái (LLRB), có thể xảy ra chuỗi liên tiếp 2 (hoặc hơn) bước xoay trái (rotateLeft) mà KHÔNG có đổi màu hay xoay phải xen giữa.",
    options: ["Đúng", "Sai"],
    answer: 1,
    explain: "SAI! Khi nút đỏ đi lên, nếu nó ở con phải thì xoay trái đưa nó thành con trái (kết thúc xoay trái ở tầng đó); muốn đẩy đỏ lên cha tiếp theo bắt buộc phải qua flipColors()!"
  },
  {
    id: "dq-p3-8", part: "p3", cat: "apply",
    sourceLabel: "Chủ đề 3.3 · Xoay cây AVL",
    question: "Chèn lần lượt các khóa 10, 30, 20 vào một cây AVL ban đầu rỗng. Cây AVL kết quả sau khi tự cân bằng có nút gốc, con trái và con phải lần lượt là:",
    options: ["Gốc 10, trái null, phải 30", "Gốc 20, trái 10, phải 30", "Gốc 30, trái 20, phải 10", "Gốc 20, trái 30, phải 10"],
    answer: 1,
    explain: "Chèn 10 → 30 (phải 10) → 20 (trái 30) gây lệch RL tại 10 ⇒ xoay phải tại 30 rồi xoay trái tại 10 ⇒ gốc là 20, trái 10, phải 30!"
  },
  {
    id: "dq-p3-9", part: "p3", cat: "theory",
    sourceLabel: "Chủ đề 3.3 · Sắp xếp bằng Cây cân bằng",
    question: "Nếu ta chèn N khóa vào một cây Đỏ–Đen (hoặc AVL) rỗng rồi duyệt Inorder để lấy ra mảng kết quả, độ phức tạp thời gian trường hợp xấu nhất là:",
    options: ["Θ(N)", "Θ(N log N)", "Θ(N²)", "Θ(log N)"],
    answer: 1,
    explain: "Mỗi phép chèn vào cây cân bằng đảm bảo O(log N) worst-case ⇒ N lần chèn tốn O(N log N) + duyệt Inorder O(N) = Θ(N log N)!"
  },
  {
    id: "dq-p3-10", part: "p3", cat: "theory",
    sourceLabel: "Chủ đề 3.4 · Hàm băm chuỗi",
    question: "Hàm băm chuỗi hash = (256 * hash + s.charAt(i)) % 255 rất TỆ vì sao? (Sedgewick 3.4.23)",
    options: [
      "Vì nó chạy chậm hơn O(N)",
      "Vì 256 ≡ 1 (mod 255) nên hash chỉ bằng tổng mã ASCII mod 255 — mọi hoán vị chữ cái (như 'abc', 'cba', 'bac') đều băm trùng một chỗ!",
      "Vì 255 không phải số chẵn",
      "Vì nó trả về số âm"
    ],
    answer: 1,
    explain: "Do 256 mod 255 = 1, vòng lặp trở thành Σ s.charAt(i) mod 255, hoàn toàn phớt lờ thứ tự ký tự ⇒ đụng độ hàng loạt!"
  },
  {
    id: "dq-p3-11", part: "p3", cat: "theory",
    sourceLabel: "Chủ đề 3.4 · Xóa trong Linear Probing",
    question: "Khi xóa một khóa k khỏi bảng băm Linear Probing, vì sao KHÔNG ĐƯỢC chỉ đơn giản gán keys[i] = null?",
    options: [
      "Vì Java không cho gán null cho mảng",
      "Vì ô null mới tạo sẽ cắt đứt chuỗi dò tuyến tính khiến phép tìm kiếm các khóa phía sau trong cùng cụm báo sai là không tồn tại!",
      "Vì sẽ làm bảng băm tăng gấp đôi kích thước",
      "Vì làm sai hàm băm h(k)"
    ],
    answer: 1,
    explain: "Phép tìm kiếm Linear Probing dừng ngay khi gặp ô null đầu tiên ⇒ sau khi xóa ở ô i phải băm chèn lại (rehash) toàn bộ các khóa phía sau trong cùng cụm!"
  },
  {
    id: "dq-p3-12", part: "p3", cat: "apply",
    sourceLabel: "Đề CK1 UET 2024–2025 · Câu 5",
    question: "Chèn 11 khóa vào bảng băm kích thước M = 11 (đầy 100%, không resize). Giữa Separate Chaining và Linear Probing, phương pháp nào có hiệu năng trung bình tốt hơn?",
    options: [
      "Linear Probing tốt hơn vì không tốn con trỏ",
      "Separate Chaining tốt hơn hẳn vì Linear Probing khi đầy 100% bị dồn cụm toàn mảng (tìm kiếm thành O(N)), còn Separate Chaining chuỗi trung bình chỉ dài 1!",
      "Hai phương pháp hoàn toàn như nhau",
      "Cả hai đều không chèn đủ 11 khóa"
    ],
    answer: 1,
    explain: "Khi α = N/M = 1, Linear Probing bị tắc nghẽn nghiêm trọng (tìm kiếm không thấy phải quét hết cả M ô), còn Separate Chaining chỉ có độ dài trung bình 1 khóa/bucket!"
  },
  {
    id: "dq-p3-13", part: "p3", cat: "apply",
    sourceLabel: "COS226 Midterm f24 · Lớp Tournament",
    question: "Thiết kế lớp Tournament hỗ trợ insert(name, score), getScore(name), getLead() (trả về người điểm cao nhất) — TẤT CẢ đều phải O(log n) WORST-CASE và bộ nhớ O(n). Cần kết hợp cặp CTDL nào?",
    options: [
      "1 mảng chưa sắp xếp",
      "Cây Đỏ–Đen (TreeMap<String, Integer> tra điểm theo tên) + Max-Heap (hoặc 1 biến maxName/maxScore cập nhật khi insert!) — cả 3 hàm O(log n) / O(1) worst-case!",
      "Chỉ dùng 1 HashMap",
      "Chỉ dùng 1 Max-Heap"
    ],
    answer: 1,
    explain: "Vì Tournament không có hàm xóa hay giảm điểm, chỉ cần 1 Cây cân bằng (TreeMap) để getScore/insert trong O(log n) worst-case + lưu thêm 2 biến leaderName, leaderScore cập nhật O(1) mỗi khi insert (hoặc thêm MaxPQ)!"
  },
  {
    id: "dq-p3-14", part: "p3", cat: "apply",
    sourceLabel: "Chủ đề 3.4 · Bài tập Pairs (2-Sum hiệu K)",
    question: "Cho mảng N số nguyên phân biệt và số K > 0. Đếm số cặp (a, b) có |a − b| = K nhanh nhất trung bình bằng cách nào?",
    options: [
      "2 vòng for lồng nhau — O(N²)",
      "Đưa toàn bộ N số vào HashSet, sau đó với mỗi x kiểm tra xem (x + K) có trong HashSet không — O(N) trung bình!",
      "Dùng Selection Sort rồi tìm tuyến tính — O(N²)",
      "Dùng Binary Max-Heap — O(N²)"
    ],
    answer: 1,
    explain: "Đưa vào HashSet tốn O(N) trung bình; mỗi lần tra contains(x + K) tốn O(1) trung bình ⇒ tổng O(N)!"
  },
  {
    id: "dq-p3-15", part: "p3", cat: "theory",
    sourceLabel: "Chủ đề 3.4 · Ưu nhược Hash Table vs Balanced BST",
    question: "Bài toán cần lưu bảng điểm sinh viên và thường xuyên thực hiện truy vấn: 'Liệt kê tất cả sinh viên có điểm từ 8.0 đến 9.5 theo thứ tự tăng dần'. Nên chọn cấu trúc nào?",
    options: [
      "HashMap (Bảng băm) vì O(1)",
      "Cây tìm kiếm cân bằng (Red-Black Tree / AVL / TreeMap) vì hỗ trợ truy vấn khoảng range search O(log N + K) theo thứ tự!",
      "Stack",
      "Binary Max-Heap"
    ],
    answer: 1,
    explain: "Bảng băm làm mất hoàn toàn trật tự khóa nên không hỗ trợ range query hay min/max/floor hiệu quả; Cây tìm kiếm cân bằng xử lý cực tốt trong O(log N + K)!"
  },

  // ==================== PHẦN 4: ĐỒ THỊ, TOPO, MST & SHORTEST PATHS (15 CÂU) ====================
  {
    id: "dq-p4-1", part: "p4", cat: "theory",
    sourceLabel: "Chủ đề 4.1 · Số cạnh tối đa đồ thị",
    question: "Một đồ thị VÔ HƯỚNG đơn (không khuyên, không cạnh song song) có V đỉnh chứa tối đa bao nhiêu cạnh?",
    options: ["V − 1", "V(V − 1) / 2", "V(V − 1)", "V²"],
    answer: 1,
    explain: "Mỗi cạnh vô hướng là 1 cặp 2 đỉnh không phân biệt thứ tự ⇒ C(V, 2) = V(V − 1)/2. (Đồ thị có hướng đơn là V(V − 1), có khuyên là V².)"
  },
  {
    id: "dq-p4-2", part: "p4", cat: "complexity",
    sourceLabel: "Chủ đề 4.1 · So sánh 3 cách lưu đồ thị",
    question: "Nếu lưu đồ thị V đỉnh, E cạnh bằng MA TRẬN KỀ (Adjacency Matrix), độ phức tạp thời gian của việc duyệt toàn bộ đồ thị bằng BFS/DFS là bao nhiêu?",
    options: ["O(V + E)", "O(E)", "O(V²)", "O(V log E)"],
    answer: 2,
    explain: "Với mỗi đỉnh trong V đỉnh, ta phải quét trọn 1 hàng dài V ô trong ma trận kề để tìm các đỉnh kề ⇒ tổng V × V = O(V²) dù đồ thị rất thưa!"
  },
  {
    id: "dq-p4-3", part: "p4", cat: "theory",
    sourceLabel: "Bài tập tổng hợp · Đồ thị 2 phía (Bipartite)",
    question: "Một đồ thị vô hướng là đồ thị hai phía (bipartite — tô được bằng 2 màu sao cho không 2 đỉnh kề nào cùng màu) khi và chỉ khi:",
    options: [
      "Đồ thị không có chu trình nào",
      "Đồ thị không chứa chu trình độ dài LẺ",
      "Mọi đỉnh có bậc chẵn",
      "Số đỉnh là số chẵn"
    ],
    answer: 1,
    explain: "Định lý kinh điển: đồ thị là 2 phía ⇔ không có chu trình độ dài lẻ (kiểm tra bằng BFS/DFS tô 2 màu trong O(V + E))."
  },
  {
    id: "dq-p4-4", part: "p4", cat: "theory",
    sourceLabel: "Bài tập tổng hợp · Chu trình Euler",
    question: "Một đồ thị vô hướng liên thông có Chu trình Euler (đi qua MỌI CẠNH đúng 1 lần và quay về điểm xuất phát) khi và chỉ khi:",
    options: [
      "Mọi đỉnh đều có bậc LẺ",
      "Mọi đỉnh đều có bậc CHẴN",
      "Đồ thị là một cây",
      "Đồ thị đầy đủ"
    ],
    answer: 1,
    explain: "Mỗi lần đi qua một đỉnh cần 1 cạnh vào và 1 cạnh ra ⇒ mọi đỉnh phải có bậc chẵn! (Với đồ thị có hướng: liên thông và bậc vào == bậc ra ở mọi đỉnh.)"
  },
  {
    id: "dq-p4-5", part: "p4", cat: "theory",
    sourceLabel: "Bài tập tổng hợp · Sắp xếp Tô pô & BFS",
    question: "Chạy BFS từ đỉnh nguồn s rồi liệt kê các đỉnh theo khoảng cách distTo[] tăng dần có LUÔN tạo ra một thứ tự sắp xếp Tô pô hợp lệ trên DAG không?",
    options: [
      "Có, vì đỉnh ở gần s hơn luôn phải đứng trước",
      "Không! Ví dụ DAG {0→1, 1→2, 0→2}: cả 1 và 2 đều có dist = 1 nên xếp (0, 2, 1) sẽ vi phạm cạnh 1 → 2!",
      "Có, nếu số cạnh E < V",
      "Có, nếu đảo ngược thứ tự BFS"
    ],
    answer: 1,
    explain: "Bài tập tổng hợp câu 8: Hai đỉnh cùng khoảng cách BFS từ s vẫn có thể có cạnh có hướng nối giữa chúng ⇒ phải dùng DFS Reverse Postorder hoặc thuật toán Kahn!"
  },
  {
    id: "dq-p4-6", part: "p4", cat: "theory",
    sourceLabel: "Chủ đề 4.2 · SCC trên DAG",
    question: "Trong một đồ thị có hướng không có chu trình (DAG) gồm V đỉnh, có bao nhiêu Thành phần liên thông mạnh (Strongly Connected Components)?",
    options: ["1 thành phần", "Đúng V thành phần (mỗi đỉnh là 1 SCC riêng biệt)", "0 thành phần", "Phụ thuộc vào số cạnh E"],
    answer: 1,
    explain: "Sedgewick 4.2.15: Vì không có chu trình nên không thể có 2 đỉnh nào vừa đi từ u→v vừa quay về v→u ⇒ mỗi đỉnh tự tạo 1 SCC!"
  },
  {
    id: "dq-p4-7", part: "p4", cat: "theory",
    sourceLabel: "Chủ đề 4.3 · Tính chất MST",
    question: "Cho đồ thị vô hướng liên thông có các trọng số cạnh PHÂN BIỆT từng đôi một. Khẳng định nào sau đây SAI? (Sedgewick 4.3.12)",
    options: [
      "Cây bao trùm nhỏ nhất (MST) là duy nhất",
      "Cạnh có trọng số NHỎ NHẤT toàn đồ thị chắc chắn nằm trong MST",
      "Cạnh có trọng số LỚN NHẤT toàn đồ thị KHÔNG BAO GIỜ nằm trong MST",
      "Cạnh có trọng số lớn nhất của một chu trình bất kỳ không nằm trong MST"
    ],
    answer: 2,
    explain: "SAI ở C! Nếu cạnh lớn nhất toàn đồ thị là một CẦU (bridge — không thuộc bất kỳ chu trình nào, xóa đi là mất liên thông) thì nó BẮT BUỘC phải nằm trong MST!"
  },
  {
    id: "dq-p4-8", part: "p4", cat: "apply",
    sourceLabel: "Đề cương DSA_On_Thi.pdf · Chia k cụm dân cư",
    question: "Cho n nhà dân với tọa độ (x, y). Muốn chia thành k cụm sao cho khoảng cách nhỏ nhất giữa 2 nhà thuộc 2 cụm khác nhau là LỚN NHẤT, ta cải biên thuật toán nào?",
    options: [
      "Chạy Dijkstra dừng sau k bước",
      "Chạy Kruskal (sắp xếp cạnh tăng dần + Union-Find) và DỪNG LẠI khi số thành phần liên thông còn đúng k!",
      "Chạy BFS từ k đỉnh ngẫu nhiên",
      "Chạy Bellman-Ford"
    ],
    answer: 1,
    explain: "Ví dụ chuẩn trang 3–4 của DSA_On_Thi.pdf! Kruskal gộp dần các cặp gần nhất cho tới khi còn đúng k cụm ⇒ khoảng cách liên cụm nhỏ nhất chính là cạnh hợp lệ tiếp theo (cực đại hóa)!"
  },
  {
    id: "dq-p4-9", part: "p4", cat: "apply",
    sourceLabel: "Bài tập tổng hợp · Cây bao trùm LỚN NHẤT",
    question: "Làm thế nào để tìm Cây bao trùm LỚN NHẤT (Maximum Spanning Tree) của đồ thị có trọng số dương?",
    options: [
      "Đảo dấu tất cả trọng số cạnh (w → −w) hoặc sắp xếp cạnh giảm dần trong Kruskal, rồi chạy MST bình thường!",
      "Không thể dùng Kruskal hay Prim cho bài toán này",
      "Dùng BFS",
      "Dùng Dijkstra đảo dấu cạnh"
    ],
    answer: 0,
    explain: "Kruskal/Prim hoạt động chính xác với cả trọng số âm ⇒ chỉ cần đổi w → −w (hoặc dùng MaxPQ / sắp cạnh giảm dần)!"
  },
  {
    id: "dq-p4-10", part: "p4", cat: "apply",
    sourceLabel: "Bài tập tổng hợp · Đường đi DÀI NHẤT trên DAG",
    question: "Để tìm ĐƯỜNG ĐI DÀI NHẤT từ s đến t trên đồ thị có hướng không chu trình (DAG) có trọng số dương, cách làm tối ưu O(V + E) là:",
    options: [
      "Đảo dấu trọng số mọi cạnh (w → −w) rồi chạy Dijkstra",
      "Đảo dấu trọng số mọi cạnh (w → −w) rồi chạy Acyclic SP (Sắp xếp Tô pô + dãn cạnh) trong O(V + E)!",
      "Dùng BFS",
      "Chạy Kruskal"
    ],
    answer: 1,
    explain: "Đảo dấu tạo ra cạnh âm nên Dijkstra sẽ SAI! Trên DAG, Acyclic SP (Toposort + relax) vẫn chạy hoàn hảo với cạnh âm trong O(V + E)!"
  },
  {
    id: "dq-p4-11", part: "p4", cat: "theory",
    sourceLabel: "Chủ đề 4.4 · Dijkstra với cạnh âm",
    question: "Tại sao thuật toán Dijkstra có thể cho KẾT QUẢ SAI khi đồ thị chứa cạnh có trọng số âm?",
    options: [
      "Vì Priority Queue không lưu được số âm",
      "Vì Dijkstra giả định một khi đỉnh v được rút khỏi PQ thì distTo[v] đã tối ưu vĩnh viễn — nhưng cạnh âm ở phía sau có thể tạo đường vòng đi qua đỉnh khác rẻ hơn!",
      "Vì Dijkstra sẽ rơi vào vòng lặp vô hạn trên mọi đồ thị có cạnh âm",
      "Vì trọng số âm làm sai thứ tự tô pô"
    ],
    answer: 1,
    explain: "Tính tham lam của Dijkstra dựa trên giả thiết tổng trọng số chỉ tăng dần (w ≥ 0) khi đi thêm cạnh; một cạnh âm đi từ đỉnh xa hơn có thể kéo giảm khoảng cách của đỉnh đã chốt!"
  },
  {
    id: "dq-p4-12", part: "p4", cat: "apply",
    sourceLabel: "Bài tập tổng hợp · Trọng số nằm ở ĐỈNH",
    question: "Cho đồ thị có hướng với trọng số không âm đặt tại các ĐỈNH (chi phí đường đi = tổng trọng số các đỉnh đi qua). Làm sao đưa về Dijkstra chuẩn theo trọng số CẠNH?",
    options: [
      "Gán trọng số mỗi cạnh có hướng u → v bằng đúng trọng số của đỉnh đích v (rồi cộng thêm trọng số đỉnh xuất phát s vào kết quả)!",
      "Bỏ qua trọng số đỉnh và chạy BFS",
      "Gán trọng số mỗi cạnh bằng tích hai đỉnh",
      "Không thể quy đổi về bài toán trọng số cạnh"
    ],
    answer: 0,
    explain: "Bài tập tổng hợp câu 26: Mỗi khi bước qua cạnh u → v ta trả đúng chi phí đỉnh v ⇒ tổng chi phí đường đi từ s tới t = weight(s) + tổng trọng số các cạnh trên đường đi!"
  },
  {
    id: "dq-p4-13", part: "p4", cat: "apply",
    sourceLabel: "Bài tập tổng hợp · Đường đi ngắn nhất giữa 2 tập đỉnh S và T",
    question: "Cho đồ thị có hướng trọng số dương và hai tập đỉnh rời nhau S, T. Tìm đường đi ngắn nhất từ một đỉnh bất kỳ ∈ S tới một đỉnh bất kỳ ∈ T trong O(E log V) bằng cách nào?",
    options: [
      "Chạy Dijkstra cho từng cặp (s, t) — O(|S|·|T|·E log V)",
      "Đẩy toàn bộ đỉnh thuộc S vào MinPQ với distTo[s] = 0 (hoặc thêm đỉnh ảo nguồn nối tới S cạnh 0), chạy 1 lần Dijkstra và dừng ngay khi rút ra đỉnh đầu tiên thuộc T!",
      "Chạy Bellman-Ford",
      "Chạy Kruskal tìm MST rồi cắt cạnh"
    ],
    answer: 1,
    explain: "Multi-source Dijkstra chỉ chạy ĐÚNG 1 LẦN trong O(E log V); đỉnh đầu tiên thuộc T được rút khỏi MinPQ chính là đích gần S nhất!"
  },
  {
    id: "dq-p4-14", part: "p4", cat: "complexity",
    sourceLabel: "Chủ đề 4.4 · So sánh 3 thuật toán SP",
    question: "Sắp xếp độ phức tạp thời gian (từ nhanh nhất đến chậm nhất trên đồ thị thưa E = O(V)) của: (1) Acyclic SP (Toposort), (2) Dijkstra (Binary Heap), (3) Bellman–Ford:",
    options: [
      "(1) O(V+E) < (2) O(E log V) < (3) O(V·E)",
      "(2) < (1) < (3)",
      "(3) < (2) < (1)",
      "Cả ba đều bằng nhau"
    ],
    answer: 0,
    explain: "Acyclic SP tuyến tính O(V + E) là nhanh nhất (nhưng chỉ dùng cho DAG); Dijkstra O(E log V) (cần w ≥ 0); Bellman–Ford O(V·E) tổng quát nhất (xử lý được cạnh âm & chu trình âm)."
  },
  {
    id: "dq-p4-15", part: "p4", cat: "apply",
    sourceLabel: "Bài tập tổng hợp · Đường đi ngắn nhất lưới vuông N×N",
    question: "Cho lưới N×N ô chứa số nguyên dương, đi từ (0,0) đến (N−1, N−1). Nếu CHỈ ĐƯỢC đi sang phải hoặc xuống dưới, đồ thị tạo thành thuộc loại đặc biệt nào và giải nhanh nhất trong bao lâu?",
    options: [
      "Đồ thị vô hướng — phải dùng Dijkstra O(N² log N)",
      "DAG (có hướng không chu trình!) — giải bằng Toposort/Quy hoạch động chỉ tốn tuyến tính O(N²)!",
      "Đồ thị có chu trình âm — phải dùng Bellman-Ford",
      "Đồ thị đầy đủ — tốn O(N⁴)"
    ],
    answer: 1,
    explain: "Chỉ đi sang phải (j+1) hoặc xuống dưới (i+1) ⇒ tọa độ (i+j) tăng nghiêm ngặt ⇒ KHÔNG BAO GIỜ có chu trình (là DAG!) ⇒ DP / Acyclic SP giải gọn trong O(N²)!"
  }
];
