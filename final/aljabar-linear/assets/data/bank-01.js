(function () {
  "use strict";
  var ALIN = (window.ALIN = window.ALIN || { bank: {} }), la = ALIN.la, F = la.F, M = la.M, bu = ALIN.bu, Q = bu.Q, pm = bu.pm;
  ALIN.bank[1] = [
    Q("m1-001", "mudah", "mcq", 1, "perkalian", "Perkalian matriks", {
      prompt: "$A$ berordo $3\\times4$ dan $B$ berordo $4\\times2$. Berapa ordo $AB$?",
      options: ["$3\\times2$", "$4\\times4$", "$2\\times3$", "$AB$ tidak terdefinisi"], answer: 0,
      hints: ["Syaratnya: banyak kolom $A$ sama dengan banyak baris $B$.", "Hasilnya berordo (baris $A$) $\\times$ (kolom $B$)."],
      solution: "Kolom $A$ (4) sama dengan baris $B$ (4), jadi $AB$ terdefinisi dan berordo $3\\times2$." }),
    Q("m1-002", "mudah", "number", 1, "perkalian", "Perkalian matriks", { gen: function (r) {
      var A = bu.rmat(r, 2, 2, -3, 4), B = bu.rmat(r, 2, 2, -3, 4), C = M.mul(M.from(A), M.from(B));
      return { prompt: "Diberikan $A=" + pm(A) + "$ dan $B=" + pm(B) + "$. Hitung entri baris 2 kolom 1 dari $AB$.", answer: F.str(C[1][0]),
        solution: "$(AB)_{21}=" + A[1][0] + "\\cdot" + B[0][0] + "+" + A[1][1] + "\\cdot" + B[1][0] + "=" + F.str(C[1][0]) + "$." };
    }, prompt: "", answer: "0", hints: ["Entri baris 2 kolom 1: kalikan baris 2 dari $A$ dengan kolom 1 dari $B$.", "Kalikan pasangan entri, lalu jumlahkan."], solution: "" }),
    Q("m1-003", "mudah", "tf", 1, "perkalian", "Tidak komutatif", {
      prompt: "Untuk dua matriks persegi berordo sama, $AB=BA$ selalu berlaku.", answer: false,
      hints: ["Coba contoh $A=\\begin{pmatrix}1&2\\\\3&4\\end{pmatrix}$, $B=\\begin{pmatrix}0&1\\\\1&0\\end{pmatrix}$."],
      solution: "Salah. Untuk contoh itu $AB=\\begin{pmatrix}2&1\\\\4&3\\end{pmatrix}\\ne BA=\\begin{pmatrix}3&4\\\\1&2\\end{pmatrix}$." }),
    Q("m1-004", "mudah", "classify", 1, "jenis", "Jenis matriks", {
      prompt: "Matriks $\\begin{pmatrix}1&5\\\\5&2\\end{pmatrix}$ paling tepat disebut:", options: ["Simetris", "Diagonal", "Segitiga atas", "Identitas"], answer: 0,
      hints: ["Bandingkan $a_{12}$ dengan $a_{21}$."], solution: "$a_{12}=a_{21}=5$, jadi $A=A^T$: simetris. Entri di luar diagonal tidak nol, sehingga bukan diagonal maupun segitiga." }),
    Q("m1-005", "sedang", "matrix", 1, "operasi", "Penjumlahan dan skalar", { gen: function (r) {
      var A = bu.rmat(r, 2, 2, -4, 5), B = bu.rmat(r, 2, 2, -4, 5), k = r.pick([2, 3]);
      var C = M.sub(M.scale(k, M.from(A)), M.from(B));
      return { prompt: "Hitung $" + k + "A-B$ dengan $A=" + pm(A) + "$ dan $B=" + pm(B) + "$.", answer: bu.mstr(C),
        solution: "Kalikan tiap entri $A$ dengan " + k + ", lalu kurangkan entri $B$: $" + pm(C) + "$." };
    }, prompt: "", answer: [["0", "0"], ["0", "0"]], hints: ["Hitung $kA$ dulu entri demi entri.", "Kemudian kurangkan entri yang bersesuaian dari $B$."], solution: "" }),
    Q("m1-006", "sedang", "matrix", 1, "perkalian", "Perkalian matriks", { gen: function (r) {
      var A = bu.rmat(r, 2, 2, -3, 4), B = bu.rmat(r, 2, 2, -3, 4), C = M.mul(M.from(A), M.from(B));
      return { prompt: "Hitung $AB$ dengan $A=" + pm(A) + "$ dan $B=" + pm(B) + "$.", answer: bu.mstr(C),
        solution: "Tiap entri adalah baris dari $A$ dikali kolom dari $B$. Hasilnya $" + pm(C) + "$." };
    }, prompt: "", answer: [["0", "0"], ["0", "0"]], hints: ["Entri $(i,j)$ = baris $i$ dari $A$ dikali kolom $j$ dari $B$."], solution: "" }),
    Q("m1-007", "sedang", "number", 1, "transpos", "Transpos", {
      prompt: "Diberikan $A=\\begin{pmatrix}1&2&3\\\\4&5&6\\end{pmatrix}$. Berapa entri baris 3 kolom 1 dari $A^T$?", answer: "3",
      hints: ["$(A^T)_{ij}=a_{ji}$."], solution: "$(A^T)_{31}=a_{13}=3$." }),
    Q("m1-008", "sedang", "mcq", 1, "transpos", "Transpos hasil kali", {
      prompt: "Jika $AB$ terdefinisi, maka $(AB)^T$ sama dengan:", options: ["$B^TA^T$", "$A^TB^T$", "$AB$", "$A^T+B^T$"], answer: 0,
      hints: ["Urutan faktor berubah saat ditranspos."], solution: "Aturannya $(AB)^T=B^TA^T$. Urutan terbalik; $A^TB^T$ bahkan bisa tidak terdefinisi." }),
    Q("m1-009", "tantang", "matrix", 1, "perkalian", "Pangkat matriks", {
      prompt: "Untuk $A=\\begin{pmatrix}1&2\\\\3&4\\end{pmatrix}$, hitung $A^2-3A$.", answer: [["4", "4"], ["6", "10"]],
      hints: ["Hitung $A^2=A\\cdot A$ dulu.", "$A^2=\\begin{pmatrix}7&10\\\\15&22\\end{pmatrix}$."], solution: "$A^2=\\begin{pmatrix}7&10\\\\15&22\\end{pmatrix}$ dan $3A=\\begin{pmatrix}3&6\\\\9&12\\end{pmatrix}$. Selisihnya $\\begin{pmatrix}4&4\\\\6&10\\end{pmatrix}$." }),
    Q("m1-010", "tantang", "order", 1, "perkalian", "Menghitung satu entri hasil kali", {
      prompt: "Urutkan langkah menghitung entri $(AB)_{ij}$.", items: ["Pastikan banyak kolom $A$ sama dengan banyak baris $B$.", "Ambil baris ke-$i$ dari $A$ dan kolom ke-$j$ dari $B$.", "Kalikan entri-entri yang berpasangan.", "Jumlahkan semua hasil kali itu."], answer: [0, 1, 2, 3],
      solution: "Urutan tersebut mengikuti definisi $(AB)_{ij}=\\sum_k a_{ik}b_{kj}$." }),
  ];
})();
