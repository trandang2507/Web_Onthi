/* ============================================================================
   SỔ TAY QUÉT SẠCH LÝ THUYẾT TRẮC NGHIỆM & MẸO GIẢI TỰ LUẬN ĐSQH + SQL
   Đối soát 100% không bỏ sót slide quan trọng từ:
   - Chương 3.1 (55 trang) · Chương 3.2 (99 trang)
   - Thực hành 1 (34 trang) · Thực hành 2 (58 trang) · Thực hành 3 (34 trang) · Thực hành 4 (25 trang)
   - Chương 4 (88 trang)
   ============================================================================ */

window.CHEATSHEET_DATA = {
  theorySections: [
    {
      id: "th-c31",
      tag: "Chương 3.1 · Mô hình quan hệ & ER/EER",
      title: "1. Khái niệm hình thức, Ràng buộc & Chuyển đổi ER/EER (Slide 1–54)",
      html: `
        <div class="table-wrap">
          <table class="uet-table">
            <thead>
              <tr><th style="width:26%;">Mục lý thuyết</th><th>Nội dung chuẩn cần nhớ để làm Trắc nghiệm</th><th style="width:24%;">Bẫy hay ra thi</th></tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>Nền tảng &amp; Biểu diễn</strong><br/><small>(Slide 2, 16)</small></td>
                <td>Mô hình quan hệ xây trên <strong>lý thuyết tập hợp</strong> (set theory). Là cơ sở của Oracle, DB2, SQL Server, MySQL... Biểu diễn cả <strong>sự kiện về thực thể</strong> lẫn <strong>sự kiện về liên kết</strong> dưới dạng các quan hệ (bảng 2 chiều).</td>
                <td>Hay nhầm với mô hình phân cấp/mạng hoặc tưởng chỉ biểu diễn thực thể.</td>
              </tr>
              <tr>
                <td><strong>Ký hiệu &amp; Tích Đề-các</strong><br/><small>(Slide 6, 12–13, 17)</small></td>
                <td>
                  • Lược đồ cấp (bậc) n: <code class="inline-code">R(A<sub>1</sub>, ..., A<sub>n</sub>)</code> hoặc <code class="inline-code">R(Ω, F)</code> (<strong>Ω</strong>: tập thuộc tính; <strong>F</strong>: tập ràng buộc).<br/>
                  • Trạng thái (thể hiện) <code class="inline-code">r(R)</code> là <strong>tập con</strong> của tích Đề-các <code class="inline-code">D<sub>1</sub> × D<sub>2</sub> × ... × D<sub>n</sub></code> với <code class="inline-code">D<sub>i</sub> = Dom(A<sub>i</sub>)</code>.<br/>
                  • Giá trị tại cột A của bộ t ký hiệu: <code class="inline-code">t.A</code> hoặc <code class="inline-code">t[A]</code>.<br/>
                  • Tập cột (cấu trúc) là <strong>cố định</strong>; tập dòng (bộ) <strong>thay đổi theo thời gian</strong>.
                </td>
                <td>Nếu <code class="inline-code">|D<sub>1</sub>|=3, |D<sub>2</sub>|=2</code> thì <code class="inline-code">|D<sub>1</sub>×D<sub>2</sub>|=6</code>, số bộ tối đa của r là 6 (có thể từ 0 đến 6).</td>
              </tr>
              <tr>
                <td><strong>Miền giá trị &amp; Kiểu</strong><br/><small>(Slide 8, 19–20)</small></td>
                <td>Chỉ chấp nhận <strong>kiểu dữ liệu cơ sở/nguyên tố</strong> (string, integer...) hoặc <code class="inline-code">NULL</code>. Các kiểu phức tạp <strong>set (tập hợp), list (danh sách), array (mảng) KHÔNG được chấp nhận</strong>.</td>
                <td>Thứ tự <strong>dòng</strong> không quan trọng; thứ tự <strong>giá trị trong 1 dòng</strong> LÀ quan trọng; không có 2 dòng trùng nhau.</td>
              </tr>
              <tr>
                <td><strong>Ràng buộc &amp; Khóa</strong><br/><small>(Slide 21–24)</small></td>
                <td>
                  • Mô tả khi <strong>định nghĩa lược đồ</strong>; kiểm tra khi <strong>quan hệ có thay đổi</strong>.<br/>
                  • 4 loại: (a) <strong>Miền</strong> (<code class="inline-code">t[A] ∈ Dom(A)</code>), (b) <strong>Khóa / Ràng buộc duy nhất</strong>, (c) <strong>Toàn vẹn thực thể</strong> (PK ≠ NULL), (d) <strong>Toàn vẹn tham chiếu</strong> (FK).<br/>
                  • <strong>Siêu khóa SK:</strong> <code class="inline-code">∀ t<sub>1</sub> ≠ t<sub>2</sub> ∈ r(R): t<sub>1</sub>[SK] ≠ t<sub>2</sub>[SK]</code>.<br/>
                  • <strong>Khóa K:</strong> <code class="inline-code">K ⊆ R, K ≠ ∅</code>, là siêu khóa và <code class="inline-code">∀ K' ⊂ K (K' ≠ K)</code>, K' không là siêu khóa (siêu khóa tối thiểu).<br/>
                  • Nhiều khóa → <strong>khóa dự tuyển</strong>; chọn 1 cái (ưu tiên <strong>ít thuộc tính nhất</strong>) làm <strong>khóa chính (PK)</strong>.
                </td>
                <td>Khóa là đặc trưng của <strong>lược đồ</strong> (dựa trên ý nghĩa), <strong>KHÔNG</strong> phụ thuộc vào thể hiện dữ liệu hiện tại!</td>
              </tr>
              <tr>
                <td><strong>Khóa ngoại (FK)</strong><br/><small>(Slide 25–28)</small></td>
                <td>
                  • R1 tham chiếu R2: R1 là <strong>quan hệ tham chiếu</strong> (con), R2 là <strong>quan hệ bị tham chiếu</strong> (cha). <strong>Bộ được tham chiếu phải tồn tại trước</strong>.<br/>
                  • ĐK 1: FK và PK của R2 phải <strong>cùng miền giá trị</strong> (không bắt buộc cùng tên!).<br/>
                  • ĐK 2: <code class="inline-code">t<sub>1</sub>[FK] = t<sub>2</sub>[PK]</code> hoặc <code class="inline-code">t<sub>1</sub>[FK] = ∅ (NULL)</code>.<br/>
                  • 1 cột có thể vừa là PK vừa là FK; FK có thể tự tham chiếu cùng bảng (<code class="inline-code">MA_NQL → MANV</code>); nhiều FK có thể trỏ tới cùng 1 PK; 2 bảng có thể tham chiếu chéo nhau (<code class="inline-code">NHANVIEN ↔ PHONGBAN</code>).
                </td>
                <td>Hỏi Đúng/Sai: <em>"FK bắt buộc phải cùng tên với PK mà nó tham chiếu"</em> → <strong>SAI</strong>! (Chỉ cần cùng miền giá trị).</td>
              </tr>
              <tr>
                <td><strong>Chuyển ER → QH</strong><br/><small>(Slide 30–38)</small></td>
                <td>
                  • Thực thể mạnh → 1 quan hệ (tách thuộc tính phức hợp thành nhiều cột đơn; chưa lấy đa trị).<br/>
                  • Thực thể yếu → 1 quan hệ; PK = (PK thực thể xác định + khóa cục bộ).<br/>
                  • <strong>1:1</strong> → đặt FK + thuộc tính liên kết ở 1 bên (ưu tiên bên tham gia toàn bộ <code class="inline-code">(1,1)</code>), <strong>HOẶC trộn 2 bảng khi CẢ HAI đều tham gia toàn bộ</strong>.<br/>
                  • <strong>1:N</strong> → đặt PK phía 1 + thuộc tính liên kết sang phía N.<br/>
                  • <strong>N:M</strong> → 1 quan hệ mới với 2 FK (gộp thành PK) + thuộc tính liên kết.<br/>
                  • <strong>Đa trị</strong> → 1 quan hệ mới (FK + thuộc tính đa trị, cả 2 làm PK).<br/>
                  • <strong>Đa ngôi (n &gt; 2)</strong> → 1 quan hệ mới với n FK + thuộc tính liên kết.
                </td>
                <td>Trong Ví dụ 1 (Slide 41–42), liên kết <code class="inline-code">KHOITHI (3,3)—(1,N) MONTHI</code> là N:M nên sinh bảng <code class="inline-code">MONTHI_KHOITHI(MaKhoi, MaMon)</code> (cột <code class="inline-code">Khoi</code> thêm vào <code class="inline-code">MONTHI</code> ở slide 41 là bị thừa, đừng chép theo!).</td>
              </tr>
              <tr>
                <td><strong>Chuyển EER → QH</strong><br/><small>(Slide 44–54)</small></td>
                <td>
                  • <strong>8A (Cha + các con):</strong> Dùng được cho <strong>MỌI</strong> ràng buộc (Total/Partial, Disjoint/Overlap). PK cha vừa là PK vừa là FK trong bảng con.<br/>
                  • <strong>8B (Chỉ các con):</strong> <strong>CHỈ dùng khi Total</strong> (tốt nhất Total+Disjoint). Nếu Partial → mất bộ riêng của cha; nếu Overlap → lặp dữ liệu cha.<br/>
                  • <strong>8C (1 bảng + 1 cột phân loại):</strong> <strong>CHỈ dùng khi Disjoint</strong> (nếu Partial thì cột <code class="inline-code">Loai</code> nhận NULL). Sinh nhiều NULL.<br/>
                  • <strong>8D (1 bảng + nhiều cột boolean):</strong> Dùng cho <strong>Overlapping</strong> (cả Total và Partial; nếu Partial mọi cờ = false). Sinh nhiều NULL.<br/>
                  • <strong>Kiểu Union (chữ U / category):</strong> Tập con của hợp nhiều lớp cha có PK khác nhau → tạo bảng Union kèm <strong>khóa thay thế (surrogate key)</strong> làm PK, rồi bỏ khóa thay thế đó vào từng bảng cha làm FK. Nếu các cha <strong>dùng chung 1 khóa</strong> thì lấy luôn, không cần khóa thay thế!<br/>
                  • <strong>Lớp con chung (Shared subclass, Slide 52):</strong> Ví dụ <code class="inline-code">KY_SU_BAN_HANG</code> kế thừa từ cả <code class="inline-code">NV_BAN_HANG</code> và <code class="inline-code">KY_SU</code> (kế thừa cùng 1 khóa gốc <code class="inline-code">Ma_NV</code>).
                </td>
                <td>Slide 49 ghi lưu ý: <em>"8A và 8B cần phép nối để lấy dữ liệu đầy đủ"</em> (cụ thể 8A cần JOIN cha-con, 8B cần UNION các con); 8C và 8D sinh nhiều NULL khi lớp con có nhiều thuộc tính riêng.</td>
              </tr>
            </tbody>
          </table>
        </div>
      `
    },
    {
      id: "th-c32",
      tag: "Chương 3.2 · Cập nhật & Đại số quan hệ",
      title: "2. Thao tác cập nhật, Tính chất đại số & Công thức số bộ/bậc (Slide 1–97)",
      html: `
        <h4 style="color:var(--uet-navy);margin:0.25rem 0 0.5rem;">A. Ma trận vi phạm ràng buộc của 3 thao tác cập nhật (Slide 7–14)</h4>
        <div class="table-wrap">
          <table class="uet-table">
            <thead>
              <tr><th>Thao tác</th><th>Ràng buộc CÓ THỂ vi phạm</th><th>Cách xử lý mặc định / tùy chọn</th></tr>
            </thead>
            <tbody>
              <tr>
                <td><code class="inline-code">INSERT(R; t)</code></td>
                <td>Miền · Khóa (trùng PK) · Toàn vẹn thực thể (PK = NULL) · Tham chiếu (FK không có ở cha)</td>
                <td><strong>Loại bỏ (từ chối)</strong> thao tác chèn.</td>
              </tr>
              <tr>
                <td><code class="inline-code">DELETE(R; f)</code></td>
                <td><strong>CHỈ vi phạm Toàn vẹn tham chiếu</strong> (khi xóa bộ đang bị bảng con trỏ tới).</td>
                <td>1) <strong>Loại bỏ</strong> phép xóa (RESTRICT)<br/>2) <strong>Xóa lan truyền</strong> (CASCADE)<br/>3) Đặt FK bảng con thành <strong>NULL</strong> (SET NULL — không dùng được nếu FK nằm trong PK!).</td>
              </tr>
              <tr>
                <td><code class="inline-code">MODIFY(R; f; &lt;a=v&gt;)</code></td>
                <td>
                  • Sửa cột thường → chỉ <strong>Miền</strong>.<br/>
                  • Sửa <strong>PK</strong> (= <code class="inline-code">{xóa, chèn}</code>) → <strong>Miền, Khóa, Thực thể, Tham chiếu</strong>.<br/>
                  • Sửa <strong>FK</strong> → <strong>Miền, Tham chiếu</strong> (và Khóa/Thực thể nếu FK nằm trong PK).
                </td>
                <td>Loại bỏ hoặc áp dụng <code class="inline-code">ON UPDATE CASCADE / SET NULL</code>.</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h4 style="color:var(--uet-navy);margin:1rem 0 0.5rem;">B. Tính chất đại số &amp; Bảng Số bộ (Min–Max) / Bậc kết quả (Slide 19–96)</h4>
        <div class="table-wrap">
          <table class="uet-table">
            <thead>
              <tr><th>Phép toán</th><th>Điều kiện &amp; Bậc kết quả</th><th>Số bộ (dòng) kết quả</th><th>Giao hoán? Kết hợp?</th></tr>
            </thead>
            <tbody>
              <tr>
                <td>Hợp <code class="inline-code">R ∪ S</code></td>
                <td>Khả hợp (cùng bậc n, cùng miền từng cột). Bậc = <strong>n</strong>. Tên cột lấy theo <strong>R</strong>.</td>
                <td><code class="inline-code">max(|R|, |S|)</code> → <code class="inline-code">|R| + |S|</code> (bỏ trùng)</td>
                <td>Giao hoán: <strong>CÓ</strong> · Kết hợp: <strong>CÓ</strong></td>
              </tr>
              <tr>
                <td>Giao <code class="inline-code">R ∩ S</code></td>
                <td>Khả hợp. Bậc = <strong>n</strong>.</td>
                <td><code class="inline-code">0</code> → <code class="inline-code">min(|R|, |S|)</code></td>
                <td>Giao hoán: <strong>CÓ</strong> · Kết hợp: <strong>CÓ</strong></td>
              </tr>
              <tr>
                <td>Trừ <code class="inline-code">R − S</code></td>
                <td>Khả hợp. Bậc = <strong>n</strong>.</td>
                <td><code class="inline-code">max(0, |R| − |S|)</code> → <code class="inline-code">|R|</code></td>
                <td>Giao hoán: <strong>KHÔNG</strong> · Kết hợp: <strong>KHÔNG</strong></td>
              </tr>
              <tr>
                <td>Chọn <code class="inline-code">σ<sub>P</sub>(R)</code></td>
                <td>Bậc = <strong>deg(R)</strong> (giữ nguyên cột). Toán tử: <code class="inline-code">&lt;,&gt;,≤,≥,≠,=</code> và <code class="inline-code">∧,∨,¬</code>.</td>
                <td><code class="inline-code">0</code> → <code class="inline-code">|R|</code></td>
                <td><code class="inline-code">σ<sub>p1</sub>(σ<sub>p2</sub>(R)) = σ<sub>p2</sub>(σ<sub>p1</sub>(R)) = σ<sub>p1∧p2</sub>(R)</code></td>
              </tr>
              <tr>
                <td>Chiếu <code class="inline-code">π<sub>X</sub>(R)</code></td>
                <td><code class="inline-code">X ⊆ Attr(R)</code>. Bậc = <strong>|X|</strong>.</td>
                <td><code class="inline-code">1</code> → <code class="inline-code">|R|</code> (nếu R≠∅; nếu X chứa khóa thì <strong>đúng bằng |R|</strong>)</td>
                <td><strong>KHÔNG giao hoán!</strong> <code class="inline-code">π<sub>X</sub>(π<sub>Y</sub>(R)) = π<sub>X</sub>(R)</code> khi <code class="inline-code">X ⊆ Y</code>.</td>
              </tr>
              <tr>
                <td>Đổi tên <code class="inline-code">ρ</code></td>
                <td>3 dạng: <code class="inline-code">ρ<sub>S</sub>(R)</code> (đổi tên bảng), <code class="inline-code">ρ<sub>(X,C,D)</sub>(R)</code> (đổi tên cột), <code class="inline-code">ρ<sub>S(X,C,D)</sub>(R)</code> (đổi cả hai).</td>
                <td>Đúng bằng <code class="inline-code">|R|</code></td>
                <td>—</td>
              </tr>
              <tr>
                <td>Tích <code class="inline-code">R × S</code></td>
                <td>Bậc = <strong>deg(R) + deg(S)</strong>. Cột trùng tên ghi <code class="inline-code">R.B, S.B</code> để tránh nhập nhằng.</td>
                <td>Đúng bằng <code class="inline-code">|R| × |S|</code></td>
                <td>Giao hoán &amp; kết hợp (về tập bộ)</td>
              </tr>
              <tr>
                <td>Theta / Equi-join <code class="inline-code">R ⋈<sub>f</sub> S</code></td>
                <td>Bậc = <strong>deg(R) + deg(S)</strong> (giữ CẢ 2 cột nối!).</td>
                <td><code class="inline-code">0</code> → <code class="inline-code">|R| × |S|</code> (bỏ qua dòng nối NULL!)</td>
                <td>Tương đương <code class="inline-code">σ<sub>f</sub>(R × S)</code>. Nếu nối <code class="inline-code">R.FK = S.PK</code> (NOT NULL) → số bộ = <strong>|R|</strong>.</td>
              </tr>
              <tr>
                <td>Natural join <code class="inline-code">R * S</code></td>
                <td>Bậc = <strong>deg(R) + deg(S) − |Attr(R) ∩ Attr(S)|</strong> (bỏ 1 cột trùng).</td>
                <td><code class="inline-code">0</code> → <code class="inline-code">|R| × |S|</code>. Nếu <strong>không có cột chung</strong> thì <code class="inline-code">R * S = R × S</code>!</td>
                <td>Giao hoán &amp; kết hợp</td>
              </tr>
              <tr>
                <td>Chia <code class="inline-code">R(Z) ÷ S(X)</code></td>
                <td><code class="inline-code">X ⊆ Z</code>, kết quả <code class="inline-code">T(Y)</code> với <code class="inline-code">Y = Z − X</code>. Bậc = <strong>|Z| − |X|</strong>.</td>
                <td><code class="inline-code">0</code> → <code class="inline-code">|π<sub>Y</sub>(R)|</code></td>
                <td><strong>KHÔNG giao hoán!</strong></td>
              </tr>
              <tr>
                <td>Nối ngoài <code class="inline-code">⟕, ⟖, ⟗</code></td>
                <td><code class="inline-code">R ⟕ S</code>: giữ hết R (bên phải điền NULL nếu không khớp).</td>
                <td><code class="inline-code">|R ⟕ S| ≥ |R|</code>; <code class="inline-code">|R ⟖ S| ≥ |S|</code>; <code class="inline-code">|R ⟗ S| ≥ max(|R|, |S|)</code></td>
                <td><code class="inline-code">R ⟕ S ≠ S ⟕ R</code>, nhưng <code class="inline-code">R ⟕ S = S ⟖ R</code>!</td>
              </tr>
            </tbody>
          </table>
        </div>
        <div class="callout callout-trap" style="margin:0.5rem 0 0;">
          <div class="callout-title">⚠️ 3 công thức biến đổi hay bẫy Trắc nghiệm</div>
          <ul style="margin:0.2rem 0 0;padding-left:1.2rem;">
            <li><strong>Tập đầy đủ:</strong> <code class="inline-code">{σ, π, ×, −, ∪}</code>.</li>
            <li><strong>Khai triển Giao (Slide 68):</strong> <code class="inline-code">R ∩ S = R ∪ S − ((R − S) ∪ (S − R))</code> (cũng bằng <code class="inline-code">R − (R − S)</code>).</li>
            <li><strong>Bẫy đảo Chọn và Chiếu:</strong> <code class="inline-code">π<sub>A</sub>(σ<sub>B=2</sub>(R)) ≠ σ<sub>B=2</sub>(π<sub>A</sub>(R))</code> vì vế phải đã cắt mất cột B! Chỉ được đảo khi mọi cột trong điều kiện chọn đều nằm trong danh sách chiếu.</li>
          </ul>
        </div>
      `
    },
    {
      id: "th-sql",
      tag: "Thực hành 1–4 · MySQL 8",
      title: "3. Cấu trúc MySQL, Kiểu dữ liệu, DDL/DML, Hàm & 4 Mã lỗi (TH1–TH4)",
      html: `
        <h4 style="color:var(--uet-navy);margin:0.25rem 0 0.5rem;">A. Kiểu dữ liệu &amp; Cấu hình MySQL (Thực hành 1, Slide 3–17)</h4>
        <ul>
          <li><strong>File cấu hình:</strong> <code class="inline-code">my.ini</code> (Windows), <code class="inline-code">my.cnf</code> (Linux/Unix/Mac). Tùy chọn: <code class="inline-code">port</code>, <code class="inline-code">basedir</code> (thư mục cài), <code class="inline-code">datadir</code> (thư mục dữ liệu).</li>
          <li><strong>Tham số kết nối CLI:</strong> <code class="inline-code">-u</code> (user), <code class="inline-code">-p</code> (<strong>chữ thường</strong>: password), <code class="inline-code">-h</code> (host, mặc định <code class="inline-code">localhost</code>), <code class="inline-code">-P</code> (<strong>chữ HOA</strong>: port!). Khởi chạy server: <code class="inline-code">mysqld.exe --console</code> (nằm trong thư mục <code class="inline-code">bin</code>).</li>
          <li><strong>Số nguyên chính xác:</strong> <code class="inline-code">BOOL</code> (= <code class="inline-code">TINYINT(1)</code>, 0=false, khác 0=true, 1B) · <code class="inline-code">TINYINT</code> (1B: -128..127 / 0..255) · <code class="inline-code">SMALLINT</code> (2B) · <code class="inline-code">MEDIUMINT</code> (3B) · <code class="inline-code">INT</code> (4B) · <code class="inline-code">BIGINT</code> (8B).</li>
          <li><strong>Số thực &amp; Dấu phẩy tĩnh:</strong> <code class="inline-code">FLOAT</code> (4B, ~7 chữ số) · <code class="inline-code">DOUBLE</code> (8B, ~15 chữ số) · <code class="inline-code">DECIMAL(M,D)</code> (<strong>chính xác</strong>, max 65 chữ số, 30 sau dấu phẩy — dùng cho <strong>tiền tệ/tài chính</strong>).</li>
          <li><strong>CHAR(n) vs VARCHAR(n):</strong> <code class="inline-code">CHAR(n)</code> luôn tốn đúng <strong>n byte</strong> (max 255 ký tự, đệm dấu cách); <code class="inline-code">VARCHAR(n)</code> tốn <strong>độ dài thực + 1 hoặc 2 byte</strong> (max 65,535). <em>Ví dụ (Slide 15):</em> lưu <code class="inline-code">'ab'</code> vào <code class="inline-code">CHAR(4)</code> → <strong>4 byte</strong>, vào <code class="inline-code">VARCHAR(4)</code> → <strong>3 byte</strong>; lưu <code class="inline-code">''</code> → <code class="inline-code">CHAR(4)=4B</code>, <code class="inline-code">VARCHAR(4)=1B</code>.</li>
          <li><strong>Chuỗi khác:</strong> <code class="inline-code">TEXT</code> (văn bản dài, 65,535 ký tự), <code class="inline-code">BLOB</code> (nhị phân/ảnh, 65,535 byte), <code class="inline-code">ENUM</code> (chọn <strong>1</strong> giá trị, 1–2B, max 65,535), <code class="inline-code">SET</code> (chọn <strong>0 hoặc nhiều</strong> giá trị, 1–8B, max 64).</li>
          <li><strong>Ngày giờ (dùng bảng Slide 17 — <em>Slide 16 bị in lệch mô tả!</em>):</strong> <code class="inline-code">DATE</code> (<code class="inline-code">YYYY-MM-DD</code>, 1000..9999) · <code class="inline-code">TIMESTAMP(fsp)</code> (Unix UTC, <strong>1970-01-01 → 2038-01-09</strong>!) · <code class="inline-code">DATETIME(fsp)</code> (1000..9999, rộng hơn TIMESTAMP) · <code class="inline-code">TIME(fsp)</code> (<code class="inline-code">-838:59:59 → 838:59:59</code>) · <code class="inline-code">YEAR</code> (<code class="inline-code">1901..2155</code> và <code class="inline-code">0000</code>). <code class="inline-code">fsp</code> ∈ <code class="inline-code">0..6</code>.</li>
        </ul>

        <h4 style="color:var(--uet-navy);margin:1rem 0 0.5rem;">B. DDL, DML, Hàm đặc biệt &amp; 4 Mã lỗi MySQL (TH1–TH4)</h4>
        <ul>
          <li><strong><code class="inline-code">ALTER TABLE</code>:</strong> <code class="inline-code">ADD col type</code> · <code class="inline-code">MODIFY col new_type</code> (đổi kiểu, giữ tên) · <code class="inline-code">CHANGE old new type</code> (<strong>đổi tên — bắt buộc ghi lại kiểu!</strong>) · <code class="inline-code">DROP [COLUMN] col</code>.</li>
          <li><strong>Phân biệt xóa:</strong> <code class="inline-code">DELETE FROM t</code> (xóa <strong>dữ liệu</strong>, giữ bảng) vs <code class="inline-code">DROP TABLE t</code> (xóa <strong>cả cấu trúc + dữ liệu</strong>, không hoàn tác) vs <code class="inline-code">DROP DATABASE db</code> (xóa cả CSDL).</li>
          <li><strong>PK &amp; FK:</strong> Khóa chính <strong>nhiều cột (phức hợp) bắt buộc khai báo cuối bảng</strong>: <code class="inline-code">PRIMARY KEY (c1, c2)</code>. Thêm PK: <code class="inline-code">ALTER TABLE t ADD PRIMARY KEY (col);</code> · Xóa FK theo tên: <code class="inline-code">ALTER TABLE t DROP FOREIGN KEY fk_name;</code> (xem tên bằng <code class="inline-code">SHOW CREATE TABLE t;</code>). <em>Giá trị mặc định khi không ghi DEFAULT là NULL.</em></li>
          <li><strong>Bẫy toán tử:</strong> <code class="inline-code">BETWEEN a AND b</code> <strong>gồm cả 2 đầu mút</strong> (<code class="inline-code">≥ a AND ≤ b</code>). <code class="inline-code">LIKE</code>: <code class="inline-code">%</code> (0 hoặc nhiều ký tự), <code class="inline-code">_</code> (<strong>đúng 1</strong> ký tự), <code class="inline-code">\\</code> (ký tự thoát: <code class="inline-code">'%\\_20%'</code>).</li>
          <li><strong>Bẫy hàm chuỗi &amp; ID:</strong>
            <code class="inline-code">LENGTH()</code> đếm <strong>byte</strong> vs <code class="inline-code">CHAR_LENGTH()</code> đếm <strong>ký tự</strong> ·
            <code class="inline-code">SUBSTRING(s, pos, len)</code> tính từ <strong>1</strong> (số âm đếm từ cuối) vs <code class="inline-code">LIMIT S, N</code> tính S từ <strong>0</strong> ·
            <code class="inline-code">REPLACE()</code> <strong>phân biệt hoa thường</strong> vs <code class="inline-code">LIKE</code> (mặc định <strong>không</strong>) ·
            <code class="inline-code">LAST_INSERT_ID()</code> riêng từng kết nối, và khi 1 lệnh <code class="inline-code">INSERT</code> chèn <strong>nhiều dòng</strong> thì trả về ID của <strong>dòng ĐẦU TIÊN</strong>! ·
            <code class="inline-code">DATEDIFF(d1, d2) = d1 − d2</code> (tính theo ngày, bỏ giờ phút giây; dính NULL → NULL) ·
            <code class="inline-code">ADDDATE(date, INTERVAL n unit)</code>.
          </li>
          <li><strong>Subquery không tương quan vs Tương quan (TH4):</strong> Không tương quan chạy <strong>đầu tiên, 1 lần duy nhất</strong>, độc lập. Tương quan: truy vấn <strong>ngoài chạy trước</strong>, lặp <code class="inline-code">GET → EXECUTE → USE</code> cho <strong>mỗi dòng</strong> → thường chậm hơn JOIN.</li>
          <li><strong><code class="inline-code">ANY</code> / <code class="inline-code">ALL</code>:</strong> <code class="inline-code">&gt; ANY</code> = lớn hơn ít nhất 1 (= <code class="inline-code">&gt; MIN</code>) · <code class="inline-code">&gt; ALL</code> = lớn hơn mọi (= <code class="inline-code">&gt; MAX</code>) · <code class="inline-code">&lt; ANY</code> (= <code class="inline-code">&lt; MAX</code>) · <code class="inline-code">&lt; ALL</code> (= <code class="inline-code">&lt; MIN</code>).</li>
          <li><strong>4 mã lỗi MySQL trong slide TH4:</strong>
            <code class="inline-code">1064</code> (lỗi cú pháp, vd thiếu dấu phẩy) ·
            <code class="inline-code">1242</code> (Subquery returns more than 1 row — subquery trong SELECT hoặc sau <code class="inline-code">=</code> trả &gt;1 dòng) ·
            <code class="inline-code">1248</code> (bảng dẫn xuất trong FROM thiếu bí danh <code class="inline-code">AS</code>) ·
            <code class="inline-code">1451</code> (vi phạm khóa ngoại khi xóa/sửa dòng bảng cha đang được tham chiếu).
          </li>
        </ul>
      `
    },
    {
      id: "th-c4",
      tag: "Chương 4 · Phụ thuộc hàm & Chuẩn hóa",
      title: "4. 4 Nguyên tắc thiết kế, Armstrong, F⁺ vs X⁺, Fmin & Chuẩn hóa (Slide 1–88)",
      html: `
        <div class="table-wrap">
          <table class="uet-table">
            <thead>
              <tr><th style="width:26%;">Mục lý thuyết</th><th>Nội dung chuẩn cần nhớ để làm Trắc nghiệm</th><th style="width:24%;">Bẫy hay ra thi</th></tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>2 mức lược đồ &amp; 4 Nguyên tắc thiết kế</strong><br/><small>(Slide 2, 7, 9)</small></td>
                <td>
                  • 2 mức lược đồ tốt: <strong>Mức khái niệm (logic)</strong> và <strong>Mức cài đặt</strong>.<br/>
                  • 2 nguyên nhân dư thừa: (1) phụ thuộc lẫn nhau giữa các thuộc tính (kể cả thuộc tính suy diễn <code class="inline-code">TB, Xeploai</code>), (2) thuộc tính đa trị ER chuyển thành nhiều bộ.<br/>
                  • <strong>4 Nguyên tắc (Slide 9):</strong> NT1: Rõ nghĩa (1 bảng = 1 thực thể hoặc 1 liên kết); NT2: Tránh dị thường cập nhật (sửa/xóa/chèn); NT3: Tránh nhiều <code class="inline-code">NULL</code>; NT4: Nối bằng trên PK/FK để <strong>không sinh bộ giả</strong>.
                </td>
                <td>Hay sót NT3 (tránh nhiều NULL) và NT4 (không sinh bộ giả).</td>
              </tr>
              <tr>
                <td><strong>Hệ tiên đề Armstrong</strong><br/><small>(Slide 14–21)</small></td>
                <td>
                  • <strong>3 tiên đề gốc:</strong> (1) Phản xạ (<code class="inline-code">X ⊇ Y ⇒ X → Y</code> — gọi là <strong>PTH tầm thường</strong>), (2) Tăng (<code class="inline-code">X → Y ⊨ XZ → YZ</code>), (3) Bắc cầu (<code class="inline-code">X → Y, Y → Z ⊨ X → Z</code>).<br/>
                  • <strong>3 quy tắc mở rộng (suy ra từ 3 tiên đề):</strong> (4) Chiếu/Tách (<code class="inline-code">X → YZ ⊨ X → Y, X → Z</code>), (5) Hợp (<code class="inline-code">X → Y, X → Z ⊨ X → YZ</code>), (6) Tựa bắc cầu (<code class="inline-code">X → Y, WY → Z ⊨ WX → Z</code>).<br/>
                  • <strong>Định lý 1:</strong> Hệ tiên đề Armstrong là <strong>ĐÚNG (sound)</strong> và <strong>ĐẦY ĐỦ (complete)</strong>.
                </td>
                <td><strong>CẤM tách vế trái!</strong> <code class="inline-code">AB → C</code> không suy ra <code class="inline-code">A → C</code>. (Quy tắc tích <code class="inline-code">{A→B, C→D} ⊨ AC→BD</code> được chứng minh bằng Tăng + Bắc cầu!).</td>
              </tr>
              <tr>
                <td><strong>Phân biệt F⁺ vs X⁺<sub>F</sub></strong><br/><small>(Slide 23–29)</small></td>
                <td>
                  • <strong>F⁺</strong> (bao đóng của tập PTH): tập tất cả các <strong>phụ thuộc hàm</strong> suy dẫn được từ F.<br/>
                  • <strong>X⁺<sub>F</sub></strong> (bao đóng của tập thuộc tính X theo F): tập tất cả các <strong>thuộc tính</strong> <code class="inline-code">A ∈ U</code> sao cho <code class="inline-code">X → A ∈ F⁺</code>.<br/>
                  • <strong>Bổ đề 3:</strong> <code class="inline-code">F ⊨ X → Y ⇔ Y ⊆ X⁺<sub>F</sub></code>.
                </td>
                <td>Nhầm kiểu phần tử: F⁺ chứa <em>mũi tên (PTH)</em>, còn X⁺ chứa <em>chữ cái (thuộc tính)</em>!</td>
              </tr>
              <tr>
                <td><strong>Phủ &amp; Tương đương</strong><br/><small>(Slide 36–40)</small></td>
                <td>E được phủ bởi F nếu mọi PTH trong E đều thuộc F⁺. E <strong>tương đương</strong> F ⇔ <code class="inline-code">E⁺ = F⁺</code> (⇔ E phủ F <strong>VÀ</strong> F phủ E).</td>
                <td>Chỉ kiểm tra 1 chiều là chưa đủ!</td>
              </tr>
              <tr>
                <td><strong>Phủ tối thiểu F<sub>min</sub></strong><br/><small>(Slide 42–50)</small></td>
                <td>
                  • 3 điều kiện: (1) vế phải đúng 1 thuộc tính; (2) không bỏ bớt được thuộc tính nào ở vế trái; (3) không bỏ bớt được PTH nào.<br/>
                  • Thứ tự thuật toán <strong>BẮT BUỘC</strong>: Tách vế phải → Rút gọn vế trái → Bỏ PTH thừa.<br/>
                  • <strong>Định lý 4.8:</strong> Mọi tập F đều có phủ tối thiểu, và có thể có <strong>nhiều</strong> phủ tối thiểu.
                </td>
                <td>Khi xóa 1 PTH thừa ở Bước 3, phải <strong>cập nhật tập G ngay lập tức</strong> trước khi kiểm tra PTH tiếp theo!</td>
              </tr>
              <tr>
                <td><strong>Thuật toán tìm khóa</strong><br/><small>(Slide 53–55)</small></td>
                <td>
                  • <strong>Tìm 1 khóa (Slide 53):</strong> Đặt <code class="inline-code">K = U</code>; duyệt từng <code class="inline-code">A ∈ K</code>, nếu <code class="inline-code">(K − {A})⁺ = U</code> thì gán <code class="inline-code">K = K − {A}</code>.<br/>
                  • <strong>Tìm TẤT CẢ khóa:</strong> Chia 3 rổ (Nguồn N: không ở vế phải; Trung gian L: vừa trái vừa phải; Đích: chỉ ở vế phải — loại). Thử <code class="inline-code">N⁺</code>; nếu chưa đủ thì ghép thêm tập con của L theo cỡ tăng dần 1, 2, ...
                </td>
                <td>Thuộc tính khóa = nằm trong <strong>ít nhất 1 khóa dự tuyển</strong> (không chỉ riêng khóa chính!).</td>
              </tr>
              <tr>
                <td><strong>1NF – 2NF – 3NF – BCNF</strong><br/><small>(Slide 56–88)</small></td>
                <td>
                  • Codd đề xuất năm <strong>1972</strong> (1NF–3NF, sau đó BCNF, 4–5NF).<br/>
                  • <strong>PTH đầy đủ:</strong> <code class="inline-code">∀ A ∈ X, (X − {A}) → Y</code> sai. <strong>Bộ phận:</strong> <code class="inline-code">∃ A ∈ X, (X − {A}) → Y</code> đúng.<br/>
                  • <strong>2NF:</strong> 1NF + mọi thuộc tính không khóa phụ thuộc đầy đủ vào mọi khóa.<br/>
                  • <strong>3NF:</strong> 2NF + không có thuộc tính không khóa phụ thuộc bắc cầu vào khóa (tương đương: mọi <code class="inline-code">X → Y</code> không tầm thường thì <strong>X là siêu khóa HOẶC Y là thuộc tính khóa</strong>).<br/>
                  • <strong>BCNF:</strong> Mọi <code class="inline-code">X → Y</code> không tầm thường thì <strong>X bắt buộc là siêu khóa</strong>.<br/>
                  • <strong>Điều kiện nối không mất mát (tách 2 bảng):</strong> <code class="inline-code">(R1 ∩ R2) → R1</code> hoặc <code class="inline-code">(R1 ∩ R2) → R2</code>.
                </td>
                <td>
                  • Mọi quan hệ 1NF chỉ có <strong>2 thuộc tính</strong> luôn đạt <strong>BCNF</strong>!<br/>
                  • 3NF luôn bảo toàn cả thông tin lẫn PTH; BCNF <strong>có thể mất bảo toàn PTH</strong>!<br/>
                  • Tách 2NF có dây chuyền (vd <code class="inline-code">AB→C, A→D, D→I</code>): phải mang cả <code class="inline-code">I</code> theo bảng của <code class="inline-code">A</code> vì <code class="inline-code">I</code> phụ thuộc bộ phận vào <code class="inline-code">AB</code>!
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      `
    }
  ],

  raTips: [
    {
      num: "Dạng 1",
      keyword: "Lọc điều kiện ('có lương > ...', 'ở phòng 4 hoặc 5') + lấy vài cột",
      ops: "σ (chọn) + π (chiếu)",
      template: "R1 ← σ_((PHG=4 ∧ LUONG>2500000) ∨ (PHG=5 ∧ LUONG>3000000))(NHANVIEN)\nKQ ← π_(HONV, TENNV)(R1)",
      trap: "Luôn viết σ BÊN TRONG, π BÊN NGOÀI (lọc xong mới cắt cột!). Nếu cắt cột trước sẽ mất cột PHG/LUONG để so sánh."
    },
    {
      num: "Dạng 2",
      keyword: "Thông tin nằm ở 2–3 bảng ('nhân viên thuộc phòng Kinh doanh')",
      ops: "⋈ (nối) hoặc * (nối tự nhiên)",
      template: "DV_KD ← σ_(TENDV='Kinh doanh')(DONVI)\nKQ ← π_(TENNV, DCHI)(NHANVIEN ⋈_(NHANVIEN.MADV=DV_KD.MADV) DV_KD)",
      trap: "Mẹo: Đẩy σ lọc nhỏ bảng trước rồi mới nối! Nếu 2 cột nối KHÁC tên (PHG vs MAPHG) cấm dùng * trực tiếp mà phải ghi ⋈_(PHG=MAPHG)."
    },
    {
      num: "Dạng 3",
      keyword: "So sánh 2 dòng TRONG CÙNG 1 BẢNG ('lương > lương Tùng', 'cùng địa điểm phòng 5')",
      ops: "ρ (đổi tên) + ⋈_θ (nối theta)",
      template: "R(L_TUNG) ← π_(LUONG)(σ_(TENNV='Tùng')(NHANVIEN))\nKQ ← π_(MANV, TENNV)(NHANVIEN ⋈_(LUONG > L_TUNG) R)",
      trap: "Nếu quên đổi tên cột (ρ), hai cột cùng tên LUONG sẽ không biết cái nào lớn hơn cái nào! Với câu 'cùng địa điểm phòng 5', nhớ lọc thêm MAPHG ≠ 5 nếu đề chỉ hỏi các phòng khác."
    },
    {
      num: "Dạng 4",
      keyword: "'HOẶC' (có thân nhân HOẶC tham gia đề án; NV hoặc trưởng phòng tên Nam)",
      ops: "∪ (hợp)",
      template: "A ← π_(MANV)(NV_DEAN)\nB ← π_(MANV)(THANNHAN)\nKQ ← A ∪ B",
      trap: "Hai vế PHẢI khả hợp (cùng số cột, cùng miền)! Luôn chiếu về đúng 1 cột khóa (MANV) trước khi hợp, nếu cần tên thì nối lại ở bước cuối."
    },
    {
      num: "Dạng 5",
      keyword: "'CẢ HAI ... VÀ ...' trên cùng 1 cột ('học cả L01 và L02', 'có cả thân nhân nam và nữ')",
      ops: "∩ (giao)",
      template: "L1 ← π_(Masv)(σ_(Malop='L01')(SV_LOP))\nL2 ← π_(Masv)(σ_(Malop='L02')(SV_LOP))\nKQ ← L1 ∩ L2",
      trap: "BẪY CHẾT NGƯỜI: Cấm viết σ_(Malop='L01' ∧ Malop='L02')(SV_LOP)! Một dòng chỉ mang 1 mã lớp, viết thế luôn ra tập rỗng."
    },
    {
      num: "Dạng 6",
      keyword: "'KHÔNG / CHƯA TỪNG / KHÔNG NỢ / KHÔNG THAM GIA'",
      ops: "− (trừ): Tất cả − Nhóm CÓ",
      template: "CO_NO ← π_(Masv)(σ_(Diem < 5)(BANGDIEM))\nKQ ← π_(Masv)(BANGDIEM) − CO_NO",
      trap: "Đừng bao giờ viết σ_(Diem ≥ 5) hay σ_(Madean ≠ 1)! Nếu 1 người vừa có môn 8 điểm vừa có môn 3 điểm, họ vẫn lọt vào σ_(Diem ≥ 5). Luôn lấy TẤT CẢ trừ đi nhóm vi phạm!"
    },
    {
      num: "Dạng 7",
      keyword: "'CHỈ tham gia đề án 1, KHÔNG tham gia đề án nào khác' (Slide 38)",
      ops: "− (trừ): Nhóm làm 1 − Nhóm làm ≠ 1",
      template: "LAM_1 ← π_(MANV)(σ_(MADA=1)(NV_DEAN))\nLAM_KHAC ← π_(MANV)(σ_(MADA≠1)(NV_DEAN))\nKQ ← LAM_1 − LAM_KHAC",
      trap: "Phân biệt với Dạng 6: tập bị trừ ở đây là người CÓ làm đề án 1 (chứ không phải tất cả nhân viên), rồi trừ đi những người có dính tới bất kỳ đề án nào khác 1."
    },
    {
      num: "Dạng 8",
      keyword: "'TẤT CẢ / MỌI' ('làm TẤT CẢ đề án phòng 4', 'học MỌI lớp thầy Hòa')",
      ops: "÷ (chia) — Công thức 3 bước đóng khung",
      template: "B1 (Số chia S): DA4 ← π_(MADA)(σ_(MADV=4)(DEAN))\nB2 (Số bị chia R — BỎ CỘT THỪA!): NV_DA ← π_(MANV, MADA)(NV_DEAN)\nB3 (Chia): KQ ← NV_DA ÷ DA4\n-- (Nếu đề cấm dùng ÷, khai triển: T1 ← π_Y(R); KQ ← T1 − π_Y((S × T1) − R))",
      trap: "90% mất điểm vì quên bỏ cột thừa (SOGIO, DIEM) ở B2! Ngoài ra kiểm tra tên cột chia (MADA) phải khớp nhau giữa B1 và B2 (khác tên thì dùng ρ đổi trước)."
    },
    {
      num: "Dạng 9",
      keyword: "'... NẾU CÓ / KỂ CẢ KHÔNG CÓ' ('mọi NV và tên phòng phụ trách nếu có')",
      ops: "⟕ (nối ngoài trái)",
      template: "R1 ← NHANVIEN ⟕_(MANV = TRPHG) PHONGBAN\nKQ ← π_(HONV, TENNV, TENPHG)(R1)",
      trap: "Bảng cần giữ toàn bộ phải đặt bên TRÁI của ⟕. Đừng lọc bằng σ_(TENPHG=...) sau đó nếu muốn giữ các dòng NULL!"
    },
    {
      num: "Dạng 10",
      keyword: "'ĐẾM / TỔNG / TB / MAX / MIN theo TỪNG nhóm' & 'CÓ TỪ k TRỞ LÊN'",
      ops: "ℱ (gom nhóm) + ρ + σ / ⋈",
      template: "-- Phòng có từ 3 NV trở lên:\nDEM(MADV, SL) ← _(MADV)ℱ_(COUNT(MANV))(NHANVIEN)\nKQ ← π_(TENDV)(σ_(SL ≥ 3)(DEM) * DONVI)\n\n-- NV lương cao nhất MỖI phòng:\nMAXP(MADV, LMAX) ← _(MADV)ℱ_(MAX(LUONG))(NHANVIEN)\nKQ ← π_(TENNV, LUONG)(NHANVIEN ⋈_(NHANVIEN.MADV=MAXP.MADV ∧ LUONG=LMAX) MAXP)",
      trap: "Không được viết MAX(AVG(...)) lồng 1 lần! Phải tách 2 bước ℱ. Mẹo nâng cao nếu đề CẤM dùng ℱ mà bắt tìm lương MAX: π_LUONG(NV) − π_LUONG(NV ⋈_(LUONG < L2) ρ_NV2(L2)(π_LUONG(NV)))."
    }
  ],

  sqlTips: [
    {
      num: "Dạng 1",
      keyword: "Lọc cơ bản + AND/OR + BETWEEN + LIKE + NULL",
      ops: "WHERE · ( ) · IS NULL · \\",
      template: "SELECT employeeNumber, lastName, firstName\nFROM employees\nWHERE jobTitle = 'Sales Rep'\n  AND (officeCode = '1' OR officeCode = '4')\n  AND email LIKE '%\\_@%' -- escape ký tự _\nORDER BY lastName ASC, firstName ASC\nLIMIT 5;",
      trap: "AND ưu tiên hơn OR — luôn bọc ngoặc tròn quanh OR! Không bao giờ viết = NULL (phải IS NULL). BETWEEN gồm cả 2 đầu mút."
    },
    {
      num: "Dạng 2",
      keyword: "Nối nhiều bảng & SELF JOIN ('nhân viên và tên sếp của họ')",
      ops: "INNER JOIN vs LEFT JOIN + IFNULL",
      template: "SELECT CONCAT(e1.lastName, ' ', e1.firstName) AS nhanVien,\n       IFNULL(CONCAT(e2.lastName, ' ', e2.firstName), 'Không có') AS quanLy\nFROM employees e1\nLEFT JOIN employees e2 ON e1.reportsTo = e2.employeeNumber;",
      trap: "Dùng LEFT JOIN nếu đề nói 'TẤT CẢ nhân viên' (để giữ cả President có reportsTo = NULL). Khi nối chuỗi nhiều bảng kiểu LEFT JOIN (stores → orders → order_items), PHẢI LEFT JOIN cả 2 bước!"
    },
    {
      num: "Dạng 3",
      keyword: "Đếm / Tính tổng nhiều trạng thái trên CÙNG 1 DÒNG ('số đơn đã giao và đã hủy mỗi tháng')",
      ops: "SUM(IF(..., 1, 0)) hoặc CASE WHEN",
      template: "SELECT MONTH(orderDate) AS thang,\n       SUM(IF(status = 'Shipped', 1, 0)) AS daGiao,\n       SUM(IF(status = 'Cancelled', 1, 0)) AS daHuy\nFROM orders\nWHERE YEAR(orderDate) = 2005\nGROUP BY MONTH(orderDate);",
      trap: "Đừng dùng COUNT(IF(status='Shipped', 1, 0)) vì COUNT đếm cả số 0! Hoặc dùng SUM(IF(..., 1, 0)), hoặc COUNT(IF(..., 1, NULL))."
    },
    {
      num: "Dạng 4",
      keyword: "Gom nhóm + Lọc nhóm + Tránh đếm trùng (fan-out) khi JOIN",
      ops: "GROUP BY · HAVING · COUNT(DISTINCT ...)",
      template: "SELECT c.country,\n       COUNT(DISTINCT o.orderNumber) AS soDon,\n       SUM(oi.quantityOrdered * oi.priceEach) AS doanhThu\nFROM customers c\nJOIN orders o ON c.customerNumber = o.customerNumber\nJOIN orderdetails oi ON o.orderNumber = oi.orderNumber\nGROUP BY c.country\nHAVING soDon > 5\nORDER BY doanhThu DESC;",
      trap: "Khi đã JOIN với orderdetails, mỗi đơn bị nhân lên nhiều dòng → PHẢI dùng COUNT(DISTINCT o.orderNumber)! Ngoài ra, trong MySQL 8 (ONLY_FULL_GROUP_BY), mọi cột thường ở SELECT phải có mặt trong GROUP BY."
    },
    {
      num: "Dạng 5",
      keyword: "'KHÔNG / CHƯA TỪNG' ('khách chưa mua hàng', 'SP chưa ai đặt', 'NV không quản lý ai')",
      ops: "LEFT JOIN ... IS NULL hoặc NOT EXISTS",
      template: "-- Cách 1 (Dễ nhớ nhất): LEFT JOIN ... IS NULL\nSELECT c.customerNumber, c.customerName\nFROM customers c\nLEFT JOIN orders o ON c.customerNumber = o.customerNumber\nWHERE o.orderNumber IS NULL;\n\n-- Cách 2 (An toàn tuyệt đối với NULL): NOT EXISTS\nSELECT e.employeeNumber FROM employees e\nWHERE NOT EXISTS (SELECT 1 FROM employees s WHERE s.reportsTo = e.employeeNumber);",
      trap: "Cảnh giác tối đa với NOT IN! Chỉ cần subquery trả về 1 giá trị NULL duy nhất (như reportsTo của sếp tổng), toàn bộ NOT IN trả về 0 dòng! Nếu buộc dùng NOT IN, phải thêm WHERE col IS NOT NULL."
    },
    {
      num: "Dạng 6",
      keyword: "'TẤT CẢ / MỌI' (Phép chia trong SQL: 'SV học tất cả các môn', 'NV làm mọi đề án phòng 4')",
      ops: "HAVING COUNT(DISTINCT ...) = (SELECT COUNT(...)) hoặc Double NOT EXISTS",
      template: "-- Cách 1 (Gọn, dễ viết nhất):\nSELECT sv.Masv, sv.Ten\nFROM SINHVIEN sv JOIN SV_LOP sl ON sv.Masv = sl.Masv\nGROUP BY sv.Masv, sv.Ten\nHAVING COUNT(DISTINCT sl.Malop) = (SELECT COUNT(*) FROM LOP);\n\n-- Cách 2 (Double NOT EXISTS — 'không tồn tại lớp nào mà SV đó chưa học'):\nSELECT sv.Masv FROM SINHVIEN sv\nWHERE NOT EXISTS (\n  SELECT 1 FROM LOP l WHERE NOT EXISTS (\n    SELECT 1 FROM SV_LOP sl WHERE sl.Masv = sv.Masv AND sl.Malop = l.Malop\n  )\n);",
      trap: "Ở Cách 1, nhớ viết COUNT(DISTINCT ...) để phòng trùng, và nếu đề lọc 'tất cả đề án PHÒNG 4' thì PHẢI lọc WHERE Phong = 4 ở CẢ câu ngoài lẫn câu trong!"
    },
    {
      num: "Dạng 7",
      keyword: "'TẤT CẢ đối tượng đạt MAX / MIN' (bắt đồng hạng — vd 'Best Buy & Worst Buy')",
      ops: "HAVING = (SELECT MAX/MIN FROM derived) hoặc >= ALL",
      template: "SELECT productLine, SUM(quantityOrdered) AS totalSold\nFROM products p JOIN orderdetails od ON p.productCode = od.productCode\nGROUP BY productLine\nHAVING totalSold >= ALL (\n  SELECT SUM(od2.quantityOrdered)\n  FROM products p2 JOIN orderdetails od2 ON p2.productCode = od2.productCode\n  GROUP BY p2.productLine\n);",
      trap: "Nếu đề nói 'TẤT CẢ' hoặc 'những khách hàng nhiều nhất', CẤM dùng ORDER BY DESC LIMIT 1 vì sẽ làm rơi người đồng hạng! (Chỉ dùng LIMIT k khi đề nói 'Top k' hoặc '1 khách hàng')."
    },
    {
      num: "Dạng 8",
      keyword: "'Lớn hơn trung bình CÙNG NHÓM / CỦA CHÍNH KHÁCH ĐÓ' (Subquery tương quan)",
      ops: "WHERE x > (SELECT AVG(x) FROM ... WHERE nhom = outer.nhom)",
      template: "SELECT p.productName, p.productLine, p.quantityInStock\nFROM products p\nWHERE p.quantityInStock > (\n  SELECT AVG(p2.quantityInStock)\n  FROM products p2\n  WHERE p2.productLine = p.productLine\n);",
      trap: "Luôn đặt bí danh khác nhau (p và p2) để câu trong tham chiếu rõ tới p.productLine của câu ngoài! Nếu đề nói 'các khách hàng KHÁC cùng quốc gia' (BT BS 3), thêm AND c2.customerNumber <> c.customerNumber."
    },
    {
      num: "Dạng 9",
      keyword: "So sánh 2 tổng độc lập ('tiền còn nợ = đã mua − đã trả', 'tỉ lệ doanh số 2003 / 2004')",
      ops: "2 bảng dẫn xuất trong FROM rồi LEFT JOIN",
      template: "SELECT c.customerName,\n       IFNULL(mua.tongMua, 0) - IFNULL(tra.tongTra, 0) AS conNo\nFROM customers c\nLEFT JOIN (\n  SELECT o.customerNumber, SUM(od.quantityOrdered * od.priceEach) AS tongMua\n  FROM orders o JOIN orderdetails od ON o.orderNumber = od.orderNumber\n  GROUP BY o.customerNumber\n) AS mua ON c.customerNumber = mua.customerNumber\nLEFT JOIN (\n  SELECT customerNumber, SUM(amount) AS tongTra\n  FROM payments GROUP BY customerNumber\n) AS tra ON c.customerNumber = tra.customerNumber;",
      trap: "BẪY CỰC LỚN: Nếu JOIN thẳng customers → orders → orderdetails → payments trong 1 lần, số dòng sẽ bị nhân chéo (fan-out) khiến cả tongMua lẫn tongTra tăng gấp bội! Bắt buộc gom tổng riêng từng nhánh rồi mới JOIN."
    },
    {
      num: "Dạng 10",
      keyword: "Ngày tháng ('tháng gần nhất', '30 ngày', 'TB theo ngày') & DDL tạo bảng",
      ops: "MAX(DATE) · DATEDIFF · COUNT(DISTINCT date)",
      template: "-- Đơn hàng trong tháng gần nhất (BTVN 2 TH4):\nSELECT * FROM orders\nWHERE YEAR(orderDate) = (SELECT YEAR(MAX(orderDate)) FROM orders)\n  AND MONTH(orderDate) = (SELECT MONTH(MAX(orderDate)) FROM orders);\n-- (Hoặc: WHERE DATE_FORMAT(orderDate, '%Y-%m') = (SELECT DATE_FORMAT(MAX(orderDate), '%Y-%m') FROM orders))",
      trap: "Với 'tháng gần nhất', đừng chỉ so MONTH(orderDate) = MAX(MONTH) vì tháng 12/2003 sẽ lớn hơn tháng 5/2005! Phải lấy YEAR và MONTH của MAX(orderDate). Với 'doanh thu TB theo ngày', chia cho COUNT(DISTINCT order_date), không dùng AVG() trực tiếp trên dòng hàng!"
    }
  ]
};
