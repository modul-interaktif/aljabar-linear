/* progress.js — penyimpanan lokal (alin:v1:*). Semua dibungkus try/catch. */
(function () {
  "use strict";
  var ALIN = (window.ALIN = window.ALIN || { bank: {} });
  var P = "alin:v1:";
  var mem = {};
  function get(k, def) { try { var v = localStorage.getItem(P + k); if (v === null) return k in mem ? mem[k] : def; return JSON.parse(v); } catch (e) { return k in mem ? mem[k] : def; } }
  function set(k, v) { mem[k] = v; try { localStorage.setItem(P + k, JSON.stringify(v)); } catch (e) { /* abaikan */ } }
  function del(k) { delete mem[k]; try { localStorage.removeItem(P + k); } catch (e) {} }
  var S = {
    get: get, set: set, del: del,
    theme: function () { return get("theme", "dark"); },
    setLast: function (o) { o.t = Math.floor(Date.now() / 1000); set("last", o); },
    last: function () { return get("last", null); },
    setRead: function (n, pct) { var r = get("read", {}); if (!r[n] || pct > r[n]) { r[n] = Math.min(100, Math.round(pct)); set("read", r); } },
    read: function (n) { return (get("read", {}))[n] || 0; },
    quiz: function (n) { return (get("quiz", {}))[n] || { best: 0, total: 0, wrong: [], done: [] }; },
    saveQuiz: function (n, q) { var a = get("quiz", {}); a[n] = q; set("quiz", a); },
    prefs: function () { return get("prefs", { snap: true, timer: false }); },
    setPref: function (k, v) { var p = get("prefs", { snap: true, timer: false }); p[k] = v; set("prefs", p); },
    status: function (n) { var r = S.read(n), q = S.quiz(n); if (r >= 90 && q.best > 0) return "selesai"; if (r > 0 || q.done.length) return "sedang"; return "belum"; },
    resetAll: function () { ["read", "quiz", "last", "prefs"].forEach(del); }
  };
  ALIN.store = S;
})();
