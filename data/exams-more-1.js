/* ============================================================================
   NGÂN HÀNG ĐỀ MỞ RỘNG (PHẦN 1): ĐỀ 03 & ĐỀ 04
   Mỗi đề chuẩn 60 phút · 50:50 · Tổng 10.0 điểm:
   - Trắc nghiệm (5.0đ): 8 Chọn 1 (2.0đ) + 4 Chọn nhiều (2.0đ) + 4 Đúng/Sai (1.0đ)
   - Tự luận (5.0đ): 4 ĐSQH (2.5đ) + 4 SQL (2.5đ)
   ============================================================================ */

window.EXAMS_DATA = window.EXAMS_DATA || [];

window.EXAMS_DATA.push(
  // ==========================================================================
  // ĐỀ SỐ 03: QUẢN LÝ THƯ VIỆN (ĐSQH) + CLASSICMODELS NÂNG CAO (SQL)
  // ==========================================================================
  {
    id: "de-3",
    featured: false,
    badge: "Đề chuẩn #3 · MySQL DDL & 2NF–3NF",
    title: "Đề Thi Thử Số 03 — Chuyên Bẫy Kiểu Dữ Liệu, DDL & Chuẩn Hóa 2NF–3NF",
    subtitle: "CSDL tự luận: QUẢN LÝ THƯ VIỆN (ĐSQH) & classicmodels nâng cao (SQL)",
    durationMinutes: 60,
    description:
      "Quét sâu lý thuyết Thực hành 1–4 (byte CHAR/VARCHAR, ALTER CHANGE/MODIFY, TIMESTAMP, LAST_INSERT_ID) kết hợp tìm khóa, chuẩn hóa 2NF–3NF và truy vấn SQL khó (đếm điều kiện, trừ 2 bảng tạm, đồng hạng).",
    specs: [
      "Thời gian: 60 phút · Tổng 10.0 điểm",
      "Trắc nghiệm (5.0đ): 8 Chọn 1 (2.0đ) · 4 Chọn nhiều (2.0đ) · 4 Đúng/Sai (1.0đ)",
      "Tự luận (5.0đ): 4 câu ĐSQH Thư Viện (2.5đ) · 4 câu SQL classicmodels nâng cao (2.5đ)",
      "Phù hợp luyện tay sau khi đọc Bài 6 & Tab 5"
    ],
    raSchemaHtml: `
      <p style="margin:0.35rem 0;"><strong>Cho lược đồ CSDL QUẢN LÝ THƯ VIỆN:</strong></p>
      <ul style="margin:0.25rem 0;padding-left:1.25rem;font-family:var(--font-mono);font-size:0.88rem;">
        <li>THELOAI(<span class="pk">MaTL</span>, TenTL)</li>
        <li>SACH(<span class="pk">MaSach</span>, TenSach, TacGia, NamXB, <span class="fk">MaTL</span>)</li>
        <li>BANDOC(<span class="pk">SoThe</span>, HoTen, Khoa)</li>
        <li>MUON(<span class="pk"><span class="fk">SoThe</span>, <span class="fk">MaSach</span>, NgayMuon</span>, NgayTra)</li>
      </ul>
      <p style="margin:0.3rem 0 0;font-size:0.84rem;color:var(--text-secondary);"><em>Ghi chú:</em> Nếu sách chưa trả thì <code>NgayTra = NULL</code>.</p>
    `,
    sqlSchemaHtml: `
      <p style="margin:0.35rem 0;"><strong>Cho lược đồ CSDL <code>classicmodels</code> (MySQL 8):</strong></p>
      <ul style="margin:0.25rem 0;padding-left:1.25rem;font-family:var(--font-mono);font-size:0.88rem;">
        <li>customers(<span class="pk">customerNumber</span>, customerName, country, <span class="fk">salesRepEmployeeNumber</span>, creditLimit)</li>
        <li>orders(<span class="pk">orderNumber</span>, orderDate, requiredDate, shippedDate, status, <span class="fk">customerNumber</span>)</li>
        <li>orderdetails(<span class="pk"><span class="fk">orderNumber</span>, <span class="fk">productCode</span></span>, quantityOrdered, priceEach)</li>
        <li>payments(<span class="pk"><span class="fk">customerNumber</span>, checkNumber</span>, paymentDate, amount)</li>
        <li>products(<span class="pk">productCode</span>, productName, <span class="fk">productLine</span>, quantityInStock, buyPrice, MSRP)</li>
      </ul>
    `,
    objective: [
      {
        id: "d3-q1",
        code: "Câu 1",
        type: "single",
        chapter: "MySQL (TH1)",
        points: 0.25,
        prompt: "Trong MySQL (bộ mã 1 byte/ký tự như bảng Slide 15 Thực hành 1), khi lưu chuỗi 'ab' vào hai cột có kiểu CHAR(4) và VARCHAR(4), dung lượng lưu trữ lần lượt là:",
        options: [
          "2 byte và 2 byte",
          "4 byte và 2 byte",
          "4 byte và 3 byte",
          "5 byte và 3 byte"
        ],
        answer: 2,
        explain: "CHAR(4) luôn cố định 4 byte (đệm khoảng trắng); VARCHAR(4) tốn độ dài thực (2 byte) + 1 byte lưu độ dài = 3 byte (Slide 15 Thực hành 1)."
      },
      {
        id: "d3-q2",
        code: "Câu 2",
        type: "single",
        chapter: "MySQL (TH1)",
        points: 0.25,
        prompt: "Kiểu dữ liệu số nào trong MySQL nên được chọn để lưu giá tiền (priceEach, amount) khi yêu cầu độ chính xác tuyệt đối, không bị sai số dấu phẩy động?",
        options: [
          "FLOAT",
          "DOUBLE",
          "DECIMAL(10, 2)",
          "MEDIUMINT"
        ],
        answer: 2,
        explain: "FLOAT và DOUBLE là kiểu số thực xấp xỉ; DECIMAL là số dấu phẩy tĩnh chính xác tuyệt đối, chuyên dùng cho tiền tệ và tài chính (Slide 12 Thực hành 1)."
      },
      {
        id: "d3-q3",
        code: "Câu 3",
        type: "single",
        chapter: "MySQL (TH2)",
        points: 0.25,
        prompt: "Để ĐỔI TÊN cột ten thành ho_ten (kiểu VARCHAR(50)) trong bảng student bằng MySQL, câu lệnh nào đúng cú pháp?",
        options: [
          "ALTER TABLE student MODIFY ten ho_ten VARCHAR(50);",
          "ALTER TABLE student CHANGE ten ho_ten;",
          "ALTER TABLE student CHANGE ten ho_ten VARCHAR(50);",
          "ALTER TABLE student RENAME ten TO ho_ten;"
        ],
        answer: 2,
        explain: "Cú pháp đổi tên cột chuẩn trong slide TH1–TH2 là ALTER TABLE table_name CHANGE old_name new_name data_type; — bắt buộc khai báo lại kiểu dữ liệu! (Slide 3 Thực hành 2)."
      },
      {
        id: "d3-q4",
        code: "Câu 4",
        type: "single",
        chapter: "Chương 3.1",
        points: 0.25,
        prompt: "Khi chuyển một thực thể yếu THANNHAN (khóa cục bộ TENTN) phụ thuộc vào thực thể mạnh NHANVIEN (khóa chính MANV) sang mô hình quan hệ, khóa chính của bảng THANNHAN là:",
        options: [
          "Chỉ có TENTN",
          "Chỉ có MANV",
          "(MANV, TENTN)",
          "Tạo mới tự động một khóa riêng và bỏ MANV"
        ],
        answer: 2,
        explain: "Quy tắc chuyển thực thể yếu (Slide 32 Chương 3.1): thêm khóa chính của thực thể xác định (MANV) và ghép với khóa cục bộ (TENTN) thành khóa chính phức hợp (MANV, TENTN)."
      },
      {
        id: "d3-q5",
        code: "Câu 5",
        type: "single",
        chapter: "Chương 3.2",
        points: 0.25,
        prompt: "Thao tác DELETE(R; f) trên một quan hệ R chỉ có thể trực tiếp vi phạm loại ràng buộc toàn vẹn nào?",
        options: [
          "Ràng buộc miền giá trị",
          "Ràng buộc khóa",
          "Ràng buộc toàn vẹn thực thể",
          "Ràng buộc toàn vẹn tham chiếu"
        ],
        answer: 3,
        explain: "Xóa bộ không thể làm sai kiểu dữ liệu hay trùng khóa hay sinh PK NULL; nó CHỈ có thể vi phạm ràng buộc tham chiếu nếu bộ bị xóa đang được khóa ngoại ở bảng khác trỏ tới (Slide 10 Chương 3.2)."
      },
      {
        id: "d3-q6",
        code: "Câu 6",
        type: "single",
        chapter: "Chương 4",
        points: 0.25,
        prompt: "Cho quan hệ R(A, B, C, D, E, G, H) (đạt 1NF) với F = { AB → C, A → DE, B → G, G → H }. Khóa duy nhất của R là AB. Khi phân rã R về dạng chuẩn 2NF (chưa cần 3NF), kết quả đúng là:",
        options: [
          "R1(A, D, E), R2(B, G), R3(A, B, C, H)",
          "R1(A, D, E), R2(B, G, H), R3(A, B, C)",
          "R1(A, D, E), R2(B, G), R3(G, H), R4(A, B, C)",
          "R đã đạt 2NF nên không cần tách"
        ],
        answer: 1,
        explain: "Chú ý bẫy dây chuyền! Vì B → G và G → H nên B → H (H cũng phụ thuộc bộ phận vào khóa AB qua B!). Do đó khi tách về 2NF ta tách các thuộc tính phụ thuộc vào A thành R1(A, D, E), phụ thuộc vào B thành R2(B, G, H), còn lại R3(A, B, C). (Đáp án C là tách tiếp lên 3NF rồi)."
      },
      {
        id: "d3-q7",
        code: "Câu 7",
        type: "single",
        chapter: "Chương 4",
        points: 0.25,
        prompt: "Xét 3 bảng kết quả tách ở Câu 6: R1(<u>A</u>, D, E) với {A → DE}, R2(<u>B</u>, G, H) với {B → G, G → H}, R3(<u>A, B</u>, C) với {AB → C}. Bảng nào CHƯA đạt dạng chuẩn 3NF?",
        options: [
          "R1(A, D, E)",
          "R2(B, G, H)",
          "R3(A, B, C)",
          "Cả 3 bảng đều đã đạt 3NF"
        ],
        answer: 1,
        explain: "Trong R2(B, G, H), khóa là B nhưng tồn tại phụ thuộc bắc cầu B → G → H (với G không phải siêu khóa và H không phải thuộc tính khóa) nên R2 chỉ đạt 2NF, chưa đạt 3NF!"
      },
      {
        id: "d3-q8",
        code: "Câu 8",
        type: "single",
        chapter: "Chương 4",
        points: 0.25,
        prompt: "Cho bảng DANGKY(MaSV, TenSV, Lop, MaHP, TenHP, SoTC, MaGV, Diem) đạt 1NF với F = { MaSV → TenSV, Lop ; MaHP → TenHP, SoTC, MaGV ; (MaSV, MaHP) → Diem } (Bài tập 8 Slide 72). Dạng chuẩn cao nhất của DANGKY là:",
        options: [
          "1NF",
          "2NF",
          "3NF",
          "BCNF"
        ],
        answer: 0,
        explain: "Khóa duy nhất là (MaSV, MaHP). Các thuộc tính không khóa TenSV, Lop chỉ phụ thuộc vào MaSV (một phần khóa), và TenHP, SoTC, MaGV chỉ phụ thuộc vào MaHP (một phần khóa) → vi phạm 2NF ⇒ chỉ đạt 1NF!"
      },

      // --- CHỌN NHIỀU (4 × 0.5đ = 2.0đ) ---
      {
        id: "d3-q9",
        code: "Câu 9",
        type: "multi",
        chapter: "MySQL (TH1–TH2)",
        points: 0.5,
        prompt: "Chọn TẤT CẢ các khẳng định ĐÚNG về các kiểu dữ liệu và hàm trong MySQL:",
        options: [
          "Kiểu TIMESTAMP lưu thời gian dựa trên Unix timestamp nên bị giới hạn khoảng từ năm 1970 đến năm 2038",
          "Kiểu SET cho phép lưu 0 hoặc nhiều giá trị từ một danh sách định nghĩa trước (tối đa 64 giá trị)",
          "Khi dùng một câu INSERT chèn 2 dòng liên tiếp vào bảng có cột AUTO_INCREMENT (sinh ID 2 và 3), hàm LAST_INSERT_ID() trả về 3",
          "Kiểu BOOL trong MySQL thực chất đồng nghĩa với TINYINT(1), trong đó 0 là false và mọi giá trị khác 0 là true"
        ],
        answer: [0, 1, 3],
        explain: "A, B, D đúng theo Slide 9–17 Thực hành 1. C SAI vì khi 1 câu INSERT chèn nhiều dòng, LAST_INSERT_ID() trả về ID của DÒNG ĐẦU TIÊN (tức 2, không phải 3 — Slide 50 Thực hành 2)!"
      },
      {
        id: "d3-q10",
        code: "Câu 10",
        type: "multi",
        chapter: "MySQL (TH1–TH2)",
        points: 0.5,
        prompt: "Chọn TẤT CẢ các phát biểu ĐÚNG về kiểu dữ liệu và câu lệnh DDL trong MySQL (Slide Thực hành 1–2):",
        options: [
          "Lưu chuỗi 'ab' (1 byte/ký tự) vào cột CHAR(4) chỉ tiêu tốn đúng 2 byte giống độ dài thực của chuỗi",
          "Kiểu FLOAT lưu số thập phân chính xác tuyệt đối nên được khuyến nghị dùng cho giá tiền thay cho DECIMAL",
          "Câu lệnh ALTER TABLE student CHANGE ten ho_ten; (không ghi lại kiểu dữ liệu) là đúng cú pháp đổi tên cột trong MySQL",
          "Kiểu TIMESTAMP lưu được mốc thời gian từ năm 1000 đến năm 9999, rộng hơn kiểu DATETIME"
        ],
        answer: [],
        explain: "KHÔNG CÓ ĐÁP ÁN NÀO ĐÚNG (0/4)! • (A) Sai: CHAR(4) luôn cố định 4 byte. • (B) Sai: FLOAT xấp xỉ, tiền tệ bắt buộc dùng DECIMAL. • (C) Sai: ALTER TABLE ... CHANGE bắt buộc ghi lại kiểu dữ liệu sau tên cột mới. • (D) Sai: bị ngược — TIMESTAMP chỉ từ 1970–2038, còn DATETIME mới là 1000–9999!"
      },
      {
        id: "d3-q11",
        code: "Câu 11",
        type: "multi",
        chapter: "MySQL (TH4)",
        points: 0.5,
        prompt: "Khi bảng cha productlines đang bị bảng con products tham chiếu qua khóa ngoại products.productLine, chọn TẤT CẢ các phương án xử lý hợp lệ khi xóa 1 dòng ở bảng cha:",
        options: [
          "Mặc định (không khai báo ON DELETE): MySQL báo lỗi ERROR 1451 và không cho xóa",
          "Khai báo ON DELETE CASCADE: tự động xóa các dòng sản phẩm tham chiếu trong bảng products",
          "Khai báo ON DELETE SET NULL: đặt cột productLine của các sản phẩm tham chiếu thành NULL (nếu cột cho phép NULL)",
          "Mặc định MySQL tự động xóa cả bảng con products"
        ],
        answer: [0, 1, 2],
        explain: "Ba ý đầu chính xác tuyệt đối theo Slide 22 Thực hành 4 và Slide 10 Chương 3.2. Ý 4 sai hoàn toàn."
      },
      {
        id: "d3-q12",
        code: "Câu 12",
        type: "multi",
        chapter: "Chương 4",
        points: 0.5,
        prompt: "Chọn TẤT CẢ các nguyên tắc thuộc 4 Nguyên tắc thiết kế lược đồ quan hệ tốt (Slide 9 Chương 4):",
        options: [
          "Rõ ràng về ý nghĩa: mỗi lược đồ quan hệ tương ứng với một kiểu thực thể hoặc một liên kết",
          "Tránh dư thừa thông tin và các dị thường cập nhật (sửa, xóa, chèn)",
          "Tránh đặt các thuộc tính có nhiều giá trị NULL",
          "Các lược đồ kết nối bằng nên thực hiện trên khóa chính hoặc khóa ngoại để không sinh ra bộ giả"
        ],
        answer: [0, 1, 2, 3],
        explain: "Cả 4 câu đều là đúng 4 Nguyên tắc thiết kế lược đồ (NT1, NT2, NT3, NT4) ở Slide 9 Chương 4!"
      },

      // --- ĐÚNG / SAI (4 × 0.25đ = 1.0đ) ---
      {
        id: "d3-q13",
        code: "Câu 13",
        type: "tf",
        chapter: "MySQL (TH1–TH2)",
        points: 0.25,
        prompt: "Trong MySQL, câu lệnh DELETE FROM student; xóa cả cấu trúc bảng lẫn toàn bộ dữ liệu của bảng student giống như lệnh DROP TABLE student;.",
        answer: false,
        explain: "SAI! DELETE FROM student chỉ xóa toàn bộ dữ liệu (vỏ bảng vẫn còn), còn DROP TABLE student xóa sạch cả cấu trúc lẫn dữ liệu và không thể hoàn tác (Slide 4 TH2 & Slide 21 TH4)."
      },
      {
        id: "d3-q14",
        code: "Câu 14",
        type: "tf",
        chapter: "Chương 3.1",
        points: 0.25,
        prompt: "Trong mô hình dữ liệu quan hệ, một thuộc tính của quan hệ có thể có miền giá trị là một tập hợp (set) hoặc một danh sách (list) các giá trị.",
        answer: false,
        explain: "SAI! Mô hình quan hệ chỉ chấp nhận giá trị nguyên tố (đơn); các kiểu dữ liệu phức tạp như set, list, array KHÔNG được chấp nhận (Slide 8 Chương 3.1)."
      },
      {
        id: "d3-q15",
        code: "Câu 15",
        type: "tf",
        chapter: "Chương 4",
        points: 0.25,
        prompt: "Với mọi tập thuộc tính X, Y, nếu Y ⊆ X thì phụ thuộc hàm X → Y luôn đúng và gọi là phụ thuộc hàm tầm thường (hiển nhiên).",
        answer: true,
        explain: "ĐÚNG! Đây là Quy tắc 1 (Phản xạ) trong hệ tiên đề Armstrong."
      },
      {
        id: "d3-q16",
        code: "Câu 16",
        type: "tf",
        chapter: "Chương 4",
        points: 0.25,
        prompt: "Nếu một quan hệ R(A, B, C) được tách thành R1(A, B) và R2(B, C) mà không có B → A cũng không có B → C thì phép nối tự nhiên R1 * R2 vẫn luôn đảm bảo không sinh bộ giả.",
        answer: false,
        explain: "SAI! Điều kiện đủ để tách 2 bảng không mất mát (không sinh bộ giả) là phần giao (B) phải xác định hàm R1 (B → A) HOẶC xác định hàm R2 (B → C) — giống ví dụ tách sai ở Slide 59 Chương 4."
      }
    ],
    essay: [
      {
        id: "d3-ra1",
        code: "ĐSQH 1",
        type: "ra",
        points: 0.5,
        prompt: "Đưa ra tên sách (TenSach) và tác giả (TacGia) của các cuốn sách thuộc thể loại 'Khoa học máy tính' và xuất bản từ năm 2020 trở lại đây (NamXB ≥ 2020).",
        keywords: ["π", "σ", "2020", "SACH", "THELOAI"],
        modelAnswer: `B1: TL_KHMT ← σ_(TenTL = 'Khoa học máy tính')(THELOAI)\nB2: S_2020 ← σ_(NamXB ≥ 2020)(SACH)\nB3: KQ ← π_(TenSach, TacGia)(S_2020 * TL_KHMT)`,
        note: "Hai bảng cùng tên cột MaTL nên dùng nối tự nhiên (*) hoặc ⋈_(SACH.MaTL = THELOAI.MaTL) đều đúng.",
        rubric: [
          { text: "Lọc đúng TenTL = 'Khoa học máy tính' và NamXB ≥ 2020 bằng σ", pts: 0.2 },
          { text: "Nối đúng SACH và THELOAI theo MaTL", pts: 0.15 },
          { text: "Chiếu đúng TenSach, TacGia bằng π", pts: 0.15 }
        ]
      },
      {
        id: "d3-ra2",
        code: "ĐSQH 2",
        type: "ra",
        points: 0.5,
        prompt: "Đưa ra số thẻ và họ tên (SoThe, HoTen) của những bạn đọc thuộc khoa 'CNTT' nhưng CHƯA TỪNG mượn bất kỳ cuốn sách nào.",
        keywords: ["−", "π", "σ", "BANDOC", "MUON"],
        modelAnswer: `B1: BD_CNTT ← π_(SoThe)(σ_(Khoa = 'CNTT')(BANDOC))\nB2: BD_DA_MUON ← π_(SoThe)(MUON)\nB3: BD_CHUA ← BD_CNTT − BD_DA_MUON\nB4: KQ ← π_(SoThe, HoTen)(BD_CHUA * BANDOC)`,
        note: "Nhớ chiếu cả hai vế về đúng 1 cột SoThe trước khi trừ (−) để đảm bảo khả hợp!",
        rubric: [
          { text: "Lấy đúng tập SoThe của bạn đọc khoa 'CNTT'", pts: 0.15 },
          { text: "Chiếu SoThe từ MUON và dùng phép trừ (−) đúng chiều", pts: 0.2 },
          { text: "Nối lại BANDOC để chiếu SoThe, HoTen", pts: 0.15 }
        ]
      },
      {
        id: "d3-ra3",
        code: "ĐSQH 3",
        type: "ra",
        points: 0.75,
        prompt: "Đưa ra số thẻ và họ tên (SoThe, HoTen) của những bạn đọc đã từng mượn TẤT CẢ các cuốn sách của tác giả 'Nguyễn Nhật Ánh'.",
        keywords: ["÷", "π", "σ", "Nguyễn Nhật Ánh", "MUON"],
        modelAnswer: `B1: SACH_NNA ← π_(MaSach)(σ_(TacGia = 'Nguyễn Nhật Ánh')(SACH))\nB2: BD_SACH ← π_(SoThe, MaSach)(MUON)      -- BẮT BUỘC bỏ NgayMuon, NgayTra!\nB3: THE_KQ ← BD_SACH ÷ SACH_NNA\nB4: KQ ← π_(SoThe, HoTen)(THE_KQ * BANDOC)`,
        note: "Bẫy kinh điển: bảng MUON có 4 cột (SoThe, MaSach, NgayMuon, NgayTra) — PHẢI chiếu về đúng (SoThe, MaSach) ở B2 trước khi chia!",
        rubric: [
          { text: "B1: Tạo đúng tập số chia chỉ gồm MaSach của tác giả 'Nguyễn Nhật Ánh'", pts: 0.2 },
          { text: "B2: Chiếu MUON xuống đúng 2 cột (SoThe, MaSach), bỏ NgayMuon và NgayTra", pts: 0.2 },
          { text: "B3: Thực hiện phép chia BD_SACH ÷ SACH_NNA", pts: 0.2 },
          { text: "B4: Nối với BANDOC lấy SoThe, HoTen", pts: 0.15 }
        ]
      },
      {
        id: "d3-ra4",
        code: "ĐSQH 4",
        type: "ra",
        points: 0.75,
        prompt: "Đưa ra mã và tên (MaSach, TenSach) của những cuốn sách được mượn NHIỀU LẦN NHẤT (tính theo tổng số lượt mượn trong bảng MUON).",
        keywords: ["ℱ", "COUNT", "MAX", "MUON", "SACH"],
        modelAnswer: `B1: LUOT(MaSach, SL) ← _(MaSach)ℱ_(COUNT(SoThe))(MUON)\nB2: MAX_SL(M) ← ℱ_(MAX(SL))(LUOT)\nB3: SACH_MAX ← π_(MaSach)(LUOT ⋈_(SL = M) MAX_SL)\nB4: KQ ← π_(MaSach, TenSach)(SACH_MAX * SACH)`,
        note: "Tách đúng 2 bước gom nhóm ℱ: B1 đếm theo từng MaSach, B2 tìm MAX trên bảng kết quả B1, rồi mới nối so sánh SL = M.",
        rubric: [
          { text: "B1: Gom nhóm theo MaSach và đếm số lượt mượn bằng ℱ", pts: 0.2 },
          { text: "B2: Tìm giá trị lớn nhất MAX(SL) (bên trái ℱ để trống)", pts: 0.2 },
          { text: "B3: Nối điều kiện SL = M để lấy mọi sách đồng hạng cao nhất", pts: 0.2 },
          { text: "B4: Nối với SACH và chiếu MaSach, TenSach", pts: 0.15 }
        ]
      },
      {
        id: "d3-sql1",
        code: "SQL 1",
        type: "sql",
        points: 0.5,
        prompt: "Viết 1 câu truy vấn duy nhất thống kê theo TỪNG THÁNG trong năm 2005: số lượng đơn hàng đã giao (status = 'Shipped') và số lượng đơn hàng đã hủy (status = 'Cancelled'). Hiển thị: thang, soDonGiao, soDonHuy.",
        keywords: ["MONTH", "2005", "SUM", "IF", "GROUP BY"],
        modelAnswer: `SELECT MONTH(orderDate) AS thang,\n       SUM(IF(status = 'Shipped', 1, 0)) AS soDonGiao,\n       SUM(IF(status = 'Cancelled', 1, 0)) AS soDonHuy\nFROM orders\nWHERE YEAR(orderDate) = 2005\nGROUP BY MONTH(orderDate)\nORDER BY thang ASC;`,
        note: "Bài tập về nhà 7 Slide 33 Thực hành 3! Có thể thay IF bằng CASE WHEN status = 'Shipped' THEN 1 ELSE 0 END. Cấm dùng COUNT(IF(..., 1, 0))!",
        rubric: [
          { text: "Lọc đúng năm 2005 và gom nhóm theo MONTH(orderDate)", pts: 0.15 },
          { text: "Dùng đúng SUM(IF(..., 1, 0)) hoặc SUM(CASE WHEN ... THEN 1 ELSE 0 END) cho 2 cột", pts: 0.25 },
          { text: "Đặt đúng bí danh thang, soDonGiao, soDonHuy", pts: 0.1 }
        ]
      },
      {
        id: "d3-sql2",
        code: "SQL 2",
        type: "sql",
        points: 0.5,
        prompt: "Tìm các sản phẩm (productCode, productName, productLine, quantityInStock) có số lượng tồn kho LỚN HƠN số lượng tồn kho trung bình của các sản phẩm CÙNG DÒNG (productLine).",
        keywords: ["SELECT", "AVG", "products", "productLine", "WHERE"],
        modelAnswer: `SELECT p.productCode, p.productName, p.productLine, p.quantityInStock\nFROM products p\nWHERE p.quantityInStock > (\n    SELECT AVG(p2.quantityInStock)\n    FROM products p2\n    WHERE p2.productLine = p.productLine\n);`,
        note: "Ví dụ kinh điển của Subquery tương quan ở Slide 14 Thực hành 4! Có thể thay bằng JOIN với bảng dẫn xuất tính AVG theo productLine.",
        rubric: [
          { text: "Đặt bí danh phân biệt bảng ngoài (p) và bảng trong (p2)", pts: 0.15 },
          { text: "Viết đúng điều kiện tương quan p2.productLine = p.productLine trong subquery", pts: 0.25 },
          { text: "So sánh p.quantityInStock > (SELECT AVG(...)) và chọn đủ 4 cột", pts: 0.1 }
        ]
      },
      {
        id: "d3-sql3",
        code: "SQL 3",
        type: "sql",
        points: 0.75,
        prompt: "Đưa ra tên khách hàng (customerName) và số tiền họ CÒN NỢ (conNo = tổng tiền hàng đã mua − tổng số tiền đã thanh toán ở bảng payments). Chỉ hiển thị những khách hàng còn nợ (conNo > 0).",
        keywords: ["SUM", "payments", "orderdetails", "JOIN", "GROUP BY"],
        modelAnswer: `SELECT c.customerName,\n       IFNULL(mua.tongMua, 0) - IFNULL(tra.tongTra, 0) AS conNo\nFROM customers c\nLEFT JOIN (\n    SELECT o.customerNumber,\n           SUM(od.quantityOrdered * od.priceEach) AS tongMua\n    FROM orders o\n    INNER JOIN orderdetails od ON o.orderNumber = od.orderNumber\n    GROUP BY o.customerNumber\n) AS mua ON c.customerNumber = mua.customerNumber\nLEFT JOIN (\n    SELECT customerNumber, SUM(amount) AS tongTra\n    FROM payments\n    GROUP BY customerNumber\n) AS tra ON c.customerNumber = tra.customerNumber\nWHERE IFNULL(mua.tongMua, 0) - IFNULL(tra.tongTra, 0) > 0\nORDER BY conNo DESC;`,
        note: "BTVN 6 Slide 25 Thực hành 4! CẤM nối trực tiếp 4 bảng customers–orders–orderdetails–payments trong 1 câu vì sẽ gây nhân chéo số dòng làm cả tổng mua lẫn tổng trả sai gấp nhiều lần!",
        rubric: [
          { text: "Tách riêng 2 bảng dẫn xuất (hoặc 2 subquery) tính tongMua và tongTra theo customerNumber", pts: 0.35 },
          { text: "Nối đúng 2 bảng tạm với customers (kèm đặt bí danh AS mua, AS tra)", pts: 0.15 },
          { text: "Xử lý NULL bằng IFNULL/COALESCE và trừ đúng tongMua − tongTra", pts: 0.15 },
          { text: "Lọc đúng những khách còn nợ > 0", pts: 0.1 }
        ]
      },
      {
        id: "d3-sql4",
        code: "SQL 4",
        type: "sql",
        points: 0.75,
        prompt: "Tìm TẤT CẢ các dòng sản phẩm (productLine) có tổng số lượng sản phẩm đã bán được (SUM(quantityOrdered)) NHIỀU NHẤT. Hiển thị: productLine, totalOrdered (lưu ý: không dùng LIMIT 1 để không bỏ sót đồng hạng!).",
        keywords: ["SUM", "GROUP BY", "HAVING", "ALL", "MAX"],
        modelAnswer: `-- Cách 1 (Gọn với >= ALL):\nSELECT p.productLine, SUM(od.quantityOrdered) AS totalOrdered\nFROM products p\nINNER JOIN orderdetails od ON p.productCode = od.productCode\nGROUP BY p.productLine\nHAVING SUM(od.quantityOrdered) >= ALL (\n    SELECT SUM(od2.quantityOrdered)\n    FROM products p2\n    INNER JOIN orderdetails od2 ON p2.productCode = od2.productCode\n    GROUP BY p2.productLine\n);\n\n-- Cách 2 (Dùng bảng dẫn xuất tìm MAX):\nSELECT p.productLine, SUM(od.quantityOrdered) AS totalOrdered\nFROM products p\nINNER JOIN orderdetails od ON p.productCode = od.productCode\nGROUP BY p.productLine\nHAVING SUM(od.quantityOrdered) = (\n    SELECT MAX(t.sl) FROM (\n        SELECT SUM(od2.quantityOrdered) AS sl\n        FROM products p2 JOIN orderdetails od2 ON p2.productCode = od2.productCode\n        GROUP BY p2.productLine\n    ) AS t\n);`,
        note: "Biến thể của BT BS 2 Slide 24 Thực hành 4! Cả Cách 1 (>= ALL) và Cách 2 (= SELECT MAX FROM derived) đều đạt điểm tối đa.",
        rubric: [
          { text: "Nối đúng products với orderdetails và gom nhóm theo productLine", pts: 0.2 },
          { text: "Tính đúng SUM(quantityOrdered) AS totalOrdered", pts: 0.15 },
          { text: "Dùng HAVING >= ALL hoặc HAVING = (SELECT MAX(...) FROM (...) AS t) để bắt đồng hạng", pts: 0.4 }
        ]
      }
    ]
  },

  // ==========================================================================
  // ĐỀ SỐ 04: CUNG CẤP THIẾT BỊ (ĐSQH) + BIKE STORE NÂNG CAO (SQL)
  // ==========================================================================
  {
    id: "de-4",
    featured: false,
    badge: "Đề chuẩn #4 · Phủ tối thiểu & Bike Store",
    title: "Đề Thi Thử Số 04 — Số Bộ/Bậc ĐSQH, 4 Mã Lỗi MySQL & Phủ Tối Thiểu",
    subtitle: "CSDL tự luận: CUNG CẤP THIẾT BỊ (ĐSQH) & BIKE STORE nâng cao (SQL)",
    durationMinutes: 60,
    description:
      "Tập trung vào các câu bẫy số bộ/bậc trong Đại số quan hệ, 4 mã lỗi MySQL (1064/1242/1248/1451), chứng minh tương đương & tìm phủ tối thiểu Fmin (Bài tập 4 & 9 Chương 4) và SQL thực chiến trên BIKE STORE.",
    specs: [
      "Thời gian: 60 phút · Tổng 10.0 điểm",
      "Trắc nghiệm (5.0đ): 8 Chọn 1 (2.0đ) · 4 Chọn nhiều (2.0đ) · 4 Đúng/Sai (1.0đ)",
      "Tự luận (5.0đ): 4 câu ĐSQH Cung Cấp Thiết Bị (2.5đ) · 4 câu SQL BIKE STORE (2.5đ)",
      "Luyện vững phản xạ tìm Fmin và chống đếm trùng fan-out"
    ],
    raSchemaHtml: `
      <p style="margin:0.35rem 0;"><strong>Cho lược đồ CSDL CUNG CẤP THIẾT BỊ (Slide 37 Chương 3.1):</strong></p>
      <ul style="margin:0.25rem 0;padding-left:1.25rem;font-family:var(--font-mono);font-size:0.88rem;">
        <li>NCC(<span class="pk">MaNCC</span>, TenNCC, ThanhPho)</li>
        <li>THIETBI(<span class="pk">MaTB</span>, TenTB, Mau, DonGia)</li>
        <li>DEAN(<span class="pk">MaDA</span>, TenDA, ThanhPho)</li>
        <li>CUNGCAP(<span class="pk"><span class="fk">MaNCC</span>, <span class="fk">MaTB</span>, <span class="fk">MaDA</span></span>, SoLuong)</li>
      </ul>
    `,
    sqlSchemaHtml: `
      <p style="margin:0.35rem 0;"><strong>Cho lược đồ CSDL BIKE STORE (MySQL 8):</strong></p>
      <ul style="margin:0.25rem 0;padding-left:1.25rem;font-family:var(--font-mono);font-size:0.88rem;">
        <li>brands(<span class="pk">brand_id</span>, brand_name) · categories(<span class="pk">category_id</span>, category_name)</li>
        <li>products(<span class="pk">product_id</span>, product_name, <span class="fk">brand_id</span>, <span class="fk">category_id</span>, model_year, list_price)</li>
        <li>stocks(<span class="pk"><span class="fk">store_id</span>, <span class="fk">product_id</span></span>, quantity) · stores(<span class="pk">store_id</span>, store_name, city, state)</li>
        <li>staffs(<span class="pk">staff_id</span>, first_name, last_name, email, active, <span class="fk">store_id</span>, <span class="fk">manager_id</span>)</li>
        <li>customers(<span class="pk">customer_id</span>, first_name, last_name, email, city, state)</li>
        <li>orders(<span class="pk">order_id</span>, <span class="fk">customer_id</span>, order_status, order_date, shipped_date, <span class="fk">store_id</span>, <span class="fk">staff_id</span>)</li>
        <li>order_items(<span class="pk"><span class="fk">order_id</span>, item_id</span>, <span class="fk">product_id</span>, quantity, list_price, discount)</li>
      </ul>
      <p style="margin:0.3rem 0 0;font-size:0.84rem;color:var(--text-secondary);"><em>Doanh thu 1 dòng:</em> <code>quantity * list_price * (1 - discount)</code>.</p>
    `,
    objective: [
      {
        id: "d4-q1",
        code: "Câu 1",
        type: "single",
        chapter: "Chương 3.2",
        points: 0.25,
        prompt: "Cho quan hệ R(A, B, C) có 4 bộ và quan hệ S(C, D) có 3 bộ. Tích Đề-các R × S và Nối tự nhiên R * S lần lượt có BẬC (số cột) là bao nhiêu?",
        options: [
          "5 cột và 5 cột",
          "5 cột và 4 cột",
          "12 cột và 4 cột",
          "4 cột và 3 cột"
        ],
        answer: 1,
        explain: "Bậc(R × S) = deg(R) + deg(S) = 3 + 2 = 5 (giữ cả R.C và S.C). Bậc(R * S) = 3 + 2 − 1 = 4 (loại 1 cột C trùng tên — Slide 62 & 65 Chương 3.2)."
      },
      {
        id: "d4-q2",
        code: "Câu 2",
        type: "single",
        chapter: "Chương 3.2",
        points: 0.25,
        prompt: "Cho quan hệ R(A, B, C). Biểu thức nào sau đây SAI hoặc KHÔNG tương đương về mặt Đại số quan hệ?",
        options: [
          "σ_(A=1)(σ_(B=2)(R)) = σ_(B=2)(σ_(A=1)(R))",
          "π_(A)(π_(A,B)(R)) = π_(A)(R)",
          "π_(A)(σ_(B=2)(R)) = σ_(B=2)(π_(A)(R))",
          "R ∩ S = R ∪ S − ((R − S) ∪ (S − R))"
        ],
        answer: 2,
        explain: "Đáp án C SAI vì vế phải π_A(R) đã cắt mất cột B, nên σ_(B=2) bên ngoài không còn cột B để lọc nữa!"
      },
      {
        id: "d4-q3",
        code: "Câu 3",
        type: "single",
        chapter: "MySQL (TH2)",
        points: 0.25,
        prompt: "Trong MySQL (collation mặc định không phân biệt hoa thường), hai biểu thức 'Classic Cars' LIKE 'classic%' và REPLACE('Classic Cars', 'classic', 'Old') lần lượt cho kết quả:",
        options: [
          "Đúng (1) và 'Old Cars'",
          "Đúng (1) và 'Classic Cars'",
          "Sai (0) và 'Classic Cars'",
          "Sai (0) và 'Old Cars'"
        ],
        answer: 1,
        explain: "Bẫy Slide 28 & 46 Thực hành 2! LIKE mặc định KHÔNG phân biệt hoa thường (khớp → 1), còn hàm REPLACE CÓ phân biệt hoa thường ('classic' không khớp 'Classic' nên giữ nguyên 'Classic Cars')!"
      },
      {
        id: "d4-q4",
        code: "Câu 4",
        type: "single",
        chapter: "MySQL (TH4)",
        points: 0.25,
        prompt: "Khi chạy câu lệnh: SELECT o.city, (SELECT e.lastName FROM employees e WHERE e.officeCode = o.officeCode) FROM offices o; trên CSDL classicmodels (mỗi văn phòng có nhiều nhân viên), MySQL báo lỗi nào?",
        options: [
          "Lỗi 1248: Every derived table must have its own alias",
          "Lỗi 1242: Subquery returns more than 1 row",
          "Lỗi 1451: Foreign key constraint fails",
          "Không báo lỗi, tự lấy nhân viên đầu tiên"
        ],
        answer: 1,
        explain: "Truy vấn con đặt trong mệnh đề SELECT bắt buộc phải trả về đúng 1 giá trị (1 dòng, 1 cột) cho mỗi dòng của bảng ngoài; trả về > 1 dòng sẽ nổ lỗi 1242! (Slide 11–12 Thực hành 4)."
      },
      {
        id: "d4-q5",
        code: "Câu 5",
        type: "single",
        chapter: "MySQL (TH2)",
        points: 0.25,
        prompt: "Để tìm các mã sản phẩm (productCode) chứa đúng chuỗi ký tự '_20' (ví dụ 'S10_2016', KHÔNG lấy 'S24_4620'), điều kiện WHERE nào đúng trong MySQL?",
        options: [
          "WHERE productCode LIKE '%_20%'",
          "WHERE productCode LIKE '%\\_20%'",
          "WHERE productCode = '%_20%'",
          "WHERE productCode LIKE '%*_20%'"
        ],
        answer: 1,
        explain: "Dấu gạch dưới _ trong LIKE là ký tự đại diện cho 1 ký tự bất kỳ; muốn tìm đúng nghĩa đen dấu _ phải đặt ký tự thoát \\ phía trước: '%\\_20%' (Slide 28 Thực hành 2)."
      },
      {
        id: "d4-q6",
        code: "Câu 6",
        type: "single",
        chapter: "Chương 4",
        points: 0.25,
        prompt: "Tìm phủ tối thiểu Fmin của F = { AB → CD, B → D, C → E, D → EG, E → H, ACD → G } (Bài tập 4 Slide 51 Chương 4):",
        options: [
          "{ AB → C, B → D, C → E, D → E, D → G, E → H }",
          "{ AB → C, AB → D, C → E, D → E, D → G, E → H }",
          "{ A → C, B → D, C → E, D → G, E → H }",
          "{ AB → C, B → D, C → E, D → G, E → H }"
        ],
        answer: 0,
        explain: "Tách vế phải → rút gọn vế trái: AB→D còn B→D (vì B→D đã có), ACD→G còn D→G (vì D→G đã có). Bước 3 kiểm tra: cả 6 PTH {AB→C, B→D, C→E, D→E, D→G, E→H} đều không bỏ được cái nào (bỏ D→E thì D⁺ không ra E!)."
      },
      {
        id: "d4-q7",
        code: "Câu 7",
        type: "single",
        chapter: "Chương 4",
        points: 0.25,
        prompt: "Cho quan hệ R(A, B, C, D, E, G) với F = { AB → CDE, E → A, B → G, C → D } (Bài tập 9b Slide 73). TẤT CẢ các khóa dự tuyển của R là:",
        options: [
          "Chỉ có AB",
          "AB và BE",
          "AB, BE và BC",
          "AB, BE và AE"
        ],
        answer: 1,
        explain: "Vế phải chứa {C, D, E, A, G}, chỉ mình B là tập Nguồn (mọi khóa phải chứa B). Thử B⁺ = {B, G}. Ghép thêm 1 chữ từ tập trung gian {A, C, E}: AB⁺ = U (khóa!), BE⁺ = U (khóa!), BC⁺ = {B, C, D, G} ≠ U. Vậy có đúng 2 khóa: AB và BE!"
      },
      {
        id: "d4-q8",
        code: "Câu 8",
        type: "single",
        chapter: "Chương 4",
        points: 0.25,
        prompt: "Xét 2 tập phụ thuộc hàm F = { AB → C, C → D } và G = { A → C, C → D } (Bài tập 3c Slide 41). Khẳng định nào đúng?",
        options: [
          "F và G tương đương nhau (F⁺ = G⁺)",
          "F phủ G, nhưng G không phủ F",
          "G phủ F, nhưng F không phủ G (vì từ F không suy ra được A → C)",
          "Không tập nào phủ tập nào"
        ],
        answer: 2,
        explain: "Từ G có A → C nên theo quy tắc Tăng suy ra AB → BC ⇒ AB → C (và C → D có sẵn) → G phủ F! Ngược lại từ F, (A)⁺_F = {A} không chứa C → F KHÔNG phủ G."
      },

      // --- CHỌN NHIỀU (4 × 0.5đ = 2.0đ) ---
      {
        id: "d4-q9",
        code: "Câu 9",
        type: "multi",
        chapter: "Chương 3.2",
        points: 0.5,
        prompt: "Cho quan hệ R có 5 bộ và quan hệ S có 3 bộ (R và S khả hợp). Chọn TẤT CẢ các khẳng định ĐÚNG về số bộ của kết quả:",
        options: [
          "R ∪ S có ít nhất 5 bộ và nhiều nhất 8 bộ",
          "R ∩ S có ít nhất 0 bộ và nhiều nhất 3 bộ",
          "R − S có ít nhất 2 bộ và nhiều nhất 5 bộ",
          "R × S luôn có đúng 15 bộ"
        ],
        answer: [0, 1, 2, 3],
        explain: "Cả 4 đều đúng tuyệt đối! • |R∪S| ∈ [max(5,3), 5+3] = [5, 8] • |R∩S| ∈ [0, min(5,3)] = [0, 3] • |R−S| ∈ [5−3, 5] = [2, 5] • |R×S| = 5×3 = 15."
      },
      {
        id: "d4-q10",
        code: "Câu 10",
        type: "multi",
        chapter: "MySQL (TH4)",
        points: 0.5,
        prompt: "Chọn TẤT CẢ các phát biểu ĐÚNG khi so sánh truy vấn con không tương quan và truy vấn con tương quan trong MySQL:",
        options: [
          "Truy vấn con không tương quan độc lập với truy vấn ngoài và có thể chạy riêng lẻ được",
          "Truy vấn con không tương quan được thực thi đầu tiên và chỉ 1 lần duy nhất",
          "Truy vấn con tương quan sử dụng giá trị cột của truy vấn ngoài và được thực thi lặp lại cho từng dòng của truy vấn ngoài",
          "Truy vấn con tương quan luôn chạy nhanh hơn phép JOIN tương đương"
        ],
        answer: [0, 1, 2],
        explain: "Ba ý đầu đúng theo Slide 7 & 13 Thực hành 4. Ý 4 SAI vì chạy lặp nhiều lần nên truy vấn con tương quan thường CHẬM HƠN phép nối bảng (JOIN) tương đương!"
      },
      {
        id: "d4-q11",
        code: "Câu 11",
        type: "multi",
        chapter: "Chương 3.2",
        points: 0.5,
        prompt: "Chọn TẤT CẢ các phát biểu ĐÚNG về tính chất các phép toán Đại số quan hệ (Slide Chương 3.2):",
        options: [
          "Phép chiếu π có tính giao hoán: π_X(π_Y(R)) luôn bằng π_Y(π_X(R)) với mọi tập thuộc tính X, Y",
          "Phép trừ tập hợp có tính giao hoán: R − S = S − R với mọi cặp quan hệ khả hợp R, S",
          "Thao tác DELETE(R; f) có thể vi phạm ràng buộc miền giá trị và ràng buộc toàn vẹn thực thể",
          "Tích Đề-các R × S giữa bảng R (5 dòng) và bảng S (3 dòng) luôn cho kết quả gồm 8 dòng"
        ],
        answer: [],
        explain: "KHÔNG CÓ ĐÁP ÁN NÀO ĐÚNG (0/4)! • (A) Sai: phép chiếu KHÔNG giao hoán (chỉ có π_X(π_Y(R)) = π_X(R) khi X ⊆ Y). • (B) Sai: phép trừ KHÔNG giao hoán. • (C) Sai: DELETE CHỈ có thể vi phạm toàn vẹn tham chiếu. • (D) Sai: |R × S| = 5 × 3 = 15 dòng (không phải 5 + 3 = 8)!"
      },
      {
        id: "d4-q12",
        code: "Câu 12",
        type: "multi",
        chapter: "MySQL (TH1–TH4)",
        points: 0.5,
        prompt: "Chọn TẤT CẢ các cặp (Mã lỗi MySQL — Nguyên nhân) KHỚP CHÍNH XÁC theo Slide Thực hành 4:",
        options: [
          "Lỗi 1064: Lỗi cú pháp SQL (ví dụ thiếu dấu phẩy giữa hai cột trong SELECT)",
          "Lỗi 1242: Truy vấn con trong SELECT trả về nhiều hơn 1 dòng",
          "Lỗi 1248: Bảng dẫn xuất (truy vấn con trong FROM) không có bí danh (AS ...)",
          "Lỗi 1451: Xóa/sửa dòng bảng cha đang được khóa ngoại ở bảng con tham chiếu"
        ],
        answer: [0, 1, 2, 3],
        explain: "Cả 4 mã lỗi đều khớp 100% với Slide 9, 12, 21, 22 Thực hành 4!"
      },

      // --- ĐÚNG / SAI (4 × 0.25đ = 1.0đ) ---
      {
        id: "d4-q13",
        code: "Câu 13",
        type: "tf",
        chapter: "Chương 3.2",
        points: 0.25,
        prompt: "Phép chiếu trong Đại số quan hệ có tính giao hoán: π_X(π_Y(R)) = π_Y(π_X(R)) với mọi tập thuộc tính X, Y của R.",
        answer: false,
        explain: "SAI! Phép chiếu KHÔNG có tính giao hoán (Slide 36 Chương 3.2). Chỉ khi X ⊆ Y mới viết được π_X(π_Y(R)) = π_X(R)."
      },
      {
        id: "d4-q14",
        code: "Câu 14",
        type: "tf",
        chapter: "MySQL (TH2)",
        points: 0.25,
        prompt: "Trong MySQL, điều kiện WHERE buyPrice BETWEEN 90 AND 100 bao gồm cả sản phẩm có buyPrice = 90 và buyPrice = 100.",
        answer: true,
        explain: "ĐÚNG! BETWEEN bao gồm cả hai đầu mút (tương đương buyPrice >= 90 AND buyPrice <= 100 — Slide 25 Thực hành 2)."
      },
      {
        id: "d4-q15",
        code: "Câu 15",
        type: "tf",
        chapter: "Chương 4",
        points: 0.25,
        prompt: "Hệ 3 tiên đề Armstrong (Phản xạ, Tăng trưởng, Bắc cầu) là đúng (sound) và đầy đủ (complete).",
        answer: true,
        explain: "ĐÚNG! Đây chính là Định lý 1 ở Slide 20 Chương 4."
      },
      {
        id: "d4-q16",
        code: "Câu 16",
        type: "tf",
        chapter: "Chương 4",
        points: 0.25,
        prompt: "Bao đóng F⁺ của tập phụ thuộc hàm F là một tập hợp các THUỘC TÍNH của lược đồ R.",
        answer: false,
        explain: "SAI! F⁺ là tập tất cả các PHỤ THUỘC HÀM suy diễn được từ F (Slide 23). Tập các THUỘC TÍNH suy ra từ X gọi là bao đóng tập thuộc tính X⁺_F (Slide 26)!"
      }
    ],
    essay: [
      {
        id: "d4-ra1",
        code: "ĐSQH 1",
        type: "ra",
        points: 0.5,
        prompt: "Đưa ra tên nhà cung cấp (TenNCC) và tên thiết bị (TenTB) đối với những lần cung cấp cho các đề án đặt tại thành phố 'Hà Nội' với số lượng > 100.",
        keywords: ["σ", "π", "Hà Nội", "100", "CUNGCAP"],
        modelAnswer: `B1: DA_HN ← σ_(ThanhPho = 'Hà Nội')(DEAN)\nB2: CC_100 ← σ_(SoLuong > 100)(CUNGCAP)\nB3: R1 ← (CC_100 * DA_HN) * THIETBI\nB4: KQ ← π_(TenNCC, TenTB)(R1 ⋈_(R1.MaNCC = NCC.MaNCC) NCC)`,
        note: "CẨN THẬN BẪY NỐI TỰ NHIÊN (*): Bảng NCC và DEAN ĐỀU có cột ThanhPho! Nếu viết R1 * NCC thì sẽ vô tình ép thêm điều kiện NCC.ThanhPho = DEAN.ThanhPho ('Hà Nội') — SAI YÊU CẦU ĐỀ! Phải nối rõ ⋈_(R1.MaNCC = NCC.MaNCC) hoặc chiếu bỏ DEAN.ThanhPho trước!",
        rubric: [
          { text: "Lọc đúng ThanhPho = 'Hà Nội' ở DEAN và SoLuong > 100 ở CUNGCAP", pts: 0.15 },
          { text: "Nối đúng 4 bảng và KHÔNG bị dính bẫy trùng cột ThanhPho giữa NCC và DEAN", pts: 0.25 },
          { text: "Chiếu đúng TenNCC, TenTB", pts: 0.1 }
        ]
      },
      {
        id: "d4-ra2",
        code: "ĐSQH 2",
        type: "ra",
        points: 0.5,
        prompt: "Đưa ra mã và tên nhà cung cấp (MaNCC, TenNCC) đã cung cấp CẢ thiết bị màu 'Đỏ' VÀ thiết bị màu 'Xanh'.",
        keywords: ["∩", "σ", "π", "Đỏ", "Xanh"],
        modelAnswer: `B1: NCC_DO ← π_(MaNCC)(CUNGCAP * σ_(Mau = 'Đỏ')(THIETBI))\nB2: NCC_XANH ← π_(MaNCC)(CUNGCAP * σ_(Mau = 'Xanh')(THIETBI))\nB3: KQ ← π_(MaNCC, TenNCC)((NCC_DO ∩ NCC_XANH) * NCC)`,
        note: "Gặp 'CẢ ... VÀ ...' trên cùng cột Mau → dùng Giao (∩) sau khi chiếu về MaNCC!",
        rubric: [
          { text: "Tìm đúng tập MaNCC cung cấp TB màu 'Đỏ' và tập MaNCC cung cấp TB màu 'Xanh'", pts: 0.2 },
          { text: "Dùng phép giao (∩) giữa hai tập MaNCC", pts: 0.2 },
          { text: "Nối với NCC để lấy MaNCC, TenNCC", pts: 0.1 }
        ]
      },
      {
        id: "d4-ra3",
        code: "ĐSQH 3",
        type: "ra",
        points: 0.75,
        prompt: "Đưa ra mã và tên nhà cung cấp (MaNCC, TenNCC) cung cấp TẤT CẢ các thiết bị màu 'Đỏ' cho đề án có mã 'DA01'.",
        keywords: ["÷", "π", "σ", "Đỏ", "DA01"],
        modelAnswer: `B1: TB_DO ← π_(MaTB)(σ_(Mau = 'Đỏ')(THIETBI))\nB2: CC_DA01 ← π_(MaNCC, MaTB)(σ_(MaDA = 'DA01')(CUNGCAP)) -- Lọc DA01 & bỏ MaDA, SoLuong!\nB3: MA_KQ ← CC_DA01 ÷ TB_DO\nB4: KQ ← π_(MaNCC, TenNCC)(MA_KQ * NCC)`,
        note: "Phải lọc MaDA = 'DA01' và bỏ cả MaDA lẫn SoLuong ở B2 thì phép chia mới chuẩn xác!",
        rubric: [
          { text: "B1: Tạo đúng tập số chia TB_DO gồm đúng 1 cột MaTB màu 'Đỏ'", pts: 0.2 },
          { text: "B2: Lọc MaDA = 'DA01' trên CUNGCAP và chiếu về đúng (MaNCC, MaTB)", pts: 0.25 },
          { text: "B3: Thực hiện chia CC_DA01 ÷ TB_DO", pts: 0.15 },
          { text: "B4: Nối với NCC lấy MaNCC, TenNCC", pts: 0.15 }
        ]
      },
      {
        id: "d4-ra4",
        code: "ĐSQH 4",
        type: "ra",
        points: 0.75,
        prompt: "Đưa ra mã và tên nhà cung cấp (MaNCC, TenNCC) có tổng số lượng thiết bị cung cấp (SUM(SoLuong)) lớn hơn 500.",
        keywords: ["ℱ", "SUM", "SoLuong", "500", "NCC"],
        modelAnswer: `B1: TONG_CC(MaNCC, TongSL) ← _(MaNCC)ℱ_(SUM(SoLuong))(CUNGCAP)\nB2: NCC_LON ← π_(MaNCC)(σ_(TongSL > 500)(TONG_CC))\nB3: KQ ← π_(MaNCC, TenNCC)(NCC_LON * NCC)`,
        note: "Đặt tên cột tổng (TongSL) rồi mới dùng phép chọn σ_(TongSL > 500) để lọc nhóm (tương ứng HAVING trong SQL).",
        rubric: [
          { text: "B1: Gom nhóm theo MaNCC, tính SUM(SoLuong) và đặt tên cột", pts: 0.3 },
          { text: "B2: Lọc các nhóm có tổng > 500 bằng σ", pts: 0.25 },
          { text: "B3: Nối với NCC và chiếu MaNCC, TenNCC", pts: 0.2 }
        ]
      },
      {
        id: "d4-sql1",
        code: "SQL 1",
        type: "sql",
        points: 0.5,
        prompt: "Viết 1 câu truy vấn SQL duy nhất trên BIKE STORE hiển thị 4 thông số tổng hợp của toàn hệ thống: TotalRevenue (tổng doanh thu), TotalSales (tổng quantity đã bán), TotalOrders (tổng số đơn hàng), TotalCustomers (tổng số khách hàng có mua hàng).",
        keywords: ["SUM", "COUNT", "DISTINCT", "orders", "order_items"],
        modelAnswer: `SELECT SUM(oi.quantity * oi.list_price * (1 - oi.discount)) AS TotalRevenue,\n       SUM(oi.quantity) AS TotalSales,\n       COUNT(DISTINCT o.order_id) AS TotalOrders,\n       COUNT(DISTINCT o.customer_id) AS TotalCustomers\nFROM orders o\nLEFT JOIN order_items oi ON o.order_id = oi.order_id;`,
        note: "Câu 4 đề cuối kỳ BIKE STORE! Nếu quên từ khóa DISTINCT trong COUNT(DISTINCT o.order_id) và COUNT(DISTINCT o.customer_id) sẽ đếm bị lặp theo số dòng order_items!",
        rubric: [
          { text: "Nối đúng orders với order_items theo order_id", pts: 0.1 },
          { text: "Tính đúng TotalRevenue và TotalSales bằng SUM", pts: 0.15 },
          { text: "Dùng đúng COUNT(DISTINCT o.order_id) và COUNT(DISTINCT o.customer_id)", pts: 0.25 }
        ]
      },
      {
        id: "d4-sql2",
        code: "SQL 2",
        type: "sql",
        points: 0.5,
        prompt: "Liệt kê mã và tên (product_id, product_name) của các sản phẩm CHƯA TỪNG được bán trong bất kỳ đơn hàng nào (không xuất hiện trong bảng order_items).",
        keywords: ["products", "order_items", "LEFT JOIN", "IS NULL"],
        modelAnswer: `-- Cách 1 (LEFT JOIN ... IS NULL):\nSELECT p.product_id, p.product_name\nFROM products p\nLEFT JOIN order_items oi ON p.product_id = oi.product_id\nWHERE oi.product_id IS NULL;\n\n-- Cách 2 (NOT EXISTS):\nSELECT p.product_id, p.product_name\nFROM products p\nWHERE NOT EXISTS (\n    SELECT 1 FROM order_items oi WHERE oi.product_id = p.product_id\n);`,
        note: "Dùng NOT IN (SELECT product_id FROM order_items WHERE product_id IS NOT NULL) cũng được, nhưng LEFT JOIN ... IS NULL hoặc NOT EXISTS an toàn nhất.",
        rubric: [
          { text: "Chọn đúng product_id, product_name từ bảng products", pts: 0.1 },
          { text: "Dùng đúng LEFT JOIN ... WHERE oi.product_id IS NULL (hoặc NOT EXISTS / NOT IN hợp lệ)", pts: 0.4 }
        ]
      },
      {
        id: "d4-sql3",
        code: "SQL 3",
        type: "sql",
        points: 0.75,
        prompt: "Liệt kê TẤT CẢ nhân viên (staff_id, staff_name) cùng tên người quản lý trực tiếp của họ (manager_name). Nếu nhân viên đó không có quản lý (manager_id IS NULL) thì hiển thị 'Không có'.",
        keywords: ["staffs", "LEFT JOIN", "manager_id", "CONCAT", "IFNULL"],
        modelAnswer: `SELECT s.staff_id,\n       CONCAT(s.first_name, ' ', s.last_name) AS staff_name,\n       IFNULL(CONCAT(m.first_name, ' ', m.last_name), 'Không có') AS manager_name\nFROM staffs s\nLEFT JOIN staffs m ON s.manager_id = m.staff_id;`,
        note: "SELF LEFT JOIN (Slide 28–30 TH3)! Phải dùng LEFT JOIN để giữ nhân viên cấp cao nhất (manager_id IS NULL), và nhớ bọc IFNULL hoặc COALESCE quanh CONCAT của m.",
        rubric: [
          { text: "Thực hiện SELF JOIN bảng staffs với 2 bí danh khác nhau (s và m)", pts: 0.2 },
          { text: "Dùng LEFT JOIN và đúng điều kiện ON s.manager_id = m.staff_id", pts: 0.25 },
          { text: "Ghép tên bằng CONCAT và xử lý NULL thành 'Không có' bằng IFNULL/COALESCE", pts: 0.3 }
        ]
      },
      {
        id: "d4-sql4",
        code: "SQL 4",
        type: "sql",
        points: 0.75,
        prompt: "Tìm các cửa hàng (store_id, store_name, total_revenue) có tổng doanh thu LỚN HƠN doanh thu trung bình của tất cả các cửa hàng (tính trên mọi cửa hàng có trong bảng stores).",
        keywords: ["stores", "SUM", "AVG", "HAVING", "LEFT JOIN"],
        modelAnswer: `SELECT s.store_id,\n       s.store_name,\n       IFNULL(SUM(oi.quantity * oi.list_price * (1 - oi.discount)), 0) AS total_revenue\nFROM stores s\nLEFT JOIN orders o ON s.store_id = o.store_id\nLEFT JOIN order_items oi ON o.order_id = oi.order_id\nGROUP BY s.store_id, s.store_name\nHAVING total_revenue > (\n    SELECT AVG(t.rev)\n    FROM (\n        SELECT st.store_id,\n               IFNULL(SUM(oi2.quantity * oi2.list_price * (1 - oi2.discount)), 0) AS rev\n        FROM stores st\n        LEFT JOIN orders o2 ON st.store_id = o2.store_id\n        LEFT JOIN order_items oi2 ON o2.order_id = oi2.order_id\n        GROUP BY st.store_id\n    ) AS t\n);`,
        note: "Chú ý đặt bí danh AS t cho bảng dẫn xuất trong FROM để tránh lỗi 1248 MySQL!",
        rubric: [
          { text: "Tính đúng doanh thu từng cửa hàng (nối stores → orders → order_items, GROUP BY store_id)", pts: 0.25 },
          { text: "Tính đúng AVG doanh thu các cửa hàng qua bảng dẫn xuất có bí danh AS t", pts: 0.3 },
          { text: "So sánh trong HAVING total_revenue > (SELECT AVG(...))", pts: 0.2 }
        ]
      }
    ]
  }
);
