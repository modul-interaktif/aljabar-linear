/* quiz.js — mesin latihan. Dipakai latihan/sesi/index.html?m=N&mode=santai|tantang|salah
   Format soal: lihat DESIGN_SYSTEM §9.4. Tipe: mcq | number | matrix | tf | order | classify.
   Soal parametrik: gen(rng) → { prompt, answer, solution, options?, hints? } (field menimpa soal dasar). */
(function () {
  "use strict";
  var ALIN = (window.ALIN = window.ALIN || { bank: {} });
  var la = ALIN.la, F = la.F;

  function h(tag, attrs, kids) {
    var e = document.createElement(tag); attrs = attrs || {};
    Object.keys(attrs).forEach(function (k) { if (attrs[k] === null || attrs[k] === undefined) return; if (k === "html") e.innerHTML = attrs[k]; else if (k === "text") e.textContent = attrs[k]; else if (k.slice(0, 2) === "on") e.addEventListener(k.slice(2), attrs[k]); else e.setAttribute(k, attrs[k]); });
    (kids || []).forEach(function (c) { if (c) e.appendChild(typeof c === "string" ? document.createTextNode(c) : c); });
    return e;
  }
  function q(n) { var m = new RegExp("[?&]" + n + "=([^&]*)").exec(location.search); return m ? decodeURIComponent(m[1]) : null; }
  var LV = { mudah: "Mudah", sedang: "Sedang", tantang: "Tantang" };
  var salahMsg = ["Belum tepat. Periksa lagi langkah hitungnya.", "Hampir. Cek lagi tanda dan urutan operasinya.", "Belum sesuai. Coba telusuri ulang dari definisinya.", "Jawaban ini belum cocok. Lihat pembahasan untuk membandingkan."];
  var benarMsg = ["Tepat.", "Benar.", "Sesuai.", "Betul."];

  function instantiate(item, seed) {
    var it = {}; Object.keys(item).forEach(function (k) { it[k] = item[k]; });
    if (typeof item.gen === "function") { var g = item.gen(la.rng(seed)); Object.keys(g).forEach(function (k) { it[k] = g[k]; }); it.seed = seed; }
    return it;
  }

  function Quiz(root, m, mode) {
    var bank = (ALIN.bank[m] || []);
    var meta = ALIN.meta && ALIN.meta.modul[m];
    var st = ALIN.store.quiz(m);
    var items = bank;
    if (mode === "salah") items = bank.filter(function (x) { return st.wrong.indexOf(x.id) >= 0; });
    var TL = 480, PTS = { mudah: 1, sedang: 2, tantang: 3 };
    if (mode === "tantang") {
      items = bank.filter(function (x) { return x.level !== "mudah"; }).slice();
      for (var a = items.length - 1; a > 0; a--) { var b = Math.floor(Math.random() * (a + 1)), t = items[a]; items[a] = items[b]; items[b] = t; }
    }
    if (!items.length) {
      root.innerHTML = ""; root.appendChild(h("div", { class: "card" }, [h("h2", { text: mode === "salah" ? "Tidak ada soal yang perlu diulang" : "Belum ada soal untuk modul ini" }), h("p", { text: mode === "salah" ? "Semua soal sudah pernah dijawab benar." : "Bank soal modul ini masih kosong." }), h("a", { class: "btn btn--primary", href: "../index.html" }, ["Kembali ke daftar latihan"])]));
      return;
    }
    var S = { i: 0, res: [], hints: 0, checked: false, items: items.map(function (x, k) { return instantiate(x, Date.now() % 100000 + k * 7919); }), t0: Date.now() };
    var tantang = mode === "tantang", timerEl = null, tick = null, left = TL;
    if (tantang) S.items = S.items.map(function (x, k) { return instantiate(items[k], Math.floor(Math.random() * 1e6)); });
    function stopTimer() { if (tick) { clearInterval(tick); tick = null; } }
    function fmtT(s) { return Math.floor(s / 60) + ":" + ("0" + (s % 60)).slice(-2); }
    function startTimer() {
      if (!tantang || tick) return;
      tick = setInterval(function () { left--; if (timerEl) { timerEl.textContent = "\u23F1 " + fmtT(Math.max(left, 0)); timerEl.classList.toggle("low", left <= 60); } if (left <= 0) { stopTimer(); end(true); } }, 1000);
    }
    function cur() { return S.items[S.i]; }

    function dots() {
      var d = h("div", { class: "qdots", role: "img", "aria-label": "Progres sesi" });
      S.items.forEach(function (_, k) { var r = S.res[k]; d.appendChild(h("i", { class: (k === S.i ? "cur " : "") + (r ? (r === "ok" ? "ok" : r === "no" ? "no" : "skip") : "") })); });
      return d;
    }
    function refLink(it) {
      if (!it.ref) return null; var pad = ("0" + it.ref.modul).slice(-2);
      return h("a", { class: "btn btn--small", href: "../../materi/modul-" + pad + "/index.html" + (it.ref.anchor ? "#" + it.ref.anchor : "") }, ["Baca ulang: " + (it.ref.label || "bagian terkait")]);
    }

    function buildAnswerArea(it) {
      var box = h("div", { class: "qans" });
      if (it.type === "mcq" || it.type === "tf-reason") {
        var ul = h("ul", { class: "qopts" });
        it.options.forEach(function (o, k) { ul.appendChild(h("li", {}, [h("label", {}, [h("input", { type: "radio", name: "opt", value: String(k) }), h("span", { html: o })])])); });
        box.appendChild(ul);
      } else if (it.type === "tf") {
        var ul2 = h("ul", { class: "qopts" });
        [["Benar", "1"], ["Salah", "0"]].forEach(function (o) { ul2.appendChild(h("li", {}, [h("label", {}, [h("input", { type: "radio", name: "tf", value: o[1] }), h("span", { text: o[0] })])])); });
        box.appendChild(ul2);
        if (it.reasons) {
          box.appendChild(h("p", { class: "cap", text: "Pilih alasan yang sesuai:", style: "margin-top:1rem" }));
          var ul3 = h("ul", { class: "qopts" });
          it.reasons.forEach(function (o, k) { ul3.appendChild(h("li", {}, [h("label", {}, [h("input", { type: "radio", name: "why", value: String(k) }), h("span", { html: o })])])); });
          box.appendChild(ul3);
        }
      } else if (it.type === "number") {
        box.appendChild(h("label", { class: "fld" }, ["Jawaban (bilangan atau pecahan, mis. 3/4)", h("input", { type: "text", inputmode: "decimal", autocomplete: "off", class: "ans-num", "aria-label": "Jawaban", style: "max-width:14rem" })]));
      } else if (it.type === "matrix") {
        var R = it.answer.length, C = it.answer[0].length, g = h("div", { class: "mgrid", style: "grid-template-columns:repeat(" + C + ",auto)" });
        for (var i = 0; i < R; i++) for (var j = 0; j < C; j++) g.appendChild(h("input", { type: "text", inputmode: "decimal", class: "cell", "data-r": i, "data-c": j, autocomplete: "off", "aria-label": "baris " + (i + 1) + " kolom " + (j + 1) }));
        box.appendChild(h("div", { class: "matrix-wrap" }, [g]));
      } else if (it.type === "classify") {
        var sel = h("select", { class: "ans-sel", "aria-label": "Pilih klasifikasi" }, [h("option", { value: "", text: "— pilih —" })]);
        it.options.forEach(function (o, k) { sel.appendChild(h("option", { value: String(k), text: o })); });
        box.appendChild(sel);
      } else if (it.type === "order") {
        var perm = it.items.map(function (_, k) { return k; }), rs = la.rng(it.seed || 7);
        for (var a = perm.length - 1; a > 0; a--) { var b = Math.floor(rs() * (a + 1)); var t = perm[a]; perm[a] = perm[b]; perm[b] = t; }
        if (perm.every(function (v, k) { return v === k; })) perm.reverse();
        it._perm = perm;
        var ol = h("ol", { class: "order-list" });
        function paint() {
          ol.innerHTML = "";
          it._perm.forEach(function (idx, pos) {
            ol.appendChild(h("li", {}, [h("span", { class: "t", html: (pos + 1) + ". " + it.items[idx] }),
              h("button", { type: "button", class: "btn btn--small", "aria-label": "Naikkan", text: "↑", onclick: function () { if (pos > 0) { var x = it._perm[pos]; it._perm[pos] = it._perm[pos - 1]; it._perm[pos - 1] = x; paint(); } } }),
              h("button", { type: "button", class: "btn btn--small", "aria-label": "Turunkan", text: "↓", onclick: function () { if (pos < it._perm.length - 1) { var x = it._perm[pos]; it._perm[pos] = it._perm[pos + 1]; it._perm[pos + 1] = x; paint(); } } })]));
          });
          if (ALIN.math) ALIN.math.render(ol);
        }
        paint(); box.appendChild(ol);
      }
      return box;
    }

    function evaluate(it, box) {
      var ok = false, empty = false;
      if (it.type === "mcq" || it.type === "tf-reason") { var r = box.querySelector("input[name=opt]:checked"); if (!r) empty = true; else ok = +r.value === it.answer; }
      else if (it.type === "tf") {
        var r1 = box.querySelector("input[name=tf]:checked"); if (!r1) empty = true; else { ok = (r1.value === "1") === !!it.answer; if (it.reasons) { var r2 = box.querySelector("input[name=why]:checked"); if (!r2) empty = true; else ok = ok && +r2.value === it.reasonAnswer; } }
      } else if (it.type === "number") {
        var v = F.parse(box.querySelector(".ans-num").value); if (box.querySelector(".ans-num").value.trim() === "") empty = true; else if (!v) ok = false; else { var accepted = [it.answer].concat(it.alt || []); ok = accepted.some(function (a) { var f = F.parse(a); return f && F.eq(f, v); }); }
      } else if (it.type === "matrix") {
        ok = true; var any = false;
        [].forEach.call(box.querySelectorAll("input.cell"), function (inp) {
          var i = +inp.getAttribute("data-r"), j = +inp.getAttribute("data-c"), val = F.parse(inp.value), exp = F.parse(String(it.answer[i][j]));
          if (inp.value.trim() !== "") any = true;
          var good = val && exp && F.eq(val, exp); inp.classList.toggle("bad", !good); if (!good) ok = false;
        });
        if (!any) empty = true;
      } else if (it.type === "classify") { var s = box.querySelector(".ans-sel").value; if (s === "") empty = true; else ok = +s === it.answer; }
      else if (it.type === "order") { ok = it._perm.every(function (v, k) { return v === it.answer[k]; }); }
      return { ok: ok, empty: empty };
    }

    function record(k, r) {
      S.res[k] = r;
      var id = cur().id, w = st.wrong.indexOf(id), d = st.done.indexOf(id);
      if (r === "ok") { if (w >= 0) st.wrong.splice(w, 1); if (d < 0) st.done.push(id); }
      else if (r === "no") { if (w < 0) st.wrong.push(id); if (d < 0) st.done.push(id); }
      ALIN.store.saveQuiz(m, st);
    }

    function renderQ() {
      var it = cur(), card = h("div", { class: "card qcard" });
      S.checked = false; S.hints = 0;
      card.appendChild(h("div", { class: "qhead" }, [h("strong", { text: "Soal " + (S.i + 1) + " dari " + S.items.length }), h("span", {}, [h("span", { class: "chip chip--" + it.level, text: LV[it.level] || it.level }), it.ref ? h("span", { class: "chip", text: "Bagian " + (it.ref.label || "") }) : null])]));
      card.appendChild(dots());
      card.appendChild(h("div", { class: "qprompt", html: it.prompt }));
      var box = buildAnswerArea(it); card.appendChild(box);
      var feed = h("div", { "aria-live": "polite" }); card.appendChild(feed);
      var hintBox = h("div", { class: "cap", "aria-live": "polite" });
      var btnCheck = h("button", { class: "btn btn--primary", type: "button", text: "Periksa" });
      var btnHint = h("button", { class: "btn", type: "button", text: "Petunjuk (0/" + ((it.hints || []).length) + ")" });
      var btnSkip = h("button", { class: "btn btn--ghost", type: "button", text: "Lewati" });
      var btnNext = h("button", { class: "btn btn--primary", type: "button", text: S.i + 1 < S.items.length ? "Soal berikutnya" : "Lihat hasil", style: "display:none" });
      var btnNew = !tantang && typeof it.gen === "function" ? h("button", { class: "btn", type: "button", text: "Soal baru" }) : null;
      var foot = h("div", { class: "qfoot" }, [btnCheck, !tantang && (it.hints || []).length ? btnHint : null, btnSkip, btnNew, btnNext]);
      card.appendChild(hintBox); card.appendChild(foot);

      function finish(res, showSolution) {
        S.checked = true; btnCheck.disabled = true; btnSkip.style.display = "none"; btnHint.style.display = "none"; btnNext.style.display = ""; btnNext.focus();
        if (res === "ok") record(S.i, "ok"); else if (res === "no") record(S.i, "no"); else { S.res[S.i] = "skip"; }
        var okc = res === "ok";
        feed.innerHTML = "";
        if (tantang) { feed.appendChild(h("div", { class: "qfeed " + (okc ? "ok" : "no") }, [h("b", { text: "Jawaban tercatat." }), "Pembahasan tersedia di akhir sesi."])); }
        else {
          var f = h("div", { class: "qfeed " + (okc ? "ok" : "no") }, [h("b", { text: (okc ? "✓ " : "✗ ") + (okc ? benarMsg[S.i % benarMsg.length] : (res === "skip" ? "Dilewati." : salahMsg[S.i % salahMsg.length])) })]);
          if (showSolution) f.appendChild(h("div", { class: "qsolution", html: "<strong>Pembahasan.</strong> " + (it.solution || "") }));
          var acts = h("div", { class: "row", style: "margin-top:.7rem" });
          if (!okc) { var rl = refLink(it); if (rl) acts.appendChild(rl); }
          if (it.lab) acts.appendChild(h("a", { class: "btn btn--small", href: it.lab.href }, [it.lab.label || "Cek dengan Lab"]));
          f.appendChild(acts); feed.appendChild(f);
        }
        if (ALIN.math) ALIN.math.render(card);
      }
      btnCheck.addEventListener("click", function () {
        var r = evaluate(it, box);
        if (r.empty) { feed.innerHTML = ""; feed.appendChild(h("div", { class: "qfeed no" }, [h("b", { text: "Isi jawaban dulu." }), "Atau pilih Lewati bila ingin melanjutkan."])); return; }
        finish(r.ok ? "ok" : "no", true);
      });
      btnSkip.addEventListener("click", function () { finish("skip", true); });
      btnHint.addEventListener("click", function () {
        var hs = it.hints || []; if (S.hints < hs.length) { S.hints++; hintBox.innerHTML = "<strong>Petunjuk " + S.hints + ":</strong> " + hs[S.hints - 1]; btnHint.textContent = "Petunjuk (" + S.hints + "/" + hs.length + ")"; if (S.hints >= hs.length) btnHint.disabled = true; if (ALIN.math) ALIN.math.render(hintBox); }
      });
      if (btnNew) btnNew.addEventListener("click", function () { S.items[S.i] = instantiate(bank.filter(function (x) { return x.id === it.id; })[0] || it, Math.floor(Math.random() * 1e6)); view(); });
      btnNext.addEventListener("click", function () { if (S.i + 1 < S.items.length) { S.i++; view(); } else end(); });
      card.addEventListener("keydown", function (e) { if (e.key === "Enter" && e.target.tagName === "INPUT" && e.target.type === "text" && !S.checked) { e.preventDefault(); btnCheck.click(); } });
      return card;
    }

    function view() {
      root.innerHTML = "";
      root.appendChild(h("div", { class: "row", style: "justify-content:space-between;margin-bottom:1rem" }, [h("div", {}, [h("span", { class: "margin-note", text: "Latihan · Modul " + m }), h("h1", { style: "font-size:1.6rem", text: meta ? meta.judul : "Modul " + m })]), h("span", { class: "row" }, [tantang ? (timerEl = h("span", { class: "timer", text: "\u23F1 " + fmtT(Math.max(left, 0)) })) : null, h("span", { class: "chip", text: tantang ? "Tantangan · tanpa petunjuk" : mode === "salah" ? "Ulangi yang salah" : "Latihan bertahap" }), h("a", { class: "btn btn--small btn--ghost", href: "../index.html" }, ["\u2190 Keluar ke daftar latihan"])])]));
      startTimer();
      root.appendChild(renderQ());
      if (ALIN.math) ALIN.math.render(root);
      var inp = root.querySelector("input[type=text], select, input[type=radio]"); if (inp && !/Mobi/.test(navigator.userAgent)) { try { inp.focus({ preventScroll: true }); } catch (e) {} }
    }

    function end(timeout) {
      stopTimer();
      var ok = S.res.filter(function (r) { return r === "ok"; }).length, total = S.items.length;
      var pts = 0, ptsMax = 0; S.items.forEach(function (it, k) { var p = PTS[it.level] || 1; ptsMax += p; if (S.res[k] === "ok") pts += p; });
      if (mode === "santai" && ok > st.best) { st.best = ok; st.total = total; ALIN.store.saveQuiz(m, st); }
      if (tantang && pts > (st.bestT || 0)) { st.bestT = pts; st.maxT = ptsMax; ALIN.store.saveQuiz(m, st); }
      root.innerHTML = "";
      var card = h("div", { class: "card" }, [h("span", { class: "margin-note", text: "Hasil sesi" }), h("h1", { style: "font-size:2.2rem", text: ok + " dari " + total + " benar" })]);
      if (tantang) card.appendChild(h("p", { text: "Skor: " + pts + " dari " + ptsMax + " poin" + (timeout ? ". Waktu habis; soal yang belum dijawab dihitung salah." : ".") + (st.bestT ? " Skor terbaikmu: " + st.bestT + "/" + st.maxT + "." : "") }));
      var secs = Math.round((Date.now() - S.t0) / 1000);
      card.appendChild(h("p", { class: "cap", text: "Waktu: " + Math.floor(secs / 60) + " menit " + (secs % 60) + " detik. Skor terbaik tersimpan di perangkat ini." }));
      var wrongs = S.items.filter(function (_, k) { return S.res[k] !== "ok"; });
      if (wrongs.length) {
        card.appendChild(h("h2", { text: tantang ? "Pembahasan soal yang belum benar" : "Soal yang perlu diulang" }));
        wrongs.forEach(function (it) {
          var b = h("div", { class: "qfeed no", style: "margin-bottom:.8rem" }, [h("div", { html: it.prompt }), tantang ? h("div", { class: "qsolution", html: "<strong>Pembahasan.</strong> " + (it.solution || "") }) : null]);
          var rl = refLink(it); if (rl) b.appendChild(h("div", { class: "row", style: "margin-top:.6rem" }, [rl])); card.appendChild(b);
        });
      } else card.appendChild(h("p", { text: "Semua soal dijawab benar." }));
      var acts = h("div", { class: "row", style: "margin-top:1rem" }, [
        h("a", { class: "btn btn--primary", href: location.pathname + "?m=" + m + (wrongs.length ? "&mode=salah" : "") }, [wrongs.length ? "Ulangi yang salah" : "Ulangi sesi"]),
        h("a", { class: "btn", href: location.pathname + "?m=" + m + "&mode=" + (tantang ? "santai" : "tantang") }, [tantang ? "Latihan santai" : "Mode tantangan"]),
        h("a", { class: "btn btn--ghost", href: "../index.html" }, ["Kembali ke daftar latihan"]),
        h("a", { class: "btn btn--ghost", href: "../../materi/modul-" + ("0" + m).slice(-2) + "/index.html" }, ["Buka Modul " + m])]);
      card.appendChild(acts); root.appendChild(card); if (ALIN.math) ALIN.math.render(root);
      ALIN.store.setLast({ type: "latihan", id: m });
    }
    view();
  }

  ALIN.quiz = {
    start: function () {
      var m = parseInt(q("m"), 10) || 1, mode = q("mode") || "santai", root = document.getElementById("quiz-root");
      if (root) Quiz(root, m, mode);
    }, Quiz: Quiz
  };
  document.addEventListener("DOMContentLoaded", function () { if (document.getElementById("quiz-root")) ALIN.quiz.start(); });
})();
