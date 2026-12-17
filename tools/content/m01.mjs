import { co, bukti, term, widget, labCard } from "../lib.mjs";
const H = String.raw;
export default {
  janji: "Membaca, menulis, dan menghitung dengan matriks: dari notasi sampai perkalian.",
  tujuan: ["Menyebutkan ordo dan entri suatu matriks.", "Mengenali matriks persegi, diagonal, identitas, segitiga, dan simetris.", "Menjumlahkan matriks dan mengalikannya dengan skalar.", "Mengalikan dua matriks dan memeriksa apakah hasil kalinya terdefinisi.", "Menentukan transpos dan memakai sifat (AB)ᵀ = BᵀAᵀ."],
  sections: [
    { id: "notasi", title: "Notasi dan ukuran", html: H`
<p>Matriks mirip tabel nilai di spreadsheet: tiap baris adalah satu entitas, tiap kolom satu atribut. Tabel nilai kelas, misalnya, punya satu baris per mahasiswa dan satu kolom per tugas. Yang membedakan matriks dari tabel biasa adalah aturan berhitungnya. Aljabar linear memberi kita cara menjumlah, mengalikan, dan membalik seluruh tabel sekaligus, bukan sel demi sel.</p>
<p>Karena matriks muncul di hampir setiap bab berikutnya (sistem persamaan, transformasi, ruang vektor, nilai eigen), notasinya perlu benar-benar nyaman dulu. Bab ini mengumpulkan semua peralatan dasar itu di satu tempat.</p>
<h3>Entri dan ordo</h3>
${co("definisi", "Definisi 1.1", H`<p>${term("matriks", "Matriks")} berordo $m\times n$ adalah susunan bilangan dalam $m$ baris dan $n$ kolom. Entri pada baris ke-$i$ dan kolom ke-$j$ ditulis $a_{ij}$, sehingga $A=(a_{ij})$. ${term("ordo", "Ordo")} ditulis baris × kolom.</p>`)}
<p>Hal yang paling sering membuat orang tersandung adalah urutan indeks. Selalu <em>baris dulu, kolom kemudian</em>. Jadi $a_{23}$ berada di baris kedua, kolom ketiga. Matriks berordo $2\times3$ juga tidak sama dengan matriks berordo $3\times2$, walaupun jumlah entrinya sama-sama enam.</p>
${co("contoh", "Contoh 1.1", H`<p>Diberikan $A=\begin{pmatrix}2&-1&0\\3&5&4\end{pmatrix}$. Matriks ini memiliki 2 baris dan 3 kolom, jadi ordonya $2\times 3$ dan jumlah entrinya $2\cdot3=6$. Entri $a_{12}=-1$ (baris 1, kolom 2) dan $a_{23}=4$ (baris 2, kolom 3). Entri $a_{32}$ tidak ada, sebab $A$ hanya punya dua baris.</p>`)}
<h3>Baris dan kolom sebagai vektor</h3>
<p>Sebuah matriks dapat dibaca per baris atau per kolom. Kedua cara ini sama-sama penting. Pada Contoh 1.1, baris pertama adalah $(2,-1,0)$ dan kolom kedua adalah $\begin{pmatrix}-1\\5\end{pmatrix}$. Mulai Modul 5 kita akan memperlakukan kolom-kolom itu sebagai vektor, dan sebagian besar teori ruang vektor lahir dari pandangan tersebut. Untuk saat ini cukup diingat bahwa satu matriks menyimpan dua keluarga vektor sekaligus: baris-barisnya dan kolom-kolomnya.</p>
${co("awas", "Perhatikan", "<p>Kesalahan paling umum: menulis ordo sebagai kolom × baris. Ordo selalu <em>baris × kolom</em>, sama seperti urutan indeks entri.</p>")}` },
    { id: "jenis", title: "Jenis-jenis matriks", html: H`
<p>Beberapa bentuk matriks muncul terus di bab-bab berikutnya, jadi ada baiknya dikenali sejak awal. Tabel berikut merangkumnya. Perhatikan bahwa jenis-jenis ini tidak saling lepas: matriks identitas, misalnya, sekaligus diagonal, segitiga atas, segitiga bawah, dan simetris.</p>
<table><thead><tr><th>Jenis</th><th>Ciri</th><th>Contoh</th></tr></thead><tbody>
<tr><td>Persegi</td><td>$m=n$</td><td>$\begin{pmatrix}1&2\\3&4\end{pmatrix}$</td></tr>
<tr><td>Diagonal</td><td>entri di luar diagonal utama nol</td><td>$\begin{pmatrix}3&0\\0&-2\end{pmatrix}$</td></tr>
<tr><td>Identitas $I$</td><td>diagonal bernilai 1, lainnya 0</td><td>$\begin{pmatrix}1&0\\0&1\end{pmatrix}$</td></tr>
<tr><td>Segitiga atas</td><td>entri di bawah diagonal nol</td><td>$\begin{pmatrix}1&2\\0&4\end{pmatrix}$</td></tr>
<tr><td>Segitiga bawah</td><td>entri di atas diagonal nol</td><td>$\begin{pmatrix}1&0\\5&4\end{pmatrix}$</td></tr>
<tr><td>${term("simetris", "Simetris")}</td><td>$A=A^T$</td><td>$\begin{pmatrix}1&7\\7&4\end{pmatrix}$</td></tr>
<tr><td>Nol</td><td>semua entri nol</td><td>$\begin{pmatrix}0&0\\0&0\end{pmatrix}$</td></tr>
</tbody></table>
<h3>Mengapa bentuk-bentuk ini penting</h3>
<p>Matriks diagonal adalah yang paling mudah dihitung: mengalikannya, memangkatkannya, atau membaliknya cukup dikerjakan di diagonalnya saja. Banyak teori lanjutan, termasuk diagonalisasi di Modul 9, pada dasarnya adalah usaha mengubah matriks sembarang menjadi matriks diagonal. Matriks segitiga muncul sebagai hasil eliminasi (Modul 2), dan determinannya mudah dibaca karena hanya hasil kali diagonalnya. Matriks simetris menjamin banyak sifat baik pada nilai eigen.</p>
<p>Matriks identitas $I$ berperan seperti angka 1 pada perkalian bilangan: $AI=IA=A$ untuk setiap matriks persegi $A$ yang ordonya sesuai.</p>
${co("contoh", "Contoh 1.2", H`<p>Apakah $B=\begin{pmatrix}1&2&3\\2&4&5\\3&5&6\end{pmatrix}$ simetris? Bandingkan $b_{ij}$ dengan $b_{ji}$: $b_{12}=b_{21}=2$, $b_{13}=b_{31}=3$, $b_{23}=b_{32}=5$. Semua pasangan sama, jadi $B$ simetris. Cukup periksa entri di atas diagonal, sebab pasangannya otomatis ada di bawah diagonal.</p>`)}
${widget("matriks-jenis", "Coba sendiri: kenali jenis matriks")}` },
    { id: "operasi", title: "Penjumlahan dan perkalian dengan skalar", html: H`
<p>Dua operasi pertama pada matriks bersifat alami: kerjakan entri demi entri. Menjumlahkan dua tabel berarti menjumlahkan sel yang letaknya sama, dan mengalikan dengan skalar berarti mengalikan setiap sel dengan bilangan yang sama. Itulah sebabnya penjumlahan hanya mungkin bila kedua matriks punya bentuk yang persis sama.</p>
${co("definisi", "Definisi 1.2", H`<p>Jika $A$ dan $B$ berordo sama, maka $(A+B)_{ij}=a_{ij}+b_{ij}$. Untuk skalar $k$, $(kA)_{ij}=k\,a_{ij}$. Matriks yang ordonya berbeda tidak dapat dijumlahkan.</p>`)}
<p>Kedua operasi ini mewarisi sifat bilangan biasa: penjumlahan bersifat komutatif ($A+B=B+A$) dan asosiatif, ada matriks nol sebagai unsur netral, dan $k(A+B)=kA+kB$. Karena sifat-sifat itu, himpunan semua matriks berordo $m\times n$ membentuk sebuah ruang vektor, gagasan yang dibahas penuh di Modul 5.</p>
${co("contoh", "Contoh 1.3", H`<p>Misalkan $A=\begin{pmatrix}1&2\\3&4\end{pmatrix}$ dan $B=\begin{pmatrix}0&-1\\5&2\end{pmatrix}$.</p>
<p>$A+B=\begin{pmatrix}1&1\\8&6\end{pmatrix}$, $\;3A=\begin{pmatrix}3&6\\9&12\end{pmatrix}$.</p>
<p>Untuk $2A-B$: $2A=\begin{pmatrix}2&4\\6&8\end{pmatrix}$, lalu kurangkan $B$ entri demi entri: $\begin{pmatrix}2-0&4-(-1)\\6-5&8-2\end{pmatrix}=\begin{pmatrix}2&5\\1&6\end{pmatrix}$.</p>`)}
${co("contoh", "Contoh 1.4", H`<p>Sebuah toko mencatat penjualan (dalam buah) dua produk, pena dan buku, selama dua hari. Hari Senin: $S=\begin{pmatrix}10&4\\7&3\end{pmatrix}$, dengan baris = toko cabang 1 dan 2, kolom = pena dan buku. Hari Selasa: $T=\begin{pmatrix}12&5\\6&2\end{pmatrix}$.</p>
<p>Total dua hari: $S+T=\begin{pmatrix}22&9\\13&5\end{pmatrix}$. Rata-rata per hari: $\tfrac12(S+T)=\begin{pmatrix}11&4{,}5\\6{,}5&2{,}5\end{pmatrix}$. Setiap entri tetap bermakna: baris dan kolom yang sama berarti cabang dan produk yang sama.</p>`)}` },
    { id: "perkalian", title: "Perkalian matriks", html: H`
<p>Perkalian matriks tidak dilakukan entri demi entri, dan di sinilah kebanyakan pemula tersandung. Aturannya lebih kaya: entri hasil kali adalah <em>baris kali kolom</em>. Ambil satu baris dari matriks pertama dan satu kolom dari matriks kedua, kalikan pasangan entrinya, lalu jumlahkan. Karena pasangannya harus lengkap, banyak kolom matriks pertama harus sama dengan banyak baris matriks kedua.</p>
${co("definisi", "Definisi 1.3", H`<p>Jika $A$ berordo $m\times n$ dan $B$ berordo $n\times p$, maka $AB$ berordo $m\times p$ dengan
$$(AB)_{ij}=\sum_{k=1}^{n}a_{ik}b_{kj}.$$</p>`)}
<h3>Memeriksa ordo lebih dulu</h3>
<p>Kebiasaan yang menyelamatkan banyak kesalahan: tulis ordo kedua matriks berdampingan, $(m\times n)(n\times p)$. Dua bilangan di tengah harus sama, dan dua bilangan di tepi memberi ordo hasil. Bila bilangan tengah berbeda, hasil kali tidak terdefinisi, dan tidak perlu menghitung apa pun.</p>
<table><thead><tr><th>Operasi</th><th>Syarat ordo</th><th>Ordo hasil</th></tr></thead><tbody>
<tr><td>$A+B$</td><td>ordo $A$ = ordo $B$</td><td>sama dengan ordo $A$</td></tr>
<tr><td>$kA$</td><td>tanpa syarat</td><td>sama dengan ordo $A$</td></tr>
<tr><td>$AB$</td><td>kolom $A$ = baris $B$</td><td>baris $A$ × kolom $B$</td></tr>
<tr><td>$A^T$</td><td>tanpa syarat</td><td>kolom $A$ × baris $A$</td></tr>
</tbody></table>
${co("contoh", "Contoh 1.5", H`<p>Misalkan $A=\begin{pmatrix}1&2&0\\3&-1&4\end{pmatrix}$ ($2\times 3$) dan $B=\begin{pmatrix}2&1\\0&3\\5&-2\end{pmatrix}$ ($3\times 2$). Bilangan tengahnya sama (3), jadi $AB$ terdefinisi dan berordo $2\times 2$.</p>
<p>$(AB)_{11}=1\cdot2+2\cdot0+0\cdot5=2$<br>$(AB)_{12}=1\cdot1+2\cdot3+0\cdot(-2)=7$<br>$(AB)_{21}=3\cdot2+(-1)\cdot0+4\cdot5=26$<br>$(AB)_{22}=3\cdot1+(-1)\cdot3+4\cdot(-2)=-8$</p>
<p>Jadi $AB=\begin{pmatrix}2&7\\26&-8\end{pmatrix}$. Di sisi lain, $BA$ berordo $3\times3$, jadi $AB$ dan $BA$ bahkan tidak sama ordonya.</p>`)}
${widget("perkalian", "Coba sendiri: sorot baris × kolom")}
<h3>Perkalian matriks dengan vektor: kombinasi kolom</h3>
<p>Ada cara lain membaca perkalian yang kelak sangat berguna. Hasil kali $A\mathbf{x}$ adalah <em>kombinasi linear kolom-kolom $A$</em>, dengan entri $\mathbf{x}$ sebagai bobotnya. Cara pandang ini menghubungkan perkalian matriks dengan sistem persamaan linear (Modul 4) dan ruang kolom (Modul 6).</p>
${bukti("Bukti: $A\\mathbf{x}$ adalah kombinasi kolom", H`<p>Misalkan kolom ke-$j$ dari $A$ adalah $\mathbf{a}_j$ dan $\mathbf{x}=(x_1,\dots,x_n)^T$. Entri ke-$i$ dari $A\mathbf{x}$ adalah $\sum_j a_{ij}x_j$. Entri ke-$i$ dari $x_1\mathbf{a}_1+\dots+x_n\mathbf{a}_n$ adalah $\sum_j x_j a_{ij}$, yaitu jumlah yang sama. Karena semua entri sama, $A\mathbf{x}=x_1\mathbf{a}_1+\dots+x_n\mathbf{a}_n$.</p>`)}
${co("contoh", "Contoh 1.6", H`<p>Dengan $A=\begin{pmatrix}1&2&0\\3&-1&4\end{pmatrix}$ dan $\mathbf{x}=\begin{pmatrix}2\\1\\3\end{pmatrix}$:</p>
<p>Cara baris kali kolom: $\begin{pmatrix}1\cdot2+2\cdot1+0\cdot3\\3\cdot2-1\cdot1+4\cdot3\end{pmatrix}=\begin{pmatrix}4\\17\end{pmatrix}$.</p>
<p>Cara kombinasi kolom: $2\begin{pmatrix}1\\3\end{pmatrix}+1\begin{pmatrix}2\\-1\end{pmatrix}+3\begin{pmatrix}0\\4\end{pmatrix}=\begin{pmatrix}2+2+0\\6-1+12\end{pmatrix}=\begin{pmatrix}4\\17\end{pmatrix}$. Hasilnya sama, seperti yang dijamin buktinya.</p>`)}
<h3>Perkalian tidak komutatif</h3>
<p>Berbeda dari bilangan, urutan faktor pada matriks menentukan hasil. Bahkan bila $AB$ dan $BA$ sama-sama terdefinisi, keduanya umumnya berbeda. Ada juga fenomena yang mengejutkan: hasil kali dua matriks tak nol bisa menjadi matriks nol.</p>
${co("contoh", "Contoh 1.7", H`<p>Untuk $A=\begin{pmatrix}1&2\\3&4\end{pmatrix}$ dan $B=\begin{pmatrix}0&1\\1&0\end{pmatrix}$:</p>
<p>$AB=\begin{pmatrix}2&1\\4&3\end{pmatrix}$ (kolom $A$ tertukar), sedangkan $BA=\begin{pmatrix}3&4\\1&2\end{pmatrix}$ (baris $A$ tertukar). Keduanya berbeda.</p>
<p>Lebih ekstrem: $C=\begin{pmatrix}1&1\\1&1\end{pmatrix}$ dan $D=\begin{pmatrix}1&-1\\-1&1\end{pmatrix}$ keduanya tak nol, tetapi $CD=\begin{pmatrix}1-1&-1+1\\1-1&-1+1\end{pmatrix}=\begin{pmatrix}0&0\\0&0\end{pmatrix}$. Maka hukum "jika $CD=0$ maka $C=0$ atau $D=0$" tidak berlaku untuk matriks.</p>`)}
${co("contoh", "Contoh 1.8", H`<p>Pangkat matriks. Misalkan $J=\begin{pmatrix}1&1\\0&1\end{pmatrix}$. Maka $J^2=\begin{pmatrix}1&2\\0&1\end{pmatrix}$, $J^3=\begin{pmatrix}1&3\\0&1\end{pmatrix}$. Polanya, $J^n=\begin{pmatrix}1&n\\0&1\end{pmatrix}$, dan misalnya $J^5=\begin{pmatrix}1&5\\0&1\end{pmatrix}$. Pola ini dapat dibuktikan dengan induksi: bila $J^n$ berbentuk itu, maka $J^{n+1}=J^nJ=\begin{pmatrix}1&n+1\\0&1\end{pmatrix}$.</p>`)}
${co("awas", "Perhatikan", H`<p>Karena perkalian tidak komutatif, rumus aljabar yang akrab ikut berubah: $(A+B)^2=A^2+AB+BA+B^2$, bukan $A^2+2AB+B^2$. Rumus yang terakhir hanya benar bila $AB=BA$.</p>`)}
${labCard("kalkulator", "Kalkulator Matriks", "Cocokkan hasil hitung tanganmu dengan kalkulator yang memakai pecahan eksak.", "?A=1,2,0;3,-1,4&B=2,1;0,3;5,-2&op=mul")}` },
    { id: "transpos", title: "Transpos", html: H`
<p>Transpos adalah operasi "membalik" matriks terhadap diagonalnya: baris menjadi kolom dan kolom menjadi baris. Operasi ini kecil, tetapi muncul di mana-mana: simetri, hasil kali titik, proyeksi, dan matriks ortogonal semuanya berbicara lewat transpos.</p>
${co("definisi", "Definisi 1.4", H`<p>${term("transpos", "Transpos")} dari $A$ berordo $m\times n$ adalah matriks $A^T$ berordo $n\times m$ dengan $(A^T)_{ij}=a_{ji}$. Baris menjadi kolom.</p>`)}
${co("teorema", "Teorema 1.1", H`<p>Untuk matriks yang ordonya sesuai: (a) $(A^T)^T=A$; (b) $(A+B)^T=A^T+B^T$; (c) $(kA)^T=kA^T$; (d) $(AB)^T=B^TA^T$.</p>`)}
<p>Tiga sifat pertama hampir jelas dari definisi. Sifat (d) yang membutuhkan perhatian, karena urutan faktornya terbalik. Alasannya dapat dilihat dari ordo: bila $A$ berordo $m\times n$ dan $B$ berordo $n\times p$, maka $A^TB^T$ berordo $n\times m$ kali $p\times n$, yang umumnya tidak terdefinisi, sedangkan $B^TA^T$ ($p\times n$ kali $n\times m$) terdefinisi dan berordo $p\times m$, tepat sama dengan ordo $(AB)^T$.</p>
${bukti("Bukti: $(AB)^T=B^TA^T$", H`<p>Entri $(i,j)$ dari $(AB)^T$ adalah entri $(j,i)$ dari $AB$, yaitu $\sum_k a_{jk}b_{ki}$. Entri $(i,j)$ dari $B^TA^T$ adalah $\sum_k (B^T)_{ik}(A^T)_{kj}=\sum_k b_{ki}a_{jk}$. Kedua jumlah itu sama, jadi $(AB)^T=B^TA^T$.</p>`)}
${co("contoh", "Contoh 1.9", H`<p>Dari Contoh 1.5, $A^T=\begin{pmatrix}1&3\\2&-1\\0&4\end{pmatrix}$ dan $B^T=\begin{pmatrix}2&0&5\\1&3&-2\end{pmatrix}$.</p>
<p>Periksa (d): $B^TA^T=\begin{pmatrix}2\cdot1+0\cdot2+5\cdot0&2\cdot3+0\cdot(-1)+5\cdot4\\1\cdot1+3\cdot2-2\cdot0&1\cdot3+3\cdot(-1)-2\cdot4\end{pmatrix}=\begin{pmatrix}2&26\\7&-8\end{pmatrix}$, yaitu transpos dari $AB=\begin{pmatrix}2&7\\26&-8\end{pmatrix}$. Urutannya terbalik, dan itu memang aturannya.</p>`)}
<h3>Matriks simetris dan hasil kali $A^TA$</h3>
<p>Sebuah fakta indah: untuk matriks $A$ <em>apa pun</em> (tidak harus persegi), $A^TA$ selalu simetris. Buktinya sederhana: $(A^TA)^T=A^T(A^T)^T=A^TA$, memakai sifat (d) dan (a). Matriks seperti ini sangat penting di statistik (matriks kovarians) dan di Modul 8 (kuadrat terkecil).</p>
${co("contoh", "Contoh 1.10", H`<p>Dengan $A=\begin{pmatrix}1&2&0\\3&-1&4\end{pmatrix}$, $A^T=\begin{pmatrix}1&3\\2&-1\\0&4\end{pmatrix}$, maka $A^TA$ berordo $3\times3$:</p>
<p>$A^TA=\begin{pmatrix}1+9&2-3&0+12\\2-3&4+1&0-4\\0+12&0-4&0+16\end{pmatrix}=\begin{pmatrix}10&-1&12\\-1&5&-4\\12&-4&16\end{pmatrix}$.</p>
<p>Memang simetris: $a_{12}=a_{21}=-1$, $a_{13}=a_{31}=12$, $a_{23}=a_{32}=-4$.</p>`)}
<h3>Memecah matriks persegi menjadi simetris dan antisimetris</h3>
<p>Matriks $K$ disebut antisimetris bila $K^T=-K$ (diagonalnya pasti nol). Setiap matriks persegi dapat ditulis sebagai jumlah satu matriks simetris dan satu antisimetris, mirip bilangan yang dipecah menjadi bagian genap dan ganjil.</p>
${bukti("Bukti: $A=S+K$", H`<p>Definisikan $S=\tfrac12(A+A^T)$ dan $K=\tfrac12(A-A^T)$. Maka $S+K=A$. Selain itu $S^T=\tfrac12(A^T+A)=S$, jadi $S$ simetris, dan $K^T=\tfrac12(A^T-A)=-K$, jadi $K$ antisimetris.</p>`)}
${co("contoh", "Contoh 1.11", H`<p>Untuk $A=\begin{pmatrix}1&2\\4&3\end{pmatrix}$, $A^T=\begin{pmatrix}1&4\\2&3\end{pmatrix}$. Maka $S=\tfrac12\begin{pmatrix}2&6\\6&6\end{pmatrix}=\begin{pmatrix}1&3\\3&3\end{pmatrix}$ dan $K=\tfrac12\begin{pmatrix}0&-2\\2&0\end{pmatrix}=\begin{pmatrix}0&-1\\1&0\end{pmatrix}$. Cek: $S+K=\begin{pmatrix}1&2\\4&3\end{pmatrix}=A$.</p>`)}
${co("awas", "Perhatikan", H`<p>Pada (d), urutan faktor <em>terbalik</em>: $(AB)^T=B^TA^T$, bukan $A^TB^T$. Pola yang sama muncul lagi pada invers di Modul 2: $(AB)^{-1}=B^{-1}A^{-1}$.</p>`)}` },
  ],
  rangkum: ["Matriks berordo $m\\times n$ memiliki $m$ baris dan $n$ kolom; $a_{ij}$ berarti baris $i$, kolom $j$.", "Matriks diagonal, identitas, segitiga, dan simetris adalah bentuk khusus yang sering muncul; simetris berarti $A=A^T$.", "Penjumlahan dan pengurangan hanya untuk ordo yang sama, dilakukan entri demi entri; $kA$ mengalikan setiap entri.", "$AB$ terdefinisi bila banyak kolom $A$ sama dengan banyak baris $B$; hasilnya berordo $m\\times p$.", "$(AB)_{ij}$ adalah baris ke-$i$ dari $A$ dikali kolom ke-$j$ dari $B$.", "$A\\mathbf{x}$ adalah kombinasi linear kolom-kolom $A$ dengan bobot entri $\\mathbf{x}$.", "Perkalian matriks umumnya tidak komutatif, dan $CD=0$ tidak berarti $C=0$ atau $D=0$.", "$(AB)^T=B^TA^T$: urutan terbalik.", "$A^TA$ selalu simetris, untuk $A$ berordo berapa pun.", "Setiap matriks persegi $A$ sama dengan bagian simetris $\\tfrac12(A+A^T)$ ditambah bagian antisimetris $\\tfrac12(A-A^T)$."],
  langkah: [
    ["Mengalikan dua matriks", H`<ol><li>Tulis ordo: $(m\times n)(n\times p)$. Pastikan dua bilangan tengah sama.</li><li>Siapkan matriks hasil berordo $m\times p$ yang masih kosong.</li><li>Untuk setiap $(i,j)$, ambil baris $i$ dari $A$ dan kolom $j$ dari $B$.</li><li>Kalikan pasangan entri yang berurutan, lalu jumlahkan semuanya.</li><li>Tulis hasilnya di posisi $(i,j)$ dan ulangi sampai semua posisi terisi.</li></ol>`],
    ["Memeriksa simetri", H`<ol><li>Pastikan matriks persegi.</li><li>Bandingkan $a_{ij}$ dengan $a_{ji}$ untuk semua $i<j$ (cukup di atas diagonal).</li><li>Bila semua pasangan sama, $A=A^T$ dan matriks simetris; satu pasangan berbeda sudah cukup untuk menolak.</li></ol>`],
    ["Menghitung transpos hasil kali", H`<ol><li>Tentukan $A^T$ dan $B^T$ dengan menukar baris dan kolom.</li><li>Kalikan dalam urutan terbalik: $B^TA^T$.</li><li>Bandingkan dengan $(AB)^T$ sebagai pemeriksaan.</li></ol>`],
  ],
  kesalahan: [
    "Menulis ordo sebagai kolom × baris. Ingat: baris dulu, kolom kemudian, sama seperti indeks $a_{ij}$.",
    "Mengalikan matriks entri demi entri. Perkalian matriks memakai baris kali kolom, bukan $a_{ij}b_{ij}$.",
    "Menganggap $AB=BA$. Selalu jaga urutan faktor; periksa dengan contoh kecil bila ragu.",
    "Menulis $(AB)^T=A^TB^T$. Yang benar $B^TA^T$, dengan urutan terbalik.",
    "Mencoba menjumlahkan matriks yang ordonya berbeda. Periksa ordo sebelum menghitung.",
    "Mengira $AB=0$ berarti $A=0$ atau $B=0$. Pada matriks, hal itu tidak berlaku.",
  ],
  istilah: [
    ["Ordo", "ukuran matriks dalam bentuk banyak baris × banyak kolom."],
    ["Entri", "bilangan pada posisi tertentu dalam matriks, ditulis $a_{ij}$."],
    ["Matriks identitas", "matriks persegi dengan diagonal 1 dan entri lain 0, unsur netral perkalian."],
    ["Matriks simetris", "matriks persegi $A$ yang memenuhi $A=A^T$."],
    ["Transpos", "matriks yang diperoleh dengan menukar baris dan kolom, ditulis $A^T$."],
    ["Kombinasi linear", "jumlah vektor-vektor yang masing-masing dikalikan skalar."],
    ["Antisimetris", "matriks persegi $K$ yang memenuhi $K^T=-K$."],
  ],
};
