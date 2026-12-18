/* ============================================================================
   REAL RELATIONAL ALGEBRA (ĐSQH) PARSER, STATIC ANALYZER & EXECUTION ENGINE
   Hỗ trợ đầy đủ cú pháp UET (Chương 3): σ, π, ρ, ∪, ∩, −, ×, ⋈, *, ⟕, ⟖, ⟗, ÷, ℱ
   Thực thi thật trên CSDL mẫu trong bộ nhớ + phát hiện lỗi cú pháp & logic.
   ============================================================================ */

(function () {
  "use strict";

  function normKey(s) {
    return String(s || "").trim().toLowerCase();
  }

  function sameVal(a, b) {
    if (a === null || a === undefined) return b === null || b === undefined;
    if (b === null || b === undefined) return false;
    if (typeof a === "number" && typeof b === "number") {
      return Math.abs(a - b) < 1e-6;
    }
    if (typeof a === "string" && typeof b === "string") {
      return a.trim().toLowerCase() === b.trim().toLowerCase();
    }
    // Numeric string comparison fallback
    const na = Number(a), nb = Number(b);
    if (!Number.isNaN(na) && !Number.isNaN(nb) && String(a).trim() !== "" && String(b).trim() !== "") {
      return Math.abs(na - nb) < 1e-6;
    }
    return String(a).trim().toLowerCase() === String(b).trim().toLowerCase();
  }

  function cmpVal(a, b) {
    if (a === null || a === undefined || b === null || b === undefined) return null;
    if (typeof a === "number" && typeof b === "number") {
      if (Math.abs(a - b) < 1e-9) return 0;
      return a < b ? -1 : 1;
    }
    const na = Number(a), nb = Number(b);
    if (!Number.isNaN(na) && !Number.isNaN(nb) && String(a).trim() !== "" && String(b).trim() !== "") {
      if (Math.abs(na - nb) < 1e-9) return 0;
      return na < nb ? -1 : 1;
    }
    const sa = String(a).trim().toLowerCase();
    const sb = String(b).trim().toLowerCase();
    if (sa === sb) return 0;
    return sa < sb ? -1 : 1;
  }

  function tupleKey(row) {
    return JSON.stringify(
      row.map((v) => {
        if (v === null || v === undefined) return null;
        if (typeof v === "number") return Math.round(v * 1e5) / 1e5;
        return String(v).trim().toLowerCase();
      })
    );
  }

  function dedupRows(rows) {
    const seen = new Set();
    const out = [];
    for (const r of rows) {
      const k = tupleKey(r);
      if (!seen.has(k)) {
        seen.add(k);
        out.push(r);
      }
    }
    return out;
  }

  // Relation representation:
  // { cols: [{ name: "MANV", table: "NHANVIEN" }, ...], rows: [ [v1, v2, ...], ... ] }
  function makeBaseRelation(tableName, def) {
    const cols = def.cols.map((c) => ({ name: c, table: tableName, tables: [tableName] }));
    const rows = def.rows.map((r) => {
      if (Array.isArray(r)) return r.slice();
      return def.cols.map((c) => (c in r ? r[c] : null));
    });
    return { cols, rows: dedupRows(rows) };
  }

  function colHasTable(colMeta, tn) {
    if (normKey(colMeta.table) === tn) return true;
    if (Array.isArray(colMeta.tables) && colMeta.tables.some((t) => normKey(t) === tn)) return true;
    return false;
  }

  function resolveColIndex(rel, rawName) {
    const name = String(rawName || "").trim();
    if (name.includes(".")) {
      const [tbl, col] = name.split(".").map((s) => s.trim());
      const tn = normKey(tbl);
      const cn = normKey(col);
      // 1. Exact primary table/var match FIRST (prevents B3.TenTau colliding with TAU.TenTau!)
      const exact = [];
      rel.cols.forEach((c, i) => {
        if (normKey(c.name) === cn && normKey(c.table) === tn) exact.push(i);
      });
      if (exact.length >= 1) return exact[0];
      // 2. Fallback to ancestor base table name (e.g. student wrote DONVI.MADV on var B1)
      const ancestor = [];
      rel.cols.forEach((c, i) => {
        if (normKey(c.name) === cn && colHasTable(c, tn)) ancestor.push(i);
      });
      if (ancestor.length >= 1) return ancestor[0];
      // 3. Fallback: match by column name alone if unique
      const colOnly = [];
      rel.cols.forEach((c, i) => {
        if (normKey(c.name) === cn) colOnly.push(i);
      });
      if (colOnly.length === 1) return colOnly[0];
      throw new Error(`Không tìm thấy cột '${name}' (các cột hiện có: ${rel.cols.map((c) => (c.table ? c.table + "." + c.name : c.name)).join(", ")})`);
    }
    const cn = normKey(name);
    const matches = [];
    rel.cols.forEach((c, i) => {
      if (normKey(c.name) === cn) matches.push(i);
    });
    if (matches.length >= 1) return matches[0];
    throw new Error(`Cột '${name}' không tồn tại trong quan hệ hiện tại (các cột hợp lệ: ${rel.cols.map((c) => c.name).join(", ")})`);
  }

  // ============================================================================
  // TOKENIZER
  // ============================================================================
  function stripComments(text) {
    return String(text || "")
      .replace(/\/\*[\s\S]*?\*\//g, " ")
      .replace(/--[^\n\r]*/g, "")
      .replace(/\/\/[^\n\r]*/g, "");
  }

  function tokenize(src) {
    const tokens = [];
    let i = 0;
    const len = src.length;

    while (i < len) {
      const ch = src[i];
      if (/\s/.test(ch)) {
        i++;
        continue;
      }

      // String literal '...' or "..."
      if (ch === "'" || ch === '"' || ch === "‘" || ch === "’" || ch === "“" || ch === "”") {
        const closeCh = ch === "‘" || ch === "’" ? "’" : ch === "“" || ch === "”" ? "”" : ch;
        let j = i + 1;
        let val = "";
        while (j < len) {
          if (src[j] === "\\" && j + 1 < len) {
            val += src[j + 1];
            j += 2;
            continue;
          }
          if (src[j] === closeCh || (closeCh === "’" && src[j] === "'") || (closeCh === "”" && src[j] === '"')) {
            if (src[j + 1] === src[j]) {
              val += src[j];
              j += 2;
              continue;
            }
            j++;
            break;
          }
          val += src[j];
          j++;
        }
        tokens.push({ type: "STR", val, pos: i });
        i = j;
        continue;
      }

      // Number
      if (/[0-9]/.test(ch)) {
        let j = i;
        while (j < len && /[0-9]/.test(src[j])) j++;
        if (src[j] === "." && /[0-9]/.test(src[j + 1] || "")) {
          j++;
          while (j < len && /[0-9]/.test(src[j])) j++;
        }
        tokens.push({ type: "NUM", val: Number(src.slice(i, j)), pos: i });
        i = j;
        continue;
      }

      // Multi-char operators
      const two = src.slice(i, i + 2);
      const three = src.slice(i, i + 3);
      if (three === "|><" && src[i + 3] === "|") {
        tokens.push({ type: "OP", val: "⋈", pos: i });
        i += 4;
        continue;
      }
      if (two === "<-" || two === ":=") {
        tokens.push({ type: "ASSIGN", val: "←", pos: i });
        i += 2;
        continue;
      }
      if (two === ">=" || two === "<=" || two === "!=" || two === "<>") {
        tokens.push({ type: "CMP", val: two === "<>" ? "!=" : two, pos: i });
        i += 2;
        continue;
      }

      // Single-char Unicode / ASCII symbols
      if (ch === "←") { tokens.push({ type: "ASSIGN", val: "←", pos: i }); i++; continue; }
      if (ch === "σ") { tokens.push({ type: "SIGMA", val: "σ", pos: i }); i++; continue; }
      if (ch === "π") { tokens.push({ type: "PI", val: "π", pos: i }); i++; continue; }
      if (ch === "ρ") { tokens.push({ type: "RHO", val: "ρ", pos: i }); i++; continue; }
      if (ch === "ℱ") { tokens.push({ type: "AGG_F", val: "ℱ", pos: i }); i++; continue; }
      if (ch === "∪") { tokens.push({ type: "OP", val: "∪", pos: i }); i++; continue; }
      if (ch === "∩") { tokens.push({ type: "OP", val: "∩", pos: i }); i++; continue; }
      if (ch === "−" || ch === "–") { tokens.push({ type: "OP", val: "−", pos: i }); i++; continue; }
      if (ch === "×") { tokens.push({ type: "OP", val: "×", pos: i }); i++; continue; }
      if (ch === "÷") { tokens.push({ type: "OP", val: "÷", pos: i }); i++; continue; }
      if (ch === "⋈") { tokens.push({ type: "OP", val: "⋈", pos: i }); i++; continue; }
      if (ch === "⟕") { tokens.push({ type: "OP", val: "⟕", pos: i }); i++; continue; }
      if (ch === "⟖") { tokens.push({ type: "OP", val: "⟖", pos: i }); i++; continue; }
      if (ch === "⟗") { tokens.push({ type: "OP", val: "⟗", pos: i }); i++; continue; }
      if (ch === "∧") { tokens.push({ type: "AND", val: "AND", pos: i }); i++; continue; }
      if (ch === "∨") { tokens.push({ type: "OR", val: "OR", pos: i }); i++; continue; }
      if (ch === "¬") { tokens.push({ type: "NOT", val: "NOT", pos: i }); i++; continue; }
      if (ch === "≥") { tokens.push({ type: "CMP", val: ">=", pos: i }); i++; continue; }
      if (ch === "≤") { tokens.push({ type: "CMP", val: "<=", pos: i }); i++; continue; }
      if (ch === "≠") { tokens.push({ type: "CMP", val: "!=", pos: i }); i++; continue; }
      if (ch === "=" || ch === "<" || ch === ">") {
        tokens.push({ type: "CMP", val: ch, pos: i });
        i++;
        continue;
      }
      if ("(),._;:*+-/".includes(ch)) {
        if (ch === "_" && src[i + 1] === "(") {
          tokens.push({ type: "SUB_LPAREN", val: "_(", pos: i });
          i += 2;
          continue;
        }
        tokens.push({ type: "SYM", val: ch, pos: i });
        i++;
        continue;
      }

      // Identifiers (including Unicode Vietnamese letters)
      if (/[\p{L}_]/u.test(ch)) {
        let j = i + 1;
        while (j < len && /[\p{L}0-9_]/u.test(src[j])) j++;
        const word = src.slice(i, j);
        const low = word.toLowerCase();
        if (low === "sigma") tokens.push({ type: "SIGMA", val: "σ", pos: i });
        else if (low === "pi") tokens.push({ type: "PI", val: "π", pos: i });
        else if (low === "rho") tokens.push({ type: "RHO", val: "ρ", pos: i });
        else if (low === "and") tokens.push({ type: "AND", val: "AND", pos: i });
        else if (low === "or") tokens.push({ type: "OR", val: "OR", pos: i });
        else if (low === "not") tokens.push({ type: "NOT", val: "NOT", pos: i });
        else if (low === "is") tokens.push({ type: "IS", val: "IS", pos: i });
        else if (low === "null") tokens.push({ type: "NULL", val: null, pos: i });
        else if (low === "as") tokens.push({ type: "AS", val: "AS", pos: i });
        else if (low === "distinct") tokens.push({ type: "DISTINCT", val: "DISTINCT", pos: i });
        else if (low === "union") tokens.push({ type: "OP", val: "∪", pos: i });
        else if (low === "intersect" || low === "intersection") tokens.push({ type: "OP", val: "∩", pos: i });
        else if (low === "minus" || low === "except") tokens.push({ type: "OP", val: "−", pos: i });
        else if (low === "div" || low === "divide") tokens.push({ type: "OP", val: "÷", pos: i });
        else if (low === "join") tokens.push({ type: "OP", val: "⋈", pos: i });
        else if (word === "F" && (src[j] === "_" || src[j] === "(")) {
          tokens.push({ type: "AGG_F", val: "ℱ", pos: i });
        } else {
          tokens.push({ type: "IDENT", val: word, pos: i });
        }
        i = j;
        continue;
      }

      throw new Error(`Ký tự không hợp lệ trong biểu thức ĐSQH: '${ch}'`);
    }

    tokens.push({ type: "EOF", val: "", pos: len });
    return tokens;
  }

  // ============================================================================
  // RECURSIVE-DESCENT PARSER FOR ONE RA EXPRESSION
  // ============================================================================
  function parseExpression(src) {
    const tokens = tokenize(src);
    let pos = 0;

    function peek(offset = 0) {
      return tokens[Math.min(pos + offset, tokens.length - 1)];
    }
    function next() {
      return tokens[pos++];
    }
    function matchSym(v) {
      if (peek().type === "SYM" && peek().val === v) {
        next();
        return true;
      }
      return false;
    }
    function expectSym(v, ctx) {
      if (!matchSym(v)) {
        const tk = peek();
        throw new Error(`Lỗi cú pháp ĐSQH: mong đợi '${v}'${ctx ? " " + ctx : ""} nhưng gặp '${tk.val || "hết dòng"}'`);
      }
    }

    // Condition expression parser (used inside σ and ⋈)
    function parseCondOr() {
      let left = parseCondAnd();
      while (peek().type === "OR") {
        next();
        const right = parseCondAnd();
        left = { kind: "OR", left, right };
      }
      return left;
    }

    function parseCondAnd() {
      let left = parseCondNot();
      while (peek().type === "AND") {
        next();
        const right = parseCondNot();
        left = { kind: "AND", left, right };
      }
      return left;
    }

    function parseCondNot() {
      if (peek().type === "NOT") {
        next();
        return { kind: "NOT", expr: parseCondNot() };
      }
      return parseCondAtom();
    }

    function parseCondAtom() {
      if (peek().type === "SYM" && peek().val === "(") {
        // Could be parenthesized boolean condition OR parenthesized arithmetic
        const saved = pos;
        try {
          next();
          const inner = parseCondOr();
          if (matchSym(")")) {
            // If immediately followed by comparison or arithmetic, backtrack to scalar
            if (peek().type !== "CMP" && peek().type !== "IS" && !(peek().type === "SYM" && "+-*/".includes(peek().val))) {
              return inner;
            }
          }
        } catch (_) {
          // fall through to scalar comparison
        }
        pos = saved;
      }

      const left = parseScalarAdd();
      if (peek().type === "IS") {
        next();
        let negated = false;
        if (peek().type === "NOT") {
          next();
          negated = true;
        }
        if (peek().type !== "NULL") throw new Error("Mong đợi NULL sau IS / IS NOT");
        next();
        return { kind: "IS_NULL", expr: left, negated };
      }
      if (peek().type === "CMP") {
        const op = next().val;
        const right = parseScalarAdd();
        return { kind: "CMP", op, left, right };
      }
      throw new Error(`Điều kiện lọc/nối chưa đầy đủ gần '${peek().val || "cuối điều kiện"}'`);
    }

    function parseScalarAdd() {
      let left = parseScalarMul();
      while (peek().type === "SYM" && (peek().val === "+" || peek().val === "-")) {
        const op = next().val;
        const right = parseScalarMul();
        left = { kind: "ARITH", op, left, right };
      }
      return left;
    }

    function parseScalarMul() {
      let left = parseScalarAtom();
      while (peek().type === "SYM" && (peek().val === "*" || peek().val === "/")) {
        const op = next().val;
        const right = parseScalarAtom();
        left = { kind: "ARITH", op, left, right };
      }
      return left;
    }

    function parseScalarAtom() {
      const tk = peek();
      if (tk.type === "SYM" && tk.val === "-") {
        next();
        return { kind: "NEG", expr: parseScalarAtom() };
      }
      if (tk.type === "SYM" && tk.val === "(") {
        next();
        const e = parseScalarAdd();
        expectSym(")", "trong biểu thức số học");
        return e;
      }
      if (tk.type === "NUM") { next(); return { kind: "LIT", val: tk.val }; }
      if (tk.type === "STR") { next(); return { kind: "LIT", val: tk.val }; }
      if (tk.type === "NULL") { next(); return { kind: "LIT", val: null }; }
      if (tk.type === "IDENT") {
        let name = next().val;
        if (matchSym(".")) {
          if (peek().type !== "IDENT") throw new Error(`Thiếu tên cột sau '${name}.'`);
          name += "." + next().val;
        }
        return { kind: "COL", name };
      }
      throw new Error(`Không hiểu thành phần '${tk.val || "trống"}' trong điều kiện`);
    }

    function parseColName() {
      if (peek().type !== "IDENT") {
        throw new Error(`Mong đợi tên thuộc tính nhưng gặp '${peek().val || "trống"}'`);
      }
      let name = next().val;
      if (matchSym(".")) {
        if (peek().type !== "IDENT") throw new Error(`Thiếu tên cột sau '${name}.'`);
        name += "." + next().val;
      }
      return name;
    }

    function parseColList(stopOnRparen) {
      const cols = [];
      cols.push(parseColName());
      while (matchSym(",")) {
        cols.push(parseColName());
      }
      if (stopOnRparen) expectSym(")", "kết thúc danh sách cột");
      return cols;
    }

    function parseAggList() {
      const aggs = [];
      do {
        if (peek().type !== "IDENT") {
          throw new Error(`Mong đợi hàm tổng hợp (COUNT/SUM/AVG/MIN/MAX) trong ℱ nhưng gặp '${peek().val}'`);
        }
        const fn = next().val.toUpperCase();
        if (!["COUNT", "SUM", "AVG", "MIN", "MAX"].includes(fn)) {
          throw new Error(`Hàm tổng hợp không hợp lệ trong ℱ: '${fn}' (chỉ hỗ trợ COUNT, SUM, AVG, MIN, MAX)`);
        }
        expectSym("(", `sau hàm ${fn}`);
        let distinct = false;
        let arg = null;
        if (peek().type === "SYM" && peek().val === "*") {
          next();
          arg = "*";
        } else {
          if (peek().type === "DISTINCT") {
            next();
            distinct = true;
          }
          arg = parseColName();
        }
        expectSym(")", `đóng hàm ${fn}`);
        let alias = `${fn}(${arg})`;
        if (peek().type === "AS") {
          next();
          if (peek().type !== "IDENT") throw new Error("Thiếu bí danh sau AS trong ℱ");
          alias = next().val;
        }
        aggs.push({ fn, distinct, arg, alias });
      } while (matchSym(","));
      return aggs;
    }

    // Parse target operand of σ / π / ρ / ℱ: usually (relExpr), or plain RelationName
    function parseUnaryTarget() {
      if (peek().type === "SYM" && peek().val === "(") {
        next();
        const inner = parseRelSet();
        expectSym(")", "đóng ngoặc toán tử ĐSQH");
        return inner;
      }
      return parseRelUnary();
    }

    // Precedence 1 (lowest): ∪, −, -
    function parseRelSet() {
      let left = parseRelInter();
      while (
        (peek().type === "OP" && (peek().val === "∪" || peek().val === "−")) ||
        (peek().type === "SYM" && peek().val === "-")
      ) {
        const tk = next();
        const op = tk.val === "-" ? "−" : tk.val;
        const right = parseRelInter();
        left = { kind: "BINOP", op, left, right };
      }
      return left;
    }

    // Precedence 2: ∩
    function parseRelInter() {
      let left = parseRelJoin();
      while (peek().type === "OP" && peek().val === "∩") {
        next();
        const right = parseRelJoin();
        left = { kind: "BINOP", op: "∩", left, right };
      }
      return left;
    }

    // Precedence 3: ×, x, *, ⋈, ⟕, ⟖, ⟗, ÷
    function parseRelJoin() {
      let left = parseRelUnary();
      while (true) {
        const tk = peek();
        if (tk.type === "OP" && ["×", "÷", "⋈", "⟕", "⟖", "⟗"].includes(tk.val)) {
          const op = next().val;
          let cond = null;
          if (["⋈", "⟕", "⟖", "⟗"].includes(op)) {
            if (peek().type === "SUB_LPAREN") {
              next();
              cond = parseCondOr();
              expectSym(")", "đóng điều kiện phép nối");
            } else if (peek().type === "SYM" && peek().val === "_") {
              next();
              if (matchSym("(")) {
                cond = parseCondOr();
                expectSym(")", "đóng điều kiện phép nối");
              } else {
                cond = parseCondOr();
              }
            } else if (peek().type === "SYM" && peek().val === "(") {
              // Disambiguate `R ⋈(cond) S` vs `R ⋈ (S)`:
              // Try parsing `(cond)` followed by a relation start token!
              const saved = pos;
              try {
                next();
                const c = parseCondOr();
                if (matchSym(")")) {
                  const nxt = peek();
                  const canStartRel =
                    nxt.type === "IDENT" ||
                    nxt.type === "SIGMA" ||
                    nxt.type === "PI" ||
                    nxt.type === "RHO" ||
                    nxt.type === "AGG_F" ||
                    nxt.type === "SUB_LPAREN" ||
                    (nxt.type === "SYM" && (nxt.val === "(" || nxt.val === "_"));
                  if (canStartRel) {
                    cond = c;
                  } else {
                    pos = saved;
                  }
                } else {
                  pos = saved;
                }
              } catch (_) {
                pos = saved;
              }
            }
          }
          const right = parseRelUnary();
          left = { kind: "BINOP", op, cond, left, right };
          continue;
        }
        // Natural join via `*`
        if (tk.type === "SYM" && tk.val === "*") {
          next();
          const right = parseRelUnary();
          left = { kind: "BINOP", op: "*", cond: null, left, right };
          continue;
        }
        // ASCII `x` as cartesian product when between two relations
        if (tk.type === "IDENT" && tk.val.toLowerCase() === "x") {
          next();
          const right = parseRelUnary();
          left = { kind: "BINOP", op: "×", cond: null, left, right };
          continue;
        }
        break;
      }
      return left;
    }

    // Precedence 4: σ, π, ρ, ℱ (with optional leading group cols)
    function parseRelUnary() {
      const tk = peek();

      // σ (Selection)
      if (tk.type === "SIGMA") {
        next();
        let cond;
        if (peek().type === "SUB_LPAREN") {
          next();
          cond = parseCondOr();
          expectSym(")", "đóng điều kiện σ");
        } else if (matchSym("_")) {
          if (matchSym("(")) {
            cond = parseCondOr();
            expectSym(")", "đóng điều kiện σ");
          } else {
            cond = parseCondOr();
          }
        } else if (matchSym("(")) {
          cond = parseCondOr();
          expectSym(")", "đóng điều kiện σ");
        } else {
          cond = parseCondOr();
        }
        const target = parseUnaryTarget();
        return { kind: "SIGMA", cond, target };
      }

      // π (Projection)
      if (tk.type === "PI") {
        next();
        let cols;
        if (peek().type === "SUB_LPAREN") {
          next();
          cols = parseColList(true);
        } else if (matchSym("_")) {
          if (matchSym("(")) {
            cols = parseColList(true);
          } else {
            cols = parseColList(false);
          }
        } else if (matchSym("(")) {
          cols = parseColList(true);
        } else {
          cols = parseColList(false);
        }
        const target = parseUnaryTarget();
        return { kind: "PI", cols, target };
      }

      // ρ (Rename): ρ_NewName(R), ρ_(c1,c2)(R), ρ_NewName(c1,c2)(R), ρ(c1,c2)(R)
      if (tk.type === "RHO") {
        next();
        let relName = null;
        let colNames = null;
        if (peek().type === "SUB_LPAREN") {
          next();
          colNames = parseColList(true);
        } else if (matchSym("_")) {
          if (matchSym("(")) {
            colNames = parseColList(true);
          } else if (peek().type === "IDENT") {
            relName = next().val;
            // Check if followed by (c1, c2)(R)
            if (peek().type === "SYM" && peek().val === "(") {
              const saved = pos;
              try {
                next();
                const maybeCols = parseColList(true);
                if (peek().type === "SYM" && peek().val === "(") {
                  colNames = maybeCols;
                } else {
                  pos = saved;
                }
              } catch (_) {
                pos = saved;
              }
            }
          }
        } else if (peek().type === "SYM" && peek().val === "(") {
          const saved = pos;
          try {
            next();
            const maybeCols = parseColList(true);
            if (peek().type === "SYM" && peek().val === "(") {
              colNames = maybeCols;
            } else {
              pos = saved;
            }
          } catch (_) {
            pos = saved;
          }
        } else if (peek().type === "IDENT") {
          relName = next().val;
        }
        const target = parseUnaryTarget();
        return { kind: "RHO", relName, colNames, target };
      }

      // Grouped ℱ starting with `_(cols)ℱ_...`
      if (tk.type === "SUB_LPAREN") {
        const saved = pos;
        try {
          next();
          const groupCols = parseColList(true);
          if (peek().type === "AGG_F") {
            return parseAggAfterGroup(groupCols);
          }
        } catch (_) {
          // backtrack
        }
        pos = saved;
      }

      // Table-wide ℱ (no group cols)
      if (tk.type === "AGG_F") {
        return parseAggAfterGroup([]);
      }

      // Grouped ℱ written as `col1, col2 ℱ_...` or `(col1) ℱ_...`
      if (tk.type === "IDENT" || (tk.type === "SYM" && tk.val === "(")) {
        const saved = pos;
        try {
          let groupCols;
          if (matchSym("(")) {
            groupCols = parseColList(true);
          } else {
            groupCols = parseColList(false);
          }
          if (peek().type === "AGG_F") {
            return parseAggAfterGroup(groupCols);
          }
        } catch (_) {
          // backtrack
        }
        pos = saved;
      }

      return parseRelPrimary();
    }

    function parseAggAfterGroup(groupCols) {
      if (peek().type !== "AGG_F") throw new Error("Mong đợi ký hiệu ℱ");
      next();
      let aggs;
      if (peek().type === "SUB_LPAREN") {
        next();
        aggs = parseAggList();
        expectSym(")", "đóng danh sách hàm trong ℱ");
      } else if (matchSym("_")) {
        if (matchSym("(")) {
          aggs = parseAggList();
          expectSym(")", "đóng danh sách hàm trong ℱ");
        } else {
          aggs = parseAggList();
        }
      } else if (matchSym("(")) {
        aggs = parseAggList();
        expectSym(")", "đóng danh sách hàm trong ℱ");
      } else {
        aggs = parseAggList();
      }
      const target = parseUnaryTarget();
      return { kind: "AGG", groupCols, aggs, target };
    }

    function parseRelPrimary() {
      const tk = peek();
      if (tk.type === "SYM" && tk.val === "(") {
        next();
        const inner = parseRelSet();
        expectSym(")", "đóng ngoặc biểu thức");
        return inner;
      }
      if (tk.type === "IDENT") {
        next();
        return { kind: "REL", name: tk.val };
      }
      throw new Error(`Mong đợi tên bảng hoặc biểu thức ĐSQH nhưng gặp '${tk.val || "hết dòng"}'`);
    }

    const ast = parseRelSet();
    if (peek().type !== "EOF") {
      throw new Error(`Thừa ký tự không hợp lệ gần '${peek().val}'`);
    }
    return ast;
  }

  // ============================================================================
  // MULTI-STEP SCRIPT PARSER
  // ============================================================================
  function parseProgram(rawText) {
    const cleaned = stripComments(rawText);
    // Split by newline or semicolon
    const rawLines = cleaned
      .split(/[\r\n;]+/)
      .map((l) => l.trim())
      .filter((l) => l.length > 0);

    // Filter out obvious Vietnamese prose header/note lines (e.g., "Cách viết tách bước:")
    const lines = rawLines.filter((l) => {
      if (/^(?:cách\s+viết|lưu\s+ý|chú\s+ý|ghi\s+chú|hoặc\b|\(hoặc\b)/i.test(l)) return false;
      return true;
    });

    if (!lines.length) {
      throw new Error("Chưa có biểu thức Đại số quan hệ hợp lệ.");
    }

    const stmts = [];
    for (let idx = 0; idx < lines.length; idx++) {
      let line = lines[idx];
      // Strip step label like "B1:", "Bước 1:", "1.", "1)"
      line = line.replace(/^(?:(?:bước|buoc|b)\s*\d+\s*[:.)-]|\d+\s*[.)])\s*/i, "").trim();
      if (!line) continue;

      // Check assignment: `VAR(c1, c2) ← expr` or `VAR ← expr` (supports ←, <-, :=, or top-level =)
      let targetVar = null;
      let renameCols = null;
      let exprText = line;

      const assignMatch = line.match(/^([\p{L}_][\p{L}0-9_]*)\s*(?:\(\s*([^()]+)\s*\))?\s*(?:←|<-|:=)\s*([\s\S]+)$/u);
      if (assignMatch) {
        targetVar = assignMatch[1].trim();
        if (assignMatch[2]) {
          renameCols = assignMatch[2].split(",").map((s) => s.trim()).filter(Boolean);
        }
        exprText = assignMatch[3].trim();
      } else {
        // Also allow `KQ = π...` when LHS is simple ident(cols)? and RHS contains RA operator or ident
        const eqMatch = line.match(/^([\p{L}_][\p{L}0-9_]*)\s*(?:\(\s*([^()]+)\s*\))?\s*=\s*([\s\S]+)$/u);
        if (eqMatch && !/^(?:sigma|pi|rho|σ|π|ρ)$/i.test(eqMatch[1])) {
          targetVar = eqMatch[1].trim();
          if (eqMatch[2]) {
            renameCols = eqMatch[2].split(",").map((s) => s.trim()).filter(Boolean);
          }
          exprText = eqMatch[3].trim();
        }
      }

      try {
        const ast = parseExpression(exprText);
        stmts.push({ lineNo: idx + 1, raw: lines[idx], targetVar, renameCols, exprText, ast });
      } catch (err) {
        throw new Error(`Dòng ${idx + 1} (${lines[idx].slice(0, 60)}): ${err.message}`);
      }
    }

    if (!stmts.length) {
      throw new Error("Không tìm thấy biểu thức Đại số quan hệ nào để thực thi.");
    }
    return stmts;
  }

  // ============================================================================
  // STATIC AST ANALYZER (Catches self-op bugs like `SV_L01 ∩ SV_L01`, unused vars!)
  // ============================================================================
  function astSignature(node) {
    if (!node) return "";
    if (node.kind === "REL") return normKey(node.name);
    if (node.kind === "BINOP") return `(${astSignature(node.left)} ${node.op} ${astSignature(node.right)})`;
    if (node.kind === "PI") return `π(${node.cols.map(normKey).join(",")})(${astSignature(node.target)})`;
    if (node.kind === "SIGMA") return `σ(${JSON.stringify(node.cond)})(${astSignature(node.target)})`;
    if (node.kind === "RHO") return `ρ(${normKey(node.relName)},${(node.colNames || []).map(normKey).join(",")})(${astSignature(node.target)})`;
    if (node.kind === "AGG") return `ℱ(${node.groupCols.map(normKey).join(",")}|${node.aggs.map((a) => a.fn + "(" + normKey(a.arg) + ")").join(",")})(${astSignature(node.target)})`;
    return JSON.stringify(node);
  }

  function collectRelRefs(node, set) {
    if (!node) return;
    if (node.kind === "REL") {
      set.add(normKey(node.name));
      return;
    }
    if (node.left) collectRelRefs(node.left, set);
    if (node.right) collectRelRefs(node.right, set);
    if (node.target) collectRelRefs(node.target, set);
  }

  function analyzeAst(stmts, baseTables) {
    const diagnostics = [];
    const baseSet = new Set(Object.keys(baseTables).map(normKey));
    const referencedBaseTables = new Set();

    function walkBinops(node, lineNo) {
      if (!node) return;
      if (node.kind === "REL" && baseSet.has(normKey(node.name))) {
        referencedBaseTables.add(normKey(node.name));
      }
      if (node.kind === "BINOP" && ["∩", "∪", "−", "÷"].includes(node.op)) {
        const ls = astSignature(node.left);
        const rs = astSignature(node.right);
        if (ls && ls === rs) {
          const pretty = node.left.kind === "REL" ? `${node.left.name} ${node.op} ${node.right.name}` : `2 vế giống hệt nhau ở phép ${node.op}`;
          diagnostics.push({
            type: "self_op",
            op: node.op,
            lineNo,
            msg: `Lỗi logic ở bước ${lineNo}: Em đang viết \`${pretty}\` (hai vế của phép ${node.op} giống hệt nhau — có thể em gõ nhầm tên biến trung gian!).`
          });
        }
      }
      if (node.left) walkBinops(node.left, lineNo);
      if (node.right) walkBinops(node.right, lineNo);
      if (node.target) walkBinops(node.target, lineNo);
    }

    // Track variable usage across steps
    const defined = []; // { name, key, lineNo }
    const usedAfter = new Set();

    for (let i = 0; i < stmts.length; i++) {
      const st = stmts[i];
      walkBinops(st.ast, st.lineNo);
      const refs = new Set();
      collectRelRefs(st.ast, refs);
      refs.forEach((r) => usedAfter.add(r));
      if (st.targetVar && i < stmts.length - 1) {
        defined.push({ name: st.targetVar, key: normKey(st.targetVar), lineNo: st.lineNo, idx: i });
      }
    }

    // Check if any intermediate var defined at step i is never used in any step j > i
    for (const d of defined) {
      let usedLater = false;
      for (let j = d.idx + 1; j < stmts.length; j++) {
        const refs = new Set();
        collectRelRefs(stmts[j].ast, refs);
        if (refs.has(d.key)) {
          usedLater = true;
          break;
        }
      }
      if (!usedLater) {
        diagnostics.push({
          type: "unused_var",
          varName: d.name,
          lineNo: d.lineNo,
          msg: `Cảnh báo logic: Biến trung gian \`${d.name}\` (tạo ở bước ${d.lineNo}) KHÔNG hề được dùng ở các bước sau!`
        });
      }
    }

    return { diagnostics, referencedBaseTables };
  }

  // ============================================================================
  // EVALUATOR
  // ============================================================================
  function evalScalar(node, rel, row) {
    if (node.kind === "LIT") return node.val;
    if (node.kind === "COL") {
      const idx = resolveColIndex(rel, node.name);
      return row[idx];
    }
    if (node.kind === "NEG") {
      const v = evalScalar(node.expr, rel, row);
      return v === null || v === undefined ? null : -Number(v);
    }
    if (node.kind === "ARITH") {
      const a = evalScalar(node.left, rel, row);
      const b = evalScalar(node.right, rel, row);
      if (a === null || a === undefined || b === null || b === undefined) return null;
      const na = Number(a), nb = Number(b);
      if (node.op === "+") return na + nb;
      if (node.op === "-") return na - nb;
      if (node.op === "*") return na * nb;
      if (node.op === "/") return nb === 0 ? null : na / nb;
    }
    return null;
  }

  // 3-valued logic: true | false | null
  function evalCond(node, rel, row) {
    if (node.kind === "AND") {
      const a = evalCond(node.left, rel, row);
      if (a === false) return false;
      const b = evalCond(node.right, rel, row);
      if (b === false) return false;
      return a === true && b === true ? true : null;
    }
    if (node.kind === "OR") {
      const a = evalCond(node.left, rel, row);
      if (a === true) return true;
      const b = evalCond(node.right, rel, row);
      if (b === true) return true;
      return a === false && b === false ? false : null;
    }
    if (node.kind === "NOT") {
      const a = evalCond(node.expr, rel, row);
      return a === null ? null : !a;
    }
    if (node.kind === "IS_NULL") {
      const v = evalScalar(node.expr, rel, row);
      const isN = v === null || v === undefined;
      return node.negated ? !isN : isN;
    }
    if (node.kind === "CMP") {
      const a = evalScalar(node.left, rel, row);
      const b = evalScalar(node.right, rel, row);
      if (a === null || a === undefined || b === null || b === undefined) return null;
      const c = cmpVal(a, b);
      if (c === null) return null;
      if (node.op === "=") return c === 0;
      if (node.op === "!=") return c !== 0;
      if (node.op === "<") return c < 0;
      if (node.op === "<=") return c <= 0;
      if (node.op === ">") return c > 0;
      if (node.op === ">=") return c >= 0;
    }
    return false;
  }

  function evalNode(node, env) {
    if (node.kind === "REL") {
      const k = normKey(node.name);
      if (!env.has(k)) {
        throw new Error(`Không tìm thấy bảng hoặc biến '${node.name}' (kiểm tra lại chính tả tên bảng/biến đã khai báo!)`);
      }
      const r = env.get(k);
      // Tag column tables with variable name if accessed via variable
      return {
        cols: r.cols.map((c) => ({
          name: c.name,
          table: c.table || node.name,
          tables: Array.from(new Set([...(c.tables || []), c.table, node.name].filter(Boolean)))
        })),
        rows: r.rows
      };
    }

    if (node.kind === "SIGMA") {
      const src = evalNode(node.target, env);
      const rows = src.rows.filter((row) => evalCond(node.cond, src, row) === true);
      return { cols: src.cols, rows };
    }

    if (node.kind === "PI") {
      const src = evalNode(node.target, env);
      const idxs = node.cols.map((c) => resolveColIndex(src, c));
      const cols = idxs.map((i) => ({ ...src.cols[i] }));
      const rows = dedupRows(src.rows.map((r) => idxs.map((i) => r[i])));
      return { cols, rows };
    }

    if (node.kind === "RHO") {
      const src = evalNode(node.target, env);
      if (node.colNames && node.colNames.length !== src.cols.length) {
        throw new Error(`Phép đổi tên ρ có ${node.colNames.length} tên cột nhưng quan hệ có ${src.cols.length} cột`);
      }
      const cols = src.cols.map((c, i) => ({
        name: node.colNames ? node.colNames[i] : c.name,
        table: node.relName || c.table
      }));
      return { cols, rows: src.rows };
    }

    if (node.kind === "AGG") {
      const src = evalNode(node.target, env);
      const gIdxs = node.groupCols.map((c) => resolveColIndex(src, c));
      const groups = new Map();

      if (gIdxs.length === 0) {
        groups.set("__ALL__", { gVals: [], rows: src.rows });
      } else {
        for (const r of src.rows) {
          const gVals = gIdxs.map((i) => r[i]);
          const k = tupleKey(gVals);
          if (!groups.has(k)) groups.set(k, { gVals, rows: [] });
          groups.get(k).rows.push(r);
        }
      }

      const outCols = [
        ...gIdxs.map((i) => ({ ...src.cols[i] })),
        ...node.aggs.map((a) => ({ name: a.alias, table: "" }))
      ];

      const outRows = [];
      for (const { gVals, rows } of groups.values()) {
        const aggVals = node.aggs.map((a) => {
          if (a.fn === "COUNT" && a.arg === "*") return rows.length;
          const cIdx = resolveColIndex(src, a.arg);
          let vals = rows.map((r) => r[cIdx]).filter((v) => v !== null && v !== undefined);
          if (a.distinct) {
            const seen = new Set();
            vals = vals.filter((v) => {
              const k = typeof v === "number" ? String(v) : String(v).trim().toLowerCase();
              if (seen.has(k)) return false;
              seen.add(k);
              return true;
            });
          }
          if (a.fn === "COUNT") return vals.length;
          if (!vals.length) return null;
          if (a.fn === "SUM") return vals.reduce((s, v) => s + Number(v), 0);
          if (a.fn === "AVG") return vals.reduce((s, v) => s + Number(v), 0) / vals.length;
          if (a.fn === "MIN") return vals.reduce((m, v) => (cmpVal(v, m) < 0 ? v : m), vals[0]);
          if (a.fn === "MAX") return vals.reduce((m, v) => (cmpVal(v, m) > 0 ? v : m), vals[0]);
          return null;
        });
        outRows.push([...gVals, ...aggVals]);
      }

      return { cols: outCols, rows: dedupRows(outRows) };
    }

    if (node.kind === "BINOP") {
      const L = evalNode(node.left, env);
      const R = evalNode(node.right, env);

      // Set operations: ∪, ∩, −
      if (["∪", "∩", "−"].includes(node.op)) {
        if (L.cols.length !== R.cols.length) {
          throw new Error(`Lỗi khả hợp phép ${node.op}: vế trái có ${L.cols.length} cột (${L.cols.map((c) => c.name).join(", ")}) nhưng vế phải có ${R.cols.length} cột (${R.cols.map((c) => c.name).join(", ")})`);
        }
        if (node.op === "∪") {
          return { cols: L.cols, rows: dedupRows([...L.rows, ...R.rows]) };
        }
        const rSet = new Set(R.rows.map(tupleKey));
        if (node.op === "∩") {
          return { cols: L.cols, rows: L.rows.filter((r) => rSet.has(tupleKey(r))) };
        }
        // Difference −
        return { cols: L.cols, rows: L.rows.filter((r) => !rSet.has(tupleKey(r))) };
      }

      // Cartesian Product ×
      if (node.op === "×") {
        const cols = [...L.cols, ...R.cols];
        const rows = [];
        for (const lr of L.rows) {
          for (const rr of R.rows) {
            rows.push([...lr, ...rr]);
          }
        }
        return { cols, rows: dedupRows(rows) };
      }

      // Natural Join (* or bare ⋈ without condition)
      if (node.op === "*" || (node.op === "⋈" && !node.cond)) {
        const commonPairs = [];
        const rightSkip = new Set();
        L.cols.forEach((lc, li) => {
          R.cols.forEach((rc, ri) => {
            if (!rightSkip.has(ri) && normKey(lc.name) === normKey(rc.name)) {
              commonPairs.push([li, ri]);
              rightSkip.add(ri);
            }
          });
        });
        const cols = [...L.cols, ...R.cols.filter((_, ri) => !rightSkip.has(ri))];
        const rows = [];
        for (const lr of L.rows) {
          for (const rr of R.rows) {
            let match = true;
            for (const [li, ri] of commonPairs) {
              if (lr[li] === null || lr[li] === undefined || rr[ri] === null || rr[ri] === undefined || !sameVal(lr[li], rr[ri])) {
                match = false;
                break;
              }
            }
            if (match) {
              rows.push([...lr, ...rr.filter((_, ri) => !rightSkip.has(ri))]);
            }
          }
        }
        return { cols, rows: dedupRows(rows) };
      }

      // Theta / Equi Join (⋈ with condition)
      if (node.op === "⋈") {
        const cols = [...L.cols, ...R.cols];
        const combined = { cols, rows: [] };
        for (const lr of L.rows) {
          for (const rr of R.rows) {
            const row = [...lr, ...rr];
            if (evalCond(node.cond, combined, row) === true) {
              combined.rows.push(row);
            }
          }
        }
        return { cols, rows: dedupRows(combined.rows) };
      }

      // Outer Joins: ⟕ (Left), ⟖ (Right), ⟗ (Full)
      if (["⟕", "⟖", "⟗"].includes(node.op)) {
        const natural = !node.cond;
        let cols;
        let commonPairs = [];
        const rightSkip = new Set();
        if (natural) {
          L.cols.forEach((lc, li) => {
            R.cols.forEach((rc, ri) => {
              if (!rightSkip.has(ri) && normKey(lc.name) === normKey(rc.name)) {
                commonPairs.push([li, ri]);
                rightSkip.add(ri);
              }
            });
          });
          cols = [...L.cols, ...R.cols.filter((_, ri) => !rightSkip.has(ri))];
        } else {
          cols = [...L.cols, ...R.cols];
        }
        const tempRel = { cols: [...L.cols, ...R.cols], rows: [] };
        const matchedR = new Set();
        const outRows = [];

        for (let li = 0; li < L.rows.length; li++) {
          const lr = L.rows[li];
          let anyMatch = false;
          for (let ri = 0; ri < R.rows.length; ri++) {
            const rr = R.rows[ri];
            let ok = false;
            if (natural) {
              ok = commonPairs.every(([a, b]) => lr[a] !== null && rr[b] !== null && sameVal(lr[a], rr[b]));
            } else {
              ok = evalCond(node.cond, tempRel, [...lr, ...rr]) === true;
            }
            if (ok) {
              anyMatch = true;
              matchedR.add(ri);
              outRows.push(natural ? [...lr, ...rr.filter((_, k) => !rightSkip.has(k))] : [...lr, ...rr]);
            }
          }
          if (!anyMatch && (node.op === "⟕" || node.op === "⟗")) {
            const nullRight = natural
              ? R.cols.filter((_, k) => !rightSkip.has(k)).map(() => null)
              : R.cols.map(() => null);
            outRows.push([...lr, ...nullRight]);
          }
        }

        if (node.op === "⟖" || node.op === "⟗") {
          for (let ri = 0; ri < R.rows.length; ri++) {
            if (!matchedR.has(ri)) {
              const rr = R.rows[ri];
              if (natural) {
                const leftRow = L.cols.map((_, ci) => {
                  const pair = commonPairs.find(([a]) => a === ci);
                  return pair ? rr[pair[1]] : null;
                });
                outRows.push([...leftRow, ...rr.filter((_, k) => !rightSkip.has(k))]);
              } else {
                outRows.push([...L.cols.map(() => null), ...rr]);
              }
            }
          }
        }
        return { cols, rows: dedupRows(outRows) };
      }

      // Division ÷
      if (node.op === "÷") {
        if (R.cols.length === 0) throw new Error("Số chia trong phép ÷ rỗng");
        if (L.cols.length <= R.cols.length) {
          throw new Error(`Phép chia ÷ yêu cầu vế trái có nhiều cột hơn vế phải (vế trái có ${L.cols.length} cột, vế phải có ${R.cols.length} cột)`);
        }
        // Match every column of R in L by name
        const yIdxs = R.cols.map((rc) => {
          const idx = L.cols.findIndex((lc) => normKey(lc.name) === normKey(rc.name));
          if (idx === -1) {
            throw new Error(`Phép chia ÷ lỗi: cột '${rc.name}' của số chia không có trong bảng bị chia (${L.cols.map((c) => c.name).join(", ")})`);
          }
          return idx;
        });
        const ySet = new Set(yIdxs);
        const xIdxs = L.cols.map((_, i) => i).filter((i) => !ySet.has(i));
        const outCols = xIdxs.map((i) => ({ ...L.cols[i] }));

        if (R.rows.length === 0) {
          return { cols: outCols, rows: [] };
        }
        const needYKeys = R.rows.map(tupleKey);
        const xToYs = new Map();
        const xToRow = new Map();
        for (const lr of L.rows) {
          const xVals = xIdxs.map((i) => lr[i]);
          const yVals = yIdxs.map((i) => lr[i]);
          const xk = tupleKey(xVals);
          if (!xToYs.has(xk)) {
            xToYs.set(xk, new Set());
            xToRow.set(xk, xVals);
          }
          xToYs.get(xk).add(tupleKey(yVals));
        }

        const outRows = [];
        for (const [xk, yKeys] of xToYs.entries()) {
          if (needYKeys.every((nk) => yKeys.has(nk))) {
            outRows.push(xToRow.get(xk));
          }
        }
        return { cols: outCols, rows: dedupRows(outRows) };
      }
    }

    throw new Error(`Không hỗ trợ nút cú pháp '${node.kind}'`);
  }

  // ============================================================================
  // PUBLIC ENTRYPOINT: execute(programText, schemaDb)
  // ============================================================================
  function execute(rawText, schemaDb) {
    try {
      const stmts = parseProgram(rawText);
      const { diagnostics, referencedBaseTables } = analyzeAst(stmts, schemaDb);

      const env = new Map();
      for (const [tblName, def] of Object.entries(schemaDb)) {
        env.set(normKey(tblName), makeBaseRelation(tblName, def));
      }

      let lastResult = null;
      const steps = [];
      for (const st of stmts) {
        let rel = evalNode(st.ast, env);
        if (st.renameCols) {
          if (st.renameCols.length !== rel.cols.length) {
            throw new Error(`Bước ${st.lineNo}: khai báo ${st.renameCols.length} tên cột (${st.renameCols.join(", ")}) nhưng kết quả biểu thức có ${rel.cols.length} cột`);
          }
          rel = {
            cols: rel.cols.map((c, i) => ({
              name: st.renameCols[i],
              table: st.targetVar || c.table,
              tables: Array.from(new Set([st.targetVar, c.table, ...(c.tables || [])].filter(Boolean)))
            })),
            rows: rel.rows
          };
        } else if (st.targetVar) {
          rel = {
            cols: rel.cols.map((c) => ({
              name: c.name,
              table: st.targetVar,
              tables: Array.from(new Set([st.targetVar, c.table, ...(c.tables || [])].filter(Boolean)))
            })),
            rows: rel.rows
          };
        }
        if (st.targetVar) {
          env.set(normKey(st.targetVar), rel);
        }
        lastResult = rel;
        steps.push({ lineNo: st.lineNo, varName: st.targetVar, rowCount: rel.rows.length, cols: rel.cols.map((c) => c.name) });
      }

      return {
        ok: true,
        cols: lastResult.cols.map((c) => c.name),
        rows: lastResult.rows,
        diagnostics,
        referencedBaseTables: Array.from(referencedBaseTables),
        steps
      };
    } catch (err) {
      return {
        ok: false,
        error: err && err.message ? err.message : String(err),
        cols: [],
        rows: [],
        diagnostics: [],
        referencedBaseTables: []
      };
    }
  }

  window.RA_ENGINE = {
    execute,
    parseProgram,
    sameVal,
    tupleKey
  };
})();
