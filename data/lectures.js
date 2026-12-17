/* ============================================================================
   GIÁO ÁN GIẢNG CHẬM CHƯƠNG 3 & CHƯƠNG 4 — CSDL UET (INT2211)
   Giảng viên: TS. Vương Thị Hải Yến (Khoa CNTT, ĐH Công nghệ - ĐHQGHN)
   Biên soạn riêng cho sinh viên cần giải thích chậm, kỹ, ví dụ đời thường.
   ============================================================================ */

window.LECTURES_DATA = [
  // ==================== CHƯƠNG 3 ====================
  {
    id: "c3-b1",
    chapter: "Chương 3: Mô hình quan hệ & ĐSQH",
    shortTitle: "Bài 1: Bảng, Bộ, Thuộc tính & 4 Ràng buộc",
    title: "Bài 1: Mô hình dữ liệu quan hệ & 4 Ràng buộc toàn vẹn",
    duration: "10 phút đọc chậm",
    tags: ["Chương 3.1", "Rất hay ra Trắc nghiệm Đúng/Sai"],
    html: `
      <div class="lesson-section">
        <h3>1. "Quan hệ" nghe ghê thế, thực ra nó là cái gì?</h3>
        <div class="callout callout-analogy">
          <div class="callout-title">💡 Cô Yến ví dụ đời thường</div>
          <p>Em quên ngay từ "quan hệ" nghe toán học đi, hãy tưởng tượng một <strong>bảng Excel</strong> danh sách lớp mình ở UET! Trong môn CSDL, người ta đặt tên sang chảnh hơn cho từng bộ phận của cái bảng Excel đó:</p>
          <ul>
            <li><strong>Cả cái bảng</strong> → gọi là <strong>Quan hệ (Relation)</strong>. Ví dụ: <code class="inline-code">SINHVIEN</code>.</li>
            <li><strong>Tên các cột ở hàng tiêu đề</strong> → gọi là <strong>Thuộc tính (Attribute)</strong>. Ví dụ: <code class="inline-code">Masv, Ho, Dem, Ten</code>.</li>
            <li><strong>Mỗi dòng dữ liệu</strong> (trừ dòng tiêu đề) → gọi là <strong>Bộ (Tuple)</strong>. Ví dụ: <code class="inline-code">&lt;T1, Trần, Văn, An&gt;</code>.</li>
            <li><strong>Số lượng cột</strong> → gọi là <strong>Cấp / Bậc (Degree)</strong> của quan hệ. Bảng có 7 cột thì bậc = 7.</li>
            <li><strong>Kiểu/tập giá trị hợp lệ của 1 cột</strong> → gọi là <strong>Miền giá trị (Domain)</strong>, ký hiệu <code class="inline-code">Dom(A)</code>. Ví dụ: <code class="inline-code">Dom(Diem) = 0..10</code>.</li>
            <li><strong>Khung rỗng gồm Tên bảng + Tên các cột</strong> → gọi là <strong>Lược đồ quan hệ (Schema)</strong>, viết là <code class="inline-code">NHANVIEN(MANV, TENNV, LUONG, PHG)</code>. Dữ liệu bên trong tại 1 thời điểm gọi là <strong>Thể hiện / Trạng thái quan hệ r(R)</strong>.</li>
          </ul>
        </div>
      </div>

      <div class="lesson-section">
        <h3>2. 4 đặc trưng "bất di bất dịch" của một quan hệ (Cực hay hỏi Đúng/Sai!)</h3>
        <ol>
          <li><strong>Thứ tự các dòng (bộ) KHÔNG quan trọng:</strong> Em xếp bạn An lên dòng 1 hay dòng 5 thì vẫn là lớp đó.</li>
          <li><strong>Thứ tự các giá trị TRONG MỘT BỘ LÀ QUAN TRỌNG:</strong> <code class="inline-code">&lt;Nam, 40000&gt;</code> khác hoàn toàn <code class="inline-code">&lt;40000, Nam&gt;</code> (lẫn cột Giới tính với cột Lương là sai!).</li>
          <li><strong>Mỗi ô chỉ chứa 1 giá trị nguyên tố (đơn) hoặc NULL:</strong> Không được nhét 1 danh sách/mảng như <code class="inline-code">["Cử nhân", "Thạc sĩ"]</code> vào chung 1 ô!</li>
          <li><strong>KHÔNG có hai dòng nào trùng y hệt nhau:</strong> Vì quan hệ là một <em>tập hợp (set)</em> các bộ.</li>
        </ol>
      </div>

      <div class="lesson-section">
        <h3>3. Bốn loại Ràng buộc toàn vẹn (Nghe tên nhớ ngay nghĩa)</h3>
        <div class="table-wrap">
          <table class="uet-table">
            <thead>
              <tr>
                <th>Loại ràng buộc</th>
                <th>Hiểu siêu đơn giản</th>
                <th>Ví dụ vi phạm</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>1. Ràng buộc miền</strong></td>
                <td>Ô ở cột nào phải nhập đúng kiểu và phạm vi cột đó.</td>
                <td>Cột <code class="inline-code">Diem</code> (0..10) lại nhập <code class="inline-code">12</code> hoặc nhập chữ <code class="inline-code">"Giỏi"</code>.</td>
              </tr>
              <tr>
                <td><strong>2. Ràng buộc khóa</strong></td>
                <td>Giá trị khóa phải <strong>duy nhất</strong> (không 2 dòng nào trùng khóa).</td>
                <td>2 sinh viên cùng có <code class="inline-code">Masv = 'T1'</code>.</td>
              </tr>
              <tr>
                <td><strong>3. Toàn vẹn thực thể</strong></td>
                <td><strong>Khóa chính (PK) KHÔNG ĐƯỢC NULL</strong> (luôn phải xác định).</td>
                <td>Thêm sinh viên có <code class="inline-code">Masv = NULL</code>.</td>
              </tr>
              <tr>
                <td><strong>4. Toàn vẹn tham chiếu (Khóa ngoại FK)</strong></td>
                <td>Giá trị khóa ngoại ở bảng con phải <strong>tồn tại ở khóa chính bảng cha</strong> HOẶC bằng <strong>NULL</strong>.</td>
                <td>Thêm điểm cho môn <code class="inline-code">'Int1007'</code> trong khi bảng <code class="inline-code">MONHOC</code> không có môn này.</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div class="callout callout-def">
          <div class="callout-title">📌 Phân biệt 3 từ hay nhầm nhất: Siêu khóa — Khóa (dự tuyển) — Khóa chính</div>
          <ul>
            <li><strong>Siêu khóa (Super key):</strong> Tập cột đủ để phân biệt 2 dòng bất kỳ (có thể có cột thừa). Ví dụ: <code class="inline-code">{MANV, TENNV}</code> là siêu khóa (thừa <code class="inline-code">TENNV</code> nhưng vẫn phân biệt được!).</li>
            <li><strong>Khóa / Khóa dự tuyển (Candidate key):</strong> Là <strong>siêu khóa tối thiểu</strong> — tức là bỏ bớt bất kỳ cột nào đi thì không còn phân biệt được nữa. Ví dụ: <code class="inline-code">{MANV}</code> và <code class="inline-code">{CCCD}</code>.</li>
            <li><strong>Khóa chính (Primary key - PK):</strong> Trong các khóa dự tuyển, ta <strong>chọn 1 cái</strong> (thường chọn cái ít cột nhất) để gạch chân làm khóa chính.</li>
          </ul>
        </div>

        <div class="callout callout-trap">
          <div class="callout-title">⚠️ 3 Cạm bẫy kinh điển của UET về Khóa ngoại (FK)</div>
          <ol>
            <li><strong>Khóa ngoại ĐƯỢC PHÉP nhận giá trị NULL</strong> (trừ khi nó đồng thời nằm trong Khóa chính!).</li>
            <li>Một thuộc tính <strong>vừa có thể tham gia khóa chính, vừa là khóa ngoại</strong> (ví dụ <code class="inline-code">SV_DIEM(<u>Masv, Mamon</u>, Diem)</code>).</li>
            <li>Khóa ngoại <strong>có thể tham chiếu đến chính khóa chính của CÙNG bảng đó</strong> (ví dụ <code class="inline-code">NHANVIEN.MA_NQL</code> trỏ tới <code class="inline-code">NHANVIEN.MANV</code>), và <strong>nhiều FK có thể trỏ tới cùng 1 PK</strong>. FK <strong>không bắt buộc cùng tên</strong> với PK nó tham chiếu, chỉ cần cùng miền giá trị!</li>
          </ol>
        </div>

        <div class="callout callout-def">
          <div class="callout-title">📐 Ký hiệu hình thức hay gặp trong Trắc nghiệm (Slide 12–17, 23 Chương 3.1)</div>
          <ul style="margin:0.25rem 0 0;">
            <li>Lược đồ có ràng buộc ký hiệu <code class="inline-code">R(Ω, F)</code> (<strong>Ω</strong>: tập thuộc tính, <strong>F</strong>: tập ràng buộc). Giá trị tại cột A của bộ t viết <code class="inline-code">t.A</code> hoặc <code class="inline-code">t[A]</code>.</li>
            <li>Một trạng thái <code class="inline-code">r(R)</code> là <strong>tập con</strong> của tích Đề-các các miền giá trị: <code class="inline-code">r(R) ⊆ D<sub>1</sub> × D<sub>2</sub> × ... × D<sub>n</sub></code> (với <code class="inline-code">D<sub>i</sub> = Dom(A<sub>i</sub>)</code>). Các kiểu phức tạp <strong>set, list, array KHÔNG được chấp nhận</strong>.</li>
            <li><strong>Khóa là đặc trưng của LƯỢC ĐỒ</strong> (xây dựng dựa trên ngữ nghĩa), <strong>KHÔNG</strong> phụ thuộc vào thể hiện dữ liệu tại một thời điểm!</li>
          </ul>
        </div>
      </div>
    `,
    minichecks: [
      {
        unit: "Mục 1 · Khái niệm Quan hệ, Cấp & Thể hiện",
        question: "Cho bảng SINHVIEN(Masv, Ho, Dem, Ten, Ngaysinh, Gioitinh, Malop) hiện đang lưu 40 dòng sinh viên. Cấp (bậc) của quan hệ này là bao nhiêu?",
        options: [
          "40 (vì có 40 dòng dữ liệu)",
          "7 (vì có 7 thuộc tính/cột)",
          "47 (tổng số dòng và số cột)",
          "1 (vì chỉ có 1 bảng)"
        ],
        answer: 1,
        explain: "Chuẩn rồi! Cấp/Bậc (Degree) của quan hệ là SỐ LƯỢNG CỘT (thuộc tính) của bảng = 7. Còn 40 là số lượng bộ (lực lượng / cardinality) của thể hiện tại thời điểm hiện tại."
      },
      {
        unit: "Mục 1 · Ký hiệu hình thức r(R) & Miền giá trị",
        question: "Theo định nghĩa hình thức của mô hình quan hệ (Slide 12–17 Chương 3.1), phát biểu nào sau đây ĐÚNG?",
        options: [
          "Một trạng thái quan hệ r(R) là tập con của tích Đề-các các miền giá trị D1 × D2 × ... × Dn, và không chấp nhận các kiểu phức tạp như set, list, array trong 1 ô",
          "Một ô dữ liệu trong bảng quan hệ được phép lưu mảng (array) hoặc danh sách (list) các số điện thoại",
          "Lược đồ quan hệ thay đổi liên tục mỗi khi thêm hoặc xóa 1 dòng dữ liệu",
          "Khóa của quan hệ được xác định hoàn toàn dựa vào dữ liệu mẫu tại 1 thời điểm"
        ],
        answer: 0,
        explain: "Chính xác! Trạng thái r(R) ⊆ D1 × ... × Dn, mỗi ô chỉ chứa 1 giá trị nguyên tố (không dùng set/list/array). Lược đồ là khung cố định, còn dữ liệu thay đổi theo thể hiện r(R)."
      },
      {
        unit: "Mục 2 · 4 Đặc trưng của quan hệ",
        question: "Trong 4 đặc trưng bất di bất dịch của một quan hệ, nhận định nào sau đây là ĐÚNG?",
        options: [
          "Thứ tự các dòng (bộ) là quan trọng, còn thứ tự các giá trị trong một bộ thì không quan trọng",
          "Thứ tự các dòng (bộ) KHÔNG quan trọng, nhưng thứ tự các giá trị TRONG MỘT BỘ LÀ QUAN TRỌNG, và không có hai bộ nào trùng hệt nhau",
          "Một quan hệ được phép chứa hai dòng trùng hệt nhau tất cả mọi cột",
          "Mỗi ô dữ liệu tuyệt đối không được phép nhận giá trị NULL"
        ],
        answer: 1,
        explain: "Nhớ kỹ nhé em: đổi vị trí 2 dòng thì vẫn là cùng 1 tập hợp (không sao), nhưng tráo vị trí giá trị <Nam, 40000> thành <40000, Nam> trong 1 bộ là sai cột ngay! Và giá trị NULL vẫn được phép ở các cột không phải khóa chính."
      },
      {
        unit: "Mục 3 · 4 Loại ràng buộc toàn vẹn",
        question: "Trong bảng SV_DIEM(<u>Masv, Mamon</u>, Diem), thao tác INSERT(SV_DIEM; 'T4', 'Int1007', 6.0) bị báo lỗi vì vi phạm ràng buộc nào? (Biết bảng MONHOC chỉ có Int1001, Int1002, Int1003)",
        options: [
          "Ràng buộc miền (vì 6.0 là số thực)",
          "Ràng buộc toàn vẹn thực thể (vì có giá trị NULL)",
          "Ràng buộc toàn vẹn tham chiếu (vì 'Int1007' không tồn tại trong bảng MONHOC)",
          "Không vi phạm ràng buộc nào"
        ],
        answer: 2,
        explain: "Chuẩn luôn em! 'Int1007' là giá trị khóa ngoại Mamon, mà bảng cha MONHOC chưa hề có mã 'Int1007' nên vi phạm Ràng buộc toàn vẹn tham chiếu (Slide 9 Chương 3.2)."
      },
      {
        unit: "Mục 3 · Siêu khóa — Khóa dự tuyển — Khóa chính",
        question: "Trong bảng NHANVIEN(MANV, CCCD, TENNV, PHG) biết MANV và CCCD đều duy nhất cho mỗi nhân viên. Tập thuộc tính {MANV, TENNV} được gọi là gì?",
        options: [
          "Khóa chính (Primary key)",
          "Khóa dự tuyển (Candidate key)",
          "Siêu khóa (Super key), nhưng KHÔNG phải khóa dự tuyển vì bỏ TENNV đi thì {MANV} vẫn phân biệt được mọi dòng",
          "Không phải siêu khóa"
        ],
        answer: 2,
        explain: "Tuyệt vời! Khóa dự tuyển phải là siêu khóa TỐI THIỂU (không chứa cột thừa). Ở đây {MANV} và {CCCD} mới là khóa dự tuyển; còn {MANV, TENNV} có thừa TENNV nên chỉ là siêu khóa thôi."
      },
      {
        unit: "Mục 3 · 3 Cạm bẫy về Khóa ngoại (FK)",
        question: "Nhận định nào sau đây ĐÚNG về Khóa ngoại (Foreign Key) trong mô hình quan hệ?",
        options: [
          "Khóa ngoại luôn bắt buộc phải có CÙNG TÊN cột với khóa chính mà nó tham chiếu",
          "Khóa ngoại tuyệt đối không bao giờ được nhận giá trị NULL",
          "Khóa ngoại được phép NULL (nếu không thuộc khóa chính), có thể tự tham chiếu khóa chính của chính bảng đó, và chỉ cần cùng miền giá trị (không bắt buộc cùng tên)",
          "Một cột không thể vừa là khóa ngoại vừa tham gia khóa chính"
        ],
        answer: 2,
        explain: "Đúng cả 3 cạm bẫy kinh điển của UET! Ví dụ NHANVIEN.MA_NQL (cho phép NULL cho giám đốc) tự trỏ vào NHANVIEN.MANV dù khác tên cột; và SV_DIEM(Masv, Mamon) có cả 2 cột vừa là PK vừa là FK."
      }
    ]
  },

  {
    id: "c3-b2",
    chapter: "Chương 3: Mô hình quan hệ & ĐSQH",
    shortTitle: "Bài 2: Chuyển ER & EER sang Lược đồ quan hệ",
    title: "Bài 2: Quy tắc chuyển đổi Lược đồ ER & EER sang Lược đồ quan hệ",
    duration: "12 phút đọc chậm",
    tags: ["Chương 3.1", "Câu 12 điểm đề thi UET!"],
    html: `
      <div class="lesson-section">
        <h3>1. Công thức "vàng" đếm số bảng (để ăn trọn câu 12 điểm của UET!)</h3>
        <div class="callout callout-analogy">
          <div class="callout-title">💡 Cô Yến chỉ cách nhớ như công thức nấu ăn</div>
          <p>Mỗi lần gặp bài chuyển từ hình vẽ ER sang danh sách các bảng (lược đồ quan hệ), em chỉ cần đi đúng <strong>5 bước tuần tự</strong>, tuyệt đối không làm tắt:</p>
        </div>

        <div class="step-box">
          <span class="step-num">Bước 1</span> <strong>Thực thể mạnh (hình chữ nhật đơn):</strong><br/>
          Mỗi thực thể mạnh → <strong>1 bảng</strong> cùng tên, mang theo các thuộc tính đơn. (Thuộc tính phức hợp như <code class="inline-code">Hoten(Ho, Dem, Ten)</code> thì tách thành các cột đơn <code class="inline-code">Ho, Dem, Ten</code>; <strong>chưa lấy</strong> thuộc tính đa trị!).
        </div>
        <div class="step-box">
          <span class="step-num">Bước 2</span> <strong>Thực thể yếu (hình chữ nhật nét đôi, ví dụ THANNHAN):</strong><br/>
          Tạo <strong>1 bảng</strong> cùng tên → mượn thêm <strong>khóa chính của thực thể mạnh xác định nó</strong> → Khóa chính của bảng yếu = <strong>(Khóa cha + Khóa cục bộ)</strong>.<br/>
          Ví dụ: <code class="inline-code">THANNHAN(<span class="pk">MANV, TENTN</span>, GT, NS, QUANHE)</code>.
        </div>
        <div class="step-box">
          <span class="step-num">Bước 3</span> <strong>Mối liên kết (hình thoi):</strong>
          <ul>
            <li><strong>Liên kết 1 : 1</strong> → KHÔNG tạo bảng mới. Đem khóa chính của bảng này bỏ sang bảng kia làm khóa ngoại (ưu tiên bỏ sang bên tham gia toàn bộ <code class="inline-code">(1,1)</code> để ít bị NULL!). Đem luôn thuộc tính của liên kết sang đó. (Nếu cả 2 bên đều toàn bộ có thể gộp thành 1 bảng).</li>
            <li><strong>Liên kết 1 : N</strong> → KHÔNG tạo bảng mới. Nhớ câu thần chú của cô: <strong>"Bỏ khóa bên 1 sang bên Nhiều (N)"</strong>! Ví dụ 1 Phòng ban có N Nhân viên → nhét <code class="inline-code">MAPHG</code> sang bảng <code class="inline-code">NHANVIEN</code>.</li>
            <li><strong>Liên kết N : M</strong> → <strong>BẮT BUỘC tạo 1 bảng mới!</strong> Khóa chính là <strong>cặp khóa chính của 2 bảng</strong> cộng thêm thuộc tính riêng của liên kết (nếu có). Ví dụ: <code class="inline-code">PHANCONG(<span class="pk">MANV, MADA</span>, THOIGIAN)</code>.</li>
          </ul>
        </div>
        <div class="step-box">
          <span class="step-num">Bước 4</span> <strong>Thuộc tính đa trị (hình bầu dục nét đôi, ví dụ BANGCAP, DIADIEM):</strong><br/>
          <strong>BẮT BUỘC tạo 1 bảng mới!</strong> Gồm (Khóa chính bảng gốc + Thuộc tính đa trị), và cả hai hợp lại thành Khóa chính.<br/>
          Ví dụ: <code class="inline-code">BANGCAP(<span class="pk">MANV, BANGCAP</span>)</code>.
        </div>
        <div class="step-box">
          <span class="step-num">Bước 5</span> <strong>Liên kết đa ngôi (từ 3 thực thể trở lên nối vào 1 hình thoi):</strong><br/>
          <strong>Tạo 1 bảng mới!</strong> Gồm khóa chính của TẤT CẢ các thực thể tham gia + thuộc tính liên kết.<br/>
          Ví dụ: <code class="inline-code">CUNGCAP(<span class="pk">MANCC, MATB, MADA</span>, SOLUONG)</code>.
        </div>

        <div class="callout callout-tip">
          <div class="callout-title">⚡ Công thức nhẩm nhanh số quan hệ trong trắc nghiệm UET</div>
          <p style="margin:0;"><strong>Tổng số quan hệ = (Số thực thể mạnh + Số thực thể yếu) + (Số liên kết N:M) + (Số thuộc tính đa trị) + (Số liên kết đa ngôi)</strong>.<br/>
          Chú ý: Liên kết <strong>1:1</strong> và <strong>1:N</strong> KHÔNG làm tăng số lượng bảng!</p>
        </div>
      </div>

      <div class="lesson-section">
        <h3>2. Chuyển đổi EER (Chuyên biệt hóa 8A–8D &amp; Kiểu Union)</h3>
        <p>Trong bài thi UET cũng hay hỏi lý thuyết chọn phương án <strong>8A, 8B, 8C, 8D</strong> (Slide 44–49 Chương 3.1). Em nhớ đúng cái bảng gọn gàng này là đủ:</p>
        <div class="table-wrap">
          <table class="uet-table">
            <thead>
              <tr>
                <th>Phương án</th>
                <th>Cách làm</th>
                <th>Khi nào ĐƯỢC DÙNG?</th>
                <th>Nhược điểm</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>8A</strong> (Cha + Các con)</td>
                <td>1 bảng cha + mỗi con 1 bảng (mang PK cha làm PK &amp; FK).</td>
                <td><strong>MỌI trường hợp</strong> (Total/Partial, Disjoint/Overlap đều cân tất!).</td>
                <td>Muốn xem đủ thông tin phải JOIN cha với con.</td>
              </tr>
              <tr>
                <td><strong>8B</strong> (Chỉ các con)</td>
                <td>Bỏ bảng cha, mỗi bảng con chép hết cột của cha + cột riêng.</td>
                <td><strong>CHỈ dùng khi Total</strong> (tốt nhất là Total + Disjoint).</td>
                <td>Nếu Partial sẽ mất dữ liệu cha; nếu Overlap sẽ bị lặp dữ liệu.</td>
              </tr>
              <tr>
                <td><strong>8C</strong> (1 bảng + 1 cột Loại)</td>
                <td>Gộp tất vào 1 bảng, thêm 1 cột phân loại <code class="inline-code">Loai</code>.</td>
                <td><strong>CHỈ dùng khi Disjoint (d)</strong> (rời nhau — mỗi dòng chỉ thuộc tối đa 1 loại).</td>
                <td>Sinh rất nhiều giá trị <code class="inline-code">NULL</code>.</td>
              </tr>
              <tr>
                <td><strong>8D</strong> (1 bảng + nhiều cột Boolean)</td>
                <td>Gộp tất vào 1 bảng, mỗi lớp con thêm 1 cột cờ <code class="inline-code">La_thuky, La_kysu...</code></td>
                <td>Dùng cho <strong>Overlapping (o)</strong> (1 người có thể kiêm nhiều vai trò).</td>
                <td>Sinh rất nhiều giá trị <code class="inline-code">NULL</code> giống 8C.</td>
              </tr>
            </tbody>
          </table>
        </div>
        <div class="callout callout-def">
          <div class="callout-title">📌 Kiểu Union (vòng tròn chữ U — Ví dụ CHUSOHUU của NGUOI, CONGTY, NGANHANG)</div>
          <p style="margin:0;">Vì 3 lớp cha có khóa chính <strong>khác nhau</strong> (<code class="inline-code">CMND, MaCT, MaNH</code>), ta tạo bảng <code class="inline-code">CHUSOHUU</code> và chế ra 1 <strong>khóa thay thế (surrogate key)</strong> là <code class="inline-code">MaCSH</code> làm PK, rồi đem <code class="inline-code">MaCSH</code> bỏ vào 3 bảng cha làm khóa ngoại! (Nếu các cha dùng chung 1 khóa rồi thì không cần khóa thay thế).</p>
        </div>
      </div>
    `,
    minichecks: [
      {
        unit: "Mục 1 · Công thức đếm số bảng ER → QH",
        question: "Một lược đồ ER có 5 kiểu thực thể mạnh, 2 liên kết 1-N, 2 liên kết M-N (không có thuộc tính đa trị). Khi chuyển sang lược đồ quan hệ chuẩn sẽ có bao nhiêu quan hệ?",
        options: [
          "5 quan hệ",
          "7 quan hệ",
          "9 quan hệ",
          "6 quan hệ"
        ],
        answer: 1,
        explain: "Đúng rồi! 5 thực thể mạnh thành 5 bảng + 2 liên kết M-N sinh thêm 2 bảng = 7 bảng. Hai liên kết 1-N chỉ kéo khóa ngoại sang bên N nên không tạo bảng mới. (Đây chính là câu 12 điểm đề thi UET đấy em!)"
      },
      {
        unit: "Mục 1 · Thực thể yếu & Liên kết 1:N",
        question: "Khi chuyển thực thể yếu THANNHAN (khóa cục bộ TENTN) phụ thuộc vào NHANVIEN(MANV) và liên kết 1:N giữa PHONGBAN(MAPHG) với NHANVIEN(MANV) sang mô hình quan hệ, cách làm nào ĐÚNG?",
        options: [
          "THANNHAN có khóa chính là (MANV, TENTN); còn MAPHG được đưa sang bảng NHANVIEN làm khóa ngoại",
          "THANNHAN chỉ cần khóa chính TENTN; còn MANV được đưa sang bảng PHONGBAN",
          "Tạo 1 bảng trung gian mới cho liên kết 1:N giữa PHONGBAN và NHANVIEN",
          "Gộp luôn THANNHAN thành một cột trong bảng NHANVIEN"
        ],
        answer: 0,
        explain: "Chuẩn 100%! Thực thể yếu luôn ghép (Khóa cha + Khóa cục bộ) làm khóa chính; còn liên kết 1:N cứ nhớ thần chú 'bỏ khóa bên 1 sang bên Nhiều (N)'!"
      },
      {
        unit: "Mục 1 · Thuộc tính phức hợp & Thuộc tính đa trị",
        question: "Thực thể NHANVIEN(MANV) có thuộc tính phức hợp Hoten(Ho, Dem, Ten) và thuộc tính đa trị BANGCAP. Khi chuyển sang lược đồ quan hệ ta xử lý thế nào?",
        options: [
          "Tách cả Hoten lẫn BANGCAP thành 2 bảng mới riêng biệt",
          "Đưa các cột đơn Ho, Dem, Ten vào thẳng bảng NHANVIEN; còn BANGCAP bắt buộc tách thành bảng mới BANGCAP(<u>MANV, BANGCAP</u>)",
          "Giữ nguyên cả Hoten và BANGCAP làm 2 cột trong bảng NHANVIEN",
          "Chỉ tách Hoten thành bảng mới, còn BANGCAP nối chuỗi lưu trong 1 ô"
        ],
        answer: 1,
        explain: "Nhớ phân biệt rõ nhé em: thuộc tính PHỨC HỢP chỉ tách thành các cột đơn ngay trong bảng gốc; còn thuộc tính ĐA TRỊ mới bắt buộc tách thành 1 bảng mới với khóa chính (PK gốc, giá trị đa trị)!"
      },
      {
        unit: "Mục 1 · Liên kết đa ngôi (bậc ≥ 3)",
        question: "Một liên kết bậc 3 là CUNGCAP (có thuộc tính SoLuong) nối đồng thời 3 thực thể NCC(MaNCC), THIETBI(MaTB), DEAN(MaDA) được chuyển sang quan hệ như thế nào?",
        options: [
          "Không tạo bảng mới, chỉ thêm MaNCC và MaTB vào bảng DEAN",
          "Tạo 3 bảng cặp đôi (NCC–THIETBI, THIETBI–DEAN, NCC–DEAN)",
          "Tạo 1 bảng mới CUNGCAP(<u>MaNCC, MaTB, MaDA</u>, SoLuong) mang khóa chính của cả 3 thực thể tham gia",
          "Chỉ lấy 2 trong 3 khóa làm khóa ngoại tùy ý"
        ],
        answer: 2,
        explain: "Chính xác (Bước 5)! Mọi liên kết đa ngôi (bậc ≥ 3) đều tạo thành 1 bảng mới gồm khóa chính của TẤT CẢ các thực thể tham gia + thuộc tính của liên kết."
      },
      {
        unit: "Mục 2 · Chuyển đổi EER (8A, 8B, 8C, 8D)",
        question: "Một mối quan hệ chuyên biệt hóa trong EER có ràng buộc BỘ PHẬN (Partial — có cá thể cha không thuộc lớp con nào) và GIAO NHAU (Overlapping — 1 cá thể có thể thuộc nhiều lớp con). Những phương án nào trong 8A–8D áp dụng được?",
        options: [
          "Chỉ dùng được 8B và 8C",
          "Dùng được 8A (bảng cha + bảng các con) hoặc 8D (1 bảng + nhiều cột cờ boolean)",
          "Dùng được cả 4 phương án 8A, 8B, 8C, 8D",
          "Chỉ dùng được 8C (1 bảng + 1 cột phân loại Loai)"
        ],
        answer: 1,
        explain: "Quá chuẩn! 8B đòi hỏi Total (nếu Partial sẽ mất cá thể chỉ thuộc lớp cha); 8C chỉ có 1 cột Loai nên chỉ chịu được Disjoint. Do đó với Partial + Overlapping ta chỉ dùng được 8A (luôn đúng) hoặc 8D (nhiều cột cờ boolean)!"
      },
      {
        unit: "Mục 2 · Kiểu Union (Category)",
        question: "Khi chuyển kiểu Union CHUSOHUU kế thừa từ 3 lớp cha có khóa chính KHÁC NHAU là NGUOI(CMND), CONGTY(MaCT), NGANHANG(MaNH) sang mô hình quan hệ, ta làm gì?",
        options: [
          "Chế ra một khóa thay thế (surrogate key) ví dụ MaCSH làm khóa chính cho bảng CHUSOHUU, rồi đưa MaCSH làm khóa ngoại vào 3 bảng NGUOI, CONGTY, NGANHANG",
          "Đưa cả 3 cột CMND, MaCT, MaNH làm khóa chính phức hợp của CHUSOHUU",
          "Gộp cả 4 bảng NGUOI, CONGTY, NGANHANG, CHUSOHUU thành 1 bảng duy nhất",
          "Bỏ luôn bảng CHUSOHUU vì không thể chuyển đổi"
        ],
        answer: 0,
        explain: "Đúng chuẩn Slide 53–54 Chương 3.1! Vì 3 lớp cha không chung 1 khóa nên ta tạo surrogate key MaCSH cho bảng kiểu hợp và trỏ FK từ 3 bảng cha về MaCSH."
      }
    ]
  },

  {
    id: "c3-b3",
    chapter: "Chương 3: Mô hình quan hệ & ĐSQH",
    shortTitle: "Bài 3: Đại số quan hệ — Chọn, Chiếu, Tập hợp",
    title: "Bài 3: Đại số quan hệ (Phần 1) — Thao tác cập nhật, Phép tập hợp, Chọn σ, Chiếu π, Đổi tên ρ",
    duration: "12 phút đọc chậm",
    tags: ["Chương 3.2", "Nền tảng Tự luận ĐSQH"],
    html: `
      <div class="lesson-section">
        <h3>1. Đại số quan hệ là gì?</h3>
        <div class="callout callout-analogy">
          <div class="callout-title">💡 Cô Yến giải thích siêu dễ</div>
          <p>Hồi cấp 1 em học số học: đầu vào là các con số, toán tử là <code class="inline-code">+ − × ÷</code>, đầu ra lại là một con số.<br/>
          Trong CSDL, <strong>Đại số quan hệ</strong> y hệt như vậy: <strong>đầu vào là các bảng (quan hệ)</strong>, toán tử là <code class="inline-code">σ, π, ∪, ∩, −, ×, ⋈, ÷</code>, và <strong>đầu ra lại là một cái bảng mới</strong>! Nhờ đầu ra là bảng nên ta lồng phép toán này vào trong phép toán kia được.</p>
        </div>
      </div>

      <div class="lesson-section">
        <h3>2. Hai phép "Cắt ngang — Cắt dọc" quan trọng nhất</h3>
        <ul>
          <li><strong>Phép Chọn σ (Selection) — CẮT NGANG (lọc dòng):</strong><br/>
            Ký hiệu: <code class="inline-code">σ<sub>điều_kiện</sub>(R)</code>. Giữ nguyên tất cả các cột, chỉ giữ lại những <strong>dòng</strong> thỏa điều kiện.<br/>
            Ví dụ: Lấy nhân viên phòng 4 lương trên 2.5tr:<br/>
            <div class="ra-box">σ<sub>(PHG=4 ∧ LUONG&gt;2500000)</sub>(NHANVIEN)</div>
            <em>Mẹo nhớ:</em> Chữ <strong>σ</strong> (sigma) nghe giống chữ <strong>S</strong>elect rows (chọn dòng). Có tính giao hoán: <code class="inline-code">σ<sub>p1</sub>(σ<sub>p2</sub>(R)) = σ<sub>p2</sub>(σ<sub>p1</sub>(R)) = σ<sub>p1 ∧ p2</sub>(R)</code>.
          </li>
          <li style="margin-top:0.75rem;"><strong>Phép Chiếu π (Projection) — CẮT DỌC (chọn cột):</strong><br/>
            Ký hiệu: <code class="inline-code">π<sub>cột1, cột2</sub>(R)</code>. Chỉ lấy những <strong>cột</strong> liệt kê, và <strong>TỰ ĐỘNG LOẠI BỎ CÁC DÒNG TRÙNG LẶP</strong>!<br/>
            Ví dụ: Lấy họ tên nhân viên phòng 4:<br/>
            <div class="ra-box">π<sub>HONV, TENNV</sub>(σ<sub>PHG=4</sub>(NHANVIEN))</div>
            <em>Mẹo nhớ:</em> Chữ <strong>π</strong> (pi) giống 2 cái cột đứng song song → nhớ ngay đến <strong>cắt cột</strong>!
          </li>
          <li style="margin-top:0.75rem;"><strong>Phép Đổi tên ρ (Rho) &amp; Phép gán ←:</strong><br/>
            Khi làm bài tự luận dài, cô khuyên các em <strong>hãy tách từng bước B1, B2, B3 bằng mũi tên gán ←</strong> thay vì viết lồng 6 dấu ngoặc dễ sai sót!<br/>
            <div class="ra-box">NV_P4 ← σ<sub>PHG=4</sub>(NHANVIEN)<br/>KQ ← ρ<sub>(HO, TEN)</sub>(π<sub>HONV, TENNV</sub>(NV_P4))</div>
          </li>
        </ul>
      </div>

      <div class="lesson-section">
        <h3>3. Ba phép Tập hợp (∪ Hợp, ∩ Giao, − Trừ) &amp; Điều kiện "Khả hợp"</h3>
        <p>Muốn gộp (<strong>∪</strong>), lấy chung (<strong>∩</strong>), hay lấy cái có ở R mà không có ở S (<strong>−</strong>), hai bảng R và S <strong>bắt buộc phải Khả hợp (Union Compatible)</strong>:</p>
        <ol>
          <li>Có <strong>cùng bậc</strong> (cùng số lượng cột).</li>
          <li>Từng cặp cột tương ứng có <strong>cùng miền giá trị</strong> (<code class="inline-code">Dom(A<sub>i</sub>) = Dom(B<sub>i</sub>)</code>). Tên cột không bắt buộc giống nhau — kết quả sẽ lấy tên cột của bảng đầu tiên (R).</li>
        </ol>

        <div class="callout callout-tip">
          <div class="callout-title">🎯 Mẫu bài thi tự luận ăn điểm tuyệt đối với Phép Trừ (−) và Giao (∩)</div>
          <p><strong>1) Gặp từ "KHÔNG tham gia / CHƯA có / KHÔNG nợ":</strong> Luôn nghĩ ngay đến <strong>Lấy TẤT CẢ trừ đi nhóm CÓ</strong>!</p>
          <p><em>Ví dụ (Slide 38):</em> Mã SV <strong>không nợ môn nào</strong> (mọi môn đều ≥ 5):<br/>
          Đừng viết <code class="inline-code">π<sub>Masv</sub>(σ<sub>Diem≥5</sub>(BANGDIEM))</code> nhé — SAI ĐẤY! Vì nếu An có 1 môn 8 điểm và 1 môn 3 điểm thì An vẫn lọt vào dòng 8 điểm!<br/>
          Cách đúng: Lấy tất cả SV <strong>trừ đi</strong> những SV có ít nhất 1 môn &lt; 5:</p>
          <div class="ra-box">π<sub>Masv</sub>(BANGDIEM) − π<sub>Masv</sub>(σ<sub>Diem&lt;5</sub>(BANGDIEM))</div>
          <p><strong>2) Gặp từ "CẢ HAI ... VÀ ..." trên CÙNG một cột:</strong> Dùng <strong>Giao (∩)</strong>!</p>
          <p><em>Ví dụ:</em> Mã NV có <strong>cả thân nhân nam và thân nhân nữ</strong> (đừng viết <code class="inline-code">Gt='Nam' ∧ Gt='Nu'</code> vì 1 dòng không thể vừa Nam vừa Nữ!):</p>
          <div class="ra-box">π<sub>Manv</sub>(σ<sub>Gt='Nam'</sub>(THANNHAN)) ∩ π<sub>Manv</sub>(σ<sub>Gt='Nu'</sub>(THANNHAN))</div>
        </div>
      </div>

      <div class="lesson-section">
        <h3>4. 3 Thao tác cập nhật, Tính chất đại số &amp; Tập đầy đủ (Hay ra Trắc nghiệm!)</h3>
        <ul>
          <li><strong><code class="inline-code">INSERT(R; t)</code>:</strong> Có thể vi phạm <strong>cả 4 ràng buộc</strong> (Miền, Khóa, Toàn vẹn thực thể, Tham chiếu) → xử lý: <strong>Loại bỏ</strong>.</li>
          <li><strong><code class="inline-code">DELETE(R; f)</code>:</strong> <strong>Chỉ có thể vi phạm Ràng buộc tham chiếu</strong> (khi xóa bộ đang bị bảng con trỏ tới) → 3 cách xử lý: (1) Loại bỏ phép xóa, (2) Xóa lan truyền (<code class="inline-code">CASCADE</code>), (3) Đặt FK về <code class="inline-code">NULL</code>.</li>
          <li><strong><code class="inline-code">MODIFY(R; f; &lt;a<sub>i</sub>=v<sub>i</sub>&gt;)</code>:</strong> Sửa cột thường → vi phạm Miền; sửa <strong>Khóa chính</strong> (= <code class="inline-code">{xóa, chèn}</code>) → Miền, Khóa, Thực thể, Tham chiếu; sửa <strong>FK</strong> → Tham chiếu.</li>
          <li><strong>Tính chất cần thuộc (Slide 26, 31, 36, 42):</strong>
            <code class="inline-code">∪, ∩</code> có tính giao hoán &amp; kết hợp; <code class="inline-code">−</code> <strong>không</strong> giao hoán ·
            <code class="inline-code">π<sub>X</sub>(π<sub>Y</sub>(R)) = π<sub>X</sub>(R)</code> khi <code class="inline-code">X ⊆ Y</code> (phép chiếu <strong>không</strong> giao hoán!) ·
            Đổi tên có 3 dạng: <code class="inline-code">ρ<sub>S</sub>(R)</code> (đổi bảng), <code class="inline-code">ρ<sub>(X,C,D)</sub>(R)</code> (đổi cột), <code class="inline-code">ρ<sub>S(X,C,D)</sub>(R)</code> (đổi cả hai).
          </li>
          <li><strong>Tập đầy đủ các phép toán ĐSQH (Slide 68):</strong> <code class="inline-code">{σ, π, ×, −, ∪}</code> (ví dụ <code class="inline-code">R ∩ S = R ∪ S − ((R − S) ∪ (S − R))</code> và <code class="inline-code">R ⋈<sub>c</sub> S = σ<sub>c</sub>(R × S)</code>).</li>
        </ul>
      </div>
    `,
    minichecks: [
      {
        unit: "Mục 1 & 2 · Phép Chọn σ và Phép Chiếu π",
        question: "So sánh Phép Chọn (σ) và Phép Chiếu (π) trong Đại số quan hệ, nhận định nào sau đây ĐÚNG?",
        options: [
          "Phép chọn σ cắt dọc (chọn cột), còn phép chiếu π cắt ngang (lọc dòng)",
          "Phép chọn σ có tính giao hoán: σ_p1(σ_p2(R)) = σ_p2(σ_p1(R)); còn phép chiếu π tự động loại dòng trùng và KHÔNG có tính giao hoán (π_X(π_Y(R)) = π_X(R) khi X ⊆ Y)",
          "Phép chiếu π giữ nguyên các dòng trùng lặp giống hệt SELECT trong SQL",
          "Cả σ và π đều luôn làm tăng số lượng cột của bảng kết quả"
        ],
        answer: 1,
        explain: "Chắc kiến thức lắm em! Nhớ: σ = cắt ngang (lọc dòng, giao hoán được); π = cắt dọc (chọn cột, tự loại trùng, không giao hoán — chỉ chiếu chồng được khi tập cột ngoài là tập con của tập cột trong)."
      },
      {
        unit: "Mục 2 · Phép Đổi tên ρ và Phép gán ←",
        question: "Để đổi tên đồng thời bảng kết quả thành DS_NV và đổi tên 2 cột thành (HO, TEN) từ biểu thức π_(HONV, TENNV)(NHANVIEN), ký hiệu nào đúng chuẩn slide UET?",
        options: [
          "ρ_DS_NV(HO, TEN)(π_(HONV, TENNV)(NHANVIEN))",
          "σ_DS_NV(HO, TEN)(π_(HONV, TENNV)(NHANVIEN))",
          "π_DS_NV(HO, TEN)(NHANVIEN)",
          "Chỉ được đổi tên bảng hoặc đổi tên cột, không đổi cùng lúc được"
        ],
        answer: 0,
        explain: "Đúng rồi! Phép đổi tên ρ có đủ 3 dạng: ρ_S(R) (đổi tên bảng), ρ_(A1,A2)(R) (đổi tên cột), và ρ_S(A1,A2)(R) (đổi cả hai cùng lúc)."
      },
      {
        unit: "Mục 3 · Điều kiện Khả hợp của ∪, ∩, −",
        question: "Hai quan hệ R(A, B) và S(X, Y) muốn thực hiện được phép hợp R ∪ S hoặc phép trừ R − S thì cần điều kiện gì?",
        options: [
          "Tên cột phải giống hệt nhau (A = X và B = Y)",
          "Chỉ cần có cùng số lượng dòng",
          "Có cùng bậc (số cột) và từng cặp cột tương ứng có cùng miền giá trị (Dom(A)=Dom(X), Dom(B)=Dom(Y)); tên cột kết quả lấy theo bảng R",
          "Không cần điều kiện gì, bảng nào cũng hợp/trừ nhau được"
        ],
        answer: 2,
        explain: "Chuẩn xác! Tên cột không bắt buộc trùng, chỉ cần cùng bậc và cùng miền giá trị từng cột tương ứng; kết quả mặc định lấy tên cột của bảng đứng trước (R)."
      },
      {
        unit: "Mục 3 · Ứng dụng Phép Trừ (−) & Phép Giao (∩)",
        question: "Để tìm mã sinh viên KHÔNG nợ môn nào (không có môn nào điểm < 5) từ bảng BANGDIEM(Masv, Mamon, Diem), biểu thức nào đúng?",
        options: [
          "π_Masv(σ_(Diem >= 5)(BANGDIEM))",
          "π_Masv(BANGDIEM) − π_Masv(σ_(Diem < 5)(BANGDIEM))",
          "π_Masv(σ_(Diem >= 5 ∧ Diem < 5)(BANGDIEM))",
          "π_Masv(BANGDIEM) ∩ π_Masv(σ_(Diem >= 5)(BANGDIEM))"
        ],
        answer: 1,
        explain: "Tuyệt vời! Đây là bẫy rất nhiều sinh viên UET bị dính. Phải lấy toàn bộ sinh viên trừ đi những bạn có ít nhất 1 môn < 5 thì mới chắc chắn không còn môn nào bị nợ."
      },
      {
        unit: "Mục 4 · 3 Thao tác cập nhật (INSERT / DELETE / MODIFY)",
        question: "Trong 3 thao tác cập nhật của mô hình quan hệ, thao tác DELETE(R; f) có đặc điểm nào sau đây?",
        options: [
          "Có thể vi phạm cả 4 loại ràng buộc giống INSERT",
          "CHỈ có thể vi phạm ràng buộc toàn vẹn tham chiếu (khi xóa dòng đang được bảng con trỏ tới), với 3 cách xử lý: Loại bỏ, Xóa lan truyền (CASCADE), hoặc Đặt FK thành NULL",
          "Chỉ có thể vi phạm ràng buộc miền giá trị",
          "Không bao giờ vi phạm bất kỳ ràng buộc nào"
        ],
        answer: 1,
        explain: "Rất chắc tay! INSERT và MODIFY trên khóa chính có thể đụng cả 4 ràng buộc; còn DELETE chỉ có thể vi phạm duy nhất Ràng buộc toàn vẹn tham chiếu."
      },
      {
        unit: "Mục 4 · Tập đầy đủ các phép toán ĐSQH",
        question: "Tập đầy đủ cơ bản các phép toán Đại số quan hệ (Slide 68 Chương 3.2 — mọi phép khác như ∩, ⋈, ÷ đều biểu diễn được qua tập này) là tập nào?",
        options: [
          "{ σ, π, ⋈, ÷ }",
          "{ σ, π, ×, −, ∪ }",
          "{ σ, π, ∩, ∪ }",
          "{ π, ⋈, ℱ, ⟕ }"
        ],
        answer: 1,
        explain: "Đúng chuẩn Slide 68! Chỉ cần 5 phép {σ, π, ×, −, ∪} là biểu diễn được mọi phép còn lại: R ∩ S = R ∪ S − ((R − S) ∪ (S − R)), R ⋈_c S = σ_c(R × S), và phép chia ÷ cũng quy về {π, ×, −}."
      }
    ]
  },

  {
    id: "c3-b4",
    chapter: "Chương 3: Mô hình quan hệ & ĐSQH",
    shortTitle: "Bài 4: Tích Đề-các ×, Phép Nối ⋈ & Phép Chia ÷",
    title: "Bài 4: Đại số quan hệ (Phần 2) — Tích Đề-các ×, Phép Nối ⋈ và Phép Chia ÷",
    duration: "14 phút đọc chậm",
    tags: ["Chương 3.2", "Trọng tâm thi Tự luận"],
    html: `
      <div class="lesson-section">
        <h3>1. Tích Đề-các (×) và Phép Nối (⋈) khác nhau thế nào?</h3>
        <div class="callout callout-analogy">
          <div class="callout-title">💡 Hình dung như ghép cặp khiêu vũ</div>
          <ul>
            <li><strong>Tích Đề-các <code class="inline-code">R × S</code>:</strong> Ghép BỪA tất cả mọi dòng của R với mọi dòng của S. Nếu R có 3 dòng, S có 2 dòng → ra <code class="inline-code">3 × 2 = 6</code> dòng.</li>
            <li><strong>Phép Nối Theta <code class="inline-code">R ⋈<sub>f</sub> S</code>:</strong> Chính là <strong>Tích Đề-các + Phép Chọn</strong> (<code class="inline-code">σ<sub>f</sub>(R × S)</code>)! Chỉ ghép những cặp dòng thỏa điều kiện nối <code class="inline-code">f</code>. Các dòng có thuộc tính nối là <code class="inline-code">NULL</code> sẽ <strong>không xuất hiện</strong>.</li>
            <li><strong>Nối bằng (Equi-join):</strong> Là nối Theta mà điều kiện chỉ dùng dấu <code class="inline-code">=</code>. Kết quả vẫn giữ CẢ 2 cột nối (ví dụ cả <code class="inline-code">SINHVIEN.Masv</code> và <code class="inline-code">SV_DIEM.Masv</code>).</li>
            <li><strong>Nối tự nhiên (Natural join — ký hiệu <code class="inline-code">R * S</code> hoặc <code class="inline-code">R ⋈ S</code>):</strong> Là nối bằng trên các cột <strong>cùng tên</strong>, sau đó <strong>gạch bỏ bớt 1 cột trùng lặp</strong> cho gọn!</li>
          </ul>
        </div>
        <div class="callout callout-trap">
          <div class="callout-title">⚠️ Cẩn thận khi dùng Nối tự nhiên (*)</div>
          <p style="margin:0;">Nếu 2 bảng có cột khóa ngoại <strong>khác tên</strong> (ví dụ <code class="inline-code">NHANVIEN.PHG</code> và <code class="inline-code">PHONGBAN.MAPHG</code>) thì KHÔNG được viết <code class="inline-code">NHANVIEN * PHONGBAN</code> luôn! Em phải dùng nối có điều kiện <code class="inline-code">NHANVIEN ⋈<sub>PHG=MAPHG</sub> PHONGBAN</code> hoặc đổi tên <code class="inline-code">PHG</code> thành <code class="inline-code">MAPHG</code> trước rồi mới <code class="inline-code">*</code>.</p>
        </div>
      </div>

      <div class="lesson-section">
        <h3>2. Phép Chia (÷) — "Sát thủ" ăn điểm câu khó nhất bài tự luận!</h3>
        <p>Nghe tên "phép chia" sinh viên hay sợ, nhưng thực ra nó chỉ dùng cho đúng <strong>MỘT loại câu hỏi duy nhất</strong>: hễ đề bài có chữ <strong>"TẤT CẢ" / "MỌI"</strong> (ví dụ: tìm nhân viên tham gia <em>tất cả</em> các đề án của phòng 4; tìm sinh viên học <em>tất cả</em> các lớp của thầy Hòa)!</p>

        <div class="callout callout-def">
          <div class="callout-title">📐 Công thức 3 bước đóng khung — Cứ gặp "TẤT CẢ" là lắp vào y chang!</div>
          <p>Bài toán: Tìm <strong>A</strong> (ví dụ <code class="inline-code">Manv</code>) liên quan đến <strong>TẤT CẢ các B</strong> (ví dụ <code class="inline-code">MaDa</code> của phòng 4).</p>
          <div class="step-box">
            <span class="step-num">B1</span> <strong>Tạo tập SỐ CHIA S(B):</strong> Lấy danh sách tất cả các <strong>B</strong> cần thỏa mãn (CHỈ GIỮ ĐÚNG 1 CỘT B!).<br/>
            <code class="inline-code">P4_DA ← π<sub>MaDa</sub>(σ<sub>Phong=4</sub>(DEAN))</code>
          </div>
          <div class="step-box">
            <span class="step-num">B2</span> <strong>Tạo tập SỐ BỊ CHIA R(A, B):</strong> Chiếu bảng quan hệ chứa cặp <code class="inline-code">(A, B)</code> — <strong>NHỚ BỎ CÁC CỘT THỪA</strong> như <code class="inline-code">Sogio, Diem</code>!<br/>
            <code class="inline-code">NV_DA ← π<sub>Manv, MaDa</sub>(NV_DEAN)</code>
          </div>
          <div class="step-box">
            <span class="step-num">B3</span> <strong>Thực hiện phép chia:</strong> Lấy <code class="inline-code">R(A, B) ÷ S(B)</code> → Cột B bị triệt tiêu, còn lại đúng cột <strong>A</strong>!<br/>
            <code class="inline-code">MA_NV ← NV_DA ÷ P4_DA</code><br/>
            (Nếu đề đòi thêm <em>Họ tên</em> thì thêm B4: nối kết quả với bảng <code class="inline-code">NHANVIEN</code> rồi chiếu <code class="inline-code">Ho, Ten</code>!)
          </div>
        </div>

        <div class="callout callout-trap">
          <div class="callout-title">⚠️ Lỗi 90% sinh viên mất điểm khi viết Phép chia</div>
          <p><strong>Quên bỏ cột thừa ở Bước 2!</strong> Nếu em để nguyên <code class="inline-code">NV_DEAN(Manv, MaDa, Sogio) ÷ P4_DA(MaDa)</code>, kết quả sẽ giữ lại cặp <code class="inline-code">(Manv, Sogio)</code> — nghĩa là nhân viên đó phải làm <strong>cùng một số giờ</strong> cho mọi đề án thì mới được chọn (SAI HOÀN TOÀN!). Luôn phải chiếu xuống chỉ còn đúng <code class="inline-code">(Manv, MaDa)</code> trước khi chia!</p>
        </div>

        <p><strong>Biểu diễn Phép chia bằng 4 phép cơ bản (câu hay hỏi Trắc nghiệm, Slide 73):</strong></p>
        <div class="ra-box">Với R(Z) ÷ S(X), đặt Y = Z − X:<br/>
        T1 = π<sub>Y</sub>(R) &nbsp; (Tất cả ứng viên)<br/>
        T2 = π<sub>Y</sub>((S × T1) − R) &nbsp; (Những ứng viên bị THIẾU ít nhất 1 phần tử của S)<br/>
        T = T1 − T2 &nbsp; (Lấy tất cả trừ đi những người bị thiếu!)</div>
      </div>
    `,
    minichecks: [
      {
        unit: "Mục 1 · Tích Đề-các × và Phép Nối Theta ⋈",
        question: "Cho bảng R có 4 dòng, 3 cột và bảng S có 5 dòng, 2 cột. Kết quả của tích Đề-các R × S có bao nhiêu dòng và bao nhiêu cột?",
        options: [
          "9 dòng, 5 cột",
          "20 dòng, 6 cột",
          "20 dòng, 5 cột",
          "9 dòng, 6 cột"
        ],
        answer: 2,
        explain: "Chuẩn luôn! Số dòng của R × S là TÍCH (4 × 5 = 20 dòng), còn số cột (bậc) là TỔNG (3 + 2 = 5 cột)! Và nhớ thêm: trong nối thường R ⋈_f S, những dòng có thuộc tính nối bằng NULL sẽ bị loại."
      },
      {
        unit: "Mục 1 · Nối bằng vs Nối tự nhiên (*)",
        question: "Muốn nối bảng NHANVIEN(MANV, TENNV, PHG) với PHONGBAN(MAPHG, TENPHG) theo mã phòng, cách viết nào ĐÚNG?",
        options: [
          "NHANVIEN * PHONGBAN (vì 2 bảng tự hiểu PHG ghép với MAPHG)",
          "NHANVIEN ⋈_(PHG = MAPHG) PHONGBAN (hoặc đổi tên PHG thành MAPHG trước rồi mới dùng nối tự nhiên *)",
          "NHANVIEN ∪ PHONGBAN",
          "NHANVIEN ÷ PHONGBAN"
        ],
        answer: 1,
        explain: "Cảnh giác rất tốt! Nối tự nhiên (*) CHỈ ghép trên các cột CÙNG TÊN; vì PHG và MAPHG khác tên nên nếu viết thẳng NHANVIEN * PHONGBAN nó sẽ biến thành tích Đề-các (ghép bừa mọi cặp)!"
      },
      {
        unit: "Mục 2 · Phép chia ÷ — Bẫy bỏ cột thừa",
        question: "Cho SV_DIEM(Masv, Mamon, Diem) và MONHOC(Mamon, Tenmon, Sotinchi). Để tìm Masv có điểm TẤT CẢ các môn, tại sao ta phải viết π_(Masv,Mamon)(SV_DIEM) ÷ π_Mamon(MONHOC) chứ không viết SV_DIEM ÷ π_Mamon(MONHOC)?",
        options: [
          "Vì phép chia không chạy được trên bảng 3 cột",
          "Vì nếu giữ cột Diem, phép chia sẽ đòi hỏi sinh viên phải đạt CÙNG MỘT ĐIỂM SỐ ở tất cả các môn",
          "Vì bảng MONHOC không có cột Diem nên lỗi cú pháp",
          "Hai cách viết cho kết quả y hệt nhau"
        ],
        answer: 1,
        explain: "Chính xác 100%! Khi để cột Diem, Y = {Masv, Diem}, nghĩa là 1 bộ <Masv, Diem> chỉ qua được phép chia nếu sinh viên đó đạt ĐÚNG mức điểm đó ở TẤT CẢ mọi môn."
      },
      {
        unit: "Mục 2 · Thực hành tính tay Phép chia ÷",
        question: "Cho bảng R(A, B) gồm 5 bộ: {(a1,b1), (a1,b2), (a2,b1), (a3,b1), (a3,b2)} và S(B) = {(b1), (b2)}. Kết quả của R ÷ S là gì?",
        options: [
          "{ (a1), (a2), (a3) }",
          "{ (a1), (a3) }",
          "{ (a2) }",
          "Tập rỗng ∅"
        ],
        answer: 1,
        explain: "Tuyệt đỉnh! a1 đi với đủ cả {b1, b2} ✓; a2 chỉ đi với {b1} (thiếu b2) ✗; a3 đi với đủ cả {b1, b2} ✓ ⇒ R ÷ S = {(a1), (a3)}!"
      },
      {
        unit: "Mục 2 · Biểu diễn Phép chia ÷ bằng {π, ×, −}",
        question: "Với R(Z) và S(X) thỏa X ⊂ Z, đặt Y = Z − X. Công thức biểu diễn phép chia R ÷ S chỉ dùng các phép cơ bản {π, ×, −} (Slide 73) là:",
        options: [
          "π_Y(R) − π_Y((S × π_Y(R)) − R)",
          "π_Y(R) ∪ π_Y((S × π_Y(R)) − R)",
          "(S × π_Y(R)) − R",
          "π_Y(R) − S"
        ],
        answer: 0,
        explain: "Nhớ ý nghĩa trực quan để không bao giờ học vẹt: T1 = π_Y(R) là tất cả ứng viên; (S × T1) − R là các cặp bị THIẾU; lấy π_Y(...) ra những ứng viên bị thiếu ít nhất 1 món; lấy T1 − (người bị thiếu) là ra người có ĐỦ TẤT CẢ!"
      }
    ]
  },

  {
    id: "c3-b5",
    chapter: "Chương 3: Mô hình quan hệ & ĐSQH",
    shortTitle: "Bài 5: Gom nhóm ℱ & Phép Nối ngoài ⟕ ⟖ ⟗",
    title: "Bài 5: Đại số quan hệ mở rộng — Hàm kết hợp, Phép gom nhóm ℱ và Phép nối ngoài",
    duration: "10 phút đọc chậm",
    tags: ["Chương 3.2", "Hay kết hợp tìm MAX/AVG"],
    html: `
      <div class="lesson-section">
        <h3>1. Phép gom nhóm ℱ (Grouping &amp; Aggregation)</h3>
        <p>5 hàm kết hợp trả về <strong>một giá trị đơn</strong>: <code class="inline-code">AVG</code> (trung bình), <code class="inline-code">MIN</code> (nhỏ nhất), <code class="inline-code">MAX</code> (lớn nhất), <code class="inline-code">SUM</code> (tổng), <code class="inline-code">COUNT</code> (đếm).</p>
        <div class="ra-box">Cú pháp trong slide UET: &nbsp; <sub>G1, G2, ..., Gk</sub> ℱ <sub>F1(A1), F2(A2), ...</sub> (R)</div>
        <ul>
          <li><strong>Bên trái chữ ℱ (G1, G2...):</strong> Cột dùng để chia nhóm (tương ứng <code class="inline-code">GROUP BY</code> trong SQL). Nếu <strong>bỏ trống bên trái</strong> → tính chung cho cả bảng!</li>
          <li><strong>Bên phải chữ ℱ:</strong> Các hàm thống kê cần tính (nhớ dùng <code class="inline-code">ρ</code> đặt tên cho cột kết quả để bước sau còn so sánh được!).</li>
        </ul>
        <div class="step-box">
          <strong>Ví dụ kinh điển (Slide 90 — rất hay thi):</strong> Đưa ra tên các phòng ban có <strong>lương trung bình cao hơn lương trung bình toàn công ty</strong>.<br/>
          <span class="step-num">B1</span> Lương TB toàn công ty (bên trái ℱ để trống):<br/>
          <code class="inline-code">TB_CTY(L_CTY) ← ℱ<sub>AVG(LUONG)</sub>(NHANVIEN)</code><br/>
          <span class="step-num">B2</span> Lương TB từng phòng (bên trái ℱ ghi <code class="inline-code">MAPHG</code>):<br/>
          <code class="inline-code">TB_PHG(MAPHG, L_PHG) ← <sub>MAPHG</sub>ℱ<sub>AVG(LUONG)</sub>(NHANVIEN)</code><br/>
          <span class="step-num">B3</span> Nối Theta so sánh <code class="inline-code">L_PHG &gt; L_CTY</code> rồi nối với <code class="inline-code">PHONGBAN</code> lấy tên phòng:<br/>
          <code class="inline-code">KQ ← π<sub>TENPHG</sub>((TB_PHG ⋈<sub>L_PHG &gt; L_CTY</sub> TB_CTY) * PHONGBAN)</code>
        </div>
      </div>

      <div class="lesson-section">
        <h3>2. Phép nối ngoài (Outer Join) — Để không bị mất người "lẻ bóng"!</h3>
        <div class="callout callout-analogy">
          <div class="callout-title">💡 Khi nào phải dùng Nối ngoài?</div>
          <p>Phép nối thường (<code class="inline-code">⋈</code>) rất "phũ": hễ nhân viên nào không làm trưởng phòng thì bị <strong>vứt thẳng ra ngoài</strong>.<br/>
          Nhưng nếu đề yêu cầu: <em>"Cho biết họ tên TẤT CẢ nhân viên và tên phòng ban mà họ phụ trách <strong>nếu có</strong>"</em> (Slide 96) → Em phải dùng <strong>Nối ngoài trái (⟕)</strong> để giữ lại cả những nhân viên không phụ trách phòng nào (cột <code class="inline-code">TENPHG</code> của họ sẽ điền là <code class="inline-code">null</code>).</p>
        </div>
        <ul>
          <li><strong>Nối ngoài trái (<code class="inline-code">R ⟕<sub>f</sub> S</code>):</strong> Giữ toàn bộ bảng trái R; dòng nào không khớp S thì cột của S điền <code class="inline-code">null</code>.</li>
          <li><strong>Nối ngoài phải (<code class="inline-code">R ⟖<sub>f</sub> S</code>):</strong> Giữ toàn bộ bảng phải S; dòng nào không khớp R thì cột của R điền <code class="inline-code">null</code>.</li>
          <li><strong>Nối ngoài đầy đủ (<code class="inline-code">R ⟗<sub>f</sub> S</code>):</strong> Giữ tất cả cả hai bên!</li>
        </ul>
      </div>
    `,
    minichecks: [
      {
        unit: "Mục 1 · Phép gom nhóm ℱ theo thuộc tính",
        question: "Để tính số lượng nhân viên và lương trung bình của TỪNG phòng ban từ NHANVIEN(MANV, TENNV, LUONG, MAPHG), viết thế nào cho đúng chuẩn slide UET?",
        options: [
          "ℱ_(MAPHG, COUNT(MANV), AVG(LUONG))(NHANVIEN)",
          "MAPHG ℱ_(COUNT(MANV), AVG(LUONG))(NHANVIEN)",
          "COUNT(MANV) ℱ_(MAPHG)(NHANVIEN)",
          "σ_(MAPHG)(ℱ_(AVG(LUONG))(NHANVIEN))"
        ],
        answer: 1,
        explain: "Đúng rồi! Thuộc tính gom nhóm (MAPHG) luôn viết ở CHỈ SỐ DƯỚI BÊN TRÁI của chữ ℱ, còn các hàm kết hợp viết ở chỉ số dưới bên phải."
      },
      {
        unit: "Mục 1 · Phép ℱ tính trên TOÀN BẢNG (không gom nhóm)",
        question: "Trong bài toán so sánh lương TB từng phòng với lương TB toàn công ty, bước tính lương trung bình TOÀN CÔNG TY bằng phép ℱ viết thế nào và trả về mấy dòng?",
        options: [
          "Để trống bên trái chữ ℱ: TB_CTY(L_CTY) ← ℱ_(AVG(LUONG))(NHANVIEN) — kết quả trả về đúng 1 dòng, 1 cột",
          "Ghi ALL bên trái chữ ℱ — kết quả trả về số dòng bằng số nhân viên",
          "Bắt buộc phải ghi MANV ở bên trái chữ ℱ",
          "Không thể tính trung bình toàn bảng bằng phép ℱ"
        ],
        answer: 0,
        explain: "Chuẩn không cần chỉnh! Khi bỏ trống bên trái chữ ℱ, toàn bộ bảng được xem là 1 nhóm duy nhất → trả về đúng 1 dòng chứa giá trị thống kê chung, sau đó nối Theta với bảng nhóm từng phòng để so sánh!"
      },
      {
        unit: "Mục 2 · Phép nối ngoài trái (⟕)",
        question: "Đề yêu cầu: 'Cho biết họ tên TẤT CẢ nhân viên và tên phòng ban mà họ làm trưởng phòng (nếu không làm trưởng phòng thì để NULL)'. Ta phải dùng biểu thức nào?",
        options: [
          "π_(TENNV, TENPHG)(NHANVIEN ⋈_(MANV = TRPHG) PHONGBAN)",
          "π_(TENNV, TENPHG)(NHANVIEN ⟕_(MANV = TRPHG) PHONGBAN)",
          "π_(TENNV, TENPHG)(NHANVIEN ⟖_(MANV = TRPHG) PHONGBAN)",
          "π_(TENNV, TENPHG)(NHANVIEN − PHONGBAN)"
        ],
        answer: 1,
        explain: "Chính xác! Vì cần giữ TOÀN BỘ bảng NHANVIEN (đặt bên trái), ta dùng nối ngoài trái ⟕. Nếu dùng nối thường ⋈ sẽ vứt mất hết nhân viên không phải trưởng phòng, còn dùng ⟖ lại giữ hết phòng ban thay vì nhân viên!"
      },
      {
        unit: "Mục 2 · Phân biệt ⟕, ⟖ và ⟗",
        question: "Giả sử bảng phải S có một dòng s0 không khớp với bất kỳ dòng nào ở bảng trái R. Dòng s0 này sẽ xuất hiện (với các cột của R điền NULL) trong kết quả của những phép nối nào?",
        options: [
          "Chỉ trong R ⟕ S",
          "Trong cả R ⟖ S (nối ngoài phải) và R ⟗ S (nối ngoài đầy đủ)",
          "Trong cả R ⋈ S và R ⟕ S",
          "Không xuất hiện trong bất kỳ phép nối ngoài nào"
        ],
        answer: 1,
        explain: "Rất dễ nhớ: hướng nào mở ngoặc (trái ⟕, phải ⟖, cả hai ⟗) thì giữ trọn bảng ở phía đó! Dòng lẻ của bảng phải S được giữ ở nối ngoài phải ⟖ và nối ngoài đầy đủ ⟗."
      }
    ]
  },

  {
    id: "c3-b5b",
    chapter: "Chương 3: Mô hình quan hệ & ĐSQH",
    shortTitle: "Bài 6: MySQL — Kiểu dữ liệu, DDL & Thêm/Sửa/Xóa",
    title: "Bài 6: Thực hành MySQL (Phần 1) — Kiểu dữ liệu, CREATE/ALTER/DROP & INSERT/UPDATE/DELETE",
    duration: "12 phút đọc chậm",
    tags: ["Thực hành 1 & 4", "Trắc nghiệm hay bẫy byte & cú pháp"],
    html: `
      <div class="lesson-section">
        <h3>1. Kiểu dữ liệu MySQL — Đừng để mất điểm oan ở mấy con số! (Thực hành 1)</h3>
        <div class="table-wrap">
          <table class="uet-table">
            <thead>
              <tr><th>Nhóm</th><th>Kiểu dữ liệu &amp; Kích thước</th><th>Điểm nhấn hay ra Trắc nghiệm</th></tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>Số nguyên chính xác</strong></td>
                <td><code class="inline-code">BOOL</code> (= <code class="inline-code">TINYINT(1)</code>, 1B), <code class="inline-code">TINYINT</code> (1B), <code class="inline-code">SMALLINT</code> (2B), <code class="inline-code">MEDIUMINT</code> (3B), <code class="inline-code">INT</code> (4B), <code class="inline-code">BIGINT</code> (8B).</td>
                <td>Trong <code class="inline-code">BOOL</code>: <strong>0 là false, mọi số khác 0 là true</strong>. Có phân biệt <code class="inline-code">SIGNED</code> và <code class="inline-code">UNSIGNED</code>.</td>
              </tr>
              <tr>
                <td><strong>Số thực / Tiền tệ</strong></td>
                <td><code class="inline-code">FLOAT</code> (4B, ~7 số), <code class="inline-code">DOUBLE</code> (8B, ~15 số), <code class="inline-code">DECIMAL(M, D)</code> (tối đa 65 chữ số, 30 sau dấu phẩy).</td>
                <td><code class="inline-code">FLOAT/DOUBLE</code> là số <strong>xấp xỉ</strong>; lưu <strong>tiền tệ/tài chính</strong> PHẢI dùng <code class="inline-code">DECIMAL</code> (chính xác tuyệt đối).</td>
              </tr>
              <tr>
                <td><strong>Chuỗi ký tự</strong></td>
                <td><code class="inline-code">CHAR(n)</code> (cố định, max 255) · <code class="inline-code">VARCHAR(n)</code> (biến đổi, max 65,535) · <code class="inline-code">TEXT</code> (65,535 ký tự) · <code class="inline-code">BLOB</code> (nhị phân/ảnh) · <code class="inline-code">ENUM</code> (chọn 1) · <code class="inline-code">SET</code> (chọn 0..nhiều, max 64).</td>
                <td><strong>Bẫy dung lượng (Slide 15 TH1):</strong> Lưu <code class="inline-code">'ab'</code> vào <code class="inline-code">CHAR(4)</code> tốn <strong>4 byte</strong> (luôn cố định); vào <code class="inline-code">VARCHAR(4)</code> tốn <strong>3 byte</strong> (2 + 1 byte độ dài); lưu chuỗi rỗng <code class="inline-code">''</code> vào <code class="inline-code">VARCHAR(4)</code> tốn <strong>1 byte</strong>!</td>
              </tr>
              <tr>
                <td><strong>Ngày giờ</strong></td>
                <td><code class="inline-code">DATE</code> (<code class="inline-code">YYYY-MM-DD</code>) · <code class="inline-code">TIMESTAMP(fsp)</code> (Unix UTC: <strong>1970..2038</strong>) · <code class="inline-code">DATETIME(fsp)</code> (1000..9999) · <code class="inline-code">TIME(fsp)</code> (<code class="inline-code">-838:59:59..838:59:59</code>) · <code class="inline-code">YEAR</code> (1901..2155 &amp; 0000).</td>
                <td><code class="inline-code">TIMESTAMP</code> bị giới hạn đến năm <strong>2038</strong> (dựa trên Unix timestamp); <code class="inline-code">DATETIME</code> rộng hơn. <code class="inline-code">fsp</code> (độ chính xác phần giây) từ 0 đến 6.</td>
              </tr>
            </tbody>
          </table>
        </div>
        <div class="callout callout-def">
          <div class="callout-title">📌 Cấu hình &amp; CLI MySQL (Slide 3–6 TH1)</div>
          <p style="margin:0;">File cấu hình: <code class="inline-code">my.ini</code> (Windows) / <code class="inline-code">my.cnf</code> (Linux, Mac) với các tùy chọn <code class="inline-code">port, basedir, datadir</code>. Kết nối dòng lệnh chú ý: <code class="inline-code">-p</code> (<strong>chữ thường</strong> = mật khẩu) khác <code class="inline-code">-P</code> (<strong>chữ HOA</strong> = cổng port)! Lệnh tạo/chọn/xóa DB: <code class="inline-code">CREATE DATABASE</code>, <code class="inline-code">SHOW DATABASES</code>, <code class="inline-code">USE db</code>, <code class="inline-code">DROP DATABASE</code>.</p>
        </div>
      </div>

      <div class="lesson-section">
        <h3>2. DDL (CREATE / ALTER / DROP) &amp; DML (INSERT / UPDATE / DELETE)</h3>
        <pre class="code-block">-- 1. Tạo bảng có PK phức hợp, DEFAULT và FK có ON DELETE CASCADE
CREATE TABLE orderdetails (
    orderNumber INT,
    productCode VARCHAR(15),
    quantityOrdered INT DEFAULT 1,
    PRIMARY KEY (orderNumber, productCode),  -- PK nhiều cột BẮT BUỘC ghi cuối bảng!
    CONSTRAINT fk_od_ord FOREIGN KEY (orderNumber)
        REFERENCES orders(orderNumber) ON DELETE CASCADE ON UPDATE CASCADE
);

-- 2. Sửa cấu trúc bảng (ALTER TABLE): phân biệt MODIFY và CHANGE!
ALTER TABLE student ADD email VARCHAR(100);                 -- Thêm cột
ALTER TABLE student MODIFY email VARCHAR(150);              -- Đổi kiểu (giữ tên)
ALTER TABLE student CHANGE ten ho_ten VARCHAR(50);          -- Đổi tên (PHẢI ghi lại kiểu!)
ALTER TABLE student DROP COLUMN email;                      -- Xóa cột
ALTER TABLE orders DROP FOREIGN KEY fk_orders_customers;    -- Xóa FK theo tên ràng buộc

-- 3. Thêm / Sửa / Xóa dữ liệu (DML — Thực hành 4)
INSERT INTO temp_table SELECT * FROM offices WHERE country = 'USA'; -- Bảng đích phải tồn tại trước!
UPDATE employees SET email = 'new@mail.com' WHERE employeeNumber = 1002; -- Thiếu WHERE = sửa CẢ BẢNG!
DELETE FROM orders WHERE orderNumber = 10100;                            -- Thiếu WHERE = xóa MỌI DÒNG!</pre>
        <div class="callout callout-trap">
          <div class="callout-title">⚠️ 3 Bẫy thực hành cực hay gặp</div>
          <ol>
            <li><strong><code class="inline-code">DROP TABLE</code> vs <code class="inline-code">DELETE FROM</code>:</strong> <code class="inline-code">DELETE</code> chỉ xóa dữ liệu (giữ vỏ bảng); <code class="inline-code">DROP TABLE</code> xóa sạch cả cấu trúc lẫn dữ liệu (không hoàn tác) và bị chặn nếu bảng con còn khóa ngoại trỏ tới.</li>
            <li><strong>Lỗi <code class="inline-code">ERROR 1451</code>:</strong> Xóa dòng ở bảng cha đang bị bảng con tham chiếu mà FK để mặc định (không có <code class="inline-code">ON DELETE CASCADE</code> / <code class="inline-code">SET NULL</code>).</li>
            <li><strong><code class="inline-code">LAST_INSERT_ID()</code> (Slide 50 TH2):</strong> Khi 1 câu <code class="inline-code">INSERT</code> chèn <strong>nhiều dòng</strong> vào cột <code class="inline-code">AUTO_INCREMENT</code>, nó trả về ID của <strong>dòng ĐẦU TIÊN</strong> (không phải dòng cuối!).</li>
          </ol>
        </div>
      </div>
    `,
    minichecks: [
      {
        unit: "Mục 1 · Kiểu số, BOOL & Tiền tệ",
        question: "Nhận định nào ĐÚNG về kiểu dữ liệu số trong MySQL (Slide 11–13 Thực hành 1)?",
        options: [
          "FLOAT và DOUBLE chính xác tuyệt đối nên nên dùng để lưu tiền tệ",
          "DECIMAL(M, D) là số dấu phẩy tĩnh chính xác tuyệt đối nên chuyên dùng cho tiền tệ; còn trong kiểu BOOL (= TINYINT(1)), giá trị 0 là false và mọi số khác 0 là true",
          "INT chiếm 8 byte còn BIGINT chiếm 4 byte",
          "Trong kiểu BOOL chỉ được nhập duy nhất 0 hoặc 1, nhập số 5 sẽ báo lỗi"
        ],
        answer: 1,
        explain: "Chắc kiến thức rồi đấy em! Nhớ kích thước: TINYINT 1B, SMALLINT 2B, MEDIUMINT 3B, INT 4B, BIGINT 8B; FLOAT/DOUBLE xấp xỉ; DECIMAL chính xác tuyệt đối cho tiền tệ!"
      },
      {
        unit: "Mục 1 · Bẫy dung lượng CHAR vs VARCHAR",
        question: "Trong MySQL (bộ mã 1 byte/ký tự ở Slide 15 Thực hành 1), khi lưu chuỗi 'ab' vào CHAR(4), lưu 'ab' vào VARCHAR(4), và lưu chuỗi rỗng '' vào VARCHAR(4), số byte tiêu tốn lần lượt là:",
        options: [
          "2 byte, 2 byte, 0 byte",
          "4 byte, 3 byte, 1 byte",
          "4 byte, 2 byte, 0 byte",
          "5 byte, 3 byte, 1 byte"
        ],
        answer: 1,
        explain: "Ăn trọn câu bẫy kinh điển! CHAR(4) luôn cố định 4 byte; VARCHAR(4) tốn (độ dài thực + 1 byte lưu độ dài) nên 'ab' tốn 2 + 1 = 3 byte, còn '' tốn 0 + 1 = 1 byte!"
      },
      {
        unit: "Mục 1 · Kiểu ngày giờ (TIMESTAMP vs DATETIME) & ENUM/SET",
        question: "Khẳng định nào sau đây ĐÚNG về TIMESTAMP, DATETIME, ENUM và SET trong MySQL?",
        options: [
          "TIMESTAMP lưu được năm từ 1000 đến 9999, rộng hơn DATETIME",
          "TIMESTAMP bị giới hạn đến năm 2038 (1970..2038 theo Unix UTC), còn DATETIME lưu được 1000..9999; ENUM chỉ chọn 1 giá trị trong danh sách, còn SET chọn được 0 đến nhiều giá trị",
          "ENUM và SET hoàn toàn giống nhau",
          "Kiểu DATE lưu theo định dạng mặc định DD-MM-YYYY"
        ],
        answer: 1,
        explain: "Đúng từng chi tiết một! Nhớ thêm: DATE chuẩn MySQL là 'YYYY-MM-DD', và fsp (độ chính xác phần giây của TIME/DATETIME/TIMESTAMP) nằm từ 0 đến 6."
      },
      {
        unit: "Mục 1 · File cấu hình & Cờ CLI MySQL",
        question: "Khi kết nối MySQL bằng dòng lệnh: `mysql -u root -p -P 3307`, hai tham số `-p` (chữ thường) và `-P` (chữ HOA) lần lượt có ý nghĩa gì?",
        options: [
          "-p là cổng port, -P là mật khẩu",
          "-p là mật khẩu (password), -P là cổng kết nối (port = 3307)",
          "Cả hai đều dùng để nhập mật khẩu",
          "-p là tên cơ sở dữ liệu, -P là đường dẫn file my.ini"
        ],
        answer: 1,
        explain: "Chú ý viết hoa/thường trong CLI MySQL nhé (Slide 6 Thực hành 1): `-p` thường là password, `-P` HOA là port! Và file cấu hình trên Windows là `my.ini`, trên Linux/Mac là `my.cnf`."
      },
      {
        unit: "Mục 2 · DDL — ALTER TABLE MODIFY vs CHANGE",
        question: "Trong MySQL, sự khác nhau giữa ALTER TABLE t MODIFY và ALTER TABLE t CHANGE là gì?",
        options: [
          "MODIFY dùng để đổi tên bảng, CHANGE dùng để đổi tên cột",
          "MODIFY chỉ đổi kiểu dữ liệu/ràng buộc của cột; CHANGE dùng để đổi TÊN cột và BẮT BUỘC khai báo lại kiểu dữ liệu",
          "Hai câu lệnh hoàn toàn giống hệt nhau, chỉ khác tên",
          "CHANGE chỉ dùng được để xóa khóa ngoại"
        ],
        answer: 1,
        explain: "Chuẩn luôn em! Ghi nhớ: CHANGE old_name new_name data_type — rất nhiều bạn quên khai báo lại data_type sau new_name nên bị lỗi cú pháp (Slide 3 Thực hành 2)."
      },
      {
        unit: "Mục 2 · DML & 3 Bẫy thực hành (DROP vs DELETE, 1451, LAST_INSERT_ID)",
        question: "Nhận định nào sau đây ĐÚNG về DELETE, DROP TABLE, mã lỗi 1451 và LAST_INSERT_ID() trong MySQL?",
        options: [
          "DELETE FROM t xóa luôn cả cấu trúc bảng giống hệt DROP TABLE t",
          "Khi 1 lệnh INSERT chèn đồng thời 3 dòng mới vào cột AUTO_INCREMENT (nhận ID 11, 12, 13), LAST_INSERT_ID() trả về 13",
          "Lỗi ERROR 1451 xảy ra khi xóa dòng ở bảng cha đang bị khóa ngoại bảng con tham chiếu (mặc định không có ON DELETE CASCADE), còn LAST_INSERT_ID() khi chèn nhiều dòng trả về ID của dòng ĐẦU TIÊN (11)",
          "UPDATE hoặc DELETE quên mệnh đề WHERE sẽ luôn bị MySQL báo lỗi cú pháp"
        ],
        answer: 2,
        explain: "Xuất sắc! Nhớ đủ bộ 3 bẫy này: (1) DELETE xóa dữ liệu, DROP xóa cả bảng; (2) ERROR 1451 = vướng FK khi xóa/sửa bảng cha; (3) LAST_INSERT_ID() trả về ID dòng ĐẦU TIÊN của câu INSERT nhiều dòng!"
      }
    ]
  },

  {
    id: "c3-b6",
    chapter: "Chương 3: Mô hình quan hệ & ĐSQH",
    shortTitle: "Bài 7: Truy vấn SQL (SELECT, JOIN, GROUP BY, Subquery)",
    title: "Bài 7: Thực hành MySQL (Phần 2) — SELECT, JOIN, GROUP BY, HAVING & Subquery",
    duration: "15 phút đọc chậm",
    tags: ["Thực hành 1–4", "50% điểm Tự luận là SQL!"],
    html: `
      <div class="lesson-section">
        <h3>1. Thứ tự VIẾT khác thứ tự CHẠY — Hiểu đúng 1 dòng này, hết sai SQL mãi mãi!</h3>
        <div class="callout callout-def">
          <div class="callout-title">🔥 Slide vàng của Thực hành 2 &amp; 3 (Hỏi đi hỏi lại trong đề thi!)</div>
          <p><strong>Thứ tự em GÕ câu lệnh:</strong><br/>
          <code class="inline-code">SELECT → FROM / JOIN → WHERE → GROUP BY → HAVING → ORDER BY → LIMIT</code></p>
          <p><strong>Thứ tự MySQL THỰC SỰ CHẠY bên trong:</strong><br/>
          <code class="inline-code">1. FROM/JOIN</code> → <code class="inline-code">2. WHERE</code> → <code class="inline-code">3. GROUP BY</code> → <code class="inline-code">4. HAVING</code> → <code class="inline-code">5. SELECT (đặt bí danh AS)</code> → <code class="inline-code">6. ORDER BY</code> → <code class="inline-code">7. LIMIT</code></p>
        </div>
        <p>Chỉ cần nhớ thứ tự chạy 1→7 trên, em lập tức giải thích được <strong>3 câu bẫy kinh điển</strong>:</p>
        <ol>
          <li><strong>Tại sao <code class="inline-code">WHERE</code> KHÔNG dùng được bí danh <code class="inline-code">AS</code>?</strong> Vì <code class="inline-code">WHERE</code> (bước 2) chạy <em>trước</em> <code class="inline-code">SELECT</code> (bước 5), lúc đó bí danh chưa ra đời! Nhưng <code class="inline-code">ORDER BY</code> (bước 6) chạy <em>sau</em> <code class="inline-code">SELECT</code> nên dùng bí danh thoải mái! (Riêng MySQL ưu ái cho dùng bí danh cả trong <code class="inline-code">GROUP BY</code> và <code class="inline-code">HAVING</code>).</li>
          <li><strong>Tại sao <code class="inline-code">WHERE</code> KHÔNG dùng được <code class="inline-code">SUM(), COUNT(), AVG()</code>?</strong> Vì <code class="inline-code">WHERE</code> lọc từng dòng <em>trước khi</em> <code class="inline-code">GROUP BY</code> chia nhóm! Muốn lọc trên kết quả hàm nhóm, <strong>bắt buộc dùng <code class="inline-code">HAVING</code></strong>.</li>
          <li><strong>Thứ tự ưu tiên logic:</strong> <code class="inline-code">AND</code> ưu tiên hơn <code class="inline-code">OR</code>. Khi viết <code class="inline-code">WHERE jobTitle = 'Sales Rep' AND (officeCode = '1' OR officeCode = '4')</code> mà quên ngoặc tròn là ra sai kết quả ngay!</li>
        </ol>
      </div>

      <div class="lesson-section">
        <h3>2. Danh sách "7 cạm bẫy MySQL" từ Slide Thực hành 1–4 của cô</h3>
        <div class="table-wrap">
          <table class="uet-table">
            <thead>
              <tr>
                <th>Chủ đề</th>
                <th>Lỗi sinh viên hay mắc</th>
                <th>Cách viết ĐÚNG trong MySQL</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>So sánh NULL</strong></td>
                <td><code class="inline-code">WHERE shippedDate = NULL</code> (luôn ra 0 dòng!)</td>
                <td><code class="inline-code">WHERE shippedDate IS NULL</code></td>
              </tr>
              <tr>
                <td><strong>Đếm NULL</strong></td>
                <td>Tưởng <code class="inline-code">COUNT(state)</code> bằng <code class="inline-code">COUNT(*)</code></td>
                <td><code class="inline-code">COUNT(*)</code> đếm mọi dòng; <code class="inline-code">COUNT(col)</code> <strong>bỏ qua NULL</strong>; <code class="inline-code">COUNT(DISTINCT col)</code> bỏ trùng &amp; bỏ NULL.</td>
              </tr>
              <tr>
                <td><strong>Nối chuỗi NULL</strong></td>
                <td><code class="inline-code">CONCAT(addr1, ', ', addr2)</code> → nếu <code class="inline-code">addr2</code> NULL thì cả chuỗi thành NULL!</td>
                <td>Dùng <code class="inline-code">CONCAT_WS(', ', addr1, addr2)</code> (tự bỏ qua NULL).</td>
              </tr>
              <tr>
                <td><strong>NOT IN dính NULL</strong></td>
                <td><code class="inline-code">WHERE employeeNumber NOT IN (SELECT reportsTo FROM employees)</code> → <strong>0 dòng!</strong> (Vì sếp tổng có <code class="inline-code">reportsTo = NULL</code>).</td>
                <td>Dùng <code class="inline-code">NOT EXISTS</code> hoặc thêm <code class="inline-code">WHERE reportsTo IS NOT NULL</code> trong subquery hoặc dùng <code class="inline-code">LEFT JOIN ... IS NULL</code>.</td>
              </tr>
              <tr>
                <td><strong>Subquery trong FROM</strong></td>
                <td>Quên đặt bí danh cho bảng dẫn xuất → báo lỗi 1248.</td>
                <td>Bắt buộc viết <code class="inline-code">FROM (SELECT ...) AS ten_bang_tam</code>.</td>
              </tr>
              <tr>
                <td><strong>Subquery trong SELECT</strong></td>
                <td>Trả về nhiều hơn 1 dòng → báo lỗi 1242!</td>
                <td>Phải trả về đúng <strong>1 dòng, 1 cột</strong> (dùng <code class="inline-code">SUM/COUNT/GROUP_CONCAT</code> hoặc chuyển sang <code class="inline-code">JOIN</code>).</td>
              </tr>
              <tr>
                <td><strong>Hoa/thường &amp; Vị trí</strong></td>
                <td>Tưởng <code class="inline-code">LIKE</code> và <code class="inline-code">REPLACE</code> giống nhau; tưởng <code class="inline-code">SUBSTRING</code> đếm từ 0.</td>
                <td><code class="inline-code">LIKE</code> mặc định <strong>không</strong> phân biệt hoa thường; <code class="inline-code">REPLACE</code> <strong>CÓ</strong> phân biệt hoa thường! <code class="inline-code">SUBSTRING</code> tính từ <strong>1</strong>, còn <code class="inline-code">LIMIT S, N</code> tính vị trí S từ <strong>0</strong>.</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <div class="lesson-section">
        <h3>3. Bộ khung 4 mẫu truy vấn SQL hay thi nhất</h3>
        <pre class="code-block">-- Mẫu 1: Nối nhiều bảng + Gom nhóm + Lọc nhóm + Sắp xếp Top N
SELECT c.customerNumber, c.customerName,
       SUM(od.quantityOrdered * od.priceEach) AS totalAmount
FROM customers c
JOIN orders o ON c.customerNumber = o.customerNumber
JOIN orderdetails od ON o.orderNumber = od.orderNumber
WHERE YEAR(o.orderDate) = 2004
GROUP BY c.customerNumber, c.customerName
HAVING totalAmount &gt; 50000
ORDER BY totalAmount DESC
LIMIT 5;

-- Mẫu 2: Tìm đối tượng CHƯA CÓ liên kết (Cách an toàn nhất, không sợ bẫy NULL)
SELECT p.productCode, p.productName
FROM products p
LEFT JOIN orderdetails od ON p.productCode = od.productCode
WHERE od.productCode IS NULL;

-- Mẫu 3: Tìm TẤT CẢ những đối tượng đạt MAX/MIN (KHÔNG dùng LIMIT 1 kẻo mất đồng hạng!)
SELECT officeCode, COUNT(*) AS empCount
FROM employees
GROUP BY officeCode
HAVING COUNT(*) = (
    SELECT MAX(cnt)
    FROM (SELECT COUNT(*) AS cnt FROM employees GROUP BY officeCode) AS t
);

-- Mẫu 4: Đếm có điều kiện trên 1 dòng (Slide 47 Thực hành 2)
SELECT MONTH(orderDate) AS thang,
       SUM(IF(status = 'Shipped', 1, 0)) AS daGiao,
       SUM(IF(status = 'Cancelled', 1, 0)) AS daHuy
FROM orders
WHERE YEAR(orderDate) = 2005
GROUP BY MONTH(orderDate);</pre>
      </div>
    `,
    minichecks: [
      {
        unit: "Mục 1 · Thứ tự chạy MySQL & Bẫy bí danh trong WHERE",
        question: "Câu lệnh nào sau đây BỊ LỖI khi chạy trong MySQL?",
        options: [
          "SELECT customerName AS Ten FROM customers ORDER BY Ten;",
          "SELECT customerName AS Ten FROM customers WHERE CHAR_LENGTH(Ten) > 10;",
          "SELECT customerName AS Ten FROM customers WHERE CHAR_LENGTH(customerName) > 10;",
          "SELECT country, COUNT(*) AS sl FROM customers GROUP BY country HAVING sl > 5;"
        ],
        answer: 1,
        explain: "Quá chuẩn! Câu B lỗi Unknown column 'Ten' vì WHERE chạy TRƯỚC SELECT nên chưa hề biết bí danh Ten là gì (Slide 42–43 Thực hành 2)."
      },
      {
        unit: "Mục 1 · Thứ tự thực thi 1→7 & Ưu tiên AND/OR",
        question: "Thứ tự thực thi thực sự bên trong MySQL của một câu SELECT là gì, và tại sao điều kiện `SUM(amount) > 10000` phải đặt ở HAVING chứ không đặt ở WHERE?",
        options: [
          "SELECT → FROM → WHERE → GROUP BY → HAVING → ORDER BY → LIMIT",
          "FROM/JOIN → WHERE → GROUP BY → HAVING → SELECT → ORDER BY → LIMIT; vì WHERE lọc từng dòng TRƯỚC khi GROUP BY gom nhóm nên chưa có giá trị SUM()",
          "FROM → GROUP BY → WHERE → SELECT → HAVING → LIMIT → ORDER BY",
          "WHERE và HAVING hoàn toàn thay thế nhau được khi lọc hàm nhóm"
        ],
        answer: 1,
        explain: "Ghi lòng tạc dạ thứ tự 1→7 này nhé em! Và nhớ thêm: trong WHERE, phép AND ưu tiên hơn OR — hễ viết chung AND và OR là phải đóng ngoặc tròn cẩn thận!"
      },
      {
        unit: "Mục 2 · Bẫy NULL (IS NULL, CONCAT_WS, NOT IN)",
        question: "Tại sao câu lệnh `SELECT employeeNumber FROM employees WHERE employeeNumber NOT IN (SELECT reportsTo FROM employees);` lại trả về 0 DÒNG dù có nhiều nhân viên không phải sếp?",
        options: [
          "Vì MySQL không hỗ trợ toán tử NOT IN",
          "Vì trong cột reportsTo có chứa giá trị NULL (sếp tổng không báo cáo ai), làm phép so sánh `x != NULL` luôn ra UNKNOWN nên NOT IN trả về rỗng — cần dùng NOT EXISTS hoặc thêm WHERE reportsTo IS NOT NULL",
          "Vì subquery không được truy vấn vào cùng bảng với truy vấn ngoài",
          "Vì thiếu ORDER BY ở cuối câu lệnh"
        ],
        answer: 1,
        explain: "Đúng bẫy chết người ở Slide Thực hành 4! Nhớ kèm 2 bẫy NULL khác: kiểm tra rỗng phải viết IS NULL (không dùng = NULL), và nối chuỗi an toàn khi có NULL phải dùng CONCAT_WS thay vì CONCAT!"
      },
      {
        unit: "Mục 2 · Lỗi Subquery 1248 / 1242 & Vị trí SUBSTRING / LIMIT",
        question: "Nhận định nào sau đây ĐÚNG về các bẫy cú pháp trong MySQL?",
        options: [
          "Bảng dẫn xuất trong FROM (SELECT ...) không cần đặt bí danh",
          "Subquery đặt trong FROM bắt buộc có bí danh (quên sẽ gặp lỗi 1248); subquery trong SELECT phải trả về tối đa 1 dòng 1 cột (nhiều dòng sẽ gặp lỗi 1242); SUBSTRING đánh chỉ số từ 1 còn LIMIT offset từ 0",
          "Hàm REPLACE không phân biệt chữ hoa chữ thường giống LIKE",
          "SUBSTRING('UET', 0, 2) trả về 'UE'"
        ],
        answer: 1,
        explain: "Chuẩn xác tuyệt đối! Học thuộc bộ ba đối lập này để không dính bẫy trắc nghiệm: LIKE không phân biệt hoa/thường vs REPLACE CÓ phân biệt; SUBSTRING từ 1 vs LIMIT từ 0; lỗi 1248 (thiếu alias FROM) vs lỗi 1242 (subquery > 1 dòng)!"
      },
      {
        unit: "Mục 3 · Mẫu tìm MAX/MIN chống mất đồng hạng",
        question: "Để tìm TẤT CẢ các văn phòng (officeCode) có số nhân viên ĐÔNG NHẤT, tại sao cách dùng `ORDER BY COUNT(*) DESC LIMIT 1` có thể làm mất điểm trong bài tự luận?",
        options: [
          "Vì MySQL không cho phép dùng LIMIT kèm ORDER BY",
          "Vì nếu có 2 văn phòng cùng đạt số nhân viên cao nhất (đồng hạng), LIMIT 1 sẽ cắt bỏ mất các văn phòng còn lại — nên phải dùng HAVING COUNT(*) = (SELECT MAX(cnt) FROM (...) AS t) hoặc >= ALL",
          "Vì COUNT(*) không chạy được với GROUP BY",
          "Vì LIMIT 1 luôn trả về dòng nhỏ nhất"
        ],
        answer: 1,
        explain: "Tuyệt vời! Chỉ dùng LIMIT 1 khi đề nói rõ 'lấy 1 kết quả' hoặc 'Top N'; còn hễ đề nói 'lớn nhất / nhiều nhất' thì dùng HAVING = (SELECT MAX...) hoặc >= ALL để ăn trọn điểm kể cả khi có đồng hạng!"
      },
      {
        unit: "Mục 3 · Mẫu đếm có điều kiện trên 1 dòng",
        question: "Trong Mẫu 4 (đếm số đơn đã giao trong từng tháng), tại sao phải viết `SUM(IF(status = 'Shipped', 1, 0))` mà KHÔNG được viết `COUNT(IF(status = 'Shipped', 1, 0))`?",
        options: [
          "Vì COUNT không nhận hàm IF bên trong",
          "Vì COUNT đếm MỌI giá trị khác NULL (nên nó đếm luôn cả số 0 → ra tổng mọi đơn hàng!), muốn dùng COUNT thì nhánh sai phải là NULL: COUNT(IF(status = 'Shipped', 1, NULL))",
          "Vì SUM chạy nhanh hơn COUNT 10 lần",
          "Hai cách viết cho kết quả giống hệt nhau"
        ],
        answer: 1,
        explain: "Bẫy kinh điển của Thực hành 2–3 đấy em! SUM cộng dồn 1 và 0 nên ra đúng số đơn khớp; còn COUNT chỉ bỏ qua NULL nên nếu viết số 0 vào nhánh else là nó đếm sạch mọi dòng!"
      }
    ]
  },

  // ==================== CHƯƠNG 4 ====================
  {
    id: "c4-b1",
    chapter: "Chương 4: Phụ thuộc hàm & Chuẩn hóa",
    shortTitle: "Bài 8: Dư thừa, 4 Nguyên tắc & Phụ thuộc hàm (FD)",
    title: "Bài 8: Dư thừa, 4 Nguyên tắc thiết kế lược đồ & Phụ thuộc hàm (X → Y)",
    duration: "10 phút đọc chậm",
    tags: ["Chương 4.1–4.3", "Gốc rễ để hiểu cả Chương 4"],
    html: `
      <div class="lesson-section">
        <h3>1. Lược đồ tốt, 2 nguyên nhân dư thừa &amp; 4 Nguyên tắc thiết kế (Slide 2–9)</h3>
        <div class="callout callout-def">
          <div class="callout-title">📌 4 Nguyên tắc thiết kế lược đồ (Slide 9 Chương 4 — Hay hỏi Trắc nghiệm Chọn nhiều!)</div>
          <ol style="margin:0.25rem 0 0;">
            <li><strong>Nguyên tắc 1:</strong> Rõ ràng về ý nghĩa (quan hệ, thuộc tính) — mỗi lược đồ tương ứng với <strong>một kiểu thực thể hoặc một liên kết</strong>.</li>
            <li><strong>Nguyên tắc 2:</strong> Tránh dư thừa và <strong>3 dị thường cập nhật</strong> (sửa, xóa, chèn).</li>
            <li><strong>Nguyên tắc 3:</strong> Tránh đặt các thuộc tính có <strong>nhiều giá trị NULL</strong>.</li>
            <li><strong>Nguyên tắc 4:</strong> Các quan hệ nối với điều kiện bằng nên dựa trên <strong>khóa chính / khóa ngoại</strong> để <strong>không sinh ra các bộ "giả"</strong>.</li>
          </ol>
          <p style="margin:0.4rem 0 0;font-size:0.9rem;"><em>Ghi nhớ thêm (Slide 2, 7):</em> Lược đồ tốt xét ở <strong>2 mức</strong> (mức khái niệm/logic &amp; mức cài đặt). Dư thừa sinh ra do <strong>(1) phụ thuộc lẫn nhau giữa các thuộc tính</strong> (vd Điểm → TB → Xếp loại; Mã phòng → Tên phòng) và <strong>(2) thuộc tính đa trị trong ER</strong>.</p>
        </div>
        <div class="callout callout-analogy">
          <div class="callout-title">💡 Ví dụ bảng NHANVIEN_PHONG (Slide 4 &amp; 8 Chương 4)</div>
          <p>Giả sử em gộp Nhân viên và Đơn vị vào chung 1 bảng <code class="inline-code">NHANVIEN_PHONG(Manv, Ho, Ten, Donvi, Maql)</code>. Phòng Đào tạo có 500 người → dòng nào em cũng phải gõ lặp đi lặp lại <code class="inline-code">Đào tạo | 11002</code> 500 lần! Chuyện gì xảy ra?</p>
          <ul>
            <li><strong>Lãng phí bộ nhớ</strong> vì lưu trùng lặp.</li>
            <li><strong>3 Dị thường cập nhật (Update Anomalies):</strong>
              <ol>
                <li><strong>Dị thường SỬA (Modification):</strong> Phòng Đào tạo đổi trưởng phòng từ <code class="inline-code">11002</code> sang <code class="inline-code">11009</code> → em phải sửa đủ 500 dòng, lỡ sót 1 dòng là dữ liệu "ông nói gà bà nói vịt" (mất nhất quán!).</li>
                <li><strong>Dị thường XÓA (Deletion):</strong> Nhân viên cuối cùng của phòng Hành chính nghỉ việc, em xóa dòng đó đi → <strong>bay màu luôn thông tin về phòng Hành chính</strong>!</li>
                <li><strong>Dị thường CHÈN (Insertion):</strong> Công ty mới lập phòng AI nhưng chưa tuyển nhân viên nào → không thêm phòng AI vào bảng được vì khóa chính <code class="inline-code">Manv</code> không được phép NULL!</li>
              </ol>
            </li>
          </ul>
        </div>
      </div>

      <div class="lesson-section">
        <h3>2. Phụ thuộc hàm X → Y là gì?</h3>
        <div class="callout callout-def">
          <div class="callout-title">📌 Định nghĩa chuẩn (Slide 10 Chương 4)</div>
          <p>Viết <code class="inline-code">X → Y</code> (đọc là: <em>X xác định hàm Y</em>, hoặc <em>Y phụ thuộc hàm vào X</em>) nghĩa là:<br/>
          Trong <strong>MỌI</strong> thể hiện hợp lệ <code class="inline-code">r</code> của bảng <code class="inline-code">R</code>, hễ 2 dòng nào có giá trị ở cột <strong>X giống nhau</strong> thì <strong>bắt buộc</strong> giá trị ở cột <strong>Y cũng phải giống nhau</strong>.</p>
          <p style="margin-bottom:0;">Nói dân dã: <strong>"Biết X là tra ra duy nhất 1 giá trị Y!"</strong> Ví dụ: Biết <code class="inline-code">Masv</code> là biết duy nhất <code class="inline-code">Hoten, Ngaysinh</code> → <code class="inline-code">Masv → Hoten, Ngaysinh</code>.</p>
        </div>

        <div class="callout callout-trap">
          <div class="callout-title">⚠️ Câu hỏi bẫy 100% hay ra trong Trắc nghiệm Đúng/Sai!</div>
          <p><strong>"Phụ thuộc hàm là tính chất NGỮ NGHĨA của lược đồ (do nghiệp vụ quy định lúc thiết kế), KHÔNG được suy đoán chỉ từ một bảng dữ liệu ví dụ!"</strong></p>
          <p style="margin-bottom:0;"><em>Nhưng cẩn thận chiều ngược lại:</em> Từ một bảng dữ liệu cụ thể (như Slide 22), em <strong>CÓ THỂ CHỨNG MINH một phụ thuộc hàm bị VI PHẠM (SAI)</strong> bằng cách chỉ ra <strong>2 dòng có cùng X nhưng khác Y</strong>!</p>
        </div>

        <div class="step-box">
          <strong>Làm thử ngay Bài tập Slide 22 Chương 4:</strong><br/>
          Dòng #1: <code class="inline-code">(A=10, B=b1, C=c1)</code> | Dòng #2: <code class="inline-code">(A=10, B=b2, C=c2)</code> | Dòng #3: <code class="inline-code">(A=11, B=b4, C=c1)</code> | Dòng #4: <code class="inline-code">(A=12, B=b3, C=c4)</code> | Dòng #5: <code class="inline-code">(A=13, B=b1, C=c1)</code> | Dòng #6: <code class="inline-code">(A=14, B=b3, C=c4)</code>.<br/>
          • Kiểm tra <code class="inline-code">A → B</code>: Dòng #1 và #2 cùng <code class="inline-code">A=10</code> nhưng <code class="inline-code">b1 ≠ b2</code> → <strong>VI PHẠM!</strong><br/>
          • Kiểm tra <code class="inline-code">B → C</code>: Hễ <code class="inline-code">b1</code> đều ra <code class="inline-code">c1</code> (#1, #5), <code class="inline-code">b3</code> đều ra <code class="inline-code">c4</code> (#4, #6) → <strong>Thỏa mãn trên thể hiện này!</strong><br/>
          • Kiểm tra <code class="inline-code">C → B</code>: Dòng #1 và #3 cùng <code class="inline-code">C=c1</code> nhưng <code class="inline-code">b1 ≠ b4</code> → <strong>VI PHẠM!</strong>
        </div>
      </div>
    `,
    minichecks: [
      {
        unit: "Mục 1 · 3 Dị thường cập nhật (Sửa / Xóa / Chèn)",
        question: "Trong bảng gộp NHANVIEN_PHONG(Manv, Ho, Ten, Donvi, Maql), việc xóa dòng của nhân viên cuối cùng thuộc phòng Hành chính làm mất luôn toàn bộ thông tin về phòng Hành chính (tên phòng, mã quản lý) là ví dụ của dị thường nào?",
        options: [
          "Dị thường Sửa (Modification Anomaly)",
          "Dị thường Xóa (Deletion Anomaly)",
          "Dị thường Chèn (Insertion Anomaly)",
          "Không phải dị thường cập nhật"
        ],
        answer: 1,
        explain: "Chính xác! Xóa 1 thực thể mà làm bay màu luôn thông tin của thực thể khác gọi là Dị thường Xóa (Deletion Anomaly). Còn không thêm được phòng mới khi chưa có nhân viên là Dị thường Chèn; phải sửa 500 dòng dễ lệch là Dị thường Sửa."
      },
      {
        unit: "Mục 1 · 4 Nguyên tắc thiết kế lược đồ tốt",
        question: "Theo Slide 9 Chương 4, đâu KHÔNG PHẢI là một trong 4 nguyên tắc thiết kế lược đồ quan hệ tốt?",
        options: [
          "Mỗi lược đồ quan hệ tương ứng rõ ràng với một kiểu thực thể hoặc một mối liên kết",
          "Tránh dư thừa dữ liệu và tránh 3 dị thường cập nhật (sửa, xóa, chèn)",
          "Nên gộp tất cả các bảng trong hệ thống vào chung một bảng duy nhất để khỏi phải viết JOIN",
          "Tránh các thuộc tính sinh nhiều giá trị NULL, và đảm bảo nối bảng dựa trên khóa chính/khóa ngoại để không sinh ra bộ giả"
        ],
        answer: 2,
        explain: "Đúng rồi! Gộp bừa nhiều thực thể vào 1 bảng vi phạm thẳng Nguyên tắc 1 & 2 (gây dư thừa và 3 dị thường cập nhật). Nhớ thêm: 2 nguyên nhân sinh dư thừa là (1) phụ thuộc lẫn nhau giữa các thuộc tính và (2) thuộc tính đa trị."
      },
      {
        unit: "Mục 2 · Bản chất ngữ nghĩa của Phụ thuộc hàm",
        question: "Nhận định sau ĐÚNG hay SAI: 'Nếu nhìn vào bảng dữ liệu hiện tại của lớp CNTT thấy không có 2 sinh viên nào trùng Tên, ta kết luận có phụ thuộc hàm Ten → Masv'?",
        options: [
          "Đúng, vì mọi dòng hiện tại đều thỏa t1[Ten] = t2[Ten] ⇒ t1[Masv] = t2[Masv]",
          "Sai, vì phụ thuộc hàm là tính chất ngữ nghĩa (về bản chất có thể có 2 sinh viên trùng tên nhưng khác mã SV), không được suy đoán từ 1 thể hiện cụ thể"
        ],
        answer: 1,
        explain: "Chuẩn không cần chỉnh! Một thể hiện cụ thể chỉ giúp em BÁC BỎ (chỉ ra vi phạm) một phụ thuộc hàm, tuyệt đối không đủ để khẳng định phụ thuộc hàm đó đúng với lược đồ."
      },
      {
        unit: "Mục 2 · Kiểm tra vi phạm PTH trên bảng dữ liệu (Slide 22)",
        question: "Trên bảng thể hiện 6 dòng Slide 22: #1(10,b1,c1), #2(10,b2,c2), #3(11,b4,c1), #4(12,b3,c4), #5(13,b1,c1), #6(14,b3,c4). Vì sao phụ thuộc hàm C → B bị chứng minh là VI PHẠM trên bảng này?",
        options: [
          "Vì dòng #1 và dòng #2 có cùng A = 10 nhưng khác B",
          "Vì dòng #1 (10, b1, c1) và dòng #3 (11, b4, c1) có CÙNG giá trị C = c1 nhưng khác giá trị B (b1 ≠ b4)",
          "Vì có 6 dòng dữ liệu nên không thể có phụ thuộc hàm nào thỏa",
          "Thực ra C → B không bị vi phạm"
        ],
        answer: 1,
        explain: "Bắt lỗi chuẩn từng dòng một! Để bác bỏ X → Y trên thể hiện bảng, em chỉ cần chỉ đúng 2 dòng có cùng X nhưng khác Y — ở đây là #1 và #3 (cùng c1 nhưng b1 ≠ b4)."
      },
      {
        unit: "Mục 2 · Áp dụng trực tiếp định nghĩa X → Y",
        question: "Giả sử lược đồ R chắc chắn có phụ thuộc hàm X → Y. Nếu trong một thể hiện hợp lệ r(R) có hai bộ t1 và t2 thỏa mãn t1[Y] ≠ t2[Y], ta suy ra được điều gì về t1[X] và t2[X]?",
        options: [
          "Chắc chắn t1[X] = t2[X]",
          "Chắc chắn t1[X] ≠ t2[X]",
          "Không suy ra được gì cả",
          "Một trong hai giá trị t1[X] hoặc t2[X] phải bằng NULL"
        ],
        answer: 1,
        explain: "Đỉnh quá! Đây là mệnh đề phản đảo trực tiếp của định nghĩa: vì t1[X] = t2[X] ⇒ t1[Y] = t2[Y], nên nếu thấy t1[Y] ≠ t2[Y] thì BẮT BUỘC t1[X] ≠ t2[X]!"
      }
    ]
  },

  {
    id: "c4-b2",
    chapter: "Chương 4: Phụ thuộc hàm & Chuẩn hóa",
    shortTitle: "Bài 9: 6 Quy tắc Armstrong, F⁺ & Bao Đóng X⁺",
    title: "Bài 9: Hệ tiên đề Armstrong, Bao đóng F⁺ và Thuật toán Tìm Bao Đóng X⁺",
    duration: "12 phút đọc chậm",
    tags: ["Chương 4.4–4.7", "Cực kỳ dễ ăn điểm"],
    html: `
      <div class="lesson-section">
        <h3>1. 6 Quy tắc suy diễn Armstrong (3 Tiên đề gốc + 3 Quy tắc mở rộng)</h3>
        <div class="table-wrap">
          <table class="uet-table">
            <thead>
              <tr><th>STT</th><th>Tên quy tắc</th><th>Công thức</th><th>Hiểu nhanh trong 3 giây</th></tr>
            </thead>
            <tbody>
              <tr><td>1 (Gốc)</td><td><strong>Phản xạ</strong></td><td>Nếu <code class="inline-code">X ⊇ Y</code> thì <code class="inline-code">X → Y</code></td><td>Cả gói to thì hiển nhiên biết từng món bên trong (ví dụ <code class="inline-code">AB → A</code>).</td></tr>
              <tr><td>2 (Gốc)</td><td><strong>Tăng (Tăng trưởng)</strong></td><td><code class="inline-code">X → Y ⊨ XZ → YZ</code></td><td>Cộng thêm cùng 1 biến Z vào cả hai vế.</td></tr>
              <tr><td>3 (Gốc)</td><td><strong>Bắc cầu</strong></td><td><code class="inline-code">X → Y, Y → Z ⊨ X → Z</code></td><td>Như nối cầu: biết X ra Y, biết Y ra Z ⇒ biết X ra Z.</td></tr>
              <tr><td>4 (Mở rộng)</td><td><strong>Chiếu (Tách)</strong></td><td><code class="inline-code">X → YZ ⊨ X → Y</code> và <code class="inline-code">X → Z</code></td><td>Được phép tách vế PHẢI ra từng chữ cái một! (CẤM tách vế TRÁI!)</td></tr>
              <tr><td>5 (Mở rộng)</td><td><strong>Hợp</strong></td><td><code class="inline-code">X → Y, X → Z ⊨ X → YZ</code></td><td>Cùng vế trái thì gộp vế phải lại.</td></tr>
              <tr><td>6 (Mở rộng)</td><td><strong>Tựa bắc cầu</strong></td><td><code class="inline-code">X → Y, WY → Z ⊨ WX → Z</code></td><td>Thay Y ở vế trái bằng X (vì X đã đẻ ra Y).</td></tr>
            </tbody>
          </table>
        </div>
        <div class="callout callout-trap">
          <div class="callout-title">⚠️ Lỗi kinh điển: CẤM TÁCH VẾ TRÁI!</div>
          <p style="margin:0;">Từ <code class="inline-code">AB → C</code> <strong>KHÔNG</strong> suy ra được <code class="inline-code">A → C</code> đâu nhé! (Ví dụ: biết <code class="inline-code">Masv, Mamon → Diem</code> chứ biết mỗi <code class="inline-code">Masv</code> làm sao biết điểm môn nào!). Chỉ được tách <strong>vế PHẢI</strong> thôi.</p>
        </div>
      </div>

      <div class="lesson-section">
        <h3>2. Thuật toán Tìm Bao Đóng X⁺ — Chơi trò "Nhặt đồ mở khóa"</h3>
        <div class="callout callout-analogy">
          <div class="callout-title">💡 Tưởng tượng đang chơi game mở rương</div>
          <p>Ban đầu em có trong túi các chìa khóa là tập <strong>X</strong>. Em nhìn vào danh sách công thức <strong>F</strong>: cứ thấy mũi tên nào mà <strong>toàn bộ vế trái đã có trong túi mình rồi</strong>, thì em nhặt toàn bộ vế phải bỏ thêm vào túi! Cứ lặp đi lặp lại cho tới khi đi hết 1 vòng không nhặt thêm được chữ cái nào nữa → Cái túi lúc đó chính là <strong>Bao đóng X⁺</strong>!</p>
        </div>

        <div class="step-box">
          <strong>Ví dụ từng bước (Slide 30 Chương 4):</strong><br/>
          Cho <code class="inline-code">F = { A → D, E → H, AB → DE, CE → G }</code>. Tìm <code class="inline-code">{ABC}⁺</code>.<br/>
          • <strong>Khởi tạo túi:</strong> <code class="inline-code">X⁺ = {A, B, C}</code>.<br/>
          • <strong>Vòng 1:</strong><br/>
            - Xét <code class="inline-code">A → D</code>: có A trong túi chưa? Có! → Nhặt D ⇒ <code class="inline-code">{A, B, C, D}</code>.<br/>
            - Xét <code class="inline-code">E → H</code>: có E chưa? Chưa! → Bỏ qua.<br/>
            - Xét <code class="inline-code">AB → DE</code>: có cả A và B chưa? Có! → Nhặt D, E ⇒ <code class="inline-code">{A, B, C, D, E}</code>.<br/>
            - Xét <code class="inline-code">CE → G</code>: có cả C và E chưa? Mới nhặt được E nên Có rồi! → Nhặt G ⇒ <code class="inline-code">{A, B, C, D, E, G}</code>.<br/>
          • <strong>Vòng 2</strong> (vì vòng 1 túi có tăng thêm nên phải quét lại!):<br/>
            - Quay lại xét <code class="inline-code">E → H</code>: bây giờ có E trong túi rồi! → Nhặt H ⇒ <code class="inline-code">{A, B, C, D, E, G, H}</code>.<br/>
          • <strong>Vòng 3:</strong> Không nhặt thêm được gì → <strong>DỪNG!</strong> Vậy <code class="inline-code">{ABC}⁺ = {A, B, C, D, E, G, H}</code>.
        </div>

        <div class="callout callout-tip">
          <div class="callout-title">🎯 3 ứng dụng siêu mạnh của Bao đóng X⁺</div>
          <ol>
            <li><strong>Kiểm tra <code class="inline-code">F ⊨ X → Y</code>?</strong> Chỉ cần tính <code class="inline-code">X⁺<sub>F</sub></code>, xem <code class="inline-code">Y</code> có nằm gọn trong <code class="inline-code">X⁺<sub>F</sub></code> không! (Bổ đề 3).</li>
            <li><strong>Kiểm tra hai tập E và F có tương đương không (<code class="inline-code">E⁺ = F⁺</code>)?</strong> Kiểm tra 2 chiều: mọi <code class="inline-code">X → Y ∈ E</code> có <code class="inline-code">Y ⊆ X⁺<sub>F</sub></code> (F phủ E) VÀ mọi <code class="inline-code">U → V ∈ F</code> có <code class="inline-code">V ⊆ U⁺<sub>E</sub></code> (E phủ F).</li>
            <li><strong>Kiểm tra K có phải Siêu khóa không?</strong> Xem <code class="inline-code">K⁺<sub>F</sub></code> có bằng toàn bộ tập thuộc tính <code class="inline-code">U</code> không!</li>
          </ol>
        </div>

        <div class="callout callout-def">
          <div class="callout-title">📌 3 định lý / phân biệt hay ra Trắc nghiệm Đúng/Sai (Slide 20, 23, 26)</div>
          <ul style="margin:0.2rem 0 0;">
            <li><strong>Định lý 1 (Slide 20):</strong> Hệ tiên đề Armstrong (3 quy tắc gốc) có tính <strong>ĐÚNG (sound)</strong> và <strong>ĐẦY ĐỦ (complete)</strong> — tức mọi PTH suy diễn được từ F đều chứng minh được chỉ bằng 3 tiên đề này.</li>
            <li><strong>Phân biệt <code class="inline-code">F⁺</code> vs <code class="inline-code">X⁺<sub>F</sub></code>:</strong> <code class="inline-code">F⁺</code> là tập tất cả các <strong>phụ thuộc hàm</strong> suy dẫn được từ F; còn <code class="inline-code">X⁺<sub>F</sub></code> là tập tất cả các <strong>thuộc tính</strong> <code class="inline-code">A ∈ U</code> sao cho <code class="inline-code">X → A ∈ F⁺</code>.</li>
            <li><strong>Phụ thuộc hàm tầm thường (hiển nhiên):</strong> <code class="inline-code">X → Y</code> với <code class="inline-code">Y ⊆ X</code> (luôn đúng theo quy tắc Phản xạ).</li>
          </ul>
        </div>
      </div>
    `,
    minichecks: [
      {
        unit: "Mục 1 · 6 Quy tắc Armstrong & Lỗi cấm tách vế trái",
        question: "Quy tắc suy diễn nào sau đây là SAI (không tồn tại trong hệ tiên đề Armstrong)?",
        options: [
          "Từ X → YZ suy ra X → Y và X → Z (quy tắc Chiếu/Tách vế phải)",
          "Từ X → Y và X → Z suy ra X → YZ (quy tắc Hợp)",
          "Từ XY → Z suy ra X → Z và Y → Z (tách vế trái)",
          "Nếu Y ⊆ X thì X → Y (quy tắc Phản xạ)"
        ],
        answer: 2,
        explain: "Cảnh giác cực chuẩn! CẤM TUYỆT ĐỐI tách vế trái: từ (Masv, Mamon) → Diem KHÔNG suy ra được Masv → Diem! Em chỉ được tách vế PHẢI thôi nhé."
      },
      {
        unit: "Mục 1 · Nhận diện Quy tắc Tựa bắc cầu",
        question: "Cho X → Y và WY → Z, ta suy ra được WX → Z. Đây là tên của quy tắc suy diễn mở rộng nào?",
        options: [
          "Quy tắc Phản xạ (Reflexivity)",
          "Quy tắc Tăng trưởng (Augmentation)",
          "Quy tắc Tựa bắc cầu (Pseudotransitivity)",
          "Quy tắc Hợp (Union)"
        ],
        answer: 2,
        explain: "Đúng rồi! Thay Y ở vế trái của WY → Z bằng X (vì đã có X → Y) để thu WX → Z chính là quy tắc Tựa bắc cầu (Quy tắc số 6)."
      },
      {
        unit: "Mục 2 · Tính bao đóng X⁺ (Bài tập Slide 35)",
        question: "Cho R(A,B,C,D,E,G,H) và F = {A → B, BC → D, D → E, AE → G, G → H}. Tính bao đóng (BC)⁺ và cho biết F có suy diễn ra BC → G không?",
        options: [
          "(BC)⁺ = {B, C, D, E, G, H} ⇒ Có suy diễn ra BC → G",
          "(BC)⁺ = {B, C, D, E} ⇒ Không suy diễn ra BC → G (vì thiếu A để dùng AE → G)",
          "(BC)⁺ = {A, B, C, D, E} ⇒ Không suy diễn ra BC → G",
          "(BC)⁺ = {B, C} ⇒ Không suy diễn ra BC → G"
        ],
        answer: 1,
        explain: "Đỉnh quá! Từ BC → có D → có E → dừng tại {B, C, D, E}. Muốn kích hoạt AE → G cần có cả A và E, nhưng túi không có A nên không nhặt được G! (Slide 35 Chương 4)."
      },
      {
        unit: "Mục 2 · Cơ chế nhiều vòng lặp của thuật toán X⁺",
        question: "Trong ví dụ Slide 30 với F = {A → D, E → H, AB → DE, CE → G} khi tính {ABC}⁺, tại sao kết thúc vòng lặp 1 (đã đi qua E → H lúc đầu vòng) ta vẫn PHẢI quét lại vòng lặp 2?",
        options: [
          "Vì thuật toán luôn cố định chạy đúng 2 vòng",
          "Vì ở giữa vòng 1 túi mới nhặt thêm được E (nhờ AB → DE), nên sang vòng 2 khi quay lại xét E → H ta mới đủ điều kiện nhặt thêm H!",
          "Vì vòng 1 chỉ xét các phụ thuộc hàm có 1 chữ ở vế trái",
          "Thực ra dừng ngay ở cuối vòng 1 cũng đủ ra H"
        ],
        answer: 1,
        explain: "Hiểu bản chất thuật toán rồi đấy em! Chỉ được DỪNG khi đi trọn 1 vòng mà túi X⁺ KHÔNG thêm được bất kỳ thuộc tính mới nào — rất nhiều bạn quên quét lại vòng 2 nên sót H!"
      },
      {
        unit: "Mục 2 · 3 Ứng dụng mạnh nhất của Bao đóng X⁺",
        question: "Để chứng minh hai tập phụ thuộc hàm E và F TƯƠNG ĐƯƠNG nhau (E⁺ = F⁺) bằng thuật toán bao đóng mà không cần liệt kê toàn bộ F⁺, ta phải kiểm tra điều kiện nào?",
        options: [
          "Chỉ cần đếm xem E và F có cùng số lượng phụ thuộc hàm hay không",
          "Chỉ cần kiểm tra 1 chiều: mọi X → Y ∈ E đều có Y ⊆ X⁺_F",
          "Kiểm tra ĐỦ CẢ 2 CHIỀU: mọi X → Y ∈ E đều có Y ⊆ X⁺_F (F phủ E) VÀ mọi U → V ∈ F đều có V ⊆ U⁺_E (E phủ F)",
          "Chỉ cần kiểm tra xem các thuộc tính ở vế trái của E và F có giống nhau không"
        ],
        answer: 2,
        explain: "Chuẩn xác! Thiếu 1 chiều chỉ mới chứng minh được E⁺ ⊆ F⁺ (hoặc ngược lại); muốn chứng minh E⁺ = F⁺ bắt buộc kiểm đủ cả 2 chiều!"
      },
      {
        unit: "Mục 2 · Phân biệt F⁺ vs X⁺_F & Định lý Armstrong",
        question: "Khẳng định nào sau đây ĐÚNG về bao đóng F⁺, bao đóng X⁺_F và hệ tiên đề Armstrong (Slide 20, 23, 26 Chương 4)?",
        options: [
          "F⁺ là tập các thuộc tính, còn X⁺_F là tập các phụ thuộc hàm",
          "F⁺ là tập tất cả các PHỤ THUỘC HÀM suy diễn được từ F; X⁺_F là tập tất cả các THUỘC TÍNH xác định bởi X; và 3 tiên đề Armstrong có tính Đúng (sound) & Đầy đủ (complete)",
          "3 tiên đề gốc của Armstrong chưa đầy đủ, bắt buộc phải bổ sung thêm 3 quy tắc mở rộng mới chứng minh được hết F⁺",
          "Phụ thuộc hàm X → Y với Y ⊆ X gọi là phụ thuộc hàm không tầm thường"
        ],
        answer: 1,
        explain: "Gọn đẹp không tì vết! Nhớ: 3 quy tắc mở rộng (Chiếu, Hợp, Tựa bắc cầu) chỉ để tính cho NHANH thôi, còn bản thân 3 tiên đề gốc Armstrong đã Đúng & Đầy đủ rồi!"
      }
    ]
  },

  {
    id: "c4-b3",
    chapter: "Chương 4: Phụ thuộc hàm & Chuẩn hóa",
    shortTitle: "Bài 10: Phủ tối thiểu & Tìm TẤT CẢ các Khóa",
    title: "Bài 10: Thuật toán Tìm Phủ tối thiểu (Fmin) & Tìm TẤT CẢ các Khóa của lược đồ",
    duration: "14 phút đọc chậm",
    tags: ["Chương 4.8–4.9", "Cần làm chậm để không sót khóa"],
    html: `
      <div class="lesson-section">
        <h3>1. Tìm Phủ tối thiểu F<sub>min</sub> (Đúng 3 bước, cấm đổi thứ tự bước 2 và bước 3!)</h3>
        <p>Tập phụ thuộc hàm tối thiểu nghĩa là gọn nhất có thể: vế phải 1 chữ, vế trái không thừa chữ, và không thừa mũi tên nào.</p>
        <div class="step-box">
          <span class="step-num">Bước 1</span> <strong>Tách vế PHẢI thành 1 thuộc tính:</strong> Ví dụ <code class="inline-code">AB → CD</code> tách thành <code class="inline-code">AB → C</code> và <code class="inline-code">AB → D</code>.
        </div>
        <div class="step-box">
          <span class="step-num">Bước 2</span> <strong>Rút gọn vế TRÁI (chỉ xét các mũi tên có ≥ 2 chữ ở vế trái):</strong><br/>
          Với <code class="inline-code">XY → B</code>, muốn biết chữ <strong>Y</strong> có thừa không: thử <strong>tính <code class="inline-code">X⁺</code> theo tập hiện tại</strong> — nếu <code class="inline-code">B ∈ X⁺</code> thì chứng tỏ một mình X đã đủ ra B rồi ⇒ <strong>bỏ Y đi</strong>, thay bằng <code class="inline-code">X → B</code>!
        </div>
        <div class="step-box">
          <span class="step-num">Bước 3</span> <strong>Bỏ các phụ thuộc hàm thừa:</strong><br/>
          Với từng mũi tên <code class="inline-code">X → A</code>, thử <strong>tạm che (xóa) nó đi</strong>, rồi tính <code class="inline-code">X⁺</code> trên các mũi tên <em>còn lại</em>. Nếu vẫn ra được <code class="inline-code">A</code> thì mũi tên đó thừa ⇒ <strong>xóa hẳn nó khỏi tập</strong>!
        </div>
        <div class="callout callout-trap">
          <div class="callout-title">⚠️ Lưu ý thi Trắc nghiệm (Slide 50 Chương 4)</div>
          <p style="margin:0;"><strong>Một tập phụ thuộc hàm F có thể có NHIỀU phủ tối thiểu khác nhau</strong> (tùy thứ tự em xét xóa mũi tên nào trước ở Bước 3)!</p>
        </div>
      </div>

      <div class="lesson-section">
        <h3>2. Mẹo "Chia 3 rổ" để Tìm TẤT CẢ các Khóa (Không bao giờ bỏ sót!)</h3>
        <p>Thuật toán trong Slide 53 chỉ tìm ra <em>1 khóa</em>. Nhưng đề thi UET (như Slide 55, 71, 80) luôn hỏi: <strong>"Tìm TẤT CẢ các khóa"</strong> và <strong>"Xác định thuộc tính khóa / không khóa"</strong>! Cô chỉ em mẹo 3 bước siêu dễ nhớ:</p>
        <div class="step-box">
          <span class="step-num">B1</span> <strong>Tìm tập NGUỒN (N):</strong> Gồm các thuộc tính <strong>KHÔNG xuất hiện ở vế phải</strong> nào cả (tức chỉ nằm ở vế trái, hoặc đứng cô đơn không xuất hiện trong F).<br/>
          👉 <em>Định lý vàng (Slide 54):</em> <strong>MỌI khóa đều BẮT BUỘC phải chứa toàn bộ tập N!</strong>
        </div>
        <div class="step-box">
          <span class="step-num">B2</span> <strong>Tìm tập TRUNG GIAN (L):</strong> Gồm các thuộc tính xuất hiện ở <strong>CẢ vế trái VÀ vế phải</strong>.<br/>
          (Những thuộc tính chỉ nằm ở vế phải mà không nằm ở vế trái sẽ KHÔNG BAO GIỜ có mặt trong bất kỳ khóa tối thiểu nào — vứt sang 1 bên cho đỡ rối!).
        </div>
        <div class="step-box">
          <span class="step-num">B3</span> <strong>Kiểm tra:</strong>
          <ul>
            <li>Tính thử <code class="inline-code">N⁺</code>. Nếu <code class="inline-code">N⁺ = U</code> (hết cả bảng) → <strong>CHÚC MỪNG! N là khóa DUY NHẤT</strong>, dừng ngay!</li>
            <li>Nếu <code class="inline-code">N⁺ ≠ U</code> → Ghép dần tập <code class="inline-code">N</code> với từng tập con của <code class="inline-code">L</code> (từ 1 chữ, rồi 2 chữ...), hễ cái nào có bao đóng bằng <code class="inline-code">U</code> và không chứa khóa nhỏ hơn đã tìm thấy thì đó là 1 <strong>Khóa dự tuyển</strong>!</li>
          </ul>
        </div>
        <div class="callout callout-def">
          <div class="callout-title">📌 Thuộc tính khóa vs Thuộc tính không khóa</div>
          <p style="margin:0;">• <strong>Thuộc tính khóa (Prime attribute):</strong> Là thuộc tính có mặt trong <strong>ÍT NHẤT MỘT</strong> khóa dự tuyển (không nhất thiết chỉ khóa chính!).<br/>
          • <strong>Thuộc tính không khóa:</strong> Không nằm trong bất kỳ khóa nào.</p>
        </div>
      </div>
    `,
    minichecks: [
      {
        unit: "Mục 1 · Thuật toán tìm Phủ tối thiểu Fmin (Bước 2 — Rút gọn vế trái)",
        question: "Trong Bước 2 tìm phủ tối thiểu Fmin, với phụ thuộc hàm XY → B (đã tách vế phải còn 1 chữ), làm sao kiểm tra xem thuộc tính Y ở vế trái có THỪA hay không?",
        options: [
          "Tính bao đóng Y⁺ theo tập hiện tại, nếu B ∈ Y⁺ thì bỏ Y",
          "Tính bao đóng X⁺ theo tập hiện tại; nếu B ∈ X⁺ (tức một mình X đã đủ xác định B) thì Y thừa ⇒ thay XY → B bằng X → B",
          "Chỉ cần xem Y có xuất hiện ở vế phải của mũi tên khác không là xóa ngay Y",
          "Xóa luôn cả X lẫn Y"
        ],
        answer: 1,
        explain: "Chuẩn từng milimet! Muốn bỏ thử chữ Y đi thì phải tính bao đóng của PHẦN CÒN LẠI (X⁺) xem có suy ra được B không; nếu có thì Y hoàn toàn thừa!"
      },
      {
        unit: "Mục 1 · Thứ tự bước & Tính không duy nhất của Fmin",
        question: "Nhận định nào sau đây ĐÚNG về phủ tối thiểu Fmin của một tập phụ thuộc hàm F?",
        options: [
          "Mọi tập F luôn chỉ có DUY NHẤT một phủ tối thiểu Fmin",
          "Có thể đổi Bước 3 (bỏ PTH thừa) làm trước Bước 2 (rút gọn vế trái) mà không ảnh hưởng kết quả",
          "Phải giữ đúng thứ tự B1 (tách vế phải) → B2 (rút gọn vế trái) → B3 (bỏ PTH thừa); và một tập F có thể có NHIỀU phủ tối thiểu khác nhau (nhưng tất cả đều tương đương nhau)",
          "Trong phủ tối thiểu Fmin, vế phải có thể chứa nhiều thuộc tính cùng lúc"
        ],
        answer: 2,
        explain: "Rất chắc lý thuyết! Nhớ kỹ 2 bẫy trắc nghiệm Slide 50: (1) Không đổi thứ tự B2–B3, và (2) Fmin KHÔNG nhất thiết duy nhất tùy thứ tự xóa ở Bước 3!"
      },
      {
        unit: "Mục 2 · Mẹo Chia 3 rổ — Xác định tập Nguồn (Bài tập 6 Slide 55)",
        question: "Cho R(A, B, C, D, E, G) và F = {AB → C, C → D, D → B, BE → G, G → A} (Bài tập 6 Slide 55). Thuộc tính nào BẮT BUỘC có mặt trong mọi khóa của R?",
        options: [
          "Chỉ có A và B",
          "Chỉ có E (vì E không xuất hiện ở vế phải của bất kỳ phụ thuộc hàm nào)",
          "Cả A, B và E",
          "Không có thuộc tính nào bắt buộc"
        ],
        answer: 1,
        explain: "Đỉnh lắm em! Vế phải của F chứa {C, D, B, G, A}, chỉ duy nhất chữ E không bao giờ ở vế phải → E là tập Nguồn, nên MỌI khóa của R đều phải chứa E! (Bấm sang Tab 2 chọn Bài tập 6 để kiểm tra: 3 khóa duy nhất là BE, CE, DE; EG⁺ = {A,E,G} nên EG KHÔNG phải khóa!)"
      },
      {
        unit: "Mục 2 · Mẹo Chia 3 rổ — Trường hợp N⁺ = U (Khóa duy nhất)",
        question: "Cho lược đồ R(A, B, C, D, E) với F = { A → B, B → C, D → E }. Tập Nguồn N và tất cả các khóa dự tuyển của R là:",
        options: [
          "N = {A, D}; vì (AD)⁺ = {A, B, C, D, E} = U nên R có KHÓA DUY NHẤT là AD",
          "N = {A, B, D}; R có 2 khóa là AD và BD",
          "N = {C, E}; khóa duy nhất là CE",
          "R có khóa duy nhất là ABCDE"
        ],
        answer: 0,
        explain: "Nhẩm 5 giây ra ngay đáp án! Vế phải có {B, C, E} ⇒ không ở vế phải là {A, D} = tập Nguồn N. Tính ngay (AD)⁺ = A→B→C và D→E ⇒ ra trọn {A,B,C,D,E} = U ⇒ AD là khóa DUY NHẤT, không cần thử thêm tổ hợp nào nữa!"
      },
      {
        unit: "Mục 2 · Thuộc tính khóa vs Thuộc tính không khóa",
        question: "Giả sử lược đồ R(A, B, C, D) có 2 khóa dự tuyển là AB và AC, và người thiết kế chọn AB làm khóa chính. Khi đó thuộc tính C được gọi là gì?",
        options: [
          "Thuộc tính không khóa (vì C không nằm trong khóa chính AB)",
          "Thuộc tính khóa (Prime attribute — vì C có mặt trong ít nhất một khóa dự tuyển là AC)",
          "Khóa ngoại của R",
          "Thuộc tính cô lập"
        ],
        answer: 1,
        explain: "Cực kỳ quan trọng cho bài 2NF/3NF sau này đấy em! Thuộc tính khóa là thuộc tính xuất hiện trong BẤT KỲ khóa dự tuyển nào (không chỉ riêng khóa chính!). Ở đây thuộc tính khóa = {A, B, C}, không khóa chỉ còn {D}."
      }
    ]
  },

  {
    id: "c4-b4",
    chapter: "Chương 4: Phụ thuộc hàm & Chuẩn hóa",
    shortTitle: "Bài 11: Các dạng chuẩn 1NF – 2NF – 3NF – BCNF",
    title: "Bài 11: Các dạng chuẩn (1NF, 2NF, 3NF, BCNF) & Hai tính chất của phân rã",
    duration: "15 phút đọc chậm",
    tags: ["Chương 4.10", "Cốt lõi Chương 4 — 100% có trong đề thi"],
    html: `
      <div class="lesson-section">
        <h3>1. Bức tranh toàn cảnh 4 Dạng chuẩn (Đọc 1 lần nhớ suốt đời!)</h3>
        <div class="callout callout-analogy">
          <div class="callout-title">💡 Tưởng tượng 4 vòng kiểm tra gắt dần: 1NF ⊂ 2NF ⊂ 3NF ⊂ BCNF</div>
          <p>Muốn đạt chuẩn cao hơn thì bắt buộc phải qua các chuẩn thấp hơn trước (đạt BCNF chắc chắn đạt 3NF, 2NF, 1NF; nhưng đạt 3NF thì <strong>chưa chắc</strong> đã đạt BCNF!).</p>
        </div>

        <div class="table-wrap">
          <table class="uet-table">
            <thead>
              <tr>
                <th>Dạng chuẩn</th>
                <th>Điều kiện kiểm tra (Thật ngắn gọn!)</th>
                <th>Dấu hiệu VI PHẠM</th>
                <th>Cách tách để chuẩn hóa</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>1NF</strong></td>
                <td>Mọi ô đều là giá trị <strong>nguyên tố, đơn trị</strong>.</td>
                <td>Có thuộc tính phức hợp (<code class="inline-code">Hoten</code>) hoặc đa trị/nhóm lặp (<code class="inline-code">Diadiem</code> chứa nhiều nơi).</td>
                <td>Tách phức hợp thành cột đơn; tách đa trị/lặp thành bảng mới.</td>
              </tr>
              <tr>
                <td><strong>2NF</strong></td>
                <td>Đạt 1NF + Mọi thuộc tính <strong>không khóa</strong> phụ thuộc hàm <strong>đầy đủ</strong> vào khóa.</td>
                <td>Khóa có ≥ 2 cột (ví dụ <code class="inline-code">AB</code>) nhưng có thuộc tính không khóa chỉ phụ thuộc vào 1 phần khóa (ví dụ <code class="inline-code">A → E</code> hoặc <code class="inline-code">B → C</code>).</td>
                <td>Tách phần phụ thuộc bộ phận ra bảng riêng <code class="inline-code">R1(<u>A</u>, E)</code>, bỏ <code class="inline-code">E</code> khỏi bảng gốc.</td>
              </tr>
              <tr>
                <td><strong>3NF</strong></td>
                <td>Đạt 2NF + Không có thuộc tính không khóa phụ thuộc <strong>bắc cầu</strong> vào khóa.<br/><em>Định nghĩa tương đương (Slide 75):</em> Mọi <code class="inline-code">X → Y</code> không tầm thường thì <strong>(X là siêu khóa) HOẶC (Y là thuộc tính khóa)</strong>.</td>
                <td>Tồn tại <code class="inline-code">X → Y</code> mà <strong>X KHÔNG phải siêu khóa</strong> VÀ <strong>Y KHÔNG phải thuộc tính khóa</strong> (thường là <em>không khóa → không khóa</em>, ví dụ <code class="inline-code">Madv → Tendv</code>).</td>
                <td>Tách <code class="inline-code">R1(<u>X</u>, Y)</code> thành bảng riêng, xóa <code class="inline-code">Y</code> khỏi bảng gốc (giữ lại <code class="inline-code">X</code> làm khóa ngoại!).</td>
              </tr>
              <tr>
                <td><strong>BCNF</strong></td>
                <td>Mọi <code class="inline-code">X → Y</code> không tầm thường thì <strong>X BẮT BUỘC LÀ SIÊU KHÓA</strong> (bỏ luôn điều kiện du di "Y là thuộc tính khóa" của 3NF!).</td>
                <td>Tồn tại <code class="inline-code">X → Y</code> mà <strong>X KHÔNG phải siêu khóa</strong> (kể cả khi Y là thuộc tính khóa! Ví dụ: khóa <code class="inline-code">AB</code> nhưng có <code class="inline-code">E → B</code>).</td>
                <td>Tách <code class="inline-code">R1(<u>X</u>, Y)</code>; bảng gốc bỏ <code class="inline-code">Y</code> nhưng giữ <code class="inline-code">X</code> (Slide 83–86).</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <div class="lesson-section">
        <h3>2. Mẹo nhận diện cực nhanh cho người hay bị lú giữa 2NF, 3NF, BCNF</h3>
        <div class="step-box">
          <strong>Bước kiểm tra 10 giây của Cô Yến:</strong><br/>
          1. Tìm <strong>TẤT CẢ các khóa</strong> của R → biết ngay đâu là <strong>Thuộc tính khóa</strong> (Prime) và đâu là <strong>Không khóa</strong> (Non-prime).<br/>
          2. Nếu mọi khóa đều chỉ có <strong>1 thuộc tính</strong> → <strong>chắc chắn đạt 2NF!</strong> (Vì 1 cột thì làm gì có "một phần"!).<br/>
          3. Duyệt từng phụ thuộc hàm không tầm thường <code class="inline-code">X → A</code> (đã tách vế phải 1 chữ):<br/>
          &nbsp;&nbsp;• Nếu <strong>X là siêu khóa</strong> → Qua sạch cả 2NF, 3NF, BCNF!<br/>
          &nbsp;&nbsp;• Nếu <strong>X KHÔNG là siêu khóa</strong>, xem tiếp chữ <strong>A</strong>:<br/>
          &nbsp;&nbsp;&nbsp;&nbsp;- Nếu <strong>A LÀ thuộc tính khóa</strong> → <strong>Đạt 3NF, nhưng KHÔNG đạt BCNF!</strong> (Ví dụ kinh điển Slide 88: <code class="inline-code">R(A,B,C,D,E), F={AB→CDE, E→B}</code> có 2 khóa <code class="inline-code">AB, AE</code>; <code class="inline-code">E→B</code> có B là thuộc tính khóa nên đạt 3NF, không đạt BCNF!).<br/>
          &nbsp;&nbsp;&nbsp;&nbsp;- Nếu <strong>A là thuộc tính KHÔNG khóa</strong> → Chắc chắn <strong>KHÔNG đạt 3NF</strong>! Hỏi tiếp: X có phải <em>tập con thực sự</em> của 1 khóa nào đó không? Nếu CÓ → hỏng luôn từ <strong>2NF</strong> (chỉ đạt 1NF)! Nếu KHÔNG → đạt <strong>2NF</strong> (nhưng hỏng 3NF).
        </div>
      </div>

      <div class="lesson-section">
        <h3>3. Hai tính chất quan trọng khi tách bảng (Slide 57–59)</h3>
        <ul>
          <li><strong>1. Nối không mất mát thông tin (Lossless Join — không sinh ra bộ giả):</strong> Khi nối tự nhiên các bảng con lại phải thu đúng bảng ban đầu (nếu tách bừa như Slide 59 <code class="inline-code">R1(Ho,Dem,Ten,Diadiem)</code> và <code class="inline-code">R2(Manv,DuAn,Diadiem)</code> sẽ đẻ ra hàng loạt dòng sai sự thật vì <code class="inline-code">Diadiem</code> không phải khóa của bên nào!).<br/>
          <em>Điều kiện nối không mất mát khi tách R thành R1, R2:</em> <code class="inline-code">(R1 ∩ R2) → R1</code> HOẶC <code class="inline-code">(R1 ∩ R2) → R2</code>.</li>
          <li><strong>2. Bảo toàn phụ thuộc hàm (Dependency Preservation):</strong> Mọi phụ thuộc hàm ban đầu đều kiểm tra được trong từng bảng con mà không cần nối lại.</li>
        </ul>
        <div class="callout callout-trap">
          <div class="callout-title">⚠️ Sự thật hay hỏi Đúng/Sai giữa 3NF, BCNF &amp; Phi chuẩn hóa</div>
          <p style="margin:0;">• Chuẩn hóa về <strong>3NF</strong>: <strong>LUÔN</strong> đảm bảo được đồng thời cả <em>Nối không mất mát</em> VÀ <em>Bảo toàn phụ thuộc hàm</em>.<br/>
          • Chuẩn hóa về <strong>BCNF</strong>: Luôn đảm bảo <em>Nối không mất mát</em>, nhưng <strong>KHÔNG PHẢI LÚC NÀO cũng bảo toàn được phụ thuộc hàm</strong>!<br/>
          • <strong>Mẹo nhớ nhanh:</strong> Mọi quan hệ 1NF chỉ có đúng <strong>2 thuộc tính</strong> luôn luôn đạt <strong>BCNF</strong>!<br/>
          • <strong>Thực tế (Phi chuẩn hóa — Denormalization):</strong> Đôi khi hệ thống lớn cố ý chấp nhận dư thừa nhẹ (vi phạm 3NF/BCNF) để giảm số phép <code class="inline-code">JOIN</code> và <strong>tăng tốc độ đọc truy vấn</strong>.</p>
        </div>
      </div>
    `,
    minichecks: [
      {
        unit: "Mục 1 · Nhận diện vi phạm 2NF (Phụ thuộc bộ phận)",
        question: "Bảng DIEMTHI(<u>MaSV, MaMon</u>, TenMon, Diem) đã ở 1NF, có khóa duy nhất là (MaSV, MaMon) và có phụ thuộc hàm MaMon → TenMon. Bảng này bị vi phạm ngay từ dạng chuẩn nào?",
        options: [
          "Vi phạm 2NF (vì thuộc tính không khóa TenMon phụ thuộc bộ phận vào 1 phần khóa là MaMon)",
          "Đạt 2NF, chỉ vi phạm 3NF",
          "Đạt 3NF, chỉ vi phạm BCNF",
          "Đạt BCNF"
        ],
        answer: 0,
        explain: "Chuẩn luôn! TenMon là thuộc tính không khóa mà lại chỉ phụ thuộc vào MaMon (tập con thực sự của khóa phức hợp (MaSV, MaMon)) ⇒ vi phạm 2NF ngay lập tức (cao nhất chỉ đạt 1NF)! Cách sửa: tách MON(<u>MaMon</u>, TenMon) ra bảng riêng."
      },
      {
        unit: "Mục 1 · Nhận diện vi phạm 3NF (Phụ thuộc bắc cầu)",
        question: "Bảng NHANVIEN(<u>MaNV</u>, TenNV, MaPhong, TenPhong) có khóa duy nhất là MaNV, với F = { MaNV → TenNV, MaPhong ; MaPhong → TenPhong }. Dạng chuẩn CAO NHẤT mà bảng đạt được là:",
        options: [
          "1NF (vi phạm 2NF)",
          "2NF (đạt 2NF nhưng vi phạm 3NF do phụ thuộc bắc cầu MaNV → MaPhong → TenPhong)",
          "3NF (không đạt BCNF)",
          "BCNF"
        ],
        answer: 1,
        explain: "Chính xác! Vì khóa duy nhất MaNV chỉ có 1 cột nên chắc chắn đạt 2NF; nhưng MaPhong → TenPhong có vế trái không phải siêu khóa và vế phải TenPhong là không khóa ⇒ vi phạm 3NF! Vậy cao nhất là 2NF."
      },
      {
        unit: "Mục 1 · Phân biệt 3NF vs BCNF (Bài tập 13 Slide 88)",
        question: "Cho quan hệ LICHHOC(MaSV, MonHoc, MaGV, Diem) với F = { (MaSV, MonHoc) → MaGV, Diem ; MaGV → MonHoc } (Bài tập 13 Slide 88). Dạng chuẩn CAO NHẤT mà LICHHOC đạt được là gì?",
        options: [
          "1NF (vi phạm 2NF)",
          "2NF (vi phạm 3NF)",
          "3NF (không đạt BCNF)",
          "BCNF"
        ],
        answer: 2,
        explain: "Xuất sắc! Các khóa dự tuyển là (MaSV, MonHoc) và (MaSV, MaGV) → Thuộc tính khóa là {MaSV, MonHoc, MaGV}. Xét MaGV → MonHoc: MaGV không phải siêu khóa (nên KHÔNG đạt BCNF), nhưng vế phải MonHoc LÀ thuộc tính khóa (nên vẫn ĐẠT 3NF)!"
      },
      {
        unit: "Mục 2 · Mẹo 10 giây — Khóa chỉ có 1 thuộc tính",
        question: "Nếu một lược đồ quan hệ ở dạng chuẩn 1NF có TẤT CẢ các khóa dự tuyển đều chỉ gồm ĐÚNG 1 thuộc tính, ta kết luận chắc chắn điều gì?",
        options: [
          "Lược đồ đó chắc chắn đạt BCNF",
          "Lược đồ đó chắc chắn đạt ít nhất 2NF (vì khóa 1 cột không có tập con thực sự khác rỗng nên không thể có phụ thuộc bộ phận!)",
          "Lược đồ đó chắc chắn đạt 3NF",
          "Lược đồ đó không thể đạt 2NF"
        ],
        answer: 1,
        explain: "Mẹo cực nhanh trong phòng thi! Khóa chỉ có 1 cột thì làm gì có 'một phần khóa' để vi phạm 2NF — nên qua ngay 2NF, em chỉ cần kiểm tra 3NF và BCNF thôi!"
      },
      {
        unit: "Mục 2 · Mẹo 10 giây — Quan hệ 2 thuộc tính",
        question: "Mọi lược đồ quan hệ R(A, B) ở dạng chuẩn 1NF mà chỉ gồm đúng 2 thuộc tính thì luôn đạt tối thiểu dạng chuẩn nào (với mọi tập phụ thuộc hàm F)?",
        options: [
          "Chỉ chắc chắn đạt 1NF",
          "Chỉ chắc chắn đạt 2NF",
          "Chỉ chắc chắn đạt 3NF",
          "Luôn đạt BCNF!"
        ],
        answer: 3,
        explain: "Đúng tuyệt đối! Với 2 cột A và B, mọi PTH không tầm thường chỉ có thể là A → B hoặc B → A; hễ cái nào có mặt thì vế trái của nó lập tức là khóa của R ⇒ vế trái luôn là siêu khóa ⇒ luôn đạt BCNF!"
      },
      {
        unit: "Mục 3 · Điều kiện Kết nối không mất thông tin (Lossless Join)",
        question: "Khi tách lược đồ quan hệ R thành hai lược đồ con R1 và R2 (với R1 ∪ R2 = R), điều kiện nào đảm bảo phép tách là KẾT NỐI KHÔNG MẤT THÔNG TIN (không sinh ra bộ giả khi nối lại)?",
        options: [
          "R1 ∩ R2 = ∅ (không có cột chung nào)",
          "Chỉ cần R1 ∩ R2 ≠ ∅ (có ít nhất 1 cột chung bất kỳ là đủ)",
          "(R1 ∩ R2) → R1 HOẶC (R1 ∩ R2) → R2 suy diễn được từ F⁺ (tức phần giao chung phải là siêu khóa của ít nhất một trong hai bảng con)",
          "Cả R1 và R2 phải có cùng số lượng thuộc tính"
        ],
        answer: 2,
        explain: "Chuẩn Định lý Heath (Slide 59 & 69 Chương 4)! Ví dụ Slide 59 tách bừa theo cột chung Diadiem (không là khóa của bên nào) sẽ đẻ ra hàng loạt bộ giả sai sự thật khi nối lại!"
      },
      {
        unit: "Mục 3 · So sánh 3NF vs BCNF & Phi chuẩn hóa (Denormalization)",
        question: "Nhận định nào sau đây ĐÚNG khi so sánh tách về 3NF, tách về BCNF và Phi chuẩn hóa trong thực tế?",
        options: [
          "Tách về BCNF luôn đảm bảo đồng thời cả Kết nối không mất thông tin và Bảo toàn phụ thuộc hàm",
          "Tách về 3NF luôn đảm bảo cả Kết nối không mất thông tin VÀ Bảo toàn phụ thuộc hàm; tách về BCNF luôn không mất thông tin nhưng có thể mất bảo toàn PTH; còn Phi chuẩn hóa là chấp nhận dư thừa nhẹ để giảm JOIN và tăng tốc độ đọc",
          "Mọi lược đồ đạt 3NF thì chắc chắn đạt BCNF",
          "Phi chuẩn hóa giúp loại bỏ hoàn toàn các dị thường sửa, xóa, chèn"
        ],
        answer: 1,
        explain: "Ôn trọn ý kết thúc Chương 4 rồi em! Thuộc lòng 3 câu này là ăn chắc toàn bộ câu hỏi lý thuyết tổng kết chuẩn hóa trong đề thi UET."
      }
    ]
  }
];
