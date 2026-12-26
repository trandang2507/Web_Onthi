/* ============================================================================
   NGÂN HÀNG 30 BÀI THI CHUẨN MAT1052 (2026–2027 · KHÔNG MÁY TÍNH BỎ TÚI)
   & 6 ĐỀ THI THỬ 90 PHÚT (5 BÀI × 5 Ý a–e = 10.0 ĐIỂM) + PHỤ LỤC BẢNG TRA
   Bám sát 100% Giới hạn ôn thi cuối kỳ MAT1052 (2026–2027) và kế thừa bối cảnh
   đề thi thật UET (2024–2025, 2025–2026) chuyển thể sang tính tay & Python.
   ============================================================================ */

window.XSTK_PROBLEM_BANK = [
  // ==========================================================================
  // SLOT 1 (6 BÀI): TUẦN 1–4 — DỮ LIỆU, TÓM TẮT, BIỂU ĐỒ, HỒI QUY OLS & DUMMY
  // ==========================================================================
  {
    id: "xp-s1-1",
    slot: 1,
    weekTag: "Tuần 1 · Khung dữ liệu & Ngoại lai",
    title: "Tổ chức khung dữ liệu đo độ trễ API & Ảnh hưởng dữ liệu thiếu",
    stemHtml: `
      <p>Một nhóm kỹ sư đo thời gian phản hồi của <strong>30 máy chủ</strong> ở ba khung giờ (Sáng, Chiều, Tối). Theo kế hoạch mỗi máy đo 4 lượt/khung giờ, nhưng thực tế khung Tối mỗi máy chỉ ghi nhận được 3 lượt. Trích đoạn bảng tổng hợp 4 máy chủ đầu tiên ở khung Sáng:</p>
      <div class="table-wrap"><table class="ex-tbl">
        <thead><tr><th>MaMay</th><th>Goi</th><th>SoRequest</th><th>DoTre_ms</th><th>QuaTai</th></tr></thead>
        <tbody>
          <tr><td>201</td><td>std</td><td>4</td><td>120</td><td>không</td></tr>
          <tr><td>202</td><td>pro</td><td>10</td><td>80</td><td>không</td></tr>
          <tr><td>203</td><td>pro</td><td>0</td><td>—</td><td>không</td></tr>
          <tr><td>204</td><td>std</td><td>2</td><td>200</td><td>có</td></tr>
        </tbody>
      </table></div>
    `,
    parts: [
      {
        letter: "a", pts: 0.5, kind: "essay",
        prompt: "Đề xuất cấu trúc khung dữ liệu dài (1 hàng = 1 lượt đo thực có), chỉ rõ tổ hợp cột nhận diện duy nhất và tính tổng số hàng của khung dữ liệu đó cho cả 30 máy chủ.",
        rubric: [
          { text: "Nêu đủ cột (MaMay, KhungGio, Luot, DoTre_ms) và khóa (MaMay, KhungGio, Luot)", pts: 0.25, matchAny: ["mamay", "khunggio", "khung giờ", "luot", "lượt"] },
          { text: "Tính đúng tổng số hàng = 30 × (4 + 4 + 3) = 330 hàng", pts: 0.25, matchAny: ["330"] }
        ],
        modelAnswer: "• Cấu trúc mỗi hàng = 1 lượt đo thực có gồm 4 cột: MaMay, KhungGio, Luot, DoTre_ms. Tổ hợp nhận diện duy nhất 1 lượt đo: (MaMay, KhungGio, Luot).\n• Số hàng thực có = 30 × (4 + 4 + 3) = 30 × 11 = 330 hàng (bảng tóm tắt theo cặp (máy, khung giờ) có 30 × 3 = 90 hàng)."
      },
      {
        letter: "b", pts: 0.5, kind: "essay",
        prompt: "Phân loại biến thống kê của 5 cột trong bảng trích đoạn. Tính số request trung bình của nhóm gói 'pro' TRƯỚC và SAU khi xóa mọi hàng chứa ô thiếu (—).",
        rubric: [
          { text: "Phân loại đúng: MaMay & QuaTai (danh nghĩa), Goi (thứ bậc), SoRequest (số rời rạc), DoTre_ms (số liên tục)", pts: 0.25, matchAny: ["danh nghĩa", "thứ bậc", "rời rạc", "liên tục"] },
          { text: "Tính đúng TB nhóm pro: trước = (10+0)/2 = 5; sau xóa thiếu = 10/1 = 10", pts: 0.25, matchAny: ["5", "10"] }
        ],
        modelAnswer: "• MaMay: phân loại danh nghĩa (dù lưu số nguyên); Goi: phân loại thứ bậc (std < pro); SoRequest: số rời rạc; DoTre_ms: số liên tục; QuaTai: phân loại danh nghĩa (nhị phân).\n• Nhóm pro gồm máy 202 (10) và 203 (0): Trước khi loại hàng thiếu → TB = (10 + 0)/2 = 5 request. Sau khi loại hàng thiếu (mất máy 203) → TB = 10/1 = 10 request (tăng gấp đôi giả tạo!)."
      },
      {
        letter: "c", pts: 0.4, kind: "essay",
        prompt: "Giải thích sự khác nhau giữa giá trị 0 ở cột SoRequest và dấu thiếu (—) ở cột DoTre_ms của máy 203; nêu loại máy bị bỏ sót nếu loại toàn bộ hàng có ô thiếu.",
        rubric: [
          { text: "Phân biệt đúng: 0 là giá trị đo hợp lệ (không có request), còn '—' là không đo được độ trễ do không có request", pts: 0.2, matchAny: ["hợp lệ", "không có request", "không đo được", "nan", "thiếu"] },
          { text: "Chỉ ra loại máy bị bỏ sót là các máy không hoạt động (SoRequest = 0)", pts: 0.2, matchAny: ["không hoạt động", "bỏ sót", "sorequest = 0", "0 request"] }
        ],
        modelAnswer: "• Số 0 ở SoRequest là quan sát hợp lệ cho biết máy 203 không nhận request nào; dấu '—' ở DoTre_ms là dữ liệu khuyết vì không có request nào để đo độ trễ.\n• Nếu xóa mọi hàng có ô thiếu sẽ loại bỏ hoàn toàn các máy nhàn rỗi (SoRequest = 0), làm thổi phồng mức tải trung bình của gói pro."
      },
      {
        letter: "d", pts: 0.3, kind: "mcq",
        prompt: "Với bảng 30 máy chủ ở trên, vì sao trung bình đều trọng số qua 3 khung giờ cho mỗi máy có thể khác với trung bình gộp tất cả 11 lượt đo thực có?",
        options: [
          "Vì tên ba khung giờ được lưu bằng chuỗi ký tự thay vì số nguyên",
          "Vì số lượt đo ở khung Tối ít hơn (3 lượt so với 4 lượt ở Sáng và Chiều)",
          "Vì mỗi máy chủ đều có đủ cả ba khung giờ Sáng, Chiều và Tối",
          "Vì tổng số máy chủ là 30 không chia hết cho 11"
        ],
        answer: 1,
        explain: "Trung bình gộp 11 lượt gán trọng số 4/11 cho Sáng và Chiều nhưng chỉ 3/11 cho Tối, khác với trọng số đều 1/3 mỗi khung giờ."
      },
      {
        letter: "e", pts: 0.3, kind: "mcq",
        prompt: "Bảng df chứa đầy đủ các lượt đo thực có của 30 máy chủ (gồm 4 cột: MaMay, KhungGio, Luot, DoTre_ms). Lệnh sau trả về kết quả nào?",
        code: "df.shape",
        options: ["(90, 4)", "(360, 4)", "(330, 4)", "(30, 4)"],
        answer: 2,
        explain: "Mỗi máy có 4 + 4 + 3 = 11 lượt thực có ⇒ 30 × 11 = 330 hàng và 4 cột ⇒ (330, 4)."
      }
    ]
  },

  {
    id: "xp-s1-2",
    slot: 1,
    weekTag: "Tuần 2 & 3 · Ngoại lai & Nghịch lý Simpson",
    title: "Tác động giá trị ngoại lai & So sánh tỷ lệ lỗi có điều kiện (Simpson)",
    stemHtml: `
      <p><strong>Phần 1:</strong> Thời gian chạy thuật toán (giây) trên 8 lần thử đã sắp xếp: <code>3, 4, 4, 5, 5, 6, 7, 8</code>. Sau kiểm tra nhật ký, lần thử cuối bị ghi nhầm và sửa từ 8 thành 24 giây.</p>
      <p><strong>Phần 2:</strong> Bảng tỷ lệ lỗi khi chạy trên 2 máy chủ theo độ lớn dữ liệu:</p>
      <div class="table-wrap"><table class="ex-tbl">
        <thead><tr><th>Độ lớn dữ liệu</th><th>Server A (Lỗi / Tổng)</th><th>Server B (Lỗi / Tổng)</th></tr></thead>
        <tbody>
          <tr><td>File nhỏ</td><td>1 / 20</td><td>16 / 200</td></tr>
          <tr><td>File lớn</td><td>30 / 100</td><td>7 / 20</td></tr>
        </tbody>
      </table></div>
    `,
    parts: [
      {
        letter: "a", pts: 0.5, kind: "essay",
        prompt: "Với 8 giá trị ở Phần 1, tính Trung bình, Trung vị, Q1, Q3 và IQR TRƯỚC và SAU khi sửa 8 thành 24 (tứ phân vị là trung vị hai nửa mẫu). Kiểm tra giá trị 24 có phải ngoại lai theo quy tắc Q3 + 1.5·IQR không.",
        rubric: [
          { text: "Tính đúng trước sửa: x̄ = 42/8 = 5.25; Me = 5; Q1 = 4, Q3 = 6.5 ⇒ IQR = 2.5", pts: 0.25, matchAny: ["5.25", "2.5", "6.5"] },
          { text: "Tính đúng sau sửa: x̄ = 58/8 = 7.25; Me = 5, IQR = 2.5 (giữ nguyên); hàng rào = 6.5 + 3.75 = 10.25 < 24 ⇒ ngoại lai", pts: 0.25, matchAny: ["7.25", "10.25", "ngoại lai"] }
        ],
        modelAnswer: "• Trước sửa (3,4,4,5 | 5,6,7,8): Tổng = 42 ⇒ x̄ = 42/8 = 5.25s; Me = (5+5)/2 = 5s; Q1 = (4+4)/2 = 4; Q3 = (6+7)/2 = 6.5; IQR = 6.5 − 4 = 2.5.\n• Sau sửa (8 → 24): Tổng tăng thêm 16 ⇒ x̄ mới = 5.25 + 16/8 = 7.25s (+2s). Tuy nhiên Me = 5s, Q1 = 4, Q3 = 6.5, IQR = 2.5 hoàn toàn KHÔNG ĐỔI!\n• Hàng rào trên = Q3 + 1.5·IQR = 6.5 + 3.75 = 10.25 < 24 ⇒ 24 là giá trị ngoại lai."
      },
      {
        letter: "b", pts: 0.5, kind: "essay",
        prompt: "Với Phần 2, tính tỷ lệ lỗi của Server A và Server B trong từng nhóm (File nhỏ, File lớn) và tỷ lệ lỗi GỘP toàn bộ của mỗi server. Nhận xét hướng so sánh thay đổi thế nào.",
        rubric: [
          { text: "Trong từng nhóm: File nhỏ A = 5% < B = 8%; File lớn A = 30% < B = 35% (A đều tốt hơn!)", pts: 0.25, matchAny: ["5%", "8%", "30%", "35%"] },
          { text: "Gộp chung: A = 31/120 ≈ 25.8% > B = 23/220 ≈ 10.5% (B lại thấp hơn — Nghịch lý Simpson!)", pts: 0.25, matchAny: ["31/120", "23/220", "simpson", "đảo ngược"] }
        ],
        modelAnswer: "• Tách theo nhóm: File nhỏ: A = 1/20 = 5% < B = 16/200 = 8%; File lớn: A = 30/100 = 30% < B = 7/20 = 35% ⇒ A có tỷ lệ lỗi THẤP HƠN B ở cả 2 nhóm!\n• Gộp chung: A = (1+30)/(20+100) = 31/120 (≈ 25.8%) > B = (16+7)/(200+20) = 23/220 (≈ 10.5%) ⇒ kết quả gộp ĐẢO CHIỀU (Nghịch lý Simpson) vì Server A bị gánh 100/120 ca File lớn (khó), còn Server B chủ yếu chạy File nhỏ (200/220 ca)!"
      },
      {
        letter: "c", pts: 0.4, kind: "essay",
        prompt: "Để báo cáo hiệu năng cho 2 server mà không bị đánh lừa bởi cơ cấu file, hãy nêu đặc tả biểu đồ cột so sánh tỷ lệ lỗi giữa A và B theo từng loại file.",
        rubric: [
          { text: "Tách thành 2 ô (facet) hoặc nhóm cột theo độ lớn file, giữ toàn bộ lượt chạy để tính tỷ lệ", pts: 0.2, matchAny: ["facet", "hai ô", "tách", "từng loại", "nhóm"] },
          { text: "Trục tung là tỷ lệ lỗi (%) dùng chung thang và bắt đầu từ 0", pts: 0.2, matchAny: ["bắt đầu từ 0", "từ 0", "chung thang", "trục tung"] }
        ],
        modelAnswer: "Tách thành 2 ô (facet) theo biến Độ lớn dữ liệu (File nhỏ / File lớn); mỗi ô vẽ 2 cột cho Server A và Server B; trục tung biểu diễn tỷ lệ lỗi (%) có cùng thang đo và BẮT ĐẦU TỪ 0 để không phóng đại chênh lệch."
      },
      {
        letter: "d", pts: 0.3, kind: "mcq",
        prompt: "Vì sao ở Phần 1 giá trị lớn nhất tăng gấp 3 lần (8 → 24) nhưng Trung vị và IQR vẫn hoàn toàn không đổi?",
        options: [
          "Vì tổng của mẫu không ảnh hưởng đến phép tính trung bình cộng",
          "Vì Trung vị và IQR chỉ phụ thuộc thứ tự các vị trí giữa, không phụ thuộc độ lớn cực trị",
          "Vì cỡ mẫu n = 8 là số chẵn nên tứ phân vị luôn cố định bằng hằng số",
          "Vì quy tắc 1.5·IQR tự động xóa bỏ số 24 trước khi tính trung vị"
        ],
        answer: 1,
        explain: "Trung vị và Q1, Q3 chỉ dựa vào vị trí xếp hạng của dữ liệu ở vùng giữa nên bền vững (robust) trước ngoại lai ở hai đầu."
      },
      {
        letter: "e", pts: 0.3, kind: "mcq",
        prompt: "Trong DataFrame df (mỗi hàng là 1 lượt chạy, cột loi nhận 1 nếu lỗi và 0 nếu thành công), đoạn lệnh nào tính đúng tỷ lệ lỗi của từng server theo từng loại file?",
        code: "g = ['loai_file', 'server']",
        options: [
          "df[df.loi == 1].groupby(g)['loi'].mean()",
          "df.groupby(g)['loi'].sum()",
          "df.groupby(g)['loi'].mean()",
          "df.groupby('server')['loi'].mean()"
        ],
        answer: 2,
        explain: "Giữ đủ cả hàng 0 và 1 rồi lấy .mean() theo nhóm ['loai_file', 'server'] sẽ tính đúng tỷ lệ lỗi có điều kiện cho từng tổ hợp."
      }
    ]
  },

  {
    id: "xp-s1-3",
    slot: 1,
    weekTag: "Tuần 4 · Kế thừa đề 5G CK1 2025–2026 (OLS)",
    title: "Hồi quy tuyến tính OLS: Khoảng cách trạm phát 5G & Tỷ lệ kết nối",
    stemHtml: `
      <p><em>(Chuyển thể từ bài 5G trong đề CK1 2025–2026 sang số liệu tính tay không máy tính)</em>. Đo khoảng cách đến trạm phát 5G <code>x</code> (đơn vị: 100 m) và tỷ lệ kết nối thành công <code>y</code> (%) trên 5 điểm:</p>
      <div class="table-wrap"><table class="ex-tbl">
        <thead><tr><th>Điểm đo</th><th>1</th><th>2</th><th>3</th><th>4</th><th>5</th></tr></thead>
        <tbody>
          <tr><td>Khoảng cách x (100 m)</td><td>1</td><td>2</td><td>3</td><td>4</td><td>5</td></tr>
          <tr><td>Tỷ lệ kết nối y (%)</td><td>96</td><td>88</td><td>78</td><td>72</td><td>66</td></tr>
        </tbody>
      </table></div>
    `,
    parts: [
      {
        letter: "a", pts: 0.5, kind: "essay",
        prompt: "Tính trung bình x̄, ȳ, các tổng bình phương độ lệch S_xx = Σ(xᵢ−x̄)², S_xy = Σ(xᵢ−x̄)(yᵢ−ȳ) và phương trình đường hồi quy OLS ŷ = b₀ + b₁x.",
        rubric: [
          { text: "Tính đúng x̄ = 3, ȳ = 80, S_xx = 10, S_xy = −76", pts: 0.25, matchAny: ["80", "-76", "−76", "10"] },
          { text: "Tính đúng b₁ = −7.6 và b₀ = 80 − (−7.6)×3 = 102.8 ⇒ ŷ = 102.8 − 7.6x", pts: 0.25, matchAny: ["-7.6", "−7.6", "102.8"] }
        ],
        modelAnswer: "• x̄ = 15/5 = 3; ȳ = (96+88+78+72+66)/5 = 400/5 = 80.\n• x−x̄ = (−2, −1, 0, +1, +2) ⇒ S_xx = 4+1+0+1+4 = 10.\n• y−ȳ = (+16, +8, −2, −8, −14) ⇒ S_xy = (−2)(16)+(−1)(8)+0+(1)(−8)+(2)(−14) = −32−8−8−28 = −76.\n• b₁ = −76/10 = −7.6 (%/100m); b₀ = 80 − (−7.6)×3 = 102.8 ⇒ ŷ = 102.8 − 7.6x."
      },
      {
        letter: "b", pts: 0.5, kind: "essay",
        prompt: "Tính giá trị dự đoán ŷ và phần dư e = y − ŷ tại x = 3 và x = 5. Diễn giải ý nghĩa của b₁ = −7.6 theo đúng đơn vị và nhận xét vì sao b₀ = 102.8% không có nghĩa vật lý trực tiếp.",
        rubric: [
          { text: "Tại x=3: ŷ=80, e=−2; tại x=5: ŷ=64.8, e=+1.2", pts: 0.25, matchAny: ["-2", "−2", "64.8", "1.2"] },
          { text: "Diễn giải: tăng thêm 100m thì tỷ lệ kết nối dự đoán giảm TB 7.6 điểm %; b₀ > 100% là ngoại suy ngoài miền đo [1, 5]", pts: 0.25, matchAny: ["7.6", "ngoại suy", "100%", "vượt"] }
        ],
        modelAnswer: "• Tại x = 3: ŷ = 102.8 − 22.8 = 80 ⇒ e = 78 − 80 = −2%. Tại x = 5: ŷ = 102.8 − 38 = 64.8 ⇒ e = 66 − 64.8 = +1.2%.\n• b₁ = −7.6: khi khoảng cách tăng thêm 100 m, tỷ lệ kết nối thành công dự đoán giảm trung bình 7.6 điểm phần trăm.\n• b₀ = 102.8% (tại x = 0) vượt quá giới hạn 100% vì x = 0 nằm ngoài miền quan sát [1, 5] (ngoại suy tuyến tính không còn phù hợp ở biên)."
      },
      {
        letter: "c", pts: 0.4, kind: "essay",
        prompt: "Tính hệ số tương quan mẫu r (có thể giữ dưới dạng phân số/căn thức). Nếu đổi đơn vị x từ 100 m sang mét (nhân 100), hai đại lượng b₁ và r thay đổi thế nào?",
        rubric: [
          { text: "Tính đúng S_yy = 256+64+4+64+196 = 584 ⇒ r = −76 / √(5840)", pts: 0.2, matchAny: ["584", "5840", "-76"] },
          { text: "Đổi sang mét: b₁ chia 100 thành −0.076 (%/m), còn r GIỮ NGUYÊN", pts: 0.2, matchAny: ["-0.076", "−0.076", "giữ nguyên", "không đổi"] }
        ],
        modelAnswer: "• S_yy = 16² + 8² + (−2)² + (−8)² + (−14)² = 256 + 64 + 4 + 64 + 196 = 584 ⇒ r = −76 / √(10 × 584) = −76 / √5840 (≈ −0.994).\n• Nhân x với 100: b₁ phụ thuộc đơn vị nên chia cho 100 thành −0.076 (%/m); còn r không phụ thuộc đơn vị nên giữ nguyên!"
      },
      {
        letter: "d", pts: 0.3, kind: "mcq",
        prompt: "Dùng đường hồi quy ŷ = 102.8 − 7.6x để dự đoán tỷ lệ kết nối tại khoảng cách x = 15 (1.500 m, ra số âm −11.2%) mắc lỗi gì?",
        options: [
          "Lỗi chọn sai dấu hệ số tương quan Pearson r",
          "Lỗi ngoại suy quá xa ngoài miền dữ liệu quan sát [1, 5]",
          "Lỗi tổng phần dư trên tập huấn luyện khác 0",
          "Lỗi không chuẩn hóa x trước khi tính trung bình mẫu"
        ],
        answer: 1,
        explain: "Mô hình tuyến tính chỉ xấp xỉ tốt trong miền đã đo [100m, 500m]; kéo thẳng tới 1.500m là ngoại suy (extrapolation) nên ra xác suất âm vô lý."
      },
      {
        letter: "e", pts: 0.3, kind: "mcq",
        prompt: "Với hai mảng NumPy x và y theo bảng trên, lệnh nào tính đúng hệ số chặn b₀ của đường hồi quy OLS?",
        code: "u = x - x.mean(); v = y - y.mean()\nb1 = (u*v).sum() / (u*u).sum()",
        options: [
          "x.mean() - b1 * y.mean()",
          "y.mean() + b1 * x.mean()",
          "y.mean() - b1 * x.mean()",
          "(u*v).mean() - b1"
        ],
        answer: 2,
        explain: "Đường OLS đi qua điểm trung bình (x̄, ȳ) ⇒ b₀ = ȳ − b₁·x̄ = y.mean() - b1 * x.mean()."
      }
    ]
  },

  {
    id: "xp-s1-4",
    slot: 1,
    weekTag: "Tuần 3 · Bẫy cắt trục & Biểu đồ đa biến",
    title: "Đánh giá bẫy cắt trục tung trên biểu đồ cột & Biểu đồ phân tán 3 biến",
    stemHtml: `
      <p><strong>Phần 1:</strong> Tỷ lệ đúng giờ của hai tuyến xe buýt năm nay là 92% (Tuyến 1) và 96% (Tuyến 2). Báo cáo in biểu đồ cột đặt giới hạn trục tung từ 90% đến 98%.</p>
      <p><strong>Phần 2:</strong> Bảng đo 6 bộ xử lý thuộc 3 dòng chip (M1, M2, M3):</p>
      <div class="table-wrap"><table class="ex-tbl">
        <thead><tr><th>Dòng</th><th>Xung nhịp (GHz)</th><th>Điểm hiệu năng</th></tr></thead>
        <tbody>
          <tr><td>M1</td><td>2.0</td><td>400</td></tr>
          <tr><td>M1</td><td>2.4</td><td>460</td></tr>
          <tr><td>M2</td><td>2.8</td><td>520</td></tr>
          <tr><td>M2</td><td>3.2</td><td>580</td></tr>
          <tr><td>M3</td><td>3.6</td><td>700</td></tr>
          <tr><td>M3</td><td>4.0</td><td>780</td></tr>
        </tbody>
      </table></div>
    `,
    parts: [
      {
        letter: "a", pts: 0.5, kind: "essay",
        prompt: "Ở Phần 1, tính chênh lệch thực (điểm %) và tỷ số thực giữa Tuyến 2 và Tuyến 1, sau đó tính tỷ số chiều cao nhìn thấy của hai cột khi cắt đáy tại 90%. Tìm giá trị đáy h < 92 sao cho cột Tuyến 2 nhìn cao gấp 5 lần Tuyến 1.",
        rubric: [
          { text: "Chênh thực = +4 điểm % (tỷ số 96/92 = 24/23); khi cắt đáy 90% chiều cao nhìn thấy là 2 và 6 ⇒ tỷ số gấp 3 lần", pts: 0.25, matchAny: ["24/23", "gấp 3", "6/2", "3 lần"] },
          { text: "Giải (96 − h)/(92 − h) = 5 ⇒ 96 − h = 460 − 5h ⇒ 4h = 364 ⇒ h = 91%", pts: 0.25, matchAny: ["91"] }
        ],
        modelAnswer: "• Thực tế: chênh nhau 96 − 92 = 4 điểm phần trăm, tỷ số 96/92 = 24/23 (chỉ cao hơn ~4.3%).\n• Khi cắt đáy ở 90%: phần cột nhìn thấy là 92 − 90 = 2 và 96 − 90 = 6 ⇒ Tuyến 2 nhìn cao gấp 6/2 = 3 lần Tuyến 1!\n• Để cao gấp 5 lần: (96 − h)/(92 − h) = 5 ⇒ 96 − h = 460 − 5h ⇒ 4h = 364 ⇒ h = 91%."
      },
      {
        letter: "b", pts: 0.5, kind: "essay",
        prompt: "Ở Phần 2, tính tọa độ trung bình (Xung nhịp TB, Điểm TB) của từng dòng chip M1, M2, M3 và nêu đặc tả biểu đồ phân tán thể hiện đủ cả 3 biến (Xung nhịp, Điểm, Dòng chip).",
        rubric: [
          { text: "Tính đúng TB: M1(2.2; 430), M2(3.0; 550), M3(3.8; 740)", pts: 0.25, matchAny: ["430", "550", "740"] },
          { text: "Nêu đúng đặc tả: trục hoành Xung nhịp (GHz), trục tung Điểm, ánh xạ Dòng chip sang màu/ký hiệu kèm chú giải", pts: 0.25, matchAny: ["màu", "ký hiệu", "chú giải", "phân tán", "scatter"] }
        ],
        modelAnswer: "• Tọa độ trung bình: M1 = (2.2 GHz, 430 điểm); M2 = (3.0 GHz, 550 điểm); M3 = (3.8 GHz, 740 điểm).\n• Đặc tả biểu đồ phân tán (Scatter): trục hoành = Xung nhịp (GHz), trục tung = Điểm hiệu năng, ánh xạ biến Dòng chip sang 3 màu/ký hiệu khác nhau (tròn/vuông/tam giác) kèm chú giải."
      },
      {
        letter: "c", pts: 0.4, kind: "essay",
        prompt: "Nếu chỉ giữ lại 3 điểm trung bình của 3 dòng chip và xóa 6 điểm cá thể, nêu 1 câu hỏi cụ thể về biến thiên trong nội bộ dòng M3 không thể trả lời được nữa.",
        rubric: [
          { text: "Nêu rõ mất thông tin độ phân tán/chênh lệch trong dòng M3 (vd biên độ 700–780 = 80 điểm hoặc độ dốc nội nhóm M3)", pts: 0.4, matchAny: ["biến thiên", "phân tán", "700", "780", "80", "chênh lệch"] }
        ],
        modelAnswer: "Khi bỏ 6 điểm gốc chỉ giữ tâm M3(3.8; 740), ta không còn biết mức chênh lệch hiệu năng nội bộ trong dòng M3 (thực tế hai chip M3 chênh nhau 780 − 700 = 80 điểm khi tăng 0.4 GHz) hay khoảng biến thiên của riêng dòng M3."
      },
      {
        letter: "d", pts: 0.3, kind: "mcq",
        prompt: "Có nên nối 6 điểm chip ở Phần 2 thành một đường gấp khúc theo thứ tự hàng trong bảng không?",
        options: [
          "Có, vì cả Xung nhịp và Điểm đều là biến số liên tục",
          "Có, vì đã phân biệt ba dòng chip bằng ba màu khác nhau",
          "Không, vì 6 chip là các cá thể rời rạc thuộc 3 dòng, thứ tự hàng không phải chuỗi thời gian liên tục",
          "Không, trừ khi cắt trục tung bắt đầu từ 400 điểm"
        ],
        answer: 2,
        explain: "Biểu đồ đường chỉ nối các điểm dọc theo một tiến trình liên tục (như thời gian); nối 6 đối tượng rời rạc dễ gây hiểu nhầm thành quỹ đạo biến đổi."
      },
      {
        letter: "e", pts: 0.3, kind: "mcq",
        prompt: "Đoạn lệnh Matplotlib sau vẽ biểu đồ cho Phần 1. Kết quả hiển thị trên hình có đặc điểm nào?",
        code: "plt.bar(['Tuyen 1', 'Tuyen 2'], [92, 96])\nplt.ylim(90, 98)",
        options: [
          "Hai cột hiển thị có chiều cao 2 và 6 đơn vị dù chênh lệch thực chỉ là 4 điểm phần trăm",
          "Hai số liệu gốc bị Matplotlib tự động sửa thành 90 và 98",
          "Tỷ số chiều cao hai cột trên hình đúng bằng 96/92",
          "Biểu đồ tự động chuyển sang thang phần trăm từ 0 đến 100"
        ],
        answer: 0,
        explain: "plt.ylim(90, 98) cắt phần đáy dưới 90 khiến cột 92 hiển thị cao 2 và cột 96 hiển thị cao 6 (tỷ lệ 3:1)."
      }
    ]
  },

  {
    id: "xp-s1-5",
    slot: 1,
    weekTag: "Tuần 2 & 4 · Bảng tần số & Phản ví dụ r = 0",
    title: "Tỷ lệ có điều kiện từ bảng học bổng & Phản ví dụ tương quan tuyến tính r = 0",
    stemHtml: `
      <p><strong>Phần 1:</strong> Kết quả xét chứng chỉ ngoại ngữ của 200 sinh viên thuộc 2 ngành:</p>
      <div class="table-wrap"><table class="ex-tbl">
        <thead><tr><th>Ngành</th><th>Đạt</th><th>Chưa đạt</th></tr></thead>
        <tbody>
          <tr><td>CNTT</td><td>60</td><td>20</td></tr>
          <tr><td>Điện tử</td><td>60</td><td>60</td></tr>
        </tbody>
      </table></div>
      <p><strong>Phần 2:</strong> Cho 5 cặp số liệu: <code>x = (−2, −1, 0, 1, 2)</code> và <code>y = 4 − x²</code>.</p>
    `,
    parts: [
      {
        letter: "a", pts: 0.5, kind: "essay",
        prompt: "Ở Phần 1, bổ sung tổng hàng, tổng cột; tính tỷ lệ Đạt trong từng ngành, tỷ lệ thuộc ngành CNTT trong số sinh viên Đạt, và giải thích vì sao 2 tỷ lệ đó khác mẫu số.",
        rubric: [
          { text: "Tính đúng: CNTT = 60/80 = 75%; Điện tử = 60/120 = 50%; Tổng đạt = 120", pts: 0.25, matchAny: ["75%", "60/80", "50%", "60/120"] },
          { text: "Tỷ lệ CNTT trong số Đạt = 60/120 = 50% (mẫu số là tổng số Đạt = 120, khác tổng ngành CNTT = 80)", pts: 0.25, matchAny: ["60/120", "120", "mẫu số"] }
        ],
        modelAnswer: "• Tổng hàng: CNTT = 80, Điện tử = 120. Tổng cột: Đạt = 120, Chưa đạt = 80, Tổng toàn bảng = 200.\n• Tỷ lệ Đạt theo ngành: CNTT = 60/80 = 75%; Điện tử = 60/120 = 50%.\n• Tỷ lệ thuộc CNTT trong số SV Đạt = 60/120 = 50% (cùng tử số 60 nhưng câu 1 chia cho tổng hàng CNTT = 80, câu 2 chia cho tổng cột Đạt = 120)."
      },
      {
        letter: "b", pts: 0.5, kind: "essay",
        prompt: "Ở Phần 2, lập bảng 5 cặp (x, y), tính trung bình x̄, ȳ, tổng S_xy và hệ số tương quan Pearson r. Viết đường hồi quy tuyến tính OLS của y theo x.",
        rubric: [
          { text: "Lập đúng y = (0, 3, 4, 3, 0), x̄ = 0, ȳ = 2, S_xy = 0 ⇒ r = 0", pts: 0.3, matchAny: ["0, 3, 4", "r = 0", "s_xy = 0", "bằng 0"] },
          { text: "Đường hồi quy OLS nằm ngang: ŷ = 2 (b₁ = 0, b₀ = 2)", pts: 0.2, matchAny: ["ŷ = 2", "y = 2", "b0 = 2", "b1 = 0"] }
        ],
        modelAnswer: "• 5 cặp: (−2, 0), (−1, 3), (0, 4), (1, 3), (2, 0) ⇒ x̄ = 0, ȳ = 10/5 = 2.\n• S_xy = (−2)(−2) + (−1)(1) + 0(2) + 1(1) + 2(−2) = 4 − 1 + 0 + 1 − 4 = 0 ⇒ r = 0!\n• Hệ số góc b₁ = 0, hệ số chặn b₀ = ȳ = 2 ⇒ đường OLS là đường nằm ngang ŷ = 2."
      },
      {
        letter: "c", pts: 0.4, kind: "essay",
        prompt: "Nếu chỉ giữ 3 điểm có x ≥ 0 ở Phần 2: (0,4), (1,3), (2,0), hãy tính S_xy mới và nhận xét dấu của tương quan r trên nhánh này.",
        rubric: [
          { text: "Tính đúng x̄ = 1, ȳ = 7/3, S_xy = (−1)(5/3) + 0 + (1)(−7/3) = −4 ⇒ r < 0 (âm mạnh)", pts: 0.4, matchAny: ["-4", "−4", "âm", "r < 0"] }
        ],
        modelAnswer: "Trên 3 điểm (0,4), (1,3), (2,0): x̄ = 1, ȳ = 7/3.\nS_xy = (0−1)(4 − 7/3) + (1−1)(3 − 7/3) + (2−1)(0 − 7/3) = (−1)(5/3) + 0 + (1)(−7/3) = −12/3 = −4 < 0 ⇒ tương quan tuyến tính âm mạnh trên nhánh x ≥ 0!"
      },
      {
        letter: "d", pts: 0.3, kind: "mcq",
        prompt: "Từ Phần 2, kết luận nào sau đây là ĐÚNG về hệ số tương quan r = 0?",
        options: [
          "Chứng minh chắc chắn x và y hoàn toàn độc lập với nhau",
          "Chỉ cho thấy không có liên hệ tuyến tính toàn mẫu; liên hệ parabol đối xứng vẫn có thể cho r = 0",
          "Đảm bảo mọi phần dư của đường hồi quy OLS đều bằng 0",
          "Chứng tỏ biến y không thay đổi khi x thay đổi"
        ],
        answer: 1,
        explain: "Dạng parabol úp ngược đối xứng làm nhánh tăng (x < 0) và nhánh giảm (x > 0) triệt tiêu nhau hoàn toàn khi tính r."
      },
      {
        letter: "e", pts: 0.3, kind: "mcq",
        prompt: "Với mảng x = np.array([-2, -1, 0, 1, 2]), câu lệnh nào dưới đây trả về đúng giá trị 0.0?",
        code: "x = np.array([-2, -1, 0, 1, 2])\ny = 4 - x**2",
        options: [
          "np.var(y, ddof=1)",
          "y.mean()",
          "np.corrcoef(x, y)[0, 1]",
          "((y - y.mean())**2).sum()"
        ],
        answer: 2,
        explain: "np.corrcoef(x, y)[0, 1] tính hệ số tương quan Pearson giữa x và y = 4 − x²; do đối xứng quanh 0 nên kết quả bằng 0.0."
      }
    ]
  },

  {
    id: "xp-s1-6",
    slot: 1,
    weekTag: "Tuần 4 · Hồi quy với Biến chỉ báo (Dummy)",
    title: "Hồi quy có biến chỉ báo (Mẫu 4.2): So sánh mô hình song song & khớp riêng",
    stemHtml: `
      <p>Cho 4 thiết bị lưu trữ: dung lượng <code>x</code> (đơn vị: TB) và thời gian sao lưu <code>y</code> (đơn vị: giờ). Đặt biến chỉ báo <code>D = 0</code> cho ổ HDD và <code>D = 1</code> cho ổ SSD:</p>
      <div class="table-wrap"><table class="ex-tbl">
        <thead><tr><th>Thiết bị</th><th>x (TB)</th><th>y (giờ)</th><th>Loại ổ (D)</th></tr></thead>
        <tbody>
          <tr><td>I</td><td>1</td><td>4</td><td>HDD (D = 0)</td></tr>
          <tr><td>II</td><td>3</td><td>10</td><td>HDD (D = 0)</td></tr>
          <tr><td>III</td><td>1</td><td>2</td><td>SSD (D = 1)</td></tr>
          <tr><td>IV</td><td>3</td><td>4</td><td>SSD (D = 1)</td></tr>
        </tbody>
      </table></div>
    `,
    parts: [
      {
        letter: "a", pts: 0.5, kind: "essay",
        prompt: "Khớp riêng 1 đường thẳng qua 2 điểm của nhóm HDD và 1 đường thẳng qua 2 điểm của nhóm SSD. Viết gộp cả hai đường vào MỘT phương trình có tương tác ŷ = b₀ + b₁x + b₂D + b₃(x·D).",
        rubric: [
          { text: "Đường HDD (D=0): ŷ = 1 + 3x; đường SSD (D=1): ŷ = 1 + 1x", pts: 0.25, matchAny: ["1 + 3x", "1 + x", "1+3x", "1+x"] },
          { text: "Viết gộp đúng: ŷ = 1 + 3x + 0·D − 2(x·D) = 1 + 3x − 2xD", pts: 0.25, matchAny: ["-2", "−2", "x*d", "xd", "x·d"] }
        ],
        modelAnswer: "• HDD qua (1,4) và (3,10): độ dốc = (10−4)/(3−1) = 3, chặn = 4 − 3(1) = 1 ⇒ ŷ = 1 + 3x.\n• SSD qua (1,2) và (3,4): độ dốc = (4−2)/(3−1) = 1, chặn = 2 − 1(1) = 1 ⇒ ŷ = 1 + x.\n• Gộp thành 1 mô hình có tương tác: ŷ = 1 + 3x + 0·D − 2(x·D) (SSE = 0 vì đi qua đúng cả 4 điểm!)."
      },
      {
        letter: "b", pts: 0.5, kind: "essay",
        prompt: "Xét mô hình song song (không tương tác) ŷ = a + bx + cD. Sử dụng 3 điều kiện chuẩn tắc Σeᵢ = 0, Σxᵢeᵢ = 0, ΣDᵢeᵢ = 0 (hoặc tính nhanh trung bình hai độ dốc) để tìm a, b, c và SSE.",
        rubric: [
          { text: "Tìm đúng b = 2 (trung bình hai độ dốc 3 và 1), a = 3, c = −4 ⇒ ŷ = 3 + 2x − 4D", pts: 0.3, matchAny: ["3 + 2x - 4d", "3 + 2x − 4d", "b = 2", "c = -4", "c = −4"] },
          { text: "Phần dư e = (−1, +1, +1, −1) ⇒ SSE = 1 + 1 + 1 + 1 = 4", pts: 0.2, matchAny: ["sse = 4", "= 4"] }
        ],
        modelAnswer: "• Giải hệ OLS song song: từ ΣDᵢeᵢ = 0 ⇒ (2−a−b−c)+(4−a−3b−c)=0 ⇒ a + 2b + c = 3; từ Σeᵢ = 0 ⇒ a + 2b = 7 (nhóm HDD) ⇒ c = −4! Từ Σxᵢeᵢ = 0 ⇒ b = 2 (trung bình hai độ dốc 3 và 1), a = 3.\n• Phương trình: ŷ = 3 + 2x − 4D. Dự đoán: (5, 9, 1, 5) ⇒ phần dư e = (−1, +1, +1, −1) ⇒ SSE = 4."
      },
      {
        letter: "c", pts: 0.4, kind: "essay",
        prompt: "Giải thích ý nghĩa của hệ số c = −4 trong mô hình song song và nêu lý do vì sao SSE của mô hình song song (= 4) lớn hơn SSE khi khớp riêng (= 0).",
        rubric: [
          { text: "c = −4: cùng dung lượng x, ổ SSD có thời gian sao lưu dự đoán trung bình ít hơn HDD 4 giờ", pts: 0.2, matchAny: ["ít hơn 4", "nhanh hơn 4", "giảm 4", "cùng dung lượng"] },
          { text: "Mô hình song song ép chung 1 độ dốc b = 2 cho cả 2 loại ổ nên linh hoạt kém hơn mô hình khớp riêng (2 độ dốc khác nhau)", pts: 0.2, matchAny: ["ép chung", "ràng buộc", "cùng độ dốc", "song song"] }
        ],
        modelAnswer: "• c = −4 giờ: ở cùng một dung lượng x, thời gian sao lưu dự đoán của SSD thấp hơn HDD trung bình 4 giờ.\n• Mô hình song song áp đặt ràng buộc 2 nhóm phải có CÙNG hệ số góc (b = 2) dù thực tế HDD dốc 3 còn SSD dốc 1, nên không khớp sát được bằng mô hình có tương tác."
      },
      {
        letter: "d", pts: 0.3, kind: "mcq",
        prompt: "Trong mô hình song song ŷ = a + bx + cD, nếu đổi mã hóa thành D' = 1 cho HDD và D' = 0 cho SSD thì bộ hệ số mới nào cho dự đoán giống hệt?",
        options: [
          "Giữ nguyên cả a, b, c như cũ",
          "Hệ số chặn thành a + c, hệ số của x giữ nguyên b, hệ số của D' thành −c",
          "Đổi dấu cả b và c, giữ nguyên a",
          "Hệ số chặn thành a − c, hệ số của D' giữ nguyên c"
        ],
        answer: 1,
        explain: "Vì D = 1 − D', thay vào được a + bx + c(1 − D') = (a + c) + bx − cD' (tức −1 + 2x + 4D')."
      },
      {
        letter: "e", pts: 0.3, kind: "mcq",
        prompt: "Cho a, b, c là nghiệm OLS của mô hình song song. Đoạn mã dưới đây kiểm tra tính chất nào?",
        code: "e = y - (a + b*x + c*D)\nprint((D * e).sum())",
        options: [
          "Tổng bình phương phần dư của cả 4 thiết bị bằng 0",
          "Mọi ổ HDD đều có phần dư riêng bằng 0",
          "Tổng phần dư của riêng nhóm ổ SSD (D = 1) bằng 0",
          "Hai nhóm HDD và SSD có cùng thời gian sao lưu trung bình"
        ],
        answer: 2,
        explain: "D chỉ bằng 1 trên nhóm SSD và 0 trên HDD ⇒ (D * e).sum() là tổng phần dư của riêng nhóm SSD, luôn bằng 0 theo điều kiện cực trị OLS!"
      }
    ]
  },

  // ==========================================================================
  // SLOT 2 (6 BÀI): TUẦN 5–6 — BIẾN CỐ, BAYES & BNN RỜI RẠC (KẾ THỪA ĐỀ UET)
  // ==========================================================================
  {
    id: "xp-s2-1",
    slot: 2,
    weekTag: "Tuần 5 · Kế thừa đề CK2 2025–2026 (Docker / Server)",
    title: "Xác suất có điều kiện & Bayes trong Trung tâm dữ liệu (Linux / Windows / Unix)",
    stemHtml: `
      <p><em>(Kế thừa &amp; chuẩn hóa từ Câu 2 Đề CK2 2025–2026 theo mẫu 5 ý a–e 2026–2027)</em>. Một trung tâm dữ liệu có <strong>100 máy chủ</strong> gồm 50 máy Linux, 30 máy Windows và 20 máy Unix. Trong đó có 45 máy Linux cài Docker, 18 máy Windows cài Docker và 16 máy Unix cài Docker. Chọn ngẫu nhiên 1 máy chủ (đồng khả năng).</p>
    `,
    parts: [
      {
        letter: "a", pts: 0.5, kind: "essay",
        prompt: "Lập bảng tần số liên hợp 3 × 2 (hàng: hệ điều hành; cột: có/không cài Docker, kèm tổng hàng và cột). Tính xác suất máy được chọn có cài Docker.",
        rubric: [
          { text: "Lập đúng bảng: Linux(45,5), Windows(18,12), Unix(16,4); Tổng Docker = 79, Không = 21", pts: 0.3, matchAny: ["79", "21", "45", "18", "16"] },
          { text: "Tính đúng P(Docker) = 79/100 = 0.79", pts: 0.2, matchAny: ["79/100", "0.79"] }
        ],
        modelAnswer: "• Bảng 3×2: Linux: 45 có, 5 không (tổng 50) | Windows: 18 có, 12 không (tổng 30) | Unix: 16 có, 4 không (tổng 20).\n• Tổng cột: Có Docker = 45 + 18 + 16 = 79; Không Docker = 5 + 12 + 4 = 21.\n• Xác suất toàn phần P(Docker) = 79 / 100 = 0.79."
      },
      {
        letter: "b", pts: 0.5, kind: "essay",
        prompt: "Biết máy chủ được chọn có cài Docker, tính xác suất đó là máy Unix. Sau đó, biết máy chủ KHÔNG phải Unix và CÓ cài Docker, tính xác suất đó là máy Linux.",
        rubric: [
          { text: "P(Unix | Docker) = 16 / 79", pts: 0.25, matchAny: ["16/79"] },
          { text: "P(Linux | Không Unix ∩ Docker) = 45 / (45 + 18) = 45 / 63 = 5/7", pts: 0.25, matchAny: ["45/63", "5/7"] }
        ],
        modelAnswer: "• P(Unix | Docker) = 16 / 79 (giữ nguyên phân số!).\n• Biến cố 'Không phải Unix và có cài Docker' gồm 45 máy Linux + 18 máy Windows = 63 máy ⇒ P(Linux | Không Unix ∩ Docker) = 45 / 63 = 5 / 7."
      },
      {
        letter: "c", pts: 0.4, kind: "essay",
        prompt: "Kiểm tra xem hai biến cố L ('máy là Linux') và D ('máy cài Docker') có độc lập và có xung khắc với nhau không. Giải thích rõ bằng công thức xác suất.",
        rubric: [
          { text: "Không xung khắc vì P(L ∩ D) = 45/100 = 0.45 > 0", pts: 0.2, matchAny: ["không xung khắc", "0.45", "45/100"] },
          { text: "Không độc lập vì P(L)·P(D) = 0.5 × 0.79 = 0.395 ≠ 0.45 (hoặc P(D|L) = 0.90 ≠ P(D) = 0.79)", pts: 0.2, matchAny: ["không độc lập", "0.395", "0.9"] }
        ],
        modelAnswer: "• P(L ∩ D) = 45/100 = 0.45 ≠ 0 ⇒ L và D KHÔNG xung khắc.\n• P(L) = 0.50, P(D) = 0.79 ⇒ P(L)·P(D) = 0.395 ≠ 0.45 = P(L ∩ D) ⇒ L và D KHÔNG độc lập (máy Linux có tỷ lệ cài Docker tới 90%, cao hơn mức chung 79%)."
      },
      {
        letter: "d", pts: 0.3, kind: "mcq",
        prompt: "Trong trung tâm dữ liệu trên, tỷ lệ cài Docker của máy Linux là 90% và máy Unix là 80%, nhưng tại sao khi biết một máy cài Docker thì xác suất là Linux (45/79) lại cao gần gấp 3 lần Unix (16/79)?",
        options: [
          "Vì số lượng máy Linux ban đầu nhiều gấp 2.5 lần máy Unix (50 so với 20) kết hợp tỷ lệ cài cao hơn",
          "Vì máy Linux và máy Unix là hai biến cố độc lập nhau",
          "Vì tổng xác suất hậu nghiệm của Linux và Unix bắt buộc bằng 1",
          "Vì tỷ lệ cài Docker ở máy Windows bằng 0%"
        ],
        answer: 0,
        explain: "Theo Bayes, xác suất hậu nghiệm tỷ lệ với tích (tỷ trọng nền × xác suất điều kiện): Linux có cả tỷ trọng lớn (50%) lẫn tỷ lệ cài cao (90%)."
      },
      {
        letter: "e", pts: 0.3, kind: "mcq",
        prompt: "Mảng os chứa tên HĐH ('Linux','Windows','Unix') và docker là mảng Boolean (True nếu cài Docker) của cả 100 máy. Lệnh dưới đây in giá trị nào?",
        code: "mask = (os != 'Unix') & docker\nprint((os[mask] == 'Linux').mean())",
        options: ["45/100", "45/79", "45/63", "45/50"],
        answer: 2,
        explain: "mask lọc đúng 63 máy không phải Unix và có cài Docker; trong 63 máy đó có 45 máy Linux ⇒ .mean() = 45/63 = 5/7."
      }
    ]
  },

  {
    id: "xp-s2-2",
    slot: 2,
    weekTag: "Tuần 6 · Kế thừa đề CK1 2025–2026 (Poisson & Siêu bội)",
    title: "Phân phối Siêu bội (Rút không hoàn lại) & Phân phối Poisson có điều kiện",
    stemHtml: `
      <p><strong>Phần 1 (Kế thừa CK2 2025–2026):</strong> Một hộp có 10 bi đỏ, 6 bi xanh và 4 bi vàng (tổng 20 bi). Lấy ngẫu nhiên <strong>4 bi không hoàn lại</strong>.</p>
      <p><strong>Phần 2 (Kế thừa CK2 2025–2026 &amp; Mẫu 6.3):</strong> Số lỗi phần mềm xuất hiện trong 1 giờ tuân theo phân phối Poisson với tốc độ trung bình <code>λ = 0.6 lỗi/giờ</code>. Xét khoảng thời gian <strong>5 giờ liên tiếp</strong> (gọi X là số lỗi trong 5 giờ).</p>
    `,
    parts: [
      {
        letter: "a", pts: 0.5, kind: "essay",
        prompt: "Ở Phần 1, gọi R là số bi đỏ trong 4 bi rút ra. Xác định phân phối của R và tính xác suất rút được đúng 2 bi đỏ (giữ dạng tổ hợp hoặc phân số tối giản) và xác suất có ít nhất 1 bi vàng.",
        rubric: [
          { text: "Nhận diện Siêu bội Hypergeom(N=20, K=10, n=4) và P(R=2) = C(10,2)·C(10,2)/C(20,4) = 2025/4845 = 135/323", pts: 0.25, matchAny: ["siêu bội", "hypergeom", "c(10,2)", "2025/4845", "135/323"] },
          { text: "P(ít nhất 1 vàng) = 1 − C(16,4)/C(20,4) = 1 − 1820/4845 = 3025/4845 = 605/969", pts: 0.25, matchAny: ["c(16,4)", "1820", "605/969", "3025/4845"] }
        ],
        modelAnswer: "• R ~ Hypergeom(N=20, K=10, n=4).\n• P(R = 2) = [C(10,2) × C(10,2)] / C(20,4) = (45 × 45) / 4845 = 2025/4845 = 135/323.\n• Biến cố bù 'không có bi vàng' rút 4 bi từ 16 bi còn lại: P(≥ 1 vàng) = 1 − C(16,4)/C(20,4) = 1 − 1820/4845 = 605/969."
      },
      {
        letter: "b", pts: 0.5, kind: "essay",
        prompt: "Ở Phần 2, xác định phân phối và tham số của X (số lỗi trong 5 giờ). Tính P(X = 0), P(X = 2) và P(X ≥ 2) theo e⁻³.",
        rubric: [
          { text: "X ~ Poisson(λ = 5 × 0.6 = 3)", pts: 0.2, matchAny: ["poisson(3)", "λ = 3", "lambda = 3", "3"] },
          { text: "P(X=0)=e⁻³, P(X=2)=(9/2)e⁻³, P(X≥2) = 1 − 4e⁻³", pts: 0.3, matchAny: ["e^-3", "e⁻³", "9/2", "4e"] }
        ],
        modelAnswer: "• Tốc độ trong 5 giờ: λ₅ = 5 × 0.6 = 3 ⇒ X ~ Poisson(3).\n• P(X = 0) = e⁻³; P(X = 1) = 3e⁻³; P(X = 2) = (3²/2!)e⁻³ = (9/2)e⁻³.\n• P(X ≥ 2) = 1 − P(X=0) − P(X=1) = 1 − 4e⁻³."
      },
      {
        letter: "c", pts: 0.4, kind: "essay",
        prompt: "Tính xác suất có điều kiện P(X = 2 | X ≥ 1) và P(X = 2 | X ≥ 2) theo e⁻³; giải thích vì sao P(X = 2 | X ≥ 2) lớn hơn.",
        rubric: [
          { text: "P(X=2|X≥1) = (9/2)e⁻³/(1−e⁻³) và P(X=2|X≥2) = (9/2)e⁻³/(1−4e⁻³)", pts: 0.25, matchAny: ["1-e", "1−e", "1-4e", "1−4e"] },
          { text: "Cùng tử số nhưng mẫu số 1−4e⁻³ nhỏ hơn 1−e⁻³ do loại thêm trường hợp X = 1", pts: 0.15, matchAny: ["mẫu số nhỏ hơn", "loại x=1", "nhỏ hơn"] }
        ],
        modelAnswer: "• P(X = 2 | X ≥ 1) = [(9/2)e⁻³] / (1 − e⁻³).\n• P(X = 2 | X ≥ 2) = [(9/2)e⁻³] / (1 − 4e⁻³).\n• Hai phân số có cùng tử số nhưng 0 < 1 − 4e⁻³ < 1 − e⁻³ nên P(X = 2 | X ≥ 2) lớn hơn (không gian điều kiện thu hẹp lại)."
      },
      {
        letter: "d", pts: 0.3, kind: "mcq",
        prompt: "Ở Phần 1, nếu đổi từ lấy KHÔNG hoàn lại sang lấy CÓ hoàn lại (sau mỗi lần rút bỏ bi lại rồi trộn đều), phân phối của số bi đỏ R đổi thành gì?",
        options: [
          "Poisson(λ = 2)",
          "Binomial(n = 4, p = 0.5)",
          "Uniform(0, 4)",
          "Giữ nguyên Hypergeometric(20, 10, 4)"
        ],
        answer: 1,
        explain: "Rút có hoàn lại biến 4 lượt rút thành độc lập với xác suất đỏ không đổi p = 10/20 = 0.5 ⇒ R ~ Bin(4, 0.5)."
      },
      {
        letter: "e", pts: 0.3, kind: "mcq",
        prompt: "Trong SciPy, lệnh nào tính đúng xác suất rút được đúng 2 bi đỏ ở Phần 1 (hộp 20 bi gồm 10 bi đỏ, rút 4 bi không hoàn lại)?",
        code: "from scipy.stats import hypergeom, binom",
        options: [
          "binom.pmf(2, 4, 0.5)",
          "hypergeom.cdf(2, 20, 10, 4)",
          "hypergeom.pmf(2, 20, 10, 4)",
          "hypergeom.sf(2, 20, 10, 4)"
        ],
        answer: 2,
        explain: "hypergeom.pmf(k=2, M=20, n=10, N=4) tính đúng P(R = 2) khi lấy không hoàn lại."
      }
    ]
  },

  {
    id: "xp-s2-3",
    slot: 2,
    weekTag: "Tuần 5 · Kế thừa đề CK1 2024–2025 (Bayes 3 máy chủ)",
    title: "Xác suất toàn phần & Bayes hệ thống 3 máy chủ (kế thừa CK1 2024–2025)",
    stemHtml: `
      <p><em>(Kế thừa Câu 3 Đề CK1 2024–2025 và chuyển thành số liệu gọn tính tay theo chuẩn 2026–2027)</em>. Một trung tâm dữ liệu có 3 máy chủ xử lý mọi yêu cầu gửi đến: Máy 1 xử lý <strong>40%</strong> yêu cầu, Máy 2 xử lý <strong>35%</strong> và Máy 3 xử lý <strong>25%</strong>. Xác suất xử lý <em>bị lỗi</em> của Máy 1, 2, 3 lần lượt là <strong>2%</strong>, <strong>4%</strong> và <strong>8%</strong>.</p>
    `,
    parts: [
      {
        letter: "a", pts: 0.5, kind: "essay",
        prompt: "Nêu ba biến cố xung khắc tạo thành hệ đầy đủ và tính xác suất một yêu cầu ngẫu nhiên bị xử lý LỖI (P(F)) và xử lý THÀNH CÔNG (P(Fᶜ)).",
        rubric: [
          { text: "Tính đúng 3 tích: 0.4×0.02 = 0.008; 0.35×0.04 = 0.014; 0.25×0.08 = 0.020", pts: 0.3, matchAny: ["0.008", "0.014", "0.02", "0.020"] },
          { text: "P(F) = 0.042 (4.2%) và P(Fᶜ) = 0.958 (95.8%)", pts: 0.2, matchAny: ["0.042", "0.958", "42/1000", "21/500"] }
        ],
        modelAnswer: "• Ba biến cố xung khắc đầy đủ: M₁, M₂, M₃ (yêu cầu do Máy 1, 2, 3 xử lý).\n• P(F) = 0.40×0.02 + 0.35×0.04 + 0.25×0.08 = 0.008 + 0.014 + 0.020 = 0.042 (4.2%).\n• P(Fᶜ) = 1 − 0.042 = 0.958 (95.8%)."
      },
      {
        letter: "b", pts: 0.5, kind: "essay",
        prompt: "Biết một yêu cầu bị LỖI, tính xác suất yêu cầu đó do Máy 3 xử lý P(M₃ | F) và xác suất yêu cầu đó do Máy 2 hoặc Máy 3 xử lý P(M₂ ∪ M₃ | F) (giữ phân số tối giản).",
        rubric: [
          { text: "P(M₃ | F) = 0.020 / 0.042 = 20/42 = 10/21", pts: 0.25, matchAny: ["10/21", "20/42"] },
          { text: "P(M₂ ∪ M₃ | F) = (0.014 + 0.020) / 0.042 = 34/42 = 17/21", pts: 0.25, matchAny: ["17/21", "34/42"] }
        ],
        modelAnswer: "• P(M₃ | F) = 0.020 / 0.042 = 20/42 = 10/21 (≈ 47.6%).\n• Vì M₂ và M₃ xung khắc: P(M₂ ∪ M₃ | F) = (0.014 + 0.020) / 0.042 = 34/42 = 17/21 (≈ 81.0%)."
      },
      {
        letter: "c", pts: 0.4, kind: "essay",
        prompt: "Biết yêu cầu xử lý THÀNH CÔNG, so sánh xem máy nào có xác suất hậu nghiệm P(Mᵢ | Fᶜ) lớn nhất. Giải thích vì sao ta chỉ cần so sánh các tử số P(Mᵢ)·P(Fᶜ | Mᵢ).",
        rubric: [
          { text: "Tính 3 tử số: M₁ = 0.392, M₂ = 0.336, M₃ = 0.230 ⇒ Máy 1 lớn nhất (392/958)", pts: 0.25, matchAny: ["0.392", "máy 1", "392"] },
          { text: "Vì cả 3 xác suất hậu nghiệm chia cho CÙNG một mẫu số dương P(Fᶜ) = 0.958", pts: 0.15, matchAny: ["cùng mẫu số", "mẫu số chung"] }
        ],
        modelAnswer: "• Ba tử số P(Mᵢ)P(Fᶜ|Mᵢ): Máy 1 = 0.40×0.98 = 0.392; Máy 2 = 0.35×0.96 = 0.336; Máy 3 = 0.25×0.92 = 0.230.\n• Vì 3 biểu thức Bayes dùng chung một mẫu số dương P(Fᶜ) = 0.958, chỉ cần so tử số ⇒ Máy 1 lớn nhất (392/958)."
      },
      {
        letter: "d", pts: 0.3, kind: "mcq",
        prompt: "Dù Máy 3 nhận ít yêu cầu nhất (25%), vì sao nó lại đóng góp phần lớn nhất vào tổng số yêu cầu lỗi (10/21)?",
        options: [
          "Vì xác suất hậu nghiệm chỉ phụ thuộc tỷ lệ lỗi, bỏ qua tỷ trọng yêu cầu",
          "Vì tích (tỷ trọng × tỷ lệ lỗi) của Máy 3 bằng 0.020, lớn nhất trong ba máy",
          "Vì Máy 1 và Máy 2 luôn hoạt động độc lập còn Máy 3 thì không",
          "Vì tỷ lệ lỗi của Máy 3 vượt quá 50%"
        ],
        answer: 1,
        explain: "Đóng góp lỗi của từng máy bằng tích P(Mᵢ)·P(F|Mᵢ): Máy 3 đạt 0.25×0.08 = 0.020, cao hơn cả Máy 1 (0.008) lẫn Máy 2 (0.014)."
      },
      {
        letter: "e", pts: 0.3, kind: "mcq",
        prompt: "Cho p là mảng tỷ trọng 3 máy và q là mảng xác suất lỗi tương ứng. Biểu thức cuối tính xác suất nào?",
        code: "p = np.array([0.40, 0.35, 0.25])\nq = np.array([0.02, 0.04, 0.08])\nw = p * q\nprint((w[1] + w[2]) / w.sum())",
        options: [
          "P(F) — xác suất yêu cầu bị lỗi",
          "P(M₂ ∪ M₃ | F) — biết lỗi, xác suất thuộc Máy 2 hoặc Máy 3",
          "P(F | M₂ ∪ M₃)",
          "P(M₁ | F)"
        ],
        answer: 1,
        explain: "w[1]+w[2] = P((M₂∪M₃) ∩ F) và w.sum() = P(F) ⇒ thương số chính là P(M₂ ∪ M₃ | F) = 17/21."
      }
    ]
  },

  {
    id: "xp-s2-4",
    slot: 2,
    weekTag: "Tuần 5 · Có tham số ngày sinh d (Mẫu 5.3)",
    title: "Bayes 3 nguồn cấu hình với tham số ngày sinh d (Chuẩn Mẫu 5.3)",
    stemHtml: `
      <p>Kho có <strong>20 phiếu cấu hình</strong> (với <code>d ∈ {0..9}</code> là chữ số hàng đơn vị ngày sinh). Chọn ngẫu nhiên 1 phiếu rồi kiểm tra 1 linh kiện theo nguồn ghi trên phiếu:</p>
      <div class="table-wrap"><table class="ex-tbl">
        <thead><tr><th>Nguồn</th><th>Số phiếu</th><th>Xác suất phát hiện lỗi</th></tr></thead>
        <tbody>
          <tr><td>A</td><td>d + 1</td><td>1/2</td></tr>
          <tr><td>B</td><td>9</td><td>1/3</td></tr>
          <tr><td>C</td><td>10 − d</td><td>1/4</td></tr>
        </tbody>
      </table></div>
    `,
    usesD: true,
    parts: [
      {
        letter: "a", pts: 0.5, kind: "essay",
        prompt: "Lập biểu thức xác suất của 3 biến cố xung khắc (A∩F), (B∩F), (C∩F) và xác suất toàn phần P(F) theo d (trước khi thay số).",
        rubric: [
          { text: "P(A∩F) = (d+1)/40, P(B∩F) = 9/60 = 3/20, P(C∩F) = (10−d)/80", pts: 0.25, matchAny: ["(d+1)/40", "3/20", "(10-d)/80", "(10−d)/80"] },
          { text: "P(F) = [2(d+1) + 12 + (10−d)] / 80 = (d + 24) / 80", pts: 0.25, matchAny: ["(d+24)/80", "(d + 24)/80", "d+24"] }
        ],
        modelAnswer: "• Tổng số phiếu = (d+1) + 9 + (10−d) = 20.\n• P(A∩F) = [(d+1)/20]·(1/2) = (d+1)/40; P(B∩F) = (9/20)·(1/3) = 3/20 = 12/80; P(C∩F) = [(10−d)/20]·(1/4) = (10−d)/80.\n• P(F) = [2(d+1) + 12 + (10−d)] / 80 = (d + 24) / 80."
      },
      {
        letter: "b", pts: 0.5, kind: "essay",
        prompt: "Tính xác suất hậu nghiệm P(A | F) theo d, rồi thay giá trị d của bạn (ví dụ d = 4) để ra phân số tối giản.",
        rubric: [
          { text: "Công thức chuẩn theo d: P(A | F) = 2(d + 1) / (d + 24)", pts: 0.3, matchAny: ["2(d+1)/(d+24)", "2(d + 1)", "d + 24"] },
          { text: "Thay đúng số d của thí sinh (vd d=4 ⇒ 10/28 = 5/14)", pts: 0.2, matchAny: ["/", "d ="] }
        ],
        modelAnswer: "• P(A | F) = P(A∩F) / P(F) = [(d+1)/40] / [(d+24)/80] = 2(d + 1) / (d + 24).\n• Ví dụ với d = 4: P(F) = 28/80 = 7/20; P(A | F) = 10/28 = 5/14."
      },
      {
        letter: "c", pts: 0.4, kind: "essay",
        prompt: "Tìm tất cả các chữ số nguyên d ∈ {0..9} sao cho P(A | F) > P(C | F). Giải thích vì sao có thể so sánh trực tiếp hai tử số.",
        rubric: [
          { text: "Vì cùng mẫu số P(F) > 0, so trực tiếp 2(d+1) > 10 − d ⇒ 3d > 8 ⇒ d ≥ 3", pts: 0.25, matchAny: ["3d > 8", "d >= 3", "d ≥ 3", "3, 4"] },
          { text: "Kết luận đúng tập d ∈ {3, 4, 5, 6, 7, 8, 9}", pts: 0.15, matchAny: ["3", "9"] }
        ],
        modelAnswer: "Do cùng mẫu số dương P(F), P(A|F) > P(C|F) ⇔ P(A∩F) > P(C∩F) ⇔ 2(d+1)/80 > (10−d)/80 ⇔ 2d + 2 > 10 − d ⇔ 3d > 8 ⇔ d ∈ {3, 4, 5, 6, 7, 8, 9}."
      },
      {
        letter: "d", pts: 0.3, kind: "mcq",
        prompt: "Nếu tăng d từ 1 lên 8 (giữ tổng 20 phiếu), đại lượng nào sau đây CHẮC CHẮN tăng lên?",
        options: [
          "Xác suất lỗi riêng của Nguồn A (tăng lên trên 1/2)",
          "Xác suất toàn phần P(F) và xác suất hậu nghiệm P(A | F)",
          "Số phiếu của Nguồn B",
          "Xác suất hậu nghiệm P(C | F)"
        ],
        answer: 1,
        explain: "Khi d tăng, ta chuyển phiếu từ Nguồn C (lỗi 1/4) sang Nguồn A (lỗi 1/2 cao hơn) ⇒ cả P(F) = (d+24)/80 lẫn P(A|F) đều tăng."
      },
      {
        letter: "e", pts: 0.3, kind: "mcq",
        prompt: "Cho d = 4, p = np.array([5, 9, 6])/20 và q = np.array([1/2, 1/3, 1/4]). Đoạn mã sau in ra giá trị nào?",
        code: "w = p * q\nprint(round(w.sum(), 2))",
        options: ["0.50", "0.35", "0.36", "0.14"],
        answer: 1,
        explain: "w.sum() tính P(F) = (4 + 24)/80 = 28/80 = 0.35."
      }
    ]
  },

  {
    id: "xp-s2-5",
    slot: 2,
    weekTag: "Tuần 6 · Bảng PMF/CDF & Nhị thức vs Siêu bội",
    title: "Hàm khối xác suất M = max(2 xúc xắc) & So sánh Nhị thức – Siêu bội",
    stemHtml: `
      <p><strong>Phần 1 (Mẫu 6.1):</strong> Gieo hai xúc xắc 6 mặt cân đối độc lập; gọi <code>M</code> là giá trị lớn nhất của hai mặt.</p>
      <p><strong>Phần 2:</strong> Một lô 10 linh kiện có đúng 3 linh kiện lỗi. Chọn kiểm tra 3 linh kiện theo 2 cách: Cách 1 (có hoàn lại), Cách 2 (không hoàn lại).</p>
    `,
    parts: [
      {
        letter: "a", pts: 0.5, kind: "essay",
        prompt: "Ở Phần 1, lập bảng hàm phân phối tích lũy F_M(k) = P(M ≤ k) và hàm khối xác suất P(M = k) cho k = 1..6. Kiểm tra tổng xác suất bằng 1.",
        rubric: [
          { text: "F_M(k) = k²/36 (1/36, 4/36, 9/36, 16/36, 25/36, 36/36)", pts: 0.25, matchAny: ["k²/36", "k^2/36", "9/36", "25/36"] },
          { text: "P(M=k) = (2k−1)/36: 1/36, 3/36, 5/36, 7/36, 9/36, 11/36 (tổng = 36/36 = 1)", pts: 0.25, matchAny: ["3/36", "5/36", "11/36"] }
        ],
        modelAnswer: "• M ≤ k ⇔ cả hai xúc xắc ≤ k ⇒ có k² cặp ⇒ F_M(k) = k² / 36.\n• P(M = k) = F_M(k) − F_M(k−1) = (2k − 1)/36 ⇒ lần lượt là: 1/36, 3/36, 5/36, 7/36, 9/36, 11/36 (tổng = 36/36 = 1 ✓)."
      },
      {
        letter: "b", pts: 0.5, kind: "essay",
        prompt: "Ở Phần 1, tính P(2 < M ≤ 5) và P(M = 5 | M ≤ 5).",
        rubric: [
          { text: "P(2 < M ≤ 5) = F_M(5) − F_M(2) = 25/36 − 4/36 = 21/36 = 7/12", pts: 0.25, matchAny: ["21/36", "7/12"] },
          { text: "P(M = 5 | M ≤ 5) = (9/36) / (25/36) = 9/25", pts: 0.25, matchAny: ["9/25"] }
        ],
        modelAnswer: "• P(2 < M ≤ 5) = P(M ∈ {3, 4, 5}) = F_M(5) − F_M(2) = 25/36 − 4/36 = 21/36 = 7/12.\n• P(M = 5 | M ≤ 5) = P(M = 5) / P(M ≤ 5) = (9/36) / (25/36) = 9/25."
      },
      {
        letter: "c", pts: 0.4, kind: "essay",
        prompt: "Ở Phần 2, xác định phân phối số linh kiện lỗi X cho từng cách và tính P(X = 1) ở cả 2 cách (giữ phân số/tổ hợp).",
        rubric: [
          { text: "Cách 1: X ~ Bin(3, 0.3) ⇒ P(X=1) = 3 × 0.3 × 0.7² = 0.441 (441/1000)", pts: 0.2, matchAny: ["bin(3", "0.441", "441/1000"] },
          { text: "Cách 2: X ~ Hypergeom(10, 3, 3) ⇒ P(X=1) = C(3,1)C(7,2)/C(10,3) = 63/120 = 21/40 = 0.525", pts: 0.2, matchAny: ["63/120", "21/40", "0.525"] }
        ],
        modelAnswer: "• Cách 1 (có hoàn lại): X ~ Bin(n=3, p=0.3) ⇒ P(X=1) = C(3,1)·(0.3)¹·(0.7)² = 3×0.3×0.49 = 0.441.\n• Cách 2 (không hoàn lại): X ~ Hypergeom(N=10, K=3, n=3) ⇒ P(X=1) = C(3,1)C(7,2)/C(10,3) = (3×21)/120 = 63/120 = 21/40 = 0.525."
      },
      {
        letter: "d", pts: 0.3, kind: "mcq",
        prompt: "Ở Phần 1, vì sao P(M = 6) = 11/36 lớn gấp 11 lần P(M = 1) = 1/36 dù mỗi xúc xắc hoàn toàn cân đối?",
        options: [
          "Vì hai xúc xắc có sự phụ thuộc mạnh với nhau",
          "Vì số cặp có thứ tự tạo ra max = 6 nhiều hơn hẳn (11 cặp so với duy nhất 1 cặp (1,1))",
          "Vì mặt 6 nặng hơn mặt 1 trên xúc xắc",
          "Vì hàm CDF của biến rời rạc phải là hàm tuyến tính"
        ],
        answer: 1,
        explain: "36 cặp đồng khả năng, nhưng chỉ có 1 cặp cho M=1 là (1,1), còn tới 11 cặp có ít nhất một mặt 6!"
      },
      {
        letter: "e", pts: 0.3, kind: "mcq",
        prompt: "Đoạn mã Python liệt kê hai xúc xắc sau lưu giá trị nào vào biến p?",
        code: "p = sum(2 < max(i, j) <= 5 for i in range(1, 7) for j in range(1, 7)) / 36",
        options: ["9/36", "21/36", "25/36", "16/36"],
        answer: 1,
        explain: "Đếm số cặp có max ∈ {3, 4, 5}: 5 + 7 + 9 = 21 cặp ⇒ 21/36 = 7/12."
      }
    ]
  },

  {
    id: "xp-s2-6",
    slot: 2,
    weekTag: "Tuần 5–6 · Kế thừa CK1 2025–2026 (Bayes kết hợp Nhị thức)",
    title: "Bayes kết hợp Nhị thức: Hộp 5 linh kiện từ hai nguồn (Kế thừa CK1 2025–2026)",
    stemHtml: `
      <p><em>(Kế thừa Câu 3 Đề CK1 2025–2026 Ca 2, chỉnh số liệu tính tay không máy tính)</em>. Kho linh kiện nhập từ 2 nguồn: <strong>Nguồn I</strong> chiếm <strong>40%</strong> tổng số hộp (mỗi linh kiện độc lập có xác suất lỗi <strong>1/4</strong>), <strong>Nguồn II</strong> chiếm <strong>60%</strong> tổng số hộp (mỗi linh kiện độc lập có xác suất lỗi <strong>1/2</strong>). Lấy ngẫu nhiên 1 hộp gồm <strong>2 linh kiện</strong> cùng nguồn.</p>
    `,
    parts: [
      {
        letter: "a", pts: 0.5, kind: "essay",
        prompt: "Với từng nguồn, gọi K là số linh kiện lỗi trong hộp 2 linh kiện. Tính xác suất P(K = 1 | Nguồn I) và P(K = 1 | Nguồn II).",
        rubric: [
          { text: "Nguồn I: K ~ Bin(2, 1/4) ⇒ P(K=1|I) = 2·(1/4)·(3/4) = 6/16 = 3/8", pts: 0.25, matchAny: ["3/8", "6/16", "0.375"] },
          { text: "Nguồn II: K ~ Bin(2, 1/2) ⇒ P(K=1|II) = 2·(1/2)·(1/2) = 1/2", pts: 0.25, matchAny: ["1/2", "0.5"] }
        ],
        modelAnswer: "• Nếu từ Nguồn I: K ~ Bin(2, 1/4) ⇒ P(K = 1 | I) = C(2,1)(1/4)(3/4) = 3/8.\n• Nếu từ Nguồn II: K ~ Bin(2, 1/2) ⇒ P(K = 1 | II) = C(2,1)(1/2)(1/2) = 1/2."
      },
      {
        letter: "b", pts: 0.5, kind: "essay",
        prompt: "Tính xác suất toàn phần hộp lấy ra có đúng 1 linh kiện lỗi P(K = 1), sau đó dùng Bayes tính xác suất hộp đó thuộc Nguồn I: P(I | K = 1).",
        rubric: [
          { text: "P(K=1) = (2/5)(3/8) + (3/5)(1/2) = 3/20 + 6/20 = 9/20 = 0.45", pts: 0.25, matchAny: ["9/20", "0.45"] },
          { text: "P(I | K=1) = (3/20) / (9/20) = 1/3", pts: 0.25, matchAny: ["1/3"] }
        ],
        modelAnswer: "• P(K = 1) = 0.4×(3/8) + 0.6×(1/2) = 3/20 + 6/20 = 9/20 = 0.45.\n• P(I | K = 1) = (3/20) / (9/20) = 1/3 (và P(II | K = 1) = 2/3)."
      },
      {
        letter: "c", pts: 0.4, kind: "essay",
        prompt: "Nếu mở hộp thấy CẢ 2 linh kiện đều TỐT (K = 0), xác suất hộp thuộc Nguồn I tăng lên hay giảm đi so với mức ban đầu 40%? Tính chính xác P(I | K = 0) để chứng minh.",
        rubric: [
          { text: "P(K=0|I) = 9/16, P(K=0|II) = 1/4 ⇒ P(I∩K=0) = 9/40, P(II∩K=0) = 6/40", pts: 0.2, matchAny: ["9/16", "9/40", "6/40"] },
          { text: "P(I | K=0) = 9/15 = 3/5 = 60% > 40% ⇒ tăng lên (vì Nguồn I ít lỗi hơn!)", pts: 0.2, matchAny: ["3/5", "60%", "9/15", "tăng"] }
        ],
        modelAnswer: "• P(K=0|I) = (3/4)² = 9/16; P(K=0|II) = (1/2)² = 1/4.\n• P(I∩K=0) = (2/5)(9/16) = 9/40; P(II∩K=0) = (3/5)(1/4) = 6/40.\n• P(I | K=0) = 9 / (9 + 6) = 9/15 = 3/5 = 60% > 40% ⇒ tăng mạnh vì thấy hộp tốt củng cố niềm tin vào nguồn ít lỗi hơn!"
      },
      {
        letter: "d", pts: 0.3, kind: "mcq",
        prompt: "Khi biết hộp lấy ra có 2 linh kiện lỗi (K = 2), nhận định nào ĐÚNG về xác suất hậu nghiệm của Nguồn I so với mức tiên nghiệm 40%?",
        options: [
          "Tăng lên trên 40% vì Nguồn I có chất lượng tốt hơn",
          "Giảm xuống dưới 40% vì Nguồn II dễ sinh ra 2 lỗi cùng lúc hơn (1/4 so với 1/16)",
          "Luôn giữ nguyên đúng 40% vì nguồn được chọn trước khi mở hộp",
          "Bằng 0% vì Nguồn I không thể có 2 linh kiện cùng lỗi"
        ],
        answer: 1,
        explain: "P(K=2|I) = 1/16 nhỏ hơn gấp 4 lần P(K=2|II) = 1/4 nên quan sát thấy 2 lỗi kéo xác suất Nguồn I tụt mạnh (chỉ còn 1/7 ≈ 14.3%)."
      },
      {
        letter: "e", pts: 0.3, kind: "mcq",
        prompt: "Biểu thức SciPy dưới đây tính đại lượng nào trong bài toán trên?",
        code: "a = 0.4 * binom.pmf(1, 2, 0.25)\nb = 0.6 * binom.pmf(1, 2, 0.50)\nprint(a / (a + b))",
        options: [
          "P(K = 1) — xác suất hộp có đúng 1 lỗi",
          "P(Nguồn I | K = 1) = 1/3",
          "P(K = 1 | Nguồn I) = 3/8",
          "P(Nguồn II | K = 1) = 2/3"
        ],
        answer: 1,
        explain: "a = P(I ∩ K=1), b = P(II ∩ K=1) ⇒ a/(a+b) tính đúng xác suất hậu nghiệm P(Nguồn I | K = 1) = 1/3."
      }
    ]
  },
  // ==========================================================================
  // SLOT 3 (6 BÀI): TUẦN 7–8 — BNN LIÊN TỤC, ĐỀU/CHUẨN, LỢI NHUẬN, CHEBYSHEV, CLT
  // ==========================================================================
  {
    id: "xp-s3-1",
    slot: 3,
    weekTag: "Tuần 7 · BNN liên tục & CLT (Mẫu 7.1 + CLT)",
    title: "Hàm mật độ liên tục f(x) = c·x trên [0, 2], Trung vị & Xấp xỉ CLT",
    stemHtml: `
      <p>Thời gian phản hồi chuẩn hóa <code>X</code> của một mô-đun có hàm mật độ <code>f(x) = c·x</code> trên đoạn <code>[0, 2]</code> và bằng 0 ở ngoài đoạn này.</p>
    `,
    parts: [
      {
        letter: "a", pts: 0.5, kind: "essay",
        prompt: "Tìm hằng số c để f(x) là hàm mật độ hợp lệ. Viết hàm phân phối tích lũy F(x) cho MỌI x ∈ ℝ (gồm cả x < 0 và x > 2).",
        rubric: [
          { text: "∫₀² cx dx = 2c = 1 ⇒ c = 1/2", pts: 0.25, matchAny: ["1/2", "0.5"] },
          { text: "F(x) = 0 (x < 0); x²/4 (0 ≤ x ≤ 2); 1 (x > 2)", pts: 0.25, matchAny: ["x²/4", "x^2/4", "x > 2"] }
        ],
        modelAnswer: "• ∫₀² c·x dx = c·[x²/2]₀² = 2c = 1 ⇒ c = 1/2.\n• F(x) = 0 khi x < 0; F(x) = ∫₀ˣ (t/2)dt = x²/4 khi 0 ≤ x ≤ 2; F(x) = 1 khi x > 2."
      },
      {
        letter: "b", pts: 0.5, kind: "essay",
        prompt: "Tính P(0.5 < X ≤ 1), kỳ vọng E(X) và phương sai Var(X) (giữ phân số tối giản).",
        rubric: [
          { text: "P(0.5 < X ≤ 1) = F(1) − F(0.5) = 1/4 − 1/16 = 3/16", pts: 0.2, matchAny: ["3/16"] },
          { text: "E(X) = 4/3 và E(X²) = 2 ⇒ Var(X) = 2 − 16/9 = 2/9", pts: 0.3, matchAny: ["4/3", "2/9"] }
        ],
        modelAnswer: "• P(0.5 < X ≤ 1) = F(1) − F(0.5) = 1/4 − 1/16 = 3/16.\n• E(X) = ∫₀² x·(x/2)dx = [x³/6]₀² = 8/6 = 4/3.\n• E(X²) = ∫₀² x²·(x/2)dx = [x⁴/8]₀² = 16/8 = 2 ⇒ Var(X) = 2 − (4/3)² = 2 − 16/9 = 2/9."
      },
      {
        letter: "c", pts: 0.4, kind: "essay",
        prompt: "Tìm trung vị m của X bằng phương trình F(m) = 1/2 và so sánh với kỳ vọng E(X) = 4/3. Giải thích chiều lệch phân phối từ phép so sánh đó.",
        rubric: [
          { text: "m²/4 = 1/2 ⇒ m = √2 ≈ 1.414 > E(X) = 4/3 ≈ 1.333", pts: 0.25, matchAny: ["√2", "sqrt(2)", "1.414", "lớn hơn"] },
          { text: "Vì Mean < Median (mật độ tăng dần về 2, đuôi kéo về bên trái 0) ⇒ phân phối lệch trái", pts: 0.15, matchAny: ["lệch trái"] }
        ],
        modelAnswer: "• F(m) = m²/4 = 1/2 ⇒ m = √2 (≈ 1.414) > E(X) = 4/3 (≈ 1.333).\n• Vì E(X) < Median (đỉnh tập trung tại 2, đuôi kéo dài về phía 0) ⇒ phân phối bị lệch trái."
      },
      {
        letter: "d", pts: 0.3, kind: "mcq",
        prompt: "Tại biên x = 2 ta có f(2) = 1. Con số 1 này mang ý nghĩa gì?",
        options: [
          "Xác suất để X nhận đúng giá trị 2 bằng 100%",
          "Đó là giá trị hàm mật độ tại x = 2; còn xác suất tại một điểm đơn lẻ P(X = 2) luôn bằng 0",
          "Một nửa số quan sát nằm đúng tại x = 2",
          "Hàm mật độ bị sai vì không được phép đạt giá trị bằng 1"
        ],
        answer: 1,
        explain: "Với biến liên tục, f(x) là mật độ xác suất (không phải xác suất tại điểm); mọi điểm đơn lẻ đều có P(X = c) = 0."
      },
      {
        letter: "e", pts: 0.3, kind: "mcq",
        prompt: "Hàm F(t) sau là CDF của X trên [0, 2]. Đoạn mã in ra đại lượng và giá trị nào?",
        code: "def F(t): return t**2 / 4\nprint(F(1) - F(0.5))",
        options: [
          "Mật độ xác suất tại t = 1, bằng 1/2",
          "Kỳ vọng E(X), bằng 4/3",
          "Xác suất P(0.5 < X ≤ 1), bằng 3/16",
          "Xác suất P(X = 1), bằng 1/4"
        ],
        answer: 2,
        explain: "F(1) − F(0.5) = 1/4 − 1/16 = 3/16 = P(0.5 < X ≤ 1)."
      }
    ]
  },

  {
    id: "xp-s3-2",
    slot: 3,
    weekTag: "Tuần 7–8 · Kế thừa CK1 2025–2026 (Phân phối Đều vs Chuẩn & Startup)",
    title: "Phân phối Đều vs Chuẩn (Mẫu 7.2) & Đánh giá rủi ro lợi nhuận Startup",
    stemHtml: `
      <p><strong>Phần 1 (Mẫu 7.2):</strong> Hai dây chuyền đóng gói đều có thời gian trung bình 10 giây: Dây chuyền A ~ <code>Uniform(8, 12)</code>; Dây chuyền B ~ <code>Normal(10, 1²)</code>. <em>(Cho Φ(1) = 0.8413, Φ(2) = 0.9772)</em>.</p>
      <p><strong>Phần 2 (Kế thừa Câu 4 CK1 2025–2026):</strong> Một dự án khởi nghiệp có lợi nhuận ròng <code>Y</code> (triệu đồng): +150 (xác suất 0.3), +20 (xác suất 0.5), −100 (xác suất 0.2).</p>
    `,
    parts: [
      {
        letter: "a", pts: 0.5, kind: "essay",
        prompt: "Ở Phần 1, tính P(X > 11), P(X > 12) và P(9 ≤ X ≤ 11) cho TỪNG dây chuyền A và B. Nếu chuẩn SLA yêu cầu ≥ 70% lượt nằm trong [9, 11], dây chuyền nào đạt?",
        rubric: [
          { text: "Dây chuyền A (Đều [8,12]): P(>11)=1/4=0.25, P(>12)=0, P(9..11)=2/4=0.50 (50% < 70%: Không đạt)", pts: 0.25, matchAny: ["0.25", "1/4", "0.5", "không đạt"] },
          { text: "Dây chuyền B (Chuẩn): P(>11)=1−Φ(1)=0.1587, P(>12)=1−Φ(2)=0.0228, P(9..11)=2Φ(1)−1=0.6826 (68.26% < 70%: Cũng chưa đạt!)", pts: 0.25, matchAny: ["0.1587", "0.0228", "0.6826", "chưa đạt", "cả hai"] }
        ],
        modelAnswer: "• Dây chuyền A ~ U(8, 12): P(X>11) = 1/4 = 0.25; P(X>12) = 0; P(9≤X≤11) = (11−9)/(12−8) = 0.50 (50%).\n• Dây chuyền B ~ N(10, 1²): P(X>11) = 1−Φ(1) = 0.1587; P(X>12) = 1−Φ(2) = 0.0228; P(9≤X≤11) = Φ(1)−Φ(−1) = 2(0.8413)−1 = 0.6826 (68.26%).\n• Cả hai dây chuyền đều < 70% nên chưa dây chuyền nào đạt SLA!"
      },
      {
        letter: "b", pts: 0.5, kind: "essay",
        prompt: "Ở Phần 2, tính kỳ vọng lợi nhuận E(Y) và phương sai Var(Y) (ghi rõ đơn vị).",
        rubric: [
          { text: "E(Y) = 150(0.3) + 20(0.5) + (−100)(0.2) = 45 + 10 − 20 = 35 (triệu đồng)", pts: 0.25, matchAny: ["35"] },
          { text: "E(Y²) = 22500(0.3) + 400(0.5) + 10000(0.2) = 8950 ⇒ Var(Y) = 8950 − 35² = 7725 (triệu²)", pts: 0.25, matchAny: ["8950", "7725"] }
        ],
        modelAnswer: "• E(Y) = 150×0.3 + 20×0.5 + (−100)×0.2 = 45 + 10 − 20 = 35 triệu đồng.\n• E(Y²) = 22500×0.3 + 400×0.5 + 10000×0.2 = 6750 + 200 + 2000 = 8950 ⇒ Var(Y) = 8950 − 35² = 8950 − 1225 = 7725 (triệu²), SD(Y) = √7725 ≈ 87.9 triệu."
      },
      {
        letter: "c", pts: 0.4, kind: "essay",
        prompt: "Nếu nhà đầu tư ở Phần 2 phải nộp thêm phí quản lý cố định 5 triệu đồng (W = Y − 5), tính E(W) và Var(W). Giải thích vì sao độ rủi ro Var(W) không đổi.",
        rubric: [
          { text: "E(W) = 35 − 5 = 30 triệu; Var(W) = Var(Y) = 7725 (triệu²)", pts: 0.25, matchAny: ["30", "7725"] },
          { text: "Trừ hằng số chỉ tịnh tiến toàn bộ phân phối sang trái 5 đơn vị, không đổi khoảng cách quanh kỳ vọng", pts: 0.15, matchAny: ["tịnh tiến", "hằng số", "không đổi"] }
        ],
        modelAnswer: "• E(W) = E(Y − 5) = 35 − 5 = 30 triệu đồng.\n• Var(W) = Var(Y − 5) = Var(Y) = 7725 (triệu²) vì trừ một hằng số cố định chỉ dịch chuyển phân phối sang trái mà không làm thay đổi độ phân tán quanh trung bình."
      },
      {
        letter: "d", pts: 0.3, kind: "mcq",
        prompt: "Ở Phần 1, vì sao hai dây chuyền có cùng trung bình 10 giây nhưng P(X > 12) của A bằng 0 còn của B lại dương (0.0228)?",
        options: [
          "Vì phân phối đều có phương sai lớn hơn phân phối chuẩn",
          "Vì hai phân phối có miền giá trị khác nhau (Đều bị chặn cứng tại 12, còn Chuẩn trải dài tới +∞)",
          "Vì phân phối chuẩn có trung vị lớn hơn trung bình",
          "Vì phân phối đều đặt xác suất dương tại đúng điểm x = 12"
        ],
        answer: 1,
        explain: "Uniform(8, 12) chỉ nhận giá trị trên [8, 12] nên P(X > 12) = 0; còn Normal(10, 1²) có hai đuôi dương trên toàn trục thực."
      },
      {
        letter: "e", pts: 0.3, kind: "mcq",
        prompt: "Biểu thức SciPy nào dưới đây tính đúng P(9 ≤ X ≤ 11) cho Dây chuyền B ~ N(10, 1²)?",
        code: "from scipy.stats import norm",
        options: [
          "norm.pdf(11, 10, 1) - norm.pdf(9, 10, 1)",
          "norm.cdf(11, loc=10, scale=1) - norm.cdf(9, loc=10, scale=1)",
          "norm.sf(11, loc=10, scale=1) - norm.sf(9, loc=10, scale=1)",
          "norm.cdf(11, loc=10, scale=1) + norm.cdf(9, loc=10, scale=1)"
        ],
        answer: 1,
        explain: "P(9 ≤ X ≤ 11) = F(11) − F(9) = norm.cdf(11, loc=10, scale=1) - norm.cdf(9, loc=10, scale=1)."
      }
    ]
  },

  {
    id: "xp-s3-3",
    slot: 3,
    weekTag: "Tuần 7 · Kế thừa Câu 5 CK1 2025–2026 (PDF đa thức IoT)",
    title: "Tuổi thọ linh kiện IoT f(x) = C(x² + x) trên [0, 2] & Bất đẳng thức Chebyshev",
    stemHtml: `
      <p><em>(Kế thừa Câu 5 Đề CK1 2025–2026 Ca 2 chuẩn hóa sang 5 ý a–e không máy tính)</em>. Tuổi thọ <code>X</code> (năm) của một cảm biến IoT có hàm mật độ <code>f(x) = C·(x² + x)</code> trên <code>[0, 2]</code> và bằng 0 ngoài đoạn này.</p>
    `,
    parts: [
      {
        letter: "a", pts: 0.5, kind: "essay",
        prompt: "Tìm hằng số C và viết đầy đủ hàm phân phối tích lũy F(x) = P(X ≤ x) cho mọi x ∈ ℝ.",
        rubric: [
          { text: "∫₀² (x² + x)dx = [x³/3 + x²/2]₀² = 8/3 + 2 = 14/3 ⇒ C = 3/14", pts: 0.25, matchAny: ["3/14", "14/3"] },
          { text: "F(x) = (3/14)(x³/3 + x²/2) = (2x³ + 3x²)/28 trên [0, 2]; 0 khi x<0; 1 khi x>2", pts: 0.25, matchAny: ["28", "x³/3", "x^3/3", "3/14"] }
        ],
        modelAnswer: "• ∫₀² C(x² + x)dx = C(8/3 + 2) = (14/3)C = 1 ⇒ C = 3/14.\n• Trên [0, 2]: F(x) = (3/14)(x³/3 + x²/2) = (2x³ + 3x²) / 28 (với F(x)=0 khi x<0 và F(x)=1 khi x>2)."
      },
      {
        letter: "b", pts: 0.5, kind: "essay",
        prompt: "Một cảm biến đạt chuẩn 'bền' nếu tuổi thọ lớn hơn 1 năm. Tính P(X > 1) và tính kỳ vọng bình phương tuổi thọ E(X²) (giữ phân số tối giản).",
        rubric: [
          { text: "F(1) = 5/28 ⇒ P(X > 1) = 1 − 5/28 = 23/28", pts: 0.25, matchAny: ["23/28", "5/28"] },
          { text: "E(X²) = (3/14)∫₀² (x⁴ + x³)dx = (3/14)(32/5 + 4) = (3/14)(52/5) = 78/35", pts: 0.25, matchAny: ["78/35", "52/5"] }
        ],
        modelAnswer: "• P(X > 1) = 1 − F(1) = 1 − (2 + 3)/28 = 23/28.\n• E(X²) = (3/14)∫₀² (x⁴ + x³)dx = (3/14)[x⁵/5 + x⁴/4]₀² = (3/14)(32/5 + 4) = (3/14)(52/5) = 78/35 (năm²)."
      },
      {
        letter: "c", pts: 0.4, kind: "essay",
        prompt: "Giả sử có 2 cảm biến hoạt động độc lập, cùng phân phối trên. Tính xác suất có ÍT NHẤT 1 cảm biến đạt chuẩn 'bền' (giữ dạng biểu thức phân số).",
        rubric: [
          { text: "Xác suất cả 2 đều không bền = (5/28)² = 25/784 ⇒ P(≥ 1 bền) = 1 − (5/28)² = 759/784", pts: 0.4, matchAny: ["759/784", "25/784", "(5/28)"] }
        ],
        modelAnswer: "Xác suất 1 cảm biến không bền là F(1) = 5/28. Do độc lập, xác suất cả 2 cùng không bền là (5/28)² = 25/784 ⇒ P(ít nhất 1 bền) = 1 − 25/784 = 759/784."
      },
      {
        letter: "d", pts: 0.3, kind: "mcq",
        prompt: "Đối với biến ngẫu nhiên liên tục X trên, phát biểu nào sau đây là SAI?",
        options: [
          "P(X ≥ 1) bằng đúng P(X > 1) = 23/28",
          "Đạo hàm F'(x) tại mọi điểm trong (0, 2) đúng bằng hàm mật độ f(x)",
          "Giá trị f(2) = 18/14 > 1 chứng tỏ bài toán vô lý vì xác suất không thể vượt 1",
          "F(x) là hàm liên tục, không giảm từ 0 lên 1"
        ],
        answer: 2,
        explain: "f(2) = (3/14)(4+2) = 18/14 > 1 hoàn toàn hợp lệ vì f(x) là MẬT ĐỘ xác suất, không phải xác suất!"
      },
      {
        letter: "e", pts: 0.3, kind: "mcq",
        prompt: "Cho hàm F(t) tính CDF trên [0, 2]. Đoạn mã sau tính xác suất nào?",
        code: "def F(t): return (2*t**3 + 3*t**2) / 28\nprint(1 - F(1)**2)",
        options: [
          "P(X > 1) của một cảm biến đơn lẻ",
          "Xác suất trong 2 cảm biến độc lập có ít nhất 1 cảm biến bền (tuổi thọ > 1 năm)",
          "Xác suất cả 2 cảm biến đều bền (> 1 năm)",
          "Xác suất cả 2 cảm biến đều hỏng trước 1 năm"
        ],
        answer: 1,
        explain: "F(1) = P(X ≤ 1) là xác suất 1 cảm biến không bền ⇒ F(1)² là cả 2 không bền ⇒ 1 − F(1)² là có ít nhất 1 cảm biến bền."
      }
    ]
  },

  {
    id: "xp-s3-4",
    slot: 3,
    weekTag: "Tuần 7 · Kế thừa CK2 2025–2026 (So sánh 2 Chip Chuẩn & CLT)",
    title: "So sánh hai loại Chip theo phân phối Chuẩn & Quy tắc tổng biến độc lập",
    stemHtml: `
      <p><em>(Kế thừa Câu 5b Đề CK2 2025–2026 chuẩn hóa sang 5 ý a–e)</em>. Hai loại chip có thời gian sống (đơn vị: nghìn giờ): <strong>Chip 1</strong> ~ <code>N(μ₁ = 20, σ₁² = 4²)</code>; <strong>Chip 2</strong> ~ <code>N(μ₂ = 22, σ₂² = 1²)</code>. <em>(Cho Φ(0.25) = 0.5987, Φ(0.75) = 0.7734, Φ(1) = 0.8413)</em>.</p>
    `,
    parts: [
      {
        letter: "a", pts: 0.5, kind: "essay",
        prompt: "Nếu hệ thống yêu cầu tuổi thọ lớn hơn 21 nghìn giờ, tính xác suất đạt yêu cầu của từng loại chip và cho biết nên chọn chip nào.",
        rubric: [
          { text: "Chip 1: Z = (21−20)/4 = 0.25 ⇒ P(X₁>21) = 1 − Φ(0.25) = 0.4013", pts: 0.25, matchAny: ["0.25", "0.4013"] },
          { text: "Chip 2: Z = (21−22)/1 = −1 ⇒ P(X₂>21) = Φ(1) = 0.8413 ⇒ Chọn Chip 2", pts: 0.25, matchAny: ["0.8413", "chip 2"] }
        ],
        modelAnswer: "• Chip 1: P(X₁ > 21) = 1 − Φ((21−20)/4) = 1 − Φ(0.25) = 0.4013 (40.1%).\n• Chip 2: P(X₂ > 21) = 1 − Φ((21−22)/1) = 1 − Φ(−1) = Φ(1) = 0.8413 (84.1%).\n⇒ Chọn Chip 2 (cao gấp đôi Chip 1!)."
      },
      {
        letter: "b", pts: 0.5, kind: "essay",
        prompt: "Nếu hệ thống đòi hỏi ngưỡng cao hơn là 23 nghìn giờ, tính lại P(X₁ > 23) và P(X₂ > 23). Lúc này nên chọn chip nào? Giải thích vì sao quyết định bị đảo ngược!",
        rubric: [
          { text: "Chip 1: Z = 0.75 ⇒ P(X₁>23) = 1 − Φ(0.75) = 0.2266; Chip 2: Z = 1 ⇒ P(X₂>23) = 1 − Φ(1) = 0.1587", pts: 0.3, matchAny: ["0.2266", "0.1587", "chip 1"] },
          { text: "Chip 1 thắng vì có độ lệch chuẩn lớn hơn hẳn (σ₁=4 vs σ₂=1) nên đuôi phải vươn xa hơn qua mốc 23", pts: 0.2, matchAny: ["độ lệch chuẩn lớn", "đuôi", "σ", "phân tán"] }
        ],
        modelAnswer: "• Chip 1: P(X₁ > 23) = 1 − Φ((23−20)/4) = 1 − Φ(0.75) = 0.2266 (22.7%).\n• Chip 2: P(X₂ > 23) = 1 − Φ((23−22)/1) = 1 − Φ(1) = 0.1587 (15.9%).\n⇒ Lúc này Chọn Chip 1! Dù trung bình thấp hơn (20 < 22) nhưng độ phân tán lớn hơn nhiều (σ=4 vs 1) nên xác suất vọt qua mốc 23 lại cao hơn."
      },
      {
        letter: "c", pts: 0.4, kind: "essay",
        prompt: "Lấy ngẫu nhiên 1 Chip 1 và 1 Chip 2 độc lập. Tìm phân phối của hiệu tuổi thọ D = X₂ − X₁ và biểu diễn P(X₂ > X₁) theo hàm Φ.",
        rubric: [
          { text: "E(D) = 22 − 20 = 2; Var(D) = 1² + 4² = 17 (LUÔN CỘNG!) ⇒ D ~ N(2, 17)", pts: 0.25, matchAny: ["17", "n(2, 17)", "n(2,17)"] },
          { text: "P(D > 0) = 1 − Φ(−2/√17) = Φ(2/√17)", pts: 0.15, matchAny: ["2/√17", "2/sqrt(17)"] }
        ],
        modelAnswer: "• Do X₁, X₂ độc lập và chuẩn: D = X₂ − X₁ ~ N(μ₂ − μ₁, σ₂² + σ₁²) = N(2, 17) (nhớ phương sai hiệu vẫn CỘNG!).\n• P(X₂ > X₁) = P(D > 0) = P(Z > −2/√17) = Φ(2/√17)."
      },
      {
        letter: "d", pts: 0.3, kind: "mcq",
        prompt: "Khi tính phương sai của hiệu hai biến ngẫu nhiên độc lập Var(X₂ − X₁), vì sao kết quả là σ₂² + σ₁² = 17 chứ không phải σ₁² − σ₂² = 15?",
        options: [
          "Vì phân phối chuẩn chỉ cho phép dùng dấu cộng trong mọi biểu thức",
          "Vì Var(aX + bY) = a²Var(X) + b²Var(Y), hệ số (−1)² = +1 nên độ bất định của hai biến độc lập cộng dồn",
          "Vì kỳ vọng của X₂ lớn hơn kỳ vọng của X₁",
          "Vì phương sai chỉ được phép là số nguyên tố"
        ],
        answer: 1,
        explain: "Hệ số −1 khi bình phương thành (−1)² = +1: trừ hai biến độc lập làm tăng mức dao động chứ không triệt tiêu nhau."
      },
      {
        letter: "e", pts: 0.3, kind: "mcq",
        prompt: "Lệnh Python nào so sánh đúng xem Chip 1 hay Chip 2 có xác suất sống vượt 23 nghìn giờ lớn hơn?",
        code: "p1 = norm.sf(23, loc=20, scale=4)\np2 = norm.sf(23, loc=22, scale=1)",
        options: [
          "p1 > p2 trả về True (0.2266 > 0.1587)",
          "p1 > p2 trả về False vì 20 < 22",
          "Lệnh bị lỗi vì scale phải truyền phương sai là 16 thay vì 4",
          "p1 tính P(X₁ ≤ 23) còn p2 tính P(X₂ ≤ 23)"
        ],
        answer: 0,
        explain: "norm.sf(x, loc=μ, scale=σ) tính đúng P(X > x); ở mốc 23 ta có p1 ≈ 0.2266 > p2 ≈ 0.1587 ⇒ True."
      }
    ]
  },

  {
    id: "xp-s3-5",
    slot: 3,
    weekTag: "Tuần 8 · Phân phối lợi nhuận & CLT 100 sản phẩm (Mẫu 8.3)",
    title: "Phân phối lợi nhuận đơn lẻ & Xấp xỉ CLT cho lô 100 điện thoại",
    stemHtml: `
      <p><em>(Chuẩn Mẫu 8.3 Đề cương 2026–2027)</em>. Mỗi điện thoại đạt chuẩn mang lại lãi <strong>+1 triệu đồng</strong>, máy lỗi gây lỗ <strong>−2 triệu đồng</strong>. Xác suất mỗi máy bị lỗi là <code>p = 0.1</code> và các máy độc lập nhau. <em>(Cho Φ(−1) = 0.1587, Φ(−2) = 0.0228)</em>.</p>
    `,
    parts: [
      {
        letter: "a", pts: 0.5, kind: "essay",
        prompt: "Gọi X là lợi nhuận từ 1 máy (triệu đồng). Lập bảng PMF của X, tính kỳ vọng E(X), phương sai Var(X) và độ lệch chuẩn SD(X) (ghi đơn vị).",
        rubric: [
          { text: "P(X=+1) = 0.9, P(X=−2) = 0.1 ⇒ E(X) = 0.9 − 0.2 = 0.7 triệu", pts: 0.25, matchAny: ["0.7"] },
          { text: "E(X²) = 0.9 + 0.4 = 1.3 ⇒ Var(X) = 1.3 − 0.49 = 0.81 (triệu²) ⇒ SD(X) = 0.9 triệu", pts: 0.25, matchAny: ["0.81", "0.9"] }
        ],
        modelAnswer: "• PMF: P(X = 1) = 0.9; P(X = −2) = 0.1.\n• E(X) = 1(0.9) + (−2)(0.1) = 0.7 triệu đồng.\n• E(X²) = 1²(0.9) + (−2)²(0.1) = 1.3 ⇒ Var(X) = 1.3 − 0.7² = 0.81 (triệu²) ⇒ SD(X) = 0.9 triệu đồng."
      },
      {
        letter: "b", pts: 0.5, kind: "essay",
        prompt: "Gọi K là số máy lỗi trong 1 lô 100 máy và S là tổng lợi nhuận cả lô. Biểu diễn S theo K, tính E(S) và SD(S) theo 2 cách (từ tổng 100 máy và từ phân phối Nhị thức của K).",
        rubric: [
          { text: "S = 1·(100 − K) − 2·K = 100 − 3K với K ~ Bin(100, 0.1)", pts: 0.25, matchAny: ["100 - 3k", "100 − 3k"] },
          { text: "E(S) = 70 triệu, Var(S) = 81 (triệu²), SD(S) = 9 triệu (khớp cả 2 cách!)", pts: 0.25, matchAny: ["70", "81", "sd(s) = 9", "= 9"] }
        ],
        modelAnswer: "• S = 1·(100 − K) − 2K = 100 − 3K.\n• Cách 1 (tổng 100 máy độc lập): E(S) = 100×0.7 = 70 triệu; Var(S) = 100×0.81 = 81 ⇒ SD(S) = 9 triệu.\n• Cách 2 (từ K ~ Bin(100, 0.1)): E(K) = 10, Var(K) = 9 ⇒ E(S) = 100 − 3(10) = 70; Var(S) = (−3)²·9 = 81 ⇒ SD(S) = 9 ✓."
      },
      {
        letter: "c", pts: 0.4, kind: "essay",
        prompt: "Dùng CLT (bỏ qua hiệu chỉnh liên tục) để tính xấp xỉ P(S < 61) và P(S > 88).",
        rubric: [
          { text: "P(S < 61) ≈ Φ((61−70)/9) = Φ(−1) = 0.1587", pts: 0.2, matchAny: ["0.1587", "φ(-1)", "φ(−1)"] },
          { text: "P(S > 88) ≈ 1 − Φ((88−70)/9) = 1 − Φ(2) = Φ(−2) = 0.0228", pts: 0.2, matchAny: ["0.0228", "φ(2)", "φ(-2)"] }
        ],
        modelAnswer: "• Z₁ = (61 − 70)/9 = −1 ⇒ P(S < 61) ≈ Φ(−1) = 0.1587 (15.87%).\n• Z₂ = (88 − 70)/9 = +2 ⇒ P(S > 88) ≈ 1 − Φ(2) = Φ(−2) = 0.0228 (2.28%)."
      },
      {
        letter: "d", pts: 0.3, kind: "mcq",
        prompt: "Nếu trong thực tế máy lỗi có xu hướng xuất hiện thành từng chùm theo lô (không còn độc lập nhau), bước tính nào sau đây KHÔNG còn hợp lệ đầu tiên?",
        options: [
          "Biểu thức S = 100 − 3K",
          "Công thức tính kỳ vọng E(S) = 100·E(X) = 70 triệu",
          "Phép cộng phương sai Var(S) = 100·Var(X) = 81",
          "Tính xác suất một máy đơn lẻ không lỗi là 0.9"
        ],
        answer: 2,
        explain: "Tính tuyến tính của kỳ vọng E(ΣXᵢ) = ΣE(Xᵢ) vẫn đúng dù phụ thuộc; chỉ phép cộng phương sai Var(ΣXᵢ) = ΣVar(Xᵢ) mới đòi hỏi tính độc lập!"
      },
      {
        letter: "e", pts: 0.3, kind: "mcq",
        prompt: "Đoạn mã NumPy mô phỏng 10.000 lô (mỗi lô 100 máy độc lập) sau đây xấp xỉ giá trị nào?",
        code: "K = rng.binomial(100, 0.1, size=10000)\nprint(((100 - 3*K) < 61).mean())",
        options: [
          "Kỳ vọng số máy lỗi trong một lô",
          "Xác suất tổng lợi nhuận một lô dưới 61 triệu (xấp xỉ 0.1587)",
          "Lợi nhuận trung bình của một lô 100 máy",
          "Xác suất có đúng 61 máy bị lỗi"
        ],
        answer: 1,
        explain: "100 − 3*K là mảng lợi nhuận của 10.000 lô; lấy .mean() của điều kiện < 61 xấp xỉ P(S < 61)."
      }
    ]
  },

  {
    id: "xp-s3-6",
    slot: 3,
    weekTag: "Tuần 7 · Chebyshev & CLT có tham số ngày sinh d (Mẫu 7.3)",
    title: "Trung bình mẫu Mₙ, Cận Chebyshev & Xấp xỉ CLT theo tham số ngày sinh d",
    stemHtml: `
      <p><em>(Chuẩn Mẫu 7.3 Đề cương 2026–2027)</em>. Thiết bị đo thời gian xử lý <code>X</code> nhận hai giá trị <code>d + 1</code> hoặc <code>d + 3</code> mili giây (với <code>d ∈ {0..9}</code> là chữ số hàng đơn vị ngày sinh), mỗi giá trị có xác suất <strong>1/2</strong>. Gọi <code>Mₙ</code> là trung bình của <code>n</code> phép đo độc lập cùng phân phối.</p>
    `,
    usesD: true,
    parts: [
      {
        letter: "a", pts: 0.5, kind: "essay",
        prompt: "Tính E(X), Var(X), E(Mₙ) và Var(Mₙ) theo d và n. Chỉ rõ bước nào sử dụng giả định các phép đo độc lập.",
        rubric: [
          { text: "E(X) = d + 2, Var(X) = 1 (không phụ thuộc d!)", pts: 0.25, matchAny: ["d + 2", "d+2", "var(x) = 1"] },
          { text: "E(Mₙ) = d + 2, Var(Mₙ) = 1/n (dùng độc lập ở bước Var(ΣXᵢ) = ΣVar(Xᵢ) = n)", pts: 0.25, matchAny: ["1/n", "độc lập"] }
        ],
        modelAnswer: "• E(X) = [(d+1) + (d+3)]/2 = d + 2; độ lệch so với kỳ vọng luôn là ±1 ⇒ Var(X) = 1²(1/2) + (−1)²(1/2) = 1.\n• E(Mₙ) = d + 2; nhờ các phép đo ĐỘC LẬP nên Var(ΣXᵢ) = n·Var(X) = n ⇒ Var(Mₙ) = Var(ΣXᵢ)/n² = 1/n."
      },
      {
        letter: "b", pts: 0.5, kind: "essay",
        prompt: "Dùng bất đẳng thức Chebyshev tìm cận trên của P(|Mₙ − (d+2)| ≥ 1/2) theo n. Tính cận khi n = 64 và tìm n nhỏ nhất để cận này không vượt quá 1/100.",
        rubric: [
          { text: "Chebyshev: P ≤ Var(Mₙ)/(1/2)² = (1/n)/(1/4) = 4/n", pts: 0.25, matchAny: ["4/n"] },
          { text: "Khi n = 64: cận = 4/64 = 1/16; để 4/n ≤ 1/100 ⇒ n ≥ 400 (nhỏ nhất n = 400)", pts: 0.25, matchAny: ["1/16", "400"] }
        ],
        modelAnswer: "• Chebyshev: P(|Mₙ − (d+2)| ≥ 1/2) ≤ Var(Mₙ) / (1/2)² = (1/n)/(1/4) = 4/n.\n• Với n = 64: cận = 4/64 = 1/16 = 0.0625.\n• Để 4/n ≤ 1/100 ⇔ n ≥ 400 ⇒ cần ít nhất n = 400 phép đo. Theo Luật số lớn, khi n → ∞ xác suất này tiến về 0."
      },
      {
        letter: "c", pts: 0.4, kind: "essay",
        prompt: "Đặt n = 64. Dùng CLT biểu diễn xấp xỉ P(M₆₄ ≤ d + 2 + (d − 4)/16) theo Φ(z). Nhận xét kết quả lớn hơn hay nhỏ hơn 1/2 khi d = 2 và khi d = 8.",
        rubric: [
          { text: "SE(M₆₄) = 1/√64 = 1/8 ⇒ z = [(d−4)/16] / (1/8) = (d − 4)/2 ⇒ Φ((d − 4)/2)", pts: 0.25, matchAny: ["1/8", "(d-4)/2", "(d − 4)/2"] },
          { text: "d = 2 ⇒ Φ(−1) < 1/2; d = 8 ⇒ Φ(2) > 1/2", pts: 0.15, matchAny: ["φ(-1)", "φ(−1)", "φ(2)", "nhỏ hơn", "lớn hơn"] }
        ],
        modelAnswer: "• SE(M₆₄) = 1/√64 = 1/8.\n• Chuẩn hóa: z = [(d − 4)/16] / (1/8) = (d − 4)/2 ⇒ P ≈ Φ((d − 4)/2).\n• Khi d = 2: z = −1 < 0 ⇒ Φ(−1) < 1/2; khi d = 8: z = +2 > 0 ⇒ Φ(2) > 1/2."
      },
      {
        letter: "d", pts: 0.3, kind: "mcq",
        prompt: "So sánh kết quả bất đẳng thức Chebyshev ở ý b và xấp xỉ CLT ở ý c, nhận định nào ĐÚNG?",
        options: [
          "Cận Chebyshev luôn cho xác suất chính xác hơn CLT",
          "CLT cho xấp xỉ xác suất bằng chuẩn tắc khi n lớn, còn Chebyshev cho cận trên an toàn chỉ dựa vào phương sai",
          "Luật số lớn khẳng định Mₙ bằng chính xác d + 2 ở mọi n ≥ 64",
          "Tăng n làm giảm phương sai Var(X) của từng phép đo riêng lẻ"
        ],
        answer: 1,
        explain: "Chebyshev đúng cho mọi phân phối nhưng lỏng (chỉ là cận trên); CLT cho xấp xỉ sắc nét nhờ phân phối chuẩn hóa khi n lớn."
      },
      {
        letter: "e", pts: 0.3, kind: "mcq",
        prompt: "Biểu thức Python nào cho cận trên Chebyshev (không vượt 1) của P(|Mₙ − μ| ≥ h) với phương sai 1 phép đo là v và cỡ mẫu n?",
        code: "v = 1; h = 0.5",
        options: [
          "min(1, v / h**2)",
          "min(1, v / (n * h**2))",
          "min(1, v * h**2 / n)",
          "min(1, v / (n**2 * h**2))"
        ],
        answer: 1,
        explain: "Var(Mₙ) = v/n ⇒ Chebyshev: (v/n)/h² = v/(n*h**2), chặn trên bởi 1."
      }
    ]
  },

  // ==========================================================================
  // SLOT 4 (6 BÀI): TUẦN 9–11 — KTC, BOOTSTRAP, KIỂM ĐỊNH 1–2 MẪU, χ², SAI LẦM I/II
  // ==========================================================================
  {
    id: "xp-s4-1",
    slot: 4,
    weekTag: "Tuần 9 · KTC Trung bình từ bảng tần số (Mẫu 9.1)",
    title: "Khôi phục mẫu từ bảng tần số & Khoảng tin cậy 95% phân phối Student t",
    stemHtml: `
      <p><em>(Chuẩn Mẫu 9.1 &amp; kế thừa Câu 6 CK2 2025–2026)</em>. Thời gian phản hồi API (ms) của <strong>10 yêu cầu</strong> độc lập từ tổng thể xấp xỉ chuẩn được ghi theo bảng tần số:</p>
      <div class="table-wrap"><table class="ex-tbl">
        <thead><tr><th>Độ trễ w (ms)</th><th>116</th><th>118</th><th>120</th><th>122</th><th>124</th></tr></thead>
        <tbody><tr><td>Số yêu cầu f</td><td>1</td><td>2</td><td>4</td><td>2</td><td>1</td></tr></tbody>
      </table></div>
      <p><em>Cho giá trị tới hạn Student t với df = 9: <code>t*_(9, 0.025) = 2.262</code>.</em></p>
    `,
    parts: [
      {
        letter: "a", pts: 0.5, kind: "essay",
        prompt: "Tính cỡ mẫu n, trung bình mẫu x̄, phương sai mẫu s² (chia n − 1) và sai số chuẩn SE(x̄) (giữ dạng phân số/căn thức).",
        rubric: [
          { text: "n = 10, x̄ = 120 ms (đối xứng!), Σf(w−x̄)² = 1(16)+2(4)+0+2(4)+1(16) = 48", pts: 0.25, matchAny: ["120", "48"] },
          { text: "s² = 48/9 = 16/3 ⇒ s = 4/√3 ⇒ SE = s/√10 = 4/√30 (ms)", pts: 0.25, matchAny: ["16/3", "4/√30", "4/sqrt(30)"] }
        ],
        modelAnswer: "• n = 1+2+4+2+1 = 10. Do đối xứng quanh 120 ⇒ x̄ = 120 ms.\n• Σfᵢ(wᵢ − 120)² = 1(−4)² + 2(−2)² + 4(0)² + 2(2)² + 1(4)² = 16 + 8 + 0 + 8 + 16 = 48.\n• s² = 48/9 = 16/3 (ms²) ⇒ s = 4/√3 ms ⇒ SE = s/√10 = 4/√30 ms (≈ 0.730 ms)."
      },
      {
        letter: "b", pts: 0.5, kind: "essay",
        prompt: "Giải thích vì sao phải dùng phân phối Student t (df = 9) và lập khoảng tin cậy hai phía 95% cho độ trễ trung bình tổng thể μ (có thể giữ dạng biểu thức chứa √30).",
        rubric: [
          { text: "Tổng thể chuẩn, cỡ mẫu nhỏ n = 10 và chưa biết σ (thay bằng s) ⇒ dùng Student t với df = 10 − 1 = 9", pts: 0.2, matchAny: ["chưa biết", "df = 9", "student"] },
          { text: "KTC 95%: 120 ± 2.262 · (4/√30) (≈ [118.35 ; 121.65] ms)", pts: 0.3, matchAny: ["2.262", "4/√30", "118.35", "121.65"] }
        ],
        modelAnswer: "• Vì tổng thể chuẩn nhưng chưa biết σ (phải ước lượng bằng s từ mẫu n = 10) nên dùng phân phối Student t với df = n − 1 = 9.\n• KTC 95%: 120 ± 2.262 × (4/√30) ≈ 120 ± 1.652 = [118.35 ; 121.65] ms."
      },
      {
        letter: "c", pts: 0.4, kind: "essay",
        prompt: "Nếu đổi toàn bộ đơn vị từ mili giây (ms) sang giây (chia cho 1000), thì trung bình x̄, phương sai mẫu s² và hai đầu mút KTC thay đổi thế nào?",
        rubric: [
          { text: "x̄ và 2 đầu mút KTC đều chia cho 1000 (x̄ = 0.12s); riêng phương sai s² chia cho 1000² = 10⁶!", pts: 0.4, matchAny: ["1000", "10^6", "10⁶", "1000²", "chia"] }
        ],
        modelAnswer: "Đổi sang giây (nhân 10⁻³): x̄ và hai đầu mút KTC cùng chia cho 1000 (x̄ = 0.120 s); còn phương sai mẫu s² mang đơn vị bình phương nên chia cho 1000² = 10⁶!"
      },
      {
        letter: "d", pts: 0.3, kind: "mcq",
        prompt: "Khoảng tin cậy 95% vừa lập được ở ý b dùng để ước lượng đại lượng nào?",
        options: [
          "Độ trễ của đúng yêu cầu API thứ 11 tiếp theo với xác suất 95%",
          "Độ trễ trung bình tổng thể μ của hệ thống API",
          "Khoảng chứa đúng 95% tổng số yêu cầu API trong ngày",
          "Trung bình mẫu x̄ = 120 ms"
        ],
        answer: 1,
        explain: "Khoảng tin cậy luôn nhắm vào THAM SỐ TỔNG THỂ (ở đây là trung bình μ), không phải khoảng chứa 95% quan sát cá lẻ."
      },
      {
        letter: "e", pts: 0.3, kind: "mcq",
        prompt: "Mảng w chứa 5 mức độ trễ và f chứa 5 tần số tương ứng. Biểu thức nào tính đúng sai số chuẩn SE(x̄) của mẫu 10 yêu cầu?",
        code: "x = np.repeat(w, f)",
        options: [
          "x.std(ddof=0) / x.size",
          "w.std(ddof=1) / np.sqrt(w.size)",
          "x.std(ddof=1) / np.sqrt(x.size)",
          "x.var(ddof=1) / x.size"
        ],
        answer: 2,
        explain: "Sau khi bung bảng tần số thành mảng x cỡ 10 bằng np.repeat(w, f), SE = s/√n = x.std(ddof=1) / np.sqrt(x.size)."
      }
    ]
  },

  {
    id: "xp-s4-2",
    slot: 4,
    weekTag: "Tuần 10 & 11 · Kế thừa CK1 2025–2026 (Bootstrap tay & Kiểm định 1 tỷ lệ)",
    title: "Bootstrap bằng tay & Kiểm định tỷ lệ linh kiện đạt chuẩn (Kế thừa CK1 2025–2026)",
    stemHtml: `
      <p><strong>Phần 1 (Mẫu 10.1):</strong> Mẫu độc lập gồm 3 lượt đo thời gian khởi động là <code>(2, 2, 5)</code> giây. Mỗi mẫu bootstrap cỡ 3 được rút ngẫu nhiên có hoàn lại từ 3 vị trí gốc.</p>
      <p><strong>Phần 2 (Kế thừa Câu 7 CK1 2025–2026):</strong> Nhà máy tuyên bố tỷ lệ sản phẩm đạt chuẩn là <strong>p₀ = 90%</strong>. Thanh tra kiểm tra ngẫu nhiên <strong>n = 100</strong> sản phẩm độc lập thấy <strong>81</strong> sản phẩm đạt chuẩn. <em>(Ngưỡng z: 1 phía 1.645, 2 phía 1.96)</em>.</p>
    `,
    parts: [
      {
        letter: "a", pts: 0.5, kind: "essay",
        prompt: "Ở Phần 1, gọi K là số lần bốc trúng vị trí có giá trị 5 trong 1 mẫu bootstrap cỡ 3. Lập bảng phân phối chính xác của trung bình mẫu bootstrap X̄* và tính kỳ vọng E(X̄*).",
        rubric: [
          { text: "K ~ Bin(3, 1/3), X̄* = 2 + K ⇒ P(X̄*=2)=8/27, P(3)=12/27, P(4)=6/27, P(5)=1/27", pts: 0.3, matchAny: ["8/27", "12/27", "6/27", "1/27"] },
          { text: "E(X̄*) = 2 + 3(1/3) = 3 (bằng đúng trung bình mẫu gốc x̄ = 3!)", pts: 0.2, matchAny: ["= 3", "bằng 3", "mẫu gốc"] }
        ],
        modelAnswer: "• Mỗi lượt rút có xác suất ra 5 là 1/3 và ra 2 là 2/3 ⇒ K ~ Bin(3, 1/3). Trung bình bootstrap X̄* = [5K + 2(3−K)]/3 = 2 + K.\n• Bảng PMF: P(X̄*=2)=8/27; P(X̄*=3)=12/27; P(X̄*=4)=6/27; P(X̄*=5)=1/27.\n• E(X̄*) = 2 + E(K) = 2 + 1 = 3 giây (khớp trung bình mẫu gốc x̄ = (2+2+5)/3 = 3!)."
      },
      {
        letter: "b", pts: 0.5, kind: "essay",
        prompt: "Ở Phần 2, kiểm định xem tỷ lệ đạt chuẩn thực tế có THẤP HƠN tuyên bố 90% không ở mức ý nghĩa α = 5% (kiểm tra điều kiện, viết H₀/H₁, tính SE₀, thống kê Z và kết luận).",
        rubric: [
          { text: "H₀: p = 0.90 vs H₁: p < 0.90; điều kiện np₀=90≥10, n(1−p₀)=10≥10; SE₀ = √(0.9×0.1/100) = 0.03", pts: 0.25, matchAny: ["0.03", "p < 0.9", "90"] },
          { text: "p̂ = 0.81 ⇒ Z = (0.81 − 0.90)/0.03 = −3.0 < −1.645 ⇒ Bác bỏ H₀ (có bằng chứng tỷ lệ thấp hơn 90%!)", pts: 0.25, matchAny: ["-3", "−3", "bác bỏ"] }
        ],
        modelAnswer: "• H₀: p = 0.90 vs H₁: p < 0.90. Điều kiện xấp xỉ: n·p₀ = 90 ≥ 10 và n(1−p₀) = 10 ≥ 10 (thỏa mãn ✓).\n• p̂ = 81/100 = 0.81; SE₀ = √(0.9 × 0.1 / 100) = √0.0009 = 0.03.\n• Z = (0.81 − 0.90) / 0.03 = −3.0. Vì Z = −3.0 < −1.645 ⇒ Bác bỏ H₀ ở mức α = 5%: có bằng chứng mạnh tỷ lệ đạt chuẩn thực tế thấp hơn 90%."
      },
      {
        letter: "c", pts: 0.4, kind: "essay",
        prompt: "Ở Phần 2, nếu đề đặt kiểm định HAI PHÍA (H₁: p ≠ 0.90) ở mức α = 5% (ngưỡng ±1.96), quyết định có thay đổi không? Nêu biểu thức p-value hai phía theo Φ.",
        rubric: [
          { text: "|Z| = 3.0 > 1.96 ⇒ vẫn Bác bỏ H₀; p-value 2 phía = 2·Φ(−3) = 2·(1 − Φ(3))", pts: 0.4, matchAny: ["vẫn bác bỏ", "1.96", "2·φ(-3)", "2φ(-3)", "φ(3)"] }
        ],
        modelAnswer: "Với kiểm định hai phía ở α = 5%: |Z| = 3.0 > 1.96 ⇒ quyết định KHÔNG đổi (vẫn bác bỏ H₀). Biểu thức p-value hai phía = 2·P(Z ≤ −3) = 2·Φ(−3) = 2·(1 − Φ(3))."
      },
      {
        letter: "d", pts: 0.3, kind: "mcq",
        prompt: "Ở Phần 1, việc tăng số lần mô phỏng bootstrap từ B = 1.000 lên B = 100.000 mang lại tác dụng gì?",
        options: [
          "Tăng cỡ mẫu độc lập thực tế từ n = 3 lên n = 100.000",
          "Khử sạch độ chệch nếu 3 lượt đo ban đầu bị thiên lệch",
          "Giảm dao động mô phỏng để kết quả xấp xỉ sát hơn phân phối bootstrap lý thuyết ở ý a",
          "Làm sai số chuẩn bootstrap giảm dần về 0"
        ],
        answer: 2,
        explain: "Tăng B chỉ giảm sai số Monte Carlo khi xấp xỉ phân phối bootstrap (bảng 27 mẫu lý thuyết); không tăng cỡ mẫu gốc n và không sửa được bias."
      },
      {
        letter: "e", pts: 0.3, kind: "mcq",
        prompt: "Đoạn mã dưới đây sinh 500 mẫu bootstrap (mỗi hàng 3 giá trị). Lệnh nào tính đúng 500 trung bình bootstrap?",
        code: "r = rng.choice([2, 2, 5], size=(500, 3), replace=True)",
        options: ["r.mean()", "r.mean(axis=0)", "r.mean(axis=1)", "r.sum(axis=1)"],
        answer: 2,
        explain: "Mỗi hàng là 1 mẫu bootstrap cỡ 3 ⇒ lấy trung bình theo từng hàng dùng axis=1 sẽ trả về mảng 500 trung bình!"
      }
    ]
  },

  {
    id: "xp-s4-3",
    slot: 4,
    weekTag: "Tuần 11 · Kiểm định 1 Trung bình & Sai lầm I/II (Mẫu 11.1 & 11.3)",
    title: "Kiểm định 1 trung bình (t-test) & Tối ưu tổn thất Sai lầm Loại I / Loại II",
    stemHtml: `
      <p><strong>Phần 1 (Mẫu 11.1):</strong> Dây chuyền đặt mục tiêu thời gian trung bình không vượt quá <code>μ₀ = 50 giây</code>. Mẫu ngẫu nhiên <code>n = 25</code> lượt từ tổng thể chuẩn cho <code>x̄ = 52 giây</code>, <code>s = 5 giây</code>. <em>(Cho t*_(24, 0.05) = 1.711 ; t*_(24, 0.025) = 2.064)</em>.</p>
      <p><strong>Phần 2 (Mẫu 11.3):</strong> Hai ngưỡng báo động lỗi (H₀: hệ thống bình thường):</p>
      <div class="table-wrap"><table class="ex-tbl">
        <thead><tr><th>Ngưỡng</th><th>Báo động khi bình thường (α)</th><th>Báo động khi có lỗi vừa (Lực 1−β)</th></tr></thead>
        <tbody>
          <tr><td>A</td><td>5%</td><td>80%</td></tr>
          <tr><td>B</td><td>10%</td><td>92%</td></tr>
        </tbody>
      </table></div>
    `,
    parts: [
      {
        letter: "a", pts: 0.5, kind: "essay",
        prompt: "Ở Phần 1, đặt giả thuyết cho câu hỏi 'có vượt 50 giây hay không', tính thống kê T (nêu bậc tự do) và kết luận ở mức α = 5%. Sau đó so sánh kết luận nếu đổi sang kiểm định hai phía (H₁: μ ≠ 50) ở cùng mức 5%.",
        rubric: [
          { text: "H₀: μ = 50 vs H₁: μ > 50; SE = 5/√25 = 1; T = (52−50)/1 = 2.0 (df = 24)", pts: 0.25, matchAny: ["2.0", "t = 2", "df = 24", "24"] },
          { text: "1 phía: 2.0 > 1.711 ⇒ Bác bỏ H₀; 2 phía: 2.0 < 2.064 ⇒ CHƯA đủ bằng chứng bác bỏ H₀!", pts: 0.25, matchAny: ["bác bỏ", "2.064", "chưa đủ", "không bác bỏ"] }
        ],
        modelAnswer: "• H₀: μ = 50 vs H₁: μ > 50. SE = 5/√25 = 1 ⇒ T = (52 − 50)/1 = 2.0 với df = 24.\n• 1 phía (α = 5%): T = 2.0 > 1.711 ⇒ Bác bỏ H₀ (thời gian TB vượt 50s).\n• 2 phía (α = 5%): |T| = 2.0 < 2.064 ⇒ KHÔNG bác bỏ H₀! (Kiểm định 2 phía đòi ngưỡng khắt khe hơn)."
      },
      {
        letter: "b", pts: 0.5, kind: "essay",
        prompt: "Ở Phần 2, xác định sai lầm loại I (α), sai lầm loại II (β) và lực kiểm định (1−β) của mỗi ngưỡng A và B. Trong 1.000 ca gồm 900 ca bình thường và 100 ca lỗi vừa, tính số báo động giả (FP) và số bỏ sót (FN) kỳ vọng của mỗi ngưỡng.",
        rubric: [
          { text: "A: α=5%, β=20%, lực=80% ⇒ FP = 45, FN = 20", pts: 0.25, matchAny: ["45", "20"] },
          { text: "B: α=10%, β=8%, lực=92% ⇒ FP = 90, FN = 8", pts: 0.25, matchAny: ["90", "8"] }
        ],
        modelAnswer: "• Ngưỡng A: α = 5%, lực = 80% ⇒ β = 20%. Trên 1000 ca: FP_A = 900×0.05 = 45; FN_A = 100×0.20 = 20.\n• Ngưỡng B: α = 10%, lực = 92% ⇒ β = 8%. Trên 1000 ca: FP_B = 900×0.10 = 90; FN_B = 100×0.08 = 8."
      },
      {
        letter: "c", pts: 0.4, kind: "essay",
        prompt: "Mỗi ca báo động giả tốn 1đ, mỗi ca bỏ sót lỗi tốn 10đ. Tính tổng tổn thất kỳ vọng của A và B rồi chọn ngưỡng tối ưu. Nếu chi phí bỏ sót giảm còn 2đ thì chọn ngưỡng nào?",
        rubric: [
          { text: "Khi bỏ sót tốn 10đ: Loss(A) = 45 + 200 = 245; Loss(B) = 90 + 80 = 170 ⇒ Chọn B", pts: 0.2, matchAny: ["245", "170", "chọn b"] },
          { text: "Khi bỏ sót tốn 2đ: Loss(A) = 45 + 40 = 85; Loss(B) = 90 + 16 = 106 ⇒ Đổi sang chọn A", pts: 0.2, matchAny: ["85", "106", "chọn a"] }
        ],
        modelAnswer: "• Bỏ sót tốn 10đ: A = 45 + 10×20 = 245đ; B = 90 + 10×8 = 170đ ⇒ Chọn ngưỡng B (rẻ hơn).\n• Bỏ sót tốn 2đ: A = 45 + 2×20 = 85đ; B = 90 + 2×8 = 106đ ⇒ Chọn ngưỡng A!"
      },
      {
        letter: "d", pts: 0.3, kind: "mcq",
        prompt: "Lực kiểm định 92% của Ngưỡng B được diễn giải chính xác như thế nào?",
        options: [
          "92% các lần báo động của hệ thống đều là lỗi thật",
          "Trong số các ca thực sự bị lỗi mức vừa, xác suất ngưỡng B phát hiện ra là 92%",
          "92% tổng số 1.000 ca đều được phân loại chính xác",
          "Xác suất hệ thống bị lỗi là 92%"
        ],
        answer: 1,
        explain: "Lực kiểm định = P(Bác bỏ H₀ | H₀ sai) = xác suất phát hiện thành công khi thực sự có lỗi mức vừa."
      },
      {
        letter: "e", pts: 0.3, kind: "mcq",
        prompt: "Ở Phần 1, với T = 2.0 và dfree = 24, câu lệnh SciPy nào tính đúng p-value cho đối thuyết MỘT PHÍA vượt 50 giây?",
        code: "dfree = 25 - 1",
        options: ["2 * t.sf(T, dfree)", "t.cdf(T, dfree)", "t.sf(T, dfree)", "norm.sf(T) / dfree"],
        answer: 2,
        explain: "Đối thuyết đuôi phải (μ > 50) với T > 0 dùng xác suất đuôi phải của phân phối t: t.sf(T, dfree) (không nhân 2!)."
      }
    ]
  },

  {
    id: "xp-s4-4",
    slot: 4,
    weekTag: "Tuần 9 · KTC Tỷ lệ, Cỡ mẫu tối thiểu & So sánh Biên sai số (Mẫu 9.2–9.3)",
    title: "Khoảng tin cậy tỷ lệ, Chọn cỡ mẫu tối thiểu & So sánh độ rộng khoảng",
    stemHtml: `
      <p><strong>Phần 1 (Mẫu 9.2):</strong> Khảo sát ngẫu nhiên đơn <strong>n = 400</strong> sinh viên từ tổng thể rất lớn thấy <strong>100</strong> bạn trả lời Có (<code>p̂ = 0.25</code>). <em>(Cho z*_(95%) = 1.96 ; z*_(99%) = 2.576)</em>.</p>
      <p><strong>Phần 2 (Mẫu 9.3):</strong> Xét 3 nhóm lấy mẫu đều có <code>p̂ = 0.25</code>: Nhóm A (<code>n = 400, 95%</code>), Nhóm B (<code>n = 1600, 95%</code>), Nhóm C (<code>n = 1600, 99%</code>).</p>
    `,
    parts: [
      {
        letter: "a", pts: 0.5, kind: "essay",
        prompt: "Kiểm tra điều kiện xấp xỉ chuẩn ở Phần 1 và lập KTC 95% cho tỷ lệ trả lời Có (p) và suy ra ngay KTC 95% cho tỷ lệ trả lời Không (1 − p).",
        rubric: [
          { text: "n·p̂ = 100 ≥ 10, n(1−p̂) = 300 ≥ 10; SE = √(0.25×0.75/400) = √3 / 80 (≈ 0.02165)", pts: 0.25, matchAny: ["100", "300", "√3", "0.0216", "0.0217"] },
          { text: "KTC cho Có: 0.25 ± 1.96·(√3/80); KTC cho Không = [1 − U ; 1 − L] = 0.75 ± 1.96·(√3/80)", pts: 0.25, matchAny: ["0.75", "1.96"] }
        ],
        modelAnswer: "• Điều kiện: n·p̂ = 100 ≥ 10 và n(1−p̂) = 300 ≥ 10 (thỏa mãn ✓).\n• SE = √(0.25×0.75/400) = (0.5×√0.75)/20 = √3 / 80 (≈ 0.02165).\n• KTC 95% cho tỷ lệ Có: 0.25 ± 1.96×(√3/80) (≈ [0.2076 ; 0.2924]).\n• Suy ra KTC 95% cho tỷ lệ Không (1−p): 0.75 ± 1.96×(√3/80) (≈ [0.7076 ; 0.7924])."
      },
      {
        letter: "b", pts: 0.5, kind: "essay",
        prompt: "Ở Phần 2, tính tỷ số độ rộng toàn khoảng của B so với A và của C so với B. Giải thích mỗi tỷ số phản ánh tác động của yếu tố nào.",
        rubric: [
          { text: "Độ rộng(B) / Độ rộng(A) = √(400/1600) = 1/2 (tăng cỡ mẫu gấp 4 làm độ rộng giảm 1 nửa!)", pts: 0.25, matchAny: ["1/2", "0.5", "giảm một nửa", "gấp 4"] },
          { text: "Độ rộng(C) / Độ rộng(B) = 2.576 / 1.96 ≈ 1.314 (tăng mức tin cậy từ 95% lên 99% làm khoảng rộng ra ~31.4%)", pts: 0.25, matchAny: ["2.576/1.96", "2.576 / 1.96", "1.31", "rộng ra"] }
        ],
        modelAnswer: "• B vs A (cùng 95%, n tăng 400 → 1600): tỷ số độ rộng = √(400/1600) = 1/2 ⇒ tăng cỡ mẫu gấp 4 giúp độ rộng thu hẹp đúng một nửa!\n• C vs B (cùng n = 1600, độ tin cậy tăng 95% → 99%): tỷ số độ rộng = 2.576 / 1.96 ≈ 1.314 ⇒ đòi độ tin cậy cao hơn bắt buộc phải chấp nhận khoảng rộng hơn."
      },
      {
        letter: "c", pts: 0.4, kind: "essay",
        prompt: "Một nhóm D dùng cùng mức tin cậy 95% và p̂ = 0.25 nhưng muốn biên sai số bằng ĐÚNG 1/3 biên sai số của Nhóm A (n = 400). Tính cỡ mẫu n_D cần thiết.",
        rubric: [
          { text: "ME tỷ lệ nghịch với √n ⇒ muốn ME giảm 3 lần thì n phải tăng 3² = 9 lần ⇒ n_D = 9 × 400 = 3600", pts: 0.4, matchAny: ["3600", "9 lần"] }
        ],
        modelAnswer: "Do ME_D / ME_A = √(400 / n_D) = 1/3 ⇒ 400 / n_D = 1/9 ⇒ n_D = 9 × 400 = 3.600 người."
      },
      {
        letter: "d", pts: 0.3, kind: "mcq",
        prompt: "Nếu 400 sinh viên ở Phần 1 thực chất là nhóm TỰ NGUYỆN bấm vào link khảo sát (không phải mẫu ngẫu nhiên đơn), vấn đề lớn nhất là gì?",
        options: [
          "Không còn tính được tỷ lệ mẫu p̂ = 100/400",
          "Công thức biên sai số z*·SE không đo lường hay khắc phục được độ chệch tự chọn (selection bias)",
          "Giá trị tới hạn z* phải đổi sang phân phối Student t",
          "Tỷ lệ tổng thể chắc chắn nhỏ hơn 0.25"
        ],
        answer: 1,
        explain: "Sai số chuẩn z*·SE chỉ mô tả biến thiên do lấy mẫu ngẫu nhiên, hoàn toàn mù trước độ chệch tự chọn!"
      },
      {
        letter: "e", pts: 0.3, kind: "mcq",
        prompt: "Đoạn mã dưới đây in ra mảng 3 số biểu diễn đại lượng nào cho 3 nhóm A, B, C?",
        code: "n = np.array([400, 1600, 1600])\nz = np.array([1.96, 1.96, 2.576])\nprint(z * np.sqrt(0.25 * 0.75 / n))",
        options: [
          "Ba biên sai số (nửa độ rộng khoảng tin cậy)",
          "Ba độ rộng toàn khoảng tin cậy",
          "Ba sai số chuẩn SE của tỷ lệ mẫu",
          "Ba giá trị thống kê kiểm định Z"
        ],
        answer: 0,
        explain: "z * SE là biên sai số (ME); độ rộng toàn khoảng phải nhân thêm 2 (2 * z * SE)."
      }
    ]
  },

  {
    id: "xp-s4-5",
    slot: 4,
    weekTag: "Tuần 10 · Bootstrap phân vị & Kiểm định đồng xu (Mẫu 10.2–10.3)",
    title: "Khoảng tin cậy Bootstrap theo phân vị & Kiểm định chính xác đồng xu (p-value)",
    stemHtml: `
      <p><strong>Phần 1 (Mẫu 10.2):</strong> Đo 8 lượt độc lập cho <code>x̄ = 5.8s</code>, <code>Me = 5.1s</code>. Chạy Bootstrap thu bảng sau:</p>
      <div class="table-wrap"><table class="ex-tbl">
        <thead><tr><th>Thống kê</th><th>SE_boot</th><th>Phân vị 2.5%</th><th>Phân vị 97.5%</th></tr></thead>
        <tbody>
          <tr><td>Trung bình</td><td>0.8</td><td>4.5</td><td>7.7</td></tr>
          <tr><td>Trung vị</td><td>0.6</td><td>4.1</td><td>6.4</td></tr>
        </tbody>
      </table></div>
      <p><strong>Phần 2 (Mẫu 10.3):</strong> Tung 1 đồng xu <strong>n = 10</strong> lần độc lập thấy <strong>9 mặt ngửa</strong>. Muốn kiểm định xem xác suất ngửa <code>p</code> có lớn hơn 1/2 không (<code>α = 0.05</code>).</p>
    `,
    parts: [
      {
        letter: "a", pts: 0.5, kind: "essay",
        prompt: "Ở Phần 1, ghi KTC Bootstrap phân vị 95% cho Trung bình và cho Trung vị. Tính độ rộng mỗi khoảng và kiểm tra xem có khoảng nào đối xứng quanh thống kê gốc không.",
        rubric: [
          { text: "TB: [4.5 ; 7.7] (rộng 3.2; lệch trái 1.3, lệch phải 1.9 → KHÔNG đối xứng)", pts: 0.25, matchAny: ["[4.5", "3.2", "1.3", "1.9", "không đối xứng"] },
          { text: "Trung vị: [4.1 ; 6.4] (rộng 2.3; lệch trái 1.0, lệch phải 1.3 → cũng KHÔNG đối xứng!)", pts: 0.25, matchAny: ["[4.1", "2.3", "1.0", "1.3"] }
        ],
        modelAnswer: "• Trung bình (gốc 5.8): KTC 95% = [4.5 ; 7.7], độ rộng = 3.2s; khoảng cách hai đầu tới 5.8 là 1.3 (trái) và 1.9 (phải) ⇒ không đối xứng.\n• Trung vị (gốc 5.1): KTC 95% = [4.1 ; 6.4], độ rộng = 2.3s; khoảng cách hai đầu tới 5.1 là 1.0 (trái) và 1.3 (phải) ⇒ cả hai khoảng đều không đối xứng (ưu điểm của KTC phân vị bootstrap là tự phản ánh độ lệch!)."
      },
      {
        letter: "b", pts: 0.5, kind: "essay",
        prompt: "Ở Phần 2, viết H₀, H₁ (1 phía), phân phối của số mặt ngửa X dưới H₀, tính p-value chính xác bằng phân số và nêu quyết định ở mức α = 0.05.",
        rubric: [
          { text: "H₀: p = 0.5 vs H₁: p > 0.5; dưới H₀ có X ~ Bin(10, 0.5)", pts: 0.2, matchAny: ["p = 0.5", "p > 0.5", "bin(10"] },
          { text: "p-value = P(X ≥ 9) = [C(10,9)+C(10,10)]/2¹⁰ = 11/1024 ≈ 0.0107 ≤ 0.05 ⇒ Bác bỏ H₀", pts: 0.3, matchAny: ["11/1024", "bác bỏ"] }
        ],
        modelAnswer: "• H₀: p = 1/2 vs H₁: p > 1/2. Dưới H₀: X ~ Bin(10, 0.5).\n• p-value (1 phía) = P(X ≥ 9) = [C(10,9) + C(10,10)] / 2¹⁰ = (10 + 1)/1024 = 11/1024 (≈ 0.0107).\n• Vì 11/1024 < 0.05 (vì 11/1024 < 51.2/1024) ⇒ Bác bỏ H₀ ở mức 5%!"
      },
      {
        letter: "c", pts: 0.4, kind: "essay",
        prompt: "Ở Phần 2, nếu ngay từ đầu đặt câu hỏi HAI PHÍA (H₁: p ≠ 0.5) ở mức ý nghĩa khắt khe hơn α = 0.01, hãy tính p-value hai phía và so sánh quyết định với mức 0.01.",
        rubric: [
          { text: "p-value 2 phía = P(X ≥ 9) + P(X ≤ 1) = 22/1024 = 11/512 (≈ 0.0215) > 0.01 ⇒ CHƯA đủ bằng chứng bác bỏ H₀!", pts: 0.4, matchAny: ["22/1024", "11/512", "chưa đủ", "không bác bỏ"] }
        ],
        modelAnswer: "Khoảng cách |9 − 5| = 4 ⇒ hai đuôi cực đoan là X ∈ {0, 1, 9, 10} ⇒ p-value hai phía = 2 × (11/1024) = 22/1024 = 11/512 (≈ 0.0215). Vì 22/1024 > 10.24/1024 = 0.01 ⇒ Chưa đủ bằng chứng bác bỏ H₀ ở mức α = 0.01!"
      },
      {
        letter: "d", pts: 0.3, kind: "mcq",
        prompt: "Nếu 8 lượt đo ở Phần 1 thực chất gồm 2 lượt đo lặp trên mỗi máy trong 4 máy độc lập, muốn bootstrap để suy rộng qua tổng thể các máy ta phải lấy mẫu lại theo đơn vị nào?",
        options: [
          "Rút 8 lượt đo có hoàn lại như 8 quan sát độc lập nhau",
          "Rút 4 máy có hoàn lại; mỗi lần chọn 1 máy thì giữ nguyên cả 2 lượt đo của máy đó",
          "Rút 4 máy không hoàn lại rồi bỏ bớt 1 lượt đo ở mỗi máy",
          "Chỉ rút 1 lượt đo từ mỗi máy không hoàn lại"
        ],
        answer: 1,
        explain: "Hai lượt trên cùng 1 máy có thể phụ thuộc nhau ⇒ phải bootstrap theo đơn vị độc lập cấp cao hơn là từng MÁY (cluster bootstrap: rút 4 máy có hoàn lại!)."
      },
      {
        letter: "e", pts: 0.3, kind: "mcq",
        prompt: "Ở Phần 2 (n = 10, quan sát 9 mặt ngửa), lệnh SciPy nào tính ĐÚNG p-value một phía P(X ≥ 9)?",
        code: "X = binom(10, 0.5)",
        options: ["X.sf(9)", "X.pmf(9)", "X.sf(8)", "X.cdf(8)"],
        answer: 2,
        explain: "sf(k) = P(X > k) dấu lớn hơn chặt! Với biến rời rạc, P(X ≥ 9) = P(X > 8) = X.sf(8)."
      }
    ]
  },

  {
    id: "xp-s4-6",
    slot: 4,
    weekTag: "Tuần 11 · Kiểm định Ghép cặp & Kiểm định χ² độc lập",
    title: "Kiểm định t ghép cặp (Trước–Sau) & Kiểm định Chi-bình phương bảng 2×2",
    stemHtml: `
      <p><strong>Phần 1:</strong> Đo điểm bài test của <strong>4 sinh viên</strong> trước và sau khi học công cụ mới: SV1 (6 → 8), SV2 (5 → 8), SV3 (7 → 8), SV4 (6 → 8). <em>(Cho t*_(3, 0.025) = 3.182)</em>.</p>
      <p><strong>Phần 2:</strong> Bảng tần số quan sát mối liên hệ giữa chế độ giao diện (Sáng / Tối) và trạng thái hoàn tất bài tập trên <strong>N = 100</strong> người dùng (cho <code>χ²*_(1, 0.05) = 3.841</code>):</p>
      <div class="table-wrap"><table class="ex-tbl">
        <thead><tr><th>Giao diện</th><th>Hoàn tất</th><th>Bỏ dở</th><th>Tổng</th></tr></thead>
        <tbody>
          <tr><td>Sáng</td><td>30</td><td>20</td><td>50</td></tr>
          <tr><td>Tối</td><td>10</td><td>40</td><td>50</td></tr>
          <tr><td><strong>Tổng</strong></td><td>40</td><td>60</td><td>100</td></tr>
        </tbody>
      </table></div>
    `,
    parts: [
      {
        letter: "a", pts: 0.5, kind: "essay",
        prompt: "Ở Phần 1, lập cột hiệu Dᵢ = Sau − Trước, tính D̄, s_D², thống kê T ghép cặp (df = 3) và kiểm định H₀: μ_D = 0 vs H₁: μ_D ≠ 0 ở mức 5%.",
        rubric: [
          { text: "D = (+2, +3, +1, +2) ⇒ D̄ = 2.0, s_D² = (0+1+1+0)/3 = 2/3, SE = √(2/3)/2 = 1/√6", pts: 0.25, matchAny: ["2/3", "d̄ = 2", "1/√6"] },
          { text: "T = 2 / (1/√6) = 2√6 ≈ 4.90 > 3.182 ⇒ Bác bỏ H₀ (điểm tăng có ý nghĩa thống kê)", pts: 0.25, matchAny: ["2√6", "4.9", "bác bỏ"] }
        ],
        modelAnswer: "• D = (2, 3, 1, 2) ⇒ D̄ = 8/4 = 2.0.\n• Σ(Dᵢ − 2)² = 0 + 1 + 1 + 0 = 2 ⇒ s_D² = 2/3 ⇒ SE = √(2/3) / √4 = 1/√6.\n• T = (2 − 0) / (1/√6) = 2√6 (≈ 4.899) > 3.182 (df = 3) ⇒ Bác bỏ H₀!"
      },
      {
        letter: "b", pts: 0.5, kind: "essay",
        prompt: "Ở Phần 2, tính bảng tần số kỳ vọng Eᵢⱼ dưới giả thuyết độc lập H₀, tính thống kê χ² (phân số tối giản), nêu bậc tự do df và kết luận ở α = 5%.",
        rubric: [
          { text: "E(Sáng, Hoàn tất) = E(Tối, Hoàn tất) = 20; E(Sáng, Bỏ dở) = E(Tối, Bỏ dở) = 30", pts: 0.2, matchAny: ["20", "30"] },
          { text: "χ² = 100/20 + 100/30 + 100/20 + 100/30 = 50/3 ≈ 16.67 > 3.841 (df = 1) ⇒ Bác bỏ H₀", pts: 0.3, matchAny: ["50/3", "16.67", "df = 1", "bác bỏ"] }
        ],
        modelAnswer: "• E = (Tổng hàng × Tổng cột)/100 ⇒ mỗi hàng có E(Hoàn tất) = 50×40/100 = 20 và E(Bỏ dở) = 50×60/100 = 30.\n• χ² = (30−20)²/20 + (20−30)²/30 + (10−20)²/20 + (40−30)²/30 = 5 + 10/3 + 5 + 10/3 = 50/3 (≈ 16.67).\n• Bậc tự do df = (2−1)(2−1) = 1. Vì 16.67 > 3.841 ⇒ Bác bỏ H₀ (tỷ lệ hoàn tất phụ thuộc chế độ giao diện!)."
      },
      {
        letter: "c", pts: 0.4, kind: "essay",
        prompt: "Giải thích vì sao ở Phần 1 ta phải dùng kiểm định t GHÉP CẶP thay vì kiểm định t hai mẫu độc lập.",
        rubric: [
          { text: "Hai lần đo thực hiện trên CÙNG một sinh viên (phụ thuộc theo cặp); lấy hiệu Dᵢ loại bỏ sự chênh lệch năng lực nền giữa các SV", pts: 0.4, matchAny: ["cùng một", "cùng sinh viên", "phụ thuộc", "năng lực nền"] }
        ],
        modelAnswer: "Điểm Trước và Sau thuộc về CÙNG từng sinh viên (không độc lập nhau). Kiểm định ghép cặp tính hiệu Dᵢ = Sauᵢ − Trướcᵢ ngay trong từng người giúp loại bỏ biến thiên năng lực nền sẵn có giữa các SV, tăng lực kiểm định!"
      },
      {
        letter: "d", pts: 0.3, kind: "mcq",
        prompt: "Trong kiểm định χ² cho bảng liên hợp 2×2 ở Phần 2, điều kiện xấp xỉ tiêu chuẩn cần kiểm tra trên bảng kỳ vọng Eᵢⱼ là gì?",
        options: [
          "Mọi ô quan sát Oᵢⱼ phải là số chẵn",
          "Các tần số kỳ vọng Eᵢⱼ đủ lớn (thường mọi Eᵢⱼ ≥ 5)",
          "Tổng hai hàng phải bằng đúng tổng hai cột",
          "Độ lệch chuẩn của bảng phải bằng 1"
        ],
        answer: 1,
        explain: "Xấp xỉ phân phối χ² đòi hỏi tần số KỲ VỌNG Eᵢⱼ đủ lớn (quy ước thông dụng: mọi Eᵢⱼ ≥ 5; ở đây E = 20 và 30 đều thỏa mãn tốt)."
      },
      {
        letter: "e", pts: 0.3, kind: "mcq",
        prompt: "Với hai mảng điểm truoc và sau của 4 sinh viên ở Phần 1, biểu thức nào tính đúng thống kê T ghép cặp?",
        code: "d = sau - truoc",
        options: [
          "d.mean() / d.std(ddof=1)",
          "d.mean() / (d.std(ddof=1) / np.sqrt(d.size))",
          "(sau.mean() - truoc.mean()) / d.size",
          "d.sum() / d.var(ddof=0)"
        ],
        answer: 1,
        explain: "Thống kê t ghép cặp là t 1 mẫu trên d: D̄ / (s_D / √n) = d.mean() / (d.std(ddof=1) / np.sqrt(d.size))."
      }
    ]
  },


  // ==========================================================================
  // SLOT 5 (6 BÀI): TUẦN 12–15 — NHÂN QUẢ, A/B, COHORT/CASE-CONTROL, R²/RSE, LOGISTIC
  // ==========================================================================
  {
    id: "xp-s5-1",
    slot: 5,
    weekTag: "Tuần 12 & 15 · Kết cục tiềm năng (ATE/ATT) & Hồi quy Logistic (Mẫu 12.1, 15.2)",
    title: "Tác động nhân quả ATE/ATT/ATC, Độ chệch chọn mẫu & Hồi quy Logistic",
    stemHtml: `
      <p><strong>Phần 1 (Mẫu 12.1):</strong> Giả sử biết trước bảng kết cục tiềm năng (điểm cuối kỳ) của <strong>6 sinh viên</strong> khi học phương pháp mới <code>Y(1)</code> và phương pháp cũ <code>Y(0)</code>; cột <code>T</code> ghi thực tế sinh viên chọn nhóm mới (1) hay cũ (0):</p>
      <div class="table-wrap"><table class="ex-tbl">
        <thead><tr><th>SV</th><th>T (Thực tế)</th><th>Y(1) — Mới</th><th>Y(0) — Cũ</th><th>Y quan sát</th></tr></thead>
        <tbody>
          <tr><td>1</td><td>1 (Mới)</td><td>86</td><td>80</td><td>86</td></tr>
          <tr><td>2</td><td>1 (Mới)</td><td>84</td><td>78</td><td>84</td></tr>
          <tr><td>3</td><td>1 (Mới)</td><td>82</td><td>76</td><td>82</td></tr>
          <tr><td>4</td><td>0 (Cũ)</td><td>74</td><td>72</td><td>72</td></tr>
          <tr><td>5</td><td>0 (Cũ)</td><td>72</td><td>70</td><td>70</td></tr>
          <tr><td>6</td><td>0 (Cũ)</td><td>70</td><td>68</td><td>68</td></tr>
        </tbody>
      </table></div>
      <p><strong>Phần 2 (Mẫu 15.2):</strong> Một mô hình hồi quy logistic cho <em>log-odds</em> hoàn tất bài tập theo điểm kỹ năng <code>x</code> là <code>η = −4 + 0.08x</code>. <em>(Cho exp(0.8) ≈ 2.23 và ln(3) ≈ 1.10; có thể giữ đáp số chính xác theo hàm mũ)</em>.</p>
    `,
    parts: [
      {
        letter: "a", pts: 0.5, kind: "essay",
        prompt: "Ở Phần 1, tính tác động cá nhân τᵢ = Yᵢ(1) − Yᵢ(0) của từng SV; suy ra ATE, ATT, ATC. Tính hiệu quan sát ngây thơ (TB nhóm T=1 trừ TB nhóm T=0) và độ chệch chọn mẫu (selection bias), rồi kiểm chứng đẳng thức: Hiệu ngây thơ = ATT + Độ chệch chọn mẫu.",
        rubric: [
          { text: "τ = (+6, +6, +6, +2, +2, +2) ⇒ ATE = 4, ATT = 6, ATC = 2", pts: 0.25, matchAny: ["ate = 4", "att = 6", "atc = 2", "ate=4"] },
          { text: "Hiệu ngây thơ = 84 − 70 = 14; Độ chệch chọn mẫu = E[Y(0)|T=1] − E[Y(0)|T=0] = 78 − 70 = 8; 14 = 6 + 8 ✓", pts: 0.25, matchAny: ["14", "78", "8"] }
        ],
        modelAnswer: "• τᵢ = (+6, +6, +6, +2, +2, +2).\n• ATE = (6+6+6+2+2+2)/6 = +4 điểm; ATT (nhóm T=1) = +6 điểm; ATC (nhóm T=0) = +2 điểm.\n• Hiệu quan sát ngây thơ = Ȳ₁ − Ȳ₀ = 84 − 70 = +14 điểm.\n• Độ chệch chọn mẫu = E[Y(0)|T=1] − E[Y(0)|T=0] = 78 − 70 = +8 điểm.\n• Kiểm chứng: Hiệu ngây thơ (14) = ATT (6) + Độ chệch chọn mẫu (8) ✓ (người chọn nhóm Mới vốn đã giỏi sẵn hơn 8 điểm!)."
      },
      {
        letter: "b", pts: 0.5, kind: "essay",
        prompt: "Ở Phần 2, tính log-odds (η), odds và xác suất hoàn tất p̂ do mô hình dự đoán tại x = 40, 50 và 60. Cho biết khi x tăng 10 điểm (40→50 vs 50→60), tỷ số odds hay hiệu xác suất giữ nguyên?",
        rubric: [
          { text: "x=40: η=−0.8, odds=e^(−0.8), p=1/(1+e^0.8)≈0.31; x=50: η=0, odds=1, p=0.5; x=60: η=0.8, odds=e^0.8≈2.23, p=e^0.8/(1+e^0.8)≈0.69", pts: 0.3, matchAny: ["0.5", "2.23", "0.8", "0.69", "0.31"] },
          { text: "Tỷ số odds giữ nguyên bằng exp(0.8) ≈ 2.23 qua mọi bước +10 điểm, còn hiệu xác suất thay đổi tùy vị trí x", pts: 0.2, matchAny: ["tỷ số odds", "odds giữ nguyên", "exp(0.8)"] }
        ],
        modelAnswer: "• x = 40: η = −0.8, odds = e^(−0.8) ≈ 0.448, p = 1/(1 + e^0.8) ≈ 1/3.23 ≈ 0.310.\n• x = 50: η = 0, odds = 1, p = 1/2 = 0.500.\n• x = 60: η = +0.8, odds = e^0.8 ≈ 2.23, p = 1/(1 + e^(−0.8)) = 2.23/3.23 ≈ 0.690.\n• Mỗi khi tăng 10 điểm, tỷ số odds (odds sau / odds trước) LUÔN cố định bằng exp(0.08×10) = exp(0.8) ≈ 2.23; còn chênh lệch xác suất phụ thuộc vào điểm bắt đầu (đường sigmoid cong chứ không thẳng!)."
      },
      {
        letter: "c", pts: 0.4, kind: "essay",
        prompt: "Ở Phần 2, nếu hệ thống chỉ gán nhãn hoàn tất khi xác suất p̂ ≥ 0.75, tìm điểm kỹ năng nguyên x nhỏ nhất đáp ứng ngưỡng này.",
        rubric: [
          { text: "p ≥ 0.75 ⇔ odds ≥ 3 ⇔ −4 + 0.08x ≥ ln(3) ≈ 1.10 ⇒ x ≥ 5.10/0.08 = 63.75 ⇒ x_min = 64", pts: 0.4, matchAny: ["63.75", "64", "ln(3)"] }
        ],
        modelAnswer: "p̂ ≥ 0.75 ⇔ p̂/(1−p̂) ≥ 0.75/0.25 = 3 ⇔ η ≥ ln(3) ≈ 1.10.\n⇒ −4 + 0.08x ≥ 1.10 ⇒ 0.08x ≥ 5.10 ⇒ x ≥ 5.10 / 0.08 = 63.75.\nVì x là số nguyên ⇒ điểm nhỏ nhất cần đạt là x = 64."
      },
      {
        letter: "d", pts: 0.3, kind: "mcq",
        prompt: "Trong mô hình hồi quy logistic η = −4 + 0.08x ở Phần 2, hệ số β₁ = 0.08 được diễn giải đúng như thế nào?",
        options: [
          "Mỗi điểm kỹ năng tăng xác suất hoàn tất thêm đúng 8 điểm phần trăm",
          "Mỗi điểm kỹ năng làm log-odds tăng 0.08 và nhân odds với exp(0.08)",
          "Mỗi điểm kỹ năng làm odds tăng cộng thêm đúng 0.08",
          "Tỷ lệ hoàn tất trung bình của cả lớp là 8%"
        ],
        answer: 1,
        explain: "Hồi quy logistic tuyến tính trên thang log-odds: tăng x thêm 1 đơn vị thì log-odds cộng thêm β₁ = 0.08, tức là odds nhân thêm exp(0.08)."
      },
      {
        letter: "e", pts: 0.3, kind: "mcq",
        prompt: "Với x là mảng điểm kỹ năng và eta = -4 + 0.08 * x, biểu thức NumPy nào tính ĐÚNG xác suất dự đoán p̂?",
        code: "eta = -4 + 0.08 * x",
        options: [
          "1 / (1 + np.exp(eta))",
          "np.log(eta)",
          "1 / (1 + np.exp(-eta))",
          "np.exp(eta)"
        ],
        answer: 2,
        explain: "Hàm sigmoid chuẩn: p = 1 / (1 + e^(−η)) = 1 / (1 + np.exp(-eta)) (cẩn thận dấu trừ trước eta!)."
      }
    ]
  },

  {
    id: "xp-s5-2",
    slot: 5,
    weekTag: "Tuần 13 & 15 · Thí nghiệm A/B & Ma trận nhầm lẫn Logistic (Mẫu 13.4, 15.3)",
    title: "Kiểm định hai tỷ lệ A/B Testing & Ngưỡng tối ưu chi phí phân loại",
    stemHtml: `
      <p><strong>Phần 1 (Mẫu 13.4):</strong> Thử nghiệm A/B gán ngẫu nhiên mỗi người dùng vào đúng 1 giao diện: Giao diện <strong>A</strong> (<code>n_A = 1200</code>, hoàn tất <code>90</code>) và Giao diện <strong>B</strong> (<code>n_B = 1200</code>, hoàn tất <code>126</code>). <em>(Cho √0.0001365 ≈ 0.01168 và z*_(0.025) = 1.96)</em>.</p>
      <p><strong>Phần 2 (Mẫu 15.3):</strong> Mô hình phân loại 8 giao dịch (gán nhãn <code>ŷ = 1</code> khi <code>p ≥ t</code>):</p>
      <div class="table-wrap"><table class="ex-tbl">
        <thead><tr><th>Giao dịch</th><th>1</th><th>2</th><th>3</th><th>4</th><th>5</th><th>6</th><th>7</th><th>8</th></tr></thead>
        <tbody>
          <tr><td>Xác suất p</td><td>0.12</td><td>0.33</td><td>0.45</td><td>0.52</td><td>0.60</td><td>0.71</td><td>0.28</td><td>0.88</td></tr>
          <tr><td>Nhãn thật y</td><td>0</td><td>0</td><td>1</td><td>0</td><td>1</td><td>1</td><td>1</td><td>1</td></tr>
        </tbody>
      </table></div>
    `,
    parts: [
      {
        letter: "a", pts: 0.5, kind: "essay",
        prompt: "Ở Phần 1, tính tỷ lệ hoàn tất p̂_A, p̂_B, chênh lệch (B − A) theo điểm phần trăm, mức tăng tương đối (%). Kiểm định 2 phía H₀: p_A = p_B ở mức α = 5% (kiểm tra điều kiện xấp xỉ chuẩn, tính p̂_gộp, SE_gộp, z và kết luận).",
        rubric: [
          { text: "p̂_A = 7.5%, p̂_B = 10.5%; hiệu = +3 điểm %; tăng tương đối = 3/7.5 = +40%", pts: 0.25, matchAny: ["7.5%", "10.5%", "40%", "3 điểm"] },
          { text: "p̂_gộp = 216/2400 = 0.09 (kỳ vọng 108 và 1092 ≥ 10); SE_gộp ≈ 0.01168; z = 0.03/0.01168 ≈ 2.57 > 1.96 ⇒ Bác bỏ H₀", pts: 0.25, matchAny: ["0.09", "2.57", "bác bỏ"] }
        ],
        modelAnswer: "• p̂_A = 90/1200 = 0.075 (7.5%); p̂_B = 126/1200 = 0.105 (10.5%).\n• Hiệu B − A = +0.03 (+3 điểm phần trăm); mức tăng tương đối = 0.03 / 0.075 = +40%.\n• H₀: p_A = p_B vs H₁: p_A ≠ p_B. Tỷ lệ gộp p̂ = (90+126)/2400 = 216/2400 = 0.09.\n• Số kỳ vọng mỗi nhóm: 1200×0.09 = 108 ≥ 10 và 1200×0.91 = 1092 ≥ 10 (thỏa mãn ✓).\n• SE_gộp = √(0.09×0.91×(1/1200 + 1/1200)) = √0.0001365 ≈ 0.01168.\n• z = (0.105 − 0.075)/0.01168 ≈ +2.57. Vì |z| = 2.57 > 1.96 ⇒ Bác bỏ H₀ ở mức 5% (giao diện B làm tăng tỷ lệ hoàn tất có ý nghĩa thống kê!)."
      },
      {
        letter: "b", pts: 0.5, kind: "essay",
        prompt: "Ở Phần 2, lập ma trận nhầm lẫn 2×2 (TP, FP, TN, FN), tính tỷ lệ phân loại sai, Precision và Recall tại hai ngưỡng t = 0.5 và t = 0.4. Khi hạ ngưỡng 0.5 → 0.4, giao dịch nào đổi nhãn dự đoán?",
        rubric: [
          { text: "t=0.5: TP=3, FP=1, TN=2, FN=2 ⇒ sai 3/8 (37.5%), Prec = 3/4, Rec = 3/5", pts: 0.25, matchAny: ["3/8", "3/4", "3/5", "fn=2", "fn = 2"] },
          { text: "t=0.4: GD3 (p=0.45, y=1) đổi 0→1 ⇒ TP=4, FP=1, TN=2, FN=1 ⇒ sai 2/8 (25%), Prec = 4/5, Rec = 4/5", pts: 0.25, matchAny: ["gd3", "giao dịch 3", "4/5", "2/8"] }
        ],
        modelAnswer: "• Ngưỡng t = 0.5: dự đoán 1 ở GD {4, 5, 6, 8} ⇒ TP = 3 (GD5,6,8), FP = 1 (GD4), TN = 2 (GD1,2), FN = 2 (GD3,7).\n  → Tỷ lệ sai = 3/8 (37.5%); Precision = 3/4 (75%); Recall = 3/5 (60%).\n• Ngưỡng t = 0.4: GD3 (p = 0.45, y = 1) chuyển từ ŷ=0 sang ŷ=1 ⇒ TP = 4, FP = 1, TN = 2, FN = 1.\n  → Tỷ lệ sai = 2/8 (25%); Precision = 4/5 (80%); Recall = 4/5 (80%)."
      },
      {
        letter: "c", pts: 0.4, kind: "essay",
        prompt: "Ở Phần 2, xét thêm ngưỡng t = 0.3. Biết mỗi Dương tính giả (FP) tốn 2 đơn vị, mỗi Âm tính giả (FN) tốn 10 đơn vị. Tính tổng tổn thất của 3 ngưỡng (0.5 ; 0.4 ; 0.3) và chọn ngưỡng tối ưu.",
        rubric: [
          { text: "t=0.5: 2(1)+10(2) = 22; t=0.4: 2(1)+10(1) = 12; t=0.3 (GD2 đổi thành FP): 2(2)+10(1) = 14 ⇒ Chọn t = 0.4 (12đ nhỏ nhất!)", pts: 0.4, matchAny: ["22", "12", "14", "0.4"] }
        ],
        modelAnswer: "• t = 0.5 (FP=1, FN=2): Chi phí = 2×1 + 10×2 = 22 đơn vị.\n• t = 0.4 (FP=1, FN=1): Chi phí = 2×1 + 10×1 = 12 đơn vị.\n• t = 0.3: GD2 (p = 0.33, y = 0) bị gán thành 1 ⇒ FP = 2, FN = 1 ⇒ Chi phí = 2×2 + 10×1 = 14 đơn vị.\n⇒ Chọn ngưỡng t = 0.4 vì tổng tổn thất thấp nhất (12 đơn vị)."
      },
      {
        letter: "d", pts: 0.3, kind: "mcq",
        prompt: "Điều gì LUÔN đúng khi ta hạ thấp ngưỡng quyết định t trên cùng một tập dữ liệu ở Phần 2?",
        options: [
          "Số giao dịch được gán nhãn dự đoán lớp 1 không giảm",
          "Precision luôn tăng đơn điệu",
          "Tổng tổn thất kinh tế luôn giảm xuống",
          "Số dương tính giả (FP) luôn giảm"
        ],
        answer: 0,
        explain: "Khi hạ ngưỡng t, mọi điểm trước đây thỏa p ≥ t_cũ chắc chắn vẫn thỏa p ≥ t_mới ⇒ tập gán lớp 1 chỉ có thể giữ nguyên hoặc tăng (Recall không giảm, FP cũng không giảm, còn Precision có thể tăng hoặc giảm)."
      },
      {
        letter: "e", pts: 0.3, kind: "mcq",
        prompt: "Với mảng p (xác suất dự đoán) và y (nhãn thật) ở Phần 2, dòng lệnh cuối in ra đại lượng nào?",
        code: "nhan = p >= 0.4\nprint(((nhan == 1) & (y == 0)).sum())",
        options: [
          "Tỷ lệ phân loại sai",
          "Số âm tính giả (FN)",
          "Số dương tính thật (TP)",
          "Số dương tính giả (FP)"
        ],
        answer: 3,
        explain: "Dự đoán là 1 (nhan == 1) nhưng nhãn thật lại là 0 (y == 0) ⇒ chính là số Dương tính giả (False Positives = FP)."
      }
    ]
  },

  {
    id: "xp-s5-3",
    slot: 5,
    weekTag: "Tuần 13 & 14 · Thuần tập vs Bệnh–chứng (RR/OR) & R², RSE (Mẫu 13.5, 14.3)",
    title: "Nghiên cứu Thuần tập vs Bệnh–chứng (RD/RR/OR) & Đánh giá hồi quy (R², RSE)",
    stemHtml: `
      <p><strong>Phần 1 (Mẫu 13.5):</strong> Hai nghiên cứu về phơi nhiễm bụi và bệnh hô hấp:</p>
      <div class="table-wrap"><table class="ex-tbl">
        <thead><tr><th>Nghiên cứu</th><th>Nhóm chọn ban đầu</th><th>Kết quả ghi nhận</th></tr></thead>
        <tbody>
          <tr><td>I (theo dõi cùng kỳ)</td><td>100 người phơi nhiễm</td><td>20 mắc mới</td></tr>
          <tr><td>I (theo dõi cùng kỳ)</td><td>200 người không phơi nhiễm</td><td>20 mắc mới</td></tr>
          <tr><td>II (chọn theo bệnh)</td><td>40 ca bệnh</td><td>24 từng phơi nhiễm</td></tr>
          <tr><td>II (chọn theo bệnh)</td><td>80 người chứng (không bệnh)</td><td>24 từng phơi nhiễm</td></tr>
        </tbody>
      </table></div>
      <p><strong>Phần 2 (Mẫu 14.3):</strong> Hai mô hình hồi quy tuyến tính đơn có hệ số chặn dự đoán thời gian xử lý (đơn vị: <strong>giây</strong>) trên hai mẫu độc lập: Mẫu <strong>A</strong> (<code>n = 32, RSS = 120 giây², TSS = 600 giây²</code>) và Mẫu <strong>B</strong> (<code>n = 12, RSS = 90 giây², TSS = 450 giây²</code>).</p>
    `,
    parts: [
      {
        letter: "a", pts: 0.5, kind: "essay",
        prompt: "Ở Phần 1, gọi tên thiết kế của Nghiên cứu I và II. Với I, tính nguy cơ hai nhóm, hiệu nguy cơ (RD), tỷ số nguy cơ (RR) và tỷ số odds (OR). Với II, tính OR và cho biết nếu nhân đôi số người chứng ở cả hai mức phơi nhiễm thì OR đổi ra sao.",
        rubric: [
          { text: "I là Thuần tập (Cohort): R₁=0.20, R₀=0.10, RD=+0.10, RR=2, OR_I = (20×180)/(80×20) = 9/4 = 2.25", pts: 0.25, matchAny: ["thuần tập", "cohort", "rr = 2", "rr=2", "2.25", "9/4"] },
          { text: "II là Bệnh–chứng (Case–Control): OR_II = (24×56)/(16×24) = 7/2 = 3.5; nhân đôi nhóm chứng ở cả 2 mức thì OR KHÔNG ĐỔI", pts: 0.25, matchAny: ["bệnh", "case", "3.5", "7/2", "không đổi"] }
        ],
        modelAnswer: "• Nghiên cứu I — Thuần tập (Cohort): R₁ = 20/100 = 0.20; R₀ = 20/200 = 0.10 ⇒ RD = +0.10 (10 điểm %); RR = 0.20/0.10 = 2; OR_I = (20/80)/(20/180) = 9/4 = 2.25 (OR ≠ RR vì odds = p/(1−p) khác nguy cơ p khi bệnh không quá hiếm).\n• Nghiên cứu II — Bệnh–chứng (Case–Control): Ca bệnh (24 phơi nhiễm, 16 không), Chứng (24 phơi nhiễm, 56 không) ⇒ OR_II = (24×56)/(16×24) = 56/16 = 7/2 = 3.5.\n• Nếu nhân đôi nhóm chứng (48 và 112), cả tử và mẫu của OR cùng nhân 2 ⇒ OR hoàn toàn KHÔNG ĐỔI!"
      },
      {
        letter: "b", pts: 0.5, kind: "essay",
        prompt: "Ở Phần 2, tính RSE = √(RSS/(n−2)) và R² cho từng mẫu A, B (ghi rõ đơn vị). So sánh xếp hạng hai mẫu theo R², theo RSS và theo RSE rồi giải thích sự khác nhau.",
        rubric: [
          { text: "Mẫu A: RSE = √(120/30) = 2 giây, R² = 1 − 120/600 = 0.80 (không đơn vị); Mẫu B: RSE = √(90/10) = 3 giây, R² = 1 − 90/450 = 0.80", pts: 0.3, matchAny: ["2 giây", "3 giây", "0.8", "80%"] },
          { text: "Cùng R²=0.80 nhưng Mẫu B có RSE lớn hơn (3s > 2s) dù RSS nhỏ hơn (90 < 120), do cỡ mẫu B nhỏ hơn nên chia cho bậc tự do (n−2=10) nhỏ hơn 30", pts: 0.2, matchAny: ["bậc tự do", "n-2", "n−2", "cỡ mẫu"] }
        ],
        modelAnswer: "• Mẫu A: RSE_A = √(120 / 30) = √4 = 2 giây; R²_A = 1 − 120/600 = 0.80 (80%, không đơn vị).\n• Mẫu B: RSE_B = √(90 / 10) = √9 = 3 giây; R²_B = 1 − 90/450 = 0.80 (80%, không đơn vị).\n• Nhận xét: Hai mẫu có R² BẰNG NHAU (0.80), nhưng Mẫu B phân tán phần dư lớn hơn theo thang giây (RSE 3s > 2s). Dù RSS_B (90) < RSS_A (120), vì B chỉ có n−2 = 10 bậc tự do (so với 30 của A) nên sai số bình phương trung bình của B lớn hơn!"
      },
      {
        letter: "c", pts: 0.4, kind: "essay",
        prompt: "Ở Phần 2, nếu đổi toàn bộ số đo thời gian xử lý từ giây sang mili-giây (1 giây = 1000 ms), hỏi RSS, RSE và R² thay đổi như thế nào?",
        rubric: [
          { text: "RSS nhân 1000² = 10⁶ lần (đơn vị ms²); RSE nhân 1000 lần (2000 ms và 3000 ms); R² KHÔNG ĐỔI (vẫn là 0.80)", pts: 0.4, matchAny: ["10^6", "10⁶", "1000", "không đổi"] }
        ],
        modelAnswer: "• Nhân mọi giá trị y với 1000: phần dư nhân 1000 ⇒ RSS nhân 1000² = 10⁶ lần (đơn vị ms²).\n• RSE = √(RSS/(n−2)) nhân 1000 lần (RSE_A = 2000 ms, RSE_B = 3000 ms).\n• R² = 1 − RSS/TSS hoàn toàn KHÔNG ĐỔI (vẫn bằng 0.80 vì cả RSS và TSS cùng nhân 10⁶ triệt tiêu nhau!)."
      },
      {
        letter: "d", pts: 0.3, kind: "mcq",
        prompt: "Vì sao tỷ lệ ca bệnh trong mẫu Nghiên cứu II (40 / 120) KHÔNG cho trực tiếp nguy cơ mắc bệnh trong tổng thể?",
        options: [
          "Vì OR của bảng 2×2 luôn bằng 1",
          "Vì số người chứng lớn hơn số ca bệnh",
          "Vì số ca bệnh và số người chứng bị ấn định trước bởi cơ chế chọn mẫu (40 ca, 80 chứng)",
          "Vì không có người phơi nhiễm nào mắc bệnh"
        ],
        answer: 2,
        explain: "Trong nghiên cứu bệnh–chứng, nhà nghiên cứu chủ động ấn định tỷ lệ chọn ca và chứng (40 ca, 80 chứng), nên tỷ lệ 40/120 chỉ là tỷ lệ thiết kế chứ không phải tỷ lệ bệnh ngoài tổng thể."
      },
      {
        letter: "e", pts: 0.3, kind: "mcq",
        prompt: "Với hai danh sách [phơi nhiễm, không phơi nhiễm] của nhóm ca bệnh và nhóm chứng ở Nghiên cứu II, lệnh nào tính đúng OR?",
        code: "case = [24, 16]\nctrl = [24, 56]",
        options: [
          "(24 / 40) / (24 / 80)",
          "(case[0] * ctrl[1]) / (case[1] * ctrl[0])",
          "(24 + 24) / (16 + 56)",
          "(case[1] * ctrl[0]) / (case[0] * ctrl[1])"
        ],
        answer: 1,
        explain: "OR = (a·d)/(b·c) = (24 × 56) / (16 × 24) = (case[0] * ctrl[1]) / (case[1] * ctrl[0]) = 3.5."
      }
    ]
  },

  {
    id: "xp-s5-4",
    slot: 5,
    weekTag: "Tuần 13 & 15 · Thí nghiệm phân khối & Quá khớp đa thức (Mẫu 13.3, 15.1)",
    title: "Ước lượng tác động trong Thí nghiệm phân khối & Quá khớp đa thức (RMSE/RSS)",
    stemHtml: `
      <p><strong>Phần 1 (Mẫu 13.3):</strong> Mỗi lớp có đúng <strong>30 sinh viên</strong>. Các lớp chia làm 2 khối (đầu vào Cao / Thấp), trong mỗi khối bốc thăm một nửa số lớp dùng phương pháp Mới:</p>
      <div class="table-wrap"><table class="ex-tbl">
        <thead><tr><th>Khối đầu vào</th><th>Điểm TB các lớp Mới</th><th>Điểm TB các lớp Cũ</th></tr></thead>
        <tbody>
          <tr><td>Cao (4 lớp)</td><td>84, 86</td><td>80, 82</td></tr>
          <tr><td>Thấp (6 lớp)</td><td>72, 74, 76</td><td>66, 68, 70</td></tr>
        </tbody>
      </table></div>
      <p><strong>Phần 2 (Mẫu 15.1):</strong> Đánh giá 5 mô hình hồi quy đa thức trên cùng tập huấn luyện và cùng tập ngoài mẫu (<code>n_test = 100</code> quan sát, đơn vị: giây):</p>
      <div class="table-wrap"><table class="ex-tbl">
        <thead><tr><th>Bậc đa thức</th><th>1</th><th>2</th><th>4</th><th>8</th><th>12</th></tr></thead>
        <tbody>
          <tr><td>RMSE huấn luyện (s)</td><td>0.80</td><td>0.41</td><td>0.22</td><td>0.09</td><td>0.02</td></tr>
          <tr><td>RMSE ngoài mẫu (s)</td><td>0.84</td><td>0.47</td><td>0.25</td><td>1.90</td><td>9.70</td></tr>
        </tbody>
      </table></div>
    `,
    parts: [
      {
        letter: "a", pts: 0.5, kind: "essay",
        prompt: "Ở Phần 1, xác định đơn vị phân bổ, tổng số lớp, chênh lệch (Mới − Cũ) trong mỗi khối. Tính tác động trung bình có trọng số cho 10 lớp tham gia (so với trung bình không trọng số) và cho quần thể đích mới có 70% sinh viên khối Cao.",
        rubric: [
          { text: "Đơn vị phân bổ: lớp học (10 lớp); hiệu khối Cao = 85−81 = +4; hiệu khối Thấp = 74−68 = +6", pts: 0.25, matchAny: ["10 lớp", "+4", "+6", "4", "6"] },
          { text: "ATE tham gia = 0.4×4 + 0.6×6 = 5.2 (khác TB thường 5.0); ATE quần thể 70% Cao = 0.7×4 + 0.3×6 = 4.6", pts: 0.25, matchAny: ["5.2", "4.6"] }
        ],
        modelAnswer: "• Đơn vị phân bổ: lớp học (tổng 10 lớp = 300 SV). Hiệu Mới − Cũ: Khối Cao = 85 − 81 = +4 điểm; Khối Thấp = 74 − 68 = +6 điểm.\n• ATE cho toàn bộ 10 lớp tham gia (trọng số 4/10 và 6/10): 0.4×4 + 0.6×6 = 1.6 + 3.6 = +5.2 điểm (lớn hơn trung bình không trọng số (4+6)/2 = 5.0 vì khối Thấp chiếm tỷ trọng lớn hơn).\n• Quần thể đích 70% khối Cao: 0.7×4 + 0.3×6 = 2.8 + 1.8 = +4.6 điểm (khác 5.2 vì cơ cấu quần thể đích đổi trong khi tác động ở hai khối khác nhau!)."
      },
      {
        letter: "b", pts: 0.5, kind: "essay",
        prompt: "Ở Phần 2, tính khoảng cách (RMSE ngoài mẫu − RMSE huấn luyện) cho từng bậc; chỉ ra bậc có RMSE huấn luyện nhỏ nhất, bậc có RMSE ngoài mẫu nhỏ nhất và bước tăng bậc đầu tiên xuất hiện dấu hiệu quá khớp.",
        rubric: [
          { text: "Khoảng cách: bậc 1 (0.04), bậc 2 (0.06), bậc 4 (0.03), bậc 8 (1.81), bậc 12 (9.68)", pts: 0.25, matchAny: ["0.04", "0.03", "1.81", "9.68"] },
          { text: "Train nhỏ nhất: bậc 12; Ngoài mẫu nhỏ nhất: bậc 4; Bước đầu quá khớp: 4 → 8 (train giảm 0.22→0.09 nhưng test tăng vọt 0.25→1.90)", pts: 0.25, matchAny: ["bậc 12", "bậc 4", "4 → 8", "4->8", "4 sang 8"] }
        ],
        modelAnswer: "• Hiệu (RMSE ngoài mẫu − RMSE huấn luyện): Bậc 1: 0.04s · Bậc 2: 0.06s · Bậc 4: 0.03s · Bậc 8: 1.81s · Bậc 12: 9.68s.\n• RMSE huấn luyện nhỏ nhất: bậc 12 (0.02s). RMSE ngoài mẫu nhỏ nhất: bậc 4 (0.25s).\n• Bước tăng đầu tiên mà RMSE huấn luyện giảm nhưng RMSE ngoài mẫu tăng: từ bậc 4 sang bậc 8 (quá khớp rõ rệt!)."
      },
      {
        letter: "c", pts: 0.4, kind: "essay",
        prompt: "Ở Phần 2, với tập ngoài mẫu n = 100 quan sát, tính tổng bình phương sai số dự đoán (RSS) trên tập ngoài mẫu của bậc 4 và bậc 8; nêu RMSE ngoài mẫu tăng thêm bao nhiêu giây khi chuyển từ bậc 4 sang bậc 8.",
        rubric: [
          { text: "RSS = n·RMSE² ⇒ Bậc 4: 100×0.25² = 6.25 giây²; Bậc 8: 100×1.90² = 361 giây²; RMSE tăng thêm 1.65 giây", pts: 0.4, matchAny: ["6.25", "361", "1.65"] }
        ],
        modelAnswer: "Do RMSE = √(RSS / n) ⇒ RSS = n · RMSE²:\n• Bậc 4: RSS_test = 100 × 0.25² = 100 × 0.0625 = 6.25 giây².\n• Bậc 8: RSS_test = 100 × 1.90² = 100 × 3.61 = 361 giây².\n• Chuyển từ bậc 4 sang bậc 8 làm RMSE ngoài mẫu tăng thêm 1.90 − 0.25 = +1.65 giây."
      },
      {
        letter: "d", pts: 0.3, kind: "mcq",
        prompt: "Dựa vào cả hai hàng RMSE ở Phần 2, nhận định nào về mô hình đa thức bậc 12 là chính xác?",
        options: [
          "Đây là mô hình nên chọn triển khai cho người dùng mới vì lỗi huấn luyện nhỏ nhất",
          "Nhiễu đo lường trong dữ liệu đã bị loại bỏ hoàn toàn",
          "Đường khớp rất sát dữ liệu huấn luyện nhưng sai số rất lớn trên dữ liệu ngoài mẫu (quá khớp nặng)",
          "Mô hình bậc 12 bị thiếu khớp (underfitting)"
        ],
        answer: 2,
        explain: "Train RMSE = 0.02s nhưng Test RMSE nhảy vọt lên 9.70s là dấu hiệu kinh điển của quá khớp (overfitting) — học thuộc cả nhiễu của tập huấn luyện."
      },
      {
        letter: "e", pts: 0.3, kind: "mcq",
        prompt: "Đoạn mã NumPy dưới đây trên dữ liệu Phần 2 in ra giá trị nào?",
        code: "bac = np.array([1, 2, 4, 8, 12])\nloi = np.array([0.84, 0.47, 0.25, 1.90, 9.70])\nprint(bac[loi.argmin()])",
        options: ["4", "0.25", "12", "2"],
        answer: 0,
        explain: "loi.argmin() trả về chỉ số của phần tử nhỏ nhất trong loi (0.25 ở vị trí index = 2) ⇒ bac[2] = 4."
      }
    ]
  },

  {
    id: "xp-s5-5",
    slot: 5,
    weekTag: "Tuần 13 · Hiệu lực nội/ngoại tại & Chuẩn hóa theo tầng (Mẫu 13.1, 13.2)",
    title: "Thiết kế cụm (Cluster), Hiệu lực Nội/Ngoại tại & Chuẩn hóa theo tầng tuổi",
    stemHtml: `
      <p><strong>Phần 1 (Mẫu 13.1):</strong> Hai thiết kế đánh giá phương pháp dạy mới so với cũ:</p>
      <div class="table-wrap"><table class="ex-tbl">
        <thead><tr><th>Thiết kế</th><th>Cách tuyển lớp</th><th>Cách chia nhóm</th><th>Đo kết quả</th></tr></thead>
        <tbody>
          <tr><td>A</td><td>8 lớp tự nguyện</td><td>Bốc thăm 4 lớp Mới, 4 lớp Cũ</td><td>Điểm từng SV (30 SV/lớp)</td></tr>
          <tr><td>B</td><td>8 lớp chọn ngẫu nhiên toàn trường</td><td>Giảng viên tự chọn Mới hoặc Cũ</td><td>Điểm từng SV</td></tr>
        </tbody>
      </table></div>
      <p><strong>Phần 2 (Mẫu 13.2):</strong> Tỷ lệ hồi phục của hai phương pháp điều trị trong một nghiên cứu quan sát phân theo nhóm tuổi:</p>
      <div class="table-wrap"><table class="ex-tbl">
        <thead><tr><th>Nhóm tuổi</th><th>Mới (khỏi / tổng)</th><th>Cũ (khỏi / tổng)</th></tr></thead>
        <tbody>
          <tr><td>Dưới 50</td><td>72 / 80</td><td>171 / 190</td></tr>
          <tr><td>Từ 50 trở lên</td><td>40 / 120</td><td>22 / 60</td></tr>
        </tbody>
      </table></div>
    `,
    parts: [
      {
        letter: "a", pts: 0.5, kind: "essay",
        prompt: "Ở Phần 1, so sánh Hiệu lực nội tại (suy luận nhân quả) và Hiệu lực bên ngoài (khái quát ra toàn trường) giữa A và B. Ở A, tính số điểm quan sát và số đơn vị phân bổ; giải thích vì sao không thể xem 240 SV là 240 lần gán độc lập.",
        rubric: [
          { text: "A mạnh hiệu lực nội tại (nhờ bốc thăm gán nhóm) nhưng yếu ngoại tại (tự nguyện); B mạnh ngoại tại (chọn ngẫu nhiên) nhưng yếu nội tại (GV tự chọn)", pts: 0.25, matchAny: ["nội tại", "bên ngoài", "ngoại tại", "tự nguyện", "ngẫu nhiên"] },
          { text: "A có 240 điểm quan sát nhưng chỉ có 8 đơn vị phân bổ (8 lớp); cả 30 SV trong cùng lớp cùng nhận 1 phương pháp nên không gán độc lập từng SV", pts: 0.25, matchAny: ["240", "8 lớp", "8 đơn vị"] }
        ],
        modelAnswer: "• Hiệu lực nội tại: A tốt hơn B (nhờ gán ngẫu nhiên 4/4 lớp, giảm nhiễu chọn phương pháp); B dễ bị nhiễu do giảng viên tự chọn.\n• Hiệu lực bên ngoài: B tốt hơn A (vì 8 lớp rút ngẫu nhiên từ toàn trường); A chỉ chọn lớp tự nguyện nên khó khái quát.\n• Ở A: số điểm quan sát = 8 × 30 = 240 sinh viên, nhưng số đơn vị phân bổ chỉ là 8 LỚP. Không thể xem 240 điểm là 240 lần gán độc lập vì việc bốc thăm thực hiện ở cấp lớp (cả 30 SV cùng lớp luôn nhận chung 1 phương pháp)."
      },
      {
        letter: "b", pts: 0.5, kind: "essay",
        prompt: "Ở Phần 2, tính tỷ lệ người dưới 50 tuổi ở mỗi nhóm điều trị (nhận xét cân bằng biến nền). Tính tỷ lệ hồi phục THÔ của từng nhóm, hiệu thô (Mới − Cũ) và hiệu (Mới − Cũ) riêng trong từng tầng tuổi.",
        rubric: [
          { text: "Tỷ lệ <50: Mới = 80/200 = 40%, Cũ = 190/250 = 76% ⇒ Mất cân bằng tuổi nặng (có chồng lấn nhưng không cân bằng!)", pts: 0.25, matchAny: ["40%", "76%", "mất cân bằng", "không cân bằng"] },
          { text: "Thô: Mới = 112/200 = 56%, Cũ = 193/250 = 77.2% (hiệu −21.2 điểm %); Tầng <50: 90%−90% = 0%; Tầng 50+: 1/3 − 11/30 = −1/30 (−3.33 điểm %)", pts: 0.25, matchAny: ["56%", "77.2%", "-21.2", "−21.2", "90%", "-1/30"] }
        ],
        modelAnswer: "• Tỷ lệ <50 tuổi: nhóm Mới = 80/200 = 40%, nhóm Cũ = 190/250 = 76% ⇒ cả 2 tầng đều có người của 2 nhóm (có chồng lấn) nhưng cơ cấu tuổi mất cân bằng mạnh!\n• Tỷ lệ hồi phục thô: Mới = (72+40)/200 = 112/200 = 56%; Cũ = (171+22)/250 = 193/250 = 77.2% ⇒ Hiệu thô = −21.2 điểm %.\n• Trong từng tầng: dưới 50 tuổi đều là 90% (72/80 và 171/190 ⇒ hiệu = 0%); từ 50 trở lên là 40/120 = 1/3 (33.33%) vs 22/60 = 11/30 (36.67%) ⇒ hiệu = −1/30 (−3.33 điểm %)."
      },
      {
        letter: "c", pts: 0.4, kind: "essay",
        prompt: "Ở Phần 2, chuẩn hóa tỷ lệ hồi phục của cả hai nhóm theo cùng cơ cấu tuổi (60% dưới 50 và 40% từ 50 trở lên), tính hiệu (Mới − Cũ) sau chuẩn hóa và so sánh với hiệu thô ở ý b.",
        rubric: [
          { text: "Mới_std = 0.6×0.9 + 0.4×(1/3) = 101/150 (≈67.33%); Cũ_std = 0.6×0.9 + 0.4×(11/30) = 103/150 (≈68.67%); hiệu = −2/150 = −1/75 (≈ −1.33 điểm %)", pts: 0.4, matchAny: ["101/150", "103/150", "-1/75", "−1/75", "-1.33", "−1.33", "67.3", "68.7"] }
        ],
        modelAnswer: "• Mới (chuẩn hóa) = 0.6×(9/10) + 0.4×(1/3) = 0.54 + 2/15 = 101/150 (≈ 67.33%).\n• Cũ (chuẩn hóa) = 0.6×(9/10) + 0.4×(11/30) = 0.54 + 22/150 = 103/150 (≈ 68.67%).\n• Hiệu sau chuẩn hóa = −2/150 = −1/75 (≈ −1.33 điểm %), thu hẹp cực mạnh so với hiệu thô −21.2 điểm % vì phần lớn chênh lệch thô chỉ do nhiễu cơ cấu tuổi!"
      },
      {
        letter: "d", pts: 0.3, kind: "mcq",
        prompt: "Trong Thiết kế A ở Phần 1, bổ sung đối tượng nào (và thực hiện gán phương pháp ở cấp đó) mới làm TĂNG số đơn vị phân bổ?",
        options: [
          "Thêm một sinh viên mới vào một lớp cũ",
          "Thêm một lớp học mới và bốc thăm phương pháp cho lớp đó",
          "Tổ chức thêm bài kiểm tra thứ hai cho cùng sinh viên",
          "Tăng số câu hỏi trong đề kiểm tra"
        ],
        answer: 1,
        explain: "Vì đơn vị phân bổ là LỚP HỌC, chỉ khi thêm lớp mới (cụm mới) mới tăng số đơn vị phân bổ."
      },
      {
        letter: "e", pts: 0.3, kind: "mcq",
        prompt: "Mỗi hàng của df ở Phần 2 là một cặp (tuổi, điều trị) với cột v (số khỏi) và n (số người). Lệnh nào tính ĐÚNG tỷ lệ hồi phục thô theo từng nhóm điều trị?",
        code: 'g = df.groupby("dieu_tri")',
        options: [
          'g["n"].sum() / g["v"].sum()',
          'g["v"].sum() / g["n"].sum()',
          'g["v"].mean()',
          '(df.v / df.n).mean()'
        ],
        answer: 1,
        explain: "Tỷ lệ hồi phục thô = (tổng số người khỏi trong nhóm) / (tổng số người của nhóm) = g['v'].sum() / g['n'].sum()."
      }
    ]
  },

  {
    id: "xp-s5-6",
    slot: 5,
    weekTag: "Tuần 12 & 14 · 3 Giả định Nhân quả & Kiểm định Tương quan Pearson (Mẫu 12.2, 14.1)",
    title: "Ba Giả định Nhân quả (SUTVA/Ignorability/Positivity) & Kiểm định tương quan trên bảng tần số",
    stemHtml: `
      <p><strong>Phần 1 (Mẫu 12.2):</strong> Đánh giá phương pháp học Mới vs Cũ trong một trường: (1) Toàn bộ sinh viên <strong>năm nhất</strong> bị bắt buộc dùng cách Mới; (2) Sinh viên các năm sau tự chọn, nhưng <strong>động cơ học tập</strong> (ảnh hưởng cả lựa chọn lẫn điểm) không được ghi nhận; (3) Tài liệu nhóm Mới bị <strong>chia sẻ</strong> sang nhóm Cũ.</p>
      <p><strong>Phần 2 (Mẫu 14.1):</strong> Bảng tần số điểm tốt nghiệp <code>x</code> và lương <code>y</code> (triệu đồng/tháng) của <strong>12 người</strong> chọn độc lập <em>(cho ngưỡng kiểm định 2 phía t*_(10, 0.025) = 2.228 và √(10/39) ≈ 0.506)</em>:</p>
      <div class="table-wrap"><table class="ex-tbl">
        <thead><tr><th>Điểm x</th><th>Lương y (triệu)</th><th>Số người f</th></tr></thead>
        <tbody>
          <tr><td>2</td><td>10</td><td>3</td></tr>
          <tr><td>2</td><td>14</td><td>1</td></tr>
          <tr><td>4</td><td>10</td><td>1</td></tr>
          <tr><td>4</td><td>14</td><td>7</td></tr>
        </tbody>
      </table></div>
    `,
    parts: [
      {
        letter: "a", pts: 0.5, kind: "essay",
        prompt: "Ở Phần 1, gắn đúng từng chi tiết (1), (2), (3) với một trong ba giả định nhân quả bị đe dọa (Positivity/chồng lấn, Ignorability/không nhiễu có điều kiện, SUTVA/xử lý ổn định) và giải thích ngắn gọn vì sao.",
        rubric: [
          { text: "(1) Năm nhất bắt buộc Mới → vi phạm Positivity / chồng lấn (không có đối chứng ở tầng năm 1)", pts: 0.17, matchAny: ["positivity", "chồng lấn"] },
          { text: "(2) Động cơ không ghi nhận → vi phạm Ignorability / không nhiễu có điều kiện (nhiễu ẩn)", pts: 0.17, matchAny: ["ignorability", "không nhiễu", "nhiễu ẩn"] },
          { text: "(3) Chia sẻ tài liệu → vi phạm SUTVA / không lan tỏa (can thiệp người này ảnh hưởng người kia)", pts: 0.16, matchAny: ["sutva", "lan tỏa", "ổn định"] }
        ],
        modelAnswer: "• (1) Năm nhất bắt buộc cách Mới ⇒ vi phạm Positivity (chồng lấn), vì xác suất nhận cách Cũ ở năm nhất bằng 0 nên không có nhóm đối chứng để so sánh.\n• (2) Động cơ học tập không đo ⇒ vi phạm Ignorability (không nhiễu có điều kiện), gây nhiễu ẩn làm chênh lệch điểm bị trộn lẫn với sự khác biệt về động cơ.\n• (3) Chia sẻ tài liệu giữa hai nhóm ⇒ vi phạm SUTVA (tính ổn định/không lan tỏa), vì người ở nhóm Cũ bị ảnh hưởng gián tiếp bởi điều trị của nhóm Mới."
      },
      {
        letter: "b", pts: 0.5, kind: "essay",
        prompt: "Ở Phần 2, tính x̄, ȳ, các tổng S_xx, S_yy, S_xy trên cả 12 người (nhân theo tần số f), suy ra hệ số tương quan Pearson r, phương trình đường hồi quy OLS ŷ = b₀ + b₁x và dự đoán lương khi x = 3.",
        rubric: [
          { text: "x̄ = 10/3, ȳ = 38/3; S_xx = 32/3, S_yy = 128/3, S_xy = 40/3 ⇒ r = 40/64 = 5/8 = 0.625", pts: 0.3, matchAny: ["10/3", "32/3", "40/3", "5/8", "0.625"] },
          { text: "b₁ = 5/4 = 1.25, b₀ = 8.5 ⇒ ŷ = 8.5 + 1.25x; tại x = 3 ⇒ ŷ = 12.25 triệu", pts: 0.2, matchAny: ["1.25", "8.5", "12.25"] }
        ],
        modelAnswer: "• n = 3+1+1+7 = 12. x̄ = (2×4 + 4×8)/12 = 10/3; ȳ = (10×4 + 14×8)/12 = 38/3.\n• S_xx = 4(−4/3)² + 8(2/3)² = 32/3; S_yy = 4(−8/3)² + 8(4/3)² = 128/3.\n• S_xy = 3(−4/3)(−8/3) + 1(−4/3)(4/3) + 1(2/3)(−8/3) + 7(2/3)(4/3) = 40/3.\n• Pearson r = (40/3) / √((32/3)(128/3)) = (40/3)/(64/3) = 5/8 = 0.625.\n• b₁ = S_xy / S_xx = 40/32 = 1.25; b₀ = 38/3 − 1.25×(10/3) = 8.5 ⇒ ŷ = 8.5 + 1.25x.\n• Tại x = 3: ŷ = 8.5 + 3.75 = 12.25 triệu đồng/tháng."
      },
      {
        letter: "c", pts: 0.4, kind: "essay",
        prompt: "Ở Phần 2, kiểm định hai phía giả thuyết H₀: ρ = 0 ở mức α = 5% bằng công thức t = r√((n−2)/(1−r²)). Xác định rõ cỡ mẫu n (giải thích vì sao không lấy n = 4) và nêu quyết định.",
        rubric: [
          { text: "Cỡ mẫu n = 12 người (tổng cột tần số f, KHÔNG phải 4 hàng bảng!), bậc tự do df = 10", pts: 0.15, matchAny: ["n = 12", "12 người", "df = 10"] },
          { text: "t = (5/8)√(10 / (39/64)) = 5√(10/39) ≈ 2.53 > 2.228 ⇒ Bác bỏ H₀ (có liên hệ tuyến tính có ý nghĩa ở mức 5%)", pts: 0.25, matchAny: ["2.53", "5√", "bác bỏ"] }
        ],
        modelAnswer: "• Cỡ mẫu là n = 12 (tổng số người, KHÔNG phải 4 dòng bảng tóm tắt!), nên bậc tự do df = n − 2 = 10.\n• t = (5/8) · √(10 / (1 − 25/64)) = (5/8) · (8√10 / √39) = 5√(10/39) ≈ 5 × 0.506 = 2.53.\n• Vì |t| = 2.53 > t* = 2.228 ⇒ Bác bỏ H₀: ρ = 0 ở mức ý nghĩa 5%."
      },
      {
        letter: "d", pts: 0.3, kind: "mcq",
        prompt: "Ở Phần 2, nếu bác bỏ giả thuyết không H₀: ρ = 0, kết luận nào là phù hợp nhất?",
        options: [
          "Có bằng chứng về liên hệ tuyến tính trong tổng thể theo các giả định đã nêu",
          "Cứ tăng điểm tốt nghiệp chắc chắn làm tăng lương theo quan hệ nhân quả",
          "Mô hình hồi quy dự đoán chính xác tuyệt đối lương của từng người",
          "Không tồn tại bất kỳ yếu tố nào khác ảnh hưởng đến lương"
        ],
        answer: 0,
        explain: "Bác bỏ H₀: ρ = 0 chỉ ủng hộ tồn tại tương quan tuyến tính khác 0 trong tổng thể — KHÔNG đồng nghĩa với nhân quả hay dự đoán hoàn hảo."
      },
      {
        letter: "e", pts: 0.3, kind: "mcq",
        prompt: "DataFrame df chứa 4 hàng tần số của Phần 2 với các cột x, y, f. Bước nào khôi phục đúng 12 quan sát cá nhân để tính Pearson r?",
        code: 'idx = df.index.repeat(df["f"])',
        options: [
          'df[["x", "f"]].corr()',
          'df[["x", "y"]].corr()',
          'df.drop_duplicates()[["x", "y"]].corr()',
          'df.loc[idx, ["x", "y"]].corr()'
        ],
        answer: 3,
        explain: "df.index.repeat(df['f']) nhân bản chỉ số mỗi dòng đúng f lần ⇒ df.loc[idx, ['x','y']].corr() tính tương quan trên đúng 12 cá nhân!"
      }
    ]
  }
];

/* ============================================================================
   6 ĐỀ THI THỬ 90 PHÚT CỐ ĐỊNH — CHUẨN GIỚI HẠN MAT1052 (2026–2027)
   Mỗi đề gồm 5 bài × 2.0 điểm = 10.0 điểm (phủ đủ 5 mảng: Tuần 1–4, 5–6, 7–8, 9–11, 12–15)
   ============================================================================ */
window.XSTK_EXAMS = [
  {
    id: "xde-1",
    code: "Đề 01",
    title: "Đề 01 — Chuẩn Khung 2026–2027 (Cơ bản & Tổng quát)",
    badge: "Đề chuẩn #1 · Khuyên làm đầu tiên",
    subtitle: "90 phút · Không máy tính · 5 bài (25 ý a–e) · 10.0 điểm",
    description: "Phủ trọn các dạng cốt lõi nhất của 15 tuần: Khung dữ liệu & NaN, Bayes Hệ điều hành (kế thừa CK2 2025–2026), PDF/CDF/Trung vị, KTC t bảng tần số (Mẫu 9.1), ATE/ATT & Logistic (Mẫu 12.1 & 15.2).",
    problemIds: ["xp-s1-1", "xp-s2-1", "xp-s3-1", "xp-s4-1", "xp-s5-1"]
  },
  {
    id: "xde-2",
    code: "Đề 02",
    title: "Đề 02 — Kế thừa Đề CK1 & CK2 UET 2025–2026",
    badge: "Sát đề thật UET",
    subtitle: "90 phút · Không máy tính · 5 bài (25 ý a–e) · 10.0 điểm",
    description: "Chuyển thể bối cảnh kinh điển từ đề thật UET 2025–2026 sang chuẩn 5 ý a–e không máy tính: Ngoại lai & Simpson, Siêu bội & Poisson có điều kiện, Khởi nghiệp Đều/Chuẩn, Bootstrap & Kiểm định quang học 90%, A/B Testing & Ma trận nhầm lẫn.",
    problemIds: ["xp-s1-2", "xp-s2-2", "xp-s3-2", "xp-s4-2", "xp-s5-2"]
  },
  {
    id: "xde-3",
    code: "Đề 03",
    title: "Đề 03 — Chuyên sâu Hồi quy, IoT PDF & Bệnh–Chứng",
    badge: "Đề chuẩn #3",
    subtitle: "90 phút · Không máy tính · 5 bài (25 ý a–e) · 10.0 điểm",
    description: "Đào sâu phần tính tay tích phân, OLS và suy luận: Hồi quy 5G (CK1 2025–2026), Bayes 3 máy chủ (CK1 2024–2025), Cảm biến IoT f(x)=C(x²+x), Kiểm định t & Sai lầm loại I/II, Thuần tập/Bệnh–chứng & R²/RSE.",
    problemIds: ["xp-s1-3", "xp-s2-3", "xp-s3-3", "xp-s4-3", "xp-s5-3"]
  },
  {
    id: "xde-4",
    code: "Đề 04",
    title: "Đề 04 — Tham số Ngày Sinh d & Hai Phân phối Chuẩn",
    badge: "Có tham số ngày sinh d",
    subtitle: "90 phút · Không máy tính · 5 bài (25 ý a–e) · 10.0 điểm",
    description: "Luyện dạng đề có tham số ngày sinh d ∈ {0..9} đúng đề cương 2026–2027: Biểu đồ cắt trục y, Bayes tham số d (Mẫu 5.3), So sánh 2 Chip xử lý Chuẩn (CK2 2025–2026), KTC Tỷ lệ & Cỡ mẫu tối thiểu, Thí nghiệm phân khối & Quá khớp đa thức.",
    problemIds: ["xp-s1-4", "xp-s2-4", "xp-s3-4", "xp-s4-4", "xp-s5-4"]
  },
  {
    id: "xde-5",
    code: "Đề 05",
    title: "Đề 05 — Bẫy Tương quan, CLT Lợi nhuận & Bootstrap Phân vị",
    badge: "Bẫy diễn giải & Python",
    subtitle: "90 phút · Không máy tính · 5 bài (25 ý a–e) · 10.0 điểm",
    description: "Tập trung các bẫy mất điểm kinh điển: Phản ví dụ r=0 dù phụ thuộc chặt (y=4−x²), PMF max 2 xúc xắc, CLT lợi nhuận 100 điện thoại (Mẫu 8.3), Bootstrap phân vị & Kiểm định đồng xu sf(8), Hiệu lực Nội/Ngoại tại & Chuẩn hóa theo tầng.",
    problemIds: ["xp-s1-5", "xp-s2-5", "xp-s3-5", "xp-s4-5", "xp-s5-5"]
  },
  {
    id: "xde-6",
    code: "Đề 06",
    title: "Đề 06 — Tổng Ôn Toàn Diện (Dummy OLS, Chebyshev–CLT, χ², Pearson)",
    badge: "Đề tổng hợp nâng cao",
    subtitle: "90 phút · Không máy tính · 5 bài (25 ý a–e) · 10.0 điểm",
    description: "Phủ các phần dễ bỏ sót trước khi thi: Hồi quy biến giả HDD/SSD, Bayes kết hợp Nhị thức (CK1 2025–2026), Chebyshev + CLT tham số d (Mẫu 7.3), Kiểm định t ghép cặp & χ² 2×2, Ba giả định nhân quả & Kiểm định Pearson trên bảng tần số.",
    problemIds: ["xp-s1-6", "xp-s2-6", "xp-s3-6", "xp-s4-6", "xp-s5-6"]
  }
];

/* ============================================================================
   PHỤ LỤC ĐỀ THI UET (BẢNG CÔNG THỨC PHÂN PHỐI, BẢNG TRA Φ(z) & STUDENT t_α)
   Tham chiếu chuẩn phụ lục đính kèm đề thi cuối kỳ XSTK UET
   ============================================================================ */
window.XSTK_APPENDIX_HTML = `
  <div class="xapp-tabs" role="tablist" aria-label="Chọn bảng phụ lục">
    <button type="button" class="btn btn-primary btn-sm xapp-tab" data-xapp="formulas">Bảng 1: Công thức Phân phối &amp; Kiểm định</button>
    <button type="button" class="btn btn-secondary btn-sm xapp-tab" data-xapp="phi">Bảng 2: Hàm phân phối Chuẩn tắc Φ(z)</button>
    <button type="button" class="btn btn-secondary btn-sm xapp-tab" data-xapp="student">Bảng 3: Phân vị Student t_α(df)</button>
  </div>

  <div class="xapp-pane active" data-xapp-pane="formulas">
    <div class="table-wrap">
      <table class="ex-tbl xapp-tbl">
        <thead><tr><th>Mô hình / Công thức</th><th>Hàm PMF / PDF / Biểu thức</th><th>Kỳ vọng E[X] &amp; Phương sai Var(X)</th></tr></thead>
        <tbody>
          <tr><td><strong>Nhị thức</strong> Bin(n, p)</td><td>P(X=k) = C(n,k) pᵏ (1−p)ⁿ⁻ᵏ &nbsp;(k=0..n)</td><td>E = np &nbsp;|&nbsp; Var = np(1−p)</td></tr>
          <tr><td><strong>Siêu bội</strong> Hyper(N, K, n)</td><td>P(X=k) = C(K,k)·C(N−K, n−k) / C(N,n)</td><td>E = nK/N &nbsp;|&nbsp; Var = n(K/N)(1−K/N)(N−n)/(N−1)</td></tr>
          <tr><td><strong>Poisson</strong> Pois(λ)</td><td>P(X=k) = e⁻λ λᵏ / k! &nbsp;(k=0,1,2,…)</td><td>E = λ &nbsp;|&nbsp; Var = λ</td></tr>
          <tr><td><strong>Đều liên tục</strong> U(a, b)</td><td>f(x) = 1/(b−a) trên [a, b]</td><td>E = (a+b)/2 &nbsp;|&nbsp; Var = (b−a)²/12</td></tr>
          <tr><td><strong>Mũ</strong> Exp(λ)</td><td>f(x) = λe⁻λˣ ; F(x) = 1 − e⁻λˣ &nbsp;(x ≥ 0)</td><td>E = 1/λ &nbsp;|&nbsp; Var = 1/λ²</td></tr>
          <tr><td><strong>Chuẩn</strong> N(μ, σ²)</td><td>Z = (X−μ)/σ ~ N(0,1); P(X≤x) = Φ((x−μ)/σ)</td><td>Φ(−z) = 1 − Φ(z)</td></tr>
          <tr><td><strong>Hồi quy OLS</strong></td><td>b₁ = S_xy / S_xx ; b₀ = ȳ − b₁x̄ ; R² = 1 − RSS/TSS</td><td>RSE = √(RSS/(n−2)) ; t_r = r√((n−2)/(1−r²))</td></tr>
          <tr><td><strong>KTC &amp; Kiểm định</strong></td><td>x̄ ± t*·s/√n ; p̂ ± z*·√(p̂(1−p̂)/n) ; χ² = Σ(O−E)²/E</td><td>Chebyshev: P(|X−μ| ≥ kσ) ≤ 1/k²</td></tr>
        </tbody>
      </table>
    </div>
  </div>

  <div class="xapp-pane" data-xapp-pane="phi" style="display:none;">
    <p class="ex-note" style="margin:0 0 0.5rem;"><strong>Quy tắc nhớ nhanh:</strong> Φ(z) = P(Z ≤ z) với Z ~ N(0,1). Với z âm: <code>Φ(−z) = 1 − Φ(z)</code>. Phân vị chuẩn hay dùng: <code>z*_(90%) = 1.645</code> · <code>z*_(95%) = 1.96</code> · <code>z*_(99%) = 2.576</code>.</p>
    <div class="table-wrap">
      <table class="ex-tbl xapp-tbl">
        <thead>
          <tr><th>z</th><th>.00</th><th>.02</th><th>.04</th><th>.05</th><th>.06</th><th>.08</th></tr>
        </thead>
        <tbody>
          <tr><td><strong>0.0</strong></td><td>0.5000</td><td>0.5080</td><td>0.5160</td><td>0.5199</td><td>0.5239</td><td>0.5319</td></tr>
          <tr><td><strong>0.2</strong></td><td>0.5793</td><td>0.5871</td><td>0.5948</td><td>0.5987</td><td>0.6026</td><td>0.6103</td></tr>
          <tr><td><strong>0.4</strong></td><td>0.6554</td><td>0.6628</td><td>0.6700</td><td>0.6736</td><td>0.6772</td><td>0.6844</td></tr>
          <tr><td><strong>0.5</strong></td><td>0.6915</td><td>0.6985</td><td>0.7054</td><td>0.7088</td><td>0.7123</td><td>0.7190</td></tr>
          <tr><td><strong>0.6</strong></td><td>0.7257</td><td>0.7324</td><td>0.7389</td><td>0.7422</td><td>0.7454</td><td>0.7517</td></tr>
          <tr><td><strong>0.8</strong></td><td>0.7881</td><td>0.7939</td><td>0.7995</td><td>0.8023</td><td>0.8051</td><td>0.8106</td></tr>
          <tr><td><strong>1.0</strong></td><td>0.8413</td><td>0.8461</td><td>0.8508</td><td>0.8531</td><td>0.8554</td><td>0.8599</td></tr>
          <tr><td><strong>1.2</strong></td><td>0.8849</td><td>0.8888</td><td>0.8925</td><td>0.8944</td><td>0.8962</td><td>0.8997</td></tr>
          <tr><td><strong>1.4</strong></td><td>0.9192</td><td>0.9222</td><td>0.9251</td><td>0.9265</td><td>0.9279</td><td>0.9306</td></tr>
          <tr><td><strong>1.5</strong></td><td>0.9332</td><td>0.9357</td><td>0.9382</td><td>0.9394</td><td>0.9406</td><td>0.9429</td></tr>
          <tr><td><strong>1.6</strong></td><td>0.9452</td><td>0.9474</td><td>0.9495</td><td>0.9505</td><td>0.9515</td><td>0.9535</td></tr>
          <tr><td><strong>1.8</strong></td><td>0.9641</td><td>0.9656</td><td>0.9671</td><td>0.9678</td><td>0.9686</td><td>0.9699</td></tr>
          <tr><td><strong>1.9</strong></td><td>0.9713</td><td>0.9726</td><td>0.9738</td><td>0.9744</td><td>0.9750</td><td>0.9761</td></tr>
          <tr><td><strong>2.0</strong></td><td>0.9772</td><td>0.9783</td><td>0.9793</td><td>0.9798</td><td>0.9803</td><td>0.9812</td></tr>
          <tr><td><strong>2.3</strong></td><td>0.9893</td><td>0.9898</td><td>0.9904</td><td>0.9906</td><td>0.9909</td><td>0.9913</td></tr>
          <tr><td><strong>2.5</strong></td><td>0.9938</td><td>0.9941</td><td>0.9945</td><td>0.9946</td><td>0.9948</td><td>0.9951</td></tr>
        </tbody>
      </table>
    </div>
  </div>

  <div class="xapp-pane" data-xapp-pane="student" style="display:none;">
    <p class="ex-note" style="margin:0 0 0.5rem;">Giá trị tới hạn <code>t_α(df)</code> thỏa <code>P(T &gt; t_α) = α</code> (đuôi phải). KTC 95% hai phía dùng cột <strong>α = 0.025</strong>; kiểm định 1 phía mức 5% dùng cột <strong>α = 0.05</strong>.</p>
    <div class="table-wrap">
      <table class="ex-tbl xapp-tbl">
        <thead>
          <tr><th>df</th><th>α = 0.10</th><th>α = 0.05</th><th>α = 0.025 (95%)</th><th>α = 0.01</th><th>α = 0.005 (99%)</th></tr>
        </thead>
        <tbody>
          <tr><td><strong>3</strong></td><td>1.638</td><td>2.353</td><td>3.182</td><td>4.541</td><td>5.841</td></tr>
          <tr><td><strong>5</strong></td><td>1.476</td><td>2.015</td><td>2.571</td><td>3.365</td><td>4.032</td></tr>
          <tr><td><strong>8</strong></td><td>1.397</td><td>1.860</td><td>2.306</td><td>2.896</td><td>3.355</td></tr>
          <tr><td><strong>9</strong></td><td>1.383</td><td>1.833</td><td>2.262</td><td>2.821</td><td>3.250</td></tr>
          <tr><td><strong>10</strong></td><td>1.372</td><td>1.812</td><td>2.228</td><td>2.764</td><td>3.169</td></tr>
          <tr><td><strong>12</strong></td><td>1.356</td><td>1.782</td><td>2.179</td><td>2.681</td><td>3.055</td></tr>
          <tr><td><strong>14</strong></td><td>1.345</td><td>1.761</td><td>2.145</td><td>2.624</td><td>2.977</td></tr>
          <tr><td><strong>15</strong></td><td>1.341</td><td>1.753</td><td>2.131</td><td>2.602</td><td>2.947</td></tr>
          <tr><td><strong>19</strong></td><td>1.328</td><td>1.729</td><td>2.093</td><td>2.539</td><td>2.861</td></tr>
          <tr><td><strong>20</strong></td><td>1.325</td><td>1.725</td><td>2.086</td><td>2.528</td><td>2.845</td></tr>
          <tr><td><strong>24</strong></td><td>1.318</td><td>1.711</td><td>2.064</td><td>2.492</td><td>2.797</td></tr>
          <tr><td><strong>29</strong></td><td>1.311</td><td>1.699</td><td>2.045</td><td>2.462</td><td>2.756</td></tr>
          <tr><td><strong>∞ (Z)</strong></td><td>1.282</td><td>1.645</td><td>1.960</td><td>2.326</td><td>2.576</td></tr>
        </tbody>
      </table>
    </div>
  </div>
`;
