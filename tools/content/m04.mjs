import { co, bukti, term, widget, labCard } from "../lib.mjs";
const H = String.raw;
export default {
  janji: "Menyelesaikan sistem persamaan linear dan menentukan apakah solusinya ada, tunggal, atau tak hingga.",
  tujuan: ["Menuliskan SPL sebagai $A\\mathbf{x}=\\mathbf{b}$ dan matriks augmented.", "Mengklasifikasikan solusi dari bentuk eselon.", "Menuliskan solusi tak hingga dengan parameter.", "Memahami SPL homogen dan struktur solusi umum $\\mathbf{x}=\\mathbf{x}_p+\\mathbf{x}_h$.", "Memakai aturan Cramer untuk sistem kecil.", "Menyusun model SPL dari soal cerita dan menyelesaikan kasus berparameter."],
  sections: [
    { id: "bentuk-matriks", title: "Bentuk matriks SPL", html: H`
<p>Sistem persamaan linear (SPL) mungkin topik aljabar paling tua yang kamu kenal sejak SMP. Yang baru di sini adalah cara memandangnya: semua yang sudah kita pelajari tentang matriks dan OBE adalah mesin untuk menyelesaikan SPL dengan rapi, berapa pun banyak persamaan dan variabelnya.</p>
<p>Gambarannya begini. Satu persamaan dua variabel, $ax+by=c$, adalah sebuah garis. Dua persamaan berarti dua garis, dan menyelesaikan SPL berarti mencari titik yang dilalui keduanya sekaligus. Dengan tiga variabel, setiap persamaan adalah sebuah bidang, dan solusinya adalah titik (atau garis, atau tidak ada) tempat ketiga bidang bertemu.</p>
${co("definisi", "Definisi 4.1", H`<p>${term("spl", "SPL")} $m$ persamaan dengan $n$ variabel dapat ditulis $A\mathbf{x}=\mathbf{b}$, dengan $A$ matriks koefisien ($m\times n$), $\mathbf{x}$ vektor variabel, dan $\mathbf{b}$ ruas kanan. Matriks <em>augmented</em> adalah $[A\mid\mathbf{b}]$.</p>`)}
<p>Menulis SPL sebagai satu persamaan matriks bukan sekadar singkatan. Bentuk $A\mathbf{x}=\mathbf{b}$ mengatakan bahwa $\mathbf{b}$ adalah kombinasi linear kolom-kolom $A$ dengan koefisien $x_1,\dots,x_n$. Jadi pertanyaan "apakah SPL punya solusi?" sama dengan "apakah $\mathbf{b}$ berada di span kolom-kolom $A$?". Kita akan memakai sudut pandang ini lagi di Modul 5 dan 6.</p>
<h3>Menyelesaikan dengan eliminasi</h3>
<p>Matriks augmented menyimpan semua informasi SPL dalam satu tabel, dan OBE pada tabel itu setara dengan manipulasi persamaan yang sudah kita kenal (menukar persamaan, mengalikan persamaan dengan bilangan tak nol, menambah kelipatan satu persamaan ke persamaan lain). OBE tidak mengubah himpunan solusi.</p>
${co("contoh", "Contoh 4.1 (solusi tunggal)", H`<p>Selesaikan $x+y+z=6$, $2y+5z=-4$, $2x+5y-z=27$. Matriks augmented: $\left[\begin{array}{ccc|c}1&1&1&6\\0&2&5&-4\\2&5&-1&27\end{array}\right]$.</p>
<p>$R_3\leftarrow R_3-2R_1$: baris 3 menjadi $(0,3,-3\mid15)$. Lalu $R_3\leftarrow R_3-\tfrac32R_2$: $(0,0,-\tfrac{21}{2}\mid21)$, sehingga $z=-2$.</p>
<p>Substitusi mundur: $2y+5(-2)=-4\Rightarrow y=3$; $x+3-2=6\Rightarrow x=5$. Solusinya $(x,y,z)=(5,3,-2)$.</p>`)}
${co("contoh", "Contoh 4.2 (dua variabel dari soal cerita)", H`<p>Dua pensil dan tiga buku harganya Rp19.000, sedangkan tiga pensil dan dua buku Rp16.000. Misalkan $p$ harga pensil dan $b$ harga buku (dalam ribuan rupiah): $2p+3b=19$ dan $3p+2b=16$. Tulis $\left[\begin{array}{cc|c}2&3&19\\3&2&16\end{array}\right]$. Operasi $R_2\leftarrow R_2-\tfrac32R_1$ memberi baris $(0,\,2-\tfrac92\mid16-\tfrac{57}{2})=(0,-\tfrac52\mid-\tfrac{25}{2})$, sehingga $b=5$. Dari baris pertama $2p+15=19$, jadi $p=2$. Pensil Rp2.000 dan buku Rp5.000. Periksa: $4+15=19$ dan $6+10=16$.</p>`)}
${widget("spl-garis", "Coba sendiri: dua garis, tiga kasus")}
<p>Ubah koefisien sampai kedua garis berimpit, lalu sampai sejajar. Kamu baru saja melihat tiga kemungkinan solusi yang dibahas pada bagian berikutnya.</p>` },
    { id: "klasifikasi", title: "Tiga kemungkinan solusi", html: H`
<p>Setiap SPL linear hanya punya tiga nasib: tidak ada solusi, tepat satu solusi, atau tak hingga banyak solusi. Tidak pernah ada "tepat dua solusi", sebab jika dua titik berbeda memenuhi sistem, seluruh garis yang melalui keduanya juga memenuhi. Bentuk eselon dari matriks augmented memberi tahu kita mana yang terjadi.</p>
${co("teorema", "Teorema 4.1", H`<p>Setelah $[A\mid\mathbf{b}]$ direduksi: (1) jika ada baris $(0\ \cdots\ 0\mid c)$ dengan $c\ne0$, SPL <em>tak konsisten</em> (tidak ada solusi); (2) jika tidak ada baris seperti itu dan banyak pivot sama dengan banyak variabel, solusinya tunggal; (3) jika tidak ada baris seperti itu dan pivot kurang dari banyak variabel, solusinya tak hingga, dengan $n-\text{rank}$ variabel bebas.</p>`)}
<table>
<thead><tr><th>Keadaan</th><th>Ciri pada bentuk eselon</th><th>Solusi</th></tr></thead>
<tbody>
<tr><td>Tak konsisten</td><td>ada pivot di kolom ruas kanan, atau $\operatorname{rank}A<\operatorname{rank}[A\mid\mathbf{b}]$</td><td>tidak ada</td></tr>
<tr><td>Konsisten, pivot $=n$</td><td>setiap kolom variabel punya pivot</td><td>tunggal</td></tr>
<tr><td>Konsisten, pivot $<n$</td><td>ada kolom variabel tanpa pivot</td><td>tak hingga ($n-\operatorname{rank}$ parameter)</td></tr>
</tbody>
</table>
<h3>Solusi tak hingga dan parameter</h3>
<p>Kolom tanpa pivot disebut kolom bebas. Variabel yang bersesuaian dapat bernilai sembarang, dan kita memberinya nama parameter seperti $s$ atau $t$. Variabel yang lain, variabel pivot, kemudian dinyatakan dalam parameter tersebut.</p>
${co("contoh", "Contoh 4.3 (tak hingga, satu parameter)", H`<p>$x+y+z=3$ dan $2x+2y+3z=7$. Dari $\left[\begin{array}{ccc|c}1&1&1&3\\2&2&3&7\end{array}\right]$, $R_2\leftarrow R_2-2R_1$ memberi $(0,0,1\mid1)$, jadi $z=1$. Kolom 2 bukan kolom pivot, maka $y=t$ bebas, dan $x=2-t$. Solusi: $(x,y,z)=(2-t,\,t,\,1)$ untuk setiap bilangan real $t$.</p>`)}
${co("contoh", "Contoh 4.4 (empat variabel, dua parameter)", H`<p>Selesaikan $x_1+2x_2+x_4=3$, $2x_1+4x_2+x_3+4x_4=8$, $x_1+2x_2+x_3+3x_4=5$. Reduksi $[A\mid\mathbf{b}]$ menghasilkan bentuk eselon tereduksi $\left[\begin{array}{cccc|c}1&2&0&1&3\\0&0&1&2&2\\0&0&0&0&0\end{array}\right]$. Kolom pivot: 1 dan 3. Kolom bebas: 2 dan 4, jadi $x_2=s$ dan $x_4=t$. Dari baris 2, $x_3=2-2t$; dari baris 1, $x_1=3-2s-t$. Solusi: $(x_1,x_2,x_3,x_4)=(3-2s-t,\ s,\ 2-2t,\ t)$. Contohnya $s=t=0$ memberi $(3,0,2,0)$; periksa pada persamaan kedua: $6+0+2+0=8$.</p>`)}
${co("contoh", "Contoh 4.5 (tak konsisten, dua variabel)", H`<p>$x+y=2$ dan $2x+2y=5$. $R_2\leftarrow R_2-2R_1$ memberi $(0,0\mid1)$, yaitu $0=1$. Tidak ada solusi: kedua garis sejajar dan berbeda.</p>`)}
${co("contoh", "Contoh 4.6 (tak konsisten, tiga variabel)", H`<p>$x+y+z=3$, $x+2y+3z=5$, $2x+3y+4z=9$. Ruas kiri persamaan ketiga adalah jumlah ruas kiri persamaan pertama dan kedua, tetapi ruas kanannya $9\ne3+5$. Reduksi memberi baris $(0,0,0\mid1)$ (bentuk eselon tereduksinya memiliki pivot pada kolom terakhir), sehingga sistem tak konsisten, walaupun ketiga bidangnya tidak ada yang sejajar.</p>`)}
${widget("rank-pivot", "Coba sendiri: pivot, rank, dan jenis solusi")}
${co("awas", "Perhatikan", "<p>Baris nol <em>seluruhnya</em> $(0\\ 0\\mid0)$ tidak bermasalah; itu hanya berarti satu persamaan tidak membawa informasi baru. Yang bermasalah adalah baris nol di sisi koefisien dengan ruas kanan tak nol. Jumlah persamaan juga tidak menentukan jenis solusi: tiga persamaan bisa punya satu, tak hingga, atau tidak ada solusi.</p>")}
${labCard("eliminasi", "Lab Eliminasi", "Mode SPL mengklasifikasikan solusi dan, untuk 2 variabel, menggambar garisnya.", "?mode=spl&A=1,1,1,3;2,2,3,7")}` },
    { id: "homogen", title: "SPL homogen", html: H`
<p>Kasus khusus yang sangat penting adalah ketika ruas kanan semuanya nol. Sistem seperti ini muncul ketika kita bertanya, misalnya, "kombinasi apa dari kolom-kolom ini yang menghasilkan vektor nol?" dan akan menjadi dasar pembahasan ruang nol, kebebasan linear, dan vektor eigen.</p>
${co("definisi", "Definisi 4.2", H`<p>SPL $A\mathbf{x}=\mathbf{0}$ disebut homogen. Selalu ada solusi trivial $\mathbf{x}=\mathbf{0}$, sehingga SPL homogen tidak pernah tak konsisten.</p>`)}
${co("teorema", "Teorema 4.2", H`<p>SPL homogen dengan matriks koefisien persegi $A$ memiliki solusi tak trivial jika dan hanya jika $\det A=0$. Bila variabelnya lebih banyak daripada persamaannya, selalu ada solusi tak trivial.</p>`)}
<p>Teorema ini mengaitkan tiga hal yang tampak berbeda: determinan (Modul 3), invers (Modul 2), dan solusi tak trivial. Jika $\det A\ne0$, $A$ punya invers dan $\mathbf{x}=A^{-1}\mathbf{0}=\mathbf{0}$ satu-satunya solusi. Jika $\det A=0$, ada kolom bebas, sehingga muncul solusi lain yang bukan nol.</p>
${co("contoh", "Contoh 4.7", H`<p>$x+2y=0$, $2x+4y=0$. Matriksnya memiliki $\det=0$. Reduksi memberi satu persamaan $x+2y=0$, jadi $y=t$, $x=-2t$: solusinya semua kelipatan $(-2,1)$.</p>`)}
${co("contoh", "Contoh 4.8 (tiga variabel)", H`<p>$x+y+z=0$, $x+2y+3z=0$, $2x+3y+4z=0$. Matriks koefisiennya memiliki $\det=0$ (baris ketiga adalah jumlah baris pertama dan kedua). Reduksi memberi $x-z=0$ dan $y+2z=0$, dengan $z=t$ bebas. Solusinya $\mathbf{x}=t(1,-2,1)$. Periksa $t=1$: $1-2+1=0$, $1-4+3=0$, $2-6+4=0$.</p>`)}
${bukti("Mengapa jumlah dua solusi homogen juga solusi?", H`<p>Misalkan $A\mathbf{u}=\mathbf{0}$ dan $A\mathbf{v}=\mathbf{0}$. Maka $A(\mathbf{u}+\mathbf{v})=A\mathbf{u}+A\mathbf{v}=\mathbf{0}$, dan $A(c\mathbf{u})=cA\mathbf{u}=\mathbf{0}$. Jadi himpunan solusi SPL homogen tertutup terhadap penjumlahan dan perkalian skalar. Inilah alasan ia membentuk ruang vektor (ruang nol, Modul 5).</p>`)}` },
    { id: "struktur-solusi", title: "Struktur solusi umum", html: H`
<p>Ketika solusi SPL tak hingga, ada struktur yang rapi di baliknya. Solusi umum $A\mathbf{x}=\mathbf{b}$ selalu dapat ditulis sebagai satu solusi khusus (partikular) ditambah solusi umum sistem homogen yang bersesuaian.</p>
${co("teorema", "Teorema 4.3", H`<p>Jika $\mathbf{x}_p$ adalah satu solusi $A\mathbf{x}=\mathbf{b}$, maka setiap solusi lain berbentuk $\mathbf{x}=\mathbf{x}_p+\mathbf{x}_h$, dengan $\mathbf{x}_h$ solusi $A\mathbf{x}=\mathbf{0}$.</p>`)}
<p>Bayangkan garis solusi pada Contoh 4.3: ia adalah garis yang melewati titik $(2,0,1)$ dengan arah $(-1,1,0)$. Garis itu sejajar dengan garis solusi sistem homogen yang bersesuaian, hanya digeser sejauh $\mathbf{x}_p$ dari titik asal.</p>
${co("contoh", "Contoh 4.9", H`<p>Pada Contoh 4.4, parameter menghasilkan $\mathbf{x}=(3,0,2,0)+s(-2,1,0,0)+t(-1,0,-2,1)$. Suku pertama $(3,0,2,0)$ adalah solusi partikular ($s=t=0$). Dua vektor yang dikalikan $s$ dan $t$ memenuhi sistem homogen: untuk $(-1,0,-2,1)$ ruas kiri tiga persamaan menjadi $-1+0+1=0$, $-2+0-2+4=0$, dan $-1+0-2+3=0$. Jadi solusi umum adalah titik di "bidang" yang diregangkan dua arah tersebut dan digeser ke $(3,0,2,0)$.</p>`)}
${bukti("Mengapa solusi umum = partikular + homogen?", H`<p>Jika $A\mathbf{x}_p=\mathbf{b}$ dan $A\mathbf{x}=\mathbf{b}$, maka $A(\mathbf{x}-\mathbf{x}_p)=\mathbf{b}-\mathbf{b}=\mathbf{0}$, sehingga $\mathbf{x}_h=\mathbf{x}-\mathbf{x}_p$ solusi homogen, dan $\mathbf{x}=\mathbf{x}_p+\mathbf{x}_h$. Sebaliknya, jika $\mathbf{x}_h$ solusi homogen maka $A(\mathbf{x}_p+\mathbf{x}_h)=\mathbf{b}+\mathbf{0}=\mathbf{b}$.</p>`)}
<p>Hasil ini berguna sebagai pemeriksaan: setelah menemukan solusi umum, substitusi hanya bagian parameternya ke sistem homogen. Kalau hasilnya bukan nol, ada kesalahan hitung.</p>` },
    { id: "cramer", title: "Aturan Cramer (ringkas)", html: H`
<p>Untuk sistem persegi dengan determinan tak nol, ada rumus langsung untuk setiap variabel. Rumus ini elegan dan berguna untuk sistem kecil atau untuk analisis teoretis, tetapi bukan cara terbaik untuk hitungan besar.</p>
${co("teorema", "Aturan Cramer", H`<p>Jika $A$ persegi dan $\det A\ne0$, solusi tunggal $A\mathbf{x}=\mathbf{b}$ adalah $x_i=\dfrac{\det A_i}{\det A}$, dengan $A_i$ adalah $A$ yang kolom ke-$i$-nya diganti $\mathbf{b}$.</p>`)}
${co("contoh", "Contoh 4.10", H`<p>$2x+y=5$ dan $x+3y=10$. $\det A=6-1=5$. $A_1=\begin{pmatrix}5&1\\10&3\end{pmatrix}$ memiliki $\det=5$, jadi $x=1$. $A_2=\begin{pmatrix}2&5\\1&10\end{pmatrix}$ memiliki $\det=15$, jadi $y=3$. Periksa: $2+3=5$ dan $1+9=10$.</p>`)}
${co("contoh", "Contoh 4.11 (3×3)", H`<p>$x+y+z=6$, $2x+y-z=1$, $x-y+2z=5$. Determinan koefisien: $1(2-1)-1(4+1)+1(-2-1)=1-5-3=-7$. Mengganti kolom 1 dengan $(6,1,5)$ memberi determinan $-7$, kolom 2 memberi $-14$, kolom 3 memberi $-21$. Jadi $x=\tfrac{-7}{-7}=1$, $y=\tfrac{-14}{-7}=2$, $z=\tfrac{-21}{-7}=3$. Periksa persamaan 3: $1-2+6=5$.</p>`)}
${bukti("Dari mana rumus Cramer? (kasus 2×2)", H`<p>Untuk $ax+by=e$, $cx+dy=f$, kalikan persamaan pertama dengan $d$ dan kedua dengan $b$ lalu kurangkan: $(ad-bc)x=ed-bf$, jadi $x=\dfrac{ed-bf}{ad-bc}$. Pembilangnya adalah $\det\begin{pmatrix}e&b\\f&d\end{pmatrix}$, yaitu determinan dengan kolom pertama diganti ruas kanan. Untuk $y$, argumennya sama.</p>`)}
<p>Cramer praktis hanya untuk sistem kecil; untuk sistem $n\times n$ ia membutuhkan $n+1$ determinan, sementara eliminasi cukup satu kali reduksi. Aturan ini juga tidak berlaku ketika $\det A=0$ (pembagian dengan nol), sehingga ia tidak bisa membedakan antara tak konsisten dan tak hingga.</p>` },
    { id: "aplikasi-spl", title: "Menyusun model dan kasus berparameter", html: H`
<p>Menyelesaikan SPL hanyalah separuh pekerjaan; separuh lainnya adalah membentuknya dari soal. Langkah umumnya: tentukan apa yang tidak diketahui, beri nama, lalu terjemahkan setiap fakta menjadi satu persamaan linear.</p>
${co("contoh", "Contoh 4.12 (menyetarakan reaksi kimia)", H`<p>Setarakan $a\,\mathrm{C_2H_6}+b\,\mathrm{O_2}\to c\,\mathrm{CO_2}+d\,\mathrm{H_2O}$. Banyak tiap atom di kedua ruas harus sama: karbon $2a=c$, hidrogen $6a=2d$, oksigen $2b=2c+d$. Ini SPL homogen dengan empat variabel dan tiga persamaan, sehingga pasti ada solusi tak trivial. Dengan $a=t$ didapat $c=2t$, $d=3t$, lalu $2b=4t+3t$ sehingga $b=\tfrac72t$. Pilih $t=2$ agar semuanya bulat: $(a,b,c,d)=(2,7,4,6)$. Reaksi setara: $2\,\mathrm{C_2H_6}+7\,\mathrm{O_2}\to4\,\mathrm{CO_2}+6\,\mathrm{H_2O}$.</p>`)}
<h3>Kasus berparameter</h3>
<p>Kadang koefisien SPL memuat parameter $k$, dan kita ditanya untuk $k$ berapa sistemnya punya solusi tunggal, tak hingga, atau tak punya solusi. Caranya: reduksi sistem tanpa membagi dengan ungkapan yang mungkin nol, lalu telaah baris terakhir.</p>
${co("contoh", "Contoh 4.13", H`<p>Sistem $x+y+z=1$, $x+2y+2z=3$, $x+2y+(k^2-2)z=k+1$. Lakukan $R_2\leftarrow R_2-R_1$ dan $R_3\leftarrow R_3-R_1$: $(0,1,1\mid2)$ dan $(0,1,k^2-3\mid k)$. Lalu $R_3\leftarrow R_3-R_2$ memberi baris terakhir $(0,0,k^2-4\mid k-2)$, yaitu $(k-2)(k+2)\,z=k-2$.</p>
<p>Jika $k\ne\pm2$: $z=\dfrac{1}{k+2}$, solusi tunggal. Untuk $k=3$: $z=\tfrac15$, $y=\tfrac95$, $x=-1$.</p>
<p>Jika $k=2$: baris terakhir $0=0$, sehingga $z=t$ bebas, $y=2-t$, $x=-1$. Solusi tak hingga: $(-1,\,2-t,\,t)$.</p>
<p>Jika $k=-2$: baris terakhir $0=-4$, sehingga tak konsisten.</p>`)}
${co("contoh", "Contoh 4.14 (lebih banyak persamaan daripada variabel)", H`<p>$x+y=3$, $x-y=1$, $2x=4$. Tiga persamaan dengan dua variabel biasanya tak konsisten, tetapi di sini konsisten. Dua persamaan pertama memberi $x=2$, $y=1$, dan persamaan ketiga $2\cdot2=4$ juga terpenuhi. Bentuk eselon tereduksi $\left[\begin{array}{cc|c}1&0&2\\0&1&1\\0&0&0\end{array}\right]$ memastikan solusi tunggalnya $(2,1)$.</p>`)}
<p>Dua contoh di atas mengingatkan kita agar tidak menebak jenis solusi dari perbandingan jumlah persamaan dan variabel. Selalu reduksi, lalu periksa pivot.</p>` },
  ],
  rangkum: [
    "SPL ditulis $A\\mathbf{x}=\\mathbf{b}$; augmented $[A\\mid\\mathbf{b}]$; OBE tidak mengubah himpunan solusi.",
    "Baris $(0\\cdots0\\mid c)$ dengan $c\\ne0$: tidak ada solusi (tak konsisten).",
    "Pivot = jumlah variabel: solusi tunggal; pivot lebih sedikit: tak hingga dengan $n-\\operatorname{rank}$ variabel bebas.",
    "SPL hanya punya tiga nasib: nol, satu, atau tak hingga solusi; tidak pernah tepat dua.",
    "SPL homogen selalu punya solusi trivial; solusi tak trivial bila $\\det A=0$ (kasus persegi) atau variabel lebih banyak daripada persamaan.",
    "Himpunan solusi SPL homogen tertutup terhadap penjumlahan dan perkalian skalar.",
    "Solusi umum $A\\mathbf{x}=\\mathbf{b}$ adalah $\\mathbf{x}_p+\\mathbf{x}_h$: satu solusi khusus ditambah solusi homogen.",
    "Cramer: $x_i=\\det A_i/\\det A$, hanya untuk sistem persegi kecil dengan $\\det A\\ne0$.",
    "Untuk SPL berparameter, reduksi tanpa membagi dengan ungkapan yang mungkin nol, lalu analisis baris terakhir untuk tiap kasus.",
    "Menyetarakan reaksi kimia adalah SPL homogen dengan solusi tak trivial.",
  ],
  langkah: [
    ["Menyelesaikan SPL dengan OBE", "<ol><li>Tulis matriks augmented $[A\\mid\\mathbf{b}]$.</li><li>Reduksi ke bentuk eselon (atau eselon tereduksi) dengan OBE.</li><li>Cari baris $(0\\cdots0\\mid c)$ dengan $c\\ne0$; jika ada, nyatakan tak ada solusi.</li><li>Hitung pivot dan bandingkan dengan jumlah variabel.</li><li>Jika solusi tunggal, lakukan substitusi mundur; jika tak hingga, beri nama parameter pada kolom bebas lalu ungkapkan variabel pivot.</li><li>Substitusikan hasil ke persamaan semula sebagai pemeriksaan.</li></ol>"],
    ["Menulis solusi tak hingga dalam bentuk vektor", "<ol><li>Reduksi ke bentuk eselon tereduksi.</li><li>Tandai kolom bebas dan beri parameter masing-masing.</li><li>Ungkapkan tiap variabel pivot dengan parameter.</li><li>Pisahkan menjadi $\\mathbf{x}_p+s\\mathbf{v}_1+t\\mathbf{v}_2+\\cdots$ (konstanta, lalu pengali tiap parameter).</li></ol>"],
    ["Aturan Cramer", "<ol><li>Pastikan $A$ persegi dan hitung $\\det A$; jika nol, berhenti dan pakai eliminasi.</li><li>Untuk tiap $i$, ganti kolom ke-$i$ dengan $\\mathbf{b}$ untuk memperoleh $A_i$.</li><li>Hitung $x_i=\\det A_i/\\det A$.</li><li>Periksa dengan substitusi.</li></ol>"],
  ],
  kesalahan: [
    "Menganggap jumlah persamaan sama dengan jumlah variabel pasti memberi solusi tunggal. Yang menentukan adalah jumlah pivot, bukan jumlah baris.",
    "Menyimpulkan 'tak ada solusi' dari baris nol seluruhnya $(0\\ 0\\mid0)$. Baris itu tidak bermasalah; yang bermasalah adalah $(0\\ 0\\mid c)$ dengan $c\\ne0$.",
    "Lupa bahwa ruas kanan ikut berubah selama OBE. Lakukan operasi pada matriks augmented, bukan hanya pada $A$.",
    "Memakai Cramer ketika $\\det A=0$ atau ketika matriks tidak persegi. Hitung $\\det A$ dulu.",
    "Membagi dengan ungkapan berparameter yang mungkin nol saat mereduksi sistem berparameter. Pisahkan kasus untuk nilai yang membuatnya nol.",
    "Menulis solusi tak hingga tanpa menyebut parameter. Tulis jelas siapa yang bebas, misalnya 'dengan $t$ bilangan real sembarang'.",
  ],
  istilah: [
    ["SPL", "Sistem persamaan linear: kumpulan persamaan linear dengan variabel yang sama."],
    ["Matriks augmented", "Matriks koefisien yang diperluas dengan satu kolom ruas kanan, $[A\\mid\\mathbf{b}]$."],
    ["Tak konsisten", "SPL yang tidak punya solusi, ditandai baris $(0\\cdots0\\mid c)$ dengan $c\\ne0$."],
    ["Variabel bebas", "Variabel pada kolom tanpa pivot; nilainya boleh dipilih sembarang."],
    ["SPL homogen", "SPL dengan ruas kanan nol, $A\\mathbf{x}=\\mathbf{0}$; selalu punya solusi trivial."],
    ["Solusi trivial", "Solusi $\\mathbf{x}=\\mathbf{0}$ dari SPL homogen."],
    ["Solusi partikular", "Satu solusi tertentu dari $A\\mathbf{x}=\\mathbf{b}$."],
  ],
};
