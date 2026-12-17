import { co, bukti, term, widget, labCard } from "../lib.mjs";
const H = String.raw;
export default {
  janji: "Mengubah himpunan vektor miring menjadi himpunan vektor yang saling tegak lurus.",
  tujuan: ["Memeriksa aksioma hasil kali dalam dan menghitung norm serta sudut.", "Menentukan himpunan ortogonal dan ortonormal, dan mencari koordinat dengan hasil kali dalam.", "Menjalankan proses Gram-Schmidt dan menormalkan hasilnya.", "Memakai proyeksi ortogonal dan menafsirkan faktorisasi QR."],
  sections: [
    { id: "hasil-kali-dalam", title: "Hasil kali dalam", html: H`
<p>Di Modul 7 kita membangun ruang vektor yang hanya punya penjumlahan dan skala. Ruang seperti itu belum mengenal panjang, jarak, ataupun sudut. Di $\mathbb{R}^n$ ketiganya datang dari satu alat, yaitu dot product: panjang $\|\mathbf{v}\|=\sqrt{\mathbf{v}\cdot\mathbf{v}}$, dan sudut lewat $\cos\theta=\dfrac{\mathbf{u}\cdot\mathbf{v}}{\|\mathbf{u}\|\|\mathbf{v}\|}$. Hasil kali dalam adalah cara menarik alat itu keluar dari $\mathbb{R}^n$ dan memasangkannya pada ruang vektor mana pun, sambil memastikan sifat-sifat dasarnya tetap utuh.</p>
<p>Dengan demikian, kata "tegak lurus" dapat dipakai pada polinom atau fungsi. Itu bukan sekadar permainan kata: ia menjadi dasar deret Fourier, regresi kuadrat terkecil, dan banyak metode numerik.</p>
<h3>Definisi</h3>
${co("definisi", "Definisi 8.1", H`<p>Hasil kali dalam pada $V$ adalah fungsi $\langle\cdot,\cdot\rangle$ yang memberi bilangan real untuk setiap pasangan vektor dan memenuhi: (1) $\langle\mathbf{u},\mathbf{v}\rangle=\langle\mathbf{v},\mathbf{u}\rangle$; (2) $\langle\mathbf{u}+\mathbf{w},\mathbf{v}\rangle=\langle\mathbf{u},\mathbf{v}\rangle+\langle\mathbf{w},\mathbf{v}\rangle$ dan $\langle k\mathbf{u},\mathbf{v}\rangle=k\langle\mathbf{u},\mathbf{v}\rangle$; (3) $\langle\mathbf{v},\mathbf{v}\rangle\ge0$, dengan kesamaan hanya jika $\mathbf{v}=\mathbf{0}$. Norm: $\|\mathbf{v}\|=\sqrt{\langle\mathbf{v},\mathbf{v}\rangle}$. Vektor $\mathbf{u},\mathbf{v}$ ortogonal bila $\langle\mathbf{u},\mathbf{v}\rangle=0$.</p>`)}
<p>Tiga sifat itu masing-masing punya tugas. Simetri membuat urutan tidak penting, linearitas membuat hasil kali dalam cocok dengan operasi ruang vektor, dan positif definit menjamin bahwa norm bermakna: hanya vektor nol yang mempunyai panjang nol.</p>
<h3>Contoh hasil kali dalam</h3>
${co("contoh", "Contoh 8.1 (berbobot)", H`<p>Di $\mathbb{R}^2$, $\langle\mathbf{u},\mathbf{v}\rangle=2u_1v_1+3u_2v_2$ adalah hasil kali dalam: simetris, linear, dan $\langle\mathbf{v},\mathbf{v}\rangle=2v_1^2+3v_2^2\ge0$ dengan nilai nol hanya saat $\mathbf{v}=\mathbf{0}$. Sebaliknya, $u_1v_1-u_2v_2$ bukan hasil kali dalam, sebab $\langle(0,1),(0,1)\rangle=-1<0$.</p>
<p>Menariknya, terhadap hasil kali dalam berbobot ini, $(1,1)$ dan $(3,-2)$ ortogonal karena $2\cdot3+3\cdot(-2)=0$, padahal terhadap dot product biasa $(1,1)\cdot(3,-2)=1\ne0$. Ortogonalitas bergantung pada hasil kali dalam yang dipilih.</p>`)}
${co("contoh", "Contoh 8.2 (fungsi)", H`<p>Pada ruang polinom di $[0,1]$, $\langle f,g\rangle=\int_0^1f(x)g(x)\,dx$ adalah hasil kali dalam. Untuk $f=x$ dan $g=x^2$: $\langle f,g\rangle=\int_0^1x^3\,dx=\tfrac14$. Normnya: $\|x\|^2=\int_0^1x^2\,dx=\tfrac13$ dan $\|x^2\|^2=\int_0^1x^4\,dx=\tfrac15$. Maka $\cos\theta=\dfrac{1/4}{\sqrt{1/3}\sqrt{1/5}}=\dfrac{\sqrt{15}}{4}\approx0{,}968$; kedua fungsi itu sangat searah.</p>`)}
${co("contoh", "Contoh 8.3 (matriks)", H`<p>Pada $M_{2\times2}$, $\langle A,B\rangle=\operatorname{tr}(A^TB)$ sama dengan jumlah perkalian entri yang bersesuaian. Untuk $A=\begin{pmatrix}1&2\\0&1\end{pmatrix}$ dan $B=\begin{pmatrix}2&0\\1&3\end{pmatrix}$: $\langle A,B\rangle=1\cdot2+2\cdot0+0\cdot1+1\cdot3=5$ dan $\|A\|^2=1+4+0+1=6$.</p>`)}
<h3>Ketaksamaan Cauchy-Schwarz</h3>
<p>Mengapa $\cos\theta$ selalu berada di $[-1,1]$? Jaminannya adalah ketaksamaan berikut, yang berlaku di setiap ruang hasil kali dalam.</p>
${co("teorema", "Ketaksamaan Cauchy-Schwarz", H`<p>$|\langle\mathbf{u},\mathbf{v}\rangle|\le\|\mathbf{u}\|\|\mathbf{v}\|$, dengan kesamaan jika dan hanya jika $\mathbf{u},\mathbf{v}$ sejajar.</p>`)}
${bukti("Bukti ringkas Cauchy-Schwarz", H`<p>Jika $\mathbf{v}=\mathbf{0}$ kedua ruas nol. Untuk $\mathbf{v}\ne\mathbf{0}$ dan sembarang $t$, $0\le\|\mathbf{u}-t\mathbf{v}\|^2=\|\mathbf{u}\|^2-2t\langle\mathbf{u},\mathbf{v}\rangle+t^2\|\mathbf{v}\|^2$. Pilih $t=\langle\mathbf{u},\mathbf{v}\rangle/\|\mathbf{v}\|^2$ sehingga $0\le\|\mathbf{u}\|^2-\langle\mathbf{u},\mathbf{v}\rangle^2/\|\mathbf{v}\|^2$. Kalikan dengan $\|\mathbf{v}\|^2$ dan tarik akar.</p>`)}
${co("contoh", "Contoh 8.4 (sudut)", H`<p>Hitung sudut antara $\mathbf{u}=(1,2,2)$ dan $\mathbf{v}=(2,0,1)$. $\mathbf{u}\cdot\mathbf{v}=2+0+2=4$, $\|\mathbf{u}\|=\sqrt{1+4+4}=3$, $\|\mathbf{v}\|=\sqrt5$. Maka $\cos\theta=\dfrac{4}{3\sqrt5}\approx0{,}596$ dan $\theta\approx53{,}4^\circ$. Nilainya jelas berada di $[-1,1]$, sesuai Cauchy-Schwarz.</p>`)}
${co("awas", "Kesalahan umum", "<p>Hasil kali dalam harus positif definit. Rumus seperti $u_1v_1-u_2v_2$ terlihat mirip dot product, tetapi gagal pada sifat (3), jadi tidak mendefinisikan norm yang sah.</p>")}` },
    { id: "ortogonal", title: "Ortogonal dan ortonormal", html: H`
<p>Basis mana pun cukup untuk memberi koordinat pada setiap vektor, tetapi mencari koordinat itu biasanya memerlukan penyelesaian SPL, seperti di Contoh 7.12. Basis yang vektornya saling tegak lurus membuat pekerjaan itu hampir gratis: setiap koordinat dapat dibaca langsung lewat satu hasil kali dalam, tanpa eliminasi. Karena itulah kita sangat menyukai basis ortogonal.</p>
${co("definisi", "Definisi 8.2", H`<p>Himpunan vektor adalah ${term("ortogonal", "ortogonal")} jika setiap pasangan berbeda memiliki hasil kali dalam nol, dan <em>ortonormal</em> bila selain itu semuanya bernorm 1.</p>`)}
<h3>Sifat dasar</h3>
${co("teorema", "Teorema 8.1", H`<p>(a) Himpunan ortogonal yang tidak memuat vektor nol bebas linear. (b) Jika $\{\mathbf{e}_1,\dots,\mathbf{e}_n\}$ basis ortonormal, koordinat $\mathbf{v}$ dihitung dengan $c_i=\langle\mathbf{v},\mathbf{e}_i\rangle$. (c) (Pythagoras) Jika $\mathbf{u}\perp\mathbf{v}$ maka $\|\mathbf{u}+\mathbf{v}\|^2=\|\mathbf{u}\|^2+\|\mathbf{v}\|^2$.</p>`)}
${bukti("Bukti ringkas Teorema 8.1", H`<p>(a) Dari $\sum c_i\mathbf{u}_i=\mathbf{0}$, ambil hasil kali dalam dengan $\mathbf{u}_j$: hanya suku $j$ yang bertahan, sehingga $c_j\|\mathbf{u}_j\|^2=0$, jadi $c_j=0$ karena $\mathbf{u}_j\ne\mathbf{0}$. (b) Dari $\mathbf{v}=\sum c_i\mathbf{e}_i$, ambil hasil kali dalam dengan $\mathbf{e}_j$ dan gunakan $\langle\mathbf{e}_i,\mathbf{e}_j\rangle=0$ untuk $i\ne j$ dan $1$ untuk $i=j$. (c) $\|\mathbf{u}+\mathbf{v}\|^2=\|\mathbf{u}\|^2+2\langle\mathbf{u},\mathbf{v}\rangle+\|\mathbf{v}\|^2$ dan suku tengah nol.</p>`)}
<p>Bagian (b) itulah yang membuat basis ortonormal begitu efisien: koordinat tidak memerlukan SPL, cukup beberapa hasil kali dalam.</p>
${co("contoh", "Contoh 8.5 (basis ortonormal di R³)", H`<p>$\mathbf{u}=(1,2,2)$ dan $\mathbf{v}=(2,1,-2)$ ortogonal karena $2+2-4=0$. Normnya 3, sehingga $\mathbf{e}_1=(\tfrac13,\tfrac23,\tfrac23)$ dan $\mathbf{e}_2=(\tfrac23,\tfrac13,-\tfrac23)$ ortonormal. Vektor $\mathbf{e}_3=(\tfrac23,-\tfrac23,\tfrac13)$ melengkapinya: $\mathbf{e}_1\cdot\mathbf{e}_3=\tfrac{2-4+2}{9}=0$, $\mathbf{e}_2\cdot\mathbf{e}_3=\tfrac{4-2-2}{9}=0$, dan normnya 1.</p>`)}
${co("contoh", "Contoh 8.6 (koordinat tanpa SPL)", H`<p>Cari koordinat $\mathbf{v}=(3,1,2)$ terhadap basis ortonormal pada Contoh 8.5.</p>
<p>$c_1=\mathbf{v}\cdot\mathbf{e}_1=\tfrac{3+2+4}{3}=3$, $c_2=\mathbf{v}\cdot\mathbf{e}_2=\tfrac{6+1-4}{3}=1$, $c_3=\mathbf{v}\cdot\mathbf{e}_3=\tfrac{6-2+2}{3}=2$.</p>
<p>Periksa: $3\mathbf{e}_1+\mathbf{e}_2+2\mathbf{e}_3=(1,2,2)+(\tfrac23,\tfrac13,-\tfrac23)+(\tfrac43,-\tfrac43,\tfrac23)=(3,1,2)$. Pythagoras juga cocok: $9+1+4=14=\|\mathbf{v}\|^2$.</p>`)}
<h3>Matriks ortogonal</h3>
<p>Jika kolom-kolom matriks $Q$ ortonormal, maka $Q^TQ=I$, karena entri $(i,j)$ dari $Q^TQ$ adalah $\mathbf{q}_i\cdot\mathbf{q}_j$. Matriks persegi dengan sifat ini disebut matriks ortogonal; inversnya tinggal transposnya, $Q^{-1}=Q^T$. Matriks dari Contoh 8.5 adalah contohnya, dan transformasi seperti rotasi dan refleksi di Modul 9 bersesuaian dengan matriks jenis ini karena mempertahankan panjang dan sudut.</p>
${widget("dot-seret", "Coba sendiri: hasil kali titik dan sudut dua vektor")}` },
    { id: "gram-schmidt", title: "Proses Gram-Schmidt", html: H`
<p>Basis ortonormal sangat nyaman, tetapi basis yang kita temui biasanya miring. Pertanyaannya: dari basis apa pun, dapatkah kita membuat basis ortogonal yang merentang ruang yang sama? Jawabannya ya, dan caranya sederhana secara geometri. Ambil vektor pertama apa adanya. Untuk vektor berikutnya, buang bagian yang searah dengan vektor yang sudah ada; yang tersisa pasti tegak lurus terhadap semuanya. Ulangi sampai vektor terakhir.</p>
<h3>Proyeksi ortogonal sebagai alat dasar</h3>
<p>Bagian vektor $\mathbf{v}$ yang searah dengan $\mathbf{u}\ne\mathbf{0}$ disebut proyeksi ortogonal, $\operatorname{proj}_{\mathbf{u}}\mathbf{v}=\dfrac{\langle\mathbf{v},\mathbf{u}\rangle}{\langle\mathbf{u},\mathbf{u}\rangle}\mathbf{u}$. Sisanya, $\mathbf{v}-\operatorname{proj}_{\mathbf{u}}\mathbf{v}$, tegak lurus terhadap $\mathbf{u}$. Untuk sub-ruang dengan basis ortogonal $\mathbf{u}_1,\dots,\mathbf{u}_k$, proyeksi pada sub-ruang itu adalah jumlah proyeksi pada tiap $\mathbf{u}_i$. Proses Gram-Schmidt mengulang gagasan ini satu vektor demi satu vektor.</p>
${co("teorema", "Proses Gram-Schmidt", H`<p>Dari basis $\{\mathbf{v}_1,\dots,\mathbf{v}_k\}$: $\mathbf{u}_1=\mathbf{v}_1$ dan $\mathbf{u}_j=\mathbf{v}_j-\sum_{i<j}\dfrac{\langle\mathbf{v}_j,\mathbf{u}_i\rangle}{\langle\mathbf{u}_i,\mathbf{u}_i\rangle}\mathbf{u}_i$. Himpunan $\{\mathbf{u}_j\}$ ortogonal dan merentang ruang yang sama dengan $\{\mathbf{v}_j\}$, dan $\mathbf{e}_j=\mathbf{u}_j/\|\mathbf{u}_j\|$ ortonormal.</p>`)}
${bukti("Mengapa hasilnya ortogonal", H`<p>Gunakan induksi. Misalkan $\mathbf{u}_1,\dots,\mathbf{u}_{j-1}$ sudah ortogonal. Untuk $l<j$, $\langle\mathbf{u}_j,\mathbf{u}_l\rangle=\langle\mathbf{v}_j,\mathbf{u}_l\rangle-\sum_{i<j}\frac{\langle\mathbf{v}_j,\mathbf{u}_i\rangle}{\langle\mathbf{u}_i,\mathbf{u}_i\rangle}\langle\mathbf{u}_i,\mathbf{u}_l\rangle$. Hanya suku $i=l$ yang tersisa pada jumlah, dan ia sama dengan $\langle\mathbf{v}_j,\mathbf{u}_l\rangle$, sehingga seluruhnya nol. Karena $\mathbf{v}_j$ bebas linear dari vektor sebelumnya, $\mathbf{u}_j\ne\mathbf{0}$.</p>`)}
<h3>Contoh bertahap</h3>
${co("contoh", "Contoh 8.7 (dua vektor)", H`<p>$\mathbf{v}_1=(1,1,0)$, $\mathbf{v}_2=(1,0,1)$. $\mathbf{u}_1=(1,1,0)$. Koefisien proyeksi: $\dfrac{\mathbf{v}_2\cdot\mathbf{u}_1}{\mathbf{u}_1\cdot\mathbf{u}_1}=\dfrac12$. Maka $\mathbf{u}_2=(1,0,1)-\tfrac12(1,1,0)=(\tfrac12,-\tfrac12,1)$.</p>
<p>Periksa: $\mathbf{u}_1\cdot\mathbf{u}_2=\tfrac12-\tfrac12+0=0$. Normalisasi: $\|\mathbf{u}_1\|=\sqrt2$ dan $\|\mathbf{u}_2\|=\sqrt{\tfrac32}=\tfrac{\sqrt6}{2}$, sehingga $\mathbf{e}_1=\tfrac1{\sqrt2}(1,1,0)$ dan $\mathbf{e}_2=\tfrac1{\sqrt6}(1,-1,2)$.</p>`)}
${co("contoh", "Contoh 8.8 (tiga vektor)", H`<p>$\mathbf{v}_1=(1,1,1)$, $\mathbf{v}_2=(0,1,1)$, $\mathbf{v}_3=(0,0,1)$.</p>
<p>$\mathbf{u}_1=(1,1,1)$. $\mathbf{u}_2=\mathbf{v}_2-\tfrac23\mathbf{u}_1=(-\tfrac23,\tfrac13,\tfrac13)$ (karena $\mathbf{v}_2\cdot\mathbf{u}_1=2$ dan $\mathbf{u}_1\cdot\mathbf{u}_1=3$).</p>
<p>Untuk $\mathbf{u}_3$: $\mathbf{v}_3\cdot\mathbf{u}_1=1$ (koefisien $\tfrac13$) dan $\mathbf{v}_3\cdot\mathbf{u}_2=\tfrac13$ dengan $\mathbf{u}_2\cdot\mathbf{u}_2=\tfrac23$ (koefisien $\tfrac12$). $\mathbf{u}_3=(0,0,1)-\tfrac13(1,1,1)-\tfrac12(-\tfrac23,\tfrac13,\tfrac13)=(0,-\tfrac12,\tfrac12)$.</p>
<p>Periksa: $\mathbf{u}_3\cdot\mathbf{u}_1=0$ dan $\mathbf{u}_3\cdot\mathbf{u}_2=-\tfrac16+\tfrac16=0$.</p>`)}
${co("awas", "Kesalahan umum", "<p>Kurangi proyeksi pada $\\mathbf{u}_i$ (vektor hasil yang <em>sudah ortogonal</em>), bukan pada $\\mathbf{v}_i$ semula. Memakai $\\mathbf{v}_i$ memberi hasil yang tidak ortogonal.</p>")}
${widget("gs-mini", "Coba sendiri: satu langkah Gram-Schmidt di R²")}
${labCard("gram-schmidt", "Bengkel Gram-Schmidt", "Jalankan proses ini untuk dua atau tiga vektor dan lihat tiap proyeksi yang dikurangkan.", "?V=1,1,0;1,0,1")}
<h3>Gram-Schmidt pada polinom</h3>
<p>Karena proses ini hanya memakai hasil kali dalam, ia juga bekerja pada fungsi. Pada ruang polinom di $[-1,1]$ dengan $\langle f,g\rangle=\int_{-1}^{1}fg\,dx$, basis $1,x,x^2$ menghasilkan polinom ortogonal yang dikenal sebagai polinom Legendre.</p>
${co("contoh", "Contoh 8.9 (polinom)", H`<p>$u_1=1$. Karena $\langle x,1\rangle=\int_{-1}^1x\,dx=0$, polinom $x$ sudah ortogonal terhadap $1$, jadi $u_2=x$.</p>
<p>Untuk $x^2$: $\langle x^2,1\rangle=\tfrac23$ dan $\langle1,1\rangle=2$, sehingga koefisiennya $\tfrac13$. $\langle x^2,x\rangle=\int_{-1}^1x^3\,dx=0$. Maka $u_3=x^2-\tfrac13$.</p>
<p>Periksa: $\langle u_3,1\rangle=\tfrac23-\tfrac13\cdot2=0$. Norm kuadrat: $\|u_3\|^2=\int_{-1}^1(x^2-\tfrac13)^2\,dx=\tfrac{8}{45}$.</p>`)}
<h3>Kegunaan: proyeksi dan faktorisasi QR</h3>
<p>Dua pemakaian paling penting dari Gram-Schmidt adalah proyeksi ke sub-ruang dan faktorisasi QR. Dengan basis ortogonal sub-ruang, proyeksi tinggal dijumlahkan satu per satu, tanpa menyelesaikan SPL.</p>
${co("contoh", "Contoh 8.10 (proyeksi ke bidang)", H`<p>Proyeksikan $\mathbf{v}=(1,2,3)$ ke sub-ruang yang direntang oleh $(1,1,0)$ dan $(1,0,1)$. Pakai $\mathbf{u}_1=(1,1,0)$ dan $\mathbf{u}_2=(\tfrac12,-\tfrac12,1)$ dari Contoh 8.7.</p>
<p>$\langle\mathbf{v},\mathbf{u}_1\rangle=3$ dan $\langle\mathbf{u}_1,\mathbf{u}_1\rangle=2$, koefisien $\tfrac32$. $\langle\mathbf{v},\mathbf{u}_2\rangle=\tfrac12-1+3=\tfrac52$ dan $\langle\mathbf{u}_2,\mathbf{u}_2\rangle=\tfrac32$, koefisien $\tfrac53$. Proyeksinya $\tfrac32(1,1,0)+\tfrac53(\tfrac12,-\tfrac12,1)=(\tfrac73,\tfrac23,\tfrac53)$.</p>
<p>Periksa: sisanya $\mathbf{v}-\operatorname{proj}=(-\tfrac43,\tfrac43,\tfrac43)$ tegak lurus terhadap $\mathbf{u}_1$ ($-\tfrac43+\tfrac43=0$) dan $\mathbf{u}_2$ ($-\tfrac23-\tfrac23+\tfrac43=0$).</p>`)}
<p>Faktorisasi QR adalah catatan dari Gram-Schmidt dalam bahasa matriks. Jika $A$ memiliki kolom-kolom bebas linear, maka $A=QR$ dengan $Q$ berkolom ortonormal dan $R$ segitiga atas dengan diagonal positif. Entri $R$ adalah koefisien yang kita hitung: $r_{ii}=\|\mathbf{u}_i\|$ dan $r_{ij}=\langle\mathbf{v}_j,\mathbf{e}_i\rangle$ untuk $i<j$.</p>
${co("contoh", "Contoh 8.11 (QR)", H`<p>Untuk $A=\begin{pmatrix}1&1\\1&0\\0&1\end{pmatrix}$ (kolomnya $\mathbf{v}_1,\mathbf{v}_2$ pada Contoh 8.7): $Q=\begin{pmatrix}\tfrac1{\sqrt2}&\tfrac1{\sqrt6}\\\tfrac1{\sqrt2}&-\tfrac1{\sqrt6}\\0&\tfrac2{\sqrt6}\end{pmatrix}$ dan $R=\begin{pmatrix}\sqrt2&\tfrac1{\sqrt2}\\0&\tfrac{\sqrt6}{2}\end{pmatrix}$. Entri $r_{12}=\mathbf{v}_2\cdot\mathbf{e}_1=\tfrac1{\sqrt2}$ dan $r_{22}=\|\mathbf{u}_2\|=\tfrac{\sqrt6}2$. Mengalikan $QR$ mengembalikan $A$.</p>`)}
<p>Ringkasan tiga bentuk hasil proses ini:</p>
<table>
<thead><tr><th>Hasil</th><th>Rumus</th><th>Sifat</th></tr></thead>
<tbody>
<tr><td>Basis ortogonal $\mathbf{u}_j$</td><td>$\mathbf{v}_j-\sum\operatorname{proj}_{\mathbf{u}_i}\mathbf{v}_j$</td><td>$\langle\mathbf{u}_i,\mathbf{u}_j\rangle=0$</td></tr>
<tr><td>Basis ortonormal $\mathbf{e}_j$</td><td>$\mathbf{u}_j/\|\mathbf{u}_j\|$</td><td>norm 1, $Q^TQ=I$</td></tr>
<tr><td>Faktor $R$</td><td>$r_{ij}=\langle\mathbf{v}_j,\mathbf{e}_i\rangle$</td><td>segitiga atas, $A=QR$</td></tr>
</tbody></table>` },
  ],
  rangkum: [
    "Hasil kali dalam: simetris, linear, dan positif definit; ia memberi norm dan ortogonalitas pada ruang vektor.",
    "$\\|\\mathbf{v}\\|=\\sqrt{\\langle\\mathbf{v},\\mathbf{v}\\rangle}$ dan $\\cos\\theta=\\dfrac{\\langle\\mathbf{u},\\mathbf{v}\\rangle}{\\|\\mathbf{u}\\|\\|\\mathbf{v}\\|}$.",
    "Cauchy-Schwarz: $|\\langle\\mathbf{u},\\mathbf{v}\\rangle|\\le\\|\\mathbf{u}\\|\\|\\mathbf{v}\\|$.",
    "Ortogonalitas bergantung pada hasil kali dalam yang dipilih (dot biasa, berbobot, integral).",
    "Himpunan ortogonal tanpa vektor nol bebas linear.",
    "Pada basis ortonormal, koordinat $c_i=\\langle\\mathbf{v},\\mathbf{e}_i\\rangle$, tanpa SPL.",
    "$\\operatorname{proj}_{\\mathbf{u}}\\mathbf{v}=\\dfrac{\\langle\\mathbf{v},\\mathbf{u}\\rangle}{\\langle\\mathbf{u},\\mathbf{u}\\rangle}\\mathbf{u}$; sisanya tegak lurus terhadap $\\mathbf{u}$.",
    "Gram-Schmidt: kurangkan proyeksi pada vektor $\\mathbf{u}$ yang sudah ada, bukan pada $\\mathbf{v}$ semula.",
    "Bagi dengan norm untuk memperoleh basis ortonormal.",
    "$A=QR$: $Q$ berkolom ortonormal, $R$ segitiga atas dengan $r_{ij}=\\langle\\mathbf{v}_j,\\mathbf{e}_i\\rangle$."
  ],
  langkah: [
    ["Proses Gram-Schmidt", "<ol><li>Tetapkan $\\mathbf{u}_1=\\mathbf{v}_1$.</li><li>Untuk $j=2,\\dots,k$, hitung koefisien $\\langle\\mathbf{v}_j,\\mathbf{u}_i\\rangle/\\langle\\mathbf{u}_i,\\mathbf{u}_i\\rangle$ untuk setiap $i<j$.</li><li>Kurangkan semua proyeksi itu dari $\\mathbf{v}_j$ untuk memperoleh $\\mathbf{u}_j$.</li><li>Periksa $\\langle\\mathbf{u}_j,\\mathbf{u}_i\\rangle=0$ untuk semua $i<j$.</li><li>Bagi tiap $\\mathbf{u}_j$ dengan normnya untuk memperoleh $\\mathbf{e}_j$.</li></ol>"],
    ["Mencari koordinat terhadap basis ortonormal", "<ol><li>Pastikan basisnya ortonormal (ortogonal dan bernorm 1).</li><li>Hitung $c_i=\\langle\\mathbf{v},\\mathbf{e}_i\\rangle$ untuk setiap $i$.</li><li>Periksa dengan $\\|\\mathbf{v}\\|^2=\\sum c_i^2$.</li></ol>"],
    ["Memproyeksikan vektor ke sub-ruang", "<ol><li>Cari basis sub-ruang, lalu ortogonalkan dengan Gram-Schmidt.</li><li>Hitung $\\operatorname{proj}_{\\mathbf{u}_i}\\mathbf{v}$ untuk tiap $\\mathbf{u}_i$ dan jumlahkan.</li><li>Periksa bahwa sisanya tegak lurus terhadap semua $\\mathbf{u}_i$.</li></ol>"]
  ],
  kesalahan: [
    "Mengurangkan proyeksi pada $\\mathbf{v}_i$ semula. Pakai vektor $\\mathbf{u}_i$ yang sudah ortogonal.",
    "Lupa membagi dengan $\\langle\\mathbf{u},\\mathbf{u}\\rangle$ pada rumus proyeksi; rumus $\\langle\\mathbf{v},\\mathbf{u}\\rangle\\mathbf{u}$ hanya benar jika $\\|\\mathbf{u}\\|=1$.",
    "Menyebut dua vektor ortogonal tanpa menyebut hasil kali dalamnya. Ortogonalitas selalu relatif terhadap hasil kali dalam yang dipakai.",
    "Menganggap ortogonal sama dengan ortonormal. Ortonormal masih perlu normalisasi sampai norm 1.",
    "Memakai rumus koordinat $c_i=\\langle\\mathbf{v},\\mathbf{e}_i\\rangle$ untuk basis yang hanya ortogonal; untuk itu bagi dengan $\\langle\\mathbf{u}_i,\\mathbf{u}_i\\rangle$.",
    "Mengira rumus mirip dot product otomatis hasil kali dalam; periksa positif definit, misalnya $u_1v_1-u_2v_2$ gagal."
  ],
  istilah: [
    ["Hasil kali dalam", "Fungsi simetris, linear, dan positif definit yang memasangkan dua vektor dengan satu bilangan real."],
    ["Norm", "Panjang vektor: akar dari hasil kali dalam vektor dengan dirinya sendiri."],
    ["Ortogonal", "Dua vektor yang hasil kali dalamnya nol."],
    ["Ortonormal", "Himpunan vektor yang saling ortogonal dan masing-masing bernorm 1."],
    ["Proyeksi ortogonal", "Komponen vektor yang searah dengan vektor lain; sisanya tegak lurus."],
    ["Gram-Schmidt", "Prosedur mengubah basis menjadi basis ortogonal dengan mengurangi proyeksi."],
    ["Matriks ortogonal", "Matriks persegi dengan kolom ortonormal, sehingga $Q^{-1}=Q^T$."],
    ["Faktorisasi QR", "Penulisan $A=QR$ dengan $Q$ berkolom ortonormal dan $R$ segitiga atas."]
  ],
};
