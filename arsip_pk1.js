(function () {
  "use strict";
  function _e(s) {
    return btoa(unescape(encodeURIComponent(s)));
  }

  window.ARSIP_BANK = window.ARSIP_BANK || {};

  var data = {
    kode_arsip: "PK1",
    title: "Pengetahuan Kuantitatif — Aljabar (PK1)",
    periode: "20-26 Juli 2026",
    items: [
      {
        no: 1,
        topik: "Operasi dan Manipulasi Aljabar",
        subtopik: "Identitas Kuadrat",
        format: "PG_5",
        passageHtml: "",
        promptHtml:
          "<p>Jika diketahui nilai dari $a + \\frac{1}{a} = 5$, maka nilai dari $a^2 + \\frac{1}{a^2}$ adalah ...</p>",
        options: [
          { id: "OPT_A", label: "A", html: "$21$" },
          { id: "OPT_B", label: "B", html: "$23$" },
          { id: "OPT_C", label: "C", html: "$25$" },
          { id: "OPT_D", label: "D", html: "$27$" },
          { id: "OPT_E", label: "E", html: "$29$" }
        ],
        ansB64: _e("OPT_B"),
        correctLabel: "Opsi B (23)",
        expB64: _e(
          "<ol class='list-decimal pl-5 space-y-1.5 text-sm'>" +
          "<li>Kuadratkan kedua ruas persamaan awal: <span class='text-red-600 font-bold'>$\\left(a + \\frac{1}{a}\\right)^2 = 5^2$</span>.</li>" +
          "<li>Jabarkan ruas kiri: $a^2 + 2 \\cdot a \\cdot \\frac{1}{a} + \\frac{1}{a^2} = 25 \\Rightarrow a^2 + 2 + \\frac{1}{a^2} = 25$.</li>" +
          "<li>Pindahkan angka $2$: $a^2 + \\frac{1}{a^2} = 25 - 2 =$ <span class='text-red-600 font-bold'>$23$</span> (Opsi B).</li>" +
          "</ol>"
        )
      },
      {
        no: 2,
        topik: "Operasi dan Manipulasi Aljabar",
        subtopik: "Pemfaktoran & SPLDV",
        format: "PG_5",
        passageHtml: "",
        promptHtml:
          "<p>Jika $\\frac{x^2 - y^2}{x - y} = 12$ dan $x^2 - 2xy + y^2 = 16$ dengan $x > y$, maka nilai dari hasil kali $x \\cdot y$ adalah ...</p>",
        options: [
          { id: "OPT_A", label: "A", html: "$16$" },
          { id: "OPT_B", label: "B", html: "$24$" },
          { id: "OPT_C", label: "C", html: "$32$" },
          { id: "OPT_D", label: "D", html: "$40$" },
          { id: "OPT_E", label: "E", html: "$48$" }
        ],
        ansB64: _e("OPT_C"),
        correctLabel: "Opsi C (32)",
        expB64: _e(
          "<ol class='list-decimal pl-5 space-y-1.5 text-sm'>" +
          "<li>Faktorkan selisih kuadrat pada persamaan pertama: $\\frac{(x - y)(x + y)}{x - y} = 12 \\Rightarrow$ <span class='text-red-600 font-bold'>$x + y = 12$</span>.</li>" +
          "<li>Ubah persamaan kedua menjadi kuadrat sempurna: $(x - y)^2 = 16 \\Rightarrow x - y = \\pm 4$. Karena syarat <span class='text-red-600 font-bold'>$x > y$</span>, ambil $x - y = 4$.</li>" +
          "<li>Jumlahkan kedua persamaan: $2x = 16 \\Rightarrow x = 8$, lalu substitusi sehingga $y = 4$.</li>" +
          "<li>Hasil kali: $x \\cdot y = 8 \\times 4 =$ <span class='text-red-600 font-bold'>$32$</span> (Opsi C).</li>" +
          "</ol>"
        )
      },
      {
        no: 3,
        topik: "Aritmatika Sosial",
        subtopik: "Harga Jual, Untung, & Diskon (P vs Q)",
        format: "PG_5",
        passageHtml: "",
        promptHtml:
          "<p>Seseorang membeli sebuah gawai dengan harga beli $\\text{Rp}2.000.000$. Gawai tersebut kemudian dijual kembali dan menghasilkan keuntungan bersih sebesar $15\\%$ setelah toko memberikan diskon sebesar $10\\%$ dari harga banderol asli yang tertera pada label.</p>" +
          "<p class='mt-2'>Berdasarkan informasi di atas, hubungan yang benar antara kuantitas $P$ dan $Q$ berikut adalah ...</p>" +
          "<div class='overflow-x-auto my-3'><table class='w-full text-sm border border-slate-300 rounded-lg'>" +
          "<thead><tr class='bg-slate-100 text-slate-800'><th class='border border-slate-300 px-3 py-2 text-center'>Kuantitas $P$</th><th class='border border-slate-300 px-3 py-2 text-center'>Kuantitas $Q$</th></tr></thead>" +
          "<tbody><tr><td class='border border-slate-300 px-3 py-2 text-center'>Harga banderol asli gawai tersebut</td><td class='border border-slate-300 px-3 py-2 text-center'>$\\text{Rp}5.000.000$</td></tr></tbody></table></div>",
        options: [
          { id: "OPT_A", label: "A", html: "$P > \\frac{1}{2}Q$" },
          { id: "OPT_B", label: "B", html: "$P < \\frac{1}{2}Q$" },
          { id: "OPT_C", label: "C", html: "$P = \\frac{1}{2}Q$" },
          { id: "OPT_D", label: "D", html: "$P > 2Q$" },
          { id: "OPT_E", label: "E", html: "Hubungan antara kuantitas $P$ dan $Q$ tidak dapat ditentukan." }
        ],
        ansB64: _e("OPT_A"),
        correctLabel: "Opsi A (P > 1/2 Q)",
        expB64: _e(
          "<ol class='list-decimal pl-5 space-y-1.5 text-sm'>" +
          "<li>Hitung harga jual (untung $15\\%$): $HJ = 115\\% \\times \\text{Rp}2.000.000 =$ <span class='text-red-600 font-bold'>$\\text{Rp}2.300.000$</span>.</li>" +
          "<li>Harga jual adalah harga setelah diskon $10\\%$ (bayar $90\\%$): $0{,}9 \\times P = \\text{Rp}2.300.000 \\Rightarrow P = \\frac{2.300.000}{0{,}9} \\approx$ <span class='text-red-600 font-bold'>$\\text{Rp}2.555.556$</span>.</li>" +
          "<li>Bandingkan dengan $\\frac{1}{2}Q = \\frac{1}{2} \\times \\text{Rp}5.000.000 = \\text{Rp}2.500.000$.</li>" +
          "<li>Karena $\\text{Rp}2.555.556 > \\text{Rp}2.500.000$, maka <span class='text-red-600 font-bold'>$P > \\frac{1}{2}Q$</span> (Opsi A).</li>" +
          "</ol>"
        )
      },
      {
        no: 4,
        topik: "Aritmatika Sosial",
        subtopik: "Diskon Ganda & PPN",
        format: "PG_5",
        passageHtml: "",
        promptHtml:
          "<p>Sebuah butik pakaian ternama menawarkan promo spesial berupa diskon ganda berkelanjutan <strong>\"Diskon $20\\% + 10\\%$\"</strong> untuk sebuah jaket musim dingin dengan harga label $\\text{Rp}500.000$. Setelah nilai diskon akhir dihitung, setiap pembeli wajib membayar Pajak Pertambahan Nilai (PPN) sebesar $11\\%$ dari harga setelah diskon tersebut.</p>" +
          "<p class='mt-2'>Perhatikan empat pernyataan berikut:</p>" +
          "<ol class='list-none pl-2 space-y-1 my-2 text-sm'>" +
          "<li>(1) Harga jaket setelah pemotongan diskon pertama adalah $\\text{Rp}400.000$.</li>" +
          "<li>(2) Harga jaket setelah pemotongan diskon kedua adalah $\\text{Rp}350.000$.</li>" +
          "<li>(3) Nilai PPN yang harus dibayarkan oleh pembeli adalah $\\text{Rp}39.600$.</li>" +
          "<li>(4) Total nominal uang yang wajib dibayarkan oleh pembeli adalah $\\text{Rp}399.600$.</li>" +
          "</ol>" +
          "<p>Pernyataan di atas yang bernilai benar adalah ...</p>",
        options: [
          { id: "OPT_A", label: "A", html: "(1), (2), dan (3) saja" },
          { id: "OPT_B", label: "B", html: "(1) dan (3) saja" },
          { id: "OPT_C", label: "C", html: "(2) dan (4) saja" },
          { id: "OPT_D", label: "D", html: "(1), (3), dan (4) saja" },
          { id: "OPT_E", label: "E", html: "Semua pernyataan benar" }
        ],
        ansB64: _e("OPT_D"),
        correctLabel: "Opsi D ((1), (3), dan (4) saja)",
        expB64: _e(
          "<ol class='list-decimal pl-5 space-y-1.5 text-sm'>" +
          "<li><strong>Pernyataan (1) Benar:</strong> Diskon 1 $= 20\\% \\times 500.000 = 100.000 \\Rightarrow$ sisa <span class='text-red-600 font-bold'>$\\text{Rp}400.000$</span>.</li>" +
          "<li><strong>Pernyataan (2) Salah:</strong> Diskon $10\\%$ dihitung dari harga setelah diskon 1 (<span class='text-red-600 font-bold'>bukan harga awal!</span>): $400.000 - 40.000 = \\text{Rp}360.000$ (bukan $\\text{Rp}350.000$).</li>" +
          "<li><strong>Pernyataan (3) Benar:</strong> $\\text{PPN} = 11\\% \\times 360.000 =$ <span class='text-red-600 font-bold'>$\\text{Rp}39.600$</span>.</li>" +
          "<li><strong>Pernyataan (4) Benar:</strong> Total bayar $= 360.000 + 39.600 = \\text{Rp}399.600$. Jadi benar (1), (3), dan (4) (Opsi D).</li>" +
          "</ol>"
        )
      },
      {
        no: 5,
        topik: "Perbandingan",
        subtopik: "Perbandingan Berbalik Nilai",
        format: "PG_5",
        passageHtml: "",
        promptHtml:
          "<p>Suatu proyek renovasi gedung perkantoran direncanakan selesai dalam waktu $40$ hari apabila dikerjakan oleh $18$ orang pekerja terampil. Setelah proyek tersebut berjalan selama $12$ hari, pekerjaan terpaksa dihentikan sementara selama $4$ hari akibat cuaca ekstrem.</p>" +
          "<p class='mt-2'>Agar proyek renovasi tersebut dapat diselesaikan tepat waktu sesuai rencana awal, jumlah <strong>tambahan pekerja</strong> yang diperlukan adalah ...</p>",
        options: [
          { id: "OPT_A", label: "A", html: "$2$ orang" },
          { id: "OPT_B", label: "B", html: "$3$ orang" },
          { id: "OPT_C", label: "C", html: "$4$ orang" },
          { id: "OPT_D", label: "D", html: "$5$ orang" },
          { id: "OPT_E", label: "E", html: "$6$ orang" }
        ],
        ansB64: _e("OPT_B"),
        correctLabel: "Opsi B (3 orang)",
        expB64: _e(
          "<ol class='list-decimal pl-5 space-y-1.5 text-sm'>" +
          "<li>Hitung sisa hari normal setelah jalan $12$ hari: $40 - 12 = 28$ hari (beban sisa $= 28 \\times 18 = 504$ orang-hari).</li>" +
          "<li>Kurangi waktu libur $4$ hari: sisa hari efektif $= 28 - 4 =$ <span class='text-red-600 font-bold'>$24$ hari</span>.</li>" +
          "<li>Cari total pekerja baru: $x = \\frac{28 \\times 18}{24} = \\frac{504}{24} =$ <span class='text-red-600 font-bold'>$21$ pekerja</span>.</li>" +
          "<li>Jangan lupa yang ditanya <span class='text-red-600 font-bold'>tambahan pekerja</span>: $21 - 18 = 3$ orang (Opsi B).</li>" +
          "</ol>"
        )
      },
      {
        no: 6,
        topik: "Perbandingan",
        subtopik: "Perbandingan Senilai (Kecukupan Data)",
        format: "PG_5",
        passageHtml: "",
        promptHtml:
          "<p>Sebuah mesin otomatis pembuat batako presisi tinggi dapat memproduksi sejumlah $A$ buah batako dalam durasi $t$ jam kerja secara konstan. Berapakah jumlah total batako yang dapat diproduksi oleh mesin tersebut jika dibiarkan bekerja terus-menerus selama $8$ jam?</p>" +
          "<p class='mt-2'>Putuskan apakah pernyataan (1) dan (2) berikut cukup untuk menjawab pertanyaan tersebut.</p>" +
          "<ol class='list-none pl-2 space-y-1 my-2 text-sm'>" +
          "<li>(1) Satu unit mesin tersebut mampu memproduksi sebanyak $120$ batako dalam waktu $3$ jam.</li>" +
          "<li>(2) Jika jumlah mesin ditambah menjadi dua unit dengan tingkat efisiensi yang sama, total produksi yang dihasilkan adalah $480$ batako dalam waktu $6$ jam.</li>" +
          "</ol>",
        options: [
          { id: "OPT_A", label: "A", html: "Pernyataan (1) SAJA cukup untuk menjawab pertanyaan, tetapi pernyataan (2) saja tidak cukup." },
          { id: "OPT_B", label: "B", html: "Pernyataan (2) SAJA cukup untuk menjawab pertanyaan, tetapi pernyataan (1) saja tidak cukup." },
          { id: "OPT_C", label: "C", html: "DUA pernyataan BERSAMA-SAMA cukup untuk menjawab pertanyaan, tetapi SATU pernyataan SAJA tidak cukup." },
          { id: "OPT_D", label: "D", html: "Pernyataan (1) SAJA cukup dan pernyataan (2) SAJA cukup." },
          { id: "OPT_E", label: "E", html: "Pernyataan (1) dan pernyataan (2) tidak cukup untuk menjawab pertanyaan tersebut." }
        ],
        ansB64: _e("OPT_D"),
        correctLabel: "Opsi D ((1) SAJA cukup dan (2) SAJA cukup)",
        expB64: _e(
          "<ol class='list-decimal pl-5 space-y-1.5 text-sm'>" +
          "<li>Target kita hanya butuh <span class='text-red-600 font-bold'>laju produksi $1$ mesin per jam ($r$)</span>, lalu dikali $8$ jam.</li>" +
          "<li><strong>Cek (1):</strong> $r = \\frac{120}{3} = 40$ batako/jam $\\Rightarrow 8$ jam $= 320$ batako (<span class='text-red-600 font-bold'>CUKUP</span>).</li>" +
          "<li><strong>Cek (2):</strong> $2$ mesin menghasilkan $\\frac{480}{6} = 80$ batako/jam $\\Rightarrow 1$ mesin $= \\frac{80}{2} = 40$ batako/jam $\\Rightarrow 8$ jam $= 320$ batako (<span class='text-red-600 font-bold'>CUKUP</span>).</li>" +
          "<li>Karena masing-masing cukup secara terpisah, jawabannya Opsi D.</li>" +
          "</ol>"
        )
      },
      {
        no: 7,
        topik: "Persamaan Garis Lurus",
        subtopik: "Gradien, Tegak Lurus, & Sejajar",
        format: "PG_5",
        passageHtml: "",
        promptHtml:
          "<p>Sebuah garis lurus $L$ diketahui melalui titik koordinat $(2, -3)$ serta memiliki arah tegak lurus terhadap garis lain yang memiliki persamaan $2x - 3y + 6 = 0$.</p>" +
          "<p class='mt-2'>Perhatikan beberapa pernyataan terkait karakteristik garis $L$ di bawah ini:</p>" +
          "<ol class='list-none pl-2 space-y-1 my-2 text-sm'>" +
          "<li>(1) Gradien atau tingkat kemiringan garis $L$ bernilai $-\\frac{3}{2}$.</li>" +
          "<li>(2) Garis $L$ melintasi titik pusat koordinat kartesius $(0, 0)$.</li>" +
          "<li>(3) Garis $L$ sejajar dengan garis lurus yang berpersamaan $6x + 4y - 5 = 0$.</li>" +
          "<li>(4) Garis $L$ memotong sumbu-$Y$ tepat di koordinat titik $(0, -3)$.</li>" +
          "</ol>" +
          "<p>Pernyataan yang bernilai benar ditunjukkan oleh nomor ...</p>",
        options: [
          { id: "OPT_A", label: "A", html: "(1), (2), dan (3) saja" },
          { id: "OPT_B", label: "B", html: "(1) dan (3) saja" },
          { id: "OPT_C", label: "C", html: "(2) dan (4) saja" },
          { id: "OPT_D", label: "D", html: "(4) saja" },
          { id: "OPT_E", label: "E", html: "Semua pernyataan benar" }
        ],
        ansB64: _e("OPT_A"),
        correctLabel: "Opsi A ((1), (2), dan (3) saja)",
        expB64: _e(
          "<ol class='list-decimal pl-5 space-y-1.5 text-sm'>" +
          "<li>Cari gradien garis bantu: $2x - 3y + 6 = 0 \\Rightarrow m_1 = \\frac{2}{3}$. Karena tegak lurus ($m_1 \\cdot m_2 = -1$), maka <span class='text-red-600 font-bold'>$m_L = -\\frac{3}{2}$</span> $\\rightarrow$ <strong>(1) Benar</strong>.</li>" +
          "<li>Susun persamaan garis $L$ lewat $(2, -3)$: $y + 3 = -\\frac{3}{2}(x - 2) \\Rightarrow y = -\\frac{3}{2}x$ atau <span class='text-red-600 font-bold'>$3x + 2y = 0$</span>.</li>" +
          "<li>Uji $(0,0)$: $3(0) + 2(0) = 0$ $\\rightarrow$ <strong>(2) Benar</strong>, sekaligus memotong sumbu-$Y$ di $(0,0)$, bukan $(0,-3)$ $\\rightarrow$ <strong>(4) Salah</strong>.</li>" +
          "<li>Garis $6x + 4y - 5 = 0$ punya gradien $m = -\\frac{6}{4} = -\\frac{3}{2}$ (sama dengan $m_L$, sejajar) $\\rightarrow$ <strong>(3) Benar</strong>. Jawaban: Opsi A.</li>" +
          "</ol>"
        )
      },
      {
        no: 8,
        topik: "Persamaan Garis Lurus",
        subtopik: "Titik Potong & Hubungan Kuantitas (P vs Q)",
        format: "PG_5",
        passageHtml: "",
        promptHtml:
          "<p>Dua buah garis lurus masing-masing didefinisikan oleh persamaan $g_1 : ax + by = 6$ dan $g_2 : bx - ay = -2$. Diketahui kedua garis tersebut berpotongan tegak lurus tepat di koordinat $(2, 2)$.</p>" +
          "<p class='mt-2'>Berdasarkan informasi di atas, tentukan hubungan kuantitas $P$ dan $Q$ yang tepat pada tabel berikut.</p>" +
          "<div class='overflow-x-auto my-3'><table class='w-full text-sm border border-slate-300 rounded-lg'>" +
          "<thead><tr class='bg-slate-100 text-slate-800'><th class='border border-slate-300 px-3 py-2 text-center'>Kuantitas $P$</th><th class='border border-slate-300 px-3 py-2 text-center'>Kuantitas $Q$</th></tr></thead>" +
          "<tbody><tr><td class='border border-slate-300 px-3 py-2 text-center'>$a^2 + b^2 + 2$</td><td class='border border-slate-300 px-3 py-2 text-center'>$12$</td></tr></tbody></table></div>",
        options: [
          { id: "OPT_A", label: "A", html: "$P > \\frac{1}{2}Q$" },
          { id: "OPT_B", label: "B", html: "$P < \\frac{1}{2}Q$" },
          { id: "OPT_C", label: "C", html: "$P = \\frac{1}{2}Q$" },
          { id: "OPT_D", label: "D", html: "$P = Q$" },
          { id: "OPT_E", label: "E", html: "Hubungan antara $P$ dan $Q$ tidak dapat ditentukan." }
        ],
        ansB64: _e("OPT_A"),
        correctLabel: "Opsi A (P > 1/2 Q)",
        expB64: _e(
          "<ol class='list-decimal pl-5 space-y-1.5 text-sm'>" +
          "<li>Substitusi titik potong $(2, 2)$ ke kedua garis:<br>$g_1: 2a + 2b = 6 \\Rightarrow$ <span class='text-red-600 font-bold'>$a + b = 3$</span>.<br>$g_2: 2b - 2a = -2 \\Rightarrow$ <span class='text-red-600 font-bold'>$a - b = 1$</span>.</li>" +
          "<li>Eliminasi: $(a + b) + (a - b) = 4 \\Rightarrow 2a = 4 \\Rightarrow a = 2$, lalu $b = 1$.</li>" +
          "<li>Hitung $P = 2^2 + 1^2 + 2 =$ <span class='text-red-600 font-bold'>$7$</span>, sedangkan $\\frac{1}{2}Q = \\frac{1}{2}(12) = 6$.</li>" +
          "<li>Karena $7 > 6$, maka <span class='text-red-600 font-bold'>$P > \\frac{1}{2}Q$</span> (Opsi A).</li>" +
          "</ol>"
        )
      },
      {
        no: 9,
        topik: "Matriks",
        subtopik: "Sifat Determinan Perkalian Matriks",
        format: "PG_5",
        passageHtml: "",
        promptHtml:
          "<p>Diketahui matriks $A = \\begin{pmatrix} x & 2 \\\\ 3 & x - 1 \\end{pmatrix}$ dan $B = \\begin{pmatrix} 2 & 1 \\\\ -1 & 3 \\end{pmatrix}$. Jika determinan dari perkalian matriks $AB$ bernilai $42$ ($\\det(AB) = 42$), maka nilai variabel $x$ positif ($x > 0$) yang memenuhi persamaan tersebut adalah ...</p>",
        options: [
          { id: "OPT_A", label: "A", html: "$2$" },
          { id: "OPT_B", label: "B", html: "$3$" },
          { id: "OPT_C", label: "C", html: "$4$" },
          { id: "OPT_D", label: "D", html: "$5$" },
          { id: "OPT_E", label: "E", html: "$6$" }
        ],
        ansB64: _e("OPT_C"),
        correctLabel: "Opsi C (4)",
        expB64: _e(
          "<ol class='list-decimal pl-5 space-y-1.5 text-sm'>" +
          "<li>Jangan kalikan matriksnya dulu! Pakai sifat cepat: <span class='text-red-600 font-bold'>$\\det(AB) = \\det(A) \\cdot \\det(B)$</span>.</li>" +
          "<li>Hitung masing-masing determinan: $\\det(B) = (2)(3) - (1)(-1) = 7$, dan $\\det(A) = x(x - 1) - 6 = x^2 - x - 6$.</li>" +
          "<li>Masukkan ke persamaan: $(x^2 - x - 6) \\cdot 7 = 42 \\Rightarrow x^2 - x - 6 = 6 \\Rightarrow x^2 - x - 12 = 0$.</li>" +
          "<li>Faktorkan: $(x - 4)(x + 3) = 0 \\Rightarrow x = 4$ atau $x = -3$. Karena diminta <span class='text-red-600 font-bold'>$x > 0$</span>, ambil $x = 4$ (Opsi C).</li>" +
          "</ol>"
        )
      },
      {
        no: 10,
        topik: "Matriks",
        subtopik: "Persamaan Matriks Linear ke SPLDV",
        format: "ISIAN_ANGKA",
        passageHtml: "",
        promptHtml:
          "<p>Diberikan persamaan matriks linear dua variabel berbentuk:</p>" +
          "<p class='my-2 text-center'>$\\begin{pmatrix} 2 & 3 \\\\ 1 & 2 \\end{pmatrix} \\begin{pmatrix} x \\\\ y \\end{pmatrix} = \\begin{pmatrix} 12 \\\\ 7 \\end{pmatrix}$</p>" +
          "<p>Nilai dari operasi bentuk aljabar $3x + y$ adalah ... <em>(Ketik hanya bilangan bulat positif tanpa spasi)</em></p>",
        inputPlaceholder: "Ketik bilangan bulat...",
        ansB64: _e("11"),
        correctLabel: "11",
        expB64: _e(
          "<ol class='list-decimal pl-5 space-y-1.5 text-sm'>" +
          "<li>Kalikan baris dengan kolom menjadi SPLDV: <span class='text-red-600 font-bold'>$2x + 3y = 12$</span> dan <span class='text-red-600 font-bold'>$x + 2y = 7$</span>.</li>" +
          "<li>Dari persamaan kedua, $x = 7 - 2y$. Substitusi ke persamaan pertama: $2(7 - 2y) + 3y = 12 \\Rightarrow 14 - y = 12 \\Rightarrow y = 2$.</li>" +
          "<li>Cari $x = 7 - 2(2) = 3$.</li>" +
          "<li>Hitung target: $3x + y = 3(3) + 2 =$ <span class='text-red-600 font-bold'>$11$</span>.</li>" +
          "</ol>"
        )
      }
    ]
  };

  window.ARSIP_BANK["PK1"] = data;
})();