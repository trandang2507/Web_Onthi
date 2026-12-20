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
          <div class="table-wrap" style="margin:0.5rem 0 0;">
            <table class="uet-table" style="font-size:0.86rem;">
              <thead><tr><th><u>Masv</u> (Thuộc tính 1)</th><th>Ho (Thuộc tính 2)</th><th>Ten (Thuộc tính 3)</th><th>Diem (Miền: 0..10)</th></tr></thead>
              <tbody>
                <tr><td>T1</td><td>Trần</td><td>An</td><td>8.5 &nbsp;<em>← Đây là 1 Bộ (t1), có t1[Ten] = 'An'</em></td></tr>
                <tr><td>T2</td><td>Lê</td><td>Bình</td><td>9.0 &nbsp;<em>← Bảng có 4 cột (bậc = 4), 2 dòng (thể hiện r)</em></td></tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <div class="lesson-section">
        <h3>2. 4 đặc trưng "bất di bất dịch" của một quan hệ (Cực hay hỏi Đúng/Sai!)</h3>
        <ol>
          <li><strong>Thứ tự các dòng (bộ) KHÔNG quan trọng:</strong> Em xếp bạn An lên dòng 1 hay dòng 5 thì vẫn là lớp đó.</li>
          <li><strong>Thứ tự các giá trị TRONG MỘT BỘ LÀ QUAN TRỌNG:</strong> <code class="inline-code">&lt;Nam, 40000&gt;</code> khác hoàn toàn <code class="inline-code">&lt;40000, Nam&gt;</code> (lẫn cột Giới tính với cột Lương là sai!).</li>
          <li><strong>Mỗi ô chỉ chứa 1 giá trị nguyên tố (đơn) hoặc NULL:</strong> Không được nhét 1 danh sách/mảng như <code class="inline-code">["Cử nhân", "Thạc sĩ"]</code> vào chung 1 ô!</li>
          <li><strong>KHÔNG có hai dòng nào trùng y hệt nhau:</strong> Vì quan hệ là một <em>tập hợp (set)</em> các bộ — ví dụ không được có 2 dòng cùng ghi hệt nhau <code class="inline-code">&lt;T1, Trần, An, 8.5&gt;</code> trong cùng bảng.</li>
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
            <li><strong>Khóa ngoại ĐƯỢC PHÉP nhận giá trị NULL</strong> (trừ khi nó đồng thời nằm trong Khóa chính!). <em>Ví dụ:</em> Giám đốc <code class="inline-code">('NV01', 'An', MA_NQL = NULL)</code> không có sếp trên nên khóa ngoại <code class="inline-code">MA_NQL</code> bằng <code class="inline-code">NULL</code> hoàn toàn hợp lệ!</li>
            <li>Một thuộc tính <strong>vừa có thể tham gia khóa chính, vừa là khóa ngoại</strong> (<em>ví dụ:</em> <code class="inline-code">SV_DIEM(<u>Masv, Mamon</u>, Diem)</code> có cả <code class="inline-code">Masv</code> và <code class="inline-code">Mamon</code> vừa là PK vừa là FK).</li>
            <li>Khóa ngoại <strong>có thể tham chiếu đến chính khóa chính của CÙNG bảng đó</strong> (<em>ví dụ:</em> <code class="inline-code">NHANVIEN.MA_NQL → NHANVIEN.MANV</code>), và <strong>nhiều FK có thể trỏ tới cùng 1 PK</strong> dù <strong>khác tên cột</strong> (<em>ví dụ:</em> <code class="inline-code">PHONGBAN.TRPHG</code> và <code class="inline-code">PHANCONG.MA_NVIEN</code> đều trỏ về <code class="inline-code">NHANVIEN.MANV</code>, chỉ cần cùng kiểu/miền giá trị!).</li>
          </ol>
        </div>

        <div class="callout callout-def">
          <div class="callout-title">📐 Ký hiệu hình thức hay gặp trong Trắc nghiệm (Slide 12–17, 23 Chương 3.1)</div>
          <ul style="margin:0.25rem 0 0;">
            <li>Lược đồ có ràng buộc ký hiệu <code class="inline-code">R(Ω, F)</code>. <em>Ví dụ:</em> <code class="inline-code">Ω = {Masv, Ten, Diem}</code>, <code class="inline-code">F = {Masv là PK, 0 ≤ Diem ≤ 10}</code>; giá trị cột <code class="inline-code">Ten</code> của dòng <code class="inline-code">t1</code> viết <code class="inline-code">t1.Ten</code> hoặc <code class="inline-code">t1[Ten] = 'An'</code>.</li>
            <li>Một trạng thái <code class="inline-code">r(R)</code> là <strong>tập con</strong> của tích Đề-các các miền giá trị: <code class="inline-code">r(R) ⊆ D<sub>1</sub> × D<sub>2</sub> × ... × D<sub>n</sub></code>. <em>Ví dụ:</em> nếu <code class="inline-code">Dom(GT) = {Nam, Nu}</code>, <code class="inline-code">Dom(Lop) = {K68, K69}</code> thì 1 bảng chỉ chứa vài cặp hợp lệ như <code class="inline-code">{(Nam, K68), (Nu, K69)}</code> chứ không phải mọi tổ hợp, và không chấp nhận kiểu <strong>set, list, array</strong>.</li>
            <li><strong>Khóa là đặc trưng của LƯỢC ĐỒ</strong> (theo ngữ nghĩa), <strong>KHÔNG</strong> phụ thuộc 1 thể hiện cụ thể! <em>Ví dụ:</em> lớp hiện có 2 bạn tên An và Bình (không trùng tên), nhưng <code class="inline-code">Ten</code> vẫn <strong>KHÔNG</strong> phải khóa vì mai tuyển thêm 1 bạn tên An nữa là trùng ngay!</li>
          </ul>
        </div>
      </div>
    `,
    minichecks: [
      {
        unit: "Mục 1 · Khái niệm Quan hệ, Cấp & Thể hiện",
        question: "Cho bảng SINHVIEN(Masv, Ho, Dem, Ten, Ngaysinh, Gioitinh, Malop) hiện đang lưu 40 dòng sinh viên. Cấp (bậc) của quan hệ này là bao nhiêu?",
        options: [
          "40 (bằng số dòng dữ liệu hiện tại)",
          "47 (bằng tổng số dòng và số cột)",
          "1 (bằng số lược đồ quan hệ)",
          "7 (bằng số thuộc tính của bảng)"
        ],
        answer: 3,
        explain: "Chuẩn rồi! Cấp/Bậc (Degree) của quan hệ là SỐ LƯỢNG CỘT (thuộc tính) của bảng = 7. Còn 40 là số lượng bộ (lực lượng / cardinality) của thể hiện tại thời điểm hiện tại."
      },
      {
        unit: "Mục 1 · Ký hiệu hình thức r(R) & Miền giá trị",
        question: "Theo định nghĩa hình thức của mô hình quan hệ (Slide 12–17 Chương 3.1), phát biểu nào sau đây ĐÚNG?",
        options: [
          "Một trạng thái r(R) là tập con của tích Đề-các D1 × D2 × ... × Dn, không chứa kiểu set/list/array",
          "Một trạng thái r(R) luôn bằng toàn bộ tích Đề-các D1 × D2 × ... × Dn và cho phép lưu kiểu mảng",
          "Lược đồ quan hệ R(Ω, F) tự động thay đổi mỗi lần ta thêm mới hoặc xóa bớt một bộ dữ liệu",
          "Khóa của một lược đồ quan hệ được xác định trực tiếp từ dữ liệu mẫu của thể hiện hiện tại"
        ],
        answer: 0,
        explain: "Chính xác! Trạng thái r(R) ⊆ D1 × ... × Dn, mỗi ô chỉ chứa 1 giá trị nguyên tố (không dùng set/list/array). Lược đồ là khung cố định và khóa phụ thuộc ngữ nghĩa lược đồ, không phụ thuộc 1 thể hiện."
      },
      {
        unit: "Mục 2 · 4 Đặc trưng của quan hệ",
        question: "Trong 4 đặc trưng bất di bất dịch của một quan hệ, nhận định nào sau đây là ĐÚNG?",
        options: [
          "Thứ tự các dòng là quan trọng, còn thứ tự các giá trị trong mỗi bộ thì không quan trọng",
          "Một quan hệ được phép chứa hai bộ trùng hệt nhau nếu chúng nằm ở hai dòng khác nhau",
          "Thứ tự các dòng không quan trọng, nhưng thứ tự các giá trị trong mỗi bộ lại quan trọng",
          "Mỗi ô dữ liệu phải là giá trị nguyên tố và tuyệt đối không được nhận giá trị NULL"
        ],
        answer: 2,
        explain: "Nhớ kỹ nhé em: đổi vị trí 2 dòng thì vẫn là cùng 1 tập hợp (không sao), nhưng tráo vị trí giá trị <Nam, 40000> thành <40000, Nam> trong 1 bộ là sai cột ngay! Và giá trị NULL vẫn được phép ở các cột không phải khóa chính."
      },
      {
        unit: "Mục 3 · 4 Loại ràng buộc toàn vẹn",
        question: "Trong bảng SV_DIEM(<u>Masv, Mamon</u>, Diem), thao tác INSERT(SV_DIEM; 'T4', 'Int1007', 6.0) bị báo lỗi vì vi phạm ràng buộc nào? (Biết bảng MONHOC chỉ có Int1001, Int1002, Int1003)",
        options: [
          "Ràng buộc miền giá trị (Domain constraint)",
          "Ràng buộc toàn vẹn thực thể (Entity integrity)",
          "Ràng buộc khóa duy nhất (Key constraint)",
          "Ràng buộc toàn vẹn tham chiếu (Referential integrity)"
        ],
        answer: 3,
        explain: "Chuẩn luôn em! 'Int1007' là giá trị khóa ngoại Mamon, mà bảng cha MONHOC chưa hề có mã 'Int1007' nên vi phạm Ràng buộc toàn vẹn tham chiếu (Slide 9 Chương 3.2)."
      },
      {
        unit: "Mục 3 · Siêu khóa — Khóa dự tuyển — Khóa chính",
        question: "Trong bảng NHANVIEN(MANV, CCCD, TENNV, PHG) biết MANV và CCCD đều duy nhất cho mỗi nhân viên. Tập thuộc tính {MANV, TENNV} được gọi là gì?",
        options: [
          "Khóa chính phức hợp của quan hệ",
          "Siêu khóa nhưng không phải khóa dự tuyển",
          "Khóa dự tuyển tối thiểu của quan hệ",
          "Tập thuộc tính không phải siêu khóa"
        ],
        answer: 1,
        explain: "Tuyệt vời! Khóa dự tuyển phải là siêu khóa TỐI THIỂU (không chứa cột thừa). Ở đây {MANV} và {CCCD} mới là khóa dự tuyển; còn {MANV, TENNV} có thừa TENNV nên chỉ là siêu khóa chứ không phải khóa dự tuyển."
      },
      {
        unit: "Mục 3 · 3 Cạm bẫy về Khóa ngoại (FK)",
        question: "Nhận định nào sau đây ĐÚNG về Khóa ngoại (Foreign Key) trong mô hình quan hệ?",
        options: [
          "Khóa ngoại luôn bắt buộc phải đặt cùng tên cột với khóa chính mà nó tham chiếu",
          "Khóa ngoại trong mọi trường hợp đều không được phép nhận giá trị NULL",
          "Một cột không thể vừa là khóa ngoại vừa tham gia vào khóa chính của cùng bảng",
          "Khóa ngoại được phép khác tên cột với khóa chính và có thể tự trỏ cùng bảng"
        ],
        answer: 3,
        explain: "Đúng cả 3 cạm bẫy kinh điển của UET! Khóa ngoại chỉ cần cùng miền giá trị (không bắt buộc cùng tên), được phép NULL nếu không nằm trong PK, có thể tự trỏ cùng bảng (MA_NQL → MANV), và có thể vừa là PK vừa là FK."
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
          Mỗi thực thể mạnh → <strong>1 bảng</strong> cùng tên, mang theo các thuộc tính đơn. Thuộc tính phức hợp tách thành cột đơn; <strong>chưa lấy</strong> thuộc tính đa trị.<br/>
          <em>Ví dụ:</em> Thực thể <code class="inline-code">NHANVIEN</code> có khóa <code class="inline-code">MANV</code> và thuộc tính phức hợp <code class="inline-code">Hoten(Ho, Dem, Ten)</code> → <code class="inline-code">NHANVIEN(<span class="pk">MANV</span>, Ho, Dem, Ten, Luong)</code>.
        </div>
        <div class="step-box">
          <span class="step-num">Bước 2</span> <strong>Thực thể yếu (hình chữ nhật nét đôi, ví dụ THANNHAN):</strong><br/>
          Tạo <strong>1 bảng</strong> cùng tên → mượn thêm <strong>khóa chính của thực thể mạnh xác định nó</strong> → Khóa chính của bảng yếu = <strong>(Khóa cha + Khóa cục bộ)</strong>.<br/>
          <em>Ví dụ:</em> <code class="inline-code">THANNHAN(<span class="pk">MANV, TENTN</span>, GT, NS, QUANHE)</code>.
        </div>
        <div class="step-box">
          <span class="step-num">Bước 3</span> <strong>Mối liên kết (hình thoi):</strong>
          <ul>
            <li><strong>Liên kết 1 : 1</strong> → KHÔNG tạo bảng mới. Đem khóa chính của bảng này bỏ sang bảng kia làm khóa ngoại (ưu tiên bỏ sang bên tham gia toàn bộ <code class="inline-code">(1,1)</code> để ít bị NULL!) + thuộc tính liên kết.<br/>
            <em>Ví dụ:</em> <code class="inline-code">NHANVIEN</code> làm trưởng phòng <code class="inline-code">PHONGBAN</code> (mỗi phòng <strong>bắt buộc</strong> có 1 trưởng phòng, còn không phải NV nào cũng làm trưởng phòng) → bỏ <code class="inline-code">TRPHG</code> và <code class="inline-code">NGAYNHANCHUC</code> sang <code class="inline-code">PHONGBAN(<span class="pk">MAPHG</span>, TENPHG, <span class="fk">TRPHG</span>, NGAYNHANCHUC)</code>!</li>
            <li><strong>Liên kết 1 : N</strong> → KHÔNG tạo bảng mới. Nhớ câu thần chú của cô: <strong>"Bỏ khóa bên 1 sang bên Nhiều (N)"</strong>! <em>Ví dụ:</em> 1 Phòng ban có N Nhân viên → nhét <code class="inline-code">MAPHG</code> sang bảng <code class="inline-code">NHANVIEN(<span class="pk">MANV</span>, TENNV, <span class="fk">MAPHG</span>)</code>.</li>
            <li><strong>Liên kết N : M</strong> → <strong>BẮT BUỘC tạo 1 bảng mới!</strong> Khóa chính là <strong>cặp khóa chính của 2 bảng</strong> + thuộc tính riêng của liên kết. <em>Ví dụ:</em> <code class="inline-code">PHANCONG(<span class="pk">MANV, MADA</span>, THOIGIAN)</code>.</li>
          </ul>
        </div>
        <div class="step-box">
          <span class="step-num">Bước 4</span> <strong>Thuộc tính đa trị (hình bầu dục nét đôi, ví dụ BANGCAP, DIADIEM):</strong><br/>
          <strong>BẮT BUỘC tạo 1 bảng mới!</strong> Gồm (Khóa chính bảng gốc + Thuộc tính đa trị), cả hai hợp lại thành Khóa chính.<br/>
          <em>Ví dụ:</em> <code class="inline-code">BANGCAP(<span class="pk">MANV, BANGCAP</span>)</code> (1 NV có 2 bằng thì lưu 2 dòng: <code class="inline-code">(NV1, 'Cử nhân')</code>, <code class="inline-code">(NV1, 'Thạc sĩ')</code>).
        </div>
        <div class="step-box">
          <span class="step-num">Bước 5</span> <strong>Liên kết đa ngôi (từ 3 thực thể trở lên nối vào 1 hình thoi):</strong><br/>
          <strong>Tạo 1 bảng mới!</strong> Gồm khóa chính của TẤT CẢ các thực thể tham gia + thuộc tính liên kết.<br/>
          <em>Ví dụ:</em> <code class="inline-code">CUNGCAP(<span class="pk">MANCC, MATB, MADA</span>, SOLUONG)</code>.
        </div>

        <div class="callout callout-tip">
          <div class="callout-title">⚡ Công thức nhẩm nhanh số quan hệ trong trắc nghiệm UET</div>
          <p style="margin:0;"><strong>Tổng số quan hệ = (Số thực thể mạnh + Số thực thể yếu) + (Số liên kết N:M) + (Số thuộc tính đa trị) + (Số liên kết đa ngôi)</strong>.<br/>
          <em>Ví dụ (câu 12đ UET):</em> 5 thực thể mạnh + 2 liên kết 1:N (0 bảng mới) + 2 liên kết M:N (+2 bảng) = <strong>5 + 0 + 2 = 7 quan hệ</strong>!</p>
        </div>
      </div>

      <div class="lesson-section">
        <h3>2. Chuyển đổi EER (Chuyên biệt hóa 8A–8D &amp; Kiểu Union)</h3>
        <div class="callout callout-analogy">
          <div class="callout-title">💡 Trước tiên, dịch nhanh 4 từ tiếng Anh hay làm hoa mắt!</div>
          <p style="margin:0 0 0.4rem;">Giả sử công ty có lớp cha <strong>NHANVIEN(<span class="pk">MaNV</span>, Ten, Luong)</strong> chia thành 3 lớp con: <strong>THUKY(TocDoGo)</strong>, <strong>KYSU(ChuyenNganh)</strong> và <strong>KTV(BacTho)</strong>:</p>
          <ul style="margin:0;">
            <li><strong>Total (Toàn bộ — 2 nét nối):</strong> MỌI nhân viên đều <em>bắt buộc</em> phải là Thư ký, Kỹ sư hoặc KTV (không có nhân viên nào đứng ngoài).</li>
            <li><strong>Partial (Bộ phận — 1 nét nối):</strong> Có nhân viên chỉ là <code class="inline-code">NHANVIEN</code> thôi chứ <em>không thuộc lớp con nào</em> (ví dụ <strong>NV4 — Bác Dũng</strong> làm bảo vệ, không phải Thư ký, Kỹ sư hay KTV!).</li>
            <li><strong>Disjoint (d — Rời nhau):</strong> Mỗi người chỉ được làm <em>tối đa 1 nghề</em> (đã là Thư ký thì không kiêm Kỹ sư).</li>
            <li><strong>Overlapping (o — Giao nhau):</strong> Một người có thể <em>kiêm nhiều vai trò</em> (ví dụ <strong>NV3 — Chi</strong> vừa là Thư ký gõ 90 từ/phút, vừa là Kỹ sư CNTT!).</li>
          </ul>
        </div>

        <p>Trong bài thi UET rất hay hỏi chọn phương án <strong>8A, 8B, 8C, 8D</strong> (Slide 44–49 Chương 3.1). Em đọc bảng tóm tắt rồi xem ngay <strong>ví dụ 4 nhân viên</strong> ngay bên dưới là hiểu 100%:</p>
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
                <td>Gộp tất vào 1 bảng, mỗi lớp con thêm 1 cột cờ <code class="inline-code">La_TK, La_KS...</code></td>
                <td>Dùng cho <strong>Overlapping (o)</strong> (1 người có thể kiêm nhiều vai trò).</td>
                <td>Sinh rất nhiều giá trị <code class="inline-code">NULL</code> giống 8C.</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div class="step-box">
          <strong>🔎 Nhìn tận mắt 4 cách 8A, 8B, 8C, 8D trên cùng 4 nhân viên thật:</strong><br/>
          <em>Dữ liệu gốc:</em> <strong>NV1 An</strong> (Thư ký, 80 từ/phút, lương 12tr) · <strong>NV2 Bình</strong> (Kỹ sư CNTT, lương 20tr) · <strong>NV3 Chi</strong> (kiêm cả Thư ký 90 từ/phút lẫn Kỹ sư AI, lương 25tr) · <strong>NV4 Dũng</strong> (chỉ là nhân viên thường, lương 10tr).

          <p style="margin:0.7rem 0 0.25rem;"><span class="step-num">Cách 8A</span> <strong>Giữ bảng Cha + lập bảng từng Con</strong> (An toàn nhất — chạy được cho cả 4 người!):</p>
          <div class="ex-row">
            <div class="ex-card ex-ok">
              <div class="ex-card-title">NHANVIEN (Bảng cha) <span class="ex-meta">4 dòng</span></div>
              <table class="ex-tbl">
                <thead><tr><th><u>MaNV</u></th><th>Ten</th><th>Luong</th></tr></thead>
                <tbody>
                  <tr><td>NV1</td><td>An</td><td>12tr</td></tr>
                  <tr><td>NV2</td><td>Bình</td><td>20tr</td></tr>
                  <tr class="row-ok"><td><strong>NV3</strong></td><td><strong>Chi</strong></td><td>25tr</td></tr>
                  <tr class="row-ok"><td><strong>NV4</strong></td><td><strong>Dũng</strong></td><td>10tr</td></tr>
                </tbody>
              </table>
            </div>
            <div class="ex-card">
              <div class="ex-card-title">THUKY (Bảng con 1)</div>
              <table class="ex-tbl">
                <thead><tr><th><u>MaNV</u> (FK)</th><th>TocDoGo</th></tr></thead>
                <tbody>
                  <tr><td>NV1</td><td>80</td></tr>
                  <tr class="row-ok"><td><strong>NV3</strong></td><td>90</td></tr>
                </tbody>
              </table>
            </div>
            <div class="ex-card">
              <div class="ex-card-title">KYSU (Bảng con 2)</div>
              <table class="ex-tbl">
                <thead><tr><th><u>MaNV</u> (FK)</th><th>ChuyenNganh</th></tr></thead>
                <tbody>
                  <tr><td>NV2</td><td>CNTT</td></tr>
                  <tr class="row-ok"><td><strong>NV3</strong></td><td>AI</td></tr>
                </tbody>
              </table>
            </div>
          </div>
          <p style="margin:0 0 0.65rem;font-size:0.9rem;color:var(--text-secondary);">👉 Thấy ngay: <strong>NV4 Dũng (Partial)</strong> vẫn nằm yên trong NHANVIEN không bị mất; <strong>NV3 Chi (Overlapping)</strong> xuất hiện ở cả 2 bảng con mà KHÔNG bị lặp lại Tên hay Lương!</p>

          <p style="margin:0.65rem 0 0.25rem;"><span class="step-num">Cách 8B</span> <strong>Bỏ bảng Cha, chỉ giữ bảng các Con</strong> (Mỗi bảng con phải chép lại <code class="inline-code">Ten, Luong</code>):</p>
          <div class="ex-row">
            <div class="ex-card ex-warn">
              <div class="ex-card-title">THUKY</div>
              <table class="ex-tbl">
                <thead><tr><th><u>MaNV</u></th><th>Ten</th><th>Luong</th><th>TocDoGo</th></tr></thead>
                <tbody>
                  <tr><td>NV1</td><td>An</td><td>12tr</td><td>80</td></tr>
                  <tr><td>NV3</td><td class="cell-dup">Chi</td><td class="cell-dup">25tr</td><td>90</td></tr>
                </tbody>
              </table>
            </div>
            <div class="ex-card ex-warn">
              <div class="ex-card-title">KYSU</div>
              <table class="ex-tbl">
                <thead><tr><th><u>MaNV</u></th><th>Ten</th><th>Luong</th><th>ChuyenNganh</th></tr></thead>
                <tbody>
                  <tr><td>NV2</td><td>Bình</td><td>20tr</td><td>CNTT</td></tr>
                  <tr><td>NV3</td><td class="cell-dup">Chi</td><td class="cell-dup">25tr</td><td>AI</td></tr>
                </tbody>
              </table>
            </div>
            <div class="ex-card ex-err" style="align-self:center;">
              <div class="ex-card-title">❌ Mất dữ liệu Partial!</div>
              <p class="ex-note" style="color:var(--err-text);margin:0;">Bác <strong>NV4 Dũng</strong> không phải Thư ký hay Kỹ sư → <strong>biến mất khỏi cả 2 bảng!</strong></p>
            </div>
          </div>
          <p style="margin:0 0 0.65rem;font-size:0.9rem;color:var(--err-text);">⚠️ <strong>Kết luận:</strong> 8B <strong>CẤM</strong> dùng cho Partial (mất NV4) và gây <strong>lặp dữ liệu</strong> (tô vàng Chi, 25tr) nếu Overlapping!</p>

          <p style="margin:0.65rem 0 0.25rem;"><span class="step-num">Cách 8C</span> <strong>Gộp tất vào 1 bảng + thêm 1 cột <code class="inline-code">Loai</code></strong> (Chỉ dùng khi Disjoint — mỗi người 1 nghề):</p>
          <div class="table-wrap" style="margin:0.35rem 0;">
            <table class="uet-table" style="font-size:0.85rem;">
              <thead>
                <tr><th><u>MaNV</u></th><th>Ten</th><th>Luong</th><th>Loai</th><th>TocDoGo</th><th>ChuyenNganh</th></tr>
              </thead>
              <tbody>
                <tr><td>NV1</td><td>An</td><td>12tr</td><td>'THUKY'</td><td>80</td><td><span style="color:var(--uet-red);font-weight:700;">NULL</span></td></tr>
                <tr><td>NV2</td><td>Bình</td><td>20tr</td><td>'KYSU'</td><td><span style="color:var(--uet-red);font-weight:700;">NULL</span></td><td>CNTT</td></tr>
                <tr><td>NV4</td><td>Dũng</td><td>10tr</td><td><span style="color:var(--uet-red);font-weight:700;">NULL</span></td><td><span style="color:var(--uet-red);font-weight:700;">NULL</span></td><td><span style="color:var(--uet-red);font-weight:700;">NULL</span></td></tr>
              </tbody>
            </table>
          </div>
          <p style="margin:0 0 0.65rem;font-size:0.9rem;color:var(--text-secondary);">👉 Nhìn vào bảng trên em hiểu ngay 2 điểm: (1) Thư ký không có Chuyên ngành, Kỹ sư không có Tốc độ gõ nên đẻ ra đầy ô <strong>NULL</strong>; (2) Chị <strong>NV3 Chi</strong> kiêm 2 nghề nên cột <code class="inline-code">Loai</code> không ghi nổi cả 2 giá trị cùng lúc ⇒ 8C chỉ chịu được <strong>Disjoint</strong>!</p>

          <p style="margin:0.65rem 0 0.25rem;"><span class="step-num">Cách 8D</span> <strong>Gộp tất vào 1 bảng + thêm nhiều cột cờ 0/1</strong> (Cân được chị Chi Overlapping!):</p>
          <div class="table-wrap" style="margin:0.35rem 0;">
            <table class="uet-table" style="font-size:0.85rem;">
              <thead>
                <tr><th><u>MaNV</u></th><th>Ten</th><th>Luong</th><th>La_TK</th><th>TocDoGo</th><th>La_KS</th><th>ChuyenNganh</th></tr>
              </thead>
              <tbody>
                <tr><td>NV1</td><td>An</td><td>12tr</td><td><strong>1</strong></td><td>80</td><td>0</td><td><span style="color:var(--uet-red);font-weight:700;">NULL</span></td></tr>
                <tr><td>NV2</td><td>Bình</td><td>20tr</td><td>0</td><td><span style="color:var(--uet-red);font-weight:700;">NULL</span></td><td><strong>1</strong></td><td>CNTT</td></tr>
                <tr style="background:#ECFDF5;"><td><strong>NV3</strong></td><td><strong>Chi</strong></td><td>25tr</td><td><strong>1</strong></td><td>90</td><td><strong>1</strong></td><td>AI</td></tr>
                <tr><td>NV4</td><td>Dũng</td><td>10tr</td><td>0</td><td><span style="color:var(--uet-red);font-weight:700;">NULL</span></td><td>0</td><td><span style="color:var(--uet-red);font-weight:700;">NULL</span></td></tr>
              </tbody>
            </table>
          </div>
          <p style="margin:0;font-size:0.9rem;color:var(--ok-text);">✓ Nhờ tách thành 2 cột cờ <code class="inline-code">La_TK</code> và <code class="inline-code">La_KS</code>, chị <strong>NV3 Chi</strong> bật đồng thời cả hai cờ = 1 ngon lành (xử lý được Overlapping lẫn Partial — chỉ có nhược điểm vẫn sinh nhiều NULL ở các người khác!).</p>
        </div>

        <div class="callout callout-def">
          <div class="callout-title">📌 Ví dụ trực quan cho Kiểu Union (vòng tròn chữ U — CHUSOHUU sở hữu Ô TÔ)</div>
          <p style="margin:0 0 0.5rem;">Một chiếc ô tô có thể do <strong>NGUOI</strong> (khóa <code class="inline-code">CMND</code>), <strong>CONGTY</strong> (khóa <code class="inline-code">MaCT</code>) hoặc <strong>NGANHANG</strong> (khóa <code class="inline-code">MaNH</code>) sở hữu. Vì 3 bảng có 3 kiểu khóa chính <em>khác hẳn nhau</em>, bảng xe không thể tạo 1 khóa ngoại trỏ vào cả 3 bảng cùng lúc được!</p>
          <p style="margin:0 0 0.45rem;">👉 <strong>Giải pháp siêu thông minh (Khóa thay thế — Surrogate key):</strong> Tạo bảng trung gian <code class="inline-code">CHUSOHUU(<span class="pk">MaCSH</span>)</code> cấp cho mỗi chủ sở hữu một "số thẻ chung" <code class="inline-code">MaCSH</code>, rồi gắn <code class="inline-code">MaCSH</code> làm khóa ngoại vào cả 3 bảng cha:</p>
          <div class="ex-row">
            <div class="ex-card ex-ok">
              <div class="ex-card-title">CHUSOHUU (Khóa thay thế)</div>
              <table class="ex-tbl">
                <thead><tr><th><u>MaCSH</u></th></tr></thead>
                <tbody>
                  <tr><td class="cell-hi">CSH1</td></tr>
                  <tr><td class="cell-hi">CSH2</td></tr>
                  <tr><td class="cell-hi">CSH3</td></tr>
                </tbody>
              </table>
            </div>
            <div class="ex-card">
              <div class="ex-card-title">NGUOI</div>
              <table class="ex-tbl">
                <thead><tr><th><u>CMND</u></th><th>Ten</th><th>MaCSH (FK)</th></tr></thead>
                <tbody><tr><td>001204...</td><td>Trần An</td><td class="cell-hi">CSH1</td></tr></tbody>
              </table>
            </div>
            <div class="ex-card">
              <div class="ex-card-title">CONGTY</div>
              <table class="ex-tbl">
                <thead><tr><th><u>MaCT</u></th><th>TenCT</th><th>MaCSH (FK)</th></tr></thead>
                <tbody><tr><td>CT09</td><td>FPT</td><td class="cell-hi">CSH2</td></tr></tbody>
              </table>
            </div>
            <div class="ex-card">
              <div class="ex-card-title">NGANHANG</div>
              <table class="ex-tbl">
                <thead><tr><th><u>MaNH</u></th><th>TenNH</th><th>MaCSH (FK)</th></tr></thead>
                <tbody><tr><td>NH05</td><td>VCB</td><td class="cell-hi">CSH3</td></tr></tbody>
              </table>
            </div>
            <div class="ex-card">
              <div class="ex-card-title">SOHUU_XE</div>
              <table class="ex-tbl">
                <thead><tr><th><u>MaCSH</u></th><th><u>BienSoXe</u></th></tr></thead>
                <tbody>
                  <tr><td class="cell-hi">CSH1</td><td>30A-123.45</td></tr>
                  <tr><td class="cell-hi">CSH2</td><td>30E-999.88</td></tr>
                </tbody>
              </table>
            </div>
          </div>
          <p style="margin:0;font-size:0.9rem;">Thấy gọn chưa em? Từ giờ bảng <code class="inline-code">SOHUU_XE</code> chỉ cần trỏ tới đúng 1 mã <code class="inline-code">MaCSH</code> duy nhất là biết xe thuộc về người, công ty hay ngân hàng! <em>(Còn nếu các lớp cha vốn đã dùng chung 1 khóa rồi thì không cần chế khóa thay thế nữa).</em></p>
        </div>
      </div>
    `,
    minichecks: [
      {
        unit: "Mục 1 · Công thức đếm số bảng ER → QH",
        question: "Một lược đồ ER có 5 kiểu thực thể mạnh, 2 liên kết 1-N, 2 liên kết M-N (không có thuộc tính đa trị). Khi chuyển sang lược đồ quan hệ chuẩn sẽ có bao nhiêu quan hệ?",
        options: [
          "5 quan hệ",
          "6 quan hệ",
          "7 quan hệ",
          "9 quan hệ"
        ],
        answer: 2,
        explain: "Đúng rồi! 5 thực thể mạnh thành 5 bảng + 2 liên kết M-N sinh thêm 2 bảng = 7 bảng. Hai liên kết 1-N chỉ kéo khóa ngoại sang bên N nên không tạo bảng mới. (Đây chính là câu 12 điểm đề thi UET đấy em!)"
      },
      {
        unit: "Mục 1 · Thực thể yếu & Liên kết 1:N",
        question: "Khi chuyển thực thể yếu THANNHAN (khóa cục bộ TENTN, xác định bởi NHANVIEN(MANV)) và liên kết 1:N từ PHONGBAN(MAPHG) sang NHANVIEN, cách làm nào ĐÚNG?",
        options: [
          "THANNHAN có khóa chính (MANV, TENTN); đưa MAPHG làm khóa ngoại ở NHANVIEN",
          "THANNHAN có khóa chính TENTN; đưa MANV làm khóa ngoại ở bảng PHONGBAN",
          "THANNHAN có khóa chính (MANV, TENTN); tạo bảng riêng cho liên kết 1:N",
          "Gộp THANNHAN vào bảng NHANVIEN; đưa MAPHG làm khóa ngoại ở PHONGBAN"
        ],
        answer: 0,
        explain: "Chuẩn 100%! Thực thể yếu luôn ghép (Khóa cha + Khóa cục bộ) làm khóa chính; còn liên kết 1:N cứ nhớ thần chú 'bỏ khóa bên 1 sang bên Nhiều (N)'!"
      },
      {
        unit: "Mục 1 · Thuộc tính phức hợp & Thuộc tính đa trị",
        question: "Thực thể NHANVIEN(MANV) có thuộc tính phức hợp Hoten(Ho, Dem, Ten) và thuộc tính đa trị BANGCAP. Khi chuyển sang lược đồ quan hệ ta xử lý thế nào?",
        options: [
          "Tách cả Hoten và BANGCAP thành hai bảng riêng biệt có khóa ngoại MANV",
          "Giữ cả Hoten và BANGCAP làm hai cột đơn trực tiếp trong bảng NHANVIEN",
          "Tách Hoten thành bảng riêng, còn BANGCAP gộp thành chuỗi trong NHANVIEN",
          "Tách cột Ho, Dem, Ten trong NHANVIEN; lập bảng BANGCAP(<u>MANV, BANGCAP</u>)"
        ],
        answer: 3,
        explain: "Nhớ phân biệt rõ nhé em: thuộc tính PHỨC HỢP chỉ tách thành các cột đơn ngay trong bảng gốc; còn thuộc tính ĐA TRỊ mới bắt buộc tách thành 1 bảng mới với khóa chính (PK gốc, giá trị đa trị)!"
      },
      {
        unit: "Mục 1 · Liên kết đa ngôi (bậc ≥ 3)",
        question: "Một liên kết bậc 3 là CUNGCAP (có thuộc tính SoLuong) nối đồng thời 3 thực thể NCC(MaNCC), THIETBI(MaTB), DEAN(MaDA) được chuyển sang quan hệ như thế nào?",
        options: [
          "Đưa MaNCC, MaTB và SoLuong làm cột bổ sung vào bảng DEAN",
          "Tách thành 3 bảng cặp đôi NCC–THIETBI, THIETBI–DEAN và NCC–DEAN",
          "Tạo 1 bảng mới CUNGCAP(<u>MaNCC, MaTB, MaDA</u>, SoLuong) gồm cả 3 khóa",
          "Tạo 1 bảng mới chỉ cần ghép 2 khóa bất kỳ trong 3 thực thể làm PK"
        ],
        answer: 2,
        explain: "Chính xác (Bước 5)! Mọi liên kết đa ngôi (bậc ≥ 3) đều tạo thành 1 bảng mới gồm khóa chính của TẤT CẢ các thực thể tham gia + thuộc tính của liên kết."
      },
      {
        unit: "Mục 2 · Chuyển đổi EER (8A, 8B, 8C, 8D)",
        question: "Một mối quan hệ chuyên biệt hóa trong EER có ràng buộc BỘ PHẬN (Partial) và GIAO NHAU (Overlapping). Những phương án nào trong 8A–8D áp dụng được?",
        options: [
          "Phương án 8B và phương án 8C",
          "Phương án 8A và phương án 8D",
          "Phương án 8A và phương án 8C",
          "Cả bốn phương án 8A, 8B, 8C và 8D"
        ],
        answer: 1,
        explain: "Quá chuẩn! 8B đòi hỏi Total (nếu Partial sẽ mất cá thể chỉ thuộc lớp cha); 8C chỉ có 1 cột Loai nên chỉ chịu được Disjoint. Do đó với Partial + Overlapping ta chỉ dùng được 8A (luôn đúng) hoặc 8D (nhiều cột cờ boolean)!"
      },
      {
        unit: "Mục 2 · Kiểu Union (Category)",
        question: "Khi chuyển kiểu Union CHUSOHUU kế thừa từ 3 lớp cha có khóa chính KHÁC NHAU là NGUOI(CMND), CONGTY(MaCT), NGANHANG(MaNH) sang mô hình quan hệ, ta làm gì?",
        options: [
          "Tạo khóa thay thế MaCSH cho bảng CHUSOHUU rồi đưa MaCSH làm FK về 3 bảng cha",
          "Ghép cả 3 cột (CMND, MaCT, MaNH) làm khóa chính phức hợp cho bảng CHUSOHUU",
          "Gộp toàn bộ 4 thực thể NGUOI, CONGTY, NGANHANG, CHUSOHUU thành một bảng lớn",
          "Không tạo bảng CHUSOHUU mà sao chép toàn bộ cột riêng sang cả 3 bảng lớp cha"
        ],
        answer: 0,
        explain: "Đúng chuẩn Slide 53–54 Chương 3.1! Vì 3 lớp cha không chung 1 khóa nên ta tạo surrogate key MaCSH làm PK cho bảng kiểu hợp CHUSOHUU rồi đưa MaCSH làm khóa ngoại vào 3 bảng cha."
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
            <div class="ex-row">
              <div class="ex-card">
                <div class="ex-card-title">NHANVIEN <span class="ex-meta">4 dòng</span></div>
                <table class="ex-tbl">
                  <thead><tr><th>MANV</th><th>TENNV</th><th>PHG</th><th>LUONG</th></tr></thead>
                  <tbody>
                    <tr class="row-ok"><td>NV1</td><td>An</td><td class="cell-hi">4</td><td class="cell-hi">3.0tr</td></tr>
                    <tr class="row-err"><td>NV2</td><td>Bình</td><td>4</td><td>2.0tr</td></tr>
                    <tr class="row-err"><td>NV3</td><td>Chi</td><td>5</td><td>4.0tr</td></tr>
                    <tr class="row-ok"><td>NV4</td><td>Dũng</td><td class="cell-hi">4</td><td class="cell-hi">3.5tr</td></tr>
                  </tbody>
                </table>
              </div>
              <div class="ex-arrow">⇒ σ<sub>PHG=4 ∧ LUONG&gt;2.5tr</sub> ⇒</div>
              <div class="ex-card ex-ok">
                <div class="ex-card-title">Kết quả <span class="ex-meta">2 dòng · giữ đủ 4 cột</span></div>
                <table class="ex-tbl">
                  <thead><tr><th>MANV</th><th>TENNV</th><th>PHG</th><th>LUONG</th></tr></thead>
                  <tbody>
                    <tr class="row-ok"><td>NV1</td><td>An</td><td>4</td><td>3.0tr</td></tr>
                    <tr class="row-ok"><td>NV4</td><td>Dũng</td><td>4</td><td>3.5tr</td></tr>
                  </tbody>
                </table>
                <p class="ex-note">Loại Bình (lương ≤ 2.5tr) và Chi (khác phòng 4).</p>
              </div>
            </div>
            <em>Mẹo nhớ:</em> Chữ <strong>σ</strong> (sigma) nghe giống chữ <strong>S</strong>elect rows (chọn dòng). Có tính giao hoán: <code class="inline-code">σ<sub>p1</sub>(σ<sub>p2</sub>(R)) = σ<sub>p2</sub>(σ<sub>p1</sub>(R)) = σ<sub>p1 ∧ p2</sub>(R)</code>.
          </li>
          <li style="margin-top:0.75rem;"><strong>Phép Chiếu π (Projection) — CẮT DỌC (chọn cột):</strong><br/>
            Ký hiệu: <code class="inline-code">π<sub>cột1, cột2</sub>(R)</code>. Chỉ lấy những <strong>cột</strong> liệt kê, và <strong>TỰ ĐỘNG LOẠI BỎ CÁC DÒNG TRÙNG LẶP</strong>!<br/>
            <div class="ex-row">
              <div class="ex-card">
                <div class="ex-card-title">NHANVIEN <span class="ex-meta">3 dòng</span></div>
                <table class="ex-tbl">
                  <thead><tr><th>MANV</th><th>HONV</th><th>TENNV</th><th>PHG</th></tr></thead>
                  <tbody>
                    <tr><td>NV1</td><td>Lê</td><td>An</td><td class="cell-dup">4</td></tr>
                    <tr><td>NV2</td><td>Trần</td><td>Bình</td><td class="cell-dup">4</td></tr>
                    <tr><td>NV3</td><td>Nguyễn</td><td>Chi</td><td>5</td></tr>
                  </tbody>
                </table>
              </div>
              <div class="ex-arrow">⇒ π<sub>PHG</sub> ⇒</div>
              <div class="ex-card ex-ok">
                <div class="ex-card-title">Chiếu 1 cột <span class="ex-meta">chỉ còn 2 dòng!</span></div>
                <table class="ex-tbl">
                  <thead><tr><th>PHG</th></tr></thead>
                  <tbody>
                    <tr><td class="cell-hi">4</td></tr>
                    <tr><td>5</td></tr>
                  </tbody>
                </table>
                <p class="ex-note">Tự gộp 2 dòng số 4 thành 1!</p>
              </div>
              <div class="ex-arrow">⇒ π<sub>HONV,TENNV</sub>(σ<sub>PHG=4</sub>) ⇒</div>
              <div class="ex-card ex-ok">
                <div class="ex-card-title">Lồng σ rồi π <span class="ex-meta">cắt ngang → cắt dọc</span></div>
                <table class="ex-tbl">
                  <thead><tr><th>HONV</th><th>TENNV</th></tr></thead>
                  <tbody>
                    <tr><td>Lê</td><td>An</td></tr>
                    <tr><td>Trần</td><td>Bình</td></tr>
                  </tbody>
                </table>
                <p class="ex-note">Lọc phòng 4 trước, rồi chỉ giữ 2 cột Họ &amp; Tên.</p>
              </div>
            </div>
            <div class="ra-box">π<sub>HONV, TENNV</sub>(σ<sub>PHG=4</sub>(NHANVIEN))</div>
            <em>Mẹo nhớ:</em> Chữ <strong>π</strong> (pi) giống 2 cái cột đứng song song → nhớ ngay đến <strong>cắt cột</strong>!
          </li>
          <li style="margin-top:0.75rem;"><strong>Phép Đổi tên ρ (Rho) &amp; Phép gán ←:</strong><br/>
            Có 3 dạng đổi tên: đổi tên bảng <code class="inline-code">ρ<sub>NV4</sub>(R)</code> · đổi tên cột <code class="inline-code">ρ<sub>(HO, TEN)</sub>(R)</code> · đổi cả hai <code class="inline-code">ρ<sub>KQ(HO, TEN)</sub>(R)</code>.<br/>
            <em>Ví dụ tách bước khi làm bài thi:</em>
            <div class="ra-box">NV_P4 ← σ<sub>PHG=4</sub>(NHANVIEN)<br/>KQ ← ρ<sub>DS(HO, TEN)</sub>(π<sub>HONV, TENNV</sub>(NV_P4))</div>
            <div class="ex-row">
              <div class="ex-card">
                <div class="ex-card-title">Trước khi đổi tên <span class="ex-meta">cột gốc</span></div>
                <table class="ex-tbl">
                  <thead><tr><th>HONV</th><th>TENNV</th></tr></thead>
                  <tbody>
                    <tr><td>Lê</td><td>An</td></tr>
                    <tr><td>Trần</td><td>Bình</td></tr>
                  </tbody>
                </table>
              </div>
              <div class="ex-arrow">⇒ ρ<sub>DS(HO, TEN)</sub> ⇒</div>
              <div class="ex-card ex-ok">
                <div class="ex-card-title">Bảng mới: <strong>DS</strong> <span class="ex-meta">đổi cả tên bảng &amp; cột</span></div>
                <table class="ex-tbl">
                  <thead><tr><th class="cell-hi">HO</th><th class="cell-hi">TEN</th></tr></thead>
                  <tbody>
                    <tr><td>Lê</td><td>An</td></tr>
                    <tr><td>Trần</td><td>Bình</td></tr>
                  </tbody>
                </table>
                <p class="ex-note">Dữ liệu giữ nguyên — chỉ đổi nhãn để bước sau dễ nối/tự nối!</p>
              </div>
            </div>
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

        <div class="step-box">
          <strong>🔎 Nhìn tận mắt 2 bảng đầu vào &amp; kết quả 4 phép tập hợp ∪, ∩, − (và vì sao − không giao hoán!):</strong>
          <p style="margin:0.35rem 0 0.25rem;font-size:0.88rem;color:var(--text-secondary);">Hai bảng <strong>R</strong> và <strong>S</strong> khả hợp vì cùng có 2 cột (Số, Chuỗi) — dù tên cột khác nhau!</p>
          <div class="ex-row">
            <div class="ex-card">
              <div class="ex-card-title">Bảng R <span class="ex-meta">2 dòng</span></div>
              <table class="ex-tbl">
                <thead><tr><th>Ma</th><th>Ten</th></tr></thead>
                <tbody>
                  <tr><td>1</td><td>An</td></tr>
                  <tr class="row-ok"><td><strong>2</strong></td><td><strong>Bình</strong></td></tr>
                </tbody>
              </table>
            </div>
            <div class="ex-card">
              <div class="ex-card-title">Bảng S <span class="ex-meta">2 dòng</span></div>
              <table class="ex-tbl">
                <thead><tr><th>ID</th><th>HoTen</th></tr></thead>
                <tbody>
                  <tr class="row-ok"><td><strong>2</strong></td><td><strong>Bình</strong></td></tr>
                  <tr><td>3</td><td>Chi</td></tr>
                </tbody>
              </table>
            </div>
          </div>
          <div class="ex-row">
            <div class="ex-card ex-ok">
              <div class="ex-card-title">Hợp: R ∪ S <span class="ex-meta">3 dòng</span></div>
              <table class="ex-tbl">
                <thead><tr><th>Ma</th><th>Ten</th></tr></thead>
                <tbody>
                  <tr><td>1</td><td>An</td></tr>
                  <tr class="row-ok"><td>2</td><td>Bình</td></tr>
                  <tr><td>3</td><td>Chi</td></tr>
                </tbody>
              </table>
              <p class="ex-note">Gộp hết, xóa trùng (2, Bình), lấy tên cột của R.</p>
            </div>
            <div class="ex-card">
              <div class="ex-card-title">Giao: R ∩ S <span class="ex-meta">1 dòng</span></div>
              <table class="ex-tbl">
                <thead><tr><th>Ma</th><th>Ten</th></tr></thead>
                <tbody><tr class="row-ok"><td><strong>2</strong></td><td><strong>Bình</strong></td></tr></tbody>
              </table>
              <p class="ex-note">Chỉ giữ phần có ở CẢ 2 bảng.</p>
            </div>
            <div class="ex-card ex-warn">
              <div class="ex-card-title">Trừ: R − S <span class="ex-meta">1 dòng</span></div>
              <table class="ex-tbl">
                <thead><tr><th>Ma</th><th>Ten</th></tr></thead>
                <tbody><tr><td><strong>1</strong></td><td><strong>An</strong></td></tr></tbody>
              </table>
              <p class="ex-note">Có ở R nhưng KHÔNG ở S.</p>
            </div>
            <div class="ex-card ex-err">
              <div class="ex-card-title">Trừ ngược: S − R <span class="ex-meta">1 dòng</span></div>
              <table class="ex-tbl">
                <thead><tr><th>ID</th><th>HoTen</th></tr></thead>
                <tbody><tr><td><strong>3</strong></td><td><strong>Chi</strong></td></tr></tbody>
              </table>
              <p class="ex-note">Khác hẳn R − S ⇒ <strong>không giao hoán!</strong></p>
            </div>
          </div>
        </div>

        <div class="callout callout-tip">
          <div class="callout-title">🎯 Mẫu bài thi tự luận ăn điểm tuyệt đối với Phép Trừ (−) và Giao (∩)</div>
          <p><strong>1) Gặp từ "KHÔNG tham gia / CHƯA có / KHÔNG nợ":</strong> Luôn nghĩ ngay đến <strong>Lấy TẤT CẢ trừ đi nhóm CÓ</strong>!</p>
          <p><em>Ví dụ (Slide 38):</em> Mã SV <strong>không nợ môn nào</strong> (mọi môn đều ≥ 5):<br/>
          Đừng viết <code class="inline-code">π<sub>Masv</sub>(σ<sub>Diem≥5</sub>(BANGDIEM))</code> nhé — SAI ĐẤY! Vì nếu SV1 có 1 môn 8 điểm và 1 môn 3 điểm thì SV1 vẫn lọt vào dòng 8 điểm!<br/>
          Cách đúng: Lấy tất cả SV <strong>trừ đi</strong> những SV có ít nhất 1 môn &lt; 5:</p>
          <div class="ra-box">π<sub>Masv</sub>(BANGDIEM) − π<sub>Masv</sub>(σ<sub>Diem&lt;5</sub>(BANGDIEM))</div>
          <div class="ex-row">
            <div class="ex-card">
              <div class="ex-card-title">BANGDIEM <span class="ex-meta">4 dòng</span></div>
              <table class="ex-tbl">
                <thead><tr><th>Masv</th><th>Mamon</th><th>Diem</th></tr></thead>
                <tbody>
                  <tr><td>SV1</td><td>M1</td><td>8.0</td></tr>
                  <tr class="row-err"><td><strong>SV1</strong></td><td>M2</td><td><strong>3.0 (nợ!)</strong></td></tr>
                  <tr class="row-ok"><td>SV2</td><td>M1</td><td>7.0</td></tr>
                  <tr class="row-ok"><td>SV2</td><td>M2</td><td>9.0</td></tr>
                </tbody>
              </table>
            </div>
            <div class="ex-card ex-err">
              <div class="ex-card-title">❌ Cách SAI: <code class="inline-code">π<sub>Masv</sub>(σ<sub>Diem≥5</sub>)</code></div>
              <table class="ex-tbl">
                <thead><tr><th>Masv</th></tr></thead>
                <tbody>
                  <tr class="row-err"><td>SV1 (lọt sai!)</td></tr>
                  <tr><td>SV2</td></tr>
                </tbody>
              </table>
              <p class="ex-note">SV1 vẫn qua cửa nhờ dòng M1 = 8.0!</p>
            </div>
            <div class="ex-card ex-ok">
              <div class="ex-card-title">✓ Cách ĐÚNG: <code class="inline-code">{SV1,SV2} − {SV1}</code></div>
              <table class="ex-tbl">
                <thead><tr><th>Masv</th></tr></thead>
                <tbody>
                  <tr class="row-ok"><td><strong>SV2</strong></td></tr>
                </tbody>
              </table>
              <p class="ex-note">Loại sạch người có ≥ 1 môn &lt; 5!</p>
            </div>
          </div>

          <p style="margin-top:0.75rem;"><strong>2) Gặp từ "CẢ HAI ... VÀ ..." trên CÙNG một cột:</strong> Dùng <strong>Giao (∩)</strong>!</p>
          <p><em>Ví dụ (Slide 38):</em> Mã NV có <strong>cả thân nhân nam và thân nhân nữ</strong> (đừng viết <code class="inline-code">Gt='Nam' ∧ Gt='Nu'</code> vì 1 dòng không thể vừa Nam vừa Nữ!):</p>
          <div class="ra-box">π<sub>Manv</sub>(σ<sub>Gt='Nam'</sub>(THANNHAN)) ∩ π<sub>Manv</sub>(σ<sub>Gt='Nu'</sub>(THANNHAN))</div>
          <div class="ex-row">
            <div class="ex-card">
              <div class="ex-card-title">THANNHAN <span class="ex-meta">3 dòng</span></div>
              <table class="ex-tbl">
                <thead><tr><th>Manv</th><th>Hoten</th><th>Gt</th></tr></thead>
                <tbody>
                  <tr class="row-ok"><td><strong>NV1</strong></td><td>Bé A</td><td>Nam</td></tr>
                  <tr class="row-ok"><td><strong>NV1</strong></td><td>Bé B</td><td>Nu</td></tr>
                  <tr><td>NV2</td><td>Bé C</td><td>Nam</td></tr>
                </tbody>
              </table>
            </div>
            <div class="ex-card ex-err">
              <div class="ex-card-title">❌ Cách SAI: <code class="inline-code">σ<sub>Gt='Nam' ∧ Gt='Nu'</sub></code></div>
              <table class="ex-tbl">
                <thead><tr><th>Manv</th></tr></thead>
                <tbody>
                  <tr class="row-err"><td><em>(0 dòng — rỗng!)</em></td></tr>
                </tbody>
              </table>
              <p class="ex-note">Không dòng nào có 1 ô Gt mang 2 chữ cùng lúc!</p>
            </div>
            <div class="ex-card ex-ok">
              <div class="ex-card-title">✓ Cách ĐÚNG: <code class="inline-code">{NV1,NV2} ∩ {NV1}</code></div>
              <table class="ex-tbl">
                <thead><tr><th>Manv</th></tr></thead>
                <tbody>
                  <tr class="row-ok"><td><strong>NV1</strong></td></tr>
                </tbody>
              </table>
              <p class="ex-note">Giao 2 tập lấy đúng người có cả 2 dòng!</p>
            </div>
          </div>
        </div>
      </div>

      <div class="lesson-section">
        <h3>4. 3 Thao tác cập nhật, Tính chất đại số &amp; Tập đầy đủ (Hay ra Trắc nghiệm!)</h3>
        <ul>
          <li><strong><code class="inline-code">INSERT(R; t)</code>:</strong> Có thể vi phạm <strong>cả 4 ràng buộc</strong> → xử lý: <strong>Loại bỏ</strong>. <em>Ví dụ:</em> chèn <code class="inline-code">('T1', 'An')</code> trùng PK đã có (vi phạm Khóa), hoặc chèn <code class="inline-code">(NULL, 'An')</code> (vi phạm Thực thể), hoặc chèn <code class="inline-code">Mamon = 'Int9999'</code> chưa có ở bảng cha (vi phạm Tham chiếu).</li>
          <li><strong><code class="inline-code">DELETE(R; f)</code>:</strong> <strong>Chỉ có thể vi phạm Ràng buộc tham chiếu</strong> → 3 cách xử lý: (1) Loại bỏ phép xóa, (2) Xóa lan truyền (<code class="inline-code">CASCADE</code>), (3) Đặt FK về <code class="inline-code">NULL</code>. <em>Ví dụ:</em> xóa sinh viên <code class="inline-code">'T1'</code> ở bảng <code class="inline-code">SINHVIEN</code> trong khi bảng <code class="inline-code">SV_DIEM</code> vẫn còn điểm của <code class="inline-code">'T1'</code>!</li>
          <li><strong><code class="inline-code">MODIFY(R; f; &lt;a<sub>i</sub>=v<sub>i</sub>&gt;)</code>:</strong> Sửa cột thường → vi phạm Miền (vd sửa <code class="inline-code">Diem = 15</code>); sửa <strong>Khóa chính</strong> (= <code class="inline-code">{xóa, chèn}</code>) → đụng cả 4 ràng buộc (vd đổi <code class="inline-code">Masv</code> từ <code class="inline-code">'T1'</code> sang <code class="inline-code">'T9'</code> khi <code class="inline-code">SV_DIEM</code> đang trỏ <code class="inline-code">'T1'</code>); sửa <strong>FK</strong> → Tham chiếu.</li>
          <li><strong>Tính chất cần thuộc (Slide 26, 31, 36, 42):</strong>
            <code class="inline-code">∪, ∩</code> giao hoán &amp; kết hợp; <code class="inline-code">−</code> <strong>không</strong> giao hoán ·
            <code class="inline-code">π<sub>X</sub>(π<sub>Y</sub>(R)) = π<sub>X</sub>(R)</code> khi <code class="inline-code">X ⊆ Y</code> (phép chiếu <strong>không</strong> giao hoán! <em>Ví dụ:</em> <code class="inline-code">π<sub>Ten</sub>(π<sub>Ho,Ten</sub>(NV)) = π<sub>Ten</sub>(NV)</code> hợp lệ, nhưng đảo thành <code class="inline-code">π<sub>Ho,Ten</sub>(π<sub>Ten</sub>(NV))</code> sẽ LỖI vì mất cột <code class="inline-code">Ho</code> rồi!).
          </li>
          <li><strong>Tập đầy đủ các phép toán ĐSQH (Slide 68):</strong> <code class="inline-code">{σ, π, ×, −, ∪}</code>. <em>Ví dụ cách dựng phép khác từ 5 phép này:</em> <code class="inline-code">R ∩ S = R − (R − S)</code> (hoặc <code class="inline-code">R ∪ S − ((R − S) ∪ (S − R))</code>), và <code class="inline-code">R ⋈<sub>c</sub> S = σ<sub>c</sub>(R × S)</code>.</li>
        </ul>
        <div class="step-box">
          <strong>🔎 Kiểm chứng nhanh công thức <code class="inline-code">R ∩ S = R − (R − S)</code> (hết sợ câu hỏi Tập đầy đủ!):</strong>
          <div class="ex-row">
            <div class="ex-card">
              <div class="ex-card-title">Đầu vào R &amp; S</div>
              <table class="ex-tbl">
                <thead><tr><th>R</th><th>S</th></tr></thead>
                <tbody>
                  <tr><td>1</td><td class="cell-hi">2</td></tr>
                  <tr><td class="cell-hi">2</td><td>3</td></tr>
                </tbody>
              </table>
            </div>
            <div class="ex-arrow">⇒ B1: R − S ⇒</div>
            <div class="ex-card ex-warn">
              <div class="ex-card-title">R − S <span class="ex-meta">chỉ có ở R</span></div>
              <table class="ex-tbl">
                <thead><tr><th>Giá trị</th></tr></thead>
                <tbody><tr><td>1</td></tr></tbody>
              </table>
            </div>
            <div class="ex-arrow">⇒ B2: R − (R − S) ⇒</div>
            <div class="ex-card ex-ok">
              <div class="ex-card-title">Kết quả = R ∩ S ✓</div>
              <table class="ex-tbl">
                <thead><tr><th>Giá trị</th></tr></thead>
                <tbody><tr class="row-ok"><td><strong>2</strong></td></tr></tbody>
              </table>
              <p class="ex-note">Bỏ phần riêng của R đi thì còn đúng phần chung với S!</p>
            </div>
          </div>
        </div>
      </div>
    `,
    minichecks: [
      {
        unit: "Mục 1 & 2 · Phép Chọn σ và Phép Chiếu π",
        question: "So sánh Phép Chọn (σ) và Phép Chiếu (π) trong Đại số quan hệ, nhận định nào sau đây ĐÚNG?",
        options: [
          "Phép chọn σ cắt dọc chọn cột, còn phép chiếu π cắt ngang lọc dòng",
          "Phép chiếu π giữ nguyên các dòng trùng lặp giống hệt SELECT trong SQL",
          "Cả σ và π đều có tính giao hoán và giữ nguyên số lượng cột ban đầu",
          "Phép chọn σ giao hoán được, còn phép chiếu π tự loại trùng và không giao hoán"
        ],
        answer: 3,
        explain: "Chắc kiến thức lắm em! Nhớ: σ = cắt ngang (lọc dòng, giao hoán được: σ_p1(σ_p2(R)) = σ_p2(σ_p1(R))); π = cắt dọc (chọn cột, tự loại trùng, không giao hoán — chỉ có π_X(π_Y(R)) = π_X(R) khi X ⊆ Y)."
      },
      {
        unit: "Mục 2 · Phép Đổi tên ρ và Phép gán ←",
        question: "Để đổi tên đồng thời bảng kết quả thành DS_NV và đổi tên 2 cột thành (HO, TEN) từ biểu thức π_(HONV, TENNV)(NHANVIEN), ký hiệu nào đúng chuẩn slide UET?",
        options: [
          "ρ_DS_NV(HO, TEN)(π_(HONV, TENNV)(NHANVIEN))",
          "σ_DS_NV(HO, TEN)(π_(HONV, TENNV)(NHANVIEN))",
          "π_DS_NV(HO, TEN)(π_(HONV, TENNV)(NHANVIEN))",
          "ρ_(HO, TEN)(ρ_DS_NV(HONV, TENNV)(NHANVIEN))"
        ],
        answer: 0,
        explain: "Đúng rồi! Phép đổi tên ρ có đủ 3 dạng: ρ_S(R) (đổi tên bảng), ρ_(A1,A2)(R) (đổi tên cột), và ρ_S(A1,A2)(R) (đổi cả hai cùng lúc)."
      },
      {
        unit: "Mục 3 · Điều kiện Khả hợp của ∪, ∩, −",
        question: "Hai quan hệ R(A, B) và S(X, Y) muốn thực hiện được phép hợp R ∪ S hoặc phép trừ R − S thì cần điều kiện gì?",
        options: [
          "Phải có cùng bậc và tên cột tương ứng bắt buộc trùng hệt nhau",
          "Phải có cùng số dòng dữ liệu và cùng khóa chính trên cả hai bảng",
          "Phải có cùng bậc và từng cặp cột tương ứng có cùng miền giá trị",
          "Chỉ cần có ít nhất một cột trùng tên để làm cầu nối giữa hai bảng"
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
        question: "Trong 3 thao tác cập nhật của mô hình quan hệ, thao tác DELETE(R; f) có thể trực tiếp vi phạm loại ràng buộc toàn vẹn nào?",
        options: [
          "Cả bốn loại: miền giá trị, khóa, thực thể và tham chiếu",
          "Chỉ duy nhất ràng buộc miền giá trị và khóa duy nhất",
          "Chỉ duy nhất ràng buộc toàn vẹn thực thể (NOT NULL)",
          "Chỉ duy nhất ràng buộc toàn vẹn tham chiếu (khóa ngoại)"
        ],
        answer: 3,
        explain: "Rất chắc tay! INSERT và MODIFY trên khóa chính có thể đụng cả 4 ràng buộc; còn DELETE CHỈ có thể vi phạm duy nhất Ràng buộc toàn vẹn tham chiếu (với 3 cách xử lý: Loại bỏ, CASCADE, hoặc Đặt NULL)."
      },
      {
        unit: "Mục 4 · Tập đầy đủ các phép toán ĐSQH",
        question: "Tập đầy đủ cơ bản các phép toán Đại số quan hệ (Slide 68 Chương 3.2 — mọi phép khác như ∩, ⋈, ÷ đều biểu diễn được qua tập này) là tập nào?",
        options: [
          "{ σ, π, ×, −, ∪ }",
          "{ σ, π, ⋈, ÷, ∪ }",
          "{ σ, π, ∩, −, ∪ }",
          "{ σ, π, ⋈, ℱ, ⟕ }"
        ],
        answer: 0,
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
            <li><strong>Phép Nối Theta <code class="inline-code">R ⋈<sub>f</sub> S</code>:</strong> Chính là <strong>Tích Đề-các + Phép Chọn</strong> (<code class="inline-code">σ<sub>f</sub>(R × S)</code>)! Chỉ ghép những cặp dòng thỏa điều kiện nối <code class="inline-code">f</code> (dùng <code class="inline-code">=, &lt;, &gt;, ≤, ≥, ≠</code>). Các dòng có thuộc tính nối là <code class="inline-code">NULL</code> sẽ <strong>không xuất hiện</strong>.</li>
            <li><strong>Nối bằng (Equi-join):</strong> Là nối Theta mà điều kiện chỉ dùng dấu <code class="inline-code">=</code>. Kết quả vẫn giữ <strong>CẢ 2 cột nối</strong> (ví dụ cả <code class="inline-code">SV.Masv</code> và <code class="inline-code">DIEM.Masv</code>).</li>
            <li><strong>Nối tự nhiên (Natural join — ký hiệu <code class="inline-code">R * S</code> hoặc <code class="inline-code">R ⋈ S</code>):</strong> Là nối bằng trên các cột <strong>cùng tên</strong>, sau đó <strong>gạch bỏ bớt 1 cột trùng lặp</strong> cho gọn!</li>
          </ul>
        </div>

        <div class="step-box">
          <strong>🔎 Nhìn tận mắt cả 4 phép toán trên cùng 2 bảng đầu vào (SV &amp; DIEM):</strong>
          <div class="ex-row">
            <div class="ex-card">
              <div class="ex-card-title">Bảng SV <span class="ex-meta">3 dòng · 2 cột</span></div>
              <table class="ex-tbl">
                <thead><tr><th><u>Masv</u></th><th>Ten</th></tr></thead>
                <tbody>
                  <tr><td>T1</td><td>An</td></tr>
                  <tr><td>T2</td><td>Bình</td></tr>
                  <tr><td>T3</td><td>Chi <em>(chưa có điểm)</em></td></tr>
                </tbody>
              </table>
            </div>
            <div class="ex-card">
              <div class="ex-card-title">Bảng DIEM <span class="ex-meta">2 dòng · 3 cột</span></div>
              <table class="ex-tbl">
                <thead><tr><th><u>Masv</u></th><th><u>Mon</u></th><th>Diem</th></tr></thead>
                <tbody>
                  <tr><td>T1</td><td>CSDL</td><td>9</td></tr>
                  <tr><td>T2</td><td>TRR</td><td>7</td></tr>
                </tbody>
              </table>
            </div>
          </div>

          <div class="ex-grid-2">
            <div class="ex-card">
              <div class="ex-card-title">1. Tích Đề-các: <code class="inline-code">SV × DIEM</code> <span class="ex-meta">6 dòng · 5 cột</span></div>
              <div class="table-wrap">
                <table class="ex-tbl">
                  <thead><tr><th>SV.Masv</th><th>Ten</th><th>DIEM.Masv</th><th>Mon</th><th>Diem</th></tr></thead>
                  <tbody>
                    <tr class="row-ok"><td>T1</td><td>An</td><td>T1</td><td>CSDL</td><td>9</td></tr>
                    <tr class="row-err"><td>T1</td><td>An</td><td>T2</td><td>TRR</td><td>7</td></tr>
                    <tr class="row-err"><td>T2</td><td>Bình</td><td>T1</td><td>CSDL</td><td>9</td></tr>
                    <tr class="row-ok"><td>T2</td><td>Bình</td><td>T2</td><td>TRR</td><td>7</td></tr>
                    <tr class="row-err"><td>T3</td><td>Chi</td><td>T1</td><td>CSDL</td><td>9</td></tr>
                    <tr class="row-err"><td>T3</td><td>Chi</td><td>T2</td><td>TRR</td><td>7</td></tr>
                  </tbody>
                </table>
              </div>
              <p class="ex-note">Ghép bừa mọi cặp (3×2 = 6 dòng) — 4 dòng tô đỏ bị ghép nhầm điểm của người khác!</p>
            </div>

            <div class="ex-card">
              <div class="ex-card-title">2. Nối Theta: <code class="inline-code">SV ⋈<sub>SV.Masv=DIEM.Masv ∧ Diem≥8</sub> DIEM</code> <span class="ex-meta">1 dòng · 5 cột</span></div>
              <div class="table-wrap">
                <table class="ex-tbl">
                  <thead><tr><th>SV.Masv</th><th>Ten</th><th>DIEM.Masv</th><th>Mon</th><th>Diem</th></tr></thead>
                  <tbody>
                    <tr class="row-ok"><td>T1</td><td>An</td><td>T1</td><td>CSDL</td><td class="cell-hi">9</td></tr>
                  </tbody>
                </table>
              </div>
              <p class="ex-note">Điều kiện tổng quát (có <code class="inline-code">≥</code>); Bình (7đ) và Chi (không khớp) đều bị loại.</p>
            </div>

            <div class="ex-card ex-warn">
              <div class="ex-card-title">3. Nối bằng (Equi-join): <code class="inline-code">SV ⋈<sub>SV.Masv=DIEM.Masv</sub> DIEM</code> <span class="ex-meta">2 dòng · 5 cột</span></div>
              <div class="table-wrap">
                <table class="ex-tbl">
                  <thead><tr><th>SV.Masv</th><th>Ten</th><th>DIEM.Masv</th><th>Mon</th><th>Diem</th></tr></thead>
                  <tbody>
                    <tr><td class="cell-dup">T1</td><td>An</td><td class="cell-dup">T1</td><td>CSDL</td><td>9</td></tr>
                    <tr><td class="cell-dup">T2</td><td>Bình</td><td class="cell-dup">T2</td><td>TRR</td><td>7</td></tr>
                  </tbody>
                </table>
              </div>
              <p class="ex-note">Chỉ dùng dấu <code class="inline-code">=</code>; <strong>vẫn giữ lặp CẢ 2 cột</strong> <code class="inline-code">Masv</code> (tô vàng)!</p>
            </div>

            <div class="ex-card ex-ok">
              <div class="ex-card-title">4. Nối tự nhiên: <code class="inline-code">SV * DIEM</code> <span class="ex-meta">2 dòng · 4 cột</span></div>
              <div class="table-wrap">
                <table class="ex-tbl">
                  <thead><tr><th>Masv</th><th>Ten</th><th>Mon</th><th>Diem</th></tr></thead>
                  <tbody>
                    <tr><td class="cell-hi">T1</td><td>An</td><td>CSDL</td><td>9</td></tr>
                    <tr><td class="cell-hi">T2</td><td>Bình</td><td>TRR</td><td>7</td></tr>
                  </tbody>
                </table>
              </div>
              <p class="ex-note">Tự ghép theo cột cùng tên <code class="inline-code">Masv</code> rồi <strong>gạch bỏ bớt 1 cột trùng</strong> cho gọn!</p>
            </div>
          </div>
        </div>

        <div class="callout callout-trap">
          <div class="callout-title">⚠️ Cẩn thận khi dùng Nối tự nhiên (*)</div>
          <p style="margin:0 0 0.55rem;">Nếu 2 bảng có cột khóa ngoại <strong>khác tên</strong> — <em>ví dụ:</em> <code class="inline-code">NHANVIEN(MANV, PHG)</code> và <code class="inline-code">PHONGBAN(MAPHG, TENPHG)</code> không có cột nào trùng tên — thì viết thẳng <code class="inline-code">NHANVIEN * PHONGBAN</code> sẽ biến thành <strong>Tích Đề-các</strong> (ghép bừa mọi NV với mọi phòng)! Phải viết <code class="inline-code">NHANVIEN ⋈<sub>PHG=MAPHG</sub> PHONGBAN</code> hoặc đổi tên <code class="inline-code">PHG</code> thành <code class="inline-code">MAPHG</code> trước rồi mới <code class="inline-code">*</code>.</p>
          <div class="ex-grid-2">
            <div class="ex-card ex-err">
              <div class="ex-card-title">❌ Viết bừa: <code class="inline-code">NHANVIEN * PHONGBAN</code> <span class="ex-meta">4 dòng (sai!)</span></div>
              <div class="table-wrap">
                <table class="ex-tbl">
                  <thead><tr><th>MANV</th><th>PHG</th><th>MAPHG</th><th>TENPHG</th></tr></thead>
                  <tbody>
                    <tr class="row-ok"><td>NV1</td><td>4</td><td>4</td><td>CNTT</td></tr>
                    <tr class="row-err"><td>NV1</td><td>4</td><td>5</td><td>AI (ghép nhầm!)</td></tr>
                    <tr class="row-err"><td>NV2</td><td>5</td><td>4</td><td>CNTT (ghép nhầm!)</td></tr>
                    <tr class="row-ok"><td>NV2</td><td>5</td><td>5</td><td>AI</td></tr>
                  </tbody>
                </table>
              </div>
              <p class="ex-note">Không có cột cùng tên ⇒ <code class="inline-code">*</code> biến thành tích Đề-các!</p>
            </div>
            <div class="ex-card ex-ok">
              <div class="ex-card-title">✓ Viết đúng: <code class="inline-code">NHANVIEN ⋈<sub>PHG=MAPHG</sub> PHONGBAN</code> <span class="ex-meta">2 dòng</span></div>
              <div class="table-wrap">
                <table class="ex-tbl">
                  <thead><tr><th>MANV</th><th>PHG</th><th>MAPHG</th><th>TENPHG</th></tr></thead>
                  <tbody>
                    <tr class="row-ok"><td>NV1</td><td>4</td><td>4</td><td>CNTT</td></tr>
                    <tr class="row-ok"><td>NV2</td><td>5</td><td>5</td><td>AI</td></tr>
                  </tbody>
                </table>
              </div>
              <p class="ex-note">Khớp đúng mã phòng của từng nhân viên!</p>
            </div>
          </div>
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

        <div class="step-box">
          <strong>🔎 Ví dụ tính tay tận mắt (nhìn 10 giây hiểu liền phép chia ÷ và bẫy quên bỏ Sogio!):</strong>
          <div class="ex-row">
            <div class="ex-card" style="flex:1 1 320px;">
              <div class="ex-card-title">Bảng bị chia: NV_DEAN <span class="ex-meta">5 dòng</span></div>
              <div class="table-wrap">
                <table class="ex-tbl">
                  <thead><tr><th>Manv</th><th>MaDa</th><th>Sogio</th><th>Nhận xét</th></tr></thead>
                  <tbody>
                    <tr class="row-ok"><td><strong>NV1</strong></td><td>DA1</td><td class="cell-dup">10</td><td rowspan="2" style="vertical-align:middle;white-space:normal;">Làm đủ cả DA1 &amp; DA2 (khác giờ) ✓</td></tr>
                    <tr class="row-ok"><td><strong>NV1</strong></td><td>DA2</td><td class="cell-dup">20</td></tr>
                    <tr><td>NV2</td><td>DA1</td><td>15</td><td>Chỉ làm DA1 (thiếu DA2) ✗</td></tr>
                    <tr class="row-ok"><td><strong>NV3</strong></td><td>DA1</td><td>10</td><td rowspan="2" style="vertical-align:middle;white-space:normal;">Làm đủ cả DA1 &amp; DA2 (cùng 10h) ✓</td></tr>
                    <tr class="row-ok"><td><strong>NV3</strong></td><td>DA2</td><td>10</td></tr>
                  </tbody>
                </table>
              </div>
            </div>
            <div class="ex-arrow">÷</div>
            <div class="ex-card">
              <div class="ex-card-title">Số chia: P4_DA <span class="ex-meta">2 dòng</span></div>
              <table class="ex-tbl">
                <thead><tr><th>MaDa</th></tr></thead>
                <tbody>
                  <tr><td>DA1</td></tr>
                  <tr><td>DA2</td></tr>
                </tbody>
              </table>
            </div>
          </div>
          <div class="ex-grid-2">
            <div class="ex-card ex-ok">
              <div class="ex-card-title">✓ Làm ĐÚNG: <code class="inline-code">π<sub>Manv,MaDa</sub>(NV_DEAN) ÷ P4_DA</code></div>
              <table class="ex-tbl">
                <thead><tr><th>Manv</th></tr></thead>
                <tbody>
                  <tr><td class="cell-hi">NV1</td></tr>
                  <tr><td class="cell-hi">NV3</td></tr>
                </tbody>
              </table>
              <p class="ex-note">Đã bỏ cột <code class="inline-code">Sogio</code> trước nên lấy đủ cả <strong>NV1</strong> và <strong>NV3</strong>!</p>
            </div>
            <div class="ex-card ex-err">
              <div class="ex-card-title">❌ Làm SAI: <code class="inline-code">NV_DEAN ÷ P4_DA</code> (quên bỏ Sogio)</div>
              <table class="ex-tbl">
                <thead><tr><th>Manv</th><th>Sogio</th></tr></thead>
                <tbody>
                  <tr><td>NV3</td><td>10</td></tr>
                </tbody>
              </table>
              <p class="ex-note" style="color:var(--err-text);"><strong>Mất sạch NV1!</strong> Vì (NV1, 10) chỉ có DA1, còn (NV1, 20) chỉ có DA2!</p>
            </div>
          </div>
        </div>

        <p><strong>Biểu diễn Phép chia bằng 4 phép cơ bản (câu hay hỏi Trắc nghiệm, Slide 73):</strong></p>
        <div class="ra-box">Với R(Z) ÷ S(X), đặt Y = Z − X:<br/>
        T1 = π<sub>Y</sub>(R) &nbsp; (Tất cả ứng viên)<br/>
        T2 = π<sub>Y</sub>((S × T1) − R) &nbsp; (Những ứng viên bị THIẾU ít nhất 1 phần tử của S)<br/>
        T = T1 − T2 &nbsp; (Lấy tất cả trừ đi những người bị thiếu!)</div>
        <div class="step-box" style="margin-top:0.5rem;">
          <strong>🔎 Thử lắp số vào công thức 3 dòng trên (nhìn từng bảng trung gian!):</strong>
          <div class="ex-row">
            <div class="ex-card">
              <div class="ex-card-title">Đầu vào R</div>
              <table class="ex-tbl">
                <thead><tr><th>Manv</th><th>MaDa</th></tr></thead>
                <tbody>
                  <tr><td>NV1</td><td>DA1</td></tr>
                  <tr><td>NV1</td><td>DA2</td></tr>
                  <tr><td>NV2</td><td>DA1</td></tr>
                </tbody>
              </table>
            </div>
            <div class="ex-card">
              <div class="ex-card-title">Số chia S</div>
              <table class="ex-tbl">
                <thead><tr><th>MaDa</th></tr></thead>
                <tbody><tr><td>DA1</td></tr><tr><td>DA2</td></tr></tbody>
              </table>
            </div>
            <div class="ex-arrow">⇒</div>
            <div class="ex-card">
              <div class="ex-card-title">B1: T1 = π<sub>Manv</sub>(R)</div>
              <table class="ex-tbl">
                <thead><tr><th>Manv</th></tr></thead>
                <tbody><tr><td>NV1</td></tr><tr><td>NV2</td></tr></tbody>
              </table>
            </div>
            <div class="ex-card ex-warn">
              <div class="ex-card-title">S × T1 (so với R)</div>
              <table class="ex-tbl">
                <thead><tr><th>Manv</th><th>MaDa</th></tr></thead>
                <tbody>
                  <tr><td>NV1</td><td>DA1</td></tr>
                  <tr><td>NV1</td><td>DA2</td></tr>
                  <tr><td>NV2</td><td>DA1</td></tr>
                  <tr class="row-err"><td><strong>NV2</strong></td><td><strong>DA2 (thiếu!)</strong></td></tr>
                </tbody>
              </table>
            </div>
            <div class="ex-card ex-err">
              <div class="ex-card-title">B2: T2 (bị thiếu)</div>
              <table class="ex-tbl">
                <thead><tr><th>Manv</th></tr></thead>
                <tbody><tr class="row-err"><td>NV2</td></tr></tbody>
              </table>
            </div>
            <div class="ex-arrow">⇒</div>
            <div class="ex-card ex-ok">
              <div class="ex-card-title">B3: T = T1 − T2</div>
              <table class="ex-tbl">
                <thead><tr><th>Manv</th></tr></thead>
                <tbody><tr><td class="cell-hi">NV1</td></tr></tbody>
              </table>
            </div>
          </div>
        </div>

        <div class="step-box" style="margin-top:0.65rem;">
          <strong>🎯 Ví dụ tổng hợp hoàn chỉnh kiểu đề thi UET (kết hợp <code class="inline-code">σ + π + ÷ + ⋈</code>):</strong>
          <p style="margin:0.3rem 0;"><em>Đề bài:</em> Cho <code class="inline-code">NHANVIEN(<u>Manv</u>, Ten)</code>, <code class="inline-code">DEAN(<u>MaDa</u>, Phong)</code>, <code class="inline-code">NV_DEAN(<u>Manv, MaDa</u>, Sogio)</code>. Đưa ra <strong>tên (Ten)</strong> các nhân viên tham gia <strong>TẤT CẢ</strong> các đề án của phòng 4.</p>
          <div class="ra-box">B1: P4_DA ← π<sub>MaDa</sub>(σ<sub>Phong=4</sub>(DEAN))<br/>
          B2: NV_DA ← π<sub>Manv, MaDa</sub>(NV_DEAN)<br/>
          B3: MA_KQ ← NV_DA ÷ P4_DA<br/>
          B4: KQ ← π<sub>Ten</sub>(MA_KQ * NHANVIEN)</div>
          <div class="ex-row">
            <div class="ex-card">
              <div class="ex-card-title">B1: P4_DA <span class="ex-meta">lọc phòng 4</span></div>
              <table class="ex-tbl">
                <thead><tr><th>MaDa</th></tr></thead>
                <tbody><tr><td>DA1</td></tr><tr><td>DA2</td></tr></tbody>
              </table>
            </div>
            <div class="ex-arrow">⇒ B3: ÷ ⇒</div>
            <div class="ex-card">
              <div class="ex-card-title">B3: MA_KQ <span class="ex-meta">mới có mã</span></div>
              <table class="ex-tbl">
                <thead><tr><th>Manv</th></tr></thead>
                <tbody><tr class="row-ok"><td>NV1</td></tr></tbody>
              </table>
            </div>
            <div class="ex-arrow">⇒ B4: * NHANVIEN ⇒</div>
            <div class="ex-card ex-ok">
              <div class="ex-card-title">B4: KQ <span class="ex-meta">lấy đúng cột Ten!</span></div>
              <table class="ex-tbl">
                <thead><tr><th>Ten</th></tr></thead>
                <tbody><tr class="row-ok"><td><strong>An</strong></td></tr></tbody>
              </table>
              <p class="ex-note">Chia xong mới nối lấy tên — đề hỏi cột nào, chiếu đúng cột đó!</p>
            </div>
          </div>
        </div>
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
        question: "Muốn nối bảng NHANVIEN(MANV, TENNV, PHG) với PHONGBAN(MAPHG, TENPHG) theo mã phòng, biểu thức nào ĐÚNG?",
        options: [
          "NHANVIEN * PHONGBAN",
          "NHANVIEN ⋈_(PHG = MAPHG) PHONGBAN",
          "NHANVIEN ×_(PHG = MAPHG) PHONGBAN",
          "NHANVIEN ÷_(PHG = MAPHG) PHONGBAN"
        ],
        answer: 1,
        explain: "Cảnh giác rất tốt! Nối tự nhiên (*) CHỈ ghép trên các cột CÙNG TÊN; vì PHG và MAPHG khác tên nên nếu viết thẳng NHANVIEN * PHONGBAN nó sẽ biến thành tích Đề-các (ghép bừa mọi cặp) — phải dùng nối có điều kiện ⋈_(PHG = MAPHG) hoặc đổi tên PHG thành MAPHG trước!"
      },
      {
        unit: "Mục 2 · Phép chia ÷ — Bẫy bỏ cột thừa",
        question: "Cho SV_DIEM(Masv, Mamon, Diem) và MONHOC(Mamon, Tenmon, Sotinchi). Vì sao phải chiếu π_(Masv,Mamon)(SV_DIEM) trước khi chia cho π_Mamon(MONHOC)?",
        options: [
          "Vì phép chia chỉ định nghĩa cho quan hệ bị chia có đúng hai cột",
          "Vì bảng MONHOC không chứa cột Diem nên hệ thống sẽ báo lỗi cú pháp",
          "Vì giữ cột Diem sẽ đòi hỏi sinh viên đạt cùng một điểm ở mọi môn",
          "Vì chiếu bớt cột Diem chỉ để rút gọn kết quả, còn ý nghĩa vẫn y hệt"
        ],
        answer: 2,
        explain: "Chính xác 100%! Khi để cột Diem, Y = {Masv, Diem}, nghĩa là 1 bộ <Masv, Diem> chỉ qua được phép chia nếu sinh viên đó đạt ĐÚNG mức điểm đó ở TẤT CẢ mọi môn."
      },
      {
        unit: "Mục 2 · Thực hành tính tay Phép chia ÷",
        question: "Cho bảng R(A, B) gồm 5 bộ: {(a1,b1), (a1,b2), (a2,b1), (a3,b1), (a3,b2)} và S(B) = {(b1), (b2)}. Kết quả của R ÷ S là gì?",
        options: [
          "{ (a1), (a2), (a3) }",
          "{ (a2) }",
          "Tập rỗng ∅",
          "{ (a1), (a3) }"
        ],
        answer: 3,
        explain: "Tuyệt đỉnh! a1 đi với đủ cả {b1, b2} ✓; a2 chỉ đi với {b1} (thiếu b2) ✗; a3 đi với đủ cả {b1, b2} ✓ ⇒ R ÷ S = {(a1), (a3)}!"
      },
      {
        unit: "Mục 2 · Biểu diễn Phép chia ÷ bằng {π, ×, −}",
        question: "Với R(Z) và S(X) thỏa X ⊂ Z, đặt Y = Z − X. Công thức biểu diễn phép chia R ÷ S chỉ dùng các phép cơ bản {π, ×, −} (Slide 73) là:",
        options: [
          "π_Y(R) − π_Y((S × π_Y(R)) − R)",
          "π_Y(R) ∪ π_Y((S × π_Y(R)) − R)",
          "π_Y(R) − π_Y(R − (S × π_Y(R)))",
          "π_Y(S × R) − π_Y((S × π_Y(R)))"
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
          <strong>🔎 Ví dụ 3 dòng nhìn rõ ℱ toàn bảng vs ℱ có gom nhóm theo phòng:</strong>
          <div class="ex-row">
            <div class="ex-card">
              <div class="ex-card-title">Đầu vào: NHANVIEN <span class="ex-meta">3 dòng</span></div>
              <table class="ex-tbl">
                <thead><tr><th><u>MANV</u></th><th>MAPHG</th><th>LUONG</th></tr></thead>
                <tbody>
                  <tr class="row-ok"><td>NV1</td><td>P1</td><td>10</td></tr>
                  <tr class="row-ok"><td>NV2</td><td>P1</td><td>20</td></tr>
                  <tr class="row-warn"><td>NV3</td><td>P2</td><td>15</td></tr>
                </tbody>
              </table>
            </div>
            <div class="ex-arrow">⇒</div>
            <div class="ex-card">
              <div class="ex-card-title">1. Bỏ trống bên trái ℱ (toàn bảng) <span class="ex-meta">1 dòng</span></div>
              <div class="table-wrap">
                <table class="ex-tbl">
                  <thead><tr><th>COUNT</th><th>SUM</th><th>AVG</th><th>MIN</th><th>MAX</th></tr></thead>
                  <tbody><tr><td><strong>3</strong></td><td><strong>45</strong></td><td><strong>15</strong></td><td>10</td><td>20</td></tr></tbody>
                </table>
              </div>
              <p class="ex-note"><code class="inline-code">ℱ<sub>COUNT(MANV), SUM(LUONG), AVG(LUONG), MIN, MAX</sub>(NHANVIEN)</code></p>
            </div>
            <div class="ex-card ex-ok">
              <div class="ex-card-title">2. Ghi <code class="inline-code">MAPHG</code> bên trái ℱ (gom nhóm) <span class="ex-meta">2 dòng</span></div>
              <div class="table-wrap">
                <table class="ex-tbl">
                  <thead><tr><th>MAPHG</th><th>COUNT(MANV)</th><th>AVG(LUONG)</th></tr></thead>
                  <tbody>
                    <tr class="row-ok"><td><strong>P1</strong></td><td>2</td><td>15</td></tr>
                    <tr class="row-warn"><td><strong>P2</strong></td><td>1</td><td>15</td></tr>
                  </tbody>
                </table>
              </div>
              <p class="ex-note"><code class="inline-code"><sub>MAPHG</sub>ℱ<sub>COUNT(MANV), AVG(LUONG)</sub>(NHANVIEN)</code></p>
            </div>
          </div>
        </div>
        <div class="step-box">
          <strong>Ví dụ kinh điển #1 (Slide 90 — rất hay thi):</strong> Đưa ra tên các phòng ban có <strong>lương trung bình cao hơn lương trung bình toàn công ty</strong>.<br/>
          <span class="step-num">B1</span> Lương TB toàn công ty (bên trái ℱ để trống):<br/>
          <code class="inline-code">TB_CTY(L_CTY) ← ℱ<sub>AVG(LUONG)</sub>(NHANVIEN)</code><br/>
          <span class="step-num">B2</span> Lương TB từng phòng (bên trái ℱ ghi <code class="inline-code">MAPHG</code>):<br/>
          <code class="inline-code">TB_PHG(MAPHG, L_PHG) ← <sub>MAPHG</sub>ℱ<sub>AVG(LUONG)</sub>(NHANVIEN)</code><br/>
          <span class="step-num">B3</span> Nối Theta so sánh <code class="inline-code">L_PHG &gt; L_CTY</code> rồi nối với <code class="inline-code">PHONGBAN</code> lấy tên phòng:<br/>
          <code class="inline-code">KQ ← π<sub>TENPHG</sub>((TB_PHG ⋈<sub>L_PHG &gt; L_CTY</sub> TB_CTY) * PHONGBAN)</code>
          <div class="ex-row" style="margin-top:0.55rem;">
            <div class="ex-card">
              <div class="ex-card-title">NHANVIEN <span class="ex-meta">3 dòng</span></div>
              <table class="ex-tbl">
                <thead><tr><th>MANV</th><th>MAPHG</th><th>LUONG</th></tr></thead>
                <tbody>
                  <tr><td>NV1</td><td>P1</td><td>10</td></tr>
                  <tr><td>NV2</td><td>P1</td><td>20</td></tr>
                  <tr class="row-ok"><td>NV3</td><td>P2</td><td>30</td></tr>
                </tbody>
              </table>
            </div>
            <div class="ex-arrow">⇒</div>
            <div class="ex-card">
              <div class="ex-card-title">B1: TB_CTY</div>
              <table class="ex-tbl">
                <thead><tr><th>L_CTY</th></tr></thead>
                <tbody><tr><td class="cell-hi">20</td></tr></tbody>
              </table>
              <p class="ex-note">(10+20+30)/3 = 20</p>
            </div>
            <div class="ex-card">
              <div class="ex-card-title">B2: TB_PHG</div>
              <table class="ex-tbl">
                <thead><tr><th>MAPHG</th><th>L_PHG</th></tr></thead>
                <tbody>
                  <tr><td>P1</td><td>15</td></tr>
                  <tr class="row-ok"><td><strong>P2</strong></td><td><strong>30 (&gt;20 ✓)</strong></td></tr>
                </tbody>
              </table>
            </div>
            <div class="ex-arrow">⇒ B3 ⇒</div>
            <div class="ex-card ex-ok">
              <div class="ex-card-title">B3: KQ cuối</div>
              <table class="ex-tbl">
                <thead><tr><th>TENPHG</th></tr></thead>
                <tbody><tr class="row-ok"><td><strong>AI (P2)</strong></td></tr></tbody>
              </table>
              <p class="ex-note">Chỉ phòng P2 có TB 30 &gt; 20!</p>
            </div>
          </div>
        </div>

        <div class="step-box">
          <strong>Ví dụ kinh điển #2 (Tìm MAX/MIN trong ĐSQH — không dùng <code class="inline-code">LIMIT 1</code>!):</strong> Đưa ra họ tên nhân viên có <strong>lương CAO NHẤT</strong> công ty.<br/>
          <span class="step-num">B1</span> Tìm con số lương lớn nhất toàn bảng: <code class="inline-code">MAX_TB(MAX_L) ← ℱ<sub>MAX(LUONG)</sub>(NHANVIEN)</code><br/>
          <span class="step-num">B2</span> Nối ngược bảng <code class="inline-code">NHANVIEN</code> với <code class="inline-code">MAX_TB</code> theo <code class="inline-code">LUONG = MAX_L</code> rồi chiếu tên:<br/>
          <code class="inline-code">KQ ← π<sub>TENNV</sub>(NHANVIEN ⋈<sub>LUONG = MAX_L</sub> MAX_TB)</code>
          <div class="ex-row" style="margin-top:0.5rem;">
            <div class="ex-card">
              <div class="ex-card-title">NHANVIEN <span class="ex-meta">có 2 người đồng hạng!</span></div>
              <table class="ex-tbl">
                <thead><tr><th>MANV</th><th>TENNV</th><th>LUONG</th></tr></thead>
                <tbody>
                  <tr class="row-ok"><td>NV1</td><td>An</td><td class="cell-hi">30</td></tr>
                  <tr><td>NV2</td><td>Bình</td><td>15</td></tr>
                  <tr class="row-ok"><td>NV3</td><td>Chi</td><td class="cell-hi">30</td></tr>
                </tbody>
              </table>
            </div>
            <div class="ex-arrow">⇒ B1 ⇒</div>
            <div class="ex-card">
              <div class="ex-card-title">MAX_TB</div>
              <table class="ex-tbl">
                <thead><tr><th>MAX_L</th></tr></thead>
                <tbody><tr><td class="cell-hi">30</td></tr></tbody>
              </table>
            </div>
            <div class="ex-arrow">⇒ B2 (⋈) ⇒</div>
            <div class="ex-card ex-ok">
              <div class="ex-card-title">KQ <span class="ex-meta">lấy đủ 2 người!</span></div>
              <table class="ex-tbl">
                <thead><tr><th>TENNV</th></tr></thead>
                <tbody>
                  <tr class="row-ok"><td><strong>An</strong></td></tr>
                  <tr class="row-ok"><td><strong>Chi</strong></td></tr>
                </tbody>
              </table>
              <p class="ex-note">Nối theo <code class="inline-code">LUONG = MAX_L</code> không bao giờ sót người đồng hạng!</p>
            </div>
          </div>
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

        <div class="step-box">
          <strong>🔎 Nhìn tận mắt 2 bảng đầu vào &amp; kết quả 4 phép nối ⋈, ⟕, ⟖, ⟗ (nối theo <code class="inline-code">MANV = TRPHG</code>):</strong>
          <div class="ex-row">
            <div class="ex-card">
              <div class="ex-card-title">Bảng trái: NHANVIEN (NV)</div>
              <table class="ex-tbl">
                <thead><tr><th><u>MANV</u></th><th>TEN</th></tr></thead>
                <tbody>
                  <tr class="row-ok"><td>NV1</td><td>An</td></tr>
                  <tr><td>NV2</td><td>Bình <em>(không phải TP)</em></td></tr>
                </tbody>
              </table>
            </div>
            <div class="ex-card">
              <div class="ex-card-title">Bảng phải: PHONGBAN (PB)</div>
              <table class="ex-tbl">
                <thead><tr><th><u>MAPHG</u></th><th>TENPHG</th><th>TRPHG</th></tr></thead>
                <tbody>
                  <tr class="row-ok"><td>P1</td><td>CNTT</td><td>NV1</td></tr>
                  <tr><td>P2</td><td>AI</td><td class="cell-null">NULL</td></tr>
                </tbody>
              </table>
            </div>
          </div>

          <div class="ex-grid-2">
            <div class="ex-card">
              <div class="ex-card-title">1. Nối thường: <code class="inline-code">NV ⋈ PB</code> <span class="ex-meta">1 dòng</span></div>
              <table class="ex-tbl">
                <thead><tr><th>MANV</th><th>TEN</th><th>MAPHG</th><th>TENPHG</th></tr></thead>
                <tbody><tr class="row-ok"><td>NV1</td><td>An</td><td>P1</td><td>CNTT</td></tr></tbody>
              </table>
              <p class="ex-note">Chỉ giữ cặp khớp; Bình và phòng AI đều bị loại.</p>
            </div>
            <div class="ex-card ex-ok">
              <div class="ex-card-title">2. Nối ngoài trái: <code class="inline-code">NV ⟕ PB</code> <span class="ex-meta">2 dòng</span></div>
              <table class="ex-tbl">
                <thead><tr><th>MANV</th><th>TEN</th><th>MAPHG</th><th>TENPHG</th></tr></thead>
                <tbody>
                  <tr><td>NV1</td><td>An</td><td>P1</td><td>CNTT</td></tr>
                  <tr><td><strong>NV2</strong></td><td><strong>Bình</strong></td><td class="cell-null">NULL</td><td class="cell-null">NULL</td></tr>
                </tbody>
              </table>
              <p class="ex-note">Giữ <strong>đủ bảng trái NV</strong> (thêm Bình, điền NULL bên phải).</p>
            </div>
            <div class="ex-card">
              <div class="ex-card-title">3. Nối ngoài phải: <code class="inline-code">NV ⟖ PB</code> <span class="ex-meta">2 dòng</span></div>
              <table class="ex-tbl">
                <thead><tr><th>MANV</th><th>TEN</th><th>MAPHG</th><th>TENPHG</th></tr></thead>
                <tbody>
                  <tr><td>NV1</td><td>An</td><td>P1</td><td>CNTT</td></tr>
                  <tr><td class="cell-null">NULL</td><td class="cell-null">NULL</td><td><strong>P2</strong></td><td><strong>AI</strong></td></tr>
                </tbody>
              </table>
              <p class="ex-note">Giữ <strong>đủ bảng phải PB</strong> (thêm phòng AI, điền NULL bên trái).</p>
            </div>
            <div class="ex-card ex-warn">
              <div class="ex-card-title">4. Nối ngoài đầy đủ: <code class="inline-code">NV ⟗ PB</code> <span class="ex-meta">3 dòng</span></div>
              <table class="ex-tbl">
                <thead><tr><th>MANV</th><th>TEN</th><th>MAPHG</th><th>TENPHG</th></tr></thead>
                <tbody>
                  <tr><td>NV1</td><td>An</td><td>P1</td><td>CNTT</td></tr>
                  <tr><td><strong>NV2</strong></td><td><strong>Bình</strong></td><td class="cell-null">NULL</td><td class="cell-null">NULL</td></tr>
                  <tr><td class="cell-null">NULL</td><td class="cell-null">NULL</td><td><strong>P2</strong></td><td><strong>AI</strong></td></tr>
                </tbody>
              </table>
              <p class="ex-note">Giữ <strong>trọn cả 2 bên</strong> (cả Bình lẫn phòng AI)!</p>
            </div>
          </div>
          <p style="margin:0.35rem 0 0;font-size:0.88rem;color:var(--text-secondary);">💡 Em có thể bấm sang <strong>Tab 5 — Bảng Tính X⁺ &amp; JOIN (Công cụ 2)</strong> để bấm nút xem mô phỏng trực tiếp 4 phép JOIN trên bảng <code class="inline-code">customer</code> &amp; <code class="inline-code">orders</code> nữa nhé!</p>
        </div>
      </div>
    `,
    minichecks: [
      {
        unit: "Mục 1 · Phép gom nhóm ℱ theo thuộc tính",
        question: "Để tính số lượng nhân viên và lương trung bình của TỪNG phòng ban từ NHANVIEN(MANV, TENNV, LUONG, MAPHG), viết thế nào cho đúng chuẩn slide UET?",
        options: [
          "ℱ_(MAPHG, COUNT(MANV), AVG(LUONG))(NHANVIEN)",
          "COUNT(MANV), AVG(LUONG) ℱ_(MAPHG)(NHANVIEN)",
          "σ_(MAPHG)(ℱ_(COUNT(MANV), AVG(LUONG))(NHANVIEN))",
          "MAPHG ℱ_(COUNT(MANV), AVG(LUONG))(NHANVIEN)"
        ],
        answer: 3,
        explain: "Đúng rồi! Thuộc tính gom nhóm (MAPHG) luôn viết ở CHỈ SỐ DƯỚI BÊN TRÁI của chữ ℱ, còn các hàm kết hợp viết ở chỉ số dưới bên phải."
      },
      {
        unit: "Mục 1 · Phép ℱ tính trên TOÀN BẢNG (không gom nhóm)",
        question: "Trong bài toán tính lương trung bình TOÀN CÔNG TY bằng phép ℱ trên NHANVIEN, cách viết và số dòng kết quả đúng là:",
        options: [
          "Để trống bên trái chữ ℱ: ℱ_(AVG(LUONG))(NHANVIEN) — trả về đúng 1 dòng",
          "Ghi ALL ở bên trái chữ ℱ: ALL ℱ_(AVG(LUONG))(NHANVIEN) — trả về 1 dòng",
          "Ghi MANV ở bên trái chữ ℱ: MANV ℱ_(AVG(LUONG))(NHANVIEN) — trả về 1 dòng",
          "Để trống bên trái chữ ℱ: ℱ_(AVG(LUONG))(NHANVIEN) — trả về số dòng bằng số NV"
        ],
        answer: 0,
        explain: "Chuẩn không cần chỉnh! Khi bỏ trống bên trái chữ ℱ, toàn bộ bảng được xem là 1 nhóm duy nhất → trả về đúng 1 dòng 1 cột chứa giá trị thống kê chung!"
      },
      {
        unit: "Mục 2 · Phép nối ngoài trái (⟕)",
        question: "Đề yêu cầu: 'Cho biết họ tên TẤT CẢ nhân viên và tên phòng ban mà họ làm trưởng phòng (nếu không làm trưởng phòng thì để NULL)'. Ta phải dùng biểu thức nào?",
        options: [
          "π_(TENNV, TENPHG)(NHANVIEN ⋈_(MANV = TRPHG) PHONGBAN)",
          "π_(TENNV, TENPHG)(NHANVIEN ⟕_(MANV = TRPHG) PHONGBAN)",
          "π_(TENNV, TENPHG)(NHANVIEN ⟖_(MANV = TRPHG) PHONGBAN)",
          "π_(TENNV, TENPHG)(NHANVIEN ⟗_(MANV = TRPHG) PHONGBAN)"
        ],
        answer: 1,
        explain: "Chính xác! Vì cần giữ TOÀN BỘ bảng NHANVIEN (đặt bên trái), ta dùng nối ngoài trái ⟕. Nếu dùng nối thường ⋈ sẽ vứt mất nhân viên không phải trưởng phòng, còn ⟖ hoặc ⟗ lại giữ thêm các phòng ban lẻ!"
      },
      {
        unit: "Mục 2 · Phân biệt ⟕, ⟖ và ⟗",
        question: "Giả sử bảng phải S có một dòng s0 không khớp với bất kỳ dòng nào ở bảng trái R. Dòng s0 này sẽ xuất hiện (với các cột của R điền NULL) trong những phép nối nào?",
        options: [
          "Chỉ trong phép R ⟕ S và R ⟗ S",
          "Chỉ trong phép R ⋈ S và R ⟕ S",
          "Trong cả phép R ⟖ S và R ⟗ S",
          "Chỉ trong duy nhất phép R ⟗ S"
        ],
        answer: 2,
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
                <td>Trong <code class="inline-code">BOOL</code>: <strong>0 là false, mọi số khác 0 là true</strong> (vd: cột <code class="inline-code">isActive BOOL</code> gán <code class="inline-code">5</code> vẫn là <code class="inline-code">true</code>, <code class="inline-code">0</code> là <code class="inline-code">false</code>). Có <code class="inline-code">SIGNED</code> / <code class="inline-code">UNSIGNED</code> (vd: tuổi dùng <code class="inline-code">TINYINT UNSIGNED</code> 0..255 gọn hơn <code class="inline-code">INT</code> 4B).</td>
              </tr>
              <tr>
                <td><strong>Số thực / Tiền tệ</strong></td>
                <td><code class="inline-code">FLOAT</code> (4B, ~7 số), <code class="inline-code">DOUBLE</code> (8B, ~15 số), <code class="inline-code">DECIMAL(M, D)</code> (tối đa 65 chữ số, 30 sau dấu phẩy).</td>
                <td><code class="inline-code">FLOAT/DOUBLE</code> là số <strong>xấp xỉ</strong>; lưu <strong>tiền tệ/tài chính</strong> PHẢI dùng <code class="inline-code">DECIMAL</code>. <em>Ví dụ:</em> lưu giá <code class="inline-code">125000.50</code> dùng <code class="inline-code">DECIMAL(10, 2)</code> chính xác từng xu (tổng 10 chữ số, 2 số lẻ), không dùng <code class="inline-code">FLOAT</code> kẻo lệch làm tròn.</td>
              </tr>
              <tr>
                <td><strong>Chuỗi ký tự</strong></td>
                <td><code class="inline-code">CHAR(n)</code> (cố định, max 255) · <code class="inline-code">VARCHAR(n)</code> (biến đổi, max 65,535) · <code class="inline-code">TEXT</code> (65,535 ký tự) · <code class="inline-code">BLOB</code> (nhị phân/ảnh) · <code class="inline-code">ENUM</code> (chọn 1) · <code class="inline-code">SET</code> (chọn 0..nhiều, max 64).</td>
                <td><strong>Bẫy dung lượng (Slide 15 TH1):</strong> Lưu <code class="inline-code">'ab'</code> vào <code class="inline-code">CHAR(4)</code> tốn <strong>4 byte</strong>; vào <code class="inline-code">VARCHAR(4)</code> tốn <strong>3 byte</strong> (2 + 1 byte độ dài); lưu <code class="inline-code">''</code> vào <code class="inline-code">VARCHAR(4)</code> tốn <strong>1 byte</strong>!<br/><em>Ví dụ ENUM vs SET:</em> <code class="inline-code">ENUM('Nam','Nu')</code> chỉ chọn 1 giá trị (<code class="inline-code">'Nam'</code>), còn <code class="inline-code">SET('Doc','Boi','Code')</code> lưu được nhiều giá trị cùng lúc như <code class="inline-code">'Doc,Code'</code>.</td>
              </tr>
              <tr>
                <td><strong>Ngày giờ</strong></td>
                <td><code class="inline-code">DATE</code> (<code class="inline-code">YYYY-MM-DD</code>) · <code class="inline-code">TIMESTAMP(fsp)</code> (Unix UTC: <strong>1970..2038</strong>) · <code class="inline-code">DATETIME(fsp)</code> (1000..9999) · <code class="inline-code">TIME(fsp)</code> (<code class="inline-code">-838:59:59..838:59:59</code>) · <code class="inline-code">YEAR</code> (1901..2155 &amp; 0000).</td>
                <td><code class="inline-code">TIMESTAMP</code> bị giới hạn đến năm <strong>2038</strong>; <code class="inline-code">DATETIME</code> rộng hơn; <code class="inline-code">fsp</code> từ 0..6.<br/><em>Ví dụ:</em> lưu <code class="inline-code">'2045-01-01 00:00:00'</code> vào <code class="inline-code">TIMESTAMP</code> bị báo lỗi tràn năm 2038, còn <code class="inline-code">DATETIME</code> lưu bình thường; <code class="inline-code">DATE</code> viết chuẩn <code class="inline-code">'2026-05-20'</code>.</td>
              </tr>
            </tbody>
          </table>
        </div>
        <div class="callout callout-def">
          <div class="callout-title">📌 Cấu hình &amp; CLI MySQL (Slide 3–6 TH1)</div>
          <p style="margin:0;">File cấu hình: <code class="inline-code">my.ini</code> (Windows) / <code class="inline-code">my.cnf</code> (Linux, Mac) với các tùy chọn <code class="inline-code">port, basedir, datadir</code>. Kết nối dòng lệnh chú ý: <code class="inline-code">-p</code> (<strong>chữ thường</strong> = mật khẩu) khác <code class="inline-code">-P</code> (<strong>chữ HOA</strong> = cổng port)! <em>Ví dụ:</em> <code class="inline-code">mysql -u root -p -P 3307</code> (đăng nhập user <code class="inline-code">root</code>, hỏi mật khẩu, qua cổng <code class="inline-code">3307</code>). Lệnh tạo/chọn/xóa DB: <code class="inline-code">CREATE DATABASE uet_db;</code>, <code class="inline-code">SHOW DATABASES;</code>, <code class="inline-code">USE uet_db;</code>, <code class="inline-code">DROP DATABASE uet_db;</code>.</p>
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
            <li><strong><code class="inline-code">DROP TABLE</code> vs <code class="inline-code">DELETE FROM</code>:</strong> <code class="inline-code">DELETE</code> chỉ xóa dữ liệu (giữ vỏ bảng); <code class="inline-code">DROP TABLE</code> xóa sạch cả cấu trúc lẫn dữ liệu và bị chặn nếu bảng con còn khóa ngoại trỏ tới.<br/><em>Ví dụ:</em> <code class="inline-code">DELETE FROM orders;</code> làm bảng còn 0 dòng nhưng vẫn <code class="inline-code">INSERT</code> lại được; còn <code class="inline-code">DROP TABLE orders;</code> xóa bay luôn cả cái bảng.</li>
            <li><strong>Lỗi <code class="inline-code">ERROR 1451</code>:</strong> Xóa dòng ở bảng cha đang bị bảng con tham chiếu mà FK để mặc định (không có <code class="inline-code">ON DELETE CASCADE</code> / <code class="inline-code">SET NULL</code>).<br/><em>Ví dụ:</em> chạy <code class="inline-code">DELETE FROM productlines WHERE productLine = 'Classic Cars';</code> khi bảng <code class="inline-code">products</code> vẫn còn xe thuộc dòng này → lập tức dính <code class="inline-code">ERROR 1451</code>!</li>
            <li><strong><code class="inline-code">LAST_INSERT_ID()</code> (Slide 50 TH2):</strong> Khi 1 câu <code class="inline-code">INSERT</code> chèn <strong>nhiều dòng</strong> vào cột <code class="inline-code">AUTO_INCREMENT</code>, nó trả về ID của <strong>dòng ĐẦU TIÊN</strong> (không phải dòng cuối!).<br/><em>Ví dụ:</em> <code class="inline-code">INSERT INTO t(name) VALUES ('A'), ('B'), ('C');</code> sinh ID <code class="inline-code">11, 12, 13</code> → gọi <code class="inline-code">SELECT LAST_INSERT_ID();</code> trả về <strong><code class="inline-code">11</code></strong>!</li>
          </ol>
        </div>
      </div>
    `,
    minichecks: [
      {
        unit: "Mục 1 · Kiểu số, BOOL & Tiền tệ",
        question: "Nhận định nào ĐÚNG về kiểu dữ liệu số trong MySQL (Slide 11–13 Thực hành 1)?",
        options: [
          "FLOAT và DOUBLE lưu số chính xác tuyệt đối nên chuyên dùng cho tiền tệ",
          "INT chiếm 8 byte bộ nhớ, còn BIGINT chiếm 4 byte và không có UNSIGNED",
          "Trong kiểu BOOL chỉ cho phép nhập đúng 0 hoặc 1, nhập số 5 sẽ báo lỗi",
          "DECIMAL lưu dấu phẩy tĩnh chính xác; trong BOOL số 0 là false, khác 0 là true"
        ],
        answer: 3,
        explain: "Chắc kiến thức rồi đấy em! Nhớ kích thước: TINYINT 1B, SMALLINT 2B, MEDIUMINT 3B, INT 4B, BIGINT 8B; FLOAT/DOUBLE xấp xỉ; DECIMAL chính xác tuyệt đối cho tiền tệ; BOOL = TINYINT(1) (0 = false, khác 0 = true)!"
      },
      {
        unit: "Mục 1 · Bẫy dung lượng CHAR vs VARCHAR",
        question: "Trong MySQL (bộ mã 1 byte/ký tự ở Slide 15 Thực hành 1), khi lưu chuỗi 'ab' vào CHAR(4), lưu 'ab' vào VARCHAR(4), và lưu chuỗi rỗng '' vào VARCHAR(4), số byte tiêu tốn lần lượt là:",
        options: [
          "4 byte, 3 byte, 1 byte",
          "2 byte, 2 byte, 0 byte",
          "4 byte, 2 byte, 0 byte",
          "5 byte, 3 byte, 1 byte"
        ],
        answer: 0,
        explain: "Ăn trọn câu bẫy kinh điển! CHAR(4) luôn cố định 4 byte; VARCHAR(4) tốn (độ dài thực + 1 byte lưu độ dài) nên 'ab' tốn 2 + 1 = 3 byte, còn '' tốn 0 + 1 = 1 byte!"
      },
      {
        unit: "Mục 1 · Kiểu ngày giờ (TIMESTAMP vs DATETIME) & ENUM/SET",
        question: "Khẳng định nào sau đây ĐÚNG về TIMESTAMP, DATETIME, ENUM và SET trong MySQL?",
        options: [
          "TIMESTAMP lưu năm 1000..9999 rộng hơn DATETIME; ENUM chọn được nhiều giá trị",
          "TIMESTAMP giới hạn 1970..2038, DATETIME 1000..9999; SET chọn được nhiều giá trị",
          "TIMESTAMP và DATETIME có cùng phạm vi năm; ENUM và SET đều chỉ chọn 1 giá trị",
          "DATE dùng định dạng DD-MM-YYYY; TIMESTAMP không hỗ trợ độ chính xác phần giây"
        ],
        answer: 1,
        explain: "Đúng từng chi tiết một! TIMESTAMP giới hạn đến năm 2038 (Unix UTC), DATETIME 1000..9999; ENUM chọn 1, SET chọn 0..nhiều (max 64); DATE chuẩn 'YYYY-MM-DD', fsp từ 0..6."
      },
      {
        unit: "Mục 1 · File cấu hình & Cờ CLI MySQL",
        question: "Khi kết nối MySQL bằng dòng lệnh: `mysql -u root -p -P 3307`, hai tham số `-p` (chữ thường) và `-P` (chữ HOA) lần lượt có ý nghĩa gì?",
        options: [
          "-p là cổng kết nối (port), -P là mật khẩu (password)",
          "-p là tên cơ sở dữ liệu, -P là đường dẫn file my.ini",
          "-p là mật khẩu (password), -P là cổng kết nối (port)",
          "-p là tên máy chủ (host), -P là số luồng kết nối"
        ],
        answer: 2,
        explain: "Chú ý viết hoa/thường trong CLI MySQL nhé (Slide 6 Thực hành 1): `-p` thường là password, `-P` HOA là port! Và file cấu hình trên Windows là `my.ini`, trên Linux/Mac là `my.cnf`."
      },
      {
        unit: "Mục 2 · DDL — ALTER TABLE MODIFY vs CHANGE",
        question: "Trong MySQL, sự khác nhau giữa ALTER TABLE t MODIFY và ALTER TABLE t CHANGE là gì?",
        options: [
          "MODIFY dùng để đổi tên bảng, còn CHANGE dùng để đổi tên cột và kiểu dữ liệu",
          "MODIFY chỉ đổi kiểu dữ liệu/ràng buộc, còn CHANGE đổi tên cột và phải ghi lại kiểu",
          "MODIFY bắt buộc đổi đồng thời tên cột và kiểu, còn CHANGE chỉ đổi tên không cần kiểu",
          "Hai câu lệnh có cú pháp hoàn toàn giống nhau, chỉ khác tên gọi theo phiên bản MySQL"
        ],
        answer: 1,
        explain: "Chuẩn luôn em! Ghi nhớ: CHANGE old_name new_name data_type — rất nhiều bạn quên khai báo lại data_type sau new_name nên bị lỗi cú pháp (Slide 3 Thực hành 2)."
      },
      {
        unit: "Mục 2 · DML & 3 Bẫy thực hành (DROP vs DELETE, 1451, LAST_INSERT_ID)",
        question: "Khi 1 câu lệnh INSERT chèn đồng thời 3 dòng mới vào cột AUTO_INCREMENT (sinh ID 11, 12, 13), kết quả hàm LAST_INSERT_ID() trả về là gì?",
        options: [
          "Trả về 11 (ID của dòng đầu tiên)",
          "Trả về 13 (ID của dòng cuối cùng)",
          "Trả về 3 (tổng số dòng vừa chèn)",
          "Trả về NULL (do chèn nhiều dòng)"
        ],
        answer: 0,
        explain: "Xuất sắc! Slide 50 Thực hành 2 nhấn mạnh: khi 1 câu INSERT chèn nhiều dòng, LAST_INSERT_ID() trả về ID của dòng ĐẦU TIÊN (11). Nhớ thêm: DELETE giữ vỏ bảng còn DROP xóa cả bảng, và xóa dòng cha đang bị FK trỏ sẽ gặp ERROR 1451!"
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
          <li><strong>Tại sao <code class="inline-code">WHERE</code> KHÔNG dùng được bí danh <code class="inline-code">AS</code>?</strong> Vì <code class="inline-code">WHERE</code> (bước 2) chạy <em>trước</em> <code class="inline-code">SELECT</code> (bước 5), lúc đó bí danh chưa ra đời! Nhưng <code class="inline-code">ORDER BY</code> (bước 6) chạy <em>sau</em> <code class="inline-code">SELECT</code> nên dùng bí danh thoải mái! (Riêng MySQL ưu ái cho dùng bí danh cả trong <code class="inline-code">GROUP BY</code> và <code class="inline-code">HAVING</code>).<br/><em>Ví dụ:</em> <code class="inline-code">SELECT customerName AS Ten FROM customers WHERE Ten = 'Mini';</code> → <strong>LỖI</strong> <code class="inline-code">Unknown column 'Ten'</code>, nhưng đổi thành <code class="inline-code">... ORDER BY Ten;</code> thì chạy ngon!</li>
          <li><strong>Tại sao <code class="inline-code">WHERE</code> KHÔNG dùng được <code class="inline-code">SUM(), COUNT(), AVG()</code>?</strong> Vì <code class="inline-code">WHERE</code> lọc từng dòng <em>trước khi</em> <code class="inline-code">GROUP BY</code> chia nhóm! Muốn lọc trên kết quả hàm nhóm, <strong>bắt buộc dùng <code class="inline-code">HAVING</code></strong>.<br/><em>Ví dụ:</em> <code class="inline-code">SELECT customerNumber FROM payments WHERE SUM(amount) &gt; 1000;</code> → <strong>LỖI</strong>; phải viết <code class="inline-code">... GROUP BY customerNumber HAVING SUM(amount) &gt; 1000;</code>.</li>
          <li><strong>Thứ tự ưu tiên logic:</strong> <code class="inline-code">AND</code> ưu tiên hơn <code class="inline-code">OR</code>. Khi viết <code class="inline-code">WHERE jobTitle = 'Sales Rep' AND (officeCode = '1' OR officeCode = '4')</code> mà quên ngoặc tròn → MySQL hiểu thành <code class="inline-code">(jobTitle = 'Sales Rep' AND officeCode = '1') OR officeCode = '4'</code>, kéo nhầm luôn cả Giám đốc ở văn phòng 4!</li>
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
                <td><code class="inline-code">COUNT(*)</code> đếm mọi dòng; <code class="inline-code">COUNT(col)</code> <strong>bỏ qua NULL</strong>; <code class="inline-code">COUNT(DISTINCT col)</code> bỏ trùng &amp; bỏ NULL.<br/><em>Ví dụ:</em> 3 dòng có <code class="inline-code">state = ('CA', NULL, 'CA')</code> ⇒ <code class="inline-code">COUNT(*) = 3</code>, <code class="inline-code">COUNT(state) = 2</code>, <code class="inline-code">COUNT(DISTINCT state) = 1</code>.</td>
              </tr>
              <tr>
                <td><strong>Nối chuỗi NULL</strong></td>
                <td><code class="inline-code">CONCAT(addr1, ', ', addr2)</code> → nếu <code class="inline-code">addr2</code> NULL thì cả chuỗi thành NULL!</td>
                <td>Dùng <code class="inline-code">CONCAT_WS(', ', addr1, addr2)</code> (tự bỏ qua NULL).<br/><em>Ví dụ:</em> <code class="inline-code">CONCAT('12 Xuân Thủy', ', ', NULL)</code> ra <code class="inline-code">NULL</code>, còn <code class="inline-code">CONCAT_WS(', ', '12 Xuân Thủy', NULL)</code> ra <code class="inline-code">'12 Xuân Thủy'</code>.</td>
              </tr>
              <tr>
                <td><strong>NOT IN dính NULL</strong></td>
                <td><code class="inline-code">WHERE employeeNumber NOT IN (SELECT reportsTo FROM employees)</code> → <strong>0 dòng!</strong> (Vì sếp tổng có <code class="inline-code">reportsTo = NULL</code>).</td>
                <td>Dùng <code class="inline-code">NOT EXISTS</code> hoặc thêm <code class="inline-code">WHERE reportsTo IS NOT NULL</code> trong subquery hoặc dùng <code class="inline-code">LEFT JOIN ... IS NULL</code>.</td>
              </tr>
              <tr>
                <td><strong>Subquery trong FROM</strong></td>
                <td>Quên đặt bí danh cho bảng dẫn xuất → báo lỗi 1248.</td>
                <td>Bắt buộc viết <code class="inline-code">FROM (SELECT ...) AS ten_bang_tam</code>.<br/><em>Ví dụ:</em> <code class="inline-code">SELECT MAX(c) FROM (SELECT COUNT(*) AS c FROM orders GROUP BY customerNumber) AS t;</code> (thiếu <code class="inline-code">AS t</code> là dính lỗi 1248 ngay).</td>
              </tr>
              <tr>
                <td><strong>Subquery trong SELECT</strong></td>
                <td>Trả về nhiều hơn 1 dòng → báo lỗi 1242!</td>
                <td>Phải trả về đúng <strong>1 dòng, 1 cột</strong>.<br/><em>Ví dụ đúng:</em> <code class="inline-code">SELECT c.customerName, (SELECT COUNT(*) FROM orders o WHERE o.customerNumber = c.customerNumber) AS soDon FROM customers c;</code></td>
              </tr>
              <tr>
                <td><strong>Hoa/thường &amp; Vị trí</strong></td>
                <td>Tưởng <code class="inline-code">LIKE</code> và <code class="inline-code">REPLACE</code> giống nhau; tưởng <code class="inline-code">SUBSTRING</code> đếm từ 0.</td>
                <td><code class="inline-code">LIKE</code> mặc định <strong>không</strong> phân biệt hoa thường; <code class="inline-code">REPLACE</code> <strong>CÓ</strong> phân biệt hoa thường! <code class="inline-code">SUBSTRING</code> tính từ <strong>1</strong>, còn <code class="inline-code">LIMIT S, N</code> tính vị trí S từ <strong>0</strong>.<br/><em>Ví dụ:</em> <code class="inline-code">'Classic' LIKE 'classic'</code> → <code class="inline-code">1</code> (Đúng), nhưng <code class="inline-code">REPLACE('Classic', 'classic', 'Old')</code> vẫn ra <code class="inline-code">'Classic'</code>! <code class="inline-code">SUBSTRING('UET', 1, 2)</code> → <code class="inline-code">'UE'</code>; <code class="inline-code">LIMIT 10, 5</code> bỏ 10 dòng đầu, lấy dòng 11..15.</td>
              </tr>
            </tbody>
          </table>
        </div>
        <div class="step-box" style="margin-top:0.65rem;">
          <strong>🔎 Nhìn tận mắt 2 bẫy NULL hay rớt điểm nhất trên bảng mini:</strong>
          <div class="ex-grid-2">
            <div class="ex-card">
              <div class="ex-card-title">Bẫy 1: Phân biệt 3 hàm COUNT khi có NULL</div>
              <div class="ex-row" style="margin:0.35rem 0;">
                <table class="ex-tbl" style="width:auto;">
                  <thead><tr><th>id</th><th>state</th></tr></thead>
                  <tbody>
                    <tr><td>1</td><td>CA</td></tr>
                    <tr><td>2</td><td class="cell-null">NULL</td></tr>
                    <tr><td>3</td><td>CA</td></tr>
                  </tbody>
                </table>
                <div class="ex-arrow">⇒</div>
                <table class="ex-tbl" style="width:auto;">
                  <thead><tr><th>Hàm gọi</th><th>Kết quả</th></tr></thead>
                  <tbody>
                    <tr><td><code class="inline-code">COUNT(*)</code></td><td><strong>3</strong> (mọi dòng)</td></tr>
                    <tr><td><code class="inline-code">COUNT(state)</code></td><td><strong>2</strong> (bỏ NULL)</td></tr>
                    <tr class="row-ok"><td><code class="inline-code">COUNT(DISTINCT state)</code></td><td><strong>1</strong> (bỏ trùng &amp; NULL)</td></tr>
                  </tbody>
                </table>
              </div>
            </div>
            <div class="ex-card">
              <div class="ex-card-title">Bẫy 2: <code class="inline-code">NOT IN</code> ra 0 dòng vì sếp tổng có NULL</div>
              <div class="ex-row" style="margin:0.35rem 0;">
                <table class="ex-tbl" style="width:auto;">
                  <thead><tr><th>empNo</th><th>reportsTo</th></tr></thead>
                  <tbody>
                    <tr class="row-err"><td>1002</td><td class="cell-null">NULL</td></tr>
                    <tr><td>1056</td><td>1002</td></tr>
                    <tr><td>1101</td><td>1056</td></tr>
                  </tbody>
                </table>
                <div class="ex-arrow">⇒</div>
                <table class="ex-tbl" style="width:auto;">
                  <thead><tr><th>Cách viết</th><th>Kết quả</th></tr></thead>
                  <tbody>
                    <tr class="row-err"><td><code class="inline-code">NOT IN (SELECT reportsTo...)</code></td><td><strong>0 dòng ❌</strong></td></tr>
                    <tr class="row-ok"><td><code class="inline-code">NOT EXISTS (...)</code></td><td><strong>1101 ✓</strong></td></tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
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
          "SELECT customerName AS Ten FROM customers WHERE CHAR_LENGTH(customerName) > 10;",
          "SELECT customerName AS Ten FROM customers WHERE CHAR_LENGTH(Ten) > 10;",
          "SELECT country, COUNT(*) AS sl FROM customers GROUP BY country HAVING sl > 5;"
        ],
        answer: 2,
        explain: "Quá chuẩn! Câu C lỗi Unknown column 'Ten' vì WHERE chạy TRƯỚC SELECT nên chưa hề biết bí danh Ten là gì (Slide 42–43 Thực hành 2)."
      },
      {
        unit: "Mục 1 · Thứ tự thực thi 1→7 & Ưu tiên AND/OR",
        question: "Thứ tự thực thi thực sự bên trong MySQL của các mệnh đề truy vấn SELECT là gì?",
        options: [
          "SELECT → FROM/JOIN → WHERE → GROUP BY → HAVING → ORDER BY → LIMIT",
          "FROM/JOIN → GROUP BY → WHERE → HAVING → SELECT → ORDER BY → LIMIT",
          "FROM/JOIN → WHERE → SELECT → GROUP BY → HAVING → ORDER BY → LIMIT",
          "FROM/JOIN → WHERE → GROUP BY → HAVING → SELECT → ORDER BY → LIMIT"
        ],
        answer: 3,
        explain: "Ghi lòng tạc dạ thứ tự 1→7 này nhé em! Vì WHERE chạy trước GROUP BY nên không dùng được SUM/COUNT; và WHERE chạy trước SELECT nên không dùng được bí danh AS!"
      },
      {
        unit: "Mục 2 · Bẫy NULL (IS NULL, CONCAT_WS, NOT IN)",
        question: "Vì sao câu lệnh `SELECT employeeNumber FROM employees WHERE employeeNumber NOT IN (SELECT reportsTo FROM employees);` trả về 0 DÒNG dù có nhiều nhân viên không phải sếp?",
        options: [
          "Vì truy vấn con không được phép tham chiếu tới cùng bảng với truy vấn ngoài",
          "Vì cột reportsTo chứa NULL khiến phép so sánh NOT IN đánh giá ra UNKNOWN",
          "Vì MySQL bắt buộc mệnh đề NOT IN phải đi kèm với từ khóa DISTINCT bên trong",
          "Vì toán tử NOT IN chỉ so sánh được kiểu chuỗi, không so sánh được số nguyên"
        ],
        answer: 1,
        explain: "Đúng bẫy chết người ở Slide Thực hành 4! Khi subquery có NULL (sếp tổng có reportsTo = NULL), `x NOT IN (..., NULL)` luôn trả về UNKNOWN ⇒ 0 dòng! Cần dùng NOT EXISTS, LEFT JOIN ... IS NULL, hoặc thêm WHERE reportsTo IS NOT NULL."
      },
      {
        unit: "Mục 2 · Lỗi Subquery 1248 / 1242 & Vị trí SUBSTRING / LIMIT",
        question: "Nhận định nào sau đây ĐÚNG về các bẫy cú pháp và hàm trong MySQL?",
        options: [
          "Subquery trong FROM bắt buộc có bí danh; thiếu bí danh sẽ gặp lỗi 1248",
          "Subquery trong SELECT trả về nhiều dòng vẫn chạy và tự lấy dòng đầu tiên",
          "Hàm REPLACE() mặc định không phân biệt chữ hoa/thường giống toán tử LIKE",
          "Hàm SUBSTRING('UET', 0, 2) tính từ vị trí 0 nên trả về kết quả là 'UE'"
        ],
        answer: 0,
        explain: "Chuẩn xác tuyệt đối! Nhớ trọn bộ: thiếu alias bảng dẫn xuất trong FROM → lỗi 1248; subquery trong SELECT > 1 dòng → lỗi 1242; REPLACE CÓ phân biệt hoa/thường (khác LIKE); SUBSTRING tính từ 1 còn LIMIT offset từ 0!"
      },
      {
        unit: "Mục 3 · Mẫu tìm MAX/MIN chống mất đồng hạng",
        question: "Để tìm TẤT CẢ các văn phòng (officeCode) có số nhân viên ĐÔNG NHẤT, vì sao cách dùng `ORDER BY COUNT(*) DESC LIMIT 1` dễ làm mất điểm tự luận?",
        options: [
          "Vì MySQL không cho phép kết hợp mệnh đề LIMIT với hàm nhóm COUNT(*)",
          "Vì LIMIT 1 chạy trước ORDER BY nên luôn lấy ngẫu nhiên văn phòng đầu bảng",
          "Vì nếu có nhiều văn phòng cùng đạt số nhân viên cao nhất, LIMIT 1 bỏ sót đồng hạng",
          "Vì ORDER BY không thể sắp xếp theo biểu thức COUNT(*) nếu chưa đặt bí danh"
        ],
        answer: 2,
        explain: "Tuyệt vời! Chỉ dùng LIMIT 1 khi đề nói rõ 'lấy 1 kết quả' hoặc 'Top N'; còn hễ đề nói 'lớn nhất / nhiều nhất' thì dùng HAVING COUNT(*) = (SELECT MAX(cnt) FROM (...) AS t) hoặc >= ALL để bắt đủ mọi đồng hạng!"
      },
      {
        unit: "Mục 3 · Mẫu đếm có điều kiện trên 1 dòng",
        question: "Trong Mẫu 4 (đếm số đơn đã giao trong từng tháng), vì sao dùng `SUM(IF(status = 'Shipped', 1, 0))` mà KHÔNG dùng `COUNT(IF(status = 'Shipped', 1, 0))`?",
        options: [
          "Vì hàm COUNT trong MySQL không chấp nhận biểu thức điều kiện IF bên trong",
          "Vì COUNT tính cả giá trị 0 (chỉ bỏ qua NULL) nên sẽ đếm toàn bộ số đơn hàng",
          "Vì COUNT luôn bỏ qua các giá trị trùng lặp bằng 1 nên kết quả tối đa chỉ bằng 1",
          "Vì hai cách viết cho kết quả giống nhau nhưng SUM chạy nhanh hơn COUNT"
        ],
        answer: 1,
        explain: "Bẫy kinh điển của Thực hành 2–3 đấy em! SUM cộng dồn 1 và 0 nên ra đúng số đơn khớp; còn COUNT chỉ bỏ qua NULL nên nếu viết số 0 vào nhánh else là nó đếm sạch mọi dòng (muốn dùng COUNT phải viết NULL thay cho 0)!"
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
            <li><strong>Nguyên tắc 1:</strong> Rõ ràng về ý nghĩa (quan hệ, thuộc tính) — mỗi lược đồ tương ứng với <strong>một kiểu thực thể hoặc một liên kết</strong>. <em>Ví dụ:</em> tách riêng bảng <code class="inline-code">NHANVIEN</code> và bảng <code class="inline-code">PHONGBAN</code>, không trộn chung 2 thực thể vào 1 bảng.</li>
            <li><strong>Nguyên tắc 2:</strong> Tránh dư thừa và <strong>3 dị thường cập nhật</strong> (sửa, xóa, chèn) — xem ngay ví dụ bảng gộp <code class="inline-code">NHANVIEN_PHONG</code> bên dưới.</li>
            <li><strong>Nguyên tắc 3:</strong> Tránh đặt các thuộc tính có <strong>nhiều giá trị NULL</strong>. <em>Ví dụ:</em> không nhét cột <code class="inline-code">DeTaiTienSi</code> vào bảng 1.000 công nhân khi chỉ có 5 người học tiến sĩ (tạo ra 995 ô <code class="inline-code">NULL</code> lãng phí).</li>
            <li><strong>Nguyên tắc 4:</strong> Các quan hệ nối với điều kiện bằng nên dựa trên <strong>khóa chính / khóa ngoại</strong> để <strong>không sinh ra các bộ "giả"</strong>. <em>Ví dụ:</em> nối <code class="inline-code">NHANVIEN</code> với <code class="inline-code">PHONGBAN</code> theo <code class="inline-code">MAPHG</code> (PK–FK), không nối qua cột <code class="inline-code">DiaDiem</code>.</li>
          </ol>
          <p style="margin:0.4rem 0 0;font-size:0.9rem;"><em>Ghi nhớ thêm (Slide 2, 7):</em> Lược đồ tốt xét ở <strong>2 mức</strong> (mức khái niệm/logic &amp; mức cài đặt). Dư thừa sinh ra do <strong>(1) phụ thuộc lẫn nhau giữa các thuộc tính</strong> (vd: <code class="inline-code">Điểm → TB → Xếp loại</code>; <code class="inline-code">Mã phòng → Tên phòng</code>) và <strong>(2) thuộc tính đa trị trong ER</strong> (vd: 1 nhân viên có 3 bằng cấp mà lưu chung bảng chính sẽ lặp lại Họ tên, Lương 3 dòng).</p>
        </div>
        <div class="callout callout-analogy">
          <div class="callout-title">💡 Ví dụ bảng NHANVIEN_PHONG (Slide 4 &amp; 8 Chương 4)</div>
          <p>Giả sử em gộp Nhân viên và Đơn vị vào chung 1 bảng — nhìn ngay vào 3 dòng dữ liệu bên dưới là thấy rõ lỗi:</p>
          <div class="ex-row">
            <div class="ex-card" style="flex:1 1 420px;">
              <div class="ex-card-title">NHANVIEN_PHONG (Bảng gộp bị dư thừa)</div>
              <div class="table-wrap">
                <table class="ex-tbl">
                  <thead><tr><th><u>Manv</u></th><th>Ho</th><th>Ten</th><th>Donvi</th><th>Maql</th><th>Vấn đề phát sinh</th></tr></thead>
                  <tbody>
                    <tr><td>NV01</td><td>Nguyễn</td><td>An</td><td class="cell-dup">Đào tạo</td><td class="cell-dup">11002</td><td rowspan="2" style="vertical-align:middle;white-space:normal;">Lặp đi lặp lại <code class="inline-code">Đào tạo | 11002</code> 500 dòng → đổi sếp phải sửa 500 lần!</td></tr>
                    <tr><td>NV02</td><td>Trần</td><td>Bình</td><td class="cell-dup">Đào tạo</td><td class="cell-dup">11002</td></tr>
                    <tr class="row-err"><td>NV03</td><td>Lê</td><td>Chi</td><td><strong>Hành chính</strong></td><td>11005</td><td style="white-space:normal;">NV duy nhất phòng HC — xóa dòng này là bay màu luôn phòng HC!</td></tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
          <ul>
            <li><strong>Lãng phí bộ nhớ</strong> vì lưu trùng lặp.</li>
            <li><strong>3 Dị thường cập nhật (Update Anomalies):</strong>
              <ol>
                <li><strong>Dị thường SỬA (Modification):</strong> Phòng Đào tạo đổi trưởng phòng từ <code class="inline-code">11002</code> sang <code class="inline-code">11009</code> → em phải sửa đủ 500 dòng, lỡ sót 1 dòng là dữ liệu "ông nói gà bà nói vịt" (mất nhất quán!).</li>
                <li><strong>Dị thường XÓA (Deletion):</strong> Nhân viên cuối cùng của phòng Hành chính (<code class="inline-code">NV03</code>) nghỉ việc, em xóa dòng đó đi → <strong>bay màu luôn thông tin về phòng Hành chính</strong>!</li>
                <li><strong>Dị thường CHÈN (Insertion):</strong> Công ty mới lập phòng AI nhưng chưa tuyển nhân viên nào → không thêm phòng AI vào bảng được vì khóa chính <code class="inline-code">Manv</code> không được phép <code class="inline-code">NULL</code>!</li>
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
          <p><strong>"Phụ thuộc hàm là tính chất NGỮ NGHĨA của lược đồ (do nghiệp vụ quy định lúc thiết kế), KHÔNG được suy đoán chỉ từ một bảng dữ liệu ví dụ!"</strong><br/>
          <em>Ví dụ:</em> Thấy danh sách lớp hiện tại chỉ có 3 bạn tên <code class="inline-code">'An', 'Bình', 'Chi'</code> không trùng ai <strong>KHÔNG</strong> được kết luận <code class="inline-code">Ten → Masv</code>, vì kỳ sau hoàn toàn có thể có 2 bạn cùng tên <code class="inline-code">'An'</code>!</p>
          <p style="margin-bottom:0;"><em>Nhưng cẩn thận chiều ngược lại:</em> Từ một bảng dữ liệu cụ thể (như Slide 22 ngay bên dưới), em <strong>CÓ THỂ CHỨNG MINH một phụ thuộc hàm bị VI PHẠM (SAI)</strong> bằng cách chỉ ra <strong>2 dòng có cùng X nhưng khác Y</strong>!</p>
        </div>

        <div class="step-box">
          <strong>🔎 Làm thử ngay Bài tập Slide 22 Chương 4 (nhìn bảng dò ngay 2 dòng vi phạm!):</strong>
          <div class="ex-row">
            <div class="ex-card">
              <div class="ex-card-title">Thể hiện bảng R(A, B, C) <span class="ex-meta">6 dòng</span></div>
              <table class="ex-tbl">
                <thead><tr><th>Dòng</th><th>A</th><th>B</th><th>C</th></tr></thead>
                <tbody>
                  <tr class="row-err"><td><strong>#1</strong></td><td class="cell-dup">10</td><td>b1</td><td class="cell-dup">c1</td></tr>
                  <tr class="row-err"><td><strong>#2</strong></td><td class="cell-dup">10</td><td>b2</td><td>c2</td></tr>
                  <tr class="row-warn"><td><strong>#3</strong></td><td>11</td><td>b4</td><td class="cell-dup">c1</td></tr>
                  <tr><td>#4</td><td>12</td><td>b3</td><td>c4</td></tr>
                  <tr class="row-ok"><td>#5</td><td>13</td><td>b1</td><td>c1</td></tr>
                  <tr class="row-ok"><td>#6</td><td>14</td><td>b3</td><td>c4</td></tr>
                </tbody>
              </table>
            </div>
            <div class="ex-card" style="flex:1 1 320px;">
              <div class="ex-card-title">Kết quả kiểm tra 3 phụ thuộc hàm</div>
              <div class="table-wrap">
                <table class="ex-tbl">
                  <thead><tr><th>Kiểm tra</th><th>Dò trong bảng</th><th>Kết luận</th></tr></thead>
                  <tbody>
                    <tr class="row-err"><td><code class="inline-code">A → B</code></td><td style="white-space:normal;">Dòng <strong>#1 &amp; #2</strong> cùng <code class="inline-code">A = 10</code> nhưng <code class="inline-code">b1 ≠ b2</code></td><td><strong>❌ VI PHẠM</strong></td></tr>
                    <tr class="row-ok"><td><code class="inline-code">B → C</code></td><td style="white-space:normal;">Hễ <code class="inline-code">b1</code> đều ra <code class="inline-code">c1</code> (#1, #5); hễ <code class="inline-code">b3</code> đều ra <code class="inline-code">c4</code> (#4, #6)</td><td><strong>✓ Thỏa trên bảng này</strong></td></tr>
                    <tr class="row-err"><td><code class="inline-code">C → B</code></td><td style="white-space:normal;">Dòng <strong>#1 &amp; #3</strong> cùng <code class="inline-code">C = c1</code> nhưng <code class="inline-code">b1 ≠ b4</code></td><td><strong>❌ VI PHẠM</strong></td></tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>
    `,
    minichecks: [
      {
        unit: "Mục 1 · 3 Dị thường cập nhật (Sửa / Xóa / Chèn)",
        question: "Trong bảng gộp NHANVIEN_PHONG(Manv, Ho, Ten, Donvi, Maql), việc xóa dòng của nhân viên cuối cùng thuộc phòng Hành chính làm mất luôn toàn bộ thông tin về phòng Hành chính là ví dụ của dị thường nào?",
        options: [
          "Dị thường Sửa (Modification Anomaly)",
          "Dị thường Chèn (Insertion Anomaly)",
          "Dị thường Xóa (Deletion Anomaly)",
          "Dị thường Kết nối (Join Anomaly)"
        ],
        answer: 2,
        explain: "Chính xác! Xóa 1 thực thể mà làm bay màu luôn thông tin của thực thể khác gọi là Dị thường Xóa (Deletion Anomaly). Còn không thêm được phòng mới khi chưa có nhân viên là Dị thường Chèn; phải sửa 500 dòng dễ lệch là Dị thường Sửa."
      },
      {
        unit: "Mục 1 · 4 Nguyên tắc thiết kế lược đồ tốt",
        question: "Theo Slide 9 Chương 4, đâu KHÔNG PHẢI là một trong 4 nguyên tắc thiết kế lược đồ quan hệ tốt?",
        options: [
          "Mỗi lược đồ quan hệ ứng với một kiểu thực thể hoặc một mối liên kết",
          "Tránh dư thừa dữ liệu và tránh ba loại dị thường sửa, xóa, chèn",
          "Tránh thiết kế các thuộc tính phát sinh quá nhiều giá trị NULL",
          "Gộp mọi thực thể liên quan vào một bảng duy nhất để tránh JOIN"
        ],
        answer: 3,
        explain: "Đúng rồi! Gộp bừa nhiều thực thể vào 1 bảng vi phạm thẳng Nguyên tắc 1 & 2 (gây dư thừa và 3 dị thường cập nhật). Nguyên tắc thứ 4 là nối bảng dựa trên khóa chính/khóa ngoại để không sinh ra bộ giả."
      },
      {
        unit: "Mục 2 · Bản chất ngữ nghĩa của Phụ thuộc hàm",
        question: "Nhận định sau ĐÚNG hay SAI: 'Nếu nhìn vào bảng dữ liệu hiện tại của lớp CNTT thấy không có 2 sinh viên nào trùng Tên, ta kết luận có phụ thuộc hàm Ten → Masv'?",
        options: [
          "Đúng, vì mọi dòng dữ liệu hiện tại đều thỏa t1[Ten] = t2[Ten] ⇒ t1[Masv] = t2[Masv]",
          "Sai, vì phụ thuộc hàm là tính chất ngữ nghĩa lược đồ, không suy đoán từ 1 thể hiện"
        ],
        answer: 1,
        explain: "Chuẩn không cần chỉnh! Một thể hiện cụ thể chỉ giúp em BÁC BỎ (chỉ ra vi phạm) một phụ thuộc hàm, tuyệt đối không đủ để khẳng định phụ thuộc hàm đó đúng với lược đồ."
      },
      {
        unit: "Mục 2 · Kiểm tra vi phạm PTH trên bảng dữ liệu (Slide 22)",
        question: "Trên bảng thể hiện 6 dòng Slide 22: #1(10,b1,c1), #2(10,b2,c2), #3(11,b4,c1), #4(12,b3,c4), #5(13,b1,c1), #6(14,b3,c4). Cặp dòng nào chứng minh C → B bị VI PHẠM?",
        options: [
          "Cặp dòng #1 và #3 (cùng C = c1 nhưng b1 ≠ b4)",
          "Cặp dòng #1 và #2 (cùng A = 10 nhưng b1 ≠ b2)",
          "Cặp dòng #1 và #5 (cùng C = c1 và cùng B = b1)",
          "Cặp dòng #4 và #6 (cùng C = c4 và cùng B = b3)"
        ],
        answer: 0,
        explain: "Bắt lỗi chuẩn từng dòng một! Để bác bỏ X → Y trên thể hiện bảng, em chỉ cần chỉ đúng 2 dòng có cùng X nhưng khác Y — ở đây là #1 và #3 (cùng c1 nhưng b1 ≠ b4)."
      },
      {
        unit: "Mục 2 · Áp dụng trực tiếp định nghĩa X → Y",
        question: "Giả sử lược đồ R chắc chắn có phụ thuộc hàm X → Y. Nếu trong một thể hiện hợp lệ r(R) có hai bộ t1 và t2 thỏa mãn t1[Y] ≠ t2[Y], ta suy ra được điều gì về t1[X] và t2[X]?",
        options: [
          "Chắc chắn t1[X] = t2[X]",
          "Không suy ra được quan hệ giữa t1[X] và t2[X]",
          "Một trong hai giá trị t1[X] hoặc t2[X] là NULL",
          "Chắc chắn t1[X] ≠ t2[X]"
        ],
        answer: 3,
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
              <tr><td>1 (Gốc)</td><td><strong>Phản xạ</strong></td><td>Nếu <code class="inline-code">X ⊇ Y</code> thì <code class="inline-code">X → Y</code></td><td>Cả gói to thì hiển nhiên biết từng món bên trong. <em>VD:</em> <code class="inline-code">AB → A</code> hay <code class="inline-code">(MaSV, MaMon) → MaSV</code>.</td></tr>
              <tr><td>2 (Gốc)</td><td><strong>Tăng (Tăng trưởng)</strong></td><td><code class="inline-code">X → Y ⊨ XZ → YZ</code></td><td>Cộng thêm cùng 1 biến Z vào cả hai vế. <em>VD:</em> có <code class="inline-code">MaSV → HoTen</code> ⇒ thêm <code class="inline-code">MaMon</code> được <code class="inline-code">(MaSV, MaMon) → (HoTen, MaMon)</code>.</td></tr>
              <tr><td>3 (Gốc)</td><td><strong>Bắc cầu</strong></td><td><code class="inline-code">X → Y, Y → Z ⊨ X → Z</code></td><td>Như nối cầu: biết X ra Y, biết Y ra Z ⇒ biết X ra Z. <em>VD:</em> <code class="inline-code">MaSV → MaLop</code> và <code class="inline-code">MaLop → Khoa</code> ⇒ <code class="inline-code">MaSV → Khoa</code>.</td></tr>
              <tr><td>4 (Mở rộng)</td><td><strong>Chiếu (Tách)</strong></td><td><code class="inline-code">X → YZ ⊨ X → Y</code> và <code class="inline-code">X → Z</code></td><td>Được phép tách vế PHẢI ra từng chữ cái một! (CẤM tách vế TRÁI!). <em>VD:</em> <code class="inline-code">MaSV → HoTen, NS</code> ⇒ <code class="inline-code">MaSV → HoTen</code> và <code class="inline-code">MaSV → NS</code>.</td></tr>
              <tr><td>5 (Mở rộng)</td><td><strong>Hợp</strong></td><td><code class="inline-code">X → Y, X → Z ⊨ X → YZ</code></td><td>Cùng vế trái thì gộp vế phải lại. <em>VD:</em> <code class="inline-code">MaSV → HoTen</code> và <code class="inline-code">MaSV → NS</code> ⇒ <code class="inline-code">MaSV → HoTen, NS</code>.</td></tr>
              <tr><td>6 (Mở rộng)</td><td><strong>Tựa bắc cầu</strong></td><td><code class="inline-code">X → Y, WY → Z ⊨ WX → Z</code></td><td>Thay Y ở vế trái bằng X (vì X đã đẻ ra Y). <em>VD:</em> <code class="inline-code">A → B</code> và <code class="inline-code">BC → D</code> ⇒ thay B bằng A được <code class="inline-code">AC → D</code>.</td></tr>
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
          <strong>🔎 Ví dụ chạy từng bước bằng bảng (Slide 30 Chương 4):</strong><br/>
          Cho <code class="inline-code">F = { A → D, E → H, AB → DE, CE → G }</code>. Tìm <code class="inline-code">{ABC}⁺</code>:
          <div class="table-wrap" style="margin:0.45rem 0 0;">
            <table class="ex-tbl">
              <thead><tr><th>Vòng</th><th>Xét mũi tên</th><th>Vế trái đã có trong túi?</th><th>Nhặt thêm</th><th>Túi X⁺ sau bước</th></tr></thead>
              <tbody>
                <tr><td>Khởi tạo</td><td>—</td><td>—</td><td>—</td><td><strong>{ A, B, C }</strong></td></tr>
                <tr class="row-ok"><td>Vòng 1</td><td><code class="inline-code">A → D</code></td><td>Có <strong>A</strong> ✓</td><td class="cell-hi">+ D</td><td>{ A, B, C, <strong>D</strong> }</td></tr>
                <tr><td>Vòng 1</td><td><code class="inline-code">E → H</code></td><td>Chưa có E ✗</td><td>Bỏ qua</td><td>{ A, B, C, D }</td></tr>
                <tr class="row-ok"><td>Vòng 1</td><td><code class="inline-code">AB → DE</code></td><td>Có đủ <strong>A, B</strong> ✓</td><td class="cell-hi">+ E</td><td>{ A, B, C, D, <strong>E</strong> }</td></tr>
                <tr class="row-ok"><td>Vòng 1</td><td><code class="inline-code">CE → G</code></td><td>Có đủ <strong>C, E</strong> ✓</td><td class="cell-hi">+ G</td><td>{ A, B, C, D, E, <strong>G</strong> }</td></tr>
                <tr class="row-ok"><td><strong>Vòng 2</strong></td><td><code class="inline-code">E → H</code></td><td>Giờ đã có <strong>E</strong> ✓</td><td class="cell-hi">+ H</td><td><strong>{ A, B, C, D, E, G, H }</strong></td></tr>
                <tr><td>Vòng 3</td><td>Quét hết F</td><td>Không nhặt thêm gì</td><td><strong>DỪNG!</strong></td><td><strong>{ABC}⁺ = { A, B, C, D, E, G, H }</strong></td></tr>
              </tbody>
            </table>
          </div>
        </div>

        <div class="callout callout-tip">
          <div class="callout-title">🎯 3 ứng dụng siêu mạnh của Bao đóng X⁺</div>
          <ol>
            <li><strong>Kiểm tra <code class="inline-code">F ⊨ X → Y</code>?</strong> Chỉ cần tính <code class="inline-code">X⁺<sub>F</sub></code>, xem <code class="inline-code">Y</code> có nằm gọn trong <code class="inline-code">X⁺<sub>F</sub></code> không! (Bổ đề 3). <em>Ví dụ:</em> ở bài trên, vì <code class="inline-code">G ∈ {ABC}⁺</code> nên suy diễn ngay được <code class="inline-code">F ⊨ ABC → G</code>!</li>
            <li><strong>Kiểm tra hai tập E và F có tương đương không (<code class="inline-code">E⁺ = F⁺</code>)?</strong> Kiểm tra 2 chiều: mọi <code class="inline-code">X → Y ∈ E</code> có <code class="inline-code">Y ⊆ X⁺<sub>F</sub></code> (F phủ E) VÀ mọi <code class="inline-code">U → V ∈ F</code> có <code class="inline-code">V ⊆ U⁺<sub>E</sub></code> (E phủ F). <em>Ví dụ:</em> <code class="inline-code">E = {A → B, B → C}</code> và <code class="inline-code">F = {A → B, A → C, B → C}</code> tương đương nhau vì <code class="inline-code">A⁺<sub>E</sub> = {A,B,C}</code> chứa C (E phủ F) và mọi mũi tên của E đều có sẵn trong F (F phủ E).</li>
            <li><strong>Kiểm tra K có phải Siêu khóa không?</strong> Xem <code class="inline-code">K⁺<sub>F</sub></code> có bằng toàn bộ tập thuộc tính <code class="inline-code">U</code> không! <em>Ví dụ:</em> ở bài trên, với <code class="inline-code">U = {A,B,C,D,E,G,H}</code>, vì <code class="inline-code">{ABC}⁺ = U</code> nên <code class="inline-code">ABC</code> là một siêu khóa!</li>
          </ol>
        </div>

        <div class="callout callout-def">
          <div class="callout-title">📌 3 định lý / phân biệt hay ra Trắc nghiệm Đúng/Sai (Slide 20, 23, 26)</div>
          <ul style="margin:0.2rem 0 0;">
            <li><strong>Định lý 1 (Slide 20):</strong> Hệ tiên đề Armstrong (3 quy tắc gốc) có tính <strong>ĐÚNG (sound)</strong> và <strong>ĐẦY ĐỦ (complete)</strong> — mọi PTH suy diễn được từ F đều chứng minh được chỉ bằng 3 tiên đề này. <em>Ví dụ:</em> quy tắc Hợp (<code class="inline-code">X→Y, X→Z ⊨ X→YZ</code>) chứng minh được ngay từ Tăng + Bắc cầu: <code class="inline-code">X→Y ⊨ X→XY</code> và <code class="inline-code">X→Z ⊨ XY→YZ</code> ⇒ <code class="inline-code">X→YZ</code>.</li>
            <li><strong>Phân biệt <code class="inline-code">F⁺</code> vs <code class="inline-code">X⁺<sub>F</sub></code>:</strong> <code class="inline-code">F⁺</code> là tập tất cả các <strong>phụ thuộc hàm</strong> suy dẫn được từ F; còn <code class="inline-code">X⁺<sub>F</sub></code> là tập tất cả các <strong>thuộc tính</strong> <code class="inline-code">A ∈ U</code> sao cho <code class="inline-code">X → A ∈ F⁺</code>.<br/><em>Ví dụ:</em> với <code class="inline-code">R(A, B)</code> và <code class="inline-code">F = { A → B }</code>: <code class="inline-code">F⁺</code> là tập các mũi tên <code class="inline-code">{ A→A, B→B, A→B, AB→A, AB→B, AB→AB... }</code>, còn <code class="inline-code">A⁺<sub>F</sub> = { A, B }</code> chỉ là tập chữ cái thuộc tính!</li>
            <li><strong>Phụ thuộc hàm tầm thường (hiển nhiên):</strong> <code class="inline-code">X → Y</code> với <code class="inline-code">Y ⊆ X</code> (luôn đúng theo quy tắc Phản xạ). <em>Ví dụ:</em> <code class="inline-code">AB → A</code>, <code class="inline-code">A → A</code> là tầm thường; còn <code class="inline-code">A → B</code> là không tầm thường.</li>
          </ul>
        </div>
      </div>
    `,
    minichecks: [
      {
        unit: "Mục 1 · 6 Quy tắc Armstrong & Lỗi cấm tách vế trái",
        question: "Quy tắc suy diễn nào sau đây là SAI (không tồn tại trong hệ tiên đề Armstrong)?",
        options: [
          "Từ X → YZ suy ra X → Y và X → Z (quy tắc Tách)",
          "Từ X → Y và X → Z suy ra X → YZ (quy tắc Hợp)",
          "Từ XY → Z suy ra X → Z và Y → Z (tách vế trái)",
          "Từ Y ⊆ X suy ra X → Y (quy tắc Phản xạ)"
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
          "Quy tắc Hợp tách (Union / Project)",
          "Quy tắc Tựa bắc cầu (Pseudotransitivity)"
        ],
        answer: 3,
        explain: "Đúng rồi! Thay Y ở vế trái của WY → Z bằng X (vì đã có X → Y) để thu WX → Z chính là quy tắc Tựa bắc cầu (Quy tắc số 6)."
      },
      {
        unit: "Mục 2 · Tính bao đóng X⁺ (Bài tập Slide 35)",
        question: "Cho R(A,B,C,D,E,G,H) và F = {A → B, BC → D, D → E, AE → G, G → H}. Tính bao đóng (BC)⁺ và cho biết F có suy diễn ra BC → G không?",
        options: [
          "(BC)⁺ = {B, C, D, E} ⇒ Không suy diễn ra BC → G",
          "(BC)⁺ = {B, C, D, E, G, H} ⇒ Có suy diễn ra BC → G",
          "(BC)⁺ = {A, B, C, D, E} ⇒ Không suy diễn ra BC → G",
          "(BC)⁺ = {B, C, D, G} ⇒ Có suy diễn ra BC → G"
        ],
        answer: 0,
        explain: "Đỉnh quá! Từ BC → có D → có E → dừng tại {B, C, D, E}. Muốn kích hoạt AE → G cần có cả A và E, nhưng túi không có A nên không nhặt được G! (Slide 35 Chương 4)."
      },
      {
        unit: "Mục 2 · Cơ chế nhiều vòng lặp của thuật toán X⁺",
        question: "Trong ví dụ Slide 30 với F = {A → D, E → H, AB → DE, CE → G} khi tính {ABC}⁺, vì sao kết thúc vòng lặp 1 ta vẫn phải quét tiếp vòng lặp 2?",
        options: [
          "Vì thuật toán tìm bao đóng luôn cố định chạy đủ đúng 2 vòng lặp",
          "Vì vòng 1 có thêm thuộc tính mới (E) nên cần quét lại để xét E → H",
          "Vì vòng 1 chỉ duyệt các phụ thuộc hàm có đúng 1 chữ cái ở vế trái",
          "Vì vòng 2 dùng để loại bỏ các thuộc tính trùng lặp phát sinh ở vòng 1"
        ],
        answer: 1,
        explain: "Hiểu bản chất thuật toán rồi đấy em! Chỉ được DỪNG khi đi trọn 1 vòng mà túi X⁺ KHÔNG thêm được bất kỳ thuộc tính mới nào — giữa vòng 1 mới nhặt được E từ AB → DE nên sang vòng 2 mới kích hoạt được E → H để lấy H!"
      },
      {
        unit: "Mục 2 · 3 Ứng dụng mạnh nhất của Bao đóng X⁺",
        question: "Để chứng minh hai tập phụ thuộc hàm E và F TƯƠNG ĐƯƠNG nhau (E⁺ = F⁺) bằng thuật toán bao đóng, ta phải kiểm tra điều kiện nào?",
        options: [
          "Chỉ cần đếm xem E và F có cùng số lượng phụ thuộc hàm tối giản",
          "Chỉ cần kiểm tra 1 chiều: mọi X → Y ∈ E đều thỏa Y ⊆ X⁺_F",
          "Kiểm tra cả 2 chiều: mọi PTH của E thuộc F⁺ và mọi PTH của F thuộc E⁺",
          "Chỉ cần kiểm tra mọi thuộc tính xuất hiện ở vế trái của E và F trùng nhau"
        ],
        answer: 2,
        explain: "Chuẩn xác! Thiếu 1 chiều chỉ mới chứng minh được E⁺ ⊆ F⁺ (hoặc ngược lại); muốn chứng minh E⁺ = F⁺ bắt buộc kiểm đủ cả 2 chiều: F phủ E VÀ E phủ F!"
      },
      {
        unit: "Mục 2 · Phân biệt F⁺ vs X⁺_F & Định lý Armstrong",
        question: "Khẳng định nào sau đây ĐÚNG về bao đóng F⁺, bao đóng X⁺_F và hệ tiên đề Armstrong (Slide 20, 23, 26 Chương 4)?",
        options: [
          "F⁺ là tập các thuộc tính, còn X⁺_F là tập các phụ thuộc hàm suy diễn được",
          "3 tiên đề gốc Armstrong chưa đầy đủ nếu thiếu 3 quy tắc mở rộng đi kèm",
          "Phụ thuộc hàm X → Y với Y ⊆ X được gọi là phụ thuộc hàm không tầm thường",
          "F⁺ là tập các phụ thuộc hàm suy ra từ F, còn X⁺_F là tập các thuộc tính"
        ],
        answer: 3,
        explain: "Gọn đẹp không tì vết! F⁺ là tập mọi PTH suy dẫn được từ F; X⁺_F là tập mọi thuộc tính A sao cho X → A ∈ F⁺; 3 tiên đề gốc Armstrong đã Đúng (sound) & Đầy đủ (complete); và X → Y với Y ⊆ X là PTH tầm thường!"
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
          Với <code class="inline-code">XY → B</code>, muốn biết chữ <strong>Y</strong> có thừa không: thử <strong>tính <code class="inline-code">X⁺</code> theo tập hiện tại</strong> — nếu <code class="inline-code">B ∈ X⁺</code> thì chứng tỏ một mình X đã đủ ra B rồi ⇒ <strong>bỏ Y đi</strong>, thay bằng <code class="inline-code">X → B</code>!<br/>
          <em>Ví dụ nhanh:</em> có <code class="inline-code">{ A → B, AB → D }</code> → bỏ thử B khỏi <code class="inline-code">AB → D</code>, thấy <code class="inline-code">A⁺ = {A, B, D}</code> có D ⇒ rút thành <code class="inline-code">A → D</code>.
        </div>
        <div class="step-box">
          <span class="step-num">Bước 3</span> <strong>Bỏ các phụ thuộc hàm thừa:</strong><br/>
          Với từng mũi tên <code class="inline-code">X → A</code>, thử <strong>tạm che (xóa) nó đi</strong>, rồi tính <code class="inline-code">X⁺</code> trên các mũi tên <em>còn lại</em>. Nếu vẫn ra được <code class="inline-code">A</code> thì mũi tên đó thừa ⇒ <strong>xóa hẳn nó khỏi tập</strong>!<br/>
          <em>Ví dụ nhanh:</em> trong <code class="inline-code">{ A → B, B → C, A → C }</code>, che <code class="inline-code">A → C</code> đi thấy <code class="inline-code">A → B → C</code> vẫn ra C ⇒ xóa <code class="inline-code">A → C</code>.
        </div>
        <div class="callout callout-trap">
          <div class="callout-title">⚠️ Lưu ý thi Trắc nghiệm (Slide 50 Chương 4)</div>
          <p style="margin:0;"><strong>Một tập phụ thuộc hàm F có thể có NHIỀU phủ tối thiểu khác nhau</strong> (tùy thứ tự em xét xóa mũi tên nào trước ở Bước 3)!<br/>
          <em>Ví dụ:</em> Cho <code class="inline-code">F = { A → B, B → A, A → C, B → C }</code> — nếu xóa <code class="inline-code">B → C</code> trước thì ra <code class="inline-code">F1 = { A → B, B → A, A → C }</code>; nếu xóa <code class="inline-code">A → C</code> trước lại ra <code class="inline-code">F2 = { A → B, B → A, B → C }</code>. Cả hai đều là <code class="inline-code">F<sub>min</sub></code> hợp lệ và tương đương nhau!</p>
        </div>

        <div class="step-box">
          <strong>🔎 Ví dụ giải tay trọn 3 bước tìm F<sub>min</sub> bằng bảng (Bài tập 5a Slide 52):</strong><br/>
          Đề cho: <code class="inline-code">F = { A → BC, B → C, AB → D, D → E, AD → E }</code>
          <div class="table-wrap" style="margin:0.45rem 0 0;">
            <table class="ex-tbl">
              <thead><tr><th>Bước</th><th>Kiểm tra &amp; Rút gọn</th><th>Tập PTH sau bước</th></tr></thead>
              <tbody>
                <tr>
                  <td><strong>B1</strong><br/>Tách vế phải</td>
                  <td style="white-space:normal;">Tách <code class="inline-code">A → BC</code> thành <code class="inline-code">A → B</code> và <code class="inline-code">A → C</code>.</td>
                  <td style="white-space:normal;"><code class="inline-code">{ A→B, A→C, B→C, AB→D, D→E, AD→E }</code></td>
                </tr>
                <tr class="row-warn">
                  <td><strong>B2</strong><br/>Rút vế trái</td>
                  <td style="white-space:normal;">• <code class="inline-code">AB → D</code>: bỏ thử B → <code class="inline-code">A⁺ = {A,B,C,D,E}</code> có D ⇒ <strong>B thừa</strong> → <code class="inline-code">A → D</code>.<br/>• <code class="inline-code">AD → E</code>: bỏ thử A → <code class="inline-code">D⁺ = {D,E}</code> có E ⇒ <strong>A thừa</strong> → <code class="inline-code">D → E</code> (gộp trùng).</td>
                  <td style="white-space:normal;"><code class="inline-code">{ A→B, A→C, B→C, A→D, D→E }</code></td>
                </tr>
                <tr class="row-ok">
                  <td><strong>B3</strong><br/>Bỏ PTH thừa</td>
                  <td style="white-space:normal;">• Che <code class="inline-code">A → C</code>: vẫn đi vòng <code class="inline-code">A → B → C</code> được ⇒ <strong>xóa A → C</strong>!<br/>• Che 4 mũi tên còn lại đều không suy ra lại được ⇒ giữ nguyên.</td>
                  <td style="white-space:normal;"><strong><code class="inline-code">F<sub>min</sub> = { A→B, B→C, A→D, D→E }</code> ✓</strong></td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <div class="lesson-section">
        <h3>2. Mẹo "Chia 3 rổ" để Tìm TẤT CẢ các Khóa (Không bao giờ bỏ sót!)</h3>
        <p>Thuật toán trong Slide 53 chỉ tìm ra <em>1 khóa</em>. Nhưng đề thi UET (như Slide 55, 71, 80) luôn hỏi: <strong>"Tìm TẤT CẢ các khóa"</strong> và <strong>"Xác định thuộc tính khóa / không khóa"</strong>! Cô chỉ em mẹo 3 bước siêu dễ nhớ:</p>
        <div class="step-box">
          <span class="step-num">B1</span> <strong>Tìm tập NGUỒN (N):</strong> Gồm các thuộc tính <strong>KHÔNG xuất hiện ở vế phải</strong> nào cả (tức chỉ nằm ở vế trái, hoặc đứng cô đơn không xuất hiện trong F).<br/>
          👉 <em>Định lý vàng (Slide 54):</em> <strong>MỌI khóa đều BẮT BUỘC phải chứa toàn bộ tập N!</strong><br/>
          <em>Ví dụ thuộc tính cô lập (rất hay quên!):</em> Cho <code class="inline-code">R(A, B, C)</code> và <code class="inline-code">F = { A → B }</code> → chữ <code class="inline-code">C</code> không xuất hiện trong F (nên cũng không có ở vế phải!) ⇒ <code class="inline-code">N = {A, C}</code> ⇒ khóa duy nhất là <strong><code class="inline-code">AC</code></strong>!
        </div>
        <div class="step-box">
          <span class="step-num">B2</span> <strong>Tìm tập TRUNG GIAN (L):</strong> Gồm các thuộc tính xuất hiện ở <strong>CẢ vế trái VÀ vế phải</strong>.<br/>
          (Những thuộc tính chỉ nằm ở vế phải mà không nằm ở vế trái sẽ KHÔNG BAO GIỜ có mặt trong bất kỳ khóa tối thiểu nào — vd: trong <code class="inline-code">R(A,B,C), F = { A → B, B → C }</code> thì <code class="inline-code">C</code> chỉ ở vế phải nên vứt sang 1 bên cho đỡ rối!).
        </div>
        <div class="step-box">
          <span class="step-num">B3</span> <strong>Kiểm tra:</strong>
          <ul>
            <li>Tính thử <code class="inline-code">N⁺</code>. Nếu <code class="inline-code">N⁺ = U</code> (hết cả bảng) → <strong>CHÚC MỪNG! N là khóa DUY NHẤT</strong>, dừng ngay! <em>(VD: <code class="inline-code">R(A,B,C,D,E), F = { A → B, B → C, D → E }</code> có <code class="inline-code">N = {A, D}</code> và <code class="inline-code">(AD)⁺ = U</code> ⇒ khóa duy nhất là <code class="inline-code">AD</code>!)</em></li>
            <li>Nếu <code class="inline-code">N⁺ ≠ U</code> → Ghép dần tập <code class="inline-code">N</code> với từng tập con của <code class="inline-code">L</code> (từ 1 chữ, rồi 2 chữ...), hễ cái nào có bao đóng bằng <code class="inline-code">U</code> và không chứa khóa nhỏ hơn đã tìm thấy thì đó là 1 <strong>Khóa dự tuyển</strong>!</li>
          </ul>
        </div>
        <div class="callout callout-def">
          <div class="callout-title">📌 Thuộc tính khóa vs Thuộc tính không khóa</div>
          <p style="margin:0;">• <strong>Thuộc tính khóa (Prime attribute):</strong> Là thuộc tính có mặt trong <strong>ÍT NHẤT MỘT</strong> khóa dự tuyển (không nhất thiết chỉ khóa chính!).<br/>
          • <strong>Thuộc tính không khóa:</strong> Không nằm trong bất kỳ khóa nào.<br/>
          <em>Ví dụ:</em> Nếu <code class="inline-code">R(A, B, C, D)</code> có 2 khóa dự tuyển là <code class="inline-code">AB</code> và <code class="inline-code">AC</code>, dù em chọn <code class="inline-code">AB</code> làm khóa chính thì <strong><code class="inline-code">C</code> vẫn là thuộc tính khóa</strong> (vì nằm trong <code class="inline-code">AC</code>); chỉ <code class="inline-code">D</code> là không khóa!</p>
        </div>

        <div class="step-box">
          <strong>🔎 Ví dụ giải tay Chia 3 rổ bằng bảng (Bài tập 6 Slide 55 — hay bị nhầm khóa EG!):</strong><br/>
          Cho <code class="inline-code">R(A, B, C, D, E, G)</code> và <code class="inline-code">F = { AB → C, C → D, D → B, BE → G, G → A }</code>.
          <div class="ex-grid-3">
            <div class="ex-card ex-ok">
              <div class="ex-card-title">Rổ 1: Tập Nguồn (N)</div>
              <p style="margin:0;font-size:0.9rem;"><strong><code class="inline-code">N = { E }</code></strong><br/><span style="font-size:0.82rem;color:var(--text-secondary);">Chỉ E không xuất hiện ở vế phải ⇒ mọi khóa BẮT BUỘC có E!</span></p>
            </div>
            <div class="ex-card ex-warn">
              <div class="ex-card-title">Rổ 2: Trung gian (L)</div>
              <p style="margin:0;font-size:0.9rem;"><strong><code class="inline-code">L = { A, B, C, D, G }</code></strong><br/><span style="font-size:0.82rem;color:var(--text-secondary);">Xuất hiện ở CẢ 2 vế ⇒ ghép lần lượt vào N để thử.</span></p>
            </div>
            <div class="ex-card">
              <div class="ex-card-title">Rổ 3: Chỉ ở vế phải</div>
              <p style="margin:0;font-size:0.9rem;"><strong><code class="inline-code">∅</code></strong><br/><span style="font-size:0.82rem;color:var(--text-secondary);">Không có chữ nào chỉ nằm vế phải.</span></p>
            </div>
          </div>
          <div class="table-wrap" style="margin:0.45rem 0 0;">
            <table class="ex-tbl">
              <thead><tr><th>Tập thử (N + con của L)</th><th>Bao đóng X⁺</th><th>Kết luận</th></tr></thead>
              <tbody>
                <tr><td><code class="inline-code">E</code></td><td>{ E }</td><td>Chưa đủ U → ghép thêm 1 chữ từ L</td></tr>
                <tr><td><code class="inline-code">AE</code></td><td>{ A, E }</td><td>Thiếu B, C, D, G ✗</td></tr>
                <tr class="row-err"><td><strong><code class="inline-code">EG</code></strong></td><td>{ A, E, G }</td><td><strong>❌ KHÔNG phải khóa!</strong> (Thiếu B, C, D)</td></tr>
                <tr class="row-ok"><td><strong><code class="inline-code">BE</code></strong></td><td>{ A, B, C, D, E, G } = U</td><td><strong>✓ Khóa dự tuyển 1: BE</strong></td></tr>
                <tr class="row-ok"><td><strong><code class="inline-code">CE</code></strong></td><td>{ A, B, C, D, E, G } = U (C→D→B)</td><td><strong>✓ Khóa dự tuyển 2: CE</strong></td></tr>
                <tr class="row-ok"><td><strong><code class="inline-code">DE</code></strong></td><td>{ A, B, C, D, E, G } = U (D→B)</td><td><strong>✓ Khóa dự tuyển 3: DE</strong></td></tr>
                <tr><td><code class="inline-code">AEG</code> (2 chữ còn lại)</td><td>{ A, E, G } ≠ U</td><td>Dừng! Không còn khóa nào nữa</td></tr>
              </tbody>
            </table>
          </div>
          <p style="margin:0.45rem 0 0;font-size:0.88rem;">👉 <strong>Kết luận:</strong> 3 khóa là <strong>BE, CE, DE</strong> · Thuộc tính khóa = <code class="inline-code">{B, C, D, E}</code> · Không khóa = <code class="inline-code">{A, G}</code>!</p>
        </div>
      </div>
    `,
    minichecks: [
      {
        unit: "Mục 1 · Thuật toán tìm Phủ tối thiểu Fmin (Bước 2 — Rút gọn vế trái)",
        question: "Trong Bước 2 tìm phủ tối thiểu Fmin, với phụ thuộc hàm XY → B (vế phải 1 chữ), làm sao kiểm tra xem thuộc tính Y ở vế trái có THỪA hay không?",
        options: [
          "Tính bao đóng X⁺ theo tập hiện tại; nếu B ∈ X⁺ thì bỏ Y",
          "Tính bao đóng Y⁺ theo tập hiện tại; nếu B ∈ Y⁺ thì bỏ Y",
          "Tính bao đóng B⁺ theo tập hiện tại; nếu Y ∈ B⁺ thì bỏ Y",
          "Kiểm tra xem Y có xuất hiện ở vế phải khác không rồi bỏ Y"
        ],
        answer: 0,
        explain: "Chuẩn từng milimet! Muốn bỏ thử chữ Y đi thì phải tính bao đóng của PHẦN CÒN LẠI (X⁺) xem có suy ra được B không; nếu B ∈ X⁺ thì Y thừa ⇒ thay XY → B bằng X → B!"
      },
      {
        unit: "Mục 1 · Thứ tự bước & Tính không duy nhất của Fmin",
        question: "Nhận định nào sau đây ĐÚNG về phủ tối thiểu Fmin của một tập phụ thuộc hàm F?",
        options: [
          "Mọi tập phụ thuộc hàm F luôn chỉ tồn tại duy nhất một phủ tối thiểu Fmin",
          "Có thể đảo Bước 3 (bỏ PTH thừa) trước Bước 2 (rút vế trái) mà không sai",
          "Một tập F có thể có nhiều phủ tối thiểu khác nhau nhưng đều tương đương nhau",
          "Trong phủ tối thiểu Fmin, mỗi phụ thuộc hàm được giữ nhiều thuộc tính ở vế phải"
        ],
        answer: 2,
        explain: "Rất chắc lý thuyết! Nhớ kỹ 2 bẫy trắc nghiệm Slide 50: (1) Bắt buộc theo thứ tự B1 → B2 → B3 (cấm đảo B2–B3), và (2) Fmin KHÔNG nhất thiết duy nhất tùy thứ tự xóa ở Bước 3, nhưng mọi Fmin đều có cùng F⁺!"
      },
      {
        unit: "Mục 2 · Mẹo Chia 3 rổ — Xác định tập Nguồn (Bài tập 6 Slide 55)",
        question: "Cho R(A, B, C, D, E, G) và F = {AB → C, C → D, D → B, BE → G, G → A} (Bài tập 6 Slide 55). Tập Nguồn (các thuộc tính BẮT BUỘC có trong mọi khóa của R) là:",
        options: [
          "{ A, B }",
          "{ E }",
          "{ A, B, E }",
          "{ G, E }"
        ],
        answer: 1,
        explain: "Đỉnh lắm em! Vế phải của F chứa {C, D, B, G, A}, chỉ duy nhất chữ E không bao giờ ở vế phải → E là tập Nguồn, nên MỌI khóa của R đều phải chứa E! (3 khóa duy nhất là BE, CE, DE; EG⁺ = {A,E,G} nên EG KHÔNG phải khóa!)"
      },
      {
        unit: "Mục 2 · Mẹo Chia 3 rổ — Trường hợp N⁺ = U (Khóa duy nhất)",
        question: "Cho lược đồ R(A, B, C, D, E) với F = { A → B, B → C, D → E }. Tập Nguồn N và tất cả các khóa dự tuyển của R là:",
        options: [
          "N = {A, B, D}; có 2 khóa dự tuyển là AD và BD",
          "N = {C, E}; có khóa dự tuyển duy nhất là CE",
          "N = {A, D}; có 2 khóa dự tuyển là AD và AE",
          "N = {A, D}; có khóa dự tuyển duy nhất là AD"
        ],
        answer: 3,
        explain: "Nhẩm 5 giây ra ngay đáp án! Vế phải có {B, C, E} ⇒ không ở vế phải là {A, D} = tập Nguồn N. Tính ngay (AD)⁺ = A→B→C và D→E ⇒ ra trọn {A,B,C,D,E} = U ⇒ AD là khóa DUY NHẤT!"
      },
      {
        unit: "Mục 2 · Thuộc tính khóa vs Thuộc tính không khóa",
        question: "Giả sử lược đồ R(A, B, C, D) có 2 khóa dự tuyển là AB và AC, và người thiết kế chọn AB làm khóa chính. Khi đó thuộc tính C được gọi là gì?",
        options: [
          "Thuộc tính khóa (Prime attribute)",
          "Thuộc tính không khóa (Non-prime)",
          "Thuộc tính khóa ngoại (Foreign key)",
          "Thuộc tính cô lập (Isolated)"
        ],
        answer: 0,
        explain: "Cực kỳ quan trọng cho bài 2NF/3NF sau này đấy em! Thuộc tính khóa là thuộc tính xuất hiện trong BẤT KỲ khóa dự tuyển nào (không chỉ riêng khóa chính!). Ở đây C ∈ khóa dự tuyển AC nên C LÀ thuộc tính khóa; chỉ D không khóa."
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
                <td>Có thuộc tính phức hợp (<code class="inline-code">Hoten</code>) hoặc đa trị/nhóm lặp (vd: ô <code class="inline-code">Diadiem = 'Hà Nội, Đà Nẵng'</code>).</td>
                <td>Tách phức hợp thành cột đơn (<code class="inline-code">Ho, Dem, Ten</code>); tách đa trị thành bảng mới <code class="inline-code">PHONG_DIADIEM(MaPhg, DiaDiem)</code>.</td>
              </tr>
              <tr>
                <td><strong>2NF</strong></td>
                <td>Đạt 1NF + Mọi thuộc tính <strong>không khóa</strong> phụ thuộc hàm <strong>đầy đủ</strong> vào khóa.</td>
                <td>Khóa có ≥ 2 cột nhưng có cột không khóa chỉ phụ thuộc 1 phần khóa (vd: <code class="inline-code">DANGKY(<u>MaSV, MaMon</u>, TenMon, Diem)</code> có <code class="inline-code">MaMon → TenMon</code>).</td>
                <td>Tách phần phụ thuộc bộ phận ra bảng riêng <code class="inline-code">MON(<u>MaMon</u>, TenMon)</code>, bỏ <code class="inline-code">TenMon</code> khỏi bảng gốc.</td>
              </tr>
              <tr>
                <td><strong>3NF</strong></td>
                <td>Đạt 2NF + Không có thuộc tính không khóa phụ thuộc <strong>bắc cầu</strong> vào khóa.<br/><em>Định nghĩa tương đương (Slide 75):</em> Mọi <code class="inline-code">X → Y</code> không tầm thường thì <strong>(X là siêu khóa) HOẶC (Y là thuộc tính khóa)</strong>.</td>
                <td>Tồn tại <code class="inline-code">X → Y</code> mà <strong>X KHÔNG phải siêu khóa</strong> VÀ <strong>Y KHÔNG phải thuộc tính khóa</strong> (vd: <code class="inline-code">NHANVIEN(<u>MaNV</u>, TenNV, MaDV, TenDV)</code> có <code class="inline-code">MaNV → MaDV → TenDV</code>).</td>
                <td>Tách <code class="inline-code">DONVI(<u>MaDV</u>, TenDV)</code> thành bảng riêng, xóa <code class="inline-code">TenDV</code> khỏi bảng gốc (giữ lại <code class="inline-code">MaDV</code> làm khóa ngoại!).</td>
              </tr>
              <tr>
                <td><strong>BCNF</strong></td>
                <td>Mọi <code class="inline-code">X → Y</code> không tầm thường thì <strong>X BẮT BUỘC LÀ SIÊU KHÓA</strong> (bỏ luôn điều kiện du di "Y là thuộc tính khóa" của 3NF!).</td>
                <td>Tồn tại <code class="inline-code">X → Y</code> mà <strong>X KHÔNG phải siêu khóa</strong> (kể cả khi Y là thuộc tính khóa! Vd: <code class="inline-code">LICHHOC(MaSV, MonHoc, MaGV)</code> có khóa <code class="inline-code">(MaSV, MonHoc)</code> &amp; <code class="inline-code">(MaSV, MaGV)</code> nhưng có <code class="inline-code">MaGV → MonHoc</code>).</td>
                <td>Tách <code class="inline-code">GV_MON(<u>MaGV</u>, MonHoc)</code>; bảng gốc bỏ <code class="inline-code">MonHoc</code> nhưng giữ <code class="inline-code">MaGV</code> (Slide 83–86).</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div class="step-box" style="margin-top:0.85rem;">
          <strong>🔎 Ví dụ trực quan cho TỪNG dạng chuẩn trong bảng trên (Nhìn tận mắt bảng Trước → Sau tách thành 2 bảng!):</strong>

          <div class="ex-card" style="margin-top:0.55rem;">
            <div class="ex-card-title">1. Ví dụ 1NF — Ô nhét nhiều giá trị (Đa trị) <span class="ex-meta">Vi phạm 1NF → Đạt 1NF</span></div>
            <div class="ex-row">
              <div class="ex-card ex-err">
                <div class="ex-card-title">❌ Chưa đạt 1NF: PHONGBAN</div>
                <table class="ex-tbl">
                  <thead><tr><th><u>MaPhg</u></th><th>TenPhg</th><th>DiaDiem</th></tr></thead>
                  <tbody>
                    <tr><td>P1</td><td>CNTT</td><td class="cell-dup">Hà Nội, Đà Nẵng</td></tr>
                    <tr><td>P2</td><td>AI</td><td>TP.HCM</td></tr>
                  </tbody>
                </table>
                <p class="ex-note">1 ô <code class="inline-code">DiaDiem</code> nhét tới 2 giá trị!</p>
              </div>
              <div class="ex-arrow">⇒ tách ⇒</div>
              <div class="ex-card ex-ok">
                <div class="ex-card-title">✓ PHONGBAN <span class="ex-meta">1NF</span></div>
                <table class="ex-tbl">
                  <thead><tr><th><u>MaPhg</u></th><th>TenPhg</th></tr></thead>
                  <tbody>
                    <tr><td>P1</td><td>CNTT</td></tr>
                    <tr><td>P2</td><td>AI</td></tr>
                  </tbody>
                </table>
              </div>
              <div class="ex-card ex-ok">
                <div class="ex-card-title">✓ PHONG_DIADIEM <span class="ex-meta">1NF</span></div>
                <table class="ex-tbl">
                  <thead><tr><th><u>MaPhg</u></th><th><u>DiaDiem</u></th></tr></thead>
                  <tbody>
                    <tr><td>P1</td><td class="cell-hi">Hà Nội</td></tr>
                    <tr><td>P1</td><td class="cell-hi">Đà Nẵng</td></tr>
                    <tr><td>P2</td><td>TP.HCM</td></tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          <div class="ex-card" style="margin-top:0.65rem;">
            <div class="ex-card-title">2. Ví dụ 2NF — Phụ thuộc bộ phận (<code class="inline-code">MaMon → TenMon</code>) <span class="ex-meta">1NF → 2NF</span></div>
            <div class="ex-row">
              <div class="ex-card ex-err">
                <div class="ex-card-title">❌ Hỏng 2NF: DANGKY</div>
                <table class="ex-tbl">
                  <thead><tr><th><u>MaSV</u></th><th><u>MaMon</u></th><th>TenMon</th><th>Diem</th></tr></thead>
                  <tbody>
                    <tr><td>SV1</td><td>M1</td><td class="cell-dup">CSDL</td><td>9</td></tr>
                    <tr><td>SV2</td><td>M1</td><td class="cell-dup">CSDL</td><td>8</td></tr>
                  </tbody>
                </table>
                <p class="ex-note">Khóa là <code class="inline-code">(MaSV, MaMon)</code> nhưng <code class="inline-code">TenMon</code> chỉ phụ thuộc nửa khóa <code class="inline-code">MaMon</code>!</p>
              </div>
              <div class="ex-arrow">⇒ tách ⇒</div>
              <div class="ex-card ex-ok">
                <div class="ex-card-title">✓ DANGKY <span class="ex-meta">2NF</span></div>
                <table class="ex-tbl">
                  <thead><tr><th><u>MaSV</u></th><th><u>MaMon</u></th><th>Diem</th></tr></thead>
                  <tbody>
                    <tr><td>SV1</td><td>M1</td><td>9</td></tr>
                    <tr><td>SV2</td><td>M1</td><td>8</td></tr>
                  </tbody>
                </table>
              </div>
              <div class="ex-card ex-ok">
                <div class="ex-card-title">✓ MON <span class="ex-meta">2NF</span></div>
                <table class="ex-tbl">
                  <thead><tr><th><u>MaMon</u></th><th>TenMon</th></tr></thead>
                  <tbody>
                    <tr><td>M1</td><td class="cell-hi">CSDL</td></tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          <div class="ex-card" style="margin-top:0.65rem;">
            <div class="ex-card-title">3. Ví dụ 3NF — Phụ thuộc bắc cầu (<code class="inline-code">MaNV → MaDV → TenDV</code>) <span class="ex-meta">2NF → 3NF</span></div>
            <div class="ex-row">
              <div class="ex-card ex-err">
                <div class="ex-card-title">❌ Hỏng 3NF: NHANVIEN</div>
                <table class="ex-tbl">
                  <thead><tr><th><u>MaNV</u></th><th>TenNV</th><th>MaDV</th><th>TenDV</th></tr></thead>
                  <tbody>
                    <tr><td>NV1</td><td>An</td><td>D1</td><td class="cell-dup">Kỹ thuật</td></tr>
                    <tr><td>NV2</td><td>Bình</td><td>D1</td><td class="cell-dup">Kỹ thuật</td></tr>
                  </tbody>
                </table>
                <p class="ex-note">Khóa 1 cột nên qua 2NF, nhưng <code class="inline-code">TenDV</code> bị lặp theo <code class="inline-code">MaDV</code>!</p>
              </div>
              <div class="ex-arrow">⇒ tách ⇒</div>
              <div class="ex-card ex-ok">
                <div class="ex-card-title">✓ NHANVIEN <span class="ex-meta">3NF</span></div>
                <table class="ex-tbl">
                  <thead><tr><th><u>MaNV</u></th><th>TenNV</th><th>MaDV (FK)</th></tr></thead>
                  <tbody>
                    <tr><td>NV1</td><td>An</td><td>D1</td></tr>
                    <tr><td>NV2</td><td>Bình</td><td>D1</td></tr>
                  </tbody>
                </table>
              </div>
              <div class="ex-card ex-ok">
                <div class="ex-card-title">✓ DONVI <span class="ex-meta">3NF</span></div>
                <table class="ex-tbl">
                  <thead><tr><th><u>MaDV</u></th><th>TenDV</th></tr></thead>
                  <tbody>
                    <tr><td>D1</td><td class="cell-hi">Kỹ thuật</td></tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          <div class="ex-card" style="margin-top:0.65rem;">
            <div class="ex-card-title">4. Ví dụ BCNF — Đạt 3NF nhưng VẪN hỏng BCNF (<code class="inline-code">MaGV → MonHoc</code>, Slide 83–86) <span class="ex-meta">3NF → BCNF</span></div>
            <div class="ex-row">
              <div class="ex-card ex-warn">
                <div class="ex-card-title">⚠️ Đạt 3NF, HỎNG BCNF: LICHHOC</div>
                <table class="ex-tbl">
                  <thead><tr><th>MaSV</th><th>MonHoc</th><th>MaGV</th></tr></thead>
                  <tbody>
                    <tr><td>SV1</td><td class="cell-dup">CSDL</td><td class="cell-dup">GV1</td></tr>
                    <tr><td>SV2</td><td class="cell-dup">CSDL</td><td class="cell-dup">GV1</td></tr>
                  </tbody>
                </table>
                <p class="ex-note"><code class="inline-code">MonHoc</code> là thuộc tính khóa nên qua 3NF, nhưng <code class="inline-code">MaGV</code> không là siêu khóa → cặp GV1–CSDL vẫn lặp!</p>
              </div>
              <div class="ex-arrow">⇒ tách ⇒</div>
              <div class="ex-card ex-ok">
                <div class="ex-card-title">✓ SV_GV <span class="ex-meta">BCNF</span></div>
                <table class="ex-tbl">
                  <thead><tr><th><u>MaSV</u></th><th><u>MaGV</u></th></tr></thead>
                  <tbody>
                    <tr><td>SV1</td><td>GV1</td></tr>
                    <tr><td>SV2</td><td>GV1</td></tr>
                  </tbody>
                </table>
              </div>
              <div class="ex-card ex-ok">
                <div class="ex-card-title">✓ GV_MON <span class="ex-meta">BCNF</span></div>
                <table class="ex-tbl">
                  <thead><tr><th><u>MaGV</u></th><th>MonHoc</th></tr></thead>
                  <tbody>
                    <tr><td>GV1</td><td class="cell-hi">CSDL</td></tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="lesson-section">
        <h3>2. Mẹo nhận diện cực nhanh cho người hay bị lú giữa 2NF, 3NF, BCNF</h3>
        <div class="step-box">
          <strong>Bước kiểm tra 10 giây của Cô Yến:</strong><br/>
          1. Tìm <strong>TẤT CẢ các khóa</strong> của R → biết ngay đâu là <strong>Thuộc tính khóa</strong> (Prime) và đâu là <strong>Không khóa</strong> (Non-prime).<br/>
          2. Nếu mọi khóa đều chỉ có <strong>1 thuộc tính</strong> → <strong>chắc chắn đạt 2NF!</strong> (Vì 1 cột thì làm gì có "một phần"! <em>VD: <code class="inline-code">NHANVIEN(<u>MaNV</u>, TenNV, MaPhg, TenPhg)</code> có khóa 1 cột <code class="inline-code">MaNV</code> nên chắc chắn qua 2NF, chỉ cần kiểm tra 3NF/BCNF</em>).<br/>
          3. Duyệt từng phụ thuộc hàm không tầm thường <code class="inline-code">X → A</code> (đã tách vế phải 1 chữ):<br/>
          &nbsp;&nbsp;• Nếu <strong>X là siêu khóa</strong> → Qua sạch cả 2NF, 3NF, BCNF! <em>(VD: <code class="inline-code">NHANVIEN(<u>MaNV</u>, TenNV, Luong)</code> chỉ có <code class="inline-code">MaNV → TenNV, Luong</code> ⇒ đạt thẳng BCNF).</em><br/>
          &nbsp;&nbsp;• Nếu <strong>X KHÔNG là siêu khóa</strong>, xem tiếp chữ <strong>A</strong>:<br/>
          &nbsp;&nbsp;&nbsp;&nbsp;- Nếu <strong>A LÀ thuộc tính khóa</strong> → <strong>Đạt 3NF, nhưng KHÔNG đạt BCNF!</strong> (Ví dụ kinh điển Slide 88: <code class="inline-code">R(A,B,C,D,E), F={AB→CDE, E→B}</code> có 2 khóa <code class="inline-code">AB, AE</code>; <code class="inline-code">E→B</code> có B là thuộc tính khóa nên đạt 3NF, không đạt BCNF!).<br/>
          &nbsp;&nbsp;&nbsp;&nbsp;- Nếu <strong>A là thuộc tính KHÔNG khóa</strong> → Chắc chắn <strong>KHÔNG đạt 3NF</strong>! Hỏi tiếp: X có phải <em>tập con thực sự</em> của 1 khóa nào đó không? Nếu CÓ → hỏng luôn từ <strong>2NF</strong> (chỉ đạt 1NF — vd: khóa <code class="inline-code">(MaSV, MaMon)</code> nhưng có <code class="inline-code">MaMon → TenMon</code>)! Nếu KHÔNG → đạt <strong>2NF</strong> (nhưng hỏng 3NF — vd: <code class="inline-code">MaGV → TenGV</code>).
        </div>
        <div class="step-box">
          <strong>🔎 Nhìn tận mắt quá trình tách 1 bảng gộp 1NF → 2NF → 3NF (BCNF):</strong>
          <p style="margin:0.3rem 0;">Với <code class="inline-code">F = { (MaSV, MaMon) → Diem ; MaSV → TenSV ; MaMon → TenMon, MaGV ; MaGV → TenGV }</code>:</p>
          <div class="ex-row">
            <div class="ex-card ex-err" style="flex:1 1 100%;">
              <div class="ex-card-title">Ban đầu: DANGKY <span class="ex-meta">Chỉ đạt 1NF (lặp tên SV, tên môn, tên GV!)</span></div>
              <div class="table-wrap">
                <table class="ex-tbl">
                  <thead><tr><th><u>MaSV</u></th><th><u>MaMon</u></th><th>TenSV</th><th>TenMon</th><th>MaGV</th><th>TenGV</th><th>Diem</th></tr></thead>
                  <tbody>
                    <tr><td>SV1</td><td>M1</td><td class="cell-dup">An</td><td class="cell-dup">CSDL</td><td class="cell-dup">GV1</td><td class="cell-dup">Cô Yến</td><td>9.0</td></tr>
                    <tr><td>SV1</td><td>M2</td><td class="cell-dup">An</td><td>TRR</td><td>GV2</td><td>Thầy Hòa</td><td>8.5</td></tr>
                    <tr><td>SV2</td><td>M1</td><td>Bình</td><td class="cell-dup">CSDL</td><td class="cell-dup">GV1</td><td class="cell-dup">Cô Yến</td><td>8.0</td></tr>
                  </tbody>
                </table>
              </div>
              <p class="ex-note" style="color:var(--err-text);">Vi phạm <strong>2NF</strong> vì <code class="inline-code">TenSV</code> chỉ phụ thuộc <code class="inline-code">MaSV</code> và <code class="inline-code">TenMon, MaGV, TenGV</code> chỉ phụ thuộc <code class="inline-code">MaMon</code>!</p>
            </div>
          </div>
          <p style="margin:0.45rem 0 0.25rem;"><strong>⇒ Tách phụ thuộc bộ phận (lên 2NF) rồi tách bắc cầu <code class="inline-code">MaGV → TenGV</code> (lên 3NF / BCNF) thành 4 bảng sạch đẹp:</strong></p>
          <div class="ex-row">
            <div class="ex-card ex-ok">
              <div class="ex-card-title">1. SINHVIEN <span class="ex-meta">BCNF ✓</span></div>
              <table class="ex-tbl">
                <thead><tr><th><u>MaSV</u></th><th>TenSV</th></tr></thead>
                <tbody><tr><td>SV1</td><td>An</td></tr><tr><td>SV2</td><td>Bình</td></tr></tbody>
              </table>
            </div>
            <div class="ex-card ex-ok">
              <div class="ex-card-title">2. KETQUA <span class="ex-meta">BCNF ✓</span></div>
              <table class="ex-tbl">
                <thead><tr><th><u>MaSV</u></th><th><u>MaMon</u></th><th>Diem</th></tr></thead>
                <tbody><tr><td>SV1</td><td>M1</td><td>9.0</td></tr><tr><td>SV1</td><td>M2</td><td>8.5</td></tr><tr><td>SV2</td><td>M1</td><td>8.0</td></tr></tbody>
              </table>
            </div>
            <div class="ex-card ex-ok">
              <div class="ex-card-title">3. MONHOC <span class="ex-meta">BCNF ✓</span></div>
              <table class="ex-tbl">
                <thead><tr><th><u>MaMon</u></th><th>TenMon</th><th>MaGV (FK)</th></tr></thead>
                <tbody><tr><td>M1</td><td>CSDL</td><td>GV1</td></tr><tr><td>M2</td><td>TRR</td><td>GV2</td></tr></tbody>
              </table>
            </div>
            <div class="ex-card ex-ok">
              <div class="ex-card-title">4. GIANGVIEN <span class="ex-meta">BCNF ✓</span></div>
              <table class="ex-tbl">
                <thead><tr><th><u>MaGV</u></th><th>TenGV</th></tr></thead>
                <tbody><tr><td>GV1</td><td>Cô Yến</td></tr><tr><td>GV2</td><td>Thầy Hòa</td></tr></tbody>
              </table>
            </div>
          </div>
        </div>
      </div>

      <div class="lesson-section">
        <h3>3. Hai tính chất quan trọng khi tách bảng (Slide 57–59)</h3>
        <ul>
          <li><strong>1. Nối không mất mát thông tin (Lossless Join — không sinh ra bộ giả):</strong> Khi nối tự nhiên các bảng con lại phải thu đúng bảng ban đầu (nếu tách bừa như Slide 59 <code class="inline-code">R1(Ho,Dem,Ten,Diadiem)</code> và <code class="inline-code">R2(Manv,DuAn,Diadiem)</code> sẽ đẻ ra hàng loạt dòng sai sự thật vì <code class="inline-code">Diadiem</code> không phải khóa của bên nào!).<br/>
          <em>Điều kiện nối không mất mát khi tách R thành R1, R2:</em> <code class="inline-code">(R1 ∩ R2) → R1</code> HOẶC <code class="inline-code">(R1 ∩ R2) → R2</code>.</li>
          <li><strong>2. Bảo toàn phụ thuộc hàm (Dependency Preservation):</strong> Mọi phụ thuộc hàm ban đầu đều kiểm tra được trong từng bảng con mà không cần nối lại. <em>Ví dụ:</em> tách <code class="inline-code">NHANVIEN(MaNV, TenNV, MaDV, TenDV)</code> thành <code class="inline-code">NV(MaNV, TenNV, MaDV)</code> và <code class="inline-code">DV(MaDV, TenDV)</code> giúp kiểm tra <code class="inline-code">MaNV → TenNV, MaDV</code> ngay ở bảng <code class="inline-code">NV</code> và <code class="inline-code">MaDV → TenDV</code> ngay ở bảng <code class="inline-code">DV</code>.</li>
        </ul>

        <div class="step-box">
          <strong>🔎 Tận mắt xem "bộ giả" sinh ra thế nào khi tách SAI (Lossy Join):</strong>
          <div class="ex-row">
            <div class="ex-card ex-ok">
              <div class="ex-card-title">Bảng gốc R <span class="ex-meta">2 dòng thật</span></div>
              <table class="ex-tbl">
                <thead><tr><th>Ten</th><th>DiaDiem</th><th>DuAn</th></tr></thead>
                <tbody>
                  <tr><td>An</td><td class="cell-dup">Hà Nội</td><td>DA1</td></tr>
                  <tr><td>Bình</td><td class="cell-dup">Hà Nội</td><td>DA2</td></tr>
                </tbody>
              </table>
            </div>
            <div class="ex-arrow">⇒ tách bừa ⇒</div>
            <div class="ex-card">
              <div class="ex-card-title">R1 (Ten, DiaDiem)</div>
              <table class="ex-tbl">
                <thead><tr><th>Ten</th><th>DiaDiem</th></tr></thead>
                <tbody>
                  <tr><td>An</td><td class="cell-dup">Hà Nội</td></tr>
                  <tr><td>Bình</td><td class="cell-dup">Hà Nội</td></tr>
                </tbody>
              </table>
            </div>
            <div class="ex-card">
              <div class="ex-card-title">R2 (DiaDiem, DuAn)</div>
              <table class="ex-tbl">
                <thead><tr><th>DiaDiem</th><th>DuAn</th></tr></thead>
                <tbody>
                  <tr><td class="cell-dup">Hà Nội</td><td>DA1</td></tr>
                  <tr><td class="cell-dup">Hà Nội</td><td>DA2</td></tr>
                </tbody>
              </table>
            </div>
            <div class="ex-arrow">⇒ nối lại R1 * R2 ⇒</div>
            <div class="ex-card ex-err">
              <div class="ex-card-title">Kết quả nối <span class="ex-meta">4 dòng (lòi 2 bộ giả!)</span></div>
              <table class="ex-tbl">
                <thead><tr><th>Ten</th><th>DiaDiem</th><th>DuAn</th><th>Đúng/Sai</th></tr></thead>
                <tbody>
                  <tr class="row-ok"><td>An</td><td>Hà Nội</td><td>DA1</td><td>✓ Thật</td></tr>
                  <tr class="row-err"><td><strong>An</strong></td><td>Hà Nội</td><td><strong>DA2</strong></td><td><strong>❌ Bộ giả!</strong></td></tr>
                  <tr class="row-err"><td><strong>Bình</strong></td><td>Hà Nội</td><td><strong>DA1</strong></td><td><strong>❌ Bộ giả!</strong></td></tr>
                  <tr class="row-ok"><td>Bình</td><td>Hà Nội</td><td>DA2</td><td>✓ Thật</td></tr>
                </tbody>
              </table>
            </div>
          </div>
          <p class="ex-note">👉 Vì cột chung <code class="inline-code">DiaDiem</code> <strong>không phải khóa</strong> của R1 lẫn R2 nên nối lại bị nhân chéo thành 4 dòng — chứng tỏ phần giao bắt buộc phải là khóa của ít nhất một bảng!</p>
        </div>

        <div class="step-box">
          <strong>🔎 Đối chiếu: Tách ĐÚNG nối không mất thông tin (Lossless Join — 0 bộ giả!) vs BCNF mất bảo toàn PTH:</strong>
          <div class="ex-grid-2" style="margin-top:0.45rem;">
            <div class="ex-card ex-ok">
              <div class="ex-card-title">✓ Tách ĐÚNG: <code class="inline-code">NV(<u>MaNV</u>, Ten, MaDV) * DV(<u>MaDV</u>, TenDV)</code></div>
              <div class="table-wrap">
                <table class="ex-tbl">
                  <thead><tr><th>MaNV</th><th>Ten</th><th>MaDV</th><th>TenDV</th></tr></thead>
                  <tbody>
                    <tr class="row-ok"><td>NV1</td><td>An</td><td class="cell-hi">D1</td><td>CNTT</td></tr>
                    <tr class="row-ok"><td>NV2</td><td>Bình</td><td class="cell-hi">D1</td><td>CNTT</td></tr>
                  </tbody>
                </table>
              </div>
              <p class="ex-note">Phần giao <code class="inline-code">MaDV</code> LÀ khóa của <code class="inline-code">DV</code> (<code class="inline-code">MaDV → TenDV</code>) ⇒ nối tự nhiên <code class="inline-code">NV * DV</code> thu lại <strong>đúng 2 dòng gốc</strong>, giữ nguyên cả 2 PTH!</p>
            </div>
            <div class="ex-card ex-warn">
              <div class="ex-card-title">⚠️ BCNF mất bảo toàn PTH: <code class="inline-code">R(A,B,C), F={AB→C, C→B}</code></div>
              <div class="table-wrap">
                <table class="ex-tbl">
                  <thead><tr><th>Bảng con BCNF</th><th>PTH kiểm tra được</th><th>Cột còn lại</th></tr></thead>
                  <tbody>
                    <tr><td><code class="inline-code">R1(<u>C</u>, B)</code></td><td class="row-ok">C → B ✓</td><td>Thiếu A</td></tr>
                    <tr><td><code class="inline-code">R2(<u>A, C</u>)</code></td><td>(chỉ tầm thường)</td><td>Thiếu B</td></tr>
                  </tbody>
                </table>
              </div>
              <p class="ex-note">Nối không mất thông tin vì <code class="inline-code">R1 ∩ R2 = C → R1</code>, nhưng <code class="inline-code">AB → C</code> bị xé đôi sang 2 bảng ⇒ <strong>mất bảo toàn PTH!</strong></p>
            </div>
          </div>
        </div>
        <div class="callout callout-trap">
          <div class="callout-title">⚠️ Sự thật hay hỏi Đúng/Sai giữa 3NF, BCNF &amp; Phi chuẩn hóa</div>
          <p style="margin:0;">• Chuẩn hóa về <strong>3NF</strong>: <strong>LUÔN</strong> đảm bảo được đồng thời cả <em>Nối không mất mát</em> VÀ <em>Bảo toàn phụ thuộc hàm</em>.<br/>
          • Chuẩn hóa về <strong>BCNF</strong>: Luôn đảm bảo <em>Nối không mất mát</em>, nhưng <strong>KHÔNG PHẢI LÚC NÀO cũng bảo toàn được phụ thuộc hàm</strong>! <em>Ví dụ kinh điển:</em> <code class="inline-code">R(A, B, C)</code> với <code class="inline-code">F = { AB → C, C → B }</code> tách về BCNF thành <code class="inline-code">R1(<u>C</u>, B)</code> và <code class="inline-code">R2(<u>A, C</u>)</code> (nối không mất thông tin, nhưng mất luôn <code class="inline-code">AB → C</code> vì A và B nằm ở 2 bảng khác nhau!).<br/>
          • <strong>Mẹo nhớ nhanh:</strong> Mọi quan hệ 1NF chỉ có đúng <strong>2 thuộc tính</strong> luôn luôn đạt <strong>BCNF</strong>! <em>Ví dụ:</em> <code class="inline-code">R(A, B)</code> chỉ có thể có <code class="inline-code">A → B</code> hoặc <code class="inline-code">B → A</code>; hễ có cái nào thì vế trái lập tức là khóa của R ⇒ luôn đạt BCNF.<br/>
          • <strong>Thực tế (Phi chuẩn hóa — Denormalization):</strong> Đôi khi hệ thống lớn cố ý chấp nhận dư thừa nhẹ (vi phạm 3NF/BCNF) để giảm số phép <code class="inline-code">JOIN</code> và <strong>tăng tốc độ đọc truy vấn</strong>. <em>Ví dụ:</em> lưu sẵn cột <code class="inline-code">TongTien</code> ngay trong bảng <code class="inline-code">HOADON</code> (dù tính được từ <code class="inline-code">SUM</code> bảng <code class="inline-code">CHITIET_HD</code>) để đỡ <code class="inline-code">JOIN</code> hàng triệu dòng mỗi lần mở báo cáo doanh thu!</p>
        </div>
      </div>
    `,
    minichecks: [
      {
        unit: "Mục 1 · Nhận diện vi phạm 2NF (Phụ thuộc bộ phận)",
        question: "Bảng DIEMTHI(<u>MaSV, MaMon</u>, TenMon, Diem) đã ở 1NF, có khóa duy nhất là (MaSV, MaMon) và có phụ thuộc hàm MaMon → TenMon. Dạng chuẩn CAO NHẤT mà bảng đạt được là:",
        options: [
          "Chỉ đạt 1NF (vi phạm 2NF)",
          "Đạt 2NF (vi phạm 3NF)",
          "Đạt 3NF (vi phạm BCNF)",
          "Đạt chuẩn cao nhất BCNF"
        ],
        answer: 0,
        explain: "Chuẩn luôn! TenMon là thuộc tính không khóa mà lại chỉ phụ thuộc vào MaMon (tập con thực sự của khóa phức hợp (MaSV, MaMon)) ⇒ vi phạm 2NF ngay lập tức (cao nhất chỉ đạt 1NF)! Cách sửa: tách MON(<u>MaMon</u>, TenMon) ra bảng riêng."
      },
      {
        unit: "Mục 1 · Nhận diện vi phạm 3NF (Phụ thuộc bắc cầu)",
        question: "Bảng NHANVIEN(<u>MaNV</u>, TenNV, MaPhong, TenPhong) có khóa duy nhất là MaNV, với F = { MaNV → TenNV, MaPhong ; MaPhong → TenPhong }. Dạng chuẩn CAO NHẤT mà bảng đạt được là:",
        options: [
          "Chỉ đạt 1NF (vi phạm 2NF)",
          "Đạt 2NF (vi phạm 3NF)",
          "Đạt 3NF (vi phạm BCNF)",
          "Đạt chuẩn cao nhất BCNF"
        ],
        answer: 1,
        explain: "Chính xác! Vì khóa duy nhất MaNV chỉ có 1 cột nên chắc chắn đạt 2NF; nhưng MaPhong → TenPhong có vế trái không phải siêu khóa và vế phải TenPhong là không khóa ⇒ vi phạm 3NF! Vậy cao nhất là 2NF."
      },
      {
        unit: "Mục 1 · Phân biệt 3NF vs BCNF (Bài tập 13 Slide 88)",
        question: "Cho quan hệ LICHHOC(MaSV, MonHoc, MaGV, Diem) với F = { (MaSV, MonHoc) → MaGV, Diem ; MaGV → MonHoc } (Bài tập 13 Slide 88). Dạng chuẩn CAO NHẤT mà LICHHOC đạt được là gì?",
        options: [
          "Chỉ đạt 1NF (vi phạm 2NF)",
          "Đạt 2NF (vi phạm 3NF)",
          "Đạt 3NF (vi phạm BCNF)",
          "Đạt chuẩn cao nhất BCNF"
        ],
        answer: 2,
        explain: "Xuất sắc! Các khóa dự tuyển là (MaSV, MonHoc) và (MaSV, MaGV) → Thuộc tính khóa là {MaSV, MonHoc, MaGV}. Xét MaGV → MonHoc: MaGV không phải siêu khóa (nên KHÔNG đạt BCNF), nhưng vế phải MonHoc LÀ thuộc tính khóa (nên vẫn ĐẠT 3NF)!"
      },
      {
        unit: "Mục 2 · Mẹo 10 giây — Khóa chỉ có 1 thuộc tính",
        question: "Nếu một lược đồ quan hệ ở dạng chuẩn 1NF có TẤT CẢ các khóa dự tuyển đều chỉ gồm ĐÚNG 1 thuộc tính, ta kết luận chắc chắn điều gì?",
        options: [
          "Lược đồ đó chắc chắn đạt ít nhất BCNF",
          "Lược đồ đó chắc chắn đạt ít nhất 3NF",
          "Lược đồ đó chắc chắn không thể đạt 2NF",
          "Lược đồ đó chắc chắn đạt ít nhất 2NF"
        ],
        answer: 3,
        explain: "Mẹo cực nhanh trong phòng thi! Khóa chỉ có 1 cột thì không có tập con thực sự khác rỗng nên không thể có phụ thuộc bộ phận → chắc chắn đạt ít nhất 2NF, em chỉ cần kiểm tra 3NF và BCNF thôi!"
      },
      {
        unit: "Mục 2 · Mẹo 10 giây — Quan hệ 2 thuộc tính",
        question: "Mọi lược đồ quan hệ R(A, B) ở dạng chuẩn 1NF mà chỉ gồm đúng 2 thuộc tính thì luôn đạt tối thiểu dạng chuẩn nào (với mọi tập phụ thuộc hàm F)?",
        options: [
          "Chỉ chắc chắn đạt 1NF",
          "Chỉ chắc chắn đạt 2NF",
          "Chỉ chắc chắn đạt 3NF",
          "Luôn chắc chắn đạt BCNF"
        ],
        answer: 3,
        explain: "Đúng tuyệt đối! Với 2 cột A và B, mọi PTH không tầm thường chỉ có thể là A → B hoặc B → A; hễ cái nào có mặt thì vế trái của nó lập tức là khóa của R ⇒ vế trái luôn là siêu khóa ⇒ luôn đạt BCNF!"
      },
      {
        unit: "Mục 3 · Điều kiện Kết nối không mất thông tin (Lossless Join)",
        question: "Khi tách lược đồ quan hệ R thành hai lược đồ con R1 và R2 (với R1 ∪ R2 = R), điều kiện nào đảm bảo phép tách là KẾT NỐI KHÔNG MẤT THÔNG TIN?",
        options: [
          "R1 ∩ R2 = ∅ (hai lược đồ con hoàn toàn rời nhau)",
          "Chỉ cần R1 ∩ R2 ≠ ∅ (có ít nhất một cột chung bất kỳ)",
          "(R1 ∩ R2) → R1 hoặc (R1 ∩ R2) → R2 suy diễn được từ F⁺",
          "R1 và R2 có cùng số thuộc tính và chung khóa ngoại"
        ],
        answer: 2,
        explain: "Chuẩn Định lý Heath (Slide 59 & 69 Chương 4)! Phần giao chung phải là siêu khóa của ít nhất một bảng con; nếu tách bừa theo cột chung không phải khóa (như Diadiem ở Slide 59) sẽ đẻ ra bộ giả!"
      },
      {
        unit: "Mục 3 · So sánh 3NF vs BCNF & Phi chuẩn hóa (Denormalization)",
        question: "Nhận định nào sau đây ĐÚNG khi so sánh tách về 3NF, tách về BCNF và Phi chuẩn hóa trong thực tế?",
        options: [
          "Tách về BCNF luôn bảo toàn cả thông tin nối lẫn mọi phụ thuộc hàm",
          "Tách về 3NF luôn không mất thông tin và bảo toàn mọi phụ thuộc hàm",
          "Mọi lược đồ đã đạt chuẩn 3NF thì hiển nhiên đạt luôn dạng chuẩn BCNF",
          "Phi chuẩn hóa giúp loại bỏ hoàn toàn các dị thường sửa, xóa và chèn"
        ],
        answer: 1,
        explain: "Ôn trọn ý kết thúc Chương 4 rồi em! Tách về 3NF luôn đạt cả 2 tính chất; tách về BCNF luôn không mất thông tin nhưng có thể mất bảo toàn PTH; còn Phi chuẩn hóa là chấp nhận dư thừa có kiểm soát để giảm JOIN và tăng tốc độ đọc!"
      }
    ]
  }
];
