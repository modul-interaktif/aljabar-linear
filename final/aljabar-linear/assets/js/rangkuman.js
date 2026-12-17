/* rangkuman.js — cari istilah, buka/tutup semua, salin LaTeX */
(function () {
  "use strict";
  var ALIN = window.ALIN;
  document.addEventListener("DOMContentLoaded", function () {
    var blocks = [].slice.call(document.querySelectorAll(".sheet-block")), q = document.getElementById("cari"), none = document.getElementById("tak-ada");
    function filter() { var s = (q.value || "").toLowerCase().trim(), shown = 0; blocks.forEach(function (b) { var ok = !s || b.textContent.toLowerCase().indexOf(s) >= 0; b.style.display = ok ? "" : "none"; if (ok) shown++; if (s && ok) b.open = true; }); none.style.display = shown ? "none" : ""; }
    if (q) q.addEventListener("input", filter);
    var o = document.getElementById("buka"), c = document.getElementById("tutup");
    if (o) o.onclick = function () { blocks.forEach(function (b) { b.open = true; }); }; if (c) c.onclick = function () { blocks.forEach(function (b) { b.open = false; }); };
    var p = document.getElementById("cetak"); if (p) p.onclick = function () { blocks.forEach(function (b) { b.open = true; }); window.print(); };
    [].forEach.call(document.querySelectorAll("[data-tex]"), function (b) { b.addEventListener("click", function () { ALIN.lab.copy(b.getAttribute("data-tex"), function () { ALIN.lab.toast("LaTeX disalin"); }); }); });
  });
})();
