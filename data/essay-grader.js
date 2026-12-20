/* ============================================================================
   BỘ CHẤM TỰ ĐỘNG TỰ LUẬN ĐSQH & SQL — PHÒNG ÔN THI CSDL UET (INT2211)
   Chấm chi tiết từng tiêu chí barem cho đủ 48 câu tự luận (24 ĐSQH + 24 SQL)
   kèm phát hiện các cạm bẫy kinh điển (NULL, 1248, bỏ cột phép chia, đồng hạng...).
   Hoạt động 100% client-side (không cần server/API), hỗ trợ cả Đề Trộn Ngẫu Nhiên.
   ============================================================================ */

(function () {
  "use strict";

  function foldVi(str) {
    return String(str || "")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/đ/g, "d")
      .replace(/Đ/g, "D");
  }

  function stripComments(str) {
    return String(str || "")
      .replace(/\/\*[\s\S]*?\*\//g, " ")
      .replace(/--[^\n\r]*/g, " ")
      .replace(/\/\/[^\n\r]*/g, " ");
  }

  function makeCtx(rawText, type) {
    const raw = String(rawText || "").trim();
    const noComment = stripComments(raw)
      .replace(/[‘’`]/g, "'")
      .replace(/[“”]/g, '"')
      .replace(/≥/g, ">=")
      .replace(/≤/g, "<=")
      .replace(/≠/g, "!=")
      .replace(/∧/g, " and ")
      .replace(/∨/g, " or ");

    const norm = noComment.replace(/\s+/g, " ").trim();
    const lc = norm.toLowerCase();
    const fold = foldVi(lc);

    const has = (re) => (typeof re === "string" ? fold.includes(foldVi(re.toLowerCase())) : re.test(fold));
    const hasRaw = (re) => (typeof re === "string" ? lc.includes(re.toLowerCase()) : re.test(lc));
    const hasWord = (w) => new RegExp(`(?<![a-z0-9_])${foldVi(w.toLowerCase())}(?![a-z0-9_])`, "i").test(fold);
    const hasAllWords = (...ws) => ws.every((w) => hasWord(w));
    const hasAnyWord = (...ws) => ws.some((w) => hasWord(w));

    // RA operator detectors
    const hasSigma = /σ|\bsigma\b/i.test(lc);
    const hasPi = /π|\bpi\b/i.test(lc);
    const hasJoin = /⋈|\*|\|><\||\bjoin\b/i.test(lc);
    const hasLeftOuter = /⟕|left\s*(?:outer\s*)?join/i.test(lc);
    const hasDiff = /−|–|\s-\s|\bminus\b|\bexcept\b/i.test(lc) || /\)\s*-\s*[a-zπ]/i.test(lc);
    const hasInter = /∩|\bintersect\b/i.test(lc);
    const hasDiv = /÷|\bdiv\b/i.test(lc) || (hasDiff && /×/.test(lc));
    const hasF = /ℱ|(?<![a-z0-9_])f_?\s*\(/i.test(lc) || /\b(avg|sum|count|min|max)\s*\(/i.test(lc);

    // Check if pi projects specific columns (flexible: π_(a,b), π(a,b), π a,b (...))
    function hasPiCols(...cols) {
      if (!hasPi) return false;
      // Extract all π segments or verify π exists + all cols appear
      const piBlocks = fold.match(/(?:π|\bpi\b)[\s_]*\([^)]*\)|(?:π|\bpi\b)[\s_]+[a-z0-9_.,\s]+(?=\()/gi) || [];
      const joinedPi = piBlocks.join(" ");
      const inOnePi = piBlocks.some((blk) => cols.every((c) => new RegExp(`(?<![a-z0-9_])${foldVi(c.toLowerCase())}(?![a-z0-9_])`).test(blk)));
      if (inOnePi) return true;
      // Fallback: π present and all cols in any π block combined
      if (joinedPi && cols.every((c) => new RegExp(`(?<![a-z0-9_])${foldVi(c.toLowerCase())}(?![a-z0-9_])`).test(joinedPi))) return true;
      // Fallback for plain π_COL(
      return cols.every((c) => new RegExp(`(?:π|\\bpi\\b)[^\\n;]{0,60}(?<![a-z0-9_])${foldVi(c.toLowerCase())}(?![a-z0-9_])`, "i").test(fold));
    }

    // Check if sigma filters column/value
    function hasSigmaFor(col, valPattern) {
      if (!hasSigma) return false;
      const colOk = !col || hasWord(col);
      const valOk = !valPattern || has(valPattern);
      return colOk && valOk;
    }

    // Check RA division cleaned extraneous column (e.g., π_(A,B)(TABLE) before ÷)
    function hasDivProjected(colA, colB, tableName) {
      const pairPi = hasPiCols(colA, colB);
      const hasTbl = !tableName || hasWord(tableName);
      // Detect raw TABLE ÷ directly without π
      const rawDivTrap = tableName
        ? new RegExp(`(?<![a-z0-9_])${foldVi(tableName.toLowerCase())}\\s*(?:÷|\\bdiv\\b)`, "i").test(fold) && !pairPi
        : false;
      return { ok: pairPi && hasTbl && !rawDivTrap, rawDivTrap };
    }

    // SQL clause & pattern helpers
    const hasSelect = /\bselect\b/i.test(fold);
    const hasFrom = /\bfrom\b/i.test(fold);
    const hasWhere = /\bwhere\b/i.test(fold);
    const hasGroupBy = /\bgroup\s+by\b/i.test(fold);
    const hasHaving = /\bhaving\b/i.test(fold);
    const hasOrderBy = /\border\s+by\b/i.test(fold);
    const hasLeftJoin = /\bleft\s+(?:outer\s+)?join\b/i.test(fold);
    const hasNotExists = /\bnot\s+exists\b/i.test(fold);
    const hasNotIn = /\bnot\s+in\b/i.test(fold);
    const hasIsNull = /\bis\s+null\b/i.test(fold);
    const hasIsNotNull = /\bis\s+not\s+null\b/i.test(fold);
    const hasDistinct = /\bdistinct\b/i.test(fold);
    const hasIfNull = /\b(ifnull|coalesce)\s*\(/i.test(fold);

    // Anti-trap detectors for SQL
    const eqNullTrap = /(?:=|!=|<>)\s*null(?![a-z0-9_])/i.test(fold);
    const aggInWhereTrap = /\bwhere\b(?![\s\S]*\bselect\b)[\s\S]*?\b(count|sum|avg|min|max)\s*\(/i.test(
      // Strip parenthesized subqueries first so WHERE x > (SELECT AVG(...)) is NOT flagged!
      fold.replace(/\(\s*select\b[\s\S]*?\)/gi, "()")
    );
    const countIfZeroTrap =
      /\bcount\s*\(\s*if\s*\([^)]*,\s*0\s*\)/i.test(fold) ||
      /\bcount\s*\(\s*case\b[\s\S]*?\belse\s+0\b/i.test(fold);

    // Derived table in FROM with alias check
    const hasDerived = /\bfrom\s*\(\s*select\b/i.test(fold) || /\bjoin\s*\(\s*select\b/i.test(fold);
    function countDerivedWithoutAlias() {
      // Find balanced parens after FROM ( or JOIN (
      const re = /\b(?:from|join)\s*\(\s*select\b/gi;
      let m;
      let missing = 0;
      while ((m = re.exec(fold)) !== null) {
        let depth = 0;
        let pos = fold.indexOf("(", m.index);
        for (; pos < fold.length; pos++) {
          if (fold[pos] === "(") depth++;
          else if (fold[pos] === ")") {
            depth--;
            if (depth === 0) break;
          }
        }
        const after = fold.slice(pos + 1).trim();
        // Valid alias: AS ident OR ident (not a SQL clause keyword)
        const aliasMatch = after.match(/^(?:as\s+)?([a-z_][a-z0-9_]*)/i);
        const reserved = new Set(["where", "group", "having", "order", "limit", "union", "on", "inner", "left", "right", "join", "set", "values"]);
        if (!aliasMatch || reserved.has(aliasMatch[1].toLowerCase())) {
          missing++;
        }
      }
      return missing;
    }
    const missingDerivedAlias = hasDerived ? countDerivedWithoutAlias() : 0;

    // Revenue formula check for Bike Store: quantity * list_price * (1 - discount)
    const hasBikeRev =
      hasWord("quantity") &&
      hasWord("list_price") &&
      hasWord("discount") &&
      /1\s*-\s*[a-z0-9_.]*discount/i.test(fold);

    // Classicmodels line total: quantityOrdered * priceEach
    const hasClassicRev =
      hasWord("quantityordered") && hasWord("priceeach") && /\*/.test(fold);

    // Check condition inside HAVING vs WHERE
    const havingPart = (fold.split(/\bhaving\b/i)[1] || "").split(/\border\s+by\b|\blimit\b/i)[0] || "";
    const orderPart = (fold.split(/\border\s+by\b/i)[1] || "").split(/\blimit\b/i)[0] || "";
    const selectCount = (fold.match(/\bselect\b/gi) || []).length;

    return {
      type,
      raw,
      norm,
      lc,
      fold,
      has,
      hasRaw,
      hasWord,
      hasAllWords,
      hasAnyWord,
      hasSigma,
      hasPi,
      hasJoin,
      hasLeftOuter,
      hasDiff,
      hasInter,
      hasDiv,
      hasF,
      hasPiCols,
      hasSigmaFor,
      hasDivProjected,
      hasSelect,
      hasFrom,
      hasWhere,
      hasGroupBy,
      hasHaving,
      hasOrderBy,
      hasLeftJoin,
      hasNotExists,
      hasNotIn,
      hasIsNull,
      hasIsNotNull,
      hasDistinct,
      hasIfNull,
      eqNullTrap,
      aggInWhereTrap,
      countIfZeroTrap,
      hasDerived,
      missingDerivedAlias,
      hasBikeRev,
      hasClassicRev,
      havingPart,
      orderPart,
      selectCount
    };
  }

  function ok(reason) {
    return { ok: true, reason };
  }
  function fail(reason) {
    return { ok: false, reason };
  }
  function check(cond, okMsg, failMsg) {
    return cond ? ok(okMsg) : fail(failMsg);
  }

  // ==========================================================================
  // 48 BỘ LUẬT CHẤM CHI TIẾT THEO TỪNG Ý BAREM (d1-ra1 .. d6-sql4)
  // ==========================================================================
  const RULES = {
    // ==================== ĐỀ 01 ====================
    "d1-ra1": {
      checks: [
        (c) => check(c.hasSigmaFor("tendv", /kinh\s*doanh/) && c.hasWord("donvi"), "Đã lọc đúng DONVI với TENDV = 'Kinh doanh' bằng σ", "Thiếu phép chọn σ lọc TENDV = 'Kinh doanh' trên bảng DONVI"),
        (c) => check(c.hasWord("nhanvien") && c.hasWord("donvi") && c.hasJoin, "Đã nối bảng NHANVIEN với DONVI (⋈ hoặc *)", "Thiếu phép nối (⋈ hoặc *) giữa NHANVIEN và DONVI theo MADV"),
        (c) => check(c.hasPiCols("tennv", "dchi", "tendv"), "Đã chiếu đủ TENNV, DCHI, TENDV bằng π", "Thiếu phép chiếu π đủ 3 cột TENNV, DCHI, TENDV")
      ]
    },
    "d1-ra2": {
      checks: [
        (c) => check(c.hasPiCols("manv") && c.hasWord("nhanvien") && c.hasWord("thannhan"), "Đã chiếu MANV từ NHANVIEN và THANNHAN đảm bảo khả hợp", "Cần chiếu π_(MANV) trên cả NHANVIEN và THANNHAN trước khi trừ"),
        (c) => check(c.hasDiff && c.hasWord("nhanvien") && c.hasWord("thannhan"), "Đã dùng phép trừ (−) lấy NV chưa có thân nhân", "Thiếu phép trừ (−): tất cả MANV trừ đi MANV có trong THANNHAN"),
        (c) => check(c.hasPiCols("manv", "honv", "tennv") && c.hasJoin, "Đã nối lại NHANVIEN và chiếu MANV, HONV, TENNV", "Cần nối lại bảng NHANVIEN và chiếu đủ MANV, HONV, TENNV")
      ]
    },
    "d1-ra3": {
      checks: [
        (c) => check(c.hasSigma && c.hasWord("dean") && c.has(/(madv|phong|mapb)\s*=\s*5/) && c.hasPiCols("mada"), "Đã tạo đúng tập số chia MADA của đơn vị 5", "Thiếu bước lọc DEAN có MADV = 5 rồi chiếu π_(MADA)"),
        (c) => {
          const d = c.hasDivProjected("manv", "mada", "nv_dean");
          return check(d.ok, "Đã chiếu NV_DEAN về 2 cột (MANV, MADA), loại bỏ SOGIO", d.rawDivTrap ? "Bẫy phép chia: chưa chiếu π_(MANV, MADA)(NV_DEAN) để bỏ cột SOGIO!" : "Thiếu bước chiếu π_(MANV, MADA)(NV_DEAN)");
        },
        (c) => check(c.hasDiv, "Đã thực hiện đúng phép chia ÷", "Thiếu phép chia (÷) giữa tập (MANV, MADA) và tập MADA đơn vị 5"),
        (c) => check(c.hasWord("nhanvien") && c.hasJoin && c.hasPiCols("honv", "tennv"), "Đã nối lại NHANVIEN và chiếu HONV, TENNV", "Thiếu bước nối kết quả với NHANVIEN và chiếu π_(HONV, TENNV)")
      ],
      traps: [
        (c) => (c.hasDivProjected("manv", "mada", "nv_dean").rawDivTrap ? "⚠️ Bẫy phép chia: chia trực tiếp NV_DEAN mà không bỏ cột SOGIO sẽ đòi hỏi NV làm cùng số giờ ở mọi đề án!" : null)
      ]
    },
    "d1-ra4": {
      checks: [
        (c) => check(c.hasF && c.has(/avg\s*\(\s*luong\s*\)/) && c.hasWord("nhanvien"), "Đã tính lương trung bình toàn công ty bằng ℱ_(AVG(LUONG))", "Thiếu bước tính AVG(LUONG) trên toàn bảng NHANVIEN bằng ℱ"),
        (c) => check(c.hasF && c.hasWord("madv") && c.has(/avg\s*\(\s*luong\s*\)/) && ((c.fold.match(/avg\s*\(\s*luong\s*\)/g) || []).length >= 2), "Đã gom nhóm theo MADV tính AVG(LUONG) từng đơn vị", "Cần đủ 2 bước ℱ: một lần toàn công ty và một lần gom nhóm theo MADV"),
        (c) => check(c.has(/>/) && (c.hasJoin || (c.has(/×/) && c.hasSigma)), "Đã so sánh lương TB đơn vị > lương TB toàn công ty", "Thiếu bước nối Theta (⋈) hoặc tích × kèm σ so sánh lương TB đơn vị > lương TB công ty"),
        (c) => check(c.hasWord("donvi") && c.hasPiCols("tendv"), "Đã nối bảng DONVI và chiếu ra TENDV", "Thiếu bước nối bảng DONVI và chiếu π_(TENDV)")
      ]
    },
    "d1-sql1": {
      checks: [
        (c) => check(c.hasSelect && c.hasWord("orders") && c.hasAllWords("ordernumber", "orderdate", "status"), "Chọn đủ 3 cột orderNumber, orderDate, status từ bảng orders", "Thiếu SELECT đủ 3 cột orderNumber, orderDate, status từ orders"),
        (c) => check(c.has(/2004/) && (c.has(/quarter\s*\([^)]*\)\s*=\s*1/) || c.has(/month\s*\([^)]*\)\s*(<=?\s*3|in\s*\(\s*1\s*,\s*2\s*,\s*3\s*\)|between\s+1\s+and\s+3)/) || c.has(/2004-01-01.*2004-03-31/)), "Lọc đúng quý 1 năm 2004", "Thiếu điều kiện lọc quý 1 năm 2004 (YEAR=2004 AND QUARTER=1 hoặc BETWEEN '2004-01-01' AND '2004-03-31')"),
        (c) => check(c.has(/shippeddate\s+is\s+null/) && !c.eqNullTrap, "Dùng đúng shippedDate IS NULL", c.eqNullTrap ? "Lỗi SQL: viết '= NULL' sẽ ra 0 dòng, phải sửa thành 'shippedDate IS NULL'!" : "Thiếu điều kiện shippedDate IS NULL"),
        (c) => check(c.hasOrderBy && c.has(/order\s+by[\s\S]*orderdate/) && !/order\s+by[\s\S]*orderdate\s+desc/.test(c.fold), "Sắp xếp ORDER BY orderDate tăng dần", "Thiếu ORDER BY orderDate ASC (hoặc đang sắp ngược DESC)")
      ]
    },
    "d1-sql2": {
      checks: [
        (c) => check(c.hasAllWords("customers", "orders", "customernumber") && (c.has(/\bjoin\b/) || c.hasWhere), "Nối đúng customers với orders theo customerNumber", "Thiếu nối 2 bảng customers và orders theo customerNumber"),
        (c) => check(c.hasGroupBy && c.has(/group\s+by[\s\S]*country/) && c.has(/count\s*\(/), "Gom nhóm GROUP BY country và đếm bằng COUNT", "Thiếu GROUP BY country hoặc hàm COUNT(...)"),
        (c) => check(c.hasHaving && c.has(/having[\s\S]*>\s*10/) && !c.aggInWhereTrap, "Lọc nhóm đúng bằng HAVING ... > 10", c.aggInWhereTrap ? "Lỗi SQL: cấm đặt COUNT() trong WHERE, phải chuyển sang HAVING!" : "Thiếu mệnh đề HAVING ... > 10"),
        (c) => check(c.hasWord("ordercount") && c.hasOrderBy && /desc/.test(c.orderPart), "Đặt bí danh orderCount và sắp giảm dần DESC", "Thiếu bí danh AS orderCount hoặc thiếu ORDER BY orderCount DESC")
      ],
      traps: [
        (c) => (c.aggInWhereTrap ? "⚠️ Lỗi SQL: không được dùng hàm nhóm (COUNT/SUM/AVG) trong WHERE — bắt buộc đặt trong HAVING!" : null)
      ]
    },
    "d1-sql3": {
      checks: [
        (c) => check(c.hasSelect && c.hasAllWords("employees", "employeenumber", "reportsto"), "Đúng logic tự tham chiếu employeeNumber ↔ reportsTo trên bảng employees", "Thiếu liên kết giữa employeeNumber và reportsTo trên bảng employees"),
        (c) => {
          const way1 = c.hasNotExists && c.has(/reportsto\s*=\s*[a-z0-9_.]*employeenumber|employeenumber\s*=\s*[a-z0-9_.]*reportsto/);
          const way2 = c.hasNotIn && c.has(/reportsto\s+is\s+not\s+null/);
          const way3 = c.hasLeftJoin && c.hasIsNull && !c.eqNullTrap;
          return check(way1 || way2 || way3, "Xử lý an toàn bẫy NULL của reportsTo", c.hasNotIn && !c.hasIsNotNull ? "Bẫy NULL chết người: NOT IN (SELECT reportsTo ...) thiếu 'WHERE reportsTo IS NOT NULL' sẽ trả về 0 dòng!" : "Cần dùng NOT EXISTS, LEFT JOIN ... IS NULL, hoặc NOT IN có lọc reportsTo IS NOT NULL");
        },
        (c) => check(c.hasAllWords("employeenumber", "lastname", "firstname"), "Chọn đủ 3 cột employeeNumber, lastName, firstName", "Thiếu một trong 3 cột employeeNumber, lastName, firstName")
      ],
      traps: [
        (c) => (c.hasNotIn && !c.hasIsNotNull ? "⚠️ Bẫy NOT IN dính NULL: cột reportsTo có giá trị NULL (sếp tổng) khiến NOT IN trả về 0 dòng! Phải thêm WHERE reportsTo IS NOT NULL hoặc dùng NOT EXISTS." : null)
      ]
    },
    "d1-sql4": {
      checks: [
        (c) => check(c.hasWord("orderdetails") && c.hasGroupBy && c.hasWord("ordernumber") && c.has(/sum\s*\(/) && c.hasClassicRev, "Tính đúng SUM(quantityOrdered * priceEach) theo orderNumber", "Thiếu GROUP BY orderNumber hoặc công thức SUM(quantityOrdered * priceEach)"),
        (c) => check(c.hasDerived && c.missingDerivedAlias === 0 && c.has(/avg\s*\(/), "Có bảng dẫn xuất kèm bí danh (AS t) để tính AVG", c.missingDerivedAlias > 0 ? "Lỗi 1248: bảng dẫn xuất trong FROM chưa đặt bí danh (ví dụ AS t)!" : "Thiếu bảng dẫn xuất trong FROM (...) AS t để tính AVG tổng từng đơn"),
        (c) => check(c.hasHaving && />\s*\(\s*select\s+avg/.test(c.havingPart), "So sánh đúng trong HAVING > (SELECT AVG(...))", "Thiếu điều kiện so sánh trong HAVING > (SELECT AVG(...))"),
        (c) => check(c.hasAllWords("ordernumber", "totalvalue"), "Hiển thị đủ orderNumber, totalValue", "Thiếu tên cột/bí danh orderNumber hoặc totalValue")
      ],
      traps: [
        (c) => (c.missingDerivedAlias > 0 ? "⚠️ Lỗi 1248 MySQL: Every derived table must have its own alias — nhớ thêm AS t sau dấu ) của subquery trong FROM!" : null),
        (c) => (c.has(/avg\s*\(\s*sum\s*\(/) ? "⚠️ Lỗi MySQL: không được lồng trực tiếp AVG(SUM(...)), phải tách bảng dẫn xuất!" : null)
      ]
    },

    // ==================== ĐỀ 02 ====================
    "d2-ra1": {
      checks: [
        (c) => check(c.hasSigma && c.hasWord("sv_lop") && c.has(/l01/) && c.has(/l02/) && c.hasPiCols("masv"), "Đã lọc đúng tập Masv của 'L01' và tập Masv của 'L02'", "Thiếu lọc σ_(Malop='L01') và σ_(Malop='L02') trên SV_LOP rồi chiếu Masv"),
        (c) => check(c.hasInter, "Đã dùng phép giao (∩) để lấy SV học cả 2 lớp", "Thiếu phép giao (∩) — không được viết Malop='L01' ∧ Malop='L02' trên cùng 1 dòng!"),
        (c) => check(c.hasWord("sinhvien") && c.hasJoin && c.hasPiCols("masv", "ho", "dem", "ten"), "Đã nối SINHVIEN và chiếu đủ Masv, Ho, Dem, Ten", "Thiếu nối lại SINHVIEN hoặc thiếu chiếu đủ 4 cột Masv, Ho, Dem, Ten")
      ],
      traps: [
        (c) => (!c.hasInter && c.has(/l01.*and.*l02|l02.*and.*l01/) ? "⚠️ Bẫy phổ biến: 1 dòng trong SV_LOP không thể vừa có Malop='L01' vừa 'L02' — bắt buộc tách 2 tập rồi Giao (∩)!" : null)
      ]
    },
    "d2-ra2": {
      checks: [
        (c) => check(c.hasSigma && c.has(/diem\s*<\s*5/) && c.hasPiCols("masv"), "Lọc đúng tập Masv có ít nhất 1 môn Diem < 5", "Thiếu bước tìm tập SV bị nợ: π_(Masv)(σ_(Diem < 5)(SV_LOP))"),
        (c) => check(c.hasDiff && c.hasWord("sv_lop"), "Dùng đúng phép trừ (−): Tất cả Masv − Masv bị nợ", "Thiếu phép trừ (−) — không được lọc thẳng σ_(Diem ≥ 5)!"),
        (c) => check(c.hasWord("sinhvien") && c.hasJoin && c.hasPiCols("masv", "ho", "dem", "ten"), "Nối lại SINHVIEN và chiếu đủ Masv, Ho, Dem, Ten", "Thiếu nối bảng SINHVIEN và chiếu Masv, Ho, Dem, Ten")
      ],
      traps: [
        (c) => (!c.hasDiff && c.has(/diem\s*>=\s*5/) ? "⚠️ Bẫy chết người: lọc σ_(Diem ≥ 5) sẽ lấy nhầm cả SV có 1 môn 8 điểm và 1 môn 3 điểm! Phải lấy Tất cả − SV có môn < 5." : null)
      ]
    },
    "d2-ra3": {
      checks: [
        (c) => check(c.hasSigma && c.hasWord("lop") && c.has(/le\s*duc\s*hoa/) && c.hasPiCols("malop"), "Tạo đúng tập số chia Malop do 'Lê Đức Hòa' dạy", "Thiếu lọc σ_(Giaovien = 'Lê Đức Hòa')(LOP) và chiếu π_(Malop)"),
        (c) => {
          const d = c.hasDivProjected("masv", "malop", "sv_lop");
          return check(d.ok, "Chiếu SV_LOP về đúng 2 cột (Masv, Malop), bỏ Diem", d.rawDivTrap ? "Bẫy phép chia: chưa chiếu π_(Masv, Malop)(SV_LOP) để bỏ cột Diem!" : "Thiếu bước chiếu π_(Masv, Malop)(SV_LOP)");
        },
        (c) => check(c.hasDiv, "Thực hiện đúng phép chia ÷", "Thiếu phép chia (÷)"),
        (c) => check(c.hasWord("sinhvien") && c.hasJoin && c.hasPiCols("masv", "ho", "dem", "ten"), "Nối SINHVIEN và chiếu đủ Masv, Ho, Dem, Ten", "Thiếu nối bảng SINHVIEN và chiếu đủ 4 cột Masv, Ho, Dem, Ten")
      ],
      traps: [
        (c) => (c.hasDivProjected("masv", "malop", "sv_lop").rawDivTrap ? "⚠️ Bẫy phép chia: quên chiếu bỏ cột Diem khỏi SV_LOP sẽ đòi hỏi SV đạt cùng một điểm số ở mọi lớp!" : null)
      ]
    },
    "d2-ra4": {
      checks: [
        (c) => check(c.hasF && c.hasWord("masv") && c.has(/avg\s*\(\s*diem\s*\)/) && c.hasWord("sv_lop"), "Gom nhóm theo Masv tính AVG(Diem) trên SV_LOP", "Thiếu bước _(Masv)ℱ_(AVG(Diem))(SV_LOP)"),
        (c) => check(c.hasF && c.has(/max\s*\(/), "Tính MAX của điểm TB bằng lần ℱ thứ hai", "Thiếu bước ℱ_(MAX(...)) để tìm mức điểm TB lớn nhất"),
        (c) => check(c.has(/=/) && (c.hasJoin || c.hasSigma), "Nối so bằng để lấy tất cả Masv đạt điểm TB cao nhất", "Thiếu bước nối so bằng TB = M lấy các Masv đạt điểm cao nhất"),
        (c) => check(c.hasWord("sinhvien") && c.hasPiCols("masv", "ho", "dem", "ten"), "Nối SINHVIEN và chiếu Masv, Ho, Dem, Ten", "Thiếu nối lại SINHVIEN và chiếu Masv, Ho, Dem, Ten")
      ]
    },
    "d2-sql1": {
      checks: [
        (c) => check(c.hasAllWords("products", "brands", "categories", "brand_id", "category_id") && (c.has(/\bjoin\b/) || c.hasWhere), "Nối đúng 3 bảng products, brands, categories", "Thiếu nối đủ 3 bảng products – brands – categories theo brand_id và category_id"),
        (c) => check(c.hasSelect && c.hasAllWords("product_name", "brand_name", "category_name", "list_price"), "Chọn đủ 4 cột yêu cầu", "Thiếu một trong 4 cột product_name, brand_name, category_name, list_price"),
        (c) => check(c.hasOrderBy && /list_price\s+desc/.test(c.orderPart) && c.has(/\blimit\s+10\b/), "Có ORDER BY list_price DESC và LIMIT 10", "Thiếu ORDER BY list_price DESC hoặc LIMIT 10")
      ]
    },
    "d2-sql2": {
      checks: [
        (c) => check(c.hasAllWords("customers", "orders", "order_items", "customer_id", "order_id"), "Nối đúng 3 bảng customers → orders → order_items", "Thiếu nối đủ 3 bảng customers, orders, order_items"),
        (c) => check(c.has(/\b(concat|concat_ws)\s*\(/) && c.hasAllWords("first_name", "last_name", "full_name"), "Ghép tên bằng CONCAT/CONCAT_WS AS full_name", "Thiếu CONCAT(first_name, ' ', last_name) AS full_name"),
        (c) => check(c.has(/sum\s*\(/) && c.hasBikeRev && c.hasWord("total_spent"), "Tính đúng SUM(quantity * list_price * (1 - discount)) AS total_spent", "Thiếu công thức doanh thu SUM(quantity * list_price * (1 - discount)) AS total_spent"),
        (c) => check(c.hasGroupBy && c.hasOrderBy && /desc/.test(c.orderPart) && c.has(/\blimit\s+5\b/), "Có GROUP BY, ORDER BY total_spent DESC và LIMIT 5", "Thiếu GROUP BY hoặc ORDER BY total_spent DESC hoặc LIMIT 5")
      ]
    },
    "d2-sql3": {
      checks: [
        (c) => check(c.hasAllWords("orders", "order_items", "order_id") && c.has(/2018/), "Nối orders – order_items và lọc năm 2018", "Thiếu nối orders với order_items hoặc thiếu lọc năm 2018"),
        (c) => {
          const way1 = c.hasBikeRev && c.has(/sum\s*\(/) && c.has(/\/\s*count\s*\(\s*distinct\s+[a-z0-9_.]*order_date\s*\)/);
          const way2 = c.hasBikeRev && c.hasDerived && c.missingDerivedAlias === 0 && c.has(/avg\s*\(/) && c.has(/group\s+by[\s\S]*order_date/);
          return check(way1 || way2, "Tính đúng doanh thu trung bình theo ngày có giao dịch", c.missingDerivedAlias > 0 ? "Lỗi 1248: bảng dẫn xuất thiếu bí danh AS d!" : "Cần chia cho COUNT(DISTINCT order_date) hoặc dùng bảng dẫn xuất GROUP BY order_date rồi AVG(...)");
        },
        (c) => check(c.has(/month\s*\(/) && c.hasGroupBy && c.hasAllWords("month", "avg_daily_revenue"), "Gom nhóm theo tháng và đặt đúng bí danh month, avg_daily_revenue", "Thiếu GROUP BY MONTH(order_date) hoặc bí danh month, avg_daily_revenue")
      ],
      traps: [
        (c) => (c.missingDerivedAlias > 0 ? "⚠️ Lỗi 1248: bảng dẫn xuất trong FROM thiếu bí danh!" : null),
        (c) => (c.has(/avg\s*\(\s*[a-z0-9_.]*quantity\s*\*/) ? "⚠️ Bẫy Bike Store: AVG(quantity * list_price * (1-discount)) chỉ tính TB 1 dòng hàng, KHÔNG phải TB theo ngày!" : null)
      ]
    },
    "d2-sql4": {
      checks: [
        (c) => check(c.hasAllWords("stores", "orders", "order_items") && ((c.fold.match(/\bleft\s+(?:outer\s+)?join\b/g) || []).length >= 2), "Dùng 2 phép LEFT JOIN liên tiếp stores → orders → order_items", "Phải dùng LEFT JOIN liên tiếp ở CẢ hai mối nối (stores LEFT JOIN orders LEFT JOIN order_items) để không mất cửa hàng chưa có đơn!"),
        (c) => check(c.has(/sum\s*\(/) && c.hasBikeRev && c.hasIfNull && c.has(/,\s*0\s*\)/), "Tính SUM doanh thu và đổi NULL thành 0 bằng IFNULL/COALESCE", "Thiếu SUM doanh thu hoặc chưa bọc IFNULL(..., 0) / COALESCE(..., 0)"),
        (c) => check(c.hasGroupBy && c.hasAllWords("store_id", "store_name", "total_revenue") && c.hasOrderBy && /desc/.test(c.orderPart), "GROUP BY store_id, store_name và ORDER BY total_revenue DESC", "Thiếu GROUP BY store_id, store_name hoặc ORDER BY total_revenue DESC")
      ],
      traps: [
        (c) => (c.hasLeftJoin && /\binner\s+join\s+order_items\b/i.test(c.fold) ? "⚠️ Bẫy LEFT JOIN: nối thứ 2 dùng INNER JOIN order_items sẽ làm mất luôn các cửa hàng chưa có đơn!" : null)
      ]
    },

    // ==================== ĐỀ 03 ====================
    "d3-ra1": {
      checks: [
        (c) => check(c.hasSigma && c.has(/khoa\s*hoc\s*may\s*tinh/) && c.has(/namxb\s*>=\s*2020/), "Lọc đúng TenTL = 'Khoa học máy tính' và NamXB ≥ 2020 bằng σ", "Thiếu lọc σ với TenTL = 'Khoa học máy tính' và NamXB ≥ 2020"),
        (c) => check(c.hasAllWords("sach", "theloai") && c.hasJoin, "Nối đúng SACH và THELOAI theo MaTL", "Thiếu phép nối (⋈ hoặc *) giữa SACH và THELOAI"),
        (c) => check(c.hasPiCols("tensach", "tacgia"), "Chiếu đúng TenSach, TacGia bằng π", "Thiếu phép chiếu π_(TenSach, TacGia)")
      ]
    },
    "d3-ra2": {
      checks: [
        (c) => check(c.hasSigma && c.hasWord("bandoc") && c.has(/cntt/) && c.hasPiCols("sothe"), "Lọc đúng tập SoThe bạn đọc khoa 'CNTT'", "Thiếu lọc σ_(Khoa = 'CNTT')(BANDOC) và chiếu SoThe"),
        (c) => check(c.hasWord("muon") && c.hasPiCols("sothe") && c.hasDiff, "Chiếu SoThe từ MUON và dùng đúng phép trừ (−)", "Thiếu bước chiếu π_(SoThe)(MUON) và phép trừ (−)"),
        (c) => check(c.hasWord("bandoc") && c.hasJoin && c.hasPiCols("sothe", "hoten"), "Nối lại BANDOC để chiếu SoThe, HoTen", "Thiếu nối lại bảng BANDOC để chiếu đủ SoThe, HoTen")
      ]
    },
    "d3-ra3": {
      checks: [
        (c) => check(c.hasSigma && c.hasWord("sach") && c.has(/nguyen\s*nhat\s*anh/) && c.hasPiCols("masach"), "Tạo đúng tập số chia MaSach của 'Nguyễn Nhật Ánh'", "Thiếu lọc TacGia = 'Nguyễn Nhật Ánh' trên SACH rồi chiếu MaSach"),
        (c) => {
          const d = c.hasDivProjected("sothe", "masach", "muon");
          return check(d.ok, "Chiếu MUON về đúng 2 cột (SoThe, MaSach), bỏ NgayMuon & NgayTra", d.rawDivTrap ? "Bẫy phép chia: chưa chiếu bỏ NgayMuon, NgayTra khỏi bảng MUON!" : "Thiếu bước chiếu π_(SoThe, MaSach)(MUON)");
        },
        (c) => check(c.hasDiv, "Thực hiện đúng phép chia ÷", "Thiếu phép chia (÷)"),
        (c) => check(c.hasWord("bandoc") && c.hasJoin && c.hasPiCols("sothe", "hoten"), "Nối lại BANDOC và chiếu SoThe, HoTen", "Thiếu nối lại BANDOC và chiếu đủ SoThe, HoTen")
      ],
      traps: [
        (c) => (c.hasDivProjected("sothe", "masach", "muon").rawDivTrap ? "⚠️ Bẫy phép chia: phải chiếu π_(SoThe, MaSach)(MUON) bỏ cột NgayMuon, NgayTra trước khi chia!" : null)
      ]
    },
    "d3-ra4": {
      checks: [
        (c) => check(c.hasF && c.hasWord("masach") && c.has(/count\s*\(/) && c.hasWord("muon"), "Gom nhóm theo MaSach đếm số lượt mượn bằng ℱ", "Thiếu phép gom nhóm _(MaSach)ℱ_(COUNT(...))(MUON)"),
        (c) => check(c.hasF && c.has(/max\s*\(/), "Tìm giá trị lớn nhất MAX bằng lần ℱ thứ hai", "Thiếu bước ℱ_(MAX(...)) tìm số lượt mượn lớn nhất"),
        (c) => check(c.has(/=/) && (c.hasJoin || c.hasSigma), "Nối so bằng lấy mọi sách đồng hạng cao nhất", "Thiếu bước nối so bằng SL = M để lấy mọi sách đạt MAX"),
        (c) => check(c.hasWord("sach") && c.hasPiCols("masach", "tensach"), "Nối SACH và chiếu MaSach, TenSach", "Thiếu bước nối bảng SACH và chiếu π_(MaSach, TenSach)")
      ]
    },
    "d3-sql1": {
      checks: [
        (c) => check(c.hasSelect && c.hasWord("orders") && c.has(/2005/) && c.hasGroupBy && c.has(/month\s*\(\s*[a-z0-9_.]*orderdate\s*\)/), "Lọc năm 2005 và GROUP BY MONTH(orderDate)", "Thiếu lọc năm 2005 hoặc thiếu GROUP BY MONTH(orderDate)"),
        (c) => {
          const sumCond = c.has(/sum\s*\(\s*(if|case)\b/) && c.has(/shipped/) && c.has(/cancelled/) && !c.countIfZeroTrap;
          const cntNull = c.has(/count\s*\(\s*(if|case)\b/) && c.has(/null/) && c.has(/shipped/) && c.has(/cancelled/) && !c.countIfZeroTrap;
          return check(sumCond || cntNull, "Dùng đúng SUM(IF/CASE) cho cả 2 cột Shipped & Cancelled", c.countIfZeroTrap ? "Bẫy chết người: COUNT(IF(..., 1, 0)) đếm luôn cả số 0! Phải đổi thành SUM(IF(..., 1, 0))!" : "Thiếu đếm điều kiện SUM(IF(..., 1, 0)) hoặc SUM(CASE WHEN ... THEN 1 ELSE 0 END) cho cả Shipped và Cancelled");
        },
        (c) => check(c.hasAllWords("thang", "sodongiao", "sodonhuy"), "Đặt đủ 3 bí danh thang, soDonGiao, soDonHuy", "Thiếu bí danh thang, soDonGiao hoặc soDonHuy")
      ],
      traps: [
        (c) => (c.countIfZeroTrap ? "⚠️ Bẫy COUNT(IF(..., 1, 0)): COUNT đếm mọi giá trị khác NULL (kể cả số 0) ⇒ bắt buộc dùng SUM(IF(..., 1, 0))!" : null)
      ]
    },
    "d3-sql2": {
      checks: [
        (c) => check(c.hasSelect && c.selectCount >= 2 && c.hasWord("products") && (c.has(/\bproducts\s+(?:as\s+)?[a-z][a-z0-9_]*/i) || c.hasDerived), "Phân biệt đúng bảng ngoài và bảng trong (hoặc bảng dẫn xuất)", "Cần đặt bí danh phân biệt bảng ngoài (p) và bảng trong (p2) trên bảng products"),
        (c) => check(c.has(/avg\s*\(\s*[a-z0-9_.]*quantityinstock\s*\)/) && (c.has(/productline\s*=\s*[a-z0-9_.]*productline/) || (c.hasGroupBy && c.hasWord("productline"))), "Tính đúng AVG(quantityInStock) theo cùng productLine", "Thiếu điều kiện tương quan p2.productLine = p.productLine (hoặc GROUP BY productLine trong bảng tạm)"),
        (c) => check(c.has(/quantityinstock\s*>/) && c.hasAllWords("productcode", "productname", "productline", "quantityinstock"), "So sánh quantityInStock > AVG và chọn đủ 4 cột", "Thiếu so sánh quantityInStock > (...) hoặc thiếu 1 trong 4 cột cần hiển thị")
      ]
    },
    "d3-sql3": {
      checks: [
        (c) => check(c.hasAllWords("orders", "orderdetails", "payments", "customernumber") && c.hasClassicRev && c.has(/sum\s*\(\s*[a-z0-9_.]*amount\s*\)/) && c.selectCount >= 3, "Tách riêng 2 truy vấn tính tongMua và tongTra theo customerNumber", "Phải tách riêng 2 bảng dẫn xuất (hoặc 2 subquery) tính tongMua và tongTra để tránh nhân chéo số dòng!"),
        (c) => check(c.hasWord("customers") && c.missingDerivedAlias === 0 && (c.has(/\bjoin\b/) || c.selectCount >= 3), "Nối đúng bảng tạm (có đủ bí danh) với customers", c.missingDerivedAlias > 0 ? "Lỗi 1248: một trong 2 bảng dẫn xuất chưa đặt bí danh!" : "Thiếu nối bảng customers với 2 bảng tạm tính mua & trả"),
        (c) => check(c.hasIfNull && c.has(/-/) && c.hasWord("conno"), "Xử lý NULL bằng IFNULL/COALESCE và trừ đúng tongMua − tongTra AS conNo", "Thiếu IFNULL/COALESCE xử lý khách chưa thanh toán hoặc thiếu phép trừ AS conNo"),
        (c) => check(c.has(/>\s*0/), "Lọc đúng những khách hàng còn nợ > 0", "Thiếu điều kiện lọc còn nợ > 0")
      ],
      traps: [
        (c) => (c.selectCount < 2 && c.hasAllWords("orderdetails", "payments") ? "⚠️ Bẫy nhân chéo 4 bảng: nối trực tiếp orderdetails với payments trong 1 bảng làm tổng mua và tổng trả đều bị nhân sai nhiều lần!" : null),
        (c) => (c.missingDerivedAlias > 0 ? "⚠️ Lỗi 1248: bảng dẫn xuất trong FROM/JOIN thiếu bí danh!" : null)
      ]
    },
    "d3-sql4": {
      checks: [
        (c) => check(c.hasAllWords("products", "orderdetails", "productcode", "productline") && c.hasGroupBy, "Nối đúng products – orderdetails và GROUP BY productLine", "Thiếu nối products với orderdetails hoặc thiếu GROUP BY productLine"),
        (c) => check(c.has(/sum\s*\(\s*[a-z0-9_.]*quantityordered\s*\)/) && c.hasWord("totalordered"), "Tính đúng SUM(quantityOrdered) AS totalOrdered", "Thiếu SUM(quantityOrdered) AS totalOrdered"),
        (c) => {
          const wayAll = c.hasHaving && c.has(/>=\s*all\s*\(\s*select/);
          const wayMax = c.hasHaving && c.has(/=\s*\(\s*select\s+max\s*\(/) && c.missingDerivedAlias === 0;
          return check(wayAll || wayMax, "Dùng đúng HAVING >= ALL hoặc HAVING = (SELECT MAX FROM derived) để bắt đồng hạng", c.has(/\blimit\s+1\b/) ? "Đề yêu cầu không dùng LIMIT 1! Phải dùng HAVING >= ALL hoặc HAVING = (SELECT MAX(...) FROM (...) AS t)" : "Thiếu điều kiện bắt đồng hạng (>= ALL hoặc = SELECT MAX FROM bảng tạm)");
        }
      ],
      traps: [
        (c) => (c.has(/\blimit\s+1\b/) ? "⚠️ Đề lưu ý KHÔNG dùng LIMIT 1 kẻo bỏ sót các dòng sản phẩm đồng hạng lớn nhất!" : null),
        (c) => (c.missingDerivedAlias > 0 ? "⚠️ Lỗi 1248: bảng dẫn xuất trong FROM thiếu bí danh AS t!" : null)
      ]
    },

    // ==================== ĐỀ 04 ====================
    "d4-ra1": {
      checks: [
        (c) => check(c.hasSigma && c.hasWord("dean") && c.has(/ha\s*noi/) && c.hasWord("cungcap") && c.has(/soluong\s*>\s*100/), "Lọc đúng ThanhPho = 'Hà Nội' ở DEAN và SoLuong > 100 ở CUNGCAP", "Thiếu lọc σ với ThanhPho = 'Hà Nội' (DEAN) và SoLuong > 100 (CUNGCAP)"),
        (c) => {
          const all4 = c.hasAllWords("ncc", "thietbi", "dean", "cungcap") && c.hasJoin;
          // Trap: natural join NCC * DEAN directly without projecting away ThanhPho or using theta join on MaNCC
          const rawTrap = /\bncc\s*\*\s*dean\b|\bdean\s*\*\s*ncc\b/i.test(c.fold);
          const safeJoin = c.has(/bowtie|⋈/) && c.hasWord("mancc") || c.hasPiCols("mancc") || c.has(/ρ|\brho\b/);
          return check(all4 && !rawTrap && safeJoin, "Nối đúng 4 bảng và tránh được bẫy trùng cột ThanhPho giữa NCC và DEAN", rawTrap || !safeJoin ? "Bẫy ThanhPho: NCC và DEAN đều có cột ThanhPho! Không được nối tự nhiên (*) trực tiếp giữa kết quả chứa DEAN và NCC — phải dùng ⋈_(MaNCC=MaNCC) hoặc chiếu bỏ ThanhPho trước!" : "Thiếu nối đủ 4 bảng NCC, THIETBI, DEAN, CUNGCAP");
        },
        (c) => check(c.hasPiCols("tenncc", "tentb"), "Chiếu đúng TenNCC, TenTB bằng π", "Thiếu phép chiếu π_(TenNCC, TenTB)")
      ],
      traps: [
        (c) => (/\*\s*ncc\b|\bncc\s*\*/i.test(c.fold) && !c.has(/⋈/) && !c.hasPiCols("mancc", "matb") ? "⚠️ Bẫy trùng cột ThanhPho: dùng nối tự nhiên (*) với NCC khi còn cột ThanhPho của DEAN sẽ ép nhầm cả NCC cũng phải ở Hà Nội!" : null)
      ]
    },
    "d4-ra2": {
      checks: [
        (c) => check(c.hasSigma && c.hasAllWords("thietbi", "cungcap") && c.has(/mau\s*=\s*'do'/) && c.has(/mau\s*=\s*'xanh'/) && c.hasPiCols("mancc"), "Tìm đúng tập MaNCC cung cấp màu 'Đỏ' và tập màu 'Xanh'", "Thiếu lọc Mau = 'Đỏ' và Mau = 'Xanh' trên THIETBI nối CUNGCAP rồi chiếu MaNCC"),
        (c) => check(c.hasInter, "Dùng đúng phép giao (∩) giữa hai tập MaNCC", "Thiếu phép giao (∩) — không viết Mau='Đỏ' ∧ Mau='Xanh' trên cùng 1 dòng!"),
        (c) => check(c.hasWord("ncc") && c.hasJoin && c.hasPiCols("mancc", "tenncc"), "Nối lại NCC và chiếu MaNCC, TenNCC", "Thiếu nối lại bảng NCC để lấy đủ MaNCC, TenNCC")
      ]
    },
    "d4-ra3": {
      checks: [
        (c) => check(c.hasSigma && c.hasWord("thietbi") && c.has(/mau\s*=\s*'do'/) && c.hasPiCols("matb"), "Tạo đúng tập số chia TB_DO gồm 1 cột MaTB màu 'Đỏ'", "Thiếu lọc Mau = 'Đỏ' trên THIETBI rồi chiếu π_(MaTB)"),
        (c) => {
          const d = c.hasDivProjected("mancc", "matb", "cungcap");
          return check(d.ok && c.has(/mada\s*=\s*'da01'/), "Lọc MaDA = 'DA01' trên CUNGCAP và chiếu về đúng (MaNCC, MaTB)", d.rawDivTrap ? "Bẫy phép chia: chưa chiếu bỏ MaDA và SoLuong trước khi chia!" : "Thiếu lọc MaDA = 'DA01' trên CUNGCAP rồi chiếu π_(MaNCC, MaTB)");
        },
        (c) => check(c.hasDiv, "Thực hiện đúng phép chia ÷", "Thiếu phép chia (÷)"),
        (c) => check(c.hasWord("ncc") && c.hasJoin && c.hasPiCols("mancc", "tenncc"), "Nối lại NCC và chiếu MaNCC, TenNCC", "Thiếu nối lại NCC chiếu π_(MaNCC, TenNCC)")
      ]
    },
    "d4-ra4": {
      checks: [
        (c) => check(c.hasF && c.hasWord("mancc") && c.has(/sum\s*\(\s*soluong\s*\)/) && c.hasWord("cungcap"), "Gom nhóm theo MaNCC tính SUM(SoLuong) bằng ℱ", "Thiếu phép gom nhóm _(MaNCC)ℱ_(SUM(SoLuong))(CUNGCAP)"),
        (c) => check(c.hasSigma && c.has(/>\s*500/), "Lọc các nhóm có tổng > 500 bằng σ", "Thiếu phép chọn σ lọc tổng số lượng > 500"),
        (c) => check(c.hasWord("ncc") && c.hasJoin && c.hasPiCols("mancc", "tenncc"), "Nối lại NCC và chiếu MaNCC, TenNCC", "Thiếu bước nối bảng NCC và chiếu π_(MaNCC, TenNCC)")
      ]
    },
    "d4-sql1": {
      checks: [
        (c) => check(c.hasSelect && c.hasAllWords("orders", "order_items", "order_id") && (c.has(/\bjoin\b/) || c.hasWhere), "Nối đúng orders với order_items theo order_id", "Thiếu nối bảng orders và order_items theo order_id"),
        (c) => check(c.has(/sum\s*\(/) && c.hasBikeRev && c.has(/sum\s*\(\s*[a-z0-9_.]*quantity\s*\)/) && c.hasAllWords("totalrevenue", "totalsales"), "Tính đúng TotalRevenue và TotalSales bằng SUM", "Thiếu công thức SUM doanh thu (TotalRevenue) hoặc SUM(quantity) (TotalSales)"),
        (c) => check(c.has(/count\s*\(\s*distinct\s+[a-z0-9_.]*order_id\s*\)/) && c.has(/count\s*\(\s*distinct\s+[a-z0-9_.]*customer_id\s*\)/) && c.hasAllWords("totalorders", "totalcustomers"), "Dùng đúng COUNT(DISTINCT order_id) và COUNT(DISTINCT customer_id)", "Bẫy fan-out: bắt buộc dùng COUNT(DISTINCT order_id) và COUNT(DISTINCT customer_id) để không đếm trùng theo từng dòng order_items!")
      ],
      traps: [
        (c) => (!c.hasDistinct && c.has(/count\s*\(/) ? "⚠️ Bẫy đếm trùng (fan-out): nối orders với order_items làm 1 đơn nhân thành nhiều dòng — thiếu DISTINCT trong COUNT() sẽ đếm sai TotalOrders và TotalCustomers!" : null)
      ]
    },
    "d4-sql2": {
      checks: [
        (c) => check(c.hasSelect && c.hasAllWords("products", "product_id", "product_name"), "Chọn đủ product_id, product_name từ products", "Thiếu SELECT product_id, product_name FROM products"),
        (c) => {
          const way1 = c.hasLeftJoin && c.hasWord("order_items") && c.hasIsNull && !c.eqNullTrap;
          const way2 = c.hasNotExists && c.hasWord("order_items");
          const way3 = c.hasNotIn && c.hasWord("order_items");
          return check(way1 || way2 || way3, "Dùng đúng LEFT JOIN ... IS NULL / NOT EXISTS / NOT IN", c.eqNullTrap ? "Lỗi SQL: không viết '= NULL', phải viết 'IS NULL'!" : "Thiếu LEFT JOIN order_items ... WHERE oi.product_id IS NULL (hoặc NOT EXISTS)")
        }
      ]
    },
    "d4-sql3": {
      checks: [
        (c) => check(c.hasSelect && ((c.fold.match(/\bstaffs\b/g) || []).length >= 2), "Thực hiện SELF JOIN bảng staffs với 2 bí danh", "Cần tự nối (SELF JOIN) bảng staffs với chính nó bằng 2 bí danh khác nhau (vd s và m)"),
        (c) => check(c.hasLeftJoin && c.has(/manager_id\s*=\s*[a-z0-9_.]*staff_id|staff_id\s*=\s*[a-z0-9_.]*manager_id/), "Dùng LEFT JOIN và đúng điều kiện s.manager_id = m.staff_id", "Phải dùng LEFT JOIN (không dùng INNER JOIN kẻo mất quản lý cấp cao nhất) và nối manager_id = staff_id"),
        (c) => check(c.has(/\b(concat|concat_ws)\s*\(/) && c.hasIfNull && c.has(/khong\s*co/) && c.hasAllWords("staff_id", "staff_name", "manager_name"), "Ghép tên CONCAT và xử lý NULL thành 'Không có' bằng IFNULL/COALESCE", "Thiếu CONCAT ghép họ tên hoặc thiếu IFNULL/COALESCE đổi NULL thành 'Không có'")
      ]
    },
    "d4-sql4": {
      checks: [
        (c) => check(c.hasAllWords("stores", "orders", "order_items") && c.hasBikeRev && c.hasGroupBy && c.hasWord("store_id"), "Tính đúng doanh thu từng cửa hàng theo store_id", "Thiếu nối stores – orders – order_items, công thức doanh thu hoặc GROUP BY store_id"),
        (c) => check(c.hasDerived && c.missingDerivedAlias === 0 && c.has(/avg\s*\(/), "Tính đúng AVG doanh thu qua bảng dẫn xuất có bí danh", c.missingDerivedAlias > 0 ? "Lỗi 1248: bảng dẫn xuất trong FROM thiếu bí danh AS t!" : "Thiếu bảng dẫn xuất trong FROM (...) AS t để tính AVG doanh thu các cửa hàng"),
        (c) => check(c.hasHaving && />\s*\(\s*select\s+avg/.test(c.havingPart) && c.hasAllWords("store_id", "store_name", "total_revenue"), "So sánh đúng trong HAVING > (SELECT AVG(...)) và đủ 3 cột", "Thiếu điều kiện HAVING ... > (SELECT AVG(...)) hoặc thiếu tên cột store_id, store_name, total_revenue")
      ],
      traps: [
        (c) => (c.missingDerivedAlias > 0 ? "⚠️ Lỗi 1248: bảng dẫn xuất trong FROM bắt buộc phải đặt bí danh (AS t)!" : null)
      ]
    },

    // ==================== ĐỀ 05 ====================
    "d5-ra1": {
      checks: [
        (c) => check(c.hasSigma && c.hasWord("loai_tau") && c.has(/trongtai\s*>\s*50000/) && c.has(/thantau\s*=\s*'thep'/), "Lọc đúng TrongTai > 50000 ∧ ThanTau = 'Thép' trên LOAI_TAU", "Thiếu lọc σ với TrongTai > 50000 và ThanTau = 'Thép' trên LOAI_TAU"),
        (c) => check(c.hasWord("tau") && c.hasJoin, "Nối đúng TAU với kết quả lọc theo cột Loai", "Thiếu nối (⋈ hoặc *) giữa TAU và LOAI_TAU"),
        (c) => check(c.hasPiCols("tentau", "chutau"), "Chiếu đúng TenTau, ChuTau bằng π", "Thiếu phép chiếu π_(TenTau, ChuTau)")
      ]
    },
    "d5-ra2": {
      checks: [
        (c) => check(c.hasLeftOuter && c.hasAllWords("tau", "ghe_cang") && c.fold.indexOf("tau") < c.fold.indexOf("ghe_cang"), "Dùng đúng nối ngoài trái (⟕) với TAU bên trái và GHE_CANG bên phải", "Cần dùng phép nối ngoài trái (⟕) đặt TAU ở bên trái và GHE_CANG ở bên phải (không dùng ⋈ thường)"),
        (c) => check(c.hasPiCols("tentau", "chutau", "tencang"), "Chiếu đúng 3 cột TenTau, ChuTau, TenCang", "Thiếu phép chiếu π_(TenTau, ChuTau, TenCang)")
      ]
    },
    "d5-ra3": {
      checks: [
        (c) => check(c.hasSigma && c.hasAllWords("cang", "ghe_cang") && c.has(/nhat\s*ban/) && c.hasPiCols("tentau"), "Tìm đúng tập cảng 'Nhật Bản' và tập TenTau đã ghé", "Thiếu bước lọc QuocGia = 'Nhật Bản' trên CANG nối GHE_CANG lấy TenTau"),
        (c) => check(c.hasWord("tau") && c.hasDiff && c.hasPiCols("tentau"), "Dùng đúng phép trừ π_(TenTau)(TAU) − tập đã ghé", "Thiếu phép trừ (−): tất cả TenTau trừ đi các tàu đã ghé Nhật Bản"),
        (c) => check(c.hasWord("tau") && c.hasJoin && c.hasPiCols("tentau", "chutau"), "Nối lại TAU để chiếu đủ TenTau, ChuTau", "Thiếu bước nối lại bảng TAU để lấy đủ TenTau, ChuTau")
      ],
      traps: [
        (c) => (!c.hasDiff && c.has(/quocgia\s*(!=|<>)\s*'nhat\s*ban'/) ? "⚠️ Bẫy phổ biến: lọc QuocGia ≠ 'Nhật Bản' vẫn lấy nhầm tàu ghé cả Việt Nam lẫn Nhật Bản! Phải dùng phép trừ (−)." : null)
      ]
    },
    "d5-ra4": {
      checks: [
        (c) => check(c.hasSigma && c.hasWord("cang") && c.has(/viet\s*nam/) && c.hasPiCols("tencang"), "Tạo đúng tập số chia CangVN gồm 1 cột TenCang ở 'Việt Nam'", "Thiếu lọc QuocGia = 'Việt Nam' trên CANG và chiếu π_(TenCang)"),
        (c) => {
          const d = c.hasDivProjected("tentau", "tencang", "ghe_cang");
          return check(d.ok, "Chiếu GHE_CANG về đúng 2 cột (TenTau, TenCang), bỏ NgayDen & NgayDi", d.rawDivTrap ? "Bẫy phép chia: chưa chiếu bỏ NgayDen, NgayDi khỏi GHE_CANG!" : "Thiếu bước chiếu π_(TenTau, TenCang)(GHE_CANG)");
        },
        (c) => check(c.hasDiv && c.hasWord("tau") && c.hasJoin && c.hasPiCols("tentau", "chutau"), "Thực hiện phép chia ÷ và nối TAU chiếu TenTau, ChuTau", "Thiếu phép chia ÷ hoặc bước nối lại bảng TAU chiếu TenTau, ChuTau")
      ],
      traps: [
        (c) => (c.hasDivProjected("tentau", "tencang", "ghe_cang").rawDivTrap ? "⚠️ Bẫy phép chia: nhớ chiếu π_(TenTau, TenCang)(GHE_CANG) bỏ NgayDen, NgayDi trước khi chia!" : null)
      ]
    },
    "d5-sql1": {
      checks: [
        (c) => check(c.hasSelect && c.hasWord("orders") && c.has(/max\s*\(\s*[a-z0-9_.]*orderdate\s*\)/), "Tìm đúng ngày mới nhất bằng MAX(orderDate) từ orders", "Thiếu truy vấn con tìm MAX(orderDate) từ bảng orders"),
        (c) => {
          const ym = c.has(/year\s*\(/) && c.has(/month\s*\(/);
          const df = c.has(/date_format\s*\([^)]*%y-%m/);
          return check(ym || df, "So sánh đồng thời cả YEAR và MONTH (hoặc DATE_FORMAT '%Y-%m')", "Cần so sánh ĐỒNG THỜI cả YEAR(orderDate) và MONTH(orderDate) (hoặc DATE_FORMAT '%Y-%m') để không lấy nhầm tháng đó của năm cũ!");
        },
        (c) => check(c.hasAllWords("ordernumber", "orderdate", "status", "customernumber"), "Chọn đủ 4 cột orderNumber, orderDate, status, customerNumber", "Thiếu một trong 4 cột orderNumber, orderDate, status, customerNumber")
      ]
    },
    "d5-sql2": {
      checks: [
        (c) => check(c.hasAllWords("customers", "orders", "orderdetails") && c.hasDistinct && c.hasAllWords("customernumber", "customername"), "Nối đủ 3 bảng và dùng DISTINCT tránh trùng khách hàng", !c.hasDistinct ? "Thiếu từ khóa DISTINCT nên một khách có nhiều SP vượt TB sẽ bị lặp dòng!" : "Thiếu nối đủ 3 bảng customers – orders – orderdetails"),
        (c) => check(c.has(/avg\s*\(\s*[a-z0-9_.]*priceeach\s*\)/) && c.selectCount >= 2 && (c.has(/customernumber\s*=\s*[a-z0-9_.]*customernumber/) || (c.hasGroupBy && c.hasWord("customernumber"))), "Viết đúng subquery tương quan (hoặc bảng tạm) tính AVG(priceEach) của chính khách đó", "Thiếu subquery tương quan theo customerNumber (hoặc bảng tạm GROUP BY customerNumber) tính AVG(priceEach)"),
        (c) => check(c.has(/priceeach\s*>/), "So sánh đúng priceEach > AVG", "Thiếu điều kiện so sánh od.priceEach > (...)")
      ]
    },
    "d5-sql3": {
      checks: [
        (c) => check(c.hasAllWords("products", "orderdetails", "orders", "productcode", "ordernumber"), "Nối đúng 3 bảng products – orderdetails – orders", "Thiếu nối đủ 3 bảng products, orderdetails, orders"),
        (c) => check(c.has(/2003/) && c.has(/2004/) && c.has(/sum\s*\(/) && c.hasWord("quantityordered") && c.hasGroupBy, "Tính đúng tổng số lượng năm 2003 và 2004 theo từng sản phẩm", "Thiếu tính SUM(quantityOrdered) riêng cho năm 2003 và năm 2004 kèm GROUP BY"),
        (c) => check(c.has(/\//) && (c.hasHaving && c.has(/>\s*0/) || (c.hasDerived && c.missingDerivedAlias === 0 && /\b(?:inner\s+)?join\b/.test(c.fold))) && c.hasAllWords("productcode", "productname"), "Tính đúng tỉ lệ 2003/2004 và lọc bỏ trường hợp năm 2004 = 0", c.missingDerivedAlias > 0 ? "Lỗi 1248: bảng dẫn xuất thiếu bí danh!" : "Thiếu phép chia tỉ lệ qty2003 / qty2004 hoặc chưa lọc bỏ sản phẩm có qty2004 = 0")
      ],
      traps: [
        (c) => (c.missingDerivedAlias > 0 ? "⚠️ Lỗi 1248: bảng dẫn xuất thiếu bí danh!" : null)
      ]
    },
    "d5-sql4": {
      checks: [
        (c) => check(c.hasAllWords("products", "orderdetails", "productcode", "productname", "productline") && c.hasGroupBy, "Nối products – orderdetails và GROUP BY theo sản phẩm", "Thiếu nối products với orderdetails hoặc thiếu GROUP BY"),
        (c) => check(c.hasHaving && /count\s*\([^)]*\)\s*>\s*25/.test(c.havingPart), "Đúng ĐK1 trong HAVING: COUNT(...) > 25", "Thiếu điều kiện 1 trong HAVING: COUNT(DISTINCT orderNumber) > 25"),
        (c) => check(c.hasHaving && /avg\s*\(\s*[a-z0-9_.]*priceeach\s*-\s*[a-z0-9_.]*buyprice\s*\)\s*>\s*30/.test(c.havingPart), "Đúng ĐK2 trong HAVING: AVG(priceEach - buyPrice) > 30", "Thiếu điều kiện 2 trong HAVING: AVG(priceEach - buyPrice) > 30"),
        (c) => check(c.has(/buyprice\s*</) && c.has(/avg\s*\(\s*[a-z0-9_.]*msrp\s*\)/) && c.selectCount >= 2 && (c.has(/productline\s*=\s*[a-z0-9_.]*productline/) || c.hasDerived), "Đúng ĐK3: buyPrice < AVG(MSRP) cùng productLine", "Thiếu điều kiện 3: buyPrice < (SELECT AVG(p2.MSRP) FROM products p2 WHERE p2.productLine = p.productLine)")
      ]
    },

    // ==================== ĐỀ 06 ====================
    "d6-ra1": {
      checks: [
        (c) => check(c.hasSigma && c.has(/tenmon\s*=\s*'csdl'/) && c.has(/diem\s*>=\s*8/), "Lọc đúng TenMon = 'CSDL' và Diem ≥ 8 bằng σ", "Thiếu lọc σ với TenMon = 'CSDL' và Diem ≥ 8"),
        (c) => check(c.hasAllWords("monthi", "ts_diem", "thisinh") && c.hasJoin, "Nối đúng 3 bảng MONTHI – TS_DIEM – THISINH", "Thiếu nối đủ 3 bảng MONTHI, TS_DIEM, THISINH"),
        (c) => check(c.hasPiCols("sbd", "ho", "ten"), "Chiếu đúng SBD, Ho, Ten bằng π", "Thiếu phép chiếu π_(SBD, Ho, Ten)")
      ]
    },
    "d6-ra2": {
      checks: [
        (c) => check(c.hasSigma && c.hasAllWords("ts_diem", "monthi") && c.has(/csdl/) && c.has(/trr/) && c.hasPiCols("sbd"), "Lấy đúng tập SBD thi 'CSDL' và tập SBD thi 'TRR'", "Thiếu bước tìm tập SBD thi 'CSDL' và tập SBD thi 'TRR'"),
        (c) => check(c.hasDiff, "Dùng đúng phép trừ (−): SBD_CSDL − SBD_TRR", "Thiếu phép trừ (−) giữa hai tập SBD"),
        (c) => check(c.hasWord("thisinh") && c.hasJoin && c.hasPiCols("sbd", "ho", "ten"), "Nối lại THISINH và chiếu SBD, Ho, Ten", "Thiếu nối lại bảng THISINH và chiếu đủ SBD, Ho, Ten")
      ]
    },
    "d6-ra3": {
      checks: [
        (c) => check(c.hasSigma && c.hasWord("monthi") && c.has(/thoigian\s*>=\s*90/) && c.hasPiCols("mamon"), "Tạo đúng tập số chia MaMon có ThoiGian ≥ 90", "Thiếu lọc ThoiGian ≥ 90 trên MONTHI và chiếu π_(MaMon)"),
        (c) => {
          const d = c.hasDivProjected("sbd", "mamon", "ts_diem");
          return check(d.ok, "Chiếu bỏ cột Diem: π_(SBD, MaMon)(TS_DIEM)", d.rawDivTrap ? "Bẫy phép chia: chưa chiếu bỏ cột Diem khỏi TS_DIEM trước khi chia!" : "Thiếu bước chiếu π_(SBD, MaMon)(TS_DIEM)");
        },
        (c) => check(c.hasDiv && c.hasWord("thisinh") && c.hasJoin && c.hasPiCols("sbd", "ho", "ten"), "Thực hiện phép chia ÷ và nối THISINH chiếu SBD, Ho, Ten", "Thiếu phép chia ÷ hoặc nối lại THISINH chiếu SBD, Ho, Ten")
      ],
      traps: [
        (c) => (c.hasDivProjected("sbd", "mamon", "ts_diem").rawDivTrap ? "⚠️ Bẫy phép chia: phải chiếu π_(SBD, MaMon)(TS_DIEM) bỏ cột Diem trước khi chia!" : null)
      ]
    },
    "d6-ra4": {
      checks: [
        (c) => check(c.hasAllWords("thisinh", "ts_diem") && c.hasJoin && c.hasF && c.hasWord("maphong") && c.has(/avg\s*\(\s*diem\s*\)/), "Nối THISINH – TS_DIEM và dùng _(MaPhong)ℱ_(AVG(Diem))", "Thiếu nối THISINH – TS_DIEM hoặc thiếu _(MaPhong)ℱ_(AVG(Diem))"),
        (c) => check(c.hasF && c.has(/max\s*\(/), "Dùng lần ℱ thứ hai để lấy MAX(DiemTB)", "Thiếu bước ℱ_(MAX(...)) tìm điểm TB phòng cao nhất"),
        (c) => check(c.has(/=/) && c.hasWord("phong") && c.hasPiCols("maphong", "diadiem"), "Nối so bằng rồi nối PHONG chiếu MaPhong, DiaDiem", "Thiếu nối so bằng DiemTB = MaxDiem hoặc nối PHONG chiếu MaPhong, DiaDiem")
      ]
    },
    "d6-sql1": {
      checks: [
        (c) => check(c.hasAllWords("bacsi", "khambenh", "mabs") && c.has(/2025/) && (c.has(/\bjoin\b/) || c.hasWhere), "Nối đúng BACSI – KHAMBENH và lọc năm 2025", "Thiếu nối BACSI với KHAMBENH hoặc thiếu lọc năm 2025"),
        (c) => check(c.has(/count\s*\(\s*(?:[a-z0-9_.]*makb|\*)\s*\)/) && c.has(/count\s*\(\s*distinct\s+[a-z0-9_.]*mabn\s*\)/) && c.has(/sum\s*\(\s*[a-z0-9_.]*chiphi\s*\)/), "Tính đúng COUNT lượt khám, COUNT(DISTINCT MaBN) và SUM(ChiPhi)", "Kiểm tra lại đủ 3 hàm: COUNT(MaKB), COUNT(DISTINCT MaBN) (đừng quên DISTINCT!) và SUM(ChiPhi)"),
        (c) => check(c.hasGroupBy && c.hasWord("chuyenkhoa") && c.hasHaving && />\s*20/.test(c.havingPart) && c.hasOrderBy && /desc/.test(c.orderPart), "GROUP BY ChuyenKhoa, HAVING > 20 và ORDER BY tongChiPhi DESC", "Thiếu GROUP BY ChuyenKhoa, HAVING > 20 hoặc ORDER BY tongChiPhi DESC")
      ],
      traps: [
        (c) => (!c.hasDistinct && c.hasWord("mabn") ? "⚠️ Bẫy đếm trùng bệnh nhân: một bệnh nhân có thể khám nhiều lần nên phải dùng COUNT(DISTINCT MaBN)!" : null)
      ]
    },
    "d6-sql2": {
      checks: [
        (c) => check(c.hasSelect && c.hasAllWords("bacsi", "mabs", "hoten", "chuyenkhoa"), "Chọn đủ MaBS, HoTen, ChuyenKhoa từ bảng BACSI", "Thiếu SELECT MaBS, HoTen, ChuyenKhoa FROM BACSI"),
        (c) => check(c.has(/2025/) && (c.has(/month\s*\([^)]*\)\s*=\s*12/) || c.has(/2025-12-01.*2025-12-31/) || c.has(/2025-12/)), "Lọc đúng tháng 12 năm 2025", "Thiếu điều kiện thời gian tháng 12 năm 2025"),
        (c) => {
          const wayNotExists = c.hasNotExists && c.hasWord("khambenh");
          const wayNotIn = c.hasNotIn && c.hasWord("khambenh");
          // Check LEFT JOIN: date filter MUST be in ON (before WHERE), NOT after WHERE!
          const wherePart = c.fold.split(/\bwhere\b/i)[1] || "";
          const leftJoinDateInWhere = c.hasLeftJoin && !c.hasNotExists && /\b(2025|ngaykham)\b/.test(wherePart);
          const wayLeftJoin = c.hasLeftJoin && c.hasWord("khambenh") && c.hasIsNull && !c.eqNullTrap && !leftJoinDateInWhere;
          return check(wayNotExists || wayNotIn || wayLeftJoin, "Dùng đúng NOT EXISTS / NOT IN / LEFT JOIN (điều kiện tháng 12 đặt trong ON)", leftJoinDateInWhere ? "Bẫy LEFT JOIN chết người: đặt điều kiện tháng 12/2025 dưới WHERE sẽ biến LEFT JOIN thành INNER JOIN (ra 0 dòng)! Phải đưa lên mệnh đề ON hoặc dùng NOT EXISTS." : "Thiếu NOT EXISTS / NOT IN / LEFT JOIN ... IS NULL");
        }
      ],
      traps: [
        (c) => {
          const wherePart = c.fold.split(/\bwhere\b/i)[1] || "";
          return c.hasLeftJoin && !c.hasNotExists && /\b(2025|ngaykham)\b/.test(wherePart)
            ? "⚠️ Bẫy LEFT JOIN kinh điển: lọc NgayKham tháng 12/2025 ở WHERE sẽ loại sạch các dòng NULL của LEFT JOIN ⇒ ra 0 dòng! Phải chuyển điều kiện ngày vào mệnh đề ON."
            : null;
        }
      ]
    },
    "d6-sql3": {
      checks: [
        (c) => check(c.hasAllWords("benhnhan", "khambenh", "bacsi") && c.has(/chuyenkhoa\s*=\s*'noi'/), "Nối đủ BENHNHAN – KHAMBENH – BACSI và lọc ChuyenKhoa = 'Nội'", "Thiếu đủ 3 bảng BENHNHAN, KHAMBENH, BACSI hoặc thiếu lọc ChuyenKhoa = 'Nội'"),
        (c) => {
          const doubleNotExists = (c.fold.match(/\bnot\s+exists\b/g) || []).length >= 2;
          const cntDistinct = c.hasGroupBy && c.hasHaving && /count\s*\(\s*distinct\s+[a-z0-9_.]*mabs\s*\)/.test(c.havingPart);
          return check(cntDistinct || doubleNotExists, "Dùng đúng COUNT(DISTINCT MaBS) trong HAVING (hoặc Double NOT EXISTS)", "Thiếu COUNT(DISTINCT kb.MaBS) trong HAVING (hoặc 2 lần NOT EXISTS lồng nhau)!");
        },
        (c) => {
          const doubleNotExists = (c.fold.match(/\bnot\s+exists\b/g) || []).length >= 2;
          const eqSub = c.hasHaving && /=\s*\(\s*select\s+count\s*\(/.test(c.havingPart) && c.selectCount >= 2;
          return check(eqSub || doubleNotExists, "So sánh bằng với tổng số bác sĩ khoa 'Nội' (hoặc Double NOT EXISTS)", "Thiếu so sánh = (SELECT COUNT(*) FROM BACSI WHERE ChuyenKhoa = 'Nội')");
        }
      ],
      traps: [
        (c) => (c.hasHaving && /count\s*\(\s*[a-z0-9_.*]+\s*\)/.test(c.havingPart) && !/distinct/.test(c.havingPart) ? "⚠️ Bẫy phép chia SQL: thiếu DISTINCT trong COUNT(DISTINCT kb.MaBS) — nếu 1 bệnh nhân khám cùng 1 bác sĩ nhiều lần sẽ bị đếm sai!" : null)
      ]
    },
    "d6-sql4": {
      checks: [
        (c) => check(c.hasAllWords("bacsi", "khambenh", "mabs", "hoten", "chuyenkhoa") && c.has(/sum\s*\(\s*[a-z0-9_.]*chiphi\s*\)/) && c.hasGroupBy, "Nối BACSI – KHAMBENH, tính SUM(ChiPhi) và GROUP BY đúng", "Thiếu nối BACSI – KHAMBENH, SUM(ChiPhi) hoặc GROUP BY"),
        (c) => check(c.hasDerived && c.missingDerivedAlias === 0 && c.has(/avg\s*\(/) && c.selectCount >= 3, "Viết đúng bảng dẫn xuất (có bí danh AS t) tính AVG tổng chi phí mỗi bác sĩ", c.missingDerivedAlias > 0 ? "Lỗi 1248: bảng dẫn xuất trong FROM chưa đặt bí danh AS t!" : "Thiếu bảng dẫn xuất FROM (SELECT SUM(ChiPhi) ... GROUP BY MaBS) AS t để tính AVG"),
        (c) => check(c.hasHaving && />\s*\(\s*select\s+avg/.test(c.havingPart) && c.hasOrderBy && /desc/.test(c.orderPart) && c.has(/\blimit\s+3\b/), "So sánh trong HAVING, sắp giảm dần và LIMIT 3", "Thiếu HAVING > (SELECT AVG(...)), ORDER BY DESC hoặc LIMIT 3")
      ],
      traps: [
        (c) => (c.missingDerivedAlias > 0 ? "⚠️ Lỗi 1248: bảng dẫn xuất trong FROM bắt buộc phải đặt bí danh (AS t)!" : null),
        (c) => (c.has(/avg\s*\(\s*sum\s*\(/) ? "⚠️ Lỗi SQL: không được viết lồng trực tiếp AVG(SUM(ChiPhi)), phải tách bảng dẫn xuất!" : null)
      ]
    }
  };

  function round2(n) {
    return Math.round(n * 100) / 100;
  }

  // ==========================================================================
  // BỘ XÁC THỰC CHẠY THỬ THỰC TẾ TRÊN CSDL MẪU (RA_ENGINE & SQL_ENGINE)
  // ==========================================================================
  const EXPECTED_CACHE = {};

  function normValKey(v) {
    if (v === null || v === undefined) return "NULL";
    if (typeof v === "number") return "N:" + (Math.round(v * 1e4) / 1e4);
    const s = String(v).trim();
    if (!/^\d{4}-\d{2}-\d{2}/.test(s) && s !== "" && !Number.isNaN(Number(s))) {
      return "N:" + (Math.round(Number(s) * 1e4) / 1e4);
    }
    return "S:" + s.toLowerCase();
  }

  function rowKey(row) {
    return row.map(normValKey).join(" || ");
  }

  function formatCell(v) {
    if (v === null || v === undefined) return "NULL";
    if (typeof v === "number") {
      return Number.isInteger(v) ? String(v) : String(Math.round(v * 1000) / 1000);
    }
    return String(v);
  }

  function cmpSortVal(a, b) {
    if (a === null || a === undefined) return b === null || b === undefined ? 0 : -1;
    if (b === null || b === undefined) return 1;
    if (typeof a === "number" && typeof b === "number") {
      if (Math.abs(a - b) < 1e-6) return 0;
      return a < b ? -1 : 1;
    }
    const sa = String(a).trim(), sb = String(b).trim();
    if (sa === sb) return 0;
    return sa < sb ? -1 : 1;
  }

  function getExpectedResult(key, isRa) {
    if (EXPECTED_CACHE[key]) return EXPECTED_CACHE[key];
    const specs = window.ESSAY_QUESTION_SPECS;
    const dbs = window.ESSAY_TEST_DBS;
    if (!specs || !dbs || !specs[key]) return null;
    const spec = specs[key];
    const db = dbs[spec.db];
    if (!db) return null;
    const engine = isRa ? window.RA_ENGINE : window.SQL_ENGINE;
    if (!engine) return null;
    const res = engine.execute(spec.ref, db);
    if (!res.ok) return null;
    EXPECTED_CACHE[key] = { spec, db, res };
    return EXPECTED_CACHE[key];
  }

  function runExecutionCheck(key, q, rawText) {
    const isRa = q.type === "ra";
    const expBundle = getExpectedResult(key, isRa);
    if (!expBundle) return null;

    const { spec, db, res: expected } = expBundle;
    const engine = isRa ? window.RA_ENGINE : window.SQL_ENGINE;
    const actual = engine.execute(rawText, db);

    if (!actual.ok) {
      return {
        status: "error",
        reason: "runtime_error",
        msg: actual.error,
        diagnostics: actual.diagnostics || [],
        expected: { cols: expected.cols, rows: expected.rows },
        actual: null
      };
    }

    const diagnostics = actual.diagnostics || [];
    const baseRefs = actual.referencedBaseTables || [];
    if (baseRefs.length === 0) {
      return {
        status: "error",
        reason: "no_base_table",
        msg: "Câu truy vấn chưa tham chiếu bảng dữ liệu nào trong lược đồ đề bài!",
        diagnostics,
        expected: { cols: expected.cols, rows: expected.rows },
        actual: { cols: actual.cols, rows: actual.rows }
      };
    }

    // Check column count
    if (actual.cols.length !== expected.cols.length) {
      return {
        status: "mismatch",
        reason: "wrong_cols",
        msg: `Sai số cột kết quả: bài em trả về ${actual.cols.length} cột (${actual.cols.join(", ")}) nhưng đề yêu cầu ${expected.cols.length} cột (${expected.cols.join(", ")}).`,
        diagnostics,
        expected: { cols: expected.cols, rows: expected.rows },
        actual: { cols: actual.cols, rows: actual.rows },
        missingRows: [],
        extraRows: []
      };
    }

    // Align columns by column name (case-insensitive) when all expected names match uniquely, else positional
    let colOrder = expected.cols.map((_, i) => i);
    const actLow = actual.cols.map((c) => String(c || "").trim().toLowerCase());
    const expLow = expected.cols.map((c) => String(c || "").trim().toLowerCase());
    const mapped = expLow.map((ec) => actLow.indexOf(ec));
    if (mapped.every((idx) => idx !== -1) && new Set(mapped).size === mapped.length) {
      colOrder = mapped;
    }

    const alignedActualRows = actual.rows.map((r) => colOrder.map((i) => r[i]));

    // Multiset comparison (catches duplicates when DISTINCT is missing, wrong rows, missing rows, extra rows!)
    const expCounts = new Map();
    const expSample = new Map();
    for (const r of expected.rows) {
      const k = rowKey(r);
      expCounts.set(k, (expCounts.get(k) || 0) + 1);
      if (!expSample.has(k)) expSample.set(k, r);
    }

    const actCounts = new Map();
    const actSample = new Map();
    for (const r of alignedActualRows) {
      const k = rowKey(r);
      actCounts.set(k, (actCounts.get(k) || 0) + 1);
      if (!actSample.has(k)) actSample.set(k, r);
    }

    const missingRows = [];
    for (const [k, cnt] of expCounts.entries()) {
      const got = actCounts.get(k) || 0;
      for (let d = 0; d < cnt - got; d++) missingRows.push(expSample.get(k));
    }

    const extraRows = [];
    for (const [k, cnt] of actCounts.entries()) {
      const want = expCounts.get(k) || 0;
      for (let d = 0; d < cnt - want; d++) extraRows.push(actSample.get(k));
    }

    if (missingRows.length > 0 || extraRows.length > 0) {
      let msg;
      if (alignedActualRows.length === 0) {
        msg = `Kết quả chạy thử ra 0 DÒNG (rỗng!), trong khi đáp án chuẩn có ${expected.rows.length} dòng!`;
      } else if (extraRows.length > 0 && missingRows.length === 0) {
        // Check if extra rows are duplicates of valid rows (missing DISTINCT!)
        const allDup = extraRows.every((r) => expCounts.has(rowKey(r)));
        msg = allDup
          ? `Kết quả bị TRÙNG LẶP thêm ${extraRows.length} dòng (ra ${alignedActualRows.length} dòng thay vì ${expected.rows.length} dòng — kiểm tra lại DISTINCT / phép nối)!`
          : `Kết quả bị DƯ ${extraRows.length} dòng sai (ra ${alignedActualRows.length} dòng thay vì ${expected.rows.length} dòng)!`;
      } else if (missingRows.length > 0 && extraRows.length === 0) {
        msg = `Kết quả bị THIẾU ${missingRows.length} dòng đúng (chỉ ra ${alignedActualRows.length}/${expected.rows.length} dòng)!`;
      } else {
        msg = `Kết quả SAI dữ liệu: thiếu ${missingRows.length} dòng đúng và dư ${extraRows.length} dòng sai!`;
      }
      return {
        status: "mismatch",
        reason: "wrong_rows",
        msg,
        diagnostics,
        expected: { cols: expected.cols, rows: expected.rows },
        actual: { cols: actual.cols, rows: alignedActualRows },
        missingRows,
        extraRows
      };
    }

    // Check ordering if question explicitly requires ORDER BY
    if (spec.orderMatters && typeof spec.sortCol === "number" && alignedActualRows.length > 1) {
      let orderOk = true;
      for (let i = 1; i < alignedActualRows.length; i++) {
        const c = cmpSortVal(alignedActualRows[i - 1][spec.sortCol], alignedActualRows[i][spec.sortCol]);
        if (spec.sortDir === "DESC" && c < 0) { orderOk = false; break; }
        if (spec.sortDir === "ASC" && c > 0) { orderOk = false; break; }
      }
      if (!orderOk) {
        return {
          status: "mismatch",
          reason: "wrong_order",
          msg: `Đúng đủ ${expected.rows.length} dòng nhưng SAI THỨ TỰ SẮP XẾP (đề yêu cầu sắp xếp ${spec.sortDir === "DESC" ? "giảm dần DESC" : "tăng dần ASC"})!`,
          diagnostics,
          expected: { cols: expected.cols, rows: expected.rows },
          actual: { cols: actual.cols, rows: alignedActualRows },
          missingRows: [],
          extraRows: []
        };
      }
    }

    return {
      status: "match",
      reason: "exact_match",
      msg: `Chạy thử trên CSDL mẫu: KHỚP 100% (${alignedActualRows.length}/${expected.rows.length} dòng, đúng ${expected.cols.length} cột)!`,
      diagnostics,
      expected: { cols: expected.cols, rows: expected.rows },
      actual: { cols: actual.cols, rows: alignedActualRows },
      missingRows: [],
      extraRows: []
    };
  }

  // Pick which rubric item best corresponds to an execution failure when structural regexes all passed
  function pickTargetRubricIndex(items, exec) {
    const foldText = (s) => foldVi(String(s || "").toLowerCase());
    const findPassing = (re) => items.findIndex((it) => it.ok && re.test(foldText(it.text)));

    if (exec.reason === "wrong_order") {
      const idx = findPassing(/order\s*by|sap\s*xep|desc|asc|tang\s*dan|giam\s*dan/);
      if (idx !== -1) return idx;
    }
    if (exec.reason === "wrong_cols") {
      const idx = findPassing(/chieu|chon\s*dung|hien\s*thi|cot|pi\b|π/);
      if (idx !== -1) return idx;
    }
    // Check self_op diagnostic first (e.g., SV_L01 ∩ SV_L01 -> fail the ∩ rubric item!)
    const selfOp = (exec.diagnostics || []).find((d) => d.type === "self_op");
    if (selfOp) {
      const opPatterns = {
        "∩": /∩|giao|ca\s*hai/,
        "−": /−|tru\b|khong\s*co|chua/,
        "÷": /÷|chia|tat\s*ca/,
        "∪": /∪|hop\b/
      };
      const pat = opPatterns[selfOp.op];
      if (pat) {
        const idx = findPassing(pat);
        if (idx !== -1) return idx;
      }
    }
    // Check runtime error keywords
    if (exec.status === "error") {
      const errFold = foldText(exec.msg);
      if (/1248|dan\s*xuat|bi\s*danh/.test(errFold)) {
        const idx = findPassing(/dan\s*xuat|bi\s*danh|as\s*t|avg/);
        if (idx !== -1) return idx;
      }
      if (/having|ham\s*nhom/.test(errFold)) {
        const idx = findPassing(/having|gom\s*nhom|group\s*by/);
        if (idx !== -1) return idx;
      }
      if (/chia|÷/.test(errFold)) {
        const idx = findPassing(/chia|÷/);
        if (idx !== -1) return idx;
      }
      if (/kha\s*hop|∩|−|∪/.test(errFold)) {
        const idx = findPassing(/kha\s*hop|tru|giao|∩|−/);
        if (idx !== -1) return idx;
      }
    }
    // Otherwise pick the highest-point item that is currently passing
    let bestIdx = -1;
    let bestPts = -1;
    items.forEach((it, idx) => {
      if (it.ok && it.pts > bestPts) {
        bestPts = it.pts;
        bestIdx = idx;
      }
    });
    return bestIdx !== -1 ? bestIdx : items.length - 1;
  }

  function gradeEssay(q, rawText) {
    const key = q.sourceId || q.id;
    const rule = RULES[key];
    const trimmed = String(rawText || "").trim();

    if (trimmed.length < 6) {
      return {
        score: 0,
        maxScore: q.points,
        empty: true,
        checkedIndices: [],
        items: q.rubric.map((r) => ({ pts: r.pts, text: r.text, ok: false, reason: "Chưa viết câu trả lời" })),
        traps: [],
        exec: null
      };
    }

    const ctx = makeCtx(trimmed, q.type);
    const traps = [];

    // Global SQL sanity traps
    if (q.type === "sql") {
      if (ctx.eqNullTrap) traps.push("⚠️ Lỗi SQL: tuyệt đối không so sánh bằng `= NULL` hoặc `!= NULL`, hãy dùng `IS NULL` / `IS NOT NULL`!");
      if (ctx.missingDerivedAlias > 0) traps.push("⚠️ Lỗi MySQL 1248: Bảng dẫn xuất trong FROM/JOIN bắt buộc phải đặt bí danh (ví dụ: AS t)!");
      if (ctx.aggInWhereTrap) traps.push("⚠️ Lỗi SQL: Không được dùng hàm nhóm (COUNT/SUM/AVG/MIN/MAX) trực tiếp trong WHERE — hãy dùng HAVING hoặc subquery!");
      if (ctx.countIfZeroTrap) traps.push("⚠️ Bẫy COUNT(IF(..., 1, 0)): COUNT đếm cả số 0 nên sẽ đếm sạch mọi dòng! Hãy dùng SUM(IF(..., 1, 0)).");
    }

    if (rule && Array.isArray(rule.traps)) {
      rule.traps.forEach((fn) => {
        const msg = fn(ctx);
        if (msg && !traps.includes(msg)) traps.push(msg);
      });
    }

    // 1. Run REAL execution engine on the adversarial sample database!
    const exec = runExecutionCheck(key, q, trimmed);
    if (exec && Array.isArray(exec.diagnostics)) {
      exec.diagnostics.forEach((d) => {
        const m = "⚠️ " + d.msg;
        if (!traps.includes(m)) traps.push(m);
      });
    }

    // 2. Evaluate structural rubric items
    let items = [];
    if (rule && Array.isArray(rule.checks) && rule.checks.length === q.rubric.length) {
      items = q.rubric.map((r, i) => {
        const res = rule.checks[i](ctx);
        return { pts: r.pts, text: r.text, ok: !!res.ok, reason: res.reason };
      });
    } else if (exec) {
      // Smart execution-driven rubric evaluator for Slide Exercises & dynamic problems
      if (exec.status === "mismatch" && exec.reason === "wrong_order") {
        // Every row & column matched; only ORDER BY failed!
        items = q.rubric.map((r) => ({ pts: r.pts, text: r.text, ok: true, reason: `Đạt: ${r.text}` }));
      } else {
        items = q.rubric.map((r) => {
          const rFold = foldVi(r.text.toLowerCase());
          // Extract technical identifiers (table/column/keyword tokens with uppercase or underscores or SQL keywords)
          const techTokens = (r.text.match(/\b[A-Za-z_][A-Za-z0-9_]{1,}\b/g) || [])
            .filter((t) => /[A-Z_]/.test(t) || /^(select|from|where|join|left|inner|group|having|order|limit|distinct|count|sum|avg|min|max|ifnull|coalesce|concat|concat_ws|substring|year|month|between|like|in|not|exists|null|asc|desc|all)$/i.test(t));
          const uniqueToks = Array.from(new Set(techTokens.map((t) => foldVi(t.toLowerCase()))));
          const matchedToks = uniqueToks.filter((t) => ctx.hasWord(t));

          // Check operator requirements explicitly named in rubric item
          let opOk = true;
          if (/÷|phep chia/.test(rFold) && !ctx.hasDiv) opOk = false;
          if (/∩|phep giao/.test(rFold) && !ctx.hasInter) opOk = false;
          if (/∪|phep hop/.test(rFold) && !ctx.has(/∪|\bunion\b/)) opOk = false;
          if (/−|phep tru/.test(rFold) && !ctx.hasDiff) opOk = false;
          if (/ℱ|gom nhom.*f\b/.test(rFold) && !ctx.hasF) opOk = false;
          if (/order\s*by/.test(rFold) && !ctx.hasOrderBy) opOk = false;
          if (/group\s*by/.test(rFold) && !ctx.hasGroupBy) opOk = false;
          if (/having/.test(rFold) && !ctx.hasHaving) opOk = false;
          if (/left\s*join/.test(rFold) && !ctx.hasLeftJoin && !ctx.hasNotExists && !ctx.hasNotIn) opOk = false;

          const tokRatio = uniqueToks.length ? matchedToks.length / uniqueToks.length : (exec.status === "match" ? 1 : 0);
          const passed = opOk && tokRatio >= 0.5;
          return {
            pts: r.pts,
            text: r.text,
            ok: passed,
            reason: passed ? `Đã thể hiện ý: ${r.text}` : `Chưa đạt ý: ${r.text}`
          };
        });
      }
    } else {
      const lower = ctx.fold;
      const kws = q.keywords || [];
      const hits = kws.filter((k) => lower.includes(foldVi(k.toLowerCase()))).length;
      const ratio = kws.length ? hits / kws.length : 0;
      const passCount = Math.round(ratio * q.rubric.length);
      items = q.rubric.map((r, i) => ({
        pts: r.pts,
        text: r.text,
        ok: i < passCount,
        reason: i < passCount ? "Khớp từ khóa trọng tâm" : "Chưa đủ từ khóa trọng tâm"
      }));
    }

    // 3. Reconcile REAL execution verdict with rubric items (NO false 100% passes, AND accept valid alternative ways!)
    if (exec) {
      const hasSelfOp = (exec.diagnostics || []).some((d) => d.type === "self_op");

      if (exec.status === "match" && !hasSelfOp) {
        // Real execution matched 100% of rows, columns & ordering!
        // Accept any equivalent alternative syntax (e.g. CTE, Double NOT EXISTS, T1-T2 division, single-line RA)!
        items = items.map((it) =>
          it.ok
            ? it
            : { ...it, ok: true, reason: `Đạt (xác thực chạy thử khớp 100% trên CSDL mẫu): ${it.text}` }
        );
      } else if (exec.status === "mismatch") {
        const selfOp = (exec.diagnostics || []).find((d) => d.type === "self_op");
        const failReason = selfOp
          ? `${selfOp.msg} (${exec.msg})`
          : `Sai kết quả khi chạy thử: ${exec.msg}`;

        // Always fail the offending rubric item if self_op detected OR if all regex items blindly passed!
        const targetIdx = pickTargetRubricIndex(items, exec);
        if (selfOp || items.every((it) => it.ok)) {
          items[targetIdx] = { ...items[targetIdx], ok: false, reason: failReason };
        }

        // If query produced ZERO overlap with expected rows (e.g. 0 rows or 100% wrong rows), cap partial credit <= 50%
        const expectedTotal = exec.expected ? exec.expected.rows.length : 0;
        const zeroOverlap = exec.reason === "wrong_rows" && expectedTotal > 0 && exec.missingRows.length >= expectedTotal;
        if (zeroOverlap) {
          const cap = round2(q.points * 0.5);
          let cur = items.reduce((s, it) => s + (it.ok ? it.pts : 0), 0);
          while (cur > cap + 1e-6) {
            const idx = pickTargetRubricIndex(items, exec);
            if (!items[idx].ok) break;
            items[idx] = { ...items[idx], ok: false, reason: `Chạy thử không ra được dòng đúng nào: ${exec.msg}` };
            cur = items.reduce((s, it) => s + (it.ok ? it.pts : 0), 0);
          }
        }
      } else if (exec.status === "error") {
        // Syntax / runtime error: CANNOT get full score; cap at <= 50% (only partial credit for valid pieces)
        const errReason = `Lỗi cú pháp / chạy thử: ${exec.msg}`;
        const cap = round2(q.points * 0.5);
        let cur = items.reduce((s, it) => s + (it.ok ? it.pts : 0), 0);
        if (items.every((it) => it.ok) || cur > cap + 1e-6) {
          const firstIdx = pickTargetRubricIndex(items, exec);
          items[firstIdx] = { ...items[firstIdx], ok: false, reason: errReason };
          cur = items.reduce((s, it) => s + (it.ok ? it.pts : 0), 0);
          while (cur > cap + 1e-6) {
            const idx = pickTargetRubricIndex(items, exec);
            if (!items[idx].ok) break;
            items[idx] = { ...items[idx], ok: false, reason: errReason };
            cur = items.reduce((s, it) => s + (it.ok ? it.pts : 0), 0);
          }
        }
      }
    }

    const checkedIndices = [];
    let score = 0;
    items.forEach((it, idx) => {
      if (it.ok) {
        checkedIndices.push(idx);
        score += it.pts;
      }
    });

    return {
      score: round2(score),
      maxScore: q.points,
      empty: false,
      checkedIndices,
      items,
      traps,
      exec
    };
  }

  window.ESSAY_GRADER = {
    gradeEssay,
    RULES,
    formatCell
  };
})();
