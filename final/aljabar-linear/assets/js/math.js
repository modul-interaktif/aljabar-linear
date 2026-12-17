/* math.js — helper KaTeX. Render ulang setelah DOM berubah: ALIN.math.render(el) */
(function () {
  "use strict";
  var ALIN = (window.ALIN = window.ALIN || { bank: {} });
  var opts = { delimiters: [{ left: "$$", right: "$$", display: true }, { left: "\\[", right: "\\]", display: true }, { left: "$", right: "$", display: false }, { left: "\\(", right: "\\)", display: false }], throwOnError: false, output: "htmlAndMathml" };
  var pending = [];
  function ready() { return window.renderMathInElement && window.katex; }
  function render(el) {
    el = el || document.body;
    if (ready()) { try { window.renderMathInElement(el, opts); } catch (e) {} } else pending.push(el);
  }
  function tex(str, el, display) { if (ready()) { try { window.katex.render(str, el, { displayMode: !!display, throwOnError: false, output: "htmlAndMathml" }); return; } catch (e) {} } el.textContent = str; if (el) pending.push({ _tex: str, el: el, display: display }); }
  function flush() { var p = pending.splice(0); p.forEach(function (x) { if (x && x._tex) tex(x._tex, x.el, x.display); else render(x); }); }
  var tries = 0;
  (function wait() { if (ready()) { flush(); document.dispatchEvent(new Event("alin:mathready")); } else if (tries++ < 100) setTimeout(wait, 100); })();
  document.addEventListener("DOMContentLoaded", function () { render(document.body); });
  ALIN.math = { render: render, tex: tex, ready: ready };
})();
