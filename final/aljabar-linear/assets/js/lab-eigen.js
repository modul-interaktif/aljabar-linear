/* lab-eigen.js — Penjelajah Eigen (L4): enam tahap, matriks 2×2 */
(function () {
  "use strict";
  var ALIN = window.ALIN, la = ALIN.la, F = la.F, M = la.M, T = la.T, L = ALIN.lab, h = L.h, fmt = L.fmt;
  var stage = document.getElementById("lab-stage"), ctrl = document.getElementById("lab-controls");
  var A0 = L.parseMat(L.qs("A")) || [["2", "1"], ["1", "2"]];
  if (A0.length !== 2 || A0[0].length !== 2) A0 = [["2", "1"], ["1", "2"]];
  var tahap = Math.max(1, Math.min(6, parseInt(L.qs("tahap"), 10) || 1)), th = 20, lam = 0, showOrig = true, n = 0, a = [[2, 1], [1, 2]];
  var ed = L.matEditor(2, 2, A0, "A", upd), P = null;

  var TXT = {
    1: "Putar v pada lingkaran satuan. Hampir semua arah berbelok setelah dikalikan A. Cari arah di mana Av sejajar dengan v; di sana v adalah vektor eigen dan λ adalah faktor pembesarnya (bertanda).",
    2: "Grafik menunjukkan sudut dari v ke Av untuk setiap arah v. Tempat grafik memotong sumbu mendatar adalah arah di mana Av sejajar v. Banyaknya titik potong menentukan banyaknya arah eigen: 0, 1, atau 2.",
    3: "Seluruh bidang ikut bergeser: lingkaran satuan menjadi elips. Garis hijau adalah arah eigen; vektor pada garis itu hanya memanjang, memendek, atau berbalik. Seret titik uji untuk membandingkan.",
    4: "Pada A − λI, grid hasil ditekan menjadi garis tepat saat det(A − λI) = 0. Pada saat itu ada v ≠ 0 dengan (A − λI)v = 0, yaitu Av = λv. Geser λ sampai grafik determinan memotong sumbu.",
    5: "Tidak semua matriks berperilaku \"normal\". Pilih salah satu kasus dan perhatikan berapa banyak arah eigen yang tersisa.",
    6: "Terapkan A berulang kali pada v. Arah Aⁿv mendekati arah vektor eigen dengan nilai eigen berukuran terbesar (dominan). Jika A = PDP⁻¹, maka Aⁿ = PDⁿP⁻¹."
  };
  var QS = { 1: "Adakah arah yang tidak berbelok oleh A?", 2: "Di mana tepatnya sejajar?", 3: "Apa yang terjadi pada seluruh bidang?", 4: "Mengapa det(A − λI) = 0?", 5: "Bagaimana kalau tidak \"normal\"?", 6: "Apa gunanya untuk Aⁿ?" };
  var NAMES = ["Putar vektor", "Grafik sudut", "Seluruh grid", "Persamaan karakteristik", "Kasus khusus", "Pangkat matriks"];

  var tabs = h("div", { class: "stepper", role: "tablist", "aria-label": "Tahap" });
  NAMES.forEach(function (nm, k) { tabs.appendChild(h("button", { type: "button", role: "tab", "aria-selected": k + 1 === tahap ? "true" : "false", text: nm, onclick: function () { setTahap(k + 1); } })); });
  var q = h("p", { class: "lead", style: "margin:0 0 .6rem;font-weight:600" });
  var cv = h("canvas", { role: "img", "aria-label": "Bidang koordinat untuk tahap yang dipilih" });
  var chartCv = h("canvas", { role: "img", "aria-label": "Grafik pendamping", class: "chart" }); chartCv.style.cssText = "width:100%;max-width:520px;height:190px;display:none;margin-top:.8rem;background:var(--bg-sunken);border:1px solid var(--border);border-radius:8px";
  var read = h("div", { class: "pembacaan", "aria-live": "polite" }), expl = h("p", { class: "explain" }), sub = h("div", { class: "solver-ctrl" });
  stage.appendChild(tabs); stage.appendChild(q); stage.appendChild(cv); stage.appendChild(chartCv); stage.appendChild(sub); stage.appendChild(read); stage.appendChild(expl);

  var pl = ALIN.viz.plane(cv, { range: 4, snap: false });
  var sl = h("input", { type: "range", min: 0, max: 360, step: 1, value: th, "aria-label": "Arah v dalam derajat" }), slLab = h("span", { text: "Arah v: 20°" });
  var lamSl = h("input", { type: "range", min: -6, max: 6, step: 0.05, value: 0, "aria-label": "Nilai lambda" }), lamLab = h("span", { text: "λ = 0" });
  var jump = h("button", { type: "button", class: "btn btn--small", text: "Loncat ke arah eigen" }), jumpIdx = 0;
  var applyB = h("button", { type: "button", class: "btn btn--primary", text: "Terapkan A lagi" }), resetB = h("button", { type: "button", class: "btn", text: "Reset" });
  var origSw = h("label", { class: "switch" }, [h("input", { type: "checkbox", checked: "checked" }), "Tampilkan grid asli"]);
  origSw.querySelector("input").addEventListener("change", function (e) { showOrig = e.target.checked; pl.invalidate(); });
  var galeri = L.presetRow([["Simetris", [["2", "1"], ["1", "2"]]], ["Rotasi 90°", [["0", "-1"], ["1", "0"]]], ["Shear", [["1", "1"], ["0", "1"]]], ["Skala seragam", [["2", "0"], ["0", "2"]]], ["Refleksi", [["1", "0"], ["0", "-1"]]], ["Proyeksi", [["1", "0"], ["0", "0"]]]], function (m) { ed.set(m); });
  var PRE = [["Simetris 2,1", [["2", "1"], ["1", "2"]]], ["4,1;2,3", [["4", "1"], ["2", "3"]]], ["Rotasi 90°", [["0", "-1"], ["1", "0"]]], ["Shear", [["1", "1"], ["0", "1"]]], ["Proyeksi", [["1", "0"], ["0", "0"]]]];
  ctrl.appendChild(L.group("Matriks A", [ed.el, L.presetRow(PRE, function (m) { ed.set(m); })]));

  /* ---- analisis ---- */
  function eigDirs() {
    var A = a, tr = A[0][0] + A[1][1], det = A[0][0] * A[1][1] - A[0][1] * A[1][0], disc = tr * tr - 4 * det, o = { tr: tr, det: det, disc: disc, dirs: [], lams: [], scalar: false };
    if (Math.abs(A[0][1]) < 1e-12 && Math.abs(A[1][0]) < 1e-12 && Math.abs(A[0][0] - A[1][1]) < 1e-12) { o.scalar = true; o.lams = [A[0][0]]; return o; }
    if (disc < -1e-12) return o;
    var s = Math.sqrt(Math.max(0, disc)); o.lams = disc < 1e-12 ? [tr / 2] : [(tr + s) / 2, (tr - s) / 2];
    o.lams.forEach(function (l) { var v; if (Math.abs(A[0][1]) > 1e-12) v = [A[0][1], l - A[0][0]]; else if (Math.abs(A[1][0]) > 1e-12) v = [l - A[1][1], A[1][0]]; else v = Math.abs(l - A[0][0]) < 1e-9 ? [1, 0] : [0, 1]; var m = Math.hypot(v[0], v[1]); o.dirs.push([v[0] / m, v[1] / m, l]); });
    return o;
  }
  function mul(A, v) { return [A[0][0] * v[0] + A[0][1] * v[1], A[1][0] * v[0] + A[1][1] * v[1]]; }
  function setRangeAuto() { var m = Math.sqrt(a[0][0] * a[0][0] + a[0][1] * a[0][1] + a[1][0] * a[1][0] + a[1][1] * a[1][1]); var r = tahap === 6 ? pl.range : Math.max(3, Math.min(12, Math.ceil(m * 1.25))); if (r !== pl.range) pl.setRange(r); }

  function upd() {
    var A = ed.read(); if (!A) { read.textContent = "Isi semua entri dengan bilangan atau pecahan."; return; }
    P = A; a = A.map(function (r) { return r.map(F.num); }); n = 0; pts = [[p0.x, p0.y]]; setRangeAuto(); L.putQS({ A: L.matStr(ed.strs()), tahap: tahap }); info(); pl.invalidate(); drawChart();
  }
  function exactText() {
    var e = M.eigen2(P), t = "Persamaan karakteristik: λ² − (" + F.str(e.tr) + ")λ + (" + F.str(e.det) + ") = 0. ";
    if (e.kind === "kompleks") return t + "Diskriminan " + F.str(e.disc) + " < 0: tidak ada nilai eigen real, jadi tidak ada arah yang tetap.";
    if (e.kind === "akar") return t + "λ = (" + F.str(e.tr) + " ± √" + (e.disc.d === 1n ? e.disc.n : "(" + F.str(e.disc) + ")") + ")/2 ≈ " + fmt(e.approx[0], 3) + " dan " + fmt(e.approx[1], 3) + " (≈: pendekatan desimal).";
    var parts = []; var rs = e.kind === "kembar" ? [e.roots[0]] : e.roots;
    rs.forEach(function (r) { var vs = M.eigenvectors(P, r); parts.push("λ = " + F.str(r) + (vs.length ? " dengan v = (" + vs[0].map(F.str).join(", ") + ")" + (vs.length > 1 ? " dan (" + vs[1].map(F.str).join(", ") + ")" : "") : "")); });
    return t + parts.join("; ") + (e.kind === "kembar" ? " (nilai eigen kembar)." : ".");
  }
  function info() {
    var o = eigDirs(), txt = exactText();
    if (tahap === 1) { var v = [Math.cos(th * Math.PI / 180), Math.sin(th * Math.PI / 180)], av = mul(a, v), cr = v[0] * av[1] - v[1] * av[0], dt = v[0] * av[0] + v[1] * av[1], ang = Math.atan2(cr, dt) * 180 / Math.PI; txt = "v = (" + fmt(v[0]) + ", " + fmt(v[1]) + "), Av = (" + fmt(av[0]) + ", " + fmt(av[1]) + "), sudut dari v ke Av ≈ " + fmt(ang) + "°" + (Math.abs(ang) < 1 || Math.abs(Math.abs(ang) - 180) < 1 ? " — hampir sejajar: arah eigen, λ ≈ " + fmt(dt) : "") + ". " + txt; }
    if (tahap === 4) { var dd = (a[0][0] - lam) * (a[1][1] - lam) - a[0][1] * a[1][0]; txt = "det(A − " + fmt(lam) + "I) = " + fmt(dd, 3) + (Math.abs(dd) < 0.03 ? " ≈ 0: λ mendekati nilai eigen." : "") + ". " + txt; }
    if (tahap === 5) txt = classify(o) + " " + txt;
    if (tahap === 6) { var vv = pts[pts.length - 1]; txt = "n = " + n + ", Aⁿv₀ = (" + fmt(vv[0], 2) + ", " + fmt(vv[1], 2) + "). " + diagText() + " " + txt; }
    if (tahap === 3) { var ap = mul(a, [p0.x, p0.y]); txt = "Titik uji (" + fmt(p0.x) + ", " + fmt(p0.y) + ") → (" + fmt(ap[0]) + ", " + fmt(ap[1]) + "). " + txt; }
    read.textContent = txt; expl.textContent = TXT[tahap]; q.textContent = QS[tahap];
  }
  function classify(o) {
    if (o.scalar) return "Skala seragam: semua arah adalah arah eigen (λ kembar), dan A sudah diagonal.";
    if (o.disc < -1e-9) return "Tidak ada vektor eigen real: matriks ini memutar setiap arah (nilai eigen kompleks).";
    if (o.dirs.length === 1) return "Hanya satu arah eigen: ruang eigennya berdimensi 1, jadi A tidak dapat didiagonalisasi.";
    if (o.lams.some(function (l) { return Math.abs(l) < 1e-9; })) return "Ada λ = 0: arah itu ditekan ke titik asal (kernel), dan bidang menjadi satu garis.";
    if (Math.abs(a[0][1] - a[1][0]) < 1e-9) return "Simetris: dua arah eigen yang tegak lurus, sumbu elips sejajar dengan keduanya.";
    return "Dua arah eigen berbeda; A dapat didiagonalisasi.";
  }
  function diagText() { var e = M.eigen2(P); if (e.kind !== "rasional") return ""; var pc = []; e.roots.forEach(function (r) { M.eigenvectors(P, r).forEach(function (v) { pc.push(v); }); }); if (pc.length < 2) return ""; var Pm = [[pc[0][0], pc[1][0]], [pc[0][1], pc[1][1]]], D = [[e.roots[0], F.zero], [F.zero, e.roots[1]]]; return "A = PDP⁻¹ dengan P = " + T.matStr(Pm).replace(/;/g, " ;") + " dan D = diag(" + e.roots.map(F.str).join(", ") + ")."; }

  /* ---- gambar ---- */
  var p0 = { x: 1, y: 1 }, pts = [[1, 1]], v0h = { x: 1, y: 0.5 };
  pl.handles = [];
  function sync() { pl.handles = tahap === 3 ? [{ x: p0.x, y: p0.y, color: "accent", onmove: function (x, y) { p0.x = x; p0.y = y; info(); } }] : tahap === 6 ? [{ x: pts[0][0], y: pts[0][1], color: "vec-a", onmove: function (x, y) { p0.x = x; p0.y = y; pts = [[x, y]]; n = 0; info(); } }] : []; pl.snap = tahap === 6 || tahap === 3; pl.snapStep = 0.25; }
  function ellipse(A, c, w, dash) { var q = []; for (var t = 0; t <= 360; t += 3) { var r = t * Math.PI / 180; q.push(mul(A, [Math.cos(r), Math.sin(r)])); } pl.polyline(q, c, w || 1.5, dash); }
  function eigLines() { var o = eigDirs(); if (o.scalar) return; o.dirs.forEach(function (d) { pl.line(-d[0] * 30, -d[1] * 30, d[0] * 30, d[1] * 30, "ok", 2, [8, 5]); }); }
  pl.onDraw = function () {
    var o = eigDirs();
    if (tahap === 1 || tahap === 2) {
      var r = th * Math.PI / 180, v = [Math.cos(r), Math.sin(r)], av = mul(a, v);
      pl.circle(0, 0, 1, "text-muted", 1.2, [4, 4]); ellipse(a, "text-muted", 1.2, [2, 4]);
      pl.arrow(0, 0, v[0], v[1], "vec-a", "v", 3); pl.arrow(0, 0, av[0], av[1], "vec-b", "Av", 3);
      if (tahap === 1) o.dirs.forEach(function (d) { pl.line(-d[0] * 30, -d[1] * 30, d[0] * 30, d[1] * 30, "ok", 1, [2, 6]); });
    } else if (tahap === 3 || tahap === 5) {
      if (showOrig) pl.warpedGrid([[1, 0], [0, 1]], "text-muted", 0.22, 14); pl.warpedGrid(a, "accent", 0.55, 16); pl.circle(0, 0, 1, "text-muted", 1.2, [4, 4]); ellipse(a, "accent-text", 2.2); eigLines();
      pl.arrow(0, 0, a[0][0], a[1][0], "axis-x", "A·i", 2.5); pl.arrow(0, 0, a[0][1], a[1][1], "axis-y", "A·j", 2.5);
      if (tahap === 3) { var ap = mul(a, [p0.x, p0.y]); pl.dot(ap[0], ap[1], 5, "vec-result"); pl.line(p0.x, p0.y, ap[0], ap[1], "text-muted", 1, [3, 3]); }
    } else if (tahap === 4) {
      var B = [[a[0][0] - lam, a[0][1]], [a[1][0], a[1][1] - lam]], dd = B[0][0] * B[1][1] - B[0][1] * B[1][0];
      pl.warpedGrid([[1, 0], [0, 1]], "text-muted", 0.2, 14); pl.warpedGrid(B, Math.abs(dd) < 0.03 ? "err" : "accent", 0.6, 16);
      pl.polygon([[0, 0], [B[0][0], B[1][0]], [B[0][0] + B[0][1], B[1][0] + B[1][1]], [B[0][1], B[1][1]]], Math.abs(dd) < 0.03 ? "err" : "accent", "accent-text", 0.3);
      pl.arrow(0, 0, B[0][0], B[1][0], "axis-x", "", 2.5); pl.arrow(0, 0, B[0][1], B[1][1], "axis-y", "", 2.5);
    } else if (tahap === 6) {
      if (showOrig) { eigLines(); }
      var mx = 1; pts.forEach(function (q) { mx = Math.max(mx, Math.hypot(q[0], q[1])); }); if (mx * 1.15 > pl.range && pl.range < 60) { pl.setRange(Math.ceil(mx * 1.3)); return; }
      pl.polyline(pts, "text-muted", 1.2, [3, 4]); pts.forEach(function (q, k) { pl.dot(q[0], q[1], k === pts.length - 1 ? 6 : 3.5, k === 0 ? "vec-a" : k === pts.length - 1 ? "vec-result" : "vec-b"); });
      var last = pts[pts.length - 1]; pl.arrow(0, 0, last[0], last[1], "vec-result", "Aⁿv", 2.5);
    }
  };
  function drawChart() {
    if (tahap !== 2 && tahap !== 4) { chartCv.style.display = "none"; return; }
    chartCv.style.display = ""; var dpr = window.devicePixelRatio || 1, W = chartCv.clientWidth || 480, H = 190; chartCv.width = W * dpr; chartCv.height = H * dpr; var c = chartCv.getContext("2d"); c.setTransform(dpr, 0, 0, dpr, 0, 0); c.clearRect(0, 0, W, H);
    var C = ALIN.viz.colors(), mono = getComputedStyle(document.body).getPropertyValue("--font-mono"), padL = 44, padB = 22, padT = 10, padR = 10, gw = W - padL - padR, gh = H - padT - padB;
    function ax(xmin, xmax, ymin, ymax) { c.strokeStyle = C["border-strong"]; c.lineWidth = 1; c.beginPath(); c.moveTo(padL, padT); c.lineTo(padL, padT + gh); c.lineTo(padL + gw, padT + gh); c.stroke(); var zy = padT + gh * (ymax / (ymax - ymin)); c.strokeStyle = C["axis-x"]; c.lineWidth = 1.5; c.beginPath(); c.moveTo(padL, zy); c.lineTo(padL + gw, zy); c.stroke(); c.fillStyle = C["text-muted"]; c.font = "11px " + mono; c.fillText(fmt(ymax, 0), 6, padT + 8); c.fillText(fmt(ymin, 0), 6, padT + gh); c.fillText("0", 30, zy + 4); return function (x, y) { return [padL + (x - xmin) / (xmax - xmin) * gw, padT + (ymax - y) / (ymax - ymin) * gh]; }; }
    if (tahap === 2) {
      var m = ax(0, 180, -90, 90), prev = null; c.strokeStyle = C["accent-text"]; c.lineWidth = 2; c.beginPath();
      for (var t = 0; t <= 180; t += 1) { var r = t * Math.PI / 180, v = [Math.cos(r), Math.sin(r)], av = mul(a, v), phi = Math.atan2(v[0] * av[1] - v[1] * av[0], v[0] * av[0] + v[1] * av[1]) * 180 / Math.PI, ph = ((phi + 270) % 180 + 180) % 180 - 90, pt = m(t, ph); if (prev !== null && Math.abs(ph - prev) > 90) c.moveTo(pt[0], pt[1]); else if (prev === null) c.moveTo(pt[0], pt[1]); else c.lineTo(pt[0], pt[1]); prev = ph; }
      c.stroke(); c.fillStyle = C["text-muted"]; c.font = "11px " + mono; c.fillText("arah v (0–180°)", padL + gw - 100, H - 6); c.fillText("sudut v→Av", 4, H - 6);
      eigDirs().dirs.forEach(function (d) { var ang = (Math.atan2(d[1], d[0]) * 180 / Math.PI + 180) % 180, pt = m(ang, 0); c.fillStyle = C.ok; c.beginPath(); c.arc(pt[0], pt[1], 5, 0, 6.3); c.fill(); });
      var cp = m(th % 180, 0); c.strokeStyle = C.accent; c.lineWidth = 1.5; c.setLineDash([4, 3]); c.beginPath(); c.moveTo(cp[0], padT); c.lineTo(cp[0], padT + gh); c.stroke(); c.setLineDash([]);
    } else {
      var tr = a[0][0] + a[1][1], dt = a[0][0] * a[1][1] - a[0][1] * a[1][0], f = function (l) { return l * l - tr * l + dt; }, lo = -6, hi = 6, ys = []; for (var l0 = lo; l0 <= hi; l0 += 0.1) ys.push(f(l0)); var ymax = Math.max(10, Math.min(60, Math.max.apply(null, ys))), ymin = Math.min(-5, Math.max(-60, Math.min.apply(null, ys))), mm = ax(lo, hi, ymin, ymax);
      c.strokeStyle = C["accent-text"]; c.lineWidth = 2; c.beginPath(); ys.forEach(function (y, k) { var pt = mm(lo + k * 0.1, Math.max(ymin, Math.min(ymax, y))); k ? c.lineTo(pt[0], pt[1]) : c.moveTo(pt[0], pt[1]); }); c.stroke();
      eigDirs().lams.forEach(function (l) { var pt = mm(l, 0); c.fillStyle = C.ok; c.beginPath(); c.arc(pt[0], pt[1], 5, 0, 6.3); c.fill(); c.fillStyle = C.text; c.font = "11px " + mono; c.fillText("λ=" + fmt(l), pt[0] - 12, pt[1] - 8); });
      var cp2 = mm(lam, Math.max(ymin, Math.min(ymax, f(lam)))); c.fillStyle = C.accent; c.beginPath(); c.arc(cp2[0], cp2[1], 6, 0, 6.3); c.fill(); c.fillStyle = C["text-muted"]; c.font = "11px " + mono; c.fillText("λ", padL + gw - 10, H - 6); c.fillText("det(A−λI)", 4, H - 6);
    }
  }
  function setTahap(k) {
    tahap = k; [].forEach.call(tabs.children, function (b, i) { b.setAttribute("aria-selected", i + 1 === k ? "true" : "false"); });
    sub.innerHTML = ""; if (k === 1 || k === 2) { sub.appendChild(h("label", { class: "fld", style: "flex:1;min-width:200px" }, [slLab, sl])); if (k === 1) sub.appendChild(jump); }
    if (k === 3) sub.appendChild(origSw); if (k === 4) sub.appendChild(h("label", { class: "fld", style: "flex:1;min-width:200px" }, [lamLab, lamSl]));
    if (k === 5) sub.appendChild(galeri); if (k === 6) { sub.appendChild(applyB); sub.appendChild(resetB); sub.appendChild(origSw); }
    sync(); if (k === 6) { pts = [[p0.x, p0.y]]; n = 0; } setRangeAuto(); if (k !== 6 && pl.range < 3) pl.setRange(4); L.putQS({ A: L.matStr(ed.strs()), tahap: k }); info(); pl.invalidate(); setTimeout(drawChart, 0);
  }
  sl.addEventListener("input", function () { th = +sl.value; slLab.textContent = "Arah v: " + th + "°"; info(); pl.invalidate(); drawChart(); });
  lamSl.addEventListener("input", function () { lam = +lamSl.value; lamLab.textContent = "λ = " + fmt(lam); info(); pl.invalidate(); drawChart(); });
  jump.addEventListener("click", function () { var o = eigDirs(); if (!o.dirs.length) { read.textContent = "Tidak ada arah eigen real pada A ini. Coba matriks lain, misalnya preset Simetris."; return; } var cands = []; o.dirs.forEach(function (d) { var ang = Math.atan2(d[1], d[0]) * 180 / Math.PI; cands.push(Math.round((ang + 360) % 360), Math.round((ang + 180) % 360)); }); jumpIdx = (jumpIdx + 1) % cands.length; th = cands[jumpIdx]; sl.value = th; slLab.textContent = "Arah v: " + th + "°"; info(); pl.invalidate(); drawChart(); });
  applyB.addEventListener("click", function () { if (n >= 14) { read.textContent = "Sudah 14 langkah; tekan Reset untuk mulai lagi."; return; } var l = pts[pts.length - 1], nx = mul(a, l); if (Math.hypot(nx[0], nx[1]) > 1e6) return; pts.push(nx); n++; info(); pl.invalidate(); });
  resetB.addEventListener("click", function () { pts = [[p0.x, p0.y]]; n = 0; setRangeAuto(); info(); pl.invalidate(); });
  window.addEventListener("resize", drawChart); document.addEventListener("alin:theme", function () { setTimeout(drawChart, 0); });
  pl.onchange = function () { info(); };
  P = ed.read(); a = P.map(function (r) { return r.map(F.num); }); setTahap(tahap); upd();
})();
