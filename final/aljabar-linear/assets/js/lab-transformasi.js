/* lab-transformasi.js — Taman Transformasi (L3) */
(function () {
  "use strict";
  var ALIN = window.ALIN, la = ALIN.la, F = la.F, M = la.M, L = ALIN.lab, h = L.h, fmt = L.fmt;
  var stage = document.getElementById("lab-stage"), ctrl = document.getElementById("lab-controls");
  var A0 = L.parseMat(L.qs("A")) || [["2", "1"], ["1", "-3"]], B0 = L.parseMat(L.qs("B")) || [["0", "-1"], ["1", "0"]];
  var edA = L.matEditor(2, 2, A0, "A", upd), edB = L.matEditor(2, 2, B0, "B", upd);
  var useB = L.qs("B") !== null, showOrig = true, showGrid = true, testPt = { x: 1, y: 1 };
  var cv = h("canvas", { role: "img", "aria-label": "Grid awal dan grid hasil transformasi; titik uji dapat diseret" }), read = h("div", { class: "pembacaan", "aria-live": "polite" });
  stage.appendChild(cv); stage.appendChild(read);
  stage.appendChild(h("p", { class: "cap", text: "Seret titik uji untuk melihat bayangannya. Fokus pada kanvas lalu gunakan tombol panah." }));
  var p = ALIN.viz.plane(cv, { range: 5, grid: false, snap: ALIN.store ? ALIN.store.prefs().snap : true, snapStep: 0.5 });
  p.handles = [{ x: 1, y: 1, color: "accent", onmove: function (x, y) { testPt.x = x; testPt.y = y; } }];
  function eff() { var A = edA.read(); if (!A) return null; if (useB) { var B = edB.read(); if (!B) return null; return { A: A, B: B, C: M.mul(B, A) }; } return { A: A, C: A }; }
  function num(m) { return m.map(function (r) { return r.map(F.num); }); }
  p.onDraw = function () {
    var e = eff(); if (!e) return; var a = num(e.C), a0 = num(e.A);
    if (showOrig) p.warpedGrid([[1, 0], [0, 1]], "text-muted", 0.28, 6);
    if (showGrid) p.warpedGrid(a, "accent", 0.6, 10);
    if (useB) { p.polygon([[0, 0], [a0[0][0], a0[1][0]], [a0[0][0] + a0[0][1], a0[1][0] + a0[1][1]], [a0[0][1], a0[1][1]]], null, "vec-a", 0); }
    p.polygon([[0, 0], [a[0][0], a[1][0]], [a[0][0] + a[0][1], a[1][0] + a[1][1]], [a[0][1], a[1][1]]], "accent", "accent-text", 0.28);
    var d = F.num(M.det(e.C));
    if (Math.abs(d) < 1e-9) { /* singular: gambar garis jangkauan dan kernel */ var col = a[0][0] || a[1][0] ? [a[0][0], a[1][0]] : [a[0][1], a[1][1]]; var m = Math.hypot(col[0], col[1]); if (m > 0) p.line(-col[0] / m * 8, -col[1] / m * 8, col[0] / m * 8, col[1] / m * 8, "ok", 2.5, [8, 4]); var ns = M.nullspace(e.C); if (ns.length === 1) { var kx = F.num(ns[0][0]), ky = F.num(ns[0][1]), km = Math.hypot(kx, ky); p.line(-kx / km * 8, -ky / km * 8, kx / km * 8, ky / km * 8, "err", 2.5, [2, 4]); } }
    p.arrow(0, 0, a[0][0], a[1][0], "axis-x", "T(i)", 3); p.arrow(0, 0, a[0][1], a[1][1], "axis-y", "T(j)", 3);
    var x = testPt.x, y = testPt.y; p.dot(x, y, 4, "text-muted"); p.dot(a[0][0] * x + a[0][1] * y, a[1][0] * x + a[1][1] * y, 5, "vec-result"); p.line(x, y, a[0][0] * x + a[0][1] * y, a[1][0] * x + a[1][1] * y, "text-muted", 1, [3, 3]);
  };
  function upd() {
    var e = eff(); if (!e) { read.textContent = "Isi semua entri dengan bilangan atau pecahan."; return; }
    var d = M.det(e.C), a = e.C, sing = F.isZero(d), ns = sing ? M.nullspace(a) : [];
    var txt = "Matriks efektif" + (useB ? " B·A" : " A") + " = [" + a.map(function (r) { return r.map(F.str).join(", "); }).join(" ; ") + "]. T(i) = (" + F.str(a[0][0]) + ", " + F.str(a[1][0]) + "), T(j) = (" + F.str(a[0][1]) + ", " + F.str(a[1][1]) + "). det = " + F.str(d) + "; luas dikali " + fmt(Math.abs(F.num(d)), 3) + (F.sign(d) < 0 ? ", orientasi berbalik." : ".");
    if (sing) txt += " Matriks singular: bidang ditekan ke " + (M.rank(a) === 0 ? "titik asal" : "garis (garis hijau putus-putus). Kernel: garis merah titik-titik") + (ns.length === 1 ? ", dibangun oleh (" + ns[0].map(F.str).join(", ") + ")." : ".");
    txt += " Titik uji (" + fmt(testPt.x) + ", " + fmt(testPt.y) + ") → (" + fmt(F.num(a[0][0]) * testPt.x + F.num(a[0][1]) * testPt.y) + ", " + fmt(F.num(a[1][0]) * testPt.x + F.num(a[1][1]) * testPt.y) + ").";
    read.textContent = txt; L.putQS({ A: L.matStr(edA.strs()), B: useB ? L.matStr(edB.strs()) : "" }); p.invalidate();
  }
  p.onchange = upd;
  var PRE = [["Identitas", [["1", "0"], ["0", "1"]]], ["Rotasi 90°", [["0", "-1"], ["1", "0"]]], ["Rotasi 45°", [["0.7071", "-0.7071"], ["0.7071", "0.7071"]]], ["Geser", [["1", "1"], ["0", "1"]]], ["Skala 2×", [["2", "0"], ["0", "2"]]], ["Cermin sumbu-x", [["1", "0"], ["0", "-1"]]], ["Proyeksi ke x", [["1", "0"], ["0", "0"]]], ["Singular", [["1", "2"], ["2", "4"]]]];
  ctrl.appendChild(L.group("Matriks A", [edA.el, L.presetRow(PRE, function (m) { edA.set(m); })]));
  var swB = h("label", { class: "switch" }, [h("input", { type: "checkbox", checked: useB ? "checked" : null }), "Komposisi: terapkan B setelah A"]);
  var gB = L.group("Matriks B", [swB, edB.el, L.presetRow([["Rotasi 90°", [["0", "-1"], ["1", "0"]]], ["Skala x 2", [["2", "0"], ["0", "1"]]], ["Geser", [["1", "1"], ["0", "1"]]]], function (m) { edB.set(m); })]); edB.el.style.display = useB ? "" : "none";
  swB.querySelector("input").addEventListener("change", function (e) { useB = e.target.checked; edB.el.style.display = useB ? "" : "none"; upd(); });
  ctrl.appendChild(gB);
  function tog(label, init, cb) { var l = h("label", { class: "switch" }, [h("input", { type: "checkbox", checked: init ? "checked" : null }), label]); l.querySelector("input").addEventListener("change", function (e) { cb(e.target.checked); p.invalidate(); }); return l; }
  ctrl.appendChild(L.group("Tampilan", [tog("Grid awal (pudar)", true, function (v) { showOrig = v; }), tog("Grid hasil", true, function (v) { showGrid = v; })]));
  upd();
})();
