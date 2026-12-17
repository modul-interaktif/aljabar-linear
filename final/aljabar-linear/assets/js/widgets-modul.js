/* widgets-modul.js — micro-widget di dalam materi. Butuh linalg.js, viz2d.js, widgets.js */
(function () {
  "use strict";
  var ALIN = window.ALIN, W = ALIN.widget, la = ALIN.la, F = la.F, M = la.M, T = la.T;

  function h(tag, a, k) { var e = document.createElement(tag); a = a || {}; Object.keys(a).forEach(function (n) { if (a[n] === null || a[n] === undefined) return; if (n === "html") e.innerHTML = a[n]; else if (n === "text") e.textContent = a[n]; else if (n.slice(0, 2) === "on") e.addEventListener(n.slice(2), a[n]); else e.setAttribute(n, a[n]); }); (k || []).forEach(function (c) { if (c) e.appendChild(typeof c === "string" ? document.createTextNode(c) : c); }); return e; }
  function cellInput(val, label, cb) { var i = h("input", { type: "text", inputmode: "decimal", class: "cell", value: String(val), "aria-label": label, autocomplete: "off" }); i.addEventListener("input", cb); return i; }
  function grid(rows, cols, vals, labelPrefix, cb) {
    var g = h("div", { class: "mgrid", style: "grid-template-columns:repeat(" + cols + ",auto)" }), ins = [];
    for (var i = 0; i < rows; i++) for (var j = 0; j < cols; j++) { var inp = cellInput(vals[i][j], labelPrefix + " baris " + (i + 1) + " kolom " + (j + 1), cb); ins.push(inp); g.appendChild(inp); }
    g.ins = ins; g.read = function () { var o = []; for (var i = 0; i < rows; i++) { o.push([]); for (var j = 0; j < cols; j++) { var v = F.parse(ins[i * cols + j].value); ins[i * cols + j].classList.toggle("bad", !v); if (!v) return null; o[i].push(v); } } return o; };
    return g;
  }
  function canvasBox(w) { var c = h("canvas", { class: "canvas", role: "img" }); c.style.width = "100%"; c.style.maxWidth = (w || 420) + "px"; c.style.background = "var(--bg-sunken)"; c.style.borderRadius = "8px"; c.style.border = "1px solid var(--border)"; return c; }
  function fmt(x) { var v = Math.round(x * 100) / 100; return (Object.is(v, -0) ? 0 : v).toString().replace("-", "−").replace(".", ","); }

  /* 1. Jenis matriks */
  W("matriks-jenis", function (el) {
    var n = 3, vals = [[1, 2, 3], [2, 4, 5], [3, 5, 6]], box = h("div"), out = h("div", { class: "pembacaan", "aria-live": "polite" }), tr = h("div", { class: "matrix-wrap" });
    var sel = h("select", { "aria-label": "Ukuran matriks" }, [2, 3, 4].map(function (k) { return h("option", { value: k, text: k + " × " + k, selected: k === 3 ? "selected" : null }); }));
    function build() {
      n = +sel.value; var v = []; for (var i = 0; i < n; i++) { v.push([]); for (var j = 0; j < n; j++) v[i].push((vals[i] && vals[i][j] !== undefined) ? vals[i][j] : (i === j ? 1 : 0)); }
      vals = v; box.innerHTML = ""; var g = grid(n, n, vals, "Entri", upd); box.appendChild(g); box.g = g; upd();
    }
    function upd() {
      var A = box.g.read(); if (!A) { out.textContent = "Isi semua sel dengan bilangan atau pecahan."; tr.innerHTML = ""; return; }
      vals = A.map(function (r) { return r.map(F.str); });
      var At = M.transpose(A), tags = [];
      function all(p) { for (var i = 0; i < n; i++) for (var j = 0; j < n; j++) if (!p(i, j, A[i][j])) return false; return true; }
      var diag = all(function (i, j, x) { return i === j || F.isZero(x); });
      var id = diag && all(function (i, j, x) { return i !== j || F.isOne(x); });
      var up = all(function (i, j, x) { return i <= j || F.isZero(x); }), lo = all(function (i, j, x) { return i >= j || F.isZero(x); });
      var sym = M.eq(A, At);
      if (id) tags.push("identitas"); if (diag) tags.push("diagonal"); if (up) tags.push("segitiga atas"); if (lo) tags.push("segitiga bawah"); if (sym) tags.push("simetris");
      out.textContent = "Jenis: persegi" + (tags.length ? ", " + tags.join(", ") : "") + ".";
      tr.innerHTML = "Transpos: " + T.matHTML(At);
    }
    sel.addEventListener("change", build);
    el.appendChild(h("div", { class: "row" }, [h("label", { class: "fld" }, ["Ukuran", sel])]));
    el.appendChild(box); el.appendChild(tr); el.appendChild(out); build();
  });

  /* 2. Perkalian dengan sorot baris x kolom */
  W("perkalian", function (el) {
    var A = [[1, 2, 0], [3, -1, 4]], B = [[2, 1], [0, 3], [5, -2]], res = h("div", { class: "matrix-wrap" }), info = h("div", { class: "pembacaan", "aria-live": "polite" });
    var ri = 0, cj = 0;
    function draw() {
      var C = M.mul(M.from(A), M.from(B));
      var a = M.from(A), b = M.from(B);
      var hl = T.matHTML(a, { hlSrc: ri }) + " × " + T.matHTML(b) + " = " + T.matHTML(C, { hlDst: ri });
      res.innerHTML = hl;
      var terms = []; for (var k = 0; k < 3; k++) terms.push("(" + A[ri][k] + ")(" + B[k][cj] + ")");
      info.textContent = "Entri (" + (ri + 1) + "," + (cj + 1) + ") = " + terms.join(" + ") + " = " + F.str(C[ri][cj]);
    }
    var sr = h("select", { "aria-label": "Baris A" }, [1, 2].map(function (i) { return h("option", { value: i - 1, text: "Baris " + i }); }));
    var sc = h("select", { "aria-label": "Kolom B" }, [1, 2].map(function (i) { return h("option", { value: i - 1, text: "Kolom " + i }); }));
    sr.addEventListener("change", function () { ri = +sr.value; draw(); }); sc.addEventListener("change", function () { cj = +sc.value; draw(); });
    el.appendChild(h("div", { class: "row" }, [h("label", { class: "fld" }, ["Baris dari A", sr]), h("label", { class: "fld" }, ["Kolom dari B", sc])]));
    el.appendChild(res); el.appendChild(info); draw();
  });

  /* 3. OBE mini */
  W("obe-mini", function (el) {
    var cur = M.from([[1, 2, 3], [2, 5, 3], [1, 0, 8]]), init = M.clone(cur), mat = h("div", { class: "matrix-wrap" }), log = h("div", { class: "pembacaan", "aria-live": "polite" });
    var type = h("select", { "aria-label": "Jenis operasi" }, [["add", "Rᵢ ← Rᵢ + k·Rⱼ"], ["scale", "Rᵢ ← k·Rᵢ"], ["swap", "Rᵢ ↔ Rⱼ"]].map(function (o) { return h("option", { value: o[0], text: o[1] }); }));
    var si = h("select", { "aria-label": "Baris i" }, [1, 2, 3].map(function (i) { return h("option", { value: i - 1, text: "i = " + i, selected: i === 2 ? "selected" : null }); }));
    var sj = h("select", { "aria-label": "Baris j" }, [1, 2, 3].map(function (i) { return h("option", { value: i - 1, text: "j = " + i, selected: i === 1 ? "selected" : null }); }));
    var k = h("input", { type: "text", inputmode: "decimal", class: "cell", value: "-2", "aria-label": "Nilai k" });
    function draw(dst) { mat.innerHTML = T.matHTML(cur, { hlDst: dst }); }
    function apply() {
      var i = +si.value, j = +sj.value, t = type.value, kv = F.parse(k.value);
      if (t !== "swap" && !kv) { log.textContent = "Nilai k harus bilangan atau pecahan."; return; }
      if (t === "add" && i === j) { log.textContent = "Untuk operasi tambah, i dan j harus berbeda."; return; }
      if (t === "swap" && i === j) { log.textContent = "Pilih dua baris yang berbeda."; return; }
      if (t === "scale" && F.isZero(kv)) { log.textContent = "Skalar harus tak nol (bukan OBE bila nol)."; return; }
      var R = "R" + (i + 1), S = "R" + (j + 1);
      if (t === "add") { cur[i] = cur[i].map(function (x, c) { return F.add(x, F.mul(kv, cur[j][c])); }); log.textContent = R + " ← " + R + " + (" + F.str(kv) + ")·" + S; }
      else if (t === "scale") { cur[i] = cur[i].map(function (x) { return F.mul(kv, x); }); log.textContent = R + " ← (" + F.str(kv) + ")·" + R; }
      else { var tmp = cur[i]; cur[i] = cur[j]; cur[j] = tmp; log.textContent = R + " ↔ " + S; }
      draw(i);
    }
    el.appendChild(h("div", { class: "ctrls" }, [h("label", { class: "fld" }, ["Operasi", type]), h("label", { class: "fld" }, ["Baris i", si]), h("label", { class: "fld" }, ["Baris j", sj]), h("label", { class: "fld" }, ["k", k])]));
    el.appendChild(h("div", { class: "solver-ctrl" }, [h("button", { class: "btn btn--primary", type: "button", text: "Terapkan", onclick: apply }), h("button", { class: "btn", type: "button", text: "Ulang dari awal", onclick: function () { cur = M.clone(init); draw(-1); log.textContent = "Matriks awal."; } })]));
    el.appendChild(mat); el.appendChild(log); draw(-1); log.textContent = "Matriks awal. Coba R₂ ← R₂ + (−2)·R₁.";
  });

  /* 4. Determinan = luas */
  W("det-slider", function (el) {
    var c = canvasBox(360), out = h("div", { class: "pembacaan", "aria-live": "polite" });
    var vals = { a: 2, b: 1, c: 1, d: 2 }, ctrls = h("div", { class: "ctrls" });
    el.appendChild(c); c.setAttribute("aria-label", "Jajar genjang dari kolom matriks");
    var p = ALIN.viz.plane(c, { range: 5, aspect: 1, grid: true });
    p.onDraw = function () {
      var a = vals.a, b = vals.b, cc = vals.c, d = vals.d;
      p.polygon([[0, 0], [a, cc], [a + b, cc + d], [b, d]], "accent", "accent-text", 0.3);
      p.arrow(0, 0, a, cc, "axis-x", "i′"); p.arrow(0, 0, b, d, "axis-y", "j′");
    };
    ["a", "b", "c", "d"].forEach(function (k) {
      var r = h("input", { type: "range", min: -4, max: 4, step: 0.5, value: vals[k], "aria-label": "Entri " + k });
      var lab = h("span", { text: k + " = " + fmt(vals[k]) });
      r.addEventListener("input", function () { vals[k] = +r.value; lab.textContent = k + " = " + fmt(vals[k]); upd(); });
      ctrls.appendChild(h("label", { class: "fld" }, [lab, r]));
    });
    function upd() { var d = vals.a * vals.d - vals.b * vals.c; out.textContent = "det = (" + fmt(vals.a) + ")(" + fmt(vals.d) + ") − (" + fmt(vals.b) + ")(" + fmt(vals.c) + ") = " + fmt(d) + (Math.abs(d) < 1e-9 ? "  → jajar genjang menjadi garis, matriks tidak punya invers." : d < 0 ? "  → tanda negatif: orientasi berbalik." : ""); p.invalidate(); }
    el.appendChild(ctrls); el.appendChild(out); upd();
  });

  /* 5. Dua garis SPL */
  W("spl-garis", function (el) {
    var presets = { satu: [[1, 1, 3], [1, -1, 1]], sejajar: [[1, 1, 2], [1, 1, 4]], berimpit: [[1, 1, 2], [2, 2, 4]] }, cur = presets.satu;
    var c = canvasBox(380), out = h("div", { class: "pembacaan", "aria-live": "polite" }), box = h("div"), g;
    c.setAttribute("aria-label", "Dua garis lurus pada bidang"); el.appendChild(c);
    var p = ALIN.viz.plane(c, { range: 6, aspect: 1 });
    p.onDraw = function () {
      var A = g && g.read(); if (!A) return;
      [[A[0], "vec-a"], [A[1], "vec-b"]].forEach(function (pr) {
        var r = pr[0], a = F.num(r[0]), b = F.num(r[1]), cc = F.num(r[2]);
        if (a === 0 && b === 0) return;
        if (Math.abs(b) > 1e-9) p.line(-7, (cc - a * -7) / b, 7, (cc - a * 7) / b, pr[1], 2.5); else p.line(cc / a, -7, cc / a, 7, pr[1], 2.5);
      });
      var s = M.solve(A); if (s.type === "unik") p.dot(F.num(s.solution[0]), F.num(s.solution[1]), 6, "accent");
    };
    function upd() {
      var A = g.read(); if (!A) { out.textContent = "Isi semua koefisien dengan bilangan."; return; }
      var s = M.solve(A);
      out.textContent = s.type === "unik" ? "Satu titik potong: (x, y) = (" + F.str(s.solution[0]) + ", " + F.str(s.solution[1]) + ")." : s.type === "tak-konsisten" ? "Tak konsisten: kedua garis sejajar dan berbeda, tidak ada solusi." : "Tak hingga solusi: kedua garis berimpit.";
      p.invalidate();
    }
    function build(v) { box.innerHTML = ""; g = grid(2, 3, v, "Koefisien", upd); box.appendChild(h("div", { class: "row" }, [h("span", { class: "cap", text: "a·x + b·y = c" }), g])); upd(); }
    var btns = h("div", { class: "presets row" }, [["satu", "Satu titik"], ["sejajar", "Sejajar"], ["berimpit", "Berimpit"]].map(function (x) { return h("button", { type: "button", class: "btn btn--small", text: x[1], onclick: function () { build(presets[x[0]]); } }); }));
    el.appendChild(btns); el.appendChild(box); el.appendChild(out); build(cur);
  });

  /* 6. Dot product seret */
  W("dot-seret", function (el) {
    var c = canvasBox(400), out = h("div", { class: "pembacaan", "aria-live": "polite" }), cap = h("p", { class: "cap", text: "Seret ujung vektor, atau fokus pada kanvas dan gunakan tombol panah." });
    c.setAttribute("aria-label", "Dua vektor yang dapat diseret"); el.appendChild(c);
    var u = { x: 3, y: 1 }, v = { x: 1, y: 3 };
    var p = ALIN.viz.plane(c, { range: 5, snap: true, snapStep: 0.5 });
    p.handles = [{ x: u.x, y: u.y, color: "vec-a" }, { x: v.x, y: v.y, color: "vec-b" }];
    p.onDraw = function () { p.arrow(0, 0, p.handles[0].x, p.handles[0].y, "vec-a", "u"); p.arrow(0, 0, p.handles[1].x, p.handles[1].y, "vec-b", "v"); };
    p.onchange = upd;
    function upd() {
      var a = p.handles[0], b = p.handles[1], d = a.x * b.x + a.y * b.y, na = Math.hypot(a.x, a.y), nb = Math.hypot(b.x, b.y);
      var ang = na * nb === 0 ? null : Math.acos(Math.max(-1, Math.min(1, d / (na * nb)))) * 180 / Math.PI;
      out.innerHTML = "u·v = " + fmt(d) + " &nbsp; ‖u‖ = " + fmt(na) + " &nbsp; ‖v‖ = " + fmt(nb) + " &nbsp; sudut " + (ang === null ? "tak terdefinisi" : "≈ " + fmt(ang) + "°") + (Math.abs(d) < 1e-9 ? " &nbsp; <strong>(tegak lurus)</strong>" : "");
    }
    el.appendChild(cap); el.appendChild(out); upd();
  });

  /* 7. Rank dan kolom pivot */
  W("rank-pivot", function (el) {
    var vals = [[1, 2, 0, 1], [2, 4, 1, 4], [3, 6, 1, 5]], box = h("div", { class: "matrix-wrap" }), out = h("div", { class: "pembacaan", "aria-live": "polite" }), g;
    function upd() {
      var A = g.read(); if (!A) { out.textContent = "Isi semua sel dengan bilangan atau pecahan."; return; }
      var r = M.rref(A, { mode: "jordan" }), pc = r.pivots.map(function (x) { return x[1]; });
      var html = "RREF: " + T.matHTML(r.result);
      html += "<br>Rank = " + r.rank + ", nulitas = " + (4 - r.rank) + ". Kolom pivot: " + (pc.length ? pc.map(function (c) { return c + 1; }).join(", ") : "tidak ada") + ".";
      html += "<br>Basis ruang kolom: " + (pc.length ? pc.map(function (c) { return "(" + A.map(function (row) { return F.str(row[c]); }).join(", ") + ")"; }).join(" dan ") : "—");
      out.innerHTML = html;
    }
    g = grid(3, 4, vals, "Entri", upd); box.appendChild(g); el.appendChild(box); el.appendChild(out); upd();
  });

  /* 8. Span a*v1 + b*v2 */
  W("span-ab", function (el) {
    var c = canvasBox(400), out = h("div", { class: "pembacaan", "aria-live": "polite" }), ctrls = h("div", { class: "ctrls" });
    c.setAttribute("aria-label", "Kombinasi linear dua vektor"); el.appendChild(c);
    var a = 1, b = 1, p = ALIN.viz.plane(c, { range: 6, snap: true, snapStep: 0.5 });
    p.handles = [{ x: 2, y: 1, color: "vec-a" }, { x: -1, y: 2, color: "vec-b" }];
    p.onDraw = function () {
      var v1 = p.handles[0], v2 = p.handles[1], rx = a * v1.x + b * v2.x, ry = a * v1.y + b * v2.y;
      p.line(a * v1.x, a * v1.y, rx, ry, "vec-b", 1.5, [5, 4]); p.line(b * v2.x, b * v2.y, rx, ry, "vec-a", 1.5, [5, 4]);
      p.arrow(0, 0, v1.x, v1.y, "vec-a", "v₁"); p.arrow(0, 0, v2.x, v2.y, "vec-b", "v₂"); p.arrow(0, 0, rx, ry, "vec-result", "a v₁+b v₂", 3);
    };
    p.onchange = upd;
    function mk(name, set) { var r = h("input", { type: "range", min: -3, max: 3, step: 0.5, value: 1, "aria-label": "Nilai " + name }), l = h("span", { text: name + " = 1" }); r.addEventListener("input", function () { set(+r.value); l.textContent = name + " = " + fmt(+r.value); upd(); }); ctrls.appendChild(h("label", { class: "fld" }, [l, r])); }
    mk("a", function (x) { a = x; }); mk("b", function (x) { b = x; });
    function upd() {
      var v1 = p.handles[0], v2 = p.handles[1], det = v1.x * v2.y - v1.y * v2.x;
      out.textContent = "a·v₁ + b·v₂ = (" + fmt(a * v1.x + b * v2.x) + ", " + fmt(a * v1.y + b * v2.y) + "). " + (Math.abs(det) < 1e-9 ? "v₁ dan v₂ sejajar: span hanya sebuah garis." : "v₁ dan v₂ bebas linear: span seluruh bidang.");
      p.invalidate();
    }
    el.appendChild(ctrls); el.appendChild(out); upd();
  });

  /* 9. Gram-Schmidt mini (R2) */
  W("gs-mini", function (el) {
    var c = canvasBox(400), out = h("div", { class: "pembacaan", "aria-live": "polite" });
    c.setAttribute("aria-label", "Satu langkah Gram-Schmidt pada bidang"); el.appendChild(c);
    var p = ALIN.viz.plane(c, { range: 5, snap: true, snapStep: 0.5 });
    p.handles = [{ x: 3, y: 1, color: "vec-a" }, { x: 1, y: 3, color: "vec-b" }];
    p.onDraw = function () {
      var v1 = p.handles[0], v2 = p.handles[1], d = v1.x * v1.x + v1.y * v1.y; if (d === 0) return;
      var k = (v2.x * v1.x + v2.y * v1.y) / d, px = k * v1.x, py = k * v1.y, ux = v2.x - px, uy = v2.y - py;
      p.line(v2.x, v2.y, px, py, "text-muted", 1.5, [5, 4]);
      p.arrow(0, 0, v1.x, v1.y, "vec-a", "u₁ = v₁"); p.arrow(0, 0, v2.x, v2.y, "vec-b", "v₂", 2, [6, 4]);
      p.arrow(0, 0, px, py, "text-muted", "proy", 2); p.arrow(0, 0, ux, uy, "vec-result", "u₂", 3);
    };
    p.onchange = upd;
    function upd() {
      var v1 = p.handles[0], v2 = p.handles[1], d = v1.x * v1.x + v1.y * v1.y;
      if (d === 0) { out.textContent = "v₁ tidak boleh vektor nol."; return; }
      var k = (v2.x * v1.x + v2.y * v1.y) / d, ux = v2.x - k * v1.x, uy = v2.y - k * v1.y;
      out.textContent = "koefisien proyeksi = " + fmt(k) + ";  u₂ = v₂ − " + fmt(k) + "·u₁ = (" + fmt(ux) + ", " + fmt(uy) + ");  u₁·u₂ = " + fmt(v1.x * ux + v1.y * uy);
      p.invalidate();
    }
    el.appendChild(out); upd();
  });

  /* 10. Eigen mini */
  W("eigen-mini", function (el) {
    var A = [[2, 1], [1, 2]], c = canvasBox(400), out = h("div", { class: "pembacaan", "aria-live": "polite" });
    c.setAttribute("aria-label", "Vektor v pada lingkaran satuan dan hasil Av"); el.appendChild(c);
    var th = 20, p = ALIN.viz.plane(c, { range: 4 });
    var r = h("input", { type: "range", min: 0, max: 180, step: 1, value: th, "aria-label": "Arah v dalam derajat" });
    var lab = h("span", { text: "Arah v: 20°" });
    p.onDraw = function () {
      var a = th * Math.PI / 180, x = Math.cos(a), y = Math.sin(a), ax = A[0][0] * x + A[0][1] * y, ay = A[1][0] * x + A[1][1] * y;
      p.circle(0, 0, 1, "text-muted", 1, [4, 4]);
      var pts = []; for (var t = 0; t <= 360; t += 4) { var q = t * Math.PI / 180; pts.push([A[0][0] * Math.cos(q) + A[0][1] * Math.sin(q), A[1][0] * Math.cos(q) + A[1][1] * Math.sin(q)]); } p.polyline(pts, "text-muted", 1, [2, 4]);
      p.arrow(0, 0, x, y, "vec-a", "v", 3); p.arrow(0, 0, ax, ay, "vec-b", "Av", 3);
    };
    function upd() {
      th = +r.value; lab.textContent = "Arah v: " + th + "°";
      var a = th * Math.PI / 180, x = Math.cos(a), y = Math.sin(a), ax = A[0][0] * x + A[0][1] * y, ay = A[1][0] * x + A[1][1] * y;
      var cross = x * ay - y * ax, dot = x * ax + y * ay, ang = Math.atan2(cross, dot) * 180 / Math.PI;
      out.textContent = "A = [[2, 1], [1, 2]].  Sudut dari v ke Av ≈ " + fmt(ang) + "°." + (Math.abs(ang) < 1.5 || Math.abs(Math.abs(ang) - 180) < 1.5 ? "  Av hampir sejajar v: ini arah vektor eigen." : "");
      p.invalidate();
    }
    r.addEventListener("input", upd);
    el.appendChild(h("div", { class: "ctrls" }, [h("label", { class: "fld" }, [lab, r])]));
    el.appendChild(h("div", { class: "presets row", style: "margin-top:.6rem" }, [["45° (λ = 3)", 45], ["135° (λ = 1)", 135]].map(function (x) { return h("button", { type: "button", class: "btn btn--small", text: x[0], onclick: function () { r.value = x[1]; upd(); } }); })));
    el.appendChild(out); upd();
  });

  /* 11. Transformasi mini */
  W("transform-mini", function (el) {
    var vals = [[2, 1], [1, -3]], c = canvasBox(400), out = h("div", { class: "pembacaan", "aria-live": "polite" }), g, box = h("div");
    c.setAttribute("aria-label", "Grid sebelum dan sesudah transformasi"); el.appendChild(c);
    var p = ALIN.viz.plane(c, { range: 5, grid: false });
    p.onDraw = function () {
      var A = g && g.read(); if (!A) return; var a = A.map(function (r) { return r.map(F.num); });
      p.warpedGrid([[1, 0], [0, 1]], "text-muted", 0.25, 5); p.warpedGrid(a, "accent", 0.55, 6);
      p.polygon([[0, 0], [a[0][0], a[1][0]], [a[0][0] + a[0][1], a[1][0] + a[1][1]], [a[0][1], a[1][1]]], "accent", "accent-text", 0.22);
      p.arrow(0, 0, a[0][0], a[1][0], "axis-x", "T(i)", 3); p.arrow(0, 0, a[0][1], a[1][1], "axis-y", "T(j)", 3);
    };
    function upd() { var A = g.read(); if (!A) { out.textContent = "Isi semua entri dengan bilangan atau pecahan."; return; } var d = M.det(A); out.textContent = "T(i) = (" + F.str(A[0][0]) + ", " + F.str(A[1][0]) + "), T(j) = (" + F.str(A[0][1]) + ", " + F.str(A[1][1]) + "), det = " + F.str(d) + " → luas dikali " + fmt(Math.abs(F.num(d))) + "."; p.invalidate(); }
    g = grid(2, 2, vals, "Entri", upd); box.appendChild(h("div", { class: "row" }, [h("span", { class: "cap", text: "A =" }), g]));
    var pre = h("div", { class: "presets row" }, [["Rotasi 90°", [[0, -1], [1, 0]]], ["Geser", [[1, 1], [0, 1]]], ["Skala", [[2, 0], [0, 1]]], ["Singular", [[1, 2], [2, 4]]]].map(function (x) { return h("button", { type: "button", class: "btn btn--small", text: x[0], onclick: function () { g.ins.forEach(function (inp, k) { inp.value = String(x[1][Math.floor(k / 2)][k % 2]); }); upd(); } }); }));
    el.appendChild(box); el.appendChild(pre); el.appendChild(out); upd();
  });
})();
