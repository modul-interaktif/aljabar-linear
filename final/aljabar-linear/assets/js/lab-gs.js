/* lab-gs.js — Bengkel Gram-Schmidt (L5) */
(function () {
  "use strict";
  var ALIN = window.ALIN, la = ALIN.la, F = la.F, M = la.M, V = la.V, T = la.T, L = ALIN.lab, h = L.h, fmt = L.fmt;
  var stage = document.getElementById("lab-stage"), ctrl = document.getElementById("lab-controls");
  var init = L.parseMat(L.qs("V")) || [["1", "1", "0"], ["1", "0", "1"]], nv = init.length, ins = [], cur = 0, res = null;
  var cv = h("canvas", { role: "img", "aria-label": "Ruang tiga dimensi dengan vektor asal, proyeksi, dan hasil Gram-Schmidt; seret untuk memutar" }), v3 = L.view3d(cv, { range: 3.5 });
  var stepper = h("div", { class: "stepper", role: "tablist", "aria-label": "Langkah Gram-Schmidt" }), read = h("div", { class: "pembacaan", "aria-live": "polite" }), steps = h("div", { class: "steps" }), anim = h("div", { class: "solver-ctrl" });
  stage.appendChild(stepper); stage.appendChild(cv); stage.appendChild(read);
  stage.appendChild(h("p", { class: "cap", text: "Seret kanvas untuk memutar pandangan. Warna: v (vektor asal), u (hasil ortogonal), garis putus = proyeksi yang dikurangkan." }));
  stage.appendChild(steps);
  var grid = h("div"), nSel = L.sizeSelect("Jumlah vektor", 2, 3, nv, function (v) { nv = v; build(); calc(); });
  function build() { grid.innerHTML = ""; ins = []; for (var i = 0; i < nv; i++) { var row = h("div", { class: "row", style: "margin-bottom:.4rem" }, [h("span", { class: "cap", text: "v" + (i + 1) })]); for (var j = 0; j < 3; j++) { var inp = h("input", { type: "text", inputmode: "decimal", class: "cell", value: (init[i] && init[i][j]) !== undefined ? init[i][j] : (i === j ? "1" : "0"), "aria-label": "v" + (i + 1) + " komponen " + (j + 1) }); inp.addEventListener("input", calc); ins.push(inp); row.appendChild(inp); } grid.appendChild(row); } }
  ctrl.appendChild(L.group("Vektor di R³", [nSel, grid, L.presetRow([["Contoh bab (2)", [["1", "1", "0"], ["1", "0", "1"]]], ["Contoh bab (3)", [["1", "1", "1"], ["0", "1", "1"], ["0", "0", "1"]]], ["Hampir sejajar", [["3", "1", "0"], ["2", "1", "0"]]]], function (m) { init = m; nv = m.length; nSel.querySelector("select").value = nv; build(); calc(); })]));
  function colors(k) { return ["vec-a", "vec-b", "axis-z"][k]; }
  function calc() {
    var vs = []; for (var i = 0; i < nv; i++) { var r = []; for (var j = 0; j < 3; j++) { var f = F.parse(ins[i * 3 + j].value); ins[i * 3 + j].classList.toggle("bad", !f); if (!f) { read.textContent = "Isi semua komponen dengan bilangan atau pecahan."; return; } r.push(f); } vs.push(r); }
    res = M.gramSchmidt(vs); cur = Math.min(cur, nv - 1); build2(); show(); L.putQS({ V: vs.map(function (v) { return v.map(F.str).join(","); }).join(";") });
  }
  function build2() {
    stepper.innerHTML = ""; for (var k = 0; k < nv; k++) (function (k) { stepper.appendChild(h("button", { type: "button", role: "tab", "aria-selected": k === cur ? "true" : "false", text: "u" + (k + 1), onclick: function () { cur = k; show(); [].forEach.call(stepper.children, function (b, i) { b.setAttribute("aria-selected", i === k ? "true" : "false"); }); } })); })(k);
    stepper.appendChild(h("button", { type: "button", role: "tab", "aria-selected": "false", text: "Ortonormal", onclick: function () { cur = -1; show(); [].forEach.call(stepper.children, function (b, i) { b.setAttribute("aria-selected", i === nv ? "true" : "false"); }); } }));
  }
  function num(v) { return v.map(F.num); }
  function vtxt(v) { return "(" + v.map(F.str).join(", ") + ")"; }
  function show() {
    if (!res) return; steps.innerHTML = "";
    var upto = cur === -1 ? nv - 1 : cur, txt = "";
    res.steps.forEach(function (s, k) {
      var el = h("div", { class: "step" + (k <= upto ? " active" : "") }, [h("span", { class: "no", text: "u" + (k + 1) }), h("span", { class: "op", text: "u" + (k + 1) + " = v" + (k + 1) + s.parts.map(function (p) { return " − (" + F.str(p.coef) + ")·u" + (p.j + 1); }).join("") }), h("p", { class: "why", text: (F.isZero(V.norm2(s.u)) ? "Hasilnya vektor nol: v" + (k + 1) + " bergantung linear pada vektor sebelumnya. " : "") + "= " + vtxt(s.u) })]); steps.appendChild(el); });
    if (cur === -1) { var nrm = res.us.map(function (u) { var n2 = V.norm2(u); return F.isZero(n2) ? null : { u: u, n2: n2, n: Math.sqrt(F.num(n2)) }; }); steps.appendChild(h("div", { class: "step active" }, [h("span", { class: "no", text: "e" }), h("span", { class: "op", text: "Normalisasi eₖ = uₖ / ‖uₖ‖" }), h("p", { class: "why", text: nrm.map(function (n, k) { return n ? "e" + (k + 1) + " ≈ (" + n.u.map(function (x) { return fmt(F.num(x) / n.n, 3); }).join(", ") + "), ‖u" + (k + 1) + "‖² = " + F.str(n.n2) : "u" + (k + 1) + " = 0"; }).join("; ") })])); }
    var chk = []; for (var a = 0; a <= upto; a++) for (var b = a + 1; b <= upto; b++) chk.push("u" + (a + 1) + "·u" + (b + 1) + " = " + F.str(V.dot(res.us[a], res.us[b])));
    read.textContent = (chk.length ? "Pemeriksaan ortogonalitas: " + chk.join(", ") + "." : "u1 = v1 apa adanya; belum ada yang perlu dikurangkan.");
    v3.invalidate();
  }
  v3.draw = function () {
    if (!res) return; var upto = cur === -1 ? nv - 1 : cur;
    res.steps.forEach(function (s, k) {
      if (k > upto) return; var v = num(s.v), u = num(s.u);
      v3.arrow([0, 0, 0], v, "text-muted", "v" + (k + 1), 2, [3, 4]);
      var acc = [0, 0, 0]; s.parts.forEach(function (p) { var pr = num(p.proj); v3.line(v, [v[0] - pr[0], v[1] - pr[1], v[2] - pr[2]], "text-muted", 1.2, [5, 4]); v3.arrow([0, 0, 0], pr, "accent", "", 2, [2, 3]); });
      v3.arrow([0, 0, 0], u, colors(k % 3), "u" + (k + 1), 3.2);
    });
    if (cur === -1) res.us.forEach(function (u, k) { var n2 = V.norm2(u); if (F.isZero(n2)) return; var n = Math.sqrt(F.num(n2)), e = num(u).map(function (x) { return x / n; }); v3.arrow([0, 0, 0], e, "vec-result", "e" + (k + 1), 3.2); });
  };
  build(); calc();
})();
