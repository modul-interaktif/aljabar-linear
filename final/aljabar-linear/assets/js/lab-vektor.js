/* lab-vektor.js — Penjelajah Vektor (L2): R² dan R³ */
(function () {
  "use strict";
  var ALIN = window.ALIN, la = ALIN.la, F = la.F, V = la.V, L = ALIN.lab, h = L.h, fmt = L.fmt;
  var stage = document.getElementById("lab-stage"), ctrl = document.getElementById("lab-controls");
  var tabs = h("div", { class: "tabs", role: "tablist", "aria-label": "Ruang" }), b2 = h("button", { role: "tab", type: "button", text: "R² (bidang)", "aria-selected": "true" }), b3 = h("button", { role: "tab", type: "button", text: "R³ (ruang)", "aria-selected": "false" });
  tabs.appendChild(b2); tabs.appendChild(b3); stage.appendChild(tabs);
  var p2 = h("div"), p3 = h("div", { style: "display:none" }); stage.appendChild(p2); stage.appendChild(p3);

  /* ---------- R² ---------- */
  var c2 = h("canvas", { role: "img", "aria-label": "Bidang dengan dua vektor yang dapat diseret" }), pl;
  var read2 = h("div", { class: "pembacaan", "aria-live": "polite" });
  var opts = { sum: false, diff: false, scale: false, proj: true }, k = 1, snap = ALIN.store ? ALIN.store.prefs().snap : true;
  p2.appendChild(c2); p2.appendChild(read2);
  p2.appendChild(h("p", { class: "cap", text: "Seret ujung vektor, atau fokus pada kanvas lalu tekan panah (Shift untuk langkah besar). Enter berpindah antar-vektor." }));
  pl = ALIN.viz.plane(c2, { range: 6, snap: snap, snapStep: 0.5 });
  var qu = L.parseMat(L.qs("u")), qv = L.parseMat(L.qs("v"));
  pl.handles = [{ x: qu ? F.num(F.parse(qu[0][0])) : 3, y: qu ? F.num(F.parse(qu[0][1])) : 1, color: "vec-a" }, { x: qv ? F.num(F.parse(qv[0][0])) : 1, y: qv ? F.num(F.parse(qv[0][1])) : 3, color: "vec-b" }];
  pl.onDraw = function () {
    var u = pl.handles[0], v = pl.handles[1];
    if (opts.proj) { var d = v.x * v.x + v.y * v.y; if (d > 0) { var c = (u.x * v.x + u.y * v.y) / d, px = c * v.x, py = c * v.y; pl.line(u.x, u.y, px, py, "text-muted", 1.5, [5, 4]); pl.arrow(0, 0, px, py, "accent", "proy", 2.5); } }
    if (opts.sum) { pl.line(u.x, u.y, u.x + v.x, u.y + v.y, "vec-b", 1.2, [4, 4]); pl.line(v.x, v.y, u.x + v.x, u.y + v.y, "vec-a", 1.2, [4, 4]); pl.arrow(0, 0, u.x + v.x, u.y + v.y, "vec-result", "u+v", 3); }
    if (opts.diff) pl.arrow(v.x, v.y, u.x, u.y, "vec-result", "u−v", 2.5, [6, 4]);
    if (opts.scale) pl.arrow(0, 0, k * u.x, k * u.y, "axis-z", k + "u", 2.5, [2, 4]);
    pl.arrow(0, 0, u.x, u.y, "vec-a", "u", 3); pl.arrow(0, 0, v.x, v.y, "vec-b", "v", 3);
  };
  function upd2() {
    var u = pl.handles[0], v = pl.handles[1], d = u.x * v.x + u.y * v.y, nu = Math.hypot(u.x, u.y), nv = Math.hypot(v.x, v.y), ang = nu * nv === 0 ? null : Math.acos(Math.max(-1, Math.min(1, d / (nu * nv)))) * 180 / Math.PI;
    var dd = v.x * v.x + v.y * v.y, c = dd ? d / dd : 0;
    read2.innerHTML = "u = (" + fmt(u.x) + ", " + fmt(u.y) + "), v = (" + fmt(v.x) + ", " + fmt(v.y) + ")<br>‖u‖ = " + fmt(nu) + ", ‖v‖ = " + fmt(nv) + "<br>u·v = " + fmt(d) + ", sudut " + (ang === null ? "tak terdefinisi" : "≈ " + fmt(ang) + "°") + (Math.abs(d) < 1e-9 ? " (tegak lurus)" : "") + "<br>proy<sub>v</sub>u = (" + fmt(c * v.x) + ", " + fmt(c * v.y) + ")";
    pl.invalidate();
  }
  pl.onchange = upd2;
  function tog(key, label, on) { var l = h("label", { class: "switch" }, [h("input", { type: "checkbox", checked: on ? "checked" : null }), label]); l.querySelector("input").addEventListener("change", function (e) { opts[key] = e.target.checked; pl.invalidate(); }); return l; }
  var kr = h("input", { type: "range", min: -3, max: 3, step: 0.5, value: 1, "aria-label": "Skalar k" }), kl = h("span", { text: "k = 1" });
  kr.addEventListener("input", function () { k = +kr.value; kl.textContent = "k = " + fmt(k); pl.invalidate(); });
  var snapSw = h("label", { class: "switch" }, [h("input", { type: "checkbox", checked: snap ? "checked" : null }), "Tempel ke kisi 0,5"]);
  snapSw.querySelector("input").addEventListener("change", function (e) { pl.snap = e.target.checked; if (ALIN.store) ALIN.store.setPref("snap", e.target.checked); });
  var g2 = L.group("Tampilan R²", [tog("proj", "Proyeksi u pada v", true), tog("sum", "u + v", false), tog("diff", "u − v", false), tog("scale", "k · u", false), h("label", { class: "fld" }, [kl, kr]), snapSw]);
  upd2();

  /* ---------- R³ ---------- */
  var c3 = h("canvas", { role: "img", "aria-label": "Ruang tiga dimensi dengan vektor u, v, dan hasil cross product; seret untuk memutar" }); var read3 = h("div", { class: "pembacaan", "aria-live": "polite" });
  p3.appendChild(c3); p3.appendChild(read3); p3.appendChild(h("p", { class: "cap", text: "Seret kanvas untuk memutar pandangan, atau gunakan tombol panah saat kanvas terfokus." }));
  var u3 = [2, 0, 0], v3 = [0, 2, 1], v3d = L.view3d(c3, { range: 4 }), ins3 = [];
  var grid3 = h("div", { class: "ctrls" });
  function mkV(name, arr) { ["x", "y", "z"].forEach(function (a, i) { var inp = h("input", { type: "text", inputmode: "decimal", class: "cell", value: String(arr[i]), "aria-label": name + " komponen " + a }); inp.addEventListener("input", upd3); ins3.push(inp); grid3.appendChild(h("label", { class: "fld" }, [name + "ₓᵧᵣ".charAt(0) + "." + a, inp])); }); }
  mkV("u", u3); mkV("v", v3);
  function vec3(off) { var o = []; for (var i = 0; i < 3; i++) { var f = F.parse(ins3[off + i].value); ins3[off + i].classList.toggle("bad", !f); if (!f) return null; o.push(f); } return o; }
  var curU = [2, 0, 0], curV = [0, 2, 1];
  function upd3() {
    var a = vec3(0), b = vec3(3); if (!a || !b) { read3.textContent = "Isi komponen dengan bilangan atau pecahan."; return; }
    curU = a.map(F.num); curV = b.map(F.num); var cr = V.cross(a, b), area2 = V.norm2(cr), area = Math.sqrt(F.num(area2)), d = V.dot(a, b);
    read3.innerHTML = "u × v = (" + cr.map(F.str).join(", ") + ")<br>‖u × v‖ = " + (Number.isInteger(Math.sqrt(F.num(area2))) ? area : "√" + F.str(area2) + " ≈ " + fmt(area, 3)) + " = luas jajar genjang<br>u·v = " + F.str(d) + ", (u × v)·u = " + F.str(V.dot(cr, a)) + ", (u × v)·v = " + F.str(V.dot(cr, b));
    v3d.invalidate();
  }
  v3d.draw = function () {
    var cr = V.cross(curU.map(F.of), curV.map(F.of)).map(F.num), s = Math.max(1, Math.hypot(cr[0], cr[1], cr[2]) / 3);
    var cs = [cr[0] / s, cr[1] / s, cr[2] / s], u = curU, v = curV, w = [u[0] + v[0], u[1] + v[1], u[2] + v[2]];
    v3d.poly([[0, 0, 0], u, w, v], "accent", "accent-text", 0.25);
    v3d.arrow([0, 0, 0], u, "vec-a", "u", 3); v3d.arrow([0, 0, 0], v, "vec-b", "v", 3); v3d.arrow([0, 0, 0], cs, "vec-result", "u×v", 3, [6, 4]);
  };
  var presets3 = L.presetRow([["i × j", [["1", "0", "0"], ["0", "1", "0"]]], ["Contoh bab", [["1", "2", "3"], ["4", "5", "6"]]], ["Sejajar", [["1", "2", "3"], ["2", "4", "6"]]]], function (m) { m[0].concat(m[1]).forEach(function (x, i) { ins3[i].value = x; }); upd3(); });
  var g3 = L.group("Vektor R³", [grid3, presets3]); upd3();
  var presets2 = L.presetRow([["Tegak lurus", [3, 1, -1, 3]], ["Searah", [2, 1, 4, 2]], ["Berlawanan", [2, 1, -3, -1.5]], ["Sudut 45°", [4, 0, 3, 3]]], function (m) { pl.handles[0].x = m[0]; pl.handles[0].y = m[1]; pl.handles[1].x = m[2]; pl.handles[1].y = m[3]; upd2(); });
  g2.appendChild(presets2);
  ctrl.appendChild(g2); ctrl.appendChild(g3); g3.style.display = "none";
  function sw(n) { var two = n === 2; p2.style.display = two ? "" : "none"; p3.style.display = two ? "none" : ""; g2.style.display = two ? "" : "none"; g3.style.display = two ? "none" : ""; b2.setAttribute("aria-selected", two); b3.setAttribute("aria-selected", !two); if (two) pl.resize(); else { v3d.invalidate(); } L.putQS({ ruang: two ? "" : "3" }); }
  b2.onclick = function () { sw(2); }; b3.onclick = function () { sw(3); }; if (L.qs("ruang") === "3") sw(3);
})();
