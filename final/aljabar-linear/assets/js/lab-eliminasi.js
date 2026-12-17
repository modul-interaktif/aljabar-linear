/* lab-eliminasi.js — Lab Eliminasi (L1): Gauss, Gauss-Jordan, invers, SPL. */
(function () {
  "use strict";
  var ALIN = window.ALIN, la = ALIN.la, F = la.F, M = la.M, T = la.T, L = ALIN.lab, h = L.h;
  var stage = document.getElementById("lab-stage"), ctrl = document.getElementById("lab-controls");
  var mode = L.qs("mode") || "rref", R = 3, C = 3, step = 0, steps = [], timer = null, outInfo = null;
  var init = L.parseMat(L.qs("A")) || [["1", "2", "1"], ["2", "4", "3"], ["3", "6", "4"]];
  R = init.length; C = init[0].length;
  var MODES = [["gauss", "Eliminasi Gauss"], ["rref", "Gauss-Jordan"], ["invers", "Cari invers"], ["spl", "SPL"]];
  if (!MODES.some(function (m) { return m[0] === mode; })) mode = "rref";

  var ed = L.matEditor(R, C, init, "Entri", recalc);
  var modeSel = h("select", { "aria-label": "Mode" }, MODES.map(function (m) { return h("option", { value: m[0], text: m[1], selected: m[0] === mode ? "selected" : null }); }));
  var rSel = L.sizeSelect("Baris", 2, 5, R, function (v) { resize(v, ed.cols); });
  var cSel = L.sizeSelect("Kolom", 2, 6, C, function (v) { resize(ed.rows, v); });
  function resize(r, c) { var cur = ed.strs(); ed.build(r, c, cur); recalc(); }
  var note = h("p", { class: "cap", id: "mode-note" });
  ctrl.appendChild(L.group("Mode", [h("label", { class: "fld" }, ["Pilih operasi", modeSel]), note]));
  ctrl.appendChild(L.group("Matriks", [h("div", { class: "cmp-row" }, [rSel, cSel]), ed.el]));
  var PRE = [["Contoh rank 2", [["1", "2", "1"], ["2", "4", "3"], ["3", "6", "4"]]], ["Invers 3×3", [["1", "2", "3"], ["2", "5", "3"], ["1", "0", "8"]]], ["SPL tunggal", [["1", "1", "1", "6"], ["0", "2", "5", "-4"], ["2", "5", "-1", "27"]]], ["SPL tak hingga", [["1", "1", "1", "3"], ["2", "2", "3", "7"]]], ["SPL tak konsisten", [["1", "1", "2"], ["2", "2", "5"]]], ["Singular 2×2", [["1", "2"], ["2", "4"]]]];
  ctrl.appendChild(L.group("Contoh", [L.presetRow(PRE, function (m, name) { var r = m.length, c = m[0].length; rSel.querySelector("select").value = r; cSel.querySelector("select").value = c; ed.build(r, c, m); if (/SPL/.test(name)) { modeSel.value = "spl"; mode = "spl"; } else if (/Invers/.test(name)) { modeSel.value = "invers"; mode = "invers"; } else if (mode === "spl" || mode === "invers") { modeSel.value = "rref"; mode = "rref"; } recalc(); })]));
  modeSel.addEventListener("change", function () { mode = modeSel.value; recalc(); });

  var matBox = h("div", { class: "matrix-wrap", "aria-live": "polite" }), stepList = h("div", { class: "steps" }), summary = h("div", { class: "pembacaan", "aria-live": "polite" }), geo = null, geoWrap = h("div");
  var bPrev = h("button", { class: "btn", type: "button", text: "Langkah sebelumnya" }), bNext = h("button", { class: "btn btn--primary", type: "button", text: "Langkah berikutnya" }), bPlay = h("button", { class: "btn", type: "button", text: "Putar otomatis" }), bEnd = h("button", { class: "btn btn--ghost", type: "button", text: "Ke hasil akhir" }), bReset = h("button", { class: "btn btn--ghost", type: "button", text: "Ulang" });
  stage.appendChild(h("div", { class: "solver-ctrl", style: "margin:0 0 .8rem" }, [bPrev, bNext, bPlay, bEnd, bReset]));
  stage.appendChild(h("p", { class: "cap", id: "step-label", "aria-live": "polite" }));
  stage.appendChild(matBox); stage.appendChild(summary); stage.appendChild(geoWrap); stage.appendChild(h("h3", { text: "Semua langkah", style: "margin-top:1.2rem;font-size:1rem" })); stage.appendChild(stepList);

  function stop() { if (timer) { clearInterval(timer); timer = null; bPlay.textContent = "Putar otomatis"; } }
  function go(k) { step = Math.max(0, Math.min(steps.length - 1, k)); show(); }
  bPrev.onclick = function () { stop(); go(step - 1); }; bNext.onclick = function () { stop(); go(step + 1); }; bEnd.onclick = function () { stop(); go(steps.length - 1); }; bReset.onclick = function () { stop(); go(0); };
  bPlay.onclick = function () { if (timer) { stop(); return; } if (step >= steps.length - 1) go(0); bPlay.textContent = "Jeda"; var reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches; timer = setInterval(function () { if (step >= steps.length - 1) stop(); else go(step + 1); }, reduce ? 1200 : 900); };

  function recalc() {
    stop(); var A = ed.read(); steps = []; outInfo = null; step = 0;
    var notes = { gauss: "Berhenti di bentuk eselon baris (pivot di bawah dinolkan).", rref: "Lanjut sampai bentuk eselon baris tereduksi (RREF).", invers: "Matriks persegi A diperluas menjadi [A | I], lalu direduksi. Sisi kanan menjadi A⁻¹.", spl: "Kolom terakhir dibaca sebagai ruas kanan b pada Ax = b." };
    note.textContent = notes[mode];
    if (!A) { matBox.innerHTML = ""; summary.textContent = "Isi semua sel dengan bilangan, desimal, atau pecahan seperti 3/4."; stepList.innerHTML = ""; geoWrap.innerHTML = ""; return; }
    var aug = false, nv = ed.cols;
    try {
      if (mode === "gauss" || mode === "rref") { var r = M.rref(A, { mode: mode === "gauss" ? "gauss" : "jordan" }); steps = r.steps; outInfo = { rank: r.rank, pivots: r.pivots, res: r.result }; }
      else if (mode === "invers") {
        if (A.length !== ed.cols) { matBox.innerHTML = ""; summary.textContent = "Mode invers membutuhkan matriks persegi (jumlah baris sama dengan jumlah kolom)."; stepList.innerHTML = ""; geoWrap.innerHTML = ""; return; }
        var iv = M.inverse(A); steps = iv.steps; aug = true; nv = ed.cols; outInfo = { inv: iv };
      } else {
        if (ed.cols < 2) { summary.textContent = "Mode SPL membutuhkan minimal satu variabel dan satu kolom ruas kanan."; return; }
        var s = M.solve(A); steps = s.steps; aug = true; nv = ed.cols - 1; outInfo = { spl: s, A: A };
      }
    } catch (e) { summary.textContent = "Terjadi kesalahan: " + e.message; return; }
    var q = { A: L.matStr(ed.strs()), mode: mode }; L.putQS(q);
    buildList(aug); go(0);
  }
  var augFlag = false;
  function buildList(aug) {
    augFlag = aug; stepList.innerHTML = "";
    steps.forEach(function (s, k) {
      var el = h("div", { class: "step", "data-k": k }, [h("span", { class: "no", text: String(k) }), h("span", { class: "op", text: s.type === "start" ? "Matriks awal" : s.text }), h("p", { class: "why", text: s.why || (s.type === "start" ? "Titik awal sebelum operasi apa pun." : "") })]);
      el.style.cursor = "pointer"; el.addEventListener("click", function () { stop(); go(k); }); stepList.appendChild(el);
    });
  }
  function show() {
    var s = steps[step]; if (!s) return;
    var html = mode === "invers" ? '<span class="cap">[A | I]</span><br>' + invAugHTML(s, ed.cols) : T.matHTML(s.matrix, { aug: augFlag, hlDst: s.i, hlSrc: s.j, pivot: s.pivot });
    matBox.innerHTML = html;
    document.getElementById("step-label").textContent = "Langkah " + step + " dari " + (steps.length - 1) + ": " + (s.type === "start" ? "matriks awal" : s.text) + (s.why ? " — " + s.why : "");
    [].forEach.call(stepList.children, function (el, k) { el.classList.toggle("active", k === step); el.style.opacity = k <= step ? 1 : 0.5; });
    var act = stepList.children[step]; if (act && act.scrollIntoView && step > 0) { /* tidak memaksa scroll halaman */ }
    summaryFor(step === steps.length - 1);
  }
  function invAugHTML(s, n) {
    var Cn = s.matrix[0].length, hs = s.j, hd = s.i, pv = s.pivot;
    function frac(x) { if (x.d === 1n) return x.n.toString().replace("-", "−"); return '<span class="frac"><span>' + (x.n < 0n ? "−" : "") + (x.n < 0n ? -x.n : x.n) + "</span><span>" + x.d + "</span></span>"; }
    var out = '<span class="matrix matrix--aug" style="grid-template-columns:repeat(' + Cn + ',auto)" role="img" aria-label="matriks augmented [A dan I]">';
    s.matrix.forEach(function (r, i) { r.forEach(function (x, j) { out += '<span class="c' + (j === n ? " sep" : "") + (hs === i ? " hl-src" : "") + (hd === i ? " hl-dst" : "") + (pv && pv[0] === i && pv[1] === j ? " pivot" : "") + '">' + frac(x) + "</span>"; }); });
    return out + "</span>";
  }
  function summaryFor(last) {
    var o = outInfo; if (!o) return; var txt = "";
    if (!last) { summary.textContent = "Selesaikan langkah-langkahnya untuk melihat kesimpulan."; geoWrap.innerHTML = ""; if (mode === "spl" && ed.cols === 3 && ed.rows >= 1) drawGeo(); return; }
    if (mode === "gauss" || mode === "rref") txt = "Rank = " + o.rank + ". Kolom pivot: " + (o.pivots.length ? o.pivots.map(function (p) { return p[1] + 1; }).join(", ") : "tidak ada") + ". Nulitas (untuk " + ed.cols + " kolom) = " + (ed.cols - o.rank) + ".";
    else if (mode === "invers") txt = o.inv.invertible ? "Sisi kiri menjadi I, jadi A punya invers. A⁻¹ = " + T.matStr(o.inv.inverse).replace(/;/g, " ;") : "Sisi kiri tidak dapat menjadi I (ada baris nol), jadi A tidak memiliki invers.";
    else {
      var s = o.spl;
      if (s.type === "unik") txt = "Solusi tunggal: " + s.solution.map(function (v, i) { return "x" + (i + 1) + " = " + F.str(v); }).join(", ") + ".";
      else if (s.type === "tak-konsisten") txt = "Tak konsisten: ada baris (0 … 0 | c) dengan c ≠ 0, sehingga tidak ada solusi.";
      else { var nm = s.free.map(function (c, k) { return "t" + (k + 1); }); txt = "Tak hingga solusi, dengan " + s.free.length + " variabel bebas (" + s.free.map(function (c, k) { return "x" + (c + 1) + " = " + nm[k]; }).join(", ") + "). Satu bentuk umum: x = (" + s.particular.map(F.str).join(", ") + ")" + s.basis.map(function (b, k) { return " + " + nm[k] + "·(" + b.map(F.str).join(", ") + ")"; }).join("") + "."; }
    }
    summary.textContent = txt;
    if (mode === "spl") drawGeo(); else geoWrap.innerHTML = "";
  }
  /* Geometri untuk SPL 2 variabel: tiap persamaan satu garis */
  function drawGeo() {
    geoWrap.innerHTML = ""; var A = outInfo && outInfo.A; if (!A || ed.cols !== 3) return;
    var c = h("canvas", { role: "img", "aria-label": "Garis-garis dari persamaan SPL pada bidang xy" }); c.style.maxWidth = "420px"; c.style.width = "100%"; c.style.marginTop = "1rem";
    geoWrap.appendChild(h("p", { class: "cap", text: "Tampilan geometri: tiap persamaan adalah sebuah garis pada bidang xy." })); geoWrap.appendChild(c);
    var p = ALIN.viz.plane(c, { range: 6 }), cols = ["vec-a", "vec-b", "axis-y", "axis-z", "vec-result"];
    p.onDraw = function () {
      A.forEach(function (row, k) { var a = F.num(row[0]), b = F.num(row[1]), cc = F.num(row[2]); if (a === 0 && b === 0) return; if (Math.abs(b) > 1e-9) p.line(-8, (cc + 8 * a) / b, 8, (cc - 8 * a) / b, cols[k % cols.length], 2.5); else p.line(cc / a, -8, cc / a, 8, cols[k % cols.length], 2.5); });
      if (outInfo.spl.type === "unik") p.dot(F.num(outInfo.spl.solution[0]), F.num(outInfo.spl.solution[1]), 6, "accent");
    };
    p.invalidate();
  }
  recalc();
})();
