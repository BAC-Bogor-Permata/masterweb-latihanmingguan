(function () {
  "use strict";
  function _e(s) {
    return btoa(unescape(encodeURIComponent(s)));
  }

  window.ARSIP_BANK = window.ARSIP_BANK || {};

  var data = {
    kode_arsip: "PU1",
    title: "Penalaran Umum — Penalaran Induktif (PU1)",
    periode: "27 Juli-2 Agustus 2026",
    items: [
      {
        no: 1,
        topik: "Kesesuaian Pernyataan",
        subtopik: "Simpulan Induktif Pasti Benar",
        format: "PG_5",
        passageHtml: "",
        promptHtml:
          "<p>Penggunaan kendaraan listrik di Kota A meningkat pesat dalam dua tahun terakhir. Penjualan sepeda motor listrik tercatat meningkat hingga $150\\%$. Namun, tingkat kemacetan lalu lintas di jalan-jalan utama Kota A tidak mengalami penurunan yang signifikan.</p>" +
          "<p class='mt-2'>Pernyataan yang <strong>PASTI BENAR</strong> berdasarkan teks di atas adalah ...</p>",
        options: [
          { id: "OPT_A", label: "A", html: "Pembelian sepeda motor listrik dilakukan oleh warga yang sebelumnya tidak memiliki kendaraan." },
          { id: "OPT_B", label: "B", html: "Peningkatan penggunaan kendaraan listrik tidak serta-merta berdampak pada pengurangan volume kendaraan di jalan raya." },
          { id: "OPT_C", label: "C", html: "Tingkat kemacetan lalu lintas di Kota A disebabkan oleh bertambahnya pengguna sepeda motor listrik." },
          { id: "OPT_D", label: "D", html: "Pemerintah Kota A membatasi penggunaan sepeda motor konvensional di jalan-jalan utama." },
          { id: "OPT_E", label: "E", html: "Penjualan mobil listrik di Kota A tidak mengalami kenaikan sebesar sepeda motor listrik." }
        ],
        ansB64: _e("OPT_B"),
        correctLabel: "Opsi B",
        expB64: _e(
          "<ol class='list-decimal pl-5 space-y-1.5 text-sm'>" +
          "<li>Gabungkan 2 fakta teks: (1) penjualan motor listrik <span class='text-red-600 font-bold'>naik $150\\%$</span>, dan (2) kemacetan <span class='text-red-600 font-bold'>tidak turun signifikan</span>.</li>" +
          "<li>Simpulan aman tanpa mengarang asumsi baru adalah Opsi B (kendaraan listrik meningkat tidak otomatis mengurangi kepadatan volume kendaraan).</li>" +
          "<li>Opsi A, C, D, dan E menambahkan klaim di luar teks.</li>" +
          "</ol>"
        )
      },
      {
        no: 2,
        topik: "Analisis Kausal (Sebab-Akibat)",
        subtopik: "Hubungan Kausalitas Dua Pernyataan",
        format: "PG_5",
        passageHtml: "",
        promptHtml:
          "<p>Perhatikan dua pernyataan berikut:</p>" +
          "<ol class='list-none pl-2 space-y-1 my-2 text-sm'>" +
          "<li>(1) Hasil panen padi para petani di Desa Sukamaju mengalami peningkatan signifikan sebesar $35\\%$ dibandingkan tahun sebelumnya.</li>" +
          "<li>(2) Pemerintah daerah menerapkan sistem irigasi teknis baru dan memberikan pendampingan penggunaan pupuk organik berstandar di Desa Sukamaju.</li>" +
          "</ol>" +
          "<p>Manakah hubungan sebab-akibat yang paling tepat antara kedua pernyataan tersebut?</p>",
        options: [
          { id: "OPT_A", label: "A", html: "Pernyataan (1) adalah sebab dan pernyataan (2) adalah akibat." },
          { id: "OPT_B", label: "B", html: "Pernyataan (2) adalah sebab dan pernyataan (1) adalah akibat." },
          { id: "OPT_C", label: "C", html: "Pernyataan (1) dan (2) adalah sebab dari dua akibat yang berbeda." },
          { id: "OPT_D", label: "D", html: "Pernyataan (1) dan (2) adalah akibat dari satu sebab yang sama." },
          { id: "OPT_E", label: "E", html: "Pernyataan (1) dan (2) tidak memiliki hubungan sebab-akibat." }
        ],
        ansB64: _e("OPT_B"),
        correctLabel: "Opsi B",
        expB64: _e(
          "<ol class='list-decimal pl-5 space-y-1.5 text-sm'>" +
          "<li>Identifikasi mana intervensi (tindakan) dan mana hasil: <span class='text-red-600 font-bold'>Pernyataan (2)</span> (irigasi teknis baru + pupuk organik) adalah <span class='text-red-600 font-bold'>SEBAB</span>.</li>" +
          "<li><span class='text-red-600 font-bold'>Pernyataan (1)</span> (panen padi naik $35\\%$) adalah <span class='text-red-600 font-bold'>AKIBAT</span> logisnya (Opsi B).</li>" +
          "</ol>"
        )
      },
      {
        no: 3,
        topik: "Evaluasi Pernyataan & Fakta",
        subtopik: "Verifikasi Fakta Studi",
        format: "PGK_TABEL",
        passageHtml: "",
        promptHtml:
          "<p>Sebuah studi mengenai kebiasaan kerja karyawan di perusahaan teknologi menunjukkan bahwa karyawan yang meminum $1\\text{--}2$ cangkir kopi di pagi hari mengalami peningkatan fokus kerja sebesar $20\\%$ selama $3$ jam pertama. Namun, konsumsi kopi melebihi $4$ cangkir dalam sehari berkorelasi dengan munculnya rasa cemas berlebih dan penurunan kualitas tidur di malam hari.</p>" +
          "<p class='mt-2'>Berdasarkan teks di atas, tentukan apakah setiap pernyataan berikut <strong>BENAR</strong> atau <strong>SALAH</strong>!</p>",
        rows: [
          { id: "R1", html: "Konsumsi kopi dalam porsi moderat di pagi hari berpotensi membantu meningkatkan fokus kerja karyawan." },
          { id: "R2", html: "Karyawan yang tidak mengonsumsi kopi dipastikan memiliki produktivitas kerja yang sangat buruk." },
          { id: "R3", html: "Konsumsi kopi lebih dari $4$ cangkir per hari berisiko mengganggu kualitas tidur karyawan di malam hari." },
          { id: "R4", html: "Efek peningkatan fokus akibat konsumsi kopi bertahan secara konsisten selama $8$ jam kerja." }
        ],
        colLabels: ["Benar", "Salah"],
        colCodes: ["B", "S"],
        ansB64: _e("1B-2S-3B-4S"),
        correctLabel: "1-Benar, 2-Salah, 3-Benar, 4-Salah",
        expB64: _e(
          "<ol class='list-decimal pl-5 space-y-1.5 text-sm'>" +
          "<li><strong>Baris 1 (Benar):</strong> Porsi moderat ($1\\text{--}2$ cangkir) di pagi hari meningkatkan fokus $20\\%$.</li>" +
          "<li><strong>Baris 2 (Salah):</strong> Awas jebakan <span class='text-red-600 font-bold'>\"dipastikan sangat buruk\"</span> — teks tidak pernah membahas karyawan yang tidak minum kopi.</li>" +
          "<li><strong>Baris 3 (Benar):</strong> Sesuai teks ($> 4$ cangkir berkorelasi dengan penurunan kualitas tidur).</li>" +
          "<li><strong>Baris 4 (Salah):</strong> Efek fokus hanya tercatat selama <span class='text-red-600 font-bold'>$3$ jam pertama</span>, bukan $8$ jam penuh.</li>" +
          "</ol>"
        )
      },
      {
        no: 4,
        topik: "Pelemahan & Penguatan Argumen",
        subtopik: "Memperlemah Klaim Kausal",
        format: "PG_5",
        passageHtml: "",
        promptHtml:
          "<p>Seorang peneliti pendidikan menyatakan: <em>\"Penerapan platform pembelajaran berbasis Kecerdasan Buatan (AI) di seluruh sekolah menengah akan secara otomatis meningkatkan nilai ujian akhir siswa secara nasional.\"</em></p>" +
          "<p class='mt-2'>Pernyataan mana yang paling <strong>MEMPERLEMAH</strong> argumen peneliti tersebut?</p>",
        options: [
          { id: "OPT_A", label: "A", html: "Platform AI membutuhkan koneksi internet yang stabil dan merata di seluruh wilayah." },
          { id: "OPT_B", label: "B", html: "Nilai ujian akhir siswa dipengaruhi oleh banyak faktor mendasar, seperti kualitas pengajaran guru, motivasi belajar, dan fasilitas dasar sekolah." },
          { id: "OPT_C", label: "C", html: "Banyak siswa merasa terbantu saat menyelesaikan tugas harian menggunakan bantuan aplikasi AI." },
          { id: "OPT_D", label: "D", html: "Beberapa sekolah di kota besar telah mulai menguji coba penggunaan platform AI dalam pembelajaran." },
          { id: "OPT_E", label: "E", html: "Pengoperasian aplikasi berbasis AI membutuhkan pelatihan singkat bagi guru dan siswa." }
        ],
        ansB64: _e("OPT_B"),
        correctLabel: "Opsi B",
        expB64: _e(
          "<ol class='list-decimal pl-5 space-y-1.5 text-sm'>" +
          "<li>Cari titik lemah klaim peneliti: kata ekstrem <span class='text-red-600 font-bold'>\"secara otomatis\"</span> seolah-olah AI adalah faktor tunggal penentu nilai ujian.</li>" +
          "<li>Opsi B paling kuat menyerang inti klaim tersebut dengan menunjukkan ada <span class='text-red-600 font-bold'>banyak faktor mendasar lain</span> (guru, motivasi, fasilitas dasar) yang menentukan nilai ujian.</li>" +
          "</ol>"
        )
      },
      {
        no: 5,
        topik: "Analisis Kausal (Sebab-Akibat)",
        subtopik: "Sebab-Akibat Berganda",
        format: "PGK_MULTI_2",
        passageHtml: "",
        promptHtml:
          "<p>Fenomena iklim El Ni&ntilde;o memperpanjang masa kemarau sehingga menyebabkan kekeringan dan penurunan produksi di sentra-sentra penghasil cabai. Pada saat yang sama, kenaikan harga bahan bakar minyak (BBM) nonsubsidi memicu lonjakan tarif pengangkutan barang antardaerah. Kondisi ini secara bersamaan menyebabkan harga cabai di tingkat konsumen mengalami kenaikan tajam hingga dua kali lipat.</p>" +
          "<p class='mt-2'>Berdasarkan teks tersebut, pilihlah <strong>DUA</strong> pernyataan yang merupakan <strong>FAKTOR SEBAB langsung</strong> dari melonjaknya harga cabai di tingkat konsumen!</p>",
        options: [
          { id: "P1", label: "", html: "Kemarau panjang akibat fenomena El Ni&ntilde;o yang berdampak pada penurunan produksi cabai." },
          { id: "P2", label: "", html: "Kenaikan biaya pengangkutan barang antardaerah akibat penyesuaian harga BBM nonsubsidi." },
          { id: "P3", label: "", html: "Penurunan minat masyarakat dalam mengonsumsi cabai segar di pasar tradisional." },
          { id: "P4", label: "", html: "Pembatasan pasokan cabai secara sengaja oleh pemerintah daerah sentra produksi." },
          { id: "P5", label: "", html: "Peningkatan jumlah pedagang eceran di pasar-pasar tradisional." }
        ],
        ansB64: _e("P1+P2"),
        correctLabel: "Pernyataan 1 dan 2",
        expB64: _e(
          "<ol class='list-decimal pl-5 space-y-1.5 text-sm'>" +
          "<li>Teks menyebut tepat dua penyebab yang terjadi bersamaan: (1) <span class='text-red-600 font-bold'>kemarau El Ni&ntilde;o</span> menurunkan produksi cabai, dan (2) <span class='text-red-600 font-bold'>kenaikan BBM nonsubsidi</span> menaikkan tarif angkut.</li>" +
          "<li>Pernyataan 3, 4, dan 5 sama sekali tidak disebut di teks. Jawaban tepat: Pernyataan 1 dan 2.</li>" +
          "</ol>"
        )
      },
      {
        no: 6,
        topik: "Pelemahan & Penguatan Argumen",
        subtopik: "Memperkuat Simpulan (Kelompok Pembanding)",
        format: "PG_5",
        passageHtml: "",
        promptHtml:
          "<p>Pakar lingkungan menyatakan bahwa pembiasaan pemisahan sampah organik dan anorganik di tingkat rumah tangga dapat mengurangi volume sampah yang dibuang ke Tempat Pemrosesan Akhir (TPA) hingga $40\\%$. Di Kota B, setelah dilakukannya sosialisasi pemisahan sampah selama satu tahun, volume sampah harian yang masuk ke TPA tercatat mengalami penurunan sebesar $38\\%$.</p>" +
          "<p class='mt-2'>Pernyataan manakah yang paling <strong>MEMPERKUAT</strong> simpulan pakar lingkungan tersebut?</p>",
        options: [
          { id: "OPT_A", label: "A", html: "Biaya retribusi pengangkutan sampah di Kota B menurun secara bertahap selama setahun terakhir." },
          { id: "OPT_B", label: "B", html: "Di Kota C yang masyarakatnya tidak menerapkan pemisahan sampah rumah tangga, volume sampah yang masuk ke TPA justru meningkat $8\\%$." },
          { id: "OPT_C", label: "C", html: "Pemerintah Kota B menambah armada truk pengangkut sampah untuk mempercepat pembersihan TPA." },
          { id: "OPT_D", label: "D", html: "Banyak warga Kota B memanfaatkan sampah anorganik untuk dijual kembali ke bank sampah lokal." },
          { id: "OPT_E", label: "E", html: "Sebagian sampah organik di TPA Kota B diolah menjadi energi listrik alternatif oleh pemerintah daerah." }
        ],
        ansB64: _e("OPT_B"),
        correctLabel: "Opsi B",
        expB64: _e(
          "<ol class='list-decimal pl-5 space-y-1.5 text-sm'>" +
          "<li>Cara paling kuat menguji klaim sebab-akibat adalah dengan <span class='text-red-600 font-bold'>kelompok pembanding (control group)</span>.</li>" +
          "<li>Opsi B menghadirkan Kota C yang <span class='text-red-600 font-bold'>tidak memisahkan sampah</span> dan sampahnya malah <span class='text-red-600 font-bold'>naik $8\\%$</span> $\\rightarrow$ membuktikan penurunan $38\\%$ di Kota B memang efek pemisahan sampah (Opsi B).</li>" +
          "</ol>"
        )
      },
      {
        no: 7,
        topik: "Generalisasi Data Survei",
        subtopik: "Evaluasi Simpulan Induktif",
        format: "PGK_TABEL",
        passageHtml: "",
        promptHtml:
          "<p>Hasil survei terhadap $1.000$ responden Generasi Z menunjukkan bahwa $82\\%$ di antaranya lebih menyukai berbelanja produk fesyen secara daring (<em>online</em>) karena pertimbangan efisiensi waktu dan kemudahan membandingkan harga. Di sisi lain, survei terhadap $1.000$ responden Generasi Milenial menunjukkan bahwa $68\\%$ di antaranya lebih memilih membeli produk fesyen langsung di toko fisik karena ingin mencoba ukuran dan melihat bahan secara langsung.</p>" +
          "<p class='mt-2'>Berdasarkan data survei di atas, tentukan kebenaran dari setiap simpulan berikut (<strong>BENAR</strong> / <strong>SALAH</strong>)!</p>",
        rows: [
          { id: "R1", html: "Mayoritas Generasi Z mempertimbangkan efisiensi waktu sebagai salah satu alasan berbelanja produk fesyen secara daring." },
          { id: "R2", html: "Tidak ada Generasi Milenial yang berbelanja produk fesyen secara daring." },
          { id: "R3", html: "Keinginan untuk memastikan ukuran dan bahan pakaian menjadi alasan utama mayoritas Generasi Milenial memilih toko fisik." },
          { id: "R4", html: "Harga produk fesyen yang dijual secara daring dipastikan selalu lebih murah dibandingkan harga di toko fisik." }
        ],
        colLabels: ["Benar", "Salah"],
        colCodes: ["B", "S"],
        ansB64: _e("1B-2S-3B-4S"),
        correctLabel: "1-Benar, 2-Salah, 3-Benar, 4-Salah",
        expB64: _e(
          "<ol class='list-decimal pl-5 space-y-1.5 text-sm'>" +
          "<li><strong>Baris 1 (Benar):</strong> $82\\%$ adalah mayoritas dan alasannya mencakup efisiensi waktu.</li>" +
          "<li><strong>Baris 2 (Salah):</strong> Hanya $68\\%$ Milenial yang memilih toko fisik, berarti masih ada <span class='text-red-600 font-bold'>$32\\%$ sisanya</span> yang mungkin belanja daring.</li>" +
          "<li><strong>Baris 3 (Benar):</strong> Sesuai data $68\\%$ Milenial memilih toko fisik untuk cek ukuran &amp; bahan.</li>" +
          "<li><strong>Baris 4 (Salah):</strong> Awas kata <span class='text-red-600 font-bold'>\"dipastikan selalu lebih murah\"</span> — teks hanya bilang mudah membandingkan harga!</li>" +
          "</ol>"
        )
      },
      {
        no: 8,
        topik: "Penalaran Kuantitatif Induktif",
        subtopik: "Prediksi Linear Berdasarkan Pola",
        format: "ISIAN_ANGKA",
        passageHtml: "",
        promptHtml:
          "<p>Di sebuah pusat pelatihan persiapan ujian SNBT, setiap penambahan $1$ jam porsi latihan soal per minggu secara teratur meningkatkan skor rata-rata siswa sebesar $12$ poin. Ketentuan kenaikan ini berlaku konsisten untuk porsi latihan hingga maksimal $6$ jam per minggu.</p>" +
          "<p class='mt-2'>Jika skor rata-rata awal kelompok siswa tanpa latihan tambahan adalah $480$ poin, berapakah skor rata-rata yang diprediksi akan dicapai kelompok siswa tersebut apabila mereka diberikan porsi latihan sebanyak $5$ jam per minggu? <em>(Ketik hanya bilangan bulat tanpa spasi atau satuan)</em></p>",
        inputPlaceholder: "Ketik bilangan bulat...",
        ansB64: _e("540"),
        correctLabel: "540",
        expB64: _e(
          "<ol class='list-decimal pl-5 space-y-1.5 text-sm'>" +
          "<li>Cek syarat batas dulu: $5$ jam $\\le 6$ jam (masih berlaku aturan kenaikan konstan).</li>" +
          "<li>Hitung tambahan skor: $5 \\text{ jam} \\times 12 \\text{ poin/jam} =$ <span class='text-red-600 font-bold'>$60$ poin</span>.</li>" +
          "<li>Tambahkan ke skor awal: $480 + 60 =$ <span class='text-red-600 font-bold'>$540$</span>.</li>" +
          "</ol>"
        )
      },
      {
        no: 9,
        topik: "Analisis Kausal (Sebab-Akibat)",
        subtopik: "Rantai Sebab-Akibat Tiga Peristiwa",
        format: "PG_5",
        passageHtml: "",
        promptHtml:
          "<p>Perhatikan tiga peristiwa berikut:</p>" +
          "<ul class='list-disc pl-5 space-y-1 my-2 text-sm'>" +
          "<li><strong>Peristiwa I:</strong> Bank sentral menurunkan suku bunga acuan ke tingkat terendah dalam lima tahun terakhir.</li>" +
          "<li><strong>Peristiwa II:</strong> Jumlah pengajuan Kredit Kepemilikan Rumah (KPR) oleh pasangan usia muda meningkat signifikan.</li>" +
          "<li><strong>Peristiwa III:</strong> Pengembang properti menambah jumlah pembangunan hunian perumahan tipe menengah di area penyangga kota.</li>" +
          "</ul>" +
          "<p class='mt-2'>Perhatikan lima pernyataan analisis hubungan sebab-akibat berikut:</p>" +
          "<ol class='list-none pl-2 space-y-1 my-2 text-sm'>" +
          "<li>(1) Peristiwa I dapat menjadi sebab yang memicu terjadinya Peristiwa II.</li>" +
          "<li>(2) Peristiwa II dapat menjadi sebab yang mendorong terjadinya Peristiwa III.</li>" +
          "<li>(3) Terdapat rantai sebab-akibat berurutan dari Peristiwa I → Peristiwa II → Peristiwa III.</li>" +
          "<li>(4) Peristiwa III merupakan satu-satunya sebab terjadinya Peristiwa I.</li>" +
          "<li>(5) Peristiwa I dan Peristiwa III tidak memiliki keterkaitan logis sama sekali.</li>" +
          "</ol>" +
          "<p>Pernyataan analisis hubungan sebab-akibat yang <strong>BENAR</strong> adalah ...</p>",
        options: [
          { id: "OPT_A", label: "A", html: "(1), (2), dan (3)" },
          { id: "OPT_B", label: "B", html: "(1) dan (2) saja" },
          { id: "OPT_C", label: "C", html: "(2) dan (3) saja" },
          { id: "OPT_D", label: "D", html: "(1), (3), dan (4)" },
          { id: "OPT_E", label: "E", html: "(4) dan (5) saja" }
        ],
        ansB64: _e("OPT_A"),
        correctLabel: "Opsi A ((1), (2), dan (3))",
        expB64: _e(
          "<ol class='list-decimal pl-5 space-y-1.5 text-sm'>" +
          "<li>Susun logika ekonominya: suku bunga turun (<span class='text-red-600 font-bold'>I</span>) bikin cicilan KPR murah sehingga pengajuan KPR melonjak (<span class='text-red-600 font-bold'>II</span>), lalu tingginya permintaan KPR mendorong pengembang membangun rumah baru (<span class='text-red-600 font-bold'>III</span>).</li>" +
          "<li>Artinya terbentuk rantai kausalitas berurutan <span class='text-red-600 font-bold'>I $\\rightarrow$ II $\\rightarrow$ III</span>, sehingga pernyataan (1), (2), dan (3) semuanya benar (Opsi A).</li>" +
          "</ol>"
        )
      },
      {
        no: 10,
        topik: "Pelemahan & Penguatan Argumen",
        subtopik: "Sintesis & Memperlemah Simpulan Ekstrem",
        format: "PG_5",
        passageHtml: "",
        promptHtml:
          "<p>Sebuah uji coba medis di Rumah Sakit X menunjukkan bahwa algoritma kecerdasan buatan (AI) berhasil mendeteksi penyakit paru-paru langka dengan tingkat akurasi $94\\%$, sedangkan tim dokter spesialis mencatat tingkat akurasi $86\\%$ pada tahap diagnosis awal. Atas dasar hasil tersebut, peneliti menyimpulkan bahwa di masa depan fungsi dan peran dokter spesialis dalam mendiagnosis penyakit dapat <strong>sepenuhnya digantikan</strong> oleh sistem AI.</p>" +
          "<p class='mt-2'>Pernyataan manakah yang paling <strong>MEMPERLEMAH</strong> simpulan peneliti tersebut?</p>",
        options: [
          { id: "OPT_A", label: "A", html: "Waktu yang dibutuhkan sistem AI untuk menganalisis data pencitraan medis jauh lebih cepat dibanding analisis manual dokter." },
          { id: "OPT_B", label: "B", html: "Akurasi algoritma AI sangat bergantung pada kelengkapan input data rekam medis yang diagnosis awalnya diverifikasi oleh dokter spesialis." },
          { id: "OPT_C", label: "C", html: "Rumah sakit membutuhkan investasi dana yang cukup besar untuk mengoperasikan infrastruktur teknologi AI." },
          { id: "OPT_D", label: "D", html: "Sebagian pasien mengaku canggung saat harus berinteraksi dengan perangkat digital di ruang pemeriksaan." },
          { id: "OPT_E", label: "E", html: "Dokter spesialis kerap menggunakan peralatan berbantuan komputer saat melakukan tindakan operasi lanjutan." }
        ],
        ansB64: _e("OPT_B"),
        correctLabel: "Opsi B",
        expB64: _e(
          "<ol class='list-decimal pl-5 space-y-1.5 text-sm'>" +
          "<li>Klaim peneliti sangat ekstrem: AI dapat <span class='text-red-600 font-bold'>\"sepenuhnya menggantikan\"</span> dokter spesialis.</li>" +
          "<li>Opsi B mematahkan argumen itu dari akarnya: akurasi AI sendiri <span class='text-red-600 font-bold'>masih bergantung pada data yang diverifikasi dokter spesialis</span>, jadi dokter mustahil digantikan sepenuhnya (Opsi B).</li>" +
          "</ol>"
        )
      }
    ]
  };

  window.ARSIP_BANK["PU1"] = data;
})();