import { co, term, widget, labCard, bukti } from "../lib.mjs";
const H = String.raw;
export default {
  janji: "Memahami matriks sebagai mesin yang menggeser seluruh bidang tanpa melengkungkannya.",
  tujuan: ["Memeriksa apakah suatu pemetaan linear.", "Menyusun matriks standar dari bayangan vektor basis.", "Mengenali rotasi, pencerminan, penskalaan, geseran, dan proyeksi.", "Menentukan kernel dan jangkauan serta mengaitkannya dengan rank dan nulitas.", "Menyusun matriks komposisi dan membaca determinan sebagai faktor luas."],
  sections: [
    { id: "definisi", title: "Definisi transformasi linear", html: H`
<p>Sampai bab ini kita memperlakukan matriks sebagai tabel angka untuk menyelesaikan sistem persamaan. Sekarang kita melihat sisi lainnya: matriks sebagai mesin yang menerima sebuah vektor dan mengeluarkan vektor lain. Bila vektor digambar sebagai panah dari titik asal, mesin ini menggeser, memutar, atau meregangkan seluruh bidang sekaligus. Yang menarik, ada kelas pemetaan yang berperilaku sangat rapi, yaitu pemetaan linear.</p>
<p>Secara visual, pemetaan linear menjaga tiga hal. Garis lurus tetap menjadi garis lurus, garis-garis sejajar tetap sejajar dengan jarak antar-garis yang seragam, dan titik asal tetap berada di tempatnya. Grid koordinat boleh miring atau teregang, tetapi tidak boleh melengkung. Dua aturan aljabar di bawah ini adalah terjemahan tepat dari sifat visual itu.</p>
${co("definisi", "Definisi 10.1", H`<p>Pemetaan $T:V\to W$ linear bila $T(\mathbf{u}+\mathbf{v})=T(\mathbf{u})+T(\mathbf{v})$ dan $T(k\mathbf{u})=kT(\mathbf{u})$ untuk semua $\mathbf{u},\mathbf{v}$ dan skalar $k$.</p>`)}
${bukti("Bukti: pemetaan linear selalu memetakan vektor nol ke vektor nol", H`<p>Pakai aturan skalar dengan $k=0$: $T(\mathbf{0})=T(0\cdot\mathbf{0})=0\cdot T(\mathbf{0})=\mathbf{0}$. Jadi bila $T(\mathbf{0})\ne\mathbf{0}$, pemetaan itu pasti tidak linear. Ini adalah uji tercepat untuk mencoret kandidat.</p>`)}
<h3>Cara memeriksa kelinearan</h3>
<p>Ada dua pendekatan praktis. Pertama, periksa $T(\mathbf{0})=\mathbf{0}$; bila gagal, selesai. Kedua, lihat rumusnya: pemetaan dari $\mathbb{R}^n$ yang setiap komponen keluarannya hanya berupa jumlah suku berderajat satu tanpa konstanta (seperti $2x+y$) pasti linear. Bila ada suku konstanta, hasil kali variabel (seperti $xy$), pangkat (seperti $x^2$), atau fungsi nonlinear (seperti $\sin x$), pemetaannya tidak linear. Bila ragu, uji dengan dua vektor dan satu skalar tertentu.</p>
${co("contoh", "Contoh 10.1", H`<p>$T(x,y)=(2x+y,\;x-3y)$ linear, sebab kedua komponennya hanya mengandung suku berderajat satu.</p>
<p>Uji langsung: untuk $\mathbf{u}=(1,0)$ dan $\mathbf{v}=(0,1)$, $T(\mathbf{u}+\mathbf{v})=T(1,1)=(3,-2)$ dan $T(\mathbf{u})+T(\mathbf{v})=(2,1)+(1,-3)=(3,-2)$. Cocok.</p>`)}
${co("contoh", "Contoh 10.2 (pemetaan yang tidak linear)", H`<p>(a) $S(x,y)=(x+1,y)$: $S(0,0)=(1,0)\ne(0,0)$. Pemetaan ini adalah translasi, dan translasi tidak linear.</p>
<p>(b) $R(x,y)=(x^2,y)$: $R(2\cdot(1,0))=R(2,0)=(4,0)$, tetapi $2R(1,0)=(2,0)$. Aturan skalar gagal.</p>
<p>(c) $Q(x,y)=(xy,\,x)$: $Q(1,1)+Q(1,0)=(1,1)+(0,1)=(1,2)$, tetapi $Q(2,1)=(2,2)$. Aturan penjumlahan gagal.</p>`)}
<h3>Linear tidak hanya di $\mathbb{R}^n$</h3>
<p>Konsep ini berlaku pada ruang vektor mana pun. Turunan, misalnya, adalah transformasi linear pada polinom, sebab $(p+q)'=p'+q'$ dan $(kp)'=kp'$. Bagi polinom berderajat paling tinggi $2$ dengan basis $\{1,x,x^2\}$, turunan memetakan $1\mapsto0$, $x\mapsto1$, dan $x^2\mapsto2x$. Bagian berikutnya menunjukkan cara mengubah data seperti ini menjadi sebuah matriks.</p>
${widget("transform-mini", "Coba sendiri: ke mana i dan j pergi")}
${labCard("transformasi", "Taman Transformasi", "Masukkan matriks 2×2 dan lihat grid bergeser, lengkap dengan luasnya.", "?A=2,1;1,-3")}` },

    { id: "matriks-standar", title: "Matriks standar", html: H`
<p>Pemetaan linear sangat hemat informasi. Karena setiap vektor dapat ditulis sebagai kombinasi vektor basis, dan $T$ mempertahankan kombinasi linear, cukup mengetahui ke mana vektor basis pergi untuk mengetahui nasib semua vektor. Di bidang, cukup dua panah: bayangan $\mathbf{e}_1=(1,0)$ dan bayangan $\mathbf{e}_2=(0,1)$.</p>
${co("teorema", "Teorema 10.1", H`<p>Setiap transformasi linear $T:\mathbb{R}^n\to\mathbb{R}^m$ dapat ditulis $T(\mathbf{x})=A\mathbf{x}$, dengan matriks standar $A=\bigl[\,T(\mathbf{e}_1)\ \cdots\ T(\mathbf{e}_n)\,\bigr]$: kolom ke-$j$ adalah bayangan vektor basis ke-$j$.</p>`)}
${bukti("Bukti Teorema 10.1", H`<p>Tulis $\mathbf{x}=x_1\mathbf{e}_1+\cdots+x_n\mathbf{e}_n$. Karena $T$ linear, $T(\mathbf{x})=x_1T(\mathbf{e}_1)+\cdots+x_nT(\mathbf{e}_n)$. Ruas kanan adalah kombinasi linear kolom-kolom $T(\mathbf{e}_j)$ dengan bobot $x_j$, yang tidak lain adalah perkalian matriks $[\,T(\mathbf{e}_1)\ \cdots\ T(\mathbf{e}_n)\,]\mathbf{x}$.</p>`)}
<p>Teorema ini memberi resep praktis: untuk menemukan matriks sebuah transformasi, tanyakan "ke mana $\mathbf{e}_1$ pergi dan ke mana $\mathbf{e}_2$ pergi", lalu tulis hasilnya sebagai kolom. Sebaliknya, untuk membaca sebuah matriks, lihat kolomnya sebagai tujuan vektor basis. Dua cara pandang ini membuat Anda bisa menebak efek geometri sebuah matriks tanpa menghitung apa pun.</p>
${co("contoh", "Contoh 10.3", H`<p>Untuk $T(x,y)=(2x+y,\,x-3y)$: $T(1,0)=(2,1)$ dan $T(0,1)=(1,-3)$. Maka $A=\begin{pmatrix}2&1\\1&-3\end{pmatrix}$.</p>
<p>Uji dengan $(3,2)$: rumus memberi $(6+2,\,3-6)=(8,-3)$, dan $A\begin{pmatrix}3\\2\end{pmatrix}=\begin{pmatrix}6+2\\3-6\end{pmatrix}=\begin{pmatrix}8\\-3\end{pmatrix}$. Sama.</p>`)}
${co("contoh", "Contoh 10.4 (rotasi)", H`<p>Rotasi berlawanan jarum jam sebesar $\theta$: $T(1,0)=(\cos\theta,\sin\theta)$ dan $T(0,1)=(-\sin\theta,\cos\theta)$, sehingga $A=\begin{pmatrix}\cos\theta&-\sin\theta\\\sin\theta&\cos\theta\end{pmatrix}$. Untuk $\theta=90^\circ$: $A=\begin{pmatrix}0&-1\\1&0\end{pmatrix}$. Panah $(1,0)$ menjadi $(0,1)$ dan panah $(0,1)$ menjadi $(-1,0)$, sesuai dengan putaran seperempat lingkaran.</p>`)}
<h3>Galeri transformasi dasar di bidang</h3>
<p>Beberapa matriks 2×2 muncul berulang kali. Pelajari bentuknya sampai Anda mengenalinya sekilas.</p>
<table>
<thead><tr><th>Transformasi</th><th>Matriks</th><th>Determinan</th><th>Efek</th></tr></thead>
<tbody>
<tr><td>Rotasi $\theta$</td><td>$\begin{pmatrix}\cos\theta&-\sin\theta\\\sin\theta&\cos\theta\end{pmatrix}$</td><td>$1$</td><td>Memutar, luas tetap</td></tr>
<tr><td>Cermin terhadap sumbu-$x$</td><td>$\begin{pmatrix}1&0\\0&-1\end{pmatrix}$</td><td>$-1$</td><td>Membalik orientasi</td></tr>
<tr><td>Cermin terhadap $y=x$</td><td>$\begin{pmatrix}0&1\\1&0\end{pmatrix}$</td><td>$-1$</td><td>Menukar $x$ dan $y$</td></tr>
<tr><td>Penskalaan</td><td>$\begin{pmatrix}a&0\\0&d\end{pmatrix}$</td><td>$ad$</td><td>Meregang tiap sumbu</td></tr>
<tr><td>Geseran horizontal</td><td>$\begin{pmatrix}1&k\\0&1\end{pmatrix}$</td><td>$1$</td><td>Memiringkan, luas tetap</td></tr>
<tr><td>Proyeksi ke sumbu-$x$</td><td>$\begin{pmatrix}1&0\\0&0\end{pmatrix}$</td><td>$0$</td><td>Meratakan bidang jadi garis</td></tr>
</tbody>
</table>
${co("contoh", "Contoh 10.5 (membaca efek dari matriks)", H`<p>Tentukan efek $\begin{pmatrix}1&2\\0&1\end{pmatrix}$ pada persegi satuan dengan titik sudut $(0,0),(1,0),(1,1),(0,1)$.</p>
<p>Kalikan tiap titik: $(1,0)\mapsto(1,0)$, $(1,1)\mapsto(1+2,\,1)=(3,1)$, dan $(0,1)\mapsto(2,1)$. Persegi berubah menjadi jajar genjang dengan titik sudut $(0,0),(1,0),(3,1),(2,1)$. Alasnya tetap $1$ dan tingginya tetap $1$, jadi luasnya tetap $1$, sesuai dengan $\det=1$.</p>`)}
<h3>Transformasi di ruang polinom</h3>
<p>Matriks standar juga bisa dibangun untuk transformasi di ruang lain, asalkan basisnya dipilih. Turunan pada polinom berderajat paling tinggi $2$ dengan basis $\{1,x,x^2\}$ memetakan $1\mapsto0$, $x\mapsto1$, $x^2\mapsto2x$. Menulis hasilnya sebagai koordinat $(c_0,c_1,c_2)$ memberi kolom $(0,0,0)$, $(1,0,0)$, dan $(0,2,0)$, sehingga matriksnya $\begin{pmatrix}0&1&0\\0&0&2\\0&0&0\end{pmatrix}$. Kernelnya adalah polinom konstan, yang memang menjadi nol bila diturunkan.</p>` },

    { id: "kernel", title: "Kernel dan jangkauan", html: H`
<p>Dua pertanyaan alami muncul untuk setiap transformasi. Pertama, vektor apa saja yang dihancurkan menjadi nol? Kedua, vektor apa saja yang dapat dicapai sebagai hasil? Jawaban pertama disebut kernel, jawaban kedua disebut jangkauan. Keduanya sudah kita kenal dengan nama lain: ruang nol dan ruang kolom dari Modul 7 dan 8.</p>
${co("definisi", "Definisi 10.2", H`<p>${term("kernel", "Kernel")} $\ker T=\{\mathbf{x}:T(\mathbf{x})=\mathbf{0}\}$ dan jangkauan $\operatorname{range}T=\{T(\mathbf{x})\}$. Untuk $T(\mathbf{x})=A\mathbf{x}$: $\ker T=\operatorname{Null}(A)$ dan $\operatorname{range}T=\operatorname{Col}(A)$.</p>`)}
<p>Kernel adalah informasi yang hilang: bila dua vektor berbeda oleh unsur kernel, transformasi tidak dapat membedakan keduanya. Jangkauan adalah informasi yang tersisa. Semakin besar kernel, semakin kecil jangkauan, dan keseimbangan ini dirumuskan oleh teorema berikut.</p>
${co("teorema", "Teorema 10.2", H`<p>$\dim\ker T+\dim\operatorname{range}T=\dim$ ruang asal. $T$ satu-satu jika dan hanya jika $\ker T=\{\mathbf{0}\}$.</p>`)}
${bukti("Bukti: satu-satu setara dengan kernel trivial", H`<p>Bila $T$ satu-satu, hanya satu vektor yang dipetakan ke $\mathbf{0}$, yaitu $\mathbf{0}$ sendiri (karena $T(\mathbf{0})=\mathbf{0}$), sehingga $\ker T=\{\mathbf{0}\}$. Sebaliknya, andaikan $\ker T=\{\mathbf{0}\}$ dan $T(\mathbf{u})=T(\mathbf{v})$. Maka $T(\mathbf{u}-\mathbf{v})=\mathbf{0}$, jadi $\mathbf{u}-\mathbf{v}\in\ker T$, yang berarti $\mathbf{u}=\mathbf{v}$.</p>`)}
<p>Bagian pertama teorema ini adalah teorema rank-nulitas dari Modul 8 dalam bahasa transformasi: nulitas $=\dim\ker T$ dan rank $=\dim\operatorname{range}T$.</p>
${co("contoh", "Contoh 10.6", H`<p>$T(x,y,z)=(x+y,\;y+z)$ memiliki matriks $\begin{pmatrix}1&1&0\\0&1&1\end{pmatrix}$ dengan rank $2$. Nulitas $=3-2=1$.</p>
<p>Kernel: $x+y=0$ dan $y+z=0$ memberi $(x,y,z)=t(1,-1,1)$. Periksa: $T(1,-1,1)=(0,0)$.</p>
<p>Jangkauan berdimensi $2$ di $\mathbb{R}^2$, jadi $\operatorname{range}T=\mathbb{R}^2$ (pemetaan pada).</p>`)}
${co("contoh", "Contoh 10.7 (rank satu)", H`<p>Misalkan $A=\begin{pmatrix}1&2&3\\2&4&6\\1&0&1\end{pmatrix}$. Baris 2 adalah dua kali baris 1, sedangkan baris 3 tidak sebanding dengan baris 1, jadi rank $A=2$ dan nulitas $=3-2=1$.</p>
<p>Kernel: dari $x+2y+3z=0$ dan $x+z=0$ diperoleh $x=-z$ dan $y=-z$, jadi kernel dibangun oleh $(-1,-1,1)$. Periksa baris pertama: $-1-2+3=0$.</p>
<p>Jangkauan: kolom 1 adalah $(1,2,1)$, kolom 2 adalah $(2,4,0)$, dan kolom 3 adalah $(3,6,1)=$ kolom 1 $+$ kolom 2. Basis jangkauan: $(1,2,1)$ dan $(2,4,0)$, sebuah bidang di $\mathbb{R}^3$.</p>`)}
<h3>Pemetaan yang dapat dibalik</h3>
<p>Transformasi $T:\mathbb{R}^n\to\mathbb{R}^n$ dapat dibalik bila ia satu-satu dan pada. Secara matriks, $A$ punya invers, kernelnya trivial, dan $\det A\ne0$. Matriks invers $A^{-1}$ adalah matriks transformasi yang membatalkan $T$.</p>
${co("contoh", "Contoh 10.8", H`<p>Untuk $A=\begin{pmatrix}2&1\\1&-3\end{pmatrix}$: $\det A=-6-1=-7\ne0$, jadi $T$ dapat dibalik. Dengan rumus invers $2\times2$: $A^{-1}=\tfrac{1}{-7}\begin{pmatrix}-3&-1\\-1&2\end{pmatrix}=\begin{pmatrix}\tfrac37&\tfrac17\\\tfrac17&-\tfrac27\end{pmatrix}$.</p>
<p>Periksa dengan baris pertama: $\tfrac37\cdot2+\tfrac17\cdot1=1$ dan $\tfrac37\cdot1+\tfrac17\cdot(-3)=0$, sesuai dengan baris pertama $I$.</p>`)}
${co("awas", "Perhatikan", H`<p>Rank-nulitas membandingkan dimensi, bukan isi. Kernel $T:\mathbb{R}^3\to\mathbb{R}^2$ hidup di $\mathbb{R}^3$ (ruang asal), sedangkan jangkauannya hidup di $\mathbb{R}^2$ (ruang tujuan). Jangan menjumlahkan vektor dari keduanya.</p>`)}` },

    { id: "komposisi", title: "Komposisi transformasi", html: H`
<p>Dalam praktik, transformasi jarang dipakai sendirian. Sebuah gambar diputar lalu diperbesar, atau digeser lalu dicerminkan. Hasilnya adalah komposisi: keluaran transformasi pertama menjadi masukan transformasi kedua. Pertanyaannya, bagaimana matriks gabungannya?</p>
${co("teorema", "Teorema 10.3", H`<p>Jika $T_1$ dan $T_2$ memiliki matriks standar $A_1$ dan $A_2$, maka $T_2\circ T_1$ (kerjakan $T_1$ dahulu) memiliki matriks $A_2A_1$.</p>`)}
${bukti("Bukti Teorema 10.3", H`<p>Untuk sembarang $\mathbf{x}$: $(T_2\circ T_1)(\mathbf{x})=T_2(T_1(\mathbf{x}))=A_2(A_1\mathbf{x})=(A_2A_1)\mathbf{x}$, memakai sifat asosiatif perkalian matriks. Jadi $A_2A_1$ adalah matriks standar komposisi. Inilah alasan mengapa perkalian matriks didefinisikan dengan cara yang sekilas tampak rumit: ia dibuat agar cocok dengan komposisi pemetaan.</p>`)}
${co("contoh", "Contoh 10.9", H`<p>$T_1$ memutar $90^\circ$ ($A_1=\begin{pmatrix}0&-1\\1&0\end{pmatrix}$) dan $T_2$ meregangkan sumbu-$x$ dua kali ($A_2=\begin{pmatrix}2&0\\0&1\end{pmatrix}$). Maka $T_2\circ T_1$ memiliki matriks $A_2A_1=\begin{pmatrix}0&-2\\1&0\end{pmatrix}$.</p>
<p>Bila urutannya dibalik, $A_1A_2=\begin{pmatrix}0&-1\\2&0\end{pmatrix}$, hasil yang berbeda. Periksa pada $(1,0)$: urutan pertama memutarnya menjadi $(0,1)$ lalu meregangkan $x$ menjadi $(0,1)$; urutan kedua meregangkannya menjadi $(2,0)$ lalu memutarnya menjadi $(0,2)$.</p>`)}
${co("awas", "Perhatikan", H`<p>Urutan penulisan matriks dibaca dari kanan ke kiri: pada $A_2A_1\mathbf{x}$, matriks $A_1$ bekerja lebih dulu pada $\mathbf{x}$. Komposisi pada umumnya tidak komutatif.</p>`)}
${co("contoh", "Contoh 10.10 (komposisi rotasi)", H`<p>Rotasi $30^\circ$ diikuti rotasi $60^\circ$ harus sama dengan rotasi $90^\circ$. Pakai $\cos30^\circ=\tfrac{\sqrt3}{2}$, $\sin30^\circ=\tfrac12$, $\cos60^\circ=\tfrac12$, $\sin60^\circ=\tfrac{\sqrt3}{2}$. Entri kiri atas hasil kali: $\cos60^\circ\cos30^\circ-\sin60^\circ\sin30^\circ=\tfrac{\sqrt3}{4}-\tfrac{\sqrt3}{4}=0=\cos90^\circ$. Entri bawah kiri: $\sin60^\circ\cos30^\circ+\cos60^\circ\sin30^\circ=\tfrac34+\tfrac14=1=\sin90^\circ$. Hasil kali itu adalah $\begin{pmatrix}0&-1\\1&0\end{pmatrix}$, yaitu rotasi $90^\circ$.</p>`)}
${co("contoh", "Contoh 10.11 (cermin dan geseran)", H`<p>Cermin terhadap $y=x$ ($C=\begin{pmatrix}0&1\\1&0\end{pmatrix}$) dan geseran ($S=\begin{pmatrix}1&2\\0&1\end{pmatrix}$). Geseran dulu lalu cermin: $CS=\begin{pmatrix}0&1\\1&2\end{pmatrix}$. Cermin dulu lalu geseran: $SC=\begin{pmatrix}2&1\\1&0\end{pmatrix}$. Keduanya berbeda, dan keduanya berdeterminan $-1$ karena $\det(CS)=\det C\cdot\det S=(-1)(1)$.</p>`)}
<h3>Determinan dan luas</h3>
<p>Satu sifat pamungkas menghubungkan seluruh bab ini dengan Modul 3: determinan mengukur seberapa banyak transformasi mengubah luas. Karena determinan hasil kali adalah hasil kali determinan, komposisi dua transformasi mengalikan faktor luasnya.</p>
${co("teorema", "Determinan dan luas", H`<p>$T(\mathbf{x})=A\mathbf{x}$ mengalikan luas dengan $|\det A|$. Tanda negatif berarti orientasi berbalik (cermin), dan $\det A=0$ berarti bidang ditekan menjadi garis atau titik, sehingga $T$ tidak satu-satu.</p>`)}
<p>Pada Contoh 10.3, $\det\begin{pmatrix}2&1\\1&-3\end{pmatrix}=-7$: setiap luas menjadi $7$ kali lebih besar dan orientasinya terbalik. Pada Contoh 10.9, $\det(A_2A_1)=\det A_2\cdot\det A_1=2\cdot1=2$, cocok dengan peregangan dua kali tanpa perubahan luas oleh rotasi.</p>
${widget("det-slider", "Coba sendiri: determinan sebagai luas")}
<h3>Hubungan dengan nilai eigen</h3>
<p>Dari Modul 9, vektor eigen adalah arah yang tidak berbelok oleh transformasi, dan nilai eigen adalah faktor regangnya sepanjang arah itu. Bila Anda menggambar grid yang digeser matriks, garis-garis grid yang searah dengan vektor eigen tetap menunjuk ke arah semula. Dengan demikian eigen memberi jawaban atas pertanyaan terakhir seputar transformasi: sumbu apa yang paling tepat untuk memahami efek sebuah matriks.</p>` },
  ],
  rangkum: [
    "Pemetaan linear mempertahankan penjumlahan dan perkalian skalar, sehingga $T(\\mathbf{0})=\\mathbf{0}$ dan grid tetap lurus.",
    "Uji cepat: bila ada suku konstan, kuadrat, atau hasil kali variabel, pemetaannya tidak linear.",
    "Matriks standar: kolom ke-$j$ adalah $T(\\mathbf{e}_j)$; baca tujuan vektor basis untuk menebak efek matriks.",
    "Rotasi $\\theta$: $\\begin{pmatrix}\\cos\\theta&-\\sin\\theta\\\\\\sin\\theta&\\cos\\theta\\end{pmatrix}$; cermin berdeterminan $-1$; geseran berdeterminan $1$; proyeksi berdeterminan $0$.",
    "$\\ker T=\\operatorname{Null}(A)$ adalah vektor yang dihancurkan; $\\operatorname{range}T=\\operatorname{Col}(A)$ adalah hasil yang dapat dicapai.",
    "$\\dim\\ker T+\\dim\\operatorname{range}T=\\dim$ ruang asal (rank-nulitas).",
    "$T$ satu-satu $\\iff$ $\\ker T=\\{\\mathbf{0}\\}$; untuk $A$ persegi, ini setara dengan $\\det A\\ne0$.",
    "Komposisi $T_2\\circ T_1$ bermatriks $A_2A_1$; urutan penting karena perkalian matriks tidak komutatif.",
    "$|\\det A|$ adalah faktor perubahan luas, dan tandanya menunjukkan apakah orientasi berbalik.",
    "Vektor eigen adalah arah tetap sebuah transformasi, dan nilai eigen adalah faktor regangnya.",
  ],
  langkah: [
    ["Menyusun matriks standar", "<ol><li>Tulis $T(\\mathbf{e}_1),\\dots,T(\\mathbf{e}_n)$ dengan memasukkan vektor basis ke rumus $T$.</li><li>Letakkan setiap hasil sebagai kolom ke-$j$.</li><li>Uji dengan satu vektor sembarang: bandingkan $T(\\mathbf{x})$ dari rumus dan $A\\mathbf{x}$.</li></ol>"],
    ["Mencari kernel dan jangkauan", "<ol><li>Tulis matriks standar $A$.</li><li>Reduksi $A$ dengan OBE; kolom pivot menunjukkan basis $\\operatorname{Col}(A)$ (ambil dari kolom $A$ asli).</li><li>Selesaikan $A\\mathbf{x}=\\mathbf{0}$; basis solusinya adalah basis $\\ker T$.</li><li>Periksa rank $+$ nulitas $=$ banyak kolom.</li></ol>"],
    ["Menyusun matriks komposisi", "<ol><li>Tentukan urutan: transformasi mana yang dikerjakan lebih dulu.</li><li>Tulis matriks yang pertama di sisi kanan: $T_2\\circ T_1\\to A_2A_1$.</li><li>Kalikan, lalu periksa dengan satu vektor uji dan dengan $\\det(A_2A_1)=\\det A_2\\det A_1$.</li></ol>"],
  ],
  kesalahan: [
    "Menganggap translasi, misalnya $(x+1,y)$, adalah transformasi linear; periksa $T(\\mathbf{0})=\\mathbf{0}$ lebih dulu.",
    "Menyusun matriks standar dengan menulis $T(\\mathbf{e}_j)$ sebagai baris, bukan kolom; hasilnya menjadi transpos yang benar.",
    "Membalik urutan komposisi: $T_2\\circ T_1$ bermatriks $A_2A_1$, bukan $A_1A_2$. Uji dengan satu vektor.",
    "Mengira $\\det A<0$ berarti luas menjadi negatif; yang berubah adalah orientasi, luas tetap $|\\det A|$.",
    "Menyamakan kernel dengan jangkauan atau menaruhnya di ruang yang sama; kernel di ruang asal, jangkauan di ruang tujuan.",
    "Mengira transformasi dengan kernel tak trivial dapat dibalik; bila $\\ker T\\ne\\{\\mathbf{0}\\}$, tidak ada invers.",
  ],
  istilah: [
    ["Transformasi linear", "Pemetaan yang mempertahankan penjumlahan vektor dan perkalian skalar."],
    ["Matriks standar", "Matriks $A$ dengan $T(\\mathbf{x})=A\\mathbf{x}$, kolomnya adalah bayangan vektor basis standar."],
    ["Kernel", "Himpunan vektor yang dipetakan $T$ menjadi vektor nol."],
    ["Jangkauan", "Himpunan semua hasil $T(\\mathbf{x})$; ruang kolom matriks standarnya."],
    ["Komposisi", "Penerapan dua transformasi berurutan; bermatriks hasil kali kedua matriks."],
    ["Satu-satu", "Dua masukan berbeda selalu memberi dua keluaran berbeda; setara dengan kernel trivial."],
    ["Orientasi", "Arah putaran urutan basis; berbalik bila determinan negatif."],
  ],
};
