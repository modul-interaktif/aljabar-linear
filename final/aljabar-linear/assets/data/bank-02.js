(function () {
  "use strict";
  var ALIN = (window.ALIN = window.ALIN || { bank: {} }), la = ALIN.la, F = la.F, M = la.M, bu = ALIN.bu, Q = bu.Q, pm = bu.pm;
  ALIN.bank[2] = [
    Q("m2-001", "mudah", "mcq", 2, "obe", "Operasi baris elementer", {
      prompt: "Manakah yang <em>bukan</em> operasi baris elementer?", options: ["Menukar dua baris", "Mengalikan satu baris dengan 0", "Menambahkan kelipatan satu baris ke baris lain", "Mengalikan satu baris dengan 3"], answer: 1,
      hints: ["Skalar pada OBE jenis (2) harus tak nol."], solution: "Mengalikan baris dengan 0 menghilangkan informasi dan tidak dapat dibalik, sehingga bukan OBE." }),
    Q("m2-002", "mudah", "classify", 2, "eselon", "Bentuk eselon", {
      prompt: "Matriks $\\begin{pmatrix}1&2&0\\\\0&0&1\\\\0&0&0\\end{pmatrix}$ berada dalam bentuk:", options: ["Bukan eselon", "Eselon baris, belum tereduksi", "Eselon baris tereduksi (RREF)"], answer: 2,
      hints: ["Periksa: pivot bernilai 1 dan satu-satunya entri tak nol di kolomnya."], solution: "Pivot di kolom 1 dan 3 bernilai 1, entri lain di kolom itu nol, baris nol di bawah. Jadi RREF." }),
    Q("m2-003", "mudah", "number", 2, "eselon", "Rank", {
      prompt: "Berapa rank $\\begin{pmatrix}1&2&1\\\\2&4&3\\\\3&6&4\\end{pmatrix}$?", answer: "2", hints: ["Reduksi dulu, lalu hitung banyak pivot."], solution: "Bentuk eselonnya memiliki dua pivot (kolom 1 dan 3), jadi rank 2." }),
    Q("m2-004", "mudah", "tf", 2, "obe", "OBE dan solusi", {
      prompt: "Menukar dua baris pada matriks augmented tidak mengubah himpunan solusi SPL.", answer: true, solution: "Benar. Menukar dua baris hanya mengubah urutan persamaan." }),
    Q("m2-005", "sedang", "matrix", 2, "invers", "Invers 2×2", { gen: function (r) {
      var a = r.int(1, 4), b = r.int(1, 4), A = [[1, a], [b, 1 + a * b]], I = [[1 + a * b, -a], [-b, 1]];
      return { prompt: "Tentukan $A^{-1}$ bila $A=" + pm(A) + "$.", answer: bu.mstr(M.from(I)),
        solution: "$\\det A=" + (1 + a * b) + "-" + (a * b) + "=1$. Dengan rumus, $A^{-1}=" + pm(I) + "$." };
    }, prompt: "", answer: [["0", "0"], ["0", "0"]], hints: ["Rumus 2×2: tukar diagonal utama, ganti tanda diagonal lain, bagi dengan determinan.", "Hitung determinannya dulu."], solution: "" }),
    Q("m2-006", "sedang", "classify", 2, "invers", "Keberadaan invers", {
      prompt: "Matriks $\\begin{pmatrix}2&4\\\\1&2\\end{pmatrix}$:", options: ["Memiliki invers", "Tidak memiliki invers"], answer: 1, hints: ["Baris pertama adalah dua kali baris kedua."], solution: "Reduksi memberi baris nol, atau $ad-bc=4-4=0$. Tidak memiliki invers." }),
    Q("m2-007", "sedang", "order", 2, "invers", "Mencari invers", {
      prompt: "Urutkan langkah mencari invers $A=\\begin{pmatrix}1&2\\\\3&7\\end{pmatrix}$ dengan Gauss-Jordan.", items: ["Tulis matriks $[A\\mid I]$.", "$R_2\\leftarrow R_2-3R_1$.", "$R_1\\leftarrow R_1-2R_2$.", "Baca $A^{-1}$ dari sisi kanan."], answer: [0, 1, 2, 3],
      solution: "Mulai dari $[A\\mid I]$, nolkan entri di bawah pivot pertama, lalu entri di atas pivot kedua; sisi kanan menjadi $A^{-1}$." }),
    Q("m2-008", "sedang", "matrix", 2, "invers", "Invers hasil kali", {
      prompt: "Jika $A^{-1}=\\begin{pmatrix}1&1\\\\0&1\\end{pmatrix}$ dan $B^{-1}=\\begin{pmatrix}1&0\\\\1&1\\end{pmatrix}$, tentukan $(AB)^{-1}$.", answer: [["1", "1"], ["1", "2"]],
      hints: ["$(AB)^{-1}=B^{-1}A^{-1}$, urutannya terbalik."], solution: "$B^{-1}A^{-1}=\\begin{pmatrix}1&0\\\\1&1\\end{pmatrix}\\begin{pmatrix}1&1\\\\0&1\\end{pmatrix}=\\begin{pmatrix}1&1\\\\1&2\\end{pmatrix}$." }),
    Q("m2-009", "tantang", "matrix", 2, "invers", "Invers 3×3", {
      prompt: "Tentukan invers $A=\\begin{pmatrix}1&2&3\\\\2&5&3\\\\1&0&8\\end{pmatrix}$.", answer: [["-40", "16", "9"], ["13", "-5", "-3"], ["5", "-2", "-1"]],
      hints: ["Reduksi $[A\\mid I]$. Bila hitungan tangan terasa panjang, pakai Lab Eliminasi untuk memeriksa."], lab: { href: "../../lab/eliminasi/index.html?mode=invers&A=1,2,3;2,5,3;1,0,8", label: "Cek dengan Lab Eliminasi" },
      solution: "Reduksi $[A\\mid I]$ sampai sisi kiri menjadi $I$; sisi kanan adalah $A^{-1}=\\begin{pmatrix}-40&16&9\\\\13&-5&-3\\\\5&-2&-1\\end{pmatrix}$." }),
    Q("m2-010", "tantang", "number", 2, "invers", "Syarat keberadaan invers", {
      prompt: "Untuk nilai $k$ berapa $\\begin{pmatrix}1&2\\\\3&k\\end{pmatrix}$ tidak memiliki invers?", answer: "6", hints: ["Tidak punya invers jika $ad-bc=0$."], solution: "$k-6=0\\Rightarrow k=6$." }),
  ];
})();
