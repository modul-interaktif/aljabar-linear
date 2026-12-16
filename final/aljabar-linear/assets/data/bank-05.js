(function () {
  "use strict";
  var ALIN = (window.ALIN = window.ALIN || { bank: {} }), la = ALIN.la, F = la.F, M = la.M, V = la.V, bu = ALIN.bu, Q = bu.Q, vm = bu.vm;
  ALIN.bank[5] = [
    Q("m5-001", "mudah", "number", 5, "norm", "Norm", { gen: function (r) {
      var t = r.pick([[3, 4, 5], [5, 12, 13], [8, 15, 17], [6, 8, 10]]);
      return { prompt: "Hitung norm $\\mathbf{u}=(" + t[0] + "," + t[1] + ")$.", answer: String(t[2]), solution: "$\\sqrt{" + t[0] * t[0] + "+" + t[1] * t[1] + "}=" + t[2] + "$." };
    }, prompt: "", answer: "5", hints: ["$\\|\\mathbf{u}\\|=\\sqrt{u_1^2+u_2^2}$."], solution: "" }),
    Q("m5-002", "mudah", "number", 5, "dot", "Dot product", { gen: function (r) {
      var u = [r.int(-4, 5), r.int(-4, 5), r.int(-4, 5)], v = [r.int(-4, 5), r.int(-4, 5), r.int(-4, 5)], d = u[0] * v[0] + u[1] * v[1] + u[2] * v[2];
      return { prompt: "Hitung $\\mathbf{u}\\cdot\\mathbf{v}$ untuk $\\mathbf{u}=(" + u.join(",") + ")$ dan $\\mathbf{v}=(" + v.join(",") + ")$.", answer: String(d), solution: "$" + u[0] + "\\cdot" + v[0] + "+" + u[1] + "\\cdot" + v[1] + "+" + u[2] + "\\cdot" + v[2] + "=" + d + "$." };
    }, prompt: "", answer: "0", hints: ["Kalikan komponen yang bersesuaian, lalu jumlahkan."], solution: "" }),
    Q("m5-003", "mudah", "tf", 5, "dot", "Ortogonalitas", {
      prompt: "Dua vektor tak nol dengan $\\mathbf{u}\\cdot\\mathbf{v}=0$ saling tegak lurus.", answer: true, solution: "Benar: $\\cos\\theta=0$, jadi $\\theta=90^\\circ$." }),
    Q("m5-004", "mudah", "mcq", 5, "cross", "Cross product", {
      prompt: "Vektor $\\mathbf{u}\\times\\mathbf{v}$ memiliki sifat:", options: ["Tegak lurus terhadap $\\mathbf{u}$ dan $\\mathbf{v}$", "Searah dengan $\\mathbf{u}+\\mathbf{v}$", "Selalu sejajar dengan $\\mathbf{u}$", "Berupa bilangan skalar"], answer: 0, solution: "Cross product tegak lurus terhadap kedua vektor, dan hasilnya sebuah vektor." }),
    Q("m5-005", "sedang", "matrix", 5, "cross", "Cross product", { gen: function (r) {
      var u = [r.int(-3, 4), r.int(-3, 4), r.int(-3, 4)], v = [r.int(-3, 4), r.int(-3, 4), r.int(-3, 4)], c = V.cross(u.map(F.of), v.map(F.of));
      return { prompt: "Hitung $\\mathbf{u}\\times\\mathbf{v}$ untuk $\\mathbf{u}=(" + u.join(",") + ")$ dan $\\mathbf{v}=(" + v.join(",") + ")$. Tulis sebagai kolom.", answer: c.map(function (x) { return [F.str(x)]; }), solution: "Dengan rumus komponen diperoleh $(" + c.map(F.str).join(",") + ")$." };
    }, prompt: "", answer: [["0"], ["0"], ["0"]], hints: ["Komponen pertama: $u_2v_3-u_3v_2$.", "Komponen kedua: $u_3v_1-u_1v_3$; ketiga: $u_1v_2-u_2v_1$."], solution: "" }),
    Q("m5-006", "sedang", "matrix", 5, "proyeksi", "Proyeksi", {
      prompt: "Tentukan proyeksi ortogonal $\\mathbf{u}=(2,3)$ pada $\\mathbf{v}=(1,1)$ sebagai kolom.", answer: [["5/2"], ["5/2"]], hints: ["Koefisien $=\\dfrac{\\mathbf{u}\\cdot\\mathbf{v}}{\\mathbf{v}\\cdot\\mathbf{v}}$."], solution: "$\\dfrac{5}{2}(1,1)=(\\tfrac52,\\tfrac52)$." }),
    Q("m5-007", "sedang", "number", 5, "dot", "Sudut", {
      prompt: "Berapa derajat sudut antara $(1,0)$ dan $(1,1)$?", answer: "45", hints: ["$\\cos\\theta=\\dfrac{\\mathbf{u}\\cdot\\mathbf{v}}{\\|\\mathbf{u}\\|\\|\\mathbf{v}\\|}$."], solution: "$\\cos\\theta=1/\\sqrt2$, jadi $\\theta=45^\\circ$." }),
    Q("m5-008", "sedang", "number", 5, "dot", "Ortogonalitas", {
      prompt: "Untuk nilai $k$ berapa $(1,k,2)$ tegak lurus $(3,1,-2)$?", answer: "1", hints: ["Dot product harus nol."], solution: "$3+k-4=0\\Rightarrow k=1$." }),
    Q("m5-009", "tantang", "number", 5, "cross", "Luas segitiga", {
      prompt: "Segitiga memiliki titik sudut $P(0,0,0)$, $Q(2,1,0)$, $R(1,3,0)$. Berapa luasnya?", answer: "5/2", hints: ["Luas segitiga adalah setengah luas jajar genjang $\\|\\overrightarrow{PQ}\\times\\overrightarrow{PR}\\|$."], solution: "$\\overrightarrow{PQ}\\times\\overrightarrow{PR}=(0,0,2\\cdot3-1\\cdot1)=(0,0,5)$, norm 5. Luas segitiga $=5/2$." }),
    Q("m5-010", "tantang", "tf", 5, "norm", "Ketaksamaan segitiga", {
      prompt: "$\\|\\mathbf{u}+\\mathbf{v}\\|=\\|\\mathbf{u}\\|+\\|\\mathbf{v}\\|$ selalu berlaku.", answer: false, reasons: ["Kesamaan hanya terjadi bila $\\mathbf{u}$ dan $\\mathbf{v}$ searah.", "Kesamaan terjadi bila $\\mathbf{u}\\perp\\mathbf{v}$.", "Itu adalah definisi norm."], reasonAnswer: 0,
      solution: "Yang berlaku umum adalah ketaksamaan segitiga $\\|\\mathbf{u}+\\mathbf{v}\\|\\le\\|\\mathbf{u}\\|+\\|\\mathbf{v}\\|$, dengan kesamaan hanya untuk vektor searah." }),
  ];
})();
