/* tooltips.js — <span class="term" data-term="kunci"> → tooltip dari ALIN.meta.glossary */
(function () {
  "use strict";
  var ALIN = (window.ALIN = window.ALIN || { bank: {} });
  document.addEventListener("DOMContentLoaded", function () {
    var g = (ALIN.meta && ALIN.meta.glossary) || {};
    [].forEach.call(document.querySelectorAll(".term[data-term]"), function (el) {
      var d = g[el.getAttribute("data-term")]; if (!d) return;
      el.setAttribute("tabindex", "0");
      var tip = document.createElement("span"); tip.className = "tip"; tip.setAttribute("role", "tooltip"); tip.textContent = d;
      el.appendChild(tip);
      el.addEventListener("click", function () { el.classList.toggle("show"); });
      el.addEventListener("keydown", function (e) { if (e.key === "Escape") el.classList.remove("show"); });
    });
  });
})();
