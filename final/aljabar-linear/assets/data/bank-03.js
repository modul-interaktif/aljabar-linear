(function () {
  "use strict";
  var ALIN = (window.ALIN = window.ALIN || { bank: {} }), la = ALIN.la, F = la.F, M = la.M, bu = ALIN.bu, Q = bu.Q, pm = bu.pm;
  ALIN.bank[3] = [
    Q("m3-001", "mudah", "number", 3, "det-2x2", "Determinan 2×2", { gen: function (r) {
      var A = bu.rmat(r, 2, 2, -5, 6), d = A[0][0] * A[1][1] - A[0][1] * A[1][0];
      return { prompt: "Hitung $\\det" + pm(A) + "$.", answer: String(d), solution: "$ad-bc=(" + A[0][0] + ")(" + A[1][1] + ")-(" + A[0][1] + ")(" + A[1][0] + ")=" + d + "$." };
    }, prompt: "", answer: "0", hints: ["Pola $ad-bc$."], solution: "" }),
    Q("m3-002", "mudah", "mcq", 3, "sifat", "Determinan dan invers", {
      prompt: "Jika $\\det A=0$, maka:", options: ["$A$ tidak memiliki invers", "$A$ adalah matriks nol", "$A$ adalah matriks identitas", "$A$ pasti simetris"], answer: 0, solution: "$A$ memiliki invers jika dan hanya jika $\\det A\\ne0$." }),
    Q("m3-003", "mudah", "number", 3, "sifat", "Matriks diagonal", {
      prompt: "Hitung $\\det\\begin{pmatrix}3&0&0\\\\0&2&0\\\\0&0&5\\end{pmatrix}$.", answer: "30", hints: ["Determinan matriks segitiga adalah hasil kali diagonalnya."], solution: "$3\\cdot2\\cdot5=30$." }),
    Q("m3-004", "mudah", "tf", 3, "sifat", "Determinan jumlah", {
      prompt: "$\\det(A+B)=\\det A+\\det B$ selalu berlaku.", answer: false, solution: "Salah. Yang berlaku adalah $\\det(AB)=\\det A\\det B$. Misalnya $A=B=I_2$: $\\det(2I)=4\\ne2$." }),
    Q("m3-005", "sedang", "number", 3, "sarrus", "Aturan Sarrus", { gen: function (r) {
      var A = bu.rmat(r, 3, 3, -3, 4), d = M.det(M.from(A));
      return { prompt: "Hitung $\\det" + pm(A) + "$.", answer: F.str(d), solution: "Dengan aturan Sarrus atau ekspansi kofaktor diperoleh " + F.str(d) + ".", lab: { href: "../../lab/kalkulator/index.html?A=" + A.map(function (x) { return x.join(","); }).join(";") + "&op=det", label: "Cek dengan Kalkulator" } };
    }, prompt: "", answer: "0", hints: ["Jumlahkan tiga diagonal ke kanan, kurangi tiga diagonal ke kiri.", "Atau ekspansi kofaktor sepanjang baris 1."], solution: "" }),
    Q("m3-006", "sedang", "number", 3, "kofaktor", "Kofaktor", {
      prompt: "Pada $A=\\begin{pmatrix}1&2&3\\\\4&5&6\\\\7&8&10\\end{pmatrix}$, berapa kofaktor $C_{12}$?", answer: "2", hints: ["Buang baris 1 dan kolom 2, hitung determinan sisanya.", "Jangan lupa tanda $(-1)^{1+2}$."],
      solution: "Minor $M_{12}=\\det\\begin{pmatrix}4&6\\\\7&10\\end{pmatrix}=40-42=-2$. $C_{12}=(-1)^{3}(-2)=2$." }),
    Q("m3-007", "sedang", "number", 3, "sifat", "Determinan kelipatan", {
      prompt: "$A$ berordo $3\\times3$ dengan $\\det A=4$. Berapa $\\det(2A)$?", answer: "32", hints: ["Setiap dari 3 baris dikalikan 2."], solution: "Tiap baris dikali 2 memunculkan faktor 2, tiga kali: $2^3\\cdot4=32$." }),
    Q("m3-008", "sedang", "mcq", 3, "sifat", "Determinan dan OBE", {
      prompt: "$\\det A=5$. Dua baris ditukar, lalu baris 3 diganti dengan baris 3 ditambah $3\\times$ baris 1. Berapa determinan sekarang?", options: ["$-5$", "$5$", "$15$", "$-15$"], answer: 0,
      hints: ["Tukar baris mengubah tanda; tambah kelipatan baris tidak mengubah apa-apa."], solution: "Pertukaran memberi $-5$; operasi tambah kelipatan tidak mengubah nilai. Hasilnya $-5$." }),
    Q("m3-009", "tantang", "number", 3, "sifat", "Determinan dengan OBE", {
      prompt: "Hitung $\\det\\begin{pmatrix}1&2&3\\\\2&5&3\\\\1&0&8\\end{pmatrix}$.", answer: "-1", hints: ["$R_2-2R_1$, $R_3-R_1$, lalu $R_3+2R_2$ menghasilkan segitiga."], solution: "Segitiga yang diperoleh memiliki diagonal $1,1,-1$, tanpa pertukaran baris. Determinannya $-1$." }),
    Q("m3-010", "tantang", "matrix", 3, "adjoin", "Adjoin", {
      prompt: "Tentukan $\\operatorname{adj}\\begin{pmatrix}1&2\\\\3&8\\end{pmatrix}$.", answer: [["8", "-2"], ["-3", "1"]], hints: ["Susun matriks kofaktor, lalu transpos."], solution: "Kofaktor: $\\begin{pmatrix}8&-3\\\\-2&1\\end{pmatrix}$; transposnya $\\begin{pmatrix}8&-2\\\\-3&1\\end{pmatrix}$." }),
  ];
})();
