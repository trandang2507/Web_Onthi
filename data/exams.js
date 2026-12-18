/* ============================================================================
   NGÂN HÀNG ĐỀ THI 60 PHÚT (50:50) & LỜI GIẢI ĐỀ CŨ UET + BIKE STORE
   Cấu trúc mỗi đề (Tổng 10.0 điểm — 60 phút — Chương 3 & Chương 4):
   - PHẦN I: TRẮC NGHIỆM (5.0 điểm — 16 câu)
     + Dạng 1: Chọn 1 đáp án đúng (8 câu × 0.25đ = 2.0đ)
     + Dạng 2: Chọn nhiều đáp án đúng (4 câu × 0.50đ = 2.0đ)
     + Dạng 3: Đúng / Sai (4 câu × 0.25đ = 1.0đ)
   - PHẦN II: TỰ LUẬN (5.0 điểm — 8 câu)
     + Dạng 1: Viết biểu thức Đại số quan hệ (4 câu: 0.5 + 0.5 + 0.75 + 0.75 = 2.5đ)
     + Dạng 2: Viết câu truy vấn SQL - MySQL (4 câu: 0.5 + 0.5 + 0.75 + 0.75 = 2.5đ)
   ============================================================================ */

window.EXAMS_DATA = [
  // ==========================================================================
  // ĐỀ SỐ 1: NỀN TẢNG & BÁM SÁT SLIDE UET (CÔNG TY + CLASSICMODELS)
  // ==========================================================================
  {
    id: "de-1",
    featured: true,
    badge: "Đề chuẩn #1 · Khuyên làm trước",
    title: "Đề Thi Thử Số 01 — Củng Cố Chắc Gốc Chương 3 & 4",
    subtitle: "CSDL tự luận: CÔNG TY (slide Chương 3.2) & classicmodels (slide Thực hành 2–4)",
    durationMinutes: 60,
    description:
      "Bám sát 100% slide của cô Yến và các câu trắc nghiệm kinh điển của UET. Phù hợp để em làm quen nhịp 60 phút và kiểm tra xem mình còn hổng khái niệm nào không.",
    specs: [
      "Thời gian: 60 phút (có đồng hồ đếm ngược & tạm dừng)",
      "Trắc nghiệm (5.0đ): 8 câu Chọn 1 (2.0đ) · 4 câu Chọn nhiều (2.0đ) · 4 câu Đúng/Sai (1.0đ)",
      "Tự luận (5.0đ): 4 câu Đại số quan hệ (2.5đ) · 4 câu SQL MySQL (2.5đ)",
      "Có thanh chèn ký hiệu σ, π, ⋈, ÷, ℱ và phiếu tự chấm từng ý theo barem"
    ],
    raSchemaHtml: `
      <p style="margin:0.35rem 0;"><strong>Cho lược đồ CSDL CÔNG TY (từ Slide 98 Chương 3.2):</strong></p>
      <ul style="margin:0.25rem 0;padding-left:1.25rem;font-family:var(--font-mono);font-size:0.88rem;">
        <li>NHANVIEN(<span class="pk">MANV</span>, HONV, TENNV, NS, GT, DCHI, LUONG, <span class="fk">MANGS</span>, <span class="fk">MADV</span>)</li>
        <li>DONVI(<span class="pk">MADV</span>, TENDV, <span class="fk">MANQL</span>)</li>
        <li>DEAN(<span class="pk">MADA</span>, TENDA, DD_DA, <span class="fk">MADV</span>, NGAY_BD)</li>
        <li>THANNHAN(<span class="pk"><span class="fk">MANV</span>, TEN_TN</span>, NS, GT, QUANHE)</li>
        <li>NV_DEAN(<span class="pk"><span class="fk">MANV</span>, <span class="fk">MADA</span></span>, SOGIO)</li>
        <li>DONVI_DD(<span class="pk"><span class="fk">MADV</span>, DD</span>)</li>
      </ul>
      <p style="margin:0.3rem 0 0;font-size:0.84rem;color:var(--text-secondary);"><em>Ghi chú:</em> Gạch chân = khóa chính (PK); chữ đỏ = khóa ngoại (FK). Có thể tách từng bước trung gian bằng mũi tên gán <code>←</code>.</p>
    `,
    sqlSchemaHtml: `
      <p style="margin:0.35rem 0;"><strong>Cho lược đồ CSDL <code>classicmodels</code> (MySQL 8 — Slide Thực hành 2–4):</strong></p>
      <ul style="margin:0.25rem 0;padding-left:1.25rem;font-family:var(--font-mono);font-size:0.88rem;">
        <li>customers(<span class="pk">customerNumber</span>, customerName, contactLastName, contactFirstName, phone, addressLine1, addressLine2, city, state, country, <span class="fk">salesRepEmployeeNumber</span>, creditLimit)</li>
        <li>employees(<span class="pk">employeeNumber</span>, lastName, firstName, email, <span class="fk">officeCode</span>, <span class="fk">reportsTo</span>, jobTitle)</li>
        <li>offices(<span class="pk">officeCode</span>, city, phone, state, country, territory)</li>
        <li>orders(<span class="pk">orderNumber</span>, orderDate, requiredDate, shippedDate, status, <span class="fk">customerNumber</span>)</li>
        <li>orderdetails(<span class="pk"><span class="fk">orderNumber</span>, <span class="fk">productCode</span></span>, quantityOrdered, priceEach)</li>
        <li>payments(<span class="pk"><span class="fk">customerNumber</span>, checkNumber</span>, paymentDate, amount)</li>
        <li>products(<span class="pk">productCode</span>, productName, <span class="fk">productLine</span>, quantityInStock, buyPrice, MSRP)</li>
      </ul>
    `,
    objective: [
      // --- DẠNG 1: CHỌN 1 ĐÁP ÁN (8 câu × 0.25đ = 2.0đ) ---
      {
        id: "d1-q1",
        code: "Câu 1",
        type: "single",
        chapter: "Chương 3",
        points: 0.25,
        prompt: "Phép nối bằng (equi-join) giữa hai quan hệ R và S theo điều kiện R.A = S.B tương đương với tổ hợp nào sau đây?",
        options: [
          "Phép tích Đề-các (×) và phép chiếu (π)",
          "Phép chiếu (π) và phép chia (÷)",
          "Phép hợp (∪) và phép giao (∩)",
          "Phép tích Đề-các (×) và phép chọn (σ)"
        ],
        answer: 3,
        explain: "Bản chất của mọi phép nối có điều kiện là R ⋈_f S = σ_f(R × S) — thực hiện tích Đề-các trước rồi lọc dòng bằng phép chọn (Slide 68 Chương 3.2 & đề thi mẫu UET)."
      },
      {
        id: "d1-q2",
        code: "Câu 2",
        type: "single",
        chapter: "Chương 3",
        points: 0.25,
        prompt: "Cho bảng SINHVIEN(<u>Masv</u>, Ho, Dem, Ten) và SV_DIEM(<u>Masv, Mamon</u>, Diem) với Masv là khóa ngoại tham chiếu SINHVIEN. Hiện có sinh viên 'T1' đã có điểm môn 'Int1001'. Thao tác INSERT(SINHVIEN; null, 'Trần', 'Bá', 'Luận') vi phạm ràng buộc nào?",
        options: [
          "Ràng buộc miền giá trị",
          "Ràng buộc toàn vẹn tham chiếu",
          "Không vi phạm ràng buộc nào",
          "Ràng buộc toàn vẹn thực thể"
        ],
        answer: 3,
        explain: "Ràng buộc toàn vẹn thực thể quy định: KHÓA CHÍNH luôn phải có giá trị xác định (không được NULL). Ở đây Masv đang là null (Slide 24 Chương 3.1 & Slide 9 Chương 3.2)."
      },
      {
        id: "d1-q3",
        code: "Câu 3",
        type: "single",
        chapter: "Chương 3",
        points: 0.25,
        prompt: "Trong chuyển đổi lược đồ ER sang lược đồ quan hệ, với mối liên kết 1 : N giữa PHONGBAN (phía 1) và NHANVIEN (phía N), ta xử lý thế nào?",
        options: [
          "Thêm khóa chính của PHONGBAN sang bảng NHANVIEN làm khóa ngoại",
          "Thêm khóa chính của NHANVIEN sang bảng PHONGBAN làm khóa ngoại",
          "Bắt buộc tạo một bảng mới chứa khóa chính của cả hai bảng",
          "Gộp hai bảng PHONGBAN và NHANVIEN thành một bảng duy nhất"
        ],
        answer: 0,
        explain: "Câu thần chú Chương 3: liên kết 1:N thì 'kéo khóa bên 1 bỏ sang bên N' (Slide 34 Chương 3.1). Không tạo bảng mới!"
      },
      {
        id: "d1-q4",
        code: "Câu 4",
        type: "single",
        chapter: "Chương 3",
        points: 0.25,
        prompt: "Trong tập các phép toán Đại số quan hệ dưới đây, đâu là tập ĐẦY ĐỦ (có thể biểu diễn mọi phép toán ĐSQH cơ bản còn lại)?",
        options: [
          "{ σ, π, ×, −, ∪ }",
          "{ σ, π, ⋈, ∩, ∪ }",
          "{ σ, π, ×, ∩, ÷ }",
          "{ π, ∪, ∩, −, ρ }"
        ],
        answer: 0,
        explain: "Theo Slide 68 Chương 3.2, {σ, π, ×, −, ∪} là tập đầy đủ. Từ 5 phép này ta dựng được giao (R − (R − S)), nối (σ_c(R × S)), và phép chia!"
      },
      {
        id: "d1-q5",
        code: "Câu 5",
        type: "single",
        chapter: "Chương 4",
        points: 0.25,
        prompt: "Khẳng định nào sau đây là ĐÚNG NHẤT về tổ chức dữ liệu trong các quan hệ chỉ mới đạt dạng chuẩn 1 (1NF)?",
        options: [
          "Gây khó khăn không thể truy vấn thông tin",
          "Vẫn còn ẩn chứa dư thừa và dị thường thông tin",
          "Cho phép sửa đổi, bổ sung dữ liệu thuận tiện nhất",
          "Không thể xác định được khóa chính của bảng"
        ],
        answer: 1,
        explain: "Câu trích nguyên văn từ đề thi mẫu UET! Quan hệ 1NF mới chỉ đảm bảo giá trị nguyên tố, vẫn còn phụ thuộc bộ phận và bắc cầu nên ẩn chứa dị thường chèn/sửa/xóa."
      },
      {
        id: "d1-q6",
        code: "Câu 6",
        type: "single",
        chapter: "Chương 4",
        points: 0.25,
        prompt: "Trong quá trình chuẩn hóa dữ liệu, khi tách một quan hệ về các quan hệ ở dạng chuẩn cao hơn, yêu cầu quan trọng nhất là gì?",
        options: [
          "Giảm số lượng thuộc tính mỗi bảng xuống tối đa ba cột",
          "Đảm bảo nối không mất mát thông tin, không sinh bộ giả",
          "Loại bỏ hoàn toàn mọi khóa ngoại giữa các bảng sau tách",
          "Cho phép nhiều giá trị NULL để dễ bổ sung cột về sau"
        ],
        answer: 1,
        explain: "Chuẩn hóa bắt buộc phải đảm bảo tính chất nối không mất mát thông tin (không thêm bộ giả) và cố gắng bảo toàn phụ thuộc hàm (Slide 57 Chương 4 & đề thi mẫu UET)."
      },
      {
        id: "d1-q7",
        code: "Câu 7",
        type: "single",
        chapter: "Chương 4",
        points: 0.25,
        prompt: "Cho lược đồ R(A, B, C, D, E, G) và tập phụ thuộc hàm F = { A → B, BC → D, D → E, AE → G }. Bao đóng (BC)⁺ theo F là:",
        options: [
          "{ B, C }",
          "{ B, C, D }",
          "{ B, C, D, E }",
          "{ B, C, D, E, G }"
        ],
        answer: 2,
        explain: "Bắt đầu {B, C} → dùng BC → D được {B, C, D} → dùng D → E được {B, C, D, E}. Muốn dùng AE → G phải có cả A và E, nhưng thiếu A nên dừng lại ở {B, C, D, E}."
      },
      {
        id: "d1-q8",
        code: "Câu 8",
        type: "single",
        chapter: "Chương 4",
        points: 0.25,
        prompt: "Cho quan hệ R(A, B, C, D, E) (đã đạt 1NF) với F = { AB → C, AB → D, AB → E, E → B }. Dạng chuẩn CAO NHẤT mà R đạt được là:",
        options: [
          "1NF",
          "2NF",
          "3NF",
          "BCNF"
        ],
        answer: 2,
        explain: "Hai khóa dự tuyển là AB và AE → thuộc tính khóa là {A, B, E}. Xét E → B: E không phải siêu khóa (nên KHÔNG đạt BCNF), nhưng vế phải B LÀ thuộc tính khóa nên vẫn ĐẠT 3NF! (Slide 75 & 88 Chương 4)."
      },

      // --- DẠNG 2: CHỌN NHIỀU ĐÁP ÁN (4 câu × 0.50đ = 2.0đ) ---
      {
        id: "d1-q9",
        code: "Câu 9",
        type: "multi",
        chapter: "Chương 3",
        points: 0.5,
        prompt: "Chọn TẤT CẢ các phát biểu ĐÚNG về Khóa ngoại (Foreign Key) và ràng buộc tham chiếu trong mô hình quan hệ:",
        options: [
          "Giá trị của khóa ngoại có thể bằng NULL (trừ khi nó tham gia khóa chính hoặc có ràng buộc NOT NULL)",
          "Một thuộc tính trong một bảng có thể vừa tham gia khóa chính, vừa tham gia khóa ngoại",
          "Khóa ngoại có thể tham chiếu đến khóa chính của chính bảng chứa nó",
          "Mỗi khóa chính chỉ được phép có duy nhất một khóa ngoại tham chiếu tới"
        ],
        answer: [0, 1, 2],
        explain: "Ba ý đầu đúng hoàn toàn theo Slide 26–27 Chương 3.1. Ý 4 sai vì có thể có NHIỀU khóa ngoại tham chiếu đến cùng một khóa chính (ví dụ TRPHG, MA_NQL, PHANCONG.MA_NVIEN, THANNHAN.MA_NVIEN đều trỏ vào NHANVIEN.MANV)."
      },
      {
        id: "d1-q10",
        code: "Câu 10",
        type: "multi",
        chapter: "Chương 3",
        points: 0.5,
        prompt: "Khi chuyển đổi một chuyên biệt hóa trong EER có ràng buộc (Total, Overlapping), những phương án nào trong 4 phương án 8A–8D được khuyến nghị sử dụng (theo Slide 49 Chương 3.1)?",
        options: [
          "Phương án 8A: Tạo 1 quan hệ cho lớp cha và 1 quan hệ cho mỗi lớp con",
          "Phương án 8B: Chỉ tạo các quan hệ cho lớp con, bỏ lớp cha",
          "Phương án 8C: Gộp vào 1 quan hệ duy nhất với 1 thuộc tính phân loại (Loai)",
          "Phương án 8D: Gộp vào 1 quan hệ duy nhất với nhiều thuộc tính boolean (mỗi lớp con 1 cột)"
        ],
        answer: [0, 3],
        explain: "Theo bảng chọn phương án ở Slide 49 Chương 3.1: với (Total, overlap) ta dùng 8A hoặc 8D. Không dùng 8C vì 1 cột Loai chỉ lưu được 1 giá trị (chỉ cho disjoint); không nên dùng 8B vì overlap sẽ làm lặp dữ liệu lớp cha ở nhiều bảng."
      },
      {
        id: "d1-q11",
        code: "Câu 11",
        type: "multi",
        chapter: "SQL (TH 2–3)",
        points: 0.5,
        prompt: "Trong 4 phát biểu / câu lệnh MySQL sau trên bảng customers(customerNumber, customerName, country, state), chọn TẤT CẢ các phát biểu ĐÚNG:",
        options: [
          "SELECT customerName AS Ten FROM customers WHERE CHAR_LENGTH(Ten) > 10; chạy bình thường không báo lỗi",
          "SELECT * FROM customers WHERE state = NULL; trả về toàn bộ khách hàng chưa có thông tin bang",
          "SELECT country, COUNT(*) FROM customers WHERE COUNT(*) > 5 GROUP BY country; là cú pháp hợp lệ trong MySQL",
          "Hàm COUNT(state) luôn trả về cùng kết quả với COUNT(*) kể cả khi cột state có chứa giá trị NULL"
        ],
        answer: [],
        explain: "KHÔNG CÓ ĐÁP ÁN NÀO ĐÚNG (0/4)! • (A) Sai: WHERE chạy trước SELECT nên lỗi Unknown column 'Ten'. • (B) Sai: phải dùng IS NULL (= NULL luôn ra 0 dòng). • (C) Sai: cấm đặt hàm nhóm COUNT(*) trong WHERE, phải dùng HAVING. • (D) Sai: COUNT(state) bỏ qua NULL, còn COUNT(*) đếm tất cả mọi dòng!"
      },
      {
        id: "d1-q12",
        code: "Câu 12",
        type: "multi",
        chapter: "Chương 4",
        points: 0.5,
        prompt: "Cho lược đồ R(A, B, C, D, E) (đạt 1NF) với tập phụ thuộc hàm F = { AB → C, C → D, D → B, B → E }. Chọn TẤT CẢ các khẳng định ĐÚNG:",
        options: [
          "R có đúng 3 khóa dự tuyển là AB, AC và AD",
          "A, B, C, D là các thuộc tính khóa; chỉ có E là thuộc tính không khóa",
          "R vi phạm dạng chuẩn 2NF (do có phụ thuộc bộ phận B → E)",
          "F suy diễn được phụ thuộc hàm AC → E"
        ],
        answer: [0, 1, 2, 3],
        explain: "ĐÚNG HẾT CẢ 4 ĐÁP ÁN (4/4)! Tập nguồn là {A}, trung gian {B, C, D}. Kiểm tra: AB⁺ = AC⁺ = AD⁺ = {A,B,C,D,E} → đúng 3 khóa AB, AC, AD → A, B, C, D là thuộc tính khóa, chỉ E không khóa → B → E là phụ thuộc bộ phận vào 1 phần khóa AB (vi phạm 2NF) và AC → D → B → E nên AC → E ∈ F⁺!"
      },

      // --- DẠNG 3: ĐÚNG / SAI (4 câu × 0.25đ = 1.0đ) ---
      {
        id: "d1-q13",
        code: "Câu 13",
        type: "tf",
        chapter: "Chương 3",
        points: 0.25,
        prompt: "Trong một quan hệ, thứ tự các dòng (bộ) không quan trọng, và thứ tự các giá trị bên trong một bộ cũng không quan trọng.",
        answer: false,
        explain: "SAI! Thứ tự các DÒNG không quan trọng, nhưng thứ tự các giá trị TRONG MỘT BỘ là QUAN TRỌNG (Slide 19 Chương 3.1: <Nam, 40000> khác <40000, Nam>)."
      },
      {
        id: "d1-q14",
        code: "Câu 14",
        type: "tf",
        chapter: "Chương 3",
        points: 0.25,
        prompt: "Phép chiếu π_X(R) trong Đại số quan hệ luôn tự động loại bỏ các bộ trùng lặp trong kết quả trả về.",
        answer: true,
        explain: "ĐÚNG! Vì kết quả của phép toán ĐSQH là một quan hệ (tập hợp), không chứa 2 bộ giống hệt nhau. (Khác với SELECT trong SQL — SQL giữ trùng trừ khi viết DISTINCT)."
      },
      {
        id: "d1-q15",
        code: "Câu 15",
        type: "tf",
        chapter: "Chương 4",
        points: 0.25,
        prompt: "Một tập phụ thuộc hàm F luôn có duy nhất một phủ tối thiểu Fmin.",
        answer: false,
        explain: "SAI! Mọi tập F đều CÓ phủ tối thiểu, nhưng có thể có NHIỀU phủ tối thiểu khác nhau tùy thứ tự loại bỏ thuộc tính/PTH thừa (Slide 50 Chương 4)."
      },
      {
        id: "d1-q16",
        code: "Câu 16",
        type: "tf",
        chapter: "Chương 4",
        points: 0.25,
        prompt: "Nếu một lược đồ quan hệ R chỉ có một khóa duy nhất và khóa đó gồm đúng 1 thuộc tính (và R đã đạt 1NF), thì R chắc chắn đạt dạng chuẩn 2NF.",
        answer: true,
        explain: "ĐÚNG! Khi khóa chỉ có 1 thuộc tính thì không tồn tại tập con thực sự (khác rỗng) của khóa, nên không thể xảy ra phụ thuộc bộ phận vào khóa (Slide 66 Chương 4)."
      }
    ],

    // --- PHẦN II: TỰ LUẬN (5.0 điểm — 8 câu) ---
    essay: [
      // 4 câu Đại số quan hệ (2.5đ)
      {
        id: "d1-ra1",
        code: "ĐSQH 1",
        type: "ra",
        points: 0.5,
        prompt: "Đưa ra tên (TENNV), địa chỉ (DCHI) và tên đơn vị (TENDV) của tất cả các nhân viên làm việc cho đơn vị có tên 'Kinh doanh'.",
        keywords: ["π", "σ", "Kinh doanh", "NHANVIEN", "DONVI"],
        modelAnswer: `Cách viết tách bước (khuyên dùng):\nB1: DV_KD ← σ_(TENDV = 'Kinh doanh')(DONVI)\nB2: KQ ← π_(TENNV, DCHI, TENDV)(NHANVIEN ⋈_(NHANVIEN.MADV = DV_KD.MADV) DV_KD)\n\n(Hoặc dùng nối tự nhiên vì cùng tên cột MADV: NHANVIEN * DV_KD)`,
        note: "Nếu đề chỉ bảo 'tên' thì TENNV là đủ; viết thêm HONV, TENNV vẫn rất tốt. Đẩy phép chọn σ xuống trước phép nối giúp tối ưu và dễ đọc.",
        rubric: [
          { text: "Lọc đúng đơn vị 'Kinh doanh' từ bảng DONVI bằng σ", pts: 0.15 },
          { text: "Nối đúng NHANVIEN với DONVI theo cột MADV (⋈ hoặc *)", pts: 0.2 },
          { text: "Chiếu đúng 3 thuộc tính TENNV, DCHI, TENDV bằng π", pts: 0.15 }
        ]
      },
      {
        id: "d1-ra2",
        code: "ĐSQH 2",
        type: "ra",
        points: 0.5,
        prompt: "Đưa ra mã, họ và tên (MANV, HONV, TENNV) của các nhân viên KHÔNG có người phụ thuộc (thân nhân) nào.",
        keywords: ["π", "−", "NHANVIEN", "THANNHAN", "MANV"],
        modelAnswer: `B1: NV_CO_TN ← π_(MANV)(THANNHAN)\nB2: NV_KO_TN ← π_(MANV)(NHANVIEN) − NV_CO_TN\nB3: KQ ← π_(MANV, HONV, TENNV)(NV_KO_TN * NHANVIEN)`,
        note: "Tuyệt đối KHÔNG dùng phép trừ trực tiếp giữa bảng NHANVIEN (9 cột) và THANNHAN (5 cột) vì chúng KHÔNG khả hợp! Phải chiếu cả hai về đúng 1 cột MANV trước khi trừ, sau đó mới nối lại NHANVIEN để lấy HONV, TENNV.",
        rubric: [
          { text: "Chiếu đúng MANV từ NHANVIEN và từ THANNHAN để đảm bảo khả hợp", pts: 0.15 },
          { text: "Dùng phép trừ (−) đúng chiều: Tất cả NV − NV có thân nhân", pts: 0.2 },
          { text: "Nối lại bảng NHANVIEN và chiếu ra MANV, HONV, TENNV", pts: 0.15 }
        ]
      },
      {
        id: "d1-ra3",
        code: "ĐSQH 3",
        type: "ra",
        points: 0.75,
        prompt: "Tìm tên (HONV, TENNV) của các nhân viên làm việc trên TẤT CẢ các dự án do đơn vị có mã số 5 kiểm soát.",
        keywords: ["÷", "π", "σ", "DEAN", "NV_DEAN"],
        modelAnswer: `B1: DA_5 ← π_(MADA)(σ_(MADV = 5)(DEAN))        -- Tập mã đề án của đơn vị 5\nB2: NV_DA ← π_(MANV, MADA)(NV_DEAN)            -- BẮT BUỘC bỏ cột SOGIO!\nB3: MA_KQ ← NV_DA ÷ DA_5                       -- Mã NV làm tất cả đề án ở B1\nB4: KQ ← π_(HONV, TENNV)(MA_KQ * NHANVIEN)     -- Nối lấy họ tên`,
        note: "Bẫy lớn nhất: quên bước B2 bỏ cột SOGIO trước khi chia! Nếu viết NV_DEAN ÷ DA_5 thì sai hoàn toàn bản chất phép chia.",
        rubric: [
          { text: "B1: Tìm đúng tập số chia DA_5 chỉ gồm đúng 1 cột MADA của đơn vị 5", pts: 0.2 },
          { text: "B2: Chiếu NV_DEAN về đúng 2 cột (MANV, MADA), loại bỏ SOGIO", pts: 0.2 },
          { text: "B3: Thực hiện đúng phép chia NV_DA ÷ DA_5", pts: 0.2 },
          { text: "B4: Nối với NHANVIEN và chiếu ra HONV, TENNV", pts: 0.15 }
        ]
      },
      {
        id: "d1-ra4",
        code: "ĐSQH 4",
        type: "ra",
        points: 0.75,
        prompt: "Đưa ra tên đơn vị (TENDV) của các đơn vị có mức lương trung bình cao hơn mức lương trung bình của toàn công ty.",
        keywords: ["ℱ", "AVG", "LUONG", "MADV", "TENDV"],
        modelAnswer: `B1: TB_CTY(L_CTY) ← ℱ_(AVG(LUONG))(NHANVIEN)\nB2: TB_DV(MADV, L_DV) ← _(MADV)ℱ_(AVG(LUONG))(NHANVIEN)\nB3: DV_CAO ← π_(MADV)(TB_DV ⋈_(L_DV > L_CTY) TB_CTY)\nB4: KQ ← π_(TENDV)(DV_CAO * DONVI)`,
        note: "Nhớ đặt tên cột kết quả (L_CTY, L_DV) bằng phép đổi tên ρ hoặc ký hiệu ngoặc đơn (Slide 66 & 88) để so sánh không bị trùng tên.",
        rubric: [
          { text: "Tính đúng lương TB toàn công ty (bên trái ℱ để trống) và đặt tên cột", pts: 0.2 },
          { text: "Tính đúng lương TB từng đơn vị (gom nhóm theo MADV bên trái ℱ)", pts: 0.2 },
          { text: "So sánh L_DV > L_CTY bằng nối Theta (hoặc tích × kèm σ)", pts: 0.2 },
          { text: "Nối với bảng DONVI và chiếu ra TENDV", pts: 0.15 }
        ]
      },

      // 4 câu SQL (2.5đ)
      {
        id: "d1-sql1",
        code: "SQL 1",
        type: "sql",
        points: 0.5,
        prompt: "Liệt kê mã đơn (orderNumber), ngày đặt (orderDate) và trạng thái (status) của các đơn hàng đặt trong quý 1 năm 2004 mà CHƯA được giao (shippedDate chưa xác định). Sắp xếp theo orderDate tăng dần.",
        keywords: ["SELECT", "FROM", "orders", "IS NULL", "ORDER BY"],
        modelAnswer: `SELECT orderNumber, orderDate, status\nFROM orders\nWHERE YEAR(orderDate) = 2004\n  AND QUARTER(orderDate) = 1\n  AND shippedDate IS NULL\nORDER BY orderDate ASC;\n\n-- Hoặc thay điều kiện quý 1 bằng:\n-- orderDate BETWEEN '2004-01-01' AND '2004-03-31'`,
        note: "Nếu viết shippedDate = NULL thì bị trừ điểm nặng vì MySQL luôn trả về 0 dòng!",
        rubric: [
          { text: "Chọn đúng 3 cột từ bảng orders", pts: 0.1 },
          { text: "Lọc đúng quý 1 năm 2004 (YEAR+QUARTER hoặc BETWEEN)", pts: 0.15 },
          { text: "Dùng đúng shippedDate IS NULL (không dùng = NULL)", pts: 0.15 },
          { text: "Có ORDER BY orderDate ASC (hoặc ORDER BY orderDate)", pts: 0.1 }
        ]
      },
      {
        id: "d1-sql2",
        code: "SQL 2",
        type: "sql",
        points: 0.5,
        prompt: "Đếm số lượng đơn hàng của mỗi quốc gia (country của khách hàng). Hiển thị: country, orderCount. Chỉ hiển thị các quốc gia có NHIỀU HƠN 10 đơn hàng, sắp xếp theo orderCount giảm dần.",
        keywords: ["JOIN", "GROUP BY", "HAVING", "COUNT", "DESC"],
        modelAnswer: `SELECT c.country, COUNT(o.orderNumber) AS orderCount\nFROM customers c\nINNER JOIN orders o ON c.customerNumber = o.customerNumber\nGROUP BY c.country\nHAVING orderCount > 10\nORDER BY orderCount DESC;\n\n-- (Trong HAVING viết HAVING COUNT(o.orderNumber) > 10 càng chuẩn SQL!)`,
        note: "Không được viết WHERE COUNT(*) > 10! Điều kiện lọc trên hàm tổng hợp bắt buộc nằm trong HAVING.",
        rubric: [
          { text: "Nối đúng customers và orders theo customerNumber", pts: 0.15 },
          { text: "Gom nhóm GROUP BY c.country và đếm bằng COUNT", pts: 0.15 },
          { text: "Lọc đúng bằng HAVING > 10 (không dùng WHERE)", pts: 0.1 },
          { text: "Đặt bí danh orderCount và ORDER BY DESC", pts: 0.1 }
        ]
      },
      {
        id: "d1-sql3",
        code: "SQL 3",
        type: "sql",
        points: 0.75,
        prompt: "Liệt kê mã (employeeNumber), họ tên (lastName, firstName) của các nhân viên KHÔNG quản lý bất kỳ nhân viên nào khác (tức mã của họ không nằm trong cột reportsTo của nhân viên nào).",
        keywords: ["employees", "NOT EXISTS", "IS NOT NULL", "LEFT JOIN"],
        modelAnswer: `-- Cách 1 (An toàn nhất — NOT EXISTS):\nSELECT e.employeeNumber, e.lastName, e.firstName\nFROM employees e\nWHERE NOT EXISTS (\n    SELECT 1 FROM employees sub\n    WHERE sub.reportsTo = e.employeeNumber\n);\n\n-- Cách 2 (NOT IN nhưng PHẢI lọc NULL!):\nSELECT employeeNumber, lastName, firstName\nFROM employees\nWHERE employeeNumber NOT IN (\n    SELECT reportsTo FROM employees WHERE reportsTo IS NOT NULL\n);\n\n-- Cách 3 (SELF LEFT JOIN ... IS NULL):\nSELECT e.employeeNumber, e.lastName, e.firstName\nFROM employees e\nLEFT JOIN employees sub ON e.employeeNumber = sub.reportsTo\nWHERE sub.employeeNumber IS NULL;`,
        note: "Đây là BẪY KINH ĐIỂN ở Slide 15 Thực hành 4! Cột reportsTo của President (1002) là NULL. Nếu em viết NOT IN (SELECT reportsTo FROM employees) mà thiếu WHERE reportsTo IS NOT NULL thì kết quả ra 0 dòng!",
        rubric: [
          { text: "Hiểu đúng logic tự tham chiếu employeeNumber ↔ reportsTo trên bảng employees", pts: 0.25 },
          { text: "Xử lý được bẫy NULL của reportsTo (dùng NOT EXISTS, LEFT JOIN IS NULL, hoặc lọc IS NOT NULL trong NOT IN)", pts: 0.35 },
          { text: "Chọn đúng 3 cột employeeNumber, lastName, firstName và đúng cú pháp", pts: 0.15 }
        ]
      },
      {
        id: "d1-sql4",
        code: "SQL 4",
        type: "sql",
        points: 0.75,
        prompt: "Tìm TẤT CẢ các đơn hàng có tổng giá trị đơn hàng (SUM(quantityOrdered * priceEach)) LỚN HƠN giá trị trung bình của tất cả các đơn hàng. Hiển thị: orderNumber, totalValue.",
        keywords: ["SUM", "GROUP BY", "HAVING", "AVG", "FROM"],
        modelAnswer: `SELECT orderNumber,\n       SUM(quantityOrdered * priceEach) AS totalValue\nFROM orderdetails\nGROUP BY orderNumber\nHAVING SUM(quantityOrdered * priceEach) > (\n    SELECT AVG(orderTotal)\n    FROM (\n        SELECT orderNumber, SUM(quantityOrdered * priceEach) AS orderTotal\n        FROM orderdetails\n        GROUP BY orderNumber\n    ) AS t\n);`,
        note: "Hai lỗi hay gặp: (1) Quên đặt bí danh AS t cho bảng dẫn xuất trong FROM (lỗi 1248 MySQL). (2) Viết AVG(quantityOrdered * priceEach) trực tiếp — sai, vì đó là TB từng dòng hàng chứ không phải TB từng ĐƠN hàng!",
        rubric: [
          { text: "Tính đúng tổng giá trị từng đơn hàng (GROUP BY orderNumber, SUM)", pts: 0.2 },
          { text: "Viết đúng bảng dẫn xuất trong FROM kèm bí danh (AS t) để tính AVG theo đơn hàng", pts: 0.3 },
          { text: "So sánh đúng trong HAVING > (SELECT AVG(...))", pts: 0.15 },
          { text: "Hiển thị đúng 2 cột orderNumber, totalValue", pts: 0.1 }
        ]
      }
    ]
  },

  // ==========================================================================
  // ĐỀ SỐ 2: CHUẨN ĐỀ THI THẬT UET (QUẢN LÝ ĐÀO TẠO + BIKE STORE)
  // ==========================================================================
  {
    id: "de-2",
    featured: false,
    badge: "Đề chuẩn #2 · Sát đề cuối kỳ",
    title: "Đề Thi Thử Số 02 — Bẫy Nâng Cao & Thực Chiến BIKE STORE",
    subtitle: "CSDL tự luận: SINHVIEN – LOP (slide Chương 3.2) & BIKE STORE (đề thi cuối kỳ của em)",
    durationMinutes: 60,
    description:
      "Chứa các câu hỏi bẫy sắc sảo hơn (tương đương câu 12 điểm ER, phủ tối thiểu, tìm khóa, bẫy COUNT/DISTINCT, tính doanh thu trung bình ngày) trên chính CSDL BIKE STORE.",
    specs: [
      "Thời gian: 60 phút · Tổng 10.0 điểm",
      "Trắc nghiệm (5.0đ): 8 câu Chọn 1 (2.0đ) · 4 câu Chọn nhiều (2.0đ) · 4 câu Đúng/Sai (1.0đ)",
      "Tự luận (5.0đ): 4 câu Đại số quan hệ (2.5đ) · 4 câu SQL BIKE STORE (2.5đ)",
      "Phù hợp làm sau khi đã chữa xong Đề 01"
    ],
    raSchemaHtml: `
      <p style="margin:0.35rem 0;"><strong>Cho lược đồ CSDL QUẢN LÝ ĐÀO TẠO (Slide 83 &amp; 90 Chương 3.2):</strong></p>
      <ul style="margin:0.25rem 0;padding-left:1.25rem;font-family:var(--font-mono);font-size:0.88rem;">
        <li>SINHVIEN(<span class="pk">Masv</span>, Ho, Dem, Ten, Ngaysinh)</li>
        <li>LOP(<span class="pk">Malop</span>, Tenlop, Giaovien)</li>
        <li>SV_LOP(<span class="pk"><span class="fk">Masv</span>, <span class="fk">Malop</span></span>, Diem)</li>
      </ul>
      <p style="margin:0.3rem 0 0;font-size:0.84rem;color:var(--text-secondary);"><em>Ghi chú:</em> Một sinh viên có thể đăng ký nhiều lớp; nếu chưa thi thì <code>Diem</code> có thể <code>NULL</code>.</p>
    `,
    sqlSchemaHtml: `
      <p style="margin:0.35rem 0;"><strong>Cho lược đồ CSDL BIKE STORE (MySQL 8 — file mô tả của em):</strong></p>
      <ul style="margin:0.25rem 0;padding-left:1.25rem;font-family:var(--font-mono);font-size:0.88rem;">
        <li>brands(<span class="pk">brand_id</span>, brand_name)</li>
        <li>categories(<span class="pk">category_id</span>, category_name)</li>
        <li>products(<span class="pk">product_id</span>, product_name, <span class="fk">brand_id</span>, <span class="fk">category_id</span>, model_year, list_price)</li>
        <li>stocks(<span class="pk"><span class="fk">store_id</span>, <span class="fk">product_id</span></span>, quantity)</li>
        <li>customers(<span class="pk">customer_id</span>, first_name, last_name, phone, email, street, city, state, zip_code)</li>
        <li>stores(<span class="pk">store_id</span>, store_name, phone, email, city, state)</li>
        <li>staffs(<span class="pk">staff_id</span>, first_name, last_name, email, active, <span class="fk">store_id</span>, <span class="fk">manager_id</span>)</li>
        <li>orders(<span class="pk">order_id</span>, <span class="fk">customer_id</span>, order_status, order_date, required_date, shipped_date, <span class="fk">store_id</span>, <span class="fk">staff_id</span>)</li>
        <li>order_items(<span class="pk"><span class="fk">order_id</span>, item_id</span>, <span class="fk">product_id</span>, quantity, list_price, discount)</li>
      </ul>
      <p style="margin:0.3rem 0 0;font-size:0.84rem;color:var(--text-secondary);"><em>Công thức doanh thu 1 dòng:</em> <code>quantity * list_price * (1 - discount)</code>.</p>
    `,
    objective: [
      {
        id: "d2-q1",
        code: "Câu 1",
        type: "single",
        chapter: "Chương 3",
        points: 0.25,
        prompt: "Cho bảng T1(X, Y, Z) có 3 dòng: (10, a, 5), (15, b, 8), (25, a, 6) và bảng T2(A, B, C) có 3 dòng: (10, b, 6), (25, c, 3), (10, b, 5). Phép nối ngoài trái T1 ⟕_(T1.X = T2.A) T2 trả về bao nhiêu dòng? (Slide 97 Chương 3.2)",
        options: [
          "3 dòng",
          "4 dòng",
          "5 dòng",
          "6 dòng"
        ],
        answer: 1,
        explain: "Xét từng dòng của T1: (10,a,5) khớp 2 dòng A=10 của T2 → 2 dòng; (15,b,8) không khớp dòng nào nhưng vì là LEFT JOIN nên vẫn giữ (điền NULL) → 1 dòng; (25,a,6) khớp 1 dòng A=25 → 1 dòng. Tổng = 2 + 1 + 1 = 4 dòng!"
      },
      {
        id: "d2-q2",
        code: "Câu 2",
        type: "single",
        chapter: "Chương 3",
        points: 0.25,
        prompt: "Cho lược đồ EER có kiểu Union (CHUSOHUU là hợp của 3 lớp cha NGUOI(<u>CMND</u>), CONGTY(<u>MaCT</u>), NGANHANG(<u>MaNH</u>)). Khi chuyển sang mô hình quan hệ ta làm thế nào?",
        options: [
          "Gộp toàn bộ 3 bảng NGUOI, CONGTY, NGANHANG thành một bảng duy nhất",
          "Đưa cả 3 khóa CMND, MaCT, MaNH vào bảng CHUSOHUU làm khóa chính ghép",
          "Sao chép toàn bộ cột riêng của CHUSOHUU vào từng bảng cha, bỏ bảng con",
          "Tạo khóa thay thế MaCSH cho CHUSOHUU rồi đưa MaCSH làm FK về 3 bảng cha"
        ],
        answer: 3,
        explain: "Vì 3 lớp cha có khóa chính khác nhau, ta tạo khóa thay thế (surrogate key) MaCSH làm PK cho CHUSOHUU, rồi thêm MaCSH làm FK vào từng bảng lớp cha (Slide 50–51 Chương 3.1)."
      },
      {
        id: "d2-q3",
        code: "Câu 3",
        type: "single",
        chapter: "Chương 3",
        points: 0.25,
        prompt: "Trong MySQL, hàm SUBSTRING('MySQL Substring', 7, 3) trả về kết quả nào?",
        options: [
          "'Sub'",
          "' Su'",
          "'ubs'",
          "'Substring'"
        ],
        answer: 0,
        explain: "Vị trí trong SUBSTRING tính từ 1 (khác với LIMIT tính từ 0). Ký tự 1..6 là 'MySQL ', ký tự 7 là 'S', lấy 3 ký tự được 'Sub' (Slide 44 Thực hành 2)."
      },
      {
        id: "d2-q4",
        code: "Câu 4",
        type: "single",
        chapter: "Chương 3",
        points: 0.25,
        prompt: "Trong MySQL, hàm CONCAT('54 rue Royale', ', ', NULL) và CONCAT_WS(', ', '54 rue Royale', NULL) lần lượt trả về:",
        options: [
          "'54 rue Royale, ' và '54 rue Royale'",
          "NULL và NULL",
          "'54 rue Royale, NULL' và '54 rue Royale'",
          "NULL và '54 rue Royale'"
        ],
        answer: 3,
        explain: "CONCAT trả về NULL ngay khi có bất kỳ đối số nào là NULL; còn CONCAT_WS tự động bỏ qua giá trị NULL (Slide 45 Thực hành 2)."
      },
      {
        id: "d2-q5",
        code: "Câu 5",
        type: "single",
        chapter: "Chương 4",
        points: 0.25,
        prompt: "Tìm phủ tối thiểu Fmin của tập phụ thuộc hàm F = { A → BC, B → C, AB → D, D → E, AD → E } (Bài tập 5a Slide 52 Chương 4):",
        options: [
          "{ A → B, A → C, A → D, D → E }",
          "{ A → B, B → C, AB → D, D → E }",
          "{ A → B, B → C, A → D, D → E }",
          "{ A → B, A → C, B → C, A → D, D → E }"
        ],
        answer: 2,
        explain: "B1 tách: A→B, A→C, B→C, AB→D, D→E, AD→E. B2 rút vế trái: AB→D còn A→D (vì B∈A⁺); AD→E còn D→E (vì E∈D⁺). B3 bỏ thừa: A→C thừa vì suy ra được từ A→B→C. Còn lại {A→B, B→C, A→D, D→E}!"
      },
      {
        id: "d2-q6",
        code: "Câu 6",
        type: "single",
        chapter: "Chương 4",
        points: 0.25,
        prompt: "Từ tập phụ thuộc hàm F = { AB → C, C → D }, khẳng định suy diễn nào sau đây là SAI?",
        options: [
          "F ⊨ A → C",
          "F ⊨ AB → D",
          "F ⊨ AB → CD",
          "F ⊨ ABC → D"
        ],
        answer: 0,
        explain: "Không bao giờ được tách vế trái! (A)⁺ = {A} không chứa C nên F KHÔNG suy diễn ra A → C."
      },
      {
        id: "d2-q7",
        code: "Câu 7",
        type: "single",
        chapter: "Chương 4",
        points: 0.25,
        prompt: "Cho quan hệ R(A, B, C, D) với F = { AB → C, C → D }. Phép tách nào sau đây ĐẢM BẢO nối không mất mát thông tin (lossless join)?",
        options: [
          "R1(A, C) và R2(B, C, D)",
          "R1(A, B, C) và R2(C, D)",
          "R1(A, B, D) và R2(A, C)",
          "R1(A, D) và R2(B, C, D)"
        ],
        answer: 1,
        explain: "Điều kiện nối không mất mát cho 2 bảng R1, R2 là (R1 ∩ R2) → R1 hoặc (R1 ∩ R2) → R2. Với R1(A,B,C) và R2(C,D): giao là {C}, mà C⁺ = {C, D} = R2 → Đảm bảo không mất mát!"
      },
      {
        id: "d2-q8",
        code: "Câu 8",
        type: "single",
        chapter: "Chương 4",
        points: 0.25,
        prompt: "Cho bảng r gồm 4 dòng trên R(A, B, C): (1, x, m), (1, y, n), (2, x, m), (3, y, m). Trên thể hiện r này, những phụ thuộc hàm nào BỊ VI PHẠM?",
        options: [
          "Chỉ có A → B và B → C bị vi phạm",
          "Chỉ có B → C và C → B bị vi phạm",
          "Cả ba A → B, B → C và C → B bị vi phạm",
          "Chỉ có duy nhất A → B bị vi phạm"
        ],
        answer: 2,
        explain: "• A→B vi phạm do (1,x,m) và (1,y,n) cùng A=1 nhưng x≠y. • B→C vi phạm do (1,y,n) và (3,y,m) cùng B=y nhưng n≠m. • C→B vi phạm do (1,x,m) và (3,y,m) cùng C=m nhưng x≠y."
      },

      // --- CHỌN NHIỀU ĐÁP ÁN (4 × 0.5đ = 2.0đ) ---
      {
        id: "d2-q9",
        code: "Câu 9",
        type: "multi",
        chapter: "Chương 3",
        points: 0.5,
        prompt: "Một hệ thống quản lý dự án gồm: Dự án được phân rã thành nhiều Phần việc; mỗi Phần việc giao cho 1 Chi nhánh (1 chi nhánh làm nhiều phần việc); Nhân viên tham gia nhiều Phần việc và ngược lại; Phần việc dùng nhiều Tài nguyên và ngược lại. Chọn TẤT CẢ các phát biểu ĐÚNG:",
        options: [
          "Mô hình ER gồm 5 kiểu thực thể mạnh (Dự án, Phần việc, Chi nhánh, Nhân viên, Tài nguyên)",
          "Mô hình ER có 2 mối liên kết 1–N (Dự án–Phần việc, Chi nhánh–Phần việc) và 2 mối liên kết M–N (Nhân viên–Phần việc, Phần việc–Tài nguyên)",
          "Khi chuyển chuẩn sang mô hình quan hệ, tổng số quan hệ thu được là 7 quan hệ",
          "Liên kết 1–N giữa Chi nhánh và Phần việc không tạo bảng mới mà đưa khóa chính của Chi nhánh làm khóa ngoại sang bảng Phần việc"
        ],
        answer: [0, 1, 2, 3],
        explain: "ĐÚNG HẾT CẢ 4 ĐÁP ÁN (4/4)! Đây là câu chuẩn đề thi 12 điểm UET: 5 thực thể mạnh + 2 liên kết 1–N (kéo khóa bên 1 sang bên N, không thêm bảng) + 2 liên kết M–N (tạo thêm 2 bảng) = 7 quan hệ!"
      },
      {
        id: "d2-q10",
        code: "Câu 10",
        type: "multi",
        chapter: "Chương 3",
        points: 0.5,
        prompt: "Cho bảng customers có 122 dòng, trong đó cột state có 49 dòng khác NULL (18 giá trị khác nhau) và 73 dòng NULL. Chọn TẤT CẢ các phát biểu ĐÚNG trong MySQL:",
        options: [
          "COUNT(*) trả về 122 (đếm mọi dòng kể cả NULL)",
          "COUNT(state) trả về 49 (chỉ đếm dòng khác NULL)",
          "COUNT(DISTINCT state) trả về 19 (tính cả NULL)",
          "COUNT(DISTINCT state) trả về 18 (bỏ qua NULL)"
        ],
        answer: [0, 1, 3],
        explain: "Tất cả các hàm nhóm (trừ COUNT(*)) đều bỏ qua NULL! Do đó COUNT(*)=122, COUNT(state)=49, COUNT(DISTINCT state)=18 (Slide 5 Thực hành 3)."
      },
      {
        id: "d2-q11",
        code: "Câu 11",
        type: "multi",
        chapter: "Chương 4",
        points: 0.5,
        prompt: "Cho quan hệ R(A, B, C, D, E, G) với F = { AB → C, C → D, D → B, BE → G, G → A } (Bài tập 6 Slide 55). Chọn TẤT CẢ các khẳng định ĐÚNG:",
        options: [
          "Thuộc tính E bắt buộc có mặt trong mọi khóa của R",
          "Các khóa dự tuyển của R bao gồm BE, CE và DE",
          "Tập thuộc tính EG cũng là một khóa dự tuyển của R",
          "Hai thuộc tính A và G là thuộc tính không khóa của R"
        ],
        answer: [0, 1, 3],
        explain: "Chỉ E không xuất hiện ở vế phải → E thuộc mọi khóa. Thử: BE⁺ = CE⁺ = DE⁺ = U (đều là khóa!). Còn EG⁺ = {A, E, G} ≠ U nên EG KHÔNG phải khóa! Hợp các khóa là {B, C, D, E} → A và G là thuộc tính không khóa."
      },
      {
        id: "d2-q12",
        code: "Câu 12",
        type: "multi",
        chapter: "Chương 4",
        points: 0.5,
        prompt: "Chọn TẤT CẢ các khẳng định ĐÚNG về chuẩn hóa dữ liệu (2NF, 3NF, BCNF và phân rã quan hệ):",
        options: [
          "Mọi lược đồ quan hệ đạt 3NF thì chắc chắn đạt BCNF",
          "Mọi phép tách lược đồ về BCNF đều luôn bảo toàn được tất cả các phụ thuộc hàm ban đầu",
          "Phép tách R thành R1 và R2 luôn đảm bảo nối không mất mát thông tin miễn là R1 ∩ R2 ≠ ∅",
          "Một lược đồ có khóa duy nhất (A, B) và tồn tại phụ thuộc hàm A → C (với C là thuộc tính không khóa) vẫn đạt dạng chuẩn 2NF"
        ],
        answer: [],
        explain: "KHÔNG CÓ ĐÁP ÁN NÀO ĐÚNG (0/4)! • (A) Sai: BCNF ⇒ 3NF, chiều ngược lại sai (vd R(A,B,C), {AB→C, C→B}). • (B) Sai: tách BCNF có thể làm mất tính bảo toàn PTH. • (C) Sai: phần giao R1 ∩ R2 phải là siêu khóa của R1 hoặc R2 mới không mất mát. • (D) Sai: A → C là phụ thuộc bộ phận nên vi phạm 2NF!"
      },

      // --- ĐÚNG / SAI (4 × 0.25đ = 1.0đ) ---
      {
        id: "d2-q13",
        code: "Câu 13",
        type: "tf",
        chapter: "Chương 3",
        points: 0.25,
        prompt: "Trong MySQL, mệnh đề FULL OUTER JOIN được hỗ trợ trực tiếp giống như LEFT JOIN và RIGHT JOIN.",
        answer: false,
        explain: "SAI! MySQL KHÔNG hỗ trợ trực tiếp FULL OUTER JOIN; muốn làm phải mô phỏng bằng cách lấy (LEFT JOIN) UNION (RIGHT JOIN) (Slide 31 Thực hành 3)."
      },
      {
        id: "d2-q14",
        code: "Câu 14",
        type: "tf",
        chapter: "Chương 3",
        points: 0.25,
        prompt: "Khi dùng toán tử UNION (không ghi ALL) giữa 2 câu lệnh SELECT, MySQL mặc định loại bỏ các dòng trùng lặp và lấy tên cột theo câu SELECT đầu tiên.",
        answer: true,
        explain: "ĐÚNG! UNION mặc định là UNION DISTINCT và tiêu đề cột lấy theo câu SELECT đầu tiên (Slide 33 Thực hành 2)."
      },
      {
        id: "d2-q15",
        code: "Câu 15",
        type: "tf",
        chapter: "Chương 4",
        points: 0.25,
        prompt: "Trong một bảng thực tế, nếu hai bộ bất kỳ hiện tại có giá trị cột X bằng nhau đều có giá trị cột Y bằng nhau, ta có thể khẳng định chắc chắn lược đồ đó có phụ thuộc hàm X → Y.",
        answer: false,
        explain: "SAI! Phụ thuộc hàm là tính chất ngữ nghĩa (do nghiệp vụ xác định), phải đúng trên MỌI thể hiện hợp lệ, không được suy đoán chỉ từ 1 thể hiện hiện tại (Slide 10 Chương 4)."
      },
      {
        id: "d2-q16",
        code: "Câu 16",
        type: "tf",
        chapter: "Chương 4",
        points: 0.25,
        prompt: "Cho quan hệ LICHHOC(MaSV, MonHoc, MaGV, Diem) với F = { (MaSV, MonHoc) → MaGV, Diem ; MaGV → MonHoc }. Quan hệ này đạt dạng chuẩn BCNF.",
        answer: false,
        explain: "SAI! Vì phụ thuộc hàm không tầm thường MaGV → MonHoc có vế trái MaGV KHÔNG phải là siêu khóa (MaGV⁺ = {MaGV, MonHoc}). Nó chỉ đạt 3NF (Slide 88 Chương 4)."
      }
    ],

    essay: [
      // 4 câu ĐSQH (2.5đ)
      {
        id: "d2-ra1",
        code: "ĐSQH 1",
        type: "ra",
        points: 0.5,
        prompt: "Đưa ra danh sách mã, họ, tên (Masv, Ho, Dem, Ten) các sinh viên đăng ký CẢ HAI lớp có mã 'L01' và 'L02'.",
        keywords: ["∩", "σ", "π", "L01", "L02"],
        modelAnswer: `B1: SV_L01 ← π_(Masv)(σ_(Malop = 'L01')(SV_LOP))\nB2: SV_L02 ← π_(Masv)(σ_(Malop = 'L02')(SV_LOP))\nB3: KQ ← π_(Masv, Ho, Dem, Ten)((SV_L01 ∩ SV_L02) * SINHVIEN)`,
        note: "Tuyệt đối KHÔNG viết σ_(Malop='L01' ∧ Malop='L02')(SV_LOP) vì một dòng trong SV_LOP chỉ mang 1 mã lớp, viết thế kết quả luôn rỗng!",
        rubric: [
          { text: "Lấy đúng tập Masv học L01 và tập Masv học L02", pts: 0.15 },
          { text: "Dùng phép giao (∩) để lấy sinh viên học cả hai lớp", pts: 0.2 },
          { text: "Nối với SINHVIEN và chiếu ra Masv, Ho, Dem, Ten", pts: 0.15 }
        ]
      },
      {
        id: "d2-ra2",
        code: "ĐSQH 2",
        type: "ra",
        points: 0.5,
        prompt: "Đưa ra mã và tên (Masv, Ho, Dem, Ten) của các sinh viên KHÔNG nợ môn nào (tất cả các lớp đã có điểm đều có Diem ≥ 5, chỉ xét sinh viên có mặt trong SV_LOP).",
        keywords: ["−", "π", "σ", "Diem", "SV_LOP"],
        modelAnswer: `B1: SV_NO ← π_(Masv)(σ_(Diem < 5)(SV_LOP))\nB2: SV_DAT ← π_(Masv)(SV_LOP) − SV_NO\nB3: KQ ← π_(Masv, Ho, Dem, Ten)(SV_DAT * SINHVIEN)\n\n-- (Nếu xét cả SV có trong SINHVIEN: thay π_(Masv)(SV_LOP) bằng π_(Masv)(SINHVIEN))`,
        note: "Không viết π_Masv(σ_(Diem≥5)(SV_LOP)) vì sinh viên có 1 môn 8 điểm và 1 môn 2 điểm vẫn bị lọt vào!",
        rubric: [
          { text: "Lọc đúng tập Masv có ít nhất 1 môn Diem < 5", pts: 0.15 },
          { text: "Dùng phép trừ (−): Tất cả Masv − Masv bị nợ", pts: 0.2 },
          { text: "Nối với SINHVIEN để lấy đầy đủ Masv, Ho, Dem, Ten", pts: 0.15 }
        ]
      },
      {
        id: "d2-ra3",
        code: "ĐSQH 3",
        type: "ra",
        points: 0.75,
        prompt: "Đưa ra danh sách sinh viên (Masv, Ho, Dem, Ten) đăng ký TẤT CẢ các lớp do giáo viên 'Lê Đức Hòa' dạy.",
        keywords: ["÷", "π", "σ", "Lê Đức Hòa", "LOP"],
        modelAnswer: `B1: LOP_HOA ← π_(Malop)(σ_(Giaovien = 'Lê Đức Hòa')(LOP))\nB2: SV_DK ← π_(Masv, Malop)(SV_LOP)     -- Nhớ bỏ cột Diem!\nB3: MA_KQ ← SV_DK ÷ LOP_HOA\nB4: KQ ← π_(Masv, Ho, Dem, Ten)(MA_KQ * SINHVIEN)`,
        note: "Slide 83 Chương 3.2! Nhớ bỏ cột Diem ở Bước 2 trước khi thực hiện phép chia ÷.",
        rubric: [
          { text: "B1: Lấy đúng tập số chia gồm 1 cột Malop do 'Lê Đức Hòa' dạy", pts: 0.2 },
          { text: "B2: Chiếu SV_LOP về đúng 2 cột (Masv, Malop), bỏ cột Diem", pts: 0.2 },
          { text: "B3: Chia đúng SV_DK ÷ LOP_HOA", pts: 0.2 },
          { text: "B4: Nối với SINHVIEN và chiếu đúng 4 cột yêu cầu", pts: 0.15 }
        ]
      },
      {
        id: "d2-ra4",
        code: "ĐSQH 4",
        type: "ra",
        points: 0.75,
        prompt: "Đưa ra danh sách sinh viên (Masv, Ho, Dem, Ten) có điểm trung bình (AVG(Diem)) CAO NHẤT.",
        keywords: ["ℱ", "AVG", "MAX", "Diem", "SINHVIEN"],
        modelAnswer: `B1: DTB(Masv, TB) ← _(Masv)ℱ_(AVG(Diem))(SV_LOP)\nB2: MAX_TB(M) ← ℱ_(MAX(TB))(DTB)\nB3: SV_MAX ← π_(Masv)(DTB ⋈_(TB = M) MAX_TB)\nB4: KQ ← π_(Masv, Ho, Dem, Ten)(SV_MAX * SINHVIEN)`,
        note: "Bài tập 3 Slide 90 Chương 3.2! Không được viết MAX(AVG(Diem)) lồng trong 1 lần ℱ — phải tách làm 2 bước gom nhóm.",
        rubric: [
          { text: "B1: Gom nhóm theo Masv tính AVG(Diem) và đặt tên cột (TB)", pts: 0.2 },
          { text: "B2: Tính MAX(TB) trên toàn bộ kết quả B1 (bên trái ℱ để trống)", pts: 0.2 },
          { text: "B3: Nối điều kiện TB = M để lấy mọi Masv đạt điểm TB cao nhất", pts: 0.2 },
          { text: "B4: Nối với SINHVIEN và chiếu Masv, Ho, Dem, Ten", pts: 0.15 }
        ]
      },

      // 4 câu SQL trên BIKE STORE (2.5đ)
      {
        id: "d2-sql1",
        code: "SQL 1",
        type: "sql",
        points: 0.5,
        prompt: "Liệt kê 10 sản phẩm có giá niêm yết (list_price) cao nhất với các thông tin: product_name, brand_name, category_name, list_price. Sắp xếp theo list_price giảm dần.",
        keywords: ["JOIN", "brands", "categories", "ORDER BY", "LIMIT"],
        modelAnswer: `SELECT p.product_name, b.brand_name, c.category_name, p.list_price\nFROM products p\nINNER JOIN brands b ON p.brand_id = b.brand_id\nINNER JOIN categories c ON p.category_id = c.category_id\nORDER BY p.list_price DESC\nLIMIT 10;`,
        note: "Chú ý nối đủ 3 bảng products — brands — categories (tương tự Câu 3 đề thi Bike Store!).",
        rubric: [
          { text: "Nối đúng products với brands và categories", pts: 0.2 },
          { text: "Chọn đúng 4 cột theo yêu cầu", pts: 0.1 },
          { text: "Sắp xếp ORDER BY list_price DESC và LIMIT 10", pts: 0.2 }
        ]
      },
      {
        id: "d2-sql2",
        code: "SQL 2",
        type: "sql",
        points: 0.5,
        prompt: "Liệt kê top 5 khách hàng chi tiêu nhiều nhất gồm: customer_id, full_name (nối first_name và last_name cách nhau 1 dấu cách), total_spent.",
        keywords: ["CONCAT", "SUM", "discount", "GROUP BY", "LIMIT"],
        modelAnswer: `SELECT c.customer_id,\n       CONCAT(c.first_name, ' ', c.last_name) AS full_name,\n       SUM(oi.quantity * oi.list_price * (1 - oi.discount)) AS total_spent\nFROM customers c\nINNER JOIN orders o ON c.customer_id = o.customer_id\nINNER JOIN order_items oi ON o.order_id = oi.order_id\nGROUP BY c.customer_id, c.first_name, c.last_name\nORDER BY total_spent DESC\nLIMIT 5;`,
        note: "Câu 5 đề thi Bike Store! Nhớ dùng oi.list_price (giá tại thời điểm mua), không dùng p.list_price (giá niêm yết hiện tại), và gom nhóm theo đủ (customer_id, first_name, last_name) để không bị lỗi ONLY_FULL_GROUP_BY trong MySQL 8.",
        rubric: [
          { text: "Nối đúng 3 bảng customers → orders → order_items", pts: 0.15 },
          { text: "Tạo cột full_name bằng CONCAT(first_name, ' ', last_name)", pts: 0.1 },
          { text: "Tính đúng SUM(quantity * list_price * (1 - discount)) AS total_spent", pts: 0.15 },
          { text: "GROUP BY đúng, ORDER BY total_spent DESC, LIMIT 5", pts: 0.1 }
        ]
      },
      {
        id: "d2-sql3",
        code: "SQL 3",
        type: "sql",
        points: 0.75,
        prompt: "Tính doanh thu trung bình theo ngày trong từng tháng của năm 2018 (chỉ tính trên những ngày có phát sinh giao dịch). Hiển thị: month, avg_daily_revenue.",
        keywords: ["2018", "MONTH", "GROUP BY", "COUNT", "DISTINCT"],
        modelAnswer: `-- Cách 1 (Gọn nhất — Tổng doanh thu tháng / Số ngày khác nhau có đơn):\nSELECT MONTH(o.order_date) AS month,\n       SUM(oi.quantity * oi.list_price * (1 - oi.discount))\n         / COUNT(DISTINCT o.order_date) AS avg_daily_revenue\nFROM orders o\nINNER JOIN order_items oi ON o.order_id = oi.order_id\nWHERE YEAR(o.order_date) = 2018\nGROUP BY MONTH(o.order_date)\nORDER BY month ASC;\n\n-- Cách 2 (Dùng bảng dẫn xuất tính tổng từng ngày trước, rồi AVG):\nSELECT MONTH(order_date) AS month,\n       AVG(daily_rev) AS avg_daily_revenue\nFROM (\n    SELECT o.order_date,\n           SUM(oi.quantity * oi.list_price * (1 - oi.discount)) AS daily_rev\n    FROM orders o\n    INNER JOIN order_items oi ON o.order_id = oi.order_id\n    WHERE YEAR(o.order_date) = 2018\n    GROUP BY o.order_date\n) AS d\nGROUP BY MONTH(order_date)\nORDER BY month ASC;`,
        note: "Câu 6 đề thi Bike Store! Rất nhiều bạn bị nhầm thành AVG(quantity * list_price * (1 - discount)) — đó là doanh thu trung bình của MỖI DÒNG ĐƠN HÀNG, không phải của MỖI NGÀY!",
        rubric: [
          { text: "Nối orders với order_items và lọc đúng năm 2018", pts: 0.2 },
          { text: "Tính đúng doanh thu theo ngày (chia COUNT(DISTINCT order_date) hoặc dùng bảng dẫn xuất gom theo order_date rồi AVG)", pts: 0.4 },
          { text: "Gom nhóm theo tháng và hiển thị đúng month, avg_daily_revenue", pts: 0.15 }
        ]
      },
      {
        id: "d2-sql4",
        code: "SQL 4",
        type: "sql",
        points: 0.75,
        prompt: "Viết 1 câu truy vấn liệt kê TẤT CẢ các cửa hàng (store_id, store_name) cùng tổng doanh thu (total_revenue). Lưu ý: nếu có cửa hàng chưa bán được đơn nào thì vẫn phải hiển thị với doanh thu bằng 0; sắp xếp giảm dần.",
        keywords: ["LEFT JOIN", "IFNULL", "COALESCE", "SUM", "GROUP BY"],
        modelAnswer: `SELECT s.store_id,\n       s.store_name,\n       IFNULL(SUM(oi.quantity * oi.list_price * (1 - oi.discount)), 0) AS total_revenue\nFROM stores s\nLEFT JOIN orders o ON s.store_id = o.store_id\nLEFT JOIN order_items oi ON o.order_id = oi.order_id\nGROUP BY s.store_id, s.store_name\nORDER BY total_revenue DESC;\n\n-- (Có thể thay IFNULL bằng COALESCE(..., 0))`,
        note: "Chú ý 2 điểm: (1) Phải dùng LEFT JOIN ở CẢ HAI bước nối (nếu nối thứ 2 viết INNER JOIN thì cửa hàng chưa có đơn vẫn bị rơi mất!). (2) Bọc IFNULL/COALESCE(..., 0) để biến NULL thành 0.",
        rubric: [
          { text: "Dùng LEFT JOIN liên tiếp stores → orders → order_items", pts: 0.3 },
          { text: "Tính SUM doanh thu và dùng IFNULL/COALESCE để đổi NULL thành 0", pts: 0.25 },
          { text: "GROUP BY s.store_id, s.store_name và ORDER BY total_revenue DESC", pts: 0.2 }
        ]
      }
    ]
  }
];

/* ============================================================================
   CHỮA CHI TIẾT ĐỀ CŨ UET & ĐỀ CUỐI KỲ BIKE STORE (Từ file người dùng gửi)
   ============================================================================ */
window.PAST_EXAMS_DATA = [
  {
    group: "Phần A — Chữa file 'Một số câu hỏi trong đề thi!' (UET)",
    items: [
      {
        title: "Câu 1: Khẳng định nào đúng nhất về quan hệ 1NF?",
        body: "a. Gây khó khăn truy vấn · b. Sửa đổi bổ sung thuận tiện · c. Ẩn chứa dị thường thông tin · d. Đơn giản.",
        answer: "<strong>Đáp án: c.</strong> Quan hệ mới đạt 1NF chỉ mới đảm bảo ô nguyên tố (không đa trị/lặp), chưa loại bỏ phụ thuộc bộ phận (2NF) và bắc cầu (3NF) nên vẫn còn rất nhiều dị thường chèn/sửa/xóa."
      },
      {
        title: "Câu 2 (12 điểm — Hay mất điểm nhất!): Hệ thống quản lý công ty vận tải đường bộ",
        body: "Hệ thống lưu trữ thông tin về: loại phương tiện, từng phương tiện, các tuyến đường và các lái xe. Một phương tiện chỉ thuộc 1 loại PT, 1 loại PT có nhiều PT. Công ty khai thác cố định một số tuyến đường. Khi có nhu cầu vận chuyển trên 1 tuyến, 1 tài xế được phân công sử dụng PT phù hợp, chạy tuyến đó.",
        answer: `
          <p><strong>Phân tích từng bước:</strong></p>
          <ul>
            <li>4 thực thể chính đề liệt kê rõ: <code>LoaiPT</code>, <code>PhuongTien</code>, <code>TuyenDuong</code>, <code>LaiXe</code>.</li>
            <li>Liên kết 1-N: <code>LoaiPT (1) — (N) PhuongTien</code> (không tạo bảng mới).</li>
            <li>Sự kiện phân công chạy tuyến (liên kết 3 ngôi giữa <code>LaiXe</code>, <code>PhuongTien</code>, <code>TuyenDuong</code> — hoặc thực thể hóa thành thực thể thứ 5 <code>ChuyenDi/PhanCong</code> nối 1-N tới 3 thực thể trên): tạo thêm <strong>1 bảng</strong>.</li>
            <li>Tổng số quan hệ = 4 + 1 = <strong>5 quan hệ</strong> → <strong>Đáp án đúng: b. Lược đồ quan hệ của bài toán gồm 5 quan hệ.</strong></li>
          </ul>
          <p style="color:var(--err-text);"><em>Tại sao loại a, c, e?</em> Vì đề bài KHÔNG hề có liên kết M-N nào (mỗi chuyến chỉ có 1 tài xế, 1 phương tiện, 1 tuyến đường). Nếu coi <code>PhanCong</code> là thực thể thứ 5 thì có 5 thực thể, <strong>4 liên kết 1-N và 0 liên kết M-N</strong> (còn đáp án e ghi 1 liên kết M-N là sai).</p>
        `
      },
      {
        title: "Câu 3: Phép toán nào thuộc Đại số quan hệ?",
        body: "a. TRANSPOSE · b. SORT · c. JOIN · d. MERGE.",
        answer: "<strong>Đáp án: c. JOIN.</strong> (Các phép ĐSQH gồm: σ, π, ρ, ∪, ∩, −, ×, ⋈ JOIN, ÷, ℱ, nối ngoài. Không có phép SORT vì quan hệ là tập hợp không có thứ tự!)."
      },
      {
        title: "Câu 4: Khẳng định đúng nhất về phụ thuộc bắc cầu?",
        body: "a. A→B, B→C ⇒ AC→BC · b. Xác định thứ 2 hoặc thứ 3... · c. Xác định thứ 2 thì xác định thứ 3 · d. Nếu A→B và B→C suy ra A→C.",
        answer: "<strong>Đáp án: d.</strong> Quy tắc 3 (Bắc cầu) trong hệ tiên đề Armstrong: <code>{A → B, B → C} ⊨ A → C</code>."
      },
      {
        title: "Câu 5: Mô hình dữ liệu là gì?",
        body: "a. Cấu trúc logic và những thao tác trong CSDL cho phép biểu diễn dữ liệu và thực thi những phép toán xử lý dữ liệu · b. Mô tả CSDL về cấu trúc và luật... · c. Logic vị từ · d. Thực thể và quan hệ.",
        answer: "<strong>Đáp án: a.</strong> (Câu b là <em>lược đồ CSDL</em>; câu d là <em>mô hình ER</em>)."
      },
      {
        title: "Câu 6: Việc lưu trữ dữ liệu của quan hệ cần đảm bảo?",
        body: "a. Có dị thường, không cần toàn vẹn · b. Không dị thường, đảm bảo độc lập · c. Không dị thường, không cần toàn vẹn · d. Không dị thường thông tin, bảo đảm tính toàn vẹn dữ liệu.",
        answer: "<strong>Đáp án: d.</strong>"
      },
      {
        title: "Câu 7: Trong quá trình chuẩn hóa, cần tách quan hệ về dạng chuẩn cao...",
        body: "a. Không mất độc lập · b. Và không mất mát thông tin · c. Đảm bảo toàn vẹn · d. Biểu diễn duy nhất.",
        answer: "<strong>Đáp án: b.</strong> Nối không mất mát thông tin (không sinh bộ giả) là điều kiện sống còn khi phân rã."
      },
      {
        title: "Câu 8 (Nhiều điểm — LƯU Ý ĐỀ GỐC BỊ GÕ NHẦM!): Hệ thống quản lý dịch vụ du lịch",
        body: "Lưu thông tin về Tour du lịch và Khách hàng. Một khách hàng đăng ký 1 hoặc nhiều tour, mỗi tour cần có số lượng khách tối thiểu và tối đa được đăng ký. (File PDF ghi đáp án a và c giống hệt nhau: '...thuộc tính của Khách hàng'; b và d: '...thuộc tính của liên kết').",
        answer: `
          <p><strong>Đáp án chuẩn bản chất:</strong> Hai kiểu thực thể <code>Tour</code> và <code>KhachHang</code>, quan hệ <strong>n-n</strong> giữa chúng, cùng với <strong>số lượng tối thiểu và tối đa là thuộc tính của TOUR</strong>!</p>
          <p><em>Cô Yến cảnh báo:</em> Trong file PDF chụp lại của em, câu <strong>a</strong> và câu <strong>c</strong> bị in trùng chữ <em>"Khách hàng"</em> — đề gốc chắc chắn 1 trong 2 câu đó là <em>"...của Tour"</em>! Khi đi thi gặp câu này, em chọn đúng dòng nào ghi <strong>"quan hệ n-n ... là thuộc tính của Tour"</strong> (vì mỗi tour có quy định tối thiểu/tối đa riêng, KHÔNG thuộc Khách hàng và KHÔNG thuộc từng lượt đăng ký của liên kết!).</p>
        `
      },
      {
        title: "Câu 9 (12 điểm): Công ty thực hiện các dự án lớn",
        body: "Dự án phân rã thành nhiều phần. Mỗi phần giao cho 1 chi nhánh. Nhân viên tham gia bất kỳ phần việc nào. Phần việc dùng nhiều tài nguyên/component trong kho.",
        answer: `
          <p><strong>Đếm theo đúng công thức cô dạy:</strong></p>
          <ul>
            <li>5 kiểu thực thể: <code>DuAn</code>, <code>PhanViec</code>, <code>ChiNhanh</code>, <code>NhanVien</code>, <code>TaiNguyen</code>.</li>
            <li>2 liên kết 1-N: <code>DuAn (1)—(N) PhanViec</code>, <code>ChiNhanh (1)—(N) PhanViec</code> → <em>không thêm bảng</em>.</li>
            <li>2 liên kết M-N: <code>NhanVien (M)—(N) PhanViec</code>, <code>TaiNguyen (M)—(N) PhanViec</code> → <em>thêm 2 bảng</em>.</li>
          </ul>
          <p>→ Tổng = 5 + 2 = <strong>7 quan hệ</strong>! So với 6 phương án a–f trong file PDF: a sai (ghi 1 M-N), b sai (ghi 4 thực thể), c sai (ghi 4 thực thể) → <strong>Đáp án đúng duy nhất là f. Mô hình quan hệ của bài toán gồm 7 quan hệ</strong> (khớp hoàn toàn với tờ bài chữa màu xanh em gửi!).</p>
        `
      }
    ]
  },
  {
    group: "Phần B — Đáp án trọn bộ 10 câu Đề thi cuối kỳ BIKE STORE (MySQL 8)",
    items: [
      {
        title: "Câu 1 (1đ): Visualize ER Diagram trong MySQL Workbench",
        body: "Tạo CSDL từ 2 file create table & load data, sau đó xuất ER Diagram.",
        answer: "Trong MySQL Workbench: mở kết nối → chọn menu <strong>Database → Reverse Engineer (Ctrl+R)</strong> → Next → chọn schema (<code>sales</code> / <code>production</code> hoặc tên DB em tạo) → Next → Execute → Finish → Chụp ảnh sơ đồ đầy đủ 9 bảng kèm các đường khóa ngoại."
      },
      {
        title: "Câu 2 (1đ): 10 khách hàng đầu tiên có email chứa 'gmail.com'",
        body: "Liệt kê 10 khách hàng đầu tiên có email chứa cụm 'gmail.com'.",
        answer: `<pre class="code-block">SELECT *\nFROM customers\nWHERE email LIKE '%gmail.com%'\nLIMIT 10;</pre>`
      },
      {
        title: "Câu 3 (1đ): 10 sản phẩm giá list_price cao nhất",
        body: "Hiển thị: brand_name, category_name, list_price. Sắp xếp list_price giảm dần.",
        answer: `<pre class="code-block">SELECT b.brand_name, c.category_name, p.list_price\nFROM products p\nINNER JOIN brands b ON p.brand_id = b.brand_id\nINNER JOIN categories c ON p.category_id = c.category_id\nORDER BY p.list_price DESC\nLIMIT 10;</pre>`
      },
      {
        title: "Câu 4 (1đ — Hay dính bẫy trùng!): 1 câu SQL hiển thị 4 thông số tổng hợp toàn hệ thống",
        body: "Total Revenue, Total Sales, Total Orders, Total Customers (có mua hàng).",
        answer: `<pre class="code-block">SELECT SUM(oi.quantity * oi.list_price * (1 - oi.discount)) AS \`Total Revenue\`,\n       SUM(oi.quantity) AS \`Total Sales\`,\n       COUNT(DISTINCT o.order_id) AS \`Total Orders\`,\n       COUNT(DISTINCT o.customer_id) AS \`Total Customers\`\nFROM orders o\nLEFT JOIN order_items oi ON o.order_id = oi.order_id;</pre>
        <p><strong>Lưu ý:</strong> Bắt buộc dùng <code>COUNT(DISTINCT o.order_id)</code> và <code>COUNT(DISTINCT o.customer_id)</code> vì khi nối với <code>order_items</code>, một đơn hàng có nhiều món sẽ bị nhân bản lên nhiều dòng!</p>`
      },
      {
        title: "Câu 5 (1đ): Top 5 khách hàng chi tiêu nhiều nhất",
        body: "Hiển thị: customer_id, full_name, total_spent.",
        answer: `<pre class="code-block">SELECT c.customer_id,\n       CONCAT(c.first_name, ' ', c.last_name) AS full_name,\n       SUM(oi.quantity * oi.list_price * (1 - oi.discount)) AS total_spent\nFROM customers c\nINNER JOIN orders o ON c.customer_id = o.customer_id\nINNER JOIN order_items oi ON o.order_id = oi.order_id\nGROUP BY c.customer_id, c.first_name, c.last_name\nORDER BY total_spent DESC\nLIMIT 5;</pre>`
      },
      {
        title: "Câu 6 (1đ — Câu phân loại!): Doanh thu trung bình theo ngày trong từng tháng năm 2018",
        body: "Chỉ tính trên những ngày có phát sinh giao dịch. Hiển thị: month, avg_daily_revenue.",
        answer: `<pre class="code-block">SELECT MONTH(o.order_date) AS month,\n       SUM(oi.quantity * oi.list_price * (1 - oi.discount))\n         / COUNT(DISTINCT o.order_date) AS avg_daily_revenue\nFROM orders o\nINNER JOIN order_items oi ON o.order_id = oi.order_id\nWHERE YEAR(o.order_date) = 2018\nGROUP BY MONTH(o.order_date)\nORDER BY month ASC;</pre>`
      },
      {
        title: "Câu 7 (1đ): Doanh thu của từng cửa hàng, sắp xếp giảm dần",
        body: "Hiển thị: store_id, store_name, total_revenue.",
        answer: `<pre class="code-block">SELECT s.store_id,\n       s.store_name,\n       IFNULL(SUM(oi.quantity * oi.list_price * (1 - oi.discount)), 0) AS total_revenue\nFROM stores s\nLEFT JOIN orders o ON s.store_id = o.store_id\nLEFT JOIN order_items oi ON o.order_id = oi.order_id\nGROUP BY s.store_id, s.store_name\nORDER BY total_revenue DESC;</pre>`
      },
      {
        title: "Câu 8 (1đ): Tổng doanh thu từ các đơn hàng mà nhân viên xử lý",
        body: "Hiển thị: staff_id, full_name, total_revenue.",
        answer: `<pre class="code-block">SELECT st.staff_id,\n       CONCAT(st.first_name, ' ', st.last_name) AS full_name,\n       IFNULL(SUM(oi.quantity * oi.list_price * (1 - oi.discount)), 0) AS total_revenue\nFROM staffs st\nLEFT JOIN orders o ON st.staff_id = o.staff_id\nLEFT JOIN order_items oi ON o.order_id = oi.order_id\nGROUP BY st.staff_id, st.first_name, st.last_name\nORDER BY total_revenue DESC;</pre>
        <p><em>Ghi chú:</em> Dùng <code>LEFT JOIN</code> + <code>IFNULL(..., 0)</code> để không bỏ sót nhân viên quản lý chưa trực tiếp đứng tên đơn hàng nào.</p>`
      },
      {
        title: "Câu 9 (1đ): Top 5 thương hiệu (brand) có doanh thu cao nhất",
        body: "Hiển thị: brand_id, brand_name, total_revenue.",
        answer: `<pre class="code-block">SELECT b.brand_id,\n       b.brand_name,\n       SUM(oi.quantity * oi.list_price * (1 - oi.discount)) AS total_revenue\nFROM brands b\nINNER JOIN products p ON b.brand_id = p.brand_id\nINNER JOIN order_items oi ON p.product_id = oi.product_id\nGROUP BY b.brand_id, b.brand_name\nORDER BY total_revenue DESC\nLIMIT 5;</pre>`
      },
      {
        title: "Câu 10 (1đ): Top 10 sản phẩm có số lượng tồn kho lớn nhất",
        body: "Hiển thị: product_id, product_name, total_quantity.",
        answer: `<pre class="code-block">SELECT p.product_id,\n       p.product_name,\n       IFNULL(SUM(sk.quantity), 0) AS total_quantity\nFROM products p\nLEFT JOIN stocks sk ON p.product_id = sk.product_id\nGROUP BY p.product_id, p.product_name\nORDER BY total_quantity DESC\nLIMIT 10;</pre>
        <p><em>Lưu ý:</em> Bảng <code>stocks</code> lưu tồn kho theo từng cửa hàng nên phải dùng <code>SUM(sk.quantity)</code> để cộng tổng qua tất cả các cửa hàng!</p>`
      }
    ]
  }
];
