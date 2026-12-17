# Aljabar Linear: Materi, Lab, dan Latihan Interaktif

Situs belajar aljabar linear yang bisa dibaca, dicoba, dan diuji, semuanya di satu tempat. Proyek ini dibuat sebagai tugas mata kuliah Aljabar Linear sekaligus modul nyata untuk portal belajar **MOTIF**.

## Identitas

| | |
| :--- | :--- |
| **Nama** | Rakhi Nathan Bertantra |
| **NPM** | 140810250060 |
| **Program Studi** | Teknik Informatika |
| **Perguruan Tinggi** | Universitas Padjadjaran |
| **Mata Kuliah** | Aljabar Linear |
| **Kelas** | A |

## Latar belakang

Aljabar linear sering terasa seperti kumpulan rumus yang harus dihafal. Padahal hampir semuanya punya gambaran yang bisa dilihat: matriks menggeser dan memutar bidang, determinan adalah perubahan luas, nilai eigen adalah arah yang tidak berbelok. Buku dan slide kuliah jarang memberi ruang untuk mencoba sendiri, sehingga mahasiswa baru sadar ada yang keliru di langkah ketiga setelah semua perhitungan selesai.

MOTIF adalah portal belajar modular yang sudah dipakai mahasiswa, dan belum punya modul aljabar linear. Proyek ini mengisi celah itu. Tujuannya sederhana: setiap konsep punya tiga hal, yaitu penjelasan yang bisa dibaca, simulasi yang bisa diutak-atik, dan soal untuk mengecek pemahaman. Ketiganya dibuat saling menaut, jadi dari satu bagian materi pembaca bisa langsung melompat ke lab dan latihan yang terkait.

## Apa saja isinya

- **Materi.** Sepuluh modul yang dibaca berurutan: Matriks Dasar; OBE, Eselon, dan Invers; Determinan dan Adjoin; Sistem Persamaan Linear; Vektor di R² dan R³; Ruang Baris, Ruang Kolom, Rank, dan Nulitas; Ruang Vektor dan Basis; Ruang Hasil Kali Dalam dan Gram-Schmidt; Nilai dan Vektor Eigen; Transformasi Linear. Tiap modul memuat definisi, teorema, belasan contoh yang dihitung lengkap, bukti ringkas, dan rangkuman akhir.
- **Lab.** Enam simulasi: eliminasi Gauss dan Gauss-Jordan langkah demi langkah, penjelajah vektor (R² dan R³), taman transformasi 2×2, penjelajah nilai eigen dalam enam tahap, bengkel Gram-Schmidt, dan kalkulator matriks dengan 14 operasi.
- **Latihan.** Sepuluh soal per modul, banyak di antaranya parametrik sehingga angkanya berganti setiap kali. Ada mode *Mulai* (bertahap, dengan petunjuk dan pembahasan langsung), mode *Tantangan* (enam soal sedang dan sulit, acak, delapan menit, tanpa petunjuk), dan *Ulangi yang salah*.
- **Rangkuman.** Lembar contekan rumus, prosedur baku, dan kesalahan umum untuk semua modul, bisa dicari dan dicetak.

Progres dan skor disimpan di device masing-masing (`localStorage`), tanpa akun.

## Cara menjalankan

### Lokal

Situs ini statis (HTML, CSS, JavaScript), tidak perlu instalasi apa pun. Jalankan server apa saja dari folder situsnya:

```bash
cd final/aljabar-linear
python3 -m http.server 8080
```

Lalu buka `http://localhost:8080`. Membuka `index.html` langsung dengan klik dua kali juga bisa untuk sebagian besar halaman, tetapi server lokal lebih aman. Rumus (KaTeX) dan font dimuat dari CDN, jadi butuh koneksi internet.

Untuk mengubah isi, halaman HTML dibangun ulang dari folder `tools/` dengan Node.js:

```bash
node tools/build.mjs
```

### Online

Situs ini dipasang sebagai modul di portal MOTIF: https://modul-interaktif-two.vercel.app/. Karena murni statis, folder `final/aljabar-linear/` juga bisa dipasang apa adanya di hosting statis lain, misalnya GitHub Pages atau Netlify, dengan menunjuk ke folder itu sebagai akar situs.

## Arsitektur program

Situs tidak memakai framework dan tidak punya server. Semua perhitungan berjalan di peramban.

```
final/aljabar-linear/
├── modul.config.json      metadata modul untuk MOTIF
├── index.html             beranda
├── materi/                hub + modul-01 … modul-10
├── lab/                   hub + eliminasi, vektor, transformasi, eigen, gram-schmidt, kalkulator
├── latihan/               hub + sesi latihan
├── rangkuman/
└── assets/
    ├── css/               tokens, base, components, lab
    ├── js/                mesin hitung, lab, kuis, widget
    └── data/              bank soal (bank-01 … bank-10)
tools/                     generator halaman dan sumber teks modul
```

Alurnya tiga lapis:

1. **Mesin hitung** (`assets/js/linalg.js`). Satu berkas murni berisi aljabar linear: pecahan eksak dengan `BigInt`, operasi matriks dan vektor, eliminasi, determinan, invers, eigen, dan Gram-Schmidt. Berkas ini tidak menyentuh tampilan sama sekali, sehingga dipakai ulang oleh lab, kuis, dan widget materi.
2. **Antarmuka** (`lab-*.js`, `widgets-modul.js`, `quiz.js`, `viz2d.js`). Tiap lab dan widget memanggil mesin hitung lalu menggambarnya ke HTML atau `<canvas>`. Pemeriksa jawaban kuis juga memakai mesin yang sama, jadi soal parametrik selalu punya kunci yang benar.
3. **Halaman** (`materi/`, `lab/`, dst.). HTML dihasilkan oleh `tools/build.mjs` dari `tools/content/` (teks modul) dan `tools/meta.mjs` (judul, rumus rangkuman), supaya navigasi, daftar isi, dan tautan antarbagian selalu konsisten.

Data bank soal dimuat lewat `<script>` biasa (mengisi `window.ALIN`), bukan `fetch()`, supaya tetap jalan di portal MOTIF yang menyuntikkan `<base>` dan skrip autentikasi.

## Konsep aljabar linear dan kode yang menerapkannya

Semua fungsi inti ada di `assets/js/linalg.js` (nomor baris menunjukkan letak fungsinya).

| Konsep | Kode | Dipakai di |
|---|---|---|
| Aritmetika pecahan eksak | `Frac` / `F` (`linalg.js` baris 9, 17) | seluruh mesin hitung |
| Penjumlahan, perkalian, transpos, pangkat matriks | `M.add`, `M.mul`, `M.transpose`, `M.pow` (baris 77–87) | Lab Kalkulator |
| Operasi baris elementer, eliminasi Gauss dan Gauss-Jordan (bentuk eselon) | `M.rref` (baris 137) | Lab Eliminasi |
| Rank dan nulitas | `M.rank`, `M.nullity` (baris 161–162) | Lab Eliminasi, Kalkulator |
| Invers matriks lewat OBE | `M.inverse` (baris 164) | Lab Eliminasi |
| Menyelesaikan SPL: solusi tunggal, tak hingga, atau tidak ada | `M.solve` (baris 174) | Lab Eliminasi (tampilan geometri) |
| Ruang nol, ruang kolom, ruang baris | `M.nullspace`, `M.columnSpaceBasis`, `M.rowSpaceBasis` (baris 194–197) | Lab Kalkulator, widget Modul 6 |
| Determinan (ekspansi kofaktor), kofaktor, adjoin | `M.det`, `M.cofactor`, `M.adjoint` (baris 91–109) | Lab Kalkulator, Lab Transformasi |
| Hasil kali titik, norm, proyeksi, hasil kali silang | `V.dot`, `V.norm2`, `V.proj`, `V.cross` (baris 201–207) | Lab Vektor |
| Polinom karakteristik, nilai eigen (rasional, akar, kompleks) | `M.charPoly`, `M.rationalRoots`, `M.eigen2` (baris 236–278) | Lab Eigen |
| Vektor eigen dari ruang nol dari (A − λI) | `M.eigenvectors` (baris 261) | Lab Eigen |
| Proses Gram-Schmidt menjadi basis ortogonal | `M.gramSchmidt` (baris 295) | Bengkel Gram-Schmidt |
| Transformasi linear sebagai matriks, determinan sebagai skala luas | `viz2d.js` (`warpedGrid`) dan `lab-transformasi.js` | Taman Transformasi |

Berkas lab yang memakai konsep-konsep itu: `lab-eliminasi.js`, `lab-vektor.js`, `lab-transformasi.js`, `lab-eigen.js`, `lab-gs.js`, dan `lab-kalkulator.js`. Soal parametrik di `assets/data/bank-*.js` menghitung jawabannya dengan fungsi yang sama.
