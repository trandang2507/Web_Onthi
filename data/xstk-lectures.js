/* ============================================================================
   GIÁO ÁN DỄ HIỂU XÁC SUẤT THỐNG KÊ UET (MAT1052 — 14 TUẦN TRỌNG TÂM)
   Nguyên tắc: MỖI đơn vị lý thuyết đều có ít nhất 1 ví dụ trực quan,
   tính tay từng bước (chuẩn thi cuối kỳ không máy tính) & mã Python tương ứng.
   ============================================================================ */

window.XSTK_LECTURES = [
  // ==================== PHẦN 1: DỮ LIỆU, TÓM TẮT, BIỂU ĐỒ & HỒI QUY (TUẦN 1–4) ====================
  {
    id: "x-w1",
    part: "p1",
    partLabel: "Phần 1: Dữ liệu, Tóm tắt & Hồi quy (Tuần 1–4)",
    shortTitle: "Tuần 1: Dữ liệu, Kiểu biến & 5 Loại khẳng định",
    title: "Tuần 1: Câu hỏi nghiên cứu, Khung dữ liệu, Kiểu biến & 5 Loại khẳng định",
    duration: "10 phút đọc chậm",
    tags: ["Tuần 1", "Nền tảng suy luận", "Có ví dụ từng mục"],
    html: `
      <div class="lesson-section">
        <h3>1. Đơn vị quan sát (Observation Unit) &amp; Khung dữ liệu (Data Frame)</h3>
        <p><strong>Đơn vị quan sát</strong> là "một hàng trong bảng đại diện cho cái gì?". Tổ chức bảng sai đơn vị quan sát sẽ dẫn tới tính nhầm trung bình và sai cỡ mẫu!</p>
        <div class="step-box">
          <strong>🔎 Ví dụ (giống Mẫu 1.1 Đề cương):</strong> Đo thời gian phản xạ của <strong>40 người</strong> ở 3 mức nhiệt độ (20, 24, 28 °C). Ở 20°C và 24°C mỗi người có <strong>5 lượt đo</strong>; ở 28°C mỗi người chỉ còn <strong>4 lượt đo</strong>.
          <div class="ex-row">
            <div class="ex-card">
              <div class="ex-card-title">Bảng A: Mỗi hàng = 1 lượt đo <span class="ex-meta">40 × (5+5+4) = 560 hàng</span></div>
              <table class="ex-tbl">
                <thead><tr><th><u>MaNguoi</u></th><th><u>NhietDo</u></th><th><u>Luot</u></th><th>PhanXa_ms</th></tr></thead>
                <tbody>
                  <tr><td>P01</td><td>20</td><td>1</td><td>210</td></tr>
                  <tr><td>P01</td><td>20</td><td>2</td><td>220</td></tr>
                  <tr><td>P01</td><td>28</td><td>4</td><td>260</td></tr>
                </tbody>
              </table>
              <p class="ex-note">Khóa nhận diện duy nhất 1 lượt đo: <code class="inline-code">(MaNguoi, NhietDo, Luot)</code>.</p>
            </div>
            <div class="ex-card ex-ok">
              <div class="ex-card-title">Bảng B: Mỗi hàng = 1 cặp (Người, Nhiệt độ) <span class="ex-meta">40 × 3 = 120 hàng</span></div>
              <table class="ex-tbl">
                <thead><tr><th><u>MaNguoi</u></th><th><u>NhietDo</u></th><th>TB_PhanXa</th></tr></thead>
                <tbody>
                  <tr><td>P01</td><td>20</td><td>215</td></tr>
                  <tr><td>P01</td><td>24</td><td>230</td></tr>
                  <tr><td>P01</td><td>28</td><td>255</td></tr>
                </tbody>
              </table>
              <p class="ex-note">Trung bình đều trọng số 3 mức = (215+230+255)/3 = <strong>233.33 ms</strong> — khác trung bình gộp 14 lượt vì 28°C có ít lượt hơn (4 vs 5)!</p>
            </div>
          </div>
          <div class="x-py-box"><span class="x-py-tag">Python · Pandas</span>
df.shape  # Bảng A có 560 lượt đo, 4 cột → trả về (560, 4)</div>
        </div>
      </div>

      <div class="lesson-section">
        <h3>2. Kiểu biến Thống kê vs Kiểu lưu trữ trên Máy tính</h3>
        <p>Đừng nhìn cột chứa toàn chữ số (<code class="inline-code">int64</code>) mà vội gọi là biến số! Phải xét <strong>ý nghĩa thống kê</strong>: cộng/trừ/lấy trung bình cột đó có nghĩa hay không?</p>
        <div class="table-wrap">
          <table class="uet-table">
            <thead><tr><th>Loại biến thống kê</th><th>Đặc điểm nhận diện</th><th>Ví dụ cụ thể (từ Mẫu 1.2)</th><th>Bẫy hay gặp</th></tr></thead>
            <tbody>
              <tr><td><strong>Phân loại — Danh nghĩa</strong> (Nominal)</td><td>Chỉ dùng để đặt tên/nhãn, không có thứ tự lớn–nhỏ.</td><td><code class="inline-code">MaUser (101, 102)</code>, <code class="inline-code">GiaHan (có/không)</code></td><td><code class="inline-code">MaUser</code> lưu dạng <code class="inline-code">int</code> nhưng lấy trung bình (101+102)/2 = 101.5 là <strong>vô nghĩa</strong>!</td></tr>
              <tr><td><strong>Phân loại — Thứ bậc</strong> (Ordinal)</td><td>Có thứ tự tự nhiên nhưng khoảng cách không đều.</td><td><code class="inline-code">Goi (free &lt; pro &lt; enterprise)</code>, đánh giá 1–5 sao</td><td>Đổi nhãn thành A–B–C không làm đổi tỷ lệ nhóm.</td></tr>
              <tr><td><strong>Số — Rời rạc</strong> (Discrete)</td><td>Giá trị đếm được (0, 1, 2, ...).</td><td><code class="inline-code">SoPhien (0, 1, 3, 8)</code></td><td>Số <strong>0</strong> là dữ liệu thật (chưa mở phiên nào), khác hẳn ô trống <strong>thiếu (NaN)</strong>!</td></tr>
              <tr><td><strong>Số — Liên tục</strong> (Continuous)</td><td>Đo đạc trên khoảng số thực, có thể nhận mọi giá trị lẻ.</td><td><code class="inline-code">DoTre_ms (80.5, 120.2)</code>, chiều cao, thời gian</td><td>Nếu <code class="inline-code">SoPhien = 0</code> → <code class="inline-code">DoTre = NaN</code> (không đo được độ trễ); xóa hàng có NaN sẽ bỏ sót sạch nhóm khách không hoạt động!</td></tr>
            </tbody>
          </table>
        </div>
        <div class="step-box">
          <strong>🔎 Ví dụ bẫy bỏ sót hàng thiếu (NaN):</strong> Bảng người dùng gói <code class="inline-code">pro</code> có 2 người: User 102 (<code class="inline-code">SoPhien = 8, DoTre = 80</code>) và User 103 (<code class="inline-code">SoPhien = 0, DoTre = NaN</code>).<br/>
          • <strong>Trước khi loại NaN:</strong> Số phiên TB của nhóm <code class="inline-code">pro</code> = (8 + 0) / 2 = <strong>4 phiên</strong>.<br/>
          • <strong>Sau khi xóa mọi hàng chứa NaN:</strong> Mất luôn User 103 ⇒ Số phiên TB bị thổi phồng lên thành 8 / 1 = <strong>8 phiên</strong> (gấp đôi sự thật!).
          <div class="x-py-box"><span class="x-py-tag">Python · Pandas</span>
df.dtypes  # Chỉ báo kiểu lưu trữ (int64, float64, object) — KHÔNG tự biết MaUser là biến danh nghĩa!</div>
        </div>
      </div>

      <div class="lesson-section">
        <h3>3. Phân biệt 5 loại khẳng định khoa học dữ liệu</h3>
        <div class="step-box">
          <strong>🔎 Ví dụ cùng 1 bảng khảo sát tự nguyện 240 SV (Giờ tự học vs GPA):</strong>
          <div class="table-wrap">
            <table class="uet-table">
              <thead><tr><th>Loại khẳng định</th><th>Phạm vi suy luận</th><th>Câu ví dụ chuẩn trên dữ liệu SV</th></tr></thead>
              <tbody>
                <tr><td><strong>1. Mô tả (Descriptive)</strong></td><td>Chỉ nói về <em>đúng tập dữ liệu đang có</em>.</td><td>"Trong 240 SV trả lời khảo sát, nhóm học &gt;15h/tuần có GPA TB là 3.2."</td></tr>
                <tr><td><strong>2. Khái quát hóa (Generalization)</strong></td><td>Suy rộng từ <em>mẫu</em> ra <em>toàn tổng thể</em> (cần lấy mẫu ngẫu nhiên!).</td><td>"GPA trung bình của <strong>toàn bộ sinh viên trường UET</strong> là ~2.95." <em>(Sai nếu dùng khảo sát tự nguyện!)</em></td></tr>
                <tr><td><strong>3. Liên hệ (Association)</strong></td><td>Hai biến cùng biến động theo nhau trong dữ liệu (chưa nói ai gây ra ai).</td><td>"Trong nhóm khảo sát, SV tự học nhiều giờ hơn có xu hướng đạt GPA cao hơn."</td></tr>
                <tr><td><strong>4. Nhân quả (Causal)</strong></td><td>Can thiệp đổi X <em>làm thay đổi</em> Y (cần thí nghiệm ngẫu nhiên RCT hoặc giả định nhân quả!).</td><td>"Ép một SV tăng giờ tự học từ 8 lên 16h sẽ <strong>làm tăng</strong> GPA thêm 0.5 điểm."</td></tr>
                <tr><td><strong>5. Dự đoán (Prediction)</strong></td><td>Ước lượng giá trị Y cho <em>một cá thể mới</em> dựa vào X đã biết.</td><td>"Một sinh viên mới tự học 12h/tuần được <strong>dự đoán</strong> đạt GPA khoảng 3.0."</td></tr>
              </tbody>
            </table>
          </div>
          <p class="ex-note"><strong>⚠️ Quy tắc vàng Tuần 1:</strong> Khảo sát tự nguyện → chỉ hỗ trợ <strong>Mô tả &amp; Liên hệ</strong> trong nhóm trả lời; <strong>KHÔNG</strong> đủ cơ sở cho <strong>Khái quát hóa toàn trường</strong> (thiếu chọn mẫu ngẫu nhiên) và <strong>KHÔNG</strong> suy ra <strong>Nhân quả</strong>!</p>
        </div>
      </div>
    `,
    minichecks: [
      {
        unit: "Mục 1 · Đơn vị quan sát & Khung dữ liệu",
        question: "Một thí nghiệm đo 30 sinh viên, mỗi sinh viên làm 4 bài test (riêng 10 sinh viên chỉ nộp được 3 bài). Nếu tổ chức khung dữ liệu mà mỗi hàng là 1 bài test thực có, bảng có bao nhiêu hàng?",
        options: ["30 hàng", "110 hàng", "120 hàng", "90 hàng"],
        answer: 1,
        explain: "20 sinh viên có đủ 4 bài (80 hàng) + 10 sinh viên có 3 bài (30 hàng) = 110 hàng! (Đơn vị quan sát là 1 bài test thực có, không phải 1 sinh viên)."
      },
      {
        unit: "Mục 2 · Biến thống kê vs Kiểu lưu trữ",
        question: "Cột mã lớp (101, 102, 103) được pandas đọc vào với kiểu int64. Nhận định nào sau đây ĐÚNG?",
        options: [
          "Đây là biến số rời rạc vì lưu bằng số nguyên int64",
          "Đây là biến thứ bậc vì mã 103 lớn hơn mã 101",
          "Đây là biến phân loại danh nghĩa; trung bình cộng cột này vô nghĩa",
          "df.dtypes sẽ tự động đổi cột này thành kiểu danh nghĩa"
        ],
        answer: 2,
        explain: "Mã định danh chỉ dùng để phân biệt nhóm, độ lớn và phép tính trung bình không có ý nghĩa thống kê ⇒ luôn là biến phân loại danh nghĩa bất kể kiểu lưu trữ int64."
      },
      {
        unit: "Mục 2 · Giá trị 0 thật vs Dữ liệu thiếu (NaN)",
        question: "Trong bảng người dùng app, user A có số phiên = 0 và độ trễ = NaN. Nếu xóa mọi hàng có NaN trước khi tính số phiên trung bình, điều gì xảy ra?",
        options: [
          "Số phiên trung bình không đổi vì 0 không làm thay đổi tổng",
          "Số phiên trung bình bị đẩy cao giả tạo do bỏ sót người dùng không hoạt động",
          "Số phiên trung bình bị kéo thấp xuống vì giảm cỡ mẫu",
          "Tỷ lệ người dùng hoạt động vẫn giữ nguyên như ban đầu"
        ],
        answer: 1,
        explain: "Xóa hàng có NaN sẽ loại luôn các khách hàng có số phiên = 0, làm mẫu số giảm trong khi tổng số phiên giữ nguyên ⇒ trung bình bị thổi phồng sai lệch!"
      },
      {
        unit: "Mục 3 · 5 Loại khẳng định",
        question: "Từ bảng khảo sát tự nguyện 200 sinh viên thấy nhóm ngủ ≥ 7 tiếng có GPA cao hơn nhóm ngủ < 7 tiếng. Khẳng định nào ĐƯỢC dữ liệu hỗ trợ trực tiếp?",
        options: [
          "Ngủ đủ 7 tiếng trực tiếp làm tăng GPA của mọi sinh viên",
          "Toàn thể sinh viên trong trường ngủ ≥ 7 tiếng đều có GPA cao hơn",
          "Trong nhóm 200 sinh viên khảo sát, có mối liên hệ giữa giấc ngủ và GPA",
          "Một sinh viên bất kỳ ngủ 8 tiếng chắc chắn đạt GPA trên 3.2"
        ],
        answer: 2,
        explain: "Khảo sát tự nguyện (quan sát, không ngẫu nhiên) chỉ hỗ trợ khẳng định mô tả & liên hệ trong nhóm trả lời; không suy ra nhân quả hay khái quát toàn trường."
      }
    ]
  },

  {
    id: "x-w2",
    part: "p1",
    partLabel: "Phần 1: Dữ liệu, Tóm tắt & Hồi quy (Tuần 1–4)",
    shortTitle: "Tuần 2: Tần số, Trung tâm, Phân tán & Ngoại lai",
    title: "Tuần 2: Bảng tần số, Trung tâm (Mean/Median), Phân tán (SD/IQR) & Ngoại lai",
    duration: "12 phút đọc chậm",
    tags: ["Tuần 2", "Rất hay ra tính tay", "Có ví dụ từng mục"],
    html: `
      <div class="lesson-section">
        <h3>1. Bảng liên hợp 2 chiều &amp; Quy tắc "Chọn đúng Mẫu số"</h3>
        <p>Cùng một ô giao nhau trong bảng 2 chiều, câu hỏi khác nhau sẽ chia cho <strong>3 mẫu số khác nhau</strong>: <em>Tổng toàn bảng</em> (phân phối đồng thời), <em>Tổng hàng</em> (có điều kiện theo hàng), hoặc <em>Tổng cột</em> (có điều kiện theo cột).</p>
        <div class="step-box">
          <strong>🔎 Ví dụ bảng 2×2 kết quả thi theo hình thức học (100 SV):</strong>
          <div class="ex-row">
            <div class="ex-card">
              <div class="ex-card-title">Bảng tần số đếm</div>
              <table class="ex-tbl">
                <thead><tr><th>Hình thức</th><th>Đạt</th><th>Trượt</th><th>Tổng hàng (Biên)</th></tr></thead>
                <tbody>
                  <tr><td>Học nhóm</td><td class="cell-hi">36</td><td>4</td><td><strong>40</strong></td></tr>
                  <tr><td>Tự học</td><td>42</td><td>18</td><td><strong>60</strong></td></tr>
                  <tr><td><strong>Tổng cột (Biên)</strong></td><td><strong>78</strong></td><td><strong>22</strong></td><td><strong>100</strong></td></tr>
                </tbody>
              </table>
            </div>
            <div class="ex-card ex-ok">
              <div class="ex-card-title">Cùng số 36 nhưng 3 câu hỏi → 3 mẫu số!</div>
              <ul style="margin:0.2rem 0;padding-left:1.1rem;font-size:0.86rem;">
                <li>"Tỷ lệ SV vừa học nhóm vừa đạt trong <strong>cả lớp</strong>?" → 36 / <strong>100</strong> = 36%</li>
                <li>"<strong>Trong nhóm Học nhóm</strong>, tỷ lệ đạt là bao nhiêu?" → 36 / <strong>40</strong> = 90%</li>
                <li>"<strong>Trong những người Đạt</strong>, bao nhiêu % là học nhóm?" → 36 / <strong>78</strong> ≈ 46.2%</li>
              </ul>
              <p class="ex-note">👉 Hễ thấy cụm <em>"trong số..." / "biết rằng..." / "của nhóm..."</em> → mẫu số chính là <strong>tổng nhóm đó</strong>!</p>
            </div>
          </div>
        </div>
      </div>

      <div class="lesson-section">
        <h3>2. Đặc trưng Trung tâm: Mean (Trung bình) vs Median (Trung vị) &amp; Độ lệch</h3>
        <div class="x-formula">Trung bình mẫu: x̄ = (x₁ + x₂ + ... + xₙ) / n
Trung vị (Median — sau khi SẮP XẾP tăng dần):
  • n lẻ: phần tử chính giữa vị trí (n+1)/2
  • n chẵn: trung bình cộng 2 phần tử giữa ở vị trí n/2 và n/2 + 1</div>
        <div class="step-box">
          <strong>🔎 Ví dụ tính tay (7 điểm số):</strong> Dãy đã xếp: <code class="inline-code">4, 5, 6, 7, 8, 8, 9</code> (n = 7).<br/>
          • <strong>Trung bình x̄</strong> = (4+5+6+7+8+8+9) / 7 = 47 / 7 ≈ <strong>6.71</strong>.<br/>
          • <strong>Trung vị Me</strong> = số đứng thứ (7+1)/2 = 4 → <strong>7</strong>.<br/>
          • <strong>Mốt (Mode)</strong> = giá trị xuất hiện nhiều nhất → <strong>8</strong> (2 lần).<br/>
          • <strong>Quy tắc nhớ độ lệch (Skewness):</strong> Đuôi kéo dài về phía nào thì <strong>Mean bị kéo theo phía đó</strong>! Lệch phải (đuôi phải dài, nhiều số siêu lớn như thu nhập) ⇒ <strong>Mean &gt; Median</strong>; Lệch trái ⇒ <strong>Mean &lt; Median</strong>.
        </div>
      </div>

      <div class="lesson-section">
        <h3>3. Đặc trưng Phân tán: Phương sai mẫu s², Độ lệch chuẩn s &amp; IQR</h3>
        <div class="x-formula">Phương sai mẫu (chia n − 1!):  s² = [1 / (n − 1)] · Σ (xᵢ − x̄)²    ;    Độ lệch chuẩn: s = √(s²)
Khoảng tứ phân vị:              IQR = Q3 − Q1
Ngưỡng nhận diện ngoại lai:     x &lt; Q1 − 1.5·IQR   hoặc   x &gt; Q3 + 1.5·IQR</div>
        <div class="step-box">
          <strong>🔎 Ví dụ tính tay hoàn chỉnh (5 số: <code class="inline-code">2, 4, 6, 8, 10</code>):</strong>
          <div class="ex-row">
            <div class="ex-card">
              <div class="ex-card-title">Bước tính s² và s (n = 5, x̄ = 6)</div>
              <table class="ex-tbl">
                <thead><tr><th>xᵢ</th><th>xᵢ − x̄</th><th>(xᵢ − x̄)²</th></tr></thead>
                <tbody>
                  <tr><td>2</td><td>−4</td><td>16</td></tr>
                  <tr><td>4</td><td>−2</td><td>4</td></tr>
                  <tr><td>6</td><td>0</td><td>0</td></tr>
                  <tr><td>8</td><td>+2</td><td>4</td></tr>
                  <tr><td>10</td><td>+4</td><td>16</td></tr>
                  <tr class="row-ok"><td><strong>Tổng</strong></td><td><strong>0</strong></td><td><strong>40</strong></td></tr>
                </tbody>
              </table>
              <p class="ex-note">s² = 40 / (5 − 1) = <strong>10</strong> ⇒ s = <strong>√10 ≈ 3.16</strong>.</p>
            </div>
            <div class="ex-card ex-ok">
              <div class="ex-card-title">Tứ phân vị &amp; Ngoại lai</div>
              <p style="margin:0.2rem 0;font-size:0.86rem;">Nửa dưới <code class="inline-code">{2, 4}</code> → <strong>Q1 = 3</strong><br/>Trung vị → <strong>Q2 = 6</strong><br/>Nửa trên <code class="inline-code">{8, 10}</code> → <strong>Q3 = 9</strong><br/><strong>IQR</strong> = 9 − 3 = <strong>6</strong>.<br/>Hàng rào trên = 9 + 1.5×6 = <strong>18</strong>.<br/>Nếu xuất hiện giá trị <strong>25 &gt; 18</strong> → là <strong>ngoại lai (outlier)!</strong></p>
            </div>
          </div>
          <div class="x-py-box"><span class="x-py-tag">Python · Bẫy ddof!</span>
np.std(x, ddof=1)  # Độ lệch chuẩn MẪU s (chia n-1) — mặc định của pandas s.std()!
np.std(x)          # Mặc định ddof=0 (chia n) — khác kết quả mẫu!</div>
        </div>
      </div>

      <div class="lesson-section">
        <h3>4. Tính bền vững (Robustness) trước Giá trị Ngoại lai</h3>
        <div class="step-box">
          <strong>🔎 Ví dụ đối chiếu Trước vs Sau khi đổi số cuối từ 10 thành 100:</strong>
          <div class="table-wrap">
            <table class="ex-tbl">
              <thead><tr><th>Dãy số</th><th>Mean (x̄)</th><th>Median (Me)</th><th>SD mẫu (s)</th><th>IQR (Q3−Q1)</th></tr></thead>
              <tbody>
                <tr><td><code class="inline-code">2, 4, 6, 8, 10</code></td><td>6.0</td><td>6.0</td><td>3.16</td><td>6.0</td></tr>
                <tr class="row-warn"><td><code class="inline-code">2, 4, 6, 8, 100</code></td><td class="cell-dup"><strong>24.0 (tăng 4×!)</strong></td><td class="cell-hi"><strong>6.0 (đứng yên!)</strong></td><td class="cell-dup"><strong>42.54 (nổ tung!)</strong></td><td class="cell-hi"><strong>6.0 (đứng yên!)</strong></td></tr>
              </tbody>
            </table>
          </div>
          <p class="ex-note">👉 <strong>Cặp bền vững (dùng khi dữ liệu lệch / có ngoại lai):</strong> <strong>Median + IQR</strong>. <strong>Cặp nhạy cảm (dùng khi đối xứng, ít ngoại lai):</strong> <strong>Mean + SD</strong>.</p>
        </div>
      </div>
    `,
    minichecks: [
      {
        unit: "Mục 1 · Chọn mẫu số bảng liên hợp",
        question: "Trong bảng 200 khách hàng: 80 người dùng gói Pro (trong đó 60 người gia hạn) và 120 người dùng gói Free (trong đó 30 người gia hạn). Tỷ lệ gia hạn CỦA NHÓM PRO bằng bao nhiêu?",
        options: ["60 / 200 = 30%", "60 / 90 = 66.7%", "60 / 80 = 75%", "80 / 200 = 40%"],
        answer: 2,
        explain: "Câu hỏi điều kiện 'của nhóm Pro' ⇒ lấy mẫu số là tổng nhóm Pro (80 người), tử số là số người Pro gia hạn (60) ⇒ 60/80 = 75%."
      },
      {
        unit: "Mục 2 · Mean vs Median khi phân phối lệch",
        question: "Phân phối thời gian chờ tải trang bị LỆCH PHẢI mạnh (đa số tải trong 1–2 giây, nhưng có một ít ca bị treo 30–60 giây). Quan hệ giữa Mean và Median thường là:",
        options: ["Mean nhỏ hơn Median rõ rệt", "Mean lớn hơn Median rõ rệt", "Mean và Median luôn bằng hệt nhau", "Không thể so sánh Mean với Median"],
        answer: 1,
        explain: "Các giá trị siêu lớn ở đuôi phải kéo Trung bình (Mean) lên cao, trong khi Trung vị (Median) vẫn đứng ở vùng giữa ⇒ Mean > Median."
      },
      {
        unit: "Mục 3 · Độ lệch chuẩn mẫu & Python ddof",
        question: "Cho mảng NumPy a = np.array([2, 4, 6]). Biểu thức nào tính đúng phương sai MẪU s² (chia cho n − 1 = 2)?",
        options: ["np.var(a)", "np.var(a, ddof=1)", "np.std(a, ddof=0)", "np.mean(a) / 2"],
        answer: 1,
        explain: "Trong NumPy, np.var(a) mặc định dùng ddof=0 (chia n); muốn chia cho n − 1 (phương sai mẫu s²) bắt buộc truyền ddof=1!"
      },
      {
        unit: "Mục 4 · Tính bền vững trước ngoại lai",
        question: "Một tập 50 mức lương vừa nhập nhầm thêm 1 con số thừa một chữ số 0 (tạo ngoại lai cực lớn). Cặp đặc trưng nào ít bị méo nhất?",
        options: ["Trung bình (Mean) và Độ lệch chuẩn (SD)", "Trung bình (Mean) và Khoảng biến thiên (Max − Min)", "Trung vị (Median) và Khoảng tứ phân vị (IQR)", "Tổng bình phương độ lệch và Phương sai"],
        answer: 2,
        explain: "Median và IQR chỉ phụ thuộc vào thứ tự vị trí (phân vị 25%, 50%, 75%) nên gần như miễn nhiễm trước giá trị ngoại lai cực đoan."
      }
    ]
  },

  {
    id: "x-w3",
    part: "p1",
    partLabel: "Phần 1: Dữ liệu, Tóm tắt & Hồi quy (Tuần 1–4)",
    shortTitle: "Tuần 3: Biểu đồ, Đa biến & Nghịch lý Simpson",
    title: "Tuần 3: Thiết kế Biểu đồ, Trực quan Nhiều biến, Điều kiện hóa & Nghịch lý Simpson",
    duration: "10 phút đọc chậm",
    tags: ["Tuần 3", "Nghịch lý Simpson", "Có ví dụ từng mục"],
    html: `
      <div class="lesson-section">
        <h3>1. Ngữ pháp đồ họa &amp; Chọn đúng loại biểu đồ (cùng Bẫy trục tung!)</h3>
        <p>Mọi biểu đồ đều gồm 3 mảnh ghép: <strong>Dữ liệu</strong> → <strong>Ánh xạ thẩm mỹ</strong> (biến nào gắn trục x, trục y, màu, kích thước) → <strong>Dạng hình học</strong> (cột, đường, hộp, điểm).</p>
        <div class="table-wrap">
          <table class="uet-table">
            <thead><tr><th>Câu hỏi cần trả lời</th><th>Loại biểu đồ chuẩn</th><th>Ví dụ cụ thể</th></tr></thead>
            <tbody>
              <tr><td>So sánh số đếm / tỷ lệ của 1 biến phân loại</td><td><strong>Biểu đồ cột (Bar chart)</strong></td><td>Số lượng đơn hàng theo 4 khu vực Bắc–Trung–Nam–Tây.</td></tr>
              <tr><td>Xem phân phối (hình dạng, lệch, đỉnh) của 1 biến số</td><td><strong>Histogram / Density</strong></td><td>Phân phối điểm thi cuối kỳ của 500 sinh viên.</td></tr>
              <tr><td>So sánh phân phối biến số giữa nhiều nhóm + soi ngoại lai</td><td><strong>Boxplot song song</strong></td><td>So sánh thời gian tải trang giữa 3 trình duyệt Chrome / Safari / Edge.</td></tr>
              <tr><td>Xu hướng thay đổi của biến số theo thời gian</td><td><strong>Biểu đồ đường (Line)</strong></td><td>Doanh thu từng tháng từ Tháng 1 đến Tháng 12.</td></tr>
              <tr><td>Mối liên hệ giữa 2 biến số</td><td><strong>Biểu đồ phân tán (Scatter)</strong></td><td>Giờ tự học (x) vs Điểm thi (y) của từng sinh viên.</td></tr>
            </tbody>
          </table>
        </div>
        <div class="step-box">
          <strong>🔎 Ví dụ bẫy cắt trục tung trên biểu đồ cột:</strong> Công ty A đạt tỷ lệ hài lòng <strong>91%</strong>, công ty B đạt <strong>94%</strong>.<br/>
          • Nếu trục y bắt đầu từ <strong>0%</strong>: hai cột gần cao ngang nhau (chênh nhau 3 điểm phần trăm rất nhỏ).<br/>
          • Nếu cắt trục y từ <strong>90% đến 95%</strong>: cột B cao <strong>gấp 4 lần</strong> cột A (4 ô so với 1 ô) → gây ảo giác phóng đại quá mức! <em>(Nguyên tắc: Biểu đồ cột so sánh độ dài bắt buộc phải bắt đầu trục số từ 0!).</em>
        </div>
      </div>

      <div class="lesson-section">
        <h3>2. Trực quan hóa đồng thời 3–4 biến (Trục, Màu, Ký hiệu, Phân ô Facet)</h3>
        <p>Màn hình chỉ có 2 trục x–y, muốn đưa thêm biến thứ 3, thứ 4 vào cùng một hình mà không bị rối mắt, ta ánh xạ chúng sang <strong>màu sắc (hue/color)</strong>, <strong>hình dạng điểm (marker)</strong> hoặc tách thành nhiều ô nhỏ có <strong>cùng thang trục (facet / small multiples)</strong>.</p>
        <div class="step-box">
          <strong>🔎 Ví dụ vẽ 4 biến cùng lúc (Giờ học, Điểm, Ngành học, Khóa học):</strong><br/>
          • Trục x = <code class="inline-code">GioHoc</code> (số) · Trục y = <code class="inline-code">Diem</code> (số) → vẽ Scatter.<br/>
          • Màu sắc = <code class="inline-code">Nganh</code> (CNTT màu xanh, KHMT màu cam).<br/>
          • Phân ô (Facet) = tách thành 2 ô trái/phải cho <code class="inline-code">K68</code> và <code class="inline-code">K69</code> (giữ chung trục y từ 0 đến 10 để so trực tiếp!).<br/>
          <p class="ex-note">⚠️ <strong>Phân biệt Ánh xạ vs Thiết lập:</strong> Ghi <code class="inline-code">color=Nganh</code> (đổi màu theo biến dữ liệu) là <strong>ánh xạ (mapping)</strong>; còn ghi cứng <code class="inline-code">color='blue'</code> cho mọi điểm là <strong>thiết lập (setting)</strong>!</p>
        </div>
      </div>

      <div class="lesson-section">
        <h3>3. Điều kiện hóa (Conditioning) &amp; Nghịch lý Simpson</h3>
        <p><strong>Nghịch lý Simpson</strong> xảy ra khi xu hướng so sánh <strong>bị đảo ngược hoàn toàn</strong> lúc gộp chung dữ liệu so với lúc tách riêng theo một biến thứ ba (biến gây nhiễu / phân nhóm).</p>
        <div class="step-box">
          <strong>🔎 Ví dụ tính tay tận mắt Nghịch lý Simpson (So sánh 2 phương pháp điều trị sỏi thận A &amp; B):</strong>
          <div class="ex-row">
            <div class="ex-card ex-ok">
              <div class="ex-card-title">Tách theo mức bệnh (Có điều kiện)</div>
              <table class="ex-tbl">
                <thead><tr><th>Mức bệnh</th><th>Cách A (Khỏi/Tổng)</th><th>Cách B (Khỏi/Tổng)</th><th>Ai thắng?</th></tr></thead>
                <tbody>
                  <tr><td>Sỏi nhỏ (dễ)</td><td class="cell-hi">81 / 87 (<strong>93%</strong>)</td><td>234 / 270 (87%)</td><td><strong>A thắng!</strong></td></tr>
                  <tr><td>Sỏi lớn (khó)</td><td class="cell-hi">192 / 263 (<strong>73%</strong>)</td><td>55 / 80 (69%)</td><td><strong>A thắng!</strong></td></tr>
                </tbody>
              </table>
            </div>
            <div class="ex-arrow">⇒ Gộp chung ⇒</div>
            <div class="ex-card ex-err">
              <div class="ex-card-title">Gộp toàn bộ (Bỏ qua mức bệnh!)</div>
              <table class="ex-tbl">
                <thead><tr><th>Phương pháp</th><th>Tổng Khỏi / Tổng ca</th><th>Tỷ lệ gộp</th></tr></thead>
                <tbody>
                  <tr><td>Cách A</td><td>273 / 350</td><td>78%</td></tr>
                  <tr class="row-err"><td><strong>Cách B</strong></td><td>289 / 350</td><td><strong>83% (B thắng ngược!)</strong></td></tr>
                </tbody>
              </table>
              <p class="ex-note">Vì Cách A bị gán toàn ca khó (263/350 ca sỏi lớn!), còn Cách B nhận toàn ca dễ (270/350 ca sỏi nhỏ)!</p>
            </div>
          </div>
          <div class="x-py-box"><span class="x-py-tag">Python · So sánh có điều kiện</span>
df.groupby(['muc_benh', 'phuong_phap'])['khoi'].mean()  # Luôn tách nhóm trước khi kết luận!</div>
        </div>
      </div>
    `,
    minichecks: [
      {
        unit: "Mục 1 · Chọn biểu đồ & Bẫy cắt trục",
        question: "Muốn so sánh phân phối điểm số (biến liên tục) giữa 4 lớp khác nhau và dễ phát hiện giá trị ngoại lai, biểu đồ nào phù hợp nhất?",
        options: [
          "Biểu đồ tròn (Pie chart) chia 4 phần bằng nhau",
          "Biểu đồ hộp (Boxplot) đặt song song cho 4 lớp trên cùng thang điểm",
          "Biểu đồ đường nối điểm từng sinh viên theo mã số",
          "Biểu đồ cột cắt trục tung bắt đầu từ điểm 6.5"
        ],
        answer: 1,
        explain: "Boxplot song song cho thấy đồng thời trung vị, IQR, độ lệch và mọi điểm ngoại lai của từng lớp trên cùng một trục số."
      },
      {
        unit: "Mục 2 · Ánh xạ (Mapping) vs Thiết lập (Setting)",
        question: "Khi vẽ biểu đồ phân tán giữa thu nhập và chi tiêu, hành động nào là ÁNH XẠ THẨM MỸ (mapping) chứ không phải thiết lập cố định (setting)?",
        options: [
          "Đặt cỡ chữ tiêu đề thành 14pt và đổi nền thành màu trắng",
          "Tô tất cả mọi chấm điểm trên hình thành cùng một màu xanh dương",
          "Cho màu sắc mỗi chấm thay đổi theo biến khu_vuc (Bắc / Trung / Nam)",
          "Đặt độ trong suốt alpha = 0.7 cho toàn bộ tập dữ liệu"
        ],
        answer: 2,
        explain: "Ánh xạ (mapping) gắn thuộc tính hình ảnh với MỘT BIẾN dữ liệu để truyền tải thêm chiều thông tin; gán 1 hằng số cố định cho mọi điểm chỉ là thiết lập (setting)."
      },
      {
        unit: "Mục 3 · Nghịch lý Simpson",
        question: "Tỷ lệ khách mua hàng ở kênh Online cao hơn kênh Cửa hàng ở cả nhóm Khách mới lẫn nhóm Khách cũ, nhưng khi gộp chung hai nhóm thì Cửa hàng lại cao hơn. Nguyên nhân là gì?",
        options: [
          "Phép tính tỷ lệ phần trăm bị sai công thức mẫu số",
          "Số liệu chắc chắn có lỗi nhập liệu trùng lặp giữa hai kênh",
          "Tỷ trọng Khách mới và Khách cũ phân bố rất lệch giữa hai kênh (Nghịch lý Simpson)",
          "Biểu đồ thiếu đường xu hướng tuyến tính nên đọc nhầm kết quả"
        ],
        answer: 2,
        explain: "Đúng bản chất Nghịch lý Simpson: tỷ lệ gộp là trung bình có trọng số của các tỷ lệ thành phần; khi trọng số (cơ cấu nhóm) lệch mạnh giữa 2 kênh, kết quả gộp có thể đảo chiều hoàn toàn!"
      },
      {
        unit: "Mục 3 · Đọc mã Python groupby",
        question: "Trong bảng df gồm các cột (lop, gioi_tinh, dat) với dat nhận 1 (đạt) và 0 (trượt), lệnh df.groupby(['lop', 'gioi_tinh'])['dat'].mean() tính đại lượng nào?",
        options: [
          "Số lượng sinh viên đạt của từng lớp và giới tính",
          "Tỷ lệ đạt có điều kiện trong từng tổ hợp (lớp, giới tính)",
          "Tỷ lệ đạt chung của toàn bộ bảng df",
          "Chênh lệch điểm trung bình giữa nam và nữ"
        ],
        answer: 1,
        explain: "Trung bình của biến 0/1 chính là tỷ lệ phần tử bằng 1! Kết hợp groupby(['lop', 'gioi_tinh']) cho ra tỷ lệ đạt có điều kiện trong từng nhóm con."
      }
    ]
  },

  {
    id: "x-w4",
    part: "p1",
    partLabel: "Phần 1: Dữ liệu, Tóm tắt & Hồi quy (Tuần 1–4)",
    shortTitle: "Tuần 4: Tương quan r, Hồi quy OLS & Biến chỉ báo",
    title: "Tuần 4: Hệ số tương quan Pearson r, Hồi quy tuyến tính OLS & Biến chỉ báo",
    duration: "13 phút đọc chậm",
    tags: ["Tuần 4", "Trọng tâm tính tay", "Có ví dụ từng mục"],
    html: `
      <div class="lesson-section">
        <h3>1. Hệ số tương quan Pearson (r) &amp; Phản ví dụ r = 0</h3>
        <div class="x-formula">r = [1 / (n − 1)] · Σ [ (xᵢ − x̄)/sₓ · (yᵢ − ȳ)/s_y ]     (luôn thỏa −1 ≤ r ≤ 1)</div>
        <ul>
          <li><strong>r chỉ đo liên hệ TUYẾN TÍNH (đường thẳng):</strong> |r| càng gần 1, các điểm càng bám sát đường thẳng; r &gt; 0 đi lên, r &lt; 0 đi xuống.</li>
          <li><strong>Không phụ thuộc đơn vị đo:</strong> Đổi chiều cao từ <em>m</em> sang <em>cm</em> (nhân 100) hay đổi °C sang °F → <strong>r giữ nguyên 100%</strong>! (Chỉ đổi dấu nếu nhân 1 biến với số âm).</li>
          <li><strong>Nhạy với ngoại lai</strong> và <strong>r = 0 KHÔNG suy ra hai biến độc lập!</strong></li>
        </ul>
        <div class="step-box">
          <strong>🔎 Ví dụ kinh điển phản ví dụ cho "r = 0 nhưng liên hệ tuyệt đối" (dạng Mẫu 4.3!):</strong><br/>
          Xét 5 điểm nằm khít trên parabol <code class="inline-code">y = x²</code>:
          <div class="ex-row">
            <div class="ex-card">
              <div class="ex-card-title">Bảng 5 điểm đối xứng (x̄ = 0, ȳ = 2)</div>
              <table class="ex-tbl">
                <thead><tr><th>x</th><th>y = x²</th><th>x − x̄</th><th>y − ȳ</th><th>Tích (x−x̄)(y−ȳ)</th></tr></thead>
                <tbody>
                  <tr><td>−2</td><td>4</td><td>−2</td><td>+2</td><td>−4</td></tr>
                  <tr><td>−1</td><td>1</td><td>−1</td><td>−1</td><td>+1</td></tr>
                  <tr><td>0</td><td>0</td><td>0</td><td>−2</td><td>0</td></tr>
                  <tr><td>+1</td><td>1</td><td>+1</td><td>−1</td><td>−1</td></tr>
                  <tr><td>+2</td><td>4</td><td>+2</td><td>+2</td><td>+4</td></tr>
                  <tr class="row-ok"><td colspan="4"><strong>Tổng tử số</strong></td><td><strong>−4+1+0−1+4 = 0 ⇒ r = 0!</strong></td></tr>
                </tbody>
              </table>
              <p class="ex-note">Nhánh trái đi xuống và nhánh phải đi lên triệt tiêu nhau hoàn toàn → <strong>r = 0</strong> dù biết x là tính ra chính xác 100% y!</p>
            </div>
          </div>
        </div>
      </div>

      <div class="lesson-section">
        <h3>2. Đường hồi quy tuyến tính đơn bằng Bình phương tối thiểu (OLS)</h3>
        <p>Tìm đường thẳng <code class="inline-code">ŷ = b₀ + b₁x</code> sao cho <strong>tổng bình phương phần dư</strong> <code class="inline-code">RSS = Σ(yᵢ − ŷᵢ)²</code> là <strong>nhỏ nhất</strong> (phần dư <code class="inline-code">eᵢ = yᵢ − ŷᵢ</code>).</p>
        <div class="x-formula">Hệ số góc:   b₁ = Σ(xᵢ − x̄)(yᵢ − ȳ) / Σ(xᵢ − x̄)²  =  r · (s_y / sₓ)
Hệ số chặn:  b₀ = ȳ − b₁ · x̄      (đường OLS LUÔN đi qua tâm (x̄, ȳ) và có Σeᵢ = 0!)</div>
        <div class="step-box">
          <strong>🔎 Ví dụ tính tay đường hồi quy OLS trên 4 điểm nhỏ (Giờ học x → Điểm y):</strong>
          <div class="ex-row">
            <div class="ex-card">
              <div class="ex-card-title">Bảng tính (x̄ = 2.5, ȳ = 6.5)</div>
              <table class="ex-tbl">
                <thead><tr><th>xᵢ</th><th>yᵢ</th><th>xᵢ−x̄</th><th>yᵢ−ȳ</th><th>(xᵢ−x̄)²</th><th>(xᵢ−x̄)(yᵢ−ȳ)</th><th>ŷᵢ</th><th>eᵢ=yᵢ−ŷᵢ</th></tr></thead>
                <tbody>
                  <tr><td>1</td><td>4</td><td>−1.5</td><td>−2.5</td><td>2.25</td><td>3.75</td><td>4.4</td><td>−0.4</td></tr>
                  <tr><td>2</td><td>6</td><td>−0.5</td><td>−0.5</td><td>0.25</td><td>0.25</td><td>5.8</td><td>+0.2</td></tr>
                  <tr><td>3</td><td>8</td><td>+0.5</td><td>+1.5</td><td>0.25</td><td>0.75</td><td>7.2</td><td>+0.8</td></tr>
                  <tr><td>4</td><td>8</td><td>+1.5</td><td>+1.5</td><td>2.25</td><td>2.25</td><td>8.6</td><td>−0.6</td></tr>
                  <tr class="row-ok"><td colspan="4"><strong>Tổng</strong></td><td><strong>5.0</strong></td><td><strong>7.0</strong></td><td></td><td><strong>0.0 ✓</strong></td></tr>
                </tbody>
              </table>
            </div>
            <div class="ex-card ex-ok">
              <div class="ex-card-title">Kết quả &amp; Diễn giải chuẩn thi</div>
              <p style="margin:0.2rem 0;font-size:0.86rem;">
                • <strong>b₁</strong> = 7 / 5 = <strong>1.4</strong> (điểm/giờ): Khi tăng thêm 1 giờ học, điểm dự đoán <em>trung bình</em> tăng thêm 1.4 điểm.<br/>
                • <strong>b₀</strong> = 6.5 − 1.4 × 2.5 = <strong>3.0</strong>: Điểm dự đoán khi x = 0 giờ.<br/>
                • Phương trình: <code class="inline-code">ŷ = 3.0 + 1.4x</code>.<br/>
                • <strong>⚠️ Khác với r:</strong> Nếu đổi x từ giờ sang phút (nhân 60), <code class="inline-code">b₁</code> giảm 60 lần (thành 1.4/60) vì <code class="inline-code">b₁</code> <strong>phụ thuộc đơn vị!</strong>
              </p>
            </div>
          </div>
        </div>
      </div>

      <div class="lesson-section">
        <h3>3. Hồi quy có Biến phân loại bằng Biến chỉ báo (Dummy / Indicator Variable)</h3>
        <p>Khi có thêm 1 biến phân loại 2 nhóm (ví dụ: Nhóm chuẩn A và Nhóm mới B), ta tạo <strong>biến chỉ báo</strong> <code class="inline-code">D = 0</code> (nếu thuộc mức tham chiếu A) và <code class="inline-code">D = 1</code> (nếu thuộc nhóm B) để gom <strong>2 đường hồi quy vào chung 1 công thức</strong>!</p>
        <div class="x-formula">Mô hình 2 đường SONG SONG (cùng độ dốc):   ŷ = b₀ + b₁·x + b₂·D
Mô hình 2 đường KHÁC ĐỘ DỐC (có tương tác): ŷ = b₀ + b₁·x + b₂·D + b₃·(x·D)</div>
        <div class="step-box">
          <strong>🔎 Ví dụ (dạng Mẫu 4.2 Đề cương):</strong>
          • Nhóm A (<code class="inline-code">D = 0</code>): đường hồi quy riêng là <code class="inline-code">ŷ = 10 + 2x</code>.<br/>
          • Nhóm B (<code class="inline-code">D = 1</code>): đường hồi quy riêng là <code class="inline-code">ŷ = 15 + 3.5x</code>.<br/>
          ⇒ Viết gộp thành <strong>1 phương trình duy nhất</strong> dùng biến chỉ báo <code class="inline-code">D</code>:<br/>
          <div class="x-formula">ŷ = 10 + 2·x + 5·D + 1.5·(x·D)</div>
          • Kiểm tra lại: Thay <code class="inline-code">D = 0</code> → ra <code class="inline-code">10 + 2x</code> ✓. Thay <code class="inline-code">D = 1</code> → ra <code class="inline-code">(10+5) + (2+1.5)x = 15 + 3.5x</code> ✓.<br/>
          • <strong>Ý nghĩa từng hệ số:</strong> <code class="inline-code">b₂ = +5</code> là <em>chênh lệch hệ số chặn</em> của B so với A; <code class="inline-code">b₃ = +1.5</code> là <em>chênh lệch hệ số góc</em> của B so với A!
        </div>
      </div>
    `,
    minichecks: [
      {
        unit: "Mục 1 · Tính chất hệ số tương quan r",
        question: "Biết hệ số tương quan giữa quãng đường (km) và tiền cước (nghìn đồng) là r = 0.85. Nếu đổi quãng đường sang mét (nhân 1000) và cộng thêm 10 nghìn phụ phí cho mọi chuyến, giá trị r mới bằng bao nhiêu?",
        options: ["r = 850", "r = 0.00085", "r = 0.85 (không đổi)", "r = −0.85"],
        answer: 2,
        explain: "Hệ số tương quan Pearson r là đại lượng chuẩn hóa không có đơn vị: phép biến đổi tuyến tính dương aX + b (a > 0) không làm thay đổi r!"
      },
      {
        unit: "Mục 1 · Phản ví dụ r = 0",
        question: "Nếu hệ số tương quan mẫu r = 0 giữa hai biến số X và Y, ta được phép kết luận điều gì?",
        options: [
          "X và Y hoàn toàn không có bất kỳ mối liên hệ nào",
          "Không có liên hệ tuyến tính (đường thẳng), nhưng vẫn có thể có liên hệ phi tuyến (như parabol)",
          "Đường hồi quy OLS chắc chắn có hệ số chặn bằng 0",
          "Phương sai của Y chắc chắn bằng 0"
        ],
        answer: 1,
        explain: "r chỉ đo độ mạnh của mối liên hệ đường thẳng; ví dụ y = x² đối xứng quanh 0 cho r = 0 dù Y phụ thuộc hoàn toàn vào X."
      },
      {
        unit: "Mục 2 · Đường hồi quy OLS & Đơn vị hệ số góc",
        question: "Trong hồi quy tuyến tính đơn ŷ = b₀ + b₁x với x̄ = 4, ȳ = 10, b₁ = 1.5. Giá trị hệ số chặn b₀ và tổng phần dư Σ(yᵢ − ŷᵢ) lần lượt là:",
        options: ["b₀ = 4 và Σeᵢ = 0", "b₀ = 6 và Σeᵢ = 1", "b₀ = 4 và Σeᵢ = 4", "b₀ = −4 và Σeᵢ = 0"],
        answer: 0,
        explain: "Đường OLS luôn đi qua (x̄, ȳ) ⇒ b₀ = ȳ − b₁x̄ = 10 − 1.5×4 = 4, và tổng mọi phần dư luôn triệt tiêu đúng bằng 0."
      },
      {
        unit: "Mục 3 · Biến chỉ báo (Dummy & Tương tác)",
        question: "Mô hình hồi quy ŷ = 20 + 3x − 4D + 0.5(x·D) với D = 0 cho nhóm Chuẩn và D = 1 cho nhóm Mới. Độ dốc (hệ số góc theo x) của riêng nhóm Mới là:",
        options: ["3.0", "0.5", "3.5", "−0.5"],
        answer: 2,
        explain: "Thay D = 1: ŷ = (20 − 4) + (3 + 0.5)x = 16 + 3.5x ⇒ hệ số góc của nhóm Mới là 3.5 (lớn hơn nhóm Chuẩn 0.5 đơn vị)."
      }
    ]
  },

  // ==================== PHẦN 2: XÁC SUẤT & PHÂN PHỐI XÁC SUẤT (TUẦN 5–7) ====================
  {
    id: "x-w5",
    part: "p2",
    partLabel: "Phần 2: Xác suất & Phân phối (Tuần 5–7)",
    shortTitle: "Tuần 5: Xung khắc vs Độc lập, Điều kiện & Bayes",
    title: "Tuần 5: Biến cố, Xung khắc vs Độc lập, Xác suất có điều kiện, Toàn phần & Bayes",
    duration: "13 phút đọc chậm",
    tags: ["Tuần 5", "100% có trong đề thi", "Có ví dụ từng mục"],
    html: `
      <div class="lesson-section">
        <h3>1. Phép toán biến cố, Quy tắc Cộng &amp; Biến cố đối</h3>
        <div class="x-formula">Quy tắc Cộng:    P(A ∪ B) = P(A) + P(B) − P(A ∩ B)
Biến cố đối:     P(Aᶜ) = 1 − P(A)
De Morgan:       (A ∪ B)ᶜ = Aᶜ ∩ Bᶜ   ("không A và không B")   ;   (A ∩ B)ᶜ = Aᶜ ∪ Bᶜ</div>
        <div class="step-box">
          <strong>🔎 Ví dụ (Lớp học đăng ký CLB):</strong> Lớp có 50% học Python (<code class="inline-code">P(A)=0.5</code>), 40% học C++ (<code class="inline-code">P(B)=0.4</code>), và 15% học cả hai (<code class="inline-code">P(A∩B)=0.15</code>).<br/>
          • Tỷ lệ học <strong>ít nhất 1 trong 2 môn</strong>: <code class="inline-code">P(A∪B) = 0.5 + 0.4 − 0.15 = 0.75</code> (75%).<br/>
          • Tỷ lệ <strong>không học môn nào</strong>: <code class="inline-code">P(Aᶜ∩Bᶜ) = 1 − P(A∪B) = 1 − 0.75 = 0.25</code> (25%).
        </div>
      </div>

      <div class="lesson-section">
        <h3>2. Bẫy chết người số 1: Xung khắc (Mutually Exclusive) ≠ Độc lập (Independent)!</h3>
        <div class="table-wrap">
          <table class="uet-table">
            <thead><tr><th>Khái niệm</th><th>Công thức định nghĩa</th><th>Ý nghĩa trực quan</th></tr></thead>
            <tbody>
              <tr><td><strong>Xung khắc</strong></td><td><code class="inline-code">A ∩ B = ∅</code> ⇒ <code class="inline-code">P(A ∩ B) = 0</code></td><td><strong>Không thể xảy ra cùng lúc</strong> (A xảy ra thì chắc chắn B KHÔNG xảy ra!).</td></tr>
              <tr><td><strong>Độc lập</strong></td><td><code class="inline-code">P(A ∩ B) = P(A) · P(B)</code><br/>(tương đương <code class="inline-code">P(A|B) = P(A)</code>)</td><td>Biết B đã xảy ra <strong>không làm thay đổi</strong> xác suất của A.</td></tr>
            </tbody>
          </table>
        </div>
        <div class="step-box">
          <strong>🔎 Ví dụ tung 1 con xúc xắc 6 mặt (<code class="inline-code">Ω = {1,2,3,4,5,6}</code>):</strong><br/>
          • <strong>Cặp 1 — Xung khắc:</strong> <code class="inline-code">A = {1, 2}</code> (P = 2/6) và <code class="inline-code">B = {5, 6}</code> (P = 2/6). Chúng không có mặt chung ⇒ <code class="inline-code">P(A∩B) = 0</code> (xung khắc!), nhưng <code class="inline-code">P(A)P(B) = 4/36 ≠ 0</code> ⇒ <strong>KHÔNG độc lập!</strong> (Nếu đã ra mặt 1 hoặc 2 thì chắc chắn không thể ra 5 hoặc 6!).<br/>
          • <strong>Cặp 2 — Độc lập:</strong> <code class="inline-code">C = {2, 4, 6}</code> (số chẵn, P = 1/2) và <code class="inline-code">D = {1, 2}</code> (≤ 2, P = 1/3). Phần giao <code class="inline-code">C∩D = {2}</code> có <code class="inline-code">P(C∩D) = 1/6 = (1/2)×(1/3)</code> ⇒ <strong>ĐỘC LẬP</strong> (nhưng KHÔNG xung khắc vì chung mặt 2!).<br/>
          <p class="ex-note"><strong>⚠️ Quy tắc thuộc lòng:</strong> Với 2 biến cố có <code class="inline-code">P(A) &gt; 0, P(B) &gt; 0</code>: đã <strong>xung khắc</strong> thì <strong>CHẮC CHẮN phụ thuộc</strong>!</p>
        </div>
      </div>

      <div class="lesson-section">
        <h3>3. Xác suất có điều kiện &amp; Quy tắc Nhân</h3>
        <div class="x-formula">P(A | B) = P(A ∩ B) / P(B)     ⇒     Quy tắc nhân:  P(A ∩ B) = P(B) · P(A | B)</div>
        <div class="step-box">
          <strong>🔎 Ví dụ rút không hoàn lại:</strong> Hộp có 3 bi đỏ, 7 bi xanh (10 bi). Rút lần lượt 2 bi không hoàn lại:<br/>
          • Xác suất cả 2 bi đều đỏ = <code class="inline-code">P(Đ₁) · P(Đ₂ | Đ₁) = (3/10) × (2/9) = 6/90 = 1/15</code>.<br/>
          • Nếu rút <em>có hoàn lại</em> (2 lần độc lập): <code class="inline-code">(3/10) × (3/10) = 9/100</code>.
        </div>
      </div>

      <div class="lesson-section">
        <h3>4. Xác suất Toàn phần &amp; Công thức Bayes (Suy ngược nguyên nhân!)</h3>
        <div class="x-formula">Toàn phần: P(A) = P(B₁)P(A|B₁) + P(B₂)P(A|B₂) + ... + P(Bₖ)P(A|Bₖ)
Bayes:     P(Bᵢ | A) = [ P(Bᵢ) · P(A | Bᵢ) ] / P(A)</div>
        <div class="step-box">
          <strong>🔎 Ví dụ kinh điển (Bệnh hiếm 1% — tính bằng bảng 10.000 người siêu dễ hiểu!):</strong><br/>
          Một bệnh hiếm có tỷ lệ nền <code class="inline-code">P(B) = 1%</code>. Test có độ nhạy <code class="inline-code">P(+|B) = 95%</code> và dương tính giả <code class="inline-code">P(+|Bᶜ) = 5%</code>. Hỏi nếu 1 người test <strong>Dương tính (+)</strong>, xác suất họ thật sự mắc bệnh <code class="inline-code">P(B|+)</code> là bao nhiêu?
          <div class="ex-row">
            <div class="ex-card">
              <div class="ex-card-title">Đổi sang 10.000 người thật</div>
              <table class="ex-tbl">
                <thead><tr><th>Tình trạng</th><th>Test (+)</th><th>Test (−)</th><th>Tổng</th></tr></thead>
                <tbody>
                  <tr><td>Có bệnh (1%)</td><td class="cell-hi"><strong>95</strong> (95%×100)</td><td>5</td><td>100</td></tr>
                  <tr><td>Không bệnh (99%)</td><td class="cell-dup"><strong>495</strong> (5%×9900)</td><td>9.405</td><td>9.900</td></tr>
                  <tr class="row-ok"><td><strong>Tổng</strong></td><td><strong>590</strong></td><td>9.410</td><td>10.000</td></tr>
                </tbody>
              </table>
            </div>
            <div class="ex-card ex-ok">
              <div class="ex-card-title">Đáp số Bayes (giữ phân số chính xác!)</div>
              <p style="margin:0.2rem 0;font-size:0.86rem;">
                • Toàn phần: <code class="inline-code">P(+) = 0.01×0.95 + 0.99×0.05 = 0.059</code> (590 / 10.000).<br/>
                • Bayes: <code class="inline-code">P(B | +) = 95 / 590 = 19 / 118 ≈ 16.1%</code>!<br/>
                👉 Dù test chính xác 95%, nhưng vì <strong>tỷ lệ nền quá thấp (1%)</strong> nên lượng dương tính giả (495) áp đảo dương tính thật (95)!
              </p>
            </div>
          </div>
        </div>
      </div>
    `,
    minichecks: [
      {
        unit: "Mục 1 · Quy tắc cộng & De Morgan",
        question: "Biết P(A) = 0.6, P(B) = 0.5 và P(A ∩ B) = 0.3. Xác suất để KHÔNG có biến cố nào trong A, B xảy ra (tức P(Aᶜ ∩ Bᶜ)) bằng:",
        options: ["0.1", "0.2", "0.3", "0.8"],
        answer: 1,
        explain: "P(A ∪ B) = 0.6 + 0.5 − 0.3 = 0.8 ⇒ Theo De Morgan, P(Aᶜ ∩ Bᶜ) = 1 − P(A ∪ B) = 1 − 0.8 = 0.2."
      },
      {
        unit: "Mục 2 · Xung khắc vs Độc lập",
        question: "Hai biến cố A và B đều có xác suất dương (P(A) > 0, P(B) > 0) và XUNG KHẮC nhau. Phát biểu nào sau đây ĐÚNG?",
        options: [
          "A và B chắc chắn độc lập với nhau",
          "A và B chắc chắn KHÔNG độc lập với nhau",
          "P(A | B) = P(A)",
          "P(A ∪ B) = P(A) · P(B)"
        ],
        answer: 1,
        explain: "Vì xung khắc nên P(A ∩ B) = 0, trong khi P(A)·P(B) > 0 ⇒ P(A ∩ B) ≠ P(A)·P(B) ⇒ chắc chắn phụ thuộc!"
      },
      {
        unit: "Mục 3 · Quy tắc nhân",
        question: "Một hộp có 4 bi trắng và 6 bi đen. Rút ngẫu nhiên 2 bi KHÔNG hoàn lại. Xác suất rút được cả 2 bi trắng là:",
        options: ["16 / 100", "12 / 90 (= 2/15)", "4 / 10", "8 / 19"],
        answer: 1,
        explain: "Lần 1 rút trắng: 4/10; khi đã rút 1 trắng còn 3 trắng trong 9 bi ⇒ lần 2 trắng: 3/9 ⇒ (4/10)×(3/9) = 12/90 = 2/15."
      },
      {
        unit: "Mục 4 · Công thức Bayes",
        question: "Nhà máy 1 sản xuất 60% lượng hàng (tỷ lệ lỗi 2%), Nhà máy 2 sản xuất 40% (tỷ lệ lỗi 5%). Chọn ngẫu nhiên 1 sản phẩm thấy bị LỖI. Xác suất sản phẩm đó do Nhà máy 2 sản xuất là:",
        options: ["20 / 32 (= 5/8)", "12 / 32 (= 3/8)", "5 / 7", "0.02"],
        answer: 0,
        explain: "P(Lỗi) = 0.6×0.02 + 0.4×0.05 = 0.012 + 0.020 = 0.032. Bayes: P(NM2 | Lỗi) = 0.020 / 0.032 = 20/32 = 5/8 = 62.5%."
      }
    ]
  },

  {
    id: "x-w6",
    part: "p2",
    partLabel: "Phần 2: Xác suất & Phân phối (Tuần 5–7)",
    shortTitle: "Tuần 6: BNN Rời rạc — Nhị thức, Siêu bội, Poisson",
    title: "Tuần 6: Biến ngẫu nhiên rời rạc, PMF/CDF & 3 Phân phối đếm (Nhị thức, Siêu bội, Poisson)",
    duration: "13 phút đọc chậm",
    tags: ["Tuần 6", "Trọng tâm PMF/CDF/SF", "Có ví dụ từng mục"],
    html: `
      <div class="lesson-section">
        <h3>1. Biến ngẫu nhiên rời rạc, Hàm khối xác suất (PMF) &amp; Hàm tích lũy (CDF)</h3>
        <p><strong>Biến ngẫu nhiên X</strong> biến kết cục phép thử thành một <strong>con số</strong>. Với biến rời rạc:<br/>
        • <strong>PMF</strong> <code class="inline-code">p(k) = P(X = k)</code> thỏa <code class="inline-code">p(k) ≥ 0</code> và <code class="inline-code">Σ p(k) = 1</code>.<br/>
        • <strong>CDF</strong> <code class="inline-code">F(x) = P(X ≤ x) = Σ<sub>k≤x</sub> p(k)</code> (hàm bậc thang không giảm từ 0 lên 1).<br/>
        • <strong>Đuôi phải (Survival Function — <code class="inline-code">sf</code> trong SciPy):</strong> <code class="inline-code">P(X &gt; k) = 1 − F(k)</code>!</p>
        <div class="step-box">
          <strong>🔎 Ví dụ tung 2 đồng xu cân đối — gọi X = số mặt Ngửa:</strong>
          <div class="ex-row">
            <div class="ex-card">
              <div class="ex-card-title">Bảng PMF p(k) &amp; CDF F(k)</div>
              <table class="ex-tbl">
                <thead><tr><th>k</th><th>Kết cục</th><th>PMF: P(X = k)</th><th>CDF: F(k) = P(X ≤ k)</th><th>SF: P(X &gt; k)</th></tr></thead>
                <tbody>
                  <tr><td>0</td><td>SS</td><td>1/4 = 0.25</td><td>0.25</td><td>0.75</td></tr>
                  <tr><td>1</td><td>SN, NS</td><td>2/4 = 0.50</td><td>0.75</td><td>0.25</td></tr>
                  <tr><td>2</td><td>NN</td><td>1/4 = 0.25</td><td>1.00</td><td>0.00</td></tr>
                </tbody>
              </table>
            </div>
            <div class="ex-card ex-ok">
              <div class="ex-card-title">Mẹo tính khoảng rời rạc (hay nhầm dấu ≤ và &lt;!)</div>
              <p style="margin:0.2rem 0;font-size:0.86rem;">
                • <code class="inline-code">P(X ≥ 1) = 1 − P(X ≤ 0) = 1 − F(0) = 0.75</code>.<br/>
                • <code class="inline-code">P(1 ≤ X ≤ 2) = F(2) − F(0) = 1 − 0.25 = 0.75</code> (trừ <code class="inline-code">F(a−1)</code> chứ KHÔNG trừ <code class="inline-code">F(a)</code>!).<br/>
                • <code class="inline-code">F(1.7) = P(X ≤ 1.7) = F(1) = 0.75</code>.
              </p>
            </div>
          </div>
        </div>
      </div>

      <div class="lesson-section">
        <h3>2. Phân phối Bernoulli(p) &amp; Nhị thức Binomial(n, p)</h3>
        <p><strong>4 điều kiện bắt buộc của Nhị thức <code class="inline-code">X ~ Bin(n, p)</code>:</strong> (1) Số phép thử <code class="inline-code">n</code> cố định; (2) Mỗi phép thử chỉ có 2 kết cục (Thành công/Thất bại); (3) Các phép thử <strong>độc lập</strong>; (4) Xác suất thành công <code class="inline-code">p</code> <strong>không đổi</strong>.</p>
        <div class="x-formula">P(X = k) = C(n, k) · pᵏ · (1 − p)ⁿ⁻ᵏ   (k = 0..n)     |     E[X] = n·p   ;   Var(X) = n·p·(1 − p)</div>
        <div class="step-box">
          <strong>🔎 Ví dụ:</strong> Một bài thi trắc nghiệm có <strong>n = 5 câu</strong>, mỗi câu 4 đáp án, đoán bừa độc lập (<code class="inline-code">p = 1/4</code>).<br/>
          • Xác suất đoán đúng đúng 2 câu: <code class="inline-code">P(X = 2) = C(5,2) · (1/4)² · (3/4)³ = 10 × 27 / 1024 = 135/512</code>.<br/>
          • Xác suất đúng <strong>ít nhất 1 câu</strong>: <code class="inline-code">P(X ≥ 1) = 1 − P(X = 0) = 1 − (3/4)⁵</code>.<br/>
          • Kỳ vọng số câu đúng: <code class="inline-code">E[X] = 5 × (1/4) = 1.25</code> câu.
          <div class="x-py-box"><span class="x-py-tag">Python · SciPy</span>
from scipy.stats import binom
binom.pmf(2, n=5, p=0.25)   # P(X = 2)
binom.cdf(2, n=5, p=0.25)   # P(X <= 2)
binom.sf(2, n=5, p=0.25)    # P(X > 2) = P(X >= 3)!  (Chú ý: sf là dấu > chặt!)</div>
        </div>
      </div>

      <div class="lesson-section">
        <h3>3. Phân phối Siêu bội — Hypergeometric(N, K, n) (Rút KHÔNG hoàn lại!)</h3>
        <p>Dùng khi rút <strong>n</strong> phần tử <strong>KHÔNG hoàn lại</strong> từ một lô hữu hạn <strong>N</strong> phần tử (trong đó có <strong>K</strong> phần tử loại cần đếm). Xác suất đổi sau mỗi lần rút nên <em>không độc lập</em> → KHÔNG dùng Nhị thức!</p>
        <div class="x-formula">P(X = k) = [ C(K, k) · C(N − K, n − k) ] / C(N, n)     |     E[X] = n · (K / N)</div>
        <div class="step-box">
          <strong>🔎 Ví dụ:</strong> Lô hàng có <strong>N = 10</strong> chip, trong đó <strong>K = 3</strong> chip lỗi. Rút ngẫu nhiên <strong>n = 4</strong> chip không hoàn lại để kiểm tra.<br/>
          • Xác suất gặp đúng <strong>k = 2</strong> chip lỗi: <code class="inline-code">P(X = 2) = [C(3, 2) · C(7, 2)] / C(10, 4) = (3 × 21) / 210 = 63/210 = 3/10 = 0.3</code>.<br/>
          • Kỳ vọng số chip lỗi gặp được: <code class="inline-code">E[X] = 4 × (3/10) = 1.2</code>.
          <div class="x-py-box"><span class="x-py-tag">Python · Chú ý thứ tự tham số hypergeom(M=N, n=K, N=n)!</span>
from scipy.stats import hypergeom
hypergeom.pmf(2, M=10, n=3, N=4)  # Tổng=10, Đặc biệt=3, Cỡ mẫu rút=4 → 0.3</div>
        </div>
      </div>

      <div class="lesson-section">
        <h3>4. Phân phối Poisson(λ) &amp; Kết hợp xác suất có điều kiện</h3>
        <p>Dùng để đếm số sự kiện hiếm xảy ra độc lập trong một khoảng <strong>thời gian / không gian cố định</strong> với tốc độ trung bình <code class="inline-code">λ &gt; 0</code>.</p>
        <div class="x-formula">P(X = k) = e^(−λ) · λᵏ / k!   (k = 0, 1, 2, ...)     |     E[X] = λ   ;   Var(X) = λ</div>
        <div class="step-box">
          <strong>🔎 Ví dụ (giống Mẫu 6.3 Đề cương — kết hợp điều kiện):</strong> Máy chủ nhận trung bình <strong>λ = 2</strong> yêu cầu lỗi mỗi giờ (<code class="inline-code">X ~ Pois(2)</code>).<br/>
          • Xác suất 1 giờ không có lỗi: <code class="inline-code">P(X = 0) = e⁻² · 2⁰ / 0! = e⁻²</code>.<br/>
          • Xác suất trong <strong>3 giờ</strong> liên tiếp: tốc độ nhân lên <code class="inline-code">λ₃ = 3 × 2 = 6</code> ⇒ <code class="inline-code">Y ~ Pois(6)</code>.<br/>
          • <strong>Câu hỏi có điều kiện:</strong> Biết giờ này có <strong>ít nhất 1 lỗi (X ≥ 1)</strong>, tính xác suất có đúng 2 lỗi:<br/>
          <code class="inline-code">P(X = 2 | X ≥ 1) = P(X = 2) / P(X ≥ 1) = (2e⁻²) / (1 − e⁻²)</code> (giữ nguyên biểu thức theo <code class="inline-code">e⁻²</code> đúng chuẩn thi không máy tính!).
        </div>
      </div>
    `,
    minichecks: [
      {
        unit: "Mục 1 · Phân biệt pmf, cdf, sf trong SciPy",
        question: "Với biến ngẫu nhiên rời rạc X ~ Bin(10, 0.3), biểu thức binom.sf(3, 10, 0.3) trong Python SciPy tính xác suất nào?",
        options: ["P(X = 3)", "P(X ≤ 3)", "P(X ≥ 3)", "P(X > 3), tức P(X ≥ 4)"],
        answer: 3,
        explain: "sf là survival function = 1 − cdf(k) = P(X > k) (dấu lớn hơn CHẶT!). Với biến rời rạc, P(X > 3) chính là P(X ≥ 4); muốn P(X ≥ 3) phải gọi sf(2)!"
      },
      {
        unit: "Mục 2 vs 3 · Chọn đúng Nhị thức hay Siêu bội",
        question: "Một lớp có 20 sinh viên (6 bạn đeo kính). Chọn ngẫu nhiên 5 bạn KHÔNG hoàn lại để khảo sát. Số bạn đeo kính trong 5 người tuân theo phân phối nào?",
        options: ["Binomial(n=5, p=0.3)", "Hypergeometric(N=20, K=6, n=5)", "Poisson(λ=1.5)", "Uniform(0, 5)"],
        answer: 1,
        explain: "Rút không hoàn lại từ tổng thể hữu hạn cỡ nhỏ (5/20 = 25% tổng thể) ⇒ các lượt rút phụ thuộc nhau ⇒ dùng đúng phân phối Siêu bội!"
      },
      {
        unit: "Mục 4 · Poisson theo khoảng thời gian",
        question: "Số cuộc gọi đến tổng đài mỗi 10 phút tuân theo Poisson(λ = 3). Trong 20 phút, số cuộc gọi Y có kỳ vọng và xác suất không có cuộc gọi nào bằng:",
        options: ["E[Y] = 6 và P(Y = 0) = e⁻⁶", "E[Y] = 3 và P(Y = 0) = e⁻³", "E[Y] = 6 và P(Y = 0) = 6·e⁻⁶", "E[Y] = 9 và P(Y = 0) = e⁻⁹"],
        answer: 0,
        explain: "Khoảng thời gian gấp đôi (20 phút = 2×10 phút) ⇒ tham số λ nhân đôi thành λ = 6 ⇒ E[Y] = 6 và P(Y = 0) = e⁻⁶·6⁰/0! = e⁻⁶."
      },
      {
        unit: "Mục 4 · Kết hợp đếm rời rạc với điều kiện",
        question: "Với X ~ Pois(λ), xác suất có điều kiện P(X = 1 | X ≤ 1) được viết chính xác bằng:",
        options: ["λe⁻λ", "λe⁻λ / (e⁻λ + λe⁻λ) = λ / (1 + λ)", "e⁻λ / (1 + λ)", "1 − e⁻λ"],
        answer: 1,
        explain: "P(X = 1 ∩ X ≤ 1) = P(X = 1) = λe⁻λ; P(X ≤ 1) = P(X=0)+P(X=1) = (1+λ)e⁻λ ⇒ triệt tiêu e⁻λ còn đúng λ/(1+λ)!"
      }
    ]
  },

  {
    id: "x-w7",
    part: "p2",
    partLabel: "Phần 2: Xác suất & Phân phối (Tuần 5–7)",
    shortTitle: "Tuần 7: BNN Liên tục, Chuẩn, LLN & CLT",
    title: "Tuần 7: Kỳ vọng, Phương sai, Biến liên tục (Đều & Chuẩn), Luật số lớn & Định lý Giới hạn Trung tâm",
    duration: "14 phút đọc chậm",
    tags: ["Tuần 7", "Trọng tâm CLT & Φ(z)", "Có ví dụ từng mục"],
    html: `
      <div class="lesson-section">
        <h3>1. Quy tắc Kỳ vọng &amp; Phương sai (và Bẫy dấu trừ Var(X − Y)!)</h3>
        <div class="x-formula">E[aX + b] = a·E[X] + b           |   E[X ± Y] = E[X] ± E[Y]   (luôn đúng, không cần độc lập!)
Var(X) = E[X²] − (E[X])²         |   Var(aX + b) = a²·Var(X)   (cộng hằng số b không đổi phương sai!)
Nếu X, Y ĐỘC LẬP:   Var(X + Y) = Var(X) + Var(Y)   VÀ   Var(X − Y) = Var(X) + Var(Y)  (VẪN CỘNG!)</div>
        <div class="step-box">
          <strong>🔎 Ví dụ tính tay:</strong> X có <code class="inline-code">E[X] = 10, Var(X) = 4</code>; Y độc lập với X có <code class="inline-code">E[Y] = 6, Var(Y) = 9</code>. Đặt <code class="inline-code">W = 2X − Y + 5</code>:<br/>
          • <code class="inline-code">E[W] = 2(10) − 6 + 5 = 19</code>.<br/>
          • <code class="inline-code">Var(W) = 2²·Var(X) + (−1)²·Var(Y) + 0 = 4×4 + 1×9 = 25</code> ⇒ <code class="inline-code">SD(W) = √25 = 5</code>.<br/>
          <p class="ex-note">👉 Tại sao <code class="inline-code">Var(X − Y)</code> vẫn là <strong>DẤU CỘNG</strong>? Vì trừ hai đại lượng ngẫu nhiên độc lập làm <em>độ bất định tăng lên</em> chứ không triệt tiêu nhau!</p>
        </div>
      </div>

      <div class="lesson-section">
        <h3>2. Biến ngẫu nhiên Liên tục: Hàm mật độ PDF f(x) &amp; Hàm tích lũy CDF F(x)</h3>
        <ul>
          <li>Xác suất là <strong>DIỆN TÍCH dưới đường cong f(x)</strong>: <code class="inline-code">P(a ≤ X ≤ b) = ∫ₐᵇ f(x)dx = F(b) − F(a)</code>.</li>
          <li>Điều kiện hợp lệ của PDF: <code class="inline-code">f(x) ≥ 0</code> mọi x và <code class="inline-code">∫₋∞⁺∞ f(x)dx = 1</code>. (Chú ý: <code class="inline-code">f(x)</code> có thể <strong>lớn hơn 1</strong> miễn diện tích tổng bằng 1!).</li>
          <li>Tại 1 điểm đơn lẻ: <strong><code class="inline-code">P(X = c) = 0</code></strong> ⇒ <code class="inline-code">P(a &lt; X &lt; b) = P(a ≤ X ≤ b)</code>!</li>
        </ul>
        <div class="step-box">
          <strong>🔎 Ví dụ tính tay (dạng Mẫu 7.1):</strong> Cho <code class="inline-code">f(x) = c·x</code> trên <code class="inline-code">[0, 2]</code> và bằng 0 ngoài khoảng đó.<br/>
          • <strong>Tìm c:</strong> <code class="inline-code">∫₀² c·x dx = c · [x²/2]₀² = 2c = 1 ⇒ c = 1/2</code>.<br/>
          • <strong>Hàm CDF trên [0, 2]:</strong> <code class="inline-code">F(x) = ∫₀ˣ (t/2) dt = x² / 4</code>.<br/>
          • <strong>Tính P(1 ≤ X ≤ 2):</strong> <code class="inline-code">F(2) − F(1) = 1 − 1/4 = 3/4</code>.<br/>
          • <strong>Kỳ vọng E[X]:</strong> <code class="inline-code">∫₀² x·(x/2) dx = [x³/6]₀² = 8/6 = 4/3</code>.
        </div>
      </div>

      <div class="lesson-section">
        <h3>3. Phân phối Đều U(a, b) &amp; Phân phối Chuẩn N(μ, σ²)</h3>
        <div class="x-formula">Đều X ~ U(a, b):   f(x) = 1/(b−a) trên [a,b]  |  E[X] = (a+b)/2  |  Var(X) = (b−a)² / 12
Chuẩn X ~ N(μ, σ²): Chuẩn hóa Z = (X − μ) / σ ~ N(0, 1)
  ⇒ P(X ≤ x) = Φ((x − μ)/σ)   ;   P(X &gt; x) = 1 − Φ((x − μ)/σ)   ;   Φ(−z) = 1 − Φ(z)</div>
        <div class="step-box">
          <strong>🔎 Ví dụ 1 — Đều:</strong> Xe buýt chạy đều 12 phút/chuyến, thời gian chờ <code class="inline-code">X ~ U(0, 12)</code>.<br/>
          • <code class="inline-code">P(X ≤ 3) = 3/12 = 1/4</code> · <code class="inline-code">E[X] = 6</code> phút · <code class="inline-code">Var(X) = 12²/12 = 12</code>.<br/>
          <strong>🔎 Ví dụ 2 — Chuẩn (giữ theo Φ đúng chuẩn không máy tính!):</strong> Điểm thi <code class="inline-code">X ~ N(7, 1.5²)</code> (μ = 7, σ = 1.5).<br/>
          • Xác suất đạt trên 8.5 điểm: <code class="inline-code">Z = (8.5 − 7) / 1.5 = 1</code> ⇒ <code class="inline-code">P(X &gt; 8.5) = 1 − Φ(1)</code>.<br/>
          • <strong>Quy tắc 68 – 95 – 99.7%</strong> (nhớ để nhẩm nhanh!): Khoảng <code class="inline-code">μ ± 1σ</code> chứa ~68%, <code class="inline-code">μ ± 2σ</code> chứa ~95%, <code class="inline-code">μ ± 3σ</code> chứa ~99.7% dữ liệu!
          <div class="x-py-box"><span class="x-py-tag">Python · SciPy norm (chú ý scale = σ, KHÔNG phải σ²!)</span>
from scipy.stats import norm
norm.cdf(8.5, loc=7, scale=1.5)  # P(X <= 8.5) = Φ(1)
norm.sf(8.5, loc=7, scale=1.5)   # P(X > 8.5) = 1 - Φ(1)</div>
        </div>
      </div>

      <div class="lesson-section">
        <h3>4. Chebyshev, Luật số lớn (LLN) &amp; Định lý Giới hạn Trung tâm (CLT)</h3>
        <div class="x-formula">Bất đẳng thức Chebyshev (mọi phân phối!):  P(|X − μ| ≥ k·σ) ≤ 1 / k²
Luật số lớn (LLN):  Khi n → ∞, trung bình mẫu X̄ hội tụ về kỳ vọng μ (nhưng tổng Sₙ KHÔNG hội tụ!).
CLT (với X₁..Xₙ độc lập cùng phân phối, kỳ vọng μ, phương sai σ², cỡ mẫu n đủ lớn):
  • Trung bình mẫu:  X̄ ≈ N(μ, σ² / n)    ⇒  SE(X̄) = σ / √n
  • Tổng mẫu:        Sₙ ≈ N(n·μ, n·σ²)   ⇒  SD(Sₙ) = σ · √n</div>
        <div class="step-box">
          <strong>🔎 Ví dụ CLT (giống Mẫu 7.3 Đề cương):</strong> Thời gian xử lý 1 yêu cầu có <code class="inline-code">μ = 50 ms, σ = 12 ms</code> (không biết dạng phân phối gốc). Xét <strong>n = 36</strong> yêu cầu độc lập:<br/>
          • <strong>Trung bình X̄:</strong> <code class="inline-code">E[X̄] = 50</code>, <code class="inline-code">SD(X̄) = 12 / √36 = 2 ms</code> ⇒ <code class="inline-code">P(X̄ &gt; 53) ≈ 1 − Φ((53 − 50)/2) = 1 − Φ(1.5)</code>.<br/>
          • <strong>Tổng thời gian S₃₆:</strong> <code class="inline-code">E[S₃₆] = 36×50 = 1800 ms</code>, <code class="inline-code">SD(S₃₆) = 12×√36 = 72 ms</code> ⇒ <code class="inline-code">P(S₃₆ ≤ 1944) ≈ Φ((1944 − 1800)/72) = Φ(2)</code>.<br/>
          <p class="ex-note">👉 Nhớ mẹo nhanh: Muốn giảm sai số chuẩn <code class="inline-code">σ/√n</code> đi <strong>một nửa</strong>, phải tăng cỡ mẫu n lên <strong>gấp 4 lần</strong>!</p>
        </div>
      </div>
    `,
    minichecks: [
      {
        unit: "Mục 1 · Phương sai của hiệu 2 biến độc lập",
        question: "Cho X và Y độc lập với Var(X) = 16 và Var(Y) = 9. Độ lệch chuẩn SD(X − Y) bằng bao nhiêu?",
        options: ["√7", "1", "5", "7"],
        answer: 2,
        explain: "Vì độc lập, Var(X − Y) = Var(X) + (−1)²Var(Y) = 16 + 9 = 25 ⇒ SD(X − Y) = √25 = 5 (KHÔNG lấy 16 − 9 = 7!)."
      },
      {
        unit: "Mục 2 · Tính chất hàm mật độ liên tục PDF",
        question: "Với biến ngẫu nhiên liên tục X có hàm mật độ f(x) = 2 trên đoạn [0, 0.5] (và 0 ở ngoài), khẳng định nào ĐÚNG?",
        options: [
          "Hàm f(x) không hợp lệ vì có giá trị bằng 2 lớn hơn 1",
          "P(X = 0.25) = 2",
          "f(x) hợp lệ (diện tích = 2 × 0.5 = 1) và P(X = 0.25) = 0",
          "P(0 < X < 0.25) nhỏ hơn P(0 ≤ X ≤ 0.25)"
        ],
        answer: 2,
        explain: "PDF chỉ là mật độ nên hoàn toàn có thể > 1 miễn diện tích tổng ∫f(x)dx = 1; với biến liên tục, xác suất tại mọi điểm đơn lẻ đều bằng 0!"
      },
      {
        unit: "Mục 3 · Chuẩn hóa & SciPy norm",
        question: "Nếu X ~ N(μ = 100, σ² = 25), câu lệnh SciPy nào tính đúng P(X ≤ 110)?",
        options: [
          "norm.cdf(110, loc=100, scale=25)",
          "norm.cdf(110, loc=100, scale=5)",
          "norm.pdf(110, loc=100, scale=5)",
          "norm.sf(110, loc=100, scale=5)"
        ],
        answer: 1,
        explain: "Tham số scale của SciPy là độ lệch chuẩn σ = √25 = 5 (KHÔNG phải phương sai 25!), và xác suất tích lũy P(X ≤ 110) dùng cdf."
      },
      {
        unit: "Mục 4 · Định lý Giới hạn Trung tâm (CLT)",
        question: "Cho 100 biến ngẫu nhiên độc lập cùng phân phối có μ = 20, σ = 5. Theo CLT, trung bình mẫu X̄ có phân phối xấp xỉ nào?",
        options: ["N(20, 5²)", "N(20, 0.5²)", "N(2000, 50²)", "N(20, 0.05²)"],
        answer: 1,
        explain: "Trung bình mẫu X̄ có kỳ vọng μ = 20 và độ lệch chuẩn SE = σ/√n = 5/√100 = 0.5 ⇒ X̄ ≈ N(20, 0.5²)."
      }
    ]
  },
  // ==================== PHẦN 3: SUY LUẬN THỐNG KÊ — KTC, BOOTSTRAP & KIỂM ĐỊNH (TUẦN 9–11) ====================
  {
    id: "x-w9",
    part: "p3",
    partLabel: "Phần 3: Khoảng tin cậy, Bootstrap & Kiểm định (Tuần 9–11)",
    shortTitle: "Tuần 9: Lấy mẫu, SE & Khoảng tin cậy (t, z)",
    title: "Tuần 9: Lấy mẫu, Phân phối lấy mẫu, Sai số chuẩn (SE) & Khoảng tin cậy (Trung bình & Tỷ lệ)",
    duration: "13 phút đọc chậm",
    tags: ["Tuần 9", "Bẫy diễn giải KTC 95%", "Có ví dụ từng mục"],
    html: `
      <div class="lesson-section">
        <h3>1. Bốn phương pháp lấy mẫu &amp; Độ chệch (Bias) vs Biến thiên (Variability)</h3>
        <div class="table-wrap">
          <table class="uet-table">
            <thead><tr><th>Phương pháp lấy mẫu</th><th>Cách làm</th><th>Ví dụ khảo sát SV toàn trường</th></tr></thead>
            <tbody>
              <tr><td><strong>Ngẫu nhiên đơn (SRS)</strong></td><td>Mọi tổ hợp cỡ n có cơ hội được chọn như nhau.</td><td>Bốc thăm ngẫu nhiên 200 MSSV từ danh sách toàn trường.</td></tr>
              <tr><td><strong>Hệ thống (Systematic)</strong></td><td>Chọn ngẫu nhiên 1 người đầu rồi cứ cách k người lấy 1.</td><td>Từ danh sách xếp A–Z, chọn người thứ 7 rồi lấy 27, 47, 67...</td></tr>
              <tr><td><strong>Phân tầng (Stratified)</strong></td><td>Chia tổng thể thành các <em>tầng đồng nhất</em> (vd theo Khóa), rồi lấy ngẫu nhiên <strong>trong MỖI tầng</strong>.</td><td>Chia làm 4 khóa K66–K69, mỗi khóa chọn ngẫu nhiên 50 bạn → đảm bảo đủ mọi khóa!</td></tr>
              <tr><td><strong>Cụm (Cluster)</strong></td><td>Chia thành nhiều <em>cụm</em> (như lớp/phòng KTX), chọn ngẫu nhiên <strong>vài cụm rồi hỏi hết cả cụm</strong>.</td><td>Chọn ngẫu nhiên 4 phòng học rồi khảo sát toàn bộ SV ngồi trong 4 phòng đó (rẻ nhưng biến thiên lớn hơn).</td></tr>
            </tbody>
          </table>
        </div>
        <div class="step-box">
          <strong>🔎 Ví dụ hình dung Độ chệch (Bias) vs Biến thiên (Variability) như bắn bia:</strong><br/>
          • <strong>Chệch (Bias):</strong> Đạn bắn chụm một góc lệch khỏi tâm → do <em>lấy mẫu thiên lệch</em> (vd khảo sát tự nguyện ở thư viện để suy ra giờ học toàn trường!). <strong>Tăng cỡ mẫu n KHÔNG chữa được độ chệch!</strong><br/>
          • <strong>Biến thiên (Variability):</strong> Đạn tản mác quanh tâm → giảm khi <strong>tăng cỡ mẫu n</strong>!
        </div>
      </div>

      <div class="lesson-section">
        <h3>2. Ba phân phối dễ nhầm &amp; Sai số chuẩn (Standard Error — SE)</h3>
        <ul>
          <li><strong>Phân phối tổng thể:</strong> Toàn bộ đối tượng thật (tham số cố định nhưng chưa biết: <code class="inline-code">μ, σ, p</code>).</li>
          <li><strong>Phân phối mẫu (1 mẫu thực nghiệm):</strong> Phân phối của n điểm dữ liệu ta đang cầm trên tay (thống kê: <code class="inline-code">x̄, s, p̂</code>).</li>
          <li><strong>Phân phối lấy mẫu (Sampling Distribution):</strong> Phân phối của thống kê (<code class="inline-code">X̄</code> hoặc <code class="inline-code">p̂</code>) nếu ta lặp đi lặp lại việc lấy mẫu cỡ n vô số lần! Độ lệch chuẩn của nó gọi là <strong>Sai số chuẩn (SE)</strong>.</li>
        </ul>
        <div class="step-box">
          <strong>🔎 Ví dụ tính SE:</strong> Đo tốc độ mạng ở <strong>n = 25</strong> máy được <code class="inline-code">x̄ = 80 Mbps, s = 10 Mbps</code>.<br/>
          • <code class="inline-code">SE(X̄) = s / √n = 10 / √25 = 2 Mbps</code>.<br/>
          • Nếu tăng cỡ mẫu lên gấp 4 lần (<strong>n = 100</strong>): <code class="inline-code">SE = 10 / √100 = 1 Mbps</code> (giảm đi đúng 1 nửa!).
        </div>
      </div>

      <div class="lesson-section">
        <h3>3. Lập Khoảng Tin Cậy (KTC) cho Trung bình (t) &amp; cho Tỷ lệ (z)</h3>
        <div class="x-formula">KTC (1 − α) cho TRUNG BÌNH μ (chưa biết σ — dùng phân phối t với df = n − 1):
    x̄ ± t*_(n−1, α/2) · (s / √n)             [Biên sai số ME = t* · s / √n]

KTC (1 − α) cho TỶ LỆ p (xấp xỉ chuẩn khi n·p̂ ≥ 10 và n·(1 − p̂) ≥ 10):
    p̂ ± z*_(α/2) · √( p̂·(1 − p̂) / n )       [95% ⇒ z* ≈ 1.96 ; 90% ⇒ 1.645 ; 99% ⇒ 2.576]</div>
        <div class="step-box">
          <strong>🔎 Ví dụ 1 — KTC Trung bình (Mẫu 9.1):</strong> Khảo sát <strong>n = 16</strong> sinh viên có điểm TB <code class="inline-code">x̄ = 7.5</code>, độ lệch chuẩn mẫu <code class="inline-code">s = 1.2</code>. Cho <code class="inline-code">t*_(15, 0.025) = 2.131</code>.<br/>
          • <code class="inline-code">SE = 1.2 / √16 = 0.3</code> · Biên sai số <code class="inline-code">ME = 2.131 × 0.3 = 0.6393</code>.<br/>
          • <strong>KTC 95% cho μ:</strong> <code class="inline-code">[7.5 − 0.6393 ; 7.5 + 0.6393] = [6.8607 ; 8.1393]</code>.<br/><br/>
          <strong>🔎 Ví dụ 2 — KTC Tỷ lệ (Mẫu 9.2):</strong> Khảo sát <strong>n = 100</strong> SV, có <strong>64</strong> bạn dùng Linux ⇒ <code class="inline-code">p̂ = 0.64</code>.<br/>
          • Kiểm tra điều kiện: <code class="inline-code">n·p̂ = 64 ≥ 10</code> và <code class="inline-code">n(1−p̂) = 36 ≥ 10</code> (Thỏa mãn ✓).<br/>
          • <code class="inline-code">SE = √(0.64 × 0.36 / 100) = (0.8 × 0.6) / 10 = 0.048</code>.<br/>
          • <strong>KTC 95% cho p</strong> (dùng <code class="inline-code">z* ≈ 1.96</code>): <code class="inline-code">0.64 ± 1.96 × 0.048 = 0.64 ± 0.09408 = [0.546 ; 0.734]</code>.
        </div>
      </div>

      <div class="lesson-section">
        <h3>4. Diễn giải ĐÚNG mức tin cậy 95% (Bẫy thi #1 Tuần 9!)</h3>
        <div class="callout callout-trap">
          <div class="callout-title">⚠️ Tuyệt đối KHÔNG viết sai câu diễn giải KTC 95%!</div>
          <p style="margin:0;">• <strong>❌ SAI:</strong> "Xác suất để trung bình tổng thể μ nằm trong khoảng [6.86 ; 8.14] là 95%" (vì μ là hằng số cố định và khoảng [6.86 ; 8.14] đã tính xong rồi — hoặc nó chứa μ, hoặc không!).<br/>
          • <strong>❌ SAI:</strong> "95% sinh viên trong trường có điểm từ 6.86 đến 8.14" (KTC ước lượng <em>trung bình μ</em>, không phải điểm từng cá nhân!).<br/>
          • <strong>✓ ĐÚNG:</strong> "Nếu lặp lại quy trình lấy mẫu ngẫu nhiên cỡ n và dựng KTC 95% rất nhiều lần, thì <strong>khoảng 95% số khoảng thu được sẽ chứa tham số tổng thể μ</strong>."</p>
        </div>
        <div class="step-box">
          <strong>🔎 Ví dụ quy tắc độ rộng khoảng:</strong> Muốn KTC <strong>hẹp hơn (chính xác hơn)</strong>: ① <strong>Tăng cỡ mẫu n</strong> (giảm SE), hoặc ② <strong>Giảm độ tin cậy</strong> (vd từ 99% xuống 95% làm giảm z*/t*). Ngược lại, tăng độ tin cậy từ 95% lên 99% thì khoảng phải <strong>phình rộng ra</strong>!
        </div>
      </div>
    `,
    minichecks: [
      {
        unit: "Mục 1 · Phân biệt Phân tầng vs Cụm",
        question: "Một trường chia 1000 sinh viên thành 4 nhóm theo năm học (năm 1, 2, 3, 4), sau đó lấy ngẫu nhiên 25 sinh viên TỪ MỖI NHÓM. Đây là phương pháp lấy mẫu nào?",
        options: ["Lấy mẫu cụm (Cluster)", "Lấy mẫu phân tầng (Stratified)", "Lấy mẫu hệ thống (Systematic)", "Lấy mẫu thuận tiện"],
        answer: 1,
        explain: "Chia tầng rồi lấy ngẫu nhiên TRONG TẤT CẢ CÁC TẦNG là Lấy mẫu phân tầng (Stratified). Ngược lại, chọn ngẫu nhiên vài nhóm rồi khảo sát cả nhóm đó mới là Lấy mẫu cụm."
      },
      {
        unit: "Mục 3 · Chọn phân phối t hay z khi lập KTC trung bình",
        question: "Với mẫu nhỏ n = 20 từ tổng thể xấp xỉ chuẩn và CHƯA BIẾT phương sai tổng thể σ², ta dùng phân phối nào để tính giá trị tới hạn lập KTC cho μ?",
        options: ["Chuẩn tắc N(0, 1)", "Student t với bậc tự do df = 19", "Student t với bậc tự do df = 20", "Chi-bình phương với df = 19"],
        answer: 1,
        explain: "Chưa biết σ phải thay bằng s (mất 1 bậc tự do) ⇒ dùng phân phối Student t với df = n − 1 = 19!"
      },
      {
        unit: "Mục 3 · Tác động cỡ mẫu đến biên sai số ME",
        question: "Giữ nguyên mức tin cậy 95% và độ lệch chuẩn s, nếu muốn biên sai số ME của KTC giảm còn 1/3 ban đầu thì cần tăng cỡ mẫu n gấp khoảng bao nhiêu lần?",
        options: ["Gấp 3 lần", "Gấp 6 lần", "Gấp 9 lần", "Chỉ cần tăng thêm 3 quan sát"],
        answer: 2,
        explain: "ME tỷ lệ nghịch với √n. Muốn ME giảm 3 lần thì √n phải tăng 3 lần ⇒ n phải tăng 3² = 9 lần!"
      },
      {
        unit: "Mục 4 · Diễn giải đúng KTC 95%",
        question: "Khoảng tin cậy 95% cho tỷ lệ sinh viên hài lòng với ký túc xá là [0.62 ; 0.74]. Cách diễn giải nào sau đây ĐÚNG chuẩn thống kê?",
        options: [
          "Có 95% sinh viên có mức hài lòng nằm từ 62% đến 74%",
          "Xác suất để tỷ lệ tổng thể p rơi vào đúng đoạn [0.62 ; 0.74] bằng 0.95",
          "Theo cơ chế lấy mẫu lặp lại nhiều lần, khoảng 95% các khoảng dựng theo cách này sẽ phủ đúng tỷ lệ p của tổng thể",
          "Nếu tăng mức tin cậy lên 99% trên cùng mẫu này, khoảng tin cậy sẽ hẹp hơn [0.62 ; 0.74]"
        ],
        answer: 2,
        explain: "Mức tin cậy 95% là tính chất dài hạn của QUY TRÌNH dựng khoảng qua nhiều lần lấy mẫu lặp lại — không phải xác suất của một khoảng cố định đã tính xong!"
      }
    ]
  },

  {
    id: "x-w10",
    part: "p3",
    partLabel: "Phần 3: Khoảng tin cậy, Bootstrap & Kiểm định (Tuần 9–11)",
    shortTitle: "Tuần 10: Bootstrap & Mở đầu Kiểm định (H₀, p-value)",
    title: "Tuần 10: Phương pháp Bootstrap & Mở đầu Kiểm định giả thuyết (H₀, H₁, p-value)",
    duration: "13 phút đọc chậm",
    tags: ["Tuần 10", "Trọng tâm Bootstrap tay & p-value", "Có ví dụ từng mục"],
    html: `
      <div class="lesson-section">
        <h3>1. Bootstrap là gì? Tại sao BẮT BUỘC "lấy mẫu lại CÓ HOÀN LẠI"?</h3>
        <p>Khi ta chỉ có <strong>đúng 1 mẫu cỡ n</strong> (không đi khảo sát lại tổng thể được và không biết công thức SE), <strong>Bootstrap</strong> coi chính mẫu gốc đó là "tổng thể thu nhỏ", rồi <strong>rút lại đúng n phần tử CÓ HOÀN LẠI</strong> rất nhiều lần (vd B = 1000 lần) để tạo ra <em>phân phối bootstrap</em> của thống kê (mean, median, hệ số góc...).</p>
        <p><strong>⚠️ Vì sao phải CÓ HOÀN LẠI?</strong> Nếu rút đủ n phần tử mà <em>không hoàn lại</em>, mọi mẫu rút lại đều ra y hệt mẫu gốc ban đầu (chỉ đổi thứ tự) → phương sai bằng 0, vô tác dụng!</p>
        <div class="step-box">
          <strong>🔎 Ví dụ tính tay Bootstrap (giống hệt Mẫu 10.1 Đề cương!):</strong><br/>
          Mẫu gốc gồm n = 3 số: <code class="inline-code">(1, 1, 4)</code> (trung bình mẫu gốc <code class="inline-code">x̄ = 2</code>). Mỗi lượt rút ngẫu nhiên có hoàn lại 1 số từ 3 vị trí: xác suất ra <code class="inline-code">1</code> là <strong>2/3</strong>, ra <code class="inline-code">4</code> là <strong>1/3</strong>.<br/>
          • Tổng số mẫu bootstrap có thứ tự: <code class="inline-code">3³ = 27</code> mẫu.<br/>
          • Số lần bốc được số 4 là <code class="inline-code">K ~ Bin(n = 3, p = 1/3)</code> ⇒ Trung bình mẫu bootstrap là <code class="inline-code">X̄* = (3 − K)·1/3 + K·4/3 = 1 + K</code>:
          <div class="table-wrap" style="margin-top:0.35rem;">
            <table class="ex-tbl">
              <thead><tr><th>Số lần ra 4 (K)</th><th>Mẫu bootstrap tiêu biểu</th><th>Trung bình X̄*</th><th>Xác suất P(X̄*)</th></tr></thead>
              <tbody>
                <tr><td>K = 0</td><td>(1, 1, 1)</td><td><strong>1</strong></td><td>(2/3)³ = <strong>8/27</strong></td></tr>
                <tr><td>K = 1</td><td>(1, 1, 4), (1, 4, 1), (4, 1, 1)</td><td><strong>2</strong></td><td>3·(2/3)²(1/3) = <strong>12/27</strong></td></tr>
                <tr><td>K = 2</td><td>(1, 4, 4), (4, 1, 4), (4, 4, 1)</td><td><strong>3</strong></td><td>3·(2/3)(1/3)² = <strong>6/27</strong></td></tr>
                <tr><td>K = 3</td><td>(4, 4, 4)</td><td><strong>4</strong></td><td>(1/3)³ = <strong>1/27</strong></td></tr>
              </tbody>
            </table>
          </div>
          <p class="ex-note">👉 Tâm phân phối bootstrap = <code class="inline-code">E[X̄*] = 2</code> (chính là <strong>x̄ mẫu gốc</strong>, KHÔNG phải μ tổng thể! Bootstrap giúp ước lượng <strong>độ phân tán SE</strong> chứ KHÔNG sửa được độ chệch của mẫu gốc!).</p>
        </div>
      </div>

      <div class="lesson-section">
        <h3>2. Sai số chuẩn Bootstrap &amp; Khoảng tin cậy Bootstrap theo Phân vị</h3>
        <div class="x-formula">SE_boot = độ lệch chuẩn của B giá trị thống kê bootstrap (T*₁, T*₂, ..., T*_B)
KTC Bootstrap (1 − α) theo phân vị:   [ phân vị (α/2) của T*  ;  phân vị (1 − α/2) của T* ]
  Ví dụ KTC 95% (α = 0.05): cắt bỏ 2.5% đuôi trái và 2.5% đuôi phải → [P_2.5 , P_97.5]</div>
        <div class="step-box">
          <strong>🔎 Ví dụ đọc mã Python Bootstrap (rất hay gặp ở ý e!):</strong>
          <div class="x-py-box"><span class="x-py-tag">Python · NumPy Bootstrap 1000 lần</span>
B = 1000
n = len(x)
boot_means = np.array([rng.choice(x, size=n, replace=True).mean() for _ in range(B)])
se_boot = boot_means.std(ddof=1)                  # Sai số chuẩn bootstrap
ci_95   = np.percentile(boot_means, [2.5, 97.5])  # KTC 95% theo phân vị!</div>
          <p class="ex-note">⚠️ <strong>Lưu ý cặp (xᵢ, yᵢ) trong hồi quy:</strong> Muốn bootstrap hệ số góc b₁, phải lấy mẫu lại <strong>nguyên từng hàng/cặp (xᵢ, yᵢ)</strong> đi liền nhau (không xáo riêng x và y làm đứt mối liên hệ!).</p>
        </div>
      </div>

      <div class="lesson-section">
        <h3>3. Mở đầu Kiểm định giả thuyết: H₀, H₁, Thống kê kiểm định &amp; p-value</h3>
        <p>Hãy tưởng tượng kiểm định giả thuyết như <strong>một phiên tòa</strong>:</p>
        <ul>
          <li><strong>Giả thuyết không (H₀ — "Vô tội"):</strong> Trạng thái nền / không có hiệu ứng / không khác biệt — <strong>LUÔN viết có dấu bằng (<code class="inline-code">=</code>)</strong> về <em>tham số tổng thể</em> (vd <code class="inline-code">H₀: p = 0.5</code>, cấm viết <code class="inline-code">H₀: p̂ = 0.5</code>!).</li>
          <li><strong>Giả thuyết đối (H₁ / Hₐ — "Có tội"):</strong> Điều ta nghi ngờ muốn chứng minh (<code class="inline-code">≠</code> hai phía, <code class="inline-code">&gt;</code> đuôi phải, hoặc <code class="inline-code">&lt;</code> đuôi trái).</li>
          <li><strong>p-value:</strong> Xác suất — <em>nếu giả sử H₀ đúng</em> — ta thu được kết quả <strong>cực đoan bằng hoặc hơn mẫu thực tế</strong> theo hướng H₁!</li>
        </ul>
        <div class="step-box">
          <strong>🔎 Ví dụ tính tay p-value đồng xu:</strong> Nghi ngờ đồng xu thiên về mặt Ngửa (<code class="inline-code">H₀: p = 0.5</code> vs <code class="inline-code">H₁: p &gt; 0.5</code>). Tung <strong>n = 5</strong> lần, ra cả <strong>5 mặt Ngửa</strong>.<br/>
          • Dưới <code class="inline-code">H₀</code>, số mặt Ngửa <code class="inline-code">X ~ Bin(5, 0.5)</code>.<br/>
          • <strong>p-value (một phía phải)</strong> = <code class="inline-code">P(X ≥ 5 | H₀) = (1/2)⁵ = 1/32 = 0.03125</code>.<br/>
          • Với mức ý nghĩa <code class="inline-code">α = 0.05</code>: vì <code class="inline-code">p-value = 0.03125 ≤ 0.05</code> ⇒ <strong>Bác bỏ H₀</strong> (có bằng chứng thống kê cho thấy p &gt; 0.5)!<br/>
          • <em>Nếu kiểm định 2 phía (<code class="inline-code">H₁: p ≠ 0.5</code>):</em> phải nhân đôi 2 đuôi (<code class="inline-code">X = 5</code> hoặc <code class="inline-code">X = 0</code>) ⇒ <code class="inline-code">p-value = 2/32 = 0.0625 &gt; 0.05</code> ⇒ <strong>Chưa đủ bằng chứng bác bỏ H₀</strong>!
        </div>
      </div>

      <div class="lesson-section">
        <h3>4. Hai bẫy diễn giải CHẾT NGƯỜI về p-value</h3>
        <div class="callout callout-trap">
          <div class="callout-title">⚠️ Nhớ kỹ để không mất điểm câu ý d!</div>
          <p style="margin:0;">1. <strong>p-value = 0.03 KHÔNG có nghĩa "xác suất H₀ đúng là 3%"!</strong> Nó là xác suất của <em>dữ liệu</em> khi giả sử H₀ đúng: <code class="inline-code">P(Dữ liệu cực đoan | H₀)</code> ≠ <code class="inline-code">P(H₀ | Dữ liệu)</code>.<br/>
          2. <strong>Khi p-value &gt; α:</strong> Chỉ kết luận <strong>"Chưa đủ bằng chứng bác bỏ H₀"</strong> — tuyệt đối <strong>KHÔNG</strong> nói "Chứng minh được H₀ đúng" (giống tòa tuyên "chưa đủ bằng chứng kết tội", không phải chắc chắn vô tội!).</p>
        </div>
      </div>
    `,
    minichecks: [
      {
        unit: "Mục 1 · Cơ chế Bootstrap & Tính tay",
        question: "Cho mẫu gốc cỡ n = 4 gồm (2, 2, 2, 6). Mỗi mẫu bootstrap cỡ 4 lấy có hoàn lại có xác suất chứa toàn số 2 (tức (2, 2, 2, 2)) bằng bao nhiêu?",
        options: ["(3/4)⁴ = 81/256", "(1/4)⁴ = 1/256", "3/4", "0 (vì chỉ có ba số 2)"],
        answer: 0,
        explain: "Bootstrap rút CÓ HOÀN LẠI 4 lần độc lập; mỗi lần xác suất rút trúng số 2 là 3/4 ⇒ xác suất cả 4 lần đều ra số 2 là (3/4)⁴ = 81/256!"
      },
      {
        unit: "Mục 2 · Giới hạn của Bootstrap",
        question: "Một mẫu khảo sát ban đầu bị chọn thiên lệch nặng (chỉ hỏi nhóm VIP). Nếu chạy Bootstrap 10.000 lần trên mẫu này thì điều nào xảy ra?",
        options: [
          "Tâm phân phối bootstrap tự động dịch chuyển về đúng tham số tổng thể μ",
          "Độ chệch chọn mẫu biến mất nhờ số lần lặp B = 10.000 rất lớn",
          "Tâm phân phối bootstrap vẫn bám quanh thống kê của mẫu bị chệch; Bootstrap KHÔNG sửa được độ chệch",
          "Khoảng tin cậy bootstrap 95% luôn chứa μ với xác suất 100%"
        ],
        answer: 2,
        explain: "Bootstrap chỉ tái lấy mẫu từ chính mẫu gốc nên tâm của nó xoay quanh mẫu gốc — tăng B giúp giảm nhiễu mô phỏng nhưng KHÔNG BAO GIỜ chữa được bias của mẫu gốc!"
      },
      {
        unit: "Mục 3 · Đặt giả thuyết H₀, H₁",
        question: "Cách viết cặp giả thuyết nào sau đây ĐÚNG quy ước thống kê (khi kiểm tra xem tỷ lệ khách quay lại có cao hơn 40% không)?",
        options: [
          "H₀: p̂ = 0.40  vs  H₁: p̂ > 0.40",
          "H₀: p = 0.40  vs  H₁: p > 0.40",
          "H₀: p > 0.40  vs  H₁: p = 0.40",
          "H₀: p < 0.40  vs  H₁: p > 0.40"
        ],
        answer: 1,
        explain: "Giả thuyết luôn viết về THAM SỐ TỔNG THỂ (p, μ — không viết p̂, x̄!), và H₀ luôn mang dấu bằng (=)."
      },
      {
        unit: "Mục 4 · Diễn giải p-value",
        question: "Kiểm định thu được p-value = 0.02 với mức ý nghĩa α = 0.05. Kết luận nào sau đây CHÍNH XÁC nhất?",
        options: [
          "Xác suất để giả thuyết H₀ đúng chỉ còn 2%",
          "Nếu H₀ đúng, xác suất thu được kết quả cực đoan như mẫu hoặc hơn là 2%; vì 0.02 ≤ 0.05 nên bác bỏ H₀",
          "Chắc chắn 98% giả thuyết H₁ là đúng tuyệt đối",
          "Không đủ bằng chứng để bác bỏ H₀"
        ],
        answer: 1,
        explain: "p-value = P(dữ liệu cực đoan ít nhất như mẫu | H₀ đúng) = 0.02 ≤ α = 0.05 ⇒ bác bỏ H₀!"
      }
    ]
  },

  {
    id: "x-w11",
    part: "p3",
    partLabel: "Phần 3: Khoảng tin cậy, Bootstrap & Kiểm định (Tuần 9–11)",
    shortTitle: "Tuần 11: Kiểm định 1–2 mẫu, χ² & Sai lầm I/II",
    title: "Tuần 11: Kiểm định 1 & 2 tham số, Kiểm định χ², Sai lầm Loại I/II & Lực kiểm định",
    duration: "14 phút đọc chậm",
    tags: ["Tuần 11", "Trọng tâm công thức T, Z, χ²", "Có ví dụ từng mục"],
    html: `
      <div class="lesson-section">
        <h3>1. Kiểm định 1 Trung bình (t) &amp; Kiểm định 1 Tỷ lệ (z)</h3>
        <div class="x-formula">1 Trung bình (H₀: μ = μ₀, chưa biết σ):   T = (x̄ − μ₀) / (s / √n)     ~ t_(n−1)
1 Tỷ lệ      (H₀: p = p₀, cỡ mẫu lớn):    Z = (p̂ − p₀) / √( p₀·(1 − p₀) / n )   ~ N(0, 1)</div>
        <div class="step-box">
          <strong>🔎 Ví dụ 1 — 1 Trung bình:</strong> Quảng cáo pin dùng được <strong>μ₀ = 10 giờ</strong>. Test <strong>n = 16</strong> máy ra <code class="inline-code">x̄ = 9.2 giờ, s = 1.6 giờ</code>. Kiểm định <code class="inline-code">H₀: μ = 10</code> vs <code class="inline-code">H₁: μ &lt; 10</code> (α = 0.05, cho <code class="inline-code">t*_(15, 0.05) = 1.753</code>).<br/>
          • <code class="inline-code">T = (9.2 − 10) / (1.6 / √16) = −0.8 / 0.4 = −2.0</code>.<br/>
          • Vì kiểm định đuôi trái và <code class="inline-code">T = −2.0 &lt; −1.753</code> ⇒ <strong>Bác bỏ H₀</strong> (có bằng chứng thời lượng pin ngắn hơn 10 giờ!).<br/><br/>
          <strong>🔎 Ví dụ 2 — 1 Tỷ lệ (⚠️ chú ý mẫu số dùng p₀, KHÔNG dùng p̂!):</strong> Kiểm định <code class="inline-code">H₀: p = 0.5</code> vs <code class="inline-code">H₁: p ≠ 0.5</code>. Khảo sát <code class="inline-code">n = 100</code> thấy 60 người ủng hộ (<code class="inline-code">p̂ = 0.6</code>).<br/>
          • <code class="inline-code">SE₀ = √(0.5 × 0.5 / 100) = 0.05</code> ⇒ <code class="inline-code">Z = (0.6 − 0.5) / 0.05 = 2.0</code>.<br/>
          • Vì <code class="inline-code">|Z| = 2.0 &gt; 1.96</code> (α = 0.05 hai phía) ⇒ <strong>Bác bỏ H₀</strong>! (p-value = <code class="inline-code">2·(1 − Φ(2))</code>).
        </div>
      </div>

      <div class="lesson-section">
        <h3>2. So sánh 2 mẫu: Độc lập vs Ghép cặp (Paired t-test)</h3>
        <ul>
          <li><strong>2 mẫu độc lập:</strong> Hai nhóm người hoàn toàn khác nhau (vd Lớp A vs Lớp B). Thống kê Welch: <code class="inline-code">T = (x̄₁ − x̄₂) / √(s₁²/n₁ + s₂²/n₂)</code>.</li>
          <li><strong>Dữ liệu ghép cặp (Paired):</strong> Đo 2 lần trên <strong>cùng 1 đối tượng</strong> (Trước–Sau, hoặc 2 thuật toán chạy trên <em>cùng bộ test</em>). Cách làm cực gọn: tính cột hiệu <code class="inline-code">Dᵢ = Sauᵢ − Trướcᵢ</code> rồi đưa về <strong>kiểm định t một mẫu</strong> cho <code class="inline-code">H₀: μ_D = 0</code>!</li>
        </ul>
        <div class="step-box">
          <strong>🔎 Ví dụ ghép cặp trên 4 sinh viên học thử khóa ôn cấp tốc:</strong>
          <div class="ex-row">
            <div class="ex-card">
              <div class="ex-card-title">Đưa 2 cột thành 1 cột hiệu Dᵢ</div>
              <table class="ex-tbl">
                <thead><tr><th>SV</th><th>Trước</th><th>Sau</th><th>Hiệu Dᵢ = Sau − Trước</th></tr></thead>
                <tbody>
                  <tr><td>1</td><td>5.0</td><td>7.0</td><td class="cell-hi">+2.0</td></tr>
                  <tr><td>2</td><td>6.0</td><td>7.0</td><td class="cell-hi">+1.0</td></tr>
                  <tr><td>3</td><td>4.5</td><td>7.5</td><td class="cell-hi">+3.0</td></tr>
                  <tr><td>4</td><td>7.0</td><td>9.0</td><td class="cell-hi">+2.0</td></tr>
                </tbody>
              </table>
            </div>
            <div class="ex-card ex-ok">
              <div class="ex-card-title">Tính tay T (n = 4, df = 3)</div>
              <p style="margin:0.2rem 0;font-size:0.86rem;">
                • <code class="inline-code">D̄ = (2+1+3+2)/4 = 2.0</code><br/>
                • <code class="inline-code">s_D² = (0+1+1+0)/3 = 2/3</code> ⇒ <code class="inline-code">s_D = √(2/3)</code><br/>
                • <code class="inline-code">T = (2.0 − 0) / (√(2/3) / √4) = 4 / √(2/3) = 2√6 ≈ 4.90</code>.<br/>
                👉 Ghép cặp loại bỏ được sự khác biệt năng lực sẵn có giữa các SV nên mạnh hơn nhiều so với 2 mẫu độc lập!
              </p>
            </div>
          </div>
        </div>
      </div>

      <div class="lesson-section">
        <h3>3. Kiểm định Chi-bình phương (χ²) cho Bảng liên hợp (Tính độc lập)</h3>
        <div class="x-formula">Tần số kỳ vọng dưới H₀ (độc lập):  Eᵢⱼ = (Tổng hàng i × Tổng cột j) / Tổng toàn bảng N
Thống kê kiểm định:                χ² = Σ (Oᵢⱼ − Eᵢⱼ)² / Eᵢⱼ     ~ χ² với df = (số hàng − 1)(số cột − 1)</div>
        <div class="step-box">
          <strong>🔎 Ví dụ tính tay χ² trên bảng 2×2 (N = 100, df = 1):</strong>
          <div class="ex-row">
            <div class="ex-card">
              <div class="ex-card-title">Tần số quan sát Oᵢⱼ</div>
              <table class="ex-tbl">
                <thead><tr><th>Nhóm</th><th>Mua</th><th>Không</th><th>Tổng</th></tr></thead>
                <tbody>
                  <tr><td>Banner A</td><td>30</td><td>20</td><td>50</td></tr>
                  <tr><td>Banner B</td><td>10</td><td>40</td><td>50</td></tr>
                  <tr class="row-ok"><td><strong>Tổng</strong></td><td>40</td><td>60</td><td>100</td></tr>
                </tbody>
              </table>
            </div>
            <div class="ex-arrow">⇒ Eᵢⱼ = (R·C)/N ⇒</div>
            <div class="ex-card ex-ok">
              <div class="ex-card-title">Kỳ vọng Eᵢⱼ &amp; Tính χ²</div>
              <table class="ex-tbl">
                <thead><tr><th>Nhóm</th><th>E(Mua)</th><th>E(Không)</th></tr></thead>
                <tbody>
                  <tr><td>Banner A</td><td>50×40/100 = <strong>20</strong></td><td>50×60/100 = <strong>30</strong></td></tr>
                  <tr><td>Banner B</td><td>50×40/100 = <strong>20</strong></td><td>50×60/100 = <strong>30</strong></td></tr>
                </tbody>
              </table>
              <p class="ex-note">χ² = (30−20)²/20 + (20−30)²/30 + (10−20)²/20 + (40−30)²/30 = 5 + 10/3 + 5 + 10/3 = <strong>50/3 ≈ 16.67</strong> &gt; 3.841 (df=1, α=0.05) ⇒ Bác bỏ H₀ (tỷ lệ mua phụ thuộc loại Banner)!</p>
            </div>
          </div>
        </div>
      </div>

      <div class="lesson-section">
        <h3>4. Sai lầm Loại I (α), Sai lầm Loại II (β) &amp; Lực kiểm định (Power = 1 − β)</h3>
        <div class="step-box">
          <strong>🔎 Bảng 2×2 "Phiên tòa &amp; Xét nghiệm" — nhìn 1 lần nhớ mãi:</strong>
          <div class="table-wrap">
            <table class="ex-tbl">
              <thead><tr><th>Quyết định từ mẫu \ Sự thật</th><th>H₀ ĐÚNG (Vô tội / Thuốc vô dụng)</th><th>H₀ SAI (Có tội / Thuốc thật sự hiệu quả)</th></tr></thead>
              <tbody>
                <tr><td><strong>Bác bỏ H₀</strong></td><td class="row-err"><strong>❌ Sai lầm Loại I (xác suất α)</strong><br/>Kết oan người vô tội (Dương tính giả)</td><td class="row-ok"><strong>✓ ĐÚNG — Lực kiểm định (1 − β)</strong><br/>Phát hiện ra thuốc thật sự có hiệu quả!</td></tr>
                <tr><td><strong>Không bác bỏ H₀</strong></td><td class="row-ok"><strong>✓ ĐÚNG (xác suất 1 − α)</strong></td><td class="row-warn"><strong>❌ Sai lầm Loại II (xác suất β)</strong><br/>Bỏ lọt tội phạm / Bỏ sót thuốc tốt (Âm tính giả)</td></tr>
              </tbody>
            </table>
          </div>
          <p class="ex-note">👉 <strong>3 cách tăng Lực kiểm định (1 − β):</strong> ① <strong>Tăng cỡ mẫu n</strong> (cách tốt nhất — giảm β mà không làm tăng α!), ② Hiệu ứng thật <code class="inline-code">|μ₁ − μ₀|</code> lớn hơn (dễ phát hiện hơn), ③ Tăng α (nhưng phải đánh đổi tăng nguy cơ sai lầm loại I!).</p>
        </div>
      </div>
    `,
    minichecks: [
      {
        unit: "Mục 1 · Mẫu số kiểm định 1 tỷ lệ",
        question: "Khi kiểm định H₀: p = 0.25 với mẫu n = 100 cho p̂ = 0.34, sai số chuẩn ở mẫu số của thống kê Z phải tính bằng biểu thức nào?",
        options: [
          "√(0.34 × 0.66 / 100)",
          "√(0.25 × 0.75 / 100)",
          "√(0.25 × 0.75) / 100",
          "0.34 / √100"
        ],
        answer: 1,
        explain: "Dưới giả thuyết không H₀: p = p₀ = 0.25, thống kê kiểm định Z dùng p₀ (không dùng p̂) ở mẫu số: SE₀ = √(p₀(1−p₀)/n) = √(0.25×0.75/100)!"
      },
      {
        unit: "Mục 2 · Độc lập hay Ghép cặp",
        question: "So sánh thời gian chạy của Thuật toán A và Thuật toán B trên CÙNG 30 bộ dữ liệu đầu vào khác nhau. Ta nên dùng kiểm định nào?",
        options: [
          "Kiểm định t hai mẫu độc lập",
          "Kiểm định t ghép cặp (Paired t-test) trên hiệu thời gian từng bộ test",
          "Kiểm định Chi-bình phương tính độc lập",
          "Kiểm định 1 tỷ lệ"
        ],
        answer: 1,
        explain: "Hai kết quả đo trên CÙNG 1 bộ dữ liệu test tạo thành từng cặp tự nhiên ⇒ dùng Paired t-test để khử độ khó khác nhau giữa các bộ test!"
      },
      {
        unit: "Mục 3 · Bậc tự do kiểm định χ²",
        question: "Kiểm định tính độc lập giữa 'Khoa' (4 khoa) và 'Mức độ hài lòng' (3 mức: Thấp, Trung bình, Cao) bằng bảng liên hợp 4×3. Phân phối χ² có bậc tự do df bằng:",
        options: ["12", "11", "6", "7"],
        answer: 2,
        explain: "Công thức bậc tự do bảng r×c: df = (r − 1)(c − 1) = (4 − 1)(3 − 1) = 3 × 2 = 6!"
      },
      {
        unit: "Mục 4 · Sai lầm loại I, loại II & Lực kiểm định",
        question: "Trong thử nghiệm một loại thuốc mới (H₀: thuốc không tốt hơn giả dược). Nếu thuốc THẬT SỰ hiệu quả nhưng nghiên cứu cỡ mẫu nhỏ lại kết luận 'chưa đủ bằng chứng bác bỏ H₀', nghiên cứu đã mắc lỗi gì?",
        options: [
          "Sai lầm loại I (xác suất α)",
          "Sai lầm loại II (xác suất β — bỏ sót hiệu ứng thật)",
          "Lực kiểm định (1 − β)",
          "Không mắc sai lầm nào vì p-value > α"
        ],
        answer: 1,
        explain: "H₀ thật sự SAI (thuốc có tác dụng) nhưng ta lại KHÔNG bác bỏ H₀ ⇒ đó chính là Sai lầm loại II (β)! Muốn giảm β mà không tăng α, hãy tăng cỡ mẫu n."
      }
    ]
  },

  // ==================== PHẦN 4: NHÂN QUẢ, THÍ NGHIỆM & DỰ ĐOÁN (TUẦN 12–15) ====================
  {
    id: "x-w12",
    part: "p4",
    partLabel: "Phần 4: Nhân quả, Thí nghiệm & Dự đoán (Tuần 12–15)",
    shortTitle: "Tuần 12: Nhân quả, ATE/ATT/ATC & 3 Giả định",
    title: "Tuần 12: Kết quả tiềm năng, Tác động ATE/ATT/ATC, 3 Giả định nhân quả & RCT",
    duration: "13 phút đọc chậm",
    tags: ["Tuần 12", "Suy luận nhân quả", "Có ví dụ từng mục"],
    html: `
      <div class="lesson-section">
        <h3>1. Kết quả tiềm năng Y(1), Y(0) &amp; Vấn đề cơ bản của suy luận nhân quả</h3>
        <p>Với mỗi cá thể i và can thiệp nhị phân <code class="inline-code">Z ∈ {0, 1}</code> (1 = nhận can thiệp, 0 = đối chứng), tồn tại <strong>2 kết quả tiềm năng</strong>: <code class="inline-code">Yᵢ(1)</code> (nếu được can thiệp) và <code class="inline-code">Yᵢ(0)</code> (nếu không can thiệp). Tác động nhân quả cá thể là <code class="inline-code">τᵢ = Yᵢ(1) − Yᵢ(0)</code>.</p>
        <p><strong>Vấn đề cơ bản (Fundamental Problem):</strong> Trong thực tế, tại cùng một thời điểm ta <strong>chỉ quan sát được ĐÚNG 1 trong 2 kết quả</strong> của mỗi người; kết quả còn lại bị thiếu gọi là <strong>giá trị phản thực (counterfactual)</strong>!</p>
      </div>

      <div class="lesson-section">
        <h3>2. Tính tay ATE, ATT, ATC &amp; Vạch mặt Độ chệch chọn lọc (Selection Bias)</h3>
        <div class="x-formula">ATE = E[Y(1) − Y(0)]           (Tác động trung bình trên TOÀN tổng thể)
ATT = E[Y(1) − Y(0) | Z = 1]   (Tác động trung bình trên nhóm ĐƯỢC can thiệp)
ATC = E[Y(1) − Y(0) | Z = 0]   (Tác động trung bình trên nhóm ĐỐI CHỨNG)
Liên hệ:  ATE = P(Z=1)·ATT + P(Z=0)·ATC</div>
        <div class="step-box">
          <strong>🔎 Ví dụ tính tay trên bảng 4 sinh viên (Z = 1: học phụ đạo; Z = 0: tự học):</strong>
          <div class="ex-row">
            <div class="ex-card">
              <div class="ex-card-title">Bảng kết quả tiềm năng đầy đủ ("Góc nhìn Thượng đế")</div>
              <table class="ex-tbl">
                <thead><tr><th>SV</th><th>Nhóm Z</th><th>Y(1)</th><th>Y(0)</th><th>τᵢ = Y(1)−Y(0)</th><th>Điểm quan sát Y</th></tr></thead>
                <tbody>
                  <tr class="row-ok"><td>An</td><td>1 (Phụ đạo)</td><td><strong>9</strong></td><td>8</td><td class="cell-hi">+1</td><td>9</td></tr>
                  <tr class="row-ok"><td>Bình</td><td>1 (Phụ đạo)</td><td><strong>9</strong></td><td>7</td><td class="cell-hi">+2</td><td>9</td></tr>
                  <tr><td>Chi</td><td>0 (Tự học)</td><td>7</td><td><strong>4</strong></td><td>+3</td><td>4</td></tr>
                  <tr><td>Dũng</td><td>0 (Tự học)</td><td>6</td><td><strong>4</strong></td><td>+2</td><td>4</td></tr>
                </tbody>
              </table>
            </div>
            <div class="ex-card ex-ok">
              <div class="ex-card-title">So sánh Tác động thật vs Chênh lệch quan sát!</div>
              <p style="margin:0.2rem 0;font-size:0.86rem;">
                • <strong>ATE</strong> = (1 + 2 + 3 + 2)/4 = <strong>+2.0 điểm</strong>.<br/>
                • <strong>ATT</strong> (nhóm Z=1: An, Bình) = (1 + 2)/2 = <strong>+1.5 điểm</strong>.<br/>
                • <strong>ATC</strong> (nhóm Z=0: Chi, Dũng) = (3 + 2)/2 = <strong>+2.5 điểm</strong>.<br/>
                • Kiểm tra: <code class="inline-code">0.5×1.5 + 0.5×2.5 = 2.0 = ATE</code> ✓!<br/>
                • <strong>⚠️ Chênh lệch quan sát</strong> <code class="inline-code">Ȳ₁ − Ȳ₀ = 9 − 4 = +5.0 điểm</code> (phóng đại gấp 2.5 lần ATE = 2.0!) vì An, Bình vốn đã giỏi sẵn (<code class="inline-code">Y(0) = 7.5</code> vs <code class="inline-code">4.0</code>) — đây là <strong>Độ chệch chọn lọc (+3.5)</strong>!
              </p>
            </div>
          </div>
          <p class="ex-note">👉 <strong>Bẫy diễn giải:</strong> <code class="inline-code">ATE = +2</code> là mức tăng <em>trung bình</em>, KHÔNG có nghĩa mọi sinh viên đều tăng đúng 2 điểm! Thậm chí <code class="inline-code">ATE = 0</code> vẫn có thể xảy ra nếu nửa người tăng +5 và nửa người giảm −5 (triệt tiêu nhau!).</p>
        </div>
      </div>

      <div class="lesson-section">
        <h3>3. Ba giả định bắt buộc để suy luận nhân quả</h3>
        <div class="table-wrap">
          <table class="uet-table">
            <thead><tr><th>Giả định</th><th>Ý nghĩa dễ hiểu</th><th>Ví dụ VI PHẠM thực tế</th></tr></thead>
            <tbody>
              <tr><td><strong>1. SUTVA</strong><br/>(Không giao thoa &amp; Nhất quán phiên bản)</td><td>Kết quả của tôi <em>không bị ảnh hưởng</em> bởi việc người khác có nhận can thiệp hay không; và chỉ có 1 phiên bản can thiệp rõ ràng.</td><td>Chia cùng 1 lớp học thành 2 nhóm dùng app mới/cũ, nhưng nhóm app mới <strong>cho bạn nhóm đối chứng mượn tài liệu</strong> (lan tỏa / spillover)!</td></tr>
              <tr><td><strong>2. Khả hoán (Ignorability / Unconfoundedness)</strong></td><td>Việc nhận Z độc lập với kết quả tiềm năng <code class="inline-code">(Y(1), Y(0)) ⊥ Z</code> (hoặc độc lập khi điều kiện hóa theo biến nền X) — <em>không còn biến nhiễu ẩn</em>.</td><td>Cho sinh viên <strong>tự đăng ký</strong> lớp phụ đạo → sinh viên chăm chỉ hơn tự đăng ký nhiều hơn (biến nhiễu động lực!).</td></tr>
              <tr><td><strong>3. Chồng lấn / Dương tính (Positivity / Overlap)</strong></td><td>Với mọi mức biến nền X, xác suất được vào cả 2 nhóm đều dương: <code class="inline-code">0 &lt; P(Z = 1 | X) &lt; 1</code>.</td><td>Quy định cứng "mọi SV có GPA &lt; 2.0 <strong>100% bắt buộc</strong> đi phụ đạo" → không còn ai GPA &lt; 2.0 ở nhóm đối chứng để so sánh!</td></tr>
            </tbody>
          </table>
        </div>
      </div>

      <div class="lesson-section">
        <h3>4. Thí nghiệm ngẫu nhiên có đối chứng (RCT) giải quyết bài toán thế nào?</h3>
        <div class="step-box">
          <strong>🔎 Ví dụ thiết kế RCT:</strong> Muốn đánh giá app học từ vựng mới trên 60 sinh viên: thay vì cho tự chọn, ta <strong>tung đồng xu / dùng mã ngẫu nhiên gán 30 bạn vào nhóm App mới (Z=1), 30 bạn vào nhóm Cách cũ (Z=0)</strong>.<br/>
          • Nhờ gán ngẫu nhiên, hai nhóm tự động <strong>cân bằng cả biến đo được (GPA) lẫn biến ẩn (động lực, trí nhớ)</strong> ⇒ bảo đảm <strong>Khả hoán + Dương tính</strong> (<code class="inline-code">P(Z=1)=0.5</code>)!<br/>
          • Nếu đảm bảo thêm <strong>SUTVA</strong> (không dùng chung tài khoản chéo nhóm), chênh lệch trung bình quan sát <code class="inline-code">Ȳ₁ − Ȳ₀</code> là ước lượng <strong>không chệch cho ATE</strong>!
        </div>
      </div>
    `,
    minichecks: [
      {
        unit: "Mục 1 & 2 · Tính ATE, ATT, ATC",
        question: "Một quần thể có 40% nhận can thiệp (ATT = +10) và 60% đối chứng (ATC = +5). Giá trị ATE của toàn quần thể bằng bao nhiêu?",
        options: ["+7.5", "+7.0", "+8.0", "+15.0"],
        answer: 1,
        explain: "ATE = P(Z=1)·ATT + P(Z=0)·ATC = 0.4×10 + 0.6×5 = 4 + 3 = +7.0!"
      },
      {
        unit: "Mục 2 · Diễn giải ATE = 0",
        question: "Một thí nghiệm RCT tốt cho ra ATE = 0. Kết luận nào sau đây ĐÚNG?",
        options: [
          "Can thiệp chắc chắn không có tác động lên bất kỳ cá nhân nào (τᵢ = 0 với mọi i)",
          "Tác động trung bình bằng 0, nhưng vẫn có thể người hưởng lợi dương và người chịu tác động âm triệt tiêu nhau",
          "Chắc chắn thí nghiệm đã vi phạm giả định SUTVA",
          "ATT chắc chắn lớn hơn ATC"
        ],
        answer: 1,
        explain: "ATE chỉ là trung bình cộng các hiệu ứng cá thể τᵢ — nếu nửa quần thể có τ = +4 và nửa kia τ = −4 thì ATE = 0 dù mọi cá thể đều bị tác động!"
      },
      {
        unit: "Mục 3 · Nhận diện vi phạm SUTVA",
        question: "Trong thí nghiệm tặng mã giảm giá cho 50% sinh viên trong cùng một phòng KTX, các bạn nhận mã đem đặt đơn mua hộ luôn cho các bạn nhóm đối chứng cùng phòng. Giả định nhân quả nào bị vi phạm trực tiếp?",
        options: ["Giả định SUTVA (giao thoa / spillover giữa các đơn vị)", "Giả định phân phối chuẩn của dữ liệu", "Giả định tính đối xứng của tương quan", "Giả định cỡ mẫu nhỏ"],
        answer: 0,
        explain: "Can thiệp của người này ảnh hưởng trực tiếp tới kết quả của người khác (giao thoa/lan tỏa) là vi phạm kinh điển của giả định SUTVA!"
      },
      {
        unit: "Mục 3 & 4 · Giả định Dương tính (Positivity)",
        question: "Quy chế của trường yêu cầu 100% sinh viên có điểm đầu vào dưới 5 phải tham gia lớp bổ trợ (không ngoại lệ). Khi muốn ước lượng tác động nhân quả của lớp bổ trợ trên nhóm điểm dưới 5, giả định nào bị phá vỡ?",
        options: [
          "SUTVA (nhất quán phiên bản)",
          "Positivity / Chồng lấn (vì P(Z=1 | điểm < 5) = 1, không có nhóm đối chứng)",
          "Tính độc lập của các biến cố xung khắc",
          "Định lý Giới hạn Trung tâm"
        ],
        answer: 1,
        explain: "Positivity đòi hỏi 0 < P(Z=1|X) < 1 ở mọi mức X để có đủ cả 2 nhóm so sánh; khi xác suất bằng 1 (hay 0) thì không có đối chứng để ước lượng!"
      }
    ]
  },

  {
    id: "x-w13",
    part: "p4",
    partLabel: "Phần 4: Nhân quả, Thí nghiệm & Dự đoán (Tuần 12–15)",
    shortTitle: "Tuần 13: Hiệu lực, Phân khối, A/B Test, RR & OR",
    title: "Tuần 13: Hiệu lực Nội/Ngoại, Phân khối (Blocking), A/B Testing, Thuần tập (RR) & Bệnh–Chứng (OR)",
    duration: "14 phút đọc chậm",
    tags: ["Tuần 13", "5 Dạng bài Đề cương!", "Có ví dụ từng mục"],
    html: `
      <div class="lesson-section">
        <h3>1. Hiệu lực Nội tại vs Hiệu lực Khái quát (Gán ngẫu nhiên ≠ Chọn mẫu ngẫu nhiên!)</h3>
        <div class="table-wrap">
          <table class="uet-table">
            <thead><tr><th>Cơ chế ngẫu nhiên</th><th>Tạo ra loại hiệu lực nào?</th><th>Câu hỏi nó trả lời</th><th>Ví dụ minh họa</th></tr></thead>
            <tbody>
              <tr><td><strong>Gán can thiệp ngẫu nhiên</strong> (Random Assignment)</td><td><strong>Hiệu lực nội tại</strong> (Internal Validity)</td><td>Chênh lệch trong thí nghiệm có <em>thật sự do can thiệp gây ra</em> không?</td><td>Tình nguyện viên 60 SV UET được chia ngẫu nhiên 30/30 dùng app mới/cũ → <strong>Nội tại CAO</strong>, nhưng khó suy ra toàn sinh viên cả nước (Khái quát thấp).</td></tr>
              <tr><td><strong>Chọn mẫu ngẫu nhiên</strong> (Random Sampling)</td><td><strong>Hiệu lực khái quát / bên ngoài</strong> (External Validity)</td><td>Kết quả có <em>suy rộng ra toàn tổng thể</em> ngoài nghiên cứu được không?</td><td>Chọn ngẫu nhiên 500 người dân cả nước rồi hỏi xem họ có tự tập thể dục không → <strong>Khái quát CAO</strong>, nhưng chưa gán ngẫu nhiên nên <strong>Nội tại THẤP</strong> (không suy nhân quả!).</td></tr>
            </tbody>
          </table>
        </div>
        <div class="step-box">
          <strong>🔎 Lưu ý Đơn vị thí nghiệm vs Đơn vị quan sát:</strong> Nếu gán phác đồ theo <strong>từng phòng khám</strong> (4 phòng khám) nhưng lại đếm cỡ mẫu theo <strong>400 bệnh nhân</strong> như thể độc lập nhau → sai số chuẩn SE bị <strong>nhỏ giả tạo</strong>, dẫn đến <strong>tăng tỷ lệ dương tính giả</strong>!
        </div>
      </div>

      <div class="lesson-section">
        <h3>2. Thí nghiệm Phân khối (Blocking) theo biến nền</h3>
        <p>Thay vì chia ngẫu nhiên trộn lẫn mọi trình độ (dễ rủi ro xui xẻo nhóm A dính nhiều bạn giỏi hơn), ta <strong>chia khối theo trình độ đầu vào</strong> (vd Khối Cơ bản, Khối Nâng cao) rồi <strong>gán ngẫu nhiên ngay trong từng khối</strong> → giảm biến thiên, ước lượng sắc nét hơn!</p>
        <div class="x-formula">Ước lượng ATE phân khối = Σ (n_k / N) · (Ȳ_(k,1) − Ȳ_(k,0))   (trung bình CÓ TRỌNG SỐ theo cỡ khối!)</div>
        <div class="step-box">
          <strong>🔎 Ví dụ tính tay Phân khối (dạng Mẫu 13.3):</strong> 100 SV gồm <strong>60 bạn Cơ bản</strong> (tác động trong khối <code class="inline-code">Δ₁ = 78 − 70 = +8</code>) và <strong>40 bạn Nâng cao</strong> (tác động trong khối <code class="inline-code">Δ₂ = 92 − 89 = +3</code>).<br/>
          • <strong>ATE phân khối</strong> = <code class="inline-code">(60/100)×8 + (40/100)×3 = 4.8 + 1.2 = +6.0 điểm</code>! (Chú ý: KHÔNG lấy trung bình cộng (8+3)/2 = 5.5 khi 2 khối khác cỡ nhau!).
        </div>
      </div>

      <div class="lesson-section">
        <h3>3. So sánh 2 tỷ lệ chuyển đổi — Thí nghiệm A/B Testing</h3>
        <div class="x-formula">H₀: p₁ = p₂     |     Tỷ lệ gộp dưới H₀:  p̂_pool = (x₁ + x₂) / (n₁ + n₂)
Thống kê kiểm định:  Z = (p̂₁ − p̂₂) / √[ p̂_pool·(1 − p̂_pool)·(1/n₁ + 1/n₂) ]</div>
        <div class="step-box">
          <strong>🔎 Ví dụ tính tay A/B Test (Mẫu 13.4):</strong> Nút A có <strong>30 / 100</strong> người bấm (<code class="inline-code">p̂₁ = 0.30</code>); Nút B có <strong>50 / 100</strong> người bấm (<code class="inline-code">p̂₂ = 0.50</code>).<br/>
          • <code class="inline-code">p̂_pool = (30 + 50) / 200 = 0.40</code>.<br/>
          • <code class="inline-code">SE₀ = √(0.4 × 0.6 × (1/100 + 1/100)) = √(0.0048) ≈ 0.0693</code>.<br/>
          • <code class="inline-code">Z = (0.30 − 0.50) / √0.0048 ≈ −2.89</code> ⇒ <code class="inline-code">|Z| = 2.89 &gt; 1.96</code> ⇒ Bác bỏ H₀, Nút B tốt hơn có ý nghĩa thống kê!
        </div>
      </div>

      <div class="lesson-section">
        <h3>4. Nghiên cứu Thuần tập (Cohort) vs Bệnh–Chứng (Case–Control): RD, RR &amp; OR</h3>
        <div class="x-formula">Từ bảng 2×2 (Hàng 1 Phơi nhiễm: a bệnh, b khỏe; Hàng 2 Không phơi nhiễm: c bệnh, d khỏe):
  • Nguy cơ (Risk):          p₁ = a/(a+b)   ;   p₀ = c/(c+d)
  • Hiệu nguy cơ (RD):       RD = p₁ − p₀           (chỉ dùng cho Thuần tập / RCT!)
  • Tỷ số nguy cơ (RR):      RR = p₁ / p₀           (chỉ dùng cho Thuần tập / RCT!)
  • Tỷ số chênh (OR):        OR = [a/b] / [c/d] = (a · d) / (b · c)   (dùng được cho CẢ Bệnh–Chứng!)</div>
        <div class="step-box">
          <strong>🔎 Ví dụ (dạng Mẫu 13.5 — vì sao Bệnh–Chứng CẤM tính RR?):</strong>
          <div class="ex-row">
            <div class="ex-card">
              <div class="ex-card-title">Bảng 2×2: Hút thuốc &amp; Bệnh phổi</div>
              <table class="ex-tbl">
                <thead><tr><th>Phơi nhiễm</th><th>Có bệnh (+)</th><th>Không bệnh (−)</th><th>Tổng</th></tr></thead>
                <tbody>
                  <tr><td>Có hút</td><td>a = <strong>40</strong></td><td>b = <strong>60</strong></td><td>100</td></tr>
                  <tr><td>Không hút</td><td>c = <strong>10</strong></td><td>d = <strong>90</strong></td><td>100</td></tr>
                </tbody>
              </table>
            </div>
            <div class="ex-card ex-ok">
              <div class="ex-card-title">Cách tính &amp; Chọn chỉ số đúng thiết kế</div>
              <p style="margin:0.2rem 0;font-size:0.86rem;">
                • <strong>Nếu là Nghiên cứu Thuần tập</strong> (chọn 100 người hút &amp; 100 người không hút rồi theo dõi 10 năm):<br/>
                  <code class="inline-code">p₁ = 40/100 = 0.4</code>, <code class="inline-code">p₀ = 10/100 = 0.1</code> ⇒ <code class="inline-code">RD = +0.30</code>, <strong><code class="inline-code">RR = 0.4 / 0.1 = 4.0</code></strong> (nguy cơ cao gấp 4 lần!).<br/>
                • <strong>Nếu là Nghiên cứu Bệnh–Chứng</strong> (chọn sẵn 50 ca bệnh và 150 người khỏe từ bệnh viện rồi hỏi ngược quá khứ): tỷ lệ mắc bệnh theo hàng bị bóp méo do nhà nghiên cứu tự chọn tỷ lệ ca/chứng ⇒ <strong>KHÔNG tính được RD, RR!</strong> Chỉ dùng <strong><code class="inline-code">OR = (40×90)/(60×10) = 3600/600 = 6.0</code></strong> (odds phơi nhiễm ở nhóm bệnh gấp 6 lần nhóm chứng)!
              </p>
            </div>
          </div>
        </div>
      </div>
    `,
    minichecks: [
      {
        unit: "Mục 1 · Hiệu lực nội tại vs Khái quát",
        question: "Một thí nghiệm tuyển 80 tình nguyện viên từ 1 câu lạc bộ chạy bộ rồi chia ngẫu nhiên thành 2 nhóm dùng 2 loại giày khác nhau. Thiết kế này có đặc điểm nào?",
        options: [
          "Hiệu lực nội tại CAO (nhờ gán ngẫu nhiên), hiệu lực khái quát HẠN CHẾ (chỉ từ 1 CLB tình nguyện)",
          "Hiệu lực nội tại THẤP, hiệu lực khái quát CAO ra toàn quốc",
          "Cả hiệu lực nội tại và khái quát đều tuyệt đối cao",
          "Không thể ước lượng tác động nhân quả ngay cả trong 80 người này"
        ],
        answer: 0,
        explain: "Gán ngẫu nhiên bảo vệ hiệu lực nội tại (so sánh nhân quả công bằng giữa 2 nhóm), còn mẫu tình nguyện từ 1 CLB giới hạn khả năng suy rộng ra tổng thể khác."
      },
      {
        unit: "Mục 2 · Ước lượng phân khối (Blocking)",
        question: "Thí nghiệm phân khối gồm Khối A (80 người, hiệu ứng +10) và Khối B (20 người, hiệu ứng +0). Ước lượng ATE phân khối bằng bao nhiêu?",
        options: ["+5.0", "+8.0", "+10.0", "+2.0"],
        answer: 1,
        explain: "Phải lấy trung bình CÓ TRỌNG SỐ theo cỡ khối: (80/100)×10 + (20/100)×0 = 8.0!"
      },
      {
        unit: "Mục 3 · A/B Testing",
        question: "Trong kiểm định A/B so sánh hai tỷ lệ chuyển đổi H₀: p₁ = p₂, mẫu số của thống kê Z sử dụng tỷ lệ nào?",
        options: [
          "Chỉ dùng tỷ lệ của nhóm đối chứng p̂₁",
          "Tỷ lệ gộp p̂_pool = (x₁ + x₂) / (n₁ + n₂) của cả 2 nhóm",
          "Trung bình cộng (p̂₁ + p̂₂) / 2 bất kể cỡ mẫu n₁, n₂",
          "Luôn đặt cố định p = 0.5"
        ],
        answer: 1,
        explain: "Dưới H₀: p₁ = p₂ = p chung, ta ước lượng p chung bằng tỷ lệ gộp p̂_pool = (x₁ + x₂)/(n₁ + n₂) để tính SE₀!"
      },
      {
        unit: "Mục 4 · Thuần tập vs Bệnh–Chứng (RR vs OR)",
        question: "Bác sĩ chọn sẵn 100 bệnh nhân mắc bệnh hiếm X và 100 người khỏe mạnh tại bệnh viện, rồi tra cứu lại tiền sử làm việc của họ. Chỉ số liên hệ nào HỢP LỆ cho thiết kế này?",
        options: [
          "Hiệu nguy cơ RD = p₁ − p₀",
          "Tỷ số nguy cơ RR = p₁ / p₀",
          "Tỷ số chênh OR = (a·d) / (b·c)",
          "Tỷ lệ mắc bệnh chung 100 / 200 = 50%"
        ],
        answer: 2,
        explain: "Đây là nghiên cứu Bệnh–Chứng (Case–Control): nhà nghiên cứu cố định sẵn số ca bệnh/chứng nên không tính được nguy cơ thật p₁, p₀ (cấm dùng RD, RR) — chỉ dùng Tỷ số chênh OR!"
      }
    ]
  },

  {
    id: "x-w14",
    part: "p4",
    partLabel: "Phần 4: Nhân quả, Thí nghiệm & Dự đoán (Tuần 12–15)",
    shortTitle: "Tuần 14: Đánh giá Hồi quy — Kiểm định ρ, R² & RSE",
    title: "Tuần 14: Kiểm định Tương quan ρ & Hệ số góc β₁, Hệ số xác định R² & RSE",
    duration: "11 phút đọc chậm",
    tags: ["Tuần 14", "Công thức TSS/RSS/R²/RSE", "Có ví dụ từng mục"],
    html: `
      <div class="lesson-section">
        <h3>1. Kiểm định Hệ số tương quan tổng thể (H₀: ρ = 0) &amp; Hệ số góc (H₀: β₁ = 0)</h3>
        <p>Hệ số tương quan mẫu <code class="inline-code">r = 0.5</code> có thể chỉ do ăn may khi cỡ mẫu nhỏ! Ta cần kiểm định xem trong tổng thể có thật sự tồn tại liên hệ tuyến tính (<code class="inline-code">ρ ≠ 0</code>) hay không:</p>
        <div class="x-formula">Kiểm định tương quan (H₀: ρ = 0 vs H₁: ρ ≠ 0):   T = r · √(n − 2) / √(1 − r²)   ~ t_(n−2)
Kiểm định hệ số góc (H₀: β₁ = 0 vs H₁: β₁ ≠ 0):  T = b₁ / SE(b₁)                ~ t_(n−2)
👉 Trong hồi quy tuyến tính ĐƠN: hai thống kê T trên BẰNG NHAU TUYỆT ĐỐI và cùng bậc tự do df = n − 2!</div>
        <div class="step-box">
          <strong>🔎 Ví dụ tính tay (dạng Mẫu 14.1):</strong> Đo trên <strong>n = 11</strong> quan sát thu được <code class="inline-code">r = 0.6</code>. Cho <code class="inline-code">t*_(9, 0.025) = 2.262</code>.<br/>
          • <code class="inline-code">df = n − 2 = 9</code>.<br/>
          • <code class="inline-code">T = 0.6 · √9 / √(1 − 0.36) = (0.6 × 3) / √0.64 = 1.8 / 0.8 = 2.25</code>.<br/>
          • Vì <code class="inline-code">|T| = 2.25 &lt; 2.262</code> ⇒ <strong>Chưa đủ bằng chứng bác bỏ H₀</strong> ở mức α = 0.05! (Dù r = 0.6 trông khá lớn nhưng vì n = 11 quá nhỏ nên chưa có ý nghĩa thống kê!).
        </div>
      </div>

      <div class="lesson-section">
        <h3>2. Phân rã tổng biến thiên (TSS = SSR + RSS) &amp; Hệ số xác định R²</h3>
        <div class="x-formula">TSS (SST) = Σ (yᵢ − ȳ)²      [Tổng biến thiên toàn phần của y]
SSR       = Σ (ŷᵢ − ȳ)²      [Phần biến thiên mô hình GIẢI THÍCH ĐƯỢC]
RSS (SSE) = Σ (yᵢ − ŷᵢ)²     [Tổng bình phương PHẦN DƯ — mô hình chưa giải thích được]

Đẳng thức:  TSS = SSR + RSS   ⇒   R² = SSR / TSS = 1 − (RSS / TSS)   (= r² trong hồi quy đơn!)</div>
        <div class="step-box">
          <strong>🔎 Ví dụ tính tay (dạng Mẫu 14.2):</strong> Một mô hình hồi quy đơn trên 20 quan sát có <code class="inline-code">TSS = 250</code> và <code class="inline-code">RSS = 90</code>.<br/>
          • <code class="inline-code">SSR = TSS − RSS = 250 − 90 = 160</code>.<br/>
          • <code class="inline-code">R² = 160 / 250 = 1 − 90/250 = 0.64</code> (tức <strong>64%</strong> biến thiên của y được mô hình tuyến tính theo x giải thích!).<br/>
          • Suy ra độ lớn tương quan: <code class="inline-code">|r| = √0.64 = 0.8</code> (dấu của r lấy theo dấu của hệ số góc <code class="inline-code">b₁</code>!).<br/>
          <p class="ex-note">⚠️ <strong>Giới hạn của R²:</strong> R² chỉ đo độ khớp <em>trong mẫu huấn luyện</em> — R² cao KHÔNG chứng minh quan hệ nhân quả, và thêm càng nhiều biến vào mô hình thì R² trong mẫu chỉ có tăng chứ không giảm (dễ dẫn tới quá khớp!).</p>
        </div>
      </div>

      <div class="lesson-section">
        <h3>3. Sai số chuẩn phần dư — RSE (Residual Standard Error)</h3>
        <div class="x-formula">Hồi quy tuyến tính đơn (2 tham số b₀, b₁ → chia n − 2):   RSE = √( RSS / (n − 2) )</div>
        <div class="step-box">
          <strong>🔎 Ví dụ tính tay &amp; So sánh R² vs RSE (dạng Mẫu 14.3):</strong> Dự đoán thời gian chạy (đơn vị: <strong>giây</strong>) từ <strong>n = 18</strong> quan sát có <code class="inline-code">RSS = 64 giây²</code>.<br/>
          • <code class="inline-code">RSE = √(64 / (18 − 2)) = √(64 / 16) = √4 = 2.0 giây</code>.<br/>
          • <strong>Diễn giải chuẩn:</strong> Dự đoán của đường hồi quy lệch khỏi giá trị thực tế trung bình khoảng <strong>2.0 giây</strong> (RSE <strong>có cùng đơn vị với y</strong>, khác với R² không có đơn vị!).<br/>
          • <strong>Lưu ý khi tăng n:</strong> Nếu RSS tăng gấp đôi khi n tăng gấp đôi, RSE giữ nguyên ổn định, còn RSS phụ thuộc cỡ mẫu n!
        </div>
      </div>
    `,
    minichecks: [
      {
        unit: "Mục 1 · Kiểm định tương quan ρ",
        question: "Trên mẫu n = 18 quan sát, hệ số tương quan r = 0.8. Giá trị thống kê T = r√(n−2)/√(1−r²) và bậc tự do df bằng bao nhiêu?",
        options: [
          "T = 16/3 ≈ 5.33 và df = 16",
          "T = 3.2 và df = 17",
          "T = 16/3 ≈ 5.33 và df = 17",
          "T = 0.8 và df = 16"
        ],
        answer: 0,
        explain: "df = n − 2 = 16; √(1−0.64) = 0.6 ⇒ T = 0.8 × √16 / 0.6 = 3.2 / 0.6 = 16/3 ≈ 5.33!"
      },
      {
        unit: "Mục 2 · Quan hệ R², r, TSS, RSS",
        question: "Trong hồi quy tuyến tính đơn ŷ = 50 − 2.5x có TSS = 200 và RSS = 72. Giá trị của R² và hệ số tương quan r lần lượt là:",
        options: [
          "R² = 0.64 và r = +0.8",
          "R² = 0.64 và r = −0.8",
          "R² = 0.36 và r = −0.6",
          "R² = 0.64 và r = −0.64"
        ],
        answer: 1,
        explain: "R² = 1 − 72/200 = 1 − 0.36 = 0.64 ⇒ |r| = √0.64 = 0.8. Vì hệ số góc b₁ = −2.5 < 0 nên r = −0.8!"
      },
      {
        unit: "Mục 3 · Tính & Diễn giải RSE",
        question: "Một mô hình hồi quy đơn dự đoán giá nhà (đơn vị: tỷ đồng) trên n = 27 căn nhà có RSS = 25 (tỷ²). Giá trị RSE và đơn vị của nó là:",
        options: [
          "RSE = 1 tỷ đồng",
          "RSE = 1 tỷ²",
          "RSE = 25/27 (không có đơn vị)",
          "RSE = 5 tỷ đồng"
        ],
        answer: 0,
        explain: "RSE = √(RSS / (n − 2)) = √(25 / 25) = 1, và RSE mang CÙNG ĐƠN VỊ với biến đầu ra y (tỷ đồng)!"
      },
      {
        unit: "Mục 2 · Hạn chế của R²",
        question: "Nhận định nào sau đây ĐÚNG về hệ số xác định R² trong hồi quy tuyến tính?",
        options: [
          "R² = 0.92 chứng tỏ X chắc chắn là nguyên nhân gây ra Y",
          "R² có cùng đơn vị đo với biến mục tiêu Y",
          "R² trên tập huấn luyện cao chưa đảm bảo mô hình dự đoán tốt trên dữ liệu mới ngoài mẫu",
          "Khi thêm thêm biến giải thích mới vào OLS, R² trên tập huấn luyện có thể giảm xuống"
        ],
        answer: 2,
        explain: "R² trên tập huấn luyện chỉ đo độ khớp trong mẫu (thêm biến chỉ tăng/giữ nguyên, rất dễ overfitting) — muốn đánh giá dự đoán phải đo sai số ngoài mẫu!"
      }
    ]
  },

  {
    id: "x-w15",
    part: "p4",
    partLabel: "Phần 4: Nhân quả, Thí nghiệm & Dự đoán (Tuần 12–15)",
    shortTitle: "Tuần 15: Quá khớp, Hồi quy Logistic & Phân loại",
    title: "Tuần 15: Sai số ngoài mẫu, Quá khớp (Overfitting), Hồi quy Logistic & Ma trận nhầm lẫn",
    duration: "14 phút đọc chậm",
    tags: ["Tuần 15", "Logistic & Confusion Matrix", "Có ví dụ từng mục"],
    html: `
      <div class="lesson-section">
        <h3>1. Sai số Trong mẫu vs Ngoài mẫu, Quá khớp (Overfitting) &amp; Cross-Validation</h3>
        <div class="x-formula">RMSE = √( RSS / n )    ⇒    RSS = n · (RMSE)²</div>
        <p><strong>Quá khớp (Overfitting)</strong> xảy ra khi mô hình quá phức tạp, học thuộc luôn cả <em>nhiễu ngẫu nhiên</em> của tập huấn luyện → <strong>sai số huấn luyện giảm sâu nhưng sai số ngoài mẫu (validation/test) lại TĂNG VỌT!</strong></p>
        <div class="step-box">
          <strong>🔎 Ví dụ (y hệt Mẫu 15.1 Đề cương):</strong> Đánh giá hồi quy đa thức bậc 1, 2, 4, 8, 12 trên tập kiểm tra gồm <strong>n = 100</strong> quan sát:
          <div class="table-wrap">
            <table class="ex-tbl">
              <thead><tr><th>Bậc đa thức</th><th>1</th><th>2</th><th>4</th><th>8</th><th>12</th></tr></thead>
              <tbody>
                <tr><td>RMSE huấn luyện</td><td>0.80</td><td>0.45</td><td>0.22</td><td>0.12</td><td class="cell-dup">0.03 (nhỏ nhất!)</td></tr>
                <tr><td>RMSE ngoài mẫu</td><td>0.84</td><td>0.47</td><td class="cell-hi"><strong>0.25 (Tốt nhất!)</strong></td><td class="row-err"><strong>1.90 (tăng vọt!)</strong></td><td class="row-err"><strong>9.70 (quá khớp nặng!)</strong></td></tr>
              </tbody>
            </table>
          </div>
          • <strong>Bước bắt đầu quá khớp:</strong> Chuyển từ bậc <strong>4 → 8</strong> (RMSE train giảm từ 0.22 xuống 0.12, nhưng RMSE test nhảy từ 0.25 lên 1.90!).<br/>
          • <strong>Tính RSS ngoài mẫu (n = 100):</strong> Bậc 4 có <code class="inline-code">RSS = 100 × 0.25² = 6.25</code>; Bậc 8 có <code class="inline-code">RSS = 100 × 1.90² = 361</code>.<br/>
          • <strong>Train / Validation / Test &amp; k-fold CV:</strong> Dùng <em>Train</em> để học tham số, <em>Validation</em> (hoặc <em>k-fold Cross-Validation</em>) để chọn bậc mô hình, và giữ riêng tập <em>Test</em> hoàn toàn sạch (không rò rỉ dữ liệu!) để đánh giá cuối cùng.
          <div class="x-py-box"><span class="x-py-tag">Python · Chọn bậc tốt nhất bằng argmin()</span>
bac = np.array([1, 2, 4, 8, 12])
loi = np.array([0.84, 0.47, 0.25, 1.90, 9.70])
bac[loi.argmin()]  # loi.argmin() = chỉ số 2 → bac[2] = 4 (KHÔNG phải 0.25!)</div>
        </div>
      </div>

      <div class="lesson-section">
        <h3>2. Hồi quy Logistic: Log-odds (η), Odds &amp; Hàm Sigmoid</h3>
        <p>Khi đầu ra là biến nhị phân <code class="inline-code">y ∈ {0, 1}</code>, hồi quy tuyến tính có thể dự đoán ra xác suất âm hoặc &gt; 1! <strong>Hồi quy Logistic</strong> mô hình hóa tuyến tính trên <strong>log-odds</strong> rồi nén qua hàm <strong>Sigmoid</strong> vào đúng khoảng <code class="inline-code">(0, 1)</code>:</p>
        <div class="x-formula">Log-odds:  η = ln( p / (1 − p) ) = β₀ + β₁·x
Odds:      p / (1 − p) = e^η
Xác suất:  p = 1 / (1 + e^(−η)) = e^η / (1 + e^η)    [Hàm Sigmoid!]</div>
        <div class="step-box">
          <strong>🔎 Ví dụ tính tay (y hệt Mẫu 15.2 Đề cương):</strong> Cho <code class="inline-code">η = −4 + 0.08·x</code> (cho <code class="inline-code">e⁰·⁸ ≈ 2.23, ln(3) ≈ 1.10</code>):
          <div class="table-wrap">
            <table class="ex-tbl">
              <thead><tr><th>Điểm x</th><th>Log-odds η = −4 + 0.08x</th><th>Odds = e^η</th><th>Xác suất p = 1/(1 + e^(−η))</th></tr></thead>
              <tbody>
                <tr><td>40</td><td>−0.8</td><td>e⁻⁰·⁸ ≈ 0.45</td><td>1 / (1 + e⁰·⁸) ≈ <strong>0.310</strong></td></tr>
                <tr class="row-ok"><td><strong>50</strong></td><td><strong>0</strong></td><td><strong>e⁰ = 1</strong></td><td>1 / (1 + 1) = <strong>0.500</strong></td></tr>
                <tr><td>60</td><td>+0.8</td><td>e⁰·⁸ ≈ 2.23</td><td>1 / (1 + e⁻⁰·⁸) ≈ <strong>0.690</strong></td></tr>
              </tbody>
            </table>
          </div>
          • <strong>Diễn giải hệ số <code class="inline-code">β₁ = +0.08</code> (Bẫy thi #1 Tuần 15!):</strong> Tăng x thêm 1 điểm → <strong>log-odds tăng 0.08</strong> và <strong>Odds nhân với <code class="inline-code">e⁰·⁰⁸</code></strong> (tăng 10 điểm thì Odds luôn nhân đúng <code class="inline-code">e⁰·⁸ ≈ 2.23</code> — tỷ số odds giữ nguyên qua mọi bước!). <strong>KHÔNG PHẢI</strong> "xác suất cộng thêm 8% mỗi điểm"!<br/>
          • <strong>Tìm ngưỡng đạt p ≥ 0.75:</strong> <code class="inline-code">Odds = 0.75/0.25 = 3 ⇒ η ≥ ln(3) ≈ 1.10 ⇒ −4 + 0.08x ≥ 1.10 ⇒ x ≥ 5.10/0.08 = 63.75</code> ⇒ điểm nguyên nhỏ nhất là <strong>64</strong>!
          <div class="x-py-box"><span class="x-py-tag">Python · Sigmoid (chú ý dấu TRỪ trước eta!)</span>
p = 1 / (1 + np.exp(-eta))   # ✓ Đúng! (Viết +eta sẽ đảo ngược thành 1 - p!)</div>
        </div>
      </div>

      <div class="lesson-section">
        <h3>3. Ngưỡng phân loại, Ma trận nhầm lẫn (TP, FP, TN, FN), Precision, Recall &amp; Tổn thất</h3>
        <div class="x-formula">Gán nhãn ŷ = 1 nếu p ≥ ngưỡng t (ngược lại ŷ = 0).
  • Accuracy  = (TP + TN) / N              [Dễ đánh lừa khi dữ liệu mất cân bằng lớp!]
  • Precision = TP / (TP + FP)             [Trong các ca máy báo 1, bao nhiêu % đúng thật?]
  • Recall    = TP / (TP + FN)             [Trong các ca thật là 1, máy bắt được bao nhiêu %?]
  • F1-score  = 2 · (Precision · Recall) / (Precision + Recall)</div>
        <div class="step-box">
          <strong>🔎 Ví dụ tính tay (8 giao dịch của Mẫu 15.3):</strong> Xác suất: <code class="inline-code">[0.12, 0.33, 0.45, 0.52, 0.60, 0.71, 0.28, 0.88]</code>; Nhãn thật: <code class="inline-code">[0, 0, 1, 0, 1, 1, 1, 1]</code> (có 5 ca thật lớp 1, 3 ca lớp 0; chi phí <strong>FP = 2đ, FN = 10đ</strong>):
          <div class="ex-grid-2">
            <div class="ex-card">
              <div class="ex-card-title">Ngưỡng t = 0.5 <span class="ex-meta">Tổn thất = 22đ</span></div>
              <table class="ex-tbl">
                <thead><tr><th>Thật \ Dự đoán</th><th>ŷ = 0</th><th>ŷ = 1</th></tr></thead>
                <tbody>
                  <tr><td>y = 0</td><td>TN = 2</td><td class="cell-dup">FP = 1 (#4)</td></tr>
                  <tr><td>y = 1</td><td class="row-err">FN = 2 (#3, #7)</td><td class="cell-hi">TP = 3</td></tr>
                </tbody>
              </table>
              <p class="ex-note">Precision = 3/4 = 75% · Recall = 3/5 = 60% · Tổn thất = 1×2 + 2×10 = <strong>22đ</strong>.</p>
            </div>
            <div class="ex-card ex-ok">
              <div class="ex-card-title">Hạ ngưỡng t = 0.4 <span class="ex-meta">Tổn thất = 12đ ✓</span></div>
              <table class="ex-tbl">
                <thead><tr><th>Thật \ Dự đoán</th><th>ŷ = 0</th><th>ŷ = 1</th></tr></thead>
                <tbody>
                  <tr><td>y = 0</td><td>TN = 2</td><td class="cell-dup">FP = 1 (#4)</td></tr>
                  <tr><td>y = 1</td><td class="row-err">FN = 1 (#7)</td><td class="cell-hi">TP = 4 (#3 đổi 0→1!)</td></tr>
                </tbody>
              </table>
              <p class="ex-note">Precision = 4/5 = 80% · Recall = 4/5 = 80% · Tổn thất giảm xuống còn 1×2 + 1×10 = <strong>12đ</strong>!</p>
            </div>
          </div>
          <p class="ex-note">👉 <strong>Điều LUÔN ĐÚNG khi hạ ngưỡng t:</strong> Số ca dự đoán lớp 1 (<code class="inline-code">TP + FP</code>) và <strong>Recall KHÔNG BAO GIỜ GIẢM</strong> (nhưng Precision hay Tổng tổn thất có thể tăng hoặc giảm tùy dữ liệu!). Em qua <strong>Tab 4 — Công cụ 4</strong> kéo thử thanh ngưỡng ngay nhé!</p>
          <div class="x-py-box"><span class="x-py-tag">Python · Đếm TP, FP, FN bằng mặt nạ logic</span>
nhan = (p >= 0.4)
FP = ((nhan == 1) & (y == 0)).sum()   # Dương tính giả (báo 1 nhưng thật là 0!)
FN = ((nhan == 0) & (y == 1)).sum()   # Âm tính giả (bỏ sót ca thật lớp 1!)</div>
        </div>
      </div>
    `,
    minichecks: [
      {
        unit: "Mục 1 · Nhận diện Quá khớp (Overfitting)",
        question: "Khi tăng độ phức tạp mô hình từ bậc 4 lên bậc 10, RMSE huấn luyện giảm từ 0.30 xuống 0.05 nhưng RMSE ngoài mẫu tăng từ 0.35 lên 2.40. Hiện tượng gì đang xảy ra?",
        options: [
          "Thiếu khớp (Underfitting)",
          "Quá khớp (Overfitting — học thuộc nhiễu dữ liệu huấn luyện)",
          "Độ chệch chọn mẫu bằng 0",
          "Bậc 10 là mô hình dự đoán tốt nhất cho người dùng mới"
        ],
        answer: 1,
        explain: "Sai số trong mẫu giảm mạnh nhưng sai số ngoài mẫu tăng vọt là dấu hiệu kinh điển của Quá khớp (Overfitting)!"
      },
      {
        unit: "Mục 2 · Diễn giải hệ số Hồi quy Logistic",
        question: "Trong hồi quy logistic η = −2 + 0.5x, khi x tăng thêm 1 đơn vị thì điều nào sau đây ĐÚNG?",
        options: [
          "Xác suất dự đoán p luôn tăng thêm đúng 0.5 (50 điểm phần trăm)",
          "Log-odds tăng thêm 0.5 và Odds được nhân với e⁰·⁵",
          "Odds tăng thêm đúng 0.5 đơn vị",
          "Xác suất dự đoán p được nhân với 0.5"
        ],
        answer: 1,
        explain: "Logistic tuyến tính theo log-odds: tăng x thêm 1 đơn vị làm η tăng β₁ = 0.5 và nhân Odds = e^η lên e⁰·⁵ lần!"
      },
      {
        unit: "Mục 3 · Hạ ngưỡng phân loại",
        question: "Trên cùng một tập dữ liệu, khi HẠ ngưỡng quyết định phân loại t từ 0.6 xuống 0.3, đại lượng nào sau đây CHẮC CHẮN KHÔNG GIẢM?",
        options: [
          "Precision (độ chính xác trên các dự đoán lớp 1)",
          "Tổng số trường hợp được dự đoán là lớp 1 (và Recall)",
          "Tổng chi phí tổn thất phân loại sai",
          "Số lượng Âm tính thật (TN)"
        ],
        answer: 1,
        explain: "Hạ ngưỡng giúp nhiều ca đạt điều kiện p ≥ t hơn ⇒ số dự đoán lớp 1 và TP (do đó Recall = TP/(TP+FN)) chắc chắn không bao giờ giảm!"
      },
      {
        unit: "Mục 3 · Đọc mã Python Ma trận nhầm lẫn",
        question: "Với mảng xác suất p và nhãn thật y ∈ {0, 1}, biểu thức ((p < 0.5) & (y == 1)).sum() đếm đại lượng nào?",
        options: [
          "Số Dương tính thật (TP)",
          "Số Dương tính giả (FP)",
          "Số Âm tính giả (FN — bỏ sót lớp 1)",
          "Số Âm tính thật (TN)"
        ],
        answer: 2,
        explain: "p < 0.5 nghĩa là máy dự đoán lớp 0 (Âm tính), nhưng thật sự y == 1 (Dương tính) ⇒ đây chính là số Âm tính giả (FN)!"
      }
    ]
  }
];
