/* ============================================================================
   BỘ GIẢI CHI TIẾT 15 ĐỀ MẪU TIÊU BIỂU MAT1052 (TUẦN 1 → TUẦN 15 · KHÔNG MÁY TÍNH)
   Bám sát cấu trúc 5 ý a–e từ Giới hạn ôn thi cuối kỳ MAT1052 UET.
   ============================================================================ */

window.XSTK_SAMPLES = [
  {
    id: "xs-w1", week: 1, part: "p1", tag: "Tuần 1 · Mẫu 1.1",
    title: "Mẫu 1.1 — Tổ chức khung dữ liệu, Đơn vị quan sát & Trung bình có trọng số",
    prompt: "Đo thời gian phản xạ của 40 người ở 3 mức nhiệt độ 20, 24, 28 °C. Thực tế ở 20 và 24 °C mỗi người có 5 lượt đo; ở 28 °C mỗi người chỉ có 4 lượt đo.",
    solutionHtml: `
      <p><strong>a) Cấu trúc khung dữ liệu (1 hàng = 1 lượt đo thực có):</strong></p>
      <ul>
        <li>Các cột cần thiết: <code>ma_nguoi</code> (ID người 1..40), <code>nhiet_do</code> (20/24/28 °C), <code>luot</code> (1..5 hoặc 1..4), <code>phan_xa_ms</code> (thời gian đo).</li>
        <li>Tổ hợp nhận diện duy nhất 1 lượt đo: <code>(ma_nguoi, nhiet_do, luot)</code>. Một <em>lượt đo</em> là 1 lần bấm thử, còn một <em>người tham gia</em> có tới 14 lượt đo khác nhau.</li>
      </ul>
      <p><strong>b) Đếm số hàng:</strong></p>
      <ul>
        <li>Khung dữ liệu gốc (mỗi hàng 1 lượt đo): <code>40 × (5 + 5 + 4) = 40 × 14 = <strong>560 hàng</strong></code>.</li>
        <li>Bảng tóm tắt mỗi cặp (người, mức nhiệt độ): <code>40 × 3 = <strong>120 hàng</strong></code>.</li>
      </ul>
      <p><strong>c) So sánh 2 cách tính trung bình cho mỗi người:</strong> Tính trung bình riêng ở từng mức (m₂₀, m₂₄, m₂₈) rồi lấy <code>(m₂₀ + m₂₄ + m₂₈) / 3</code> (trọng số 1/3 mỗi mức). Trong khi đó trung bình gộp 14 lượt thực tế gán trọng số <code>5/14</code> cho 20°C, <code>5/14</code> cho 24°C nhưng chỉ <code>4/14</code> cho 28°C → nhẹ hơn ở mức nóng nhất!</p>
      <p><strong>d) Đáp án C:</strong> Số lượt ở ba mức khác nhau (5, 5 và 4).</p>
      <p><strong>e) Đáp án B:</strong> <code>df.shape</code> trả về <code>(560, 5)</code>.</p>
    `
  },
  {
    id: "xs-w2", week: 2, part: "p1", tag: "Tuần 2 · Mẫu 2.3",
    title: "Mẫu 2.3 — Đặc trưng Trung tâm, Phân tán & Tác động Ngoại lai",
    prompt: "Thời gian xử lý (giây) đã sắp xếp của 10 lượt: 4, 5, 5, 6, 6, 7, 7, 8, 8, 9. Sau kiểm tra, giá trị cuối cùng 9 được sửa thành 30.",
    solutionHtml: `
      <p><strong>a) Mẫu ban đầu (n = 10):</strong></p>
      <ul>
        <li>Tổng = 65 ⇒ <strong>Trung bình x̄</strong> = <code>65 / 10 = 6.5</code> giây.</li>
        <li><strong>Trung vị Me</strong> = trung bình vị trí thứ 5 và 6 = <code>(6 + 7) / 2 = 6.5</code> giây.</li>
        <li>Nửa dưới <code>{4,5,5,6,6}</code> → <strong>Q1 = 5</strong>; nửa trên <code>{7,7,8,8,9}</code> → <strong>Q3 = 8</strong> ⇒ <strong>IQR = 8 − 5 = 3</strong>; Khoảng biến thiên = <code>9 − 4 = 5</code>.</li>
      </ul>
      <p><strong>b) Sau khi sửa 9 → 30:</strong></p>
      <ul>
        <li>Tổng tăng thêm <code>30 − 9 = 21</code> ⇒ <strong>x̄ mới</strong> = <code>6.5 + 21/10 = <strong>8.6 giây</strong></code> (+2.1s).</li>
        <li><strong>Me mới = 6.5</strong> (KHÔNG ĐỔI!), <strong>Q1 = 5, Q3 = 8 ⇒ IQR = 3</strong> (KHÔNG ĐỔI!), Khoảng biến thiên = <code>30 − 4 = 26</code> (tăng 21s!).</li>
        <li>Kiểm tra ngoại lai: <code>Q3 + 1.5·IQR = 8 + 4.5 = 12.5</code>. Vì <code>30 &gt; 12.5</code> ⇒ 30 là <strong>ngoại lai mạnh</strong>!</li>
      </ul>
      <p><strong>d) Đáp án A:</strong> Trung vị và IQR cùng giữ nguyên dù trung bình tăng mạnh.</p>
      <p><strong>e) Đáp án A:</strong> Hiệu trung vị = <code>0</code> và hiệu trung bình = <code>2.1</code> giây.</p>
    `
  },
  {
    id: "xs-w3", week: 3, part: "p1", tag: "Tuần 3 · Mẫu 3.1 & 3.3",
    title: "Mẫu 3.1 & 3.3 — Bẫy cắt trục biểu đồ & So sánh tỷ lệ có điều kiện",
    prompt: "(1) Doanh thu hai năm 98 và 102 tỷ vẽ cột đặt đáy ở 97 tỷ. (2) Gian lận giao dịch — Toàn bộ: Điện thoại 24/800, Máy tính 4/400; Miền Bắc: Điện thoại 2/200, Máy tính 2/100.",
    solutionHtml: `
      <p><strong>1) Bẫy cắt trục (Mẫu 3.1):</strong></p>
      <ul>
        <li>Mức tăng thực tế: <code>(102 − 98) / 98 = 4/98 ≈ 4.08%</code>.</li>
        <li>Nhưng khi cắt đáy ở 97 (<code>plt.ylim(97, 103)</code>): chiều cao cột nhìn thấy là <code>98 − 97 = 1</code> và <code>102 − 97 = 5</code> ⇒ tạo ảo giác cột năm sau cao <strong>gấp 5 lần</strong> năm trước!</li>
      </ul>
      <p><strong>2) Điều kiện hóa theo vùng (Mẫu 3.3):</strong></p>
      <ul>
        <li><strong>Toàn bộ:</strong> Điện thoại = <code>24/800 = 3%</code>; Máy tính = <code>4/400 = 1%</code> (Điện thoại cao gấp 3 lần Máy tính).</li>
        <li><strong>Miền Bắc:</strong> Điện thoại = <code>2/200 = 1%</code>; Máy tính = <code>2/100 = 2%</code> (Đảo chiều — Máy tính cao gấp 2 lần Điện thoại!).</li>
        <li><strong>Ngoài Miền Bắc:</strong> Điện thoại = <code>22/600 = 11/300 ≈ 3.67%</code>; Máy tính = <code>2/300 ≈ 0.67%</code>.</li>
      </ul>
      <p><strong>e) Python:</strong> Tính tỷ lệ gian lận theo vùng &amp; thiết bị: <code>df.groupby(["vung", "thiet_bi"])["gian_lan"].mean()</code> (Cấm lọc <code>gian_lan == 1</code> trước vì mất mẫu số!).</p>
    `
  },
  {
    id: "xs-w4", week: 4, part: "p1", tag: "Tuần 4 · Mẫu 4.1",
    title: "Mẫu 4.1 — Tính tay Đường hồi quy OLS & Phần dư trên 5 điểm",
    prompt: "Cho 5 cặp số liệu: x = (1, 2, 3, 4, 5), y = (2, 3, 5, 4, 6). Xây dựng đường hồi quy OLS ŷ = b₀ + b₁x, tính phần dư và RSS.",
    solutionHtml: `
      <p><strong>a) Tính tâm &amp; hệ số OLS:</strong></p>
      <ul>
        <li><code>x̄ = 15/5 = 3</code>, <code>ȳ = 20/5 = 4</code>.</li>
        <li><code>x − x̄ = (−2, −1, 0, +1, +2)</code> ⇒ <code>Σ(x−x̄)² = 4+1+0+1+4 = <strong>10</strong></code>.</li>
        <li><code>y − ȳ = (−2, −1, +1, 0, +2)</code> ⇒ <code>Σ(x−x̄)(y−ȳ) = 4+1+0+0+4 = <strong>9</strong></code>.</li>
        <li><strong>b₁</strong> = <code>9 / 10 = <strong>0.9</strong></code> · <strong>b₀</strong> = <code>4 − 0.9×3 = <strong>1.3</strong></code> ⇒ Phương trình: <strong><code>ŷ = 1.3 + 0.9x</code></strong>.</li>
      </ul>
      <p><strong>b) Giá trị khớp ŷ và phần dư e = y − ŷ:</strong></p>
      <ul>
        <li><code>ŷ = (2.2, 3.1, 4.0, 4.9, 5.8)</code> ⇒ <code>e = (−0.2, −0.1, +1.0, −0.9, +0.2)</code> (kiểm tra <code>Σe = 0</code> ✓).</li>
        <li><code>RSS = 0.04 + 0.01 + 1.00 + 0.81 + 0.04 = <strong>1.90</strong></code>. (Còn <code>TSS = 4+1+1+0+4 = 10</code> ⇒ <code>R² = 1 − 1.9/10 = 0.81</code> ⇒ <code>r = +0.9</code>!).</li>
      </ul>
      <p><strong>d) Đáp án C:</strong> Nhân y với 10 giữ nguyên <code>r</code>. <strong>e) Đáp án A:</strong> <code>(u*v).sum()/(u*u).sum()</code>.</p>
    `
  },
  {
    id: "xs-w5", week: 5, part: "p2", tag: "Tuần 5 · Mẫu 5.3",
    title: "Mẫu 5.3 — Xác suất Toàn phần & Công thức Bayes (có tham số d)",
    prompt: "Kho có 20 phiếu: Nguồn A có (d+1) phiếu (tỷ lệ lỗi 1/2), Nguồn B có 9 phiếu (lỗi 1/3), Nguồn C có (10−d) phiếu (lỗi 1/4). Chọn ngẫu nhiên 1 phiếu rồi kiểm tra 1 linh kiện.",
    solutionHtml: `
      <p><strong>a) Lập biểu thức Xác suất toàn phần P(Lỗi) theo d (tổng số phiếu = (d+1) + 9 + (10−d) = 20):</strong></p>
      <div class="x-formula">P(Lỗi) = [(d+1)/20]·(1/2) + (9/20)·(1/3) + [(10−d)/20]·(1/4)
       = [2(d+1) + 12 + (10−d)] / 80 = (d + 24) / 80</div>
      <p><strong>b) Công thức Bayes — Biết linh kiện lỗi, xác suất thuộc Nguồn A:</strong></p>
      <div class="x-formula">P(A | Lỗi) = [ (d+1)/40 ] / [ (d+24)/80 ] = 2(d + 1) / (d + 24)</div>
      <p><em>Thử thay ví dụ d = 4 (ngày sinh 24):</em> <code>P(Lỗi) = 28/80 = 7/20 = 0.35</code>; <code>P(A | Lỗi) = 10/28 = 5/14</code>!</p>
      <p><strong>d) Đáp án C:</strong> Xác suất hậu nghiệm tỷ lệ với tích tỷ trọng nguồn và xác suất lỗi tại nguồn đó.</p>
      <p><strong>e) Đáp án C:</strong> <code>w = p*q; w[0]/w.sum()</code> tính đúng <code>P(A | lỗi)</code>.</p>
    `
  },
  {
    id: "xs-w6", week: 6, part: "p2", tag: "Tuần 6 · Mẫu 6.3",
    title: "Mẫu 6.3 — Phân phối Poisson(3) kết hợp Xác suất có điều kiện",
    prompt: "Số cuộc gọi trong 1 giờ X ~ Poisson(3). Tính xác suất có đúng 2 cuộc gọi trong 3 tình huống: (1) vô điều kiện, (2) biết có ít nhất 1 cuộc gọi, (3) biết có ít nhất 2 cuộc gọi.",
    solutionHtml: `
      <p><strong>a) Các xác suất cơ bản từ PMF Poisson(3) (giữ nguyên e⁻³!):</strong></p>
      <ul>
        <li><code>P(X = 0) = e⁻³ · 3⁰ / 0! = e⁻³</code></li>
        <li><code>P(X = 1) = e⁻³ · 3¹ / 1! = 3e⁻³</code></li>
        <li><code>P(X = 2) = e⁻³ · 3² / 2! = (9/2)e⁻³</code></li>
      </ul>
      <p><strong>b) So sánh 2 xác suất có điều kiện:</strong></p>
      <ul>
        <li>Biết <strong>ít nhất 1 cuộc gọi (X ≥ 1)</strong>: <code>P(X ≥ 1) = 1 − e⁻³</code> ⇒ <code>P(X = 2 | X ≥ 1) = (9/2)e⁻³ / (1 − e⁻³)</code>.</li>
        <li>Biết <strong>ít nhất 2 cuộc gọi (X ≥ 2)</strong>: <code>P(X ≥ 2) = 1 − e⁻³ − 3e⁻³ = 1 − 4e⁻³</code> ⇒ <code>P(X = 2 | X ≥ 2) = (9/2)e⁻³ / (1 − 4e⁻³)</code> (lớn hơn vì mẫu số thu hẹp lại!).</li>
      </ul>
      <p><strong>d) Đáp án B:</strong> Phải chuẩn hóa lại trên các giá trị còn có thể xảy ra.</p>
      <p><strong>e) Đáp án B:</strong> <code>poisson.pmf(2, 3) / (1 - poisson.cdf(1, 3))</code> chính là <code>P(X = 2 | X ≥ 2)</code>.</p>
    `
  },
  {
    id: "xs-w7", week: 7, part: "p2", tag: "Tuần 7 · Mẫu 7.3",
    title: "Mẫu 7.3 — Kỳ vọng/Phương sai, Bất đẳng thức Chebyshev & CLT",
    prompt: "Thời gian xử lý X nhận giá trị (d+1) hoặc (d+3) ms với xác suất 1/2 mỗi giá trị. Mₙ là trung bình của n phép đo độc lập cùng phân phối.",
    solutionHtml: `
      <p><strong>a) Kỳ vọng &amp; Phương sai của 1 phép đo X (không phụ thuộc d ở Phương sai!):</strong></p>
      <ul>
        <li><code>E[X] = (d+1 + d+3) / 2 = <strong>d + 2</strong></code>.</li>
        <li>Độ lệch so với kỳ vọng luôn là <code>±1</code> ⇒ <code>Var(X) = 1²·(1/2) + (−1)²·(1/2) = <strong>1</strong></code> ⇒ <code>SD(X) = 1</code>.</li>
        <li>Với trung bình Mₙ: <code>E[Mₙ] = d + 2</code> và <code>Var(Mₙ) = 1 / n</code>, <code>SD(Mₙ) = 1 / √n</code>.</li>
      </ul>
      <p><strong>b) Cận trên Chebyshev cho P(|Mₙ − (d+2)| ≥ h):</strong></p>
      <div class="x-formula">P(|Mₙ − E[Mₙ]| ≥ h) ≤ Var(Mₙ) / h² = 1 / (n · h²)    (ví dụ n = 16, h = 0.5 ⇒ ≤ 1/(16×0.25) = 1/4 = 0.25)</div>
      <p><strong>c) Xấp xỉ CLT (khi n đủ lớn, vd n = 100, h = 0.2):</strong> <code>SD(M₁₀₀) = 1/10 = 0.1</code> ⇒ <code>Z = 0.2 / 0.1 = 2</code> ⇒ <code>P(|M₁₀₀ − μ| ≥ 0.2) ≈ 2·(1 − Φ(2))</code> (sắc hơn nhiều so với cận Chebyshev <code>1/(100×0.04) = 0.25</code>!).</p>
      <p><strong>d) Đáp án B</strong> · <strong>e) Đáp án B:</strong> <code>min(1, v/(n*h**2))</code>.</p>
    `
  },
  {
    id: "xs-w8", week: 8, part: "p2", tag: "Tuần 8 · Mẫu 8.3",
    title: "Mẫu 8.3 — Phân phối lợi nhuận & Xấp xỉ CLT cho lô 100 sản phẩm",
    prompt: "Mỗi điện thoại tốt lãi +1 triệu, máy lỗi lỗ −2 triệu. Xác suất lỗi p = 0.1, các máy độc lập. Xét 1 lô gồm n = 100 máy.",
    solutionHtml: `
      <p><strong>a) Lợi nhuận 1 máy (Y):</strong> <code>P(Y = +1) = 0.9</code>, <code>P(Y = −2) = 0.1</code>.</p>
      <ul>
        <li><code>E[Y] = 1×0.9 + (−2)×0.1 = <strong>0.7 triệu</strong></code>.</li>
        <li><code>E[Y²] = 1×0.9 + 4×0.1 = 1.3</code> ⇒ <code>Var(Y) = 1.3 − 0.7² = 1.3 − 0.49 = <strong>0.81</strong></code> ⇒ <code>SD(Y) = <strong>0.9 triệu</strong></code>!</li>
      </ul>
      <p><strong>b) Tổng lợi nhuận cả lô 100 máy (S = 100 − 3K với K ~ Bin(100, 0.1)):</strong></p>
      <ul>
        <li><code>E[S] = 100 × 0.7 = <strong>70 triệu</strong></code>; <code>Var(S) = 100 × 0.81 = <strong>81</strong></code> ⇒ <code>SD(S) = <strong>9 triệu</strong></code>.</li>
        <li>Theo CLT, xác suất lợi nhuận lô dưới 61 triệu: <code>Z = (61 − 70) / 9 = −1</code> ⇒ <code>P(S &lt; 61) ≈ Φ(−1) = 1 − Φ(1) ≈ 15.87%</code>!</li>
      </ul>
      <p><strong>d) Đáp án A:</strong> Nếu máy lỗi theo lô (không độc lập), bước cộng phương sai <code>Var(S) = 100·Var(Y)</code> bị phá vỡ đầu tiên (còn <code>E[S] = 70</code> vẫn giữ nguyên!). <strong>e) Đáp án B.</strong></p>
    `
  },
  {
    id: "xs-w9", week: 9, part: "p3", tag: "Tuần 9 · Mẫu 9.1",
    title: "Mẫu 9.1 — Khôi phục mẫu từ bảng tần số & Lập KTC trung bình (phân phối t)",
    prompt: "Khối lượng chuột (g): 20 (1 con), 22 (2 con), 24 (4 con), 26 (2 con), 28 (1 con). Giả sử mẫu ngẫu nhiên độc lập từ tổng thể chuẩn. Lập KTC 95% cho trung bình μ (cho t*_(9, 0.025) = 2.262).",
    solutionHtml: `
      <p><strong>a) Tính x̄ và s² từ bảng tần số (n = 1+2+4+2+1 = 10):</strong></p>
      <ul>
        <li>Phân phối đối xứng quanh 24 ⇒ <strong><code>x̄ = 24 g</code></strong>!</li>
        <li>Tổng bình phương độ lệch: <code>1·(−4)² + 2·(−2)² + 4·0² + 2·2² + 1·4² = 16 + 8 + 0 + 8 + 16 = <strong>48</strong></code>.</li>
        <li>Phương sai mẫu (chia n−1 = 9): <code>s² = 48 / 9 = 16/3</code> ⇒ <code>s = 4/√3</code>.</li>
        <li>Sai số chuẩn: <code>SE = s / √10 = 4 / √30 ≈ 0.730 g</code>.</li>
      </ul>
      <p><strong>b) Khoảng tin cậy 95% (df = 10 − 1 = 9):</strong></p>
      <div class="x-formula">KTC 95%:  24 ± 2.262 · (4 / √30)  ≈  24 ± 1.652  =  [22.35 ; 25.65] (g)</div>
      <p><strong>d) Đáp án B:</strong> Khoảng mô tả trung bình khối lượng tổng thể μ. <strong>e) Đáp án B:</strong> <code>x.std(ddof=1)/np.sqrt(x.size)</code>.</p>
    `
  },
  {
    id: "xs-w10", week: 10, part: "p3", tag: "Tuần 10 · Mẫu 10.1 & 10.3",
    title: "Mẫu 10.1 & 10.3 — Bootstrap bằng tay (1, 1, 4) & Kiểm định đồng xu p-value",
    prompt: "(1) Mẫu gốc (1, 1, 4), lập phân phối bootstrap chính xác của trung bình mẫu. (2) Tung xu 20 lần ra 16 mặt ngửa, kiểm định H₀: p = 0.5 vs H₁: p > 0.5.",
    solutionHtml: `
      <p><strong>1) Bootstrap chính xác cho mẫu (1, 1, 4) (Mẫu 10.1):</strong></p>
      <ul>
        <li>Có <code>3³ = 27</code> mẫu bootstrap có thứ tự đồng khả năng. Gọi <code>K ~ Bin(3, 1/3)</code> là số lần xuất hiện số 4 ⇒ <code>X̄* = 1 + K</code>.</li>
        <li>Bảng phân phối chính xác: <code>P(X̄*=1)=8/27</code>, <code>P(X̄*=2)=12/27</code>, <code>P(X̄*=3)=6/27</code>, <code>P(X̄*=4)=1/27</code>.</li>
        <li>Kỳ vọng bootstrap <code>E[X̄*] = 1 + 3(1/3) = <strong>2</strong></code> (bằng đúng x̄ gốc); Phương sai bootstrap <code>Var(X̄*) = Var(K) = 3(1/3)(2/3) = <strong>2/3</strong></code> ⇒ <code>SE_boot = √(2/3)</code>!</li>
      </ul>
      <p><strong>2) Kiểm định đồng xu 20 lượt ra 16 ngửa (Mẫu 10.3):</strong></p>
      <ul>
        <li>Dưới <code>H₀: p = 0.5</code>, số mặt ngửa <code>X ~ Bin(20, 0.5)</code>.</li>
        <li><strong>p-value (1 phía phải):</strong> <code>P(X ≥ 16) = [C(20,16) + C(20,17) + C(20,18) + C(20,19) + C(20,20)] / 2²⁰ = (4845 + 1140 + 190 + 20 + 1) / 1048576 = 6196 / 2²⁰ ≈ 0.0059</code> &lt; 0.05 ⇒ Bác bỏ H₀!</li>
        <li><strong>Python (ý e — C):</strong> <code>X.sf(15)</code> vì <code>sf(15) = P(X &gt; 15) = P(X ≥ 16)</code>!</li>
      </ul>
    `
  },
  {
    id: "xs-w11", week: 11, part: "p3", tag: "Tuần 11 · Mẫu 11.1 & 11.2",
    title: "Mẫu 11.1 & 11.2 — Kiểm định 1 Trung bình (t) & 1 Tỷ lệ (z)",
    prompt: "(1) Mục tiêu ≤ 50s; mẫu n = 25 có x̄ = 52s, s = 5s (kiểm định μ > 50). (2) Kiểm định tỷ lệ hoàn tất p > 0.60 với mẫu n = 200 có 130 người hoàn tất.",
    solutionHtml: `
      <p><strong>1) Kiểm định 1 Trung bình (Mẫu 11.1):</strong></p>
      <ul>
        <li><code>H₀: μ = 50</code> vs <code>H₁: μ &gt; 50</code> (1 phía phải).</li>
        <li><code>SE = s / √n = 5 / √25 = 1</code> ⇒ <code><strong>T = (52 − 50) / 1 = 2.0</strong></code> với <code>df = 25 − 1 = 24</code>.</li>
        <li>Với <code>α = 0.05</code> (1 phía), <code>t*_(24, 0.05) ≈ 1.711</code>. Vì <code>T = 2.0 &gt; 1.711</code> ⇒ <strong>Bác bỏ H₀</strong> (thời gian trung bình vượt 50s)!</li>
        <li><strong>Python:</strong> <code>t.sf(T, dfree)</code> (đuôi phải 1 phía).</li>
      </ul>
      <p><strong>2) Kiểm định 1 Tỷ lệ (Mẫu 11.2):</strong></p>
      <ul>
        <li><code>H₀: p = 0.60</code> vs <code>H₁: p &gt; 0.60</code>; tỷ lệ mẫu <code>p̂ = 130/200 = 0.65</code>.</li>
        <li><strong>Nhớ dùng p₀ = 0.60 ở mẫu số:</strong> <code>SE₀ = √(0.60 × 0.40 / 200) = √(0.0012) = √3 / 50 ≈ 0.03464</code>.</li>
        <li><code>Z = (0.65 − 0.60) / (√3 / 50) = 2.5 / √3 ≈ <strong>1.443</strong></code> &lt; 1.645 (α = 0.05 một phía) ⇒ <strong>Chưa đủ bằng chứng bác bỏ H₀</strong>!</li>
      </ul>
    `
  },
  {
    id: "xs-w12", week: 12, part: "p4", tag: "Tuần 12 · Mẫu 12.1",
    title: "Mẫu 12.1 — Tính ATE, ATT, ATC & Chênh lệch quan sát trên bảng 5 sinh viên",
    prompt: "5 SV với (Y(1), Y(0), Z): A(80,70,1), B(76,72,0), C(68,70,1), D(84,76,0), E(78,72,1). Tính τᵢ, ATE, ATT, ATC và chênh lệch quan sát.",
    solutionHtml: `
      <p><strong>a) Tác động cá thể τᵢ = Y(1) − Y(0):</strong></p>
      <ul>
        <li>A (Z=1): <code>80−70 = +10</code> · B (Z=0): <code>76−72 = +4</code> · C (Z=1): <code>68−70 = <strong>−2</strong></code> · D (Z=0): <code>84−76 = +8</code> · E (Z=1): <code>78−72 = +6</code>.</li>
      </ul>
      <p><strong>b) ATE, ATT, ATC &amp; kiểm tra đẳng thức trọng số:</strong></p>
      <ul>
        <li><strong>ATE</strong> = <code>(10 + 4 − 2 + 8 + 6) / 5 = 26 / 5 = <strong>+5.2</strong></code>.</li>
        <li><strong>ATT</strong> (nhóm Z=1: A, C, E) = <code>(10 − 2 + 6) / 3 = 14 / 3 ≈ <strong>+4.67</strong></code>.</li>
        <li><strong>ATC</strong> (nhóm Z=0: B, D) = <code>(4 + 8) / 2 = <strong>+6.0</strong></code>.</li>
        <li>Kiểm tra: <code>(3/5)(14/3) + (2/5)(6) = 14/5 + 12/5 = 26/5 = ATE</code> ✓!</li>
      </ul>
      <p><strong>c) Chênh lệch quan sát:</strong> <code>Ȳ₁ = (80+68+78)/3 = 226/3 ≈ 75.33</code>; <code>Ȳ₀ = (72+76)/2 = 74.0</code> ⇒ <code>Ȳ₁ − Ȳ₀ = <strong>+1.33</strong></code> (lệch xa ATE = +5.2 do độ chệch chọn lọc nhóm đối chứng vốn giỏi hơn: B, D có Y(0) cao hơn!). <strong>d) C</strong> (SV C vẫn bị tác động âm −2 dù ATE &gt; 0). <strong>e) B</strong> (ATT).</p>
    `
  },
  {
    id: "xs-w13", week: 13, part: "p4", tag: "Tuần 13 · Mẫu 13.4 & 13.5",
    title: "Mẫu 13.4 & 13.5 — Kiểm định A/B Testing & Tính OR trong Nghiên cứu Bệnh–Chứng",
    prompt: "(1) A/B test: Giao diện A 90/1200 hoàn tất, Giao diện B 126/1200 hoàn tất. (2) Bệnh–chứng: Ca bệnh có 24 phơi nhiễm & 16 không; Chứng có 24 phơi nhiễm & 56 không.",
    solutionHtml: `
      <p><strong>1) Thí nghiệm A/B (Mẫu 13.4):</strong></p>
      <ul>
        <li><code>p̂_A = 90/1200 = 0.075 (7.5%)</code> · <code>p̂_B = 126/1200 = 0.105 (10.5%)</code> ⇒ Chênh lệch B − A = <strong>+3 điểm phần trăm</strong> (mức tăng tương đối = <code>3/7.5 = +40%</code>!).</li>
        <li>Tỷ lệ gộp dưới H₀: <code>p̂_pool = (90+126) / 2400 = 216/2400 = <strong>0.09</strong></code>.</li>
        <li><code>SE₀ = √(0.09 × 0.91 × 2/1200) = √(0.0001365) ≈ 0.01168</code> ⇒ <code>Z = 0.03 / 0.01168 ≈ <strong>2.57</strong> &gt; 1.96</code> ⇒ Bác bỏ H₀ (B tốt hơn có ý nghĩa thống kê!).</li>
      </ul>
      <p><strong>2) Nghiên cứu Bệnh–Chứng (Mẫu 13.5):</strong></p>
      <ul>
        <li>Không được tính RR/RD vì nhà nghiên cứu tự chọn sẵn 40 ca bệnh &amp; 80 ca chứng!</li>
        <li><strong>Tỷ số chênh OR:</strong> <code>Odds(bệnh) = 24/16 = 1.5</code>; <code>Odds(chứng) = 24/56 = 3/7</code> ⇒ <code><strong>OR = (24 × 56) / (16 × 24) = 56 / 16 = 3.5</strong></code>!</li>
        <li><strong>Python:</strong> <code>(case[0]*ctrl[1]) / (case[1]*ctrl[0])</code> = 3.5.</li>
      </ul>
    `
  },
  {
    id: "xs-w14", week: 14, part: "p4", tag: "Tuần 14 · Mẫu 14.2 & 14.3",
    title: "Mẫu 14.2 & 14.3 — Tính tay R² từ dự đoán & So sánh hai mô hình qua RSE",
    prompt: "(1) Thật y = (3,5,4,6,7); Mô hình A = (2.6, 5.4, 4.3, 5.5, 7.2); Mô hình B = (4, 5, 5, 5, 6). (2) Mẫu A: n=32, RSS=120, TSS=600; Mẫu B: n=12, RSS=90, TSS=450.",
    solutionHtml: `
      <p><strong>1) So sánh R² trên cùng 5 quan sát (Mẫu 14.2):</strong></p>
      <ul>
        <li><code>ȳ = 25/5 = 5</code> ⇒ <code>TSS = (−2)² + 0² + (−1)² + 1² + 2² = <strong>10</strong></code>.</li>
        <li><strong>Mô hình A:</strong> phần dư <code>(0.4, −0.4, −0.3, 0.5, −0.2)</code> ⇒ <code>RSS_A = 0.16+0.16+0.09+0.25+0.04 = <strong>0.70</strong></code> ⇒ <code><strong>R²_A = 1 − 0.7/10 = 0.93</strong></code>.</li>
        <li><strong>Mô hình B:</strong> phần dư <code>(−1, 0, −1, 1, 1)</code> ⇒ <code>RSS_B = 4</code> ⇒ <code><strong>R²_B = 1 − 4/10 = 0.60</strong></code> ⇒ Mô hình A khớp tốt hơn nhiều!</li>
      </ul>
      <p><strong>2) Cùng R² nhưng khác hẳn RSE (Mẫu 14.3):</strong></p>
      <ul>
        <li>Cả hai đều có <code>R² = 1 − 120/600 = 1 − 90/450 = <strong>0.80</strong></code> (80%).</li>
        <li>Nhưng <code>RSE_A = √(120 / (32−2)) = √(120/30) = √4 = <strong>2.0 giây</strong></code>, trong khi <code>RSE_B = √(90 / (12−2)) = √(90/10) = √9 = <strong>3.0 giây</strong></code>!</li>
        <li>⇒ Cùng R² KHÔNG đảm bảo cùng RSE! <strong>Python:</strong> <code>np.sqrt(rss / nu)</code> với <code>nu = n - 2</code>.</li>
      </ul>
    `
  },
  {
    id: "xs-w15", week: 15, part: "p4", tag: "Tuần 15 · Mẫu 15.1, 15.2 & 15.3",
    title: "Mẫu 15.1–15.3 — Quá khớp, Logistic (η = −4 + 0.08x) & Tối ưu Ngưỡng tổn thất",
    prompt: "(1) Logistic η = −4 + 0.08x (cho e⁰·⁸ ≈ 2.23, ln(3) ≈ 1.10). (2) 8 giao dịch với p = [0.12, 0.33, 0.45, 0.52, 0.60, 0.71, 0.28, 0.88], y = [0, 0, 1, 0, 1, 1, 1, 1]; FP tốn 2đ, FN tốn 10đ.",
    solutionHtml: `
      <p><strong>1) Hồi quy Logistic (Mẫu 15.2):</strong></p>
      <ul>
        <li><code>x = 40 ⇒ η = −0.8 ⇒ Odds = e⁻⁰·⁸ ≈ 0.45 ⇒ p = 1/(1+e⁰·⁸) ≈ 0.31</code>.</li>
        <li><code>x = 50 ⇒ η = 0 ⇒ Odds = 1 ⇒ p = 0.50</code>.</li>
        <li><code>x = 60 ⇒ η = +0.8 ⇒ Odds = e⁰·⁸ ≈ 2.23 ⇒ p ≈ 0.69</code>.</li>
        <li>Mỗi lần tăng +10 điểm: <strong>Tỷ số Odds luôn cố định bằng e⁰·⁸ ≈ 2.23</strong>, còn hiệu xác suất thay đổi (0.19 rồi nhỏ dần do đường cong Sigmoid bão hòa!).</li>
        <li>Ngưỡng <code>p ≥ 0.75 ⇔ Odds ≥ 3 ⇔ −4 + 0.08x ≥ ln(3) ≈ 1.10 ⇔ x ≥ 63.75 ⇒ x_min = <strong>64</strong></code>.</li>
      </ul>
      <p><strong>2) Tối ưu tổn thất qua 3 ngưỡng t = 0.5, 0.4, 0.3 (Mẫu 15.3):</strong></p>
      <ul>
        <li><strong>t = 0.5:</strong> FP = 1 (#4), FN = 2 (#3, #7), TP = 3 ⇒ Tổn thất = <code>1×2 + 2×10 = <strong>22đ</strong></code>.</li>
        <li><strong>t = 0.4:</strong> #3 (p=0.45, y=1) chuyển sang 1 ⇒ FP = 1, FN = 1 (#7), TP = 4 ⇒ Tổn thất = <code>1×2 + 1×10 = <strong>12đ (Thấp nhất!)</strong></code>.</li>
        <li><strong>t = 0.3:</strong> #2 (p=0.33, y=0) bị báo nhầm 1 ⇒ FP = 2 (#2, #4), FN = 1 (#7) ⇒ Tổn thất = <code>2×2 + 1×10 = <strong>14đ</strong></code>.</li>
        <li>⇒ Chọn <strong>ngưỡng t = 0.4</strong> vì tổng tổn thất nhỏ nhất (12đ)!</li>
      </ul>
    `
  }
];
