/* DIHASILKAN oleh tools/build.mjs dari tools/meta.mjs. */
window.ALIN = window.ALIN || { bank: {} };
window.ALIN.meta = {
 "bagian": {
  "A": {
   "nama": "Mesin Hitung",
   "ringkas": "Tabel angka yang bisa dihitung"
  },
  "B": {
   "nama": "Arah & Ruang",
   "ringkas": "Panah, tempat yang bisa dicapai, dan cara mengukurnya"
  },
  "C": {
   "nama": "Struktur Dalam",
   "ringkas": "Apa yang sebenarnya dilakukan sebuah matriks"
  }
 },
 "modul": {
  "1": {
   "judul": "Matriks Dasar",
   "bagian": "A",
   "menit": 25,
   "ringkas": "Notasi, jenis-jenis matriks, transpos, dan operasi dasar.",
   "lab": [
    "kalkulator"
   ],
   "anchors": [
    [
     "notasi",
     "Notasi dan ukuran"
    ],
    [
     "jenis",
     "Jenis-jenis matriks"
    ],
    [
     "operasi",
     "Penjumlahan dan skalar"
    ],
    [
     "perkalian",
     "Perkalian matriks"
    ],
    [
     "transpos",
     "Transpos"
    ],
    [
     "rangkuman",
     "Rangkuman"
    ]
   ],
   "rumus": [
    "(AB)_{ij}=\\sum_k a_{ik}b_{kj}",
    "(AB)^T=B^TA^T",
    "AB\\neq BA \\text{ (umumnya)}"
   ],
   "aturan": [
    [
     "Ukuran A: m×n dan B: n×p",
     "AB ada dan berukuran m×p"
    ],
    [
     "A = Aᵀ",
     "A simetris"
    ],
    [
     "Menyusun hasil kali",
     "Cocokkan kolom A dengan baris B dulu"
    ]
   ]
  },
  "2": {
   "judul": "OBE, Eselon, dan Invers",
   "bagian": "A",
   "menit": 30,
   "ringkas": "Operasi baris elementer, bentuk eselon, dan mencari invers.",
   "lab": [
    "eliminasi"
   ],
   "anchors": [
    [
     "obe",
     "Operasi baris elementer"
    ],
    [
     "eselon",
     "Bentuk eselon"
    ],
    [
     "gauss-jordan",
     "Gauss dan Gauss-Jordan"
    ],
    [
     "invers",
     "Invers matriks"
    ],
    [
     "rangkuman",
     "Rangkuman"
    ]
   ],
   "rumus": [
    "[A\\mid I]\\sim[I\\mid A^{-1}]",
    "(AB)^{-1}=B^{-1}A^{-1}",
    "A^{-1}=\\tfrac{1}{ad-bc}\\begin{pmatrix}d&-b\\\\-c&a\\end{pmatrix}"
   ],
   "aturan": [
    [
     "Baris nol muncul di sisi kiri saat mencari invers",
     "A tidak punya invers"
    ],
    [
     "Butuh bentuk paling rapi",
     "Lanjutkan ke Gauss-Jordan (RREF)"
    ]
   ]
  },
  "3": {
   "judul": "Determinan dan Adjoin",
   "bagian": "A",
   "menit": 30,
   "ringkas": "Determinan, kofaktor, adjoin, dan hubungannya dengan invers.",
   "lab": [
    "transformasi"
   ],
   "anchors": [
    [
     "det-2x2",
     "Determinan 2×2 dan 3×3"
    ],
    [
     "sarrus",
     "Aturan Sarrus"
    ],
    [
     "kofaktor",
     "Ekspansi kofaktor"
    ],
    [
     "sifat",
     "Sifat determinan"
    ],
    [
     "adjoin",
     "Adjoin dan invers"
    ],
    [
     "rangkuman",
     "Rangkuman"
    ]
   ],
   "rumus": [
    "\\det\\begin{pmatrix}a&b\\\\c&d\\end{pmatrix}=ad-bc",
    "\\det(AB)=\\det A\\det B",
    "A^{-1}=\\tfrac{1}{\\det A}\\,\\mathrm{adj}(A)"
   ],
   "aturan": [
    [
     "det A = 0",
     "A tidak punya invers"
    ],
    [
     "Menukar dua baris",
     "Determinan berganti tanda"
    ],
    [
     "Baris/kolom banyak nol",
     "Ekspansi kofaktor di sana"
    ]
   ]
  },
  "4": {
   "judul": "Sistem Persamaan Linear",
   "bagian": "A",
   "menit": 30,
   "ringkas": "Menyelesaikan SPL dan menentukan jenis solusinya.",
   "lab": [
    "eliminasi"
   ],
   "anchors": [
    [
     "bentuk-matriks",
     "Bentuk matriks SPL"
    ],
    [
     "klasifikasi",
     "Tiga kemungkinan solusi"
    ],
    [
     "homogen",
     "SPL homogen"
    ],
    [
     "cramer",
     "Aturan Cramer"
    ],
    [
     "rangkuman",
     "Rangkuman"
    ]
   ],
   "rumus": [
    "A\\mathbf{x}=\\mathbf{b}",
    "x_i=\\dfrac{\\det A_i}{\\det A}",
    "\\text{rank}[A\\mid b]\\ne\\text{rank}A\\Rightarrow\\text{tak konsisten}"
   ],
   "aturan": [
    [
     "Ada baris [0 … 0 | c], c ≠ 0",
     "Tak konsisten, tidak ada solusi"
    ],
    [
     "rank = jumlah variabel",
     "Solusi tunggal"
    ],
    [
     "rank < jumlah variabel",
     "Tak hingga, ada variabel bebas"
    ]
   ]
  },
  "5": {
   "judul": "Vektor di R² dan R³",
   "bagian": "B",
   "menit": 30,
   "ringkas": "Norm, dot product, sudut, proyeksi, dan cross product.",
   "lab": [
    "vektor"
   ],
   "anchors": [
    [
     "vektor",
     "Vektor dan operasinya"
    ],
    [
     "norm",
     "Norm dan jarak"
    ],
    [
     "dot",
     "Dot product dan sudut"
    ],
    [
     "proyeksi",
     "Proyeksi ortogonal"
    ],
    [
     "cross",
     "Cross product"
    ],
    [
     "rangkuman",
     "Rangkuman"
    ]
   ],
   "rumus": [
    "\\mathbf{u}\\cdot\\mathbf{v}=\\|\\mathbf{u}\\|\\|\\mathbf{v}\\|\\cos\\theta",
    "\\mathrm{proj}_{\\mathbf{v}}\\mathbf{u}=\\tfrac{\\mathbf{u}\\cdot\\mathbf{v}}{\\mathbf{v}\\cdot\\mathbf{v}}\\mathbf{v}",
    "\\|\\mathbf{u}\\times\\mathbf{v}\\|=\\text{luas jajar genjang}"
   ],
   "aturan": [
    [
     "u · v = 0",
     "u dan v saling tegak lurus"
    ],
    [
     "u × v = 0",
     "u dan v sejajar"
    ]
   ]
  },
  "6": {
   "judul": "Ruang Baris, Ruang Kolom, Rank, dan Nulitas",
   "bagian": "B",
   "menit": 30,
   "ringkas": "Ruang kolom, ruang baris, ruang nol, dan teorema rank.",
   "lab": [
    "eliminasi",
    "kalkulator"
   ],
   "anchors": [
    [
     "ruang-kolom",
     "Ruang kolom"
    ],
    [
     "ruang-baris",
     "Ruang baris"
    ],
    [
     "ruang-nol",
     "Ruang nol"
    ],
    [
     "rank-nulitas",
     "Teorema rank-nulitas"
    ],
    [
     "rangkuman",
     "Rangkuman"
    ]
   ],
   "rumus": [
    "\\text{rank}(A)+\\text{nulitas}(A)=n",
    "\\text{rank}(A)=\\text{rank}(A^T)"
   ],
   "aturan": [
    [
     "Mencari basis ruang kolom",
     "Ambil kolom A di posisi kolom pivot"
    ],
    [
     "Mencari basis ruang nol",
     "Selesaikan Ax = 0, tulis variabel bebas"
    ]
   ]
  },
  "7": {
   "judul": "Ruang Vektor, Sub-ruang, dan Basis",
   "bagian": "B",
   "menit": 30,
   "ringkas": "Aksioma, sub-ruang, bebas linear, span, basis, dan dimensi.",
   "lab": [],
   "anchors": [
    [
     "ruang-vektor",
     "Ruang vektor"
    ],
    [
     "subruang",
     "Sub-ruang"
    ],
    [
     "bebas-linear",
     "Bebas linear dan span"
    ],
    [
     "basis",
     "Basis dan dimensi"
    ],
    [
     "rangkuman",
     "Rangkuman"
    ]
   ],
   "rumus": [
    "\\text{span}\\{v_1,\\dots,v_k\\}",
    "\\dim V=\\text{banyak vektor di basis mana pun}"
   ],
   "aturan": [
    [
     "Himpunan bagian W",
     "Cek: memuat 0, tertutup + dan skalar"
    ],
    [
     "n vektor di Rⁿ dengan det ≠ 0",
     "Bebas linear dan membentuk basis"
    ]
   ]
  },
  "8": {
   "judul": "Ruang Hasil Kali Dalam dan Gram-Schmidt",
   "bagian": "B",
   "menit": 30,
   "ringkas": "Hasil kali dalam, ortogonalitas, dan proses Gram-Schmidt.",
   "lab": [
    "gram-schmidt"
   ],
   "anchors": [
    [
     "hasil-kali-dalam",
     "Hasil kali dalam"
    ],
    [
     "ortogonal",
     "Ortogonal dan ortonormal"
    ],
    [
     "gram-schmidt",
     "Proses Gram-Schmidt"
    ],
    [
     "rangkuman",
     "Rangkuman"
    ]
   ],
   "rumus": [
    "\\mathbf{u}_k=\\mathbf{v}_k-\\sum_{j<k}\\tfrac{\\langle \\mathbf{v}_k,\\mathbf{u}_j\\rangle}{\\langle \\mathbf{u}_j,\\mathbf{u}_j\\rangle}\\mathbf{u}_j",
    "\\mathbf{e}_k=\\mathbf{u}_k/\\|\\mathbf{u}_k\\|"
   ],
   "aturan": [
    [
     "Himpunan ortogonal tanpa vektor nol",
     "Otomatis bebas linear"
    ],
    [
     "Butuh basis ortonormal",
     "Gram-Schmidt lalu bagi dengan norm"
    ]
   ]
  },
  "9": {
   "judul": "Nilai dan Vektor Eigen, Diagonalisasi",
   "bagian": "C",
   "menit": 35,
   "ringkas": "Persamaan karakteristik, ruang eigen, dan A = PDP⁻¹.",
   "lab": [
    "eigen"
   ],
   "anchors": [
    [
     "vektor-eigen",
     "Vektor eigen"
    ],
    [
     "persamaan-karakteristik",
     "Persamaan karakteristik"
    ],
    [
     "ruang-eigen",
     "Ruang eigen"
    ],
    [
     "diagonalisasi",
     "Diagonalisasi"
    ],
    [
     "pangkat",
     "Pangkat matriks"
    ],
    [
     "rangkuman",
     "Rangkuman"
    ]
   ],
   "rumus": [
    "A\\mathbf{v}=\\lambda\\mathbf{v}",
    "\\det(A-\\lambda I)=0",
    "A=PDP^{-1},;A^n=PD^nP^{-1}"
   ],
   "aturan": [
    [
     "Mencari nilai eigen",
     "Selesaikan det(A − λI) = 0"
    ],
    [
     "Mencari vektor eigen",
     "Selesaikan (A − λI)v = 0 untuk tiap λ"
    ],
    [
     "n vektor eigen bebas linear",
     "A dapat didiagonalisasi"
    ]
   ]
  },
  "10": {
   "judul": "Transformasi Linear",
   "bagian": "C",
   "menit": 30,
   "ringkas": "Definisi, matriks standar, kernel, jangkauan, dan komposisi.",
   "lab": [
    "transformasi"
   ],
   "anchors": [
    [
     "definisi",
     "Definisi transformasi linear"
    ],
    [
     "matriks-standar",
     "Matriks standar"
    ],
    [
     "kernel",
     "Kernel dan jangkauan"
    ],
    [
     "komposisi",
     "Komposisi"
    ],
    [
     "rangkuman",
     "Rangkuman"
    ]
   ],
   "rumus": [
    "T(\\mathbf{x})=A\\mathbf{x},; A=[T(e_1);\\cdots;T(e_n)]",
    "\\dim\\ker T+\\dim\\mathrm{range}\\,T=n",
    "T_2\\circ T_1\\leftrightarrow A_2A_1"
   ],
   "aturan": [
    [
     "Mencari matriks standar",
     "Terapkan T pada e₁, e₂, … sebagai kolom"
    ],
    [
     "ker T = {0}",
     "T satu-satu"
    ]
   ]
  }
 },
 "lab": {
  "eliminasi": {
   "nama": "Lab Eliminasi",
   "berat": "Sedang",
   "modul": [
    2,
    4
   ],
   "ringkas": "Gauss dan Gauss-Jordan langkah demi langkah, mencari invers, dan menyelesaikan SPL."
  },
  "vektor": {
   "nama": "Penjelajah Vektor",
   "berat": "Sedang",
   "modul": [
    5
   ],
   "ringkas": "Seret vektor di R², lihat norm, dot, sudut, proyeksi; R³ untuk cross product."
  },
  "transformasi": {
   "nama": "Taman Transformasi",
   "berat": "Sedang",
   "modul": [
    3,
    10
   ],
   "ringkas": "Lihat bagaimana matriks 2×2 menggeser grid dan mengubah luas."
  },
  "eigen": {
   "nama": "Penjelajah Eigen",
   "berat": "Sedang",
   "modul": [
    9
   ],
   "ringkas": "Enam tahap untuk melihat apa itu nilai dan vektor eigen."
  },
  "gram-schmidt": {
   "nama": "Bengkel Gram-Schmidt",
   "berat": "Sedang",
   "modul": [
    8
   ],
   "ringkas": "Proyeksi dikurangkan langkah demi langkah hingga vektor saling tegak lurus."
  },
  "kalkulator": {
   "nama": "Kalkulator Matriks",
   "berat": "Ringan",
   "modul": [
    1,
    2,
    3,
    4,
    5,
    6,
    7,
    8,
    9,
    10
   ],
   "ringkas": "Operasi matriks dengan pecahan eksak, langkah, dan ekspor LaTeX."
  }
 },
 "glossary": {
  "matriks": "Tabel bilangan yang tersusun dalam baris dan kolom.",
  "ordo": "Ukuran matriks: banyak baris × banyak kolom.",
  "transpos": "Matriks hasil menukar baris dan kolom, ditulis Aᵀ.",
  "simetris": "Matriks persegi dengan A = Aᵀ.",
  "obe": "Operasi baris elementer: tukar baris, kalikan baris dengan skalar tak nol, tambahkan kelipatan baris ke baris lain.",
  "pivot": "Entri tak nol pertama pada suatu baris (setelah bentuk eselon).",
  "eselon": "Bentuk matriks dengan pivot yang bergeser ke kanan di tiap baris berikutnya dan baris nol di bawah.",
  "invers": "Matriks A⁻¹ yang memenuhi AA⁻¹ = A⁻¹A = I.",
  "determinan": "Bilangan yang dikaitkan pada matriks persegi; nol berarti matriks tak punya invers.",
  "kofaktor": "Cᵢⱼ = (−1)ⁱ⁺ʲ Mᵢⱼ, dengan Mᵢⱼ determinan minor.",
  "adjoin": "Transpos dari matriks kofaktor.",
  "spl": "Sistem persamaan linear: beberapa persamaan linear dengan variabel yang sama.",
  "konsisten": "SPL yang punya paling sedikit satu solusi.",
  "norm": "Panjang vektor, ‖v‖ = √(v·v).",
  "dot": "Hasil kali titik: u·v = Σ uᵢvᵢ.",
  "ortogonal": "Saling tegak lurus; u·v = 0.",
  "proyeksi": "Bagian dari u yang searah v.",
  "rank": "Banyak pivot pada bentuk eselon; dimensi ruang kolom.",
  "nulitas": "Dimensi ruang nol; banyak variabel bebas.",
  "span": "Himpunan semua kombinasi linear dari vektor-vektor tertentu.",
  "basis": "Himpunan vektor bebas linear yang merentang ruang.",
  "dimensi": "Banyak vektor pada basis.",
  "eigen": "Nilai λ dan vektor v ≠ 0 dengan Av = λv.",
  "diagonalisasi": "Menyatakan A = PDP⁻¹ dengan D diagonal.",
  "kernel": "Himpunan x dengan T(x) = 0."
 }
};
