/* ============================================================================
   REAL MYSQL-DIALECT SQL PARSER & EXECUTION ENGINE (100% CLIENT-SIDE)
   Hỗ trợ: WITH CTE, SELECT DISTINCT, INNER/LEFT/RIGHT/CROSS JOIN, ON/USING,
   WHERE (logic 3 giá trị NULL), GROUP BY, HAVING, ORDER BY, LIMIT, UNION,
   Subquery (vô hướng, tương quan, bảng dẫn xuất FROM/JOIN, IN/NOT IN, EXISTS,
   ALL/ANY), hàm nhóm COUNT/SUM/AVG/MIN/MAX, IF, CASE, CONCAT/CONCAT_WS,
   IFNULL/COALESCE, YEAR/MONTH/DAY/QUARTER/DATE_FORMAT, SUBSTRING, REPLACE...
   Bắt thật các lỗi MySQL: ERROR 1248, ERROR 1242, ERROR 1111, = NULL, NOT IN NULL!
   ============================================================================ */

(function () {
  "use strict";

  const RESERVED = new Set([
    "SELECT", "DISTINCT", "FROM", "WHERE", "JOIN", "INNER", "LEFT", "RIGHT",
    "OUTER", "CROSS", "ON", "USING", "GROUP", "BY", "HAVING", "ORDER", "ASC",
    "DESC", "LIMIT", "OFFSET", "UNION", "ALL", "ANY", "SOME", "AS", "AND",
    "OR", "NOT", "IS", "NULL", "IN", "EXISTS", "BETWEEN", "LIKE", "CASE",
    "WHEN", "THEN", "ELSE", "END", "WITH", "TRUE", "FALSE"
  ]);

  const AGG_FUNCS = new Set(["COUNT", "SUM", "AVG", "MIN", "MAX"]);

  function normKey(s) {
    return String(s || "").trim().toLowerCase();
  }

  function isNull(v) {
    return v === null || v === undefined;
  }

  function cmpVal(a, b) {
    if (isNull(a) || isNull(b)) return null;
    if (typeof a === "number" && typeof b === "number") {
      if (Math.abs(a - b) < 1e-9) return 0;
      return a < b ? -1 : 1;
    }
    // Check date-like strings YYYY-MM-DD before numeric coercion
    const sa = String(a).trim();
    const sb = String(b).trim();
    if (/^\d{4}-\d{2}-\d{2}/.test(sa) && /^\d{4}-\d{2}-\d{2}/.test(sb)) {
      if (sa === sb) return 0;
      return sa < sb ? -1 : 1;
    }
    const na = Number(sa), nb = Number(sb);
    if (!Number.isNaN(na) && !Number.isNaN(nb) && sa !== "" && sb !== "") {
      if (Math.abs(na - nb) < 1e-9) return 0;
      return na < nb ? -1 : 1;
    }
    const la = sa.toLowerCase(), lb = sb.toLowerCase();
    if (la === lb) return 0;
    return la < lb ? -1 : 1;
  }

  function valKey(v) {
    if (isNull(v)) return "N";
    if (typeof v === "number") return "D:" + (Math.round(v * 1e5) / 1e5);
    return "S:" + String(v).trim().toLowerCase();
  }

  function tupleKey(arr) {
    return arr.map(valKey).join("|");
  }

  function parseDateParts(v) {
    if (isNull(v)) return null;
    const m = String(v).trim().match(/^(\d{4})-(\d{1,2})-(\d{1,2})/);
    if (!m) return null;
    return { y: Number(m[1]), m: Number(m[2]), d: Number(m[3]) };
  }

  function pad2(n) {
    return n < 10 ? "0" + n : String(n);
  }

  function likeMatch(str, pat) {
    if (isNull(str) || isNull(pat)) return null;
    const escaped = String(pat).replace(/[.+^${}()|[\]\\]/g, "\\$&").replace(/%/g, ".*").replace(/_/g, ".");
    return new RegExp("^" + escaped + "$", "i").test(String(str));
  }

  // ============================================================================
  // TOKENIZER
  // ============================================================================
  function tokenize(sql) {
    const tokens = [];
    let i = 0;
    const len = sql.length;

    while (i < len) {
      const ch = sql[i];
      if (/\s/.test(ch)) { i++; continue; }

      // Line comments -- or #
      if ((ch === "-" && sql[i + 1] === "-") || ch === "#") {
        while (i < len && sql[i] !== "\n") i++;
        continue;
      }
      // Block comments /* ... */
      if (ch === "/" && sql[i + 1] === "*") {
        i += 2;
        while (i < len && !(sql[i] === "*" && sql[i + 1] === "/")) i++;
        i += 2;
        continue;
      }

      // Quoted string '...' or "..."
      if (ch === "'" || ch === '"' || ch === "‘" || ch === "’" || ch === "“" || ch === "”") {
        const closeCh = ch === "‘" || ch === "’" ? "’" : ch === "“" || ch === "”" ? "”" : ch;
        let j = i + 1;
        let val = "";
        while (j < len) {
          if (sql[j] === "\\" && j + 1 < len) {
            val += sql[j + 1];
            j += 2;
            continue;
          }
          if (sql[j] === closeCh || (closeCh === "’" && sql[j] === "'") || (closeCh === "”" && sql[j] === '"')) {
            if (sql[j + 1] === sql[j]) {
              val += sql[j];
              j += 2;
              continue;
            }
            j++;
            break;
          }
          val += sql[j];
          j++;
        }
        tokens.push({ type: "STR", val, pos: i });
        i = j;
        continue;
      }

      // Backtick identifier `name`
      if (ch === "`") {
        let j = i + 1;
        let val = "";
        while (j < len && sql[j] !== "`") { val += sql[j++]; }
        tokens.push({ type: "IDENT", val, pos: i });
        i = j + 1;
        continue;
      }

      // Number
      if (/[0-9]/.test(ch)) {
        let j = i;
        while (j < len && /[0-9]/.test(sql[j])) j++;
        if (sql[j] === "." && /[0-9]/.test(sql[j + 1] || "")) {
          j++;
          while (j < len && /[0-9]/.test(sql[j])) j++;
        }
        tokens.push({ type: "NUM", val: Number(sql.slice(i, j)), pos: i });
        i = j;
        continue;
      }

      // Two-char comparison operators
      const two = sql.slice(i, i + 2);
      if (two === ">=" || two === "<=" || two === "!=" || two === "<>") {
        tokens.push({ type: "OP", val: two === "<>" ? "!=" : two, pos: i });
        i += 2;
        continue;
      }
      if (ch === "≥") { tokens.push({ type: "OP", val: ">=", pos: i }); i++; continue; }
      if (ch === "≤") { tokens.push({ type: "OP", val: "<=", pos: i }); i++; continue; }
      if (ch === "≠") { tokens.push({ type: "OP", val: "!=", pos: i }); i++; continue; }
      if (ch === "−" || ch === "–") { tokens.push({ type: "OP", val: "-", pos: i }); i++; continue; }

      if ("=<>+-*/%(),.;".includes(ch)) {
        tokens.push({ type: "OP", val: ch, pos: i });
        i++;
        continue;
      }

      // Word / Identifier
      if (/[\p{L}_]/u.test(ch)) {
        let j = i + 1;
        while (j < len && /[\p{L}0-9_]/u.test(sql[j])) j++;
        const word = sql.slice(i, j);
        const up = word.toUpperCase();
        if (RESERVED.has(up)) {
          tokens.push({ type: "KW", val: up, raw: word, pos: i });
        } else {
          tokens.push({ type: "IDENT", val: word, pos: i });
        }
        i = j;
        continue;
      }

      throw new Error(`Ký tự không hợp lệ trong câu SQL: '${ch}'`);
    }

    tokens.push({ type: "EOF", val: "", pos: len });
    return tokens;
  }

  // ============================================================================
  // PARSER
  // ============================================================================
  function parseSql(rawSql) {
    const tokens = tokenize(rawSql);
    let pos = 0;

    function peek(off = 0) {
      return tokens[Math.min(pos + off, tokens.length - 1)];
    }
    function next() {
      return tokens[pos++];
    }
    function isKw(w) {
      return peek().type === "KW" && peek().val === w;
    }
    function matchKw(w) {
      if (isKw(w)) { next(); return true; }
      return false;
    }
    function expectKw(w) {
      if (!matchKw(w)) {
        throw new Error(`Lỗi cú pháp SQL: mong đợi từ khóa '${w}' nhưng gặp '${peek().raw || peek().val || "cuối câu"}'`);
      }
    }
    function isOp(v) {
      return peek().type === "OP" && peek().val === v;
    }
    function matchOp(v) {
      if (isOp(v)) { next(); return true; }
      return false;
    }
    function expectOp(v, ctx) {
      if (!matchOp(v)) {
        throw new Error(`Lỗi cú pháp SQL: mong đợi '${v}'${ctx ? " " + ctx : ""} nhưng gặp '${peek().raw || peek().val || "cuối câu"}'`);
      }
    }

    // Parse optional alias (must NOT consume SQL clause keywords!)
    function parseOptionalAlias() {
      if (matchKw("AS")) {
        const tk = peek();
        if (tk.type === "IDENT" || tk.type === "STR" || (tk.type === "KW" && !["SELECT", "FROM", "WHERE", "GROUP", "HAVING", "ORDER", "LIMIT", "JOIN", "INNER", "LEFT", "RIGHT", "ON", "UNION"].includes(tk.val))) {
          next();
          return tk.raw || tk.val;
        }
        throw new Error(`Thiếu tên bí danh sau AS gần '${tk.val}'`);
      }
      if (peek().type === "IDENT") {
        return next().val;
      }
      return null;
    }

    function parseQuery() {
      let ctes = [];
      if (matchKw("WITH")) {
        do {
          const nameTk = peek();
          if (nameTk.type !== "IDENT") throw new Error("Thiếu tên CTE sau WITH");
          const name = next().val;
          expectKw("AS");
          expectOp("(", "mở CTE");
          const sub = parseSelectUnion();
          expectOp(")", "đóng CTE");
          ctes.push({ name, query: sub });
        } while (matchOp(","));
      }
      const main = parseSelectUnion();
      main.ctes = ctes;
      return main;
    }

    function parseSelectUnion() {
      let left = parseSelectCore();
      while (matchKw("UNION")) {
        const all = matchKw("ALL");
        const right = parseSelectCore();
        left = { kind: "UNION", all, left, right };
      }
      return left;
    }

    function parseSelectCore() {
      expectKw("SELECT");
      const distinct = matchKw("DISTINCT");

      // Select items
      const items = [];
      do {
        if (isOp("*")) {
          next();
          items.push({ kind: "STAR", table: null });
        } else if (peek().type === "IDENT" && peek(1).type === "OP" && peek(1).val === "." && peek(2).type === "OP" && peek(2).val === "*") {
          const tbl = next().val;
          next(); next();
          items.push({ kind: "STAR", table: tbl });
        } else {
          const expr = parseExpr();
          const alias = parseOptionalAlias();
          items.push({ kind: "ITEM", expr, alias });
        }
      } while (matchOp(","));

      let from = [];
      if (matchKw("FROM")) {
        from = parseFromClause();
      }

      let where = null;
      if (matchKw("WHERE")) {
        where = parseExpr();
      }

      let groupBy = null;
      if (matchKw("GROUP")) {
        expectKw("BY");
        groupBy = [];
        do {
          groupBy.push(parseExpr());
        } while (matchOp(","));
      }

      let having = null;
      if (matchKw("HAVING")) {
        having = parseExpr();
      }

      let orderBy = null;
      if (matchKw("ORDER")) {
        expectKw("BY");
        orderBy = [];
        do {
          const expr = parseExpr();
          let dir = "ASC";
          if (matchKw("DESC")) dir = "DESC";
          else matchKw("ASC");
          orderBy.push({ expr, dir });
        } while (matchOp(","));
      }

      let limit = null;
      if (matchKw("LIMIT")) {
        const first = parseExpr();
        if (matchOp(",")) {
          const count = parseExpr();
          limit = { offset: first, count };
        } else if (matchKw("OFFSET")) {
          const offset = parseExpr();
          limit = { offset, count: first };
        } else {
          limit = { offset: null, count: first };
        }
      }

      return { kind: "SELECT", distinct, items, from, where, groupBy, having, orderBy, limit };
    }

    function parseTableFactor() {
      if (matchOp("(")) {
        if (isKw("SELECT") || isKw("WITH")) {
          const sub = parseQuery();
          expectOp(")", "đóng bảng dẫn xuất (subquery trong FROM/JOIN)");
          const alias = parseOptionalAlias();
          if (!alias) {
            throw new Error("Lỗi MySQL 1248: Bảng dẫn xuất trong FROM/JOIN bắt buộc phải có bí danh (ví dụ: AS t)!");
          }
          return { kind: "SUBQUERY_TABLE", query: sub, alias };
        }
        // Parenthesized join factor
        const inner = parseTableFactor();
        expectOp(")", "đóng ngoặc FROM");
        return inner;
      }
      const tk = peek();
      if (tk.type !== "IDENT") {
        throw new Error(`Mong đợi tên bảng sau FROM/JOIN nhưng gặp '${tk.raw || tk.val || "trống"}'`);
      }
      const table = next().val;
      const alias = parseOptionalAlias() || table;
      return { kind: "BASE_TABLE", table, alias };
    }

    function parseFromClause() {
      const joins = [];
      let first = parseTableFactor();
      joins.push({ joinType: "BASE", factor: first, on: null, using: null });

      while (true) {
        if (matchOp(",")) {
          const f = parseTableFactor();
          joins.push({ joinType: "CROSS", factor: f, on: null, using: null });
          continue;
        }
        let jType = null;
        if (matchKw("INNER")) { expectKw("JOIN"); jType = "INNER"; }
        else if (matchKw("LEFT")) { matchKw("OUTER"); expectKw("JOIN"); jType = "LEFT"; }
        else if (matchKw("RIGHT")) { matchKw("OUTER"); expectKw("JOIN"); jType = "RIGHT"; }
        else if (matchKw("CROSS")) { expectKw("JOIN"); jType = "CROSS"; }
        else if (matchKw("JOIN")) { jType = "INNER"; }
        else break;

        const factor = parseTableFactor();
        let on = null;
        let using = null;
        if (matchKw("ON")) {
          on = parseExpr();
        } else if (matchKw("USING")) {
          expectOp("(", "sau USING");
          using = [];
          do {
            if (peek().type !== "IDENT") throw new Error("Thiếu tên cột trong USING(...)");
            using.push(next().val);
          } while (matchOp(","));
          expectOp(")", "đóng USING");
        }
        joins.push({ joinType: jType, factor, on, using });
      }
      return joins;
    }

    // Expression Grammar
    function parseExpr() { return parseOr(); }

    function parseOr() {
      let left = parseAnd();
      while (matchKw("OR")) {
        const right = parseAnd();
        left = { kind: "OR", left, right };
      }
      return left;
    }

    function parseAnd() {
      let left = parseNot();
      while (matchKw("AND")) {
        const right = parseNot();
        left = { kind: "AND", left, right };
      }
      return left;
    }

    function parseNot() {
      if (matchKw("NOT")) {
        return { kind: "NOT", expr: parseNot() };
      }
      return parseComparison();
    }

    function parseComparison() {
      let left = parseAdd();

      // IS [NOT] NULL
      if (matchKw("IS")) {
        const neg = matchKw("NOT");
        expectKw("NULL");
        return { kind: "IS_NULL", expr: left, negated: neg };
      }

      // [NOT] IN / BETWEEN / LIKE
      let negated = false;
      if (isKw("NOT") && (peek(1).type === "KW" && ["IN", "BETWEEN", "LIKE"].includes(peek(1).val))) {
        next();
        negated = true;
      }

      if (matchKw("IN")) {
        expectOp("(", "sau IN");
        if (isKw("SELECT") || isKw("WITH")) {
          const sub = parseQuery();
          expectOp(")", "đóng IN subquery");
          return { kind: "IN_SUB", expr: left, query: sub, negated };
        }
        const list = [];
        do { list.push(parseExpr()); } while (matchOp(","));
        expectOp(")", "đóng danh sách IN");
        return { kind: "IN_LIST", expr: left, list, negated };
      }

      if (matchKw("BETWEEN")) {
        const low = parseAdd();
        expectKw("AND");
        const high = parseAdd();
        return { kind: "BETWEEN", expr: left, low, high, negated };
      }

      if (matchKw("LIKE")) {
        const pat = parseAdd();
        return { kind: "LIKE", expr: left, pattern: pat, negated };
      }

      // Standard comparison (=, !=, <, >, <=, >=) with optional ALL / ANY / SOME subquery
      if (peek().type === "OP" && ["=", "!=", "<", ">", "<=", ">="].includes(peek().val)) {
        const op = next().val;
        if (matchKw("ALL")) {
          expectOp("(", "sau ALL");
          const sub = parseQuery();
          expectOp(")", "đóng ALL subquery");
          return { kind: "CMP_QUANT", op, quant: "ALL", left, query: sub };
        }
        if (matchKw("ANY") || matchKw("SOME")) {
          expectOp("(", "sau ANY/SOME");
          const sub = parseQuery();
          expectOp(")", "đóng ANY subquery");
          return { kind: "CMP_QUANT", op, quant: "ANY", left, query: sub };
        }
        const right = parseAdd();
        return { kind: "CMP", op, left, right };
      }

      return left;
    }

    function parseAdd() {
      let left = parseMul();
      while (peek().type === "OP" && (peek().val === "+" || peek().val === "-")) {
        const op = next().val;
        const right = parseMul();
        left = { kind: "ARITH", op, left, right };
      }
      return left;
    }

    function parseMul() {
      let left = parseUnary();
      while (peek().type === "OP" && (peek().val === "*" || peek().val === "/" || peek().val === "%")) {
        const op = next().val;
        const right = parseUnary();
        left = { kind: "ARITH", op, left, right };
      }
      return left;
    }

    function parseUnary() {
      if (matchOp("-")) return { kind: "NEG", expr: parseUnary() };
      if (matchOp("+")) return parseUnary();
      if (matchKw("EXISTS")) {
        expectOp("(", "sau EXISTS");
        const sub = parseQuery();
        expectOp(")", "đóng EXISTS subquery");
        return { kind: "EXISTS", query: sub };
      }
      return parsePrimary();
    }

    function parsePrimary() {
      const tk = peek();
      if (tk.type === "NUM") { next(); return { kind: "LIT", val: tk.val }; }
      if (tk.type === "STR") { next(); return { kind: "LIT", val: tk.val }; }
      if (matchKw("NULL")) return { kind: "LIT", val: null };
      if (matchKw("TRUE")) return { kind: "LIT", val: 1 };
      if (matchKw("FALSE")) return { kind: "LIT", val: 0 };

      // CASE ... END
      if (matchKw("CASE")) {
        let baseExpr = null;
        if (!isKw("WHEN")) {
          baseExpr = parseExpr();
        }
        const branches = [];
        while (matchKw("WHEN")) {
          const cond = parseExpr();
          expectKw("THEN");
          const res = parseExpr();
          branches.push({ cond, res });
        }
        let elseExpr = null;
        if (matchKw("ELSE")) {
          elseExpr = parseExpr();
        }
        expectKw("END");
        return { kind: "CASE", baseExpr, branches, elseExpr };
      }

      // Parenthesized expression or scalar subquery
      if (matchOp("(")) {
        if (isKw("SELECT") || isKw("WITH")) {
          const sub = parseQuery();
          expectOp(")", "đóng truy vấn con");
          return { kind: "SCALAR_SUB", query: sub };
        }
        const e = parseExpr();
        expectOp(")", "đóng ngoặc biểu thức");
        return e;
      }

      // Function call or column reference
      if (tk.type === "IDENT" || (tk.type === "KW" && tk.val === "LEFT" && peek(1).val === "(") || (tk.type === "KW" && tk.val === "RIGHT" && peek(1).val === "(")) {
        const name = next().val;
        if (matchOp("(")) {
          const up = name.toUpperCase();
          if (AGG_FUNCS.has(up)) {
            let distinct = false;
            let arg = null;
            if (isOp("*")) {
              next();
              arg = { kind: "STAR" };
            } else {
              distinct = matchKw("DISTINCT");
              arg = parseExpr();
            }
            expectOp(")", `đóng hàm ${up}`);
            return { kind: "AGG", fn: up, distinct, arg };
          }
          // Regular scalar function (IF, YEAR, MONTH, CONCAT, IFNULL, etc.)
          const args = [];
          if (!isOp(")")) {
            do {
              if (up === "CAST" && args.length === 1) break;
              args.push(parseExpr());
            } while (matchOp(","));
          }
          // Support CAST(x AS SIGNED/DECIMAL/CHAR)
          if (up === "CAST" && matchKw("AS")) {
            const typeName = next().val;
            if (matchOp("(")) {
              while (!isOp(")") && peek().type !== "EOF") next();
              matchOp(")");
            }
            args.push({ kind: "LIT", val: typeName });
          }
          expectOp(")", `đóng hàm ${name}`);
          return { kind: "FUNC", fn: up, args };
        }
        if (matchOp(".")) {
          if (peek().type !== "IDENT" && peek().type !== "KW") {
            throw new Error(`Thiếu tên cột sau '${name}.'`);
          }
          const colTk = next();
          const col = colTk.raw || colTk.val;
          return { kind: "COL", table: name, name: col };
        }
        return { kind: "COL", table: null, name };
      }

      throw new Error(`Lỗi cú pháp SQL gần '${tk.raw || tk.val || "cuối câu"}'`);
    }

    const ast = parseQuery();
    matchOp(";");
    if (peek().type !== "EOF") {
      throw new Error(`Thừa từ khóa/ký tự ngoài câu SQL gần '${peek().raw || peek().val}'`);
    }
    return ast;
  }

  // ============================================================================
  // AST VALIDATION HELPERS
  // ============================================================================
  function containsAggOutsideSubquery(node) {
    if (!node) return false;
    if (node.kind === "AGG") return true;
    if (["SCALAR_SUB", "IN_SUB", "EXISTS", "CMP_QUANT"].includes(node.kind)) return false;
    for (const k of ["left", "right", "expr", "low", "high", "pattern", "baseExpr", "elseExpr"]) {
      if (node[k] && containsAggOutsideSubquery(node[k])) return true;
    }
    if (node.args && node.args.some(containsAggOutsideSubquery)) return true;
    if (node.list && node.list.some(containsAggOutsideSubquery)) return true;
    if (node.branches && node.branches.some((b) => containsAggOutsideSubquery(b.cond) || containsAggOutsideSubquery(b.res))) return true;
    return false;
  }

  function checkNestedAgg(node, insideAgg) {
    if (!node) return;
    if (node.kind === "AGG") {
      if (insideAgg) {
        throw new Error(`Lỗi SQL (1111): Không được lồng hàm tổng hợp '${node.fn}(...)' bên trong hàm tổng hợp khác — hãy tách bảng dẫn xuất trong FROM!`);
      }
      if (node.arg && node.arg.kind !== "STAR") checkNestedAgg(node.arg, true);
      return;
    }
    if (["SCALAR_SUB", "IN_SUB", "EXISTS", "CMP_QUANT"].includes(node.kind)) return;
    for (const k of ["left", "right", "expr", "low", "high", "pattern", "baseExpr", "elseExpr"]) {
      if (node[k]) checkNestedAgg(node[k], insideAgg);
    }
    if (node.args) node.args.forEach((a) => checkNestedAgg(a, insideAgg));
    if (node.list) node.list.forEach((a) => checkNestedAgg(a, insideAgg));
    if (node.branches) node.branches.forEach((b) => { checkNestedAgg(b.cond, insideAgg); checkNestedAgg(b.res, insideAgg); });
  }

  // ============================================================================
  // EVALUATOR
  // ============================================================================
  // Row context: { tables: { aliasLow: { colLow: val, ... } }, flatCols: [ { alias, col, val } ], outerRow, aliases (SELECT aliases) }
  function makeJoinedRow(tableMap, outerRow) {
    return { tables: tableMap, outerRow: outerRow || null, aliases: null };
  }

  function mergeRowMaps(a, b) {
    const out = {};
    for (const k of Object.keys(a)) out[k] = a[k];
    for (const k of Object.keys(b)) out[k] = b[k];
    return out;
  }

  function resolveColInRow(rowCtx, table, name, allowAliases) {
    const cn = normKey(name);
    if (table) {
      const tn = normKey(table);
      if (rowCtx.tables[tn]) {
        if (cn in rowCtx.tables[tn]) return { found: true, val: rowCtx.tables[tn][cn] };
        throw new Error(`Cột '${table}.${name}' không tồn tại trong bảng '${table}'`);
      }
      if (rowCtx.outerRow) {
        return resolveColInRow(rowCtx.outerRow, table, name, false);
      }
      throw new Error(`Không tìm thấy bảng/bí danh '${table}' trong mệnh đề FROM/JOIN`);
    }

    // Unqualified column: check local tables first
    const hits = [];
    for (const tn of Object.keys(rowCtx.tables)) {
      if (cn in rowCtx.tables[tn]) hits.push(rowCtx.tables[tn][cn]);
    }
    if (hits.length >= 1) return { found: true, val: hits[0] };

    // Optional SELECT aliases (allowed in GROUP BY / HAVING / ORDER BY in MySQL, FORBIDDEN in WHERE!)
    if (allowAliases && rowCtx.aliases && cn in rowCtx.aliases) {
      return { found: true, val: rowCtx.aliases[cn] };
    }

    // Check outer correlated scope
    if (rowCtx.outerRow) {
      return resolveColInRow(rowCtx.outerRow, null, name, false);
    }

    // Give helpful hint if it matches a SELECT alias during WHERE!
    if (!allowAliases && rowCtx.selectAliasNames && rowCtx.selectAliasNames.has(cn)) {
      throw new Error(`Lỗi MySQL: Không thể dùng bí danh '${name}' trong WHERE vì WHERE chạy TRƯỚC SELECT!`);
    }
    throw new Error(`Cột '${name}' không tồn tại trong các bảng của mệnh đề FROM`);
  }

  function evalScalarFunc(fn, args) {
    if (fn === "IF") {
      return args[0] ? args[1] : args[2];
    }
    if (fn === "IFNULL") {
      return isNull(args[0]) ? args[1] : args[0];
    }
    if (fn === "COALESCE") {
      for (const a of args) if (!isNull(a)) return a;
      return null;
    }
    if (fn === "NULLIF") {
      return !isNull(args[0]) && !isNull(args[1]) && cmpVal(args[0], args[1]) === 0 ? null : args[0];
    }
    if (fn === "CONCAT") {
      if (args.some(isNull)) return null;
      return args.map(String).join("");
    }
    if (fn === "CONCAT_WS") {
      if (isNull(args[0])) return null;
      const sep = String(args[0]);
      return args.slice(1).filter((a) => !isNull(a)).map(String).join(sep);
    }
    if (fn === "YEAR") { const p = parseDateParts(args[0]); return p ? p.y : null; }
    if (fn === "MONTH") { const p = parseDateParts(args[0]); return p ? p.m : null; }
    if (fn === "DAY" || fn === "DAYOFMONTH") { const p = parseDateParts(args[0]); return p ? p.d : null; }
    if (fn === "QUARTER") { const p = parseDateParts(args[0]); return p ? Math.ceil(p.m / 3) : null; }
    if (fn === "DATE_FORMAT") {
      const p = parseDateParts(args[0]);
      if (!p || isNull(args[1])) return null;
      return String(args[1])
        .replace(/%Y/g, String(p.y))
        .replace(/%m/g, pad2(p.m))
        .replace(/%c/g, String(p.m))
        .replace(/%d/g, pad2(p.d))
        .replace(/%e/g, String(p.d));
    }
    if (fn === "DATEDIFF") {
      const a = parseDateParts(args[0]), b = parseDateParts(args[1]);
      if (!a || !b) return null;
      const da = Date.UTC(a.y, a.m - 1, a.d);
      const db = Date.UTC(b.y, b.m - 1, b.d);
      return Math.round((da - db) / 86400000);
    }
    if (fn === "LOWER" || fn === "LCASE") return isNull(args[0]) ? null : String(args[0]).toLowerCase();
    if (fn === "UPPER" || fn === "UCASE") return isNull(args[0]) ? null : String(args[0]).toUpperCase();
    if (fn === "TRIM") return isNull(args[0]) ? null : String(args[0]).trim();
    if (fn === "CHAR_LENGTH" || fn === "LENGTH") return isNull(args[0]) ? null : String(args[0]).length;
    if (fn === "SUBSTRING" || fn === "SUBSTR") {
      if (isNull(args[0]) || isNull(args[1])) return null;
      const s = String(args[0]);
      const start = Number(args[1]) - 1; // 1-indexed in MySQL!
      if (start < 0) return "";
      return args.length >= 3 ? s.substr(start, Number(args[2])) : s.substr(start);
    }
    if (fn === "LEFT") return isNull(args[0]) ? null : String(args[0]).slice(0, Number(args[1]));
    if (fn === "RIGHT") {
      if (isNull(args[0])) return null;
      const n = Number(args[1]);
      return n <= 0 ? "" : String(args[0]).slice(-n);
    }
    if (fn === "REPLACE") {
      if (isNull(args[0]) || isNull(args[1]) || isNull(args[2])) return null;
      // Case-sensitive just like MySQL!
      return String(args[0]).split(String(args[1])).join(String(args[2]));
    }
    if (fn === "ROUND") {
      if (isNull(args[0])) return null;
      const d = args.length >= 2 ? Number(args[1]) : 0;
      const f = Math.pow(10, d);
      return Math.round(Number(args[0]) * f) / f;
    }
    if (fn === "ABS") return isNull(args[0]) ? null : Math.abs(Number(args[0]));
    if (fn === "FLOOR") return isNull(args[0]) ? null : Math.floor(Number(args[0]));
    if (fn === "CEIL" || fn === "CEILING") return isNull(args[0]) ? null : Math.ceil(Number(args[0]));
    if (fn === "CAST") {
      if (isNull(args[0])) return null;
      const t = String(args[1] || "").toUpperCase();
      if (t.includes("CHAR")) return String(args[0]);
      return Number(args[0]);
    }
    throw new Error(`Hàm SQL '${fn}()' chưa được hỗ trợ trong trình chạy thử`);
  }

  function executeQuery(node, db, cteMap, outerRow, stats) {
    if (node.ctes && node.ctes.length) {
      const localCtes = new Map(cteMap);
      for (const c of node.ctes) {
        const res = executeQuery(c.query, db, localCtes, outerRow, stats);
        localCtes.set(normKey(c.name), { cols: res.cols, rows: res.rows });
      }
      cteMap = localCtes;
    }

    if (node.kind === "UNION") {
      const L = executeQuery(node.left, db, cteMap, outerRow, stats);
      const R = executeQuery(node.right, db, cteMap, outerRow, stats);
      if (L.cols.length !== R.cols.length) {
        throw new Error(`Lỗi UNION: vế trái có ${L.cols.length} cột nhưng vế phải có ${R.cols.length} cột`);
      }
      let rows = [...L.rows, ...R.rows];
      if (!node.all) {
        const seen = new Set();
        rows = rows.filter((r) => {
          const k = tupleKey(r);
          if (seen.has(k)) return false;
          seen.add(k);
          return true;
        });
      }
      return { cols: L.cols, rows };
    }

    // SELECT core
    // Validate WHERE has no aggregate outside subqueries
    if (node.where && containsAggOutsideSubquery(node.where)) {
      throw new Error("Lỗi SQL: Không được dùng hàm nhóm (COUNT/SUM/AVG/MIN/MAX) trực tiếp trong WHERE — hãy chuyển sang HAVING!");
    }
    node.items.forEach((it) => { if (it.kind === "ITEM") checkNestedAgg(it.expr, false); });
    if (node.having) checkNestedAgg(node.having, false);

    // Collect SELECT alias names (for helpful error message if referenced in WHERE)
    const selectAliasNames = new Set();
    node.items.forEach((it) => {
      if (it.kind === "ITEM" && it.alias) selectAliasNames.add(normKey(it.alias));
    });

    function loadTableFactor(factor) {
      if (factor.kind === "BASE_TABLE") {
        const k = normKey(factor.table);
        if (cteMap && cteMap.has(k)) {
          const t = cteMap.get(k);
          return { alias: normKey(factor.alias), origAlias: factor.alias, cols: t.cols, rows: t.rows };
        }
        const matchedKey = Object.keys(db).find((tk) => normKey(tk) === k);
        if (!matchedKey) {
          throw new Error(`Không tìm thấy bảng '${factor.table}' trong CSDL (các bảng hợp lệ: ${Object.keys(db).join(", ")})`);
        }
        stats.referencedBaseTables.add(normKey(matchedKey));
        const def = db[matchedKey];
        const rows = def.rows.map((r) => (Array.isArray(r) ? r.slice() : def.cols.map((c) => (c in r ? r[c] : null))));
        return { alias: normKey(factor.alias), origAlias: factor.alias, cols: def.cols, rows };
      }
      if (factor.kind === "SUBQUERY_TABLE") {
        const res = executeQuery(factor.query, db, cteMap, outerRow, stats);
        return { alias: normKey(factor.alias), origAlias: factor.alias, cols: res.cols, rows: res.rows };
      }
      throw new Error("Lỗi đọc nguồn bảng trong FROM");
    }

    function rowArrayToObj(cols, arr) {
      const o = {};
      cols.forEach((c, i) => { o[normKey(c)] = arr[i]; });
      return o;
    }

    function nullRowObj(cols) {
      const o = {};
      cols.forEach((c) => { o[normKey(c)] = null; });
      return o;
    }

    // Expression evaluator in single-row OR group context
    function evalExpr(expr, rowCtx, groupRows, allowAliases) {
      if (expr.kind === "LIT") return expr.val;

      if (expr.kind === "COL") {
        const res = resolveColInRow(rowCtx, expr.table, expr.name, allowAliases);
        return res.val;
      }

      if (expr.kind === "NEG") {
        const v = evalExpr(expr.expr, rowCtx, groupRows, allowAliases);
        return isNull(v) ? null : -Number(v);
      }

      if (expr.kind === "ARITH") {
        const a = evalExpr(expr.left, rowCtx, groupRows, allowAliases);
        const b = evalExpr(expr.right, rowCtx, groupRows, allowAliases);
        if (isNull(a) || isNull(b)) return null;
        const na = Number(a), nb = Number(b);
        if (expr.op === "+") return na + nb;
        if (expr.op === "-") return na - nb;
        if (expr.op === "*") return na * nb;
        if (expr.op === "/") return nb === 0 ? null : na / nb;
        if (expr.op === "%") return nb === 0 ? null : na % nb;
      }

      if (expr.kind === "NOT") {
        const v = evalExpr(expr.expr, rowCtx, groupRows, allowAliases);
        return isNull(v) ? null : !v;
      }

      if (expr.kind === "AND") {
        const a = evalExpr(expr.left, rowCtx, groupRows, allowAliases);
        if (a === false || a === 0) return false;
        const b = evalExpr(expr.right, rowCtx, groupRows, allowAliases);
        if (b === false || b === 0) return false;
        return (a === true || (typeof a === "number" && a !== 0)) && (b === true || (typeof b === "number" && b !== 0)) ? true : null;
      }

      if (expr.kind === "OR") {
        const a = evalExpr(expr.left, rowCtx, groupRows, allowAliases);
        if (a === true || (typeof a === "number" && a !== 0)) return true;
        const b = evalExpr(expr.right, rowCtx, groupRows, allowAliases);
        if (b === true || (typeof b === "number" && b !== 0)) return true;
        return (a === false || a === 0) && (b === false || b === 0) ? false : null;
      }

      if (expr.kind === "IS_NULL") {
        const v = evalExpr(expr.expr, rowCtx, groupRows, allowAliases);
        const n = isNull(v);
        return expr.negated ? !n : n;
      }

      if (expr.kind === "CMP") {
        const a = evalExpr(expr.left, rowCtx, groupRows, allowAliases);
        const b = evalExpr(expr.right, rowCtx, groupRows, allowAliases);
        if (isNull(a) || isNull(b)) return null; // REAL SQL: = NULL / != NULL is always UNKNOWN (null)!
        const c = cmpVal(a, b);
        if (c === null) return null;
        if (expr.op === "=") return c === 0;
        if (expr.op === "!=") return c !== 0;
        if (expr.op === "<") return c < 0;
        if (expr.op === "<=") return c <= 0;
        if (expr.op === ">") return c > 0;
        if (expr.op === ">=") return c >= 0;
      }

      if (expr.kind === "BETWEEN") {
        const v = evalExpr(expr.expr, rowCtx, groupRows, allowAliases);
        const lo = evalExpr(expr.low, rowCtx, groupRows, allowAliases);
        const hi = evalExpr(expr.high, rowCtx, groupRows, allowAliases);
        if (isNull(v) || isNull(lo) || isNull(hi)) return null;
        const ok = cmpVal(v, lo) >= 0 && cmpVal(v, hi) <= 0;
        return expr.negated ? !ok : ok;
      }

      if (expr.kind === "LIKE") {
        const v = evalExpr(expr.expr, rowCtx, groupRows, allowAliases);
        const p = evalExpr(expr.pattern, rowCtx, groupRows, allowAliases);
        const m = likeMatch(v, p);
        return m === null ? null : (expr.negated ? !m : m);
      }

      if (expr.kind === "IN_LIST") {
        const v = evalExpr(expr.expr, rowCtx, groupRows, allowAliases);
        if (isNull(v)) return null;
        let sawNull = false;
        for (const item of expr.list) {
          const iv = evalExpr(item, rowCtx, groupRows, allowAliases);
          if (isNull(iv)) { sawNull = true; continue; }
          if (cmpVal(v, iv) === 0) return expr.negated ? false : true;
        }
        if (sawNull) return null;
        return expr.negated ? true : false;
      }

      if (expr.kind === "IN_SUB") {
        const v = evalExpr(expr.expr, rowCtx, groupRows, allowAliases);
        const sub = executeQuery(expr.query, db, cteMap, rowCtx, stats);
        if (sub.cols.length !== 1) throw new Error("Subquery trong IN/NOT IN phải trả về đúng 1 cột!");
        if (sub.rows.length === 0) return expr.negated ? true : false;
        if (isNull(v)) return null;
        let sawNull = false;
        for (const r of sub.rows) {
          const iv = r[0];
          if (isNull(iv)) { sawNull = true; continue; }
          if (cmpVal(v, iv) === 0) return expr.negated ? false : true;
        }
        if (sawNull) return null; // REAL SQL: x NOT IN (..., NULL) -> UNKNOWN (0 rows)!
        return expr.negated ? true : false;
      }

      if (expr.kind === "EXISTS") {
        const sub = executeQuery(expr.query, db, cteMap, rowCtx, stats);
        return sub.rows.length > 0;
      }

      if (expr.kind === "SCALAR_SUB") {
        const sub = executeQuery(expr.query, db, cteMap, rowCtx, stats);
        if (sub.cols.length !== 1) throw new Error("Lỗi MySQL 1241: Truy vấn con vô hướng phải trả về đúng 1 cột!");
        if (sub.rows.length > 1) throw new Error("Lỗi MySQL 1242: Truy vấn con vô hướng trả về nhiều hơn 1 dòng!");
        return sub.rows.length === 0 ? null : sub.rows[0][0];
      }

      if (expr.kind === "CMP_QUANT") {
        const v = evalExpr(expr.left, rowCtx, groupRows, allowAliases);
        const sub = executeQuery(expr.query, db, cteMap, rowCtx, stats);
        if (sub.cols.length !== 1) throw new Error("Truy vấn con với ALL/ANY phải trả về đúng 1 cột!");
        if (sub.rows.length === 0) return expr.quant === "ALL" ? true : false;
        if (isNull(v)) return null;
        const testOne = (iv) => {
          if (isNull(iv)) return null;
          const c = cmpVal(v, iv);
          if (expr.op === "=") return c === 0;
          if (expr.op === "!=") return c !== 0;
          if (expr.op === "<") return c < 0;
          if (expr.op === "<=") return c <= 0;
          if (expr.op === ">") return c > 0;
          if (expr.op === ">=") return c >= 0;
          return false;
        };
        if (expr.quant === "ALL") {
          let sawNull = false;
          for (const r of sub.rows) {
            const t = testOne(r[0]);
            if (t === false) return false;
            if (t === null) sawNull = true;
          }
          return sawNull ? null : true;
        } else {
          let sawNull = false;
          for (const r of sub.rows) {
            const t = testOne(r[0]);
            if (t === true) return true;
            if (t === null) sawNull = true;
          }
          return sawNull ? null : false;
        }
      }

      if (expr.kind === "CASE") {
        if (expr.baseExpr) {
          const baseV = evalExpr(expr.baseExpr, rowCtx, groupRows, allowAliases);
          for (const b of expr.branches) {
            const cv = evalExpr(b.cond, rowCtx, groupRows, allowAliases);
            if (!isNull(baseV) && !isNull(cv) && cmpVal(baseV, cv) === 0) {
              return evalExpr(b.res, rowCtx, groupRows, allowAliases);
            }
          }
        } else {
          for (const b of expr.branches) {
            const condV = evalExpr(b.cond, rowCtx, groupRows, allowAliases);
            if (condV === true || (typeof condV === "number" && condV !== 0)) {
              return evalExpr(b.res, rowCtx, groupRows, allowAliases);
            }
          }
        }
        return expr.elseExpr ? evalExpr(expr.elseExpr, rowCtx, groupRows, allowAliases) : null;
      }

      if (expr.kind === "FUNC") {
        const vals = expr.args.map((a) => evalExpr(a, rowCtx, groupRows, allowAliases));
        return evalScalarFunc(expr.fn, vals);
      }

      if (expr.kind === "AGG") {
        const rows = groupRows || [rowCtx];
        if (expr.fn === "COUNT" && expr.arg.kind === "STAR") {
          return rows.length;
        }
        let vals = [];
        for (const r of rows) {
          const v = evalExpr(expr.arg, r, null, false);
          if (!isNull(v)) vals.push(v);
        }
        if (expr.distinct) {
          const seen = new Set();
          vals = vals.filter((v) => {
            const k = valKey(v);
            if (seen.has(k)) return false;
            seen.add(k);
            return true;
          });
        }
        if (expr.fn === "COUNT") return vals.length;
        if (vals.length === 0) return null;
        if (expr.fn === "SUM") return vals.reduce((s, v) => s + Number(v), 0);
        if (expr.fn === "AVG") return vals.reduce((s, v) => s + Number(v), 0) / vals.length;
        if (expr.fn === "MIN") return vals.reduce((m, v) => (cmpVal(v, m) < 0 ? v : m), vals[0]);
        if (expr.fn === "MAX") return vals.reduce((m, v) => (cmpVal(v, m) > 0 ? v : m), vals[0]);
      }

      throw new Error(`Không hỗ trợ biểu thức loại '${expr.kind}'`);
    }

    // 1. FROM & JOINs
    let currentRows = [];
    const tableOrder = []; // [{ alias, cols }]

    if (node.from.length === 0) {
      currentRows = [makeJoinedRow({}, outerRow)];
    } else {
      for (const j of node.from) {
        const loaded = loadTableFactor(j.factor);
        if (j.joinType === "BASE") {
          tableOrder.push({ alias: loaded.alias, cols: loaded.cols });
          currentRows = loaded.rows.map((r) => makeJoinedRow({ [loaded.alias]: rowArrayToObj(loaded.cols, r) }, outerRow));
          continue;
        }

        const prevOrder = tableOrder.slice();
        tableOrder.push({ alias: loaded.alias, cols: loaded.cols });
        const rightObjs = loaded.rows.map((r) => rowArrayToObj(loaded.cols, r));
        const rightNull = nullRowObj(loaded.cols);
        const nextRows = [];

        const matchesOn = (mergedRow) => {
          if (j.on) return evalExpr(j.on, mergedRow, null, false) === true;
          if (j.using) {
            return j.using.every((colName) => {
              const cn = normKey(colName);
              const rv = mergedRow.tables[loaded.alias][cn];
              if (isNull(rv)) return false;
              for (const po of prevOrder) {
                if (cn in mergedRow.tables[po.alias]) {
                  const lv = mergedRow.tables[po.alias][cn];
                  return !isNull(lv) && cmpVal(lv, rv) === 0;
                }
              }
              return false;
            });
          }
          return true;
        };

        if (j.joinType === "RIGHT") {
          for (const ro of rightObjs) {
            let matched = false;
            for (const lr of currentRows) {
              const merged = makeJoinedRow(mergeRowMaps(lr.tables, { [loaded.alias]: ro }), outerRow);
              if (matchesOn(merged)) {
                matched = true;
                nextRows.push(merged);
              }
            }
            if (!matched) {
              const nullLeft = {};
              prevOrder.forEach((po) => { nullLeft[po.alias] = nullRowObj(po.cols); });
              nextRows.push(makeJoinedRow(mergeRowMaps(nullLeft, { [loaded.alias]: ro }), outerRow));
            }
          }
        } else {
          for (const lr of currentRows) {
            let matched = false;
            for (const ro of rightObjs) {
              const merged = makeJoinedRow(mergeRowMaps(lr.tables, { [loaded.alias]: ro }), outerRow);
              if (matchesOn(merged)) {
                matched = true;
                nextRows.push(merged);
              }
            }
            if (!matched && j.joinType === "LEFT") {
              nextRows.push(makeJoinedRow(mergeRowMaps(lr.tables, { [loaded.alias]: rightNull }), outerRow));
            }
          }
        }
        currentRows = nextRows;
      }
    }

    // 2. WHERE (STRICT: aliases NOT allowed!)
    if (node.where) {
      currentRows = currentRows.filter((r) => {
        r.selectAliasNames = selectAliasNames;
        const v = evalExpr(node.where, r, null, false);
        return v === true || (typeof v === "number" && v !== 0);
      });
    }

    // Check if query is aggregated (has GROUP BY OR any aggregate function in SELECT/HAVING)
    const hasAgg =
      (node.groupBy && node.groupBy.length > 0) ||
      node.items.some((it) => it.kind === "ITEM" && containsAggOutsideSubquery(it.expr)) ||
      (node.having && containsAggOutsideSubquery(node.having));

    // Helper: expand SELECT items into column names
    function getOutColDefs() {
      const defs = [];
      for (const it of node.items) {
        if (it.kind === "STAR") {
          const targets = it.table ? tableOrder.filter((t) => t.alias === normKey(it.table)) : tableOrder;
          for (const t of targets) {
            for (const c of t.cols) {
              defs.push({ name: c, expr: { kind: "COL", table: t.alias, name: c }, alias: c });
            }
          }
        } else {
          let name = it.alias;
          if (!name) {
            if (it.expr.kind === "COL") name = it.expr.name;
            else name = `col_${defs.length + 1}`;
          }
          defs.push({ name, expr: it.expr, alias: it.alias || (it.expr.kind === "COL" ? it.expr.name : null) });
        }
      }
      return defs;
    }

    const outColDefs = getOutColDefs();

    // 3. GROUP BY + 4. HAVING + 5. SELECT
    let projected = []; // { rowArr, repRow, groupRows, aliases }

    if (hasAgg) {
      const groups = new Map();
      if (!node.groupBy || node.groupBy.length === 0) {
        // Whole-table aggregate: even on 0 rows, SQL returns 1 row (COUNT=0, SUM=NULL)!
        groups.set("__ALL__", currentRows);
      } else {
        // Pre-resolve alias map for GROUP BY (MySQL allows SELECT aliases in GROUP BY!)
        const aliasExprMap = new Map();
        for (const it of node.items) {
          if (it.kind === "ITEM" && it.alias && !containsAggOutsideSubquery(it.expr)) {
            aliasExprMap.set(normKey(it.alias), it.expr);
          }
        }
        for (const r of currentRows) {
          const gVals = node.groupBy.map((ge) => {
            if (ge.kind === "COL" && !ge.table && aliasExprMap.has(normKey(ge.name))) {
              // Check if real column exists first, else use SELECT alias expr
              try {
                return resolveColInRow(r, null, ge.name, false).val;
              } catch (_) {
                return evalExpr(aliasExprMap.get(normKey(ge.name)), r, null, false);
              }
            }
            return evalExpr(ge, r, null, false);
          });
          const gk = tupleKey(gVals);
          if (!groups.has(gk)) groups.set(gk, []);
          groups.get(gk).push(r);
        }
      }

      for (const gRows of groups.values()) {
        const repRow = gRows[0] || makeJoinedRow({}, outerRow);
        // Compute SELECT aliases for this group so HAVING and ORDER BY can use them (MySQL behavior!)
        const aliasVals = {};
        const rowArr = [];
        for (const def of outColDefs) {
          const v = evalExpr(def.expr, repRow, gRows, false);
          rowArr.push(v);
          if (def.alias) aliasVals[normKey(def.alias)] = v;
        }
        const groupCtx = { tables: repRow.tables, outerRow: repRow.outerRow, aliases: aliasVals };

        // 4. HAVING
        if (node.having) {
          const hv = evalExpr(node.having, groupCtx, gRows, true);
          if (!(hv === true || (typeof hv === "number" && hv !== 0))) continue;
        }

        projected.push({ rowArr, ctx: groupCtx, groupRows: gRows });
      }
    } else {
      for (const r of currentRows) {
        const aliasVals = {};
        const rowArr = [];
        for (const def of outColDefs) {
          const v = evalExpr(def.expr, r, null, false);
          rowArr.push(v);
          if (def.alias) aliasVals[normKey(def.alias)] = v;
        }
        const rowCtx = { tables: r.tables, outerRow: r.outerRow, aliases: aliasVals };
        if (node.having) {
          const hv = evalExpr(node.having, rowCtx, null, true);
          if (!(hv === true || (typeof hv === "number" && hv !== 0))) continue;
        }
        projected.push({ rowArr, ctx: rowCtx, groupRows: null });
      }
    }

    // 5b. DISTINCT
    if (node.distinct) {
      const seen = new Set();
      projected = projected.filter((p) => {
        const k = tupleKey(p.rowArr);
        if (seen.has(k)) return false;
        seen.add(k);
        return true;
      });
    }

    // 6. ORDER BY
    if (node.orderBy && node.orderBy.length) {
      projected.forEach((p) => {
        p.sortKeys = node.orderBy.map((ob) => {
          if (ob.expr.kind === "LIT" && typeof ob.expr.val === "number" && Number.isInteger(ob.expr.val)) {
            const idx = ob.expr.val - 1;
            return idx >= 0 && idx < p.rowArr.length ? p.rowArr[idx] : null;
          }
          return evalExpr(ob.expr, p.ctx, p.groupRows, true);
        });
      });
      projected.sort((a, b) => {
        for (let i = 0; i < node.orderBy.length; i++) {
          const av = a.sortKeys[i], bv = b.sortKeys[i];
          if (isNull(av) && isNull(bv)) continue;
          if (isNull(av)) return node.orderBy[i].dir === "DESC" ? 1 : -1;
          if (isNull(bv)) return node.orderBy[i].dir === "DESC" ? -1 : 1;
          const c = cmpVal(av, bv);
          if (c !== 0 && c !== null) return node.orderBy[i].dir === "DESC" ? -c : c;
        }
        return 0;
      });
    }

    // 7. LIMIT
    if (node.limit) {
      const dummy = makeJoinedRow({}, outerRow);
      const offset = node.limit.offset ? Math.max(0, Number(evalExpr(node.limit.offset, dummy, null, false) || 0)) : 0;
      const count = Math.max(0, Number(evalExpr(node.limit.count, dummy, null, false) || 0));
      projected = projected.slice(offset, offset + count);
    }

    return {
      cols: outColDefs.map((d) => d.name),
      rows: projected.map((p) => p.rowArr)
    };
  }

  function execute(rawSql, db) {
    try {
      const ast = parseSql(rawSql);
      const stats = { referencedBaseTables: new Set() };
      const res = executeQuery(ast, db, new Map(), null, stats);
      return {
        ok: true,
        cols: res.cols,
        rows: res.rows,
        referencedBaseTables: Array.from(stats.referencedBaseTables)
      };
    } catch (err) {
      return {
        ok: false,
        error: err && err.message ? err.message : String(err),
        cols: [],
        rows: [],
        referencedBaseTables: []
      };
    }
  }

  window.SQL_ENGINE = {
    execute,
    parseSql,
    cmpVal,
    tupleKey
  };
})();
