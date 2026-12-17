import { co, bukti, term, widget, labCard } from "../lib.mjs";
const H = String.raw;
export default {
  janji: "Merapikan matriks dengan tiga operasi yang boleh dipakai, lalu memakainya untuk mencari invers.",
  tujuan: ["Menyebutkan tiga operasi baris elementer dan efeknya.", "Membedakan bentuk eselon baris dan eselon baris tereduksi.", "Menjalankan eliminasi Gauss dan Gauss-Jordan.", "Mencari invers dengan mereduksi $[A\\mid I]$.", "Mengenali matriks yang tidak punya invers."],
  sections: [
    { id: "obe", title: "Operasi baris elementer", html: H`
<p>Menukar dua baris pada tabel jadwal tidak mengubah isinya, hanya urutan tampilannya. Operasi baris elementer bekerja dengan prinsip yang sama: bentuk persamaan berubah, tetapi solusinya tetap. Gagasan ini adalah mesin utama seluruh bab ini. Dengan tiga operasi sederhana kita dapat mengubah matriks yang rumit menjadi bentuk yang jawabannya terbaca langsung.</p>
<p>Bayangkan sebuah sistem persamaan linear ditulis sebagai matriks teraugmentasi, satu baris per persamaan. Menukar dua persamaan, mengalikan satu persamaan dengan bilangan tak nol, atau menambahkan kelipatan satu persamaan ke persamaan lain: ketiganya adalah langkah yang sudah akrab dari aljabar SMA, dan tak satu pun mengubah himpunan solusi. Matriks hanya merapikan penulisannya.</p>
<h3>Tiga operasi</h3>
${co("definisi", "Definisi 2.1", H`<p>${term("obe", "Operasi baris elementer (OBE)")} pada matriks adalah salah satu dari tiga operasi: (1) menukar dua baris, $R_i\leftrightarrow R_j$; (2) mengalikan suatu baris dengan skalar tak nol, $R_i\leftarrow kR_i$; (3) menambahkan kelipatan suatu baris ke baris lain, $R_i\leftarrow R_i+kR_j$.</p>`)}
<p>Syarat "tak nol" pada operasi (2) penting. Mengalikan baris dengan nol menghapus informasi dan tidak bisa dibatalkan. Ketiga OBE sebaliknya dapat dibatalkan: pertukaran dibatalkan dengan pertukaran yang sama, perkalian $k$ dengan perkalian $1/k$, dan penambahan $kR_j$ dengan pengurangan $kR_j$. Sifat dapat-dibalik inilah yang menjamin solusi tidak berubah.</p>
${bukti("Mengapa OBE tidak mengubah solusi", H`<p>Misalkan $\mathbf{x}$ memenuhi semua persamaan sebelum OBE. Setelah OBE, tiap persamaan baru adalah kombinasi linear persamaan lama, sehingga $\mathbf{x}$ tetap memenuhinya. Sebaliknya, karena tiap OBE dapat dibatalkan oleh OBE lain, persamaan lama adalah kombinasi persamaan baru, sehingga solusi sistem baru juga memenuhi sistem lama. Kedua sistem punya himpunan solusi yang sama.</p>`)}
${co("contoh", "Contoh 2.1", H`<p>Pada $\begin{pmatrix}1&2\\3&7\end{pmatrix}$, operasi $R_2\leftarrow R_2-3R_1$ menghasilkan baris kedua $(3-3\cdot1,\;7-3\cdot2)=(0,\,1)$, sehingga matriksnya menjadi $\begin{pmatrix}1&2\\0&1\end{pmatrix}$. Pivot di kolom pertama sekarang bersih: tidak ada lagi entri di bawahnya.</p>`)}
${widget("obe-mini", "Coba sendiri: satu langkah OBE")}` },
    { id: "eselon", title: "Bentuk eselon", html: H`
<p>Tujuan eliminasi adalah mencapai bentuk yang "rapi", yaitu bentuk tangga. Pada bentuk itu, entri tak nol pertama tiap baris (disebut pivot) bergeser ke kanan seiring turun ke bawah, dan baris yang seluruhnya nol dikumpulkan di dasar.</p>
${co("definisi", "Definisi 2.2", H`<p>Matriks berbentuk ${term("eselon", "eselon baris")} bila: (i) baris nol berada di bawah; (ii) ${term("pivot", "pivot")} (entri tak nol pertama) tiap baris berada di kolom yang lebih kanan daripada pivot baris di atasnya. Bentuk <em>eselon baris tereduksi</em> (RREF) menambahkan: (iii) tiap pivot bernilai 1; (iv) pivot adalah satu-satunya entri tak nol di kolomnya.</p>`)}
<h3>Eselon biasa dan tereduksi</h3>
<p>Bentuk eselon biasa tidak tunggal: dua orang yang mereduksi matriks yang sama bisa berakhir dengan eselon yang berbeda. Tetapi RREF <em>tunggal</em>. Siapa pun, dengan urutan OBE apa pun, selalu tiba di RREF yang sama. Itu sebabnya RREF dipakai sebagai "bentuk baku" untuk menjawab pertanyaan seperti rank dan solusi sistem.</p>
<table><thead><tr><th>Ciri</th><th>Eselon</th><th>RREF</th></tr></thead><tbody>
<tr><td>Baris nol di bawah</td><td>ya</td><td>ya</td></tr>
<tr><td>Pivot bergeser ke kanan</td><td>ya</td><td>ya</td></tr>
<tr><td>Pivot bernilai 1</td><td>tidak wajib</td><td>wajib</td></tr>
<tr><td>Entri lain di kolom pivot nol</td><td>hanya di bawah pivot</td><td>di atas dan di bawah</td></tr>
<tr><td>Tunggal untuk matriks tertentu</td><td>tidak</td><td>ya</td></tr>
</tbody></table>
${co("contoh", "Contoh 2.2", H`<p>Reduksi $A=\begin{pmatrix}1&2&1\\2&4&3\\3&6&4\end{pmatrix}$.</p>
<p>$R_2\leftarrow R_2-2R_1$ dan $R_3\leftarrow R_3-3R_1$ memberi $\begin{pmatrix}1&2&1\\0&0&1\\0&0&1\end{pmatrix}$. Lalu $R_3\leftarrow R_3-R_2$ memberi bentuk eselon $\begin{pmatrix}1&2&1\\0&0&1\\0&0&0\end{pmatrix}$.</p>
<p>Untuk RREF, $R_1\leftarrow R_1-R_2$: $\begin{pmatrix}1&2&0\\0&0&1\\0&0&0\end{pmatrix}$. Ada dua pivot (kolom 1 dan 3), jadi rank $A$ adalah 2.</p>`)}
<p>Banyaknya pivot disebut <em>rank</em>. Kolom tanpa pivot (pada contoh di atas, kolom 2) menandakan kebebasan: nanti di Modul 4 kolom seperti itu menjadi "variabel bebas" pada solusi sistem.</p>
${widget("rank-pivot", "Coba sendiri: rank dari jumlah pivot")}` },
    { id: "gauss-jordan", title: "Eliminasi Gauss dan Gauss-Jordan", html: H`
<p>Eliminasi <em>Gauss</em> berhenti di bentuk eselon baris, lalu menyelesaikan sisanya dengan substitusi mundur. Eliminasi <em>Gauss-Jordan</em> melanjutkan sampai RREF, sehingga hasilnya terbaca langsung. Keduanya memakai urutan yang sama: pilih pivot di kolom paling kiri yang belum dikerjakan, tukar baris bila perlu, jadikan pivot bernilai 1 (atau cukup tak nol pada Gauss), lalu nolkan entri lain di kolom itu.</p>
<table><thead><tr><th></th><th>Gauss</th><th>Gauss-Jordan</th></tr></thead><tbody>
<tr><td>Berhenti di</td><td>eselon baris</td><td>RREF</td></tr>
<tr><td>Langkah akhir</td><td>substitusi mundur</td><td>tidak perlu, jawaban terbaca</td></tr>
<tr><td>Jumlah OBE</td><td>lebih sedikit</td><td>lebih banyak</td></tr>
<tr><td>Cocok untuk</td><td>menyelesaikan satu sistem dengan tangan</td><td>mencari invers dan basis</td></tr>
</tbody></table>
<h3>Satu sistem dari awal sampai akhir</h3>
<p>Mari kita pakai eliminasi pada sistem tiga persamaan. Tulis sistemnya sebagai matriks teraugmentasi, kerjakan OBE satu per satu, dan baca jawabannya di akhir. Perhatikan bahwa kita mencatat tiap langkah supaya mudah diperiksa.</p>
${co("contoh", "Contoh 2.3", H`<p>Selesaikan $x+y+z=6$, $\;2x-y+z=3$, $\;x+2y-z=2$. Matriks teraugmentasi: $\left[\begin{array}{ccc|c}1&1&1&6\\2&-1&1&3\\1&2&-1&2\end{array}\right]$.</p>
<p>$R_2\leftarrow R_2-2R_1$ dan $R_3\leftarrow R_3-R_1$: $\left[\begin{array}{ccc|c}1&1&1&6\\0&-3&-1&-9\\0&1&-2&-4\end{array}\right]$.</p>
<p>$R_2\leftrightarrow R_3$: $\left[\begin{array}{ccc|c}1&1&1&6\\0&1&-2&-4\\0&-3&-1&-9\end{array}\right]$. Lalu $R_3\leftarrow R_3+3R_2$: baris ketiga menjadi $(0,0,-7\mid-21)$, sehingga $z=3$.</p>
<p>Substitusi mundur: $y-2z=-4$ memberi $y=2$; $x+y+z=6$ memberi $x=1$. Solusinya $(x,y,z)=(1,2,3)$. Cek pada persamaan kedua: $2-2+3=3$ ✓.</p>`)}
<h3>Tiga kemungkinan akhir</h3>
<p>Eliminasi memberi tahu lebih dari sekadar jawaban. Setelah dieselonkan, ada tiga hasil yang mungkin untuk sebuah sistem: solusi tunggal (seperti Contoh 2.3), tidak ada solusi, atau tak hingga banyak solusi. Petandanya mudah dibaca.</p>
${co("contoh", "Contoh 2.4", H`<p>Sistem pertama: $x+2y=3$, $2x+4y=7$. Matriks $\left[\begin{array}{cc|c}1&2&3\\2&4&7\end{array}\right]$; $R_2\leftarrow R_2-2R_1$ memberi $(0,0\mid1)$. Baris itu berarti $0=1$, mustahil, jadi sistem <em>tidak punya solusi</em>.</p>
<p>Sistem kedua: $x+2y+z=3$, $2x+4y+3z=8$. $R_2\leftarrow R_2-2R_1$ memberi $(0,0,1\mid2)$, jadi $z=2$ dan $x+2y=1$. Kolom $y$ tak punya pivot, jadi $y=t$ bebas dan $x=1-2t$. Solusinya $(1-2t,\,t,\,2)$ untuk setiap bilangan real $t$: <em>tak hingga banyak</em>. Cek: $x+2y+z=1-2t+2t+2=3$ ✓.</p>`)}
${co("awas", "Perhatikan", "<p>Tulis satu OBE per langkah dan catat. Menggabungkan beberapa operasi dalam satu langkah mudah menghasilkan salah tanda, dan kesalahan itu merambat ke seluruh hitungan berikutnya.</p>")}
${labCard("eliminasi", "Lab Eliminasi", "Masukkan matriks apa pun dan telusuri tiap OBE-nya, lengkap dengan alasan tiap langkah.", "?mode=rref&A=1,2,1;2,4,3;3,6,4")}` },
    { id: "invers", title: "Invers matriks", html: H`
<p>Di aritmetika, pembagian dengan $a$ sama dengan perkalian dengan $a^{-1}$ (asalkan $a\ne0$). Matriks punya gagasan serupa, tetapi dengan dua kejutan: tidak semua matriks tak nol punya invers, dan karena perkalian tidak komutatif, "membagi" berarti mengalikan dari sisi tertentu. Invers dipakai untuk menyelesaikan sistem, membalik transformasi, dan menyelesaikan persamaan matriks.</p>
${co("definisi", "Definisi 2.3", H`<p>Matriks persegi $A$ ${term("invers", "memiliki invers")} bila ada $A^{-1}$ dengan $AA^{-1}=A^{-1}A=I$.</p>`)}
<h3>Rumus cepat untuk ordo 2×2</h3>
<p>Untuk matriks $2\times2$ ada rumus langsung yang memakai determinan (dibahas penuh di Modul 3). Angka $ad-bc$ memberi tahu apakah invers ada: bila nol, tidak ada invers.</p>
${co("teorema", "Teorema 2.1", H`<p>Untuk $2\times 2$: $\begin{pmatrix}a&b\\c&d\end{pmatrix}^{-1}=\dfrac{1}{ad-bc}\begin{pmatrix}d&-b\\-c&a\end{pmatrix}$ bila $ad-bc\ne0$. Secara umum, jika $[A\mid I]$ dapat direduksi menjadi $[I\mid B]$ dengan OBE, maka $A$ memiliki invers dan $A^{-1}=B$. Jika bagian kiri memuat baris nol, $A$ tidak memiliki invers. Selain itu, $(AB)^{-1}=B^{-1}A^{-1}$.</p>`)}
${co("contoh", "Contoh 2.5", H`<p>Cari invers $A=\begin{pmatrix}4&7\\2&6\end{pmatrix}$ dengan rumus. $ad-bc=24-14=10\ne0$, maka $A^{-1}=\dfrac1{10}\begin{pmatrix}6&-7\\-2&4\end{pmatrix}=\begin{pmatrix}\tfrac35&-\tfrac7{10}\\-\tfrac15&\tfrac25\end{pmatrix}$. Perhatikan pola rumusnya: diagonal ditukar, dua entri lain diganti tanda.</p>`)}
<h3>Mencari invers dengan OBE</h3>
<p>Untuk ordo yang lebih besar, kita tempelkan $I$ di sisi kanan $A$ dan jalankan eliminasi Gauss-Jordan pada seluruh matriks gabungan. Alasannya akan terlihat di bawah: OBE yang mengubah $A$ menjadi $I$ pada saat yang sama mengubah $I$ menjadi $A^{-1}$.</p>
${co("contoh", "Contoh 2.6", H`<p>Cari invers $A=\begin{pmatrix}1&2\\3&7\end{pmatrix}$. Mulai dari $\left[\begin{array}{cc|cc}1&2&1&0\\3&7&0&1\end{array}\right]$.</p>
<p>$R_2\leftarrow R_2-3R_1$: $\left[\begin{array}{cc|cc}1&2&1&0\\0&1&-3&1\end{array}\right]$.</p>
<p>$R_1\leftarrow R_1-2R_2$: $\left[\begin{array}{cc|cc}1&0&7&-2\\0&1&-3&1\end{array}\right]$.</p>
<p>Jadi $A^{-1}=\begin{pmatrix}7&-2\\-3&1\end{pmatrix}$. Cek dengan rumus $2\times 2$: $ad-bc=7-6=1$, dan rumus memberi matriks yang sama.</p>`)}
<h3>OBE sebagai perkalian matriks</h3>
<p>Setiap OBE sama dengan mengalikan matriks di sebelah kiri dengan suatu <em>matriks elementer</em>, yaitu matriks identitas yang telah dikenai OBE tadi. Gagasan ini menjelaskan mengapa metode $[A\mid I]$ bekerja.</p>
${bukti("Bukti: mengapa $[A\\mid I]\\to[I\\mid A^{-1}]$", H`<p>Misalkan OBE berturut-turut yang mereduksi $A$ menjadi $I$ bersesuaian dengan matriks elementer $E_1,E_2,\dots,E_k$, sehingga $E_k\cdots E_2E_1A=I$. Menurut definisi invers, $E_k\cdots E_2E_1=A^{-1}$. Padahal rangkaian OBE yang sama, bila diterapkan pada $I$, menghasilkan $E_k\cdots E_2E_1I=A^{-1}$. Jadi sisi kanan $[A\mid I]$ berakhir tepat sebagai $A^{-1}$.</p>`)}
${co("contoh", "Contoh 2.7", H`<p>Pada Contoh 2.6, $R_2\leftarrow R_2-3R_1$ bersesuaian dengan $E_1=\begin{pmatrix}1&0\\-3&1\end{pmatrix}$, dan $R_1\leftarrow R_1-2R_2$ dengan $E_2=\begin{pmatrix}1&-2\\0&1\end{pmatrix}$. Memeriksa: $E_1A=\begin{pmatrix}1&2\\0&1\end{pmatrix}$ dan $E_2E_1=\begin{pmatrix}1+6&-2\\-3&1\end{pmatrix}=\begin{pmatrix}7&-2\\-3&1\end{pmatrix}=A^{-1}$.</p>`)}
<h3>Ketika invers tidak ada</h3>
${co("contoh", "Contoh 2.8", H`<p>Apakah $\begin{pmatrix}1&2\\2&4\end{pmatrix}$ memiliki invers? Pada $\left[\begin{array}{cc|cc}1&2&1&0\\2&4&0&1\end{array}\right]$, operasi $R_2\leftarrow R_2-2R_1$ memberi $\left[\begin{array}{cc|cc}1&2&1&0\\0&0&-2&1\end{array}\right]$. Bagian kiri baris kedua nol, jadi matriks ini tidak punya invers. Konsisten dengan $ad-bc=4-4=0$. Baris kedua adalah dua kali baris pertama: salah satu baris tidak membawa informasi baru.</p>`)}
<h3>Contoh 3×3</h3>
${co("contoh", "Contoh 2.9", H`<p>Untuk $A=\begin{pmatrix}1&2&3\\2&5&3\\1&0&8\end{pmatrix}$, reduksi $[A\mid I]$ menghasilkan $A^{-1}=\begin{pmatrix}-40&16&9\\13&-5&-3\\5&-2&-1\end{pmatrix}$. Determinan $A$ adalah $-1$, bukan nol, sehingga invers memang ada (dan karena determinannya $-1$, semua entri invers berupa bilangan bulat). Cek satu entri: baris 1 dari $A$ kali kolom 1 dari $A^{-1}$ adalah $1(-40)+2(13)+3(5)=1$ ✓.</p>
<p>Menghitung ini dengan tangan cukup panjang; telusuri tiap langkahnya di Lab Eliminasi dengan mode <em>Cari invers</em>.</p>`)}
<h3>Memakai invers untuk menyelesaikan sistem</h3>
<p>Bila $A$ punya invers, sistem $A\mathbf{x}=\mathbf{b}$ langsung terselesaikan dengan mengalikan kedua sisi dari kiri: $\mathbf{x}=A^{-1}\mathbf{b}$. Dalam praktik, eliminasi langsung biasanya lebih hemat daripada menghitung invers dulu. Tetapi invers berguna bila kita ingin menyelesaikan banyak sistem dengan $A$ yang sama dan $\mathbf{b}$ berbeda-beda.</p>
${co("contoh", "Contoh 2.10", H`<p>Selesaikan $x+2y=5$, $\;3x+7y=16$. Matriks koefisiennya adalah $A$ pada Contoh 2.6 dan $\mathbf{b}=\begin{pmatrix}5\\16\end{pmatrix}$. Maka $\mathbf{x}=A^{-1}\mathbf{b}=\begin{pmatrix}7&-2\\-3&1\end{pmatrix}\begin{pmatrix}5\\16\end{pmatrix}=\begin{pmatrix}35-32\\-15+16\end{pmatrix}=\begin{pmatrix}3\\1\end{pmatrix}$. Cek: $3+2\cdot1=5$ ✓ dan $9+7=16$ ✓.</p>`)}
<h3>Invers hasil kali</h3>
<p>Sama seperti transpos, invers membalik urutan faktor: untuk membatalkan "pakai kaus kaki, lalu pakai sepatu", kita lepas sepatu lebih dulu, baru kaus kaki.</p>
${bukti("Bukti: $(AB)^{-1}=B^{-1}A^{-1}$", H`<p>Hitung $(AB)(B^{-1}A^{-1})=A(BB^{-1})A^{-1}=AIA^{-1}=AA^{-1}=I$, dan $(B^{-1}A^{-1})(AB)=B^{-1}(A^{-1}A)B=B^{-1}B=I$. Jadi $B^{-1}A^{-1}$ memenuhi definisi invers dari $AB$.</p>`)}
${labCard("eliminasi", "Lab Eliminasi", "Mode <em>Cari invers</em> menjalankan reduksi $[A\\mid I]$ langkah demi langkah.", "?mode=invers&A=1,2,3;2,5,3;1,0,8")}` },
  ],
  rangkum: ["Tiga OBE: tukar baris, kalikan baris dengan skalar tak nol, tambahkan kelipatan baris; ketiganya dapat dibatalkan.", "OBE tidak mengubah himpunan solusi sistem.", "Eselon: pivot bergeser ke kanan, baris nol di bawah. RREF: pivot bernilai 1 dan satu-satunya entri tak nol di kolomnya.", "RREF suatu matriks tunggal; bentuk eselon biasa tidak tunggal.", "Banyak pivot sama dengan rank; kolom tanpa pivot menandai variabel bebas.", "Baris $(0,\\dots,0\\mid c)$ dengan $c\\ne0$ berarti sistem tidak punya solusi.", "$[A\\mid I]\\sim[I\\mid A^{-1}]$; baris nol di sisi kiri berarti tidak ada invers.", "Untuk $2\\times2$: $A^{-1}=\\frac{1}{ad-bc}\\begin{pmatrix}d&-b\\\\-c&a\\end{pmatrix}$ bila $ad-bc\\ne0$.", "Bila $A$ punya invers, $A\\mathbf{x}=\\mathbf{b}$ berpenyelesaian tunggal $\\mathbf{x}=A^{-1}\\mathbf{b}$.", "$(AB)^{-1}=B^{-1}A^{-1}$: urutan terbalik."],
  langkah: [
    ["Menyelesaikan sistem dengan eliminasi Gauss", H`<ol><li>Tulis matriks teraugmentasi $[A\mid\mathbf{b}]$.</li><li>Pilih kolom paling kiri yang belum selesai; bila perlu tukar baris supaya pivotnya tak nol.</li><li>Nolkan semua entri di bawah pivot dengan $R_i\leftarrow R_i-cR_j$.</li><li>Ulangi pada submatriks di bawah dan di kanan pivot sampai bentuk eselon.</li><li>Periksa baris $(0,\dots,0\mid c)$ dengan $c\ne0$: bila ada, tidak ada solusi.</li><li>Substitusi mundur dari baris terbawah ke atas.</li></ol>`],
    ["Mencari invers dengan $[A\\mid I]$", H`<ol><li>Tempelkan $I$ di sisi kanan $A$.</li><li>Jalankan Gauss-Jordan sampai sisi kiri menjadi $I$.</li><li>Jika di tengah jalan muncul baris nol di sisi kiri, berhenti: tidak ada invers.</li><li>Sisi kanan sekarang adalah $A^{-1}$.</li><li>Periksa dengan menghitung $AA^{-1}$ atau satu-dua entrinya.</li></ol>`],
    ["Menentukan rank dari RREF", H`<ol><li>Reduksi matriks sampai eselon.</li><li>Hitung baris yang tidak seluruhnya nol, atau pivotnya.</li><li>Banyak pivot itulah rank; kolom tanpa pivot adalah kolom bebas.</li></ol>`],
  ],
  kesalahan: [
    "Mengalikan baris dengan nol atau lupa bahwa skalarnya harus tak nol. Operasi itu tidak dapat dibatalkan.",
    "Salah tanda saat $R_i\\leftarrow R_i-cR_j$. Hitung entri demi entri dan tulis hasil tiap kolom.",
    "Mengubah matriks teraugmentasi hanya di sisi kiri. Setiap OBE harus berlaku pada <em>seluruh</em> baris, termasuk kolom setelah garis.",
    "Menyimpulkan invers ada tanpa memeriksa pivot. Bila ada baris nol di kiri, tidak ada invers.",
    "Menulis $(AB)^{-1}=A^{-1}B^{-1}$. Yang benar $B^{-1}A^{-1}$, urutan terbalik.",
    "Menukar baris saat mengerjakan $[A\\mid I]$ lalu lupa bahwa pertukaran itu juga berlaku di sisi kanan.",
  ],
  istilah: [
    ["OBE", "salah satu dari tiga operasi baris yang tidak mengubah solusi sistem."],
    ["Pivot", "entri tak nol pertama pada suatu baris dalam bentuk eselon."],
    ["Eselon baris", "bentuk tangga dengan pivot bergeser ke kanan dan baris nol di bawah."],
    ["RREF", "eselon baris dengan semua pivot 1 dan kolom pivot hanya berisi pivot itu."],
    ["Rank", "banyak pivot pada bentuk eselon suatu matriks."],
    ["Invers", "matriks $A^{-1}$ dengan $AA^{-1}=A^{-1}A=I$."],
    ["Matriks elementer", "matriks identitas yang dikenai tepat satu OBE."],
    ["Matriks teraugmentasi", "matriks koefisien yang ditempeli kolom konstanta sistem."],
  ],
};
