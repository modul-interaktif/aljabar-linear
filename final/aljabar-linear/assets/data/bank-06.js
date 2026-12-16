(function () {
  "use strict";
  var ALIN = (window.ALIN = window.ALIN || { bank: {} }), la = ALIN.la, F = la.F, M = la.M, bu = ALIN.bu, Q = bu.Q, pm = bu.pm;
  ALIN.bank[6] = [
    Q("m6-001", "mudah", "number", 6, "ruang-kolom", "Rank", { prompt: "Berapa rank $\\begin{pmatrix}1&2\\\\2&4\\end{pmatrix}$?", answer: "1", hints: ["Baris kedua adalah dua kali baris pertama."], solution: "Hanya satu baris yang bebas, jadi rank 1." }),
    Q("m6-002", "mudah", "mcq", 6, "rank-nulitas", "Teorema rank-nulitas", { prompt: "Untuk $A$ berordo $m\\times n$, $\\operatorname{rank}A+\\operatorname{nulitas}A$ sama dengan:", options: ["$n$", "$m$", "$mn$", "$m+n$"], answer: 0, solution: "$n$, banyak kolom." }),
    Q("m6-003", "mudah", "number", 6, "rank-nulitas", "Nulitas", { prompt: "Matriks berordo $3\\times5$ memiliki rank 2. Berapa nulitasnya?", answer: "3", hints: ["Nulitas $=n-\\operatorname{rank}$."], solution: "$5-2=3$." }),
    Q("m6-004", "mudah", "tf", 6, "ruang-baris", "Rank baris dan kolom", { prompt: "$\\operatorname{rank}A=\\operatorname{rank}A^T$.", answer: true, solution: "Benar: rank baris sama dengan rank kolom." }),
    Q("m6-005", "sedang", "number", 6, "ruang-kolom", "Rank", { gen: function (r) {
      var a = bu.rmat(r, 1, 3, -3, 4)[0], b = bu.rmat(r, 1, 3, -3, 4)[0], c = a.map(function (x, i) { return x + b[i]; }), A = [a, b, c], rk = M.rank(M.from(A));
      return { prompt: "Berapa rank " + "$" + pm(A) + "$?", answer: String(rk), solution: "Baris 3 adalah jumlah baris 1 dan 2, sehingga rank paling banyak 2; hasil reduksi: " + rk + "." };
    }, prompt: "", answer: "2", hints: ["Adakah baris yang merupakan kombinasi baris lain?"], solution: "" }),
    Q("m6-006", "sedang", "matrix", 6, "ruang-baris", "RREF", { prompt: "Tentukan RREF dari $\\begin{pmatrix}1&2&1\\\\2&4&3\\\\3&6&4\\end{pmatrix}$.", answer: [["1", "2", "0"], ["0", "0", "1"], ["0", "0", "0"]], hints: ["$R_2-2R_1$, $R_3-3R_1$, $R_3-R_2$, lalu $R_1-R_2$."], solution: "Hasil reduksi: $\\begin{pmatrix}1&2&0\\\\0&0&1\\\\0&0&0\\end{pmatrix}$." }),
    Q("m6-007", "sedang", "mcq", 6, "ruang-kolom", "Basis ruang kolom", { prompt: "Basis ruang kolom $A$ diperoleh dari:", options: ["Kolom $A$ semula pada posisi kolom pivot", "Kolom bentuk eselon pada posisi kolom pivot", "Baris tak nol bentuk eselon", "Variabel bebas"], answer: 0, solution: "Baris-baris eselon membangun ruang baris, bukan ruang kolom. OBE mengubah isi kolom, jadi ambil kolom aslinya." }),
    Q("m6-008", "sedang", "number", 6, "ruang-nol", "Nulitas", { prompt: "Berapa nulitas $\\begin{pmatrix}1&1&1\\end{pmatrix}$ (matriks $1\\times3$)?", answer: "2", hints: ["Rank-nya 1 dan banyak kolomnya 3."], solution: "$3-1=2$." }),
    Q("m6-009", "tantang", "number", 6, "rank-nulitas", "Rank Aᵀ", { prompt: "$A$ berordo $4\\times4$ dengan rank 3. Berapa nulitas $A^T$?", answer: "1", hints: ["$\\operatorname{rank}A^T=\\operatorname{rank}A$. $A^T$ juga $4\\times4$."], solution: "$\\operatorname{rank}A^T=3$, jadi nulitasnya $4-3=1$." }),
    Q("m6-010", "tantang", "classify", 6, "rank-nulitas", "Konsistensi SPL", { prompt: "Pada SPL $A\\mathbf{x}=\\mathbf{b}$, $\\operatorname{rank}A=2$ dan $\\operatorname{rank}[A\\mid\\mathbf{b}]=3$. SPL ini:", options: ["Konsisten", "Tak konsisten"], answer: 1, solution: "Konsisten hanya bila kedua rank sama; di sini berbeda, jadi $\\mathbf{b}\\notin\\operatorname{Col}(A)$." }),
  ];
})();
