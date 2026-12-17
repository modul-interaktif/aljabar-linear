import { co, bukti, term, widget, labCard } from "../lib.mjs";
const H = String.raw;
export default {
  janji: "Satu bilangan yang menentukan apakah matriks punya invers, dan seberapa besar ia mengubah luas.",
  tujuan: ["Menghitung determinan 2×2 dan 3×3 (Sarrus).", "Memakai ekspansi kofaktor pada baris atau kolom yang nyaman, termasuk untuk matriks 4×4.", "Memakai sifat determinan terhadap OBE untuk menghitung determinan yang besar dengan cepat.", "Menyusun adjoin dan menghitung invers dengan adjoin.", "Menafsirkan determinan sebagai luas dan volume, serta mencari nilai parameter yang membuat matriks singular."],
  sections: [
    { id: "det-2x2", title: "Determinan 2×2 dan arti geometrinya", html: H`
<p>Di Modul 2 kamu sudah tahu bahwa matriks persegi tidak selalu punya invers. Pertanyaannya: adakah cara cepat untuk mengetahuinya tanpa menjalankan seluruh eliminasi? Jawabannya adalah determinan, yaitu satu bilangan yang dihitung dari entri-entri matriks dan yang bernilai nol tepat ketika matriks itu tidak punya invers.</p>
<p>Cara paling mudah memahaminya adalah lewat gambar. Kolom-kolom matriks $2\times2$ dapat dipandang sebagai dua vektor di bidang, dan keduanya membentuk dua sisi sebuah jajar genjang. Determinan adalah luas jajar genjang itu, dengan satu tambahan: luasnya bertanda. Tanda positif berarti urutan kedua vektor searah putaran jarum jam yang berlawanan (seperti $\mathbf{i}$ ke $\mathbf{j}$), tanda negatif berarti orientasinya terbalik. Jika kedua vektor sejajar, jajar genjang gepeng menjadi garis dan luasnya nol.</p>
${co("definisi", "Definisi 3.1", H`<p>${term("determinan", "Determinan")} matriks $\begin{pmatrix}a&b\\c&d\end{pmatrix}$ adalah $ad-bc$. Penulisannya $\det A$ atau $|A|$.</p>`)}
<h3>Contoh-contoh pertama</h3>
${co("contoh", "Contoh 3.1", H`<p>$\det\begin{pmatrix}2&1\\5&3\end{pmatrix}=2\cdot3-1\cdot5=1$. Jajar genjang dari kolom $(2,5)$ dan $(1,3)$ berluas 1.</p>`)}
${co("contoh", "Contoh 3.2", H`<p>Tentukan $\det\begin{pmatrix}3&-2\\4&1\end{pmatrix}$. Perkalian diagonal utama: $3\cdot1=3$. Perkalian diagonal lainnya: $(-2)\cdot4=-8$. Determinannya $3-(-8)=11$. Hati-hati dengan tanda: mengurangkan bilangan negatif sama dengan menambah.</p>`)}
${co("contoh", "Contoh 3.3 (matriks singular)", H`<p>$\det\begin{pmatrix}2&4\\1&2\end{pmatrix}=2\cdot2-4\cdot1=0$. Baris pertama adalah dua kali baris kedua, dan kolom pertama $(2,1)$ sejajar dengan kolom kedua $(4,2)$. Gambar jajar genjangnya menjadi garis, sehingga matriks ini tidak punya invers.</p>`)}
<p>Hubungan ini bisa dibalik dengan rapi. Rumus invers $2\times2$ dari Modul 2 adalah $\dfrac{1}{ad-bc}\begin{pmatrix}d&-b\\-c&a\end{pmatrix}$, dan penyebutnya tepat determinan. Jika determinannya nol, pembagian itu tidak mungkin dilakukan, dan itulah sebabnya matriks singular tidak punya invers.</p>
${widget("det-slider", "Coba sendiri: determinan sebagai luas")}
<p>Geser keempat pengaturnya sampai jajar genjang menjadi garis, lalu perhatikan nilai determinannya. Coba pula tukar dua kolom: luasnya tetap, tetapi tandanya berubah.</p>
${labCard("transformasi", "Taman Transformasi", "Lihat kotak satuan berubah menjadi jajar genjang, dan luasnya sama dengan |det|.", "?A=2,1;5,3")}` },
    { id: "sarrus", title: "Aturan Sarrus (3×3)", html: H`
<p>Untuk matriks $3\times3$, rumus determinan sudah berupa enam suku. Pierre Sarrus menemukan cara mengingatnya dengan gambar: salin dua kolom pertama di sebelah kanan matriks, lalu jumlahkan hasil kali tiga diagonal yang turun ke kanan dan kurangkan hasil kali tiga diagonal yang naik ke kanan. Itulah yang dituliskan oleh rumus berikut.</p>
${co("teorema", "Aturan Sarrus", H`<p>Untuk $A=(a_{ij})$ berordo $3\times3$: $\det A=a_{11}a_{22}a_{33}+a_{12}a_{23}a_{31}+a_{13}a_{21}a_{32}-a_{13}a_{22}a_{31}-a_{11}a_{23}a_{32}-a_{12}a_{21}a_{33}$. Aturan ini <em>hanya</em> berlaku untuk 3×3.</p>`)}
${co("contoh", "Contoh 3.4", H`<p>Hitung $\det\begin{pmatrix}2&0&1\\1&3&2\\1&1&4\end{pmatrix}$.</p>
<p>Suku positif: $2\cdot3\cdot4+0\cdot2\cdot1+1\cdot1\cdot1=24+0+1=25$.</p>
<p>Suku negatif: $1\cdot3\cdot1+2\cdot2\cdot1+0\cdot1\cdot4=3+4+0=7$.</p>
<p>Jadi determinannya $25-7=18$.</p>`)}
<p>Sarrus sangat cepat, tetapi hanya berguna untuk ordo 3. Selain itu, pola enam sukunya sebenarnya kasus khusus dari aturan yang lebih umum, yaitu ekspansi kofaktor di bagian berikutnya, yang bekerja untuk ordo berapa pun.</p>
${co("awas", "Perhatikan", "<p>Aturan Sarrus tidak dapat diperluas ke 4×4. Menambahkan kolom salinan pada matriks 4×4 tidak menghasilkan determinan yang benar. Untuk ordo lebih besar, pakai ekspansi kofaktor atau OBE.</p>")}` },
    { id: "kofaktor", title: "Ekspansi kofaktor", html: H`
<p>Ide ekspansi kofaktor adalah mengubah satu determinan besar menjadi beberapa determinan yang lebih kecil. Kita pilih satu baris, lalu setiap entrinya dikalikan dengan determinan matriks yang tersisa setelah baris dan kolom entri itu dibuang, dengan tanda yang bergantian.</p>
${co("definisi", "Definisi 3.2", H`<p>Minor $M_{ij}$ adalah determinan matriks yang diperoleh dengan membuang baris $i$ dan kolom $j$. ${term("kofaktor", "Kofaktor")} $C_{ij}=(-1)^{i+j}M_{ij}$. Tanda $(-1)^{i+j}$ membentuk pola papan catur: $\begin{pmatrix}+&-&+\\-&+&-\\+&-&+\end{pmatrix}$.</p>`)}
${co("teorema", "Teorema 3.1", H`<p>Determinan dapat dihitung dengan ekspansi sepanjang baris mana pun: $\det A=\sum_j a_{ij}C_{ij}$, atau sepanjang kolom mana pun.</p>`)}
<h3>Ordo 3</h3>
${co("contoh", "Contoh 3.5", H`<p>Hitung $\det\begin{pmatrix}3&0&2\\1&4&0\\2&1&5\end{pmatrix}$ dengan ekspansi sepanjang baris 1.</p>
<p>$a_{11}C_{11}=3\cdot\det\begin{pmatrix}4&0\\1&5\end{pmatrix}=3\cdot20=60$.</p>
<p>$a_{12}C_{12}=0$ (entrinya nol, minornya tidak perlu dihitung).</p>
<p>$a_{13}C_{13}=2\cdot\det\begin{pmatrix}1&4\\2&1\end{pmatrix}=2\cdot(1-8)=-14$.</p>
<p>Jumlahnya $60+0-14=46$.</p>`)}
<p>Perhatikan bahwa kita sengaja memilih baris pertama karena ada satu entri nol di dalamnya. Setiap nol menghemat satu determinan kecil. Aturan praktisnya: pilih baris atau kolom yang paling banyak nolnya.</p>
<h3>Ordo 4</h3>
<p>Kekuatan sebenarnya dari kofaktor terlihat pada ordo 4, tempat Sarrus tidak bisa dipakai. Satu ekspansi mengubah determinan $4\times4$ menjadi paling banyak empat determinan $3\times3$, dan tiap-tiapnya bisa diselesaikan dengan Sarrus.</p>
${co("contoh", "Contoh 3.6", H`<p>Hitung $\det A$ untuk $A=\begin{pmatrix}1&2&0&1\\0&1&3&2\\2&0&1&1\\1&1&1&0\end{pmatrix}$ dengan ekspansi sepanjang baris 1. Entri $a_{13}=0$, jadi tinggal tiga suku.</p>
<p>$M_{11}=\det\begin{pmatrix}1&3&2\\0&1&1\\1&1&0\end{pmatrix}=0$ (dengan Sarrus: $0+3+0-2-1-0=0$), maka $a_{11}C_{11}=1\cdot0=0$.</p>
<p>$M_{12}=\det\begin{pmatrix}0&3&2\\2&1&1\\1&1&0\end{pmatrix}=5$. Tanda $(-1)^{1+2}=-1$, maka $a_{12}C_{12}=2\cdot(-5)=-10$.</p>
<p>$M_{14}=\det\begin{pmatrix}0&1&3\\2&0&1\\1&1&1\end{pmatrix}=5$. Tanda $(-1)^{1+4}=-1$, maka $a_{14}C_{14}=1\cdot(-5)=-5$.</p>
<p>Jumlahnya: $0-10+0-5=-15$. Jadi $\det A=-15$.</p>`)}
<p>Meski berhasil, ekspansi kofaktor pada ordo besar cepat menjadi mahal: determinan ordo $n$ membutuhkan kerja sebanding dengan $n!$ suku. Karena itu untuk ordo besar kita lebih suka cara lain, yaitu OBE pada bagian berikutnya.</p>
${bukti("Mengapa pola tandanya papan catur?", H`<p>Uraikan ekspansi baris 1 pada matriks $3\times3$: $a_{11}(a_{22}a_{33}-a_{23}a_{32})-a_{12}(a_{21}a_{33}-a_{23}a_{31})+a_{13}(a_{21}a_{32}-a_{22}a_{31})$. Jika kamu kalikan, keenam sukunya persis sama dengan enam suku pada aturan Sarrus, termasuk tandanya. Jadi tanda $+,-,+$ di baris pertama bukan sembarang aturan: itulah satu-satunya pilihan yang cocok dengan definisi determinan.</p>`)}
${labCard("eliminasi", "Lab Eliminasi", "Mode Eliminasi Gauss menunjukkan matriks segitiga akhirnya, tinggal kalikan diagonalnya (coba matriks dari Contoh 3.7).", "?mode=gauss&A=1,2,3;2,5,3;1,0,8")}` },
    { id: "sifat", title: "Sifat determinan dan OBE", html: H`
<p>Ada cara yang jauh lebih hemat untuk menghitung determinan besar: lakukan OBE sampai matriksnya menjadi segitiga atas, lalu kalikan entri-entri diagonalnya. Syaratnya, kita harus tahu persis bagaimana setiap OBE memengaruhi determinan. Itulah isi teorema berikut.</p>
${co("teorema", "Teorema 3.2", H`<p>(a) Menukar dua baris mengubah tanda determinan. (b) Mengalikan satu baris dengan $k$ mengalikan determinan dengan $k$. (c) Menambahkan kelipatan satu baris ke baris lain <em>tidak</em> mengubah determinan. (d) $\det(AB)=\det A\cdot\det B$ dan $\det A^T=\det A$. (e) Determinan matriks segitiga adalah hasil kali diagonalnya. (f) $A$ memiliki invers jika dan hanya jika $\det A\ne0$.</p>`)}
<h3>Cara membaca teorema ini</h3>
<p>Sifat (c) adalah yang paling berguna: operasi $R_i\leftarrow R_i+kR_j$ adalah satu-satunya operasi yang bisa dipakai tanpa harus mencatat apa pun. Operasi (a) dan (b) mengubah nilai determinan, tetapi dengan cara yang bisa dikoreksi. Sifat (e) menyelesaikan pekerjaan, karena determinan matriks segitiga tinggal mengalikan diagonal. Sifat (d) menjelaskan hal-hal seperti $\det(A^{-1})=1/\det A$ dan $\det(A^n)=(\det A)^n$.</p>
${co("contoh", "Contoh 3.7", H`<p>Hitung $\det\begin{pmatrix}1&2&3\\2&5&3\\1&0&8\end{pmatrix}$ dengan OBE. $R_2\leftarrow R_2-2R_1$ memberi baris $(0,1,-3)$; $R_3\leftarrow R_3-R_1$ memberi $(0,-2,5)$; $R_3\leftarrow R_3+2R_2$ memberi $(0,0,-1)$. Tidak ada pertukaran baris dan hanya operasi jenis (c), sehingga determinannya sama dengan hasil kali diagonal segitiga: $1\cdot1\cdot(-1)=-1$.</p>`)}
${co("contoh", "Contoh 3.8 (dengan pertukaran baris)", H`<p>Hitung $\det\begin{pmatrix}0&2&1\\3&1&0\\1&1&1\end{pmatrix}$. Entri pojok kiri atas nol, sehingga kita tukar baris 1 dan baris 2 lebih dulu (tanda berganti): $\det A=-\det\begin{pmatrix}3&1&0\\0&2&1\\1&1&1\end{pmatrix}$. Lalu $R_3\leftarrow R_3-\tfrac13R_1$ memberi baris $(0,\tfrac23,1)$, dan $R_3\leftarrow R_3-\tfrac13R_2$ memberi $(0,0,\tfrac23)$. Determinan matriks segitiga itu $3\cdot2\cdot\tfrac23=4$, sehingga $\det A=-4$. Periksa dengan Sarrus pada matriks semula: suku positif $0+0+3=3$, suku negatif $1+0+6=7$, dan $3-7=-4$. Cocok.</p>`)}
<p>Contoh-contoh di atas menunjukkan pola kerja yang sehat: tuliskan matriks segitiga akhirnya, kalikan diagonalnya, lalu koreksi dengan jumlah pertukaran baris dan faktor skala yang pernah dipakai.</p>
${widget("obe-mini", "Coba sendiri: operasi baris pada matriks kecil")}
${bukti("Mengapa menambah kelipatan baris tidak mengubah determinan?", H`<p>Buktikan untuk $2\times2$. Misalkan baris kedua diganti $R_2+kR_1$, yaitu $(c+ka,\,d+kb)$. Determinan baru: $a(d+kb)-b(c+ka)=ad+kab-bc-kab=ad-bc$. Suku $kab$ saling meniadakan, sehingga determinannya sama persis. Pada ordo lebih besar, argumennya serupa karena determinan bersifat linear terhadap tiap baris dan bernilai nol bila dua barisnya sama.</p>`)}
${bukti("Mengapa matriks dengan dua baris sama bernilai determinan nol?", H`<p>Jika dua baris sama, menukarnya tidak mengubah matriks, tetapi menurut sifat (a) tanda determinannya berganti. Jadi $\det A=-\det A$, yang hanya mungkin bila $\det A=0$.</p>`)}
${co("awas", "Perhatikan", "<p>Menukar dua baris mengubah tanda determinan, dan mengalikan satu baris dengan $k$ mengalikan determinan dengan $k$. Catat setiap operasi jenis (a) dan (b) supaya nilai akhirnya dapat dikoreksi. Kesalahan yang paling sering: lupa bahwa $\\det(kA)=k^n\\det A$ untuk matriks $n\\times n$, bukan $k\\det A$.</p>")}` },
    { id: "adjoin", title: "Adjoin dan invers", html: H`
<p>Determinan muncul lagi, kali ini sebagai penyebut dalam rumus invers. Rumus ini jarang dipakai untuk menghitung invers matriks besar, tetapi memberi gambaran yang jelas tentang siapa yang membuat matriks tidak punya invers dan apa yang terjadi pada entri-entri invers ketika determinan mendekati nol.</p>
${co("definisi", "Definisi 3.3", H`<p>${term("adjoin", "Adjoin")} $\operatorname{adj}(A)$ adalah transpos dari matriks kofaktor $(C_{ij})$.</p>`)}
${co("teorema", "Teorema 3.3", H`<p>Jika $\det A\ne0$, maka $A^{-1}=\dfrac{1}{\det A}\operatorname{adj}(A)$.</p>`)}
<h3>Contoh perhitungan</h3>
${co("contoh", "Contoh 3.9", H`<p>Untuk $A=\begin{pmatrix}1&2\\3&8\end{pmatrix}$: $\det A=8-6=2$. Kofaktornya $C_{11}=8$, $C_{12}=-3$, $C_{21}=-2$, $C_{22}=1$. Matriks kofaktor $\begin{pmatrix}8&-3\\-2&1\end{pmatrix}$, jadi $\operatorname{adj}(A)=\begin{pmatrix}8&-2\\-3&1\end{pmatrix}$ (transposnya). Maka $A^{-1}=\tfrac12\begin{pmatrix}8&-2\\-3&1\end{pmatrix}=\begin{pmatrix}4&-1\\-\tfrac32&\tfrac12\end{pmatrix}$.</p>`)}
${co("contoh", "Contoh 3.10 (ordo 3)", H`<p>Cari invers $B=\begin{pmatrix}1&2&3\\0&1&4\\5&6&0\end{pmatrix}$. Ekspansi baris 1: $\det B=1(0-24)-2(0-20)+3(0-5)=-24+40-15=1$.</p>
<p>Kofaktor: $C_{11}=-24$, $C_{12}=20$, $C_{13}=-5$, $C_{21}=18$, $C_{22}=-15$, $C_{23}=4$, $C_{31}=5$, $C_{32}=-4$, $C_{33}=1$. Matriks kofaktornya $\begin{pmatrix}-24&20&-5\\18&-15&4\\5&-4&1\end{pmatrix}$ dan adjoinnya adalah transposnya. Karena $\det B=1$, $B^{-1}=\operatorname{adj}(B)=\begin{pmatrix}-24&18&5\\20&-15&-4\\-5&4&1\end{pmatrix}$.</p>`)}
${co("contoh", "Contoh 3.11", H`<p>Matriks simetris $C=\begin{pmatrix}2&1&0\\1&3&1\\0&1&2\end{pmatrix}$ memiliki $\det C=2(6-1)-1(2-0)+0=8$ dan adjoin $\begin{pmatrix}5&-2&1\\-2&4&-2\\1&-2&5\end{pmatrix}$, sehingga $C^{-1}=\tfrac18\begin{pmatrix}5&-2&1\\-2&4&-2\\1&-2&5\end{pmatrix}$. Perhatikan bahwa adjoin matriks simetris juga simetris, jadi cukup menghitung enam kofaktor.</p>`)}
<p>Langkah-langkah itu cukup banyak untuk ordo 3, dan akan meledak untuk ordo lebih besar. Untuk pekerjaan nyata, eliminasi Gauss-Jordan dari Modul 2 jauh lebih hemat. Kegunaan rumus adjoin ada pada analisis: misalnya, ia menunjukkan bahwa jika semua entri $A$ bilangan bulat dan $\det A=\pm1$, maka $A^{-1}$ juga berentri bulat (seperti pada Contoh 3.10).</p>
${bukti("Mengapa $A\\cdot\\operatorname{adj}(A)=\\det(A)\\,I$? (kasus 2×2)", H`<p>Misalkan $A=\begin{pmatrix}a&b\\c&d\end{pmatrix}$ sehingga $\operatorname{adj}(A)=\begin{pmatrix}d&-b\\-c&a\end{pmatrix}$. Maka $A\operatorname{adj}(A)=\begin{pmatrix}ad-bc&-ab+ba\\cd-dc&-cb+da\end{pmatrix}=\begin{pmatrix}ad-bc&0\\0&ad-bc\end{pmatrix}=\det(A)\,I$. Membagi dengan $\det A\ne0$ memberi $A^{-1}=\operatorname{adj}(A)/\det A$. Pada ordo besar, entri diagonal hasilnya adalah ekspansi kofaktor, sedangkan entri di luar diagonal adalah ekspansi dengan dua baris yang sama, sehingga nol.</p>`)}` },
    { id: "luas-volume", title: "Determinan sebagai luas dan volume", html: H`
<p>Kita kembali ke gambar awal. Pada bidang, $|\det A|$ adalah luas jajar genjang yang dibentuk oleh dua kolom $A$. Di ruang, $|\det A|$ untuk matriks $3\times3$ adalah volume paralelepipedum yang dibentuk oleh tiga kolomnya. Secara lebih umum, matriks $A$ sebagai transformasi linear mengalikan luas atau volume bangun apa pun dengan faktor $|\det A|$.</p>
<h3>Luas segitiga dan volume</h3>
${co("contoh", "Contoh 3.12 (luas segitiga)", H`<p>Segitiga dengan titik sudut $(1,1)$, $(4,2)$, $(2,5)$. Ambil vektor dari titik pertama: $(3,1)$ dan $(1,4)$. Jajar genjangnya berluas $|\det\begin{pmatrix}3&1\\1&4\end{pmatrix}|=|12-1|=11$, dan segitiga adalah setengahnya, yaitu $5{,}5$ satuan luas.</p>`)}
${co("contoh", "Contoh 3.13 (volume)", H`<p>Paralelepipedum dari vektor $(1,0,1)$, $(2,1,0)$, $(0,3,1)$. Susun sebagai kolom: $\det\begin{pmatrix}1&2&0\\0&1&3\\1&0&1\end{pmatrix}=1(1-0)-2(0-3)+0=1+6=7$. Volumenya $7$ satuan.</p>`)}
<h3>Mencari parameter yang membuat matriks singular</h3>
<p>Karena singular berarti $\det=0$, pertanyaan "untuk nilai $k$ berapa matriks ini tidak punya invers?" berubah menjadi persamaan biasa untuk $k$.</p>
${co("contoh", "Contoh 3.14", H`<p>Untuk $T_k=\begin{pmatrix}k&1&0\\1&k&1\\0&1&k\end{pmatrix}$, ekspansi baris 1 memberi $\det T_k=k(k^2-1)-1\cdot(k-0)+0=k^3-2k=k(k^2-2)$. Matriks ini singular tepat untuk $k=0$, $k=\sqrt2$, dan $k=-\sqrt2$.</p>`)}
${co("contoh", "Contoh 3.15 (sifat perkalian)", H`<p>Misalkan $A=\begin{pmatrix}1&2\\3&4\end{pmatrix}$ ($\det A=-2$) dan $B=\begin{pmatrix}0&1\\1&1\end{pmatrix}$ ($\det B=-1$). Maka $\det(AB)=\det A\cdot\det B=2$. Juga $\det(2A)=2^2\cdot(-2)=-8$, karena setiap dari dua baris dikali 2.</p>`)}
<table>
<thead><tr><th>Operasi pada baris</th><th>Pengaruh pada determinan</th></tr></thead>
<tbody>
<tr><td>Tukar dua baris</td><td>dikali $-1$</td></tr>
<tr><td>Kalikan satu baris dengan $k$</td><td>dikali $k$</td></tr>
<tr><td>Tambah kelipatan baris ke baris lain</td><td>tidak berubah</td></tr>
<tr><td>Kalikan seluruh matriks $n\times n$ dengan $k$</td><td>dikali $k^n$</td></tr>
</tbody>
</table>
${bukti("Mengapa $|\\det A|$ adalah luas jajar genjang?", H`<p>Misalkan kolom-kolomnya $\mathbf{u}=(a,c)$ dan $\mathbf{v}=(b,d)$. Luas jajar genjang sama dengan alas kali tinggi, atau $|\mathbf{u}|\cdot|\mathbf{v}|\sin\theta$. Dengan identitas Lagrange, $(|\mathbf{u}||\mathbf{v}|\sin\theta)^2=|\mathbf{u}|^2|\mathbf{v}|^2-(\mathbf{u}\cdot\mathbf{v})^2=(a^2+c^2)(b^2+d^2)-(ab+cd)^2=(ad-bc)^2$. Mengakarkan memberi luas $=|ad-bc|$.</p>`)}` },
  ],
  rangkum: [
    H`$\det\begin{pmatrix}a&b\\c&d\end{pmatrix}=ad-bc$; secara geometri, luas bertanda jajar genjang.`,
    "Sarrus hanya untuk 3×3; ordo lebih besar memakai kofaktor atau OBE.",
    "Ekspansi kofaktor dapat dilakukan pada baris/kolom mana pun; pilih yang banyak nolnya.",
    "Tukar baris: tanda berganti. Kalikan baris dengan $k$: determinan dikali $k$. Tambah kelipatan baris: tidak berubah.",
    "Determinan matriks segitiga adalah hasil kali diagonalnya; inilah dasar menghitung determinan dengan OBE.",
    H`$\det(AB)=\det A\det B$, $\det A^T=\det A$, $\det(kA)=k^n\det A$, dan $\det A^{-1}=1/\det A$.`,
    "$\\det A=0$ jika dan hanya jika $A$ tidak punya invers.",
    "$A^{-1}=\\operatorname{adj}(A)/\\det A$, dengan adjoin sebagai transpos matriks kofaktor.",
    "$|\\det A|$ adalah luas (2×2) atau volume (3×3) bangun yang dibentuk kolom-kolom $A$.",
    "Mencari parameter yang membuat matriks singular sama dengan menyelesaikan $\\det A=0$.",
  ],
  langkah: [
    ["Menghitung determinan dengan OBE", "<ol><li>Pilih baris dengan entri pertama yang bukan nol sebagai pivot; bila perlu tukar baris dan catat bahwa tanda berganti.</li><li>Eliminasi entri di bawah pivot dengan $R_i\\leftarrow R_i-kR_j$ (tidak mengubah determinan).</li><li>Ulangi pada kolom berikutnya sampai matriks berbentuk segitiga atas.</li><li>Kalikan seluruh entri diagonal.</li><li>Kalikan hasilnya dengan $(-1)$ sebanyak jumlah pertukaran baris.</li></ol>"],
    ["Menghitung determinan dengan ekspansi kofaktor", "<ol><li>Pilih baris atau kolom yang paling banyak nolnya.</li><li>Untuk setiap entri tak nol, hitung minornya (buang baris dan kolomnya).</li><li>Beri tanda menurut pola papan catur $(-1)^{i+j}$.</li><li>Kalikan entri dengan kofaktornya lalu jumlahkan.</li></ol>"],
    ["Mencari invers dengan adjoin", "<ol><li>Hitung $\\det A$; jika nol, berhenti: tidak ada invers.</li><li>Hitung seluruh kofaktor $C_{ij}$ dan susun matriks kofaktor.</li><li>Transposkan matriks kofaktor untuk memperoleh $\\operatorname{adj}(A)$.</li><li>Kalikan dengan $1/\\det A$.</li><li>Periksa dengan $AA^{-1}=I$.</li></ol>"],
  ],
  kesalahan: [
    "Salah tanda pada kofaktor: lupa pola papan catur. Tulis dulu matriks tanda $+,-,+\\ldots$ di samping soal.",
    "Memakai aturan Sarrus untuk matriks 4×4. Sarrus hanya untuk 3×3; gunakan kofaktor atau OBE.",
    "Menganggap $\\det(A+B)=\\det A+\\det B$. Determinan tidak aditif; yang berlaku adalah $\\det(AB)=\\det A\\det B$.",
    "Menulis $\\det(kA)=k\\det A$. Yang benar $\\det(kA)=k^n\\det A$ untuk matriks $n\\times n$.",
    "Lupa mengubah tanda setelah menukar dua baris. Hitung jumlah pertukaran dan kalikan hasil akhir dengan $(-1)^{\\text{jumlah}}$.",
    "Lupa mentranspos matriks kofaktor saat membentuk adjoin. Adjoin adalah transpos dari kofaktor, bukan kofaktor itu sendiri.",
  ],
  istilah: [
    ["Determinan", "Bilangan yang dihitung dari matriks persegi; bernilai nol tepat ketika matriks tidak punya invers."],
    ["Minor", "Determinan matriks yang tersisa setelah satu baris dan satu kolom dibuang."],
    ["Kofaktor", "Minor yang dikalikan tanda $(-1)^{i+j}$."],
    ["Adjoin", "Transpos dari matriks kofaktor; dipakai dalam rumus $A^{-1}=\\operatorname{adj}(A)/\\det A$."],
    ["Matriks singular", "Matriks persegi dengan determinan nol, sehingga tidak punya invers."],
    ["Matriks segitiga", "Matriks persegi yang semua entri di bawah (atau di atas) diagonalnya nol."],
  ],
};
