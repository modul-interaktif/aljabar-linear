import { co, bukti, term, widget } from "../lib.mjs";
const H = String.raw;
export default {
  janji: "Mengabstrakkan pengertian \"vektor\", lalu menemukan set arah paling hemat untuk menjangkau seluruh ruang.",
  tujuan: ["Menyebutkan aksioma ruang vektor dan mengenali ruang vektor selain $\\mathbb{R}^n$.", "Menguji apakah suatu himpunan adalah sub-ruang.", "Menentukan bebas linear, bergantung linear, dan span.", "Menentukan basis, dimensi, dan koordinat terhadap suatu basis."],
  sections: [
    { id: "ruang-vektor", title: "Ruang vektor", html: H`
<p>Sampai modul sebelumnya, "vektor" berarti deretan bilangan, misalnya $(2,-1,3)$. Pandangan itu cukup untuk menyelesaikan SPL, tetapi terlalu sempit untuk banyak persoalan lain. Polinom, matriks, dan fungsi juga dapat dijumlahkan satu sama lain dan dikalikan dengan bilangan, dan ketika kita melakukannya, hampir semua kebiasaan hitung yang kita pakai pada panah di bidang tetap berlaku. Ruang vektor adalah cara menangkap kesamaan itu: kita tidak lagi bertanya "vektor ini berbentuk apa?", melainkan "operasi apa yang boleh dilakukan padanya, dan aturan apa yang dipenuhi?".</p>
<p>Keuntungannya besar. Setiap teorema yang dibuktikan hanya dengan aksioma langsung berlaku di semua contoh sekaligus. Bukti bahwa himpunan bebas linear tidak dapat memuat lebih banyak vektor daripada dimensi ruangnya, misalnya, dikerjakan satu kali, lalu dipakai untuk tupel, polinom, matriks, dan fungsi.</p>
<h3>Definisi dan aksioma</h3>
${co("definisi", "Definisi 7.1", H`<p>Himpunan $V$ dengan operasi penjumlahan dan perkalian skalar adalah <em>ruang vektor</em> bila tertutup terhadap keduanya ($\mathbf{u}+\mathbf{v}\in V$ dan $k\mathbf{u}\in V$), dan memenuhi: penjumlahan komutatif dan asosiatif; ada vektor nol $\mathbf{0}$ dengan $\mathbf{u}+\mathbf{0}=\mathbf{u}$; setiap $\mathbf{u}$ punya lawan $-\mathbf{u}$; $k(\mathbf{u}+\mathbf{v})=k\mathbf{u}+k\mathbf{v}$; $(k+l)\mathbf{u}=k\mathbf{u}+l\mathbf{u}$; $k(l\mathbf{u})=(kl)\mathbf{u}$; dan $1\mathbf{u}=\mathbf{u}$.</p>`)}
<p>Daftar itu tampak panjang, tetapi sebagian besar hanya menegaskan bahwa hitungan aljabar biasa boleh dipakai. Dua syarat yang paling sering gagal pada contoh yang dibuat-buat adalah ketertutupan, dan keberadaan $\mathbf{0}$. Itu sebabnya dua hal tersebut akan menjadi inti uji sub-ruang di bagian berikutnya.</p>
<h3>Contoh-contoh ruang vektor</h3>
<p>Ruang $\mathbb{R}^n$ adalah contoh yang sudah kita kenal. Selain itu, himpunan semua matriks $m\times n$ dengan penjumlahan entri demi entri adalah ruang vektor, begitu pula semua polinom berderajat paling tinggi $n$ (kita tulis $P_n$) dan semua fungsi kontinu pada suatu interval. Di $P_2$ misalnya, vektor nolnya adalah polinom nol, dan lawan dari $1+2x$ adalah $-1-2x$.</p>
${co("contoh", "Contoh 7.1 (polinom sebagai vektor)", H`<p>Di $P_2$, hitung $2p-q$ untuk $p=1+2x$ dan $q=3-x+x^2$.</p>
<p>$2p=2+4x$. Maka $2p-q=(2+4x)-(3-x+x^2)=(2-3)+(4+1)x-x^2=-1+5x-x^2$.</p>
<p>Hasilnya tetap berderajat paling tinggi 2, jadi masih berada di $P_2$. Jika kita menulis koefisien berurutan sebagai $(a_0,a_1,a_2)$, perhitungan tadi sama persis dengan $2(1,2,0)-(3,-1,1)=(-1,5,-1)$ di $\mathbb{R}^3$. Inilah makna bahwa $P_2$ "berperilaku seperti" $\mathbb{R}^3$.</p>`)}
${co("contoh", "Contoh 7.2 (bukan ruang vektor)", H`<p>Misalkan $S=\{(x,y):x\ge0,\;y\ge0\}$, kuadran pertama, dengan operasi biasa. Apakah $S$ ruang vektor?</p>
<p>Penjumlahan tertutup: jumlah dua pasangan tak negatif tetap tak negatif. Namun untuk $\mathbf{u}=(1,2)\in S$ dan skalar $k=-1$, $k\mathbf{u}=(-1,-2)\notin S$. Ketertutupan terhadap perkalian skalar gagal, sehingga $S$ bukan ruang vektor. Perhatikan pula bahwa $\mathbf{u}$ tidak punya lawan di dalam $S$.</p>`)}
<p>Berikut perbandingan beberapa contoh yang sering muncul. Kolom terakhir adalah dimensinya, yang akan kita definisikan di bagian akhir bab ini.</p>
<table>
<thead><tr><th>Ruang</th><th>Anggotanya</th><th>Vektor nol</th><th>Dimensi</th></tr></thead>
<tbody>
<tr><td>$\mathbb{R}^n$</td><td>tupel $(x_1,\dots,x_n)$</td><td>$(0,\dots,0)$</td><td>$n$</td></tr>
<tr><td>$M_{m\times n}$</td><td>matriks $m\times n$</td><td>matriks nol</td><td>$mn$</td></tr>
<tr><td>$P_n$</td><td>polinom berderajat $\le n$</td><td>polinom nol</td><td>$n+1$</td></tr>
<tr><td>$C[a,b]$</td><td>fungsi kontinu pada $[a,b]$</td><td>fungsi nol</td><td>tak hingga</td></tr>
</tbody></table>
${co("awas", "Kesalahan umum", "<p>Himpunan yang memuat vektor nol belum tentu ruang vektor. Vektor nol hanya syarat perlu. Kuadran pertama di atas memuat $(0,0)$, tetapi tetap gagal di perkalian skalar.</p>")}` },
    { id: "subruang", title: "Sub-ruang", html: H`
<p>Ruang vektor yang besar sering memuat himpunan bagian yang rapi dan layak dipelajari sendiri: sebuah bidang yang melalui titik asal di $\mathbb{R}^3$, himpunan matriks simetris di dalam semua matriks, atau himpunan polinom yang bernilai nol di $x=1$. Himpunan bagian seperti itu disebut sub-ruang, yaitu himpunan bagian yang dengan sendirinya sudah menjadi ruang vektor memakai operasi yang sama.</p>
<p>Kabar baiknya, kita tidak perlu memeriksa kesepuluh aksioma ulang. Aksioma seperti komutatif dan asosiatif otomatis diwarisi dari $V$. Yang perlu dicek hanyalah tiga hal berikut.</p>
${co("teorema", "Teorema 7.1 (uji sub-ruang)", H`<p>Himpunan bagian $W\subseteq V$ adalah sub-ruang jika dan hanya jika (i) $\mathbf{0}\in W$; (ii) $\mathbf{u},\mathbf{v}\in W\Rightarrow\mathbf{u}+\mathbf{v}\in W$; (iii) $\mathbf{u}\in W,\;k\in\mathbb{R}\Rightarrow k\mathbf{u}\in W$.</p>`)}
${bukti("Bukti ringkas Teorema 7.1", H`<p>Arah "$\Rightarrow$": jika $W$ ruang vektor, ia tertutup oleh definisi, sehingga (ii) dan (iii) berlaku. Untuk (i), ambil $\mathbf{u}\in W$ mana pun; menurut (iii), $0\cdot\mathbf{u}\in W$, dan $0\cdot\mathbf{u}=\mathbf{0}$.</p><p>Arah "$\Leftarrow$": operasi di $W$ sama dengan operasi di $V$, sehingga semua aksioma berupa kesamaan (komutatif, asosiatif, distributif, dan seterusnya) berlaku karena berlaku di $V$. Aksioma yang menyebut keberadaan, yaitu vektor nol dan lawan, dipenuhi oleh (i) dan oleh $-\mathbf{u}=(-1)\mathbf{u}\in W$ dari (iii).</p>`)}
<h3>Cara memakai uji</h3>
<p>Dalam praktik, urutan kerjanya selalu sama. Periksa dulu apakah $\mathbf{0}$ ada di $W$; jika tidak, selesai, $W$ bukan sub-ruang. Jika ada, ambil dua anggota umum dan periksa jumlahnya, lalu ambil satu anggota umum dan periksa kelipatannya. Untuk menunjukkan <em>bukan</em> sub-ruang, satu contoh penyangkal sudah cukup.</p>
${co("contoh", "Contoh 7.3", H`<p>$W=\{(x,y,z):x+y+z=0\}$. Vektor nol memenuhi $0+0+0=0$. Jika $(x,y,z)$ dan $(x',y',z')$ di $W$, jumlah komponen jumlahnya adalah $(x+y+z)+(x'+y'+z')=0+0=0$, dan kelipatannya memiliki jumlah komponen $k\cdot0=0$. Jadi $W$ sub-ruang: bidang yang melalui titik asal.</p>`)}
${co("contoh", "Contoh 7.4", H`<p>$W_2=\{(x,y):x\ge0\}$ bukan sub-ruang: $(1,0)\in W_2$, tetapi $(-1)\cdot(1,0)=(-1,0)\notin W_2$. $W_3=\{(x,y,z):x+y+z=1\}$ juga bukan, karena $(0,0,0)$ tidak memenuhi $0=1$. Bidang ini sejajar dengan bidang di Contoh 7.3 tetapi tidak melalui titik asal.</p>`)}
${co("contoh", "Contoh 7.5 (matriks simetris)", H`<p>Misalkan $W$ himpunan matriks simetris $2\times2$, yaitu $A=A^T$, di dalam $M_{2\times2}$. Matriks nol simetris. Jika $A^T=A$ dan $B^T=B$, maka $(A+B)^T=A^T+B^T=A+B$ dan $(kA)^T=kA^T=kA$. Ketiga syarat dipenuhi, sehingga $W$ sub-ruang. Setiap anggotanya berbentuk $\begin{pmatrix}a&b\\b&c\end{pmatrix}=a\begin{pmatrix}1&0\\0&0\end{pmatrix}+b\begin{pmatrix}0&1\\1&0\end{pmatrix}+c\begin{pmatrix}0&0\\0&1\end{pmatrix}$, yang akan kita gunakan lagi untuk dimensi.</p>`)}
<h3>Sub-ruang yang selalu ada</h3>
<p>Dua sub-ruang selalu ada pada ruang apa pun: $\{\mathbf{0}\}$ dan $V$ sendiri. Sub-ruang yang lebih menarik muncul dari span. Span dari sekumpulan vektor $\mathbf{v}_1,\dots,\mathbf{v}_k$ selalu merupakan sub-ruang, dan malah merupakan sub-ruang terkecil yang memuat semuanya. Bentuk ini sangat berguna: alih-alih mengecek tiga syarat, cukup tunjukkan himpunan itu sebagai span.</p>
${co("teorema", "Teorema 7.2", H`<p>Untuk setiap $\mathbf{v}_1,\dots,\mathbf{v}_k\in V$, $\operatorname{span}\{\mathbf{v}_1,\dots,\mathbf{v}_k\}$ adalah sub-ruang $V$. Irisan dua sub-ruang juga sub-ruang, tetapi gabungan dua sub-ruang pada umumnya bukan.</p>`)}
${bukti("Bukti ringkas Teorema 7.2", H`<p>Vektor nol $=0\mathbf{v}_1+\cdots+0\mathbf{v}_k$ ada di span. Jumlah dua kombinasi linear adalah kombinasi linear (jumlahkan koefisien sejenis), dan kelipatan kombinasi linear juga kombinasi linear. Untuk irisan: $\mathbf{0}$ ada di keduanya, dan jika $\mathbf{u},\mathbf{v}$ ada di keduanya maka $\mathbf{u}+\mathbf{v}$ dan $k\mathbf{u}$ juga ada di keduanya. Untuk gabungan, sumbu $x$ dan sumbu $y$ di $\mathbb{R}^2$ adalah sub-ruang, tetapi $(1,0)+(0,1)=(1,1)$ tidak ada di gabungannya.</p>`)}` },
    { id: "bebas-linear", title: "Bebas linear dan span", html: H`
<p>Bayangkan Anda diberi beberapa arah dan diminta menjangkau tempat-tempat di bidang dengan menggabungkan arah-arah itu. Dua arah yang tidak sejajar sudah cukup untuk menjangkau seluruh bidang. Arah ketiga tidak menambah apa pun, karena hasilnya sudah dapat dicapai lewat dua arah pertama. Gagasan "arah yang berlebih" ini diformalkan oleh dua istilah: span (apa saja yang dapat dijangkau) dan kebebasan linear (tidak ada arah yang berlebih).</p>
<h3>Span dan kombinasi linear</h3>
${co("definisi", "Definisi 7.2", H`<p>${term("span", "Span")} $\{\mathbf{v}_1,\dots,\mathbf{v}_k\}$ adalah himpunan semua kombinasi linear $c_1\mathbf{v}_1+\cdots+c_k\mathbf{v}_k$. Himpunan itu <em>bebas linear</em> bila $c_1\mathbf{v}_1+\cdots+c_k\mathbf{v}_k=\mathbf{0}$ hanya dipenuhi oleh $c_1=\cdots=c_k=0$; selain itu, <em>bergantung linear</em>.</p>`)}
${widget("span-ab", "Coba sendiri: kombinasi linear a·v₁ + b·v₂")}
<p>Gerakkan nilai $a$ dan $b$ pada widget di atas. Selama $\mathbf{v}_1$ dan $\mathbf{v}_2$ tidak sejajar, kombinasinya dapat menjangkau titik mana pun di bidang. Jika keduanya sejajar, semua titik yang dapat dijangkau berada pada satu garis.</p>
<h3>Menguji kebebasan linear</h3>
<p>Pengujian dikerjakan lewat definisi. Bentuk persamaan $c_1\mathbf{v}_1+\cdots+c_k\mathbf{v}_k=\mathbf{0}$, yang merupakan SPL homogen dengan $c_i$ sebagai peubahnya. Jika satu-satunya solusi adalah solusi trivial, himpunannya bebas; jika ada solusi lain, tidak. Dengan kata lain, tulis vektor-vektor itu sebagai kolom matriks $A$: kolom-kolomnya bebas jika dan hanya jika $A\mathbf{c}=\mathbf{0}$ hanya punya solusi $\mathbf{c}=\mathbf{0}$, yaitu jika dan hanya jika rank $A$ sama dengan banyaknya kolom.</p>
${co("contoh", "Contoh 7.6 (bergantung linear)", H`<p>Apakah $(1,2,3)$, $(2,1,0)$, $(1,-1,-3)$ bebas linear?</p>
<p>Perhatikan $(2,1,0)-(1,2,3)=(1,-1,-3)$. Jadi vektor ketiga adalah kombinasi dua vektor pertama, atau setara $1\cdot(2,1,0)-1\cdot(1,2,3)-1\cdot(1,-1,-3)=\mathbf{0}$ dengan koefisien tak semuanya nol. Himpunan ini bergantung linear.</p>`)}
${co("contoh", "Contoh 7.7 (bebas linear)", H`<p>Apakah $(1,0,1)$, $(0,1,1)$, $(1,1,0)$ bebas linear?</p>
<p>Jalur determinan: kolom-kolom tiga vektor di $\mathbb{R}^3$ bebas jika $\det\ne0$. $\det\begin{pmatrix}1&0&1\\0&1&1\\1&1&0\end{pmatrix}=1(0-1)-0+1(0-1)=-2\ne0$. Maka ketiganya bebas linear.</p>`)}
${co("contoh", "Contoh 7.8 (polinom)", H`<p>Apakah $1+x$, $x+x^2$, $1+x^2$ bebas linear di $P_2$?</p>
<p>Tulis $a(1+x)+b(x+x^2)+c(1+x^2)=0$. Kumpulkan koefisien tiap pangkat: konstanta $a+c=0$, suku $x$: $a+b=0$, suku $x^2$: $b+c=0$. Dari dua persamaan pertama, $c=b$; persamaan ketiga menjadi $2b=0$, sehingga $b=0$, lalu $c=0$ dan $a=0$. Hanya solusi trivial, jadi himpunannya bebas linear.</p>`)}
<h3>Beberapa fakta yang berguna</h3>
<p>Sebuah himpunan yang memuat vektor nol pasti bergantung linear, karena $1\cdot\mathbf{0}=\mathbf{0}$ sudah merupakan kombinasi nol dengan koefisien tak nol. Dua vektor bergantung linear jika dan hanya jika yang satu kelipatan yang lain. Fakta yang paling menentukan adalah yang berikut.</p>
${co("teorema", "Teorema 7.3", H`<p>Jika $k>n$, maka $k$ vektor di $\mathbb{R}^n$ pasti bergantung linear.</p>`)}
${bukti("Bukti ringkas Teorema 7.3", H`<p>Persamaan $c_1\mathbf{v}_1+\cdots+c_k\mathbf{v}_k=\mathbf{0}$ adalah SPL homogen dengan $n$ persamaan dan $k$ peubah. Karena $k>n$, SPL ini punya peubah bebas (rank paling banyak $n<k$), sehingga selain solusi trivial ada solusi lain. Jadi kombinasi nol dengan koefisien tak semuanya nol itu ada.</p>`)}
${co("contoh", "Contoh 7.9", H`<p>Empat vektor $(1,1,0,0)$, $(0,1,1,0)$, $(0,0,1,1)$, $(1,0,0,-1)$ di $\mathbb{R}^4$. Matriks dengan keempat vektor itu sebagai baris memiliki $\det=-2\ne0$, sehingga keempatnya bebas linear. Perhatikan bahwa jika kita menambah vektor kelima mana pun di $\mathbb{R}^4$, himpunannya langsung bergantung linear menurut Teorema 7.3.</p>`)}
${co("awas", "Kesalahan umum", "<p>Bebas linear tidak berarti setiap pasangan vektor tidak sejajar. Tiga vektor di bidang yang saling tidak sejajar tetap bergantung linear. Periksalah seluruh himpunan sekaligus.</p>")}` },
    { id: "basis", title: "Basis dan dimensi", html: H`
<p>Sekarang kita menggabungkan dua gagasan sebelumnya. Kita menginginkan himpunan vektor yang cukup untuk menjangkau seluruh ruang (span), namun tanpa pemborosan (bebas). Himpunan yang memenuhi keduanya disebut basis. Basis berperan seperti sistem koordinat: begitu basis dipilih, setiap vektor mendapat alamat yang unik berupa deretan koefisien.</p>
<h3>Definisi basis dan dimensi</h3>
${co("definisi", "Definisi 7.3", H`<p>${term("basis", "Basis")} ruang $V$ adalah himpunan vektor yang bebas linear dan merentang $V$. Semua basis $V$ memiliki banyak vektor yang sama; banyaknya itu adalah ${term("dimensi", "dimensi")} $V$, ditulis $\dim V$.</p>`)}
<p>Pernyataan bahwa semua basis punya banyak vektor yang sama adalah teorema penting, bukan sekadar definisi, dan ia mengandalkan Teorema 7.3. Dari sinilah dimensi menjadi bilangan yang masuk akal: bidang berdimensi 2 karena setiap basisnya terdiri atas dua vektor, tidak peduli basis mana yang dipilih.</p>
<h3>Uji dan konstruksi basis</h3>
${co("teorema", "Teorema 7.4", H`<p>$n$ vektor di $\mathbb{R}^n$ membentuk basis jika dan hanya jika matriks yang kolomnya vektor-vektor itu memiliki $\det\ne0$. Lebih umum, pada ruang berdimensi $n$, himpunan $n$ vektor yang bebas linear otomatis merupakan basis, dan himpunan $n$ vektor yang merentang otomatis merupakan basis.</p>`)}
${co("contoh", "Contoh 7.10", H`<p>Apakah $(1,0,1)$, $(0,1,1)$, $(1,1,0)$ basis $\mathbb{R}^3$? $\det=-2\ne0$ (dihitung di Contoh 7.7), jadi ya.</p>`)}
${co("contoh", "Contoh 7.11 (basis sub-ruang)", H`<p>Basis dan dimensi $W=\{(x,y,z):x+y+z=0\}$. Dari $x=-y-z$, setiap anggota berbentuk $(x,y,z)=y(-1,1,0)+z(-1,0,1)$. Kedua vektor itu merentang $W$ dan bebas linear (tidak sejajar), jadi $\dim W=2$. Ini cocok dengan intuisi: bidang berdimensi dua.</p>`)}
<h3>Koordinat terhadap basis</h3>
<p>Kunci pemakaian basis adalah teorema keunikan: jika $\{\mathbf{b}_1,\dots,\mathbf{b}_n\}$ basis, setiap $\mathbf{v}$ dapat ditulis sebagai $\mathbf{v}=c_1\mathbf{b}_1+\cdots+c_n\mathbf{b}_n$ dengan tepat satu pilihan $c_i$. Bilangan-bilangan $c_i$ itu disebut koordinat $\mathbf{v}$ terhadap basis tersebut.</p>
${bukti("Mengapa koordinatnya tunggal", H`<p>Keberadaan dijamin karena basis merentang. Untuk ketunggalan, misalkan $\mathbf{v}=\sum c_i\mathbf{b}_i=\sum d_i\mathbf{b}_i$. Kurangkan: $\sum(c_i-d_i)\mathbf{b}_i=\mathbf{0}$. Karena basis bebas linear, semua $c_i-d_i=0$.</p>`)}
${co("contoh", "Contoh 7.12 (mencari koordinat)", H`<p>Cari koordinat $\mathbf{v}=(3,1,2)$ terhadap basis $\mathbf{b}_1=(1,0,1)$, $\mathbf{b}_2=(0,1,1)$, $\mathbf{b}_3=(1,1,0)$.</p>
<p>Kita memerlukan $c_1\mathbf{b}_1+c_2\mathbf{b}_2+c_3\mathbf{b}_3=\mathbf{v}$, yaitu $c_1+c_3=3$, $c_2+c_3=1$, $c_1+c_2=2$. Jumlahkan ketiganya: $2(c_1+c_2+c_3)=6$, sehingga $c_1+c_2+c_3=3$. Maka $c_2=3-3=0$ (dari persamaan pertama), $c_1=3-1=2$ (dari persamaan kedua), dan $c_3=3-2=1$ (dari persamaan ketiga).</p>
<p>Periksa: $2(1,0,1)+0\cdot(0,1,1)+1\cdot(1,1,0)=(3,1,2)$. Koordinatnya adalah $(2,0,1)$.</p>`)}
<h3>Mencari basis dari sekumpulan vektor</h3>
<p>Sering kita diberi himpunan pembangun yang boros dan diminta mengambil basis dari span-nya. Caranya: letakkan vektor sebagai kolom matriks, reduksi ke bentuk eselon, lalu ambil kolom <em>asli</em> yang bersesuaian dengan kolom pivot. Kolom tanpa pivot dapat dituliskan dari kolom pivot sebelumnya, sehingga tidak diperlukan.</p>
${co("contoh", "Contoh 7.13", H`<p>Cari basis $\operatorname{span}\{(1,2,1),(2,4,2),(1,0,1),(0,1,0)\}$.</p>
<p>Matriks kolomnya, setelah direduksi (RREF), memiliki pivot pada kolom 1 dan kolom 3, dengan rank 2. Jadi $(1,2,1)$ dan $(1,0,1)$ adalah basis, dan dimensi span adalah 2. Memang $(2,4,2)=2(1,2,1)$ dan $(0,1,0)=\tfrac12\big((1,2,1)-(1,0,1)\big)$, sehingga dua vektor lain berlebih.</p>`)}
${widget("rank-pivot", "Coba sendiri: rank dan kolom pivot")}
<h3>Dimensi beberapa ruang penting</h3>
<p>Berikut dimensi ruang yang sudah kita temui. Setelah Anda menemukan basisnya, dimensi tinggal dihitung.</p>
<table>
<thead><tr><th>Ruang</th><th>Basis yang lazim</th><th>Dimensi</th></tr></thead>
<tbody>
<tr><td>$\mathbb{R}^n$</td><td>$\mathbf{e}_1,\dots,\mathbf{e}_n$</td><td>$n$</td></tr>
<tr><td>$P_2$</td><td>$1,\;x,\;x^2$</td><td>3</td></tr>
<tr><td>$M_{2\times2}$</td><td>empat matriks satuan $E_{ij}$</td><td>4</td></tr>
<tr><td>Matriks simetris $2\times2$</td><td>tiga matriks pada Contoh 7.5</td><td>3</td></tr>
<tr><td>Bidang $x+y+z=0$</td><td>$(-1,1,0),(-1,0,1)$</td><td>2</td></tr>
</tbody></table>
${co("awas", "Kesalahan umum", "<p>Basis tidak tunggal; yang tunggal adalah <em>banyaknya</em>. Misalnya $\\{(1,0),(0,1)\\}$ dan $\\{(1,1),(1,-1)\\}$ keduanya basis $\\mathbb{R}^2$. Selain itu, basis harus berisi vektor milik ruang itu sendiri: untuk sub-ruang, jangan memilih vektor yang berada di luarnya.</p>")}` },
  ],
  rangkum: [
    "Ruang vektor: himpunan dengan penjumlahan dan perkalian skalar yang tertutup dan memenuhi sepuluh aksioma.",
    "Polinom, matriks, dan fungsi dapat menjadi ruang vektor; $P_2$ berperilaku seperti $\\mathbb{R}^3$.",
    "Sub-ruang: memuat $\\mathbf{0}$, tertutup terhadap penjumlahan, dan tertutup terhadap perkalian skalar.",
    "Span dari sembarang himpunan vektor selalu merupakan sub-ruang.",
    "Bebas linear: satu-satunya kombinasi yang menghasilkan $\\mathbf{0}$ adalah yang koefisiennya semua nol.",
    "Lebih dari $n$ vektor di $\\mathbb{R}^n$ pasti bergantung linear.",
    "Basis: bebas linear dan merentang; banyaknya vektor = dimensi.",
    "$n$ vektor di $\\mathbb{R}^n$ adalah basis $\\iff\\det\\ne0$.",
    "Koordinat terhadap suatu basis selalu tunggal.",
    "Basis span: ambil kolom asli yang bersesuaian dengan kolom pivot."
  ],
  langkah: [
    ["Menguji sub-ruang", "<ol><li>Periksa apakah $\\mathbf{0}$ berada di himpunan. Jika tidak, bukan sub-ruang.</li><li>Ambil dua anggota umum $\\mathbf{u},\\mathbf{v}$ dan tunjukkan $\\mathbf{u}+\\mathbf{v}$ memenuhi syarat himpunan.</li><li>Ambil satu anggota umum $\\mathbf{u}$ dan skalar $k$, lalu tunjukkan $k\\mathbf{u}$ memenuhi syarat.</li><li>Bila salah satu langkah gagal, cari satu contoh penyangkal yang konkret.</li></ol>"],
    ["Menguji kebebasan linear", "<ol><li>Tulis vektor-vektor itu sebagai kolom matriks $A$.</li><li>Reduksi $A$ dengan OBE dan hitung rank.</li><li>Bila rank sama dengan banyaknya vektor, bebas linear; bila lebih kecil, bergantung linear.</li><li>Untuk $n$ vektor di $\\mathbb{R}^n$, cukup periksa $\\det A\\ne0$.</li></ol>"],
    ["Mencari basis dan dimensi suatu span", "<ol><li>Letakkan vektor pembangun sebagai kolom matriks.</li><li>Reduksi ke bentuk eselon dan tandai kolom pivot.</li><li>Ambil kolom <em>asli</em> yang bersesuaian dengan kolom pivot sebagai basis.</li><li>Dimensi sama dengan banyaknya kolom pivot (rank).</li></ol>"]
  ],
  kesalahan: [
    "Mengira himpunan yang memuat $\\mathbf{0}$ pasti sub-ruang. Itu hanya syarat perlu; tetap periksa penjumlahan dan perkalian skalar.",
    "Menunjukkan tertutup hanya dengan contoh angka. Pembuktian harus memakai anggota umum, sedangkan contoh angka hanya sah untuk menyangkal.",
    "Memeriksa kebebasan linear dengan melihat pasangan vektor saja. Tiga vektor di bidang tidak pernah bebas walaupun tidak ada dua yang sejajar.",
    "Mengambil kolom hasil reduksi (RREF) sebagai basis span. Yang diambil adalah kolom <em>asli</em> pada posisi pivot.",
    "Menyamakan basis dengan dimensi. Basis adalah himpunan vektor yang tidak tunggal; dimensi adalah banyaknya, dan itu tunggal.",
    "Memakai $\\det$ untuk himpunan yang banyak vektornya tidak sama dengan dimensi ruang; determinan hanya untuk matriks persegi."
  ],
  istilah: [
    ["Ruang vektor", "Himpunan dengan penjumlahan dan perkalian skalar yang memenuhi aksioma ruang vektor."],
    ["Sub-ruang", "Himpunan bagian yang memuat $\\mathbf{0}$ dan tertutup terhadap kedua operasi."],
    ["Kombinasi linear", "Jumlahan kelipatan vektor: $c_1\\mathbf{v}_1+\\cdots+c_k\\mathbf{v}_k$."],
    ["Span", "Himpunan semua kombinasi linear dari sekumpulan vektor."],
    ["Bebas linear", "Tidak ada vektor yang dapat dituliskan dari yang lain; kombinasi nol hanya dengan koefisien nol."],
    ["Basis", "Himpunan vektor yang bebas linear dan merentang ruang."],
    ["Dimensi", "Banyaknya vektor pada sebarang basis ruang itu."],
    ["Koordinat", "Koefisien tunggal $c_i$ pada penulisan $\\mathbf{v}=\\sum c_i\\mathbf{b}_i$."]
  ],
};
