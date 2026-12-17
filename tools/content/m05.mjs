import { co, bukti, term, widget, labCard } from "../lib.mjs";
const H = String.raw;
export default {
  janji: "Mengukur panjang, sudut, dan luas dengan vektor di bidang dan ruang.",
  tujuan: ["Menjumlahkan vektor dan mengalikannya dengan skalar.", "Menghitung norm dan jarak.", "Menghitung dot product dan sudut antarvektor.", "Menghitung proyeksi ortogonal.", "Menghitung cross product di $\\mathbb{R}^3$ dan luas jajar genjang."],
  sections: [
    { id: "vektor", title: "Vektor dan operasinya", html: H`
<p>Banyak besaran di dunia nyata tidak cukup dinyatakan dengan satu bilangan. Kecepatan angin butuh arah dan besar; gaya pada sebuah balok butuh arah dan besar; posisi sebuah titik di peta butuh dua koordinat. Vektor adalah wadah untuk besaran semacam ini. Cara paling mudah membayangkannya adalah sebagai petunjuk jalan: "3 langkah ke timur, 4 langkah ke utara".</p>
<p>Di buku ini kita memakai dua sudut pandang sekaligus. Sudut pandang geometri melihat vektor sebagai panah dari titik asal. Sudut pandang aljabar melihatnya sebagai daftar bilangan. Kekuatan aljabar linear datang dari kemampuan berpindah-pindah antara keduanya: gambar membantu kita menebak, hitungan membantu kita memastikan.</p>
<h3>Definisi dan operasi dasar</h3>
${co("definisi", "Definisi 5.1", H`<p>Vektor di $\mathbb{R}^n$ adalah $n$-tupel $\mathbf{v}=(v_1,\dots,v_n)$. Penjumlahan dan perkalian skalar dilakukan komponen demi komponen: $\mathbf{u}+\mathbf{v}=(u_i+v_i)$ dan $k\mathbf{v}=(kv_i)$.</p>`)}
<p>Secara geometri, penjumlahan $\mathbf{u}+\mathbf{v}$ berarti menyambung ekor panah $\mathbf{v}$ ke ujung panah $\mathbf{u}$; hasilnya adalah panah dari titik asal ke ujung akhir. Cara ini disebut aturan segitiga. Jika kedua vektor digambar dari titik asal yang sama, jumlahnya adalah diagonal jajar genjang yang dibentuk keduanya. Perkalian dengan skalar $k$ meregangkan panah dengan faktor $|k|$, dan membalik arahnya bila $k<0$.</p>
${co("contoh", "Contoh 5.1", H`<p>Jika $\mathbf{u}=(3,4)$ dan $\mathbf{v}=(-1,2)$, hitung $\mathbf{u}+\mathbf{v}$ dan $2\mathbf{u}-\mathbf{v}$.</p>
<p>Penjumlahan: $(3+(-1),\,4+2)=(2,6)$.</p>
<p>Untuk $2\mathbf{u}-\mathbf{v}$, kalikan dulu: $2\mathbf{u}=(6,8)$. Lalu kurangkan: $(6,8)-(-1,2)=(7,6)$.</p>`)}
<h3>Kombinasi linear</h3>
<p>Operasi penjumlahan dan perkalian skalar dapat digabung menjadi satu bentuk yang akan muncul di hampir setiap modul berikutnya, yaitu kombinasi linear $a\mathbf{u}+b\mathbf{v}$. Menyelesaikan sistem persamaan linear sebenarnya sama dengan bertanya: bilangan apa yang membuat kombinasi linear kolom-kolom matriks menghasilkan vektor ruas kanan?</p>
${co("contoh", "Contoh 5.2", H`<p>Nyatakan $(5,1)$ sebagai kombinasi linear dari $(1,1)$ dan $(1,-1)$.</p>
<p>Kita mencari $a,b$ dengan $a(1,1)+b(1,-1)=(5,1)$. Komponen pertama memberi $a+b=5$, komponen kedua memberi $a-b=1$. Dijumlahkan: $2a=6$, jadi $a=3$ dan $b=2$.</p>
<p>Periksa: $3(1,1)+2(1,-1)=(3+2,\,3-2)=(5,1)$.</p>`)}
<p>Sifat-sifat aljabar vektor sama seperti bilangan biasa: penjumlahan bersifat komutatif dan asosiatif, ada vektor nol, ada lawan $-\mathbf{v}$, dan perkalian skalar menyebar terhadap penjumlahan, yaitu $k(\mathbf{u}+\mathbf{v})=k\mathbf{u}+k\mathbf{v}$. Daftar sifat ini nanti menjadi dasar definisi ruang vektor di Modul 7.</p>
` },
    { id: "norm", title: "Norm dan jarak", html: H`
<p>Setelah punya vektor, pertanyaan wajar berikutnya adalah: seberapa panjang vektor itu? Di bidang, panjang panah dari titik asal ke $(a,b)$ adalah sisi miring segitiga siku-siku dengan sisi $|a|$ dan $|b|$, jadi $\sqrt{a^2+b^2}$ menurut Pythagoras. Di ruang dimensi tiga, kita memakai Pythagoras dua kali dan mendapat $\sqrt{a^2+b^2+c^2}$. Definisi umumnya hanyalah perluasan pola ini.</p>
${co("definisi", "Definisi 5.2", H`<p>${term("norm", "Norm")} vektor $\mathbf{v}$ adalah $\|\mathbf{v}\|=\sqrt{v_1^2+\cdots+v_n^2}$. Jarak antara $\mathbf{u}$ dan $\mathbf{v}$ adalah $\|\mathbf{u}-\mathbf{v}\|$. Vektor satuan memiliki norm 1; $\mathbf{v}/\|\mathbf{v}\|$ adalah vektor satuan searah $\mathbf{v}$.</p>`)}
<p>Perhatikan bahwa jarak dua titik tidak lain adalah panjang vektor selisihnya. Urutan pengurangan tidak penting karena $\|\mathbf{u}-\mathbf{v}\|=\|\mathbf{v}-\mathbf{u}\|$: membalik panah tidak mengubah panjangnya. Sifat dasar norm yang akan sering dipakai adalah $\|k\mathbf{v}\|=|k|\,\|\mathbf{v}\|$ dan $\|\mathbf{v}\|=0$ hanya bila $\mathbf{v}=\mathbf{0}$.</p>
${co("contoh", "Contoh 5.3", H`<p>Hitung norm $(3,4)$, vektor satuan searahnya, dan jaraknya ke $(-1,2)$.</p>
<p>Norm: $\|(3,4)\|=\sqrt{9+16}=5$. Vektor satuan: bagi setiap komponen dengan 5, hasilnya $(\tfrac35,\tfrac45)$.</p>
<p>Jarak ke $(-1,2)$: selisihnya $(3,4)-(-1,2)=(4,2)$, sehingga jaraknya $\sqrt{16+4}=\sqrt{20}=2\sqrt5$.</p>`)}
<h3>Di ruang dimensi tiga</h3>
<p>Tidak ada yang berubah ketika kita naik ke $\mathbb{R}^3$ atau $\mathbb{R}^n$; hanya jumlah suku di bawah akar yang bertambah. Vektor satuan penting karena ia membawa informasi arah saja, tanpa ukuran. Setiap vektor taknol dapat ditulis sebagai panjangnya dikali vektor satuan searahnya.</p>
${co("contoh", "Contoh 5.4", H`<p>Tentukan vektor satuan searah $\mathbf{w}=(2,-3,6)$.</p>
<p>$\|\mathbf{w}\|=\sqrt{4+9+36}=\sqrt{49}=7$. Maka vektor satuannya $\tfrac17(2,-3,6)=(\tfrac27,-\tfrac37,\tfrac67)$.</p>
<p>Periksa normnya: $\tfrac{4}{49}+\tfrac{9}{49}+\tfrac{36}{49}=1$.</p>`)}
<h3>Ketaksamaan segitiga</h3>
<p>Sisi-sisi sebuah segitiga memenuhi: panjang satu sisi tidak pernah melebihi jumlah dua sisi lainnya. Dalam bahasa vektor, $\|\mathbf{u}+\mathbf{v}\|\le\|\mathbf{u}\|+\|\mathbf{v}\|$. Dengan $\mathbf{u}=(3,4)$ dan $\mathbf{v}=(-1,2)$, ruas kiri adalah $\|(2,6)\|=\sqrt{40}\approx6{,}32$ sedangkan ruas kanan adalah $5+\sqrt5\approx7{,}24$. Kesamaan hanya terjadi bila kedua vektor searah.</p>
${co("awas", "Perhatikan", H`<p>Norm tidak linear: pada umumnya $\|\mathbf{u}+\mathbf{v}\|\ne\|\mathbf{u}\|+\|\mathbf{v}\|$, dan $\|\mathbf{v}\|^2$ tidak sama dengan $v_1+\cdots+v_n$ tanpa kuadrat. Jangan menjumlahkan norm untuk memperoleh norm jumlah.</p>`)}` },
    { id: "dot", title: "Dot product dan sudut", html: H`
<p>Dot product adalah cara mengalikan dua vektor yang menghasilkan sebuah bilangan, bukan vektor. Rumus hitungannya sederhana: kalikan komponen yang bersesuaian lalu jumlahkan. Makna geometrinya jauh lebih kaya: bilangan itu mengukur seberapa searah kedua vektor. Besar bila keduanya searah, nol bila tegak lurus, dan negatif bila berlawanan arah.</p>
${co("definisi", "Definisi 5.3", H`<p>${term("dot", "Dot product")} dua vektor: $\mathbf{u}\cdot\mathbf{v}=\sum u_iv_i=\|\mathbf{u}\|\|\mathbf{v}\|\cos\theta$, dengan $\theta$ sudut di antara keduanya ($0^\circ\le\theta\le180^\circ$).</p>`)}
<p>Bentuk kedua, dengan $\cos\theta$, menurunkan rumus sudut: $\cos\theta=\dfrac{\mathbf{u}\cdot\mathbf{v}}{\|\mathbf{u}\|\|\mathbf{v}\|}$. Dari sini kita membaca tanda dot product sebagai tanda $\cos\theta$: positif untuk sudut lancip, nol untuk sudut siku-siku, negatif untuk sudut tumpul. Dot product juga memenuhi $\mathbf{u}\cdot\mathbf{u}=\|\mathbf{u}\|^2$, sehingga norm dapat ditulis ulang sebagai $\sqrt{\mathbf{u}\cdot\mathbf{u}}$.</p>
${co("contoh", "Contoh 5.5", H`<p>Hitung sudut antara $\mathbf{u}=(1,0)$ dan $\mathbf{v}=(1,1)$.</p>
<p>$\mathbf{u}\cdot\mathbf{v}=1$, $\|\mathbf{u}\|=1$, $\|\mathbf{v}\|=\sqrt2$. Maka $\cos\theta=\dfrac{1}{\sqrt2}$, jadi $\theta=45^\circ$.</p>`)}
${co("contoh", "Contoh 5.6", H`<p>Untuk $\mathbf{u}=(1,2,2)$ dan $\mathbf{v}=(2,1,-2)$: $\mathbf{u}\cdot\mathbf{v}=2+2-4=0$. Karena nol, keduanya saling ${term("ortogonal", "ortogonal")} (tegak lurus).</p>`)}
${co("contoh", "Contoh 5.7", H`<p>Hitung sudut antara $\mathbf{u}=(2,-1,3)$ dan $\mathbf{v}=(1,4,-2)$.</p>
<p>$\mathbf{u}\cdot\mathbf{v}=2-4-6=-8$. Norm: $\|\mathbf{u}\|=\sqrt{4+1+9}=\sqrt{14}$ dan $\|\mathbf{v}\|=\sqrt{1+16+4}=\sqrt{21}$.</p>
<p>$\cos\theta=\dfrac{-8}{\sqrt{14}\sqrt{21}}=\dfrac{-8}{\sqrt{294}}\approx-0{,}4666$, jadi $\theta\approx117{,}8^\circ$. Sudutnya tumpul, sesuai dengan dot product yang negatif.</p>`)}
<h3>Ketaksamaan Cauchy–Schwarz</h3>
<p>Karena $|\cos\theta|\le1$, setiap pasang vektor memenuhi $|\mathbf{u}\cdot\mathbf{v}|\le\|\mathbf{u}\|\|\mathbf{v}\|$. Inilah yang menjamin bahwa pecahan di rumus sudut selalu berada di antara $-1$ dan $1$, sehingga arc cosinus terdefinisi. Bukti yang tidak bergantung pada gambar diberikan di bagian proyeksi.</p>
<h3>Ortogonalitas dalam praktik</h3>
<p>Dua vektor taknol tegak lurus jika dan hanya jika dot product-nya nol. Uji ini jauh lebih mudah daripada menghitung sudut, dan berlaku di dimensi berapa pun. Pada Modul 9 kita akan membangun himpunan vektor yang semuanya saling ortogonal karena himpunan semacam itu membuat banyak perhitungan menjadi sangat sederhana.</p>
${co("awas", "Perhatikan", H`<p>Dot product dua vektor adalah bilangan, bukan vektor. Menulis $\mathbf{u}\cdot\mathbf{v}=(\dots,\dots)$ adalah kekeliruan umum. Selain itu, $\mathbf{u}\cdot\mathbf{v}=0$ tidak berarti salah satunya nol; vektor taknol boleh saling tegak lurus.</p>`)}
${widget("dot-seret", "Coba sendiri: seret dua vektor")}
${labCard("vektor", "Penjelajah Vektor", "Seret vektor dan amati norm, dot product, sudut, serta proyeksi secara bersamaan.", "")}` },
    { id: "proyeksi", title: "Proyeksi ortogonal", html: H`
<p>Bayangkan matahari tepat di atas dan sebuah tongkat miring tergeletak di tanah. Bayangan tongkat itulah proyeksi: bagian dari tongkat yang "searah dengan tanah". Secara umum, proyeksi $\mathbf{u}$ pada $\mathbf{v}$ adalah kelipatan $\mathbf{v}$ yang paling dekat dengan $\mathbf{u}$. Sisanya, yang tegak lurus $\mathbf{v}$, adalah komponen yang tidak dapat dijelaskan oleh arah $\mathbf{v}$.</p>
${co("definisi", "Definisi 5.4", H`<p>${term("proyeksi", "Proyeksi")} ortogonal $\mathbf{u}$ pada $\mathbf{v}\ne\mathbf{0}$ adalah $\operatorname{proj}_{\mathbf{v}}\mathbf{u}=\dfrac{\mathbf{u}\cdot\mathbf{v}}{\mathbf{v}\cdot\mathbf{v}}\,\mathbf{v}$. Sisanya, $\mathbf{u}-\operatorname{proj}_{\mathbf{v}}\mathbf{u}$, tegak lurus $\mathbf{v}$.</p>`)}
<p>Rumusnya muncul dari pertanyaan: berapa $c$ yang membuat $\mathbf{u}-c\mathbf{v}$ tegak lurus terhadap $\mathbf{v}$? Syarat $(\mathbf{u}-c\mathbf{v})\cdot\mathbf{v}=0$ memberi $c=\dfrac{\mathbf{u}\cdot\mathbf{v}}{\mathbf{v}\cdot\mathbf{v}}$.</p>
${bukti("Bukti: sisa proyeksi tegak lurus", H`<p>Misalkan $c=\dfrac{\mathbf{u}\cdot\mathbf{v}}{\mathbf{v}\cdot\mathbf{v}}$. Maka $(\mathbf{u}-c\mathbf{v})\cdot\mathbf{v}=\mathbf{u}\cdot\mathbf{v}-c\,(\mathbf{v}\cdot\mathbf{v})=\mathbf{u}\cdot\mathbf{v}-\mathbf{u}\cdot\mathbf{v}=0$.</p>`)}
${bukti("Bukti Cauchy–Schwarz", H`<p>Tulis $\mathbf{r}=\mathbf{u}-c\mathbf{v}$ dengan $c$ seperti di atas, untuk $\mathbf{v}\ne\mathbf{0}$. Karena $\mathbf{r}\perp\mathbf{v}$, maka $\|\mathbf{u}\|^2=\|\mathbf{r}\|^2+c^2\|\mathbf{v}\|^2\ge c^2\|\mathbf{v}\|^2=\dfrac{(\mathbf{u}\cdot\mathbf{v})^2}{\|\mathbf{v}\|^2}$. Kalikan dengan $\|\mathbf{v}\|^2$ dan tarik akar: $|\mathbf{u}\cdot\mathbf{v}|\le\|\mathbf{u}\|\|\mathbf{v}\|$.</p>`)}
${co("contoh", "Contoh 5.8", H`<p>Proyeksikan $\mathbf{u}=(2,3)$ pada $\mathbf{v}=(1,1)$.</p>
<p>$\mathbf{u}\cdot\mathbf{v}=5$ dan $\mathbf{v}\cdot\mathbf{v}=2$, maka proyeksinya $\tfrac52(1,1)=(\tfrac52,\tfrac52)$.</p>
<p>Sisanya $(2,3)-(\tfrac52,\tfrac52)=(-\tfrac12,\tfrac12)$, dan $(-\tfrac12,\tfrac12)\cdot(1,1)=0$, sehingga benar tegak lurus.</p>`)}
${co("contoh", "Contoh 5.9", H`<p>Proyeksikan $\mathbf{u}=(3,1,2)$ pada $\mathbf{v}=(1,2,2)$.</p>
<p>$\mathbf{u}\cdot\mathbf{v}=3+2+4=9$ dan $\mathbf{v}\cdot\mathbf{v}=1+4+4=9$. Maka $c=1$ dan proyeksinya adalah $\mathbf{v}$ sendiri, $(1,2,2)$.</p>
<p>Sisanya $(3,1,2)-(1,2,2)=(2,-1,0)$; periksa $(2,-1,0)\cdot(1,2,2)=2-2+0=0$.</p>`)}
<h3>Jarak titik ke garis</h3>
<p>Proyeksi memberi cara cepat menghitung jarak terpendek dari sebuah titik ke garis lurus yang melalui titik asal. Panjang sisa proyeksi adalah jarak itu, karena sisa tersebut tegak lurus garis.</p>
${co("contoh", "Contoh 5.10", H`<p>Hitung jarak titik $P=(3,4)$ ke garis yang melalui titik asal dengan arah $\mathbf{v}=(2,1)$.</p>
<p>$\mathbf{u}\cdot\mathbf{v}=6+4=10$, $\mathbf{v}\cdot\mathbf{v}=5$, jadi $c=2$ dan proyeksinya $(4,2)$.</p>
<p>Sisanya $(3,4)-(4,2)=(-1,2)$ dengan norm $\sqrt5$. Itulah jarak $P$ ke garis.</p>`)}
<p>Proyeksi juga dipakai dalam fisika: usaha yang dilakukan gaya $\mathbf{F}$ sepanjang perpindahan $\mathbf{d}$ adalah $\mathbf{F}\cdot\mathbf{d}$, yaitu komponen gaya searah perpindahan dikali panjang perpindahan. Dengan $\mathbf{F}=(3,4)$ N dan $\mathbf{d}=(5,0)$ m, usahanya $15$ joule.</p>
${co("awas", "Perhatikan", "<p>Pembagi pada rumus proyeksi adalah $\\mathbf{v}\\cdot\\mathbf{v}$ (norm kuadrat), bukan $\\|\\mathbf{v}\\|$. Hanya jika $\\mathbf{v}$ vektor satuan keduanya sama.</p>")}` },
    { id: "cross", title: "Cross product di R³", html: H`
<p>Dot product menjawab "seberapa searah". Cross product menjawab pertanyaan lain: diberi dua arah di ruang, adakah arah ketiga yang tegak lurus terhadap keduanya, dan berapa luas bidang yang direntang keduanya? Jawabannya khas ruang dimensi tiga. Hasil cross product adalah vektor, bukan bilangan.</p>
${co("definisi", "Definisi 5.5", H`<p>Untuk $\mathbf{u},\mathbf{v}\in\mathbb{R}^3$: $\mathbf{u}\times\mathbf{v}=(u_2v_3-u_3v_2,\;u_3v_1-u_1v_3,\;u_1v_2-u_2v_1)$. Hasilnya tegak lurus terhadap $\mathbf{u}$ dan $\mathbf{v}$, dan $\|\mathbf{u}\times\mathbf{v}\|$ sama dengan luas jajar genjang yang dibentuk keduanya.</p>`)}
<p>Rumus tiga komponen itu mudah diingat sebagai determinan simbolik $\begin{vmatrix}\mathbf{i}&\mathbf{j}&\mathbf{k}\\u_1&u_2&u_3\\v_1&v_2&v_3\end{vmatrix}$ yang diekspansi sepanjang baris pertama. Arah hasilnya ditentukan aturan tangan kanan: putar jari dari $\mathbf{u}$ ke $\mathbf{v}$, ibu jari menunjuk ke $\mathbf{u}\times\mathbf{v}$. Contoh dasar: $\mathbf{i}\times\mathbf{j}=\mathbf{k}$.</p>
${co("contoh", "Contoh 5.11", H`<p>Hitung $\mathbf{u}\times\mathbf{v}$ untuk $\mathbf{u}=(1,2,3)$, $\mathbf{v}=(4,5,6)$.</p>
<p>$\mathbf{u}\times\mathbf{v}=(2\cdot6-3\cdot5,\;3\cdot4-1\cdot6,\;1\cdot5-2\cdot4)=(-3,6,-3)$.</p>
<p>Periksa ortogonalitas: $(-3,6,-3)\cdot\mathbf{u}=-3+12-9=0$. Luas jajar genjang: $\sqrt{9+36+9}=\sqrt{54}=3\sqrt6$.</p>`)}
${bukti("Bukti: u × v tegak lurus terhadap u", H`<p>$\mathbf{u}\cdot(\mathbf{u}\times\mathbf{v})=u_1(u_2v_3-u_3v_2)+u_2(u_3v_1-u_1v_3)+u_3(u_1v_2-u_2v_1)$. Jabarkan: $u_1u_2v_3-u_1u_3v_2+u_2u_3v_1-u_1u_2v_3+u_1u_3v_2-u_2u_3v_1$. Setiap suku bertemu lawannya, sehingga jumlahnya 0. Untuk $\mathbf{v}$ argumennya serupa.</p>`)}
<h3>Luas segitiga dan volume</h3>
<p>Segitiga yang dibentuk dua vektor adalah separuh jajar genjangnya, sehingga luasnya $\tfrac12\|\mathbf{u}\times\mathbf{v}\|$. Jika kita tambahkan vektor ketiga $\mathbf{w}$, bilangan $\mathbf{w}\cdot(\mathbf{u}\times\mathbf{v})$ (hasil kali tripel skalar) adalah volume bertanda paralelepipedum yang direntang ketiganya, sama dengan determinan matriks $3\times3$ yang barisnya $\mathbf{u},\mathbf{v},\mathbf{w}$.</p>
${co("contoh", "Contoh 5.12", H`<p>Hitung luas segitiga dengan titik sudut $A(1,0,0)$, $B(0,2,0)$, $C(0,0,3)$.</p>
<p>$\overrightarrow{AB}=(-1,2,0)$ dan $\overrightarrow{AC}=(-1,0,3)$. Cross product: $(2\cdot3-0\cdot0,\;0\cdot(-1)-(-1)\cdot3,\;(-1)\cdot0-2\cdot(-1))=(6,3,2)$.</p>
<p>Normnya $\sqrt{36+9+4}=7$, jadi luas segitiga $=\tfrac72$.</p>`)}
${co("contoh", "Contoh 5.13", H`<p>Hitung volume paralelepipedum dari $\mathbf{u}=(1,2,0)$, $\mathbf{v}=(0,1,3)$, $\mathbf{w}=(2,0,1)$.</p>
<p>$\mathbf{u}\times\mathbf{v}=(2\cdot3-0\cdot1,\;0\cdot0-1\cdot3,\;1\cdot1-2\cdot0)=(6,-3,1)$. Lalu $\mathbf{w}\cdot(6,-3,1)=12+0+1=13$.</p>
<p>Volumenya $13$. Hasil yang sama diperoleh dari determinan $\begin{vmatrix}1&2&0\\0&1&3\\2&0&1\end{vmatrix}=13$.</p>`)}
<h3>Dot dan cross, berdampingan</h3>
<table>
<thead><tr><th>Sifat</th><th>Dot product</th><th>Cross product</th></tr></thead>
<tbody>
<tr><td>Hasil</td><td>bilangan</td><td>vektor di $\mathbb{R}^3$</td></tr>
<tr><td>Dimensi</td><td>semua $\mathbb{R}^n$</td><td>hanya $\mathbb{R}^3$</td></tr>
<tr><td>Urutan</td><td>komutatif: $\mathbf{u}\cdot\mathbf{v}=\mathbf{v}\cdot\mathbf{u}$</td><td>antikomutatif: $\mathbf{v}\times\mathbf{u}=-\mathbf{u}\times\mathbf{v}$</td></tr>
<tr><td>Bernilai nol bila</td><td>$\mathbf{u}\perp\mathbf{v}$</td><td>$\mathbf{u}\parallel\mathbf{v}$</td></tr>
<tr><td>Ukuran</td><td>$\|\mathbf{u}\|\|\mathbf{v}\|\cos\theta$</td><td>$\|\mathbf{u}\|\|\mathbf{v}\|\sin\theta$ (luas jajar genjang)</td></tr>
</tbody></table>
${co("awas", "Perhatikan", "<p>Cross product tidak komutatif: $\\mathbf{v}\\times\\mathbf{u}=-(\\mathbf{u}\\times\\mathbf{v})$. Selain itu, cross product tidak asosiatif, jadi $(\\mathbf{u}\\times\\mathbf{v})\\times\\mathbf{w}$ umumnya berbeda dari $\\mathbf{u}\\times(\\mathbf{v}\\times\\mathbf{w})$.</p>")}` },
  ],
  rangkum: [
    "Penjumlahan dan perkalian skalar dilakukan komponen demi komponen; kombinasi linear $a\\mathbf{u}+b\\mathbf{v}$ memadukan keduanya.",
    "$\\|\\mathbf{v}\\|=\\sqrt{\\mathbf{v}\\cdot\\mathbf{v}}$; jarak $\\mathbf{u}$ ke $\\mathbf{v}$ adalah $\\|\\mathbf{u}-\\mathbf{v}\\|$.",
    "Vektor satuan searah $\\mathbf{v}$ adalah $\\mathbf{v}/\\|\\mathbf{v}\\|$.",
    "Ketaksamaan segitiga: $\\|\\mathbf{u}+\\mathbf{v}\\|\\le\\|\\mathbf{u}\\|+\\|\\mathbf{v}\\|$.",
    "$\\mathbf{u}\\cdot\\mathbf{v}=\\|\\mathbf{u}\\|\\|\\mathbf{v}\\|\\cos\\theta$; nol berarti tegak lurus.",
    "Cauchy–Schwarz: $|\\mathbf{u}\\cdot\\mathbf{v}|\\le\\|\\mathbf{u}\\|\\|\\mathbf{v}\\|$.",
    "$\\operatorname{proj}_{\\mathbf{v}}\\mathbf{u}=\\frac{\\mathbf{u}\\cdot\\mathbf{v}}{\\mathbf{v}\\cdot\\mathbf{v}}\\mathbf{v}$; sisanya tegak lurus $\\mathbf{v}$.",
    "Jarak titik ke garis sama dengan panjang sisa proyeksi.",
    "$\\mathbf{u}\\times\\mathbf{v}$ tegak lurus keduanya; panjangnya adalah luas jajar genjang, dan antikomutatif.",
    "Luas segitiga $=\\tfrac12\\|\\mathbf{u}\\times\\mathbf{v}\\|$; volume paralelepipedum $=|\\mathbf{w}\\cdot(\\mathbf{u}\\times\\mathbf{v})|$."
  ],
  langkah: [
    ["Menghitung sudut antara dua vektor", "<ol><li>Hitung $\\mathbf{u}\\cdot\\mathbf{v}$ dengan mengalikan komponen bersesuaian.</li><li>Hitung $\\|\\mathbf{u}\\|$ dan $\\|\\mathbf{v}\\|$.</li><li>Bentuk $\\cos\\theta=\\mathbf{u}\\cdot\\mathbf{v}/(\\|\\mathbf{u}\\|\\|\\mathbf{v}\\|)$.</li><li>Ambil arc cosinus; periksa tandanya (positif: lancip, negatif: tumpul).</li></ol>"],
    ["Memproyeksikan u pada v", "<ol><li>Hitung $\\mathbf{u}\\cdot\\mathbf{v}$ dan $\\mathbf{v}\\cdot\\mathbf{v}$.</li><li>Bentuk $c=(\\mathbf{u}\\cdot\\mathbf{v})/(\\mathbf{v}\\cdot\\mathbf{v})$.</li><li>Proyeksinya $c\\mathbf{v}$.</li><li>Periksa: $(\\mathbf{u}-c\\mathbf{v})\\cdot\\mathbf{v}$ harus 0.</li></ol>"],
    ["Menghitung luas segitiga dari tiga titik di ruang", "<ol><li>Pilih satu titik sudut sebagai asal, bentuk dua vektor sisi, mis. $\\overrightarrow{AB}$ dan $\\overrightarrow{AC}$.</li><li>Hitung $\\overrightarrow{AB}\\times\\overrightarrow{AC}$.</li><li>Hitung normnya.</li><li>Bagi dua untuk luas segitiga.</li></ol>"]
  ],
  kesalahan: [
    "Menulis $\\|\\mathbf{u}+\\mathbf{v}\\|=\\|\\mathbf{u}\\|+\\|\\mathbf{v}\\|$. Ini hanya benar bila searah; selalu hitung vektor jumlahnya dulu.",
    "Menganggap dot product menghasilkan vektor. Hasilnya bilangan; tulis tanpa tanda kurung koordinat.",
    "Membagi dengan $\\|\\mathbf{v}\\|$ pada rumus proyeksi. Pembaginya $\\mathbf{v}\\cdot\\mathbf{v}$.",
    "Lupa bahwa $\\mathbf{u}\\times\\mathbf{v}=-\\mathbf{v}\\times\\mathbf{u}$ sehingga tanda hasil salah. Jaga urutan, dan periksa dengan dot product terhadap $\\mathbf{u}$.",
    "Memakai cross product di $\\mathbb{R}^2$ atau $\\mathbb{R}^4$. Cross product ini hanya terdefinisi di $\\mathbb{R}^3$.",
    "Menyimpulkan salah satu vektor nol dari $\\mathbf{u}\\cdot\\mathbf{v}=0$. Bisa saja keduanya taknol dan tegak lurus."
  ],
  istilah: [
    ["Norm", "Panjang vektor, $\\sqrt{v_1^2+\\cdots+v_n^2}$."],
    ["Vektor satuan", "Vektor dengan norm 1; membawa arah saja."],
    ["Dot product", "Hasil kali bilangan $\\sum u_iv_i$ yang mengukur keselarasan arah."],
    ["Ortogonal", "Saling tegak lurus; dot product-nya nol."],
    ["Proyeksi ortogonal", "Kelipatan $\\mathbf{v}$ yang paling dekat dengan $\\mathbf{u}$."],
    ["Cross product", "Vektor di $\\mathbb{R}^3$ yang tegak lurus kedua vektor masukan."],
    ["Kombinasi linear", "Jumlah kelipatan vektor, $a\\mathbf{u}+b\\mathbf{v}$."]
  ],
};
