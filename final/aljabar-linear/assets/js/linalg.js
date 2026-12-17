/* linalg.js — aljabar linear dengan pecahan eksak (BigInt). Mengisi window.ALIN.la */
(function () {
  "use strict";
  var ALIN = (window.ALIN = window.ALIN || { bank: {} });

  function bgcd(a, b) { a = a < 0n ? -a : a; b = b < 0n ? -b : b; while (b) { var t = a % b; a = b; b = t; } return a; }

  /* ---------- Pecahan ---------- */
  function Frac(n, d) {
    if (!(this instanceof Frac)) return new Frac(n, d);
    n = BigInt(n); d = d === undefined ? 1n : BigInt(d);
    if (d === 0n) throw new Error("Pembagian dengan nol");
    if (d < 0n) { n = -n; d = -d; }
    var g = bgcd(n, d); if (g > 1n) { n /= g; d /= g; }
    this.n = n; this.d = d;
  }
  var F = {
    of: function (x) {
      if (x instanceof Frac) return x;
      if (typeof x === "number") {
        if (Number.isInteger(x)) return new Frac(x, 1);
        var s = String(x); return F.parse(s) || new Frac(Math.round(x * 1e6), 1000000);
      }
      if (typeof x === "bigint") return new Frac(x, 1n);
      return F.parse(String(x));
    },
    /* terima "3/4", "-2", "0.5", "1.25", " 7 " ; kembalikan null bila tidak valid */
    parse: function (s) {
      s = String(s).trim().replace(",", ".").replace(/−/g, "-");
      var m;
      if ((m = /^([+-]?\d+)\s*\/\s*([+-]?\d+)$/.exec(s))) { if (BigInt(m[2]) === 0n) return null; return new Frac(BigInt(m[1]), BigInt(m[2])); }
      if ((m = /^([+-]?)(\d*)\.(\d+)$/.exec(s))) {
        var ip = m[2] || "0", fp = m[3]; var num = BigInt(ip + fp), den = 10n ** BigInt(fp.length);
        return new Frac(m[1] === "-" ? -num : num, den);
      }
      if (/^[+-]?\d+$/.test(s)) return new Frac(BigInt(s), 1n);
      return null;
    },
    add: function (a, b) { return new Frac(a.n * b.d + b.n * a.d, a.d * b.d); },
    sub: function (a, b) { return new Frac(a.n * b.d - b.n * a.d, a.d * b.d); },
    mul: function (a, b) { return new Frac(a.n * b.n, a.d * b.d); },
    div: function (a, b) { return new Frac(a.n * b.d, a.d * b.n); },
    neg: function (a) { return new Frac(-a.n, a.d); },
    isZero: function (a) { return a.n === 0n; },
    isOne: function (a) { return a.n === 1n && a.d === 1n; },
    eq: function (a, b) { return a.n === b.n && a.d === b.d; },
    cmp: function (a, b) { var l = a.n * b.d, r = b.n * a.d; return l < r ? -1 : l > r ? 1 : 0; },
    sign: function (a) { return a.n === 0n ? 0 : a.n < 0n ? -1 : 1; },
    abs: function (a) { return a.n < 0n ? new Frac(-a.n, a.d) : a; },
    num: function (a) { return Number(a.n) / Number(a.d); },
    str: function (a) { return a.d === 1n ? a.n.toString() : a.n + "/" + a.d; },
    tex: function (a) {
      if (a.d === 1n) return a.n.toString();
      return (a.n < 0n ? "-" : "") + "\\tfrac{" + (a.n < 0n ? -a.n : a.n) + "}{" + a.d + "}";
    },
    zero: new Frac(0, 1), one: new Frac(1, 1)
  };

  /* ---------- Matriks (array 2D dari Frac) ---------- */
  var M = {};
  M.from = function (rows) { return rows.map(function (r) { return r.map(F.of); }); };
  M.parse = function (rows) { /* kembalikan null jika ada sel tak valid */
    var out = [];
    for (var i = 0; i < rows.length; i++) { out.push([]); for (var j = 0; j < rows[i].length; j++) { var v = F.parse(rows[i][j]); if (!v) return null; out[i].push(v); } }
    return out;
  };
  M.clone = function (a) { return a.map(function (r) { return r.slice(); }); };
  M.rows = function (a) { return a.length; };
  M.cols = function (a) { return a.length ? a[0].length : 0; };
  M.zeros = function (r, c) { var o = []; for (var i = 0; i < r; i++) { o.push([]); for (var j = 0; j < c; j++) o[i].push(F.zero); } return o; };
  M.identity = function (n) { var o = M.zeros(n, n); for (var i = 0; i < n; i++) o[i][i] = F.one; return o; };
  M.eq = function (a, b) {
    if (a.length !== b.length || M.cols(a) !== M.cols(b)) return false;
    for (var i = 0; i < a.length; i++) for (var j = 0; j < a[i].length; j++) if (!F.eq(a[i][j], b[i][j])) return false;
    return true;
  };
  M.add = function (a, b) { return a.map(function (r, i) { return r.map(function (x, j) { return F.add(x, b[i][j]); }); }); };
  M.sub = function (a, b) { return a.map(function (r, i) { return r.map(function (x, j) { return F.sub(x, b[i][j]); }); }); };
  M.scale = function (k, a) { k = F.of(k); return a.map(function (r) { return r.map(function (x) { return F.mul(k, x); }); }); };
  M.transpose = function (a) { var o = M.zeros(M.cols(a), a.length); for (var i = 0; i < a.length; i++) for (var j = 0; j < a[i].length; j++) o[j][i] = a[i][j]; return o; };
  M.mul = function (a, b) {
    if (M.cols(a) !== b.length) throw new Error("Ukuran tidak cocok");
    var o = M.zeros(a.length, M.cols(b));
    for (var i = 0; i < a.length; i++) for (var j = 0; j < M.cols(b); j++) { var s = F.zero; for (var k = 0; k < b.length; k++) s = F.add(s, F.mul(a[i][k], b[k][j])); o[i][j] = s; }
    return o;
  };
  M.pow = function (a, n) { var r = M.identity(a.length); for (var i = 0; i < n; i++) r = M.mul(r, a); return r; };
  M.trace = function (a) { var s = F.zero; for (var i = 0; i < a.length; i++) s = F.add(s, a[i][i]); return s; };

  M.minor = function (a, r, c) { return a.filter(function (_, i) { return i !== r; }).map(function (row) { return row.filter(function (_, j) { return j !== c; }); }); };
  M.det = function (a) {
    var n = a.length; if (n === 0) return F.one; if (n !== M.cols(a)) throw new Error("Bukan matriks persegi");
    var m = M.clone(a), det = F.one;
    for (var c = 0; c < n; c++) {
      var p = -1; for (var r = c; r < n; r++) if (!F.isZero(m[r][c])) { p = r; break; }
      if (p < 0) return F.zero;
      if (p !== c) { var t = m[p]; m[p] = m[c]; m[c] = t; det = F.neg(det); }
      det = F.mul(det, m[c][c]);
      for (var r2 = c + 1; r2 < n; r2++) {
        if (F.isZero(m[r2][c])) continue;
        var f = F.div(m[r2][c], m[c][c]);
        for (var k = c; k < n; k++) m[r2][k] = F.sub(m[r2][k], F.mul(f, m[c][k]));
      }
    }
    return det;
  };
  M.cofactor = function (a, i, j) { var d = M.det(M.minor(a, i, j)); return (i + j) % 2 ? F.neg(d) : d; };
  M.cofactorMatrix = function (a) { return a.map(function (r, i) { return r.map(function (_, j) { return M.cofactor(a, i, j); }); }); };
  M.adjoint = function (a) { return M.transpose(M.cofactorMatrix(a)); };

  /* ---------- OBE dengan langkah ---------- */
  function snap(m) { return M.clone(m); }
  function fmtK(k) { return F.str(k); }
  function opText(op) {
    var R = function (i) { return "R" + (i + 1); };
    if (op.type === "swap") return R(op.i) + " ↔ " + R(op.j);
    if (op.type === "scale") return R(op.i) + " ← (" + fmtK(op.k) + ")·" + R(op.i);
    var k = op.k, neg = F.sign(k) < 0, kk = F.abs(k);
    var coef = F.isOne(kk) ? "" : (kk.d === 1n ? kk.n.toString() : "(" + F.str(kk) + ")") + "·";
    return R(op.i) + " ← " + R(op.i) + (neg ? " − " : " + ") + coef + R(op.j);
  }
  function opTeX(op) {
    var R = function (i) { return "R_{" + (i + 1) + "}"; };
    if (op.type === "swap") return R(op.i) + " \\leftrightarrow " + R(op.j);
    if (op.type === "scale") return R(op.i) + " \\leftarrow \\left(" + F.tex(op.k) + "\\right)" + R(op.i);
    var k = op.k, neg = F.sign(k) < 0, kk = F.abs(k);
    var coef = F.isOne(kk) ? "" : (kk.d === 1n ? kk.n.toString() : "\\left(" + F.tex(kk) + "\\right)");
    return R(op.i) + " \\leftarrow " + R(op.i) + (neg ? " - " : " + ") + coef + R(op.j);
  }
  function why(op, pivotCol) {
    if (op.type === "swap") return "Tukar baris agar pivot tidak nol.";
    if (op.type === "scale") return F.isOne(op.k) ? "" : "Jadikan pivot bernilai 1.";
    return pivotCol !== undefined ? "Nolkan entri lain pada kolom " + (pivotCol + 1) + "." : "Tambahkan kelipatan baris.";
  }

  /* rref(a, {nvars, mode:'gauss'|'jordan'}) : a boleh augmented; nvars = banyak kolom koefisien (default semua) */
  M.rref = function (a, opt) {
    opt = opt || {};
    var m = M.clone(a), R = m.length, C = M.cols(m), nv = opt.nvars || C;
    var jordan = opt.mode !== "gauss";
    var steps = [{ type: "start", text: "Matriks awal", tex: "", matrix: snap(m), why: "" }];
    var pivots = [];
    function push(op, pc) { op.text = opText(op); op.tex = opTeX(op); op.matrix = snap(m); op.why = why(op, pc); steps.push(op); }
    var row = 0;
    for (var col = 0; col < nv && row < R; col++) {
      var p = -1; for (var r = row; r < R; r++) if (!F.isZero(m[r][col])) { p = r; break; }
      if (p < 0) continue;
      if (p !== row) { var t = m[p]; m[p] = m[row]; m[row] = t; push({ type: "swap", i: row, j: p }, col); }
      if (!F.isOne(m[row][col])) { var k = F.div(F.one, m[row][col]); m[row] = m[row].map(function (x) { return F.mul(k, x); }); push({ type: "scale", i: row, k: k, pivot: [row, col] }, col); }
      var start = jordan ? 0 : row + 1;
      for (var r2 = start; r2 < R; r2++) {
        if (r2 === row || F.isZero(m[r2][col])) continue;
        var kk = F.neg(m[r2][col]);
        for (var j = 0; j < C; j++) m[r2][j] = F.add(m[r2][j], F.mul(kk, m[row][j]));
        push({ type: "add", i: r2, j: row, k: kk, pivot: [row, col] }, col);
      }
      pivots.push([row, col]); row++;
    }
    return { steps: steps, result: m, pivots: pivots, rank: pivots.length };
  };
  M.rank = function (a) { return M.rref(a, { mode: "gauss" }).rank; };
  M.nullity = function (a) { return M.cols(a) - M.rank(a); };

  M.inverse = function (a) {
    var n = a.length; if (n !== M.cols(a)) throw new Error("Bukan matriks persegi");
    var aug = a.map(function (r, i) { return r.concat(M.identity(n)[i]); });
    var res = M.rref(aug, { nvars: n });
    var left = res.result.map(function (r) { return r.slice(0, n); });
    var invertible = M.eq(left, M.identity(n));
    return { invertible: invertible, inverse: invertible ? res.result.map(function (r) { return r.slice(n); }) : null, steps: res.steps, aug: aug };
  };

  /* Klasifikasi SPL: a = [A | b] ; kembalikan {type:'unik'|'tak-hingga'|'tak-konsisten', solution, free, particular, basis} */
  M.solve = function (ab) {
    var nv = M.cols(ab) - 1;
    var res = M.rref(ab, { nvars: nv });
    var r = res.result;
    for (var i = 0; i < r.length; i++) {
      var allz = true; for (var j = 0; j < nv; j++) if (!F.isZero(r[i][j])) { allz = false; break; }
      if (allz && !F.isZero(r[i][nv])) return { type: "tak-konsisten", steps: res.steps, result: r, rank: res.rank };
    }
    var pivCols = res.pivots.map(function (p) { return p[1]; });
    if (pivCols.length === nv) { var sol = []; for (var k = 0; k < nv; k++) sol.push(r[k][nv]); return { type: "unik", solution: sol, steps: res.steps, result: r, rank: res.rank }; }
    var free = []; for (var c = 0; c < nv; c++) if (pivCols.indexOf(c) < 0) free.push(c);
    var part = []; for (var c2 = 0; c2 < nv; c2++) part.push(F.zero);
    res.pivots.forEach(function (p) { part[p[1]] = r[p[0]][nv]; });
    var basis = free.map(function (fc) {
      var v = []; for (var c3 = 0; c3 < nv; c3++) v.push(F.zero); v[fc] = F.one;
      res.pivots.forEach(function (p) { v[p[1]] = F.neg(r[p[0]][fc]); });
      return v;
    });
    return { type: "tak-hingga", free: free, particular: part, basis: basis, steps: res.steps, result: r, rank: res.rank };
  };
  M.nullspace = function (a) { var z = a.map(function (r) { return r.concat([F.zero]); }); var s = M.solve(z); return s.type === "unik" ? [] : s.basis; };
  M.pivotCols = function (a) { return M.rref(a, { mode: "gauss" }).pivots.map(function (p) { return p[1]; }); };
  M.columnSpaceBasis = function (a) { var pc = M.pivotCols(a); return pc.map(function (c) { return a.map(function (r) { return r[c]; }); }); };
  M.rowSpaceBasis = function (a) { var r = M.rref(a).result; return r.filter(function (row) { return row.some(function (x) { return !F.isZero(x); }); }); };

  /* ---------- Vektor ---------- */
  var V = {};
  V.dot = function (a, b) { var s = F.zero; for (var i = 0; i < a.length; i++) s = F.add(s, F.mul(a[i], b[i])); return s; };
  V.add = function (a, b) { return a.map(function (x, i) { return F.add(x, b[i]); }); };
  V.sub = function (a, b) { return a.map(function (x, i) { return F.sub(x, b[i]); }); };
  V.scale = function (k, a) { return a.map(function (x) { return F.mul(k, x); }); };
  V.cross = function (a, b) { return [F.sub(F.mul(a[1], b[2]), F.mul(a[2], b[1])), F.sub(F.mul(a[2], b[0]), F.mul(a[0], b[2])), F.sub(F.mul(a[0], b[1]), F.mul(a[1], b[0]))]; };
  V.norm2 = function (a) { return V.dot(a, a); };
  V.proj = function (u, v) { /* proyeksi u pada v */ var d = V.norm2(v); if (F.isZero(d)) return u.map(function () { return F.zero; }); return V.scale(F.div(V.dot(u, v), d), v); };

  /* ---------- Format ---------- */
  var T = {};
  T.matTeX = function (a, opt) {
    opt = opt || {}; var env = opt.env || "bmatrix";
    var nv = opt.aug ? M.cols(a) - 1 : -1;
    var colspec = opt.aug ? "{" + new Array(nv + 1).join("c") + "|c}" : "";
    var body = a.map(function (r) { return r.map(F.tex).join(" & "); }).join(" \\\\ ");
    if (opt.aug) return "\\left[\\begin{array}" + colspec + body + "\\end{array}\\right]";
    return "\\begin{" + env + "}" + body + "\\end{" + env + "}";
  };
  T.vecTeX = function (v) { return "\\begin{bmatrix}" + v.map(F.tex).join(" \\\\ ") + "\\end{bmatrix}"; };
  T.matStr = function (a) { return a.map(function (r) { return r.map(F.str).join(" "); }).join("; "); };
  /* HTML matriks (komponen .matrix) */
  function fracHTML(x) { if (x.d === 1n) return x.n.toString().replace("-", "−"); return '<span class="frac"><span>' + (x.n < 0n ? "−" : "") + (x.n < 0n ? -x.n : x.n) + "</span><span>" + x.d + "</span></span>"; }
  T.matHTML = function (a, opt) {
    opt = opt || {}; var C = M.cols(a), hs = opt.hlSrc, hd = opt.hlDst, pv = opt.pivot;
    var h = '<span class="matrix' + (opt.aug ? " matrix--aug" : "") + '" style="grid-template-columns:repeat(' + C + ',auto)" role="img" aria-label="matriks ' + a.length + ' kali ' + C + '">';
    a.forEach(function (r, i) { r.forEach(function (x, j) {
      var cls = "c" + (opt.aug && j === C - 1 ? " sep" : "") + (hs === i ? " hl-src" : "") + (hd === i ? " hl-dst" : "") + (pv && pv[0] === i && pv[1] === j ? " pivot" : "");
      h += '<span class="' + cls + '">' + fracHTML(x) + "</span>";
    }); });
    return h + "</span>";
  };

  /* ---------- Eigen 2x2 (eksak bila mungkin) ---------- */
  function isqrtBig(n) { if (n < 0n) return null; if (n < 2n) return n; var x = BigInt(Math.floor(Math.sqrt(Number(n)))); while (x * x > n) x--; while ((x + 1n) * (x + 1n) <= n) x++; return x; }
  /* kembalikan {tr, det, disc, kind:'rasional'|'akar'|'kompleks'|'kembar', roots:[Frac,Frac] | approx:[num,num], tex:[..]} */
  M.eigen2 = function (a) {
    var tr = M.trace(a), det = M.det(a);
    var disc = F.sub(F.mul(tr, tr), F.mul(new Frac(4, 1), det));
    var out = { tr: tr, det: det, disc: disc };
    if (F.sign(disc) < 0) { out.kind = "kompleks"; out.approx = null; return out; }
    if (F.isZero(disc)) { out.kind = "kembar"; out.roots = [F.div(tr, new Frac(2, 1)), F.div(tr, new Frac(2, 1))]; return out; }
    var sn = isqrtBig(disc.n), sd = isqrtBig(disc.d);
    if (sn * sn === disc.n && sd * sd === disc.d) {
      var s = new Frac(sn, sd), two = new Frac(2, 1);
      var r1 = F.div(F.add(tr, s), two), r2 = F.div(F.sub(tr, s), two);
      out.kind = "rasional"; out.roots = F.cmp(r1, r2) >= 0 ? [r1, r2] : [r2, r1]; return out;
    }
    out.kind = "akar";
    var sq = Math.sqrt(F.num(disc)), t = F.num(tr);
    out.approx = [(t + sq) / 2, (t - sq) / 2];
    /* bentuk (tr ± sqrt(disc)) / 2 dengan disc dibuat bilangan bulat */
    var dd = disc.n * disc.d; /* sqrt(n/d) = sqrt(n*d)/d */
    var tt = F.tex(tr);
    var tt2 = tt.replace(/\\tfrac/g, "\\frac");
    var rad = disc.d === 1n ? "\\sqrt{" + dd + "}" : "\\frac{\\sqrt{" + dd + "}}{" + disc.d + "}";
    out.tex = ["\\frac{" + tt2 + " + " + rad + "}{2}", "\\frac{" + tt2 + " - " + rad + "}{2}"];
    out.discInt = dd; out.discDen = disc.d;
    return out;
  };
  /* vektor eigen untuk λ rasional: basis nullspace(A - λI) */
  M.eigenvectors = function (a, lam) { var n = a.length; var b = a.map(function (r, i) { return r.map(function (x, j) { return i === j ? F.sub(x, lam) : x; }); }); return M.nullspace(b); };

  /* polinom karakteristik 2x2 / 3x3 untuk tampilan: kembalikan koefisien [1, c1, c0 (, c-1)] untuk λ^n + ... */
  M.charPoly = function (a) {
    var n = a.length;
    if (n === 2) return [F.one, F.neg(M.trace(a)), M.det(a)];
    if (n === 3) {
      var tr = M.trace(a), a2 = M.mul(a, a), tr2 = M.trace(a2);
      var c2 = F.neg(tr);
      var half = new Frac(1, 2);
      var c1 = F.mul(half, F.sub(F.mul(tr, tr), tr2));
      var c0 = F.neg(M.det(a));
      return [F.one, c2, c1, c0];
    }
    throw new Error("Hanya 2x2 dan 3x3");
  };
  /* akar rasional polinom bulat (teorema akar rasional) — untuk 3x3 */
  M.rationalRoots = function (coef) {
    var den = 1n; coef.forEach(function (c) { den = den * c.d / bgcd(den, c.d); });
    var ints = coef.map(function (c) { return c.n * (den / c.d); });
    var lead = ints[0], last = ints[ints.length - 1];
    function evalAt(x) { var s = F.zero; ints.forEach(function (c) { s = F.add(F.mul(s, x), new Frac(c, 1)); }); return s; }
    var roots = [];
    function divisors(n) { n = n < 0n ? -n : n; var o = []; if (n === 0n) return [0n]; for (var i = 1n; i * i <= n && i < 100000n; i++) if (n % i === 0n) { o.push(i); if (i * i !== n) o.push(n / i); } return o; }
    var cand = [];
    if (last === 0n) cand.push(new Frac(0, 1));
    var ps = last === 0n ? [1n] : divisors(last), qs = divisors(lead);
    ps.forEach(function (p) { qs.forEach(function (q) { cand.push(new Frac(p, q)); cand.push(new Frac(-p, q)); }); });
    var seen = {};
    cand.forEach(function (x) { var k = F.str(x); if (seen[k]) return; seen[k] = 1; if (F.isZero(evalAt(x))) roots.push(x); });
    return roots.sort(function (a, b) { return F.cmp(b, a); });
  };

  /* ---------- Gram-Schmidt eksak (tanpa normalisasi) ---------- */
  M.gramSchmidt = function (vs) {
    var us = [], steps = [];
    vs.forEach(function (v, k) {
      var u = v.slice(), parts = [];
      us.forEach(function (w, j) {
        if (F.isZero(V.norm2(w))) return;
        var p = V.proj(v, w); parts.push({ j: j, proj: p, coef: F.div(V.dot(v, w), V.norm2(w)) });
        u = V.sub(u, p);
      });
      us.push(u); steps.push({ k: k, v: v, u: u, parts: parts });
    });
    return { us: us, steps: steps };
  };

  /* ---------- RNG berbenih (untuk soal parametrik) ---------- */
  function rng(seed) {
    var s = (seed >>> 0) || 123456789;
    var r = function () { s ^= s << 13; s >>>= 0; s ^= s >>> 17; s ^= s << 5; s >>>= 0; return s / 4294967296; };
    r.int = function (a, b) { return a + Math.floor(r() * (b - a + 1)); };
    r.nz = function (a, b) { var v = 0; var guard = 0; while (v === 0 && guard++ < 50) v = r.int(a, b); return v || 1; };
    r.pick = function (arr) { return arr[Math.floor(r() * arr.length)]; };
    return r;
  }

  ALIN.la = { Frac: Frac, F: F, M: M, V: V, T: T, rng: rng };
})();
