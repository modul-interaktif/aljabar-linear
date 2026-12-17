/* lab-common.js — helper bersama semua lab: DOM, editor matriks, parameter URL, proyeksi 3D */
(function () {
  "use strict";
  var ALIN = (window.ALIN = window.ALIN || { bank: {} }), la = ALIN.la || {}, F = la.F, M = la.M;
  function h(tag, a, k) { var e = document.createElement(tag); a = a || {}; Object.keys(a).forEach(function (n) { if (n === "html") e.innerHTML = a[n]; else if (n === "text") e.textContent = a[n]; else if (n.slice(0, 2) === "on") e.addEventListener(n.slice(2), a[n]); else if (a[n] !== null && a[n] !== undefined) e.setAttribute(n, a[n]); }); (k || []).forEach(function (c) { if (c) e.appendChild(typeof c === "string" ? document.createTextNode(c) : c); }); return e; }
  function fmt(x, d) { d = d === undefined ? 2 : d; var p = Math.pow(10, d), v = Math.round(x * p) / p; return (Object.is(v, -0) ? 0 : v).toString().replace("-", "−").replace(".", ","); }

  /* Parameter URL: ?A=1,2;3,4 → [["1","2"],["3","4"]] */
  function parseMat(s) { if (!s) return null; var rows = s.split(";").map(function (r) { return r.split(",").map(function (x) { return x.trim(); }); }); var c = rows[0].length; if (!rows.every(function (r) { return r.length === c && r.every(function (x) { return F.parse(x) !== null; }); })) return null; return rows; }
  function qs(name) { try { var m = new RegExp("[?&]" + name + "=([^&]*)").exec(location.search); return m ? decodeURIComponent(m[1]) : null; } catch (e) { return null; } }
  function putQS(obj) {
    try { var parts = []; Object.keys(obj).forEach(function (k) { if (obj[k] !== null && obj[k] !== undefined && obj[k] !== "") parts.push(k + "=" + encodeURIComponent(obj[k]).replace(/%2C/g, ",").replace(/%3B/g, ";")); }); history.replaceState(null, "", location.pathname + (parts.length ? "?" + parts.join("&") : "") + location.hash); } catch (e) {}
  }
  function matStr(rows) { return rows.map(function (r) { return r.join(","); }).join(";"); }

  /* Editor matriks: kembalikan {el, read(), set(rows), onchange} */
  function matEditor(rows, cols, vals, label, onchange) {
    var wrap = h("div", { class: "matrix-wrap" }), g = h("div", { class: "mgrid" }), ins = [];
    var api = { el: wrap, rows: rows, cols: cols, onchange: onchange };
    api.build = function (R, C, v) {
      api.rows = R; api.cols = C; g.innerHTML = ""; ins = []; g.style.gridTemplateColumns = "repeat(" + C + ",auto)";
      for (var i = 0; i < R; i++) for (var j = 0; j < C; j++) { var val = v && v[i] && v[i][j] !== undefined ? v[i][j] : (i === j ? "1" : "0"); var inp = h("input", { type: "text", inputmode: "decimal", class: "cell", value: String(val), autocomplete: "off", "aria-label": label + " baris " + (i + 1) + " kolom " + (j + 1) }); inp.addEventListener("input", function () { if (api.onchange) api.onchange(); }); ins.push(inp); g.appendChild(inp); }
    };
    api.read = function () { var o = []; for (var i = 0; i < api.rows; i++) { o.push([]); for (var j = 0; j < api.cols; j++) { var inp = ins[i * api.cols + j], v = F.parse(inp.value); inp.classList.toggle("bad", !v); if (!v) { o = null; break; } o[i].push(v); } if (!o) break; } if (!o) { ins.forEach(function (x) { x.classList.toggle("bad", !F.parse(x.value)); }); } return o; };
    api.strs = function () { return ins.length ? Array.apply(null, Array(api.rows)).map(function (_, i) { return ins.slice(i * api.cols, (i + 1) * api.cols).map(function (x) { return x.value.trim(); }); }) : []; };
    api.set = function (v) { ins.forEach(function (inp, k) { inp.value = String(v[Math.floor(k / api.cols)][k % api.cols]); }); if (api.onchange) api.onchange(); };
    wrap.appendChild(g); api.build(rows, cols, vals); return api;
  }
  function presetRow(list, cb) { return h("div", { class: "presets" }, list.map(function (p) { return h("button", { type: "button", class: "btn btn--small", text: p[0], onclick: function () { cb(p[1], p[0]); } }); })); }
  function group(title, children) { return h("div", { class: "grp" }, [h("h3", { text: title })].concat(children)); }
  function sizeSelect(label, min, max, val, cb) { var s = h("select", { "aria-label": label }); for (var i = min; i <= max; i++) s.appendChild(h("option", { value: i, text: String(i), selected: i === val ? "selected" : null })); s.addEventListener("change", function () { cb(+s.value); }); return h("label", { class: "fld" }, [label, s]); }
  function copy(text, done) {
    function fb() { var t = h("textarea", { readonly: "readonly", style: "position:fixed;left:-999px" }); t.value = text; document.body.appendChild(t); t.select(); try { document.execCommand("copy"); } catch (e) {} document.body.removeChild(t); if (done) done(); }
    try { if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(function () { if (done) done(); }, fb); else fb(); } catch (e) { fb(); }
  }
  function toast(msg) { var t = h("div", { class: "toast", role: "status", text: msg }); document.body.appendChild(t); setTimeout(function () { if (t.parentNode) t.parentNode.removeChild(t); }, 1800); }

  /* ---- Kanvas 3D sederhana: rotasi yaw/pitch lewat seret / panah ---- */
  function view3d(canvas, o) {
    o = o || {};
    var v = { yaw: -0.7, pitch: 0.45, range: o.range || 5, draw: null, items: [] }, ctx = canvas.getContext("2d"), W = 0, H = 0, dpr = 1, raf = 0, drag = null;
    canvas.setAttribute("tabindex", "0");
    function size() { var w = canvas.clientWidth || 420; H = Math.round(w * 0.85); W = w; dpr = window.devicePixelRatio || 1; canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr); canvas.style.height = H + "px"; v.invalidate(); }
    v.P = function (x, y, z) { /* sumbu: x kanan, y dalam layar, z atas (right-handed) */
      var cy = Math.cos(v.yaw), sy = Math.sin(v.yaw), cp = Math.cos(v.pitch), sp = Math.sin(v.pitch);
      var x1 = x * cy - y * sy, y1 = x * sy + y * cy, z1 = z;
      var Y2 = y1 * cp - z1 * sp, Z2 = y1 * sp + z1 * cp, s = Math.min(W, H) / (2.2 * v.range);
      return [W / 2 + x1 * s, H / 2 - Z2 * s, Y2];
    };
    v.line = function (a, b, color, w, dash) { var p = v.P(a[0], a[1], a[2]), q = v.P(b[0], b[1], b[2]); ctx.save(); ctx.strokeStyle = ALIN.viz.col(color); ctx.lineWidth = w || 1.5; if (dash) ctx.setLineDash(dash); ctx.beginPath(); ctx.moveTo(p[0], p[1]); ctx.lineTo(q[0], q[1]); ctx.stroke(); ctx.restore(); };
    v.arrow = function (a, b, color, label, w, dash) {
      var p = v.P(a[0], a[1], a[2]), q = v.P(b[0], b[1], b[2]), dx = q[0] - p[0], dy = q[1] - p[1], L = Math.hypot(dx, dy); if (L < 1) return;
      var ux = dx / L, uy = dy / L, hs = Math.min(11, L * 0.5);
      ctx.save(); ctx.strokeStyle = ctx.fillStyle = ALIN.viz.col(color); ctx.lineWidth = w || 2.5; if (dash) ctx.setLineDash(dash);
      ctx.beginPath(); ctx.moveTo(p[0], p[1]); ctx.lineTo(q[0] - ux * hs * 0.8, q[1] - uy * hs * 0.8); ctx.stroke(); ctx.setLineDash([]);
      ctx.beginPath(); ctx.moveTo(q[0], q[1]); ctx.lineTo(q[0] - ux * hs - uy * hs * 0.45, q[1] - uy * hs + ux * hs * 0.45); ctx.lineTo(q[0] - ux * hs + uy * hs * 0.45, q[1] - uy * hs - ux * hs * 0.45); ctx.closePath(); ctx.fill();
      if (label) { ctx.font = "600 13px " + getComputedStyle(document.body).getPropertyValue("--font-mono"); ctx.fillText(label, q[0] + ux * 8 + 3, q[1] + uy * 8 - 3); } ctx.restore();
    };
    v.poly = function (pts, fill, stroke, alpha) { ctx.save(); ctx.beginPath(); pts.forEach(function (q, i) { var p = v.P(q[0], q[1], q[2]); i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]); }); ctx.closePath(); if (fill) { ctx.globalAlpha = alpha || 0.25; ctx.fillStyle = ALIN.viz.col(fill); ctx.fill(); ctx.globalAlpha = 1; } if (stroke) { ctx.strokeStyle = ALIN.viz.col(stroke); ctx.lineWidth = 1.5; ctx.stroke(); } ctx.restore(); };
    v.invalidate = function () { if (raf) return; raf = requestAnimationFrame(function () { raf = 0; v.render(); }); };
    v.render = function () {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.clearRect(0, 0, W, H); var r = v.range, C = ALIN.viz.colors();
      v.line([-r, 0, 0], [r, 0, 0], "axis-x", 1.5); v.line([0, -r, 0], [0, r, 0], "axis-y", 1.5); v.line([0, 0, -r], [0, 0, r], "axis-z", 1.5);
      ctx.fillStyle = C["axis-x"]; var p = v.P(r, 0, 0); ctx.font = "700 13px " + getComputedStyle(document.body).getPropertyValue("--font-mono"); ctx.fillText("x", p[0] + 4, p[1]);
      ctx.fillStyle = C["axis-y"]; p = v.P(0, r, 0); ctx.fillText("y", p[0] + 4, p[1]); ctx.fillStyle = C["axis-z"]; p = v.P(0, 0, r); ctx.fillText("z", p[0] + 4, p[1] - 2);
      if (v.draw) v.draw(ctx, v);
    };
    canvas.addEventListener("pointerdown", function (e) { drag = [e.clientX, e.clientY, v.yaw, v.pitch]; try { canvas.setPointerCapture(e.pointerId); } catch (x) {} e.preventDefault(); });
    canvas.addEventListener("pointermove", function (e) { if (!drag) return; v.yaw = drag[2] + (e.clientX - drag[0]) * 0.01; v.pitch = Math.max(-1.45, Math.min(1.45, drag[3] + (e.clientY - drag[1]) * 0.01)); v.invalidate(); });
    function up() { drag = null; } canvas.addEventListener("pointerup", up); canvas.addEventListener("pointercancel", up);
    canvas.addEventListener("keydown", function (e) { var d = 0.1; if (e.key === "ArrowLeft") v.yaw -= d; else if (e.key === "ArrowRight") v.yaw += d; else if (e.key === "ArrowUp") v.pitch = Math.min(1.45, v.pitch + d); else if (e.key === "ArrowDown") v.pitch = Math.max(-1.45, v.pitch - d); else return; e.preventDefault(); v.invalidate(); });
    window.addEventListener("resize", size); document.addEventListener("alin:theme", function () { setTimeout(v.invalidate, 0); }); size(); return v;
  }

  ALIN.lab = { h: h, fmt: fmt, parseMat: parseMat, qs: qs, putQS: putQS, matStr: matStr, matEditor: matEditor, presetRow: presetRow, group: group, sizeSelect: sizeSelect, copy: copy, toast: toast, view3d: view3d };
})();
