/* bank-util.js — pembantu penulisan bank soal. Muat setelah linalg.js dan sebelum bank-NN.js. */
(function () {
  "use strict";
  var ALIN = (window.ALIN = window.ALIN || { bank: {} }), la = ALIN.la, F = la.F, M = la.M;
  function pm(A) { return "\\begin{pmatrix}" + A.map(function (r) { return r.map(function (x) { return typeof x === "object" ? F.tex(x) : x; }).join("&"); }).join("\\\\") + "\\end{pmatrix}"; }
  function vm(v) { return "\\begin{pmatrix}" + v.join("\\\\") + "\\end{pmatrix}"; }
  function Q(id, level, type, modul, anchor, label, o) {
    var q = { id: id, level: level, type: type, ref: { modul: modul, anchor: anchor, label: label } };
    Object.keys(o).forEach(function (k) { q[k] = o[k]; }); return q;
  }
  function mstr(A) { return A.map(function (r) { return r.map(function (x) { return F.str(x); }); }); }
  function rmat(r, R, C, lo, hi) { var A = []; for (var i = 0; i < R; i++) { A.push([]); for (var j = 0; j < C; j++) A[i].push(r.int(lo, hi)); } return A; }
  ALIN.bu = { pm: pm, vm: vm, Q: Q, mstr: mstr, rmat: rmat, tf: ["Benar", "Salah"] };
})();
