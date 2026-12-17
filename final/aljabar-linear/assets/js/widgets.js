/* widgets.js — registri micro-widget.
   Di HTML:   <div class="widget" data-widget="nama"></div>
   Di JS:     ALIN.widget("nama", function (el, api) { ... });   // el = elemen .widget
   api = { la, viz, math, h(tag, attrs, kids), uid() }
   Widget file boleh dimuat sebelum atau sesudah DOMContentLoaded. */
(function () {
  "use strict";
  var ALIN = (window.ALIN = window.ALIN || { bank: {} });
  var reg = {}, ready = false, n = 0;
  function h(tag, attrs, kids) {
    var e = document.createElement(tag); attrs = attrs || {};
    Object.keys(attrs).forEach(function (k) { if (attrs[k] === null || attrs[k] === undefined) return; if (k === "html") e.innerHTML = attrs[k]; else if (k === "text") e.textContent = attrs[k]; else if (k.slice(0, 2) === "on") e.addEventListener(k.slice(2), attrs[k]); else e.setAttribute(k, attrs[k]); });
    (kids || []).forEach(function (c) { if (c) e.appendChild(typeof c === "string" ? document.createTextNode(c) : c); });
    return e;
  }
  var api = { h: h, uid: function (p) { return (p || "w") + "-" + (++n); } };
  Object.defineProperty(api, "la", { get: function () { return ALIN.la; } });
  Object.defineProperty(api, "viz", { get: function () { return ALIN.viz; } });
  Object.defineProperty(api, "math", { get: function () { return ALIN.math; } });
  function mountAll() {
    [].forEach.call(document.querySelectorAll("[data-widget]"), function (el) { mount(el); });
  }
  function mount(el) {
    var name = el.getAttribute("data-widget"), fn = reg[name];
    if (!fn || el.getAttribute("data-mounted")) return;
    el.setAttribute("data-mounted", "1");
    try { fn(el, api); } catch (e) { el.appendChild(h("p", { class: "cap", text: "Widget tidak dapat dimuat." })); if (window.console) console.error(name, e); }
    if (ALIN.math) ALIN.math.render(el);
  }
  ALIN.widget = function (name, fn) { reg[name] = fn; if (ready) [].forEach.call(document.querySelectorAll('[data-widget="' + name + '"]'), mount); };
  document.addEventListener("DOMContentLoaded", function () { ready = true; mountAll(); });
})();
