/* theme.js — tombol tema. Penyetelan awal dilakukan skrip kecil di <head>. */
(function () {
  "use strict";
  var ALIN = (window.ALIN = window.ALIN || { bank: {} });
  function apply(t) { document.documentElement.setAttribute("data-theme", t); document.dispatchEvent(new CustomEvent("alin:theme", { detail: t })); }
  document.addEventListener("DOMContentLoaded", function () {
    var b = document.querySelector(".theme-btn"); if (!b) return;
    function label() { var t = document.documentElement.getAttribute("data-theme"); b.setAttribute("aria-pressed", t === "light" ? "true" : "false"); b.setAttribute("aria-label", "Tema: " + (t === "light" ? "Terang" : "Gelap")); var m = document.querySelector(".theme-label"); if (m) m.textContent = "Tema: " + (t === "light" ? "Terang" : "Gelap"); }
    label();
    b.addEventListener("click", function () {
      var t = document.documentElement.getAttribute("data-theme") === "light" ? "dark" : "light";
      apply(t); if (ALIN.store) ALIN.store.set("theme", t); label();
    });
  });
})();
