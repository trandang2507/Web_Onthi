/* ============================================================================
   SỔ TAY CÔNG THỨC KHÔNG MÁY TÍNH, TỪ ĐIỂN PYTHON & 15 BẪY MAT1052
   ============================================================================ */

window.XSTK_CHEATSHEET = {
  formulas: [
    {
      tag: "Tuần 1–2 · Tóm tắt dữ liệu",
      title: "Trung bình, Phương sai mẫu s², IQR & Ngoại lai [Phải tự thuộc]",
      html: `
        <div class="x-formula">Trung bình:  x̄ = (Σ xᵢ) / n
Phương sai mẫu (chia n−1):  s² = Σ(xᵢ − x̄)² / (n − 1)   ;   SD mẫu: s = √(s²)
Khoảng tứ phân vị:          IQR = Q3 − Q1
Ngoại lai (Outlier):        x &lt; Q1 − 1.5·IQR   hoặc   x &gt; Q3 + 1.5·IQR</div>
        <p style="margin:0.35rem 0 0;font-size:0.88rem;"><strong>Ví dụ nhanh:</strong> Dãy <code class="inline-code">2, 4, 6, 8, 10</code> có <code class="inline-code">x̄ = 6, s² = 40/4 = 10, Q1 = 3, Q3 = 9, IQR = 6</code>. Đổi <code class="inline-code">10 → 100</code>: <code class="inline-code">x̄</code> nhảy lên <code class="inline-code">24</code> nhưng <code class="inline-code">Me = 6</code> và <code class="inline-code">IQR = 6</code> vẫn đứng yên!</p>
      `
    },
    {
      tag: "Tuần 4 · Tương quan & Hồi quy OLS",
      title: "Hệ số tương quan r, Đường hồi quy OLS & Biến chỉ báo [Phải tự thuộc]",
      html: `
        <div class="x-formula">r  = Σ(xᵢ − x̄)(yᵢ − ȳ) / √[ Σ(xᵢ − x̄)² · Σ(yᵢ − ȳ)² ]   (−1 ≤ r ≤ 1, không đơn vị)
b₁ = Σ(xᵢ − x̄)(yᵢ − ȳ) / Σ(xᵢ − x̄)²  =  r · (s_y / sₓ)
b₀ = ȳ − b₁·x̄     |     Phần dư: eᵢ = yᵢ − ŷᵢ  (luôn có Σ eᵢ = 0)
Biến chỉ báo D ∈ {0, 1}:  ŷ = b₀ + b₁·x + b₂·D + b₃·(x·D)</div>
        <p style="margin:0.35rem 0 0;font-size:0.88rem;"><strong>Mẹo đổi D → D' = 1 − D:</strong> Trong <code class="inline-code">a + b·x + c·D</code>, thay <code class="inline-code">D = 1 − D'</code> được <code class="inline-code">(a + c) + b·x − c·D'</code>!</p>
      `
    },
    {
      tag: "Tuần 5 · Xác suất & Bayes",
      title: "Quy tắc Cộng, Nhân, Xác suất có điều kiện, Toàn phần & Bayes [Phải tự thuộc]",
      html: `
        <div class="x-formula">P(A ∪ B) = P(A) + P(B) − P(A ∩ B)       ;   P(Aᶜ) = 1 − P(A)
Độc lập:   P(A ∩ B) = P(A)·P(B)         ;   Xung khắc: P(A ∩ B) = 0
Điều kiện: P(A | B) = P(A ∩ B) / P(B)
Toàn phần: P(A) = Σ P(Bᵢ)·P(A | Bᵢ)     ;   Bayes: P(Bₖ | A) = P(Bₖ)·P(A | Bₖ) / P(A)</div>
        <p style="margin:0.35rem 0 0;font-size:0.88rem;"><strong>Ví dụ nhanh:</strong> 20 phiếu (A: 5 phiếu lỗi 1/2; B: 9 phiếu lỗi 1/3; C: 6 phiếu lỗi 1/4) ⇒ <code class="inline-code">P(lỗi) = (5/20)(1/2) + (9/20)(1/3) + (6/20)(1/4) = (2.5 + 3 + 1.5)/20 = 7/20</code> ⇒ <code class="inline-code">P(A|lỗi) = 2.5 / 7 = 5/14</code>!</p>
      `
    },
    {
      tag: "Tuần 6 · Phân phối rời rạc",
      title: "Nhị thức, Siêu bội & Poisson [Đề cho PMF/CDF khi cần — Phải nhận diện mô hình!]",
      html: `
        <div class="x-formula">Binomial(n, p):        P(X=k) = C(n,k) pᵏ (1−p)ⁿ⁻ᵏ         | E = np        | Var = np(1−p)
Hypergeom(N, K, n):    P(X=k) = C(K,k)·C(N−K,n−k) / C(N,n) | E = n·K/N
Poisson(λ):            P(X=k) = e^(−λ) · λᵏ / k!            | E = λ         | Var = λ</div>
        <p style="margin:0.35rem 0 0;font-size:0.88rem;"><strong>Chọn nhanh:</strong> Rút <em>có hoàn lại / độc lập</em> → <strong>Nhị thức</strong> · Rút <em>không hoàn lại từ lô hữu hạn</em> → <strong>Siêu bội</strong> · Đếm <em>sự kiện theo thời gian/không gian</em> → <strong>Poisson</strong>.</p>
      `
    },
    {
      tag: "Tuần 7 · Liên tục, Chebyshev & CLT",
      title: "PDF/CDF, Đều, Chuẩn, Quy tắc Phương sai, Chebyshev & CLT [Phải tự thuộc]",
      html: `
        <div class="x-formula">Liên tục:  ∫ f(x)dx = 1  ;  P(a ≤ X ≤ b) = F(b) − F(a)  ;  P(X = c) = 0
Đều U(a,b): f(x) = 1/(b−a)  ;  E = (a+b)/2  ;  Var = (b−a)² / 12
Chuẩn N(μ,σ²): Z = (X − μ)/σ  ;  P(X ≤ x) = Φ((x − μ)/σ)  ;  Φ(−z) = 1 − Φ(z)
Độc lập:   Var(aX ± bY) = a²Var(X) + b²Var(Y)   (LUÔN DẤU CỘNG!)
Chebyshev: P(|X − μ| ≥ h) ≤ Var(X) / h²    ⇒ với Mₙ = X̄: P(|Mₙ − μ| ≥ h) ≤ σ² / (n·h²)
CLT:       X̄ ≈ N(μ, σ²/n)   ;   Sₙ ≈ N(nμ, nσ²)</div>
      `
    },
    {
      tag: "Tuần 9–11 · KTC, Bootstrap & Kiểm định",
      title: "Khoảng tin cậy (t, z), Bootstrap & Kiểm định (t, z, χ²) [Phải tự thuộc]",
      html: `
        <div class="x-formula">KTC trung bình (chưa biết σ):  x̄ ± t*_(n−1, α/2) · (s / √n)
KTC tỷ lệ (xấp xỉ chuẩn):      p̂ ± z*_(α/2) · √(p̂(1−p̂) / n)    [n ≥ z*²·p̂(1−p̂)/ME²]
Kiểm định 1 trung bình:        T = (x̄ − μ₀) / (s / √n)          ~ t_(n−1)
Kiểm định 1 tỷ lệ:             Z = (p̂ − p₀) / √(p₀(1−p₀) / n)   (DÙNG p₀ Ở MẪU SỐ!)
Kiểm định 2 tỷ lệ (A/B):       Z = (p̂₁ − p̂₂) / √[p̂_pool(1−p̂_pool)(1/n₁ + 1/n₂)]
Kiểm định χ² độc lập (r×c):    χ² = Σ(O − E)² / E   với E = (R·C)/N,  df = (r−1)(c−1)</div>
      `
    },
    {
      tag: "Tuần 12–13 · Nhân quả & Thiết kế thí nghiệm",
      title: "ATE / ATT / ATC, Phân khối, RD, RR & OR [Phải tự thuộc]",
      html: `
        <div class="x-formula">Tác động cá thể: τᵢ = Yᵢ(1) − Yᵢ(0)
ATE = E[τᵢ] = P(Z=1)·ATT + P(Z=0)·ATC
Phân khối:  ATE_block = Σ (n_k / N) · (Ȳ_(k,1) − Ȳ_(k,0))
Bảng 2×2 (Phơi nhiễm: a bệnh, b khỏe; Không phơi nhiễm: c bệnh, d khỏe):
  • p₁ = a/(a+b),  p₀ = c/(c+d)
  • RD = p₁ − p₀  và  RR = p₁ / p₀          [CHỈ dùng cho Thuần tập / RCT]
  • OR = (a/b) / (c/d) = (a·d) / (b·c)      [Dùng được cho CẢ Bệnh–Chứng!]</div>
      `
    },
    {
      tag: "Tuần 14–15 · Đánh giá Dự đoán & Hồi quy Logistic",
      title: "Kiểm định ρ, R², RSE, RMSE, Sigmoid & Precision/Recall [Phải tự thuộc]",
      html: `
        <div class="x-formula">Kiểm định ρ = 0:  T = r·√(n−2) / √(1 − r²)   ~ t_(n−2)
TSS = SSR + RSS   ⇒   R² = 1 − RSS/TSS (= r² hồi quy đơn)
RSE = √(RSS / (n − 2))   [cùng đơn vị y]   |   RMSE = √(RSS / n)   ⇒   RSS = n·RMSE²
Logistic:  η = β₀ + β₁x  ;  Odds = e^η  ;  p = 1 / (1 + e^(−η))
Phân loại: Precision = TP/(TP+FP)  ;  Recall = TP/(TP+FN)  ;  Accuracy = (TP+TN)/N</div>
      `
    }
  ],

  python: [
    {
      num: "PY 01",
      ops: "Pandas",
      keyword: "df.shape & df.dtypes & df.head()",
      template: "df.shape      # Trả về (số_hàng, số_cột)\ndf.dtypes     # Kiểu lưu trữ máy tính (int64, float64, object) — KHÔNG tự biết vai trò thống kê!\ndf.head()     # In 5 hàng đầu — KHÔNG cho biết cơ chế chọn mẫu (ngẫu nhiên hay tự nguyện)",
      trap: "Đừng nhầm df.dtypes báo int64 là biến số rời rạc — cột mã sinh viên/mã khách hàng vẫn là biến danh nghĩa!"
    },
    {
      num: "PY 02",
      ops: "Pandas",
      keyword: "groupby().mean() trên biến 0/1 & Bảng chéo crosstab",
      template: "df.groupby(['vung', 'thiet_bi'])['gian_lan'].mean()  # Tỷ lệ gian_lan==1 theo từng nhóm\npd.crosstab(df['nam_hoc'], df['phuong_phap'])         # Bảng tần số đếm 2 chiều\nt.loc['A', 'được'] / t['được'].sum()                  # Tỷ lệ thuộc A TRONG SỐ hồ sơ được",
      trap: "Nếu lọc df[df.gian_lan == 1] TRƯỚC khi groupby().mean() thì kết quả luôn ra 1.0 (mất mẫu số hợp lệ!)."
    },
    {
      num: "PY 03",
      ops: "NumPy / Pandas",
      keyword: "Phân biệt ddof=1 (Mẫu: chia n−1) vs ddof=0 (chia n)",
      template: "x.var(ddof=1)                 # Phương sai mẫu s² (chia n − 1)\nx.std(ddof=1) / np.sqrt(x.size)  # Sai số chuẩn SE = s / √n\ndf.groupby('may')['t'].var(ddof=1)  # Phương sai mẫu riêng từng máy (n=5 ⇒ mẫu số 4)",
      trap: "NumPy mặc định ddof=0 (chia n), còn Pandas mặc định ddof=1 (chia n−1)! Đi thi luôn soi kỹ tham số ddof."
    },
    {
      num: "PY 04",
      ops: "Matplotlib",
      keyword: "plt.bar(...) kèm plt.ylim(a, b) — Bẫy cắt trục tung",
      template: "plt.bar([1, 2], [98, 102])\nplt.ylim(97, 103)\n# Chiều cao nhìn thấy = (98 - 97) = 1 và (102 - 97) = 5 (phóng đại gấp 5 lần!)",
      trap: "plt.ylim không làm đổi số liệu gốc, chỉ cắt đáy trục tung khiến tỷ lệ chiều cao cột bị bóp méo mạnh."
    },
    {
      num: "PY 05",
      ops: "NumPy",
      keyword: "OLS b₁, Phần dư trực giao & np.corrcoef",
      template: "u = x - x.mean(); v = y - y.mean()\nb1 = (u * v).sum() / (u * u).sum()     # Hệ số góc OLS\nnp.corrcoef(x, x**2)[0, 1]             # Tương quan tuyến tính r (ra 0 khi x đối xứng!)\n(D * (y - y_hat)).sum()                # Tổng phần dư của riêng nhóm D == 1 (bằng 0 trong OLS!)",
      trap: "Đừng nhầm mẫu số (u*u).sum() với (v*v).sum() — hồi quy y theo x phải chia cho tổng bình phương độ lệch của x!"
    },
    {
      num: "PY 06",
      ops: "NumPy rng",
      keyword: "rng.choice — Có hoàn lại vs Không hoàn lại & axis=1",
      template: "rng.choice(hop, size=2, replace=False)         # Rút KHÔNG hoàn lại (Siêu bội / RCT)\nrng.choice(ids, size=40, replace=False)        # Gán ngẫu nhiên 40/80 người vào nhóm mới\nr = rng.choice([1,1,4], size=(500,3), replace=True) # 500 mẫu Bootstrap cỡ 3\nr.mean(axis=1)                                 # Trung bình TỪNG HÀNG ⇒ 500 trung bình bootstrap!",
      trap: "r.mean(axis=0) chỉ ra 3 số (trung bình 3 cột), còn r.mean() ra 1 số duy nhất! Mỗi hàng là 1 mẫu ⇒ bắt buộc axis=1."
    },
    {
      num: "PY 07",
      ops: "SciPy · Rời rạc",
      keyword: "pmf, cdf, sf cho binom, hypergeom, poisson",
      template: "binom.pmf(k, n, p)            # P(X = k)\nbinom.cdf(k, n, p)            # P(X <= k)\nbinom.sf(k, n, p)             # P(X > k)  ==> Muốn P(X >= 16) phải gọi sf(15)!\nhypergeom.pmf(k, M, n, N)     # M = cỡ lô, n = số lỗi trong lô, N = cỡ mẫu rút!\npoisson.pmf(2, 3) / (1 - poisson.cdf(1, 3))  # P(X = 2 | X >= 2)",
      trap: "Bẫy #1 SciPy rời rạc: sf(16) là P(X > 16) = P(X ≥ 17)! Muốn p-value của 'ít nhất 16 mặt ngửa' phải dùng sf(15)!"
    },
    {
      num: "PY 08",
      ops: "SciPy · Liên tục",
      keyword: "norm & t — tham số loc, scale và p-value 1 phía / 2 phía",
      template: "norm.cdf(11, loc=10, scale=1) - norm.cdf(9, loc=10, scale=1)  # P(9 <= X <= 11)\nt.sf(T, dfree)          # p-value 1 phía PHẢI (với T > 0, dfree = n - 1)\n2 * t.sf(abs(T), dfree) # p-value 2 phía",
      trap: "scale là độ lệch chuẩn σ (KHÔNG phải phương sai σ²!). Với kiểm định 1 phía phải không nhân 2."
    },
    {
      num: "PY 09",
      ops: "NumPy / Pandas",
      keyword: "Khôi phục dữ liệu từ bảng tần số (repeat) & Trung bình có trọng số",
      template: "x = np.repeat(w, f)                     # Bung bảng tần số thành mảng cá nhân để tính SE\nidx = df.index.repeat(df['f'])\ndf.loc[idx, ['x', 'y']].corr()          # Tính Pearson r đúng trên từng cá nhân!\nnp.average([a, b], weights=[4, 6])      # ATE phân khối theo tỷ trọng 4:6",
      trap: "Gọi thẳng df[['x','y']].corr() trên bảng tần số sẽ coi mỗi nhóm là 1 người ⇒ sai hoàn toàn!"
    },
    {
      num: "PY 10",
      ops: "NumPy · ML/Phân loại",
      keyword: "argmin(), Sigmoid, R², RSE & Mặt nạ Ma trận nhầm lẫn",
      template: "bac[loi.argmin()]                       # Chọn BẬC đa thức có RMSE ngoài mẫu nhỏ nhất\np = 1 / (1 + np.exp(-eta))              # Hàm Sigmoid (chú ý dấu TRỪ trước eta!)\n1 - ((y-pred)**2).sum()/((y-y.mean())**2).sum()  # Hệ số xác định R²\nnp.sqrt(rss / (n - 2))                  # Sai số chuẩn phần dư RSE (chia n - 2)\n((p >= 0.4) & (y == 0)).sum()           # Số Dương tính giả (FP)",
      trap: "loi.argmin() trả về CHỈ SỐ vị trí (0, 1, 2...), KHÔNG phải giá trị nhỏ nhất (loi.min())!"
    }
  ],

  traps: [
    { num: "Bẫy 01", title: "Xung khắc ≠ Độc lập", body: "Nếu P(A) > 0, P(B) > 0 và A, B xung khắc (A ∩ B = ∅) thì P(A∩B) = 0 ≠ P(A)P(B) ⇒ chúng CHẮC CHẮN phụ thuộc nhau!" },
    { num: "Bẫy 02", title: "Hệ số tương quan r = 0 ≠ Độc lập", body: "r chỉ đo liên hệ ĐƯỜNG THẲNG. Ví dụ y = x² trên {-2, −1, 0, 1, 2} cho r = 0 dù y xác định hoàn toàn theo x." },
    { num: "Bẫy 03", title: "Mean/SD nhạy ngoại lai — Median/IQR bền vững", body: "Đổi 1 giá trị lớn nhất từ 9 lên 30 làm Mean và SD tăng vọt, nhưng Median và IQR có thể giữ nguyên tuyệt đối." },
    { num: "Bẫy 04", title: "Số 0 thật ≠ Dữ liệu thiếu (NaN)", body: "SoPhien = 0 là khách chưa mở app (dữ liệu hợp lệ!). Xóa hàng có DoTre = NaN sẽ xóa luôn nhóm SoPhien = 0 và thổi phồng số phiên trung bình!" },
    { num: "Bẫy 05", title: "Cắt trục tung trên Biểu đồ cột", body: "Đặt đáy cột ở 97 cho 2 số 98 và 102 khiến cột nhìn cao 1 và 5 (tỷ lệ 5:1) dù thực tế chỉ chênh ~4%." },
    { num: "Bẫy 06", title: "Nghịch lý Simpson (Gộp chung đảo ngược kết quả tách nhóm)", body: "Tỷ lệ gộp là trung bình có trọng số. Khi cơ cấu cỡ nhóm (trọng số) lệch nhau giữa 2 phương pháp, kết quả gộp có thể đảo chiều ngược với mọi nhóm con!" },
    { num: "Bẫy 07", title: "Var(X − Y) vẫn là DẤU CỘNG khi X, Y độc lập", body: "Var(X − Y) = Var(X) + (−1)²Var(Y) = Var(X) + Var(Y). Trừ hai biến ngẫu nhiên độc lập làm tăng độ phân tán chứ không triệt tiêu!" },
    { num: "Bẫy 08", title: "Biến liên tục: f(x) có thể > 1 và P(X = c) = 0", body: "f(x) là mật độ chứ không phải xác suất! Tại 1 điểm đơn lẻ P(X = c) luôn bằng 0, xác suất là diện tích ∫f(x)dx." },
    { num: "Bẫy 09", title: "Diễn giải sai Khoảng tin cậy 95%", body: "KHÔNG nói 'xác suất μ nằm trong [a, b] là 95%' hay '95% cá thể nằm trong [a, b]'. ĐÚNG: 'Qua nhiều lần lấy mẫu lặp lại, khoảng 95% số khoảng tạo theo quy trình sẽ phủ đúng tham số tổng thể μ'." },
    { num: "Bẫy 10", title: "Bootstrap KHÔNG sửa được độ chệch chọn mẫu (Bias)", body: "Tăng số lần lặp B từ 1.000 lên 1.000.000 chỉ giảm nhiễu mô phỏng; tâm phân phối bootstrap vẫn xoay quanh mẫu gốc bị lệch!" },
    { num: "Bẫy 11", title: "p-value ≠ Xác suất H₀ đúng & Không bác bỏ ≠ H₀ đúng", body: "p-value = P(dữ liệu cực đoan ít nhất như mẫu | H₀ đúng). Khi p > α, chỉ nói 'chưa đủ bằng chứng bác bỏ H₀', cấm kết luận 'H₀ đúng'!" },
    { num: "Bẫy 12", title: "Kiểm định 1 tỷ lệ dùng p₀ ở mẫu số (KTC mới dùng p̂)", body: "Trong kiểm định Z cho H₀: p = p₀, sai số chuẩn dưới H₀ là √(p₀(1−p₀)/n) — đừng thay nhầm bằng p̂!" },
    { num: "Bẫy 13", title: "ATE dương (hoặc ATE = 0) ≠ Mọi cá thể chịu tác động giống nhau", body: "ATE chỉ là trung bình của τᵢ = Yᵢ(1) − Yᵢ(0). ATE > 0 vẫn có thể có cá thể bị tác động âm; ATE = 0 vẫn có thể do hiệu ứng trái dấu triệt tiêu." },
    { num: "Bẫy 14", title: "Gán ngẫu nhiên (Nội tại) ≠ Chọn mẫu ngẫu nhiên (Khái quát)", body: "Gán ngẫu nhiên tạo hiệu lực nội tại (suy nhân quả trong nghiên cứu). Chọn mẫu ngẫu nhiên tạo hiệu lực khái quát (suy rộng ra tổng thể). Bệnh–Chứng cấm tính RR/RD — chỉ dùng OR!" },
    { num: "Bẫy 15", title: "Hệ số Logistic β₁ tác động lên Log-odds & Odds, KHÔNG cộng thẳng vào xác suất", body: "Tăng x thêm 1 đơn vị làm log-odds tăng β₁ và nhân Odds với e^(β₁). Khi hạ ngưỡng phân loại t: số ca dự đoán 1 & Recall không giảm, nhưng Precision và Tổng tổn thất không đảm bảo tốt hơn!" }
  ]
};
