/* ============================================================================
   BÀI TẬP TRONG SLIDE UET (CHƯƠNG 3, THỰC HÀNH 2–4 & CHƯƠNG 4)
   - 38 bài tự luận ĐSQH & SQL trích nguyên gốc từ Slide CSDL3-2, TH2, TH3, TH4
     kèm CSDL mẫu chạy thật & chấm tự động trên RA_ENGINE / SQL_ENGINE!
   - 32 câu trắc nghiệm (Chọn 1, Chọn nhiều, Đúng/Sai) chuyển hóa trọn bộ
     Bài tập Slide CSDL3-1, CSDL3-2 (Tr.97), TH2–TH4 và Bài tập 1..13 CSDL4-1!
   ============================================================================ */

(function () {
  "use strict";

  // ==========================================================================
  // 1. CSDL MẪU CHẠY THẬT CHO CÁC BÀI TẬP TRONG SLIDE
  // ==========================================================================
  const SLIDE_DBS = {
    // Slide 38 (CSDL3-2)
    sl_ra_s38: {
      NHANVIEN: {
        cols: ["MANV", "HONV", "TENNV", "LUONG", "PHG"],
        rows: [
          ["NV1", "Nguyễn", "An", 4000000, 5],   // PHG 5, >3tr, participates in DA1 & DA2
          ["NV2", "Trần", "Bình", 3500000, 5],   // PHG 5, >3tr, NO project -> qualifies 38-1!
          ["NV3", "Lê", "Chi", 3000000, 5],      // PHG 5, =3tr (boundary -> catches >= vs >!), NO project
          ["NV4", "Phạm", "Dũng", 5000000, 4],   // PHG 4 (not 5), NO project
          ["NV5", "Hoàng", "Hà", 4200000, 5]     // PHG 5, >3tr, ONLY DA1 -> qualifies 38-4!
        ]
      },
      NV_DEAN: {
        cols: ["Manv", "Madean", "Sogio"],
        rows: [
          ["NV1", 1, 25], // >20h, does DA1 & DA2 (excluded from 38-4!)
          ["NV1", 2, 10],
          ["NV5", 1, 20], // =20h (boundary -> catches >=20 vs >20!), ONLY DA1 -> qualifies 38-4!
          ["NV4", 2, 30]  // >20h
        ]
      },
      THANNHAN: {
        cols: ["Manv", "Hoten", "Gt"],
        rows: [
          ["NV1", "Bé Bi", "Nam"], // NV1 has BOTH Nam & Nu -> qualifies 38-3!
          ["NV1", "Mai", "Nữ"],
          ["NV2", "Lan", "Nữ"],    // NV2 has only Nu -> qualifies 38-2, NOT 38-3!
          ["NV3", "Minh", "Nam"]   // NV3 has only Nam
        ]
      },
      BANGDIEM: {
        cols: ["Masv", "Ho", "Dem", "Ten", "Mamon", "Diem"],
        rows: [
          ["SV1", "Nguyễn", "Văn", "An", "CSDL", 8],
          ["SV1", "Nguyễn", "Văn", "An", "TRR", 5],  // boundary 5 -> no fail!
          ["SV2", "Trần", "Thị", "Bình", "CSDL", 9], // has 9 AND 4 -> catches σ(Diem>=5)!
          ["SV2", "Trần", "Thị", "Bình", "TRR", 4],
          ["SV3", "Lê", "Minh", "Chi", "CSDL", 7]    // no fail!
        ]
      }
    },

    // Slide 56 (CSDL3-2)
    sl_ra_s56: {
      SV: {
        cols: ["Masv", "Hoten", "Ngaysinh"],
        rows: [
          ["SV001", "Nguyễn Văn An", "2005-01-10"],
          ["SV002", "Trần Thị Bình", "2005-02-12"],
          ["SV003", "Lê Minh Chi", "2005-03-15"], // takes L03 (not taught by GV1001) -> qualifies 56-3!
          ["SV004", "Phạm Quốc Dũng", "2005-04-20"] // takes NO class at all -> qualifies 56-3!
        ]
      },
      GV: {
        cols: ["Magv", "Hoten"],
        rows: [
          ["GV1001", "TS. Vương Thị Hải Yến"], // teaches L01, L02 -> ALL classes of SV001!
          ["GV1002", "TS. Lê Đức Hòa"],        // teaches L01, L03 -> shares L01 with GV1001, NOT L02!
          ["GV1003", "ThS. Nguyễn Nam"]        // teaches L01, L02 -> also ALL classes of SV001!
        ]
      },
      SV_LOP: {
        cols: ["Masv", "Malop"],
        rows: [
          ["SV001", "L01"],
          ["SV001", "L02"],
          ["SV002", "L01"],
          ["SV003", "L03"]
        ]
      },
      GV_LOP: {
        cols: ["Magv", "Malop"],
        rows: [
          ["GV1001", "L01"],
          ["GV1001", "L02"],
          ["GV1002", "L01"],
          ["GV1002", "L03"],
          ["GV1003", "L01"],
          ["GV1003", "L02"]
        ]
      }
    },

    // Slide 67 (CSDL3-2)
    sl_ra_s67: {
      NHANVIEN: {
        cols: ["Manv", "Honv", "Tennv", "Phg", "Luong"],
        rows: [
          ["NV1", "Nguyễn", "An", 1, 25],   // Manager of Phg 1 (Luong=25)
          ["NV2", "Trần", "Bình", 1, 30],   // Phg 1, Luong 30 > 25 -> qualifies 67-2!
          ["NV3", "Lê", "Chi", 1, 25],      // Phg 1, Luong 25 = 25 (catches >= vs >!)
          ["NV4", "Phạm", "Dũng", 5, 40],   // Manager of Phg 5 (Luong=40)
          ["NV5", "Hoàng", "Hà", 5, 35],    // Phg 5, Luong 35 < 40
          ["NV6", "Vũ", "Lan", 4, 20],      // Manager of Phg 4 (Luong=20)
          ["NV7", "Đỗ", "Nam", 4, 28]       // Phg 4, Luong 28 > 20 -> qualifies 67-2!
        ]
      },
      PHONGBAN: {
        cols: ["MaPhg", "TenPhg", "TrPhg", "Ng_Nhanchuc"],
        rows: [
          [1, "Nghiên cứu", "NV1", "2020-01-01"], // at HN & HCM (ALL locations of Phg 5!)
          [4, "Kinh doanh", "NV6", "2021-05-10"], // at Đà Nẵng ONLY (disjoint from Phg 5!)
          [5, "Công nghệ", "NV4", "2019-03-15"],  // at HN & HCM
          [6, "Nhân sự", "NV2", "2022-06-01"]     // at HN only (overlaps Phg 5, NOT all of Phg 5!)
        ]
      },
      DDIEM_PHG: {
        cols: ["MaPhg", "Ddiem", "Dthoai"],
        rows: [
          [1, "Hà Nội", "024-1111"],
          [1, "TP.HCM", "028-1112"],
          [4, "Đà Nẵng", "0236-4444"],
          [5, "Hà Nội", "024-5555"],
          [5, "TP.HCM", "028-5556"],
          [6, "Hà Nội", "024-6666"]
        ]
      }
    },

    // Slide 83 (CSDL3-2)
    sl_ra_s83: {
      SINHVIEN: {
        cols: ["Masv", "Ho", "Dem", "Ten"],
        rows: [
          ["SV001", "Nguyễn", "Văn", "An"],
          ["SV002", "Trần", "Thị", "Bình"], // only L03 (not Hòa) -> qualifies 83-2!
          ["SV003", "Lê", "Minh", "Chi"],   // no class at all -> qualifies 83-2!
          ["SV004", "Phạm", "Quốc", "Dũng"] // takes L01 (Hòa) & L03 (Nam) -> NOT 83-2!
        ]
      },
      LOP: {
        cols: ["Malop", "Tenlop", "Giaovien"],
        rows: [
          ["L01", "CSDL", "Lê Đức Hòa"],
          ["L02", "CTDL", "Lê Đức Hòa"],
          ["L03", "Mạng MT", "Nguyễn Văn Nam"]
        ]
      },
      SV_LOP: {
        cols: ["Masv", "Malop"],
        rows: [
          ["SV001", "L01"],
          ["SV001", "L02"],
          ["SV002", "L03"],
          ["SV004", "L01"],
          ["SV004", "L03"]
        ]
      }
    },

    // Slide 90 (CSDL3-2)
    sl_ra_s90: {
      NHANVIEN: {
        cols: ["Manv", "Honv", "Tennv", "Luong", "Maphg"],
        rows: [
          ["NV1", "Nguyễn", "An", 30, 1],   // MAX of Phg 1 (tied with NV2!)
          ["NV2", "Trần", "Bình", 30, 1],   // MAX of Phg 1
          ["NV3", "Lê", "Chi", 20, 1],
          ["NV4", "Phạm", "Dũng", 45, 2],   // MAX of Phg 2
          ["NV5", "Hoàng", "Hà", 25, 2]
        ]
      },
      PHONGBAN: {
        cols: ["Maphg", "Tenphg", "TrPhg"],
        rows: [
          [1, "CNTT", "NV1"],
          [2, "Kinh doanh", "NV4"]
        ]
      },
      SV: {
        cols: ["Masv", "Hoten", "Ngaysinh"],
        rows: [
          ["SV1", "Nguyễn An", "2005-01-01"],
          ["SV2", "Trần Bình", "2005-02-02"],
          ["SV3", "Lê Chi", "2005-03-03"]
        ]
      },
      MH: {
        cols: ["Mamh", "Tenmh", "Sotc"],
        rows: [
          ["M1", "CSDL", 4], // avg = (9+7+5)/3 = 7.0 -> SV1(9) > 7.0 ✓, SV2(7) = 7.0 ✗!
          ["M2", "TRR", 3]   // avg = (6+10)/2 = 8.0 -> SV2(10) > 8.0 ✓
        ]
      },
      SVD: {
        cols: ["Masv", "Mamh", "Diem"],
        rows: [
          ["SV1", "M1", 9],
          ["SV2", "M1", 7],
          ["SV3", "M1", 5],
          ["SV1", "M2", 6],
          ["SV2", "M2", 10]
        ]
      }
    },

    // Enhanced classicmodels for all 18 Slide TH2–TH4 SQL exercises
    sl_sql_classic: {
      offices: {
        cols: ["officeCode", "city", "phone", "state", "country", "territory"],
        rows: [
          ["1", "San Francisco", "+1 650", "CA", "USA", "NA"],  // 3 employees (TIED MAX!)
          ["4", "Paris", "+33 14", null, "France", "EMEA"],     // 3 employees (TIED MAX!)
          ["5", "Tokyo", "+81 3", "Chiyoda", "Japan", "Japan"]  // 1 employee
        ]
      },
      employees: {
        cols: ["employeeNumber", "lastName", "firstName", "email", "officeCode", "reportsTo", "jobTitle"],
        rows: [
          [1002, "Murphy", "Diane", "dmurphy@cm.com", "1", null, "President"],           // reportsTo NULL, 0 customers!
          [1056, "Patterson", "Mary", "mpat@cm.com", "4", 1002, "VP Sales"],            // Office 4, NOT Sales Rep (catches missing parens in TH2 2.5!), 0 customers!
          [1101, "Bondur", "Gerard", "gbondur@cm.com", "4", 1056, "Sales Rep"],         // Office 4, Sales Rep, manages 2 customers (TIED MAX!)
          [1102, "Bow", "Anthony", "abow@cm.com", "1", 1056, "Sales Rep"],              // Office 1, Sales Rep, manages 2 customers (TIED MAX!)
          [1103, "Jennings", "Leslie", "ljen@cm.com", "1", 1056, "Sales Rep"],          // Office 1, Sales Rep, manages 1 customer
          [1104, "Castillo", "Pamela", "pcast@cm.com", "4", 1056, "Sales Rep"],         // Office 4, Sales Rep, manages 1 customer
          [1105, "Nishi", "Mami", "mnishi@cm.com", "5", 1056, "Sales Rep"]              // Office 5, Sales Rep, manages 0 customers!
        ]
      },
      customers: {
        cols: ["customerNumber", "customerName", "contactLastName", "contactFirstName", "phone", "addressLine1", "addressLine2", "city", "state", "country", "salesRepEmployeeNumber", "creditLimit"],
        rows: [
          [101, "Signal Gift Stores", "King", "Jean", "111", "8489 Strong St", null, "Las Vegas", "NV", "USA", 1102, 71800],      // Starts 'S', len 18 (>10 -> 'Long Name'), addr2 NULL
          [102, "Star Cars", "Smith", "Tom", "222", "12 Oak Ave", "Suite 5", "San Jose", "CA", "USA", 1102, 55000],               // Starts 'S', len 9 (<=10 -> ''), addr2 non-NULL
          [103, "Bavarian Auto", "Keitel", "Roland", "333", "Lyonerstr 34", null, "Frankfurt", null, "Germany", 1101, 59700],      // Germany, state NULL
          [104, "Berlin Motors", "Pfalzheim", "Henriette", "444", "Mehrheimerstr", "Floor 2", "Berlin", "BE", "Germany", 1101, 0], // Germany, ZERO orders (catches LEFT JOIN IS NULL!)
          [105, "Atelier Graphique", "Schmitt", "Carine", "555", "54 Rue Royale", null, "Nantes", null, "France", 1104, 21000],
          [106, "Alpha Auto NYC", "Brown", "Alex", "666", "90 Main St", null, "NYC", "NY", "USA", 1103, 90000]                    // 3rd USA customer (total USA=3, state NV/CA/NY -> 3 unique!)
        ]
      },
      productlines: {
        cols: ["productLine", "textDescription"],
        rows: [
          ["Classic Cars", "Classic vintage car models"],
          ["Motorcycles", "Classic and sport motorcycles"],
          ["Planes", "Vintage and modern aircrafts"],
          ["Ships", "Scale ship replicas"]
        ]
      },
      products: {
        cols: ["productCode", "productName", "productLine", "quantityInStock", "buyPrice", "MSRP"],
        rows: [
          ["S10_1", "1969 Mustang", "Classic Cars", 6500, 50, 140],   // >5000, MSRP 50..150, profitRate 1.8
          ["S10_2", "1957 Chevy", "Classic Cars", 5000, 40, 100],     // =5000 (boundary!), MSRP 50..150, profitRate 1.5
          ["S12_1", "Harley Davidson", "Motorcycles", 7200, 45, 135], // >5000, MSRP 50..150, profitRate 2.0
          ["S18_1", "Boeing 707", "Planes", 5400, 75, 170],           // >5000, MSRP > 150, buyPrice > avg(52)
          ["S24_1", "Titanic Ship", "Ships", 8000, 50, 95]            // Ships (not in Classic/Moto/Planes!)
        ]
      },
      orders: {
        cols: ["orderNumber", "orderDate", "requiredDate", "shippedDate", "status", "customerNumber"],
        rows: [
          [10101, "2003-05-10", "2003-05-20", "2003-05-14", "Shipped", 101],
          [10102, "2003-08-15", "2003-08-25", "2003-08-18", "Shipped", 103],
          [10103, "2004-02-10", "2004-02-20", null, "In Process", 102],
          [10104, "2003-11-05", "2003-11-15", "2003-11-10", "Shipped", 105],
          [10105, "2003-12-01", "2003-12-10", "2003-12-05", "Shipped", 106]
        ]
      },
      orderdetails: {
        cols: ["orderNumber", "productCode", "quantityOrdered", "priceEach"],
        rows: [
          [10101, "S10_1", 30, 120], // cust 101 (emp 1102): 3600
          [10101, "S12_1", 10, 130], // cust 101: +1300 = 4900
          [10102, "S10_2", 40, 95],  // cust 103 (emp 1101): 3800
          [10103, "S18_1", 20, 160], // cust 102 (emp 1102, 2004!): 3200
          [10104, "S24_1", 25, 90],  // cust 105 (emp 1104): 2250
          [10105, "S10_1", 50, 120]  // cust 106 (emp 1103): 6000
        ]
      },
      payments: {
        cols: ["customerNumber", "checkNumber", "paymentDate", "amount"],
        rows: [
          // Cust 101 total = 5000 (TIED MAX!), Cust 106 total = 5000 (TIED MAX!), Cust 103 = 3000, Cust 105 = 1000
          // Avg across 4 paying customers = (5000+5000+3000+1000)/4 = 3500 -> Cust 101 & 106 > 3500!
          [101, "C1", "2003-05-20", 3000],
          [101, "C2", "2003-06-20", 2000],
          [106, "C3", "2003-12-15", 5000],
          [103, "C4", "2003-08-25", 3000],
          [105, "C5", "2003-11-20", 1000]
        ]
      }
    }
  };

  // ==========================================================================
  // 2. HTML LƯỢC ĐỒ CHO CÁC SLIDE ĐSQH & SQL
  // ==========================================================================
  const SCHEMA_S38 = `<p style="margin:0 0 0.35rem;"><strong>CSDL Slide 38 (CSDL3-2):</strong></p>
    <p style="margin:0;font-family:var(--font-mono);font-size:0.86rem;line-height:1.7;">
      NHANVIEN(<span class="pk">MANV</span>, HONV, TENNV, LUONG, PHG)<br/>
      NV_DEAN(<span class="pk">Manv, Madean</span>, Sogio)<br/>
      THANNHAN(<span class="pk">Manv, Hoten</span>, Gt)<br/>
      BANGDIEM(<span class="pk">Masv, Mamon</span>, Ho, Dem, Ten, Diem)
    </p>`;

  const SCHEMA_S56 = `<p style="margin:0 0 0.35rem;"><strong>CSDL Slide 56 (CSDL3-2):</strong></p>
    <p style="margin:0;font-family:var(--font-mono);font-size:0.86rem;line-height:1.7;">
      SV(<span class="pk">Masv</span>, Hoten, Ngaysinh) · GV(<span class="pk">Magv</span>, Hoten)<br/>
      SV_LOP(<span class="pk">Masv, Malop</span>) · GV_LOP(<span class="pk">Magv, Malop</span>)
    </p>`;

  const SCHEMA_S67 = `<p style="margin:0 0 0.35rem;"><strong>CSDL Slide 67 (CSDL3-2):</strong></p>
    <p style="margin:0;font-family:var(--font-mono);font-size:0.86rem;line-height:1.7;">
      NHANVIEN(<span class="pk">Manv</span>, Honv, Tennv, <span class="fk">Phg</span>, Luong)<br/>
      PHONGBAN(<span class="pk">MaPhg</span>, TenPhg, <span class="fk">TrPhg</span>, Ng_Nhanchuc)<br/>
      DDIEM_PHG(<span class="pk"><span class="fk">MaPhg</span>, Ddiem</span>, Dthoai)
    </p>`;

  const SCHEMA_S83 = `<p style="margin:0 0 0.35rem;"><strong>CSDL Slide 83 (CSDL3-2):</strong></p>
    <p style="margin:0;font-family:var(--font-mono);font-size:0.86rem;line-height:1.7;">
      SINHVIEN(<span class="pk">Masv</span>, Ho, Dem, Ten)<br/>
      LOP(<span class="pk">Malop</span>, Tenlop, Giaovien)<br/>
      SV_LOP(<span class="pk"><span class="fk">Masv</span>, <span class="fk">Malop</span></span>)
    </p>`;

  const SCHEMA_S90 = `<p style="margin:0 0 0.35rem;"><strong>CSDL Slide 90 (CSDL3-2):</strong></p>
    <p style="margin:0;font-family:var(--font-mono);font-size:0.86rem;line-height:1.7;">
      NHANVIEN(<span class="pk">Manv</span>, Honv, Tennv, Luong, <span class="fk">Maphg</span>) · PHONGBAN(<span class="pk">Maphg</span>, Tenphg, <span class="fk">TrPhg</span>)<br/>
      SV(<span class="pk">Masv</span>, Hoten, Ngaysinh) · MH(<span class="pk">Mamh</span>, Tenmh, Sotc) · SVD(<span class="pk"><span class="fk">Masv</span>, <span class="fk">Mamh</span></span>, Diem)
    </p>`;

  const SCHEMA_S99 = `<p style="margin:0 0 0.35rem;"><strong>CSDL CÔNG TY — Slide 98–99 (CSDL3-2):</strong></p>
    <p style="margin:0;font-family:var(--font-mono);font-size:0.86rem;line-height:1.7;">
      NHANVIEN(<span class="pk">MANV</span>, HONV, TENNV, NS, GT, DCHI, LUONG, <span class="fk">MANGS</span>, <span class="fk">MADV</span>)<br/>
      DONVI(<span class="pk">MADV</span>, TENDV, <span class="fk">MANQL</span>) · DEAN(<span class="pk">MADA</span>, TENDA, DD_DA, <span class="fk">MADV</span>, NGAY_BD)<br/>
      THANNHAN(<span class="pk"><span class="fk">MANV</span>, TEN_TN</span>, NS, GT, QUANHE) · NV_DEAN(<span class="pk"><span class="fk">MANV</span>, <span class="fk">MADA</span></span>, SOGIO)
    </p>`;

  const SCHEMA_CLASSIC = `<p style="margin:0 0 0.35rem;"><strong>CSDL mẫu <code>classicmodels</code> (Slide Thực hành TH2–TH4):</strong></p>
    <p style="margin:0;font-family:var(--font-mono);font-size:0.84rem;line-height:1.68;">
      customers(<span class="pk">customerNumber</span>, customerName, contactLastName, contactFirstName, phone, addressLine1, addressLine2, city, state, country, <span class="fk">salesRepEmployeeNumber</span>, creditLimit)<br/>
      employees(<span class="pk">employeeNumber</span>, lastName, firstName, email, <span class="fk">officeCode</span>, <span class="fk">reportsTo</span>, jobTitle) · offices(<span class="pk">officeCode</span>, city, phone, state, country, territory)<br/>
      productlines(<span class="pk">productLine</span>, textDescription) · products(<span class="pk">productCode</span>, productName, <span class="fk">productLine</span>, quantityInStock, buyPrice, MSRP)<br/>
      orders(<span class="pk">orderNumber</span>, orderDate, requiredDate, shippedDate, status, <span class="fk">customerNumber</span>) · orderdetails(<span class="pk">orderNumber, productCode</span>, quantityOrdered, priceEach) · payments(<span class="pk">customerNumber, checkNumber</span>, paymentDate, amount)
    </p>`;

  // ==========================================================================
  // 3. 38 BÀI TẬP ĐSQH & SQL TRONG SLIDE (20 ĐSQH + 18 SQL) — CHẤM TỰ ĐỘNG THẬT!
  // ==========================================================================
  const SLIDE_CODE_EXERCISES = [
    // -------- CSDL3-2 SLIDE 38 (5 bài) --------
    {
      id: "sl-ra-38-1",
      code: "Slide 38 · Câu 1",
      slideTag: "Slide CSDL3-2 · Tr.38",
      type: "ra",
      dbKey: "sl_ra_s38",
      dbLabel: "Slide 38 · NHANVIEN – NV_DEAN",
      schemaHtml: SCHEMA_S38,
      points: 0.5,
      prompt: "Cho biết mã nhân viên (MANV) phòng 5 có lương trên 3.000.000 (LUONG > 3000000) nhưng KHÔNG tham gia đề án nào.",
      ref: "B1 ← π_(MANV)(σ_(PHG = 5 ∧ LUONG > 3000000)(NHANVIEN))\nB2 ← π_(Manv)(NV_DEAN)\nKQ ← B1 − B2",
      modelAnswer: "B1 ← π_(MANV)(σ_(PHG = 5 ∧ LUONG > 3000000)(NHANVIEN))\nB2 ← π_(Manv)(NV_DEAN)\nKQ ← B1 − B2",
      note: "Nhớ dùng dấu > (không phải ≥ 3000000) và chiếu về cùng 1 cột mã NV để đảm bảo khả hợp trước phép trừ (−).",
      rubric: [
        { text: "Lọc đúng PHG = 5 ∧ LUONG > 3000000 trên NHANVIEN và chiếu MANV", pts: 0.2 },
        { text: "Chiếu cột Manv từ bảng NV_DEAN", pts: 0.1 },
        { text: "Thực hiện phép trừ (−) đúng chiều: B1 − B2", pts: 0.2 }
      ]
    },
    {
      id: "sl-ra-38-2",
      code: "Slide 38 · Câu 2",
      slideTag: "Slide CSDL3-2 · Tr.38",
      type: "ra",
      dbKey: "sl_ra_s38",
      dbLabel: "Slide 38 · NHANVIEN – NV_DEAN",
      schemaHtml: SCHEMA_S38,
      points: 0.5,
      prompt: "Cho biết mã nhân viên (Manv) tham gia đề án với số giờ trên 20 (Sogio > 20) HOẶC có thân nhân là nữ (Gt = 'Nữ').",
      ref: "B1 ← π_(Manv)(σ_(Sogio > 20)(NV_DEAN))\nB2 ← π_(Manv)(σ_(Gt = 'Nữ')(THANNHAN))\nKQ ← B1 ∪ B2",
      modelAnswer: "B1 ← π_(Manv)(σ_(Sogio > 20)(NV_DEAN))\nB2 ← π_(Manv)(σ_(Gt = 'Nữ')(THANNHAN))\nKQ ← B1 ∪ B2",
      note: "Gặp từ 'HOẶC' trên hai bảng khác nhau → chiếu cùng cột Manv rồi dùng phép HỢP (∪)!",
      rubric: [
        { text: "Lọc Sogio > 20 trên NV_DEAN và chiếu Manv", pts: 0.15 },
        { text: "Lọc Gt = 'Nữ' trên THANNHAN và chiếu Manv", pts: 0.15 },
        { text: "Dùng phép hợp (∪) ghép 2 tập khả hợp", pts: 0.2 }
      ]
    },
    {
      id: "sl-ra-38-3",
      code: "Slide 38 · Câu 3",
      slideTag: "Slide CSDL3-2 · Tr.38",
      type: "ra",
      dbKey: "sl_ra_s38",
      dbLabel: "Slide 38 · NHANVIEN – NV_DEAN",
      schemaHtml: SCHEMA_S38,
      points: 0.5,
      prompt: "Cho biết mã nhân viên (Manv) có CẢ thân nhân nam (Gt = 'Nam') VÀ thân nhân nữ (Gt = 'Nữ').",
      ref: "B1 ← π_(Manv)(σ_(Gt = 'Nam')(THANNHAN))\nB2 ← π_(Manv)(σ_(Gt = 'Nữ')(THANNHAN))\nKQ ← B1 ∩ B2",
      modelAnswer: "B1 ← π_(Manv)(σ_(Gt = 'Nam')(THANNHAN))\nB2 ← π_(Manv)(σ_(Gt = 'Nữ')(THANNHAN))\nKQ ← B1 ∩ B2",
      note: "Cấm viết σ_(Gt='Nam' ∧ Gt='Nữ')(THANNHAN) vì một dòng thân nhân không thể vừa Nam vừa Nữ (luôn ra rỗng)!",
      rubric: [
        { text: "Lấy đúng tập Manv có thân nhân Nam và tập Manv có thân nhân Nữ", pts: 0.25 },
        { text: "Dùng phép giao (∩) giữa hai tập", pts: 0.25 }
      ]
    },
    {
      id: "sl-ra-38-4",
      code: "Slide 38 · Câu 4",
      slideTag: "Slide CSDL3-2 · Tr.38",
      type: "ra",
      dbKey: "sl_ra_s38",
      dbLabel: "Slide 38 · NHANVIEN – NV_DEAN",
      schemaHtml: SCHEMA_S38,
      points: 0.5,
      prompt: "Cho biết mã nhân viên (Manv) tham gia đề án số 1 (Madean = 1) nhưng KHÔNG tham gia đề án nào khác.",
      ref: "B1 ← π_(Manv)(σ_(Madean = 1)(NV_DEAN))\nB2 ← π_(Manv)(σ_(Madean ≠ 1)(NV_DEAN))\nKQ ← B1 − B2",
      modelAnswer: "B1 ← π_(Manv)(σ_(Madean = 1)(NV_DEAN))\nB2 ← π_(Manv)(σ_(Madean ≠ 1)(NV_DEAN))\nKQ ← B1 − B2",
      note: "Mẹo cực hay: 'CHỈ tham gia đề án 1' = (Người làm đề án 1) − (Người làm ít nhất 1 đề án khác 1)!",
      rubric: [
        { text: "Lấy tập Manv tham gia đề án số 1 (Madean = 1)", pts: 0.15 },
        { text: "Lấy tập Manv tham gia đề án khác 1 (Madean ≠ 1)", pts: 0.15 },
        { text: "Thực hiện phép trừ B1 − B2", pts: 0.2 }
      ]
    },
    {
      id: "sl-ra-38-5",
      code: "Slide 38 · Câu 5",
      slideTag: "Slide CSDL3-2 · Tr.38",
      type: "ra",
      dbKey: "sl_ra_s38",
      dbLabel: "Slide 38 · NHANVIEN – NV_DEAN",
      schemaHtml: SCHEMA_S38,
      points: 0.5,
      prompt: "Cho biết mã sinh viên (Masv) KHÔNG nợ môn nào (tất cả các môn của sinh viên đó đều có điểm từ 5 trở lên, xét trên bảng BANGDIEM).",
      ref: "KQ ← π_(Masv)(BANGDIEM) − π_(Masv)(σ_(Diem < 5)(BANGDIEM))",
      modelAnswer: "B1 ← π_(Masv)(BANGDIEM)\nB2 ← π_(Masv)(σ_(Diem < 5)(BANGDIEM))\nKQ ← B1 − B2",
      note: "Bẫy kinh điển: viết π_(Masv)(σ_(Diem ≥ 5)(BANGDIEM)) sẽ SAI vì SV có 1 môn 9đ và 1 môn 4đ vẫn bị lọt vào!",
      rubric: [
        { text: "Tìm tập Masv có ít nhất 1 môn nợ (Diem < 5)", pts: 0.25 },
        { text: "Lấy tất cả Masv trừ đi tập SV bị nợ bằng phép trừ (−)", pts: 0.25 }
      ]
    },

    // -------- CSDL3-2 SLIDE 56 (5 bài) --------
    {
      id: "sl-ra-56-1",
      code: "Slide 56 · Câu 1",
      slideTag: "Slide CSDL3-2 · Tr.56",
      type: "ra",
      dbKey: "sl_ra_s56",
      dbLabel: "Slide 56 · SV – GV – LOP",
      schemaHtml: SCHEMA_S56,
      points: 0.5,
      prompt: "Đưa ra danh sách (Masv, Hoten, Malop) của những sinh viên học lớp do giảng viên 'GV1001' dạy.",
      ref: "B1 ← π_(Malop)(σ_(Magv = 'GV1001')(GV_LOP))\nB2 ← SV_LOP * B1\nKQ ← π_(Masv, Hoten, Malop)(B2 * SV)",
      modelAnswer: "B1 ← π_(Malop)(σ_(Magv = 'GV1001')(GV_LOP))\nB2 ← SV_LOP * B1\nKQ ← π_(Masv, Hoten, Malop)(B2 * SV)",
      note: "Nối GV_LOP đã lọc 'GV1001' với SV_LOP theo Malop, rồi nối với SV theo Masv và chiếu 3 cột.",
      rubric: [
        { text: "Lọc Magv = 'GV1001' trên GV_LOP", pts: 0.15 },
        { text: "Nối đúng với SV_LOP và SV", pts: 0.2 },
        { text: "Chiếu đủ Masv, Hoten, Malop", pts: 0.15 }
      ]
    },
    {
      id: "sl-ra-56-2",
      code: "Slide 56 · Câu 2",
      slideTag: "Slide CSDL3-2 · Tr.56",
      type: "ra",
      dbKey: "sl_ra_s56",
      dbLabel: "Slide 56 · SV – GV – LOP",
      schemaHtml: SCHEMA_S56,
      points: 0.5,
      prompt: "Cho biết họ tên (Hoten) các giảng viên dạy sinh viên có mã 'SV001'.",
      ref: "B1 ← π_(Malop)(σ_(Masv = 'SV001')(SV_LOP))\nB2 ← π_(Magv)(GV_LOP * B1)\nKQ ← π_(Hoten)(B2 * GV)",
      modelAnswer: "B1 ← π_(Malop)(σ_(Masv = 'SV001')(SV_LOP))\nB2 ← π_(Magv)(GV_LOP * B1)\nKQ ← π_(Hoten)(B2 * GV)",
      note: "Cẩn thận: cả bảng SV và GV đều có cột tên Hoten! Lọc trên SV_LOP trước rồi nối GV_LOP và GV để không nhầm cột Hoten.",
      rubric: [
        { text: "Lấy tập lớp mà SV001 học từ SV_LOP", pts: 0.15 },
        { text: "Nối với GV_LOP và GV để lấy giảng viên", pts: 0.2 },
        { text: "Chiếu cột Hoten của giảng viên", pts: 0.15 }
      ]
    },
    {
      id: "sl-ra-56-3",
      code: "Slide 56 · Câu 3",
      slideTag: "Slide CSDL3-2 · Tr.56",
      type: "ra",
      dbKey: "sl_ra_s56",
      dbLabel: "Slide 56 · SV – GV – LOP",
      schemaHtml: SCHEMA_S56,
      points: 0.5,
      prompt: "Cho biết mã và họ tên (Masv, Hoten) các sinh viên KHÔNG học lớp nào do giảng viên 'GV1001' dạy.",
      ref: "B1 ← π_(Malop)(σ_(Magv = 'GV1001')(GV_LOP))\nB2 ← π_(Masv)(SV_LOP * B1)\nB3 ← π_(Masv)(SV) − B2\nKQ ← π_(Masv, Hoten)(B3 * SV)",
      modelAnswer: "B1 ← π_(Malop)(σ_(Magv = 'GV1001')(GV_LOP))\nB2 ← π_(Masv)(SV_LOP * B1)\nB3 ← π_(Masv)(SV) − B2\nKQ ← π_(Masv, Hoten)(B3 * SV)",
      note: "Nhớ lấy tất cả SV từ bảng SV (kể cả SV chưa học lớp nào như SV004!) rồi trừ đi những SV có học lớp của GV1001.",
      rubric: [
        { text: "Tìm tập Masv có học ít nhất 1 lớp của GV1001", pts: 0.2 },
        { text: "Dùng phép trừ π_(Masv)(SV) − B2", pts: 0.2 },
        { text: "Nối lại SV và chiếu Masv, Hoten", pts: 0.1 }
      ]
    },
    {
      id: "sl-ra-56-4",
      code: "Slide 56 · Câu 4",
      slideTag: "Slide CSDL3-2 · Tr.56",
      type: "ra",
      dbKey: "sl_ra_s56",
      dbLabel: "Slide 56 · SV – GV – LOP",
      schemaHtml: SCHEMA_S56,
      points: 0.5,
      prompt: "Cho biết mã các lớp (Malop) được CẢ HAI giảng viên 'GV1001' và 'GV1002' cùng dạy.",
      ref: "B1 ← π_(Malop)(σ_(Magv = 'GV1001')(GV_LOP))\nB2 ← π_(Malop)(σ_(Magv = 'GV1002')(GV_LOP))\nKQ ← B1 ∩ B2",
      modelAnswer: "B1 ← π_(Malop)(σ_(Magv = 'GV1001')(GV_LOP))\nB2 ← π_(Malop)(σ_(Magv = 'GV1002')(GV_LOP))\nKQ ← B1 ∩ B2",
      note: "Lọc riêng 2 tập Malop rồi giao (∩), tuyệt đối không viết Magv = 'GV1001' ∧ Magv = 'GV1002'!",
      rubric: [
        { text: "Lấy tập Malop của GV1001 và tập Malop của GV1002", pts: 0.25 },
        { text: "Dùng phép giao (∩) giữa hai tập", pts: 0.25 }
      ]
    },
    {
      id: "sl-ra-56-5",
      code: "Slide 56 · Câu 5",
      slideTag: "Slide CSDL3-2 · Tr.56",
      type: "ra",
      dbKey: "sl_ra_s56",
      dbLabel: "Slide 56 · SV – GV – LOP",
      schemaHtml: SCHEMA_S56,
      points: 0.75,
      prompt: "Cho biết mã các giảng viên (Magv) dạy TẤT CẢ các lớp mà sinh viên 'SV001' theo học.",
      ref: "LOP_SV1 ← π_(Malop)(σ_(Masv = 'SV001')(SV_LOP))\nKQ ← GV_LOP ÷ LOP_SV1",
      modelAnswer: "B1: LOP_SV1 ← π_(Malop)(σ_(Masv = 'SV001')(SV_LOP))\nB2: KQ ← GV_LOP ÷ LOP_SV1",
      note: "Bảng GV_LOP đã có đúng 2 cột (Magv, Malop) không có cột thừa nên chia thẳng cho LOP_SV1(Malop) sẽ ra ngay cột Magv!",
      rubric: [
        { text: "Tạo đúng tập số chia LOP_SV1 = π_(Malop)(σ_(Masv='SV001')(SV_LOP))", pts: 0.35 },
        { text: "Thực hiện phép chia GV_LOP ÷ LOP_SV1", pts: 0.4 }
      ]
    },

    // -------- CSDL3-2 SLIDE 67 (4 bài) --------
    {
      id: "sl-ra-67-1",
      code: "Slide 67 · Câu 1",
      slideTag: "Slide CSDL3-2 · Tr.67",
      type: "ra",
      dbKey: "sl_ra_s67",
      dbLabel: "Slide 67 · PHONGBAN – DDIEM_PHG",
      schemaHtml: SCHEMA_S67,
      points: 0.5,
      prompt: "Cho biết tên phòng (TenPhg), điện thoại (Dthoai) và họ tên trưởng phòng (Honv, Tennv) của các phòng ban có địa điểm tại 'Hà Nội'.",
      ref: "B1 ← σ_(Ddiem = 'Hà Nội')(DDIEM_PHG)\nB2 ← B1 * PHONGBAN\nKQ ← π_(TenPhg, Dthoai, Honv, Tennv)(B2 ⋈_(B2.TrPhg = NHANVIEN.Manv) NHANVIEN)",
      modelAnswer: "B1 ← σ_(Ddiem = 'Hà Nội')(DDIEM_PHG)\nB2 ← B1 * PHONGBAN\nKQ ← π_(TenPhg, Dthoai, Honv, Tennv)(B2 ⋈_(B2.TrPhg = NHANVIEN.Manv) NHANVIEN)",
      note: "Chú ý điều kiện nối lấy TRƯỞNG PHÒNG là PHONGBAN.TrPhg = NHANVIEN.Manv (KHÔNG phải nối theo Phg = MaPhg!).",
      rubric: [
        { text: "Lọc Ddiem = 'Hà Nội' trên DDIEM_PHG và nối PHONGBAN theo MaPhg", pts: 0.2 },
        { text: "Nối với NHANVIEN theo đúng điều kiện TrPhg = Manv", pts: 0.2 },
        { text: "Chiếu đủ TenPhg, Dthoai, Honv, Tennv", pts: 0.1 }
      ]
    },
    {
      id: "sl-ra-67-2",
      code: "Slide 67 · Câu 2",
      slideTag: "Slide CSDL3-2 · Tr.67",
      type: "ra",
      dbKey: "sl_ra_s67",
      dbLabel: "Slide 67 · PHONGBAN – DDIEM_PHG",
      schemaHtml: SCHEMA_S67,
      points: 0.75,
      prompt: "Cho biết họ tên (Honv, Tennv) các nhân viên có lương CAO HƠN lương của trưởng phòng phòng mà họ đang làm việc.",
      ref: "TP(MaTP, LuongTP) ← π_(Manv, Luong)(NHANVIEN)\nPB_TP ← PHONGBAN ⋈_(TrPhg = MaTP) TP\nNV_PB ← NHANVIEN ⋈_(Phg = MaPhg) PB_TP\nKQ ← π_(Honv, Tennv)(σ_(Luong > LuongTP)(NV_PB))",
      modelAnswer: "B1: TP(MaTP, LuongTP) ← π_(Manv, Luong)(NHANVIEN)\nB2: PB_TP ← PHONGBAN ⋈_(TrPhg = MaTP) TP\nB3: NV_PB ← NHANVIEN ⋈_(Phg = MaPhg) PB_TP\nB4: KQ ← π_(Honv, Tennv)(σ_(Luong > LuongTP)(NV_PB))",
      note: "Bài kinh điển dùng phép đổi tên (tự nối NHANVIEN): phải đổi tên cột Luong của trưởng phòng thành LuongTP để so sánh Luong > LuongTP!",
      rubric: [
        { text: "Đổi tên bản sao NHANVIEN lấy mã và lương trưởng phòng (MaTP, LuongTP)", pts: 0.25 },
        { text: "Nối PHONGBAN với TP theo TrPhg = MaTP rồi nối NHANVIEN theo Phg = MaPhg", pts: 0.25 },
        { text: "Lọc Luong > LuongTP và chiếu Honv, Tennv", pts: 0.25 }
      ]
    },
    {
      id: "sl-ra-67-3",
      code: "Slide 67 · Câu 3",
      slideTag: "Slide CSDL3-2 · Tr.67",
      type: "ra",
      dbKey: "sl_ra_s67",
      dbLabel: "Slide 67 · PHONGBAN – DDIEM_PHG",
      schemaHtml: SCHEMA_S67,
      points: 0.75,
      prompt: "Cho biết các phòng ban (MaPhg, TenPhg) KHÔNG có địa điểm nào trùng với các địa điểm của phòng 5.",
      ref: "DD5 ← π_(Ddiem)(σ_(MaPhg = 5)(DDIEM_PHG))\nPHG_TRUNG ← π_(MaPhg)(DDIEM_PHG * DD5)\nPHG_KQ ← π_(MaPhg)(PHONGBAN) − PHG_TRUNG\nKQ ← π_(MaPhg, TenPhg)(PHG_KQ * PHONGBAN)",
      modelAnswer: "B1: DD5 ← π_(Ddiem)(σ_(MaPhg = 5)(DDIEM_PHG))\nB2: PHG_TRUNG ← π_(MaPhg)(DDIEM_PHG * DD5)\nB3: PHG_KQ ← π_(MaPhg)(PHONGBAN) − PHG_TRUNG\nB4: KQ ← π_(MaPhg, TenPhg)(PHG_KQ * PHONGBAN)",
      note: "Tìm tập địa điểm của phòng 5 → tìm các phòng có ít nhất 1 địa điểm trùng → lấy tất cả phòng TRỪ đi các phòng trùng đó!",
      rubric: [
        { text: "Tìm tập địa điểm DD5 của phòng 5", pts: 0.2 },
        { text: "Tìm tập các phòng ban có trùng ít nhất 1 địa điểm với DD5", pts: 0.2 },
        { text: "Dùng phép trừ (−) và nối PHONGBAN chiếu MaPhg, TenPhg", pts: 0.35 }
      ]
    },
    {
      id: "sl-ra-67-4",
      code: "Slide 67 · Câu 4",
      slideTag: "Slide CSDL3-2 · Tr.67",
      type: "ra",
      dbKey: "sl_ra_s67",
      dbLabel: "Slide 67 · PHONGBAN – DDIEM_PHG",
      schemaHtml: SCHEMA_S67,
      points: 0.75,
      prompt: "Cho biết các phòng ban (MaPhg, TenPhg) có mặt ở TẤT CẢ các địa điểm của phòng 5.",
      ref: "DD5 ← π_(Ddiem)(σ_(MaPhg = 5)(DDIEM_PHG))\nPHG_DD ← π_(MaPhg, Ddiem)(DDIEM_PHG)\nPHG_DU ← PHG_DD ÷ DD5\nKQ ← π_(MaPhg, TenPhg)(PHG_DU * PHONGBAN)",
      modelAnswer: "B1: DD5 ← π_(Ddiem)(σ_(MaPhg = 5)(DDIEM_PHG))\nB2: PHG_DD ← π_(MaPhg, Ddiem)(DDIEM_PHG)   -- Bắt buộc bỏ cột Dthoai!\nB3: PHG_DU ← PHG_DD ÷ DD5\nB4: KQ ← π_(MaPhg, TenPhg)(PHG_DU * PHONGBAN)",
      note: "Bẫy phép chia Slide 67: PHẢI chiếu π_(MaPhg, Ddiem)(DDIEM_PHG) bỏ cột Dthoai trước khi chia, nếu không mỗi văn phòng có số điện thoại khác nhau sẽ làm kết quả ra rỗng!",
      rubric: [
        { text: "Tạo tập số chia DD5 = π_(Ddiem)(σ_(MaPhg=5)(DDIEM_PHG))", pts: 0.2 },
        { text: "Chiếu bỏ cột Dthoai: π_(MaPhg, Ddiem)(DDIEM_PHG)", pts: 0.25 },
        { text: "Thực hiện phép chia ÷ và nối PHONGBAN chiếu MaPhg, TenPhg", pts: 0.3 }
      ]
    },

    // -------- CSDL3-2 SLIDE 83 (2 bài bổ sung) --------
    {
      id: "sl-ra-83-2",
      code: "Slide 83 · Câu 2",
      slideTag: "Slide CSDL3-2 · Tr.83",
      type: "ra",
      dbKey: "sl_ra_s83",
      dbLabel: "Slide 83 · SINHVIEN – LOP",
      schemaHtml: SCHEMA_S83,
      points: 0.5,
      prompt: "Đưa ra danh sách sinh viên (Masv, Ho, Dem, Ten) KHÔNG đăng ký lớp nào do giáo viên 'Lê Đức Hòa' dạy.",
      ref: "LOP_HOA ← π_(Malop)(σ_(Giaovien = 'Lê Đức Hòa')(LOP))\nSV_CO ← π_(Masv)(SV_LOP * LOP_HOA)\nSV_KO ← π_(Masv)(SINHVIEN) − SV_CO\nKQ ← π_(Masv, Ho, Dem, Ten)(SV_KO * SINHVIEN)",
      modelAnswer: "B1: LOP_HOA ← π_(Malop)(σ_(Giaovien = 'Lê Đức Hòa')(LOP))\nB2: SV_CO ← π_(Masv)(SV_LOP * LOP_HOA)\nB3: SV_KO ← π_(Masv)(SINHVIEN) − SV_CO\nB4: KQ ← π_(Masv, Ho, Dem, Ten)(SV_KO * SINHVIEN)",
      note: "Phải trừ từ π_(Masv)(SINHVIEN) (không trừ từ SV_LOP kẻo sót SV chưa đăng ký lớp nào!).",
      rubric: [
        { text: "Tìm tập Masv có đăng ký ít nhất 1 lớp của 'Lê Đức Hòa'", pts: 0.2 },
        { text: "Dùng phép trừ π_(Masv)(SINHVIEN) − SV_CO", pts: 0.2 },
        { text: "Nối lại SINHVIEN và chiếu Masv, Ho, Dem, Ten", pts: 0.1 }
      ]
    },
    {
      id: "sl-ra-83-4",
      code: "Slide 83 · Câu 4",
      slideTag: "Slide CSDL3-2 · Tr.83",
      type: "ra",
      dbKey: "sl_ra_s83",
      dbLabel: "Slide 83 · SINHVIEN – LOP",
      schemaHtml: SCHEMA_S83,
      points: 0.75,
      prompt: "Đưa ra tên các giáo viên (Giaovien) dạy TẤT CẢ các lớp mà sinh viên 'SV001' đăng ký.",
      ref: "LOP_SV1 ← π_(Malop)(σ_(Masv = 'SV001')(SV_LOP))\nGV_LOP ← π_(Giaovien, Malop)(LOP)\nKQ ← GV_LOP ÷ LOP_SV1",
      modelAnswer: "B1: LOP_SV1 ← π_(Malop)(σ_(Masv = 'SV001')(SV_LOP))\nB2: GV_LOP ← π_(Giaovien, Malop)(LOP)   -- Bắt buộc bỏ cột Tenlop!\nB3: KQ ← GV_LOP ÷ LOP_SV1",
      note: "Cực kỳ tinh ý: phải chiếu π_(Giaovien, Malop)(LOP) để loại bỏ cột Tenlop trước khi chia ÷!",
      rubric: [
        { text: "Tạo số chia LOP_SV1 = π_(Malop)(σ_(Masv='SV001')(SV_LOP))", pts: 0.25 },
        { text: "Chiếu bỏ cột Tenlop: π_(Giaovien, Malop)(LOP)", pts: 0.25 },
        { text: "Thực hiện phép chia GV_LOP ÷ LOP_SV1", pts: 0.25 }
      ]
    },

    // -------- CSDL3-2 SLIDE 90 (2 bài gom nhóm ℱ) --------
    {
      id: "sl-ra-90-1",
      code: "Slide 90 · Câu 1",
      slideTag: "Slide CSDL3-2 · Tr.90",
      type: "ra",
      dbKey: "sl_ra_s90",
      dbLabel: "Slide 90 · Gom nhóm ℱ",
      schemaHtml: SCHEMA_S90,
      points: 0.75,
      prompt: "Với mỗi phòng ban, đưa ra tên phòng (Tenphg) và họ tên nhân viên (Honv, Tennv) có lương CAO NHẤT của phòng đó.",
      ref: "MAX_PHG(Maphg, MaxL) ← _(Maphg)ℱ_(MAX(Luong))(NHANVIEN)\nNV_MAX ← NHANVIEN ⋈_(NHANVIEN.Maphg = MAX_PHG.Maphg ∧ Luong = MaxL) MAX_PHG\nKQ ← π_(Tenphg, Honv, Tennv)(NV_MAX ⋈_(NHANVIEN.Maphg = PHONGBAN.Maphg) PHONGBAN)",
      modelAnswer: "B1: MAX_PHG(Maphg, MaxL) ← _(Maphg)ℱ_(MAX(Luong))(NHANVIEN)\nB2: NV_MAX ← NHANVIEN ⋈_(NHANVIEN.Maphg = MAX_PHG.Maphg ∧ Luong = MaxL) MAX_PHG\nB3: KQ ← π_(Tenphg, Honv, Tennv)(NV_MAX ⋈_(NHANVIEN.Maphg = PHONGBAN.Maphg) PHONGBAN)",
      note: "Khi nối NHANVIEN với MAX_PHG phải nối ĐỒNG THỜI cả Maphg bằng nhau VÀ Luong = MaxL (nếu chỉ so Luong = MaxL sẽ ghép nhầm lương max của phòng khác!).",
      rubric: [
        { text: "Gom nhóm theo Maphg tìm MAX(Luong) bằng ℱ và đặt tên cột", pts: 0.25 },
        { text: "Nối NHANVIEN theo đồng thời Maphg = Maphg ∧ Luong = MaxL", pts: 0.3 },
        { text: "Nối PHONGBAN và chiếu Tenphg, Honv, Tennv", pts: 0.2 }
      ]
    },
    {
      id: "sl-ra-90-4",
      code: "Slide 90 · Câu 4",
      slideTag: "Slide CSDL3-2 · Tr.90",
      type: "ra",
      dbKey: "sl_ra_s90",
      dbLabel: "Slide 90 · Gom nhóm ℱ",
      schemaHtml: SCHEMA_S90,
      points: 0.75,
      prompt: "Đưa ra danh sách sinh viên (Masv, Hoten, Tenmh, Diem) có điểm môn học CAO HƠN điểm trung bình của môn đó.",
      ref: "TB_MH(Mamh, DiemTB) ← _(Mamh)ℱ_(AVG(Diem))(SVD)\nSVD_CAO ← SVD ⋈_(SVD.Mamh = TB_MH.Mamh ∧ Diem > DiemTB) TB_MH\nKQ ← π_(Masv, Hoten, Tenmh, Diem)((SVD_CAO * SV) ⋈_(SVD.Mamh = MH.Mamh) MH)",
      modelAnswer: "B1: TB_MH(Mamh, DiemTB) ← _(Mamh)ℱ_(AVG(Diem))(SVD)\nB2: SVD_CAO ← SVD ⋈_(SVD.Mamh = TB_MH.Mamh ∧ Diem > DiemTB) TB_MH\nB3: KQ ← π_(Masv, Hoten, Tenmh, Diem)((SVD_CAO * SV) ⋈_(SVD.Mamh = MH.Mamh) MH)",
      note: "Tính AVG(Diem) theo từng Mamh bằng _(Mamh)ℱ_(AVG(Diem))(SVD), rồi nối Theta kiểm tra cùng Mamh và Diem > DiemTB!",
      rubric: [
        { text: "Gom nhóm theo Mamh tính AVG(Diem) bằng ℱ", pts: 0.25 },
        { text: "Nối SVD với bảng điểm TB theo Mamh bằng nhau và Diem > DiemTB", pts: 0.3 },
        { text: "Nối SV, MH và chiếu đủ Masv, Hoten, Tenmh, Diem", pts: 0.2 }
      ]
    },

    // -------- CSDL3-2 SLIDE 99 (2 bài CSDL CÔNG TY) --------
    {
      id: "sl-ra-99-5",
      code: "Slide 99 · Câu 5",
      slideTag: "Slide CSDL3-2 · Tr.99",
      type: "ra",
      dbKey: "ra_congty",
      dbLabel: "ĐSQH · Công ty (Slide 99)",
      schemaHtml: SCHEMA_S99,
      points: 0.5,
      prompt: "Đưa ra họ tên (HONV, TENNV) của tất cả các nhân viên có nhiều hơn hoặc bằng 2 người phụ thuộc (số thân nhân ≥ 2).",
      ref: "DEM_TN(MANV, SL) ← _(MANV)ℱ_(COUNT(TEN_TN))(THANNHAN)\nNV_2 ← π_(MANV)(σ_(SL ≥ 2)(DEM_TN))\nKQ ← π_(HONV, TENNV)(NV_2 * NHANVIEN)",
      modelAnswer: "B1: DEM_TN(MANV, SL) ← _(MANV)ℱ_(COUNT(TEN_TN))(THANNHAN)\nB2: NV_2 ← π_(MANV)(σ_(SL ≥ 2)(DEM_TN))\nB3: KQ ← π_(HONV, TENNV)(NV_2 * NHANVIEN)",
      note: "Gom nhóm theo MANV trên bảng THANNHAN, đếm số thân nhân bằng COUNT, lọc SL ≥ 2 rồi nối NHANVIEN lấy HONV, TENNV.",
      rubric: [
        { text: "Dùng _(MANV)ℱ_(COUNT(TEN_TN))(THANNHAN) đếm số thân nhân mỗi NV", pts: 0.25 },
        { text: "Lọc SL ≥ 2, nối NHANVIEN và chiếu HONV, TENNV", pts: 0.25 }
      ]
    },
    {
      id: "sl-ra-99-7",
      code: "Slide 99 · Câu 7",
      slideTag: "Slide CSDL3-2 · Tr.99",
      type: "ra",
      dbKey: "ra_congty",
      dbLabel: "ĐSQH · Công ty (Slide 99)",
      schemaHtml: SCHEMA_S99,
      points: 0.5,
      prompt: "Đưa ra họ tên (HONV, TENNV) của những người quản lý đơn vị (MANQL trong DONVI) có ít nhất 1 người phụ thuộc.",
      ref: "QL ← π_(MANQL)(DONVI)\nCO_TN ← π_(MANV)(THANNHAN)\nQL_TN ← QL ∩ CO_TN\nKQ ← π_(HONV, TENNV)(QL_TN ⋈_(MANQL = MANV) NHANVIEN)",
      modelAnswer: "B1: QL ← π_(MANQL)(DONVI)\nB2: CO_TN ← π_(MANV)(THANNHAN)\nB3: QL_TN ← QL ∩ CO_TN\nB4: KQ ← π_(HONV, TENNV)(QL_TN ⋈_(MANQL = MANV) NHANVIEN)",
      note: "Hai tập 1 cột MANQL và MANV khả hợp (cùng miền mã NV) nên giao (∩) trực tiếp được; kết quả lấy tên cột đầu (MANQL) nên bước nối cuối viết MANQL = MANV!",
      rubric: [
        { text: "Lấy tập MANQL từ DONVI và tập MANV từ THANNHAN", pts: 0.2 },
        { text: "Lấy phần chung (∩ hoặc ⋈ theo MANQL = MANV)", pts: 0.15 },
        { text: "Nối NHANVIEN và chiếu HONV, TENNV", pts: 0.15 }
      ]
    },

    // -------- SQL TH2 (6 bài) --------
    {
      id: "sl-sql-th2-24",
      code: "TH2 · BT 2.4",
      slideTag: "Slide TH2 · Tr.21",
      type: "sql",
      dbKey: "sl_sql_classic",
      dbLabel: "Slide TH2–TH4 · classicmodels",
      schemaHtml: SCHEMA_CLASSIC,
      points: 0.5,
      prompt: "Hiển thị customerName và addressLine2 của mọi khách hàng; nếu addressLine2 là NULL thì hiển thị 'N/A'.",
      ref: "SELECT customerName, IFNULL(addressLine2, 'N/A') AS addressLine2 FROM customers;",
      modelAnswer: "SELECT customerName,\n       IFNULL(addressLine2, 'N/A') AS addressLine2\nFROM customers;",
      note: "Có thể dùng IFNULL(addressLine2, 'N/A') hoặc COALESCE(addressLine2, 'N/A') đều chuẩn MySQL!",
      rubric: [
        { text: "Chọn đúng customerName từ bảng customers", pts: 0.15 },
        { text: "Dùng IFNULL hoặc COALESCE thay NULL bằng 'N/A'", pts: 0.35 }
      ]
    },
    {
      id: "sl-sql-th2-25",
      code: "TH2 · BT 2.5",
      slideTag: "Slide TH2 · Tr.21",
      type: "sql",
      dbKey: "sl_sql_classic",
      dbLabel: "Slide TH2–TH4 · classicmodels",
      schemaHtml: SCHEMA_CLASSIC,
      points: 0.5,
      prompt: "Lấy 5 nhân viên đầu tiên (employeeNumber, lastName, firstName) có chức vụ 'Sales Rep' làm việc tại văn phòng có officeCode '1' hoặc '4'. (Chú ý ngoặc tròn AND/OR!).",
      ref: "SELECT employeeNumber, lastName, firstName FROM employees WHERE jobTitle = 'Sales Rep' AND (officeCode = '1' OR officeCode = '4') LIMIT 5;",
      modelAnswer: "SELECT employeeNumber, lastName, firstName\nFROM employees\nWHERE jobTitle = 'Sales Rep'\n  AND (officeCode = '1' OR officeCode = '4')\nLIMIT 5;\n\n-- Hoặc gọn hơn: AND officeCode IN ('1', '4')",
      note: "Nếu quên cặp ngoặc tròn quanh OR, AND chạy trước OR sẽ kéo nhầm cả VP Sales ở văn phòng '4' vào kết quả!",
      rubric: [
        { text: "Chọn đúng employeeNumber, lastName, firstName từ employees", pts: 0.15 },
        { text: "Kết hợp đúng jobTitle = 'Sales Rep' AND (officeCode = '1' OR officeCode = '4') (hoặc IN)", pts: 0.25 },
        { text: "Giới hạn đúng LIMIT 5", pts: 0.1 }
      ]
    },
    {
      id: "sl-sql-th2-31",
      code: "TH2 · BT 3.1",
      slideTag: "Slide TH2 · Tr.29",
      type: "sql",
      dbKey: "sl_sql_classic",
      dbLabel: "Slide TH2–TH4 · classicmodels",
      schemaHtml: SCHEMA_CLASSIC,
      points: 0.5,
      prompt: "Lấy thông tin (productCode, productName, productLine, quantityInStock) của các sản phẩm thuộc dòng 'Classic Cars', 'Motorcycles', 'Planes' và có tồn kho quantityInStock > 5000.",
      ref: "SELECT productCode, productName, productLine, quantityInStock FROM products WHERE productLine IN ('Classic Cars', 'Motorcycles', 'Planes') AND quantityInStock > 5000;",
      modelAnswer: "SELECT productCode, productName, productLine, quantityInStock\nFROM products\nWHERE productLine IN ('Classic Cars', 'Motorcycles', 'Planes')\n  AND quantityInStock > 5000;",
      note: "Dùng IN (...) gọn và đỡ lỗi ngoặc hơn viết 3 dấu OR; chú ý dấu > 5000 (không lấy bằng 5000).",
      rubric: [
        { text: "Chọn đúng 4 cột từ bảng products", pts: 0.15 },
        { text: "Lọc đúng 3 dòng sản phẩm bằng IN (hoặc OR có ngoặc) và quantityInStock > 5000", pts: 0.35 }
      ]
    },
    {
      id: "sl-sql-th2-51",
      code: "TH2 · BT 5.1",
      slideTag: "Slide TH2 · Tr.38",
      type: "sql",
      dbKey: "sl_sql_classic",
      dbLabel: "Slide TH2–TH4 · classicmodels",
      schemaHtml: SCHEMA_CLASSIC,
      points: 0.5,
      orderMatters: true,
      sortCol: 3,
      sortDir: "DESC",
      prompt: "Tính tỷ lệ lợi nhuận profitRate = (MSRP - buyPrice) / buyPrice của các sản phẩm thuộc 'Classic Cars' hoặc 'Motorcycles' có MSRP từ 50 đến 150. Hiển thị: productName, buyPrice, MSRP, profitRate. Sắp xếp theo profitRate giảm dần.",
      ref: "SELECT productName, buyPrice, MSRP, (MSRP - buyPrice) / buyPrice AS profitRate FROM products WHERE productLine IN ('Classic Cars', 'Motorcycles') AND MSRP BETWEEN 50 AND 150 ORDER BY profitRate DESC;",
      modelAnswer: "SELECT productName, buyPrice, MSRP,\n       (MSRP - buyPrice) / buyPrice AS profitRate\nFROM products\nWHERE productLine IN ('Classic Cars', 'Motorcycles')\n  AND MSRP BETWEEN 50 AND 150\nORDER BY profitRate DESC;",
      note: "ORDER BY chạy sau SELECT nên dùng thẳng bí danh profitRate thoải mái; nhớ ngoặc tròn (MSRP - buyPrice) trước khi chia!",
      rubric: [
        { text: "Tính đúng biểu thức (MSRP - buyPrice) / buyPrice AS profitRate", pts: 0.2 },
        { text: "Lọc đúng productLine IN (...) và MSRP BETWEEN 50 AND 150", pts: 0.2 },
        { text: "Sắp xếp ORDER BY profitRate DESC", pts: 0.1 }
      ]
    },
    {
      id: "sl-sql-th2-64",
      code: "TH2 · BT 6.4",
      slideTag: "Slide TH2 · Tr.54",
      type: "sql",
      dbKey: "sl_sql_classic",
      dbLabel: "Slide TH2–TH4 · classicmodels",
      schemaHtml: SCHEMA_CLASSIC,
      points: 0.5,
      prompt: "Lấy các khách hàng có customerName bắt đầu bằng chữ 'S', hiển thị: customerName, shortName (5 ký tự đầu của customerName) và note = 'Long Name' nếu độ dài tên > 10 ký tự, ngược lại là chuỗi rỗng ''.",
      ref: "SELECT customerName, SUBSTRING(customerName, 1, 5) AS shortName, IF(CHAR_LENGTH(customerName) > 10, 'Long Name', '') AS note FROM customers WHERE customerName LIKE 'S%';",
      modelAnswer: "SELECT customerName,\n       SUBSTRING(customerName, 1, 5) AS shortName,\n       IF(CHAR_LENGTH(customerName) > 10, 'Long Name', '') AS note\nFROM customers\nWHERE customerName LIKE 'S%';\n\n-- Có thể dùng LEFT(customerName, 5) và CASE WHEN ... END đều đúng!",
      note: "Nhớ: SUBSTRING trong MySQL đếm từ vị trí 1 (không phải 0!); hàm LEFT(customerName, 5) hoặc CASE WHEN cũng cho kết quả y hệt.",
      rubric: [
        { text: "Lọc đúng customerName LIKE 'S%'", pts: 0.15 },
        { text: "Cắt đúng 5 ký tự đầu bằng SUBSTRING(..., 1, 5) hoặc LEFT(..., 5)", pts: 0.15 },
        { text: "Viết đúng nhánh IF / CASE WHEN độ dài > 10 trả 'Long Name' ngược lại ''", pts: 0.2 }
      ]
    },
    {
      id: "sl-sql-th2-65",
      code: "TH2 · BT 6.5",
      slideTag: "Slide TH2 · Tr.54",
      type: "sql",
      dbKey: "sl_sql_classic",
      dbLabel: "Slide TH2–TH4 · classicmodels",
      schemaHtml: SCHEMA_CLASSIC,
      points: 0.5,
      prompt: "Hiển thị customerName và địa chỉ đầy đủ fullAddress ghép từ addressLine1, addressLine2, city, country cách nhau bởi ', ' sao cho KHÔNG bị thành NULL khi thiếu addressLine2.",
      ref: "SELECT customerName, CONCAT_WS(', ', addressLine1, addressLine2, city, country) AS fullAddress FROM customers;",
      modelAnswer: "SELECT customerName,\n       CONCAT_WS(', ', addressLine1, addressLine2, city, country) AS fullAddress\nFROM customers;",
      note: "Nếu dùng CONCAT() thường thì hễ addressLine2 là NULL, cả cột fullAddress bị biến thành NULL sạch! CONCAT_WS tự động bỏ qua NULL.",
      rubric: [
        { text: "Chọn customerName từ customers", pts: 0.15 },
        { text: "Dùng CONCAT_WS(', ', addressLine1, addressLine2, city, country) tránh bẫy NULL", pts: 0.35 }
      ]
    },

    // -------- SQL TH3 (6 bài) --------
    {
      id: "sl-sql-th3-1",
      code: "TH3 · BT 1",
      slideTag: "Slide TH3 · Tr.10",
      type: "sql",
      dbKey: "sl_sql_classic",
      dbLabel: "Slide TH2–TH4 · classicmodels",
      schemaHtml: SCHEMA_CLASSIC,
      points: 0.5,
      orderMatters: true,
      sortCol: 1,
      sortDir: "DESC",
      prompt: "Thống kê thông tin khách hàng theo TỪNG QUỐC GIA: country, totalRows (tổng số khách), customersWithState (số khách có state khác NULL), uniqueStates (số lượng state khác nhau). Sắp xếp theo totalRows giảm dần.",
      ref: "SELECT country, COUNT(*) AS totalRows, COUNT(state) AS customersWithState, COUNT(DISTINCT state) AS uniqueStates FROM customers GROUP BY country ORDER BY totalRows DESC;",
      modelAnswer: "SELECT country,\n       COUNT(*) AS totalRows,\n       COUNT(state) AS customersWithState,\n       COUNT(DISTINCT state) AS uniqueStates\nFROM customers\nGROUP BY country\nORDER BY totalRows DESC;",
      note: "Bài tập vàng để phân biệt 3 hàm COUNT: COUNT(*) đếm mọi dòng, COUNT(state) bỏ NULL, COUNT(DISTINCT state) bỏ trùng & bỏ NULL!",
      rubric: [
        { text: "Tính đúng cả 3 cột COUNT(*), COUNT(state), COUNT(DISTINCT state)", pts: 0.3 },
        { text: "GROUP BY country và ORDER BY totalRows DESC", pts: 0.2 }
      ]
    },
    {
      id: "sl-sql-th3-ij",
      code: "TH3 · INNER JOIN",
      slideTag: "Slide TH3 · Tr.20",
      type: "sql",
      dbKey: "sl_sql_classic",
      dbLabel: "Slide TH2–TH4 · classicmodels",
      schemaHtml: SCHEMA_CLASSIC,
      points: 0.5,
      prompt: "Đưa ra danh sách các dòng sản phẩm (productLine) và tổng số lượng hàng còn trong kho (stock) của từng dòng sản phẩm (nối productlines với products).",
      ref: "SELECT pl.productLine, SUM(p.quantityInStock) AS stock FROM productlines pl INNER JOIN products p ON pl.productLine = p.productLine GROUP BY pl.productLine;",
      modelAnswer: "SELECT pl.productLine, SUM(p.quantityInStock) AS stock\nFROM productlines pl\nINNER JOIN products p ON pl.productLine = p.productLine\nGROUP BY pl.productLine;",
      note: "Nhớ đặt tiền tố bí danh (pl.productLine) khi 2 bảng cùng có cột productLine.",
      rubric: [
        { text: "Nối đúng productlines với products theo productLine", pts: 0.2 },
        { text: "Tính SUM(p.quantityInStock) AS stock và GROUP BY productLine", pts: 0.3 }
      ]
    },
    {
      id: "sl-sql-th3-lj1",
      code: "TH3 · LEFT JOIN 1",
      slideTag: "Slide TH3 · Tr.26",
      type: "sql",
      dbKey: "sl_sql_classic",
      dbLabel: "Slide TH2–TH4 · classicmodels",
      schemaHtml: SCHEMA_CLASSIC,
      points: 0.5,
      prompt: "Đưa ra danh sách các khách hàng CHƯA có đơn hàng nào, gồm mã khách hàng (customerNumber) và tên khách hàng (customerName).",
      ref: "SELECT c.customerNumber, c.customerName FROM customers c LEFT JOIN orders o ON c.customerNumber = o.customerNumber WHERE o.orderNumber IS NULL;",
      modelAnswer: "SELECT c.customerNumber, c.customerName\nFROM customers c\nLEFT JOIN orders o ON c.customerNumber = o.customerNumber\nWHERE o.orderNumber IS NULL;\n\n-- (Dùng NOT EXISTS hoặc NOT IN đều được hệ thống chấm đạt nếu khớp kết quả!)",
      note: "Khuôn mẫu kinh điển: đặt bảng cần giữ ở bên trái (customers), LEFT JOIN sang orders, rồi lọc WHERE o.orderNumber IS NULL.",
      rubric: [
        { text: "Chọn customerNumber, customerName từ customers", pts: 0.15 },
        { text: "Dùng đúng LEFT JOIN ... WHERE o.orderNumber IS NULL (hoặc NOT EXISTS)", pts: 0.35 }
      ]
    },
    {
      id: "sl-sql-th3-lj2",
      code: "TH3 · LEFT JOIN 2",
      slideTag: "Slide TH3 · Tr.26",
      type: "sql",
      dbKey: "sl_sql_classic",
      dbLabel: "Slide TH2–TH4 · classicmodels",
      schemaHtml: SCHEMA_CLASSIC,
      points: 0.5,
      prompt: "Đưa ra danh sách các nhân viên KHÔNG chăm sóc khách hàng nào, gồm: employeeNumber, lastName, firstName, jobTitle.",
      ref: "SELECT e.employeeNumber, e.lastName, e.firstName, e.jobTitle FROM employees e LEFT JOIN customers c ON e.employeeNumber = c.salesRepEmployeeNumber WHERE c.customerNumber IS NULL;",
      modelAnswer: "SELECT e.employeeNumber, e.lastName, e.firstName, e.jobTitle\nFROM employees e\nLEFT JOIN customers c ON e.employeeNumber = c.salesRepEmployeeNumber\nWHERE c.customerNumber IS NULL;",
      note: "Chú ý khóa ngoại trên customers tên là salesRepEmployeeNumber (khác tên employeeNumber) và có thể chứa NULL (cẩn thận nếu dùng NOT IN!).",
      rubric: [
        { text: "Nối đúng e.employeeNumber = c.salesRepEmployeeNumber", pts: 0.25 },
        { text: "Lọc đúng nhân viên chưa có khách (LEFT JOIN ... IS NULL hoặc NOT EXISTS)", pts: 0.25 }
      ]
    },
    {
      id: "sl-sql-th3-21",
      code: "TH3 · BT 2.1",
      slideTag: "Slide TH3 · Tr.29",
      type: "sql",
      dbKey: "sl_sql_classic",
      dbLabel: "Slide TH2–TH4 · classicmodels",
      schemaHtml: SCHEMA_CLASSIC,
      points: 0.75,
      prompt: "Đưa ra danh sách TẤT CẢ nhân viên cùng với họ tên và email của người quản lý trực tiếp: fullname (lastName + ' ' + firstName), email, manager (họ tên người quản lý), managerEmail (email người quản lý — giữ lại cả sếp tổng với NULL).",
      ref: "SELECT CONCAT(e1.lastName, ' ', e1.firstName) AS fullname, e1.email, CONCAT(e2.lastName, ' ', e2.firstName) AS manager, e2.email AS managerEmail FROM employees e1 LEFT JOIN employees e2 ON e1.reportsTo = e2.employeeNumber;",
      modelAnswer: "SELECT CONCAT(e1.lastName, ' ', e1.firstName) AS fullname,\n       e1.email,\n       CONCAT(e2.lastName, ' ', e2.firstName) AS manager,\n       e2.email AS managerEmail\nFROM employees e1\nLEFT JOIN employees e2 ON e1.reportsTo = e2.employeeNumber;",
      note: "Phải dùng LEFT JOIN (nếu dùng INNER JOIN sẽ bị mất sếp tổng Diane Murphy vì reportsTo = NULL — đúng câu hỏi 2.2 trong Slide TH3!).",
      rubric: [
        { text: "Tự nối bảng employees với 2 bí danh khác nhau (e1, e2)", pts: 0.25 },
        { text: "Dùng LEFT JOIN và điều kiện ON e1.reportsTo = e2.employeeNumber", pts: 0.3 },
        { text: "Ghép CONCAT(lastName, ' ', firstName) và chọn đủ 4 cột", pts: 0.2 }
      ]
    },
    {
      id: "sl-sql-th3-hw13",
      code: "TH3 · BTVN 13",
      slideTag: "Slide TH3 · Tr.34",
      type: "sql",
      dbKey: "sl_sql_classic",
      dbLabel: "Slide TH2–TH4 · classicmodels",
      schemaHtml: SCHEMA_CLASSIC,
      points: 0.75,
      orderMatters: true,
      sortCol: 3,
      sortDir: "DESC",
      prompt: "Đưa ra danh sách nhân viên (employeeNumber, lastName, firstName) và tổng số tiền hàng (totalSales = SUM(quantityOrdered * priceEach)) của các khách hàng mà họ chăm sóc trong năm 2003, sắp xếp theo totalSales giảm dần.",
      ref: "SELECT e.employeeNumber, e.lastName, e.firstName, SUM(od.quantityOrdered * od.priceEach) AS totalSales FROM employees e INNER JOIN customers c ON e.employeeNumber = c.salesRepEmployeeNumber INNER JOIN orders o ON c.customerNumber = o.customerNumber INNER JOIN orderdetails od ON o.orderNumber = od.orderNumber WHERE YEAR(o.orderDate) = 2003 GROUP BY e.employeeNumber, e.lastName, e.firstName ORDER BY totalSales DESC;",
      modelAnswer: "SELECT e.employeeNumber, e.lastName, e.firstName,\n       SUM(od.quantityOrdered * od.priceEach) AS totalSales\nFROM employees e\nINNER JOIN customers c ON e.employeeNumber = c.salesRepEmployeeNumber\nINNER JOIN orders o ON c.customerNumber = o.customerNumber\nINNER JOIN orderdetails od ON o.orderNumber = od.orderNumber\nWHERE YEAR(o.orderDate) = 2003\nGROUP BY e.employeeNumber, e.lastName, e.firstName\nORDER BY totalSales DESC;",
      note: "Chuỗi nối 4 bảng kinh điển: employees → customers → orders → orderdetails, lọc năm 2003 ở WHERE trước khi gom nhóm!",
      rubric: [
        { text: "Nối đúng đủ 4 bảng employees → customers → orders → orderdetails", pts: 0.3 },
        { text: "Lọc năm 2003 và tính SUM(quantityOrdered * priceEach) AS totalSales", pts: 0.25 },
        { text: "GROUP BY đúng 3 cột nhân viên và ORDER BY totalSales DESC", pts: 0.2 }
      ]
    },

    // -------- SQL TH4 (6 bài truy vấn con) --------
    {
      id: "sl-sql-th4-a1",
      code: "TH4 · BTBS A.1",
      slideTag: "Slide TH4 · Tr.23",
      type: "sql",
      dbKey: "sl_sql_classic",
      dbLabel: "Slide TH2–TH4 · classicmodels",
      schemaHtml: SCHEMA_CLASSIC,
      points: 0.5,
      orderMatters: true,
      sortCol: 1,
      sortDir: "DESC",
      prompt: "Tính tổng số tiền mà mỗi khách hàng đã chi tiêu (quantityOrdered * priceEach). Hiển thị: customerName, totalAmount. Sắp xếp theo totalAmount giảm dần.",
      ref: "SELECT c.customerName, SUM(od.quantityOrdered * od.priceEach) AS totalAmount FROM customers c INNER JOIN orders o ON c.customerNumber = o.customerNumber INNER JOIN orderdetails od ON o.orderNumber = od.orderNumber GROUP BY c.customerNumber, c.customerName ORDER BY totalAmount DESC;",
      modelAnswer: "SELECT c.customerName,\n       SUM(od.quantityOrdered * od.priceEach) AS totalAmount\nFROM customers c\nINNER JOIN orders o ON c.customerNumber = o.customerNumber\nINNER JOIN orderdetails od ON o.orderNumber = od.orderNumber\nGROUP BY c.customerNumber, c.customerName\nORDER BY totalAmount DESC;",
      note: "Luôn đưa cả c.customerNumber vào GROUP BY để tránh gom nhầm 2 khách hàng trùng tên!",
      rubric: [
        { text: "Nối đúng 3 bảng customers → orders → orderdetails", pts: 0.2 },
        { text: "Tính SUM(quantityOrdered * priceEach), GROUP BY và ORDER BY DESC", pts: 0.3 }
      ]
    },
    {
      id: "sl-sql-th4-b1",
      code: "TH4 · BTBS B.1",
      slideTag: "Slide TH4 · Tr.23",
      type: "sql",
      dbKey: "sl_sql_classic",
      dbLabel: "Slide TH2–TH4 · classicmodels",
      schemaHtml: SCHEMA_CLASSIC,
      points: 0.75,
      prompt: "Tìm TẤT CẢ các khách hàng (customerNumber, customerName, totalPaid) có tổng số tiền thanh toán ở bảng payments CAO NHẤT (không dùng LIMIT 1 kẻo mất đồng hạng!).",
      ref: "SELECT c.customerNumber, c.customerName, SUM(p.amount) AS totalPaid FROM customers c INNER JOIN payments p ON c.customerNumber = p.customerNumber GROUP BY c.customerNumber, c.customerName HAVING SUM(p.amount) >= ALL (SELECT SUM(amount) FROM payments GROUP BY customerNumber);",
      modelAnswer: "SELECT c.customerNumber, c.customerName, SUM(p.amount) AS totalPaid\nFROM customers c\nINNER JOIN payments p ON c.customerNumber = p.customerNumber\nGROUP BY c.customerNumber, c.customerName\nHAVING SUM(p.amount) >= ALL (\n    SELECT SUM(amount) FROM payments GROUP BY customerNumber\n);\n\n-- Hoặc dùng HAVING SUM(p.amount) = (SELECT MAX(t.s) FROM (SELECT SUM(amount) AS s FROM payments GROUP BY customerNumber) AS t);",
      note: "Trên CSDL chấm thử có 2 khách đồng hạng 5000 (Signal Gift Stores & Alpha Auto NYC) — nếu em dùng LIMIT 1 sẽ bị thiếu 1 người ngay!",
      rubric: [
        { text: "Nối customers – payments, tính SUM(p.amount) và GROUP BY đúng", pts: 0.25 },
        { text: "Dùng HAVING >= ALL (...) hoặc bảng dẫn xuất tìm MAX để lấy đủ đồng hạng", pts: 0.5 }
      ]
    },
    {
      id: "sl-sql-th4-b2",
      code: "TH4 · BTBS B.2",
      slideTag: "Slide TH4 · Tr.23",
      type: "sql",
      dbKey: "sl_sql_classic",
      dbLabel: "Slide TH2–TH4 · classicmodels",
      schemaHtml: SCHEMA_CLASSIC,
      points: 0.75,
      prompt: "Tìm TẤT CẢ nhân viên (employeeNumber, lastName, firstName, customerCount) đang quản lý NHIỀU khách hàng nhất.",
      ref: "SELECT e.employeeNumber, e.lastName, e.firstName, COUNT(c.customerNumber) AS customerCount FROM employees e INNER JOIN customers c ON e.employeeNumber = c.salesRepEmployeeNumber GROUP BY e.employeeNumber, e.lastName, e.firstName HAVING COUNT(c.customerNumber) >= ALL (SELECT COUNT(customerNumber) FROM customers WHERE salesRepEmployeeNumber IS NOT NULL GROUP BY salesRepEmployeeNumber);",
      modelAnswer: "SELECT e.employeeNumber, e.lastName, e.firstName,\n       COUNT(c.customerNumber) AS customerCount\nFROM employees e\nINNER JOIN customers c ON e.employeeNumber = c.salesRepEmployeeNumber\nGROUP BY e.employeeNumber, e.lastName, e.firstName\nHAVING COUNT(c.customerNumber) = (\n    SELECT MAX(t.cnt)\n    FROM (\n        SELECT COUNT(customerNumber) AS cnt\n        FROM customers\n        WHERE salesRepEmployeeNumber IS NOT NULL\n        GROUP BY salesRepEmployeeNumber\n    ) AS t\n);",
      note: "Chú ý: nếu có nhiều nhân viên cùng quản lý nhiều khách nhất (Bondur & Bow cùng 2 khách), LIMIT 1 sẽ sót đồng hạng!",
      rubric: [
        { text: "Nối employees – customers theo salesRepEmployeeNumber và GROUP BY nhân viên", pts: 0.25 },
        { text: "Dùng HAVING = (SELECT MAX(...) FROM (...) AS t) hoặc >= ALL lấy đủ đồng hạng", pts: 0.5 }
      ]
    },
    {
      id: "sl-sql-th4-b3",
      code: "TH4 · BTBS B.3",
      slideTag: "Slide TH4 · Tr.23",
      type: "sql",
      dbKey: "sl_sql_classic",
      dbLabel: "Slide TH2–TH4 · classicmodels",
      schemaHtml: SCHEMA_CLASSIC,
      points: 0.5,
      prompt: "Liệt kê các sản phẩm (productCode, productName, buyPrice) có giá nhập buyPrice LỚN HƠN giá nhập trung bình của tất cả sản phẩm.",
      ref: "SELECT productCode, productName, buyPrice FROM products WHERE buyPrice > (SELECT AVG(buyPrice) FROM products);",
      modelAnswer: "SELECT productCode, productName, buyPrice\nFROM products\nWHERE buyPrice > (SELECT AVG(buyPrice) FROM products);",
      note: "Cấm viết WHERE buyPrice > AVG(buyPrice) vì WHERE không được dùng hàm nhóm trực tiếp — phải bọc trong truy vấn con vô hướng!",
      rubric: [
        { text: "Chọn productCode, productName, buyPrice từ products", pts: 0.15 },
        { text: "Lọc WHERE buyPrice > (SELECT AVG(buyPrice) FROM products)", pts: 0.35 }
      ]
    },
    {
      id: "sl-sql-th4-b6",
      code: "TH4 · BTBS B.6",
      slideTag: "Slide TH4 · Tr.23",
      type: "sql",
      dbKey: "sl_sql_classic",
      dbLabel: "Slide TH2–TH4 · classicmodels",
      schemaHtml: SCHEMA_CLASSIC,
      points: 0.75,
      prompt: "Tìm TẤT CẢ các văn phòng (officeCode, city, empCount) có số lượng nhân viên NHIỀU NHẤT.",
      ref: "SELECT o.officeCode, o.city, COUNT(e.employeeNumber) AS empCount FROM offices o INNER JOIN employees e ON o.officeCode = e.officeCode GROUP BY o.officeCode, o.city HAVING COUNT(e.employeeNumber) >= ALL (SELECT COUNT(*) FROM employees GROUP BY officeCode);",
      modelAnswer: "SELECT o.officeCode, o.city, COUNT(e.employeeNumber) AS empCount\nFROM offices o\nINNER JOIN employees e ON o.officeCode = e.officeCode\nGROUP BY o.officeCode, o.city\nHAVING COUNT(e.employeeNumber) = (\n    SELECT MAX(t.cnt)\n    FROM (SELECT COUNT(*) AS cnt FROM employees GROUP BY officeCode) AS t\n);",
      note: "San Francisco và Paris cùng có 3 nhân viên — dùng >= ALL hoặc bảng dẫn xuất (AS t) để bắt đủ cả 2 văn phòng!",
      rubric: [
        { text: "Nối offices – employees, đếm COUNT(e.employeeNumber) và GROUP BY", pts: 0.25 },
        { text: "Dùng HAVING >= ALL hoặc bảng dẫn xuất MAX(...) có bí danh AS t", pts: 0.5 }
      ]
    },
    {
      id: "sl-sql-th4-hw5",
      code: "TH4 · BTVN 5",
      slideTag: "Slide TH4 · Tr.25",
      type: "sql",
      dbKey: "sl_sql_classic",
      dbLabel: "Slide TH2–TH4 · classicmodels",
      schemaHtml: SCHEMA_CLASSIC,
      points: 0.75,
      prompt: "Tìm các khách hàng (customerNumber, customerName, totalPaid) có tổng số tiền thanh toán (SUM(amount)) LỚN HƠN mức tổng thanh toán trung bình của tất cả các khách hàng đã thanh toán.",
      ref: "SELECT c.customerNumber, c.customerName, SUM(p.amount) AS totalPaid FROM customers c INNER JOIN payments p ON c.customerNumber = p.customerNumber GROUP BY c.customerNumber, c.customerName HAVING SUM(p.amount) > (SELECT AVG(t.tong) FROM (SELECT SUM(amount) AS tong FROM payments GROUP BY customerNumber) AS t);",
      modelAnswer: "SELECT c.customerNumber, c.customerName, SUM(p.amount) AS totalPaid\nFROM customers c\nINNER JOIN payments p ON c.customerNumber = p.customerNumber\nGROUP BY c.customerNumber, c.customerName\nHAVING SUM(p.amount) > (\n    SELECT AVG(t.tong)\n    FROM (\n        SELECT SUM(amount) AS tong\n        FROM payments\n        GROUP BY customerNumber\n    ) AS t\n);",
      note: "Cấm viết AVG(SUM(amount)) (lỗi 1111) và cấm quên đặt bí danh AS t cho bảng dẫn xuất trong FROM (lỗi 1248)!",
      rubric: [
        { text: "Nối customers – payments, tính SUM(p.amount) AS totalPaid và GROUP BY", pts: 0.25 },
        { text: "Tạo bảng dẫn xuất (có bí danh AS t) tính tổng thanh toán từng khách rồi lấy AVG", pts: 0.35 },
        { text: "So sánh đúng trong HAVING SUM(p.amount) > (...)", pts: 0.15 }
      ]
    }
  ];

  // Register slide DBs & execution specs directly into ESSAY_TEST_DBS / ESSAY_QUESTION_SPECS
  window.ESSAY_TEST_DBS = window.ESSAY_TEST_DBS || {};
  Object.assign(window.ESSAY_TEST_DBS, SLIDE_DBS);

  window.ESSAY_QUESTION_SPECS = window.ESSAY_QUESTION_SPECS || {};
  SLIDE_CODE_EXERCISES.forEach((ex) => {
    window.ESSAY_QUESTION_SPECS[ex.id] = {
      db: ex.dbKey,
      ref: ex.ref,
      orderMatters: !!ex.orderMatters,
      sortCol: ex.sortCol,
      sortDir: ex.sortDir
    };
  });

  // ==========================================================================
  // 4. 32 CÂU TRẮC NGHIỆM CHUYỂN HÓA TRỌN BỘ BÀI TẬP TRONG SLIDE
  //    (CSDL3-1, CSDL3-2 Tr.97, TH2–TH4 & TRỌN BỘ BT 1..13 CSDL4-1!)
  // ==========================================================================
  const SLIDE_MCQ_EXERCISES = [
    // --- CSDL3-1 (ER & EER — 4 câu) ---
    {
      uid: "slide:c31-bt1",
      source: "slide",
      sourceLabel: "Slide CSDL3-1 · Tr.55 (BT C3-1)",
      chapterGroup: "ch3",
      chapterLabel: "Slide Ch.3.1",
      type: "single",
      prompt: "[BT C3-1 Slide 55] Khi chuyển lược đồ ER Quản lý Thi Tuyển Sinh gồm 3 thực thể mạnh PHONG(MaPhong), THISINH(SBD), MONTHI(MaMon) cùng liên kết 1:N (PHONG–THISINH) và liên kết M:N (THISINH–MONTHI có thuộc tính Diem) sang lược đồ quan hệ, ta thu được bao nhiêu bảng?",
      options: [
        "3 bảng (ghép Diem vào bảng THISINH)",
        "4 bảng (thêm bảng TS_DIEM cho liên kết M:N)",
        "5 bảng (mỗi liên kết 1:N và M:N tạo 1 bảng)",
        "2 bảng (gộp PHONG vào THISINH và MONTHI)"
      ],
      answer: 1,
      explain: "Đúng chuẩn Bước 1–3 Slide 39–42! 3 thực thể mạnh thành 3 bảng (PHONG, THISINH, MONTHI); liên kết 1:N chỉ đưa MaPhong làm FK sang THISINH; liên kết M:N tạo thêm 1 bảng TS_DIEM(SBD, MaMon, Diem) ⇒ tổng 4 bảng!"
    },
    {
      uid: "slide:c31-bt3",
      source: "slide",
      sourceLabel: "Slide CSDL3-1 · Tr.55 (BT 3 Thư viện)",
      chapterGroup: "ch3",
      chapterLabel: "Slide Ch.3.1",
      type: "single",
      prompt: "[BT 3 Slide 55] Trong lược đồ ER Quản lý Thư Viện, thực thể SACH(MaSach, TenSach) có thuộc tính đa trị TacGia và liên kết M:N MUON với BANDOC(SoThe) có thuộc tính NgayMuon, NgayTra. Khi chuyển sang mô hình quan hệ ta phải lập thêm các bảng nào?",
      options: [
        "Chỉ lập thêm 1 bảng MUON(SoThe, MaSach, NgayMuon, NgayTra)",
        "Không cần lập thêm bảng nào, chỉ thêm cột FK vào SACH",
        "Lập thêm 2 bảng: SACH_TACGIA(MaSach, TacGia) và MUON",
        "Lập thêm 3 bảng riêng cho TacGia, NgayMuon và NgayTra"
      ],
      answer: 2,
      explain: "Nhớ đủ cả Bước 3 và Bước 4: liên kết M:N tạo bảng MUON(SoThe, MaSach, NgayMuon, NgayTra), còn thuộc tính đa trị TacGia bắt buộc tách thành bảng riêng SACH_TACGIA(MaSach, TacGia)!"
    },
    {
      uid: "slide:c31-bt4",
      source: "slide",
      sourceLabel: "Slide CSDL3-1 · Tr.55 (BT 4 EER)",
      chapterGroup: "ch3",
      chapterLabel: "Slide Ch.3.1",
      type: "multi",
      prompt: "[BT 4 Slide 55] Khi chuyển lược đồ EER có phân cấp lớp cha–lớp con mang ràng buộc Total (toàn bộ) và Disjoint (rời nhau) sang lược đồ quan hệ, những phương án nào trong 8A, 8B, 8C, 8D ÁP DỤNG ĐƯỢC mà không làm mất dữ liệu?",
      options: [
        "Phương án 8A (1 bảng cha + các bảng con mang PK cha)",
        "Phương án 8B (bỏ bảng cha, mỗi bảng con chép cột cha)",
        "Phương án 8C (gộp 1 bảng duy nhất + 1 cột phân loại)",
        "Phương án 8D (gộp 1 bảng duy nhất + các cột cờ Boolean)"
      ],
      answer: [0, 1, 2, 3],
      explain: "Đúng hết cả 4/4 phương án! Vì ràng buộc vừa Total (8B không mất dữ liệu cha) vừa Disjoint (8C không bị xung đột 2 loại), còn 8A và 8D luôn áp dụng được cho mọi trường hợp!"
    },
    {
      uid: "slide:c31-key",
      source: "slide",
      sourceLabel: "Slide CSDL3-1 · Tr.29 (BT Ràng buộc)",
      chapterGroup: "ch3",
      chapterLabel: "Slide Ch.3.1",
      type: "tf",
      prompt: "[BT Slide 29 CSDL3-1] Đúng hay Sai: Khi xóa một bộ dữ liệu ở bảng cha bằng lệnh DELETE, thao tác này có thể làm vi phạm ràng buộc toàn vẹn thực thể (Entity Integrity) ở bảng cha.",
      answer: false,
      explain: "SAI! Thao tác DELETE không bao giờ tạo ra PK bằng NULL hay trùng lặp, nên nó CHỈ có thể vi phạm duy nhất Ràng buộc toàn vẹn tham chiếu (khóa ngoại ở bảng con đang trỏ tới bộ vừa bị xóa)!"
    },

    // --- CSDL3-2 SLIDE 97 (BT 1 trên T1 & T2 — 3 câu) ---
    {
      uid: "slide:c32-s97-1",
      source: "slide",
      sourceLabel: "Slide CSDL3-2 · Tr.97 (BT 1a)",
      chapterGroup: "ch3",
      chapterLabel: "Slide Ch.3.2",
      type: "single",
      prompt: "[BT 1 Slide 97] Cho T1(X, Y, Z) gồm 3 dòng: (10, a, 5), (15, b, 8), (25, a, 6) và T2(A, B, C) gồm 3 dòng: (10, b, 6), (25, c, 3), (10, b, 5). Phép nối bằng `T1 ⋈_(T1.X = T2.A) T2` trả về bao nhiêu dòng?",
      options: [
        "2 dòng (chỉ ghép cặp 10 và 25 một lần)",
        "4 dòng (vì 10 xuất hiện 2 lần ở cả hai bảng)",
        "3 dòng (10 ghép 2 dòng T2, 25 ghép 1 dòng)",
        "6 dòng (ghép hết mọi cặp giữa hai bảng)"
      ],
      answer: 2,
      explain: "Xét từng dòng của T1: X=10 khớp 2 dòng A=10 ở T2 (ra 2 dòng); X=15 không khớp dòng nào ở T2 (0 dòng); X=25 khớp 1 dòng A=25 ở T2 (ra 1 dòng) ⇒ tổng cộng đúng 3 dòng!"
    },
    {
      uid: "slide:c32-s97-2",
      source: "slide",
      sourceLabel: "Slide CSDL3-2 · Tr.97 (BT 1c)",
      chapterGroup: "ch3",
      chapterLabel: "Slide Ch.3.2",
      type: "single",
      prompt: "[BT 1 Slide 97] Vẫn với T1 = {(10,a,5), (15,b,8), (25,a,6)} và T2 = {(10,b,6), (25,c,3), (10,b,5)}. Phép nối ngoài trái `T1 ⟕_(T1.X = T2.A) T2` trả về bao nhiêu dòng và dòng nào có NULL?",
      options: [
        "4 dòng; dòng (15, b, 8) được giữ lại với (A,B,C) = NULL",
        "3 dòng; dòng (15, b, 8) bị loại bỏ vì không có A = 15",
        "5 dòng; giữ thêm cả hai dòng lẻ từ bảng T2 điền NULL",
        "4 dòng; dòng (25, c, 3) được giữ lại với (X,Y,Z) = NULL"
      ],
      answer: 0,
      explain: "Nối thường ra 3 dòng khớp; phép nối ngoài TRÁI (⟕) giữ thêm dòng lẻ (15, b, 8) của bảng trái T1 và điền NULL cho 3 cột (A, B, C) bên phải ⇒ tổng 4 dòng!"
    },
    {
      uid: "slide:c32-s97-3",
      source: "slide",
      sourceLabel: "Slide CSDL3-2 · Tr.97 (BT 1e)",
      chapterGroup: "ch3",
      chapterLabel: "Slide Ch.3.2",
      type: "single",
      prompt: "[BT 1 Slide 97] Với T1 = {(10,a,5), (15,b,8), (25,a,6)} và T2 = {(10,b,6), (25,c,3), (10,b,5)}, kết quả của `T1 ⋈_(T1.X = T2.A ∧ T1.Z = T2.C) T2` là gì?",
      options: [
        "Tập rỗng (0 dòng thỏa cả 2 điều kiện)",
        "2 dòng: cả hai cặp có X = A = 10",
        "3 dòng giống hệt nối theo T1.X = T2.A",
        "1 dòng duy nhất: (10, a, 5, 10, b, 5)"
      ],
      answer: 3,
      explain: "Kiểm tra đồng thời X = A và Z = C: chỉ duy nhất dòng (10, a, 5) của T1 khớp với (10, b, 5) của T2 (cặp kia có Z=5 ≠ C=6, còn 25 có Z=6 ≠ C=3) ⇒ đúng 1 dòng!"
    },

    // --- SLIDE TH2 – TH4 (Phân tích lỗi & câu hỏi trong Slide — 5 câu) ---
    {
      uid: "slide:th2-25",
      source: "slide",
      sourceLabel: "Slide TH2 · Tr.21–22 (BT 2.5)",
      chapterGroup: "mysql",
      chapterLabel: "Slide TH2",
      type: "single",
      prompt: "[BT 2.5 Slide TH2] Khi viết `WHERE jobTitle = 'Sales Rep' AND officeCode = '1' OR officeCode = '4'` mà BỎ cặp ngoặc tròn quanh điều kiện OR, kết quả sai như thế nào?",
      options: [
        "MySQL báo lỗi cú pháp ngay lập tức vì không có ngoặc tròn",
        "Lẫn cả nhân viên không phải Sales Rep nhưng làm ở văn phòng '4'",
        "Lẫn cả nhân viên không phải Sales Rep nhưng làm ở văn phòng '1'",
        "Trả về 0 dòng vì không có ai làm ở hai văn phòng cùng lúc"
      ],
      answer: 1,
      explain: "AND có độ ưu tiên CAO hơn OR nên MySQL hiểu thành (jobTitle = 'Sales Rep' AND officeCode = '1') OR (officeCode = '4') — kéo nhầm cả sếp (như Gerard Bondur / VP Sales) ở văn phòng 4!"
    },
    {
      uid: "slide:th2-62",
      source: "slide",
      sourceLabel: "Slide TH2 · Tr.54–55 (BT 6.2)",
      chapterGroup: "mysql",
      chapterLabel: "Slide TH2",
      type: "single",
      prompt: "[BT 6.2 Slide TH2] Khi chạy `SELECT REPLACE(customerName, 'a', '@') FROM customers;`, vì sao chữ 'A' viết hoa trong 'Atelier', 'Australian' KHÔNG bị đổi thành '@'?",
      options: [
        "Vì REPLACE() chỉ thay ký tự xuất hiện đầu tiên trong chuỗi",
        "Vì cột customerName trong MySQL cấm sửa ký tự ở vị trí đầu",
        "Vì hàm REPLACE() trong MySQL CÓ phân biệt chữ hoa và thường",
        "Vì cần thêm từ khóa ALL vào trong hàm REPLACE() mới đổi hết"
      ],
      answer: 2,
      explain: "Điểm hay bẫy nhất Slide TH2! Khác với toán tử LIKE mặc định không phân biệt hoa/thường, hàm REPLACE() trong MySQL phân biệt rõ 'a' thường và 'A' hoa!"
    },
    {
      uid: "slide:th3-22",
      source: "slide",
      sourceLabel: "Slide TH3 · Tr.29–30 (BT 2.2)",
      chapterGroup: "mysql",
      chapterLabel: "Slide TH3",
      type: "single",
      prompt: "[BT 2.2 Slide TH3] Trong câu tự nối lấy nhân viên cùng người quản lý (`employees e1 LEFT JOIN employees e2 ON e1.reportsTo = e2.employeeNumber`), nếu đổi LEFT JOIN thành INNER JOIN thì kết quả thay đổi thế nào?",
      options: [
        "Không thay đổi gì vì mọi nhân viên đều thuộc bảng employees",
        "Số dòng tăng gấp đôi do ghép lặp lại người quản lý nhiều lần",
        "Bị mất toàn bộ nhân viên cấp dưới không quản lý ai cả",
        "Bị mất dòng của Chủ tịch (President) vì có reportsTo = NULL"
      ],
      answer: 3,
      explain: "Chuẩn Slide 29–30 TH3! Chủ tịch Diane Murphy không báo cáo ai (reportsTo = NULL) nên khi dùng INNER JOIN sẽ không khớp với e2 và bị loại bỏ (còn 22/23 dòng)!"
    },
    {
      uid: "slide:th4-s11",
      source: "slide",
      sourceLabel: "Slide TH4 · Tr.11 (Phân tích lỗi)",
      chapterGroup: "mysql",
      chapterLabel: "Slide TH4",
      type: "single",
      prompt: "[Câu hỏi Slide 11 TH4] Bạn sinh viên viết `SELECT o.city, (SELECT e.lastName FROM employees e WHERE e.officeCode = o.officeCode) FROM offices o;` thì gặp lỗi nào khi chạy trên MySQL?",
      options: [
        "Lỗi 1242: Subquery trong SELECT trả về nhiều hơn 1 dòng",
        "Lỗi 1248: Subquery trong SELECT chưa đặt bí danh bảng tạm",
        "Lỗi 1111: Dùng sai hàm tổng hợp bên trong mệnh đề SELECT",
        "Lỗi 1451: Vi phạm ràng buộc khóa ngoại giữa offices và employees"
      ],
      answer: 0,
      explain: "Đúng trọng tâm Slide 11 TH4! Mỗi văn phòng có nhiều nhân viên nên subquery đặt trong danh sách cột SELECT trả về > 1 dòng → dính ngay Error 1242 (Subquery returns more than 1 row)!"
    },
    {
      uid: "slide:th4-b15",
      source: "slide",
      sourceLabel: "Slide TH4 · Tr.23 (BTBS B.1, B.2, B.5)",
      chapterGroup: "mysql",
      chapterLabel: "Slide TH4",
      type: "single",
      prompt: "[BTBS B.1, B.2 & B.5 Slide 23 TH4] Trong 3 bài sau: (1) Khách có tổng thanh toán cao nhất (đủ đồng hạng), (2) Tất cả NV quản lý nhiều khách nhất, (3) Khách chưa có đơn hàng nào — bài nào CÓ THỂ giải trọn vẹn chỉ bằng JOIN mà KHÔNG cần Subquery?",
      options: [
        "Cả 3 bài đều giải được trọn vẹn chỉ bằng INNER JOIN không Subquery",
        "Chỉ bài (3): dùng LEFT JOIN orders kèm WHERE orderNumber IS NULL",
        "Chỉ bài (1) và bài (2): dùng INNER JOIN kèm GROUP BY và ORDER BY",
        "Không có bài nào trong 3 bài giải được bằng JOIN không Subquery"
      ],
      answer: 1,
      explain: "Xuất sắc! Bài (3) tìm khách chưa có đơn hàng giải cực gọn bằng LEFT JOIN ... IS NULL không cần Subquery; còn bài (1) & (2) tìm mọi đối tượng đạt MAX của hàm tổng hợp (giữ đồng hạng) bắt buộc phải có Subquery/CTE!"
    },

    // --- CSDL4-1: TRỌN BỘ SLIDE 22 + BÀI TẬP 1 ĐẾN BÀI TẬP 13 (20 câu!) ---
    {
      uid: "slide:c4-s22",
      source: "slide",
      sourceLabel: "Slide CSDL4-1 · Tr.22 (BT Kiểm tra PTH)",
      chapterGroup: "ch4",
      chapterLabel: "Slide Ch.4",
      type: "multi",
      prompt: "[BT Slide 22 Chương 4] Cho thể hiện 6 dòng của R(A,B,C): #1(10,b1,c1), #2(10,b2,c2), #3(11,b4,c1), #4(12,b3,c4), #5(13,b1,c1), #6(14,b3,c4). Chọn TẤT CẢ các phụ thuộc hàm THỎA MÃN trên thể hiện này:",
      options: [
        "A → B",
        "B → C",
        "C → B",
        "B → A"
      ],
      answer: [1],
      explain: "Chỉ duy nhất B → C thỏa (b1 luôn ra c1 ở #1,#5; b3 luôn ra c4 ở #4,#6)! Còn lại đều vi phạm: A → B hỏng ở (#1,#2 cùng 10 nhưng b1≠b2), C → B hỏng ở (#1,#3 cùng c1 nhưng b1≠b4), B → A hỏng ở (#1,#5 cùng b1 nhưng 10≠13)!"
    },
    {
      uid: "slide:c4-bt1",
      source: "slide",
      sourceLabel: "Slide CSDL4-1 · Tr.34 (BT 1 Armstrong)",
      chapterGroup: "ch4",
      chapterLabel: "Slide Ch.4",
      type: "single",
      prompt: "[BT 1 Slide 34 Chương 4] Cho F = { A → B, C → D }. Chuỗi áp dụng quy tắc Armstrong nào dưới đây chứng minh ĐÚNG suy diễn `AC → BD`?",
      options: [
        "Tách A→B thành A→BD bằng quy tắc tách, rồi dùng Phản xạ suy AC→BD",
        "Tăng A→B (thêm C) được AC→BC; Tăng C→D (thêm B) được BC→BD; Bắc cầu",
        "Hợp trực tiếp A→B và C→D vì vế phải mỗi phụ thuộc hàm đều có 1 chữ",
        "Dùng Phản xạ suy AC→A và AC→C, sau đó gộp vế phải thành AC→BD"
      ],
      answer: 1,
      explain: "Chứng minh mẫu mực Slide 34! Bước 1: Tăng A→B thêm C được AC→BC; Bước 2: Tăng C→D thêm B được BC→BD; Bước 3: Bắc cầu (AC→BC và BC→BD) ⇒ AC→BD!"
    },
    {
      uid: "slide:c4-bt2a",
      source: "slide",
      sourceLabel: "Slide CSDL4-1 · Tr.35 (BT 2a–2b)",
      chapterGroup: "ch4",
      chapterLabel: "Slide Ch.4",
      type: "single",
      prompt: "[BT 2 Slide 35 Chương 4] Cho R(A,B,C,D,E,G,H) và F = { A→B, BC→D, D→E, AE→G, G→H }. Kết quả bao đóng (AC)⁺ và kiểm tra `F ⊨ AC → GH` là:",
      options: [
        "(AC)⁺ = {A, B, C, D, E} ⇒ KHÔNG suy diễn được AC → GH",
        "(AC)⁺ = {A, C, G, H} ⇒ CÓ suy diễn được AC → GH",
        "(AC)⁺ = {A, B, C, D, E, G, H} ⇒ CÓ suy diễn được AC → GH",
        "(AC)⁺ = {A, B, C, D} ⇒ KHÔNG suy diễn được AC → GH"
      ],
      answer: 2,
      explain: "Tính từng bước: AC → có B (A→B) → có D (BC→D) → có E (D→E) → có G (AE→G) → có H (G→H) ⇒ (AC)⁺ = {A,B,C,D,E,G,H} = U! Vì GH ⊆ (AC)⁺ nên F ⊨ AC → GH (và AC còn là siêu khóa của R!)."
    },
    {
      uid: "slide:c4-bt2d",
      source: "slide",
      sourceLabel: "Slide CSDL4-1 · Tr.35 (BT 2d)",
      chapterGroup: "ch4",
      chapterLabel: "Slide Ch.4",
      type: "single",
      prompt: "[BT 2d Slide 35 Chương 4] Vẫn với R(A,B,C,D,E,G,H) và F = { A→B, BC→D, D→E, AE→G, G→H }. Bao đóng (BD)⁺ bằng bao nhiêu và BD có phải siêu khóa của R không?",
      options: [
        "(BD)⁺ = {B, D, E, G, H} ⇒ không phải siêu khóa",
        "(BD)⁺ = {A, B, C, D, E, G, H} ⇒ là siêu khóa",
        "(BD)⁺ = {B, D} ⇒ không phải siêu khóa",
        "(BD)⁺ = {B, D, E} ⇒ không phải siêu khóa"
      ],
      answer: 3,
      explain: "Từ BD chỉ kích hoạt được duy nhất D → E ⇒ (BD)⁺ = {B, D, E} (thiếu A, C, G, H) nên BD KHÔNG phải siêu khóa của R!"
    },
    {
      uid: "slide:c4-bt3",
      source: "slide",
      sourceLabel: "Slide CSDL4-1 · Tr.41 (BT 3 Tương đương)",
      chapterGroup: "ch4",
      chapterLabel: "Slide Ch.4",
      type: "multi",
      prompt: "[BT 3 Slide 41 Chương 4] Chọn TẤT CẢ các cặp tập phụ thuộc hàm TƯƠNG ĐƯƠNG nhau (F⁺ = G⁺) trong Bài tập 3:",
      options: [
        "Cặp a: F = {A→B, AB→C, D→AC, D→E} và G = {A→BC, D→AE}",
        "Cặp b: F = {A→BC, B→D} và G = {A→B, A→C, B→D, A→D}",
        "Cặp c: F = {AB→C, C→D} và G = {A→C, C→D}",
        "Không cặp nào ở trên tương đương nhau (cả a, b, c đều sai)"
      ],
      answer: [0, 1],
      explain: "Cả cặp a và cặp b đều tương đương 2 chiều! Riêng cặp c KHÔNG tương đương vì trong F, A⁺_F = {A} không chứa C ⇒ F không suy diễn được A → C ∈ G!"
    },
    {
      uid: "slide:c4-bt4",
      source: "slide",
      sourceLabel: "Slide CSDL4-1 · Tr.51 (BT 4 Fmin)",
      chapterGroup: "ch4",
      chapterLabel: "Slide Ch.4",
      type: "single",
      prompt: "[BT 4 Slide 51 Chương 4] Cho F = { AB→CD, B→D, C→E, D→EG, E→H, ACD→G }. Sau đủ 3 bước tìm phủ tối thiểu Fmin, kết quả đúng là:",
      options: [
        "{ AB→C, B→D, C→E, D→E, D→G, E→H }",
        "{ AB→C, AB→D, C→E, D→G, E→H }",
        "{ A→C, B→D, C→E, D→G, E→H, AC→G }",
        "{ AB→C, B→D, C→E, D→G, E→H, ACD→G }"
      ],
      answer: 0,
      explain: "Giải chuẩn 3 bước: B1 tách AB→C, AB→D, D→E, D→G; B2 rút AB→D thành B→D (vì B→D có sẵn) và rút ACD→G thành D→G (vì D→G có sẵn); B3 kiểm tra che từng mũi tên trong 6 cái còn lại đều không thừa ⇒ {AB→C, B→D, C→E, D→E, D→G, E→H}!"
    },
    {
      uid: "slide:c4-bt5b",
      source: "slide",
      sourceLabel: "Slide CSDL4-1 · Tr.52 (BT 5b Fmin)",
      chapterGroup: "ch4",
      chapterLabel: "Slide Ch.4",
      type: "multi",
      prompt: "[BT 5b Slide 52 Chương 4] Cho F = { A→B, B→A, A→C, B→C, C→D }. Chọn TẤT CẢ các phủ tối thiểu Fmin HỢP LỆ của F:",
      options: [
        "{ A→B, B→A, A→C, C→D }",
        "{ A→B, B→A, B→C, C→D }",
        "{ A→B, B→A, C→D }",
        "{ A→B, A→C, B→C, C→D }"
      ],
      answer: [0, 1],
      explain: "BT 5b là ví dụ kinh điển chứng minh Fmin KHÔNG duy nhất! Vì A ↔ B nên 1 trong 2 mũi tên A→C hoặc B→C bị thừa: bỏ B→C ra đáp án A; bỏ A→C ra đáp án B. (Đáp án C mất đường sang C, D mất B→A!)"
    },
    {
      uid: "slide:c4-bt6a",
      source: "slide",
      sourceLabel: "Slide CSDL4-1 · Tr.55 (BT 6a–6b)",
      chapterGroup: "ch4",
      chapterLabel: "Slide Ch.4",
      type: "single",
      prompt: "[BT 6a–6b Slide 55] Cho R(A,B,C,D,E,G) và F = { AB→C, C→D, D→B, BE→G, G→A }. Tính (AB)⁺ và cho biết AB có phải siêu khóa của R không?",
      options: [
        "(AB)⁺ = {A, B, C, D, E, G} ⇒ AB là siêu khóa",
        "(AB)⁺ = {A, B, C, D} ⇒ AB KHÔNG phải siêu khóa",
        "(AB)⁺ = {A, B, C, D, G} ⇒ AB KHÔNG phải siêu khóa",
        "(AB)⁺ = {A, B, C} ⇒ AB KHÔNG phải siêu khóa"
      ],
      answer: 1,
      explain: "Từ AB → C → D → B (vòng lặp dừng!) ⇒ (AB)⁺ = {A, B, C, D}. Vì không có E nên không kích hoạt được BE → G ⇒ thiếu E, G ⇒ AB KHÔNG phải siêu khóa!"
    },
    {
      uid: "slide:c4-bt6c",
      source: "slide",
      sourceLabel: "Slide CSDL4-1 · Tr.55 (BT 6c–6d)",
      chapterGroup: "ch4",
      chapterLabel: "Slide Ch.4",
      type: "single",
      prompt: "[BT 6c–6d Slide 55] Với R(A,B,C,D,E,G) và F = { AB→C, C→D, D→B, BE→G, G→A }, TẤT CẢ các khóa dự tuyển và tập thuộc tính KHÔNG KHÓA của R là:",
      options: [
        "Các khóa: {BE, CE, DE, EG} · Không khóa: {A}",
        "Các khóa: {AB, BE, CE} · Không khóa: {D, G}",
        "Các khóa: {BE, CE, DE} · Không khóa: {A, G}",
        "Khóa duy nhất: {BE} · Không khóa: {A, C, D, G}"
      ],
      answer: 2,
      explain: "Tập nguồn N = {E}. Ghép từng chữ: (BE)⁺ = (CE)⁺ = (DE)⁺ = U; còn (AE)⁺ = {A,E}, (EG)⁺ = {A,E,G} (bẫy kinh điển: EG KHÔNG phải khóa!). Vậy 3 khóa là BE, CE, DE ⇒ không khóa = {A, G}."
    },
    {
      uid: "slide:c4-bt7a",
      source: "slide",
      sourceLabel: "Slide CSDL4-1 · Tr.71 (BT 7 R1)",
      chapterGroup: "ch4",
      chapterLabel: "Slide Ch.4",
      type: "single",
      prompt: "[BT 7 Slide 71] Cho R1(A,B,C,D,E,G,H,I) với F1 = { AB→C, A→DE, B→G, G→H, D→I }. Khóa duy nhất và các phụ thuộc bộ phận vi phạm 2NF của R1 là:",
      options: [
        "Khóa AB; vi phạm 2NF gồm G→H và D→I (phụ thuộc bắc cầu)",
        "Khóa ABD; vi phạm 2NF chỉ có duy nhất A→DE (bỏ qua B)",
        "Khóa ABG; không có phụ thuộc bộ phận nào vào tập khóa",
        "Khóa AB; vi phạm 2NF gồm A→DE (và I) và B→G (và H)"
      ],
      answer: 3,
      explain: "Vế phải chứa {C,D,E,G,H,I} ⇒ Tập nguồn N = {A, B}. Vì (AB)⁺ = U nên AB là khóa duy nhất! Các cột D, E, I chỉ phụ thuộc phần khóa A; các cột G, H chỉ phụ thuộc phần khóa B ⇒ vi phạm 2NF!"
    },
    {
      uid: "slide:c4-bt7b",
      source: "slide",
      sourceLabel: "Slide CSDL4-1 · Tr.71 (BT 7 R2)",
      chapterGroup: "ch4",
      chapterLabel: "Slide Ch.4",
      type: "single",
      prompt: "[BT 7 Slide 71] Cho R2(A,B,C,D,E,G,H) với F2 = { ABC→D, AB→E, E→G, C→H, ABC→G }. Tập khóa dự tuyển của R2 là:",
      options: [
        "Khóa duy nhất ABC (A, B, C đều là tập nguồn)",
        "Hai khóa dự tuyển là AB và ABC (vì C thừa)",
        "Khóa duy nhất AB (vì C suy diễn được từ AB)",
        "Ba khóa dự tuyển phân biệt là AB, AC và BC"
      ],
      answer: 0,
      explain: "Vế phải của F2 chỉ gồm {D, E, G, H} ⇒ tập nguồn N = {A, B, C}. Tính (ABC)⁺ = {A,B,C,D,E,G,H} = U ⇒ ABC là khóa DUY NHẤT! (AB→E, E→G và C→H là các phần vi phạm 2NF)."
    },
    {
      uid: "slide:c4-bt8a",
      source: "slide",
      sourceLabel: "Slide CSDL4-1 · Tr.72 (BT 8 DANGKY)",
      chapterGroup: "ch4",
      chapterLabel: "Slide Ch.4",
      type: "single",
      prompt: "[BT 8 Slide 72] Cho DANGKY(MaSV, TenSV, Lop, MaHP, TenHP, SoTC, MaGV, Diem) với F = { MaSV→TenSV,Lop ; MaHP→TenHP,SoTC,MaGV ; MaSV,MaHP→Diem }. Phân rã chuẩn về 2NF thu được các bảng nào?",
      options: [
        "2 bảng: SV_HP(MaSV, MaHP, Diem) và THONGTIN(MaSV, TenSV, Lop, MaHP, TenHP, SoTC, MaGV)",
        "3 bảng: SV(MaSV, TenSV, Lop), HP(MaHP, TenHP, SoTC, MaGV), KQ(MaSV, MaHP, Diem)",
        "4 bảng: tách riêng thêm bảng LOP(Lop) và bảng SOTC(SoTC)",
        "Không cần tách vì DANGKY đã sẵn đạt chuẩn 2NF rồi"
      ],
      answer: 1,
      explain: "Khóa là (MaSV, MaHP). Tách 2 phần phụ thuộc bộ phận: SV(MaSV, TenSV, Lop) và HP(MaHP, TenHP, SoTC, MaGV), giữ lại KQ(MaSV, MaHP, Diem) ⇒ 3 bảng gọn đẹp đạt luôn 3NF & BCNF!"
    },
    {
      uid: "slide:c4-bt9a",
      source: "slide",
      sourceLabel: "Slide CSDL4-1 · Tr.73 (BT 9 R1)",
      chapterGroup: "ch4",
      chapterLabel: "Slide Ch.4",
      type: "single",
      prompt: "[BT 9 Slide 73] Cho R1(A,B,C,D,E,G,H) với F1 = { A→B, C→D, AC→E, E→G, B→H }. Khóa của R1 và số bảng sau khi tách về 2NF là:",
      options: [
        "Khóa A; bảng đã đạt 2NF sẵn (1 bảng)",
        "Khóa ACE; tách về 2NF thành 2 bảng",
        "Khóa AC; tách về 2NF thành 3 bảng: (A,B,H), (C,D), (A,C,E,G)",
        "Khóa AC; tách về 2NF thành 4 bảng: (A,B), (B,H), (C,D), (A,C,E)"
      ],
      answer: 2,
      explain: "Tập nguồn N = {A, C}, (AC)⁺ = U ⇒ khóa duy nhất AC. Ở bước 2NF, ta gom theo phần khóa A⁺={A,B,H} và C⁺={C,D}, phần còn lại (A,C,E,G) ⇒ đúng 3 bảng! (Lưu ý B→H và E→G là bắc cầu nên chỉ tách tiếp ở bước 3NF!)."
    },
    {
      uid: "slide:c4-bt9b",
      source: "slide",
      sourceLabel: "Slide CSDL4-1 · Tr.73 (BT 9 R2)",
      chapterGroup: "ch4",
      chapterLabel: "Slide Ch.4",
      type: "single",
      prompt: "[BT 9 Slide 73] Cho R2(A,B,C,D,E,G) với F2 = { AB→CDE, E→A, B→G, C→D }. R2 có TẤT CẢ bao nhiêu khóa dự tuyển và đâu là PTH vi phạm 2NF?",
      options: [
        "1 khóa duy nhất AB; vi phạm 2NF là C→D",
        "2 khóa là AB và BC; vi phạm 2NF là E→A",
        "3 khóa là AB, BE và CE; không vi phạm 2NF",
        "2 khóa là AB và BE; vi phạm 2NF là B→G"
      ],
      answer: 3,
      explain: "Tập nguồn N = {B}. Thử ghép 1 chữ: (AB)⁺ = U ✓, (BE)⁺ = U (vì E→A nên có AB!) ✓; còn BC, BD, BG đều thiếu A/E. Vậy có 2 khóa AB, BE; B là tập con thực sự của khóa mà B→G (G không khóa) ⇒ B→G vi phạm 2NF!"
    },
    {
      uid: "slide:c4-bt10",
      source: "slide",
      sourceLabel: "Slide CSDL4-1 · Tr.80 (BT 10 R1)",
      chapterGroup: "ch4",
      chapterLabel: "Slide Ch.4",
      type: "single",
      prompt: "[BT 10 Slide 80] Cho R1(A,B,C,D,E,G,H,I,J) với F1 = { AB→C, A→DE, B→G, G→H, D→IJ }. Khi chuẩn hóa hoàn chỉnh R1 về dạng chuẩn 3NF, ta thu được các quan hệ nào?",
      options: [
        "5 bảng: (A,B,C), (A,D,E), (B,G), (G,H), (D,I,J)",
        "3 bảng: (A,B,C), (A,D,E,I,J), (B,G,H) (dừng ở 2NF)",
        "4 bảng: (A,B,C), (A,D,E,I,J), (B,G), (G,H) (giữ D→IJ)",
        "4 bảng: (A,B,C,G), (A,D,E), (G,H), (D,I,J) (giữ G)"
      ],
      answer: 0,
      explain: "Lên 2NF tách thành 3 bảng: (A,B,C), (A,D,E,I,J) và (B,G,H). Tiếp tục lên 3NF, tách tiếp 2 bắc cầu D→IJ và G→H ⇒ thu đủ 5 bảng: (A,B,C), (A,D,E), (D,I,J), (B,G), (G,H)!"
    },
    {
      uid: "slide:c4-bt11a",
      source: "slide",
      sourceLabel: "Slide CSDL4-1 · Tr.81 (BT 11 R)",
      chapterGroup: "ch4",
      chapterLabel: "Slide Ch.4",
      type: "single",
      prompt: "[BT 11 Slide 81] Cho R(A,B,C,D,E,G,H,I,J) với F = { AB→C, BD→E, AD→G, A→H, G→IJ }. Khóa dự tuyển của R và phụ thuộc bắc cầu cần tách khi lên 3NF là:",
      options: [
        "Khóa AB; phụ thuộc bắc cầu cần tách là AD→G",
        "Khóa ABD; phụ thuộc bắc cầu cần tách là G→IJ",
        "Khóa AD; phụ thuộc bắc cầu cần tách là BD→E",
        "Khóa ABDG; không có phụ thuộc bắc cầu nào cả"
      ],
      answer: 1,
      explain: "Các cột không ở vế phải là {A, B, D} = tập nguồn N. Tính (ABD)⁺ = U ⇒ khóa duy nhất ABD! Tách 2NF ra (A,B,D), (A,B,C), (B,D,E), (A,H), (A,D,G,I,J); lên 3NF tách tiếp bắc cầu G→IJ khỏi (A,D,G,I,J)!"
    },
    {
      uid: "slide:c4-bt11b",
      source: "slide",
      sourceLabel: "Slide CSDL4-1 · Tr.81 (BT 11 PHANCONG)",
      chapterGroup: "ch4",
      chapterLabel: "Slide Ch.4",
      type: "single",
      prompt: "[BT 11 Slide 81] Cho PHANCONG(MaNV, TenNV, MaPB, TenPB, MaDA, TenDA, SoGio) với F = { MaNV→TenNV,MaPB ; MaPB→TenPB ; MaDA→TenDA ; MaNV,MaDA→SoGio }. Sau khi tách từ 1NF → 2NF → 3NF, ta thu được tổng cộng mấy bảng?",
      options: [
        "2 bảng (chỉ cần tách NHANVIEN và DEAN thành hai bảng)",
        "3 bảng (dừng ở 2NF: NV_PB, DA và PC vì hết bắc cầu)",
        "4 bảng (tách 2NF rồi tách tiếp MaPB→TenPB thành 4 bảng)",
        "5 bảng (tách thêm bảng TENNV và bảng TENDA riêng biệt)"
      ],
      answer: 2,
      explain: "Lên 2NF ra 3 bảng: NV_PB(MaNV,TenNV,MaPB,TenPB), DA(MaDA,TenDA), PC(MaNV,MaDA,SoGio). Lên 3NF tách tiếp bắc cầu MaPB→TenPB khỏi NV_PB ⇒ tổng đúng 4 bảng đạt BCNF!"
    },
    {
      uid: "slide:c4-bt12a",
      source: "slide",
      sourceLabel: "Slide CSDL4-1 · Tr.87 (BT 12 R1)",
      chapterGroup: "ch4",
      chapterLabel: "Slide Ch.4",
      type: "single",
      prompt: "[BT 12 Slide 87] Cho R1(A,B,C,D,E,G,H) ở 1NF với F1 = { AB→CDEGH, A→DE, E→G }. Dạng chuẩn CAO NHẤT mà R1 đạt được là gì?",
      options: [
        "Đạt 2NF (chỉ vi phạm 3NF do bắc cầu E→G)",
        "Đạt 3NF (chỉ vi phạm BCNF ở vế trái A)",
        "Đạt chuẩn cao nhất BCNF (mọi khóa đều đủ)",
        "Chỉ đạt 1NF (vi phạm 2NF do A→DE)"
      ],
      answer: 3,
      explain: "Khóa duy nhất là AB. Vì A là tập con thực sự của khóa AB mà A → D, E (thuộc tính không khóa) nên R1 hỏng ngay từ 2NF ⇒ dạng chuẩn cao nhất chỉ là 1NF!"
    },
    {
      uid: "slide:c4-bt12b",
      source: "slide",
      sourceLabel: "Slide CSDL4-1 · Tr.87 (BT 12 R2)",
      chapterGroup: "ch4",
      chapterLabel: "Slide Ch.4",
      type: "single",
      prompt: "[BT 12 Slide 87] Cho R2(A,B,C,D,E) ở 1NF với F2 = { AB→CDE, C→D }. Dạng chuẩn CAO NHẤT mà R2 đạt được và cách tách lên 3NF/BCNF là:",
      options: [
        "Đạt 2NF (hỏng 3NF do C→D); tách thành R21(C,D) và R22(A,B,C,E)",
        "Chỉ đạt 1NF (hỏng 2NF do C→D); tách thành R21(C,D) và R22(A,B,E)",
        "Đạt 3NF (hỏng BCNF do C→D); không cần tách nữa",
        "Đạt chuẩn BCNF ngay vì chỉ có một khóa duy nhất AB"
      ],
      answer: 0,
      explain: "Khóa duy nhất là AB. Không có PTH nào có vế trái là A hay B ⇒ ĐẠT 2NF! Nhưng C→D (không khóa → không khóa) vi phạm 3NF ⇒ tách thành R21(C, D) và R22(A, B, C, E) (giữ lại C làm FK!) là đạt luôn BCNF!"
    },
    {
      uid: "slide:c4-bt13",
      source: "slide",
      sourceLabel: "Slide CSDL4-1 · Tr.88 (BT 13 BCNF)",
      chapterGroup: "ch4",
      chapterLabel: "Slide Ch.4",
      type: "single",
      prompt: "[BT 13 Slide 88] Cho R(A,B,C,D,E) với F = { AB→CDE, E→B }. Đã biết R có 2 khóa AB, AE và ĐẠT 3NF nhưng KHÔNG đạt BCNF (vì E→B). Khi tách R về BCNF ta thu được 2 bảng nào?",
      options: [
        "R1(A, B) và R2(A, C, D, E)",
        "R1(E, B) và R2(A, C, D, E)",
        "R1(E, B) và R2(A, B, C, D)",
        "R1(A, E) và R2(B, C, D, E)"
      ],
      answer: 1,
      explain: "Quy tắc tách BCNF với PTH vi phạm X → Y (ở đây E → B): tạo R1(X, Y) = R1(E, B), và bảng còn lại R2 = R − Y = R2(A, C, D, E) (bỏ B, GIỮ LẠI E làm cầu nối để nối không mất thông tin!)."
    }
  ];

  window.SLIDE_CODE_EXERCISES = SLIDE_CODE_EXERCISES;
  window.SLIDE_MCQ_EXERCISES = SLIDE_MCQ_EXERCISES;
})();
