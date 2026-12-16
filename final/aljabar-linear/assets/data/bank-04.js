(function () {
  "use strict";
  var ALIN = (window.ALIN = window.ALIN || { bank: {} }), la = ALIN.la, F = la.F, M = la.M, bu = ALIN.bu, Q = bu.Q, pm = bu.pm;
  var K = ["Tunggal", "Tak hingga", "Tak konsisten"];
  ALIN.bank[4] = [
    Q("m4-001", "mudah", "classify", 4, "klasifikasi", "Klasifikasi solusi", {
      prompt: "Reduksi matriks augmented sebuah SPL menghasilkan $\\left[\\begin{array}{cc|c}1&1&2\\\\0&0&3\\end{array}\\right]$. SPL ini memiliki solusi:", options: K, answer: 2, hints: ["Baca baris kedua sebagai persamaan."], solution: "Baris kedua berarti $0=3$, mustahil. Tak konsisten." }),
    Q("m4-002", "mudah", "number", 4, "cramer", "Aturan Cramer", {
      prompt: "Dari $2x+y=5$ dan $x+3y=10$, berapa $x$?", answer: "1", hints: ["$x=\\det A_1/\\det A$."], solution: "$\\det A=5$, $\\det A_1=\\det\\begin{pmatrix}5&1\\\\10&3\\end{pmatrix}=5$. $x=1$." }),
    Q("m4-003", "mudah", "tf", 4, "homogen", "SPL homogen", {
      prompt: "SPL homogen $A\\mathbf{x}=\\mathbf{0}$ selalu memiliki paling sedikit satu solusi.", answer: true, solution: "Benar. $\\mathbf{x}=\\mathbf{0}$ selalu memenuhi (solusi trivial)." }),
    Q("m4-004", "mudah", "mcq", 4, "klasifikasi", "Variabel lebih banyak", {
      prompt: "SPL konsisten dengan 2 persamaan dan 3 variabel memiliki:", options: ["Tak hingga solusi", "Tepat satu solusi", "Tepat dua solusi", "Tidak ada solusi"], answer: 0, hints: ["Banyak pivot paling banyak 2, sedangkan variabelnya 3."], solution: "Pivot paling banyak 2 < 3, jadi ada variabel bebas dan solusinya tak hingga." }),
    Q("m4-005", "sedang", "number", 4, "bentuk-matriks", "Solusi SPL 2×2", { gen: function (r) {
      var x = r.int(-4, 5), y = r.int(-4, 5), a, b, c, d, g = 0; do { a = r.nz(-3, 4); b = r.nz(-3, 4); c = r.nz(-3, 4); d = r.nz(-3, 4); } while (a * d - b * c === 0 && g++ < 30);
      if (a * d - b * c === 0) { a = 1; b = 1; c = 1; d = -1; }
      var e = a * x + b * y, f = c * x + d * y;
      return { prompt: "Selesaikan $" + a + "x+" + "(" + b + ")y=" + e + "$ dan $" + c + "x+(" + d + ")y=" + f + "$. Berapa $x$?", answer: String(x), solution: "Eliminasi atau Cramer memberi $x=" + x + "$ dan $y=" + y + "$." };
    }, prompt: "", answer: "0", hints: ["Pakai eliminasi atau aturan Cramer."], solution: "" }),
    Q("m4-006", "sedang", "classify", 4, "klasifikasi", "Klasifikasi", {
      prompt: "$x+y+z=3$ dan $2x+2y+3z=7$ memiliki solusi:", options: K, answer: 1, hints: ["Reduksi. Adakah baris yang tak konsisten? Berapa pivotnya?"], solution: "Hasil reduksi: $z=1$ dan $x+y=2$. Ada satu variabel bebas, solusinya tak hingga." }),
    Q("m4-007", "sedang", "number", 4, "homogen", "Nulitas", {
      prompt: "Berapa banyak variabel bebas pada SPL homogen dengan matriks koefisien $\\begin{pmatrix}1&2&0&1\\\\2&4&1&4\\\\3&6&1&5\\end{pmatrix}$?", answer: "2", hints: ["Banyak variabel dikurangi rank."], solution: "Rank 2, banyak variabel 4, jadi $4-2=2$ variabel bebas." }),
    Q("m4-008", "sedang", "matrix", 4, "bentuk-matriks", "Solusi SPL 3×3", {
      prompt: "Tuliskan solusi $x+y+z=6$, $2y+5z=-4$, $2x+5y-z=27$ sebagai vektor kolom $(x,y,z)^T$.", answer: [["5"], ["3"], ["-2"]], hints: ["Reduksi matriks augmented, lalu substitusi mundur."], lab: { href: "../../lab/eliminasi/index.html?mode=spl&A=1,1,1,6;0,2,5,-4;2,5,-1,27", label: "Cek dengan Lab Eliminasi" },
      solution: "$z=-2$, $y=3$, $x=5$." }),
    Q("m4-009", "tantang", "number", 4, "klasifikasi", "SPL dengan parameter", {
      prompt: "SPL $x+y=1$ dan $2x+ky=2$ memiliki tak hingga solusi. Berapa $k$?", answer: "2", hints: ["Kedua persamaan harus sebanding."], solution: "Persamaan kedua harus $2\\times$ persamaan pertama: $2x+2y=2$, sehingga $k=2$." }),
    Q("m4-010", "tantang", "classify", 4, "klasifikasi", "SPL dengan parameter", {
      prompt: "Untuk $k=3$, SPL $x+y=1$ dan $2x+2y=k$ memiliki solusi:", options: K, answer: 2, solution: "$R_2-2R_1$ memberi $0=k-2=1$, mustahil. Tak konsisten." }),
  ];
})();
