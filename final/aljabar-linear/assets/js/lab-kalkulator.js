/* lab-kalkulator.js — Kalkulator Matriks (L6) */
(function () {
  "use strict";
  var ALIN = window.ALIN, la = ALIN.la, F = la.F, M = la.M, T = la.T, L = ALIN.lab, h = L.h;
  var stage = document.getElementById("lab-stage"), ctrl = document.getElementById("lab-controls");
  var A0 = L.parseMat(L.qs("A")) || [["1", "2"], ["3", "4"]], B0 = L.parseMat(L.qs("B")) || [["0", "1"], ["1", "0"]];
  var edA = L.matEditor(A0.length, A0[0].length, A0, "A", calc), edB = L.matEditor(B0.length, B0[0].length, B0, "B", calc);
  var ops = [["add", "A + B"], ["sub", "A − B"], ["mul", "A × B"], ["scale", "k · A"], ["tr", "Transpos Aᵀ"], ["det", "Determinan A"], ["adj", "Adjoin A"], ["inv", "Invers A"], ["rank", "Rank dan nulitas A"], ["rref", "RREF A"], ["null", "Basis ruang nol A"], ["col", "Basis ruang kolom A"], ["eigen", "Nilai dan vektor eigen A"], ["pow", "Pangkat Aⁿ"]];
  var op = L.qs("op") || "mul"; if (!ops.some(function (o) { return o[0] === op; })) op = "mul";
  var sel = h("select", { "aria-label": "Operasi" }, ops.map(function (o) { return h("option", { value: o[0], text: o[1], selected: o[0] === op ? "selected" : null }); }));
  var kIn = h("input", { type: "text", inputmode: "decimal", class: "cell", value: "2", "aria-label": "Nilai k atau n" });
  var kLab = h("label", { class: "fld" }, ["k / n", kIn]);
  sel.addEventListener("change", function () { op = sel.value; calc(); }); kIn.addEventListener("input", calc);
  function sizer(ed, name) { return h("div", { class: "cmp-row" }, [L.sizeSelect("Baris " + name, 1, 6, ed.rows, function (v) { ed.build(v, ed.cols, ed.strs()); calc(); }), L.sizeSelect("Kolom " + name, 1, 6, ed.cols, function (v) { ed.build(ed.rows, v, ed.strs()); calc(); })]); }
  ctrl.appendChild(L.group("Operasi", [h("label", { class: "fld" }, ["Pilih", sel]), kLab]));
  ctrl.appendChild(L.group("Matriks A", [sizer(edA, "A"), edA.el]));
  ctrl.appendChild(L.group("Matriks B", [sizer(edB, "B"), edB.el]));
  var out = h("div", { "aria-live": "polite" }), stepsBox = h("div", { class: "steps" }), tex = h("pre", { class: "pembacaan", style: "white-space:pre-wrap;word-break:break-all", "aria-label": "Kode LaTeX hasil" }), copyBtn = h("button", { class: "btn btn--small", type: "button", text: "Salin LaTeX" });
  stage.appendChild(out); stage.appendChild(h("div", { class: "row", style: "margin-top:1rem" }, [copyBtn])); stage.appendChild(tex); stage.appendChild(stepsBox);
  copyBtn.onclick = function () { L.copy(tex.textContent, function () { L.toast("LaTeX disalin"); }); };
  var warnApprox = "Nilai bertanda ≈ adalah pendekatan desimal; selainnya eksak.";
  var CAP = 6;

  function say(msg) { out.innerHTML = '<div class="qfeed no"><b>' + msg + "</b></div>"; tex.textContent = ""; stepsBox.innerHTML = ""; }
  function result(label, html, texStr) { out.innerHTML = '<p class="cap">' + label + "</p>" + '<div class="matrix-wrap">' + html + "</div>"; tex.textContent = texStr || ""; }
  function showSteps(steps, aug) {
    stepsBox.innerHTML = ""; if (!steps || steps.length < 2) return;
    stepsBox.appendChild(h("h3", { text: "Langkah", style: "font-size:1rem;margin-top:1rem" }));
    steps.forEach(function (s, k) { var el = h("div", { class: "step active" }, [h("span", { class: "no", text: String(k) }), h("span", { class: "op", text: s.type === "start" ? "Matriks awal" : s.text }), h("p", { class: "why", html: T.matHTML(s.matrix, { aug: aug, hlDst: s.i }) })]); stepsBox.appendChild(el); });
  }
  function num(x) { return F.num(x); }
  function calc() {
    var A = edA.read(), B = edB.read(), kv = F.parse(kIn.value); stepsBox.innerHTML = "";
    L.putQS({ A: L.matStr(edA.strs()), B: L.matStr(edB.strs()), op: op });
    kLab.style.display = op === "scale" || op === "pow" ? "" : "none";
    var needB = op === "add" || op === "sub" || op === "mul";
    if (!A) return say("Matriks A memiliki sel yang bukan bilangan atau pecahan.");
    if (needB && !B) return say("Matriks B memiliki sel yang bukan bilangan atau pecahan.");
    var R = A.length, Cc = A[0].length, sq = R === Cc;
    try {
      if (op === "add" || op === "sub") { if (B.length !== R || B[0].length !== Cc) return say("Ordo A dan B harus sama untuk " + (op === "add" ? "penjumlahan" : "pengurangan") + "."); var S = op === "add" ? M.add(A, B) : M.sub(A, B); return result("Hasil", T.matHTML(S), T.matTeX(A) + (op === "add" ? "+" : "-") + T.matTeX(B) + "=" + T.matTeX(S)); }
      if (op === "mul") { if (Cc !== B.length) return say("Banyak kolom A (" + Cc + ") harus sama dengan banyak baris B (" + B.length + ")."); var P = M.mul(A, B); return result("A × B, ordo " + P.length + " × " + P[0].length, T.matHTML(P), T.matTeX(A) + T.matTeX(B) + "=" + T.matTeX(P)); }
      if (op === "scale") { if (!kv) return say("Nilai k harus bilangan atau pecahan."); var K = M.scale(kv, A); return result("k · A dengan k = " + F.str(kv), T.matHTML(K), F.tex(kv) + T.matTeX(A) + "=" + T.matTeX(K)); }
      if (op === "tr") { var Tt = M.transpose(A); return result("Transpos, ordo " + Tt.length + " × " + Tt[0].length, T.matHTML(Tt), T.matTeX(A) + "^{T}=" + T.matTeX(Tt)); }
      if (op === "rref") { var rr = M.rref(A); result("RREF, rank = " + rr.rank, T.matHTML(rr.result), T.matTeX(rr.result)); return showSteps(rr.steps, false); }
      if (op === "rank") { var r2 = M.rref(A, { mode: "gauss" }); return result("Rank = " + r2.rank + ", nulitas = " + (Cc - r2.rank) + ", kolom pivot: " + (r2.pivots.map(function (p) { return p[1] + 1; }).join(", ") || "tidak ada"), T.matHTML(r2.result), "\\operatorname{rank}A=" + r2.rank + ",\\ \\operatorname{nulitas}A=" + (Cc - r2.rank)); }
      if (op === "null") { var ns = M.nullspace(A); if (!ns.length) return result("Ruang nol hanya {0}; nulitas 0.", "", "\\operatorname{Null}A=\\{\\mathbf{0}\\}"); return result("Basis ruang nol (nulitas " + ns.length + ")", ns.map(function (v) { return T.matHTML(v.map(function (x) { return [x]; })); }).join(" &nbsp; "), "\\left\\{" + ns.map(T.vecTeX).join(",") + "\\right\\}"); }
      if (op === "col") { var cb = M.columnSpaceBasis(A); if (!cb.length) return result("Ruang kolom hanya {0}.", "", ""); return result("Basis ruang kolom (rank " + cb.length + "), diambil dari kolom A asli", cb.map(function (v) { return T.matHTML(v.map(function (x) { return [x]; })); }).join(" &nbsp; "), "\\left\\{" + cb.map(T.vecTeX).join(",") + "\\right\\}"); }
      if (!sq) return say("Operasi ini membutuhkan matriks A persegi.");
      if (op === "det") { var d = M.det(A); out.innerHTML = '<p class="cap">Determinan</p><p style="font:600 1.6rem var(--font-mono)">det A = ' + F.str(d) + "</p>" + (F.isZero(d) ? "<p>Determinan nol: A tidak memiliki invers.</p>" : ""); tex.textContent = "\\det" + T.matTeX(A) + "=" + F.tex(d); return; }
      if (op === "adj") { var ad = M.adjoint(A); return result("Adjoin (transpos matriks kofaktor)", T.matHTML(ad), "\\operatorname{adj}" + T.matTeX(A) + "=" + T.matTeX(ad)); }
      if (op === "inv") { var iv = M.inverse(A); if (!iv.invertible) { say("Matriks tidak memiliki invers (determinan = 0)."); return showSteps(iv.steps, true); } result("Invers A", T.matHTML(iv.inverse), T.matTeX(A) + "^{-1}=" + T.matTeX(iv.inverse)); return showSteps(iv.steps, true); }
      if (op === "pow") { if (!kv || kv.d !== 1n || kv.n < 0n || kv.n > 30n) return say("Pangkat n harus bilangan bulat 0–30."); var pw = M.pow(A, Number(kv.n)); return result("A^" + kv.n, T.matHTML(pw), T.matTeX(A) + "^{" + kv.n + "}=" + T.matTeX(pw)); }
      if (op === "eigen") return eigen(A);
    } catch (e) { say("Terjadi kesalahan: " + e.message); }
  }
  function vecs(A, lam) { return M.eigenvectors(A, lam); }
  function eigen(A) {
    var n = A.length, html = "", texs = "";
    if (n === 1) { out.innerHTML = '<p class="cap">Nilai eigen</p><p>λ = ' + F.str(A[0][0]) + ", vektor eigen (1)."; tex.textContent = "\\lambda=" + F.tex(A[0][0]); return; }
    if (n > 3) return say("Nilai eigen tersedia untuk matriks 1×1, 2×2, dan 3×3.");
    var cp = M.charPoly(A);
    var pt = "p(\\lambda)=" + cp.map(function (c, i) { return (F.sign(c) < 0 ? "-" : (i ? "+" : "")) + (F.isOne(F.abs(c)) && i < n ? "" : F.tex(F.abs(c))) + (i < n ? "\\lambda" + (n - i > 1 ? "^{" + (n - i) + "}" : "") : ""); }).join("") + "=0";
    html += '<p class="cap">Persamaan karakteristik</p><p style="font-family:var(--font-mono)">' + cp.map(function (c, i) { return "(" + F.str(c) + ")λ^" + (n - i); }).join(" + ") + " = 0</p>"; texs = pt;
    var lams = [];
    if (n === 2) {
      var e = M.eigen2(A);
      if (e.kind === "kompleks") { html += "<p>Diskriminan = " + F.str(e.disc) + " &lt; 0: tidak ada nilai eigen real (nilai eigen kompleks).</p>"; out.innerHTML = html; tex.textContent = texs; return; }
      if (e.kind === "akar") {
        html += "<p>Nilai eigen berbentuk akar: λ = (" + F.str(e.tr) + " ± √" + (e.disc.d === 1n ? e.disc.n : "(" + e.disc.n + "/" + e.disc.d + ")") + ")/2 ≈ " + fmt3(e.approx[0]) + " dan " + fmt3(e.approx[1]) + ".</p><p class=\"cap\">" + warnApprox + " Vektor eigen tidak rasional sehingga tidak ditampilkan eksak.</p>";
        out.innerHTML = html; tex.textContent = texs + ",\\quad \\lambda=" + e.tex[0] + ",\\ " + e.tex[1]; return;
      }
      lams = e.kind === "kembar" ? [e.roots[0]] : e.roots;
    } else { lams = M.rationalRoots(cp); if (!lams.length) { html += "<p>Tidak ada akar rasional. Pendekatan desimal untuk polinom derajat 3 tidak dihitung di sini.</p>"; out.innerHTML = html; tex.textContent = texs; return; } }
    html += "<p>Nilai eigen rasional: " + lams.map(F.str).join(", ") + (n === 3 && lams.length < 3 ? " (sisa akar tidak rasional atau kompleks; tidak ditampilkan eksak)" : "") + ".</p>";
    lams.forEach(function (lm) { var vs = vecs(A, lm); html += "<p><strong>λ = " + F.str(lm) + "</strong>, dimensi ruang eigen " + vs.length + ":</p><div class=\"matrix-wrap\">" + vs.map(function (v) { return T.matHTML(v.map(function (x) { return [x]; })); }).join(" &nbsp; ") + "</div>"; texs += ",\\quad \\lambda=" + F.tex(lm); });
    var total = lams.reduce(function (s, lm) { return s + vecs(A, lm).length; }, 0);
    html += "<p>" + (total === n ? "Ada " + n + " vektor eigen bebas linear, jadi A dapat didiagonalisasi." : "Vektor eigen bebas linear yang ditemukan: " + total + " (kurang dari " + n + ")" + (lams.length === n || n === 2 ? ", jadi A tidak dapat didiagonalisasi." : ".")) + "</p>";
    out.innerHTML = html; tex.textContent = texs;
  }
  function fmt3(x) { return (Math.round(x * 1000) / 1000).toString().replace("-", "−").replace(".", ","); }
  calc();
})();
