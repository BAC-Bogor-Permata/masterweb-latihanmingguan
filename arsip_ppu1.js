(function () {
  "use strict";
  function _e(s) {
    return btoa(unescape(encodeURIComponent(s)));
  }

  window.ARSIP_BANK = window.ARSIP_BANK || {};

  var WACANA_1 =
    "<h4 class='font-bold text-slate-900 mb-2'>WACANA 1 (Untuk Soal Nomor 1–4)</h4>" +
    "<p class='mb-2'><strong>Paragraf 1</strong><br>Perubahan iklim global yang kian ekstrem menimbulkan tantangan serius bagi sektor pertanian di Indonesia. Fenomena pergeseran musim tanam serta ketidakpastian pola curah hujan menyebabkan penurunan produktivitas komoditas pangan utama, seperti padi dan jagung. Berdasarkan laporan Kementerian Pertanian, tingkat kegagalan panen di wilayah pesisir dan dataran rendah meningkat hingga 18% dalam tiga tahun terakhir akibat banjir rob dan kekeringan berkepanjangan. Kondisi ini mengancam ketahanan pangan nasional jika tidak diimbangi dengan strategi mitigasi yang adaptif.</p>" +
    "<p><strong>Paragraf 2</strong><br>Guna mengatasi ancaman tersebut, pemerintah bersama para peneliti mulai mengembangkan teknologi pertanian cerdas (<em>smart farming</em>) berbasis ilmu pengetahuan. Penggunaan varietas benih unggul yang tahan kekeringan serta penerapan sistem irigasi presisi menjadi fokus utama transformasi ini. Selain itu, pelatihan literasi iklim bagi petani pedesaan terus digalakkan agar mereka mampu membaca tanda-tanda alam secara saintifik. Hasil uji coba di beberapa daerah menunjukkan bahwa penerapan metode baru ini berhasil menekan tingkat kegagalan panen sebesar 12% dan meningkatkan pendapatan petani lokal.</p>";

  var WACANA_2 =
    "<h4 class='font-bold text-slate-900 mb-2'>WACANA 2 (Untuk Soal Nomor 5–8)</h4>" +
    "<p class='mb-2'><strong>Paragraf 1</strong><br>Integrasi Kecerdasan Buatan (<em>Artificial Intelligence</em>/AI) ke dalam sistem pendidikan nasional membawa perubahan mendasar pada gaya belajar siswa. Aplikasi berbasis AI mampu memberikan materi pembelajaran yang dipersonalisasi sesuai dengan kecepatan dan tingkat pemahaman masing-masing individu. Hal ini mempercepat penguasaan konsep-konsep rumit dalam mata pelajaran sains dan bahasa. Kendati demikian, ketergantungan yang berlebihan pada alat bantu digital berpotensi menurunkan daya kritis serta kemampuan analisis mendalam jika siswa tidak dilatih untuk memverifikasi ulang informasi yang disajikan oleh sistem.</p>" +
    "<p><strong>Paragraf 2</strong><br>Di sisi lain, kesenjangan akses teknologi antara wilayah perkotaan dan daerah tertinggal, terdepan, dan terluar (3T) masih menjadi tantangan utama. Sekolah di kota besar dapat dengan mudah memanfaatkan infrastruktur AI secara optimal, sementara sekolah di daerah 3T masih terkendala keterbatasan jaringan internet dan fasilitas komputer. Jika ketimpangan infrastruktur ini tidak segera ditangani melalui kebijakan pemerataan digital, keberadaan AI justru akan memperlebar jurang kualitas pendidikan antarwilayah di Indonesia.</p>";

  var WACANA_3 =
    "<h4 class='font-bold text-slate-900 mb-2'>WACANA 3 (Untuk Soal Nomor 9–10)</h4>" +
    "<p class='mb-2'><strong>Paragraf 1</strong><br>Perkembangan arus globalisasi dan dominasi bahasa asing dalam ruang digital mengancam kelestarian bahasa daerah di Indonesia. Menurut data Badan Bahasa, dari 718 bahasa daerah yang teridentifikasi, puluhan di antaranya berada dalam status terancam punah karena berkurangnya penutur muda. Generasi muda cenderung lebih nyaman menggunakan bahasa Indonesia atau bahasa asing dalam komunikasi sehari-hari maupun di media sosial. Kondisi ini mempercepat pergeseran bahasa (<em>language shift</em>) dari bahasa ibu menuju bahasa modern.</p>" +
    "<p><strong>Paragraf 2</strong><br>Upaya revitalisasi bahasa daerah memerlukan pendekatan kontekstual yang memanfaatkan media digital itu sendiri. Pembuatan konten kreatif seperti animasi, gim edukatif, dan lagu berbahasa daerah di platform media sosial terbukti efektif menarik minat generasi muda. Selain itu, penguatan kurikulum muatan lokal di sekolah dan pembiasaan tutur di lingkungan keluarga menjadi fondasi utama. Sinergi antara teknologi modern dan komitmen komunitas lokal diyakini mampu menjaga eksistensi kekayaan bahasa Nusantara di era modern.</p>";

  var data = {
    kode_arsip: "PPU1",
    title: "Pengetahuan & Pemahaman Umum — Wacana (PPU1)",
    periode: "3-9 Agustus 2026",
    items: [
      {
        no: 1,
        topik: "Pemahaman Wacana",
        subtopik: "Pernyataan Sesuai Isi Paragraf",
        format: "PG_5",
        passageHtml: WACANA_1,
        promptHtml:
          "<p>Berdasarkan Paragraf 1, manakah pernyataan berikut yang <strong>SESUAI</strong> dengan isi wacana?</p>",
        options: [
          { id: "OPT_A", label: "A", html: "Kegagalan panen padi dan jagung di wilayah dataran tinggi meningkat sebesar $18\\%$." },
          { id: "OPT_B", label: "B", html: "Pergeseran musim tanam merupakan satu-satunya faktor penyebab penurunan hasil panen." },
          { id: "OPT_C", label: "C", html: "Tingkat kegagalan panen di wilayah pesisir mengalami peningkatan akibat banjir rob dan kekeringan." },
          { id: "OPT_D", label: "D", html: "Pemerintah telah berhasil menghentikan seluruh dampak perubahan iklim global di sektor pertanian." },
          { id: "OPT_E", label: "E", html: "Produktivitas tanaman jagung meningkat pesat di tengah ketidakpastian pola curah hujan." }
        ],
        ansB64: _e("OPT_C"),
        correctLabel: "Opsi C",
        expB64: _e(
          "<ol class='list-decimal pl-5 space-y-1.5 text-sm'>" +
          "<li>Cocokkan langsung kalimat ke-3 P1: tingkat kegagalan panen di <span class='text-red-600 font-bold'>wilayah pesisir dan dataran rendah</span> meningkat akibat <span class='text-red-600 font-bold'>banjir rob dan kekeringan</span>.</li>" +
          "<li>Opsi A salah lokasi (\"dataran tinggi\"), sedangkan Opsi B &amp; D memakai kata mutlak (\"satu-satunya\", \"seluruh\"). Jawaban: Opsi C.</li>" +
          "</ol>"
        )
      },
      {
        no: 2,
        topik: "Pemahaman Wacana",
        subtopik: "Informasi Eksplisit Solusi",
        format: "PG_5",
        passageHtml: WACANA_1,
        promptHtml:
          "<p>Berdasarkan Paragraf 2, langkah konkret yang dilakukan untuk menanggulangi ancaman kegagalan panen adalah ...</p>",
        options: [
          { id: "OPT_A", label: "A", html: "Menghentikan kegiatan pertanian di wilayah dataran rendah yang rawan banjir." },
          { id: "OPT_B", label: "B", html: "Membagikan benih biasa secara gratis kepada seluruh penduduk daerah perkotaan." },
          { id: "OPT_C", label: "C", html: "Mengembangkan varietas benih tahan kekeringan dan menerapkan sistem irigasi presisi." },
          { id: "OPT_D", label: "D", html: "Mewajibkan petani meninggalkan seluruh tradisi lokal secara mendadak." },
          { id: "OPT_E", label: "E", html: "Mengalihkan lahan pertanian padi menjadi kawasan industri berbasis teknologi." }
        ],
        ansB64: _e("OPT_C"),
        correctLabel: "Opsi C",
        expB64: _e(
          "<ol class='list-decimal pl-5 space-y-1.5 text-sm'>" +
          "<li>Cek kalimat ke-2 P2 secara tersurat: fokus utama transformasi adalah <span class='text-red-600 font-bold'>varietas benih unggul tahan kekeringan</span> dan <span class='text-red-600 font-bold'>sistem irigasi presisi</span>.</li>" +
          "<li>Pilihan yang persis sesuai adalah Opsi C.</li>" +
          "</ol>"
        )
      },
      {
        no: 3,
        topik: "Pemahaman Wacana",
        subtopik: "Pernyataan Tidak Sesuai",
        format: "PG_5",
        passageHtml: WACANA_1,
        promptHtml:
          "<p>Pernyataan berikut yang <strong>TIDAK SESUAI</strong> dengan wacana di atas adalah ...</p>",
        options: [
          { id: "OPT_A", label: "A", html: "Fenomena perubahan iklim berdampak langsung pada produktivitas padi dan jagung." },
          { id: "OPT_B", label: "B", html: "Pelatihan literasi iklim bertujuan agar petani mampu membaca fenomena alam secara ilmiah." },
          { id: "OPT_C", label: "C", html: "Penerapan metode <em>smart farming</em> terbukti berhasil menekan tingkat kegagalan panen." },
          { id: "OPT_D", label: "D", html: "Penurunan tingkat kegagalan panen sebesar $12\\%$ tercapai setelah uji coba metode baru." },
          { id: "OPT_E", label: "E", html: "Seluruh petani di wilayah Indonesia telah menguasai sistem irigasi presisi secara sempurna." }
        ],
        ansB64: _e("OPT_E"),
        correctLabel: "Opsi E",
        expB64: _e(
          "<ol class='list-decimal pl-5 space-y-1.5 text-sm'>" +
          "<li>Awas kata ekstrem <span class='text-red-600 font-bold'>\"Seluruh petani ... secara sempurna\"</span> pada Opsi E!</li>" +
          "<li>Kalimat terakhir P2 jelas menulis bahwa metode baru tersebut baru <span class='text-red-600 font-bold'>hasil uji coba di beberapa daerah</span>. Jadi yang tidak sesuai adalah Opsi E.</li>" +
          "</ol>"
        )
      },
      {
        no: 4,
        topik: "Hubungan Antarparagraf",
        subtopik: "Koherensi Masalah–Solusi",
        format: "PG_5",
        passageHtml: WACANA_1,
        promptHtml:
          "<p>Manakah yang paling tepat menggambarkan hubungan antara <strong>Paragraf 1</strong> dan <strong>Paragraf 2</strong>?</p>",
        options: [
          { id: "OPT_A", label: "A", html: "Paragraf 2 membantah keberadaan tantangan pertanian yang dijelaskan pada Paragraf 1." },
          { id: "OPT_B", label: "B", html: "Paragraf 2 menyajikan solusi konkret atas permasalahan ancaman pertanian pada Paragraf 1." },
          { id: "OPT_C", label: "C", html: "Paragraf 1 membandingkan tingkat kegagalan panen di Indonesia dengan negara tetangga." },
          { id: "OPT_D", label: "D", html: "Paragraf 2 menjelaskan dampak negatif dari penggunaan teknologi pertanian modern." },
          { id: "OPT_E", label: "E", html: "Paragraf 1 memaparkan keberhasilan program pertanian yang dilanjutkan pada Paragraf 2." }
        ],
        ansB64: _e("OPT_B"),
        correctLabel: "Opsi B",
        expB64: _e(
          "<ol class='list-decimal pl-5 space-y-1.5 text-sm'>" +
          "<li>Lihat kalimat pembuka P2: <span class='text-red-600 font-bold'>\"Guna mengatasi ancaman tersebut...\"</span>.</li>" +
          "<li>P1 memaparkan <span class='text-red-600 font-bold'>masalah</span> (gagal panen karena iklim), lalu P2 menghadirkan <span class='text-red-600 font-bold'>solusi konkretnya</span> (smart farming, benih unggul, irigasi presisi). Jawaban: Opsi B.</li>" +
          "</ol>"
        )
      },
      {
        no: 5,
        topik: "Pemahaman Wacana",
        subtopik: "Verifikasi Fakta (Benar / Salah)",
        format: "PGK_TABEL",
        passageHtml: WACANA_2,
        promptHtml:
          "<p>Tentukan <strong>Benar</strong> atau <strong>Salah</strong> untuk setiap pernyataan berikut berdasarkan isi Wacana 2!</p>",
        rows: [
          { id: "R1", html: "Aplikasi AI mampu menyesuaikan materi pembelajaran dengan kecepatan belajar setiap siswa." },
          { id: "R2", html: "Penggunaan AI secara berlebihan dapat mengasah ketajaman analisis mendalam siswa secara otomatis." },
          { id: "R3", html: "Keterbatasan jaringan internet di daerah 3T menjadi hambatan dalam pemanfaatan AI secara merata." },
          { id: "R4", html: "Keberadaan AI dipastikan akan langsung menghilangkan kesenjangan kualitas pendidikan antarwilayah." }
        ],
        colLabels: ["Benar", "Salah"],
        colCodes: ["B", "S"],
        ansB64: _e("1B-2S-3B-4S"),
        correctLabel: "1-Benar, 2-Salah, 3-Benar, 4-Salah",
        expB64: _e(
          "<ol class='list-decimal pl-5 space-y-1.5 text-sm'>" +
          "<li><strong>Baris 1 (Benar):</strong> Sesuai kalimat ke-2 P1 (materi dipersonalisasi sesuai kecepatan individu).</li>" +
          "<li><strong>Baris 2 (Salah):</strong> Terbalik dengan teks! Ketergantungan berlebih justru berpotensi <span class='text-red-600 font-bold'>menurunkan daya kritis &amp; analisis</span>.</li>" +
          "<li><strong>Baris 3 (Benar):</strong> Sesuai kalimat ke-2 P2 tentang kendala internet &amp; komputer di daerah 3T.</li>" +
          "<li><strong>Baris 4 (Salah):</strong> Tanpa pemerataan digital, AI justru <span class='text-red-600 font-bold'>memperlebar jurang kualitas</span>.</li>" +
          "</ol>"
        )
      },
      {
        no: 6,
        topik: "Pemahaman Wacana",
        subtopik: "Evaluasi Pernyataan Majemuk",
        format: "PG_5",
        passageHtml: WACANA_2,
        promptHtml:
          "<p>Manakah pernyataan-pernyataan berikut yang <strong>SESUAI</strong> dengan isi Wacana 2?</p>" +
          "<ol class='list-none pl-2 space-y-1 my-2 text-sm'>" +
          "<li>(1) Aplikasi AI mempermudah pemahaman konsep rumit sains dan bahasa.</li>" +
          "<li>(2) Seluruh sekolah di daerah 3T sudah memiliki fasilitas komputer yang memadai.</li>" +
          "<li>(3) Verifikasi ulang informasi diperlukan agar siswa tidak tergantung secara kaku pada AI.</li>" +
          "<li>(4) Pemerataan infrastruktur digital diperlukan untuk mencegah pelebaran jurang kualitas pendidikan.</li>" +
          "</ol>",
        options: [
          { id: "OPT_A", label: "A", html: "(1), (2), dan (3)" },
          { id: "OPT_B", label: "B", html: "(1), (3), dan (4)" },
          { id: "OPT_C", label: "C", html: "(2) dan (4)" },
          { id: "OPT_D", label: "D", html: "(3) dan (4)" },
          { id: "OPT_E", label: "E", html: "Semua pernyataan benar" }
        ],
        ansB64: _e("OPT_B"),
        correctLabel: "Opsi B ((1), (3), dan (4))",
        expB64: _e(
          "<ol class='list-decimal pl-5 space-y-1.5 text-sm'>" +
          "<li>Eliminasi cepat lewat <span class='text-red-600 font-bold'>Pernyataan (2)</span>: P2 jelas menyatakan sekolah daerah 3T masih terkendala fasilitas komputer (jadi (2) <span class='text-red-600 font-bold'>SALAH</span>).</li>" +
          "<li>Hapus opsi yang memuat angka (2) (A, C, E). Karena (1) juga benar sesuai P1, maka jawabannya (1), (3), dan (4) (Opsi B).</li>" +
          "</ol>"
        )
      },
      {
        no: 7,
        topik: "Pemahaman Wacana",
        subtopik: "Inferensi Dampak",
        format: "PG_5",
        passageHtml: WACANA_2,
        promptHtml:
          "<p>Berdasarkan Paragraf 2, dampak yang <strong>PALING MUNGKIN</strong> terjadi jika pemerintah tidak melaksanakan kebijakan pemerataan digital adalah ...</p>",
        options: [
          { id: "OPT_A", label: "A", html: "Siswa di daerah 3T akan beralih menggunakan buku cetak berbasis kecerdasan buatan." },
          { id: "OPT_B", label: "B", html: "Kualitas pendidikan di daerah 3T akan menyamai mutu sekolah-sekolah unggulan perkotaan." },
          { id: "OPT_C", label: "C", html: "Kesenjangan mutu pendidikan antara wilayah kota besar dan daerah 3T akan semakin lebar." },
          { id: "OPT_D", label: "D", html: "Aplikasi AI pendidikan tidak lagi dapat diakses oleh sekolah-sekolah di kota besar." },
          { id: "OPT_E", label: "E", html: "Daya kritis siswa di daerah perkotaan akan mengalami penurunan drastis secara tiba-tiba." }
        ],
        ansB64: _e("OPT_C"),
        correctLabel: "Opsi C",
        expB64: _e(
          "<ol class='list-decimal pl-5 space-y-1.5 text-sm'>" +
          "<li>Baca kalimat terakhir P2: jika ketimpangan infrastruktur tidak ditangani lewat pemerataan digital, AI justru akan <span class='text-red-600 font-bold'>\"memperlebar jurang kualitas pendidikan antarwilayah\"</span>.</li>" +
          "<li>Parafrasa langsungnya adalah Opsi C.</li>" +
          "</ol>"
        )
      },
      {
        no: 8,
        topik: "Pemahaman Wacana",
        subtopik: "Lokasi Informasi Spesifik",
        format: "ISIAN_ANGKA",
        passageHtml: WACANA_2,
        promptHtml:
          "<p>Berdasarkan Wacana 2, pada <strong>paragraf berapakah</strong> dijelaskan mengenai risiko penurunan daya kritis siswa akibat ketergantungan pada alat bantu digital? <em>(Ketik hanya angka bulat tanpa spasi)</em></p>",
        inputPlaceholder: "Ketik angka paragraf...",
        ansB64: _e("1"),
        correctLabel: "1",
        expB64: _e(
          "<ol class='list-decimal pl-5 space-y-1.5 text-sm'>" +
          "<li>Cari kata kunci <span class='text-red-600 font-bold'>\"menurunkan daya kritis\"</span> pada Wacana 2.</li>" +
          "<li>Kalimat tersebut terletak di bagian akhir <span class='text-red-600 font-bold'>Paragraf 1</span>. Jadi jawabannya adalah <span class='text-red-600 font-bold'>1</span>.</li>" +
          "</ol>"
        )
      },
      {
        no: 9,
        topik: "Pemahaman Wacana",
        subtopik: "Verifikasi Fakta (Benar / Salah)",
        format: "PGK_TABEL",
        passageHtml: WACANA_3,
        promptHtml:
          "<p>Tentukan apakah pernyataan-pernyataan berikut <strong>BENAR</strong> atau <strong>SALAH</strong> berdasarkan informasi pada Wacana 3!</p>",
        rows: [
          { id: "R1", html: "Berkurangnya penutur muda menjadi salah satu penyebab terancam punahnya bahasa daerah." },
          { id: "R2", html: "Penggunaan media sosial secara otomatis menjadi penyebab tunggal kepunahan seluruh bahasa daerah." },
          { id: "R3", html: "Konten digital kreatif seperti gim edukatif dapat dijadikan sarana revitalisasi bahasa daerah." },
          { id: "R4", html: "Pembiasaan tutur bahasa daerah di lingkungan keluarga tidak lagi memiliki peran penting." }
        ],
        colLabels: ["Benar", "Salah"],
        colCodes: ["B", "S"],
        ansB64: _e("1B-2S-3B-4S"),
        correctLabel: "1-Benar, 2-Salah, 3-Benar, 4-Salah",
        expB64: _e(
          "<ol class='list-decimal pl-5 space-y-1.5 text-sm'>" +
          "<li><strong>Baris 1 (Benar):</strong> Sesuai kalimat ke-2 P1 (terancam punah karena berkurangnya penutur muda).</li>" +
          "<li><strong>Baris 2 (Salah):</strong> Awas kata <span class='text-red-600 font-bold'>\"penyebab tunggal\"</span> — di P2 media sosial justru dipakai sebagai sarana revitalisasi!</li>" +
          "<li><strong>Baris 3 (Benar):</strong> Sesuai P2 (animasi, gim edukatif, dan lagu berbahasa daerah efektif menarik generasi muda).</li>" +
          "<li><strong>Baris 4 (Salah):</strong> Teks justru menyebut pembiasaan di keluarga sebagai <span class='text-red-600 font-bold'>\"fondasi utama\"</span>.</li>" +
          "</ol>"
        )
      },
      {
        no: 10,
        topik: "Pemahaman Wacana",
        subtopik: "Informasi Data Eksplisit",
        format: "ISIAN_ANGKA",
        passageHtml: WACANA_3,
        promptHtml:
          "<p>Berdasarkan Wacana 3, berapa <strong>jumlah total bahasa daerah di Indonesia</strong> yang telah teridentifikasi oleh Badan Bahasa? <em>(Ketik hanya angka bulat tanpa spasi atau satuan)</em></p>",
        inputPlaceholder: "Ketik bilangan bulat...",
        ansB64: _e("718"),
        correctLabel: "718",
        expB64: _e(
          "<ol class='list-decimal pl-5 space-y-1.5 text-sm'>" +
          "<li>Pindai cepat angka pada kalimat ke-2 Paragraf 1: <em>\"Menurut data Badan Bahasa, dari <span class='text-red-600 font-bold'>718</span> bahasa daerah yang teridentifikasi...\"</em>.</li>" +
          "<li>Jadi jawaban pastinya adalah <span class='text-red-600 font-bold'>718</span>.</li>" +
          "</ol>"
        )
      }
    ]
  };

  window.ARSIP_BANK["PPU1"] = data;
})();