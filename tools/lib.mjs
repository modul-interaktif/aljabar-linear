// Helper generator halaman Aljabar Linear. Semua link relatif + index.html eksplisit.
export const pad = (n) => String(n).padStart(2, "0");
export const rel = (depth) => (depth === 0 ? "./" : "../".repeat(depth));

const ICON = {
  intuisi: '<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-4 10.5c.7.7 1 1.5 1 2.5h6c0-1 .3-1.8 1-2.5A6 6 0 0 0 12 3z"/>',
  definisi: '<path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2V5zM4 19a2 2 0 0 1 2-2h13"/>',
  teorema: '<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/>',
  contoh: '<path d="M4 20l4-1 11-11-3-3L5 16l-1 4zM14 6l3 3"/>',
  awas: '<path d="M12 3l10 18H2L12 3zM12 10v5M12 18v.01"/>',
  coba: '<path d="M9 3h6M10 3v6l-5 9a2 2 0 0 0 2 3h10a2 2 0 0 0 2-3l-5-9V3"/>',
  bukti: '<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6l8-3zM9 12l2 2 4-4"/>',
  rangkum: '<path d="M8 6h12M8 12h12M8 18h12M4 6h.01M4 12h.01M4 18h.01"/>',
  book: '<path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2V5zM4 19a2 2 0 0 1 2-2h13M9 8h6"/>',
  flask: '<path d="M9 3h6M10 3v6l-5 9a2 2 0 0 0 2 3h10a2 2 0 0 0 2-3l-5-9V3M8 15h8"/>',
  check: '<path d="M4 12l5 5L20 6M4 20h16"/>',
};
export const icon = (k, cls = "ico") => `<svg class="${cls}" viewBox="0 0 24 24" aria-hidden="true">${ICON[k]}</svg>`;

const LABEL = { intuisi: "Intuisi", definisi: "Definisi", teorema: "Teorema", contoh: "Contoh", awas: "Perhatikan", coba: "Coba sendiri", rangkum: "Ringkasan", bukti: "Bukti" };
// kind: intuisi|definisi|teorema|contoh|awas|coba|rangkum ; title: judul tambahan ("Definisi 1.1"); html: isi
export function co(kind, title, html) {
  const t = title || LABEL[kind];
  return `<aside class="callout callout--${kind}"><span class="callout__ico">${icon(kind, "")}</span><b class="callout__title">${t}</b><div class="callout__body">${html}</div></aside>`;
}
export function bukti(title, html) {
  return `<details class="callout callout--bukti"><summary>${title || "Bukti"}</summary><div class="callout__body">${html}</div></details>`;
}
export const term = (key, text) => `<span class="term" data-term="${key}">${text || key}</span>`;
export const widget = (name, title, extra = "") => `<div class="widget" data-widget="${name}" ${extra}><span class="wtitle">${title}</span></div>`;
export const labCard = (labId, labName, blurb, query = "", depth = 2) =>
  co("coba", "Coba di Lab", `<p>${blurb}</p><p><a class="btn btn--small" href="${rel(depth)}lab/${labId}/index.html${query}">Buka ${labName}</a></p>`);

export function head({ title, depth, desc = "", extraCss = [] }) {
  const r = rel(depth);
  const css = ["tokens", "base", "components", ...extraCss].map((c) => `<link rel="stylesheet" href="${r}assets/css/${c}.css">`).join("\n");
  return `<!doctype html>
<html lang="id" data-theme="dark">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${title}</title>
<meta name="description" content="${desc || "Belajar aljabar linear: materi, lab simulasi, dan latihan soal."}">
<script>try{var t=JSON.parse(localStorage.getItem("alin:v1:theme"));document.documentElement.setAttribute("data-theme",t==="light"?"light":"dark")}catch(e){}</script>
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Figtree:wght@400;500;700&family=Fraunces:opsz,wght,SOFT@9..144,600..700,0..100&family=JetBrains+Mono:wght@400;600&display=swap" rel="stylesheet">
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/katex@0.16.11/dist/katex.min.css">
${css}
</head>`;
}

const NAV = [["materi", "Materi"], ["lab", "Lab"], ["latihan", "Latihan"], ["rangkuman", "Rangkuman"]];
export function header(depth, active) {
  const r = rel(depth);
  const links = NAV.map(([k, n]) => `<a href="${r}${k}/index.html"${active === k ? ' aria-current="page"' : ""}>${n}</a>`).join("");
  return `<a class="skip" href="#main">Lompat ke konten</a>
<header class="site-header"><div class="wrap nav">
<a class="logo" href="${r}index.html"><i>[ ]</i>Aljabar Linear</a>
<nav class="nav-links" id="nav-links" aria-label="Utama">${links}
<button class="icon-btn theme-btn" type="button" aria-pressed="false" aria-label="Ganti tema"><svg class="i-sun" viewBox="0 0 24 24"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.4 1.4M17.6 17.6L19 19M5 19l1.4-1.4M17.6 6.4L19 5"/></svg><svg class="i-moon" viewBox="0 0 24 24"><path d="M20 14.5A8 8 0 0 1 9.5 4 8 8 0 1 0 20 14.5z"/></svg><span class="sr-only theme-label">Tema</span></button>
</nav>
<button class="icon-btn menu-btn" type="button" aria-controls="nav-links" aria-expanded="false" aria-label="Buka menu"><svg viewBox="0 0 24 24"><path d="M4 7h16M4 12h16M4 17h16"/></svg></button>
</div></header>`;
}

export function footer(depth) {
  const r = rel(depth);
  return `<footer class="site-footer"><div class="wrap">
<div class="foot-cols">
<div><h4>Materi</h4><a href="${r}materi/index.html">Sepuluh modul</a><a href="${r}rangkuman/index.html">Rangkuman rumus</a></div>
<div><h4>Lab</h4><a href="${r}lab/eliminasi/index.html">Lab Eliminasi</a><a href="${r}lab/eigen/index.html">Penjelajah Eigen</a><a href="${r}lab/kalkulator/index.html">Kalkulator Matriks</a></div>
<div><h4>Latihan</h4><a href="${r}latihan/index.html">Sesi per modul</a></div>
</div>
<div>© 2026 Aljabar Linear. Progres belajar hanya disimpan di perangkat ini.</div>
</div></footer>`;
}

const CORE = ["progress", "theme", "nav", "math"];
export function scripts(depth, extra = [], { katex = true } = {}) {
  const r = rel(depth);
  const k = katex ? `<script defer src="https://cdn.jsdelivr.net/npm/katex@0.16.11/dist/katex.min.js"></script>\n<script defer src="https://cdn.jsdelivr.net/npm/katex@0.16.11/dist/contrib/auto-render.min.js"></script>\n` : "";
  const list = [...CORE, "../data/modul-meta", "tooltips", ...extra];
  const s = list.map((f) => `<script defer src="${f.startsWith("../data/") ? `${r}assets/data/${f.slice(8)}` : `${r}assets/js/${f}`}.js"></script>`).join("\n");
  return k + s;
}

export function page({ title, depth, active, body, extra = [], css = [], desc = "", mainClass = "" }) {
  return `${head({ title: `${title} · Aljabar Linear`, depth, desc, extraCss: css })}
<body>
${header(depth, active)}
<main id="main" class="${mainClass}">
${body}
</main>
${footer(depth)}
${scripts(depth, extra)}
</body>
</html>
`;
}
