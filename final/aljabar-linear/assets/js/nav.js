/* nav.js — menu mobile, bar progres bacaan, TOC aktif, catat "lanjutkan belajar" */
(function () {
  "use strict";
  var ALIN = (window.ALIN = window.ALIN || { bank: {} });
  /* Tautan #anchor aman dari <base> yang disuntikkan portal */
  document.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest('a[href^="#"]'); if (!a) return;
    var id = decodeURIComponent(a.getAttribute("href").slice(1)); if (!id) return;
    var t = document.getElementById(id); if (!t) return; e.preventDefault();
    t.scrollIntoView({ behavior: "smooth", block: "start" });
    try { history.replaceState(null, "", location.pathname + location.search + "#" + id); } catch (x) {}
    if (t.setAttribute) { t.setAttribute("tabindex", "-1"); t.focus({ preventScroll: true }); }
  });
  /* Tombol "Kembali ke Motif": hanya muncul saat situs dibuka lewat portal (jalur /api/modules/...). */
  var MOTIF_URL = "https://modul-interaktif-two.vercel.app/";
  function motifLink(cls, text) {
    var a = document.createElement("a"); a.className = cls; a.href = MOTIF_URL; a.target = "_top"; a.rel = "noopener";
    a.textContent = text; a.setAttribute("data-motif", "1"); return a;
  }
  function addMotifButtons() {
    if (!/\/api\/modules\//.test(location.pathname) || document.querySelector("[data-motif]")) return;
    var links = document.querySelector(".nav-links"); if (links) links.insertBefore(motifLink("motif-back", "\u2190 Kembali ke Motif"), links.firstChild);
    var mid = document.querySelector(".actionbar .mid"); if (mid) mid.insertBefore(motifLink("btn btn--ghost", "Kembali ke Motif"), mid.firstChild);
    var exit = document.querySelector(".actionbar .exit-s"); if (exit && exit.parentNode) exit.parentNode.insertBefore(motifLink("btn btn--ghost exit-s motif-s", "Motif"), exit);
    var f = document.querySelector(".site-footer .wrap, .site-footer"); if (f) { var p = document.createElement("p"); p.className = "cap"; p.appendChild(motifLink("motif-back", "\u2190 Kembali ke Motif")); f.appendChild(p); }
  }
  document.addEventListener("DOMContentLoaded", function () {
    addMotifButtons();
    var mb = document.querySelector(".menu-btn"), links = document.querySelector(".nav-links");
    if (mb && links) {
      mb.addEventListener("click", function () { var o = links.classList.toggle("open"); mb.setAttribute("aria-expanded", o ? "true" : "false"); });
      links.addEventListener("click", function (e) { if (e.target.tagName === "A") { links.classList.remove("open"); mb.setAttribute("aria-expanded", "false"); } });
      document.addEventListener("keydown", function (e) { if (e.key === "Escape") { links.classList.remove("open"); mb.setAttribute("aria-expanded", "false"); } });
    }
    var reading = document.querySelector(".reading[data-modul]");
    if (reading) {
      var n = +reading.getAttribute("data-modul");
      var bar = document.querySelector(".read-bar > i");
      var secs = [].slice.call(reading.querySelectorAll("section[id]"));
      var tocLinks = [].slice.call(document.querySelectorAll(".toc a"));
      var seen = {}; var cur = secs.length ? secs[0].id : "";
      function onScroll() {
        var h = document.documentElement, max = h.scrollHeight - h.clientHeight, pct = max > 0 ? (h.scrollTop / max) * 100 : 100;
        if (bar) bar.style.width = pct + "%";
        ALIN.store.setRead(n, pct);
      }
      var io = "IntersectionObserver" in window ? new IntersectionObserver(function (es) {
        es.forEach(function (e) { if (e.isIntersecting) { seen[e.target.id] = 1; cur = e.target.id; tocLinks.forEach(function (a) { a.classList.toggle("on", a.getAttribute("href") === "#" + cur); }); ALIN.store.setLast({ type: "modul", id: n, anchor: cur }); } });
      }, { rootMargin: "-30% 0px -60% 0px" }) : null;
      if (io) secs.forEach(function (s) { io.observe(s); });
      window.addEventListener("scroll", onScroll, { passive: true }); onScroll();
      ALIN.store.setLast({ type: "modul", id: n, anchor: cur });
    }
  });
})();