// Membangun seluruh situs statis ke final/aljabar-linear/. Jalankan: node tools/build.mjs
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { page, pad, rel, co, icon } from "./lib.mjs";
import { MODUL, BAGIAN, LAB, GLOSARIUM } from "./meta.mjs";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", "final", "aljabar-linear");
const w = (p, s) => { const f = path.join(ROOT, p); fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, s); };
const ids = Object.keys(MODUL).map(Number);
const LA = ["linalg", "viz2d"];
const BANKS = ["bank-util", ...ids.map((n) => `bank-${pad(n)}`)].map((f) => `../data/${f}`);

/* ---------- data meta ---------- */
w("assets/data/modul-meta.js", `/* DIHASILKAN oleh tools/build.mjs dari tools/meta.mjs. Jangan edit tangan. */
window.ALIN = window.ALIN || { bank: {} };
window.ALIN.meta = ${JSON.stringify({ bagian: BAGIAN, modul: MODUL, lab: LAB, glossary: GLOSARIUM }, null, 1)};
`);

const mCard = (n) => `<a class="card card--modul" href="${"MATERI"}modul-${pad(n)}/index.html" data-modul="${n}"><span class="n">${pad(n)}</span><span class="status" data-status></span><h3>${MODUL[n].judul}</h3><p>${MODUL[n].ringkas}</p><span class="cap">±${MODUL[n].menit} menit${MODUL[n].lab.length ? " · Ada Lab" : ""} · Ada Latihan</span></a>`;
const peta = (prefix) => ["A", "B", "C"].map((k) => `<div class="part"><span class="margin-note">Bagian ${k}</span><h3>${BAGIAN[k].nama}</h3><p class="cap">${BAGIAN[k].ringkas}</p><div class="grid">${ids.filter((n) => MODUL[n].bagian === k).map((n) => mCard(n).replace("MATERI", prefix)).join("")}</div></div>`).join("");

/* ---------- Home ---------- */
w("index.html", page({ title: "Beranda", depth: 0, active: "", extra: [...LA, "lab-common", "home"], body: `
<div class="wrap"><section class="block hero">
<div><span class="margin-note">Pengantar</span>
<h1>Aljabar Linear, dari <em>intuisi</em> sampai rumusnya.</h1>
<p class="lead">Sepuluh modul materi, enam lab simulasi, dan latihan soal per modul. Ketiganya terpisah, jadi kamu bisa membaca, bereksperimen, atau berlatih sesuai kebutuhan.</p>
<div class="row"><a class="btn btn--primary" href="materi/modul-01/index.html">Mulai dari Modul 1</a><a class="btn" href="#ruang">Lihat isi situs</a></div></div>
<div class="card" id="hero-widget"><span class="margin-note">Seret titik oranye</span></div>
</section>
<section id="lanjut" class="card" style="display:none;margin-bottom:2rem"></section>
<section class="block" style="padding-top:0"><span class="margin-note">Peta belajar</span><h2>Sepuluh modul, tiga bagian</h2>${peta("materi/")}</section>
<section class="block" id="ruang" style="padding-top:0"><span class="margin-note">Tiga ruang</span><h2>Materi, lab, dan latihan</h2><p class="lead">Ketiganya ada di halaman terpisah. Dari tiap modul ada tautan ke lab dan latihan yang terkait.</p>
<div class="grid grid--rooms">
<a class="card card--ruang" href="materi/index.html">${icon("book")}<h3>Materi</h3><p>Intuisi, definisi, dan contoh yang dikerjakan langkah demi langkah.</p><span class="btn btn--small btn--primary">Buka materi</span></a>
<a class="card card--ruang" href="lab/index.html">${icon("flask")}<h3>Lab</h3><p>Seret, ubah angka, dan lihat hasilnya langsung pada simulasi.</p><span class="btn btn--small btn--primary">Buka lab</span></a>
<a class="card card--ruang" href="latihan/index.html">${icon("check")}<h3>Latihan</h3><p>Soal per modul dengan petunjuk dan pembahasan; angka soal dapat diacak ulang.</p><span class="btn btn--small btn--primary">Buka latihan</span></a>
</div></section></div>` }));

/* ---------- Materi hub ---------- */
w("materi/index.html", page({ title: "Materi", depth: 1, active: "materi", extra: ["lab-common", "home"], body: `
<div class="wrap"><section class="block"><span class="margin-note">Materi</span><h1>Sepuluh modul</h1><p class="lead">Dikelompokkan menjadi tiga bagian. Bagian A bisa dibaca berurutan; bagian B dan C membangun di atasnya.</p>
${["A", "B", "C"].map((k) => `<div class="part"><h2>Bagian ${k} · ${BAGIAN[k].nama}</h2><div class="grid">${ids.filter((n) => MODUL[n].bagian === k).map((n) => `<div class="card card--modul" data-modul="${n}"><span class="n">${pad(n)}</span><span class="status" data-status></span><h3><a href="modul-${pad(n)}/index.html">${MODUL[n].judul}</a></h3><p>${MODUL[n].ringkas}</p><span class="cap">±${MODUL[n].menit} menit</span><span class="row" style="margin-top:.6rem">${MODUL[n].lab.map((l) => `<a class="chip" href="../lab/${l}/index.html">Lab: ${LAB[l].nama}</a>`).join("")}<a class="chip" href="../latihan/sesi/index.html?m=${n}">Latihan</a></span></div>`).join("")}</div></div>`).join("")}</section></div>` }));

/* ---------- Lab hub ---------- */
function preview(id) {
  const g = '<g stroke="currentColor" opacity=".18">' + [...Array(8)].map((_, i) => `<path d="M${i * 30} 0V150M0 ${i * 21}H210"/>`).join("") + "</g>";
  const s = {
    eliminasi: '<g font-family="monospace" font-size="15" fill="currentColor"><text x="40" y="45">1 2 | 3</text><text x="40" y="75">0 1 | 2</text><text x="40" y="105">0 0 | 1</text></g><path d="M150 70h28" stroke="currentColor" stroke-width="2"/>',
    vektor: '<path d="M105 80L170 30M105 80L60 30M105 80L125 30" stroke="currentColor" stroke-width="3" fill="none"/>',
    transformasi: '<path d="M105 80L150 60L180 100L135 120Z" fill="currentColor" opacity=".25" stroke="currentColor" stroke-width="2"/>',
    eigen: '<ellipse cx="105" cy="80" rx="60" ry="28" transform="rotate(-30 105 80)" fill="none" stroke="currentColor" stroke-width="2"/><path d="M45 110L165 50" stroke="currentColor" stroke-dasharray="6 4"/>',
    "gram-schmidt": '<path d="M105 100L170 50M105 100L70 40M105 100L125 130" stroke="currentColor" stroke-width="3" fill="none"/>',
    kalkulator: '<g font-family="monospace" font-size="16" fill="currentColor"><text x="30" y="60">[a b]</text><text x="85" y="60">×</text><text x="105" y="60">[c d]</text><text x="55" y="100">= ?</text></g>',
  }[id];
  return `<svg class="preview" viewBox="0 0 210 150" role="img" aria-label="Pratinjau ${LAB[id].nama}" style="color:var(--accent-text)">${g}${s}</svg>`;
}
w("lab/index.html", page({ title: "Lab", depth: 1, active: "lab", body: `
<div class="wrap"><section class="block"><span class="margin-note">Lab simulasi</span><h1>Enam lab</h1><p class="lead">Setiap lab fokus pada satu gagasan. Tidak semua modul punya lab.</p>
<div class="grid">${Object.keys(LAB).map((id) => `<a class="card card--lab" href="${id}/index.html">${preview(id)}<h3>${LAB[id].nama}</h3><p>${LAB[id].ringkas}</p><span class="cap">Berat: ${LAB[id].berat} · Modul ${id === "kalkulator" ? "semua" : LAB[id].modul.join(", ")}</span></a>`).join("")}</div></section></div>` }));

/* ---------- Lab pages ---------- */
const LABINFO = {
  eliminasi: { apa: "Matriks yang kamu isi direduksi dengan OBE, satu langkah pada satu waktu. Sel yang disorot menunjukkan baris yang berubah, baris yang dipakai, dan pivot. Mode SPL menambahkan klasifikasi solusi, dan menggambar garis untuk sistem dua variabel.", coba: ["Pilih contoh \"Contoh rank 2\" dan jalankan sampai akhir. Berapa pivot yang muncul?", "Pilih \"Invers 3×3\" lalu bandingkan sisi kanan akhir dengan jawaban di Modul 2.", "Pilih \"SPL tak konsisten\" dan perhatikan baris terakhir pada hasil akhir."], dipakai: [[2, "invers", "Invers matriks"], [4, "klasifikasi", "Tiga kemungkinan solusi"], [6, "ruang-kolom", "Ruang kolom dan rank"]], js: ["lab-eliminasi"] },
  vektor: { apa: "Dua vektor di bidang dapat diseret. Panel pembacaan menampilkan norm, dot product, sudut, dan proyeksi yang diperbarui terus. Tab R³ memutar pandangan dan menunjukkan cross product beserta luas jajar genjang.", coba: ["Seret v sampai u·v = 0. Berapa sudutnya?", "Aktifkan proyeksi dan putar v; kapan proyeksinya berbalik arah?", "Di R³, masukkan u = (1,2,3) dan v = (2,4,6). Apa yang terjadi pada cross product?"], dipakai: [[5, "dot", "Dot product dan sudut"], [5, "proyeksi", "Proyeksi ortogonal"], [5, "cross", "Cross product"]], js: ["lab-vektor"] },
  transformasi: { apa: "Matriks 2×2 menggeser grid. Kotak satuan berubah menjadi jajar genjang, dan luasnya sama dengan nilai mutlak determinan. Aktifkan komposisi untuk menerapkan dua transformasi berurutan.", coba: ["Pilih \"Singular\". Apa yang terjadi pada grid dan pada luas?", "Pilih \"Rotasi 90°\". Apakah determinan berubah? Mengapa?", "Aktifkan komposisi dengan A rotasi 90° dan B skala x 2, lalu tukar urutannya."], dipakai: [[3, "det-2x2", "Determinan dan luas"], [10, "matriks-standar", "Matriks standar"], [10, "komposisi", "Komposisi"]], js: ["lab-transformasi"] },
  eigen: { apa: "Lab ini berjalan dalam enam tahap, dari memutar sebuah vektor sampai menghitung pangkat matriks. Matriks A dapat diubah di semua tahap dan tersimpan di alamat halaman. Panel pembacaan menampilkan nilai eigen eksak bila ada.", coba: ["Cari dua arah di mana Av sejajar v.", "Ganti A dengan rotasi 90° dan amati yang terjadi.", "Pada tahap 4, atur λ sampai det(A − λI) = 0."], dipakai: [[9, "vektor-eigen", "Vektor eigen"], [9, "persamaan-karakteristik", "Persamaan karakteristik"], [9, "diagonalisasi", "Diagonalisasi"], [9, "pangkat", "Pangkat matriks"]], js: ["lab-eigen"] },
  "gram-schmidt": { apa: "Setiap langkah mengurangkan proyeksi vektor pada vektor-vektor yang sudah ortogonal. Garis putus-putus menunjukkan bagian yang dikurangkan. Tab terakhir menampilkan vektor yang sudah dinormalkan.", coba: ["Muat \"Contoh bab (2)\" dan periksa bahwa u1·u2 = 0.", "Muat \"Hampir sejajar\". Seberapa pendek u2?", "Muat contoh tiga vektor dan buka tab Ortonormal."], dipakai: [[8, "gram-schmidt", "Proses Gram-Schmidt"], [8, "ortogonal", "Ortogonal dan ortonormal"]], js: ["lab-gs"] },
  kalkulator: { apa: "Perhitungan memakai pecahan eksak, sehingga hasil seperti 1/3 tidak dibulatkan. Tersedia langkah untuk RREF dan invers, serta ekspor LaTeX. Nilai eigen ditampilkan eksak bila rasional atau berbentuk akar; selain itu berupa pendekatan yang ditandai ≈.", coba: ["Hitung A×B dan B×A untuk contoh bawaan. Samakah hasilnya?", "Hitung rank dan basis ruang nol matriks dari Modul 6.", "Hitung nilai eigen untuk A = (0, −1; 1, 0)."], dipakai: [[1, "perkalian", "Perkalian matriks"], [6, "ruang-nol", "Ruang nol"], [9, "persamaan-karakteristik", "Nilai eigen"]], js: ["lab-kalkulator"] },
};
const LK = Object.keys(LAB);
const labPrev = (id) => { const i = LK.indexOf(id); return i > 0 ? `<a class="btn" href="../${LK[i - 1]}/index.html">← ${LAB[LK[i - 1]].nama}</a>` : `<a class="btn" href="../index.html">← Daftar lab</a>`; };
const labNext = (id) => { const i = LK.indexOf(id); return i < LK.length - 1 ? `<a class="btn btn--primary" href="../${LK[i + 1]}/index.html">${LAB[LK[i + 1]].nama} →</a>` : `<a class="btn btn--primary" href="../../latihan/index.html">Ke latihan →</a>`; };
for (const [id, I] of Object.entries(LAB ? LABINFO : {})) {
  const L = LAB[id];
  w(`lab/${id}/index.html`, page({ title: L.nama, depth: 2, active: "lab", css: ["lab"], extra: [...LA, "lab-common", ...I.js], desc: L.ringkas, body: `
<div class="wrap"><div class="mod-head"><span class="margin-note">Lab · berat ${L.berat.toLowerCase()}</span><h1>${L.nama}</h1><p class="lead">${L.ringkas}</p></div>
<div class="lab-layout"><div class="stage" id="lab-stage"></div>
<aside class="panel"><div id="lab-controls" class="panel"></div>
<div class="grp"><h3>Apa yang sedang kamu lihat?</h3><p style="margin:0;font-size:.95rem">${I.apa}</p></div>
<div class="grp coba"><h3>Coba ini</h3><ol>${I.coba.map((c) => `<li>${c}</li>`).join("")}</ol></div>
<div class="grp dipakai"><h3>Dipakai di</h3><ul>${I.dipakai.map(([n, a, t]) => `<li><a href="../../materi/modul-${pad(n)}/index.html#${a}">Modul ${n} · ${t}</a></li>`).join("")}</ul></div>
</aside></div></div>
<nav class="actionbar" aria-label="Navigasi lab"><div class="wrap">${labPrev(id)}<a class="btn btn--ghost exit-s" href="../index.html">Semua lab</a><span class="mid"><a class="btn btn--ghost" href="../index.html">Keluar ke daftar lab</a><a class="btn" href="../../materi/modul-${pad(I.dipakai[0][0])}/index.html#${I.dipakai[0][1]}">Baca materinya (Modul ${I.dipakai[0][0]})</a><a class="btn" href="../../latihan/index.html">Latihan</a></span>${labNext(id)}</div></nav>` }));
}

/* ---------- Modul ---------- */
const order = ids;
let sectionErr = 0;
const CONT = {};
const list = (a) => `<ul>${a.map((t) => `<li>${t}</li>`).join("")}</ul>`;
const langkahHtml = (C) => (C.langkah || []).map(([t, h]) => `<details class="callout callout--bukti"><summary>${t}</summary><div class="callout__body">${h}</div></details>`).join("");
const istilahHtml = (C) => (C.istilah && C.istilah.length) ? `<dl>${C.istilah.map(([a, d]) => `<dt>${a}</dt><dd>${d}</dd>`).join("")}</dl>` : "";
for (const n of order) {
  const C = (await import(pathToFileURL(path.join(path.dirname(fileURLToPath(import.meta.url)), "content", `m${pad(n)}.mjs`)).href)).default;
  const M = MODUL[n], secIds = C.sections.map((s) => s.id);
  for (const [a] of M.anchors) if (a !== "rangkuman" && !secIds.includes(a)) { console.error(`modul ${n}: anchor ${a} tidak ada`); sectionErr++; }
  CONT[n] = C;
  const prev = n > 1 ? `<a class="btn" href="../modul-${pad(n - 1)}/index.html">← Modul ${n - 1}</a>` : `<a class="btn" href="../index.html">← Daftar materi</a>`;
  const next = n < 10 ? `<a class="btn btn--primary" href="../modul-${pad(n + 1)}/index.html">Modul ${n + 1} →</a>` : `<a class="btn btn--primary" href="../../rangkuman/index.html">Rangkuman →</a>`;
  const labs = M.lab.length ? `<a class="btn" href="../../lab/${M.lab[0]}/index.html">Coba di Lab</a>` : "";
  const toc = [...C.sections.map((s) => [s.id, s.title]), ["rangkuman", "Rangkuman modul"]].map(([a, t]) => `<li><a href="#${a}">${t}</a></li>`).join("");
  const body = `
<div class="read-bar" aria-hidden="true"><i></i></div>
<div class="wrap"><div class="mod-head"><span class="n">${pad(n)}</span><span class="margin-note">Bagian ${M.bagian} · ${BAGIAN[M.bagian].nama}</span><h1>${M.judul}</h1><p class="lead" style="margin-bottom:.4rem">${C.janji}</p><div class="meta"><span class="chip">±${M.menit} menit baca</span>${M.lab.map((l) => `<a class="chip" href="../../lab/${l}/index.html">Lab: ${LAB[l].nama}</a>`).join("")}<a class="chip" href="../../latihan/sesi/index.html?m=${n}">Latihan</a></div></div>
<div class="reading-layout">
<nav class="toc" aria-label="Daftar isi"><h4>Di halaman ini</h4><ol>${toc}</ol></nav>
<article class="reading" data-modul="${n}">
<details class="toc-mobile card" style="padding:.4rem 1rem"><summary>Daftar isi</summary><ol>${toc}</ol></details>
${co("rangkum", "Di bab ini kamu akan", `<ul>${C.tujuan.map((t) => `<li>${t}</li>`).join("")}</ul>`)}
${C.sections.map((s) => `<section id="${s.id}"><h2>${s.title}</h2>${s.html.replace(/<table/g, '<div class="tablewrap"><table').replace(/<\/table>/g, "</table></div>")}</section>`).join("\n")}
<section id="rangkuman"><h2>Rangkuman modul</h2><div class="sumbox"><h3>Poin penting</h3>${list(C.rangkum)}</div>${(C.langkah || []).length ? `<div class="sumbox"><h3>Prosedur baku</h3>${langkahHtml(C)}</div>` : ""}<div class="sumgrid">${(C.kesalahan || []).length ? `<div class="sumbox"><h3>Kesalahan yang sering terjadi</h3>${list(C.kesalahan)}</div>` : ""}${istilahHtml(C) ? `<div class="sumbox"><h3>Istilah</h3>${istilahHtml(C)}</div>` : ""}</div><p class="cap">Lembar rumus semua modul ada di <a href="../../rangkuman/index.html">Rangkuman</a>.</p></section>

</article></div></div>
<nav class="actionbar" aria-label="Navigasi modul"><div class="wrap">${prev}<a class="btn btn--ghost exit-s" href="../index.html">Daftar materi</a><span class="mid"><a class="btn btn--ghost" href="../index.html">Keluar ke daftar materi</a>${labs}<a class="btn" href="../../latihan/sesi/index.html?m=${n}">Latihan modul ini</a></span>${next}</div></nav>`;
  w(`materi/modul-${pad(n)}/index.html`, page({ title: `Modul ${n}: ${M.judul}`, depth: 2, active: "materi", extra: [...LA, "widgets", "widgets-modul"], desc: M.ringkas, body }));
}

/* ---------- Latihan ---------- */
w("latihan/index.html", page({ title: "Latihan", depth: 1, active: "latihan", extra: [...LA, "lab-common", ...BANKS, "home"], body: `
<div class="wrap"><section class="block"><span class="margin-note">Latihan</span><h1>Sepuluh set soal</h1><p class="lead">Sepuluh soal per modul. Pilih cara berlatih yang sesuai: belajar sambil dibantu, atau menguji diri dengan waktu.</p>
<div class="mode-info"><div class="sumbox"><h3>Mulai · latihan bertahap</h3><ul><li>10 soal, urut dari mudah ke sulit</li><li>Ada petunjuk bertahap dan tombol soal baru</li><li>Pembahasan langsung muncul setelah menjawab</li><li>Tanpa batas waktu</li></ul></div><div class="sumbox"><h3>Tantangan · uji diri</h3><ul><li>6 soal sedang dan tantang, urutan diacak</li><li>Waktu 8 menit untuk seluruh sesi</li><li>Tanpa petunjuk; angka soal selalu baru</li><li>Pembahasan baru muncul di akhir; skor berbobot (sedang 2, tantang 3)</li></ul></div><div class="sumbox"><h3>Ulangi yang salah</h3><ul><li>Hanya soal yang pernah salah</li><li>Seperti Mulai, dengan petunjuk dan pembahasan</li></ul></div></div>
<div class="grid">${ids.map((n) => `<div class="card card--modul" data-modul="${n}"><span class="n">${pad(n)}</span><span class="status" data-status></span><h3>${MODUL[n].judul}</h3><p class="cap">10 soal · <span data-skor="${n}"></span></p><div class="row"><a class="btn btn--small btn--primary" href="sesi/index.html?m=${n}">Mulai latihan</a><a class="btn btn--small" href="sesi/index.html?m=${n}&mode=tantang">Tantangan 8 menit</a><a class="btn btn--small" data-salah="${n}" href="sesi/index.html?m=${n}&mode=salah">Ulangi yang salah</a></div></div>`).join("")}</div>
<div class="row" id="reset-box" style="margin-top:2rem"></div></section></div>`, }));
w("latihan/sesi/index.html", page({ title: "Sesi latihan", depth: 2, active: "latihan", extra: [...LA.slice(0, 1), "lab-common", ...BANKS.map((b) => b), "quiz"], body: `<div class="wrap"><section class="block" style="max-width:1080px;margin:0 auto"><div id="quiz-root"><p>Memuat soal…</p></div><noscript><p>Latihan membutuhkan JavaScript.</p></noscript></section></div>` }));

/* ---------- Rangkuman ---------- */
w("rangkuman/index.html", page({ title: "Rangkuman", depth: 1, active: "rangkuman", extra: ["lab-common", "rangkuman"], body: `
<div class="wrap"><section class="block"><span class="margin-note no-print">Lembar contekan</span><h1>Rangkuman rumus</h1><p class="lead no-print">Satu blok per modul: rumus kunci, aturan "jika begini, lakukan itu", poin penting, prosedur baku, kesalahan yang sering terjadi, dan istilah.</p>
<div class="row no-print" style="margin-bottom:1.2rem"><label class="fld" style="flex:1;min-width:220px">Cari istilah<input type="text" id="cari" autocomplete="off" placeholder="mis. determinan, invers, eigen"></label><button class="btn btn--small" id="buka" type="button">Buka semua</button><button class="btn btn--small" id="tutup" type="button">Tutup semua</button><button class="btn btn--small" id="cetak" type="button">Cetak</button></div>
<p id="tak-ada" style="display:none">Tidak ada blok yang cocok.</p>
<div class="map-chips no-print">${ids.map((n) => `<a class="chip" href="#m${n}">${n}. ${MODUL[n].judul}</a>`).join("")}</div>
<div class="sheet-grid">${ids.map((n) => { const M = MODUL[n], C = CONT[n]; return `<details class="card sheet-block" id="m${n}" open style="margin-bottom:1.2rem"><summary>Modul ${n} · ${M.judul}</summary><div class="stack" style="margin-top:.8rem"><div class="sumgrid"><div class="sumbox"><h3>Rumus kunci</h3>${M.rumus.map((r) => `<p>$$${r}$$</p>`).join("")}</div><div class="sumbox"><h3>Jika begini, lakukan ini</h3><ul class="rules">${M.aturan.map(([a, b]) => `<li><strong>${a}</strong> → ${b}</li>`).join("")}</ul></div></div><div class="sumbox"><h3>Poin penting</h3>${list(C.rangkum)}</div>${(C.langkah || []).length ? `<div class="sumbox"><h3>Prosedur baku</h3>${langkahHtml(C)}</div>` : ""}<div class="sumgrid">${(C.kesalahan || []).length ? `<div class="sumbox"><h3>Kesalahan yang sering terjadi</h3>${list(C.kesalahan)}</div>` : ""}${istilahHtml(C) ? `<div class="sumbox"><h3>Istilah</h3>${istilahHtml(C)}</div>` : ""}</div><div class="row no-print"><a class="btn btn--small" href="../materi/modul-${pad(n)}/index.html">Buka Modul ${n}</a><button type="button" class="btn btn--small btn--ghost" data-tex="${M.rumus.join(" \\\\ ").replace(/"/g, "&quot;")}">Salin LaTeX</button></div></div></details>`; }).join("")}</div></section></div>` }));

/* ---------- Styleguide internal (tidak ditautkan dari nav) ---------- */
w("_styleguide.html", page({ title: "Styleguide", depth: 0, active: "", extra: [...LA, "lab-common", "widgets", "widgets-modul"], body: `
<div class="wrap"><section class="block"><span class="margin-note">Internal</span><h1>Styleguide</h1><p class="lead">Semua komponen. Ganti tema dengan tombol di navigasi untuk memeriksa mode terang dan gelap.</p>
<h2>Tombol</h2><div class="row"><button class="btn btn--primary">Utama</button><button class="btn">Sekunder</button><button class="btn btn--ghost">Ghost</button><button class="btn btn--danger">Hapus</button><button class="btn" disabled>Nonaktif</button></div>
<h2 style="margin-top:2rem">Chip dan status</h2><div class="row"><span class="chip chip--mudah">Mudah</span><span class="chip chip--sedang">Sedang</span><span class="chip chip--tantang">Tantang</span><span class="chip chip--selesai">Selesai</span></div>
<h2 style="margin-top:2rem">Callout</h2>${["intuisi", "definisi", "teorema", "contoh", "awas", "coba", "rangkum"].map((k) => co(k, null, "<p>Contoh isi callout dengan rumus $a^2+b^2=c^2$.</p>")).join("")}
<h2 style="margin-top:2rem">Matriks</h2><p>$\\begin{pmatrix}1&2\\\\3&4\\end{pmatrix}$ dan versi HTML: <span class="matrix" style="grid-template-columns:repeat(2,auto)"><span class="c">1</span><span class="c">2</span><span class="c">3</span><span class="c">4</span></span></p>
<h2 style="margin-top:2rem">Kartu</h2><div class="grid"><div class="card"><h3>Kartu</h3><p>Garis tegas dan stamp shadow.</p></div>${mCard(1).replace("MATERI", "materi/")}</div>
<h2 style="margin-top:2rem">Widget</h2><div class="widget" data-widget="det-slider"><span class="wtitle">Determinan sebagai luas</span></div>
</section></div>` }));

/* ---------- Konfigurasi portal & repo ---------- */
w("modul.config.json", JSON.stringify({ name: "Aljabar Linear", slug: "aljabar-linear", description: "Materi, lab simulasi, dan latihan soal aljabar linear: matriks, SPL, determinan, ruang vektor, eigen, dan transformasi linear.", type: "module", order: 0, version: "1.0.0", is_restricted: false, authors: [], tags: ["aljabar-linear", "matriks", "vektor", "eigen", "simulasi"] }, null, 2) + "\n");

if (sectionErr) { console.error("Build selesai dengan", sectionErr, "kesalahan struktur."); process.exit(1); }
console.log("Build selesai:", ROOT);
