/* ============================================================================
   BỘ CSDL MẪU THỰC THI THẬT CHO 48 CÂU TỰ LUẬN (6 LƯỢC ĐỒ ĐSQH + 3 LƯỢC ĐỒ SQL)
   Thiết kế có chủ đích các trường hợp biên: NULL, đồng hạng, chia sai cột,
   giao trùng biến, LEFT JOIN lọc nhầm WHERE, NOT IN dính NULL, thiếu DISTINCT...
   ============================================================================ */

(function () {
  "use strict";

  // ==========================================================================
  // 1. 6 LƯỢC ĐỒ ĐẠI SỐ QUAN HỆ (ĐỀ 1 .. ĐỀ 6)
  // ==========================================================================

  const ra_congty = {
    DONVI: {
      cols: ["MADV", "TENDV", "MANQL"],
      rows: [
        [1, "Kinh doanh", "NV1"],
        [4, "Hành chính", "NV3"],
        [5, "Nghiên cứu", "NV4"]
      ]
    },
    NHANVIEN: {
      cols: ["MANV", "HONV", "TENNV", "NS", "GT", "DCHI", "LUONG", "MANGS", "MADV"],
      rows: [
        // DV 1 avg = (30 + 26) / 2 = 28 (> cty avg 20)
        ["NV1", "Nguyễn", "An", "1990-01-10", "Nam", "Hà Nội", 30, null, 1],
        ["NV2", "Trần", "Bình", "1992-05-12", "Nam", "Hải Phòng", 26, "NV1", 1],
        // DV 4 avg = (12 + 12) / 2 = 12 (< cty avg 20)
        ["NV3", "Lê", "Chi", "1994-03-20", "Nữ", "Đà Nẵng", 12, "NV1", 4],
        ["NV4", "Phạm", "Dũng", "1988-09-01", "Nam", "Huế", 12, "NV3", 4],
        // DV 5 avg = (22 + 18) / 2 = 20 (= cty avg 20 -> catches >= vs >!)
        ["NV5", "Hoàng", "Hà", "1995-11-15", "Nữ", "Hà Nội", 22, "NV1", 5],
        ["NV6", "Vũ", "Lan", "1996-07-07", "Nữ", "Nam Định", 18, "NV5", 5]
      ]
    },
    DEAN: {
      cols: ["MADA", "TENDA", "DD_DA", "MADV", "NGAY_BD"],
      rows: [
        ["DA1", "AI Lab", "Hà Nội", 5, "2024-01-01"],
        ["DA2", "BigData", "Hà Nội", 5, "2024-02-01"],
        ["DA3", "Marketing", "TP.HCM", 1, "2024-03-01"]
      ]
    },
    THANNHAN: {
      cols: ["MANV", "TEN_TN", "NS", "GT", "QUANHE"],
      rows: [
        ["NV1", "Bé Bi", "2018-01-01", "Nam", "Con"],
        ["NV1", "Mai", "1991-02-02", "Nữ", "Vợ"],
        ["NV3", "Nam", "2020-05-05", "Nam", "Con"],
        ["NV5", "Minh", "2019-08-08", "Nam", "Con"]
      ]
    },
    NV_DEAN: {
      cols: ["MANV", "MADA", "SOGIO"],
      rows: [
        // NV1 does ALL unit-5 projects (DA1, DA2) with DIFFERENT SOGIO -> catches raw NV_DEAN ÷ DA_5!
        ["NV1", "DA1", 10],
        ["NV1", "DA2", 25],
        // NV2 only does DA1 (not DA2) -> catches join instead of division!
        ["NV2", "DA1", 15],
        // NV5 does DA1, DA2, DA3 with different SOGIO -> qualifies d1-ra3!
        ["NV5", "DA1", 12],
        ["NV5", "DA2", 18],
        ["NV5", "DA3", 8],
        // NV6 only does DA3 (unit 1)
        ["NV6", "DA3", 20]
      ]
    },
    DONVI_DD: {
      cols: ["MADV", "DD"],
      rows: [
        [1, "Hà Nội"],
        [4, "Đà Nẵng"],
        [5, "Hà Nội"]
      ]
    }
  };

  const ra_daotao = {
    SINHVIEN: {
      cols: ["Masv", "Ho", "Dem", "Ten", "Ngaysinh"],
      rows: [
        ["SV01", "Nguyễn", "Văn", "An", "2005-01-10"],
        ["SV02", "Trần", "Thị", "Bình", "2005-02-14"],
        ["SV03", "Lê", "Minh", "Chi", "2005-03-20"],
        ["SV04", "Phạm", "Quốc", "Dũng", "2005-04-05"],
        ["SV05", "Hoàng", "Thị", "Hoa", "2005-05-12"]
      ]
    },
    LOP: {
      cols: ["Malop", "Tenlop", "Giaovien"],
      rows: [
        ["L01", "Cơ sở dữ liệu", "Lê Đức Hòa"],
        ["L02", "Cấu trúc dữ liệu", "Lê Đức Hòa"],
        ["L03", "Mạng máy tính", "Nguyễn Văn Nam"]
      ]
    },
    SV_LOP: {
      cols: ["Masv", "Malop", "Diem"],
      rows: [
        // SV01: L01 (8), L02 (10) -> both L01 & L02, ALL Hòa's classes (diff scores!), no fail, AVG=9.0 (HIGHEST!)
        ["SV01", "L01", 8],
        ["SV01", "L02", 10],
        // SV02: L01 (8), L03 (4) -> ONLY L01 (catches SV_L01 ∩ SV_L01!), has 1 pass & 1 fail (catches σ(Diem>=5)!)
        ["SV02", "L01", 8],
        ["SV02", "L03", 4],
        // SV03: L02 (5), L03 (NULL) -> ONLY L02 (catches SV_L02 ∩ SV_L02!), Diem=5 boundary + NULL (no fail!)
        ["SV03", "L02", 5],
        ["SV03", "L03", null],
        // SV04: L03 (3) -> fails (<5), neither L01 nor L02
        ["SV04", "L03", 3],
        // SV05: L01 (7), L02 (7), L03 (7) -> both L01 & L02, ALL Hòa's classes, SUM=21 > SV01's 18, AVG=7.0 (< 9.0 -> catches SUM vs AVG!)
        ["SV05", "L01", 7],
        ["SV05", "L02", 7],
        ["SV05", "L03", 7]
      ]
    }
  };

  const ra_thuvien = {
    THELOAI: {
      cols: ["MaTL", "TenTL"],
      rows: [
        ["TL1", "Khoa học máy tính"],
        ["TL2", "Văn học"]
      ]
    },
    SACH: {
      cols: ["MaSach", "TenSach", "TacGia", "NamXB", "MaTL"],
      rows: [
        ["S1", "CSDL Căn bản", "Nguyễn Văn A", 2020, "TL1"], // boundary 2020 (>= 2020 ✓, > 2020 ✗)
        ["S2", "Thuật toán", "Trần Thị B", 2022, "TL1"],
        ["S3", "Lập trình C", "Lê Văn C", 2019, "TL1"],       // < 2020 excluded
        ["S4", "Mắt biếc", "Nguyễn Nhật Ánh", 2021, "TL2"],
        ["S5", "Cho tôi xin một vé", "Nguyễn Nhật Ánh", 2023, "TL2"]
      ]
    },
    BANDOC: {
      cols: ["SoThe", "HoTen", "Khoa"],
      rows: [
        ["BD1", "Nguyễn An", "CNTT"],
        ["BD2", "Trần Bình", "CNTT"],
        ["BD3", "Lê Chi", "CNTT"],      // CNTT, NEVER borrowed!
        ["BD4", "Phạm Dũng", "Vật lý"], // NOT CNTT, NEVER borrowed (catches forgetting Khoa='CNTT')!
        ["BD5", "Hoàng Hà", "CNTT"]     // CNTT, NEVER borrowed!
      ]
    },
    MUON: {
      cols: ["SoThe", "MaSach", "NgayMuon", "NgayTra"],
      rows: [
        // BD1 borrowed ALL NNA books (S4, S5) on different dates (catches raw MUON ÷ SACH_NNA!)
        ["BD1", "S4", "2025-01-01", "2025-01-10"],
        ["BD1", "S5", "2025-02-01", null],
        ["BD1", "S1", "2025-03-01", "2025-03-10"],
        // BD2 borrowed only S4 (not S5), plus S1 & S2
        ["BD2", "S4", "2025-01-05", "2025-01-15"],
        ["BD2", "S1", "2025-02-10", "2025-02-20"],
        ["BD2", "S2", "2025-03-15", null],
        // Extra borrow so S1 (3 times) and S4 (3 times) are TIED for most borrowed!
        ["BD1", "S1", "2025-04-01", "2025-04-09"],
        ["BD2", "S4", "2025-04-02", "2025-04-12"]
      ]
    }
  };

  const ra_cungcap = {
    NCC: {
      cols: ["MaNCC", "TenNCC", "ThanhPho"],
      rows: [
        // NCC1 is in Đà Nẵng supplying DA01 in Hà Nội -> catches natural join NCC * DEAN colliding on ThanhPho!
        ["NCC1", "Công ty Sao Mai", "Đà Nẵng"],
        ["NCC2", "Công ty Hải Âu", "Hà Nội"],
        ["NCC3", "Công ty Phương Nam", "TP.HCM"]
      ]
    },
    THIETBI: {
      cols: ["MaTB", "TenTB", "Mau", "DonGia"],
      rows: [
        ["TB1", "Cảm biến nhiệt", "Đỏ", 50],
        ["TB2", "Bộ điều khiển", "Đỏ", 120],
        ["TB3", "Cáp quang", "Xanh", 30]
      ]
    },
    DEAN: {
      cols: ["MaDA", "TenDA", "ThanhPho"],
      rows: [
        ["DA01", "Nhà máy thông minh", "Hà Nội"],
        ["DA02", "Cảng tự động", "TP.HCM"]
      ]
    },
    CUNGCAP: {
      cols: ["MaNCC", "MaTB", "MaDA", "SoLuong"],
      rows: [
        // NCC1: TB1 & TB2 (all Đỏ!) for DA01 with diff SoLuong (200, 150) + TB3 (Xanh) for DA02 (300) -> total=650 > 500
        ["NCC1", "TB1", "DA01", 200],
        ["NCC1", "TB2", "DA01", 150],
        ["NCC1", "TB3", "DA02", 300],
        // NCC2: TB1 for DA01 (100 -> catches >= 100 vs > 100!), TB2 for DA02 (400) -> total=500 (catches >= 500 vs > 500!), supplied Đỏ only (not Xanh), TB2 is for DA02 not DA01 (catches forgetting σ(MaDA='DA01')!)
        ["NCC2", "TB1", "DA01", 100],
        ["NCC2", "TB2", "DA02", 400],
        // NCC3: TB3 (Xanh) for DA01 (120 > 100!) -> total=120; only Xanh (not Đỏ)
        ["NCC3", "TB3", "DA01", 120]
      ]
    }
  };

  const ra_doitau = {
    LOAI_TAU: {
      cols: ["Loai", "TrongTai", "ThanTau"],
      rows: [
        ["L1", 60000, "Thép"], // qualifies (>50000 & Thép)
        ["L2", 50000, "Thép"], // boundary (=50000 -> catches >= vs >!)
        ["L3", 70000, "Gỗ"]    // wrong hull material
      ]
    },
    TAU: {
      cols: ["TenTau", "ChuTau", "Loai"],
      rows: [
        ["Hải âu", "Vinalines", "L1"],
        ["Sóng Xanh", "Gemadept", "L2"],
        ["Sao Biển", "PVTrans", "L1"], // NEVER visited any port -> catches inner join vs ⟕ in d5-ra2!
        ["Bình Minh", "SaigonShip", "L3"]
      ]
    },
    CANG: {
      cols: ["TenCang", "QuocGia", "Bien"],
      rows: [
        ["Hải Phòng", "Việt Nam", "Biển Đông"],
        ["Cát Lái", "Việt Nam", "Biển Đông"],
        ["Yokohama", "Nhật Bản", "Thái Bình Dương"],
        ["Osaka", "Nhật Bản", "Thái Bình Dương"]
      ]
    },
    GHE_CANG: {
      cols: ["TenTau", "TenCang", "NgayDen", "NgayDi"],
      rows: [
        // Hải âu visited ALL VN ports on different dates (catches raw GHE_CANG ÷ CangVN!) AND never visited Japan
        ["Hải âu", "Hải Phòng", "2025-01-01", "2025-01-03"],
        ["Hải âu", "Cát Lái", "2025-02-05", "2025-02-07"],
        // Sóng Xanh visited 1 VN port + 1 Japan port
        ["Sóng Xanh", "Hải Phòng", "2025-01-10", "2025-01-12"],
        ["Sóng Xanh", "Yokohama", "2025-03-01", "2025-03-04"],
        // Bình Minh visited Japan port only
        ["Bình Minh", "Osaka", "2025-04-01", "2025-04-02"]
      ]
    }
  };

  const ra_tuyensinh = {
    PHONG: {
      cols: ["MaPhong", "DiaDiem", "SoLuong"],
      rows: [
        ["P101", "Nhà G2 - UET", 30],
        ["P102", "Nhà E3 - UET", 25],
        ["P103", "Nhà GĐ2 - UET", 20]
      ]
    },
    THISINH: {
      cols: ["SBD", "Ho", "Ten", "NgaySinh", "MaPhong"],
      rows: [
        ["TS01", "Nguyễn", "An", "2007-01-01", "P101"],
        ["TS02", "Trần", "Bình", "2007-02-02", "P101"],
        ["TS03", "Lê", "Chi", "2007-03-03", "P102"],
        ["TS04", "Phạm", "Dũng", "2007-04-04", "P103"]
      ]
    },
    MONTHI: {
      cols: ["MaMon", "TenMon", "ThoiGian"],
      rows: [
        ["M1", "CSDL", 90],  // boundary 90 (>= 90 ✓, > 90 ✗)
        ["M2", "TRR", 120],
        ["M3", "Tin học", 60]
      ]
    },
    TS_DIEM: {
      cols: ["SBD", "MaMon", "Diem"],
      rows: [
        // P101: TS01 took M1(8.0 boundary!), M2(9.0) -> ALL >=90 subjects with diff Diem; TS02 took M1(9.0) ONLY (CSDL without TRR!) -> P101 avg = (8+9+9)/3 = 8.667
        ["TS01", "M1", 8],
        ["TS01", "M2", 9],
        ["TS02", "M1", 9],
        // P102: TS03 took M1(7.5 < 8), M2(9.5), M3(10) -> ALL >=90 subjects too! P102 avg = 27/3 = 9.0 (HIGHEST! While SUM P102=27 vs P101=26)
        ["TS03", "M1", 7.5],
        ["TS03", "M2", 9.5],
        ["TS03", "M3", 10],
        // P103: TS04 took M2(6.0) only (TRR without CSDL) -> P103 avg = 6.0
        ["TS04", "M2", 6]
      ]
    }
  };

  // ==========================================================================
  // 2. 3 LƯỢC ĐỒ SQL (classicmodels, bikestore, benhvien)
  // ==========================================================================

  function buildClassicModels() {
    const offices = {
      cols: ["officeCode", "city", "phone", "state", "country", "territory"],
      rows: [
        ["1", "San Francisco", "+1 650", "CA", "USA", "NA"],
        ["4", "Paris", "+33 14", null, "France", "EMEA"]
      ]
    };

    const employees = {
      cols: ["employeeNumber", "lastName", "firstName", "email", "officeCode", "reportsTo", "jobTitle"],
      rows: [
        [1002, "Murphy", "Diane", "dmurphy@cm.com", "1", null, "President"],     // reportsTo = NULL! (Catches NOT IN NULL trap!)
        [1056, "Patterson", "Mary", "mpat@cm.com", "1", 1002, "VP Sales"],
        [1101, "Bondur", "Gerard", "gbondur@cm.com", "4", 1056, "Sales Rep"],   // manages nobody
        [1102, "Bow", "Anthony", "abow@cm.com", "1", 1056, "Sales Rep"],        // manages nobody
        [1103, "Jennings", "Leslie", "ljen@cm.com", "1", 1056, "Sales Rep"]     // manages nobody
      ]
    };

    const customers = {
      cols: ["customerNumber", "customerName", "contactLastName", "contactFirstName", "phone", "addressLine1", "addressLine2", "city", "state", "country", "salesRepEmployeeNumber", "creditLimit"],
      rows: [
        [101, "Alpha Motors", "Smith", "John", "111", "1 Main", null, "NYC", "NY", "USA", 1102, 50000],
        [102, "Beta Wheels", "Doe", "Jane", "222", "2 Oak", "Apt 2", "LA", "CA", "USA", 1102, 60000],
        [103, "Paris Classic", "Dupont", "Luc", "333", "3 Rue", null, "Paris", null, "France", 1101, 70000],
        [104, "Tokyo Speed", "Sato", "Ken", "444", "4 Ginza", null, "Tokyo", null, "Japan", 1103, 80000],
        [105, "Hanoi Auto", "Nguyen", "An", "555", "5 Xuan Thuy", null, "Hanoi", null, "Vietnam", 1101, 40000]
      ]
    };

    // Products across 3 productLines:
    // Classic Cars: AVG(MSRP) = (160+160+100)/3 = 140
    //   P1: buyPrice=50 (<140 ✓), appears in 26 orders (>25 ✓), priceEach=95 (diff=45 >30 ✓) -> QUALIFIES d5-sql4!
    //   P2: buyPrice=50 (<140 ✓), appears in 25 orders (=25 ✗ catches >=25 vs >25!), priceEach=95
    //   P3: buyPrice=145 (>=140 ✗ catches cond 3!), appears in 26 orders, priceEach=185 (diff=40)
    // Motorcycles: AVG(MSRP) = (120+80)/2 = 100
    //   P4: buyPrice=40 (<100 ✓), appears in 26 orders, priceEach=65 (diff=25 <=30 ✗ catches cond 2!)
    //   P5: sold ONLY in 2003 (qty2004=0 -> catches HAVING qty2004 > 0 in d5-sql3!)
    // Trucks:
    //   P6: low sales
    const products = {
      cols: ["productCode", "productName", "productLine", "quantityInStock", "buyPrice", "MSRP"],
      rows: [
        ["P1", "1969 Mustang", "Classic Cars", 800, 50, 160],
        ["P2", "1957 Chevy", "Classic Cars", 300, 50, 160],
        ["P3", "1970 Ferrari", "Classic Cars", 400, 145, 100],
        ["P4", "Harley Sport", "Motorcycles", 700, 40, 120],
        ["P5", "Ducati 2003", "Motorcycles", 200, 35, 80],
        ["P6", "Volvo Truck", "Trucks", 500, 60, 110]
      ]
    };

    // Build 34 realistic orders across 2003, 2004, 2005:
    // Countries order counts: USA = 12 (>10), France = 11 (>10), Japan = 10 (=10 boundary!), Vietnam = 2 (<10) => total 35 orders!
    const ordersRows = [];
    const odRows = [];

    // Helper to add order
    function addOrd(num, date, req, ship, status, cust) {
      ordersRows.push([num, date, req, ship, status, cust]);
    }

    // 1..12: USA (cust 101 & 102) -> 11 orders (>10)
    // Include Q1 2004 with shippedDate=NULL (orders 1001, 1002 -> d1-sql1!) and Q1 2004 shipped (1003) and Q2 2004 unshipped (1004)
    addOrd(1001, "2004-03-10", "2004-03-20", null, "In Process", 101);       // Q1 2004, NULL (later date to test ORDER BY ASC!)
    addOrd(1002, "2004-01-15", "2004-01-25", null, "On Hold", 102);          // Q1 2004, NULL (earlier date!)
    addOrd(1003, "2004-02-12", "2004-02-20", "2004-02-15", "Shipped", 101);  // Q1 2004, shipped (excluded from d1-sql1)
    addOrd(1004, "2004-04-05", "2004-04-15", null, "In Process", 101);       // Q2 2004, NULL (excluded from d1-sql1)
    addOrd(1005, "2003-06-10", "2003-06-20", "2003-06-15", "Shipped", 101);
    addOrd(1006, "2003-08-12", "2003-08-22", "2003-08-18", "Shipped", 102);
    addOrd(1007, "2004-07-01", "2004-07-10", "2004-07-05", "Shipped", 101);
    addOrd(1008, "2004-09-01", "2004-09-10", "2004-09-05", "Shipped", 102);
    addOrd(1009, "2005-01-10", "2005-01-20", "2005-01-14", "Shipped", 101);  // 2005 M1 Shipped
    addOrd(1010, "2005-01-20", "2005-01-30", null, "Cancelled", 102);        // 2005 M1 Cancelled
    addOrd(1011, "2005-02-05", "2005-02-15", "2005-02-10", "Shipped", 101);  // 2005 M2 Shipped

    // 12..23: France (12 orders > USA's 11 -> tests ORDER BY DESC since USA appears before France in customers!, cust 103)
    addOrd(1012, "2005-05-10", "2005-05-20", "2005-05-12", "Shipped", 103);  // Latest month 2005-05 (#1)
    addOrd(1013, "2005-05-25", "2005-06-05", null, "In Process", 103);       // Latest month 2005-05 (#2 -> catches exact date MAX vs whole month!)
    addOrd(1014, "2005-02-18", "2005-02-28", null, "Cancelled", 103);        // 2005 M2 Cancelled
    addOrd(1015, "2005-02-22", "2005-03-02", null, "In Process", 103);       // 2005 M2 In Process (catches COUNT(IF)!)
    for (let k = 1016; k <= 1023; k++) {
      const yr = k <= 1018 ? "2003" : "2004";
      const mo = String((k % 6) + 5).padStart(2, "0");
      addOrd(k, `${yr}-${mo}-10`, `${yr}-${mo}-20`, `${yr}-${mo}-14`, "Shipped", 103);
    }

    // 24..33: Japan (10 orders EXACTLY -> catches >= 10 vs > 10 in d1-sql2!, cust 104)
    for (let k = 1024; k <= 1033; k++) {
      const yr = k <= 1027 ? "2003" : "2004";
      const mo = String((k % 6) + 5).padStart(2, "0");
      addOrd(k, `${yr}-${mo}-12`, `${yr}-${mo}-22`, `${yr}-${mo}-16`, "Shipped", 104);
    }

    // 34..35: Vietnam (2 orders, cust 105)
    addOrd(1034, "2003-11-05", "2003-11-15", "2003-11-10", "Shipped", 105);
    addOrd(1035, "2004-11-05", "2004-11-15", "2004-11-10", "Shipped", 105);

    // Orderdetails:
    // Give P1, P3, P4 entries in 26 orders (1001..1026), P2 in 25 orders (1001..1025)!
    // Adjust quantities so Classic Cars total qty == Motorcycles total qty (TIED MAX for d3-sql4 -> catches LIMIT 1!)
    // Let's track exact totals:
    // Classic Cars:
    //   P1: 26 orders * qty 10 = 260 (priceEach 95; except order 1001 priceEach 130 & 1003 priceEach 125 so cust 101 has 2 items above own avg -> tests DISTINCT in d5-sql2!)
    //   P2: 25 orders * qty 4 = 100 (priceEach 95)
    //   P3: 26 orders * qty 2 = 52 (priceEach 185)
    //   Classic Cars TOTAL = 260 + 100 + 52 = 412
    // Motorcycles:
    //   P4: 26 orders * qty 15 = 390 (priceEach 65)
    //   P5: only 2003 orders (1005, 1006 -> qty 11 each = 22) (priceEach 70)
    //   Motorcycles TOTAL = 390 + 22 = 412 (EXACT TIE WITH CLASSIC CARS!!)
    // Trucks:
    //   P6: orders 1034 (2003, qty 20, priceEach 90) and 1035 (2004, qty 10, priceEach 90) => TOTAL = 30
    for (let k = 1001; k <= 1026; k++) {
      const p1Price = k === 1001 ? 130 : (k === 1003 ? 125 : 95);
      odRows.push([k, "P1", 10, p1Price]);
      if (k <= 1025) odRows.push([k, "P2", 4, 95]);
      odRows.push([k, "P3", 2, 185]);
      odRows.push([k, "P4", 15, 65]);
    }
    odRows.push([1005, "P5", 11, 70]);
    odRows.push([1006, "P5", 11, 70]);
    // Give 1027..1033 small orders for P6 (1 each -> Trucks total = 37, still << 412)
    for (let k = 1027; k <= 1033; k++) {
      odRows.push([k, "P6", 1, 90]);
    }
    odRows.push([1034, "P6", 20, 90]);
    odRows.push([1035, "P6", 10, 90]);

    // Payments:
    // Cust 101: bought a lot, paid only 5000 -> owes > 0
    // Cust 102: paid 100000 -> owes <= 0 (excluded from d3-sql3)
    // Cust 103: paid 10000 -> owes > 0
    // Cust 104: NO payment row at all! -> tests IFNULL(tra.tongTra, 0) in d3-sql3!
    // Cust 105: paid 2700 (exact total = 30*90 = 2700) -> owes 0 (excluded from d3-sql3)
    const payments = {
      cols: ["customerNumber", "checkNumber", "paymentDate", "amount"],
      rows: [
        [101, "CHK1", "2004-05-01", 5000],
        [102, "CHK2", "2004-06-01", 100000],
        [103, "CHK3", "2004-07-01", 10000],
        [105, "CHK5", "2004-12-01", 2700]
      ]
    };

    return {
      offices,
      employees,
      customers,
      products,
      orders: { cols: ["orderNumber", "orderDate", "requiredDate", "shippedDate", "status", "customerNumber"], rows: ordersRows },
      orderdetails: { cols: ["orderNumber", "productCode", "quantityOrdered", "priceEach"], rows: odRows },
      payments
    };
  }

  function buildBikeStore() {
    const brands = {
      cols: ["brand_id", "brand_name"],
      rows: [
        [1, "Trek"],
        [2, "Giant"],
        [3, "Specialized"]
      ]
    };
    const categories = {
      cols: ["category_id", "category_name"],
      rows: [
        [1, "Mountain Bikes"],
        [2, "Road Bikes"],
        [3, "Electric Bikes"]
      ]
    };
    // 12 products (shuffled price order so forgetting ORDER BY list_price DESC fails LIMIT 10!); P11 & P12 are NEVER sold (d4-sql2!)
    const products = {
      cols: ["product_id", "product_name", "brand_id", "category_id", "model_year", "list_price"],
      rows: [
        [11, "Giant Talon 3", 2, 1, 2018, 800],     // UNSOLD!
        [10, "Trek Marlin 7", 1, 1, 2018, 1200],
        [1, "Trek Domane SL", 1, 2, 2018, 3500],
        [8, "Giant Defy", 2, 2, 2017, 1700],
        [4, "Trek Fuel EX", 1, 1, 2018, 2600],
        [12, "Trek FX 1", 1, 2, 2018, 500],         // UNSOLD!
        [2, "Specialized Turbo", 3, 3, 2018, 3200],
        [6, "Giant Trance", 2, 1, 2017, 2100],
        [3, "Giant Propel", 2, 2, 2018, 2900],
        [9, "Specialized Allez", 3, 2, 2017, 1500], // UNSOLD!
        [5, "Specialized Stump", 3, 1, 2018, 2400],
        [7, "Trek Emonda", 1, 2, 2018, 1900]
      ]
    };
    const stocks = {
      cols: ["store_id", "product_id", "quantity"],
      rows: [
        [1, 1, 10], [1, 2, 8], [2, 3, 15], [3, 11, 5]
      ]
    };
    // 6 customers (shuffled so Cust 6 appears first -> forgetting ORDER BY DESC returns wrong Top 5 in d2-sql2!)
    const customers = {
      cols: ["customer_id", "first_name", "last_name", "phone", "email", "street", "city", "state", "zip_code"],
      rows: [
        [6, "Lan", "Vu", "106", "lan@b.com", "6 St", "Cantho", "CT", "90000"],
        [5, "Ha", "Hoang", "105", "ha@b.com", "5 St", "Hanoi", "HN", "10000"],
        [4, "Dung", "Pham", "104", "dung@b.com", "4 St", "Hue", "HU", "53000"],
        [3, "Chi", "Le", "103", "chi@b.com", "3 St", "Danang", "DN", "55000"],
        [2, "Binh", "Tran", "102", "binh@b.com", "2 St", "HCM", "SG", "70000"],
        [1, "An", "Nguyen", "101", "an@b.com", "1 St", "Hanoi", "HN", "10000"]
      ]
    };
    // 3 stores (shuffled so Store 3 = 0 appears FIRST -> catches forgetting ORDER BY total_revenue DESC in d2-sql4!)
    const stores = {
      cols: ["store_id", "store_name", "phone", "email", "city", "state"],
      rows: [
        [3, "Rowlett Bikes", "333", "rw@b.com", "Rowlett", "TX"], // 0 orders!
        [2, "Baldwin Bikes", "222", "bw@b.com", "Baldwin", "NY"],
        [1, "Santa Cruz Bikes", "111", "sc@b.com", "Santa Cruz", "CA"]
      ]
    };
    // Staffs with manager_id NULL (tests d4-sql3 'Không có'!)
    const staffs = {
      cols: ["staff_id", "first_name", "last_name", "email", "active", "store_id", "manager_id"],
      rows: [
        [1, "Fabiola", "Jackson", "fab@b.com", 1, 1, null],
        [2, "Mireya", "Copeland", "mir@b.com", 1, 1, 1],
        [3, "Genna", "Serrano", "gen@b.com", 1, 2, 1],
        [4, "Virgie", "Wiggins", "vir@b.com", 1, 2, 2]
      ]
    };
    // Orders:
    // 2018-01 has TWO orders on the SAME day (2018-01-10) and ONE on 2018-01-20 -> COUNT(DISTINCT order_date)=2 vs COUNT=3 (catches missing DISTINCT in d2-sql3!)
    // Also orders have multiple items (catches COUNT(order_id) vs COUNT(DISTINCT order_id) in d4-sql1!)
    // Also include 2017 order (tests YEAR=2018 filter!)
    const orders = {
      cols: ["order_id", "customer_id", "order_status", "order_date", "required_date", "shipped_date", "store_id", "staff_id"],
      rows: [
        [1, 1, 4, "2018-01-10", "2018-01-15", "2018-01-12", 1, 2],
        [2, 2, 4, "2018-01-10", "2018-01-15", "2018-01-12", 1, 2], // same date as order 1!
        [3, 3, 4, "2018-01-20", "2018-01-25", "2018-01-22", 2, 3],
        [4, 4, 4, "2018-02-05", "2018-02-10", "2018-02-08", 1, 2],
        [5, 5, 4, "2018-02-15", "2018-02-20", "2018-02-18", 2, 3],
        [6, 6, 4, "2017-12-20", "2017-12-25", "2017-12-22", 2, 3], // 2017!
        [7, 1, 4, "2018-02-20", "2018-02-25", "2018-02-22", 1, 2]  // cust 1 second order (catches COUNT(DISTINCT customer_id)!)
      ]
    };
    const order_items = {
      cols: ["order_id", "item_id", "product_id", "quantity", "list_price", "discount"],
      rows: [
        [1, 1, 1, 2, 3500, 0.1],  // 6300 (store 1, cust 1)
        [1, 2, 4, 1, 2600, 0.0],  // 2600 (order 1 has 2 items!)
        [2, 1, 2, 2, 3200, 0.05], // 6080 (store 1, cust 2)
        [3, 1, 3, 2, 2900, 0.1],  // 5220 (store 2, cust 3)
        [4, 1, 5, 2, 2400, 0.1],  // 4320 (store 1, cust 4)
        [5, 1, 6, 2, 2100, 0.2],  // 3360 (store 2, cust 5)
        [6, 1, 10, 1, 1200, 0.0], // 1200 (store 2, cust 6 -> smallest spender, cut by LIMIT 5!)
        [7, 1, 7, 1, 1900, 0.0],  // 1900 (store 1, cust 1)
        [7, 2, 8, 1, 1700, 0.1]   // 1530 (order 7 has 2 items!)
      ]
    };

    return { brands, categories, products, stocks, customers, stores, staffs, orders, order_items };
  }

  function buildBenhVien() {
    const BACSI = {
      cols: ["MaBS", "HoTen", "ChuyenKhoa", "Luong"],
      rows: [
        ["BS1", "BS. Nguyễn Hùng", "Nội", 30000],
        ["BS2", "BS. Trần Lan", "Nội", 28000],
        ["BS3", "BS. Lê Minh", "Ngoại", 32000],   // Examined in Nov 2025, NOT Dec 2025 -> catches LEFT JOIN date-in-WHERE bug!
        ["BS4", "BS. Phạm Nga", "Ngoại", 29000],
        ["BS5", "BS. Hoàng Tú", "Nhi", 25000],
        ["BS6", "BS. Vũ Mai", "Nhi", 24000]       // ZERO visits ever!
      ]
    };
    const BENHNHAN = {
      cols: ["MaBN", "HoTen", "NgaySinh", "GioiTinh"],
      rows: [
        ["BN1", "Bệnh nhân An", "1990-01-01", "Nam"],   // Visited BOTH Nội doctors (BS1 x2, BS2 x1) -> QUALIFIES d6-sql3!
        ["BN2", "Bệnh nhân Bình", "1992-02-02", "Nam"], // Visited ONLY BS1 EXACTLY 2 times (= total Nội doctors 2!) -> CATCHES MISSING DISTINCT IN d6-sql3!!
        ["BN3", "Bệnh nhân Chi", "1995-03-03", "Nữ"],   // Visited BOTH BS1 and BS2 -> QUALIFIES d6-sql3!
        ["BN4", "Bệnh nhân Dũng", "1988-04-04", "Nam"],
        ["BN5", "Bệnh nhân Hà", "1999-05-05", "Nữ"]
      ]
    };

    const kbRows = [];
    let kbId = 1;
    function addKB(bs, bn, date, diag, fee) {
      kbRows.push(["KB" + String(kbId++).padStart(3, "0"), bs, bn, date, diag, fee]);
    }

    // Nội: 22 visits in 2025 (> 20 -> qualifies d6-sql1!)
    // BS1 (Nội) — total fee = 12 * 500 = 6000 (above avg)
    addKB("BS1", "BN1", "2025-12-05", "Cảm cúm", 500);
    addKB("BS1", "BN1", "2025-12-10", "Tái khám", 500);
    addKB("BS1", "BN2", "2025-06-01", "Đau dạ dày", 500); // BN2 visit 1 to BS1
    addKB("BS1", "BN2", "2025-07-01", "Tái khám", 500);   // BN2 visit 2 to BS1 (NEVER visits BS2!)
    addKB("BS1", "BN3", "2025-08-01", "Sốt", 500);
    for (let i = 0; i < 7; i++) addKB("BS1", "BN4", `2025-0${(i % 8) + 1}-15`, "Khám nội", 500);

    // BS2 (Nội) — 10 visits in 2025, total fee = 10 * 550 = 5500 (above avg)
    addKB("BS2", "BN1", "2025-12-08", "Khám tim", 550);
    addKB("BS2", "BN3", "2025-09-12", "Khám phổi", 550);
    for (let i = 0; i < 8; i++) addKB("BS2", "BN5", `2025-0${(i % 8) + 1}-20`, "Khám nội", 550);

    // Ngoại: 21 visits in 2025 (> 20 -> qualifies d6-sql1!)
    // BS3 (Ngoại): 11 visits in Jan..Nov 2025 (NONE in Dec 2025!), total fee = 11 * 600 = 6600 (top #1!)
    for (let i = 1; i <= 11; i++) {
      addKB("BS3", i % 2 === 0 ? "BN4" : "BN5", `2025-${String(i).padStart(2, "0")}-10`, "Chấn thương", 600);
    }
    // BS4 (Ngoại): 10 visits including Dec 2025, total fee = 10 * 520 = 5200 (above avg! 4th doctor above avg so LIMIT 3 cuts BS4 or keeps top 3!)
    addKB("BS4", "BN1", "2025-12-15", "Tiểu phẫu", 520);
    for (let i = 1; i <= 9; i++) {
      addKB("BS4", "BN4", `2025-0${i}-18`, "Khám ngoại", 520);
    }

    // Nhi: 5 visits in 2025 (<= 20 -> excluded from d6-sql1!), plus 1 in 2024 (tests YEAR=2025!)
    // BS5 (Nhi): total fee = 6 * 200 = 1200 (way below avg so avg across BS1..BS5 = (6000+5500+6600+5200+1200)/5 = 4900!
    // Thus BS3(6600), BS1(6000), BS2(5500), BS4(5200) are ALL > 4900 (4 doctors!), and LIMIT 3 returns EXACTLY BS3, BS1, BS2!)
    for (let i = 1; i <= 5; i++) {
      addKB("BS5", "BN5", `2025-0${i}-05`, "Khám nhi", 200);
    }
    addKB("BS5", "BN5", "2024-12-20", "Khám nhi 2024", 200); // 2024 visit!

    return {
      BACSI,
      BENHNHAN,
      KHAMBENH: { cols: ["MaKB", "MaBS", "MaBN", "NgayKham", "ChanDoan", "ChiPhi"], rows: kbRows }
    };
  }

  const TEST_DBS = {
    ra_congty,
    ra_daotao,
    ra_thuvien,
    ra_cungcap,
    ra_doitau,
    ra_tuyensinh,
    sql_classicmodels: buildClassicModels(),
    sql_bikestore: buildBikeStore(),
    sql_benhvien: buildBenhVien()
  };

  // ==========================================================================
  // 3. SPEC CHUẨN CHẠY THỬ CHO ĐỦ 48 CÂU TỰ LUẬN
  // ==========================================================================
  const QUESTION_SPECS = {
    // --- ĐỀ 01 ---
    "d1-ra1": {
      db: "ra_congty",
      ref: "B1: DV_KD ← σ_(TENDV = 'Kinh doanh')(DONVI)\nB2: KQ ← π_(TENNV, DCHI, TENDV)(NHANVIEN ⋈_(NHANVIEN.MADV = DV_KD.MADV) DV_KD)"
    },
    "d1-ra2": {
      db: "ra_congty",
      ref: "B1: NV_CO_TN ← π_(MANV)(THANNHAN)\nB2: NV_KO_TN ← π_(MANV)(NHANVIEN) − NV_CO_TN\nB3: KQ ← π_(MANV, HONV, TENNV)(NV_KO_TN * NHANVIEN)"
    },
    "d1-ra3": {
      db: "ra_congty",
      ref: "B1: DA_5 ← π_(MADA)(σ_(MADV = 5)(DEAN))\nB2: NV_DA ← π_(MANV, MADA)(NV_DEAN)\nB3: MA_KQ ← NV_DA ÷ DA_5\nB4: KQ ← π_(HONV, TENNV)(MA_KQ * NHANVIEN)"
    },
    "d1-ra4": {
      db: "ra_congty",
      ref: "B1: TB_CTY(L_CTY) ← ℱ_(AVG(LUONG))(NHANVIEN)\nB2: TB_DV(MADV, L_DV) ← _(MADV)ℱ_(AVG(LUONG))(NHANVIEN)\nB3: DV_CAO ← π_(MADV)(TB_DV ⋈_(L_DV > L_CTY) TB_CTY)\nB4: KQ ← π_(TENDV)(DV_CAO * DONVI)"
    },
    "d1-sql1": {
      db: "sql_classicmodels",
      orderMatters: true,
      sortCol: 1,
      sortDir: "ASC",
      ref: "SELECT orderNumber, orderDate, status FROM orders WHERE YEAR(orderDate) = 2004 AND QUARTER(orderDate) = 1 AND shippedDate IS NULL ORDER BY orderDate ASC;"
    },
    "d1-sql2": {
      db: "sql_classicmodels",
      orderMatters: true,
      sortCol: 1,
      sortDir: "DESC",
      ref: "SELECT c.country, COUNT(o.orderNumber) AS orderCount FROM customers c INNER JOIN orders o ON c.customerNumber = o.customerNumber GROUP BY c.country HAVING COUNT(o.orderNumber) > 10 ORDER BY orderCount DESC;"
    },
    "d1-sql3": {
      db: "sql_classicmodels",
      ref: "SELECT e.employeeNumber, e.lastName, e.firstName FROM employees e WHERE NOT EXISTS (SELECT 1 FROM employees sub WHERE sub.reportsTo = e.employeeNumber);"
    },
    "d1-sql4": {
      db: "sql_classicmodels",
      ref: "SELECT orderNumber, SUM(quantityOrdered * priceEach) AS totalValue FROM orderdetails GROUP BY orderNumber HAVING SUM(quantityOrdered * priceEach) > (SELECT AVG(orderTotal) FROM (SELECT orderNumber, SUM(quantityOrdered * priceEach) AS orderTotal FROM orderdetails GROUP BY orderNumber) AS t);"
    },

    // --- ĐỀ 02 ---
    "d2-ra1": {
      db: "ra_daotao",
      ref: "B1: SV_L01 ← π_(Masv)(σ_(Malop = 'L01')(SV_LOP))\nB2: SV_L02 ← π_(Masv)(σ_(Malop = 'L02')(SV_LOP))\nB3: KQ ← π_(Masv, Ho, Dem, Ten)((SV_L01 ∩ SV_L02) * SINHVIEN)"
    },
    "d2-ra2": {
      db: "ra_daotao",
      ref: "B1: SV_NO ← π_(Masv)(σ_(Diem < 5)(SV_LOP))\nB2: SV_DAT ← π_(Masv)(SV_LOP) − SV_NO\nB3: KQ ← π_(Masv, Ho, Dem, Ten)(SV_DAT * SINHVIEN)"
    },
    "d2-ra3": {
      db: "ra_daotao",
      ref: "B1: LOP_HOA ← π_(Malop)(σ_(Giaovien = 'Lê Đức Hòa')(LOP))\nB2: SV_DK ← π_(Masv, Malop)(SV_LOP)\nB3: MA_KQ ← SV_DK ÷ LOP_HOA\nB4: KQ ← π_(Masv, Ho, Dem, Ten)(MA_KQ * SINHVIEN)"
    },
    "d2-ra4": {
      db: "ra_daotao",
      ref: "B1: DTB(Masv, TB) ← _(Masv)ℱ_(AVG(Diem))(SV_LOP)\nB2: MAX_TB(M) ← ℱ_(MAX(TB))(DTB)\nB3: SV_MAX ← π_(Masv)(DTB ⋈_(TB = M) MAX_TB)\nB4: KQ ← π_(Masv, Ho, Dem, Ten)(SV_MAX * SINHVIEN)"
    },
    "d2-sql1": {
      db: "sql_bikestore",
      orderMatters: true,
      sortCol: 3,
      sortDir: "DESC",
      ref: "SELECT p.product_name, b.brand_name, c.category_name, p.list_price FROM products p INNER JOIN brands b ON p.brand_id = b.brand_id INNER JOIN categories c ON p.category_id = c.category_id ORDER BY p.list_price DESC LIMIT 10;"
    },
    "d2-sql2": {
      db: "sql_bikestore",
      orderMatters: true,
      sortCol: 2,
      sortDir: "DESC",
      ref: "SELECT c.customer_id, CONCAT(c.first_name, ' ', c.last_name) AS full_name, SUM(oi.quantity * oi.list_price * (1 - oi.discount)) AS total_spent FROM customers c INNER JOIN orders o ON c.customer_id = o.customer_id INNER JOIN order_items oi ON o.order_id = oi.order_id GROUP BY c.customer_id, c.first_name, c.last_name ORDER BY total_spent DESC LIMIT 5;"
    },
    "d2-sql3": {
      db: "sql_bikestore",
      ref: "SELECT MONTH(o.order_date) AS month, SUM(oi.quantity * oi.list_price * (1 - oi.discount)) / COUNT(DISTINCT o.order_date) AS avg_daily_revenue FROM orders o INNER JOIN order_items oi ON o.order_id = oi.order_id WHERE YEAR(o.order_date) = 2018 GROUP BY MONTH(o.order_date) ORDER BY month ASC;"
    },
    "d2-sql4": {
      db: "sql_bikestore",
      orderMatters: true,
      sortCol: 2,
      sortDir: "DESC",
      ref: "SELECT s.store_id, s.store_name, IFNULL(SUM(oi.quantity * oi.list_price * (1 - oi.discount)), 0) AS total_revenue FROM stores s LEFT JOIN orders o ON s.store_id = o.store_id LEFT JOIN order_items oi ON o.order_id = oi.order_id GROUP BY s.store_id, s.store_name ORDER BY total_revenue DESC;"
    },

    // --- ĐỀ 03 ---
    "d3-ra1": {
      db: "ra_thuvien",
      ref: "B1: TL_KHMT ← σ_(TenTL = 'Khoa học máy tính')(THELOAI)\nB2: S_2020 ← σ_(NamXB ≥ 2020)(SACH)\nB3: KQ ← π_(TenSach, TacGia)(S_2020 * TL_KHMT)"
    },
    "d3-ra2": {
      db: "ra_thuvien",
      ref: "B1: BD_CNTT ← π_(SoThe)(σ_(Khoa = 'CNTT')(BANDOC))\nB2: BD_DA_MUON ← π_(SoThe)(MUON)\nB3: BD_CHUA ← BD_CNTT − BD_DA_MUON\nB4: KQ ← π_(SoThe, HoTen)(BD_CHUA * BANDOC)"
    },
    "d3-ra3": {
      db: "ra_thuvien",
      ref: "B1: SACH_NNA ← π_(MaSach)(σ_(TacGia = 'Nguyễn Nhật Ánh')(SACH))\nB2: BD_SACH ← π_(SoThe, MaSach)(MUON)\nB3: THE_KQ ← BD_SACH ÷ SACH_NNA\nB4: KQ ← π_(SoThe, HoTen)(THE_KQ * BANDOC)"
    },
    "d3-ra4": {
      db: "ra_thuvien",
      ref: "B1: LUOT(MaSach, SL) ← _(MaSach)ℱ_(COUNT(SoThe))(MUON)\nB2: MAX_SL(M) ← ℱ_(MAX(SL))(LUOT)\nB3: SACH_MAX ← π_(MaSach)(LUOT ⋈_(SL = M) MAX_SL)\nB4: KQ ← π_(MaSach, TenSach)(SACH_MAX * SACH)"
    },
    "d3-sql1": {
      db: "sql_classicmodels",
      ref: "SELECT MONTH(orderDate) AS thang, SUM(IF(status = 'Shipped', 1, 0)) AS soDonGiao, SUM(IF(status = 'Cancelled', 1, 0)) AS soDonHuy FROM orders WHERE YEAR(orderDate) = 2005 GROUP BY MONTH(orderDate) ORDER BY thang ASC;"
    },
    "d3-sql2": {
      db: "sql_classicmodels",
      ref: "SELECT p.productCode, p.productName, p.productLine, p.quantityInStock FROM products p WHERE p.quantityInStock > (SELECT AVG(p2.quantityInStock) FROM products p2 WHERE p2.productLine = p.productLine);"
    },
    "d3-sql3": {
      db: "sql_classicmodels",
      ref: "SELECT c.customerName, IFNULL(mua.tongMua, 0) - IFNULL(tra.tongTra, 0) AS conNo FROM customers c LEFT JOIN (SELECT o.customerNumber, SUM(od.quantityOrdered * od.priceEach) AS tongMua FROM orders o INNER JOIN orderdetails od ON o.orderNumber = od.orderNumber GROUP BY o.customerNumber) AS mua ON c.customerNumber = mua.customerNumber LEFT JOIN (SELECT customerNumber, SUM(amount) AS tongTra FROM payments GROUP BY customerNumber) AS tra ON c.customerNumber = tra.customerNumber WHERE IFNULL(mua.tongMua, 0) - IFNULL(tra.tongTra, 0) > 0;"
    },
    "d3-sql4": {
      db: "sql_classicmodels",
      ref: "SELECT p.productLine, SUM(od.quantityOrdered) AS totalOrdered FROM products p INNER JOIN orderdetails od ON p.productCode = od.productCode GROUP BY p.productLine HAVING SUM(od.quantityOrdered) >= ALL (SELECT SUM(od2.quantityOrdered) FROM products p2 INNER JOIN orderdetails od2 ON p2.productCode = od2.productCode GROUP BY p2.productLine);"
    },

    // --- ĐỀ 04 ---
    "d4-ra1": {
      db: "ra_cungcap",
      ref: "B1: DA_HN ← σ_(ThanhPho = 'Hà Nội')(DEAN)\nB2: CC_100 ← σ_(SoLuong > 100)(CUNGCAP)\nB3: R1 ← (CC_100 * DA_HN) * THIETBI\nB4: KQ ← π_(TenNCC, TenTB)(R1 ⋈_(R1.MaNCC = NCC.MaNCC) NCC)"
    },
    "d4-ra2": {
      db: "ra_cungcap",
      ref: "B1: NCC_DO ← π_(MaNCC)(CUNGCAP * σ_(Mau = 'Đỏ')(THIETBI))\nB2: NCC_XANH ← π_(MaNCC)(CUNGCAP * σ_(Mau = 'Xanh')(THIETBI))\nB3: KQ ← π_(MaNCC, TenNCC)((NCC_DO ∩ NCC_XANH) * NCC)"
    },
    "d4-ra3": {
      db: "ra_cungcap",
      ref: "B1: TB_DO ← π_(MaTB)(σ_(Mau = 'Đỏ')(THIETBI))\nB2: CC_DA01 ← π_(MaNCC, MaTB)(σ_(MaDA = 'DA01')(CUNGCAP))\nB3: MA_KQ ← CC_DA01 ÷ TB_DO\nB4: KQ ← π_(MaNCC, TenNCC)(MA_KQ * NCC)"
    },
    "d4-ra4": {
      db: "ra_cungcap",
      ref: "B1: TONG_CC(MaNCC, TongSL) ← _(MaNCC)ℱ_(SUM(SoLuong))(CUNGCAP)\nB2: NCC_LON ← π_(MaNCC)(σ_(TongSL > 500)(TONG_CC))\nB3: KQ ← π_(MaNCC, TenNCC)(NCC_LON * NCC)"
    },
    "d4-sql1": {
      db: "sql_bikestore",
      ref: "SELECT SUM(oi.quantity * oi.list_price * (1 - oi.discount)) AS TotalRevenue, SUM(oi.quantity) AS TotalSales, COUNT(DISTINCT o.order_id) AS TotalOrders, COUNT(DISTINCT o.customer_id) AS TotalCustomers FROM orders o LEFT JOIN order_items oi ON o.order_id = oi.order_id;"
    },
    "d4-sql2": {
      db: "sql_bikestore",
      ref: "SELECT p.product_id, p.product_name FROM products p LEFT JOIN order_items oi ON p.product_id = oi.product_id WHERE oi.product_id IS NULL;"
    },
    "d4-sql3": {
      db: "sql_bikestore",
      ref: "SELECT s.staff_id, CONCAT(s.first_name, ' ', s.last_name) AS staff_name, IFNULL(CONCAT(m.first_name, ' ', m.last_name), 'Không có') AS manager_name FROM staffs s LEFT JOIN staffs m ON s.manager_id = m.staff_id;"
    },
    "d4-sql4": {
      db: "sql_bikestore",
      ref: "SELECT s.store_id, s.store_name, IFNULL(SUM(oi.quantity * oi.list_price * (1 - oi.discount)), 0) AS total_revenue FROM stores s LEFT JOIN orders o ON s.store_id = o.store_id LEFT JOIN order_items oi ON o.order_id = oi.order_id GROUP BY s.store_id, s.store_name HAVING total_revenue > (SELECT AVG(t.rev) FROM (SELECT st.store_id, IFNULL(SUM(oi2.quantity * oi2.list_price * (1 - oi2.discount)), 0) AS rev FROM stores st LEFT JOIN orders o2 ON st.store_id = o2.store_id LEFT JOIN order_items oi2 ON o2.order_id = oi2.order_id GROUP BY st.store_id) AS t);"
    },

    // --- ĐỀ 05 ---
    "d5-ra1": {
      db: "ra_doitau",
      ref: "B1 ← σ_(TrongTai > 50000 ∧ ThanTau = 'Thép')(LOAI_TAU)\nKQ ← π_(TenTau, ChuTau)(TAU ⋈_(TAU.Loai = B1.Loai) B1)"
    },
    "d5-ra2": {
      db: "ra_doitau",
      ref: "KQ ← π_(TenTau, ChuTau, TenCang)(TAU ⟕_(TAU.TenTau = GHE_CANG.TenTau) GHE_CANG)"
    },
    "d5-ra3": {
      db: "ra_doitau",
      ref: "B1 ← π_(TenCang)(σ_(QuocGia = 'Nhật Bản')(CANG))\nB2 ← π_(TenTau)(GHE_CANG ⋈_(GHE_CANG.TenCang = B1.TenCang) B1)\nB3 ← π_(TenTau)(TAU) − B2\nKQ ← π_(TenTau, ChuTau)(B3 ⋈_(B3.TenTau = TAU.TenTau) TAU)"
    },
    "d5-ra4": {
      db: "ra_doitau",
      ref: "CangVN ← π_(TenCang)(σ_(QuocGia = 'Việt Nam')(CANG))\nTauCang ← π_(TenTau, TenCang)(GHE_CANG)\nTauDu ← TauCang ÷ CangVN\nKQ ← π_(TenTau, ChuTau)(TauDu ⋈_(TauDu.TenTau = TAU.TenTau) TAU)"
    },
    "d5-sql1": {
      db: "sql_classicmodels",
      ref: "SELECT orderNumber, orderDate, status, customerNumber FROM orders WHERE YEAR(orderDate) = (SELECT YEAR(MAX(orderDate)) FROM orders) AND MONTH(orderDate) = (SELECT MONTH(MAX(orderDate)) FROM orders);"
    },
    "d5-sql2": {
      db: "sql_classicmodels",
      ref: "SELECT DISTINCT c.customerNumber, c.customerName FROM customers c INNER JOIN orders o ON c.customerNumber = o.customerNumber INNER JOIN orderdetails od ON o.orderNumber = od.orderNumber WHERE od.priceEach > (SELECT AVG(od2.priceEach) FROM orders o2 INNER JOIN orderdetails od2 ON o2.orderNumber = od2.orderNumber WHERE o2.customerNumber = c.customerNumber);"
    },
    "d5-sql3": {
      db: "sql_classicmodels",
      ref: "SELECT p.productCode, p.productName, SUM(IF(YEAR(o.orderDate) = 2003, od.quantityOrdered, 0)) AS qty2003, SUM(IF(YEAR(o.orderDate) = 2004, od.quantityOrdered, 0)) AS qty2004, SUM(IF(YEAR(o.orderDate) = 2003, od.quantityOrdered, 0)) / SUM(IF(YEAR(o.orderDate) = 2004, od.quantityOrdered, 0)) AS ratio_2003_2004 FROM products p INNER JOIN orderdetails od ON p.productCode = od.productCode INNER JOIN orders o ON od.orderNumber = o.orderNumber WHERE YEAR(o.orderDate) IN (2003, 2004) GROUP BY p.productCode, p.productName HAVING SUM(IF(YEAR(o.orderDate) = 2004, od.quantityOrdered, 0)) > 0;"
    },
    "d5-sql4": {
      db: "sql_classicmodels",
      ref: "SELECT p.productCode, p.productName, p.productLine FROM products p INNER JOIN orderdetails od ON p.productCode = od.productCode WHERE p.buyPrice < (SELECT AVG(p2.MSRP) FROM products p2 WHERE p2.productLine = p.productLine) GROUP BY p.productCode, p.productName, p.productLine HAVING COUNT(DISTINCT od.orderNumber) > 25 AND AVG(od.priceEach - p.buyPrice) > 30;"
    },

    // --- ĐỀ 06 ---
    "d6-ra1": {
      db: "ra_tuyensinh",
      ref: "B1 ← π_(MaMon)(σ_(TenMon = 'CSDL')(MONTHI))\nB2 ← π_(SBD)(σ_(Diem ≥ 8)(TS_DIEM) ⋈_(TS_DIEM.MaMon = B1.MaMon) B1)\nKQ ← π_(SBD, Ho, Ten)(THISINH ⋈_(THISINH.SBD = B2.SBD) B2)"
    },
    "d6-ra2": {
      db: "ra_tuyensinh",
      ref: "SBD_CSDL ← π_(SBD)(TS_DIEM ⋈_(TS_DIEM.MaMon = MONTHI.MaMon) σ_(TenMon = 'CSDL')(MONTHI))\nSBD_TRR  ← π_(SBD)(TS_DIEM ⋈_(TS_DIEM.MaMon = MONTHI.MaMon) σ_(TenMon = 'TRR')(MONTHI))\nB ← SBD_CSDL − SBD_TRR\nKQ ← π_(SBD, Ho, Ten)(THISINH ⋈_(THISINH.SBD = B.SBD) B)"
    },
    "d6-ra3": {
      db: "ra_tuyensinh",
      ref: "Mon90 ← π_(MaMon)(σ_(ThoiGian ≥ 90)(MONTHI))\nTS_Mon ← π_(SBD, MaMon)(TS_DIEM)\nTS_Du ← TS_Mon ÷ Mon90\nKQ ← π_(SBD, Ho, Ten)(THISINH ⋈_(THISINH.SBD = TS_Du.SBD) TS_Du)"
    },
    "d6-ra4": {
      db: "ra_tuyensinh",
      ref: "B1 ← THISINH ⋈_(THISINH.SBD = TS_DIEM.SBD) TS_DIEM\nDiemTB_Phong(MaPhong, DiemTB) ← _(MaPhong)ℱ_(AVG(Diem))(B1)\nMaxTB(MaxDiem) ← ℱ_(MAX(DiemTB))(DiemTB_Phong)\nPhongMax ← π_(MaPhong)(DiemTB_Phong ⋈_(DiemTB = MaxDiem) MaxTB)\nKQ ← π_(MaPhong, DiaDiem)(PHONG ⋈_(PHONG.MaPhong = PhongMax.MaPhong) PhongMax)"
    },
    "d6-sql1": {
      db: "sql_benhvien",
      orderMatters: true,
      sortCol: 3,
      sortDir: "DESC",
      ref: "SELECT bs.ChuyenKhoa, COUNT(kb.MaKB) AS soLuotKham, COUNT(DISTINCT kb.MaBN) AS soBenhNhan, SUM(kb.ChiPhi) AS tongChiPhi FROM BACSI bs INNER JOIN KHAMBENH kb ON bs.MaBS = kb.MaBS WHERE YEAR(kb.NgayKham) = 2025 GROUP BY bs.ChuyenKhoa HAVING COUNT(kb.MaKB) > 20 ORDER BY tongChiPhi DESC;"
    },
    "d6-sql2": {
      db: "sql_benhvien",
      ref: "SELECT bs.MaBS, bs.HoTen, bs.ChuyenKhoa FROM BACSI bs WHERE NOT EXISTS (SELECT 1 FROM KHAMBENH kb WHERE kb.MaBS = bs.MaBS AND YEAR(kb.NgayKham) = 2025 AND MONTH(kb.NgayKham) = 12);"
    },
    "d6-sql3": {
      db: "sql_benhvien",
      ref: "SELECT bn.MaBN, bn.HoTen FROM BENHNHAN bn INNER JOIN KHAMBENH kb ON bn.MaBN = kb.MaBN INNER JOIN BACSI bs ON kb.MaBS = bs.MaBS WHERE bs.ChuyenKhoa = 'Nội' GROUP BY bn.MaBN, bn.HoTen HAVING COUNT(DISTINCT kb.MaBS) = (SELECT COUNT(*) FROM BACSI WHERE ChuyenKhoa = 'Nội');"
    },
    "d6-sql4": {
      db: "sql_benhvien",
      orderMatters: true,
      sortCol: 3,
      sortDir: "DESC",
      ref: "SELECT bs.MaBS, bs.HoTen, bs.ChuyenKhoa, SUM(kb.ChiPhi) AS tongChiPhi FROM BACSI bs INNER JOIN KHAMBENH kb ON bs.MaBS = kb.MaBS GROUP BY bs.MaBS, bs.HoTen, bs.ChuyenKhoa HAVING SUM(kb.ChiPhi) > (SELECT AVG(t.tongBS) FROM (SELECT SUM(ChiPhi) AS tongBS FROM KHAMBENH GROUP BY MaBS) AS t) ORDER BY tongChiPhi DESC LIMIT 3;"
    }
  };

  window.ESSAY_TEST_DBS = TEST_DBS;
  window.ESSAY_QUESTION_SPECS = QUESTION_SPECS;
})();
