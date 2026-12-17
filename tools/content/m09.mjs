import { co, term, widget, labCard, bukti } from "../lib.mjs";
const H = String.raw;
export default {
  janji: "Menemukan arah yang tidak berbelok saat sebuah matriks bekerja, dan memakainya untuk menyederhanakan perhitungan.",
  tujuan: ["Menjelaskan arti nilai dan vektor eigen secara geometri dan aljabar.", "Menyelesaikan persamaan karakteristik untuk matriks 2×2 dan 3×3.", "Menentukan ruang eigen serta membedakan kelipatan aljabar dan geometri.", "Mendiagonalisasi matriks dan memakainya untuk menghitung $A^n$.", "Mengenali kapan matriks tidak dapat didiagonalisasi atau tidak punya nilai eigen real."],
  sections: [
    { id: "vektor-eigen", title: "Vektor eigen", html: H`
<p>Ketika sebuah matriks $A$ bekerja pada bidang, hampir semua vektor ikut berbelok: arahnya berubah, panjangnya berubah, atau keduanya. Namun sering ada beberapa arah istimewa yang tidak berbelok. Vektor pada arah itu hanya memanjang, memendek, atau berbalik, tetapi tetap berada pada garis yang sama melalui titik asal. Arah-arah inilah yang diceritakan oleh vektor eigen, dan faktor perubahan panjangnya adalah nilai eigen.</p>
<p>Mengapa arah istimewa itu penting? Karena pada arah itu matriks yang rumit berperilaku seperti bilangan biasa. Mengalikan dengan $A$ cukup berarti mengalikan dengan satu angka $\lambda$. Bila kita bisa menyatakan semua vektor lewat arah-arah istimewa tersebut, seluruh kerja $A$ menjadi sederhana. Itulah ide diagonalisasi yang akan kita bangun di bagian akhir bab ini.</p>
${co("definisi", "Definisi 9.1", H`<p>Untuk matriks persegi $A$, bilangan $\lambda$ adalah nilai ${term("eigen", "eigen")} bila ada vektor $\mathbf{v}\ne\mathbf{0}$ dengan $A\mathbf{v}=\lambda\mathbf{v}$. Vektor $\mathbf{v}$ disebut vektor eigen untuk $\lambda$.</p>`)}
<h3>Mengapa vektor nol dikecualikan</h3>
<p>Persamaan $A\mathbf{0}=\lambda\mathbf{0}$ selalu benar untuk setiap $\lambda$, sehingga tidak memberi informasi apa pun. Karena itu definisi mensyaratkan $\mathbf{v}\ne\mathbf{0}$. Sebaliknya, nilai eigen boleh bernilai nol: $\lambda=0$ berarti ada vektor tak nol yang dihancurkan oleh $A$, dan itu terjadi tepat ketika $A$ singular. Selain itu, kelipatan tak nol dari vektor eigen juga vektor eigen, sebab $A(c\mathbf{v})=cA\mathbf{v}=\lambda(c\mathbf{v})$. Jadi yang sebenarnya kita cari adalah sebuah garis, bukan satu vektor tertentu.</p>
${co("contoh", "Contoh 9.1", H`<p>Misalkan $A=\begin{pmatrix}2&1\\1&2\end{pmatrix}$.</p>
<p>Ambil $\mathbf{v}=(1,1)$. Maka $A\mathbf{v}=(2\cdot1+1\cdot1,\;1\cdot1+2\cdot1)=(3,3)=3\mathbf{v}$. Jadi $\mathbf{v}$ vektor eigen dengan $\lambda=3$.</p>
<p>Ambil $\mathbf{w}=(1,-1)$. Maka $A\mathbf{w}=(2-1,\;1-2)=(1,-1)=1\cdot\mathbf{w}$. Jadi $\mathbf{w}$ vektor eigen dengan $\lambda=1$.</p>
<p>Ambil $\mathbf{u}=(1,0)$. Maka $A\mathbf{u}=(2,1)$, yang bukan kelipatan $\mathbf{u}$. Jadi $\mathbf{u}$ bukan vektor eigen.</p>`)}
<h3>Cara membaca arti geometrinya</h3>
<p>Pada contoh di atas, matriks $A$ meregangkan bidang tiga kali searah garis $y=x$ dan membiarkan panjang vektor di sepanjang garis $y=-x$. Semua vektor lain, seperti $(1,0)$, adalah campuran dari kedua arah itu, sehingga ikut berbelok. Tanda $\lambda$ juga bercerita: $\lambda>1$ meregang, $0<\lambda<1$ menyusut, $\lambda<0$ membalik arah, dan $\lambda=0$ meratakan arah itu menjadi titik.</p>
${widget("eigen-mini", "Coba sendiri: putar v dan amati Av")}
${labCard("eigen", "Penjelajah Eigen, tahap 1", "Putar $\\mathbf{v}$ pada lingkaran satuan dan cari arah di mana $A\\mathbf{v}$ sejajar $\\mathbf{v}$.", "?A=2,1;1,2&tahap=1")}` },

    { id: "persamaan-karakteristik", title: "Persamaan karakteristik", html: H`
<p>Menebak vektor eigen seperti pada Contoh 9.1 tidak akan berhasil untuk matriks sembarang. Kita butuh prosedur pasti. Langkah kuncinya: pindahkan semua ke satu ruas. $A\mathbf{v}=\lambda\mathbf{v}$ ekuivalen dengan $A\mathbf{v}-\lambda I\mathbf{v}=\mathbf{0}$, yaitu $(A-\lambda I)\mathbf{v}=\mathbf{0}$. Kita memakai $I$ agar kedua suku sama-sama matriks. Persamaan ini adalah sistem homogen, dan kita menginginkan solusi tak nol. Dari Modul 3 dan 6 kita tahu sistem homogen mempunyai solusi tak nol tepat ketika matriks koefisiennya singular, yaitu ketika determinannya nol.</p>
${co("teorema", "Teorema 9.1", H`<p>$\lambda$ adalah nilai eigen $A$ jika dan hanya jika $\det(A-\lambda I)=0$. Untuk $2\times2$: $\lambda^2-\operatorname{tr}(A)\,\lambda+\det A=0$.</p>`)}
<p>Ruas kiri $\det(A-\lambda I)$ adalah polinomial berderajat $n$ dalam $\lambda$ yang disebut polinomial karakteristik. Nilai eigen adalah akar-akarnya. Sebuah matriks $n\times n$ paling banyak memiliki $n$ nilai eigen yang berbeda. Rumus khusus $2\times2$ memanfaatkan fakta bahwa $\det\begin{pmatrix}a-\lambda&b\\c&d-\lambda\end{pmatrix}=(a-\lambda)(d-\lambda)-bc=\lambda^2-(a+d)\lambda+(ad-bc)$.</p>
${bukti("Bukti rumus 2×2 dan hubungan jumlah/hasil kali", H`<p>Dari penjabaran di atas, $\det(A-\lambda I)=\lambda^2-\operatorname{tr}(A)\lambda+\det A$. Bila akar-akarnya $\lambda_1,\lambda_2$, maka polinomial itu sama dengan $(\lambda-\lambda_1)(\lambda-\lambda_2)=\lambda^2-(\lambda_1+\lambda_2)\lambda+\lambda_1\lambda_2$. Membandingkan koefisien memberi $\lambda_1+\lambda_2=\operatorname{tr}A$ dan $\lambda_1\lambda_2=\det A$. Fakta ini berguna sebagai pemeriksaan cepat: jumlah nilai eigen harus sama dengan jejak, dan hasil kalinya sama dengan determinan.</p>`)}
<h3>Prosedur untuk 2×2</h3>
<p>Hitung jejak dan determinan, tulis persamaan kuadrat, lalu faktorkan atau pakai rumus abc. Tiga kemungkinan muncul: dua akar real berbeda, satu akar real ganda, atau sepasang akar kompleks sekawan. Kasus pertama adalah yang paling nyaman. Kasus kedua menuntut pemeriksaan lebih lanjut pada ruang eigen. Kasus ketiga berarti tidak ada arah real yang tetap.</p>
${co("contoh", "Contoh 9.2", H`<p>Cari nilai eigen $A=\begin{pmatrix}4&1\\2&3\end{pmatrix}$.</p>
<p>$\operatorname{tr}A=4+3=7$ dan $\det A=4\cdot3-1\cdot2=10$. Persamaannya $\lambda^2-7\lambda+10=0$, yaitu $(\lambda-5)(\lambda-2)=0$. Jadi $\lambda=5$ atau $\lambda=2$.</p>
<p>Pemeriksaan: $5+2=7=\operatorname{tr}A$ dan $5\cdot2=10=\det A$.</p>`)}
${co("contoh", "Contoh 9.3 (tanpa nilai eigen real)", H`<p>Rotasi $90^\circ$: $A=\begin{pmatrix}0&-1\\1&0\end{pmatrix}$ memiliki $\operatorname{tr}A=0$ dan $\det A=1$, sehingga $\lambda^2+1=0$ dan tidak ada akar real. Akar kompleksnya $\lambda=\pm i$. Secara geometri masuk akal: tidak ada garis di bidang yang tetap pada dirinya setelah diputar $90^\circ$.</p>`)}
${co("contoh", "Contoh 9.4 (matriks 3×3 segitiga)", H`<p>Cari nilai eigen $A=\begin{pmatrix}2&1&0\\0&3&4\\0&0&5\end{pmatrix}$.</p>
<p>$A-\lambda I$ juga segitiga atas, sehingga determinannya adalah hasil kali diagonal: $(2-\lambda)(3-\lambda)(5-\lambda)=0$. Nilai eigennya $2,3,5$, yaitu persis entri diagonal. Hasil ini berlaku untuk setiap matriks segitiga.</p>
<p>Pemeriksaan: $2+3+5=10=\operatorname{tr}A$ dan $2\cdot3\cdot5=30=\det A$.</p>`)}
${co("contoh", "Contoh 9.5 (matriks 3×3 simetrik)", H`<p>Cari nilai eigen $A=\begin{pmatrix}2&0&0\\0&3&4\\0&4&9\end{pmatrix}$.</p>
<p>Ekspansi kofaktor sepanjang baris 1: $\det(A-\lambda I)=(2-\lambda)\det\begin{pmatrix}3-\lambda&4\\4&9-\lambda\end{pmatrix}=(2-\lambda)\bigl[(3-\lambda)(9-\lambda)-16\bigr]$.</p>
<p>Isi kurung siku: $27-12\lambda+\lambda^2-16=\lambda^2-12\lambda+11=(\lambda-1)(\lambda-11)$. Jadi nilai eigennya $2,\,1,\,11$.</p>
<p>Pemeriksaan: jumlahnya $14=2+3+9$ dan hasil kalinya $22=\det A=2\cdot(27-16)$.</p>`)}
${co("awas", "Perhatikan", H`<p>Jangan menghitung $\det(A-\lambda I)$ dengan hanya mengurangi $\lambda$ dari satu entri. Pengurangan terjadi pada <em>semua</em> entri diagonal. Mengurangi $\lambda$ dari seluruh matriks (termasuk entri di luar diagonal) juga keliru.</p>`)}
<p>Satu pengamatan terakhir: $\lambda=0$ adalah nilai eigen tepat ketika $\det A=0$. Jadi matriks punya invers jika dan hanya jika nol bukan nilai eigennya. Teorema invers dari Modul 3 dan teori eigen dengan demikian bertemu di sini.</p>
${labCard("eigen", "Penjelajah Eigen, tahap 4", "Geser $\\lambda$ dan lihat $\\det(A-\\lambda I)$ menjadi nol tepat di nilai eigen.", "?A=4,1;2,3&tahap=4")}` },

    { id: "ruang-eigen", title: "Ruang eigen", html: H`
<p>Setelah nilai eigen ditemukan, langkah berikutnya adalah mencari vektor eigennya. Untuk setiap nilai eigen $\lambda$ kita menyelesaikan sistem homogen $(A-\lambda I)\mathbf{v}=\mathbf{0}$. Karena $A-\lambda I$ sengaja dibuat singular, sistem ini pasti memiliki solusi tak nol, jadi selalu ada paling sedikit satu variabel bebas. Semua solusinya, ditambah vektor nol, membentuk subruang yang kita sebut ruang eigen.</p>
${co("definisi", "Definisi 9.2", H`<p>Ruang eigen untuk $\lambda$ adalah $E_\lambda=\operatorname{Null}(A-\lambda I)$. Dimensinya disebut kelipatan geometri $\lambda$. Kelipatan aljabar $\lambda$ adalah banyaknya $\lambda$ sebagai akar polinomial karakteristik.</p>`)}
<p>Dua kelipatan ini tidak selalu sama. Selalu berlaku kelipatan geometri $\le$ kelipatan aljabar, dan ketimpangan di antara keduanya adalah penyebab sebuah matriks gagal didiagonalisasi, seperti yang akan terlihat di bagian berikutnya.</p>
<h3>Langkah mencari vektor eigen</h3>
<p>Untuk tiap nilai eigen, bentuk $A-\lambda I$, reduksi dengan OBE (Modul 2), lalu tulis solusi umum dalam variabel bebas. Vektor-vektor pembentuk solusi umum itu adalah basis ruang eigen. Karena baris matriks $A-\lambda I$ sudah tergantung satu sama lain, hasil reduksi pasti punya baris nol; jika tidak, hitungan nilai eigen sebelumnya salah.</p>
${co("contoh", "Contoh 9.6", H`<p>Cari ruang eigen untuk $A=\begin{pmatrix}4&1\\2&3\end{pmatrix}$ (nilai eigen $5$ dan $2$, dari Contoh 9.2).</p>
<p>Untuk $\lambda=5$: $A-5I=\begin{pmatrix}-1&1\\2&-2\end{pmatrix}$. Baris kedua adalah $-2$ kali baris pertama, jadi persamaannya satu: $-x+y=0$, yaitu $y=x$. Maka $E_5$ dibangun oleh $(1,1)$.</p>
<p>Untuk $\lambda=2$: $A-2I=\begin{pmatrix}2&1\\2&1\end{pmatrix}$ memberi $2x+y=0$, yaitu $y=-2x$. Maka $E_2$ dibangun oleh $(1,-2)$.</p>
<p>Pemeriksaan: $A(1,1)=(5,5)=5(1,1)$ dan $A(1,-2)=(4-2,\,2-6)=(2,-4)=2(1,-2)$.</p>`)}
${co("contoh", "Contoh 9.7 (3×3 dengan tiga nilai eigen berbeda)", H`<p>Untuk $A=\begin{pmatrix}2&0&0\\0&3&4\\0&4&9\end{pmatrix}$ dengan nilai eigen $2,1,11$ (Contoh 9.5).</p>
<p>$\lambda=2$: $A-2I=\begin{pmatrix}0&0&0\\0&1&4\\0&4&7\end{pmatrix}$. Dari baris 2 dan 3: $y+4z=0$ dan $4y+7z=0$, yang hanya dipenuhi $y=z=0$. Variabel bebas $x$, sehingga basisnya $(1,0,0)$.</p>
<p>$\lambda=1$: $A-I=\begin{pmatrix}1&0&0\\0&2&4\\0&4&8\end{pmatrix}$ memberi $x=0$ dan $y=-2z$. Basisnya $(0,-2,1)$.</p>
<p>$\lambda=11$: $A-11I=\begin{pmatrix}-9&0&0\\0&-8&4\\0&4&-2\end{pmatrix}$ memberi $x=0$ dan $z=2y$. Basisnya $(0,1,2)$.</p>
<p>Pemeriksaan: $A(0,1,2)=(0,\,3+8,\,4+18)=(0,11,22)=11(0,1,2)$.</p>`)}
<h3>Ruang eigen bukan sekadar satu garis</h3>
<p>Bila variabel bebasnya lebih dari satu, ruang eigen berupa bidang atau lebih. Contoh paling sederhana: matriks identitas $I_2$ hanya punya $\lambda=1$, tetapi $I-1\cdot I=0$ sehingga setiap vektor adalah vektor eigen dan $E_1=\mathbb{R}^2$ berdimensi $2$. Di sini kelipatan geometri sama dengan kelipatan aljabar, yaitu $2$.</p>
${co("awas", "Perhatikan", H`<p>Vektor eigen untuk nilai eigen yang <em>berbeda</em> memang bebas linear. Namun jangan menjumlahkan vektor eigen dari dua nilai eigen berbeda dan berharap hasilnya vektor eigen. $A(\mathbf{v}_1+\mathbf{v}_2)=\lambda_1\mathbf{v}_1+\lambda_2\mathbf{v}_2$ bukan kelipatan $\mathbf{v}_1+\mathbf{v}_2$ bila $\lambda_1\ne\lambda_2$.</p>`)}` },

    { id: "diagonalisasi", title: "Diagonalisasi", html: H`
<p>Sekarang kita memakai vektor eigen sebagai kerangka kerja. Misalkan $A$ ($2\times2$) memiliki dua vektor eigen bebas linear $\mathbf{v}_1,\mathbf{v}_2$ dengan nilai eigen $\lambda_1,\lambda_2$. Susun keduanya sebagai kolom $P=[\mathbf{v}_1\ \mathbf{v}_2]$. Maka $AP=[A\mathbf{v}_1\ A\mathbf{v}_2]=[\lambda_1\mathbf{v}_1\ \lambda_2\mathbf{v}_2]=PD$, dengan $D=\operatorname{diag}(\lambda_1,\lambda_2)$. Karena kolom $P$ bebas linear, $P$ punya invers, sehingga $A=PDP^{-1}$.</p>
${co("definisi", "Definisi 9.3", H`<p>${term("diagonalisasi", "Matriks $A$ dapat didiagonalisasi")} bila ada $P$ yang memiliki invers dan $D$ diagonal dengan $A=PDP^{-1}$. Kolom $P$ adalah vektor eigen dan diagonal $D$ adalah nilai eigen yang bersesuaian.</p>`)}
<p>Makna rumus ini: $P^{-1}$ mengubah koordinat standar menjadi koordinat pada basis vektor eigen, $D$ meregangkan setiap sumbu baru dengan faktor $\lambda_i$, lalu $P$ mengembalikan ke koordinat semula. Dalam koordinat yang tepat, $A$ hanyalah peregangan sepanjang sumbu, tidak ada putaran atau geseran sama sekali.</p>
${co("teorema", "Teorema 9.2", H`<p>$A$ ($n\times n$) dapat didiagonalisasi jika dan hanya jika $A$ memiliki $n$ vektor eigen yang bebas linear. Nilai eigen yang berbeda selalu memberi vektor eigen yang bebas linear. Akibatnya, matriks dengan $n$ nilai eigen berbeda pasti dapat didiagonalisasi.</p>`)}
${bukti("Bukti: vektor eigen untuk dua nilai eigen berbeda bebas linear", H`<p>Misalkan $A\mathbf{v}_1=\lambda_1\mathbf{v}_1$ dan $A\mathbf{v}_2=\lambda_2\mathbf{v}_2$ dengan $\lambda_1\ne\lambda_2$ dan kedua vektor tak nol. Andaikan $c_1\mathbf{v}_1+c_2\mathbf{v}_2=\mathbf{0}$. Kalikan dengan $A$: $c_1\lambda_1\mathbf{v}_1+c_2\lambda_2\mathbf{v}_2=\mathbf{0}$. Kalikan persamaan pertama dengan $\lambda_2$ lalu kurangkan: $c_1(\lambda_1-\lambda_2)\mathbf{v}_1=\mathbf{0}$. Karena $\lambda_1\ne\lambda_2$ dan $\mathbf{v}_1\ne\mathbf{0}$, diperoleh $c_1=0$. Lalu persamaan pertama menjadi $c_2\mathbf{v}_2=\mathbf{0}$, jadi $c_2=0$. Kedua vektor bebas linear. Untuk $n$ nilai eigen berbeda, argumen yang sama diulang dengan induksi.</p>`)}
${co("contoh", "Contoh 9.8", H`<p>Diagonalisasi $A=\begin{pmatrix}2&1\\1&2\end{pmatrix}$.</p>
<p>$\operatorname{tr}A=4$, $\det A=3$, sehingga $\lambda^2-4\lambda+3=(\lambda-3)(\lambda-1)=0$ dan $\lambda_1=3$, $\lambda_2=1$. Vektor eigennya $(1,1)$ dan $(1,-1)$ (Contoh 9.1).</p>
<p>$P=\begin{pmatrix}1&1\\1&-1\end{pmatrix}$ dan $D=\begin{pmatrix}3&0\\0&1\end{pmatrix}$. Urutan kolom $P$ harus sama dengan urutan entri $D$.</p>`)}
${co("contoh", "Contoh 9.9 (mengecek $AP=PD$)", H`<p>Untuk $A=\begin{pmatrix}4&1\\2&3\end{pmatrix}$, ambil $P=\begin{pmatrix}1&1\\1&-2\end{pmatrix}$ dan $D=\begin{pmatrix}5&0\\0&2\end{pmatrix}$.</p>
<p>$AP=\begin{pmatrix}4+1&4-2\\2+3&2-6\end{pmatrix}=\begin{pmatrix}5&2\\5&-4\end{pmatrix}$ dan $PD=\begin{pmatrix}5&2\\5&-4\end{pmatrix}$. Keduanya sama, sehingga $A=PDP^{-1}$ dengan $P^{-1}=\tfrac13\begin{pmatrix}2&1\\1&-1\end{pmatrix}$.</p>`)}
<h3>Kapan diagonalisasi gagal</h3>
<p>Kegagalan terjadi ketika sebuah nilai eigen ganda tidak mendapat cukup vektor eigen: kelipatan geometrinya lebih kecil dari kelipatan aljabarnya. Hasilnya, jumlah vektor eigen bebas kurang dari $n$ dan $P$ tidak dapat dibentuk. Kegagalan lain, yang berbeda sifatnya, adalah nilai eigen kompleks: matriks rotasi tidak dapat didiagonalisasi atas bilangan real, walaupun atas bilangan kompleks bisa.</p>
${co("awas", "Perhatikan: tidak semua matriks dapat didiagonalisasi", H`<p>$A=\begin{pmatrix}1&1\\0&1\end{pmatrix}$ memiliki $\lambda=1$ ganda (kelipatan aljabar $2$), tetapi $A-I=\begin{pmatrix}0&1\\0&0\end{pmatrix}$ hanya memberi satu arah, yaitu $(1,0)$ (kelipatan geometri $1$). Hanya ada satu vektor eigen bebas, kurang dari $n=2$.</p>`)}
<table>
<thead><tr><th>Keadaan</th><th>Dapat didiagonalisasi?</th></tr></thead>
<tbody>
<tr><td>$n$ nilai eigen real berbeda</td><td>Ya, selalu</td></tr>
<tr><td>Ada nilai eigen ganda, kelipatan geometri = aljabar untuk semuanya</td><td>Ya</td></tr>
<tr><td>Ada nilai eigen ganda dengan kelipatan geometri lebih kecil</td><td>Tidak</td></tr>
<tr><td>Ada nilai eigen kompleks (bila hanya boleh real)</td><td>Tidak atas bilangan real</td></tr>
<tr><td>Matriks simetrik real</td><td>Ya, selalu (teorema spektral)</td></tr>
</tbody>
</table>` },

    { id: "pangkat", title: "Pangkat matriks", html: H`
<p>Kegunaan terbesar diagonalisasi adalah menghitung pangkat tinggi. Menghitung $A^{50}$ dengan perkalian berulang sangatlah melelahkan, sedangkan memangkatkan matriks diagonal hanyalah memangkatkan setiap entri diagonalnya. Faktor $P$ dan $P^{-1}$ di antara pangkat saling meniadakan.</p>
${co("teorema", "Teorema 9.3", H`<p>Jika $A=PDP^{-1}$, maka $A^n=PD^nP^{-1}$, dan $D^n$ cukup memangkatkan entri diagonalnya.</p>`)}
${bukti("Bukti Teorema 9.3", H`<p>$A^2=PDP^{-1}\cdot PDP^{-1}=PD(P^{-1}P)DP^{-1}=PD^2P^{-1}$. Secara induktif, bila $A^k=PD^kP^{-1}$, maka $A^{k+1}=A^kA=PD^kP^{-1}PDP^{-1}=PD^{k+1}P^{-1}$. Setiap $P^{-1}P$ di tengah menjadi $I$.</p>`)}
${co("contoh", "Contoh 9.10", H`<p>Untuk $A=\begin{pmatrix}2&1\\1&2\end{pmatrix}$ dengan $P=\begin{pmatrix}1&1\\1&-1\end{pmatrix}$ dan $D=\operatorname{diag}(3,1)$, kita memiliki $P^{-1}=\tfrac12\begin{pmatrix}1&1\\1&-1\end{pmatrix}$. Maka
$$A^n=P\begin{pmatrix}3^n&0\\0&1\end{pmatrix}P^{-1}=\tfrac12\begin{pmatrix}3^n+1&3^n-1\\3^n-1&3^n+1\end{pmatrix}.$$
Untuk $n=2$: $\tfrac12\begin{pmatrix}10&8\\8&10\end{pmatrix}=\begin{pmatrix}5&4\\4&5\end{pmatrix}$, sama dengan $A\cdot A$ yang dihitung langsung.</p>`)}
${co("contoh", "Contoh 9.11 (rumus umum untuk matriks lain)", H`<p>Untuk $A=\begin{pmatrix}4&1\\2&3\end{pmatrix}$ dengan $P,D$ dari Contoh 9.9: 
$$A^n=\tfrac13\begin{pmatrix}2\cdot5^n+2^n&5^n-2^n\\2\cdot5^n-2\cdot2^n&5^n+2\cdot2^n\end{pmatrix}.$$
Untuk $n=3$: $\tfrac13\begin{pmatrix}250+8&125-8\\250-16&125+16\end{pmatrix}=\begin{pmatrix}86&39\\78&47\end{pmatrix}$. Perkalian langsung $A^3$ memberi hasil yang sama.</p>`)}
${co("contoh", "Contoh 9.12 (bilangan Fibonacci)", H`<p>Matriks $F=\begin{pmatrix}1&1\\1&0\end{pmatrix}$ memenuhi $F^n=\begin{pmatrix}F_{n+1}&F_n\\F_n&F_{n-1}\end{pmatrix}$ dengan $F_n$ bilangan Fibonacci ($1,1,2,3,5,8,\dots$). Contoh: $F^5=\begin{pmatrix}8&5\\5&3\end{pmatrix}$ dan $F^{10}=\begin{pmatrix}89&55\\55&34\end{pmatrix}$, jadi $F_{10}=55$.</p>
<p>Polinom karakteristiknya $\lambda^2-\lambda-1=0$ dengan akar $\varphi=\tfrac{1+\sqrt5}{2}$ dan $\tfrac{1-\sqrt5}{2}$. Nilai eigen terbesar $\varphi\approx1{,}618$ menjelaskan mengapa rasio Fibonacci berurutan mendekati bilangan emas.</p>`)}
<h3>Perilaku jangka panjang</h3>
<p>Ketika $n$ besar, suku dengan $|\lambda|$ terbesar mendominasi $D^n$. Itu sebabnya, bila $A$ diterapkan berulang kali pada vektor sembarang, arah hasilnya mendekati arah vektor eigen untuk nilai eigen terbesar (nilai eigen dominan). Pengamatan ini mendasari banyak metode: rantai Markov, model populasi, dan algoritma peringkat halaman web. Syaratnya, vektor awal memiliki komponen pada arah dominan itu.</p>
<h3>Beberapa fakta yang berguna</h3>
<p>Dari $A=PDP^{-1}$ kita memperoleh $A^{-1}=PD^{-1}P^{-1}$ bila $A$ punya invers, sehingga nilai eigen $A^{-1}$ adalah kebalikan nilai eigen $A$. Misalnya, $A=\begin{pmatrix}2&1\\1&2\end{pmatrix}$ memiliki nilai eigen $3,1$, sehingga $A^{-1}$ memiliki nilai eigen $\tfrac13,1$. Selain itu, menambah kelipatan identitas menggeser nilai eigen: $A+5I$ memiliki nilai eigen $8,6$ dengan vektor eigen yang sama, dan $A+5I=\begin{pmatrix}7&1\\1&7\end{pmatrix}$.</p>
<table>
<thead><tr><th>Matriks</th><th>Nilai eigen</th></tr></thead>
<tbody>
<tr><td>$A$</td><td>$\lambda_i$</td></tr>
<tr><td>$A^n$</td><td>$\lambda_i^n$</td></tr>
<tr><td>$A^{-1}$</td><td>$1/\lambda_i$</td></tr>
<tr><td>$A+cI$</td><td>$\lambda_i+c$</td></tr>
<tr><td>$kA$</td><td>$k\lambda_i$</td></tr>
<tr><td>$A^T$</td><td>$\lambda_i$ (sama dengan $A$)</td></tr>
</tbody>
</table>
${labCard("eigen", "Penjelajah Eigen, tahap 6", "Terapkan $A$ berulang kali dan amati arah vektor mendekati vektor eigen dominan.", "?A=2,1;1,2&tahap=6")}` },
  ],
  rangkum: [
    "$A\\mathbf{v}=\\lambda\\mathbf{v}$ dengan $\\mathbf{v}\\ne\\mathbf{0}$: vektor eigen mempertahankan arahnya, dan $\\lambda$ adalah faktor regangannya.",
    "Nilai eigen adalah akar $\\det(A-\\lambda I)=0$; untuk 2×2, $\\lambda^2-\\operatorname{tr}A\\,\\lambda+\\det A=0$.",
    "Jumlah nilai eigen sama dengan $\\operatorname{tr}A$ dan hasil kalinya sama dengan $\\det A$ (pemeriksaan cepat).",
    "Nilai eigen matriks segitiga adalah entri diagonalnya; $\\lambda=0$ adalah nilai eigen tepat ketika $A$ singular.",
    "Ruang eigen $E_\\lambda=\\operatorname{Null}(A-\\lambda I)$; kelipatan geometri $\\le$ kelipatan aljabar.",
    "Vektor eigen untuk nilai eigen yang berbeda selalu bebas linear.",
    "Dapat didiagonalisasi $\\iff$ ada $n$ vektor eigen bebas linear; kolom $P$ dan entri $D$ harus berurutan sama.",
    "$A=PDP^{-1}\\Rightarrow A^n=PD^nP^{-1}$, dengan $D^n$ memangkatkan entri diagonal.",
    "Nilai eigen $A^{-1}$ adalah $1/\\lambda$; nilai eigen $A+cI$ adalah $\\lambda+c$.",
    "Tidak semua matriks punya nilai eigen real (rotasi), dan tidak semua dapat didiagonalisasi (geseran $\\begin{pmatrix}1&1\\\\0&1\\end{pmatrix}$).",
  ],
  langkah: [
    ["Mencari nilai dan vektor eigen", "<ol><li>Hitung polinomial karakteristik $\\det(A-\\lambda I)$ (untuk 2×2: $\\lambda^2-\\operatorname{tr}A\\,\\lambda+\\det A$).</li><li>Selesaikan $\\det(A-\\lambda I)=0$ untuk memperoleh semua $\\lambda$.</li><li>Periksa: jumlah akar $=\\operatorname{tr}A$ dan hasil kali $=\\det A$.</li><li>Untuk tiap $\\lambda$, reduksi $A-\\lambda I$ dengan OBE dan selesaikan $(A-\\lambda I)\\mathbf{v}=\\mathbf{0}$.</li><li>Tulis basis ruang eigen, lalu periksa $A\\mathbf{v}=\\lambda\\mathbf{v}$.</li></ol>"],
    ["Mendiagonalisasi matriks", "<ol><li>Cari semua nilai eigen dan basis tiap ruang eigen.</li><li>Hitung banyak vektor eigen bebas; bila kurang dari $n$, matriks tidak dapat didiagonalisasi.</li><li>Susun vektor eigen sebagai kolom $P$ dan nilai eigen sebagai diagonal $D$ dengan urutan yang sama.</li><li>Periksa $AP=PD$.</li><li>Tuliskan $A=PDP^{-1}$.</li></ol>"],
    ["Menghitung $A^n$", "<ol><li>Diagonalisasi $A=PDP^{-1}$.</li><li>Hitung $D^n$ dengan memangkatkan setiap entri diagonal.</li><li>Hitung $P^{-1}$.</li><li>Kalikan $PD^nP^{-1}$.</li><li>Uji dengan $n=1$ (harus kembali ke $A$) dan $n=2$ (bandingkan dengan $A\\cdot A$).</li></ol>"],
  ],
  kesalahan: [
    "Menghitung $\\det(A-\\lambda I)$ dengan mengurangi $\\lambda$ hanya dari satu entri; kurangi dari semua entri diagonal.",
    "Memilih $\\mathbf{v}=\\mathbf{0}$ sebagai vektor eigen; vektor eigen harus tak nol. Basis ruang eigen tidak boleh memuat nol.",
    "Menukar urutan kolom $P$ tanpa menukar entri diagonal $D$ yang bersesuaian, sehingga $A\\ne PDP^{-1}$. Selalu cek $AP=PD$.",
    "Menyimpulkan matriks dengan nilai eigen ganda pasti tidak dapat didiagonalisasi (atau pasti dapat). Periksa banyak vektor eigen bebas di tiap ruang eigen.",
    "Mengira nilai eigen $A+B$ sama dengan jumlah nilai eigen $A$ dan $B$; itu tidak berlaku secara umum.",
    "Menghitung $A^n$ dengan memangkatkan setiap entri $A$ (bukan entri $D$); pemangkatan entri hanya benar untuk matriks diagonal.",
  ],
  istilah: [
    ["Nilai eigen", "Bilangan $\\lambda$ yang memenuhi $A\\mathbf{v}=\\lambda\\mathbf{v}$ untuk suatu vektor $\\mathbf{v}\\ne\\mathbf{0}$."],
    ["Vektor eigen", "Vektor tak nol yang arahnya dipertahankan oleh $A$, hanya diskalakan oleh $\\lambda$."],
    ["Persamaan karakteristik", "Persamaan $\\det(A-\\lambda I)=0$ yang akar-akarnya adalah nilai eigen."],
    ["Ruang eigen", "Himpunan semua vektor eigen untuk satu $\\lambda$ ditambah vektor nol, yaitu $\\operatorname{Null}(A-\\lambda I)$."],
    ["Kelipatan aljabar", "Banyaknya kemunculan $\\lambda$ sebagai akar polinomial karakteristik."],
    ["Kelipatan geometri", "Dimensi ruang eigen untuk $\\lambda$."],
    ["Diagonalisasi", "Penulisan $A=PDP^{-1}$ dengan $D$ diagonal berisi nilai eigen dan $P$ berisi vektor eigen."],
    ["Nilai eigen dominan", "Nilai eigen dengan nilai mutlak terbesar; ia menentukan perilaku $A^n$ untuk $n$ besar."],
  ],
};
