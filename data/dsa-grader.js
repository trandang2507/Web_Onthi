/* ============================================================================
   data/dsa-grader.js — Bộ Chấm Tự Động Chuẩn Xác CTDL&GT (Deterministic Grader)
   Chấm thật bằng mô phỏng & kiểm chứng toán học (KHÔNG đoán bừa từ khóa!):
   1. gradeSequence       : So khớp mảng số/ký tự (Sort pass, Partition, Queue, BFS/DFS)
   2. gradeHeap           : So khớp mảng Max/Min-Heap + kiểm tra bất biến Heap
   3. gradeBST            : Dựng cây BST thật (Insert + Hibbard Delete) & kiểm tra phép duyệt
   4. gradeHashLinear     : Mô phỏng Linear Probing thật & kiểm tra từng ô [0..M-1]
   5. gradeHashChaining   : Mô phỏng Separate Chaining & kiểm tra nội dung các bucket
   6. gradeTopoOrder      : Kiểm chứng TOÁN HỌC mọi thứ tự Tô pô hợp lệ trên DAG
   7. gradeMST            : Kiểm chứng TOÁN HỌC mọi cây MST hợp lệ (Union-Find + tổng trọng số)
   8. gradeDijkstraDist   : Chấm chính xác bảng khoảng cách distTo[] từng đỉnh
   9. gradeDesignPseudo   : Kiểm tra mã giả theo các nhóm logic bắt buộc (mustGroups)
   ============================================================================ */

(function () {
  "use strict";

  function foldVi(str) {
    return String(str || "")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/đ/g, "d")
      .replace(/Đ/g, "D")
      .toLowerCase();
  }

  function parseNumberTokens(raw) {
    const cleaned = String(raw || "")
      .replace(/[−–—]/g, "-")
      .replace(/[\[\]\(\)\{\}]/g, " ");
    const matches = cleaned.match(/-?\d+(?:\.\d+)?/g);
    return matches ? matches.map(Number) : [];
  }

  function parseWordTokens(raw) {
    const cleaned = String(raw || "")
      .replace(/[−–—]/g, "-")
      .replace(/×/g, "*")
      .replace(/->|→|=>|,|;|\[|\]|\(|\)|\{|\}|\|/g, " ")
      .trim();
    if (!cleaned) return [];
    return cleaned.split(/\s+/).map((t) => t.toUpperCase());
  }

  // -------------------- 1. Sequence Grader --------------------
  function gradeSequence(studentRaw, expected, opts) {
    opts = opts || {};
    const mode = opts.mode || "num"; // "num" | "word"
    const alts = opts.alternatives ? [expected].concat(opts.alternatives) : [expected];
    const student = mode === "num" ? parseNumberTokens(studentRaw) : parseWordTokens(studentRaw);

    if (!student.length) {
      return { ok: false, ratio: 0, msg: "Chưa nhập dãy kết quả." };
    }

    for (let a = 0; a < alts.length; a++) {
      const exp = mode === "num" ? alts[a].map(Number) : alts[a].map((x) => String(x).toUpperCase());
      if (student.length === exp.length && student.every((v, i) => v === exp[i])) {
        return { ok: true, ratio: 1, msg: `Chính xác 100%! (${student.join(", ")})` };
      }
    }

    // Diagnose against primary expected
    const primary = mode === "num" ? expected.map(Number) : expected.map((x) => String(x).toUpperCase());
    if (student.length !== primary.length) {
      return {
        ok: false,
        ratio: 0,
        msg: `Sai số lượng phần tử: bạn nhập ${student.length} phần tử [${student.join(", ")}], đáp án cần đúng ${primary.length} phần tử.`
      };
    }
    let firstDiff = -1;
    let sameCnt = 0;
    for (let i = 0; i < primary.length; i++) {
      if (student[i] === primary[i]) sameCnt++;
      else if (firstDiff === -1) firstDiff = i;
    }
    const ratio = opts.partialCredit ? Math.round((sameCnt / primary.length) * 100) / 100 : 0;
    return {
      ok: false,
      ratio,
      msg: `Chưa khớp (sai từ vị trí #${firstDiff + 1}: bạn ghi "${student[firstDiff]}", đúng phải là "${primary[firstDiff]}").`
    };
  }

  // -------------------- 2. Binary Heap Grader --------------------
  function gradeHeap(studentRaw, expectedArr, heapType) {
    heapType = heapType || "max";
    // Strip optional leading dummy marker like "-, 8, 6, 7..."
    const trimmed = String(studentRaw || "").replace(/^\s*[\[\(]?\s*(?:null|none|_|x|-)\s*[,;\s]+/i, "");
    const student = parseNumberTokens(trimmed);
    const exp = expectedArr.map(Number);

    if (!student.length) return { ok: false, ratio: 0, msg: "Chưa nhập mảng Heap." };
    if (student.length === exp.length && student.every((v, i) => v === exp[i])) {
      return { ok: true, ratio: 1, msg: `Chính xác tuyệt đối! Mảng ${heapType}-heap: [${student.join(", ")}].` };
    }

    // Check heap invariant violation to give surgical feedback
    let viol = "";
    for (let i = 1; i < student.length; i++) {
      const parentIdx = Math.floor((i - 1) / 2);
      if (heapType === "max" && student[i] > student[parentIdx]) {
        viol = ` Vi phạm tính chất Max-Heap: con vị trí #${i + 1} (${student[i]}) > cha vị trí #${parentIdx + 1} (${student[parentIdx]})!`;
        break;
      }
      if (heapType === "min" && student[i] < student[parentIdx]) {
        viol = ` Vi phạm tính chất Min-Heap: con vị trí #${i + 1} (${student[i]}) < cha vị trí #${parentIdx + 1} (${student[parentIdx]})!`;
        break;
      }
    }

    if (student.length !== exp.length) {
      return { ok: false, ratio: 0, msg: `Sai kích thước Heap: bạn nhập ${student.length} phần tử, đúng phải là ${exp.length} phần tử.${viol}` };
    }
    const diffIdx = student.findIndex((v, i) => v !== exp[i]);
    return {
      ok: false,
      ratio: 0,
      msg: `Sai tại chỉ số #${diffIdx + 1} (1-indexed): bạn ghi ${student[diffIdx]}, đúng phải là ${exp[diffIdx]}.${viol}`
    };
  }

  // -------------------- 3. Real BST Builder & Grader --------------------
  function bstInsert(root, key) {
    if (!root) return { key, left: null, right: null };
    if (key < root.key) root.left = bstInsert(root.left, key);
    else if (key > root.key) root.right = bstInsert(root.right, key);
    return root;
  }

  function bstMin(x) {
    while (x && x.left) x = x.left;
    return x;
  }

  function bstMax(x) {
    while (x && x.right) x = x.right;
    return x;
  }

  function bstDelete(root, key, usePred) {
    if (!root) return null;
    if (key < root.key) root.left = bstDelete(root.left, key, usePred);
    else if (key > root.key) root.right = bstDelete(root.right, key, usePred);
    else {
      if (!root.left) return root.right;
      if (!root.right) return root.left;
      if (usePred) {
        const t = bstMax(root.left);
        root.key = t.key;
        root.left = bstDelete(root.left, t.key, usePred);
      } else {
        const t = bstMin(root.right);
        root.key = t.key;
        root.right = bstDelete(root.right, t.key, usePred);
      }
    }
    return root;
  }

  function bstTraverse(root, order) {
    const out = [];
    if (!root) return out;
    if (order === "level") {
      const q = [root];
      while (q.length) {
        const x = q.shift();
        out.push(x.key);
        if (x.left) q.push(x.left);
        if (x.right) q.push(x.right);
      }
      return out;
    }
    function dfs(x) {
      if (!x) return;
      if (order === "preorder") out.push(x.key);
      dfs(x.left);
      if (order === "inorder") out.push(x.key);
      dfs(x.right);
      if (order === "postorder") out.push(x.key);
    }
    dfs(root);
    return out;
  }

  function buildBST(insertKeys, deleteKeys, usePred) {
    let root = null;
    (insertKeys || []).forEach((k) => { root = bstInsert(root, k); });
    (deleteKeys || []).forEach((k) => { root = bstDelete(root, k, !!usePred); });
    return root;
  }

  function gradeBST(studentRaw, spec) {
    const order = spec.order || "preorder";
    const mode = (spec.insertKeys && typeof spec.insertKeys[0] === "string") ? "word" : "num";
    const rSucc = buildBST(spec.insertKeys, spec.deleteKeys, false);
    const expSucc = bstTraverse(rSucc, order);
    const alts = [];
    if (spec.deleteKeys && spec.deleteKeys.length && spec.allowPredecessor) {
      const rPred = buildBST(spec.insertKeys, spec.deleteKeys, true);
      alts.push(bstTraverse(rPred, order));
    }
    return gradeSequence(studentRaw, expSucc, { mode, alternatives: alts });
  }

  // -------------------- 4. Hash Table (Linear Probing) Grader --------------------
  function simulateLinearProbing(M, keys, hashFn) {
    const table = new Array(M).fill(null);
    const fn = hashFn || ((k) => ((k % M) + M) % M);
    keys.forEach((k) => {
      let i = fn(k);
      let steps = 0;
      while (table[i] !== null && steps < M) {
        i = (i + 1) % M;
        steps++;
      }
      if (steps < M) table[i] = k;
    });
    return table;
  }

  function gradeHashLinear(studentRaw, spec) {
    const M = spec.M;
    const expected = spec.expectedTable || simulateLinearProbing(M, spec.keys, spec.hashFn);
    const raw = String(studentRaw || "").trim();
    if (!raw) return { ok: false, ratio: 0, msg: "Chưa nhập bảng băm." };

    const parsed = new Array(M).fill(null);
    // Format A: "0:11, 1:34, 2:45..." or "0=11 1=34"
    const pairRe = /(\d+)\s*[:=]\s*(-?\d+|null|_|x|-|∅)/gi;
    let m;
    let pairCnt = 0;
    while ((m = pairRe.exec(raw)) !== null) {
      const idx = Number(m[1]);
      if (idx >= 0 && idx < M) {
        const vStr = m[2].toLowerCase();
        parsed[idx] = /^-?\d+$/.test(vStr) ? Number(vStr) : null;
        pairCnt++;
      }
    }

    if (pairCnt === 0) {
      // Format B: M positional tokens separated by comma/space, "_" or "-" for empty
      const toks = raw.replace(/[\[\]\(\)]/g, " ").split(/[\s,;]+/).filter(Boolean);
      if (toks.length !== M) {
        return {
          ok: false,
          ratio: 0,
          msg: `Cần nhập đúng ${M} ô theo thứ tự từ 0 đến ${M - 1} (dùng "_" cho ô trống) HOẶC nhập dạng "chỉ_số:khóa" (vd: 0:11, 1:34...). Bạn đang nhập ${toks.length} mục.`
        };
      }
      toks.forEach((t, idx) => {
        parsed[idx] = /^-?\d+$/.test(t) ? Number(t) : null;
      });
    }

    const diffs = [];
    for (let i = 0; i < M; i++) {
      if (parsed[i] !== expected[i]) {
        diffs.push(`Ô ${i}: bạn ghi ${parsed[i] === null ? "trống" : parsed[i]}, đúng là ${expected[i] === null ? "trống" : expected[i]}`);
      }
    }
    if (!diffs.length) {
      return { ok: true, ratio: 1, msg: `Chính xác 100% toàn bộ ${M} ô Linear Probing!` };
    }
    return {
      ok: false,
      ratio: 0,
      msg: `Sai ${diffs.length}/${M} ô — ${diffs.slice(0, 3).join(" ; ")}${diffs.length > 3 ? "..." : ""}.`
    };
  }

  // -------------------- 5. Topological Sort Mathematical Validator --------------------
  function gradeTopoOrder(studentRaw, spec) {
    const verts = spec.vertices.map((v) => String(v).toUpperCase());
    const vertSet = new Set(verts);
    const student = parseWordTokens(studentRaw);

    if (!student.length) return { ok: false, ratio: 0, msg: "Chưa nhập thứ tự tô pô." };
    const seen = new Set();
    for (let i = 0; i < student.length; i++) {
      const v = student[i];
      if (!vertSet.has(v)) {
        return { ok: false, ratio: 0, msg: `Đỉnh "${v}" không tồn tại trong đồ thị (tập đỉnh: ${verts.join(", ")}).` };
      }
      if (seen.has(v)) {
        return { ok: false, ratio: 0, msg: `Đỉnh "${v}" bị lặp lại! Thứ tự tô pô phải chứa mỗi đỉnh đúng 1 lần.` };
      }
      seen.add(v);
    }
    if (seen.size !== verts.length) {
      const missing = verts.filter((v) => !seen.has(v));
      return { ok: false, ratio: 0, msg: `Thiếu đỉnh: ${missing.join(", ")} (cần đủ ${verts.length} đỉnh).` };
    }

    const pos = {};
    student.forEach((v, idx) => { pos[v] = idx; });
    for (let i = 0; i < spec.edges.length; i++) {
      const u = String(spec.edges[i][0]).toUpperCase();
      const v = String(spec.edges[i][1]).toUpperCase();
      if (pos[u] > pos[v]) {
        return {
          ok: false,
          ratio: 0,
          msg: `Vi phạm cạnh có hướng ${u} → ${v}: trong thứ tự của bạn, ${v} (vị trí #${pos[v] + 1}) lại đứng trước ${u} (vị trí #${pos[u] + 1})!`
        };
      }
    }
    return {
      ok: true,
      ratio: 1,
      msg: `Chính xác 100%! (${student.join(" → ")}) thỏa mãn toàn bộ ${spec.edges.length} cạnh có hướng của DAG.`
    };
  }

  // -------------------- 6. MST Mathematical Validator (Union-Find) --------------------
  function gradeMST(studentRaw, spec) {
    const verts = spec.vertices.map((v) => String(v).toUpperCase());
    const vertIdx = {};
    verts.forEach((v, i) => { vertIdx[v] = i; });

    const edgeWeight = {};
    spec.edges.forEach(([u, v, w]) => {
      const a = String(u).toUpperCase(), b = String(v).toUpperCase();
      const k1 = a < b ? `${a}-${b}` : `${b}-${a}`;
      if (edgeWeight[k1] === undefined || w < edgeWeight[k1]) edgeWeight[k1] = w;
    });

    const raw = String(studentRaw || "").toUpperCase();
    if (!raw.trim()) return { ok: false, ratio: 0, msg: "Chưa nhập danh sách cạnh MST." };

    // Extract edge pairs like "A-B", "(A, B)", "AB" (for single-letter verts), "0-1"
    const pairs = [];
    const seenPairs = new Set();
    const pairRe = /\(?\s*([A-Z0-9]+)\s*(?:-|–|—|,|->|→)\s*([A-Z0-9]+)\s*\)?/g;
    let m;
    while ((m = pairRe.exec(raw)) !== null) {
      const u = m[1], v = m[2];
      if (vertIdx[u] !== undefined && vertIdx[v] !== undefined) {
        const k = u < v ? `${u}-${v}` : `${v}-${u}`;
        if (!seenPairs.has(k)) {
          seenPairs.add(k);
          pairs.push([u, v, k]);
        }
      }
    }
    // Fallback for compact 2-letter pairs like "AB BC CD DE"
    if (!pairs.length && verts.every((v) => v.length === 1)) {
      const toks = raw.match(/\b[A-Z]{2}\b/g) || [];
      toks.forEach((t) => {
        const u = t[0], v = t[1];
        if (vertIdx[u] !== undefined && vertIdx[v] !== undefined) {
          const k = u < v ? `${u}-${v}` : `${v}-${u}`;
          if (!seenPairs.has(k)) {
            seenPairs.add(k);
            pairs.push([u, v, k]);
          }
        }
      });
    }

    if (!pairs.length) {
      return { ok: false, ratio: 0, msg: 'Không đọc được cạnh nào! Hãy viết dạng "A-B, B-C, C-D" (hoặc "(A,B), (B,C)").' };
    }

    // Check existence, cycle & connectivity via UF
    const parent = verts.map((_, i) => i);
    function find(x) { return parent[x] === x ? x : (parent[x] = find(parent[x])); }

    let totalW = 0;
    for (let i = 0; i < pairs.length; i++) {
      const [u, v, k] = pairs[i];
      if (edgeWeight[k] === undefined) {
        return { ok: false, ratio: 0, msg: `Cạnh (${u}–${v}) KHÔNG tồn tại trong đồ thị!` };
      }
      const ru = find(vertIdx[u]), rv = find(vertIdx[v]);
      if (ru === rv) {
        return { ok: false, ratio: 0, msg: `Tập cạnh chứa CHU TRÌNH tại cạnh (${u}–${v})! Cây khung không được có chu trình.` };
      }
      parent[ru] = rv;
      totalW += edgeWeight[k];
    }

    const need = verts.length - 1;
    if (pairs.length !== need) {
      return { ok: false, ratio: 0, msg: `Chưa đủ cây khung: bạn liệt kê ${pairs.length} cạnh, đồ thị ${verts.length} đỉnh cần ĐÚNG ${need} cạnh!` };
    }

    if (Math.abs(totalW - spec.expectedWeight) > 1e-6) {
      return {
        ok: false,
        ratio: 0,
        msg: `Đây là cây khung hợp lệ nhưng CHƯA NHỎ NHẤT: tổng trọng số của bạn là ${totalW}, trong khi MST tối ưu chỉ có tổng = ${spec.expectedWeight}!`
      };
    }

    return {
      ok: true,
      ratio: 1,
      msg: `Chính xác 100%! Cây khung hợp lệ gồm ${need} cạnh (${pairs.map((p) => p[2]).join(", ")}) với tổng trọng số tối ưu = ${totalW}.`
    };
  }

  // -------------------- 7. Dijkstra distTo[] Grader --------------------
  function gradeDijkstraDist(studentRaw, spec) {
    const verts = spec.vertices.map((v) => String(v).toUpperCase());
    const expMap = {};
    verts.forEach((v) => { expMap[v] = spec.expectedDist[v]; });

    const raw = String(studentRaw || "").trim();
    if (!raw) return { ok: false, ratio: 0, msg: "Chưa nhập khoảng cách distTo[]." };

    const parsed = {};
    let pairCnt = 0;
    const pairRe = /([A-Za-z0-9]+)\s*[:=]\s*(-?\d+(?:\.\d+)?|inf|∞)/gi;
    let m;
    while ((m = pairRe.exec(raw)) !== null) {
      const v = m[1].toUpperCase();
      if (expMap[v] !== undefined) {
        parsed[v] = /inf|∞/i.test(m[2]) ? Infinity : Number(m[2]);
        pairCnt++;
      }
    }

    if (pairCnt === 0) {
      const nums = raw.replace(/[\[\]\(\)]/g, " ").split(/[\s,;]+/).filter(Boolean);
      if (nums.length !== verts.length) {
        return {
          ok: false,
          ratio: 0,
          msg: `Hãy nhập dạng "A:0, B:3, C:2..." HOẶC đúng ${verts.length} khoảng cách theo thứ tự (${verts.join(", ")}). Bạn đang nhập ${nums.length} giá trị.`
        };
      }
      verts.forEach((v, i) => {
        parsed[v] = /inf|∞/i.test(nums[i]) ? Infinity : Number(nums[i]);
      });
    }

    const diffs = [];
    let rightCnt = 0;
    verts.forEach((v) => {
      const pv = parsed[v], ev = expMap[v];
      const same = pv === ev || (typeof pv === "number" && typeof ev === "number" && Math.abs(pv - ev) < 1e-6);
      if (same) rightCnt++;
      else diffs.push(`dist[${v}]: bạn ghi ${pv === undefined ? "thiếu" : pv}, đúng là ${ev}`);
    });

    if (!diffs.length) {
      return { ok: true, ratio: 1, msg: `Chính xác 100% khoảng cách ngắn nhất tới toàn bộ ${verts.length} đỉnh!` };
    }
    return {
      ok: false,
      ratio: Math.round((rightCnt / verts.length) * 100) / 100,
      msg: `Đúng ${rightCnt}/${verts.length} đỉnh — Chưa đúng: ${diffs.slice(0, 3).join(" ; ")}${diffs.length > 3 ? "..." : ""}.`
    };
  }

  // -------------------- 8. Strict Structural Code (Java/C++/Python) & Pseudocode Grader --------------------
  function stripComments(raw) {
    return String(raw || "")
      .replace(/\/\*[\s\S]*?\*\//g, " ")
      .replace(/\/\/[^\n\r]*/g, " ")
      .replace(/(^|\s)#[^\n\r]*/g, "$1 ");
  }

  function detectAlgoFormat(raw) {
    const src = String(raw || "");
    const javaScore = [
      /\b(?:public|private|protected)\s+(?:static\s+)?(?:void|int|double|boolean|long|class|List|Map|Set|Queue|Deque|Key|\w+\[\])/i,
      /\bnew\s+(?:PriorityQueue|ArrayDeque|LinkedList|ArrayList|TreeSet|TreeMap|HashSet|HashMap|Stack|Queue|UF|WeightedQuickUnionUF|MinPQ|IndexMinPQ|int\[|double\[|boolean\[)/,
      /\b(?:Arrays\.(?:sort|fill)|Collections\.sort|Math\.(?:max|min|round|sqrt)|Integer\.MAX_VALUE|Double\.POSITIVE_INFINITY|Comparator\.)/,
      /\b(?:List|Queue|Deque|PriorityQueue|TreeSet|TreeMap|Set|Map)<[^>]+>/,
      /\b(?:int|double|boolean|long|char)\[\]\s*\w+/
    ].filter((re) => re.test(src)).length;

    if (javaScore >= 1) {
      return { id: "java", label: "☕ Code Java" };
    }
    const otherCode = /\b(?:def\s+\w+\s*\(|import\s+heapq|from\s+collections|vector<|priority_queue<|#include|std::)\b/.test(src);
    if (otherCode) {
      return { id: "code", label: "💻 Code (C++ / Python)" };
    }
    return { id: "pseudo", label: "📝 Mã giả (Pseudocode)" };
  }

  function checkBracketBalance(codeOnly) {
    let curly = 0, paren = 0;
    for (let i = 0; i < codeOnly.length; i++) {
      const ch = codeOnly[i];
      if (ch === "{") curly++;
      else if (ch === "}") curly--;
      else if (ch === "(") paren++;
      else if (ch === ")") paren--;
    }
    const notes = [];
    if (curly !== 0) notes.push(`dấu ngoặc nhọn { } chưa cân bằng (lệch ${Math.abs(curly)})`);
    if (paren !== 0) notes.push(`dấu ngoặc tròn ( ) chưa cân bằng (lệch ${Math.abs(paren)})`);
    return notes;
  }

  function matchRule(rule, fullNorm, codeNorm, rawOrig) {
    const anyHit = (rule.any || []).some((tok) => {
      const t = foldVi(tok);
      return fullNorm.includes(t) || codeNorm.includes(t);
    });
    if (anyHit) return true;
    const patHit = (rule.patterns || []).some((re) => re.test(fullNorm) || re.test(codeNorm) || re.test(rawOrig));
    return patHit;
  }

  function gradeSinglePath(raw, fullNorm, codeOnly, codeNorm, format, pathSpec) {
    const traps = [];
    (pathSpec.forbid || []).forEach((f) => {
      const targetStr = f.codeOnly === false ? fullNorm : codeNorm;
      const hitAny = (f.any || []).some((tok) => targetStr.includes(foldVi(tok)));
      const hitPat = (f.patterns || []).some((re) => re.test(targetStr) || re.test(codeOnly));
      if (hitAny || hitPat) traps.push(f.msg);
    });

    const groups = pathSpec.mustGroups || [];
    const matched = [];
    const missed = [];
    groups.forEach((g) => {
      if (matchRule(g, fullNorm, codeNorm, raw)) matched.push(g.label);
      else missed.push(g.label);
    });

    const maxRatio = typeof pathSpec.maxRatio === "number" ? pathSpec.maxRatio : 1;
    let ratio = groups.length ? (matched.length / groups.length) * maxRatio : 0;
    if (traps.length) ratio = Math.max(0, ratio - 0.4 * traps.length);
    ratio = Math.round(ratio * 100) / 100;

    return {
      ok: missed.length === 0 && traps.length === 0 && maxRatio >= 0.99,
      partialOptimal: missed.length === 0 && traps.length === 0 && maxRatio < 0.99,
      ratio,
      pathName: pathSpec.name || "",
      note: pathSpec.note || "",
      format,
      matched,
      missed,
      traps,
      syntaxNotes: format.id !== "pseudo" ? checkBracketBalance(codeOnly) : []
    };
  }

  function gradeDesignPseudo(studentRaw, spec) {
    const raw = String(studentRaw || "").trim();
    const fullNorm = foldVi(raw).replace(/\s+/g, " ");
    const codeOnly = stripComments(raw);
    const codeNorm = foldVi(codeOnly).replace(/\s+/g, " ");
    const format = detectAlgoFormat(raw);
    const minLen = spec.minLen || 25;

    if (fullNorm.length < minLen) {
      const fallbackMissed = spec.solutionPaths
        ? (spec.solutionPaths[0].mustGroups || []).map((g) => g.label)
        : (spec.mustGroups || []).map((g) => g.label);
      return {
        ok: false,
        ratio: 0,
        format,
        matched: [],
        missed: fallbackMissed,
        traps: [],
        syntaxNotes: [],
        msg: `Bài viết quá ngắn (${fullNorm.length} ký tự, cần trình bày rõ các bước bằng Code Java hoặc Mã giả ≥ ${minLen} ký tự).`
      };
    }

    const paths = spec.solutionPaths && spec.solutionPaths.length ? spec.solutionPaths : [spec];
    let best = null;
    paths.forEach((p) => {
      const res = gradeSinglePath(raw, fullNorm, codeOnly, codeNorm, format, p);
      if (!best || res.ratio > best.ratio || (res.ratio === best.ratio && res.traps.length < best.traps.length)) {
        best = res;
      }
    });

    const pathTag = best.pathName ? ` · Cách giải: ${best.pathName}` : "";
    let msg = "";
    if (best.ok) {
      msg = `Đạt đầy đủ ${best.matched.length}/${best.matched.length} bước logic bắt buộc (${format.label}${pathTag})!`;
    } else if (best.partialOptimal) {
      msg = `Đúng thuật toán hợp lệ (${format.label}${pathTag}) — ${best.note || "đạt điểm bán phần vì chưa tối ưu nhất."}`;
    } else {
      const totalG = best.matched.length + best.missed.length;
      msg = `Đạt ${best.matched.length}/${totalG} bước logic (${format.label}${pathTag}).${best.missed.length ? " Còn thiếu: " + best.missed.join("; ") + "." : ""}${best.traps.length ? " ⚠️ Lỗi thuật toán: " + best.traps.join("; ") : ""}`;
    }
    best.msg = msg;
    return best;
  }

  // -------------------- 8b. Short Complexity / Formula Answer Grader (Câu 7 GK 2026 & Câu 1 CK) --------------------
  function normalizeExpr(raw) {
    return foldVi(raw)
      .replace(/θ/g, "theta")
      .replace(/ω/g, "omega")
      .replace(/²/g, "^2")
      .replace(/³/g, "^3")
      .replace(/[×·•]/g, "*")
      .replace(/−|–|—/g, "-")
      .replace(/\s+/g, " ")
      .trim();
  }

  function compactExpr(raw) {
    return normalizeExpr(raw)
      .replace(/^(?:big-?o|o|theta|omega|~)\s*\(\s*(.+)\s*\)$/i, "$1")
      .replace(/^(?:big-?o|o|theta|omega|~)\s+/i, "")
      .replace(/log_?2/g, "log")
      .replace(/lg\b/g, "log")
      .replace(/ln\b/g, "log")
      .replace(/\s+/g, "")
      .replace(/\*/g, "");
  }

  function gradeComplexityText(studentRaw, spec) {
    const raw = String(studentRaw || "").trim();
    if (!raw) return { ok: false, ratio: 0, msg: "Chưa nhập câu trả lời." };
    const norm = normalizeExpr(raw);
    const comp = compactExpr(raw);

    const exactHit = (spec.acceptCompact || []).some((a) => compactExpr(a) === comp);
    const patHit = (spec.patterns || []).some((re) => re.test(norm) || re.test(comp) || re.test(raw));
    if (exactHit || patHit) {
      return { ok: true, ratio: 1, msg: `Chính xác! (${raw})` };
    }
    return {
      ok: false,
      ratio: 0,
      msg: `Chưa khớp (bạn ghi "${raw}", đáp án chuẩn là ${spec.displayAnswer}).`
    };
  }

  // -------------------- 9. Real AVL Tree Builder & Grader --------------------
  function avlHeight(n) { return n ? n.h : 0; }
  function avlUpdate(n) { n.h = 1 + Math.max(avlHeight(n.left), avlHeight(n.right)); return n; }
  function avlRotateRight(y) {
    const x = y.left;
    y.left = x.right;
    x.right = y;
    avlUpdate(y);
    return avlUpdate(x);
  }
  function avlRotateLeft(x) {
    const y = x.right;
    x.right = y.left;
    y.left = x;
    avlUpdate(x);
    return avlUpdate(y);
  }
  function avlInsert(node, key) {
    if (!node) return { key, left: null, right: null, h: 1 };
    if (key < node.key) node.left = avlInsert(node.left, key);
    else if (key > node.key) node.right = avlInsert(node.right, key);
    else return node;
    avlUpdate(node);
    const bf = avlHeight(node.left) - avlHeight(node.right);
    if (bf > 1 && key < node.left.key) return avlRotateRight(node);
    if (bf < -1 && key > node.right.key) return avlRotateLeft(node);
    if (bf > 1 && key > node.left.key) { node.left = avlRotateLeft(node.left); return avlRotateRight(node); }
    if (bf < -1 && key < node.right.key) { node.right = avlRotateRight(node.right); return avlRotateLeft(node); }
    return node;
  }
  function buildAVL(keys) {
    let root = null;
    (keys || []).forEach((k) => { root = avlInsert(root, k); });
    return root;
  }
  function gradeAVL(studentRaw, spec) {
    const mode = (spec.insertKeys && typeof spec.insertKeys[0] === "string") ? "word" : "num";
    const root = buildAVL(spec.insertKeys);
    const exp = bstTraverse(root, spec.order || "preorder");
    return gradeSequence(studentRaw, exp, { mode });
  }

  // -------------------- 10. Separate Chaining Bucket Grader --------------------
  function simulateSeparateChaining(M, keys, hashFn) {
    const buckets = Array.from({ length: M }, () => []);
    const fn = hashFn || ((k) => ((k % M) + M) % M);
    keys.forEach((k) => buckets[fn(k)].push(k));
    return buckets;
  }
  function gradeHashChaining(studentRaw, spec) {
    const buckets = simulateSeparateChaining(spec.M, spec.keys, spec.hashFn);
    const targetIdx = spec.bucketIndex;
    const exp = buckets[targetIdx] || [];
    const student = parseNumberTokens(studentRaw);
    if (!student.length && exp.length) {
      return { ok: false, ratio: 0, msg: `Chưa nhập danh sách khóa trong ô #${targetIdx}.` };
    }
    // Accept either insertion order OR reverse order (head-insert in linked list!)
    const rev = exp.slice().reverse();
    const sameFwd = student.length === exp.length && student.every((v, i) => v === exp[i]);
    const sameRev = student.length === rev.length && student.every((v, i) => v === rev[i]);
    if (sameFwd || sameRev) {
      return { ok: true, ratio: 1, msg: `Chính xác 100%! Ô #${targetIdx} chứa đúng các khóa [${student.join(" → ")}].` };
    }
    // Check same set but scrambled order
    const sSet = student.slice().sort((a, b) => a - b);
    const eSet = exp.slice().sort((a, b) => a - b);
    if (sSet.length === eSet.length && sSet.every((v, i) => v === eSet[i])) {
      return { ok: true, ratio: 1, msg: `Chính xác! Ô #${targetIdx} chứa đúng tập khóa {${exp.join(", ")}}.` };
    }
    return {
      ok: false,
      ratio: 0,
      msg: `Chưa đúng cho ô #${targetIdx}: bạn ghi [${student.join(", ")}], đúng phải gồm các khóa [${exp.join(", ")}] (theo thứ tự chèn hoặc đảo ngược khi chèn đầu).`
    };
  }

  // -------------------- 11. Multi-Select Grader (Câu 1–2 Midterm 2026) --------------------
  function gradeMultiSelect(selectedArr, correctArr) {
    const sel = new Set((selectedArr || []).map(Number));
    const cor = new Set((correctArr || []).map(Number));
    if (sel.size === 0 && cor.size > 0) {
      return { ok: false, ratio: 0, msg: "Chưa chọn biểu thức nào." };
    }
    let rightHit = 0, wrongPick = 0;
    sel.forEach((x) => { if (cor.has(x)) rightHit++; else wrongPick++; });
    const missed = cor.size - rightHit;
    if (missed === 0 && wrongPick === 0) {
      return { ok: true, ratio: 1, msg: `Chính xác tuyệt đối! Đã chọn đủ toàn bộ ${cor.size} biểu thức đúng và không chọn nhầm.` };
    }
    // Partial scoring penalizing wrong picks cleanly (never rewards clicking all!)
    const rawRatio = cor.size ? Math.max(0, (rightHit - wrongPick) / cor.size) : 0;
    const ratio = Math.round(rawRatio * 100) / 100;
    return {
      ok: false,
      ratio,
      msg: `Đúng ${rightHit}/${cor.size} ý cần chọn${missed ? `, bỏ sót ${missed} ý đúng` : ""}${wrongPick ? `, chọn nhầm ${wrongPick} ý sai` : ""}.`
    };
  }

  // Expose live simulators too (for Visual Lab!)
  window.DSA_GRADER = {
    gradeSequence,
    gradeHeap,
    gradeBST,
    buildBST,
    bstTraverse,
    buildAVL,
    gradeAVL,
    simulateLinearProbing,
    simulateSeparateChaining,
    gradeHashLinear,
    gradeHashChaining,
    gradeTopoOrder,
    gradeMST,
    gradeDijkstraDist,
    gradeMultiSelect,
    gradeComplexityText,
    gradeDesignPseudo
  };
})();
