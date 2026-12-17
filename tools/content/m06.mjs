import { co, bukti, term, widget, labCard } from "../lib.mjs";
const H = String.raw;
export default {
  janji: "Memetakan semua tempat yang bisa dicapai sebuah matriks, dan menghitung berapa banyak arah yang benar-benar baru.",
  tujuan: ["Menentukan basis ruang kolom, ruang baris, dan ruang nol.", "Menghitung rank dan nulitas.", "Memakai teorema rank-nulitas.", "Menghubungkan rank dengan keberadaan solusi SPL."],
  sections: [
    { id: "ruang-kolom", title: "Ruang kolom", html: H`
<p>Setiap matriks $A$ berukuran $m\times n$ dapat dilihat sebagai mesin: masukkan $\mathbf{x}\in\mathbb{R}^n$, keluarkan $A\mathbf{x}\in\mathbb{R}^m$. Pertanyaan alami tentang sebuah mesin adalah: keluaran apa saja yang mungkin? Ternyata $A\mathbf{x}=x_1\mathbf{a}_1+\cdots+x_n\mathbf{a}_n$, yaitu kombinasi linear kolom-kolom $A$. Jadi semua keluaran yang mungkin adalah semua kombinasi linear kolomnya.</p>
<p>Himpunan itu disebut ruang kolom. Ia adalah "semua tempat yang bisa dicapai". Kolom yang bisa dibentuk dari kolom lain tidak menambah tempat baru, sehingga ukuran sebenarnya dari ruang kolom ditentukan oleh jumlah kolom yang benar-benar bebas linear.</p>
${co("definisi", "Definisi 6.1", H`<p>Ruang kolom $\operatorname{Col}(A)$ adalah ${term("span", "span")} kolom-kolom $A$. ${term("rank", "Rank")} $A$ adalah dimensinya. Basis $\operatorname{Col}(A)$ diperoleh dari kolom-kolom <em>asli</em> $A$ pada posisi kolom pivot bentuk eselon.</p>`)}
<h3>Cara menemukan basis</h3>
<p>Kita mereduksi $A$ menjadi bentuk eselon (atau RREF), lalu melihat kolom mana yang berisi pivot. Kolom tanpa pivot adalah kombinasi linear kolom pivot sebelumnya, sehingga dapat dibuang. Kolom pivot itu sendiri bebas linear. Perhatikan: kita mengambil kolom pivot dari matriks <em>asli</em>, bukan dari bentuk eselon.</p>
${co("contoh", "Contoh 6.1", H`<p>Misalkan $A=\begin{pmatrix}1&2&0&1\\2&4&1&4\\3&6&1&5\end{pmatrix}$. Tentukan rank dan basis ruang kolomnya.</p>
<p>Dengan OBE: $R_2\leftarrow R_2-2R_1$ memberi $(0,0,1,2)$; $R_3\leftarrow R_3-3R_1$ memberi $(0,0,1,2)$; $R_3\leftarrow R_3-R_2$ memberi baris nol. RREF-nya $\begin{pmatrix}1&2&0&1\\0&0&1&2\\0&0&0&0\end{pmatrix}$.</p>
<p>Pivot di kolom 1 dan 3, jadi $\operatorname{rank}A=2$ dan basis ruang kolomnya adalah kolom 1 dan 3 dari $A$ yang <em>asli</em>: $(1,2,3)$ dan $(0,1,1)$.</p>`)}
<p>Kolom 2 dan 4 tidak menambah apa-apa. Dari RREF kita membaca hubungannya: kolom 2 $=2\times$ kolom 1, dan kolom 4 $=$ kolom 1 $+\,2\times$ kolom 3. Memang $(1,2,3)+2(0,1,1)=(1,4,5)$, sama dengan kolom 4 pada $A$. Kolom 2 pun benar: $2(1,2,3)=(2,4,6)$.</p>
${co("contoh", "Contoh 6.2", H`<p>Tentukan rank dan hubungan antar-kolom pada $B=\begin{pmatrix}1&0&2\\0&1&-1\\1&1&1\end{pmatrix}$.</p>
<p>$R_3\leftarrow R_3-R_1$ memberi $(0,1,-1)$; $R_3\leftarrow R_3-R_2$ memberi baris nol. RREF: $\begin{pmatrix}1&0&2\\0&1&-1\\0&0&0\end{pmatrix}$. Pivot di kolom 1 dan 2, jadi $\operatorname{rank}B=2$ dan basis ruang kolomnya $(1,0,1)$, $(0,1,1)$.</p>
<p>Kolom 3 $=2\times$ kolom 1 $-$ kolom 2: $(2,0,2)-(0,1,1)=(2,-1,1)$. Cocok.</p>`)}
${co("awas", "Perhatikan", "<p>Basis ruang kolom diambil dari kolom $A$ semula, bukan dari kolom bentuk eselon. OBE mempertahankan hubungan antar-kolom, tetapi mengubah isi kolomnya.</p>")}
<p>Ada cara lain yang kadang lebih nyaman: karena ruang kolom $A$ adalah ruang baris $A^T$, kita dapat mentranspos $A$, mereduksi, dan mengambil baris tak nol. Untuk $A$ pada Contoh 6.1, RREF dari $A^T$ memiliki baris tak nol $(1,0,1)$ dan $(0,1,1)$. Ini basis yang berbeda untuk ruang yang sama; keduanya merentang bidang yang sama dalam $\mathbb{R}^3$, dan memang $(1,2,3)=(1,0,1)+2(0,1,1)$.</p>
${widget("rank-pivot", "Coba sendiri: rank dan kolom pivot")}` },
    { id: "ruang-baris", title: "Ruang baris", html: H`
<p>Matriks juga dapat dibaca per baris. Setiap baris adalah satu persamaan pada sistem $A\mathbf{x}=\mathbf{0}$, dan ruang baris adalah semua kombinasi linear dari persamaan-persamaan itu. Operasi baris elementer sebenarnya hanyalah membentuk kombinasi linear baris, sehingga ia tidak akan membawa kita keluar dari ruang baris.</p>
${co("definisi", "Definisi 6.2", H`<p>Ruang baris $\operatorname{Row}(A)$ adalah span baris-baris $A$. OBE tidak mengubah ruang baris, jadi baris tak nol pada bentuk eselon (mana pun) adalah basisnya. Rank baris sama dengan rank kolom: $\operatorname{rank}A=\operatorname{rank}A^T$.</p>`)}
${bukti("Bukti: OBE tidak mengubah ruang baris", H`<p>Menukar dua baris hanya mengurutkan ulang himpunan pembangun. Mengalikan sebuah baris dengan $k\ne0$ menghasilkan span yang sama karena baris lama dapat dipulihkan dengan mengalikan $1/k$. Menambahkan $k\times$ baris $i$ ke baris $j$ menghasilkan baris yang masih berada di span semula, dan operasi kebalikannya (mengurangkan) memulihkan baris lama. Jadi span sebelum dan sesudah OBE saling memuat, dan keduanya sama.</p>`)}
<p>Baris tak nol pada bentuk eselon bebas linear: masing-masing memiliki pivot di kolom yang tidak dimiliki baris lain, sehingga tidak ada yang dapat dibentuk dari yang lain. Banyaknya baris tak nol sama dengan banyaknya pivot. Di sisi lain, banyak kolom pivot juga sama dengan banyak pivot. Itulah alasan sederhana mengapa rank baris dan rank kolom selalu sama, walaupun kedua ruang itu hidup di ruang yang berbeda ($\mathbb{R}^n$ dan $\mathbb{R}^m$).</p>
${co("contoh", "Contoh 6.3", H`<p>Tentukan basis ruang baris $A$ pada Contoh 6.1.</p>
<p>Dari RREF Contoh 6.1, baris tak nolnya adalah $(1,2,0,1)$ dan $(0,0,1,2)$. Banyaknya sama dengan rank, yaitu 2.</p>`)}
${co("contoh", "Contoh 6.4", H`<p>Basis ruang baris dan ruang kolom untuk $C=\begin{pmatrix}1&1&1\\1&2&3\end{pmatrix}$.</p>
<p>$R_2\leftarrow R_2-R_1$ memberi $(0,1,2)$; $R_1\leftarrow R_1-R_2$ memberi $(1,0,-1)$. RREF: $\begin{pmatrix}1&0&-1\\0&1&2\end{pmatrix}$.</p>
<p>Basis ruang baris: $(1,0,-1)$ dan $(0,1,2)$. Pivot di kolom 1 dan 2, jadi basis ruang kolom adalah kolom asli $(1,1)$ dan $(1,2)$. Rank-nya 2 baik dari baris maupun kolom.</p>`)}
<h3>Rank sebagai ukuran "informasi sebenarnya"</h3>
<p>Matriks $3\times3$ belum tentu berisi tiga arah yang berbeda. Contoh klasik adalah $\begin{pmatrix}1&2&3\\4&5&6\\7&8&9\end{pmatrix}$: baris ketiga sama dengan $2\times$ baris kedua $-$ baris pertama, sehingga rank-nya hanya 2. Sebagai aturan umum, $\operatorname{rank}A\le\min(m,n)$; matriks $5\times3$ tidak pernah memiliki rank lebih dari 3.</p>
${co("contoh", "Contoh 6.5", H`<p>Untuk $\begin{pmatrix}1&2&3\\2&4&k\end{pmatrix}$, tentukan rank dalam $k$.</p>
<p>$R_2\leftarrow R_2-2R_1$ memberi $(0,0,k-6)$. Jika $k=6$, baris kedua menjadi nol dan rank $=1$. Jika $k\ne6$, baris kedua adalah baris tak nol, dan rank $=2$.</p>`)}` },
    { id: "ruang-nol", title: "Ruang nol", html: H`
<p>Ruang kolom bertanya "apa yang bisa dihasilkan". Ruang nol bertanya sebaliknya: masukan apa yang dihapus total oleh $A$? Vektor $\mathbf{x}$ dengan $A\mathbf{x}=\mathbf{0}$ adalah arah-arah yang "tidak terlihat" oleh matriks itu. Jika arah tak terlihat ini ada, dua masukan yang berbeda dapat menghasilkan keluaran yang sama, dan itulah sumber solusi yang tak tunggal pada sebuah SPL.</p>
${co("definisi", "Definisi 6.3", H`<p>Ruang nol $\operatorname{Null}(A)=\{\mathbf{x}:A\mathbf{x}=\mathbf{0}\}$. ${term("nulitas", "Nulitas")} adalah dimensinya, yaitu banyak variabel bebas pada penyelesaian $A\mathbf{x}=\mathbf{0}$.</p>`)}
<p>Himpunan ini benar-benar ruang bagian: jika $A\mathbf{x}=\mathbf{0}$ dan $A\mathbf{y}=\mathbf{0}$, maka $A(\mathbf{x}+\mathbf{y})=\mathbf{0}$ dan $A(k\mathbf{x})=\mathbf{0}$. Untuk mencari basisnya, selesaikan $A\mathbf{x}=\mathbf{0}$ dengan RREF, nyatakan variabel pivot dalam variabel bebas, lalu tulis solusi umum sebagai kombinasi vektor-vektor, satu vektor untuk setiap variabel bebas.</p>
${co("contoh", "Contoh 6.6", H`<p>Tentukan basis ruang nol $A$ pada Contoh 6.1.</p>
<p>Dari RREF, variabel bebasnya $x_2=s$ dan $x_4=t$. Baris 1: $x_1=-2s-t$. Baris 2: $x_3=-2t$. Jadi $\mathbf{x}=s(-2,1,0,0)+t(-1,0,-2,1)$.</p>
<p>Basis ruang nol: $(-2,1,0,0)$ dan $(-1,0,-2,1)$. Periksa $A(-2,1,0,0)^T$: baris 1 $-2+2=0$, baris 2 $-4+4=0$, baris 3 $-6+6=0$. Nulitasnya 2.</p>`)}
${co("contoh", "Contoh 6.7", H`<p>Basis ruang nol untuk $C=\begin{pmatrix}1&1&1\\1&2&3\end{pmatrix}$ dan untuk $B$ pada Contoh 6.2.</p>
<p>RREF $C$ (Contoh 6.4): $x_1=x_3$, $x_2=-2x_3$, variabel bebas $x_3=t$. Maka $\mathbf{x}=t(1,-2,1)$ dan nulitasnya 1. Periksa baris 2: $1-4+3=0$.</p>
<p>Untuk $B$: RREF $\begin{pmatrix}1&0&2\\0&1&-1\\0&0&0\end{pmatrix}$, variabel bebas $x_3=t$, $x_1=-2t$, $x_2=t$. Basis ruang nol: $(-2,1,1)$. Ini tepat koefisien hubungan antar-kolom: $-2\,\mathbf{b}_1+\mathbf{b}_2+\mathbf{b}_3=\mathbf{0}$, dan memang $-2(1,0,1)+(0,1,1)+(2,-1,1)=(0,0,0)$.</p>`)}
<p>Contoh terakhir memperlihatkan makna ruang nol: ia mencatat semua cara menyatakan vektor nol sebagai kombinasi kolom. Ruang nol yang hanya berisi $\mathbf{0}$ berarti kolom-kolomnya bebas linear. Ruang nol yang lebih besar berarti ada kolom yang berlebih.</p>
${co("awas", "Perhatikan", "<p>Jumlah vektor basis ruang nol sama dengan jumlah variabel bebas, bukan jumlah pivot. Dan basis ruang nol hidup di $\\mathbb{R}^n$ (banyak kolom), sedangkan ruang kolom hidup di $\\mathbb{R}^m$ (banyak baris).</p>")}
${widget("obe-mini", "Coba sendiri: lakukan OBE dan amati baris nol yang muncul")}` },
    { id: "rank-nulitas", title: "Teorema rank-nulitas", html: H`
<p>Ruang kolom dan ruang nol tampak berbeda, tetapi keduanya dikendalikan oleh satu hal, yaitu pivot. Setiap kolom matriks berada pada salah satu dari dua keadaan: kolom pivot, yang menyumbang satu dimensi pada ruang kolom, atau kolom bebas, yang menyumbang satu dimensi pada ruang nol. Tidak ada kolom yang menjadi keduanya. Maka penjumlahan keduanya adalah jumlah kolom.</p>
${co("teorema", "Teorema 6.1 (rank-nulitas)", H`<p>Untuk matriks $A$ berordo $m\times n$: $\operatorname{rank}A+\operatorname{nulitas}A=n$.</p>`)}
${bukti("Bukti rank-nulitas", H`<p>Reduksi $A$ ke RREF. Misalkan ada $r$ kolom pivot. Rank $A$ adalah $r$ (banyak pivot). Kolom lainnya, sebanyak $n-r$, adalah variabel bebas. Setiap variabel bebas menghasilkan tepat satu vektor basis ruang nol, dan vektor-vektor ini bebas linear karena masing-masing memiliki 1 di posisi variabel bebasnya sendiri dan 0 di posisi variabel bebas lain. Jadi nulitasnya $n-r$, dan $r+(n-r)=n$.</p>`)}
${co("contoh", "Contoh 6.8", H`<p>Pada Contoh 6.1, $n=4$, rank $=2$, nulitas $=2$, dan $2+2=4$. Pada $C$ (Contoh 6.4), $n=3$, rank $=2$, nulitas $=1$, dan $2+1=3$. Pada $\begin{pmatrix}1&2&3\\4&5&6\\7&8&9\end{pmatrix}$, RREF-nya $\begin{pmatrix}1&0&-1\\0&1&2\\0&0&0\end{pmatrix}$, jadi rank $=2$ dan nulitas $=3-2=1$ dengan basis ruang nol $(1,-2,1)$.</p>`)}
<h3>Ringkasan tiga ruang</h3>
<table>
<thead><tr><th>Ruang</th><th>Hidup di</th><th>Basis dari</th><th>Dimensi</th></tr></thead>
<tbody>
<tr><td>$\operatorname{Col}(A)$</td><td>$\mathbb{R}^m$</td><td>kolom <em>asli</em> $A$ di posisi pivot</td><td>rank $A$</td></tr>
<tr><td>$\operatorname{Row}(A)$</td><td>$\mathbb{R}^n$</td><td>baris tak nol bentuk eselon</td><td>rank $A$</td></tr>
<tr><td>$\operatorname{Null}(A)$</td><td>$\mathbb{R}^n$</td><td>satu vektor per variabel bebas</td><td>$n-\operatorname{rank}A$</td></tr>
</tbody></table>
<h3>Rank dan SPL</h3>
<p>Karena $\operatorname{Col}(A)$ adalah himpunan semua keluaran yang mungkin, sistem $A\mathbf{x}=\mathbf{b}$ memiliki solusi tepat bila $\mathbf{b}$ ada di ruang kolom. Menambahkan $\mathbf{b}$ sebagai kolom tambahan tidak menaikkan rank bila $\mathbf{b}$ sudah ada di span, dan menaikkannya bila tidak.</p>
${co("teorema", "Hubungan dengan SPL", H`<p>$A\mathbf{x}=\mathbf{b}$ konsisten jika dan hanya jika $\mathbf{b}\in\operatorname{Col}(A)$, yaitu $\operatorname{rank}[A\mid\mathbf{b}]=\operatorname{rank}A$. Jika konsisten, solusinya tunggal bila nulitas $=0$ dan memiliki tak hingga banyak solusi (dengan nulitas parameter) bila nulitas $>0$. Untuk $A$ persegi $n\times n$: $A$ memiliki invers $\iff\operatorname{rank}A=n\iff\operatorname{nulitas}A=0\iff\det A\ne0$.</p>`)}
${co("contoh", "Contoh 6.9", H`<p>Dengan $A$ dari Contoh 6.1, apakah $A\mathbf{x}=\mathbf{b}$ konsisten untuk $\mathbf{b}=(1,2,3)$? Untuk $\mathbf{b}=(1,0,0)$?</p>
<p>Untuk $\mathbf{b}=(1,2,3)$: ini kolom 1 dari $A$, jadi $\mathbf{x}=(1,0,0,0)$ adalah solusi dan rank tidak berubah. Solusi umumnya: $\mathbf{x}=(1,0,0,0)+s(-2,1,0,0)+t(-1,0,-2,1)$, yaitu satu solusi khusus ditambah ruang nol.</p>
<p>Untuk $\mathbf{b}=(1,0,0)$: Anggap $(1,0,0)=a(1,2,3)+c(0,1,1)$. Komponen pertama memberi $a=1$, komponen kedua $2+c=0$ sehingga $c=-2$, tetapi komponen ketiga $3-2=1\ne0$. Kontradiksi, jadi $\mathbf{b}\notin\operatorname{Col}(A)$. Setara dengan itu, $\operatorname{rank}[A\mid\mathbf{b}]=3\ne2$, sehingga SPL inkonsisten.</p>`)}
${co("contoh", "Contoh 6.10", H`<p>Periksa apakah $F=\begin{pmatrix}1&2&1\\0&1&3\\2&5&6\end{pmatrix}$ memiliki invers.</p>
<p>$\det F=1(6-15)-2(0-6)+1(0-2)=-9+12-2=1\ne0$. Maka rank $F=3=n$, nulitas $=0$, dan $F$ memiliki invers. Ruang kolomnya seluruh $\mathbb{R}^3$, jadi $F\mathbf{x}=\mathbf{b}$ memiliki solusi tunggal untuk setiap $\mathbf{b}$.</p>`)}
${labCard("kalkulator", "Kalkulator Matriks", "Hitung rank, nulitas, dan basis ruang nol dari matriks apa pun.", "?A=1,2,0,1;2,4,1,4;3,6,1,5&op=rank")}` },
  ],
  rangkum: [
    "$A\\mathbf{x}$ adalah kombinasi linear kolom $A$, sehingga $\\operatorname{Col}(A)$ adalah semua keluaran yang mungkin.",
    "Basis $\\operatorname{Col}(A)$: kolom asli $A$ di posisi pivot; rank adalah banyak pivot.",
    "$\\operatorname{Row}(A)$: basis dari baris tak nol bentuk eselon; OBE tidak mengubah ruang baris.",
    "$\\operatorname{rank}A=\\operatorname{rank}A^T$, dan $\\operatorname{rank}A\\le\\min(m,n)$.",
    "$\\operatorname{Null}(A)$: solusi $A\\mathbf{x}=\\mathbf{0}$; satu vektor basis per variabel bebas.",
    "$\\operatorname{rank}A+\\operatorname{nulitas}A=n$ (banyak kolom).",
    "$A\\mathbf{x}=\\mathbf{b}$ konsisten $\\iff\\mathbf{b}\\in\\operatorname{Col}(A)\\iff\\operatorname{rank}[A\\mid\\mathbf{b}]=\\operatorname{rank}A$.",
    "Solusi umum $=$ satu solusi khusus $+$ anggota $\\operatorname{Null}(A)$.",
    "Untuk $A$ persegi: invers ada $\\iff$ rank $=n\\iff$ nulitas $=0\\iff\\det A\\ne0$."
  ],
  langkah: [
    ["Mencari basis ruang kolom, ruang baris, dan ruang nol", "<ol><li>Reduksi $A$ ke RREF dengan OBE.</li><li>Tandai kolom pivot; rank adalah jumlahnya.</li><li>Basis $\\operatorname{Col}(A)$: kolom <em>asli</em> $A$ di posisi pivot.</li><li>Basis $\\operatorname{Row}(A)$: baris tak nol pada RREF.</li><li>Basis $\\operatorname{Null}(A)$: untuk tiap variabel bebas, isi $1$ pada variabelnya dan $0$ pada variabel bebas lain, lalu hitung variabel pivot.</li><li>Periksa: rank $+$ nulitas $=n$.</li></ol>"],
    ["Menguji konsistensi A x = b", "<ol><li>Bentuk matriks diperbesar $[A\\mid\\mathbf{b}]$.</li><li>Reduksi; bandingkan $\\operatorname{rank}A$ dan $\\operatorname{rank}[A\\mid\\mathbf{b}]$.</li><li>Jika berbeda, SPL inkonsisten.</li><li>Jika sama, SPL konsisten; solusi tunggal bila rank $=n$, selain itu tak hingga banyak dengan $n-\\text{rank}$ parameter.</li></ol>"],
    ["Mencari hubungan antar-kolom", "<ol><li>Cari basis $\\operatorname{Null}(A)$.</li><li>Setiap vektor basis memberi koefisien kombinasi kolom yang bernilai nol.</li><li>Pindahkan salah satu kolom ke ruas lain untuk menyatakannya dengan kolom pivot.</li></ol>"]
  ],
  kesalahan: [
    "Mengambil basis ruang kolom dari kolom RREF. Gunakan kolom <em>asli</em> $A$ di posisi pivot.",
    "Menyamakan nulitas dengan banyak baris nol. Nulitas $=n-\\operatorname{rank}$; baris nol hanya petunjuk mengenai $m$.",
    "Lupa bahwa basis ruang nol hidup di $\\mathbb{R}^n$ sedangkan ruang kolom di $\\mathbb{R}^m$; vektor basisnya punya panjang berbeda.",
    "Mengira rank bergantung pada urutan OBE. Rank selalu sama berapa pun jalur reduksinya.",
    "Menyimpulkan SPL konsisten hanya karena $m<n$. Kecocokan rank $[A\\mid\\mathbf{b}]$ dan $A$ yang menentukan, bukan ukuran matriks.",
    "Menulis solusi umum tanpa solusi khusus. Untuk $A\\mathbf{x}=\\mathbf{b}$ dengan $\\mathbf{b}\\ne\\mathbf{0}$, hasilnya solusi khusus $+$ ruang nol, bukan ruang nol saja."
  ],
  istilah: [
    ["Ruang kolom", "Himpunan semua kombinasi linear kolom matriks; semua keluaran $A\\mathbf{x}$."],
    ["Ruang baris", "Himpunan semua kombinasi linear baris matriks."],
    ["Ruang nol", "Himpunan semua $\\mathbf{x}$ dengan $A\\mathbf{x}=\\mathbf{0}$."],
    ["Rank", "Dimensi ruang kolom, sama dengan banyak pivot."],
    ["Nulitas", "Dimensi ruang nol, sama dengan banyak variabel bebas."],
    ["Kolom pivot", "Kolom yang memuat pivot pada bentuk eselon."],
    ["Variabel bebas", "Variabel yang kolomnya tidak memuat pivot; bebas diberi nilai."]
  ],
};
