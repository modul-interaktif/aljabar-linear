/* viz2d.js — util kanvas 2D: grid, sumbu, panah, handle seret (pointer + keyboard).
   Pemakaian:
     var p = ALIN.viz.plane(canvas, { range: 5, aspect: 1, snap: true });
     p.handles = [{ x:2, y:1, color:'vec-a', label:'v', onmove:function(x,y){...} }];
     p.onDraw = function(ctx, p){ p.arrow(0,0,2,1,'vec-a','v'); };
     p.invalidate();
*/
(function () {
  "use strict";
  var ALIN = (window.ALIN = window.ALIN || { bank: {} });
  var cache = null;
  function colors() {
    if (cache) return cache;
    var cs = getComputedStyle(document.documentElement), g = function (n) { return cs.getPropertyValue("--" + n).trim(); };
    cache = {};
    ["text", "text-muted", "border", "border-strong", "grid-line", "accent", "accent-text", "axis-x", "axis-y", "axis-z", "vec-a", "vec-b", "vec-result", "ok", "err", "info", "bg-sunken", "surface", "on-accent"].forEach(function (n) { cache[n] = g(n); });
    return cache;
  }
  document.addEventListener("alin:theme", function () { cache = null; setTimeout(function () { planes.forEach(function (p) { p.invalidate(); }); }, 0); });
  var planes = [];
  function col(c) { var C = colors(); return C[c] || c; }

  function plane(canvas, o) {
    o = o || {};
    var p = {
      canvas: canvas, range: o.range || 5, aspect: o.aspect || 1, snap: o.snap || false, snapStep: o.snapStep || 0.5,
      handles: [], active: 0, onDraw: null, onchange: o.onchange || null, ticks: o.ticks !== false, showGrid: o.grid !== false, origin: o.origin || [0, 0],
      w: 0, h: 0, s: 40, ox: 0, oy: 0, dpr: 1, raf: 0, drag: -1
    };
    var ctx = canvas.getContext("2d");
    canvas.setAttribute("tabindex", "0");
    p.resize = function () {
      var w = canvas.clientWidth || canvas.parentNode.clientWidth || 400, h = Math.round(w * p.aspect);
      p.dpr = window.devicePixelRatio || 1; p.w = w; p.h = h;
      canvas.width = Math.round(w * p.dpr); canvas.height = Math.round(h * p.dpr); canvas.style.height = h + "px";
      p.s = Math.min(w, h) / (2 * p.range); p.ox = w / 2 - p.origin[0] * p.s; p.oy = h / 2 + p.origin[1] * p.s;
      p.invalidate();
    };
    p.X = function (x) { return p.ox + x * p.s; };
    p.Y = function (y) { return p.oy - y * p.s; };
    p.wx = function (px) { return (px - p.ox) / p.s; };
    p.wy = function (py) { return (p.oy - py) / p.s; };
    p.invalidate = function () { if (p.raf) return; p.raf = requestAnimationFrame(function () { p.raf = 0; p.draw(); }); };
    p.setRange = function (r) { p.range = r; p.resize(); };

    p.line = function (x1, y1, x2, y2, c, w, dash) { ctx.save(); ctx.strokeStyle = col(c); ctx.lineWidth = w || 1.5; if (dash) ctx.setLineDash(dash); ctx.beginPath(); ctx.moveTo(p.X(x1), p.Y(y1)); ctx.lineTo(p.X(x2), p.Y(y2)); ctx.stroke(); ctx.restore(); };
    p.arrow = function (x1, y1, x2, y2, c, label, w, dash) {
      var X1 = p.X(x1), Y1 = p.Y(y1), X2 = p.X(x2), Y2 = p.Y(y2), dx = X2 - X1, dy = Y2 - Y1, L = Math.hypot(dx, dy);
      ctx.save(); ctx.strokeStyle = ctx.fillStyle = col(c); ctx.lineWidth = w || 2.5; if (dash) ctx.setLineDash(dash);
      if (L < 1) { ctx.restore(); return; }
      var ux = dx / L, uy = dy / L, hs = Math.min(12, L * 0.5);
      ctx.beginPath(); ctx.moveTo(X1, Y1); ctx.lineTo(X2 - ux * hs * 0.8, Y2 - uy * hs * 0.8); ctx.stroke(); ctx.setLineDash([]);
      ctx.beginPath(); ctx.moveTo(X2, Y2); ctx.lineTo(X2 - ux * hs - uy * hs * 0.45, Y2 - uy * hs + ux * hs * 0.45); ctx.lineTo(X2 - ux * hs + uy * hs * 0.45, Y2 - uy * hs - ux * hs * 0.45); ctx.closePath(); ctx.fill();
      if (label) { ctx.font = "600 14px " + getComputedStyle(document.body).getPropertyValue("--font-mono"); ctx.fillText(label, X2 + ux * 10 + 4, Y2 + uy * 10 - 4); }
      ctx.restore();
    };
    p.dot = function (x, y, r, c) { ctx.save(); ctx.fillStyle = col(c); ctx.beginPath(); ctx.arc(p.X(x), p.Y(y), r, 0, 6.2832); ctx.fill(); ctx.restore(); };
    p.circle = function (x, y, r, c, w, dash) { ctx.save(); ctx.strokeStyle = col(c); ctx.lineWidth = w || 1.5; if (dash) ctx.setLineDash(dash); ctx.beginPath(); ctx.arc(p.X(x), p.Y(y), r * p.s, 0, 6.2832); ctx.stroke(); ctx.restore(); };
    p.polygon = function (pts, fill, stroke, alpha) {
      ctx.save(); ctx.beginPath(); pts.forEach(function (q, i) { var X = p.X(q[0]), Y = p.Y(q[1]); i ? ctx.lineTo(X, Y) : ctx.moveTo(X, Y); }); ctx.closePath();
      if (fill) { ctx.globalAlpha = alpha === undefined ? 0.25 : alpha; ctx.fillStyle = col(fill); ctx.fill(); ctx.globalAlpha = 1; }
      if (stroke) { ctx.strokeStyle = col(stroke); ctx.lineWidth = 2; ctx.stroke(); } ctx.restore();
    };
    p.polyline = function (pts, c, w, dash) { ctx.save(); ctx.strokeStyle = col(c); ctx.lineWidth = w || 1.5; if (dash) ctx.setLineDash(dash); ctx.beginPath(); pts.forEach(function (q, i) { var X = p.X(q[0]), Y = p.Y(q[1]); i ? ctx.lineTo(X, Y) : ctx.moveTo(X, Y); }); ctx.stroke(); ctx.restore(); };
    p.text = function (s, x, y, c, size, align) { ctx.save(); ctx.fillStyle = col(c || "text"); ctx.font = "600 " + (size || 13) + "px " + getComputedStyle(document.body).getPropertyValue("--font-mono"); ctx.textAlign = align || "left"; ctx.fillText(s, p.X(x), p.Y(y)); ctx.restore(); };
    /* grid tersingkir yang ikut ditransformasi: panggil p.warpedGrid(A, 'c', alpha) dengan A=[[a,b],[c,d]] (angka) */
    p.warpedGrid = function (A, c, alpha, n) {
      n = n || Math.ceil(p.range * 1.5); ctx.save(); ctx.globalAlpha = alpha === undefined ? 0.6 : alpha; ctx.strokeStyle = col(c); ctx.lineWidth = 1;
      function T(x, y) { return [A[0][0] * x + A[0][1] * y, A[1][0] * x + A[1][1] * y]; }
      for (var k = -n; k <= n; k++) {
        var a1 = T(k, -n), a2 = T(k, n), b1 = T(-n, k), b2 = T(n, k);
        ctx.beginPath(); ctx.moveTo(p.X(a1[0]), p.Y(a1[1])); ctx.lineTo(p.X(a2[0]), p.Y(a2[1])); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(p.X(b1[0]), p.Y(b1[1])); ctx.lineTo(p.X(b2[0]), p.Y(b2[1])); ctx.stroke();
      } ctx.restore();
    };

    p.draw = function () {
      var C = colors(); ctx.setTransform(p.dpr, 0, 0, p.dpr, 0, 0); ctx.clearRect(0, 0, p.w, p.h);
      var r = Math.ceil(p.range + Math.abs(p.origin[0]) + 1), ry = Math.ceil(p.range * p.aspect + Math.abs(p.origin[1]) + 1);
      if (p.showGrid) {
        ctx.lineWidth = 1; ctx.strokeStyle = C["grid-line"].replace(/[\d.]+\)$/, "0.35)");
        for (var i = -r; i <= r; i++) { ctx.beginPath(); ctx.moveTo(p.X(i), 0); ctx.lineTo(p.X(i), p.h); ctx.stroke(); }
        for (var j = -ry; j <= ry; j++) { ctx.beginPath(); ctx.moveTo(0, p.Y(j)); ctx.lineTo(p.w, p.Y(j)); ctx.stroke(); }
      }
      ctx.lineWidth = 2; ctx.strokeStyle = C["axis-x"]; ctx.beginPath(); ctx.moveTo(0, p.Y(0)); ctx.lineTo(p.w, p.Y(0)); ctx.stroke();
      ctx.strokeStyle = C["axis-y"]; ctx.beginPath(); ctx.moveTo(p.X(0), 0); ctx.lineTo(p.X(0), p.h); ctx.stroke();
      var mono = getComputedStyle(document.body).getPropertyValue("--font-mono");
      ctx.fillStyle = C["axis-x"]; ctx.font = "700 14px " + mono; ctx.fillText("x", p.w - 14, p.Y(0) - 8);
      ctx.fillStyle = C["axis-y"]; ctx.fillText("y", p.X(0) + 8, 14);
      if (p.ticks) {
        ctx.fillStyle = C["text-muted"]; ctx.font = "500 11px " + mono; var step = p.range > 10 ? 2 : 1; if (p.range > 20) step = 5;
        for (var t = -r; t <= r; t += step) { if (t === 0) continue; ctx.textAlign = "center"; ctx.fillText(t, p.X(t), p.Y(0) + 14); ctx.textAlign = "right"; ctx.fillText(t, p.X(0) - 5, p.Y(t) + 4); }
        ctx.textAlign = "left";
      }
      if (p.onDraw) p.onDraw(ctx, p);
      p.handles.forEach(function (h, k) {
        ctx.fillStyle = col(h.color || "accent"); ctx.strokeStyle = C["bg-sunken"]; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.arc(p.X(h.x), p.Y(h.y), 7, 0, 6.2832); ctx.fill(); ctx.stroke();
        if (k === p.active && document.activeElement === canvas) { ctx.strokeStyle = C.accent; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(p.X(h.x), p.Y(h.y), 12, 0, 6.2832); ctx.stroke(); }
      });
    };

    function pos(e) { var r = canvas.getBoundingClientRect(); return [(e.clientX - r.left) * (p.w / r.width), (e.clientY - r.top) * (p.h / r.height)]; }
    function snapv(v, e) { if (p.snap && !(e && e.altKey)) return Math.round(v / p.snapStep) * p.snapStep; return Math.round(v * 100) / 100; }
    function move(k, x, y, e) {
      var lim = p.range * 1.2; x = Math.max(-lim, Math.min(lim, x)); y = Math.max(-lim * p.aspect, Math.min(lim * p.aspect, y));
      var h = p.handles[k]; h.x = snapv(x, e); h.y = snapv(y, e); if (h.onmove) h.onmove(h.x, h.y); if (p.onchange) p.onchange(p); p.invalidate();
    }
    p.moveHandle = move;
    canvas.addEventListener("pointerdown", function (e) {
      var q = pos(e), best = -1, bd = 26; p.handles.forEach(function (h, k) { var d = Math.hypot(p.X(h.x) - q[0], p.Y(h.y) - q[1]); if (d < bd) { bd = d; best = k; } });
      if (best >= 0) { p.drag = best; p.active = best; try { canvas.setPointerCapture(e.pointerId); } catch (x) {} canvas.focus(); e.preventDefault(); }
    });
    canvas.addEventListener("pointermove", function (e) { if (p.drag < 0) return; var q = pos(e); move(p.drag, p.wx(q[0]), p.wy(q[1]), e); });
    function up() { p.drag = -1; }
    canvas.addEventListener("pointerup", up); canvas.addEventListener("pointercancel", up);
    canvas.addEventListener("keydown", function (e) {
      if (!p.handles.length) return; var h = p.handles[p.active], st = e.shiftKey ? 1 : 0.25, dx = 0, dy = 0;
      if (e.key === "ArrowLeft") dx = -st; else if (e.key === "ArrowRight") dx = st; else if (e.key === "ArrowUp") dy = st; else if (e.key === "ArrowDown") dy = -st;
      else if (e.key === "Enter" || e.key === " ") { p.active = (p.active + 1) % p.handles.length; p.invalidate(); e.preventDefault(); return; } else return;
      e.preventDefault(); var oldSnap = p.snap; p.snap = false; move(p.active, h.x + dx, h.y + dy, { altKey: true }); p.snap = oldSnap;
    });
    canvas.addEventListener("focus", function () { p.invalidate(); }); canvas.addEventListener("blur", function () { p.invalidate(); });
    window.addEventListener("resize", function () { p.resize(); });
    planes.push(p); p.resize();
    return p;
  }

  /* SVG kecil bantu (untuk widget ringan): buat elemen SVG ber-namespace */
  function svg(tag, attrs, parent) { var e = document.createElementNS("http://www.w3.org/2000/svg", tag); for (var k in attrs) e.setAttribute(k, attrs[k]); if (parent) parent.appendChild(e); return e; }

  ALIN.viz = { plane: plane, colors: colors, svg: svg, col: col };
})();
