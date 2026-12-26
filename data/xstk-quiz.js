/* ============================================================================
   KHO 94 CÂU TRẮC NGHIỆM CHÍNH THỨC MAT1052 (47 ý d Diễn giải + 47 ý e Python)
   Trích trọn vẹn từ 47 Mẫu (Tuần 1 -> Tuần 15) Giới hạn ôn thi cuối kỳ UET.
   ============================================================================ */

window.XSTK_OFFICIAL_QUIZ = [
  {
    "id": "xq-m1.1-d",
    "week": 1,
    "part": "p1",
    "cat": "interp",
    "sourceLabel": "Đề cương Tuần 1 · Mẫu 1.1 (ý d · Diễn giải)",
    "context": "Một nhóm đo thời gian phản xạ của 40 người. Theo kế hoạch, mỗi người thực hiện 5 lượt ở từng mức 20, 24 và 28 °C. Dữ liệu thực có đủ 5 lượt ở mỗi mức 20 và 24 °C, nhưng ở 28 °C mỗi người chỉ có 4 lượt đo.",
    "question": "Hai cách tính có thể khác nhau vì đâu?",
    "code": "",
    "options": [
      "Nhiệt độ được lưu bằng số.",
      "Mỗi người có cùng số mức nhiệt.",
      "Số lượt ở ba mức khác nhau."
    ],
    "answer": 2,
    "explain": "Mức 20°C và 24°C có 5 lượt nhưng 28°C chỉ có 4 lượt ⇒ trung bình gộp 14 lượt sẽ đặt trọng số nhỏ hơn cho mức 28°C so với trung bình đều 3 mức."
  },
  {
    "id": "xq-m1.1-e",
    "week": 1,
    "part": "p1",
    "cat": "python",
    "sourceLabel": "Đề cương Tuần 1 · Mẫu 1.1 (ý e · Đọc mã Python)",
    "context": "Một nhóm đo thời gian phản xạ của 40 người. Theo kế hoạch, mỗi người thực hiện 5 lượt ở từng mức 20, 24 và 28 °C. Dữ liệu thực có đủ 5 lượt ở mỗi mức 20 và 24 °C, nhưng ở 28 °C mỗi người chỉ có 4 lượt đo.",
    "question": "Bảng gốc df có một hàng cho mỗi lượt đo thực có và năm cột. Dòng sau cho kết quả nào?",
    "code": "df.shape",
    "options": [
      "(120, 5)",
      "(560, 5)",
      "(40, 5)",
      "(600, 5)"
    ],
    "answer": 1,
    "explain": "40 người × (5 + 5 + 4) = 40 × 14 = 560 hàng; có 5 cột ⇒ df.shape = (560, 5)."
  },
  {
    "id": "xq-m1.2-d",
    "week": 1,
    "part": "p1",
    "cat": "interp",
    "sourceLabel": "Đề cương Tuần 1 · Mẫu 1.2 (ý d · Diễn giải)",
    "context": "Một ứng dụng lưu mã người dùng, gói dịch vụ, số phiên, độ trễ trung bình và trạng thái gia hạn. Bảng là trích đoạn của tháng 11. Mã Gói Số phiên Độ trễ (ms) Gia hạn 101 free 3 120 có 102 pro 8 80 có 103 pro 0 — không 104 free 1 150 không",
    "question": "Nếu đổi mã 101–104 thành A–D, kết quả nào thay đổi?",
    "code": "",
    "options": [
      "Số người dùng pro.",
      "Tỷ lệ gia hạn.",
      "Giá trị trung bình số học của cột mã không còn tính được."
    ],
    "answer": 2,
    "explain": "Mã người dùng chỉ là biến danh nghĩa; đổi 101–104 thành A–D không đổi bất kỳ tỷ lệ hay số đếm nào — chỉ không còn cộng chia trung bình vô nghĩa được nữa."
  },
  {
    "id": "xq-m1.2-e",
    "week": 1,
    "part": "p1",
    "cat": "python",
    "sourceLabel": "Đề cương Tuần 1 · Mẫu 1.2 (ý e · Đọc mã Python)",
    "context": "Một ứng dụng lưu mã người dùng, gói dịch vụ, số phiên, độ trễ trung bình và trạng thái gia hạn. Bảng là trích đoạn của tháng 11. Mã Gói Số phiên Độ trễ (ms) Gia hạn 101 free 3 120 có 102 pro 8 80 có 103 pro 0 — không 104 free 1 150 không",
    "question": "df là bảng bốn người dùng trong đề, cột mã người dùng được lưu bằng số nguyên. Kết quả sau cho biết điều gì?",
    "code": "df.dtypes",
    "options": [
      "Kiểu lưu trữ của từng cột; vai trò thống kê của mã cần suy từ mô tả biến.",
      "Trung bình mã là đặc trưng số của người dùng.",
      "Mã người dùng tự động là biến thứ bậc.",
      "Số giá trị phân biệt mỗi cột."
    ],
    "answer": 0,
    "explain": "df.dtypes chỉ báo kiểu lưu trữ máy tính (int64, object...); vai trò thống kê (danh nghĩa hay số) phải dựa vào ý nghĩa nghiệp vụ của biến."
  },
  {
    "id": "xq-m1.3-d",
    "week": 1,
    "part": "p1",
    "cat": "interp",
    "sourceLabel": "Đề cương Tuần 1 · Mẫu 1.3 (ý d · Diễn giải)",
    "context": "Một trường thu dữ liệu tự nguyện về tự học và GPA. Giờ tự học mỗi tuần Số sinh viên GPA trung bình Dưới 8 80 2,7 Từ 8 đến 15 100 3,0 Trên 15 60 3,2",
    "question": "Kết luận nào được bảng hỗ trợ trực tiếp?",
    "code": "",
    "options": [
      "Mỗi sinh viên tăng giờ tự học đều tăng GPA.",
      "Trong số người trả lời, GPA trung bình tăng qua ba nhóm.",
      "GPA của người mới ở nhóm giữa chắc chắn bằng 3,0."
    ],
    "answer": 1,
    "explain": "Dữ liệu tự nguyện chỉ hỗ trợ mô tả & liên hệ trong nhóm trả lời (GPA TB tăng 2.7 → 3.0 → 3.2), không suy ra nhân quả hay dự đoán chắc chắn từng cá nhân."
  },
  {
    "id": "xq-m1.3-e",
    "week": 1,
    "part": "p1",
    "cat": "python",
    "sourceLabel": "Đề cương Tuần 1 · Mẫu 1.3 (ý e · Đọc mã Python)",
    "context": "Một trường thu dữ liệu tự nguyện về tự học và GPA. Giờ tự học mỗi tuần Số sinh viên GPA trung bình Dưới 8 80 2,7 Từ 8 đến 15 100 3,0 Trên 15 60 3,2",
    "question": "Với df là chính bảng ba nhóm trong đề, kết quả dưới đây cho phép kết luận gì?",
    "code": "df.head()",
    "options": [
      "Xem được GPA cá nhân của năm sinh viên đầu tiên.",
      "Xem được các hàng tóm tắt nhưng không xác định được cơ chế tuyển sinh viên.",
      "Xem được biến nhiễu bị bỏ sót ở từng cá nhân.",
      "Kiểm tra được mẫu có ngẫu nhiên hay không."
    ],
    "answer": 1,
    "explain": "df.head() chỉ in vài dòng tóm tắt đầu bảng — hoàn toàn không cho biết dữ liệu được thu thập ngẫu nhiên hay tự nguyện."
  },
  {
    "id": "xq-m2.1-d",
    "week": 2,
    "part": "p1",
    "cat": "interp",
    "sourceLabel": "Đề cương Tuần 2 · Mẫu 2.1 (ý d · Diễn giải)",
    "context": "Một khoa xét học bổng theo hai chương trình. Chương trình Được Không được A 72 48 B 98 182",
    "question": "Vì sao tỷ lệ được học bổng chung trong tình huống giả định ở ý c khác tỷ lệ chung tính từ bảng ban đầu?",
    "code": "",
    "options": [
      "Tổng hai tỷ lệ riêng phải bằng 100%.",
      "Tỷ lệ riêng của A tăng.",
      "Trọng số của các chương trình thay đổi."
    ],
    "answer": 2,
    "explain": "Tỷ lệ chung là trung bình có trọng số của tỷ lệ từng chương trình; khi tỷ trọng (cỡ hồ sơ) hai chương trình đổi thì tỷ lệ chung đổi theo."
  },
  {
    "id": "xq-m2.1-e",
    "week": 2,
    "part": "p1",
    "cat": "python",
    "sourceLabel": "Đề cương Tuần 2 · Mẫu 2.1 (ý e · Đọc mã Python)",
    "context": "Một khoa xét học bổng theo hai chương trình. Chương trình Được Không được A 72 48 B 98 182",
    "question": "Hai hàng của bảng t đếm số hồ sơ thuộc A, B; hai cột là được và không được. Biểu thức này cho tỷ lệ nào?",
    "code": "t.loc[\"A\", \"được\"] / t[\"được\"].sum()",
    "options": [
      "Tỷ lệ thuộc A trong toàn bộ hồ sơ.",
      "Tỷ lệ được học bổng trong A.",
      "Tỷ lệ thuộc A trong số hồ sơ được học bổng.",
      "Tỷ lệ chung được học bổng."
    ],
    "answer": 2,
    "explain": "Mẫu số t['được'].sum() là tổng số hồ sơ ĐƯỢC học bổng ⇒ biểu thức tính tỷ lệ thuộc A trong số những hồ sơ ĐƯỢC học bổng."
  },
  {
    "id": "xq-m2.2-d",
    "week": 2,
    "part": "p1",
    "cat": "interp",
    "sourceLabel": "Đề cương Tuần 2 · Mẫu 2.2 (ý d · Diễn giải)",
    "context": "Hai máy có các nhiệt độ ghi được như sau. Máy Lần 1 Lần 2 Lần 3 Lần 4 Lần 5 A 68 70 71 72 74 B 62 64 66 80 88",
    "question": "Để thể hiện cả vị trí và độ phân tán với 5 điểm mỗi nhóm, chọn hình nào?",
    "code": "",
    "options": [
      "Một biểu đồ tròn.",
      "Hai biểu đồ điểm dùng chung thang đo.",
      "Hai cột biểu diễn trung bình."
    ],
    "answer": 1,
    "explain": "Chỉ có 5 điểm mỗi nhóm thì 2 biểu đồ điểm (dotplot) chung trục giữ nguyên đủ từng giá trị, cho thấy cả tâm lẫn độ phân tán mà không làm mất thông tin."
  },
  {
    "id": "xq-m2.2-e",
    "week": 2,
    "part": "p1",
    "cat": "python",
    "sourceLabel": "Đề cương Tuần 2 · Mẫu 2.2 (ý e · Đọc mã Python)",
    "context": "Hai máy có các nhiệt độ ghi được như sau. Máy Lần 1 Lần 2 Lần 3 Lần 4 Lần 5 A 68 70 71 72 74 B 62 64 66 80 88",
    "question": "df là bảng dạng dài gồm 10 phép đo, mỗi hàng một phép đo; may là mã máy, nhiet_do là nhiệt độ. Đại lượng nào được tính riêng theo máy?",
    "code": "df.groupby(\"may\")[\"nhiet_do\"].var(ddof=1)",
    "options": [
      "Phương sai của hai trung bình máy.",
      "Độ lệch chuẩn mẫu theo máy.",
      "Phương sai mẫu với mẫu số 4 ở mỗi máy.",
      "Phương sai với mẫu số 5 ở mỗi máy."
    ],
    "answer": 2,
    "explain": "var(ddof=1) tính phương sai mẫu chia cho n − 1; mỗi máy có n = 5 phép đo nên mẫu số là 5 − 1 = 4."
  },
  {
    "id": "xq-m2.3-d",
    "week": 2,
    "part": "p1",
    "cat": "interp",
    "sourceLabel": "Đề cương Tuần 2 · Mẫu 2.3 (ý d · Diễn giải)",
    "context": "Thời gian xử lý (giây) đã sắp xếp là 4, 5, 5, 6, 6, 7, 7, 8, 8, 9. Sau kiểm tra, giá trị cuối được sửa thành 30.",
    "question": "Chọn nhận định đúng cho phép sửa trên.",
    "code": "",
    "options": [
      "Trung vị và IQR có thể cùng giữ nguyên dù trung bình tăng.",
      "Trung vị tăng vì tổng tăng.",
      "IQR tăng cùng lượng với khoảng biến thiên."
    ],
    "answer": 0,
    "explain": "Sửa duy nhất số lớn nhất 9 → 30 chỉ đẩy Mean tăng thêm (30−9)/10 = 2.1 giây; vị trí trung vị và Q1, Q3 (do đó IQR) hoàn toàn không thay đổi!"
  },
  {
    "id": "xq-m2.3-e",
    "week": 2,
    "part": "p1",
    "cat": "python",
    "sourceLabel": "Đề cương Tuần 2 · Mẫu 2.3 (ý e · Đọc mã Python)",
    "context": "Thời gian xử lý (giây) đã sắp xếp là 4, 5, 5, 6, 6, 7, 7, 8, 8, 9. Sau kiểm tra, giá trị cuối được sửa thành 30.",
    "question": "x là mảng NumPy chứa mẫu đã sắp xếp ban đầu. Đoạn mã dưới đây in 0.0 2.0999999999999996. Hai số lần lượt biểu thị đại lượng nào? Giá trị thứ hai xấp xỉ 2,1 do cách biểu diễn số thực dấu phẩy động.",
    "code": "y = x.copy()\ny[-1] = 30\nprint(np.median(y)-np.median(x), y.mean()-x.mean())",
    "options": [
      "Hiệu trung vị và hiệu trung bình (sau trừ trước), lần lượt là 0 và xấp xỉ 2,1 giây.",
      "Hiệu trung vị và hiệu tổng (sau trừ trước), lần lượt là 0 và 21 giây.",
      "Hiệu trung bình và hiệu trung vị (sau trừ trước), lần lượt là 2,1 và 0 giây.",
      "Hiệu khoảng biến thiên và hiệu IQR (sau trừ trước)."
    ],
    "answer": 0,
    "explain": "np.median(y)−np.median(x) = 0.0 (trung vị bền vững), còn y.mean()−x.mean() = (30−9)/10 = 2.1 giây."
  },
  {
    "id": "xq-m3.1-d",
    "week": 3,
    "part": "p1",
    "cat": "interp",
    "sourceLabel": "Đề cương Tuần 3 · Mẫu 3.1 (ý d · Diễn giải)",
    "context": "Doanh thu hai năm là 98 và 102 tỷ đồng. Báo cáo dùng biểu đồ cột có đáy ở 97 tỷ.",
    "question": "Điều nào giải thích sự phóng đại?",
    "code": "",
    "options": [
      "Cắt trục thay đổi phần chiều cao dùng làm mẫu số.",
      "Đổi tỷ đồng sang triệu đồng luôn khắc phục được.",
      "Dữ liệu đã tăng gấp ba."
    ],
    "answer": 0,
    "explain": "Đáy cột đặt ở 97 khiến chiều cao hiển thị của cột 98 chỉ còn 98−97 = 1 (mẫu số bị thu nhỏ quá mức so với 102−97 = 5, tạo ảo giác gấp 5 lần!)."
  },
  {
    "id": "xq-m3.1-e",
    "week": 3,
    "part": "p1",
    "cat": "python",
    "sourceLabel": "Đề cương Tuần 3 · Mẫu 3.1 (ý e · Đọc mã Python)",
    "context": "Doanh thu hai năm là 98 và 102 tỷ đồng. Báo cáo dùng biểu đồ cột có đáy ở 97 tỷ.",
    "question": "Biểu đồ sau thể hiện dữ liệu thế nào?",
    "code": "plt.bar([1, 2], [98, 102])\nplt.ylim(97, 103)",
    "options": [
      "Phần cột nhìn thấy có chiều cao 1 và 5 dù doanh thu chỉ tăng 4 tỷ.",
      "Dữ liệu đã được chuẩn hóa về phần trăm.",
      "Lệnh đã đổi hai giá trị doanh thu thành 97 và 103.",
      "Chiều cao nhìn thấy có tỷ số 102/98."
    ],
    "answer": 0,
    "explain": "ylim(97, 103) cắt mất phần dưới 97 ⇒ phần cột nhìn thấy cao 98−97 = 1 và 102−97 = 5 dù chênh thực chỉ 4 tỷ trên nền ~100 tỷ."
  },
  {
    "id": "xq-m3.2-d",
    "week": 3,
    "part": "p1",
    "cat": "interp",
    "sourceLabel": "Đề cương Tuần 3 · Mẫu 3.2 (ý d · Diễn giải)",
    "context": "Sáu cá thể chim có số đo sau. Loài Chiều dài cánh (mm) Khối lượng (g) A 181 3750 A 190 3800 B 196 3900 B 202 4100 C 215 5000 C 225 5400",
    "question": "Có nên nối sáu cá thể bằng đường theo thứ tự nhập dữ liệu?",
    "code": "",
    "options": [
      "Có vì cánh là biến số.",
      "Có vì đã mã hóa loài bằng màu.",
      "Không, thứ tự nhập không biểu thị một quá trình liên tục."
    ],
    "answer": 2,
    "explain": "Biểu đồ đường chỉ nối các điểm theo một trục thứ tự tự nhiên/liên tục (như thời gian); nối 6 cá thể rời rạc theo thứ tự nhập bảng là vô nghĩa."
  },
  {
    "id": "xq-m3.2-e",
    "week": 3,
    "part": "p1",
    "cat": "python",
    "sourceLabel": "Đề cương Tuần 3 · Mẫu 3.2 (ý e · Đọc mã Python)",
    "context": "Sáu cá thể chim có số đo sau. Loài Chiều dài cánh (mm) Khối lượng (g) A 181 3750 A 190 3800 B 196 3900 B 202 4100 C 215 5000 C 225 5400",
    "question": "df chứa sáu cá thể, các cột loai, canh, khoi_luong lần lượt là loài, chiều dài cánh và khối lượng theo bảng. Kết quả của lệnh sau có bao nhiêu hàng và mỗi hàng đại diện cho gì?",
    "code": "df.groupby(\"loai\")[[\"canh\", \"khoi_luong\"]].mean()",
    "options": [
      "Ba hàng, mỗi hàng là độ lệch chuẩn trong loài.",
      "Sáu hàng, mỗi hàng là một cá thể.",
      "Ba hàng, mỗi hàng chứa tọa độ trung bình của một loài.",
      "Hai hàng, mỗi hàng là một biến."
    ],
    "answer": 2,
    "explain": "Có 3 loài (A, B, C) ⇒ groupby('loai') tạo 3 hàng, mỗi hàng lưu trung bình (canh, khoi_luong) của một loài."
  },
  {
    "id": "xq-m3.3-d",
    "week": 3,
    "part": "p1",
    "cat": "interp",
    "sourceLabel": "Đề cương Tuần 3 · Mẫu 3.3 (ý d · Diễn giải)",
    "context": "Bảng thống kê giao dịch, mỗi ô là số gian lận trên tổng số giao dịch. Phạm vi Điện thoại Máy tính Toàn bộ 24 trên 800 4 trên 400 Miền Bắc 2 trên 200 2 trên 100",
    "question": "Một người lọc bỏ tất cả giao dịch hợp lệ trước khi nhóm. Kết quả nào còn tính được trực tiếp?",
    "code": "",
    "options": [
      "Nguy cơ gian lận theo thiết bị.",
      "Số vụ gian lận theo thiết bị và vùng.",
      "Tỷ lệ gian lận trên toàn bộ giao dịch của mỗi vùng."
    ],
    "answer": 1,
    "explain": "Lọc bỏ hết giao dịch hợp lệ làm mất tổng số giao dịch ở mẫu số ⇒ chỉ còn đếm được số vụ gian lận, không tính được tỷ lệ/nguy cơ nữa!"
  },
  {
    "id": "xq-m3.3-e",
    "week": 3,
    "part": "p1",
    "cat": "python",
    "sourceLabel": "Đề cương Tuần 3 · Mẫu 3.3 (ý e · Đọc mã Python)",
    "context": "Bảng thống kê giao dịch, mỗi ô là số gian lận trên tổng số giao dịch. Phạm vi Điện thoại Máy tính Toàn bộ 24 trên 800 4 trên 400 Miền Bắc 2 trên 200 2 trên 100",
    "question": "df có một hàng mỗi giao dịch, vung là vùng, thiet_bi là thiết bị, gian_lan bằng 1 nếu gian lận và 0 nếu hợp lệ. Chọn đoạn tính tỷ lệ cần vẽ theo vùng và thiết bị.",
    "code": "g = [\"vung\", \"thiet_bi\"]",
    "options": [
      "df[df.gian_lan == 1].groupby(g)[\"gian_lan\"].mean()",
      "df.groupby(g)[\"gian_lan\"].sum()",
      "df.groupby(g)[\"gian_lan\"].mean()",
      "df.groupby(g).size()"
    ],
    "answer": 2,
    "explain": "Biến gian_lan mã hóa 0/1 nên .mean() theo nhóm ['vung','thiet_bi'] tính thẳng tỷ lệ gian lận của từng nhóm (nếu lọc ==1 trước thì mean luôn ra 1.0!)."
  },
  {
    "id": "xq-m4.1-d",
    "week": 4,
    "part": "p1",
    "cat": "interp",
    "sourceLabel": "Đề cương Tuần 4 · Mẫu 4.1 (ý d · Diễn giải)",
    "context": "Để dự đoán y từ x, nhóm nghiên cứu thu năm cặp số. x 1 2 3 4 5 y 2 3 5 4 6",
    "question": "Nếu đổi đơn vị y bằng cách nhân mọi giá trị với 10, đại lượng nào giữ nguyên?",
    "code": "",
    "options": [
      "Tổng bình phương phần dư.",
      "Hệ số góc.",
      "Hệ số tương quan."
    ],
    "answer": 2,
    "explain": "Nhân y với 10 làm b₁ tăng 10 lần và RSS tăng 100 lần, nhưng hệ số tương quan r là đại lượng chuẩn hóa không có đơn vị nên giữ nguyên!"
  },
  {
    "id": "xq-m4.1-e",
    "week": 4,
    "part": "p1",
    "cat": "python",
    "sourceLabel": "Đề cương Tuần 4 · Mẫu 4.1 (ý e · Đọc mã Python)",
    "context": "Để dự đoán y từ x, nhóm nghiên cứu thu năm cặp số. x 1 2 3 4 5 y 2 3 5 4 6",
    "question": "x và y là các mảng NumPy theo bảng. Biểu thức nào là công thức tổng quát đúng để tính hệ số góc hồi quy bình phương tối thiểu y theo x (có hệ số chặn và x không hằng), không chỉ cho kết quả trùng hợp trên bảng này?",
    "code": "u = x-x.mean()\nv = y-y.mean()",
    "options": [
      "(u*v).sum()/(u*u).sum()",
      "(u*v).sum()/(v*v).sum()",
      "u.mean()*v.mean()",
      "(v*v).sum()/(u*u).sum()"
    ],
    "answer": 0,
    "explain": "Hệ số góc OLS b₁ = Σ(x−x̄)(y−ȳ) / Σ(x−x̄)² = (u*v).sum() / (u*u).sum()."
  },
  {
    "id": "xq-m4.2-d",
    "week": 4,
    "part": "p1",
    "cat": "interp",
    "sourceLabel": "Đề cương Tuần 4 · Mẫu 4.2 (ý d · Diễn giải)",
    "context": "Bốn cuốn sách có số đo dưới đây. Thể tích 𝑥 tính theo đơn vị 100 cm3 và khối lượng 𝑦 theo đơn vị 100 g. Đặt 𝐷 = 1 cho bìa cứng và 𝐷 = 0 cho bìa mềm. Cuốn x y Bìa I 1 2 Mềm II 3 4 Mềm III 1 3 Cứng IV 3 9 Cứng",
    "question": "Nếu đổi sang 𝐷′ = 1 cho bìa mềm, phép đổi hệ số nào cho cùng dự đoán?",
    "code": "",
    "options": [
      "Giữ nguyên cả ba hệ số.",
      "Hệ số chặn thành 𝑎 + 𝑐, hệ số của 𝑥 vẫn là 𝑏, hệ số của 𝐷′ thành −𝑐.",
      "Đổi dấu cả 𝑏 và 𝑐.",
      "Giữ nguyên 𝑎 và chỉ đổi dấu 𝑐."
    ],
    "answer": 1,
    "explain": "Vì D = 1 − D', thay vào a + b·x + c·(1 − D') = (a + c) + b·x − c·D' ⇒ hệ số chặn mới là a+c, hệ số x giữ nguyên b, hệ số D' là −c."
  },
  {
    "id": "xq-m4.2-e",
    "week": 4,
    "part": "p1",
    "cat": "python",
    "sourceLabel": "Đề cương Tuần 4 · Mẫu 4.2 (ý e · Đọc mã Python)",
    "context": "Bốn cuốn sách có số đo dưới đây. Thể tích 𝑥 tính theo đơn vị 100 cm3 và khối lượng 𝑦 theo đơn vị 100 g. Đặt 𝐷 = 1 cho bìa cứng và 𝐷 = 0 cho bìa mềm. Cuốn x y Bìa I 1 2 Mềm II 3 4 Mềm III 1 3 Cứng IV 3 9 Cứng",
    "question": "Cho ba mảng x, D, y chứa dữ liệu của bốn cuốn sách; a, b, c là các hệ số hồi quy bình phương tối thiểu tìm được ở ý b. Đoạn mã kiểm tra tính chất nào của mô hình hồi quy bình phương tối thiểu?",
    "code": "e = y - (a + b*x + c*D)\nprint((D*e).sum())",
    "options": [
      "Tổng phần dư của các cuốn sách bìa cứng bằng 0.",
      "Mọi sách bìa mềm có phần dư bằng 0.",
      "Tổng bình phương phần dư của cả mẫu bằng 0.",
      "Hai nhóm phải có cùng trung bình khối lượng."
    ],
    "answer": 0,
    "explain": "Trong OLS có biến chỉ báo D, điều kiện trực giao Σ(Dᵢ·eᵢ) = 0 cho biết tổng phần dư của riêng nhóm D = 1 (sách bìa cứng) đúng bằng 0."
  },
  {
    "id": "xq-m4.3-d",
    "week": 4,
    "part": "p1",
    "cat": "interp",
    "sourceLabel": "Đề cương Tuần 4 · Mẫu 4.3 (ý d · Diễn giải)",
    "context": "Cho x lần lượt là −2, −1, 0, 1, 2 và y = 𝑥2.",
    "question": "Vì sao mô hình tuyến tính toàn mẫu dễ gây hiểu nhầm?",
    "code": "",
    "options": [
      "Vì tương quan bằng 0 chứng minh hai biến độc lập.",
      "Vì y luôn không đổi.",
      "Vì dạng chữ U có thể cho tương quan tuyến tính bằng 0."
    ],
    "answer": 2,
    "explain": "Dữ liệu đối xứng hình chữ U (y = x²) có nhánh giảm và nhánh tăng triệt tiêu nhau hoàn toàn nên r = 0 dù liên hệ phi tuyến chặt 100%."
  },
  {
    "id": "xq-m4.3-e",
    "week": 4,
    "part": "p1",
    "cat": "python",
    "sourceLabel": "Đề cương Tuần 4 · Mẫu 4.3 (ý e · Đọc mã Python)",
    "context": "Cho x lần lượt là −2, −1, 0, 1, 2 và y = 𝑥2.",
    "question": "x là mảng NumPy chứa năm giá trị x trong đề. Biểu thức này tính đại lượng gì trên năm điểm đã cho?",
    "code": "np.corrcoef(x, x**2)[0, 1]",
    "options": [
      "Tương quan tuyến tính giữa x và 𝑥2, bằng 0 do đối xứng.",
      "Độ lớn liên hệ phi tuyến, luôn bằng 1.",
      "Xác suất x độc lập với 𝑥2.",
      "Hệ số góc khi hồi quy 𝑥2 theo 𝑥2."
    ],
    "answer": 0,
    "explain": "np.corrcoef(x, x**2)[0, 1] tính tương quan tuyến tính Pearson giữa x và x²; do x đối xứng quanh 0 nên kết quả đúng bằng 0."
  },
  {
    "id": "xq-m5.1-d",
    "week": 5,
    "part": "p2",
    "cat": "interp",
    "sourceLabel": "Đề cương Tuần 5 · Mẫu 5.1 (ý d · Diễn giải)",
    "context": "Hai người kiểm tra A và B đánh dấu các mối hàn. Trong 100 mối hàn, A đánh dấu 20, B đánh dấu 30 và có 6 mối hàn được cả hai đánh dấu. Chọn ngẫu nhiên một trong 100 mối hàn, mỗi mối hàn có xác suất được chọn như nhau.",
    "question": "Với hai biến cố có xác suất dương, khi chúng xung khắc thì điều gì xảy ra?",
    "code": "",
    "options": [
      "Xác suất hợp luôn bằng 1.",
      "Biết một biến cố xảy ra làm xác suất biến cố kia bằng 0.",
      "Hai biến cố độc lập."
    ],
    "answer": 1,
    "explain": "Xung khắc nghĩa là A ∩ B = ∅: không thể xảy ra đồng thời ⇒ biết B đã xảy ra lập tức kéo P(A | B) = 0 (hai biến cố phụ thuộc nhau!)."
  },
  {
    "id": "xq-m5.1-e",
    "week": 5,
    "part": "p2",
    "cat": "python",
    "sourceLabel": "Đề cương Tuần 5 · Mẫu 5.1 (ý e · Đọc mã Python)",
    "context": "Hai người kiểm tra A và B đánh dấu các mối hàn. Trong 100 mối hàn, A đánh dấu 20, B đánh dấu 30 và có 6 mối hàn được cả hai đánh dấu. Chọn ngẫu nhiên một trong 100 mối hàn, mỗi mối hàn có xác suất được chọn như nhau.",
    "question": "A và B là hai mảng Boolean của 100 mối hàn (True nếu người tương ứng đánh dấu). Đoạn mã sau in ra giá trị nào?",
    "code": "print((A & B).mean())",
    "options": [
      "44/100.",
      "6/30.",
      "6/100.",
      "6/20."
    ],
    "answer": 2,
    "explain": "A & B là mảng True tại 6 mối hàn cả hai cùng đánh dấu trên 100 mối hàn ⇒ .mean() = 6/100."
  },
  {
    "id": "xq-m5.2-d",
    "week": 5,
    "part": "p2",
    "cat": "interp",
    "sourceLabel": "Đề cương Tuần 5 · Mẫu 5.2 (ý d · Diễn giải)",
    "context": "Hộp có 6 bi trắng và 9 bi đen. Rút hai bi liên tiếp, không hoàn lại; ở mỗi lượt, mọi viên bi còn trong hộp có khả năng được chọn như nhau.",
    "question": "Trong phép rút không hoàn lại, biết bi thứ nhất trắng sẽ làm xác suất bi thứ hai trắng thế nào?",
    "code": "",
    "options": [
      "Giữ nguyên vì hai vị trí đối xứng.",
      "Tăng vì đã thấy bi trắng.",
      "Giảm vì tỷ lệ trắng còn lại giảm."
    ],
    "answer": 2,
    "explain": "Rút không hoàn lại: ban đầu tỷ lệ trắng là 6/15 = 0.4; khi bi 1 đã là trắng chỉ còn 5 trắng trong 14 bi ⇒ 5/14 ≈ 0.357 (giảm)."
  },
  {
    "id": "xq-m5.2-e",
    "week": 5,
    "part": "p2",
    "cat": "python",
    "sourceLabel": "Đề cương Tuần 5 · Mẫu 5.2 (ý e · Đọc mã Python)",
    "context": "Hộp có 6 bi trắng và 9 bi đen. Rút hai bi liên tiếp, không hoàn lại; ở mỗi lượt, mọi viên bi còn trong hộp có khả năng được chọn như nhau.",
    "question": "rng là bộ sinh số ngẫu nhiên NumPy. Hộp là danh sách 15 mã bi khác nhau. Lệnh nào mô phỏng đúng việc rút hai bi liên tiếp, không hoàn lại?",
    "code": "hop = np.arange(15)",
    "options": [
      "rng.choice(hop, 1, replace=False)",
      "rng.choice(hop, 2, replace=False)",
      "rng.choice(hop, 2, replace=True)",
      "rng.choice([0, 1], 2, replace=True)"
    ],
    "answer": 1,
    "explain": "Rút 2 bi liên tiếp không hoàn lại từ danh sách 15 mã bi ⇒ rng.choice(hop, 2, replace=False)."
  },
  {
    "id": "xq-m5.3-d",
    "week": 5,
    "part": "p2",
    "cat": "interp",
    "sourceLabel": "Đề cương Tuần 5 · Mẫu 5.3 (ý d · Diễn giải)",
    "context": "Kho có 20 phiếu cấu hình. Chọn ngẫu nhiên một phiếu (mỗi phiếu có xác suất được chọn như nhau), sau đó kiểm tra đúng một linh kiện theo nguồn ghi trên phiếu. Nguồn Số phiếu Xác suất phát hiện lỗi A 𝑑 + 1 1/2 B 9 1/3 C 10 − 𝑑 1/4",
    "question": "Biết linh kiện đã phát hiện lỗi, phát biểu nào đúng?",
    "code": "",
    "options": [
      "Nguồn A luôn có xác suất hậu nghiệm bằng 1/2.",
      "Nguồn có nhiều phiếu nhất luôn đóng góp nhiều lỗi nhất.",
      "Xác suất hậu nghiệm của từng nguồn tỷ lệ với tích của tỷ trọng nguồn và xác suất lỗi tại nguồn đó.",
      "Cả ba nguồn có xác suất như nhau vì chỉ kiểm tra một linh kiện."
    ],
    "answer": 2,
    "explain": "Theo công thức Bayes: P(Bi | lỗi) = P(Bi)·P(lỗi|Bi) / P(lỗi) ⇒ tỷ lệ thuận với tích tỷ trọng nguồn và xác suất lỗi tại nguồn đó."
  },
  {
    "id": "xq-m5.3-e",
    "week": 5,
    "part": "p2",
    "cat": "python",
    "sourceLabel": "Đề cương Tuần 5 · Mẫu 5.3 (ý e · Đọc mã Python)",
    "context": "Kho có 20 phiếu cấu hình. Chọn ngẫu nhiên một phiếu (mỗi phiếu có xác suất được chọn như nhau), sau đó kiểm tra đúng một linh kiện theo nguồn ghi trên phiếu. Nguồn Số phiếu Xác suất phát hiện lỗi A 𝑑 + 1 1/2 B 9 1/3 C 10 − 𝑑 1/4",
    "question": "p là mảng tỷ trọng ba nguồn A, B, C và q là xác suất lỗi theo nguồn. Biểu thức trả về gì?",
    "code": "w = p*q\nprint(w[0]/w.sum())",
    "options": [
      "P(lỗi).",
      "P(lỗi khi biết A).",
      "P(A khi biết linh kiện lỗi).",
      "P(A và lỗi)."
    ],
    "answer": 2,
    "explain": "w = p*q chứa các tích P(Bi)·P(lỗi|Bi); w.sum() = P(lỗi) ⇒ w[0]/w.sum() chính là xác suất hậu nghiệm P(A | lỗi)."
  },
  {
    "id": "xq-m6.1-d",
    "week": 6,
    "part": "p2",
    "cat": "interp",
    "sourceLabel": "Đề cương Tuần 6 · Mẫu 6.1 (ý d · Diễn giải)",
    "context": "Gieo hai xúc xắc sáu mặt cân đối, độc lập. M là giá trị lớn nhất của hai mặt trên.",
    "question": "Vì sao sáu giá trị của M không đồng khả năng?",
    "code": "",
    "options": [
      "Chúng tương ứng với số cặp kết quả khác nhau.",
      "Hai xúc xắc phụ thuộc.",
      "Mỗi xúc xắc có thiên lệch."
    ],
    "answer": 0,
    "explain": "M = 1 chỉ có 1 cặp (1,1), M = 2 có 3 cặp, ..., M = 6 có tới 11 cặp trong 36 cặp đồng khả năng ⇒ xác suất tăng dần từ 1/36 đến 11/36."
  },
  {
    "id": "xq-m6.1-e",
    "week": 6,
    "part": "p2",
    "cat": "python",
    "sourceLabel": "Đề cương Tuần 6 · Mẫu 6.1 (ý e · Đọc mã Python)",
    "context": "Gieo hai xúc xắc sáu mặt cân đối, độc lập. M là giá trị lớn nhất của hai mặt trên.",
    "question": "Đếm bằng phép liệt kê hai xúc xắc. Giá trị nào được lưu vào F?",
    "code": "F = sum(max(i,j)<=3 for i in range(1,7) for j in range(1,7))/36",
    "options": [
      "3/36.",
      "5/36.",
      "9/36.",
      "27/36."
    ],
    "answer": 2,
    "explain": "max(i, j) ≤ 3 tương đương đồng thời i ∈ {1,2,3} và j ∈ {1,2,3} ⇒ có 3 × 3 = 9 cặp ⇒ F = 9/36."
  },
  {
    "id": "xq-m6.2-d",
    "week": 6,
    "part": "p2",
    "cat": "interp",
    "sourceLabel": "Đề cương Tuần 6 · Mẫu 6.2 (ý d · Diễn giải)",
    "context": "Một lô có 40 sản phẩm, trong đó 6 sản phẩm lỗi. Xét hai quy trình riêng biệt, đều bắt đầu từ lô này và kiểm tra 5 lượt. Ở mỗi lượt, chọn ngẫu nhiên một sản phẩm trong số còn trong lô, mỗi sản phẩm còn lại có xác suất được chọn như nhau. Quy trình thứ nhất hoàn lại sản phẩm và trộn đều sau mỗi lượt; quy trình thứ hai không hoàn lại.",
    "question": "Khi lấy không hoàn lại, biết lượt đầu gặp lỗi có ảnh hưởng gì?",
    "code": "",
    "options": [
      "Làm số lượt kiểm tra thành ngẫu nhiên.",
      "Tăng xác suất lỗi lượt sau.",
      "Giảm tỷ lệ lỗi còn lại từ 6/40 xuống 5/39."
    ],
    "answer": 2,
    "explain": "Lấy không hoàn lại 1 sản phẩm lỗi ra khỏi lô 40 (có 6 lỗi) làm còn lại 5 lỗi trong 39 sản phẩm ⇒ tỷ lệ giảm từ 6/40 xuống 5/39."
  },
  {
    "id": "xq-m6.2-e",
    "week": 6,
    "part": "p2",
    "cat": "python",
    "sourceLabel": "Đề cương Tuần 6 · Mẫu 6.2 (ý e · Đọc mã Python)",
    "context": "Một lô có 40 sản phẩm, trong đó 6 sản phẩm lỗi. Xét hai quy trình riêng biệt, đều bắt đầu từ lô này và kiểm tra 5 lượt. Ở mỗi lượt, chọn ngẫu nhiên một sản phẩm trong số còn trong lô, mỗi sản phẩm còn lại có xác suất được chọn như nhau. Quy trình thứ nhất hoàn lại sản phẩm và trộn đều sau mỗi lượt; quy trình thứ hai không hoàn lại.",
    "question": "Theo quy ước SciPy, ba tham số sau k là cỡ lô, số sản phẩm lỗi trong lô và số lượt lấy. Lệnh tính gì?",
    "code": "hypergeom.pmf(1, 40, 6, 5)",
    "options": [
      "Xác suất đúng một lỗi trong năm sản phẩm lấy không hoàn lại.",
      "Xác suất ít nhất một lỗi.",
      "Xác suất năm sản phẩm đều lỗi.",
      "Xác suất đúng một lỗi khi lấy có hoàn lại."
    ],
    "answer": 0,
    "explain": "hypergeom.pmf(k=1, M=40, n=6, N=5) tính đúng xác suất gặp 1 sản phẩm lỗi khi rút 5 sản phẩm không hoàn lại từ lô 40 có 6 lỗi."
  },
  {
    "id": "xq-m6.3-d",
    "week": 6,
    "part": "p2",
    "cat": "interp",
    "sourceLabel": "Đề cương Tuần 6 · Mẫu 6.3 (ý d · Diễn giải)",
    "context": "Gọi X là số cuộc gọi trong một giờ; X có phân phối Poisson với tham số 3. Hai bản tin lần lượt cho biết “có ít nhất một cuộc gọi” và “có ít nhất hai cuộc gọi”.",
    "question": "Biết giờ đó có ít nhất một cuộc gọi, còn có thể dùng nguyên hàm khối xác suất Poisson(3) cho X không?",
    "code": "",
    "options": [
      "Có vì tham số là số nguyên.",
      "Không, phải chuẩn hóa lại trên các giá trị còn có thể xảy ra.",
      "Có vì độ dài giờ không đổi."
    ],
    "answer": 1,
    "explain": "Khi đã biết điều kiện X ≥ 1, giá trị X = 0 bị loại bỏ nên phải chia lại cho P(X ≥ 1) = 1 − e⁻³ để tổng xác suất mới bằng 1."
  },
  {
    "id": "xq-m6.3-e",
    "week": 6,
    "part": "p2",
    "cat": "python",
    "sourceLabel": "Đề cương Tuần 6 · Mẫu 6.3 (ý e · Đọc mã Python)",
    "context": "Gọi X là số cuộc gọi trong một giờ; X có phân phối Poisson với tham số 3. Hai bản tin lần lượt cho biết “có ít nhất một cuộc gọi” và “có ít nhất hai cuộc gọi”.",
    "question": "X có phân phối Poisson(3). Biểu thức sau ứng với bản tin nào?",
    "code": "poisson.pmf(2, 3)/(1-poisson.cdf(1, 3))",
    "options": [
      "Đúng hai cuộc gọi vô điều kiện.",
      "Đúng hai cuộc gọi khi biết có ít nhất hai.",
      "Đúng hai khi biết có ít nhất một.",
      "Ít nhất hai khi biết có đúng một."
    ],
    "answer": 1,
    "explain": "1 − poisson.cdf(1, 3) = P(X > 1) = P(X ≥ 2) ⇒ biểu thức tính P(X = 2) / P(X ≥ 2) = P(đúng 2 cuộc gọi | có ít nhất 2 cuộc gọi)."
  },
  {
    "id": "xq-m7.1-d",
    "week": 7,
    "part": "p2",
    "cat": "interp",
    "sourceLabel": "Đề cương Tuần 7 · Mẫu 7.1 (ý d · Diễn giải)",
    "context": "Thời gian chuẩn hóa X có mật độ f(x) = cx trên [0, 2] và bằng 0 ở ngoài đoạn [0, 2].",
    "question": "Tại x = 2, f(2) = 1 có ý nghĩa gì?",
    "code": "",
    "options": [
      "Đó là giá trị mật độ ở biên, còn 𝑃 (𝑋 = 2) bằng 0.",
      "Mọi quan sát đều bằng 2.",
      "Một nửa quan sát bằng 2."
    ],
    "answer": 0,
    "explain": "Với biến liên tục, f(2) = 1 là chiều cao của hàm mật độ tại biên x = 2, KHÔNG phải xác suất tại điểm 2 (vì luôn có P(X = 2) = 0!)."
  },
  {
    "id": "xq-m7.1-e",
    "week": 7,
    "part": "p2",
    "cat": "python",
    "sourceLabel": "Đề cương Tuần 7 · Mẫu 7.1 (ý e · Đọc mã Python)",
    "context": "Thời gian chuẩn hóa X có mật độ f(x) = cx trên [0, 2] và bằng 0 ở ngoài đoạn [0, 2].",
    "question": "Hàm sau là hàm phân phối tích lũy của X trên [0, 2]. Biểu thức cuối tính gì?",
    "code": "def F(t): return t**2/4\nprint(F(1)-F(0.5))",
    "options": [
      "Kỳ vọng của X trên toàn miền.",
      "Mật độ tại 1, bằng 1/2.",
      "Xác suất X bằng 1, bằng 1/4.",
      "Xác suất X thuộc (0,5; 1], bằng 3/16."
    ],
    "answer": 3,
    "explain": "F(1) − F(0.5) = 1/4 − 0.25/4 = 1/4 − 1/16 = 3/16 = P(0.5 < X ≤ 1)."
  },
  {
    "id": "xq-m7.2-d",
    "week": 7,
    "part": "p2",
    "cat": "interp",
    "sourceLabel": "Đề cương Tuần 7 · Mẫu 7.2 (ý d · Diễn giải)",
    "context": "Hai dây chuyền có thời gian xử lý trung bình 10 giây. A phân phối đều trên [8, 12]. B phân phối chuẩn với độ lệch chuẩn 1 giây. Cho Φ(1) = 0.8413 và Φ(2) = 0.9772.",
    "question": "Vì sao cùng trung bình mà xác suất vượt 12 khác nhau?",
    "code": "",
    "options": [
      "Phân phối đều có xác suất dương tại từng điểm.",
      "Hai phân phối có miền giá trị khác nhau.",
      "Chuẩn có kỳ vọng lớn hơn 10."
    ],
    "answer": 1,
    "explain": "Dây chuyền A ~ U(8, 12) chỉ nằm gọn trong [8, 12] nên P(X > 12) = 0; còn dây chuyền B ~ N(10, 1²) có đuôi kéo dài tới +∞ nên P(X > 12) = 1 − Φ(2) > 0."
  },
  {
    "id": "xq-m7.2-e",
    "week": 7,
    "part": "p2",
    "cat": "python",
    "sourceLabel": "Đề cương Tuần 7 · Mẫu 7.2 (ý e · Đọc mã Python)",
    "context": "Hai dây chuyền có thời gian xử lý trung bình 10 giây. A phân phối đều trên [8, 12]. B phân phối chuẩn với độ lệch chuẩn 1 giây. Cho Φ(1) = 0.8413 và Φ(2) = 0.9772.",
    "question": "Với tham số loc là trung bình và scale là độ lệch chuẩn, lệnh sau tính xác suất nào của dây chuyền B?",
    "code": "norm.cdf(11, loc=10, scale=1)-norm.cdf(9, loc=10, scale=1)",
    "options": [
      "Vượt 11.",
      "Nằm trong [9, 11].",
      "Nằm trong [9, 11] ở dây chuyền A.",
      "Nhỏ hơn 9."
    ],
    "answer": 1,
    "explain": "norm.cdf(11) − norm.cdf(9) với loc=10, scale=1 tính đúng P(9 ≤ X ≤ 11) của dây chuyền B (phân phối chuẩn)."
  },
  {
    "id": "xq-m7.3-d",
    "week": 7,
    "part": "p2",
    "cat": "interp",
    "sourceLabel": "Đề cương Tuần 7 · Mẫu 7.3 (ý d · Diễn giải)",
    "context": "Một thiết bị ghi thời gian xử lý 𝑋 bằng 𝑑 + 1 hoặc 𝑑 + 3 mili giây, mỗi giá trị có xác suất 1/2. Gọi 𝑀𝑛 là trung bình của 𝑛 phép đo độc lập, cùng phân phối.",
    "question": "Chọn nhận định đúng về hai kết quả ở b và c.",
    "code": "",
    "options": [
      "Cận Chebyshev là xác suất chính xác.",
      "CLT cho xấp xỉ xác suất sau chuẩn hóa, còn Chebyshev cho cận trên dựa vào phương sai.",
      "Luật số lớn khẳng định 𝑀𝑛 bằng kỳ vọng ở mọi cỡ mẫu đủ lớn.",
      "Độ lệch chuẩn của một phép đo giảm khi tăng 𝑛."
    ],
    "answer": 1,
    "explain": "Chebyshev cho cận trên an toàn cho MỌI phân phối chỉ cần biết phương sai; CLT cho xấp xỉ xác suất bằng phân phối chuẩn khi n đủ lớn."
  },
  {
    "id": "xq-m7.3-e",
    "week": 7,
    "part": "p2",
    "cat": "python",
    "sourceLabel": "Đề cương Tuần 7 · Mẫu 7.3 (ý e · Đọc mã Python)",
    "context": "Một thiết bị ghi thời gian xử lý 𝑋 bằng 𝑑 + 1 hoặc 𝑑 + 3 mili giây, mỗi giá trị có xác suất 1/2. Gọi 𝑀𝑛 là trung bình của 𝑛 phép đo độc lập, cùng phân phối.",
    "question": "v là phương sai chung của mỗi phép đo; n là số phép đo độc lập, cùng phân phối. Biểu thức nào cho cận trên Chebyshev (không vượt quá 1) của xác suất trung bình mẫu lệch khỏi kỳ vọng ít nhất h > 0?",
    "code": "v = 1\nh = 0.5",
    "options": [
      "min(1, v/h**2)",
      "min(1, v/(n*h**2))",
      "min(1, v*h**2/n)",
      "min(1, v/(n**2*h**2))"
    ],
    "answer": 1,
    "explain": "Phương sai của trung bình mẫu Mₙ là Var(Mₙ) = v/n ⇒ Chebyshev: P(|Mₙ − μ| ≥ h) ≤ Var(Mₙ)/h² = v/(n·h²), chặn trên bởi 1."
  },
  {
    "id": "xq-m8.1-d",
    "week": 8,
    "part": "p2",
    "cat": "interp",
    "sourceLabel": "Đề cương Tuần 8 · Mẫu 8.1 (ý d · Diễn giải)",
    "context": "Bảng ghi số phút gián đoạn dịch vụ mỗi ngày. Số phút 0 1 2 3 4 5 Số ngày 5 2 2 1 0 2",
    "question": "Muốn dùng tỷ lệ ngày có ít nhất 2 phút gián đoạn trong toàn bộ bảng để dự báo tỷ lệ tương ứng ở tuần tới, cần giả định gì?",
    "code": "",
    "options": [
      "Dữ liệu phải có trung vị bằng trung bình.",
      "Các ngày quan sát đại diện hợp lý cho điều kiện vận hành sắp tới.",
      "Chỉ cần tổng tần số là số chẵn."
    ],
    "answer": 1,
    "explain": "Tỷ lệ quá khứ chỉ dùng để dự báo tương lai hợp lý khi các ngày quan sát đại diện cho điều kiện vận hành sắp tới (phân phối không đổi mạnh)."
  },
  {
    "id": "xq-m8.1-e",
    "week": 8,
    "part": "p2",
    "cat": "python",
    "sourceLabel": "Đề cương Tuần 8 · Mẫu 8.1 (ý e · Đọc mã Python)",
    "context": "Bảng ghi số phút gián đoạn dịch vụ mỗi ngày. Số phút 0 1 2 3 4 5 Số ngày 5 2 2 1 0 2",
    "question": "Mảng f chứa số ngày tương ứng với số phút gián đoạn từ 0 đến 5. Biểu thức sau tính tỷ lệ nào?",
    "code": "f = np.array([5,2,2,1,0,2])\nprint(f[2:].sum()/f.sum())",
    "options": [
      "Tỷ lệ ngày có ít nhất hai phút gián đoạn.",
      "Tỷ lệ ngày gián đoạn trong ít nhất hai ngày.",
      "Số phút gián đoạn trung bình.",
      "Tỷ lệ ngày có đúng hai phút gián đoạn."
    ],
    "answer": 0,
    "explain": "Mảng f ứng với chỉ số phút 0, 1, 2, 3, 4, 5 ⇒ f[2:] lấy từ phút 2 trở đi ⇒ f[2:].sum()/f.sum() là tỷ lệ ngày có ít nhất 2 phút gián đoạn."
  },
  {
    "id": "xq-m8.2-d",
    "week": 8,
    "part": "p2",
    "cat": "interp",
    "sourceLabel": "Đề cương Tuần 8 · Mẫu 8.2 (ý d · Diễn giải)",
    "context": "Trong một quần thể, 2% người có tình trạng cần phát hiện. Phép kiểm tra dương tính ở 96% người có tình trạng và ở 8% người còn lại.",
    "question": "Vì sao một kết quả dương ở hai nơi có giá trị thông tin khác nhau?",
    "code": "",
    "options": [
      "Tỷ lệ ban đầu khác nhau.",
      "Mỗi lần xét nghiệm chỉ có hai kết quả.",
      "Độ nhạy tự động tăng ở nơi có nhiều ca."
    ],
    "answer": 0,
    "explain": "Cùng một bộ test (độ nhạy, dương tính giả như nhau), nhưng tỷ lệ nền P(B) ở hai quần thể khác nhau sẽ cho xác suất hậu nghiệm P(B|+) khác hẳn nhau!"
  },
  {
    "id": "xq-m8.2-e",
    "week": 8,
    "part": "p2",
    "cat": "python",
    "sourceLabel": "Đề cương Tuần 8 · Mẫu 8.2 (ý e · Đọc mã Python)",
    "context": "Trong một quần thể, 2% người có tình trạng cần phát hiện. Phép kiểm tra dương tính ở 96% người có tình trạng và ở 8% người còn lại.",
    "question": "Kết quả sau ứng với đại lượng nào trong quần thể thứ nhất?",
    "code": "a = 0.02*0.96\nb = 0.98*0.08\nprint(b/(a+b))",
    "options": [
      "Độ nhạy.",
      "Tỷ lệ người không có tình trạng trong số người dương tính.",
      "Tỷ lệ dương tính trong số người không có tình trạng.",
      "Tỷ lệ dương tính toàn quần thể."
    ],
    "answer": 1,
    "explain": "a = P(có bệnh ∩ +), b = P(không bệnh ∩ +) ⇒ b/(a+b) = P(không bệnh | +), tức tỷ lệ dương tính giả trong số người test dương."
  },
  {
    "id": "xq-m8.3-d",
    "week": 8,
    "part": "p2",
    "cat": "interp",
    "sourceLabel": "Đề cương Tuần 8 · Mẫu 8.3 (ý d · Diễn giải)",
    "context": "Mỗi điện thoại tốt mang lại lãi 1 triệu đồng, máy lỗi gây lỗ 2 triệu đồng. Xác suất lỗi 0,1 và các máy độc lập.",
    "question": "Nếu lỗi thường xuất hiện cùng nhau theo lô, bước nào phải xem lại trước tiên?",
    "code": "",
    "options": [
      "Phép cộng phương sai dựa trên độc lập.",
      "Tính tuyến tính của kỳ vọng.",
      "Công thức lợi nhuận theo số máy lỗi."
    ],
    "answer": 0,
    "explain": "Kỳ vọng luôn có tính tuyến tính (không cần độc lập), nhưng phép CỘNG PHƯƠNG SAI Var(ΣXᵢ) = ΣVar(Xᵢ) đòi hỏi các máy độc lập — lỗi theo lô phá vỡ bước này đầu tiên!"
  },
  {
    "id": "xq-m8.3-e",
    "week": 8,
    "part": "p2",
    "cat": "python",
    "sourceLabel": "Đề cương Tuần 8 · Mẫu 8.3 (ý e · Đọc mã Python)",
    "context": "Mỗi điện thoại tốt mang lại lãi 1 triệu đồng, máy lỗi gây lỗ 2 triệu đồng. Xác suất lỗi 0,1 và các máy độc lập.",
    "question": "rng mô phỏng 10.000 lô, mỗi lô gồm 100 máy độc lập; mỗi phần tử của K là số máy lỗi của một lô. Đoạn mã sau xấp xỉ đại lượng nào?",
    "code": "K = rng.binomial(100, 0.1, size=10000)\nprint(((100-3*K)<61).mean())",
    "options": [
      "Lợi nhuận trung bình của một máy.",
      "Xác suất tổng lợi nhuận một lô dưới 61 triệu.",
      "Xác suất đúng 61 máy lỗi.",
      "Số máy lỗi kỳ vọng trong 100 lô."
    ],
    "answer": 1,
    "explain": "Với K máy lỗi trong 100 máy, lợi nhuận lô = 1·(100−K) − 2·K = 100 − 3K ⇒ ((100−3*K) < 61).mean() xấp xỉ P(lợi nhuận lô < 61 triệu)."
  },
  {
    "id": "xq-m9.1-d",
    "week": 9,
    "part": "p3",
    "cat": "interp",
    "sourceLabel": "Đề cương Tuần 9 · Mẫu 9.1 (ý d · Diễn giải)",
    "context": "Khối lượng mẫu chuột được ghi theo tần số. Giả sử chọn ngẫu nhiên độc lập từ tổng thể chuẩn. Khối lượng (g) 20 22 24 26 28 Số con 1 2 4 2 1",
    "question": "Khoảng vừa lập mô tả đại lượng nào?",
    "code": "",
    "options": [
      "Khối lượng của con chuột tiếp theo với xác suất 95%.",
      "Trung bình khối lượng tổng thể.",
      "Khoảng chứa đúng 95% số chuột."
    ],
    "answer": 1,
    "explain": "Khoảng tin cậy luôn dùng để ước lượng THAM SỐ TỔNG THỂ (ở đây là trung bình khối lượng tổng thể μ), không phải khoảng chứa 95% cá thể."
  },
  {
    "id": "xq-m9.1-e",
    "week": 9,
    "part": "p3",
    "cat": "python",
    "sourceLabel": "Đề cương Tuần 9 · Mẫu 9.1 (ý e · Đọc mã Python)",
    "context": "Khối lượng mẫu chuột được ghi theo tần số. Giả sử chọn ngẫu nhiên độc lập từ tổng thể chuẩn. Khối lượng (g) 20 22 24 26 28 Số con 1 2 4 2 1",
    "question": "w chứa khối lượng, f chứa tần số. Chọn công thức lấy sai số chuẩn ước lượng từ mẫu đã khôi phục.",
    "code": "x = np.repeat(w, f)",
    "options": [
      "x.std(ddof=0)/x.size",
      "x.std(ddof=1)/np.sqrt(x.size)",
      "w.std(ddof=1)/np.sqrt(w.size)",
      "x.var(ddof=1)/x.size"
    ],
    "answer": 1,
    "explain": "Sai số chuẩn ước lượng SE = s / √n với độ lệch chuẩn mẫu s (ddof=1) tính trên mẫu đã khôi phục x (không phải trên 5 mức w!)."
  },
  {
    "id": "xq-m9.2-d",
    "week": 9,
    "part": "p3",
    "cat": "interp",
    "sourceLabel": "Đề cương Tuần 9 · Mẫu 9.2 (ý d · Diễn giải)",
    "context": "Một mẫu ngẫu nhiên đơn từ tổng thể rất lớn có bảng trả lời sau. Kết quả Có Không Tổng Đợt khảo sát 135 365 500",
    "question": "Nếu 500 người thực ra tự nguyện tham gia, vấn đề nào xuất hiện?",
    "code": "",
    "options": [
      "Tỷ lệ mẫu không còn tính được.",
      "Công thức biên sai số không lượng hóa được sai lệch tự chọn.",
      "Chắc chắn tỷ lệ bị phóng đại."
    ],
    "answer": 1,
    "explain": "Công thức biên sai số z*·SE chỉ đo sai số lấy mẫu ngẫu nhiên — hoàn toàn không đo hay sửa được sai lệch do tự chọn (selection bias)!"
  },
  {
    "id": "xq-m9.2-e",
    "week": 9,
    "part": "p3",
    "cat": "python",
    "sourceLabel": "Đề cương Tuần 9 · Mẫu 9.2 (ý e · Đọc mã Python)",
    "context": "Một mẫu ngẫu nhiên đơn từ tổng thể rất lớn có bảng trả lời sau. Kết quả Có Không Tổng Đợt khảo sát 135 365 500",
    "question": "Tại sao lệnh dưới dùng ceil?",
    "code": "n = np.ceil(1.96**2*0.27*0.73/0.03**2)",
    "options": [
      "Để cỡ mẫu nguyên đạt yêu cầu biên sai số tối đa theo tỷ lệ dự kiến.",
      "Để đạt đúng độ phủ 100%.",
      "Để tỷ lệ tổng thể thành số nguyên.",
      "Để thay giá trị tới hạn bằng 2."
    ],
    "answer": 0,
    "explain": "Cỡ mẫu phải là số nguyên tối thiểu để biên sai số không vượt 0.03 ⇒ phải dùng np.ceil() để làm tròn LÊN."
  },
  {
    "id": "xq-m9.3-d",
    "week": 9,
    "part": "p3",
    "cat": "interp",
    "sourceLabel": "Đề cương Tuần 9 · Mẫu 9.3 (ý d · Diễn giải)",
    "context": "Ba nhóm lấy mẫu ngẫu nhiên đơn từ cùng một tổng thể rất lớn (bỏ qua hiệu chỉnh tổng thể hữu hạn). Cả ba đều quan sát tỷ lệ mẫu bằng 0,25 và lập khoảng tin cậy hai phía cho tỷ lệ tổng thể bằng phương pháp xấp xỉ chuẩn, dùng sai số chuẩn ước lượng từ tỷ lệ mẫu. Nhóm Cỡ mẫu Mức tin cậy Giá trị tới hạn A 400 95% 1,96 B 1600 95% 1,96 C 1600 99% 2,576",
    "question": "Qua nhiều mẫu ngẫu nhiên, mức 95% nói về điều gì?",
    "code": "",
    "options": [
      "Tỷ lệ dài hạn các khoảng do quy trình tạo ra chứa tham số.",
      "95% người có tỷ lệ riêng nằm trong khoảng.",
      "Mọi khoảng tạo được đều chứa tỷ lệ tổng thể."
    ],
    "answer": 0,
    "explain": "Mức tin cậy 95% là tỷ lệ dài hạn các khoảng dựng theo cùng quy trình sẽ chứa tham số tổng thể qua rất nhiều lần lấy mẫu ngẫu nhiên lặp lại."
  },
  {
    "id": "xq-m9.3-e",
    "week": 9,
    "part": "p3",
    "cat": "python",
    "sourceLabel": "Đề cương Tuần 9 · Mẫu 9.3 (ý e · Đọc mã Python)",
    "context": "Ba nhóm lấy mẫu ngẫu nhiên đơn từ cùng một tổng thể rất lớn (bỏ qua hiệu chỉnh tổng thể hữu hạn). Cả ba đều quan sát tỷ lệ mẫu bằng 0,25 và lập khoảng tin cậy hai phía cho tỷ lệ tổng thể bằng phương pháp xấp xỉ chuẩn, dùng sai số chuẩn ước lượng từ tỷ lệ mẫu. Nhóm Cỡ mẫu Mức tin cậy Giá trị tới hạn A 400 95% 1,96 B 1600 95% 1,96 C 1600 99% 2,576",
    "question": "Dòng sau trả về gì theo thứ tự A, B, C?",
    "code": "n = np.array([400,1600,1600])\nz = np.array([1.96,1.96,2.576])\nprint(z*np.sqrt(0.25*0.75/n))",
    "options": [
      "Ba biên sai số.",
      "Ba độ rộng toàn khoảng.",
      "Ba phương sai tổng thể.",
      "Ba tỷ lệ mẫu."
    ],
    "answer": 0,
    "explain": "Biểu thức z * √(p̂(1−p̂)/n) chính là 3 Biên sai số (ME = nửa độ rộng khoảng) tương ứng 3 nhóm A, B, C."
  },
  {
    "id": "xq-m10.1-d",
    "week": 10,
    "part": "p3",
    "cat": "interp",
    "sourceLabel": "Đề cương Tuần 10 · Mẫu 10.1 (ý d · Diễn giải)",
    "context": "Mẫu thời gian tự học của ba sinh viên độc lập là (1, 1, 4) giờ. Mỗi mẫu bootstrap gồm ba lượt chọn ngẫu nhiên độc lập, có hoàn lại từ ba vị trí của mẫu gốc (mỗi vị trí có xác suất 1/3 ở mỗi lượt).",
    "question": "Tăng số lần mô phỏng từ một nghìn lên một triệu cải thiện điều gì?",
    "code": "",
    "options": [
      "Giảm dao động mô phỏng khi xấp xỉ phân phối bootstrap.",
      "Loại bỏ sai lệch tuyển sinh viên.",
      "Tăng số sinh viên độc lập trong mẫu gốc."
    ],
    "answer": 0,
    "explain": "Tăng số lần lặp B chỉ làm xấp xỉ phân phối bootstrap mượt hơn (giảm nhiễu Monte Carlo), không tăng cỡ mẫu gốc n và không chữa bias!"
  },
  {
    "id": "xq-m10.1-e",
    "week": 10,
    "part": "p3",
    "cat": "python",
    "sourceLabel": "Đề cương Tuần 10 · Mẫu 10.1 (ý e · Đọc mã Python)",
    "context": "Mẫu thời gian tự học của ba sinh viên độc lập là (1, 1, 4) giờ. Mỗi mẫu bootstrap gồm ba lượt chọn ngẫu nhiên độc lập, có hoàn lại từ ba vị trí của mẫu gốc (mỗi vị trí có xác suất 1/3 ở mỗi lượt).",
    "question": "Mỗi hàng của mảng dưới là một mẫu bootstrap. Muốn thu 500 trung bình cần dùng lệnh nào?",
    "code": "r = rng.choice([1,1,4], size=(500,3), replace=True)",
    "options": [
      "r.sum(axis=0)",
      "r.mean()",
      "r.mean(axis=0)",
      "r.mean(axis=1)"
    ],
    "answer": 3,
    "explain": "Mảng r có shape (500, 3): 500 hàng, mỗi hàng là 1 mẫu bootstrap cỡ 3 ⇒ muốn 500 trung bình phải lấy trung bình theo từng hàng: r.mean(axis=1)!"
  },
  {
    "id": "xq-m10.2-d",
    "week": 10,
    "part": "p3",
    "cat": "interp",
    "sourceLabel": "Đề cương Tuần 10 · Mẫu 10.2 (ý d · Diễn giải)",
    "context": "Tám lượt đo độc lập cho trung bình 5,8 và trung vị 5,1 giây. Từ cùng các mẫu bootstrap thu được bảng sau. Thống kê Độ lệch chuẩn bootstrap Phân vị 2,5% Phân vị 97,5% Trung bình 0,8 4,5 7,7 Trung vị 0,6 4,1 6,4",
    "question": "Một khoảng hẹp hơn cho trung vị cho phép kết luận gì từ bảng?",
    "code": "",
    "options": [
      "Ở mẫu và quy trình này, khoảng cho trung vị hẹp hơn, hai tham số có ý nghĩa riêng.",
      "Độ lệch chuẩn của tám quan sát bằng 0,6.",
      "Trung vị luôn tốt hơn trung bình."
    ],
    "answer": 0,
    "explain": "Khoảng cho trung vị hẹp hơn khoảng cho trung bình trong mẫu/quy trình này, nhưng hai tham số đo hai đặc trưng khác nhau nên không kết luận cái nào luôn tốt hơn."
  },
  {
    "id": "xq-m10.2-e",
    "week": 10,
    "part": "p3",
    "cat": "python",
    "sourceLabel": "Đề cương Tuần 10 · Mẫu 10.2 (ý e · Đọc mã Python)",
    "context": "Tám lượt đo độc lập cho trung bình 5,8 và trung vị 5,1 giây. Từ cùng các mẫu bootstrap thu được bảng sau. Thống kê Độ lệch chuẩn bootstrap Phân vị 2,5% Phân vị 97,5% Trung bình 0,8 4,5 7,7 Trung vị 0,6 4,1 6,4",
    "question": "Xét riêng một ví dụ nhỏ, độc lập với bảng trên: năm lần rút mẫu bootstrap cho các trung vị (giây) được lưu trong mảng med dưới đây. Lệnh cuối trả về cặp đại lượng nào? Chỉ cần diễn giải lệnh, không yêu cầu tính nội suy phân vị bằng tay. Năm lần lặp chỉ để minh họa thao tác, không đủ để lập một khoảng tin cậy bootstrap đáng tin cậy.",
    "code": "med = np.array([4.0, 5.0, 5.1, 5.5, 7.0])\nnp.quantile(med, [0.025, 0.975])",
    "options": [
      "Hai phân vị 2,5% và 97,5% của các trung vị bootstrap, dùng làm hai đầu mút khoảng phân vị cho trung vị tổng thể khi số lần lặp đủ lớn.",
      "Khoảng phân vị cho trung bình tổng thể.",
      "Hai phân vị của các quan sát ban đầu.",
      "Sai số chuẩn của hai trung vị."
    ],
    "answer": 0,
    "explain": "np.quantile(med, [0.025, 0.975]) lấy phân vị 2.5% và 97.5% của các trung vị bootstrap — chính là 2 đầu mút KTC phân vị 95% cho trung vị tổng thể (khi B đủ lớn)."
  },
  {
    "id": "xq-m10.3-d",
    "week": 10,
    "part": "p3",
    "cat": "interp",
    "sourceLabel": "Đề cương Tuần 10 · Mẫu 10.3 (ý d · Diễn giải)",
    "context": "Trước khi tung xu, nhóm nghiên cứu đặt câu hỏi liệu xác suất ngửa có lớn hơn 1/2 hay không. Sau 20 lượt độc lập có 16 mặt ngửa.",
    "question": "Giá trị p một phía mô tả gì?",
    "code": "",
    "options": [
      "Xác suất thu ít nhất 16 mặt ngửa nếu đồng xu cân đối.",
      "Xác suất đồng xu cân đối sau thí nghiệm.",
      "Xác suất có đúng 16 mặt ngửa ở lần lặp sau."
    ],
    "answer": 0,
    "explain": "p-value một phía phải = xác suất thấy kết quả cực đoan như mẫu hoặc hơn (≥ 16 ngửa) DƯỚI giả định H₀ (đồng xu cân đối p = 0.5)."
  },
  {
    "id": "xq-m10.3-e",
    "week": 10,
    "part": "p3",
    "cat": "python",
    "sourceLabel": "Đề cương Tuần 10 · Mẫu 10.3 (ý e · Đọc mã Python)",
    "context": "Trước khi tung xu, nhóm nghiên cứu đặt câu hỏi liệu xác suất ngửa có lớn hơn 1/2 hay không. Sau 20 lượt độc lập có 16 mặt ngửa.",
    "question": "Ký hiệu sf(k) (survival function, hàm xác suất đuôi phải) là 𝑃 (𝑋 > 𝑘). Lệnh nào cho giá trị p một phía đúng với 16 mặt ngửa?",
    "code": "X = binom(20, 0.5)",
    "options": [
      "X.sf(16)",
      "X.pmf(16)",
      "X.sf(15)",
      "X.cdf(15)"
    ],
    "answer": 2,
    "explain": "Với biến rời rạc X ~ Bin(20, 0.5), P(X ≥ 16) = P(X > 15) = X.sf(15)! (Chú ý: X.sf(16) chỉ tính P(X ≥ 17), mất mất X = 16!)."
  },
  {
    "id": "xq-m11.1-d",
    "week": 11,
    "part": "p3",
    "cat": "interp",
    "sourceLabel": "Đề cương Tuần 11 · Mẫu 11.1 (ý d · Diễn giải)",
    "context": "Dây chuyền đặt mục tiêu thời gian trung bình không vượt 50 giây. Mẫu ngẫu nhiên có 25 lượt độc lập, trung bình 52 giây, độ lệch chuẩn mẫu 5 giây. Giả sử tổng thể chuẩn.",
    "question": "Vì sao cần chọn đối thuyết trước khi xem số liệu?",
    "code": "",
    "options": [
      "Để xác định độ lệch chuẩn mẫu bằng 0.",
      "Để hướng kiểm định phản ánh câu hỏi đặt ra và mức sai lầm đã chọn.",
      "Để luôn thu được p nhỏ hơn."
    ],
    "answer": 1,
    "explain": "Chọn hướng kiểm định (1 phía hay 2 phía) dựa trên câu hỏi nghiên cứu TRƯỚC khi nhìn dữ liệu để bảo toàn đúng mức sai lầm loại I (α) đã định."
  },
  {
    "id": "xq-m11.1-e",
    "week": 11,
    "part": "p3",
    "cat": "python",
    "sourceLabel": "Đề cương Tuần 11 · Mẫu 11.1 (ý e · Đọc mã Python)",
    "context": "Dây chuyền đặt mục tiêu thời gian trung bình không vượt 50 giây. Mẫu ngẫu nhiên có 25 lượt độc lập, trung bình 52 giây, độ lệch chuẩn mẫu 5 giây. Giả sử tổng thể chuẩn.",
    "question": "T là thống kê kiểm định đã tính, dương. Trong SciPy, sf (survival function) trả về xác suất đuôi phải; cdf trả về xác suất đuôi trái. dfree là số bậc tự do. Lệnh nào cho giá trị p của đối thuyết trung bình vượt 50?",
    "code": "dfree = 25-1",
    "options": [
      "norm.sf(T)/dfree",
      "2*t.sf(T, dfree)",
      "t.cdf(T, dfree)",
      "t.sf(T, dfree)"
    ],
    "answer": 3,
    "explain": "Đối thuyết một phía phải (μ > 50) với thống kê T > 0 phân phối Student t (df = 24) ⇒ p-value = P(t₂₄ > T) = t.sf(T, dfree)."
  },
  {
    "id": "xq-m11.2-d",
    "week": 11,
    "part": "p3",
    "cat": "interp",
    "sourceLabel": "Đề cương Tuần 11 · Mẫu 11.2 (ý d · Diễn giải)",
    "context": "Nhóm thiết kế muốn biết tỷ lệ hoàn tất có vượt 60% không. Trong 200 người lấy ngẫu nhiên, độc lập, 130 người hoàn tất. Dùng kiểm định z một phía cho tỷ lệ với giả thuyết không tại biên p = 0,60.",
    "question": "Nếu chưa bác bỏ, kết luận nào phù hợp?",
    "code": "",
    "options": [
      "Tỷ lệ thật chắc chắn nhỏ hơn 60%.",
      "Tỷ lệ thật chắc chắn bằng 60%.",
      "Bằng chứng chưa đủ để kết luận tỷ lệ vượt 60%."
    ],
    "answer": 2,
    "explain": "Không bác bỏ H₀ chỉ có nghĩa là 'bằng chứng chưa đủ mạnh để bác bỏ H₀ (chưa đủ để kết luận p > 60%)', tuyệt đối không khẳng định p chắc chắn bằng hay nhỏ hơn 60%!"
  },
  {
    "id": "xq-m11.2-e",
    "week": 11,
    "part": "p3",
    "cat": "python",
    "sourceLabel": "Đề cương Tuần 11 · Mẫu 11.2 (ý e · Đọc mã Python)",
    "context": "Nhóm thiết kế muốn biết tỷ lệ hoàn tất có vượt 60% không. Trong 200 người lấy ngẫu nhiên, độc lập, 130 người hoàn tất. Dùng kiểm định z một phía cho tỷ lệ với giả thuyết không tại biên p = 0,60.",
    "question": "p_hat là tỷ lệ mẫu và p0 là tỷ lệ tại biên của giả thuyết không. Biểu thức nào tính đúng thống kê z cho kiểm định ở ý b?",
    "code": "p_hat = 130/200\np0 = 0.60",
    "options": [
      "(p_hat-p0)/np.sqrt(p0*(1-p0)/200)",
      "(p_hat-p0)/(p0*(1-p0))",
      "(p0-p_hat)/np.sqrt(p0*(1-p0)/200)",
      "(p_hat-p0)/np.sqrt(p_hat*(1-p_hat)/200)"
    ],
    "answer": 0,
    "explain": "Thống kê kiểm định z một tỷ lệ dùng p₀ ở mẫu số: (p_hat − p0) / √(p0*(1−p0)/n)."
  },
  {
    "id": "xq-m11.3-d",
    "week": 11,
    "part": "p3",
    "cat": "interp",
    "sourceLabel": "Đề cương Tuần 11 · Mẫu 11.3 (ý d · Diễn giải)",
    "context": "Hai ngưỡng báo động có đặc tính dưới đây. Giả thuyết không là dây chuyền bình thường. Ngưỡng Báo động khi bình thường Báo động khi lỗi mức vừa A 5% 80% Ngưỡng Báo động khi bình thường Báo động khi lỗi mức vừa B 10% 92%",
    "question": "Lực 92% có nghĩa nào?",
    "code": "",
    "options": [
      "92% mọi báo động là lỗi thật.",
      "Trong các ca lỗi mức vừa, xác suất phát hiện là 92%.",
      "92% mọi ca đều được phân loại đúng."
    ],
    "answer": 1,
    "explain": "Lực kiểm định (Power = 1 − β) = xác suất bác bỏ H₀ (phát hiện báo động) KHI H₀ SAI (thật sự đang có lỗi mức vừa) = 92%."
  },
  {
    "id": "xq-m11.3-e",
    "week": 11,
    "part": "p3",
    "cat": "python",
    "sourceLabel": "Đề cương Tuần 11 · Mẫu 11.3 (ý e · Đọc mã Python)",
    "context": "Hai ngưỡng báo động có đặc tính dưới đây. Giả thuyết không là dây chuyền bình thường. Ngưỡng Báo động khi bình thường Báo động khi lỗi mức vừa A 5% 80% Ngưỡng Báo động khi bình thường Báo động khi lỗi mức vừa B 10% 92%",
    "question": "Mỗi phần tử ứng với một ngưỡng theo thứ tự A, B. Đoạn mã tính gì?",
    "code": "fp = 900*np.array([.05,.10])\nfn = 100*(1-np.array([.80,.92]))\nprint(fp+10*fn)",
    "options": [
      "Tổn thất kỳ vọng cho từng ngưỡng khi bỏ sót tốn 10.",
      "Lực kiểm định theo hai ngưỡng.",
      "Tổng số ca thật có lỗi.",
      "Tỷ lệ báo động sai của từng ngưỡng."
    ],
    "answer": 0,
    "explain": "fp là số ca báo động sai (tốn 1đ/ca), fn là số ca lỗi bị bỏ sót (tốn 10đ/ca) ⇒ fp + 10*fn là tổng tổn thất kỳ vọng của từng ngưỡng A và B."
  },
  {
    "id": "xq-m12.1-d",
    "week": 12,
    "part": "p4",
    "cat": "interp",
    "sourceLabel": "Đề cương Tuần 12 · Mẫu 12.1 (ý d · Diễn giải)",
    "context": "Bảng giả định cho biết cả hai điểm tiềm năng. 𝑍 = 1 khi được gán phương pháp mới, 𝑍 = 0 khi được gán phương pháp cũ; mọi người tuân thủ. Sinh viên Y(1) Y(0) Z A 80 70 1 B 76 72 0 C 68 70 1 D 84 76 0 E 78 72 1",
    "question": "Nếu ATE dương, kết luận nào vẫn có thể xảy ra?",
    "code": "",
    "options": [
      "Mọi cá thể đều cải thiện đúng bằng ATE.",
      "Chênh lệch quan sát luôn đúng bằng ATE.",
      "Một số cá thể chịu tác động âm."
    ],
    "answer": 2,
    "explain": "ATE là trung bình các tác động cá thể τᵢ: dù ATE > 0 vẫn có thể tồn tại cá thể có τᵢ < 0 (như SV C trong bảng có 68 − 70 = −2)."
  },
  {
    "id": "xq-m12.1-e",
    "week": 12,
    "part": "p4",
    "cat": "python",
    "sourceLabel": "Đề cương Tuần 12 · Mẫu 12.1 (ý e · Đọc mã Python)",
    "context": "Bảng giả định cho biết cả hai điểm tiềm năng. 𝑍 = 1 khi được gán phương pháp mới, 𝑍 = 0 khi được gán phương pháp cũ; mọi người tuân thủ. Sinh viên Y(1) Y(0) Z A 80 70 1 B 76 72 0 C 68 70 1 D 84 76 0 E 78 72 1",
    "question": "Y1, Y0 và Z là các mảng theo bảng. Kết quả sau là gì?",
    "code": "tau = Y1-Y0\nprint(tau[Z==1].mean())",
    "options": [
      "ATE.",
      "ATT.",
      "Chênh lệch trung bình điểm quan sát giữa hai nhóm.",
      "ATC."
    ],
    "answer": 1,
    "explain": "tau = Y1 − Y0 là tác động cá thể; lọc tau[Z==1].mean() tính trung bình tác động trên nhóm ĐƯỢC can thiệp = ATT!"
  },
  {
    "id": "xq-m12.2-d",
    "week": 12,
    "part": "p4",
    "cat": "interp",
    "sourceLabel": "Đề cương Tuần 12 · Mẫu 12.2 (ý d · Diễn giải)",
    "context": "Trường quy định sinh viên năm nhất chỉ học phương pháp mới. Ở các năm sau, sinh viên tự chọn. Động cơ học tập ảnh hưởng cả lựa chọn lẫn điểm nhưng không được ghi. Tài liệu của nhóm mới còn được chia sẻ sang nhóm cũ.",
    "question": "Khi chia dữ liệu theo năm học, nhận định nào đúng về khả năng so sánh hai phương pháp và vấn đề nhiễu?",
    "code": "",
    "options": [
      "Loại bỏ mọi nhiễu do động cơ.",
      "Khôi phục ngay nhóm đối chứng năm nhất.",
      "Cho phép so sánh trong từng năm có đủ hai nhóm, nhưng chưa xử lý được động cơ chưa đo."
    ],
    "answer": 2,
    "explain": "Chia tầng theo năm học giúp so sánh trong các năm có đủ 2 nhóm (năm 2 trở đi), nhưng vì SV tự chọn nên biến nhiễu ẩn (động cơ chưa đo) vẫn chưa được khử."
  },
  {
    "id": "xq-m12.2-e",
    "week": 12,
    "part": "p4",
    "cat": "python",
    "sourceLabel": "Đề cương Tuần 12 · Mẫu 12.2 (ý e · Đọc mã Python)",
    "context": "Trường quy định sinh viên năm nhất chỉ học phương pháp mới. Ở các năm sau, sinh viên tự chọn. Động cơ học tập ảnh hưởng cả lựa chọn lẫn điểm nhưng không được ghi. Tài liệu của nhóm mới còn được chia sẻ sang nhóm cũ.",
    "question": "Xét một nghiên cứu khác với dữ liệu của năm sinh viên dưới đây (mỗi hàng là một sinh viên), chưa biết cơ chế phân bổ phương pháp học. nam_hoc là năm học, phuong_phap là phương pháp học. Từ bảng đếm do lệnh cuối tạo ra, có thể kết luận gì về năm nhất?",
    "code": "df = pd.DataFrame({\n\"nam_hoc\": [1, 1, 2, 2, 2],\n\"phuong_phap\": [\"mới\", \"mới\", \"mới\", \"cũ\", \"cũ\"]\n})\npd.crosstab(df[\"nam_hoc\"], df[\"phuong_phap\"])",
    "options": [
      "Đã chứng minh SUTVA đúng.",
      "Đã chứng minh có nhiễu ẩn.",
      "Không quan sát thấy một phương pháp trong tầng đó; cần biết thêm cơ chế phân bổ để kết luận về chồng lấn trong tổng thể.",
      "Mọi cơ chế phân bổ đều vi phạm positivity."
    ],
    "answer": 2,
    "explain": "Bảng đếm mẫu chỉ cho thấy không có quan sát nhóm 'cũ' ở năm 1; muốn kết luận về giả định chồng lấn (positivity) ở tổng thể phải biết thêm cơ chế phân bổ."
  },
  {
    "id": "xq-m12.3-d",
    "week": 12,
    "part": "p4",
    "cat": "interp",
    "sourceLabel": "Đề cương Tuần 12 · Mẫu 12.3 (ý d · Diễn giải)",
    "context": "Có 80 sinh viên đủ điều kiện và đồng ý thử hai cách học trong bốn tuần. Phương án I gán 40 người đến sớm nhất dùng cách mới, 40 người còn lại dùng cách cũ. Phương án II bốc thăm ngẫu nhiên không hoàn lại 40 trong 80 mã sinh viên (mọi tập 40 mã có xác suất như nhau) để gán cách mới, 40 mã còn lại được gán cách cũ.",
    "question": "Ngẫu nhiên hóa bảo đảm điều gì trong thiết kế này?",
    "code": "",
    "options": [
      "Mọi đặc điểm nền sẽ giống hệt giữa hai nhóm.",
      "Mỗi sinh viên có xác suất được gán cách mới bằng 1/2.",
      "Mẫu tự nguyện đại diện mọi sinh viên."
    ],
    "answer": 1,
    "explain": "Bốc thăm không hoàn lại 40 từ 80 người đảm bảo mỗi cá nhân có đúng xác suất 40/80 = 1/2 vào nhóm mới (cân bằng kỳ vọng, không ép hai nhóm giống hệt tuyệt đối mọi biến)."
  },
  {
    "id": "xq-m12.3-e",
    "week": 12,
    "part": "p4",
    "cat": "python",
    "sourceLabel": "Đề cương Tuần 12 · Mẫu 12.3 (ý e · Đọc mã Python)",
    "context": "Có 80 sinh viên đủ điều kiện và đồng ý thử hai cách học trong bốn tuần. Phương án I gán 40 người đến sớm nhất dùng cách mới, 40 người còn lại dùng cách cũ. Phương án II bốc thăm ngẫu nhiên không hoàn lại 40 trong 80 mã sinh viên (mọi tập 40 mã có xác suất như nhau) để gán cách mới, 40 mã còn lại được gán cách cũ.",
    "question": "ids chứa 80 mã duy nhất. Dòng nào gán đúng 40 sinh viên vào nhóm mới theo phương án II?",
    "code": "ids = np.arange(80)",
    "options": [
      "rng.choice(ids, size=80, replace=False)",
      "rng.choice(ids, size=40, replace=False)",
      "rng.choice(ids, size=40, replace=True)",
      "ids[:40]"
    ],
    "answer": 1,
    "explain": "Chọn ngẫu nhiên 40 mã KHÔNG trùng lặp trong 80 mã ⇒ rng.choice(ids, size=40, replace=False)."
  },
  {
    "id": "xq-m13.1-d",
    "week": 13,
    "part": "p4",
    "cat": "interp",
    "sourceLabel": "Đề cương Tuần 13 · Mẫu 13.1 (ý d · Diễn giải)",
    "context": "Hai thiết kế đánh giá tác động của phương pháp dạy mới so với phương pháp dạy cũ (đối chứng). Thiết kế Tuyển lớp Chia nhóm Đo kết quả A 8 lớp tự nguyện Bốc thăm 4 lớp dùng phương pháp mới, 4 lớp dùng phương pháp cũ Điểm từng sinh viên B 8 lớp chọn ngẫu nhiên từ toàn trường Giảng viên tự chọn phương pháp mới hoặc cũ cho lớp Điểm từng sinh viên",
    "question": "Trong thiết kế A, bổ sung đơn vị nào và thực hiện gán phương pháp ở cấp đơn vị đó mới làm tăng số đơn vị phân bổ?",
    "code": "",
    "options": [
      "Một sinh viên mới trong lớp cũ.",
      "Một lớp mới.",
      "Một bài kiểm tra thứ hai của cùng sinh viên."
    ],
    "answer": 1,
    "explain": "Thiết kế A gán phương pháp ở cấp LỚP (đơn vị thí nghiệm = lớp), nên chỉ thêm 1 lớp mới và gán ở cấp lớp mới làm tăng số đơn vị phân bổ!"
  },
  {
    "id": "xq-m13.1-e",
    "week": 13,
    "part": "p4",
    "cat": "python",
    "sourceLabel": "Đề cương Tuần 13 · Mẫu 13.1 (ý e · Đọc mã Python)",
    "context": "Hai thiết kế đánh giá tác động của phương pháp dạy mới so với phương pháp dạy cũ (đối chứng). Thiết kế Tuyển lớp Chia nhóm Đo kết quả A 8 lớp tự nguyện Bốc thăm 4 lớp dùng phương pháp mới, 4 lớp dùng phương pháp cũ Điểm từng sinh viên B 8 lớp chọn ngẫu nhiên từ toàn trường Giảng viên tự chọn phương pháp mới hoặc cũ cho lớp Điểm từng sinh viên",
    "question": "df có một hàng mỗi sinh viên và ma_lop nhận diện lớp trên toàn nghiên cứu A. Lệnh sau đếm gì?",
    "code": "df[\"ma_lop\"].nunique()",
    "options": [
      "Số sinh viên, bằng 240.",
      "Số sinh viên trung bình mỗi lớp.",
      "Số phương pháp, bằng 2.",
      "Số đơn vị phân bổ, bằng 8."
    ],
    "answer": 3,
    "explain": "df['ma_lop'].nunique() đếm số mã lớp phân biệt trong nghiên cứu A = 8 đơn vị phân bổ (không phải 240 sinh viên!)."
  },
  {
    "id": "xq-m13.2-d",
    "week": 13,
    "part": "p4",
    "cat": "interp",
    "sourceLabel": "Đề cương Tuần 13 · Mẫu 13.2 (ý d · Diễn giải)",
    "context": "Kết quả hồi phục được ghi theo nhóm tuổi. Tuổi Mới: khỏi trên tổng Cũ: khỏi trên tổng Dưới 50 72 trên 80 171 trên 190 Từ 50 trở lên 40 trên 120 22 trên 60",
    "question": "Hai nhóm điều trị đều có người ở cả hai tầng tuổi cho biết điều gì?",
    "code": "",
    "options": [
      "Có thể so sánh trong cả hai tầng, nhưng vẫn có thể còn nhiễu.",
      "Điều trị đã được gán ngẫu nhiên.",
      "Tuổi có cùng phân bố."
    ],
    "answer": 0,
    "explain": "Cả hai tầng tuổi đều có người ở 2 nhóm cho phép so sánh trong từng tầng (có chồng lấn theo tuổi), nhưng nghiên cứu quan sát vẫn có thể còn biến nhiễu khác."
  },
  {
    "id": "xq-m13.2-e",
    "week": 13,
    "part": "p4",
    "cat": "python",
    "sourceLabel": "Đề cương Tuần 13 · Mẫu 13.2 (ý e · Đọc mã Python)",
    "context": "Kết quả hồi phục được ghi theo nhóm tuổi. Tuổi Mới: khỏi trên tổng Cũ: khỏi trên tổng Dưới 50 72 trên 80 171 trên 190 Từ 50 trở lên 40 trên 120 22 trên 60",
    "question": "Mỗi hàng của df là một cặp (nhóm tuổi, nhóm điều trị); dieu_tri là tên điều trị, v là số khỏi, n là số người. Tỷ lệ thô theo điều trị được tính bằng gì?",
    "code": "g = df.groupby(\"dieu_tri\")",
    "options": [
      "g[\"n\"].sum()/g[\"v\"].sum()",
      "g[\"v\"].sum()/g[\"n\"].sum()",
      "g[\"v\"].mean()",
      "(df.v/df.n).mean()"
    ],
    "answer": 1,
    "explain": "Tỷ lệ thô theo điều trị = (Tổng số ca khỏi của điều trị) / (Tổng số người của điều trị) = g['v'].sum() / g['n'].sum()."
  },
  {
    "id": "xq-m13.3-d",
    "week": 13,
    "part": "p4",
    "cat": "interp",
    "sourceLabel": "Đề cương Tuần 13 · Mẫu 13.3 (ý d · Diễn giải)",
    "context": "Mỗi lớp có 30 sinh viên. Các lớp được chia thành hai khối theo điểm đầu vào (cao và thấp). Trong mỗi khối, một nửa số lớp được gán ngẫu nhiên dùng cách mới. Mỗi số trong bảng là điểm trung bình của một lớp. Khối Điểm các lớp mới Điểm các lớp cũ Cao 84, 86 80, 82 Thấp 72, 74, 76 66, 68, 70",
    "question": "Vì sao ước lượng có trọng số cho sinh viên tham gia ở ý b và ước lượng cho quần thể mới ở ý c có thể khác nhau?",
    "code": "",
    "options": [
      "Cùng một phương pháp buộc phải có tác động như nhau ở hai khối.",
      "Cần nhân mỗi chênh lệch với 30 một lần nữa.",
      "Cơ cấu quần thể đích thay đổi trong khi hai khối có tác động khác nhau."
    ],
    "answer": 2,
    "explain": "ATE toàn thể là trung bình có trọng số theo cơ cấu tỷ trọng từng khối; khi 2 khối có hiệu ứng khác nhau mà tỷ trọng quần thể đích thay đổi thì ATE đổi theo."
  },
  {
    "id": "xq-m13.3-e",
    "week": 13,
    "part": "p4",
    "cat": "python",
    "sourceLabel": "Đề cương Tuần 13 · Mẫu 13.3 (ý e · Đọc mã Python)",
    "context": "Mỗi lớp có 30 sinh viên. Các lớp được chia thành hai khối theo điểm đầu vào (cao và thấp). Trong mỗi khối, một nửa số lớp được gán ngẫu nhiên dùng cách mới. Mỗi số trong bảng là điểm trung bình của một lớp. Khối Điểm các lớp mới Điểm các lớp cũ Cao 84, 86 80, 82 Thấp 72, 74, 76 66, 68, 70",
    "question": "a và b là chênh lệch mới trừ cũ ở khối cao và thấp. Lệnh này nhắm đến quần thể nào?",
    "code": "np.average([a,b], weights=[4,6])",
    "options": [
      "Riêng bốn lớp khối cao.",
      "Quần thể có 70% học sinh khối cao.",
      "Quần thể có hai khối cùng trọng số.",
      "Mười lớp tham gia với sĩ số bằng nhau."
    ],
    "answer": 3,
    "explain": "weights=[4, 6] ứng với tỷ lệ 4 lớp khối cao và 6 lớp khối thấp (tổng 10 lớp cùng sĩ số 30 SV) ⇒ ước lượng cho đúng 10 lớp tham gia."
  },
  {
    "id": "xq-m13.4-d",
    "week": 13,
    "part": "p4",
    "cat": "interp",
    "sourceLabel": "Đề cương Tuần 13 · Mẫu 13.4 (ý d · Diễn giải)",
    "context": "Mỗi người dùng được gán ngẫu nhiên vào đúng một giao diện và chỉ tham gia một lần. Giả sử mọi người tuân thủ phân bổ, không ảnh hưởng lẫn nhau và các kết quả độc lập trong mô hình kiểm định hai tỷ lệ. Giao diện Số người Hoàn tất A 1200 90 B 1200 126",
    "question": "Kết quả nào được phép diễn giải từ thiết kế và biến đã đo?",
    "code": "",
    "options": [
      "Tác động của giao diện lên tỷ lệ hoàn tất trong thử nghiệm.",
      "Phần trăm tăng doanh thu bằng mức tăng tương đối của tỷ lệ hoàn tất.",
      "Tác động lên doanh thu năm sau."
    ],
    "answer": 0,
    "explain": "Thí nghiệm A/B gán ngẫu nhiên và đo biến tỷ lệ hoàn tất chỉ hỗ trợ kết luận nhân quả về tác động lên tỷ lệ hoàn tất trong phạm vi thử nghiệm (không tự suy ra doanh thu năm sau!)."
  },
  {
    "id": "xq-m13.4-e",
    "week": 13,
    "part": "p4",
    "cat": "python",
    "sourceLabel": "Đề cương Tuần 13 · Mẫu 13.4 (ý e · Đọc mã Python)",
    "context": "Mỗi người dùng được gán ngẫu nhiên vào đúng một giao diện và chỉ tham gia một lần. Giả sử mọi người tuân thủ phân bổ, không ảnh hưởng lẫn nhau và các kết quả độc lập trong mô hình kiểm định hai tỷ lệ. Giao diện Số người Hoàn tất A 1200 90 B 1200 126",
    "question": "Mảng k và n theo thứ tự A, B. Kết quả trả về là gì?",
    "code": "k = np.array([90,126])\nn = np.array([1200,1200])\nprint(100*np.diff(k/n)[0])",
    "options": [
      "Chênh lệch tỷ lệ hoàn tất của giao diện B trừ giao diện A bằng 3 điểm phần trăm.",
      "Tỷ lệ gộp 3%.",
      "Giá trị p là 0,03.",
      "Mức tăng tương đối 3%."
    ],
    "answer": 0,
    "explain": "k/n = [90/1200, 126/1200] = [0.075, 0.105] ⇒ np.diff(k/n)[0] = 0.105 − 0.075 = 0.03 ⇒ nhân 100 ra 3 điểm phần trăm (B − A)."
  },
  {
    "id": "xq-m13.5-d",
    "week": 13,
    "part": "p4",
    "cat": "interp",
    "sourceLabel": "Đề cương Tuần 13 · Mẫu 13.5 (ý d · Diễn giải)",
    "context": "Hai nghiên cứu về bụi và bệnh hô hấp có thiết kế khác nhau. Ở nghiên cứu I, hai nhóm được theo dõi trong cùng một khoảng thời gian để ghi nhận ca mắc mới. Ở nghiên cứu II, người chứng là người không mắc bệnh. Nghiên cứu Nhóm chọn ban đầu Kết quả ghi nhận I 100 người phơi nhiễm 20 mắc mới I 200 người không phơi nhiễm 20 mắc mới II 40 ca bệnh 24 từng phơi nhiễm II 80 người chứng 24 từng phơi nhiễm",
    "question": "Vì sao tỷ lệ ca bệnh trong mẫu II không cho trực tiếp nguy cơ bệnh tổng thể?",
    "code": "",
    "options": [
      "Vì OR luôn bằng 1.",
      "Vì số chứng lớn hơn số ca.",
      "Vì số ca và số chứng được xác định qua cơ chế chọn mẫu."
    ],
    "answer": 2,
    "explain": "Trong nghiên cứu bệnh–chứng (II), nhà nghiên cứu chủ động chọn trước bao nhiêu ca bệnh và bao nhiêu người chứng nên tỷ lệ ca/tổng trong mẫu không phản ánh nguy cơ thật!"
  },
  {
    "id": "xq-m13.5-e",
    "week": 13,
    "part": "p4",
    "cat": "python",
    "sourceLabel": "Đề cương Tuần 13 · Mẫu 13.5 (ý e · Đọc mã Python)",
    "context": "Hai nghiên cứu về bụi và bệnh hô hấp có thiết kế khác nhau. Ở nghiên cứu I, hai nhóm được theo dõi trong cùng một khoảng thời gian để ghi nhận ca mắc mới. Ở nghiên cứu II, người chứng là người không mắc bệnh. Nghiên cứu Nhóm chọn ban đầu Kết quả ghi nhận I 100 người phơi nhiễm 20 mắc mới I 200 người không phơi nhiễm 20 mắc mới II 40 ca bệnh 24 từng phơi nhiễm II 80 người chứng 24 từng phơi nhiễm",
    "question": "case và ctrl là hai danh sách số người trong nhóm ca bệnh và nhóm chứng ở nghiên cứu II; mỗi danh sách theo thứ tự đã từng phơi nhiễm, chưa từng phơi nhiễm. Lệnh nào tính OR của phơi nhiễm ở ca bệnh so với người chứng?",
    "code": "case = [24,16]\nctrl = [24,56]",
    "options": [
      "(24/40)/(24/80)",
      "(case[0]*ctrl[1])/(case[1]*ctrl[0])",
      "(24+24)/(16+56)",
      "(case[1]*ctrl[0])/(case[0]*ctrl[1])"
    ],
    "answer": 1,
    "explain": "case = [a=24, c=16] (bệnh: phơi nhiễm, không phơi nhiễm), ctrl = [b=24, d=56] ⇒ OR = (a·d)/(b·c) = (case[0]*ctrl[1])/(case[1]*ctrl[0])."
  },
  {
    "id": "xq-m14.1-d",
    "week": 14,
    "part": "p4",
    "cat": "interp",
    "sourceLabel": "Đề cương Tuần 14 · Mẫu 14.1 (ý d · Diễn giải)",
    "context": "Bảng tần số cho điểm tốt nghiệp x và lương y (triệu đồng/tháng) của 12 người được chọn độc lập. Giả sử các điều kiện để áp dụng kiểm định t cho hệ số tương quan Pearson được thỏa mãn ở mức xấp xỉ cần thiết. x y Số người 2 10 3 2 14 1 4 10 1 4 14 7",
    "question": "Nếu bác bỏ giả thuyết không, kết luận nào phù hợp?",
    "code": "",
    "options": [
      "Có bằng chứng về liên hệ tuyến tính trong tổng thể theo các giả định đã nêu.",
      "Tăng điểm chắc chắn làm tăng lương.",
      "Mô hình dự đoán chính xác từng người."
    ],
    "answer": 0,
    "explain": "Bác bỏ H₀: ρ = 0 chỉ kết luận có bằng chứng thống kê về liên hệ tuyến tính trong tổng thể theo các giả định mô hình — không suy ra nhân quả hay dự đoán chính xác từng người."
  },
  {
    "id": "xq-m14.1-e",
    "week": 14,
    "part": "p4",
    "cat": "python",
    "sourceLabel": "Đề cương Tuần 14 · Mẫu 14.1 (ý e · Đọc mã Python)",
    "context": "Bảng tần số cho điểm tốt nghiệp x và lương y (triệu đồng/tháng) của 12 người được chọn độc lập. Giả sử các điều kiện để áp dụng kiểm định t cho hệ số tương quan Pearson được thỏa mãn ở mức xấp xỉ cần thiết. x y Số người 2 10 3 2 14 1 4 10 1 4 14 7",
    "question": "df chứa bốn hàng tần số của đề, các cột x, y, f lần lượt là điểm, lương và số người; chỉ số hàng là duy nhất. Bước nào khôi phục đúng dữ liệu cá nhân để tính Pearson r?",
    "code": "idx = df.index.repeat(df[\"f\"])",
    "options": [
      "df[[\"x\",\"f\"]].corr()",
      "df[[\"x\",\"y\"]].corr()",
      "df.drop_duplicates()[[\"x\",\"y\"]].corr()",
      "df.loc[idx, [\"x\",\"y\"]].corr()"
    ],
    "answer": 3,
    "explain": "Bảng tần số có trọng số f nên phải nhân bản chỉ số dòng bằng idx = df.index.repeat(df['f']) rồi lấy df.loc[idx, ['x','y']].corr() mới đúng 12 cá nhân!"
  },
  {
    "id": "xq-m14.2-d",
    "week": 14,
    "part": "p4",
    "cat": "interp",
    "sourceLabel": "Đề cương Tuần 14 · Mẫu 14.2 (ý d · Diễn giải)",
    "context": "Hai mô hình cho dự đoán trên cùng năm quan sát. Quan sát 1 2 3 4 5 Khối lượng thật (kg) 3 5 4 6 7 Mô hình A 2,6 5,4 4,3 5,5 7,2 Mô hình B 4 5 5 5 6",
    "question": "𝑅2 cao hơn trên cùng bộ dữ liệu cho biết điều gì?",
    "code": "",
    "options": [
      "Mô hình đã nhận diện quan hệ nhân quả.",
      "Dự báo người mới luôn tốt hơn.",
      "RSS nhỏ hơn trên bộ dữ liệu đó."
    ],
    "answer": 2,
    "explain": "Trên cùng một tập dữ liệu, TSS cố định giống nhau ⇒ R² = 1 − RSS/TSS cao hơn tương đương trực tiếp với RSS nhỏ hơn trên tập đó."
  },
  {
    "id": "xq-m14.2-e",
    "week": 14,
    "part": "p4",
    "cat": "python",
    "sourceLabel": "Đề cương Tuần 14 · Mẫu 14.2 (ý e · Đọc mã Python)",
    "context": "Hai mô hình cho dự đoán trên cùng năm quan sát. Quan sát 1 2 3 4 5 Khối lượng thật (kg) 3 5 4 6 7 Mô hình A 2,6 5,4 4,3 5,5 7,2 Mô hình B 4 5 5 5 6",
    "question": "y là mảng khối lượng thật của năm quan sát, pred là mảng dự đoán của một trong hai mô hình trên cùng năm quan sát. Biểu thức sau tính đại lượng nào?",
    "code": "1-((y-pred)**2).sum()/((y-y.mean())**2).sum()",
    "options": [
      "RSE đo bằng kg.",
      "𝑅2 so với dự đoán hằng bằng trung bình của y.",
      "Tỷ lệ điểm được dự đoán chính xác tuyệt đối.",
      "Tương quan Pearson giữa y và pred."
    ],
    "answer": 1,
    "explain": "1 − Σ(y−pred)² / Σ(y−ȳ)² = 1 − RSS/TSS chính là định nghĩa hệ số xác định R² so với mô hình dự đoán hằng bằng trung bình ȳ."
  },
  {
    "id": "xq-m14.3-d",
    "week": 14,
    "part": "p4",
    "cat": "interp",
    "sourceLabel": "Đề cương Tuần 14 · Mẫu 14.3 (ý d · Diễn giải)",
    "context": "Hai mô hình hồi quy tuyến tính đơn có hệ số chặn, cùng biến kết quả là thời gian xử lý (giây), được khớp trên hai mẫu khác nhau. RSS là tổng bình phương phần dư, TSS là tổng bình phương độ lệch của kết quả quan sát so với trung bình mẫu. Mẫu n RSS (giây2) TSS (giây2) A 32 120 600 B 12 90 450",
    "question": "Cùng 𝑅2 có bảo đảm cùng sai số chuẩn phần dư không?",
    "code": "",
    "options": [
      "Không, 𝑅2 đo tỷ phần biến thiên, còn RSE phụ thuộc quy mô sai số và bậc tự do.",
      "Có vì đều là hồi quy đơn.",
      "Có nếu cùng đơn vị đo."
    ],
    "answer": 0,
    "explain": "R² là tỷ lệ không đơn vị (RSS/TSS), còn RSE = √(RSS/(n−2)) phụ thuộc vào độ lớn tuyệt đối của RSS và bậc tự do n−2 nên 2 mẫu cùng R² vẫn có thể có RSE khác hẳn nhau!"
  },
  {
    "id": "xq-m14.3-e",
    "week": 14,
    "part": "p4",
    "cat": "python",
    "sourceLabel": "Đề cương Tuần 14 · Mẫu 14.3 (ý e · Đọc mã Python)",
    "context": "Hai mô hình hồi quy tuyến tính đơn có hệ số chặn, cùng biến kết quả là thời gian xử lý (giây), được khớp trên hai mẫu khác nhau. RSS là tổng bình phương phần dư, TSS là tổng bình phương độ lệch của kết quả quan sát so với trung bình mẫu. Mẫu n RSS (giây2) TSS (giây2) A 32 120 600 B 12 90 450",
    "question": "Từ bảng ở đầu bài, tạo hai mảng n (cỡ mẫu) và rss (tổng bình phương phần dư) theo thứ tự A, B. Cả hai mô hình là hồi quy tuyến tính đơn có hệ số chặn; nu là mảng bậc tự do phần dư. Biểu thức nào tính RSE của cả hai mô hình theo đúng thứ tự A, B?",
    "code": "n = np.array([32, 12])\nrss = np.array([120, 90])\nnu = n - 2",
    "options": [
      "1-rss/nu",
      "np.sqrt(rss/n)",
      "rss/nu",
      "np.sqrt(rss/nu)"
    ],
    "answer": 3,
    "explain": "Với hồi quy tuyến tính đơn (nu = n − 2), RSE = √(RSS / (n − 2)) = np.sqrt(rss/nu)."
  },
  {
    "id": "xq-m15.1-d",
    "week": 15,
    "part": "p4",
    "cat": "interp",
    "sourceLabel": "Đề cương Tuần 15 · Mẫu 15.1 (ý d · Diễn giải)",
    "context": "Các mô hình đa thức được đánh giá trên cùng một tập huấn luyện và cùng một tập ngoài mẫu không dùng để khớp mô hình; biến kết quả y đo bằng giây. Bậc 1 2 4 8 12 RMSE huấn luyện 0,80 0,41 0,22 0,09 0,02 RMSE ngoài mẫu 0,84 0,47 0,25 1,90 9,70",
    "question": "Dựa vào cả hai hàng RMSE huấn luyện và RMSE ngoài mẫu trong bảng, nhận định nào về mô hình bậc 12 được hỗ trợ?",
    "code": "",
    "options": [
      "Đây là mô hình nên chọn cho người dùng mới.",
      "Nhiễu đo lường đã biến mất.",
      "Đường khớp rất sát dữ liệu huấn luyện; bảng cho thấy sai số lớn trên dữ liệu ngoài mẫu."
    ],
    "answer": 2,
    "explain": "Bậc 12 có RMSE huấn luyện cực nhỏ (0.02) nhưng RMSE ngoài mẫu vọt lên 9.70 — bằng chứng rõ ràng mô hình khớp sát dữ liệu huấn luyện nhưng quá khớp nặng ngoài mẫu."
  },
  {
    "id": "xq-m15.1-e",
    "week": 15,
    "part": "p4",
    "cat": "python",
    "sourceLabel": "Đề cương Tuần 15 · Mẫu 15.1 (ý e · Đọc mã Python)",
    "context": "Các mô hình đa thức được đánh giá trên cùng một tập huấn luyện và cùng một tập ngoài mẫu không dùng để khớp mô hình; biến kết quả y đo bằng giây. Bậc 1 2 4 8 12 RMSE huấn luyện 0,80 0,41 0,22 0,09 0,02 RMSE ngoài mẫu 0,84 0,47 0,25 1,90 9,70",
    "question": "bac chứa bậc đa thức, loi chứa RMSE ngoài mẫu; các phần tử có cùng thứ tự như bảng. Đoạn mã in gì?",
    "code": "bac = np.array([1,2,4,8,12])\nloi = np.array([.84,.47,.25,1.90,9.70])\nprint(bac[loi.argmin()])",
    "options": [
      "4.",
      "0,25.",
      "12.",
      "2."
    ],
    "answer": 0,
    "explain": "loi.argmin() trả về VỊ TRÍ phần tử nhỏ nhất trong loi (0.25 ở chỉ số 2) ⇒ bac[2] = 4 (bậc đa thức tốt nhất!)."
  },
  {
    "id": "xq-m15.2-d",
    "week": 15,
    "part": "p4",
    "cat": "interp",
    "sourceLabel": "Đề cương Tuần 15 · Mẫu 15.2 (ý d · Diễn giải)",
    "context": "Mô hình hồi quy logistic cho log-odds của biến cố hoàn tất tác vụ bằng −4 + 0.08𝑥, với 𝑥 là điểm kỹ năng. Cho exp(0.8) ≈ 2.23 và ln(3) ≈ 1.10 (có thể giữ đáp số chính xác theo hàm mũ).",
    "question": "Hệ số 0,08 diễn giải thế nào?",
    "code": "",
    "options": [
      "Mỗi điểm tăng xác suất thêm đúng 8 điểm phần trăm.",
      "Mỗi điểm làm log-odds tăng 0,08 và nhân odds với exp(0,08).",
      "Mỗi điểm làm odds tăng thêm đúng 0,08."
    ],
    "answer": 1,
    "explain": "Trong mô hình log-odds η = −4 + 0.08x, tăng x thêm 1 điểm làm log-odds tăng 0.08 và nhân odds = e^η với exp(0.08)."
  },
  {
    "id": "xq-m15.2-e",
    "week": 15,
    "part": "p4",
    "cat": "python",
    "sourceLabel": "Đề cương Tuần 15 · Mẫu 15.2 (ý e · Đọc mã Python)",
    "context": "Mô hình hồi quy logistic cho log-odds của biến cố hoàn tất tác vụ bằng −4 + 0.08𝑥, với 𝑥 là điểm kỹ năng. Cho exp(0.8) ≈ 2.23 và ln(3) ≈ 1.10 (có thể giữ đáp số chính xác theo hàm mũ).",
    "question": "x là điểm kỹ năng (một số hoặc mảng NumPy), eta là log-odds. Biểu thức nào cho xác suất hoàn tất đúng theo mô hình?",
    "code": "eta = -4+0.08*x",
    "options": [
      "1/(1+np.exp(eta))",
      "np.log(eta)",
      "1/(1+np.exp(-eta))",
      "np.exp(eta)"
    ],
    "answer": 2,
    "explain": "Hàm Sigmoid đổi log-odds η sang xác suất p là p = 1 / (1 + np.exp(-eta)) (nhớ dấu trừ trước eta!)."
  },
  {
    "id": "xq-m15.3-d",
    "week": 15,
    "part": "p4",
    "cat": "interp",
    "sourceLabel": "Đề cương Tuần 15 · Mẫu 15.3 (ý d · Diễn giải)",
    "context": "Mỗi cột là một giao dịch; hàng xác suất ghi xác suất dự đoán giao dịch thuộc lớp 1 (lớp dương). Gán nhãn dự đoán 1 khi xác suất đạt hoặc vượt ngưỡng, và 0 nếu thấp hơn ngưỡng. Giao dịch 1 2 3 4 5 6 7 8 Xác suất 0,12 0,33 0,45 0,52 0,60 0,71 0,28 0,88 Nhãn thật 0 0 1 0 1 1 1 1",
    "question": "Điều gì luôn đúng khi hạ ngưỡng trên cùng tập dữ liệu?",
    "code": "",
    "options": [
      "Số giao dịch được gán lớp 1 không giảm.",
      "Precision luôn tăng.",
      "Tổng tổn thất luôn giảm."
    ],
    "answer": 0,
    "explain": "Hạ ngưỡng quyết định t khiến mọi giao dịch từng thỏa p ≥ t cũ vẫn tiếp tục thỏa p ≥ t mới (và có thể thêm giao dịch mới) ⇒ số giao dịch gán lớp 1 không bao giờ giảm!"
  },
  {
    "id": "xq-m15.3-e",
    "week": 15,
    "part": "p4",
    "cat": "python",
    "sourceLabel": "Đề cương Tuần 15 · Mẫu 15.3 (ý e · Đọc mã Python)",
    "context": "Mỗi cột là một giao dịch; hàng xác suất ghi xác suất dự đoán giao dịch thuộc lớp 1 (lớp dương). Gán nhãn dự đoán 1 khi xác suất đạt hoặc vượt ngưỡng, và 0 nếu thấp hơn ngưỡng. Giao dịch 1 2 3 4 5 6 7 8 Xác suất 0,12 0,33 0,45 0,52 0,60 0,71 0,28 0,88 Nhãn thật 0 0 1 0 1 1 1 1",
    "question": "p và y là mảng xác suất dự đoán và nhãn thật. Biểu thức cuối tính đại lượng nào?",
    "code": "nhan = p >= 0.4\nprint(((nhan==1) & (y==0)).sum())",
    "options": [
      "Tỷ lệ sai.",
      "Số âm tính giả.",
      "Số dương tính thật.",
      "Số dương tính giả."
    ],
    "answer": 3,
    "explain": "nhan == 1 (dự đoán lớp dương) đồng thời y == 0 (thật sự lớp âm) ⇒ đếm số Dương tính giả (FP)!"
  }
];
