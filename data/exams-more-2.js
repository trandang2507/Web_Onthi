/* ============================================================================
   NGÂN HÀNG ĐỀ MỞ RỘNG (PHẦN 2): ĐỀ 05 & ĐỀ 06
   Mỗi đề chuẩn 60 phút · 50:50 · Tổng 10.0 điểm:
   - Trắc nghiệm (5.0đ): 8 Chọn 1 (2.0đ) + 4 Chọn nhiều (2.0đ) + 4 Đúng/Sai (1.0đ)
   - Tự luận (5.0đ): 4 ĐSQH (2.5đ) + 4 SQL (2.5đ)
   ============================================================================ */

window.EXAMS_DATA = window.EXAMS_DATA || [];

window.EXAMS_DATA.push(
  // ==========================================================================
  // ĐỀ SỐ 05: QUẢN LÝ ĐỘI TÀU / CẢNG (ĐSQH) + CLASSICMODELS TỔNG HỢP (SQL)
  // ==========================================================================
  {
    id: "de-5",
    featured: false,
    badge: "Đề chuẩn #5 · EER, Outer Join & BCNF",
    title: "Đề Thi Thử Số 05 — Chuyên EER (8A–8D), Phép Nối Ngoài & Dạng Chuẩn BCNF",
    subtitle: "CSDL tự luận: QUẢN LÝ ĐỘI TÀU & CẢNG (ĐSQH) & classicmodels BT bổ sung (SQL)",
    durationMinutes: 60,
    description:
      "Đánh mạnh vào các câu trắc nghiệm phân loại điểm 9–10: quy tắc chuyển EER (8A–8D, lớp con chung), phép nối ngoài ⟕/⟖/⟗, LIMIT 0-based vs SUBSTRING 1-based, nhận diện PTH trên bảng dữ liệu thật, và BCNF.",
    specs: [
      "Thời gian: 60 phút · Tổng 10.0 điểm",
      "Trắc nghiệm (5.0đ): 8 Chọn 1 (2.0đ) · 4 Chọn nhiều (2.0đ) · 4 Đúng/Sai (1.0đ)",
      "Tự luận (5.0đ): 4 câu ĐSQH Đội Tàu & Cảng (2.5đ) · 4 câu SQL classicmodels khó (2.5đ)",
      "Chứa các bài tập bổ sung nâng cao ở Slide 24–25 Thực hành 4"
    ],
    raSchemaHtml: `
      <p style="margin:0.35rem 0;"><strong>Cho lược đồ CSDL QUẢN LÝ ĐỘI TÀU &amp; CẢNG (Slide 53 Chương 3.1):</strong></p>
      <ul style="margin:0.25rem 0;padding-left:1.25rem;font-family:var(--font-mono);font-size:0.88rem;">
        <li>LOAI_TAU(<span class="pk">Loai</span>, TrongTai, ThanTau)</li>
        <li>TAU(<span class="pk">TenTau</span>, ChuTau, <span class="fk">Loai</span>)</li>
        <li>CANG(<span class="pk">TenCang</span>, QuocGia, Bien)</li>
        <li>GHE_CANG(<span class="pk"><span class="fk">TenTau</span>, <span class="fk">TenCang</span>, NgayDen</span>, NgayDi)</li>
      </ul>
    `,
    sqlSchemaHtml: `
      <p style="margin:0.35rem 0;"><strong>Cho lược đồ CSDL <code>classicmodels</code> (MySQL 8):</strong></p>
      <ul style="margin:0.25rem 0;padding-left:1.25rem;font-family:var(--font-mono);font-size:0.88rem;">
        <li>customers(<span class="pk">customerNumber</span>, customerName, country, <span class="fk">salesRepEmployeeNumber</span>, creditLimit)</li>
        <li>orders(<span class="pk">orderNumber</span>, orderDate, requiredDate, shippedDate, status, <span class="fk">customerNumber</span>)</li>
        <li>orderdetails(<span class="pk"><span class="fk">orderNumber</span>, <span class="fk">productCode</span></span>, quantityOrdered, priceEach)</li>
        <li>products(<span class="pk">productCode</span>, productName, <span class="fk">productLine</span>, quantityInStock, buyPrice, MSRP)</li>
      </ul>
    `,
    objective: [
      // --- 8 SINGLE CHOICE (2.0đ) ---
      {
        id: "d5-q1",
        code: "Câu 1",
        type: "single",
        chapter: "Chương 3.1 (EER)",
        points: 0.25,
        prompt: "Trong chuyển đổi mô hình EER (Slide 46–51 Chương 3.1), khi mối quan hệ chuyên biệt hóa có ràng buộc RỜI NHAU (Disjoint) và BỘ PHẬN (Partial — tức có cá thể lớp cha không thuộc lớp con nào), những lựa chọn nào áp dụng được?",
        options: [
          "Chỉ dùng được lựa chọn 8B (chỉ tạo bảng cho các lớp con, bỏ bảng lớp cha)",
          "Chỉ dùng được lựa chọn 8A (bảng cha + bảng cho từng lớp con) hoặc 8C (gộp 1 bảng với 1 cột phân loại)",
          "Chỉ dùng được lựa chọn 8D (1 bảng với nhiều cột cờ boolean)",
          "Không thể chuyển sang mô hình quan hệ"
        ],
        answer: 1,
        explain: "Lựa chọn 8B bắt buộc ràng buộc Toàn bộ (Total) và Rời nhau (Disjoint) vì nếu Partial sẽ mất các cá thể chỉ thuộc lớp cha! Với Partial + Disjoint, ta dùng 8A (luôn đúng) hoặc 8C (1 cột type cho phép NULL hoặc giá trị mặc định)."
      },
      {
        id: "d5-q2",
        code: "Câu 2",
        type: "single",
        chapter: "Chương 3.1 (EER)",
        points: 0.25,
        prompt: "Khi chuyển một LỚP CON CHUNG (Shared Subclass — đa kế thừa từ nhiều lớp cha có CÙNG khóa chính, ví dụ SINHVIEN_TROGIANG kế thừa từ NHANVIEN và SINHVIEN cùng khóa MaSo) sang quan hệ theo Slide 52 Chương 3.1, cách làm chuẩn là:",
        options: [
          "Không tạo bảng cho lớp con chung, chỉ copy thuộc tính về một lớp cha tùy chọn",
          "Áp dụng được mọi lựa chọn 8A–8D (phổ biến là 8A: tạo bảng riêng cho lớp con chung có khóa chính cũng là khóa ngoại tham chiếu các lớp cha)",
          "Tạo một khóa thay thế mới và cấm dùng khóa ngoại",
          "Xóa hết các lớp cha và chỉ giữ lớp con chung"
        ],
        answer: 1,
        explain: "Slide 52 Chương 3.1: với lớp con chung (có cùng khóa ở các lớp cha), mọi lựa chọn 8A–8D đều áp dụng được tùy ràng buộc; cách chuẩn 8A tạo bảng lớp con chung dùng chung khóa chính đó làm khóa ngoại trỏ về các lớp cha."
      },
      {
        id: "d5-q3",
        code: "Câu 3",
        type: "single",
        chapter: "MySQL (TH2)",
        points: 0.25,
        prompt: "Trong MySQL, câu lệnh SELECT * FROM products ORDER BY buyPrice DESC LIMIT 10, 10; sẽ trả về những dòng nào của kết quả đã sắp xếp?",
        options: [
          "10 dòng đầu tiên (từ dòng thứ 1 đến dòng thứ 10)",
          "10 dòng tiếp theo, bắt đầu từ dòng thứ 11 đến dòng thứ 20",
          "11 dòng, từ dòng thứ 10 đến dòng thứ 20",
          "Báo lỗi cú pháp vì LIMIT chỉ nhận 1 tham số"
        ],
        answer: 1,
        explain: "Slide 20–22 Thực hành 2: LIMIT offset, count tính offset bắt đầu từ 0! Vậy LIMIT 10, 10 bỏ qua 10 dòng đầu (index 0..9) và lấy 10 dòng tiếp theo (dòng thứ 11 đến 20)."
      },
      {
        id: "d5-q4",
        code: "Câu 4",
        type: "single",
        chapter: "MySQL (TH4)",
        points: 0.25,
        prompt: "Cho truy vấn con (SELECT x FROM T) trả về tập giá trị {10, 20, 30}. Biểu thức điều kiện `val > ANY (SELECT x FROM T)` tương đương với điều kiện nào?",
        options: [
          "val > 30 (lớn hơn giá trị lớn nhất)",
          "val > 10 (lớn hơn ít nhất một giá trị, tức lớn hơn MIN)",
          "val = 10 OR val = 20 OR val = 30",
          "val > 20 (lớn hơn giá trị trung bình)"
        ],
        answer: 1,
        explain: "Slide 15 Thực hành 4: `> ANY` nghĩa là lớn hơn ÍT NHẤT MỘT phần tử trong tập ⇒ tương đương lớn hơn MIN (`val > 10`). Ngược lại, `> ALL` nghĩa là lớn hơn MỌI phần tử ⇒ tương đương lớn hơn MAX (`val > 30`)."
      },
      {
        id: "d5-q5",
        code: "Câu 5",
        type: "single",
        chapter: "MySQL (TH2)",
        points: 0.25,
        prompt: "Hàm MySQL nào trả về SỐ NGÀY chênh lệch giữa ngày giao hàng shippedDate và ngày đặt hàng orderDate (Slide 51–52 Thực hành 2)?",
        options: [
          "TIMEDIFF(shippedDate, orderDate)",
          "DATEDIFF(shippedDate, orderDate)",
          "DAYDIFF(shippedDate, orderDate)",
          "ADDDATE(shippedDate, orderDate)"
        ],
        answer: 1,
        explain: "DATEDIFF(expr1, expr2) tính số ngày = expr1 − expr2 (ví dụ DATEDIFF('2005-05-10', '2005-05-01') = 9). Còn ADDDATE(date, INTERVAL n DAY) dùng để cộng ngày."
      },
      {
        id: "d5-q6",
        code: "Câu 6",
        type: "single",
        chapter: "Chương 4",
        points: 0.25,
        prompt: "Cho lược đồ R(A, B, C, D, E) với tập PTH F = { AB → CDE, C → D } (Bài tập 12b Slide 87 Chương 4, giả sử thuộc tính nguyên tố). Dạng chuẩn CAO NHẤT mà R đạt được là:",
        options: [
          "Chỉ đạt 1NF",
          "2NF (không đạt 3NF)",
          "3NF (không đạt BCNF)",
          "BCNF"
        ],
        answer: 1,
        explain: "Khóa duy nhất là AB (AB⁺ = ABCDE). Tập con thực sự của khóa là {A} và {B} có A⁺ = {A}, B⁺ = {B} nên KHÔNG có phụ thuộc bộ phận ⇒ đạt 2NF. Tuy nhiên C → D có C không phải siêu khóa và D là thuộc tính không khóa ⇒ vi phạm 3NF! Vậy cao nhất là 2NF."
      },
      {
        id: "d5-q7",
        code: "Câu 7",
        type: "single",
        chapter: "Chương 4",
        points: 0.25,
        prompt: "Cho lược đồ R(A, B, C, D, E, G, H) với F = { ABC → DEGH, D → A, E → C } (Slide 86 Chương 4). Kết luận nào ĐÚNG về các khóa dự tuyển và dạng chuẩn cao nhất của R?",
        options: [
          "Có 1 khóa duy nhất ABC; đạt BCNF",
          "Có 2 khóa ABC, BCD; chỉ đạt 2NF",
          "Có 4 khóa dự tuyển: ABC, ABE, BCD, BDE; đạt 3NF nhưng KHÔNG đạt BCNF",
          "Có 4 khóa dự tuyển: ABC, ABE, BCD, BDE; đạt BCNF"
        ],
        answer: 2,
        explain: "Nguồn = {B}, Trung gian = {A,C,D,E}. Thử ghép 2 thuộc tính trung gian với B ta được đúng 4 khóa: ABC, ABE, BCD, BDE ⇒ thuộc tính khóa = {A,B,C,D,E}. Xét D→A và E→C: vế phải (A, C) đều là thuộc tính khóa nên đạt 3NF, nhưng vế trái (D, E) không là siêu khóa nên KHÔNG đạt BCNF!"
      },
      {
        id: "d5-q8",
        code: "Câu 8",
        type: "single",
        chapter: "Chương 4",
        points: 0.25,
        prompt: "Cho thể hiện bảng R(A, B, C) gồm 4 bộ: (1, 2, 5), (1, 3, 5), (2, 2, 6), (3, 4, 6). Phụ thuộc hàm nào sau đây KHÔNG BỊ VI PHẠM trên thể hiện bảng này?",
        options: [
          "A → B",
          "A → C",
          "B → C",
          "C → A"
        ],
        answer: 1,
        explain: "Kiểm từng cặp: A→B sai vì (1,2) và (1,3); B→C sai vì (2,5) và (2,6); C→A sai vì (6→2) và (6→3). Chỉ có A→C thỏa trên cả 4 dòng: 1→5, 1→5, 2→6, 3→6!"
      },

      // --- 4 MULTI-SELECT (2.0đ) ---
      {
        id: "d5-q9",
        code: "Câu 9",
        type: "multi",
        chapter: "Chương 3.1 (EER)",
        points: 0.5,
        prompt: "Những phát biểu nào ĐÚNG về các quy tắc chuyển đổi mô hình EER (lựa chọn 8A, 8B, 8C, 8D và Kiểu hợp/Category ở Slide 46–54 Chương 3.1)?",
        options: [
          "Lựa chọn 8A áp dụng được cho MỌI loại chuyên biệt hóa (Total/Partial, Disjoint/Overlapping)",
          "Lựa chọn 8B chỉ áp dụng khi ràng buộc là Toàn bộ (Total) và Rời nhau (Disjoint)",
          "Lựa chọn 8D dùng nhiều thuộc tính cờ (flag) dạng boolean nên xử lý được trường hợp Giao nhau (Overlapping)",
          "Khi chuyển Kiểu hợp (Union/Category) mà các lớp cha có khóa chính KHÁC kiểu nhau, phải tạo một khóa thay thế (surrogate key) cho bảng kiểu hợp và đưa làm khóa ngoại về các lớp cha"
        ],
        answer: [0, 1, 2, 3],
        explain: "Cả 4 phát biểu đều chuẩn xác tuyệt đối theo Slide 46–54 Chương 3.1! Học thuộc 4 dòng này là ăn trọn mọi câu trắc nghiệm EER."
      },
      {
        id: "d5-q10",
        code: "Câu 10",
        type: "multi",
        chapter: "Chương 3.2",
        points: 0.5,
        prompt: "Những tính chất nào ĐÚNG với các phép Nối ngoài (Outer Join: ⟕, ⟖, ⟗) giữa hai quan hệ R và S?",
        options: [
          "R ⟕_θ S luôn có số bộ LỚN HƠN HOẶC BẰNG số bộ của R (|R ⟕ S| ≥ |R|)",
          "R ⟕_θ S tương đương (cùng tập bộ, chỉ khác thứ tự cột) với S ⟖_θ R",
          "Trong R ⟕_θ S, các bộ của R không khớp với bất kỳ bộ nào của S vẫn được giữ lại và điền NULL vào các thuộc tính của S",
          "R ⟗_θ S luôn cho số bộ bằng |R| × |S|"
        ],
        answer: [0, 1, 2],
        explain: "A, B, C đúng! D sai: nối ngoài đầy đủ R ⟗ S chỉ giữ các cặp khớp + các bộ lẻ của R + các bộ lẻ của S (không phải tích Đề-các |R|×|S|)."
      },
      {
        id: "d5-q11",
        code: "Câu 11",
        type: "multi",
        chapter: "MySQL (TH2–TH3)",
        points: 0.5,
        prompt: "Chọn TẤT CẢ các phát biểu ĐÚNG về thứ tự ưu tiên, phân trang và hàm chuỗi trong MySQL:",
        options: [
          "Hàm SUBSTRING('DATABASE', 0, 4) trả về chuỗi 'DATA' vì MySQL đánh chỉ số ký tự từ 0",
          "Mệnh đề LIMIT 10, 10 bắt đầu lấy từ dòng thứ 10 của bảng kết quả đã sắp xếp",
          "Trong mệnh đề WHERE, toán tử OR có độ ưu tiên cao hơn toán tử AND",
          "Hàm REPLACE() trong MySQL mặc định KHÔNG phân biệt chữ hoa và chữ thường giống toán tử LIKE"
        ],
        answer: [],
        explain: "KHÔNG CÓ ĐÁP ÁN NÀO ĐÚNG (0/4)! • (A) Sai: SUBSTRING đánh chỉ số từ 1, không phải 0. • (B) Sai: LIMIT offset tính từ 0 nên LIMIT 10, 10 bỏ qua 10 dòng đầu và lấy từ dòng thứ 11! • (C) Sai: AND ưu tiên hơn OR. • (D) Sai: REPLACE() CÓ phân biệt hoa/thường, khác với LIKE mặc định!"
      },
      {
        id: "d5-q12",
        code: "Câu 12",
        type: "multi",
        chapter: "Chương 4",
        points: 0.5,
        prompt: "So sánh giữa chuẩn hóa 3NF và BCNF, những khẳng định nào sau đây là ĐÚNG?",
        options: [
          "Mọi lược đồ đạt BCNF thì chắc chắn đạt 3NF, 2NF và 1NF",
          "Mọi lược đồ đạt 3NF thì chắc chắn đạt BCNF",
          "Tách về 3NF luôn đảm bảo ĐỒNG THỜI kết nối không mất thông tin và bảo toàn phụ thuộc hàm",
          "Tách về BCNF luôn đảm bảo kết nối không mất thông tin, nhưng đôi khi KHÔNG bảo toàn được mọi phụ thuộc hàm"
        ],
        answer: [0, 2, 3],
        explain: "A, C, D là 3 định lý vàng của Chương 4! B sai — ví dụ phản chứng kinh điển: R(A,B,C) với F = {AB→C, C→B} đạt 3NF nhưng không đạt BCNF."
      },

      // --- 4 TRUE / FALSE (1.0đ) ---
      {
        id: "d5-q13",
        code: "Câu 13",
        type: "tf",
        chapter: "MySQL (TH2)",
        points: 0.25,
        prompt: "Trong MySQL, hàm SUBSTRING('DATABASE', 1, 4) đánh chỉ số ký tự đầu tiên bắt đầu từ 1 (nên trả về 'DATA'), khác với offset của LIMIT bắt đầu từ 0.",
        answer: true,
        explain: "ĐÚNG! Đây là bẫy kinh điển: các hàm chuỗi MySQL như SUBSTRING / LOCATE đánh chỉ số từ 1, còn LIMIT offset đánh từ 0."
      },
      {
        id: "d5-q14",
        code: "Câu 14",
        type: "tf",
        chapter: "Chương 3.2",
        points: 0.25,
        prompt: "Nếu hai quan hệ R và S KHÔNG có bất kỳ thuộc tính nào cùng tên, thì phép nối tự nhiên R * S sẽ cho kết quả trùng với tích Đề-các R × S.",
        answer: true,
        explain: "ĐÚNG! (Slide Chương 3.2). Khi tập thuộc tính chung R ∩ S = ∅, điều kiện bằng trên thuộc tính chung luôn đúng ⇒ R * S = R × S."
      },
      {
        id: "d5-q15",
        code: "Câu 15",
        type: "tf",
        chapter: "Chương 4",
        points: 0.25,
        prompt: "Mọi lược đồ quan hệ chỉ gồm ĐÚNG 2 thuộc tính R(A, B) ở dạng chuẩn 1NF thì chắc chắn đạt BCNF với mọi tập phụ thuộc hàm F.",
        answer: true,
        explain: "ĐÚNG! Với 2 thuộc tính A, B chỉ có tối đa 2 PTH không tầm thường là A→B và B→A: (1) không có cái nào ⇒ khóa AB, đạt BCNF; (2) chỉ A→B ⇒ khóa A, đạt BCNF; (3) chỉ B→A ⇒ khóa B, đạt BCNF; (4) cả hai ⇒ khóa A và B, đạt BCNF!"
      },
      {
        id: "d5-q16",
        code: "Câu 16",
        type: "tf",
        chapter: "MySQL (TH2)",
        points: 0.25,
        prompt: "Trong mệnh đề WHERE của SQL, phép toán OR có độ ưu tiên cao hơn AND nên `WHERE a = 1 OR b = 2 AND c = 3` tương đương `WHERE (a = 1 OR b = 2) AND c = 3`.",
        answer: false,
        explain: "SAI! Thứ tự ưu tiên là NOT > AND > OR. Do đó `a = 1 OR b = 2 AND c = 3` hiểu là `a = 1 OR (b = 2 AND c = 3)`. Khi kết hợp AND/OR luôn viết ngoặc tròn rõ ràng!"
      }
    ],
    essay: [
      // --- 4 RA ESSAYS (2.5đ) ---
      {
        id: "d5-ra1",
        code: "ĐSQH 1",
        type: "ra",
        points: 0.5,
        prompt: "Cho biết tên tàu (TenTau) và chủ tàu (ChuTau) của các tàu thuộc loại có trọng tải trên 50000 (TrongTai > 50000) và thân tàu bằng 'Thép' (ThanTau = 'Thép').",
        keywords: ["π", "σ", "TAU", "LOAI_TAU", "TrongTai"],
        modelAnswer: `B1 ← σ_(TrongTai > 50000 ∧ ThanTau = 'Thép')(LOAI_TAU)\nKQ ← π_(TenTau, ChuTau)(TAU ⋈_(TAU.Loai = B1.Loai) B1)\n\n-- (Hoặc dùng nối tự nhiên vì Loai cùng tên và không trùng cột khác: π_(TenTau, ChuTau)(TAU * B1))`,
        note: "Lọc trên LOAI_TAU trước rồi mới nối với TAU giúp biểu thức cực gọn và tối ưu. Nối tự nhiên * dùng được vì 2 bảng chỉ chung đúng 1 cột Loai.",
        rubric: [
          { text: "Lọc đúng điều kiện TrongTai > 50000 ∧ ThanTau = 'Thép' trên LOAI_TAU", pts: 0.2 },
          { text: "Nối đúng TAU với kết quả theo cột Loai", pts: 0.2 },
          { text: "Chiếu đúng 2 cột TenTau, ChuTau", pts: 0.1 }
        ]
      },
      {
        id: "d5-ra2",
        code: "ĐSQH 2",
        type: "ra",
        points: 0.5,
        prompt: "Liệt kê tên tàu (TenTau), chủ tàu (ChuTau) của TẤT CẢ các tàu trong hệ thống kèm theo tên cảng (TenCang) mà tàu đó đã từng ghé (nếu tàu chưa từng ghé cảng nào thì cột TenCang để NULL).",
        keywords: ["π", "⟕", "TAU", "GHE_CANG", "TenCang"],
        modelAnswer: `KQ ← π_(TenTau, ChuTau, TenCang)(TAU ⟕_(TAU.TenTau = GHE_CANG.TenTau) GHE_CANG)`,
        note: "Nhận diện từ khóa 'TẤT CẢ các tàu... nếu chưa ghé thì để NULL' ⇒ bắt buộc dùng NỐI NGOÀI TRÁI (⟕), đặt bảng TAU ở bên trái!",
        rubric: [
          { text: "Dùng đúng phép nối ngoài trái (⟕) đặt TAU ở bên trái và GHE_CANG ở bên phải", pts: 0.35 },
          { text: "Chiếu đúng 3 cột TenTau, ChuTau, TenCang", pts: 0.15 }
        ]
      },
      {
        id: "d5-ra3",
        code: "ĐSQH 3",
        type: "ra",
        points: 0.75,
        prompt: "Tìm tên tàu (TenTau) và chủ tàu (ChuTau) của những tàu CHƯA TỪNG ghé bất kỳ cảng nào ở quốc gia 'Nhật Bản'.",
        keywords: ["−", "π", "σ", "CANG", "GHE_CANG"],
        modelAnswer: `B1 ← π_(TenCang)(σ_(QuocGia = 'Nhật Bản')(CANG))\nB2 ← π_(TenTau)(GHE_CANG ⋈_(GHE_CANG.TenCang = B1.TenCang) B1)\nB3 ← π_(TenTau)(TAU) − B2\nKQ ← π_(TenTau, ChuTau)(B3 ⋈_(B3.TenTau = TAU.TenTau) TAU)`,
        note: "Tuyệt đối KHÔNG lọc σ_(QuocGia ≠ 'Nhật Bản')(GHE_CANG ⋈ CANG), vì tàu ghé cả Việt Nam lẫn Nhật Bản vẫn lọt qua! Bắt buộc dùng phép trừ (tất cả tàu − tàu đã từng ghé Nhật Bản).",
        rubric: [
          { text: "Tìm đúng tập cảng ở 'Nhật Bản' và tập TenTau đã từng ghé ít nhất 1 cảng đó (B1, B2)", pts: 0.3 },
          { text: "Dùng đúng phép trừ π_(TenTau)(TAU) − B2 (đảm bảo khả hợp 1 cột TenTau)", pts: 0.3 },
          { text: "Nối lại TAU để lấy đủ TenTau, ChuTau", pts: 0.15 }
        ]
      },
      {
        id: "d5-ra4",
        code: "ĐSQH 4",
        type: "ra",
        points: 0.75,
        prompt: "Tìm tên tàu (TenTau) và chủ tàu (ChuTau) của những tàu đã từng ghé TẤT CẢ các cảng thuộc quốc gia 'Việt Nam'.",
        keywords: ["÷", "π", "σ", "CANG", "GHE_CANG"],
        modelAnswer: `CangVN ← π_(TenCang)(σ_(QuocGia = 'Việt Nam')(CANG))\nTauCang ← π_(TenTau, TenCang)(GHE_CANG)\nTauDu ← TauCang ÷ CangVN\nKQ ← π_(TenTau, ChuTau)(TauDu ⋈_(TauDu.TenTau = TAU.TenTau) TAU)`,
        note: "Bẫy kinh điển của phép chia: GHE_CANG có 4 cột (TenTau, TenCang, NgayDen, NgayDi) — PHẢI chiếu bỏ NgayDen và NgayDi trước khi chia (chỉ giữ đúng 2 cột TenTau, TenCang)!",
        rubric: [
          { text: "Tạo đúng tập số chia CangVN = π_(TenCang)(σ_(QuocGia = 'Việt Nam')(CANG))", pts: 0.2 },
          { text: "Chiếu đúng bảng bị chia chỉ còn 2 cột π_(TenTau, TenCang)(GHE_CANG) (bỏ NgayDen, NgayDi)", pts: 0.25 },
          { text: "Thực hiện phép chia ÷ và nối lại TAU để chiếu TenTau, ChuTau", pts: 0.3 }
        ]
      },

      // --- 4 SQL ESSAYS (2.5đ — classicmodels BT bổ sung Slide 24–25 TH4) ---
      {
        id: "d5-sql1",
        code: "SQL 1",
        type: "sql",
        points: 0.5,
        prompt: "Đưa ra danh sách các đơn hàng (orderNumber, orderDate, status, customerNumber) được đặt trong THÁNG GẦN NHẤT có phát sinh đơn hàng của hệ thống (tức trùng cả năm và tháng với ngày đặt hàng lớn nhất trong bảng orders).",
        keywords: ["YEAR", "MONTH", "MAX", "orderDate", "orders"],
        modelAnswer: `SELECT orderNumber, orderDate, status, customerNumber\nFROM orders\nWHERE YEAR(orderDate) = (SELECT YEAR(MAX(orderDate)) FROM orders)\n  AND MONTH(orderDate) = (SELECT MONTH(MAX(orderDate)) FROM orders);\n\n-- Hoặc gọn bằng DATE_FORMAT:\n-- WHERE DATE_FORMAT(orderDate, '%Y-%m') = (SELECT DATE_FORMAT(MAX(orderDate), '%Y-%m') FROM orders);`,
        note: "Bài tập 2 Slide 22 Thực hành 4! Bẫy hay gặp: chỉ so sánh MONTH(orderDate) mà quên YEAR(orderDate) sẽ lấy nhầm cả tháng đó của các năm trước!",
        rubric: [
          { text: "Tìm đúng ngày đặt hàng mới nhất bằng SELECT MAX(orderDate) FROM orders", pts: 0.2 },
          { text: "So sánh đồng thời cả YEAR và MONTH (hoặc DATE_FORMAT '%Y-%m')", pts: 0.25 },
          { text: "Chọn đủ 4 cột orderNumber, orderDate, status, customerNumber", pts: 0.05 }
        ]
      },
      {
        id: "d5-sql2",
        code: "SQL 2",
        type: "sql",
        points: 0.5,
        prompt: "Tìm những khách hàng (customerNumber, customerName) đã từng đặt ít nhất một sản phẩm có giá bán (priceEach) LỚN HƠN giá bán trung bình của tất cả các dòng sản phẩm mà CHÍNH KHÁCH HÀNG ĐÓ đã đặt. (Không lặp lại cùng một khách hàng).",
        keywords: ["DISTINCT", "AVG", "priceEach", "orderdetails", "orders"],
        modelAnswer: `SELECT DISTINCT c.customerNumber, c.customerName\nFROM customers c\nINNER JOIN orders o ON c.customerNumber = o.customerNumber\nINNER JOIN orderdetails od ON o.orderNumber = od.orderNumber\nWHERE od.priceEach > (\n    SELECT AVG(od2.priceEach)\n    FROM orders o2\n    INNER JOIN orderdetails od2 ON o2.orderNumber = od2.orderNumber\n    WHERE o2.customerNumber = c.customerNumber\n);`,
        note: "Bài tập bổ sung 4 Slide 24 Thực hành 4! Nhớ dùng DISTINCT vì một khách có thể có nhiều sản phẩm vượt mức TB của chính mình.",
        rubric: [
          { text: "Nối đúng 3 bảng customers – orders – orderdetails và có DISTINCT tránh trùng khách", pts: 0.15 },
          { text: "Viết đúng subquery tương quan (hoặc bảng dẫn xuất theo customerNumber) tính AVG(priceEach) của chính khách đó", pts: 0.25 },
          { text: "So sánh đúng od.priceEach > (...)", pts: 0.1 }
        ]
      },
      {
        id: "d5-sql3",
        code: "SQL 3",
        type: "sql",
        points: 0.75,
        prompt: "Tính TỈ LỆ tổng số lượng sản phẩm bán được trong năm 2003 so với năm 2004 cho từng sản phẩm (chỉ lấy các sản phẩm có phát sinh bán trong năm 2004 để tránh chia cho 0). Hiển thị: productCode, productName, qty2003, qty2004, ratio_2003_2004.",
        keywords: ["SUM", "2003", "2004", "GROUP BY", "HAVING"],
        modelAnswer: `-- Cách 1 (Gọn nhất bằng SUM(IF) + HAVING):\nSELECT p.productCode,\n       p.productName,\n       SUM(IF(YEAR(o.orderDate) = 2003, od.quantityOrdered, 0)) AS qty2003,\n       SUM(IF(YEAR(o.orderDate) = 2004, od.quantityOrdered, 0)) AS qty2004,\n       SUM(IF(YEAR(o.orderDate) = 2003, od.quantityOrdered, 0)) /\n       SUM(IF(YEAR(o.orderDate) = 2004, od.quantityOrdered, 0)) AS ratio_2003_2004\nFROM products p\nINNER JOIN orderdetails od ON p.productCode = od.productCode\nINNER JOIN orders o ON od.orderNumber = o.orderNumber\nWHERE YEAR(o.orderDate) IN (2003, 2004)\nGROUP BY p.productCode, p.productName\nHAVING SUM(IF(YEAR(o.orderDate) = 2004, od.quantityOrdered, 0)) > 0;\n\n-- Cách 2: Tạo 2 bảng dẫn xuất t2003 và t2004 rồi JOIN theo productCode cũng hoàn toàn đúng!`,
        note: "Bài tập bổ sung 5 Slide 25 Thực hành 4! Dùng SUM(IF(...)) giúp chỉ cần quét bảng 1 lần, khỏi viết 2 bảng dẫn xuất dài dòng; còn dùng 2 bảng dẫn xuất thì nhớ đặt bí danh cho cả 2 bảng.",
        rubric: [
          { text: "Nối đúng products – orderdetails – orders", pts: 0.15 },
          { text: "Tính đúng tổng số lượng năm 2003 (qty2003) và năm 2004 (qty2004) cho từng sản phẩm", pts: 0.3 },
          { text: "Tính đúng tỉ lệ qty2003 / qty2004 và lọc bỏ trường hợp qty2004 = 0 (HAVING > 0 hoặc INNER JOIN t2004)", pts: 0.3 }
        ]
      },
      {
        id: "d5-sql4",
        code: "SQL 4",
        type: "sql",
        points: 0.75,
        prompt: "Tìm các sản phẩm (productCode, productName, productLine) thỏa mãn ĐỒNG THỜI 3 điều kiện: (1) xuất hiện trong hơn 25 hóa đơn khác nhau, (2) mức chênh lệch trung bình (priceEach − buyPrice) > 30, và (3) có giá nhập (buyPrice) NHỎ HƠN giá bán lẻ đề xuất trung bình (AVG(MSRP)) của tất cả các sản phẩm CÙNG productLine.",
        keywords: ["COUNT", "AVG", "buyPrice", "MSRP", "HAVING"],
        modelAnswer: `SELECT p.productCode, p.productName, p.productLine\nFROM products p\nINNER JOIN orderdetails od ON p.productCode = od.productCode\nWHERE p.buyPrice < (\n    SELECT AVG(p2.MSRP)\n    FROM products p2\n    WHERE p2.productLine = p.productLine\n)\nGROUP BY p.productCode, p.productName, p.productLine\nHAVING COUNT(DISTINCT od.orderNumber) > 25\n   AND AVG(od.priceEach - p.buyPrice) > 30;`,
        note: "Bài tập bổ sung 6 Slide 25 Thực hành 4! Rất hay vì phối hợp đủ cả WHERE (subquery tương quan cho điều kiện 3) lẫn GROUP BY + HAVING (cho điều kiện 1 và 2).",
        rubric: [
          { text: "Nối đúng products với orderdetails và GROUP BY theo p.productCode, p.productName, p.productLine", pts: 0.15 },
          { text: "Viết đúng điều kiện 1 trong HAVING: COUNT(DISTINCT od.orderNumber) > 25 (hoặc COUNT(*) > 25 vì (orderNumber, productCode) là PK)", pts: 0.15 },
          { text: "Viết đúng điều kiện 2 trong HAVING: AVG(od.priceEach - p.buyPrice) > 30", pts: 0.2 },
          { text: "Viết đúng điều kiện 3: p.buyPrice < (SELECT AVG(p2.MSRP) FROM products p2 WHERE p2.productLine = p.productLine)", pts: 0.25 }
        ]
      }
    ]
  },

  // ==========================================================================
  // ĐỀ SỐ 06: QUẢN LÝ THI TUYỂN SINH (ĐSQH) + QUẢN LÝ BỆNH VIỆN (SQL)
  // ==========================================================================
  {
    id: "de-6",
    featured: true,
    badge: "Đề chuẩn #6 · Tổng ôn Bứt phá A+",
    title: "Đề Thi Thử Số 06 — Tổng Ôn Bứt Phá A+ (Thi Tuyển Sinh & Bệnh Viện)",
    subtitle: "CSDL tự luận: QUẢN LÝ THI TUYỂN SINH (ĐSQH) & QUẢN LÝ BỆNH VIỆN (SQL)",
    durationMinutes: 60,
    description:
      "Đề tổng hợp độ khó chuẩn cuối kỳ UET với kịch bản tự luận mới hoàn toàn (Thi tuyển sinh từ Slide 39–42 Ch.3.1 & Quản lý Bệnh viện — có cả phép chia SQL, LEFT JOIN bẫy WHERE và tách BCNF mất phụ thuộc hàm).",
    specs: [
      "Thời gian: 60 phút · Tổng 10.0 điểm",
      "Trắc nghiệm (5.0đ): 8 Chọn 1 (2.0đ) · 4 Chọn nhiều (2.0đ) · 4 Đúng/Sai (1.0đ)",
      "Tự luận (5.0đ): 4 câu ĐSQH Thi Tuyển Sinh (2.5đ) · 4 câu SQL Bệnh Viện (2.5đ)",
      "Nên làm cuối cùng ở chế độ bấm giờ nghiêm túc 60 phút để chốt điểm A/A+"
    ],
    raSchemaHtml: `
      <p style="margin:0.35rem 0;"><strong>Cho lược đồ CSDL QUẢN LÝ THI TUYỂN SINH (Slide 39–42 Chương 3.1):</strong></p>
      <ul style="margin:0.25rem 0;padding-left:1.25rem;font-family:var(--font-mono);font-size:0.88rem;">
        <li>PHONG(<span class="pk">MaPhong</span>, DiaDiem, SoLuong)</li>
        <li>THISINH(<span class="pk">SBD</span>, Ho, Ten, NgaySinh, <span class="fk">MaPhong</span>)</li>
        <li>MONTHI(<span class="pk">MaMon</span>, TenMon, ThoiGian)</li>
        <li>TS_DIEM(<span class="pk"><span class="fk">SBD</span>, <span class="fk">MaMon</span></span>, Diem)</li>
      </ul>
    `,
    sqlSchemaHtml: `
      <p style="margin:0.35rem 0;"><strong>Cho lược đồ CSDL QUẢN LÝ BỆNH VIỆN (MySQL 8):</strong></p>
      <ul style="margin:0.25rem 0;padding-left:1.25rem;font-family:var(--font-mono);font-size:0.88rem;">
        <li>BACSI(<span class="pk">MaBS</span>, HoTen, ChuyenKhoa, Luong)</li>
        <li>BENHNHAN(<span class="pk">MaBN</span>, HoTen, NgaySinh, GioiTinh)</li>
        <li>KHAMBENH(<span class="pk">MaKB</span>, <span class="fk">MaBS</span>, <span class="fk">MaBN</span>, NgayKham, ChanDoan, ChiPhi)</li>
      </ul>
    `,
    objective: [
      // --- 8 SINGLE CHOICE (2.0đ) ---
      {
        id: "d6-q1",
        code: "Câu 1",
        type: "single",
        chapter: "Chương 3.1 (ER→QH)",
        points: 0.25,
        prompt: "Xét mô hình ER Hệ thống Khám Chữa Bệnh gồm 4 tập thực thể mạnh: KHOA, BACSI, BENHNHAN, THUOC; có 1 liên kết 1–N (KHOA có nhiều BACSI), 1 liên kết M–N (BACSI khám BENHNHAN, có thuộc tính NgayKham, ChanDoan), và 1 liên kết M–N (BENHNHAN được kê nhiều THUOC, có thuộc tính SoLuong). Khi chuyển chuẩn sang mô hình quan hệ, tổng số bảng tối thiểu là:",
        options: [
          "4 bảng",
          "5 bảng",
          "6 bảng",
          "7 bảng"
        ],
        answer: 2,
        explain: "Đếm theo công thức chuẩn Chương 3.1: 4 thực thể mạnh (4 bảng) + liên kết 1–N gộp khóa ngoại vào BACSI (0 bảng mới) + 2 liên kết M–N sinh ra 2 bảng mới = 4 + 2 = 6 bảng!"
      },
      {
        id: "d6-q2",
        code: "Câu 2",
        type: "single",
        chapter: "Chương 3.1",
        points: 0.25,
        prompt: "Thao tác MODIFY (cập nhật giá trị) trực tiếp lên một thuộc tính là KHÓA CHÍNH (đang được bảng khác tham chiếu bằng khóa ngoại) có thể vi phạm những loại ràng buộc toàn vẹn nào?",
        options: [
          "Chỉ vi phạm ràng buộc miền giá trị",
          "Chỉ vi phạm toàn vẹn thực thể",
          "Có thể vi phạm cả 4 loại: miền giá trị, khóa, toàn vẹn thực thể (nếu đổi thành NULL) và toàn vẹn tham chiếu (với bảng con đang trỏ vào)",
          "Không bao giờ vi phạm toàn vẹn tham chiếu"
        ],
        answer: 2,
        explain: "Slide 21–24 Chương 3.1: MODIFY trên khóa chính có tác động như DELETE giá trị cũ + INSERT giá trị mới ⇒ có thể vi phạm cả miền giá trị, tính duy nhất của khóa, toàn vẹn thực thể (NOT NULL) và toàn vẹn tham chiếu (bảng con trỏ tới giá trị cũ)!"
      },
      {
        id: "d6-q3",
        code: "Câu 3",
        type: "single",
        chapter: "Chương 3.2",
        points: 0.25,
        prompt: "Phép chia R(X, Y) ÷ S(Y) trong Đại số quan hệ có thể được biểu diễn tương đương bằng tập các phép toán cơ bản {π, ×, −} theo công thức nào sau đây?",
        options: [
          "π_X(R) − π_X((π_X(R) × S) − R)",
          "π_X(R) ∪ π_X((π_X(R) × S) − R)",
          "(π_X(R) × S) − R",
          "π_X(R) − (R × S)"
        ],
        answer: 0,
        explain: "Công thức vàng Slide 28–30 Chương 3.2: T1 = π_X(R) là mọi ứng viên X; (T1 × S) − R là các cặp (x, y) BỊ THIẾU; lấy π_X(...) ra các ứng viên bị thiếu ít nhất 1 phần tử y; cuối cùng lấy T1 − (các ứng viên bị thiếu) = các x ghép đủ MỌI y ∈ S!"
      },
      {
        id: "d6-q4",
        code: "Câu 4",
        type: "single",
        chapter: "MySQL (TH3)",
        points: 0.25,
        prompt: "Trong MySQL, muốn gom tất cả tên sản phẩm thuộc cùng một productLine vào MỘT chuỗi duy nhất, loại trùng, sắp xếp A→Z và phân cách bởi dấu '; ', hàm nhóm nào ở Slide 5 Thực hành 3 làm được việc này?",
        options: [
          "CONCAT_WS('; ', productName)",
          "GROUP_CONCAT(DISTINCT productName ORDER BY productName ASC SEPARATOR '; ')",
          "STRING_SUM(productName, '; ')",
          "MERGE_GROUP(productName, '; ')"
        ],
        answer: 1,
        explain: "Slide 5 Thực hành 3: hàm nhóm GROUP_CONCAT([DISTINCT] expr [ORDER BY ...] [SEPARATOR str]) dùng riêng để ghép các giá trị trong cùng một nhóm GROUP BY thành 1 chuỗi."
      },
      {
        id: "d6-q5",
        code: "Câu 5",
        type: "single",
        chapter: "MySQL (TH4)",
        points: 0.25,
        prompt: "Cú pháp nào ĐÚNG trong MySQL để sao chép toàn bộ các đơn hàng đã hủy từ bảng orders sang bảng archive_orders đã tồn tại sẵn (Slide 19 Thực hành 4)?",
        options: [
          "INSERT INTO archive_orders VALUES (SELECT * FROM orders WHERE status = 'Cancelled');",
          "INSERT INTO archive_orders SELECT * FROM orders WHERE status = 'Cancelled';",
          "COPY INTO archive_orders FROM orders WHERE status = 'Cancelled';",
          "UPDATE archive_orders SELECT * FROM orders WHERE status = 'Cancelled';"
        ],
        answer: 1,
        explain: "Slide 19 Thực hành 4: cú pháp chèn từ kết quả truy vấn là `INSERT INTO tbl [(cols)] SELECT ...` — lưu ý KHÔNG có từ khóa `VALUES`!"
      },
      {
        id: "d6-q6",
        code: "Câu 6",
        type: "single",
        chapter: "Chương 4",
        points: 0.25,
        prompt: "Cho lược đồ R(A, B, C, D, E, G, H, I, J) với F = { AB → C, BD → E, AD → G, A → H, G → IJ } (Bài tập 11a Slide 81 Chương 4). Khóa dự tuyển của R và tình trạng 2NF của R là:",
        options: [
          "Khóa duy nhất là ABD; R VI PHẠM 2NF (do có A → H, AB → C, BD → E, AD → G)",
          "Khóa duy nhất là ABD; R đạt 2NF nhưng vi phạm 3NF",
          "Có 2 khóa là ABD và ABG; R đạt 2NF",
          "Khóa duy nhất là ABDG; R đạt 3NF"
        ],
        answer: 0,
        explain: "A, B, D không xuất hiện ở vế phải nên chắc chắn có trong mọi khóa. Tính (ABD)⁺ = ABCDEGHIJ = U ⇒ ABD là khóa duy nhất! Vì A→H (A ⊂ ABD và H không khóa), AB→C, BD→E, AD→G đều phụ thuộc bộ phận vào khóa ABD nên R vi phạm 2NF nặng!"
      },
      {
        id: "d6-q7",
        code: "Câu 7",
        type: "single",
        chapter: "Chương 4",
        points: 0.25,
        prompt: "Cho R(A, B, C) với F = { AB → C, C → B }. Nếu tách R về BCNF theo phụ thuộc vi phạm C → B thành R1(C, B) và R2(A, C), nhận xét nào ĐÚNG?",
        options: [
          "Phép tách bị mất thông tin (lossy) và bảo toàn phụ thuộc hàm",
          "Phép tách KHÔNG mất thông tin (lossless), cả R1 và R2 đều đạt BCNF, nhưng KHÔNG bảo toàn phụ thuộc hàm AB → C",
          "Phép tách vừa không mất thông tin vừa bảo toàn mọi phụ thuộc hàm",
          "R vốn đã đạt BCNF nên không cần tách"
        ],
        answer: 1,
        explain: "Ví dụ kinh điển chứng minh BCNF đôi khi không bảo toàn PTH! R1 ∩ R2 = {C} là khóa của R1(C, B) ⇒ kết nối không mất thông tin; cả hai bảng đều BCNF; nhưng chiếu F lên R1 chỉ còn {C→B}, lên R2 rỗng ⇒ mất AB→C!"
      },
      {
        id: "d6-q8",
        code: "Câu 8",
        type: "single",
        chapter: "Chương 4",
        points: 0.25,
        prompt: "Trong thực tế thiết kế CSDL (Slide 89 Chương 4), lý do chính khiến kỹ sư đôi khi chấp nhận PHI CHUẨN HÓA (denormalization — giữ ở 2NF/3NF thay vì tách sâu hơn) là:",
        options: [
          "Vì MySQL không hỗ trợ bảng đạt chuẩn BCNF",
          "Để giảm số phép JOIN tốn kém và tăng tốc độ các truy vấn đọc thường xuyên, chấp nhận quản lý dư thừa dữ liệu một cách có kiểm soát",
          "Vì phi chuẩn hóa giúp loại bỏ hoàn toàn dị thường cập nhật",
          "Vì phi chuẩn hóa luôn tiết kiệm dung lượng ổ đĩa hơn"
        ],
        answer: 1,
        explain: "Slide cuối Chương 4: tách bảng càng nhỏ (3NF/BCNF) thì càng hết dị thường nhưng câu truy vấn phải JOIN nhiều bảng hơn. Khi hệ thống thiên về đọc tốc độ cao, người ta có thể phi chuẩn hóa có chủ đích để giảm JOIN."
      },

      // --- 4 MULTI-SELECT (2.0đ) ---
      {
        id: "d6-q9",
        code: "Câu 9",
        type: "multi",
        chapter: "Chương 3.1",
        points: 0.5,
        prompt: "Khi chuyển đổi một lược đồ ER chuẩn sang lược đồ quan hệ (7 bước ở Slide 31–38 Chương 3.1), những quy tắc nào sau đây là ĐÚNG?",
        options: [
          "Thuộc tính đa trị (multi-valued) được tách thành một bảng mới có khóa chính gồm (Khóa chính thực thể gốc, Giá trị thuộc tính đa trị)",
          "Thuộc tính phức hợp (composite, ví dụ HoTen gồm Ho, Dem, Ten) chỉ đưa các thuộc tính thành phần đơn giản vào bảng",
          "Mối liên kết 1–1 ưu tiên đưa khóa ngoại sang phía tham gia TOÀN BỘ (Total) để tránh sinh nhiều giá trị NULL",
          "Mối liên kết bậc n (n ≥ 3, ví dụ NCC – DUAN – VATTU) tạo thành 1 bảng mới có khóa ngoại là khóa chính của tất cả n thực thể tham gia"
        ],
        answer: [0, 1, 2, 3],
        explain: "Cả 4 quy tắc đều là những quy tắc cốt lõi ở 7 bước chuyển đổi ER → Quan hệ (Slide 31–38 Chương 3.1)."
      },
      {
        id: "d6-q10",
        code: "Câu 10",
        type: "multi",
        chapter: "MySQL (TH4)",
        points: 0.5,
        prompt: "Chọn TẤT CẢ các nhận định ĐÚNG về truy vấn con (Subquery) với EXISTS, NOT IN, ANY, ALL và bảng dẫn xuất trong MySQL:",
        options: [
          "Điều kiện `col NOT IN (SELECT x FROM T)` vẫn trả về đúng các dòng không khớp ngay cả khi cột x trong T có chứa giá trị NULL",
          "EXISTS (subquery) trả về TRUE ngay khi truy vấn con tìm thấy ít nhất 1 dòng thỏa mãn và không bị bẫy NULL như NOT IN",
          "Điều kiện `val > ANY (SELECT x FROM T)` nghĩa là val phải lớn hơn MỌI giá trị x (tức lớn hơn MAX)",
          "Truy vấn con đặt trong mệnh đề FROM (bảng dẫn xuất) trong MySQL không bắt buộc phải đặt bí danh (alias)"
        ],
        answer: [1],
        explain: "CHỈ CÓ DUY NHẤT 1 ĐÁP ÁN ĐÚNG (B)! • (A) Sai: NOT IN ra 0 dòng khi subquery có NULL. • (B) ĐÚNG! • (C) Sai: `> ANY` là lớn hơn MIN (ít nhất 1 phần tử), còn `> ALL` mới là lớn hơn MAX. • (D) Sai: bảng dẫn xuất trong FROM bắt buộc có bí danh (thiếu sẽ lỗi 1248)!"
      },
      {
        id: "d6-q11",
        code: "Câu 11",
        type: "multi",
        chapter: "Chương 4",
        points: 0.5,
        prompt: "Chọn TẤT CẢ các khẳng định ĐÚNG về phụ thuộc hàm, hệ tiên đề Armstrong và phủ tối thiểu Fmin (Chương 4):",
        options: [
          "Từ phụ thuộc hàm AB → C ta luôn suy diễn được A → C và B → C bằng quy tắc Tách",
          "Nếu kiểm tra trên một bảng dữ liệu hiện tại không thấy 2 dòng nào vi phạm X → Y thì chắc chắn lược đồ có phụ thuộc hàm X → Y",
          "Mọi tập phụ thuộc hàm F luôn chỉ có duy nhất một phủ tối thiểu Fmin",
          "Trong thuật toán tìm Fmin, có thể đảo Bước 3 (bỏ PTH thừa) lên làm trước Bước 2 (rút gọn vế trái) mà kết quả luôn đảm bảo tối thiểu"
        ],
        answer: [],
        explain: "KHÔNG CÓ ĐÁP ÁN NÀO ĐÚNG (0/4)! • (A) Sai: cấm tách vế trái! • (B) Sai: PTH là tính chất ngữ nghĩa, 1 thể hiện chỉ giúp bác bỏ chứ không chứng minh được. • (C) Sai: 1 tập F có thể có nhiều phủ tối thiểu tương đương. • (D) Sai: bắt buộc rút gọn vế trái (B2) trước rồi mới bỏ PTH thừa (B3)!"
      },
      {
        id: "d6-q12",
        code: "Câu 12",
        type: "multi",
        chapter: "Chương 4",
        points: 0.5,
        prompt: "Xét phép tách lược đồ R(U) thành hai lược đồ con R1(U1) và R2(U2) với U1 ∪ U2 = U (Slide 66–69 Chương 4). Những điều kiện nào đảm bảo phép tách này là KẾT NỐI KHÔNG MẤT THÔNG TIN (Lossless Join)?",
        options: [
          "(U1 ∩ U2) → (U1 − U2) suy diễn được từ F⁺ (tức U1 ∩ U2 là siêu khóa của R1)",
          "(U1 ∩ U2) → (U2 − U1) suy diễn được từ F⁺ (tức U1 ∩ U2 là siêu khóa của R2)",
          "Chỉ cần U1 ∩ U2 ≠ ∅ là đủ đảm bảo không mất thông tin",
          "Chỉ cần thỏa ÍT NHẤT MỘT trong hai điều kiện A hoặc B là đủ"
        ],
        answer: [0, 1, 3],
        explain: "Định lý Heath (Slide 69 Chương 4): phép tách đôi R thành (R1, R2) không mất thông tin ⇔ (U1 ∩ U2) → (U1 − U2) HOẶC (U1 ∩ U2) → (U2 − U1). C sai vì chung cột không phải khóa vẫn tạo ra các bộ giả (spurious tuples)!"
      },

      // --- 4 TRUE / FALSE (1.0đ) ---
      {
        id: "d6-q13",
        code: "Câu 13",
        type: "tf",
        chapter: "MySQL (TH3)",
        points: 0.25,
        prompt: "Trong MySQL (Slide 8 Thực hành 3), nếu viết mệnh đề HAVING mà không có GROUP BY và không dùng hàm nhóm, HAVING hoạt động tương tự mệnh đề WHERE.",
        answer: true,
        explain: "ĐÚNG! Slide 8 Thực hành 3 ghi rất rõ: nếu bỏ qua GROUP BY thì HAVING hành xử giống WHERE (tuy nhiên trong thực hành chuẩn chỉ nên dùng WHERE cho lọc dòng và HAVING cho lọc nhóm)."
      },
      {
        id: "d6-q14",
        code: "Câu 14",
        type: "tf",
        chapter: "MySQL (TH4)",
        points: 0.25,
        prompt: "Trong MySQL, câu lệnh UPDATE products SET buyPrice = buyPrice * 1.1; (không có mệnh đề WHERE) sẽ báo lỗi cú pháp và không thay đổi dữ liệu.",
        answer: false,
        explain: "SAI! Về cú pháp SQL hoàn toàn hợp lệ — và nó sẽ cập nhật TẤT CẢ các dòng trong bảng (trừ khi bật chế độ safe_updates bảo vệ trên Workbench)! Đây là lỗi cực kỳ nguy hiểm được nhấn mạnh ở Slide 20 Thực hành 4."
      },
      {
        id: "d6-q15",
        code: "Câu 15",
        type: "tf",
        chapter: "MySQL (TH2)",
        points: 0.25,
        prompt: "Khi tạo khóa ngoại (FOREIGN KEY) trong MySQL InnoDB, cột khóa ngoại và cột khóa chính được tham chiếu phải khớp kiểu dữ liệu và thuộc tính dấu (ví dụ một bên INT có dấu, một bên INT UNSIGNED sẽ bị báo lỗi).",
        answer: true,
        explain: "ĐÚNG! Slide Thực hành 2 lưu ý rõ: cột FK và cột PK tham chiếu phải cùng kiểu và cùng dấu (SIGNED/UNSIGNED), nếu lệch sẽ báo lỗi không tạo được bảng/ràng buộc."
      },
      {
        id: "d6-q16",
        code: "Câu 16",
        type: "tf",
        chapter: "MySQL (TH3)",
        points: 0.25,
        prompt: "Hàm COUNT(DISTINCT salesRepEmployeeNumber) trong MySQL sẽ đếm cả giá trị NULL như một giá trị phân biệt riêng.",
        answer: false,
        explain: "SAI! Mọi hàm tổng hợp (COUNT(col), COUNT(DISTINCT col), SUM, AVG, MIN, MAX) đều BỎ QUA giá trị NULL; chỉ duy nhất COUNT(*) mới đếm cả dòng có chứa NULL."
      }
    ],
    essay: [
      // --- 4 RA ESSAYS (2.5đ — QUẢN LÝ THI TUYỂN SINH) ---
      {
        id: "d6-ra1",
        code: "ĐSQH 1",
        type: "ra",
        points: 0.5,
        prompt: "Cho biết số báo danh (SBD), họ (Ho), tên (Ten) của các thí sinh đạt điểm từ 8 trở lên (Diem ≥ 8) ở môn thi có tên 'CSDL'.",
        keywords: ["π", "σ", "TS_DIEM", "MONTHI", "THISINH"],
        modelAnswer: `B1 ← π_(MaMon)(σ_(TenMon = 'CSDL')(MONTHI))\nB2 ← π_(SBD)(σ_(Diem ≥ 8)(TS_DIEM) ⋈_(TS_DIEM.MaMon = B1.MaMon) B1)\nKQ ← π_(SBD, Ho, Ten)(THISINH ⋈_(THISINH.SBD = B2.SBD) B2)`,
        note: "Tách thành 3 bước: lọc môn 'CSDL' → lọc điểm ≥ 8 và nối lấy SBD → nối THISINH lấy SBD, Ho, Ten. (Dùng nối tự nhiên * cũng đúng vì không trùng tên cột thừa).",
        rubric: [
          { text: "Lọc đúng TenMon = 'CSDL' trên MONTHI và Diem ≥ 8 trên TS_DIEM", pts: 0.2 },
          { text: "Nối đúng 3 bảng MONTHI – TS_DIEM – THISINH theo MaMon và SBD", pts: 0.2 },
          { text: "Chiếu đúng SBD, Ho, Ten", pts: 0.1 }
        ]
      },
      {
        id: "d6-ra2",
        code: "ĐSQH 2",
        type: "ra",
        points: 0.5,
        prompt: "Tìm số báo danh (SBD), họ (Ho), tên (Ten) của những thí sinh CÓ dự thi môn 'CSDL' nhưng KHÔNG dự thi môn 'TRR' (tức có dòng trong TS_DIEM cho 'CSDL' và không có dòng trong TS_DIEM cho 'TRR').",
        keywords: ["−", "π", "σ", "TS_DIEM", "MONTHI"],
        modelAnswer: `SBD_CSDL ← π_(SBD)(TS_DIEM ⋈_(TS_DIEM.MaMon = MONTHI.MaMon) σ_(TenMon = 'CSDL')(MONTHI))\nSBD_TRR  ← π_(SBD)(TS_DIEM ⋈_(TS_DIEM.MaMon = MONTHI.MaMon) σ_(TenMon = 'TRR')(MONTHI))\nB ← SBD_CSDL − SBD_TRR\nKQ ← π_(SBD, Ho, Ten)(THISINH ⋈_(THISINH.SBD = B.SBD) B)`,
        note: "Khuôn mẫu 'có A nhưng không có B' = π_(SBD)(tập A) − π_(SBD)(tập B), sau đó nối lại THISINH lấy họ tên!",
        rubric: [
          { text: "Lấy đúng tập SBD thi 'CSDL' và tập SBD thi 'TRR'", pts: 0.2 },
          { text: "Thực hiện phép trừ SBD_CSDL − SBD_TRR (khả hợp 1 cột SBD)", pts: 0.2 },
          { text: "Nối lại THISINH và chiếu đúng SBD, Ho, Ten", pts: 0.1 }
        ]
      },
      {
        id: "d6-ra3",
        code: "ĐSQH 3",
        type: "ra",
        points: 0.75,
        prompt: "Tìm số báo danh (SBD), họ (Ho), tên (Ten) của những thí sinh đã dự thi TẤT CẢ các môn thi có thời gian làm bài từ 90 phút trở lên (ThoiGian ≥ 90).",
        keywords: ["÷", "π", "σ", "MONTHI", "TS_DIEM"],
        modelAnswer: `Mon90 ← π_(MaMon)(σ_(ThoiGian ≥ 90)(MONTHI))\nTS_Mon ← π_(SBD, MaMon)(TS_DIEM)\nTS_Du ← TS_Mon ÷ Mon90\nKQ ← π_(SBD, Ho, Ten)(THISINH ⋈_(THISINH.SBD = TS_Du.SBD) TS_Du)`,
        note: "Cấm lấy thẳng TS_DIEM ÷ Mon90 vì TS_DIEM còn cột Diem! Bắt buộc chiếu π_(SBD, MaMon)(TS_DIEM) trước khi chia.",
        rubric: [
          { text: "Lọc đúng tập môn chia Mon90 = π_(MaMon)(σ_(ThoiGian ≥ 90)(MONTHI))", pts: 0.2 },
          { text: "Chiếu bỏ cột Diem: TS_Mon = π_(SBD, MaMon)(TS_DIEM)", pts: 0.25 },
          { text: "Thực hiện phép chia ÷ và nối THISINH chiếu SBD, Ho, Ten", pts: 0.3 }
        ]
      },
      {
        id: "d6-ra4",
        code: "ĐSQH 4",
        type: "ra",
        points: 0.75,
        prompt: "Tìm mã phòng (MaPhong) và địa điểm (DiaDiem) của phòng thi có điểm trung bình (AVG(Diem) của tất cả các bài thi thuộc thí sinh trong phòng đó) CAO NHẤT.",
        keywords: ["ℱ", "AVG", "MAX", "THISINH", "PHONG"],
        modelAnswer: `B1 ← THISINH ⋈_(THISINH.SBD = TS_DIEM.SBD) TS_DIEM\nDiemTB_Phong(MaPhong, DiemTB) ← _(MaPhong)ℱ_(AVG(Diem))(B1)\nMaxTB(MaxDiem) ← ℱ_(MAX(DiemTB))(DiemTB_Phong)\nPhongMax ← π_(MaPhong)(DiemTB_Phong ⋈_(DiemTB = MaxDiem) MaxTB)\nKQ ← π_(MaPhong, DiaDiem)(PHONG ⋈_(PHONG.MaPhong = PhongMax.MaPhong) PhongMax)`,
        note: "Khuôn mẫu 2 lần hàm nhóm ℱ kinh điển cho câu 'tìm nhóm có AVG/SUM/COUNT lớn nhất': bước 1 gom nhóm theo MaPhong tính AVG, bước 2 không gom nhóm lấy MAX(DiemTB), bước 3 nối lại so bằng rồi lấy DiaDiem!",
        rubric: [
          { text: "Nối đúng THISINH với TS_DIEM và dùng _(MaPhong)ℱ_(AVG(Diem)) tính điểm TB từng phòng", pts: 0.25 },
          { text: "Dùng lần ℱ thứ hai (không có thuộc tính gom nhóm) để lấy MAX(DiemTB)", pts: 0.25 },
          { text: "Nối so bằng DiemTB = MaxDiem rồi nối PHONG chiếu MaPhong, DiaDiem", pts: 0.25 }
        ]
      },

      // --- 4 SQL ESSAYS (2.5đ — QUẢN LÝ BỆNH VIỆN) ---
      {
        id: "d6-sql1",
        code: "SQL 1",
        type: "sql",
        points: 0.5,
        prompt: "Thống kê theo TỪNG CHUYÊN KHOA (ChuyenKhoa) trong năm 2025: số lượt khám (soLuotKham), số bệnh nhân khác nhau đã khám (soBenhNhan), và tổng chi phí khám (tongChiPhi). Chỉ lấy các chuyên khoa có hơn 20 lượt khám, sắp xếp giảm dần theo tongChiPhi.",
        keywords: ["GROUP BY", "COUNT", "DISTINCT", "SUM", "HAVING"],
        modelAnswer: `SELECT bs.ChuyenKhoa,\n       COUNT(kb.MaKB) AS soLuotKham,\n       COUNT(DISTINCT kb.MaBN) AS soBenhNhan,\n       SUM(kb.ChiPhi) AS tongChiPhi\nFROM BACSI bs\nINNER JOIN KHAMBENH kb ON bs.MaBS = kb.MaBS\nWHERE YEAR(kb.NgayKham) = 2025\nGROUP BY bs.ChuyenKhoa\nHAVING COUNT(kb.MaKB) > 20\nORDER BY tongChiPhi DESC;`,
        note: "Điểm phân loại nằm ở COUNT(DISTINCT kb.MaBN): một bệnh nhân có thể khám nhiều lần trong năm ở cùng 1 chuyên khoa, thiếu DISTINCT sẽ bị đếm trùng!",
        rubric: [
          { text: "Nối đúng BACSI với KHAMBENH và lọc WHERE YEAR(kb.NgayKham) = 2025", pts: 0.15 },
          { text: "Tính đúng COUNT(kb.MaKB), COUNT(DISTINCT kb.MaBN) và SUM(kb.ChiPhi)", pts: 0.2 },
          { text: "GROUP BY bs.ChuyenKhoa, HAVING COUNT(kb.MaKB) > 20 và ORDER BY tongChiPhi DESC", pts: 0.15 }
        ]
      },
      {
        id: "d6-sql2",
        code: "SQL 2",
        type: "sql",
        points: 0.5,
        prompt: "Liệt kê mã bác sĩ (MaBS), họ tên (HoTen) và chuyên khoa (ChuyenKhoa) của những bác sĩ KHÔNG khám bệnh nhân nào trong tháng 12 năm 2025.",
        keywords: ["NOT EXISTS", "LEFT JOIN", "2025", "12", "NULL"],
        modelAnswer: `-- Cách 1 (An toàn nhất với NOT EXISTS):\nSELECT bs.MaBS, bs.HoTen, bs.ChuyenKhoa\nFROM BACSI bs\nWHERE NOT EXISTS (\n    SELECT 1\n    FROM KHAMBENH kb\n    WHERE kb.MaBS = bs.MaBS\n      AND YEAR(kb.NgayKham) = 2025\n      AND MONTH(kb.NgayKham) = 12\n);\n\n-- Cách 2 (Dùng LEFT JOIN — CHÚ Ý đặt điều kiện tháng 12/2025 ở ON, KHÔNG đặt ở WHERE!):\nSELECT bs.MaBS, bs.HoTen, bs.ChuyenKhoa\nFROM BACSI bs\nLEFT JOIN KHAMBENH kb\n       ON bs.MaBS = kb.MaBS\n      AND YEAR(kb.NgayKham) = 2025\n      AND MONTH(kb.NgayKham) = 12\nWHERE kb.MaKB IS NULL;`,
        note: "Bẫy CHẾT NGƯỜI của Cách 2: nếu em lỡ đặt `AND YEAR(kb.NgayKham) = 2025` xuống dưới `WHERE`, nó sẽ biến LEFT JOIN thành INNER JOIN và trả về 0 dòng! Dùng NOT EXISTS sẽ không bao giờ mắc bẫy này.",
        rubric: [
          { text: "Lấy đúng danh sách từ BACSI (MaBS, HoTen, ChuyenKhoa)", pts: 0.1 },
          { text: "Lọc đúng khoảng thời gian tháng 12/2025 (YEAR=2025 AND MONTH=12 hoặc BETWEEN '2025-12-01' AND '2025-12-31')", pts: 0.15 },
          { text: "Dùng đúng NOT EXISTS / NOT IN (trên cột NOT NULL) hoặc LEFT JOIN với điều kiện ngày đặt trong ON + WHERE kb.MaKB IS NULL", pts: 0.25 }
        ]
      },
      {
        id: "d6-sql3",
        code: "SQL 3",
        type: "sql",
        points: 0.75,
        prompt: "Tìm mã bệnh nhân (MaBN) và họ tên (HoTen) của những bệnh nhân đã từng khám TẤT CẢ các bác sĩ thuộc chuyên khoa 'Nội' (khuôn mẫu phép chia trong SQL).",
        keywords: ["GROUP BY", "HAVING", "COUNT", "DISTINCT", "Nội"],
        modelAnswer: `-- Cách 1 (Đếm COUNT DISTINCT = tổng số bác sĩ khoa Nội):\nSELECT bn.MaBN, bn.HoTen\nFROM BENHNHAN bn\nINNER JOIN KHAMBENH kb ON bn.MaBN = kb.MaBN\nINNER JOIN BACSI bs ON kb.MaBS = bs.MaBS\nWHERE bs.ChuyenKhoa = 'Nội'\nGROUP BY bn.MaBN, bn.HoTen\nHAVING COUNT(DISTINCT kb.MaBS) = (\n    SELECT COUNT(*)\n    FROM BACSI\n    WHERE ChuyenKhoa = 'Nội'\n);\n\n-- Cách 2 (Hai lần NOT EXISTS — chuẩn lý thuyết):\nSELECT bn.MaBN, bn.HoTen\nFROM BENHNHAN bn\nWHERE NOT EXISTS (\n    SELECT 1 FROM BACSI bs\n    WHERE bs.ChuyenKhoa = 'Nội'\n      AND NOT EXISTS (\n          SELECT 1 FROM KHAMBENH kb\n          WHERE kb.MaBN = bn.MaBN AND kb.MaBS = bs.MaBS\n      )\n);`,
        note: "Dạng phép chia SQL kinh điển trong đề thi cuối kỳ! Ở Cách 1 bắt buộc có DISTINCT trong COUNT(DISTINCT kb.MaBS) vì một bệnh nhân có thể khám cùng 1 bác sĩ khoa Nội nhiều lần.",
        rubric: [
          { text: "Nối BENHNHAN – KHAMBENH – BACSI và lọc đúng ChuyenKhoa = 'Nội' (hoặc dùng đúng khung Double NOT EXISTS)", pts: 0.25 },
          { text: "Dùng COUNT(DISTINCT kb.MaBS) (không quên DISTINCT!) trong HAVING", pts: 0.25 },
          { text: "So sánh bằng với (SELECT COUNT(*) FROM BACSI WHERE ChuyenKhoa = 'Nội')", pts: 0.25 }
        ]
      },
      {
        id: "d6-sql4",
        code: "SQL 4",
        type: "sql",
        points: 0.75,
        prompt: "Tìm TOP 3 bác sĩ (MaBS, HoTen, ChuyenKhoa, tongChiPhi) có tổng chi phí khám (SUM(ChiPhi)) cao nhất, đồng thời có tổng chi phí khám đó LỚN HƠN mức tổng chi phí trung bình của các bác sĩ đã từng khám bệnh. Sắp xếp giảm dần theo tongChiPhi.",
        keywords: ["SUM", "AVG", "GROUP BY", "HAVING", "LIMIT"],
        modelAnswer: `SELECT bs.MaBS, bs.HoTen, bs.ChuyenKhoa, SUM(kb.ChiPhi) AS tongChiPhi\nFROM BACSI bs\nINNER JOIN KHAMBENH kb ON bs.MaBS = kb.MaBS\nGROUP BY bs.MaBS, bs.HoTen, bs.ChuyenKhoa\nHAVING SUM(kb.ChiPhi) > (\n    SELECT AVG(t.tongBS)\n    FROM (\n        SELECT SUM(ChiPhi) AS tongBS\n        FROM KHAMBENH\n        GROUP BY MaBS\n    ) AS t\n)\nORDER BY tongChiPhi DESC\nLIMIT 3;`,
        note: "Bài tổng hợp 2 tầng hàm nhóm trong MySQL: KHÔNG viết được AVG(SUM(ChiPhi)) trực tiếp ⇒ phải đặt bảng dẫn xuất `(SELECT SUM(ChiPhi) AS tongBS FROM KHAMBENH GROUP BY MaBS) AS t` rồi mới lấy `SELECT AVG(t.tongBS)`! Nhớ đặt bí danh AS t tránh lỗi 1248.",
        rubric: [
          { text: "Nối BACSI – KHAMBENH, tính SUM(kb.ChiPhi) AS tongChiPhi và GROUP BY đúng 3 cột", pts: 0.2 },
          { text: "Viết đúng bảng dẫn xuất (có bí danh AS t) tính tổng chi phí mỗi bác sĩ rồi lấy AVG(t.tongBS)", pts: 0.35 },
          { text: "So sánh trong HAVING, sắp xếp ORDER BY tongChiPhi DESC và giới hạn LIMIT 3", pts: 0.2 }
        ]
      }
    ]
  }
);
