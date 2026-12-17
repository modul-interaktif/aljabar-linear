/* home.js — status kartu modul, "lanjutkan belajar", hero widget, ringkasan latihan, reset progres */
(function () {
  "use strict";
  var ALIN = window.ALIN, S = ALIN.store;
  function h(tag, a, k) { var e = document.createElement(tag); a = a || {}; Object.keys(a).forEach(function (n) { if (a[n] === null || a[n] === undefined) return; if (n === "html") e.innerHTML = a[n]; else if (n === "text") e.textContent = a[n]; else if (n.slice(0, 2) === "on") e.addEventListener(n.slice(2), a[n]); else e.setAttribute(n, a[n]); }); (k || []).forEach(function (c) { if (c) e.appendChild(typeof c === "string" ? document.createTextNode(c) : c); }); return e; }
  var LBL = { belum: "Belum dibaca", sedang: "Sedang", selesai: "Selesai" };
  function ring(pct) { var r = 10, c = 2 * Math.PI * r; return '<svg class="ring" viewBox="0 0 26 26" aria-hidden="true"><circle class="bg" cx="13" cy="13" r="' + r + '"/><circle class="fg" cx="13" cy="13" r="' + r + '" stroke-dasharray="' + c.toFixed(1) + '" stroke-dashoffset="' + (c * (1 - pct / 100)).toFixed(1) + '"/></svg>'; }
  function decorate() {
    [].forEach.call(document.querySelectorAll("[data-modul]"), function (el) {
      if (el.classList.contains("reading")) return; var n = +el.getAttribute("data-modul"), st = S.status(n), pct = S.read(n), box = el.querySelector("[data-status]");
      if (box) box.innerHTML = '<span class="chip chip--' + st + '">' + LBL[st] + "</span>" + (pct ? ring(pct) : "");
    });
    [].forEach.call(document.querySelectorAll("[data-skor]"), function (el) { var n = +el.getAttribute("data-skor"), q = S.quiz(n), tot = (ALIN.bank[n] || []).length; el.textContent = q.best ? "Skor terbaik: " + q.best + " dari " + (q.total || tot) : "Belum dicoba"; });
    [].forEach.call(document.querySelectorAll("[data-salah]"), function (el) { var n = +el.getAttribute("data-salah"), w = S.quiz(n).wrong.length; if (!w) { el.setAttribute("aria-disabled", "true"); el.removeAttribute("href"); el.title = "Belum ada soal yang salah"; } else el.textContent = "Ulangi yang salah (" + w + ")"; });
  }
  function lanjut() {
    var box = document.getElementById("lanjut"); if (!box) return; var l = S.last(); if (!l) return; var meta = ALIN.meta.modul[l.id]; if (!meta) return;
    var href = l.type === "latihan" ? "latihan/sesi/index.html?m=" + l.id : "materi/modul-" + ("0" + l.id).slice(-2) + "/index.html" + (l.anchor ? "#" + l.anchor : "");
    box.style.display = ""; box.innerHTML = '<span class="margin-note">Lanjutkan belajar</span><div class="row" style="justify-content:space-between"><div><strong>' + (l.type === "latihan" ? "Latihan " : "Modul ") + l.id + " · " + meta.judul + '</strong></div><a class="btn btn--primary" href="' + href + '">Lanjutkan</a></div>';
  }
  /* hero: seret vektor, matriks rotasi-skala ikut berubah */
  function hero() {
    var host = document.getElementById("hero-widget"); if (!host || !ALIN.viz || host.querySelector("canvas")) return;
    var cv = h("canvas", { role: "img", "aria-label": "Kisi koordinat dengan satu vektor yang dapat diseret; matriks di samping ikut berubah" }), mat = h("div", { class: "pembacaan", "aria-live": "polite", style: "display:flex;align-items:center;gap:1rem;flex-wrap:wrap" });
    host.appendChild(cv); host.appendChild(mat);
    var p = ALIN.viz.plane(cv, { range: 4, snap: true, snapStep: 0.5 }); p.handles = [{ x: 2, y: 1, color: "accent" }];
    p.onDraw = function () { var x = p.handles[0].x, y = p.handles[0].y; p.polygon([[0, 0], [x, y], [x - y, x + y], [-y, x]], "accent", "accent-text", 0.22); p.arrow(0, 0, x, y, "axis-x", "", 3); p.arrow(0, 0, -y, x, "axis-y", "", 3); p.polygon([[0, 0], [1, 0], [1, 1], [0, 1]], null, "text-muted", 0); };
    function upd() { var x = p.handles[0].x, y = p.handles[0].y; mat.innerHTML = "<span class=\"cap\">A =</span>" + ALIN.la.T.matHTML(ALIN.la.M.from([[x, -y], [y, x]])) + "<span class=\"cap\">det A = " + String(x * x + y * y).replace(".", ",") + "</span><span class=\"cap\">‖v‖ ≈ " + Math.hypot(x, y).toFixed(2).replace(".", ",") + "</span>"; p.invalidate(); }
    p.onchange = upd; upd();
  }
  function reset() {
    var b = document.getElementById("reset-box"); if (!b) return; var step = 0, btn = h("button", { type: "button", class: "btn btn--danger btn--small", text: "Reset progres" }), msg = h("span", { class: "cap", "aria-live": "polite" });
    btn.onclick = function () { if (!step) { step = 1; btn.textContent = "Ya, hapus semua progres"; msg.textContent = "Ini menghapus progres bacaan, skor, dan riwayat soal salah di perangkat ini."; setTimeout(function () { step = 0; btn.textContent = "Reset progres"; msg.textContent = ""; }, 6000); } else { S.resetAll(); step = 0; btn.textContent = "Reset progres"; msg.textContent = "Progres dihapus."; decorate(); } };
    b.appendChild(btn); b.appendChild(msg);
  }
  document.addEventListener("DOMContentLoaded", function () { decorate(); lanjut(); reset(); });
  document.addEventListener("DOMContentLoaded", hero);
})();